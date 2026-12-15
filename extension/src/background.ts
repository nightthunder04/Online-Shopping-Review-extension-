chrome.runtime.onInstalled.addListener(() => { void chrome.storage.local.set({ enabled: true }); });
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === 'ASSESS_DOMAIN' && typeof message.domain === 'string') {
    fetch(`http://localhost:3000/api/reputation/${encodeURIComponent(message.domain)}`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => sendResponse(data))
      .catch(() => sendResponse({ level: 'Insufficient Information', score: null, demo: true }));
    return true;
  }
  return false;
});
