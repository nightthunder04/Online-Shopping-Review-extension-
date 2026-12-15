export function calculateAssessment(domain, { security = null, complaints = 0, sourceNames = [] } = {}) {
  const signals = [];
  let score = null;
  if (security === 'malicious') { score = 90; signals.push('A configured security provider reported a threat match.'); }
  else if (security === 'clear') { score = 10; signals.push('A configured security provider reported no match in its checked lists. This does not prove the site is safe.'); }
  if (complaints >= 5) { score = Math.max(score ?? 0, Math.min(74, 25 + Math.min(complaints, 20) * 2)); signals.push(`${complaints} community-submitted reports are available; these are allegations, not verified findings.`); }
  const level = score === null ? 'Insufficient Information' : score < 25 ? 'Low observed risk' : score < 50 ? 'Moderate observed risk' : score < 75 ? 'Elevated observed risk' : 'High observed risk';
  const confidence = signals.length === 0 ? 'None' : signals.length > 1 ? 'Moderate' : 'Low';
  return { domain, score, level, confidence, explanation: signals.length ? signals : ['No supported reputation evidence is available. Absence of reports is not evidence of safety.'], sources: sourceNames, checkedAt: new Date().toISOString(), demo: sourceNames.length === 0, complaints, security: security === 'malicious' ? 'Threat match' : security === 'clear' ? 'No match found' : 'Not checked' };
}
