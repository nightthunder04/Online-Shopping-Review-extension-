import test from 'node:test';
import assert from 'node:assert/strict';
import { getPublicReviewSnapshot } from './publicReviewSnapshot.js';

test('returns sourced Tazzo feedback as an unverified snapshot', () => {
  const evidence = getPublicReviewSnapshot('tazzo.in', Date.parse('2026-12-15T12:00:00Z'));
  assert.equal(evidence.reportCount, 3);
  assert.equal(evidence.stale, false);
  assert.equal(evidence.sources.length, 2);
  assert.ok(evidence.sources.every(source => source.verified === false));
});

test('expires the Tazzo caution snapshot after its freshness window', () => {
  const evidence = getPublicReviewSnapshot('tazzo.in', Date.parse('2027-03-16T00:00:00Z'));
  assert.equal(evidence.stale, true);
});

test('does not apply Tazzo feedback to another domain', () => {
  assert.equal(getPublicReviewSnapshot('amazon.in'), null);
});
