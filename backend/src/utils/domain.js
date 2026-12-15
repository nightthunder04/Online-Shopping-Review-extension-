const label = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
export function normalizeDomain(input) {
  if (typeof input !== 'string' || input.length > 253 || input.includes('/') || input.includes('@') || input.includes('?') || input.includes('#') || input.includes(':')) throw new TypeError('A hostname is required');
  const domain = input.trim().replace(/\.$/, '').toLowerCase();
  const labels = domain.split('.');
  if (labels.length < 2 || labels.some(x => !x || !label.test(x)) || labels.at(-1).length < 2) throw new TypeError('Invalid domain name');
  return domain;
}
