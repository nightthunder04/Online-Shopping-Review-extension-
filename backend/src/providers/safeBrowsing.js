export async function checkSafeBrowsing(domain, apiKey = process.env.GOOGLE_SAFE_BROWSING_API_KEY) {
  if (!apiKey) return { status: 'unavailable' };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(`https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, signal: controller.signal,
      body: JSON.stringify({ client: { clientId: 'smart-shopping-safety-checker', clientVersion: '1.0.0' }, threatInfo: { threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE', 'POTENTIALLY_HARMFUL_APPLICATION'], platformTypes: ['ANY_PLATFORM'], threatEntryTypes: ['URL'], threatEntries: [{ url: `https://${domain}/` }] } })
    });
    if (!response.ok) return { status: 'unavailable' };
    const body = await response.json();
    return { status: body.matches?.length ? 'malicious' : 'clear' };
  } catch { return { status: 'unavailable' }; }
  finally { clearTimeout(timer); }
}
