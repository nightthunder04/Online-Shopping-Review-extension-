# Quick start

This release runs locally on Windows with Chrome and Node.js 20 or newer. It installs the Chrome extension and starts its local assessment API. It does not host a public review service.

## 1. Start the API

Extract the release ZIP, open PowerShell in the extracted folder, and run:

```powershell
npm install
npm run dev --workspace backend
```

The API listens on `http://localhost:3000`. It runs in demo mode without provider credentials or a PostgreSQL database. The Tazzo caution is based on the included dated feedback snapshot.

## 2. Load the extension

In Chrome, open `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, and select the `extension\dist` folder inside the extracted release. Copy the extension ID shown on the card.

Stop the API with Ctrl+C. Start it again with the extension ID allowed by CORS:

```powershell
$env:CORS_ORIGINS = 'chrome-extension://YOUR_EXTENSION_ID'
npm run dev --workspace backend
```

Replace `YOUR_EXTENSION_ID` with the ID from the extension card. Keep this PowerShell window open while using the extension. Reload the extension from `chrome://extensions` if you change its files.

## 3. Try it

Open `https://tazzo.in`, click the extension icon, and review the **Caution** result and linked reports. Other domains show **Insufficient Information** unless an enabled source has evidence for them. The number of reports is not a fraud score or a finding that the store is fraudulent.

To check the API directly, open `http://localhost:3000/api/reputation/tazzo.in`. The endpoint returns the same assessment JSON.

## Notes

- Google Safe Browsing is disabled unless you configure `GOOGLE_SAFE_BROWSING_API_KEY` on the backend. Never put that key in the extension.
- Community report storage requires PostgreSQL and a database migration. Without it, report submissions are unavailable.
- The extension sends the active hostname to the local API; it does not read page text, forms, checkout data, or full URLs.
