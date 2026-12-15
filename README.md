# Smart Shopping Safety Checker

A privacy conscious Chrome extension and optional local API that show evidence aware shopping site risk estimates. The extension never blocks navigation or checkout. It sends only the current hostname to the configured API; it does not read page text, forms, payment details, URL paths, or query strings.

> **Status:** A working local prototype. Without live reputation credentials, it reports insufficient information except where a dated, source-linked feedback snapshot exists. Community reports require PostgreSQL. No result is proof that a business is fraudulent or safe.

## Features

- Manifest V3 extension popup with score, confidence, timestamp, and source disclosure.
- Optional, backend only Google Safe Browsing lookup. API credentials never enter extension code.
- Non-blocking caution notice on assessed sites, dismissible per domain.
- Dated, source-linked customer feedback snapshots can raise a caution alert without inventing a numerical score.
- Optional community reports, explicitly marked unverified.
- Transparent scoring with a distinct insufficient information state.
- PostgreSQL schema, parameterized queries, input validation, rate limiting, and CORS allowlist.

## Architecture

`extension/` contains the React, TypeScript, Vite, Tailwind, and Chrome extension source. The content script asks the service worker to check only the page hostname. The backend in `backend/` queries Google Safe Browsing when configured and reads community reports from PostgreSQL when available. If a source is missing or unavailable, it is not described as checked.

The backend currently includes one manually reviewed, public feedback snapshot for `tazzo.in`, dated 2026-12-15. It summarizes two one-star Trustpilot reviews and one unverified consumer-forum complaint. This small, unverified sample triggers a caution notice while leaving the numeric score unavailable. The snapshot expires from caution scoring after 90 days; other domains still show insufficient information unless a configured source or community reports provide evidence.

Repository development and privacy conventions are documented in [AGENTS.md](AGENTS.md).

## Requirements

- Node.js 20 or newer and npm
- Google Chrome
- PostgreSQL (optional, for community reporting)
- A Google Safe Browsing API key (optional)

## Setup

From the repository root:

```sh
npm install
cp backend/.env.example backend/.env
```

PowerShell users can copy the example with `Copy-Item backend/.env.example backend/.env`. Set `GOOGLE_SAFE_BROWSING_API_KEY` only in `backend/.env`. Set `DATABASE_URL` and `DATABASE_SSL` if using PostgreSQL. Never commit `.env` files.

For community reports, create the database, then run:

```sh
npm run migrate --workspace backend
```

If installing the extension from a local development build, set `CORS_ORIGINS` to include its exact `chrome-extension://<extension-id>` origin, then restart the backend. Keep the default local origin for Vite development if needed.

## Run locally

```sh
npm run dev --workspace backend
npm run build --workspace extension
```

In Chrome, open `chrome://extensions`, enable Developer mode, and choose **Load unpacked** with `extension/dist`. The backend listens on port 3000 by default. Without the backend, the popup displays insufficient information. Without API credentials, the backend remains in demo mode. Without PostgreSQL, reporting endpoints return 503 and the assessment does not invent report counts.

## API

See [docs/API.md](docs/API.md) for routes and payloads. Health is available at `GET /api/health`. Reports are user-submitted allegations, not verified claims. The initial implementation has no account identity or moderation workflow; deployers should add both before operating a public reporting service.

## Evidence pack and release

The [Codex project evidence pack](docs/EVIDENCE_PACK.pdf) summarizes the lifecycle, verification, privacy boundaries, and known limits. The [Markdown source](docs/EVIDENCE_PACK.md) is also available. Download the [runnable v1.0.0 release](https://github.com/nightthunder04/Online-Shopping-Review-extension-/releases/tag/v1.0.0) and follow [QUICKSTART.md](QUICKSTART.md) to run the extension and local API.

## Privacy

See [docs/PRIVACY.md](docs/PRIVACY.md). Site hostname checks are sent to the backend. Safe Browsing checks send `https://<hostname>/` server to Google when configured. No full visited URL is retained. Community reports may contain user-written text and links; users are warned not to submit personal or payment data.

## Tests and build

```sh
npm test
npm run build
```

Backend unit tests cover domain validation and key scoring behavior. The Chrome extension build checks TypeScript and bundles the extension. API integration tests require PostgreSQL and are not included yet.

## License

MIT. See [LICENSE](LICENSE).

## Future work

- Add provider adapters for additional legally accessible reputation sources.
- Add report moderation, abuse controls, and account level rate limits.
- Add UI for report history and expanded per-signal evidence.
- Add end to end tests in a real Chrome profile and backend integration tests.
- Add an optional AI review analysis provider that clearly labels generated summaries and allegations.
