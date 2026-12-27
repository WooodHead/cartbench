/**
 * CartBench 核心计算引擎：三步挽回盈利测算、优惠券折损分析、5,000 行弃单 CSV 体检、
 * 低于 2 KB 零脚本策略卡、JSON 流程导出与 CR01–CR10 规则检查。
 */
const PII_RE = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|\b(?:\d[ -]?){13,16}\b/i;
const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;
const NUMERIC_RE = /^-?\d+(?:\.\d+)?$/;

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function evaluateRecoveryCadence(spec) {
  const abandoned = Math.max(1, Number(spec.monthlyAbandoned) || 0);
  const aov = Math.max(1, Number(spec.avgCartUsd) || 0);
  const gmFrac = Math.min(0.95, Math.max(0.05, (Number(spec.grossMarginPct) || 0) / 100));
  const fixedCost = Math.max(0, Number(spec.fixedCostUsd) || 0);
  const consentFrac = Math.min(1, Math.max(0, (Number(spec.consentPct) ?? 100) / 100));
  const cannibalFrac = Math.min(0.9, Math.max(0, (Number(spec.cannibalPct) ?? 25) / 100));
  const reachable = abandoned * consentFrac;

  let totalOrders = 0;
  let totalGrossRev = 0;
  let totalCouponCost = 0;
  let totalCannibalLoss = 0;
  let totalMsgCost = 0;
  let totalNetProfit = 0;
  let remaining = reachable;

  const touches = (spec.touches || []).map((t) => {
    const recFrac = Math.min(0.5, Math.max(0, (Number(t.recoveryPct) || 0) / 100));
    const couponFrac = Math.min(0.6, Math.max(0, (Number(t.couponPct) || 0) / 100));
    const msgUnit = Math.max(0, Number(t.msgCostUsd) || 0);

    const orders = remaining * recFrac;
    const msgSpend = remaining * msgUnit;
    remaining = Math.max(0, remaining - orders);

    const grossRev = orders * aov;
    const discountPerOrder = aov * couponFrac;
    const couponCost = orders * discountPerOrder;
    const unitContributionBeforeCoupon = aov * gmFrac - fixedCost;
    const netBeforeCannibal = orders * (unitContributionBeforeCoupon - discountPerOrder) - msgSpend;
    const cannibalLoss = couponFrac > 0 ? orders * cannibalFrac * discountPerOrder : 0;
    const netProfit = netBeforeCannibal - cannibalLoss;

    totalOrders += orders;
    totalGrossRev += grossRev;
    totalCouponCost += couponCost;
    totalCannibalLoss += cannibalLoss;
    totalMsgCost += msgSpend;
    totalNetProfit += netProfit;

    return {
      label: t.label,
      channel: t.channel,
      couponPct: Number(t.couponPct) || 0,
      recoveryPct: Number(t.recoveryPct) || 0,
      orders: Math.round(orders * 10) / 10,
      grossRev: Math.round(grossRev),
      couponCost: Math.round(couponCost),
      cannibalLoss: Math.round(cannibalLoss),
      netProfit: Math.round(netProfit),
    };
  });

  // 对比一刀切 15% 全量发券方案，直观量化阶梯方案少损失的毛利
  const blanketOrders = reachable * Math.min(0.5, touches.reduce((s, x) => s + x.recoveryPct, 0) / 100 * 1.04);
  const blanketDiscount = aov * 0.15;
  const blanketMsg = reachable * 0.015;
  const blanketNet = blanketOrders * (aov * gmFrac - fixedCost - blanketDiscount) - blanketOrders * cannibalFrac * blanketDiscount - blanketMsg;

  return {
    reachableCarts: Math.round(reachable),
    totalOrders: Math.round(totalOrders * 10) / 10,
    blendedRecoveryPct: Math.round((totalOrders / abandoned) * 1000) / 10,
    grossRevenue: Math.round(totalGrossRev),
    couponCost: Math.round(totalCouponCost),
    cannibalLoss: Math.round(totalCannibalLoss),
    totalLeakage: Math.round(totalCouponCost + totalCannibalLoss),
    msgCost: Math.round(totalMsgCost * 100) / 100,
    netProfit: Math.round(totalNetProfit),
    netMarginPct: totalGrossRev > 0 ? Math.round((totalNetProfit / totalGrossRev) * 1000) / 10 : 0,
    blanket15NetProfit: Math.round(blanketNet),
    savedVsBlanket15: Math.round(totalNetProfit - blanketNet),
    touches,
  };
}

export function parseRfc4180Csv(text) {
  const rows = [];
  let row = [];
  let cur = '';
  let inQ = false;
  const s = String(text || '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    if (inQ) {
      if (ch === '"' && s[i + 1] === '"') { cur += '"'; i += 1; }
      else if (ch === '"') inQ = false;
      else cur += ch;
    } else if (ch === '"') inQ = true;
    else if (ch === ',') { row.push(cur); cur = ''; }
    else if (ch === '\n') {
      row.push(cur);
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
      cur = '';
    } else cur += ch;
  }
  row.push(cur);
  if (row.some((c) => c.trim() !== '')) rows.push(row);
  return rows;
}

export function auditCartsCsv(csvText, options = {}) {
  const maxRows = Number(options.maxRows) || 5000;
  const all = parseRfc4180Csv(csvText);
  if (all.length < 2) return { headers: [], rows: [], totalRows: 0, issueRows: 0, formulaCount: 0, piiCount: 0, cleanPct: 100, truncated: false };
  const headers = all[0].map((h) => h.trim().toLowerCase());
  const dataRows = all.slice(1);
  const truncated = dataRows.length > maxRows;
  const slice = dataRows.slice(0, maxRows);
  const idx = (name) => headers.indexOf(name);
  const seenIds = new Set();
  const rows = [];
  let issueRows = 0;
  let formulaCount = 0;
  let piiCount = 0;

  for (let r = 0; r < slice.length; r += 1) {
    const cols = slice[r];
    const flags = [];
    const get = (name) => {
      const i = idx(name);
      return i >= 0 ? String(cols[i] ?? '').trim() : '';
    };
    const cartId = get('cart_id');
    const sku = get('sku_summary');
    const valStr = get('cart_value');
    const daysStr = get('days_open');
    const consent = get('consent_status').toLowerCase();
    const touchesStr = get('touches_sent');
    const couponStr = get('coupon_pct');
    const note = get('note');

    if (cols.some((c) => { const t = String(c ?? '').trim(); return t && !NUMERIC_RE.test(t) && FORMULA_PREFIX_RE.test(t); })) {
      flags.push('FORMULA_RISK');
      formulaCount += 1;
    }
    if (!cartId || !sku || !valStr || !consent) flags.push('MISSING_FIELD');
    if (cartId && seenIds.has(cartId)) flags.push('DUPLICATE_CART');
    if (cartId) seenIds.add(cartId);

    const touchesNum = Number(touchesStr);
    if (consent && consent !== 'opted_in' && consent !== 'yes' && consent !== 'true' && Number.isFinite(touchesNum) && touchesNum > 0) {
      flags.push('UNCONSENTED_OUTREACH');
    }
    const cartVal = Number(valStr);
    if (Number.isFinite(cartVal) && cartVal >= 250 && Number.isFinite(touchesNum) && touchesNum === 0) {
      flags.push('HIGH_VALUE_UNATTENDED');
    }
    const daysOpen = Number(daysStr);
    if (Number.isFinite(daysOpen) && daysOpen > 30) {
      flags.push('STALE_CART_OVER_30D');
    }
    if (PII_RE.test(sku) || PII_RE.test(note) || PII_RE.test(cartId)) {
      flags.push('PII_DETECTED');
      piiCount += 1;
    }

    if (flags.length > 0) issueRows += 1;
    rows.push({
      rowNum: r + 1,
      cartId,
      sku,
      cartValue: Number.isFinite(cartVal) ? cartVal : 0,
      daysOpen: Number.isFinite(daysOpen) ? daysOpen : 0,
      consent,
      touchesSent: Number.isFinite(touchesNum) ? touchesNum : 0,
      couponPct: Number(couponStr) || 0,
      flags,
    });
  }

  return {
    headers,
    rows,
    totalRows: rows.length,
    issueRows,
    formulaCount,
    piiCount,
    cleanPct: rows.length > 0 ? Math.round(((rows.length - issueRows) / rows.length) * 100) : 100,
    truncated,
  };
}

export function exportSafeCsv(csvText) {
  const rows = parseRfc4180Csv(csvText);
  const esc = (cell) => {
    let s = String(cell ?? '');
    const t = s.trim();
    if (t && !NUMERIC_RE.test(t) && FORMULA_PREFIX_RE.test(t)) s = `'${s}`;
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  return '\uFEFF' + rows.map((r) => r.map(esc).join(',')).join('\r\n');
}

export function renderPlaybookCardHtml(spec, evalRes) {
  const name = escapeHtml(spec.skuLabel || spec.storeName || 'Cart Recovery Playbook');
  const bars = (evalRes.touches || []).map((t) => {
    const w = Math.min(100, Math.max(4, Math.round((t.orders / Math.max(1, evalRes.totalOrders)) * 100)));
    return `<div class="r"><span>${escapeHtml(t.label)}</span><i style="width:${w}%"></i><b>${escapeHtml(t.couponPct)}%</b></div>`;
  }).join('');
  return `<section class="cbc"><style>.cbc{font:12px/1.4 -apple-system,Segoe UI,sans-serif;color:#241914;max-width:340px;padding:12px;border:1px solid #e2d6c8;background:#fffdf9}.cbc .h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}.cbc strong{font-size:14px;color:#c2410c}.cbc .s{color:#0f766e;font-weight:700}.cbc .r{display:grid;grid-template-columns:30px 1fr 34px;gap:6px;align-items:center;margin:4px 0}.cbc i{display:block;height:7px;background:#c2410c;border-radius:4px}.cbc b{text-align:right;font-weight:600;color:#63534a}.cbc .d{margin:8px 0 0;font-size:10px;color:#63534a}</style><div class="h"><strong>${name}</strong><span class="s">$${evalRes.netProfit.toLocaleString()}/mo</span></div>${bars}<p class="d">Planning estimate only; sends zero messages and certifies no law.</p></section>`;
}

export function renderCadenceFlowJson(spec, evalRes) {
  return JSON.stringify({
    schemaVersion: '1.0',
    tool: 'CartBench',
    storeName: spec.storeName || '',
    monthlyAbandonedCarts: Number(spec.monthlyAbandoned) || 0,
    avgCartUsd: Number(spec.avgCartUsd) || 0,
    projectedOrdersRecovered: evalRes.totalOrders,
    projectedNetProfitUsd: evalRes.netProfit,
    blendedRecoveryPct: evalRes.blendedRecoveryPct,
    steps: (evalRes.touches || []).map((t, i) => ({
      step: i + 1,
      delay: t.label,
      channel: t.channel,
      couponPct: t.couponPct,
      estimatedOrders: t.orders,
    })),
    disclaimer: 'Planning reference only; does not send live emails/SMS or certify CAN-SPAM, TCPA, or GDPR compliance.',
  }, null, 2);
}

export function runCartChecks(spec, evalRes, csvAudit, cardHtml) {
  const bytes = new TextEncoder().encode(cardHtml || '').length;
  const touches = spec.touches || [];
  const t3Coupon = touches.length ? Number(touches[touches.length - 1].couponPct) || 0 : 0;
  const firstCoupon = touches.length ? Number(touches[0].couponPct) || 0 : 0;
  return [
    { id: 'CR01', pass: Number(spec.monthlyAbandoned) >= 1 && Number(spec.avgCartUsd) >= 1, labelEn: 'Abandoned cart volume & AOV populated', labelZh: '已填写弃单数与客单价' },
    { id: 'CR02', pass: firstCoupon === 0, labelEn: 'Touch 1 stays coupon-free (0% discount)', labelZh: '首封提醒保持零优惠券（0% 折扣）' },
    { id: 'CR03', pass: t3Coupon <= 15, labelEn: `Max coupon capped at <= 15% (${t3Coupon}%)`, labelZh: `最高折扣控制在 15% 以内（${t3Coupon}%）` },
    { id: 'CR04', pass: evalRes.netProfit > 0, labelEn: `Projected net profit positive ($${evalRes.netProfit}/mo)`, labelZh: `预估月净利润为正（$${evalRes.netProfit}）` },
    { id: 'CR05', pass: evalRes.savedVsBlanket15 >= 0, labelEn: `Beats blanket 15% coupon by $${evalRes.savedVsBlanket15}/mo`, labelZh: `优于全量 15% 券方案 $${evalRes.savedVsBlanket15}/月` },
    { id: 'CR06', pass: Number(spec.consentPct) >= 75, labelEn: `Opt-in consent reach >= 75% (${spec.consentPct}%)`, labelZh: `合规订阅比例 ≥ 75%（${spec.consentPct}%）` },
    { id: 'CR07', pass: (csvAudit?.piiCount || 0) === 0, labelEn: 'Zero emails or card PAN inside CSV', labelZh: 'CSV 表格无邮箱与卡号残留' },
    { id: 'CR08', pass: bytes > 0 && bytes < 2048, labelEn: `Zero-JS playbook card under 2 KB (${bytes} B)`, labelZh: `零脚本策略卡小于 2 KB（${bytes} B）` },
    { id: 'CR09', pass: (csvAudit?.issueRows || 0) === 0, labelEn: 'Cart export CSV audit clean (0 anomalies)', labelZh: '弃单导出表审核 0 异常' },
    { id: 'CR10', pass: Boolean(spec.attachNotice), labelEn: 'Non-legal & non-live-sending disclaimer attached', labelZh: '已附带非法律认证与不代发说明' },
  ];
}

export function buildCostMatrix() {
  return [
    { name: 'Recart: SMS & List Growth', billing: '$299 / store / mo', stores1: 10764, stores3: 32292, stores5: 53820, stores10: 107640 },
    { name: 'Poptin Pop Ups Email', billing: '$19 / store / mo', stores1: 684, stores3: 2052, stores5: 3420, stores10: 6840 },
    { name: 'Cart Recovery (Wix)', billing: '$12.99 / store / mo', stores1: 468, stores3: 1403, stores5: 2338, stores10: 4676 },
    { name: 'Woo Abandoned Cart Recovery', billing: '$79 / store / yr', stores1: 237, stores3: 711, stores5: 1185, stores10: 2370 },
    { name: 'CartBench Pro', billing: '$19 one-time', stores1: 19, stores3: 19, stores5: 19, stores10: 19 },
  ];
}
