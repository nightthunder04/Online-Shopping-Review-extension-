import type { Assessment } from './types';
const API = 'http://localhost:3000/api';
export async function assess(domain: string): Promise<Assessment> {
  try {
    const response = await fetch(`${API}/reputation/${encodeURIComponent(domain)}`);
    if (!response.ok) throw new Error('API unavailable');
    return await response.json() as Assessment;
  } catch {
    return { domain, score: null, level: 'Insufficient Information', confidence: 'None', explanation: ['The local assessment service is unavailable. No reputation sources were checked.'], sources: [], checkedAt: new Date().toISOString(), demo: true, complaints: 0, security: 'Not checked' };
  }
}
