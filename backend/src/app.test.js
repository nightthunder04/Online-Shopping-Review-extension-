import test from 'node:test';
import assert from 'node:assert/strict';
process.env.DATABASE_URL = '';
process.env.GOOGLE_SAFE_BROWSING_API_KEY = '';
const { app } = await import('./app.js');

test('API health and reputation endpoints respond safely', async t => {
  const server = app.listen(0);
  t.after(() => server.close());
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const health = await fetch(`${base}/api/health`);
  assert.equal(health.status, 200);
  assert.equal((await health.json()).mode, 'demo');
  const invalid = await fetch(`${base}/api/reputation/bad_domain`);
  assert.equal(invalid.status, 400);
  const assessmentResponse = await fetch(`${base}/api/reputation/shop.example`);
  const assessment = await assessmentResponse.json();
  assert.equal(assessment.score, null);
  assert.equal(assessment.level, 'Insufficient Information');
  assert.equal(assessment.demo, true);
  const reportResponse = await fetch(`${base}/api/reports`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ domain: 'shop.example', category: 'refund' }) });
  assert.equal(reportResponse.status, 503);
});
