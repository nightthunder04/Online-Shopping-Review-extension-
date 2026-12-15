import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { pool } from './pool.js';
if (!pool) { console.error('DATABASE_URL is required to run migrations'); process.exitCode = 1; }
else { try { await pool.query(await readFile(new URL('./schema.sql', import.meta.url), 'utf8')); console.log('Database schema is current.'); } finally { await pool.end(); } }
