const snapshots = {
  'tazzo.in': {
    checkedOn: '2026-12-15',
    maxAgeDays: 90,
    reportCount: 3,
    summary: 'Two one-star Trustpilot reviews allege delivery and customer-support problems; one consumer-forum post alleges non-delivery. These reports are unverified and the sample is small.',
    sources: [
      { name: 'Trustpilot: 2 one-star reviews', url: 'https://ca.trustpilot.com/review/tazzo.in', verified: false },
      { name: 'Legal Connect forum: 1 unverified complaint', url: 'https://legalconnect.help/forum/company/tazzo', verified: false }
    ]
  }
};

export function getPublicReviewSnapshot(domain, now = Date.now()) {
  const record = snapshots[domain];
  if (!record) return null;
  const age = now - Date.parse(`${record.checkedOn}T00:00:00Z`);
  return { ...record, stale: age < 0 || age > record.maxAgeDays * 24 * 60 * 60 * 1000 };
}
