# Repository guidance

## Project overview

This repository contains a Manifest V3 Chrome extension in `extension/` and an optional Express/PostgreSQL API in `backend/`. The extension must remain advisory: it must never block navigation, checkout, or purchases.

## Privacy and security

- Keep browser permissions minimal. Send only a validated hostname to the backend; do not collect page text, full URLs, query parameters, form values, passwords, or payment data.
- Never put API keys, database credentials, or personal access tokens in extension code, source control, logs, or documentation. Use backend environment variables and update `.env.example` with placeholders only.
- Use parameterized SQL, validate domains and report inputs, and keep CORS allowlisted.
- Do not invent reputation results, reviews, complaint totals, or provider checks. Show insufficient information when evidence is unavailable.
- Clearly distinguish provider-confirmed security signals, unverified community allegations, and estimated scores. Lack of reports does not mean a site is safe.
- Treat all report descriptions and links as user-submitted and unverified.

## Development

- Install dependencies from the repository root with `npm install`.
- Build with `npm run build` and run backend tests with `npm test`.
- Copy `backend/.env.example` to `backend/.env` for local configuration. Keep `.env` files untracked.
- PostgreSQL schema is in `backend/src/database/schema.sql`; apply it with `npm run migrate --workspace backend` after configuring the database.
- Keep API and privacy documentation current when changing data collection, permissions, providers, or report behavior.
- Do not add external services or credentials to the extension bundle. Provider adapters belong in the backend.
