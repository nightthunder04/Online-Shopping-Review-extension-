export type EvidenceSource = { name: string; url: string; verified: boolean };
export type PublicEvidence = { checkedOn: string; maxAgeDays: number; reportCount: number; summary: string; sources: EvidenceSource[]; stale: boolean };
export type Assessment = { domain: string; score: number|null; level: string; confidence: string; explanation: string[]; sources: string[]; checkedAt: string; demo: boolean; complaints: number; security: string; evidence?: PublicEvidence };
