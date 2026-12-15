CREATE TABLE IF NOT EXISTS reports (
 id BIGSERIAL PRIMARY KEY,
 domain TEXT NOT NULL,
 category TEXT NOT NULL CHECK (category IN ('not_delivered','counterfeit','refund','customer_service','misleading_ad','payment','other')),
 description TEXT NOT NULL DEFAULT '' CHECK (length(description) <= 1500),
 evidence_url TEXT,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS reports_domain_created_idx ON reports(domain, created_at DESC);
