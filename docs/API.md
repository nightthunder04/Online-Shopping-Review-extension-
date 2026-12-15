# API reference

Base URL: `http://localhost:3000`. JSON request and response bodies are used. API routes are rate limited. Domains must be hostnames without scheme, paths, ports, query strings, or credentials.

## `GET /api/health`

Returns API status and whether PostgreSQL and Safe Browsing are configured. It does not expose credentials.

## `GET /api/reputation/:domain`

Checks the domain with configured providers and returns an assessment: `domain`, estimated `score` (or `null`), `level`, `confidence`, explanations, sources actually checked, check time, `demo`, report count, and security result. A dated public feedback snapshot may also appear as `evidence`, with an unverified report count, summary, source links, review date, and stale flag. Current negative feedback can set `level` to `Caution` while keeping `score` null. This is an allegation signal, not proof of fraud. The initial curated snapshot covers `tazzo.in` only and expires for caution scoring after 90 days.

## `POST /api/reputation/check`

Body: `{"domain":"shop.example"}`. Performs the same check as the GET route.

## `POST /api/reputation/:domain/refresh`

Repeats the live provider check; no cached result is assumed.

## `GET /api/reputation/:domain/reports`

Returns up to 100 newest community submissions for the domain. Each is labeled `submittedBy: community` and `verified: false`. Returns `503` if PostgreSQL is not configured.

## `POST /api/reports`

Body example:

```json
{"domain":"shop.example","category":"refund","description":"My refund has not arrived.","evidenceUrl":"https://example.org/case"}
```

Allowed categories: `not_delivered`, `counterfeit`, `refund`, `customer_service`, `misleading_ad`, `payment`, `other`. Description is optional (up to 1500 characters), as is an HTTP(S) evidence URL. Submissions are stored as unverified community reports. Returns `201`, `400` for invalid input, or `503` without a database.

## `GET /api/reports/:id`

Returns one unverified report by numeric ID, or `404` if missing.
