import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeDomain } from './domain.js';
import { calculateAssessment } from '../services/risk.js';

test('normalizes valid domains', () => assert.equal(normalizeDomain(' Shop.Example.COM. '), 'shop.example.com'));
test('rejects URL paths, ports, and malformed hosts', () => {
  for (const value of ['https://shop.example', 'shop.example/a', 'shop.example:443', 'x..com', 'localhost']) assert.throws(() => normalizeDomain(value));
});
test('does not label missing evidence as safe', () => {
  const result = calculateAssessment('new.example');
  assert.equal(result.score, null); assert.equal(result.level, 'Insufficient Information'); assert.equal(result.confidence, 'None');
});
test('explains a configured provider result', () => {
  const result = calculateAssessment('shop.example', { security: 'malicious', sourceNames: ['Google Safe Browsing'] });
  assert.equal(result.score, 90); assert.equal(result.level, 'High observed risk');
});
