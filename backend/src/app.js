import express from 'express';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import { normalizeDomain } from './utils/domain.js';
import { calculateAssessment } from './services/risk.js';
import { checkSafeBrowsing } from './providers/safeBrowsing.js';
import { getPublicReviewSnapshot } from './providers/publicReviewSnapshot.js';
import { pool } from './database/pool.js';

export const app = express();
const origins = (process.env.CORS_ORIGINS || 'http://localhost:5173').split(',').map(x => x.trim()).filter(Boolean);
app.disable('x-powered-by');
app.use(cors({ origin(origin, cb) { if (!origin || origins.includes(origin)) return cb(null, true); return cb(new Error('Origin not allowed')); } }));
app.use(express.json({ limit: '12kb' }));
app.use((req, _res, next) => { console.info(JSON.stringify({ method: req.method, path: req.path, at: new Date().toISOString() })); next(); });
const limiter = rateLimit({ windowMs: 60_000, limit: 60, standardHeaders: 'draft-7', legacyHeaders: false });
app.use('/api', limiter);
const getDomain = value => { try { return normalizeDomain(value); } catch (e) { const err = new Error(e.message); err.status = 400; throw err; } };
async function evaluate(domain) {
  const security = await checkSafeBrowsing(domain);
  let complaints = 0;
  if (pool) { try { const { rows } = await pool.query('SELECT count(*)::int AS n FROM reports WHERE domain = $1', [domain]); complaints = rows[0].n; } catch { /* reports are unavailable; do not invent a count */ } }
  const names = security.status === 'unavailable' ? [] : ['Google Safe Browsing'];
  const assessment = calculateAssessment(domain, { security: security.status === 'unavailable' ? null : security.status, complaints, sourceNames: names });
  const evidence = getPublicReviewSnapshot(domain);
  if (evidence) {
    assessment.evidence = evidence;
    if (!evidence.stale) {
      assessment.level = 'Caution';
      assessment.confidence = 'Low';
      assessment.explanation = ['A dated snapshot contains unverified negative customer feedback. This is a caution signal, not proof of fraud.'];
    }
  }
  if (complaints > 0 && !names.includes('Community-submitted reports')) assessment.sources.push('Community-submitted reports');
  assessment.demo = assessment.sources.length === 0;
  return assessment;
}
app.get('/api/health', async (_req, res) => {
  let database = 'not configured';
  if (pool) { try { await pool.query('SELECT 1'); database = 'connected'; } catch { database = 'unavailable'; } }
  res.json({ status: 'ok', database, mode: process.env.GOOGLE_SAFE_BROWSING_API_KEY ? 'provider configured' : 'demo' });
});
app.get('/api/reputation/:domain', async (req, res, next) => { try { res.json(await evaluate(getDomain(req.params.domain))); } catch (e) { next(e); } });
app.post('/api/reputation/check', async (req, res, next) => { try { const parsed = z.object({ domain: z.string().max(253) }).safeParse(req.body); if (!parsed.success) return res.status(400).json({ error: 'Invalid request body' }); res.json(await evaluate(getDomain(parsed.data.domain))); } catch (e) { next(e); } });
app.post('/api/reputation/:domain/refresh', async (req, res, next) => { try { res.json(await evaluate(getDomain(req.params.domain))); } catch (e) { next(e); } });
app.get('/api/reputation/:domain/reports', async (req, res, next) => {
  try { const domain = getDomain(req.params.domain); if (!pool) return res.status(503).json({ error: 'Community reports require DATABASE_URL and a database migration.' });
    const { rows } = await pool.query('SELECT id, domain, category, description, evidence_url, created_at FROM reports WHERE domain = $1 ORDER BY created_at DESC LIMIT 100', [domain]);
    res.json({ domain, reports: rows.map(r => ({ ...r, submittedBy: 'community', verified: false })) });
  } catch (e) { next(e); }
});
const reportSchema = z.object({ domain: z.string().max(253), category: z.enum(['not_delivered','counterfeit','refund','customer_service','misleading_ad','payment','other']), description: z.string().max(1500).optional().default(''), evidenceUrl: z.string().url().max(2048).optional().or(z.literal('')) });
app.post('/api/reports', async (req, res, next) => {
  try { const p = reportSchema.safeParse(req.body); if (!p.success) return res.status(400).json({ error: 'Invalid report', details: p.error.flatten() }); if (!pool) return res.status(503).json({ error: 'Community reports require DATABASE_URL and a database migration.' });
    const domain = getDomain(p.data.domain); let evidence = p.data.evidenceUrl || null;
    if (evidence) { const parsed = new URL(evidence); if (!['http:', 'https:'].includes(parsed.protocol)) return res.status(400).json({ error: 'Evidence link must use HTTP or HTTPS' }); }
    const { rows } = await pool.query('INSERT INTO reports(domain, category, description, evidence_url) VALUES($1,$2,$3,$4) RETURNING id, domain, category, description, evidence_url, created_at', [domain, p.data.category, p.data.description.trim(), evidence]);
    res.status(201).json({ ...rows[0], submittedBy: 'community', verified: false });
  } catch (e) { next(e); }
});
app.get('/api/reports/:id', async (req, res, next) => { try { if (!pool) return res.status(503).json({ error: 'Database unavailable' }); const id = Number(req.params.id); if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: 'Invalid report id' }); const { rows } = await pool.query('SELECT id, domain, category, description, evidence_url, created_at FROM reports WHERE id=$1', [id]); if (!rows.length) return res.status(404).json({ error: 'Report not found' }); res.json({ ...rows[0], submittedBy: 'community', verified: false }); } catch (e) { next(e); } });
app.use((err, _req, res, _next) => { console.error(JSON.stringify({ error: err.message, status: err.status || 500 })); if (res.headersSent) return; res.status(err.status || 500).json({ error: err.status ? err.message : 'Internal server error' }); });
