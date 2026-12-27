/**
 * CartBench 预设业务场景与干净 / 异常示例 CSV 数据。
 */
export const PRESETS = [
  {
    id: 'apparel-boutique',
    labelEn: 'Apparel Boutique',
    labelZh: '服饰独立站',
    storeName: 'Alder Knitwear Co.',
    skuLabel: 'Merino Crewneck Cart',
    monthlyAbandoned: 1200,
    avgCartUsd: 118,
    grossMarginPct: 62,
    fixedCostUsd: 9.5,
    attachNotice: true,
    consentPct: 92,
    cannibalPct: 28,
    touches: [
      { label: '1h', channel: 'email', recoveryPct: 4.8, couponPct: 0, msgCostUsd: 0.002 },
      { label: '24h', channel: 'email', recoveryPct: 2.9, couponPct: 5, msgCostUsd: 0.002 },
      { label: '72h', channel: 'sms', recoveryPct: 2.1, couponPct: 10, msgCostUsd: 0.015 },
    ],
  },
  {
    id: 'specialty-coffee',
    labelEn: 'Specialty Coffee',
    labelZh: '精品咖啡站',
    storeName: 'RoastHouse Direct',
    skuLabel: 'Starter Roast Bundle',
    monthlyAbandoned: 2400,
    avgCartUsd: 54,
    grossMarginPct: 52,
    fixedCostUsd: 7.2,
    attachNotice: true,
    consentPct: 96,
    cannibalPct: 35,
    touches: [
      { label: '1h', channel: 'email', recoveryPct: 5.2, couponPct: 0, msgCostUsd: 0.002 },
      { label: '24h', channel: 'email', recoveryPct: 3.1, couponPct: 5, msgCostUsd: 0.002 },
      { label: '72h', channel: 'email', recoveryPct: 1.9, couponPct: 8, msgCostUsd: 0.002 },
    ],
  },
  {
    id: 'home-furniture',
    labelEn: 'Home Furniture',
    labelZh: '家居家具站',
    storeName: 'Harbor Oak Goods',
    skuLabel: 'Walnut Desk + Chair',
    monthlyAbandoned: 380,
    avgCartUsd: 420,
    grossMarginPct: 48,
    fixedCostUsd: 38.0,
    attachNotice: true,
    consentPct: 88,
    cannibalPct: 22,
    touches: [
      { label: '1h', channel: 'email', recoveryPct: 3.6, couponPct: 0, msgCostUsd: 0.003 },
      { label: '24h', channel: 'email', recoveryPct: 2.4, couponPct: 3, msgCostUsd: 0.003 },
      { label: '72h', channel: 'email', recoveryPct: 1.8, couponPct: 6, msgCostUsd: 0.003 },
    ],
  },
];

export const CLEAN_CSV = `cart_id,sku_summary,cart_value,days_open,consent_status,touches_sent,coupon_pct,note
CRT-201,Merino Crewneck Navy M,118,2,opted_in,1,0,Standard reminder queued
CRT-202,Cotton Overshirt Stone L,142,4,opted_in,2,5,Second gentle check-in
CRT-203,Wool Beanie + Scarf,76,1,opted_in,1,0,Fresh abandon within 24h
CRT-204,Twill Chore Coat Olive,189,6,opted_in,2,5,Asked about sizing fit
CRT-205,Heavyweight Tee 3-Pack,96,3,opted_in,1,0,Organic reminder only
CRT-206,Canvas Weekender Bag,210,5,opted_in,2,5,Eligible for free ship note
CRT-207,Ribbed Lounge Set Grey,134,8,opted_in,3,10,Final touch sent cleanly
CRT-208,Suede Chelsea Boot 42,225,11,opted_in,2,5,Awaiting stock check reply`;

export const ISSUE_CSV = `cart_id,sku_summary,cart_value,days_open,consent_status,touches_sent,coupon_pct,note
CRT-301,=CMD|calc,118,2,opted_in,1,0,Formula risk in sku summary
CRT-302,Merino Crewneck,118,4,unsubscribed,2,5,Should never message opted-out
CRT-303,,95,3,opted_in,1,0,Missing sku summary value
CRT-301,Duplicate Cart ID,118,2,opted_in,1,0,Duplicate cart record
CRT-305,Oak Dining Table,680,1,opted_in,0,0,High value cart untouched
CRT-306,Linen Bedding Set,220,45,opted_in,2,10,Stale cart older than 30 days
CRT-307,Travel Pack Grey,145,5,opted_in,1,0,buyer maya.lee@example.com left note`;
