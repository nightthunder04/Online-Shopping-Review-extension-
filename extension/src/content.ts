const host = location.hostname.toLowerCase();
if (host && !['localhost', '127.0.0.1'].includes(host)) {
  chrome.runtime.sendMessage({ type: 'ASSESS_DOMAIN', domain: host }, (result) => {
    if (!result || result.level === 'Low observed risk' || result.level === 'Insufficient Information') return;
    const key = `ssc-dismissed:${host}`;
    chrome.storage.local.get(key, stored => {
      if (stored[key]) return;
      const box = document.createElement('aside');
      box.setAttribute('role', 'status');
      box.style.cssText = 'position:fixed;z-index:2147483647;right:18px;bottom:18px;width:300px;padding:16px 18px;border-radius:14px;background:#172523;color:#f3f7f4;font:14px/1.45 system-ui,sans-serif;box-shadow:0 12px 35px #0004;border:1px solid #46605a';
      const title = document.createElement('strong');
      title.textContent = `Shopping safety: ${String(result.level)}`;
      title.style.cssText = 'display:block;margin-bottom:6px';
      const copy = document.createElement('span');
      copy.textContent = result.evidence
        ? `${String(result.evidence.summary)} Reports are unverified and do not prove fraud. Open the extension popup for source links. You can keep shopping.`
        : 'This is an estimate based on available evidence. You can keep browsing and shopping.';
      const dismiss = document.createElement('button');
      dismiss.type = 'button'; dismiss.setAttribute('aria-label', 'Dismiss'); dismiss.textContent = '×';
      dismiss.style.cssText = 'float:right;background:none;border:0;color:white;font-size:20px;cursor:pointer';
      dismiss.addEventListener('click', () => { void chrome.storage.local.set({ [key]: true }); box.remove(); });
      box.append(title, copy, dismiss);
      document.documentElement.append(box);
      setTimeout(() => box.remove(), 12000);
    });
  });
}
