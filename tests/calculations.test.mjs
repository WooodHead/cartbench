import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateRecoveryCadence,
  auditCartsCsv,
  exportSafeCsv,
  renderPlaybookCardHtml,
  renderCadenceFlowJson,
  runCartChecks,
  buildCostMatrix,
} from '../src/calculations.js';
import { PRESETS, CLEAN_CSV, ISSUE_CSV } from '../src/presets.js';

test('evaluateRecoveryCadence computes exact positive net profit & beats blanket 15%', () => {
  const res = evaluateRecoveryCadence(PRESETS[0]);
  assert.equal(res.touches.length, 3);
  assert.ok(res.totalOrders > 90 && res.totalOrders < 120);
  assert.ok(res.netProfit > 0);
  assert.ok(res.savedVsBlanket15 > 0);
  assert.ok(res.blendedRecoveryPct > 7 && res.blendedRecoveryPct < 12);
});

test('evaluateRecoveryCadence handles heavy coupon cannibalization drop', () => {
  const harsh = structuredClone(PRESETS[0]);
  harsh.grossMarginPct = 22;
  harsh.touches[0].couponPct = 15;
  harsh.touches[1].couponPct = 20;
  harsh.touches[2].couponPct = 25;
  const res = evaluateRecoveryCadence(harsh);
  assert.ok(res.netProfit < evaluateRecoveryCadence(PRESETS[0]).netProfit);
  assert.ok(res.cannibalLoss > 0);
});

test('auditCartsCsv flags all 7 abandoned cart CSV hygiene defects', () => {
  const audit = auditCartsCsv(ISSUE_CSV, { maxRows: 5000 });
  const allFlags = new Set(audit.rows.flatMap((r) => r.flags));
  for (const flag of [
    'FORMULA_RISK',
    'MISSING_FIELD',
    'DUPLICATE_CART',
    'UNCONSENTED_OUTREACH',
    'HIGH_VALUE_UNATTENDED',
    'STALE_CART_OVER_30D',
    'PII_DETECTED',
  ]) {
    assert.ok(allFlags.has(flag), `Missing flag ${flag}`);
  }
  assert.ok(audit.formulaCount >= 1);
  assert.ok(audit.piiCount >= 1);
});

test('exportSafeCsv adds UTF-8 BOM and neutralizes dangerous formula prefix', () => {
  const out = exportSafeCsv(ISSUE_CSV);
  assert.ok(out.startsWith('\uFEFF'));
  assert.ok(out.includes("'=CMD|calc"));
});

test('renderPlaybookCardHtml stays under 2048 bytes, zero script, escapes HTML', () => {
  const spec = { ...PRESETS[0], skuLabel: '<Knit & Coat>' };
  const evalRes = evaluateRecoveryCadence(spec);
  const html = renderPlaybookCardHtml(spec, evalRes);
  const bytes = new TextEncoder().encode(html).length;
  assert.ok(bytes < 2048, `Card too large: ${bytes} B`);
  assert.ok(!html.includes('<script'));
  assert.ok(html.includes('&lt;Knit &amp; Coat&gt;'));
  assert.ok(html.includes('Planning estimate only'));
});

test('renderCadenceFlowJson emits valid JSON flow spec with 3 steps', () => {
  const evalRes = evaluateRecoveryCadence(PRESETS[0]);
  const parsed = JSON.parse(renderCadenceFlowJson(PRESETS[0], evalRes));
  assert.equal(parsed.tool, 'CartBench');
  assert.equal(parsed.steps.length, 3);
  assert.equal(parsed.steps[0].couponPct, 0);
});

test('runCartChecks passes 10/10 on clean preset and buildCostMatrix saves $107,621 vs Recart', () => {
  const evalRes = evaluateRecoveryCadence(PRESETS[0]);
  const audit = auditCartsCsv(CLEAN_CSV, { maxRows: 5000 });
  const card = renderPlaybookCardHtml(PRESETS[0], evalRes);
  const checks = runCartChecks(PRESETS[0], evalRes, audit, card);
  assert.equal(checks.length, 10);
  assert.equal(checks.filter((c) => c.pass).length, 10);

  const matrix = buildCostMatrix();
  assert.equal(matrix[0].stores10 - matrix[matrix.length - 1].stores10, 107621);
});
