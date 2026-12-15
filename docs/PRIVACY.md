# Privacy notes

The extension checks the active page's hostname. It does not read page content, form values, checkout fields, payment details, URL paths, or query parameters. It does not maintain a browsing history. The hostname is sent to the locally configured backend to request an assessment. The backend logs HTTP method and API path, not a full browsing URL.

When `GOOGLE_SAFE_BROWSING_API_KEY` is configured, the backend submits `https://<hostname>/` to Google Safe Browsing. Review Google's terms and privacy terms before deploying this service. API keys stay in the backend environment.

Community report submissions include the chosen category, optional description, optional evidence link, and domain. They are stored only when PostgreSQL is configured. Submitted reports are identified as community submissions and are not verified. Do not submit personal information, account details, or payment data.

No external reputation provider is queried without its configuration. Missing or unavailable sources are reported as unavailable or insufficient information rather than treated as a positive result.
