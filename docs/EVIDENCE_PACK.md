# Project evidence pack

Prepared for independent review of the Smart Shopping Safety Checker Chrome extension and optional local API.

## Codex activity record

The retained project chat has the title **Publish shopping safety extension** and records `gpt-6-luna` with medium reasoning effort as its configured model setting. The record is dated 2026-12-15 (Asia/Kolkata). The Codex app log does not provide per-message token counts or a complete model/effort history for every turn, so this pack does not claim those figures or reproduce hidden reasoning. It records the project requests, user-visible outcomes, and capabilities that can be verified from the saved project history.

| Local time | User objective | Recorded outcome |
| --- | --- | --- |
| 17:00 | Publish the project under the user's GitHub identity, make it public, and protect crucial information. | Reviewed and committed source, set the Git author to the supplied GitHub handle with a noreply address, scanned for credentials, and pushed to the public repository. |
| 17:25 | Add repository agent guidance. | Added root `AGENTS.md` covering privacy, security, implementation, and development conventions; pushed it. |
| 17:28 | Test sites, add screenshots, and look for named or hashtagged social posts. | Browser-assisted checks and public-source research were attempted. The saved old Tazzo image showed the earlier insufficient-information state and was excluded from the new release. Searches found Trustpilot and a consumer-forum complaint; no indexed Reddit, X, or Instagram result surfaced in the searches recorded. Facebook search was inaccessible. |
| 17:46 | Fix Tazzo still showing insufficient information despite negative feedback. | Added a dated, source-linked Tazzo evidence snapshot, Caution state, visible report summary and links, and regression tests. Unsupported domains remain insufficient information. |
| 18:03 | Ask how GeeksforGeeks reviewers could review the project. | Recommended sharing the public repository with focused review questions and clear limitations. |
| 18:10 onward | Create the Codex evidence pack and provide a runnable release link. | Prepared this pack and published a downloadable local-run release, with quick-start steps. |

The saved record is a project activity summary, not an exhaustive transcript of every internal tool event. Model reasoning, hidden prompts, secrets, personal contact data, and token accounting are not included.

## Lifecycle and Codex capabilities used

| Stage | Evidence |
| --- | --- |
| Understand | Clarified a public shopping risk checker, evidence scope, browser testing, privacy expectations, and the GeeksforGeeks review goal. |
| Plan | Inspected the repository guidance, extension/backend split, source boundaries, and release requirements before packaging. |
| Build | Edited TypeScript/React popup and content notice, Express assessment behavior, typed evidence records, docs, and regression tests. |
| Test | Ran the backend unit/API tests and extension/backend build; checked source for credential patterns and inspected Git diffs. |
| Review | Reviewed public feedback sources as unverified allegations; checked limitations, host scoping, stale-snapshot handling, privacy boundary, and release contents. |
| Document | Maintained `README.md`, `AGENTS.md`, API/privacy docs, this evidence pack, and the release `QUICKSTART.md`. |
| Ship | Pushed source to the public GitHub repository and published the v1.0.0 ZIP artifact. |
| Automate | No scheduled task or CI workflow was added. Automation remains a future project capability, not a completed lifecycle stage. |

Codex capabilities evidenced in the saved work include repository/file inspection, code editing, terminal commands, test/build execution, browser-assisted research and validation, source-control commit/push, secret-pattern scanning, and document/release preparation. This pack does not claim any capability that is not recorded in the project history.

## Project

- **Repository:** [nightthunder04/Online-Shopping-Review-extension-](https://github.com/nightthunder04/Online-Shopping-Review-extension-)
- **Product:** Chrome Manifest V3 extension with a local Express API.
- **Purpose:** Show an advisory shopping site assessment with its available evidence. The extension never blocks shopping or checkout.
- **Runnable package:** GitHub Release ZIP, with installation steps in [`QUICKSTART.md`](../QUICKSTART.md).

## What the implementation demonstrates

1. **Evidence-aware states:** A dated source snapshot for `tazzo.in` returns `Caution` with low confidence, no numeric score, a summary, and links. Each report is explicitly described as unverified.
2. **No invented coverage:** A domain with no configured evidence remains `Insufficient Information`; missing provider data is not presented as a clean bill of health.
3. **User-visible notice:** The extension content script can display a non-blocking, dismissible caution notice. The popup exposes the evidence and source links.
4. **Privacy boundary:** The extension checks the active hostname only. It does not inspect page content, form fields, checkout values, or URL paths and query strings.
5. **Optional providers:** Safe Browsing credentials stay in the backend environment. PostgreSQL-backed community allegations are separately marked unverified.

## Evidence included

The Tazzo snapshot is a small, manually reviewed sample, checked on 2026-12-15 and configured to stop contributing to caution scoring after 90 days:

- [Trustpilot profile for Tazzo](https://ca.trustpilot.com/review/tazzo.in): two one-star reviews described delivery and customer support problems. Reviews are individual allegations and may not represent typical customer experience.
- [Legal Connect consumer forum page for Tazzo](https://legalconnect.help/forum/company/tazzo): one user-submitted non-delivery complaint. It is unverified.

These sources support a caution prompt only. They do not establish that the seller committed fraud. The project does not currently scrape Twitter/X, Instagram, Facebook, Reddit, or arbitrary sites in real time.

## Reproducible checks

From the source repository:

```powershell
npm test
npm run build
```

The backend test suite has 8 tests covering the assessment endpoint, the Tazzo evidence response, snapshot expiry, domain scoping, input validation, and insufficient-information behavior. The extension build runs TypeScript checks and bundles the Manifest V3 extension.

Manual smoke check:

1. Follow [`QUICKSTART.md`](../QUICKSTART.md) to run the API and load the unpacked extension.
2. On `tazzo.in`, verify the popup reports `Caution`, shows three reports, displays the unverified caveat and source links, and leaves the numeric score blank.
3. On an unsupported hostname, verify the popup reports `Insufficient Information`.

## Known limits

- Only Tazzo has the included manually reviewed feedback snapshot. Other websites do not receive social or review-site coverage from this snapshot.
- Safe Browsing is not configured by default; a provider API key is required for live checks.
- The sample of public feedback is small, unverified, and may be incomplete. Snapshot freshness is limited to 90 days.
- Community report persistence requires PostgreSQL. User-submitted reports are allegations and are not moderated or independently verified by this prototype.
- The release is a local-run extension plus local API, not a hosted public service. A backend deployment requires an operator to configure hosting, credentials, CORS, privacy terms, and abuse controls.

## Files to inspect

- [`extension/src/main.tsx`](../extension/src/main.tsx) — popup and evidence presentation.
- [`extension/src/content.ts`](../extension/src/content.ts) — non-blocking page notice.
- [`backend/src/providers/publicReviewSnapshot.js`](../backend/src/providers/publicReviewSnapshot.js) — dated snapshot and expiry rule.
- [`backend/src/app.js`](../backend/src/app.js) — API assessment behavior.
- [`backend/src/app.test.js`](../backend/src/app.test.js) and [`backend/src/providers/publicReviewSnapshot.test.js`](../backend/src/providers/publicReviewSnapshot.test.js) — regression coverage.
- [`docs/PRIVACY.md`](PRIVACY.md) and [`AGENTS.md`](../AGENTS.md) — privacy and project handling rules.
