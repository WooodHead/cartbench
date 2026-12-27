/**
 * CartBench 静态页面模板渲染器：温暖陶土橙（#C2410C）+ 铜绿青（#0F766E）+ 暖砂米白（#FAF6F1），
 * 不对称双栏首屏三步挽回实时模拟卡，无紫色、无左侧彩条、无卡片嵌套。
 */
import { SITE } from '../src/identity.js';
import { PRESETS } from '../src/presets.js';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const CSS = `
:root{
  --bg:#FAF6F1;--surface:#FFFDF9;--tray:#F0E8DE;--ink:#241914;--ink-2:#63534A;--line:#E2D6C8;
  --accent:#C2410C;--accent-h:#9A3412;--accent-soft:#FCECE4;--teal:#0F766E;--teal-soft:#E6F4F1;
  --ok:#15803D;--ok-soft:#E7F5EC;--warn:#B45309;--warn-soft:#FEF3C7;--bad:#BE123C;--bad-soft:#FCE8EC;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;overflow-x:clip;background:var(--bg);color:var(--ink);font:15px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
a{color:var(--accent);text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:1160px;margin:0 auto;padding:0 20px}
.nav{background:var(--surface);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:20}
.nav-in{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px;flex-wrap:wrap;padding:8px 0}
.brand{display:inline-flex;align-items:center;gap:10px;color:var(--ink);font-weight:750;font-size:17px;white-space:nowrap}
.brand img{width:28px;height:28px;border-radius:6px;display:block}
.nav-links{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.nav-links a{color:var(--ink-2);font-weight:500;font-size:14px;white-space:nowrap}
.nav-links a:hover{color:var(--ink);text-decoration:none}
.nav-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:8px 14px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:600 13.5px/1.2 inherit;cursor:pointer;white-space:nowrap}
.btn:hover{border-color:var(--ink-2);text-decoration:none}
.btn-pri{background:var(--accent);border-color:var(--accent);color:#FFFDF9}
.btn-pri:hover{background:var(--accent-h);border-color:var(--accent-h);color:#FFFDF9}
.btn-dark{background:var(--ink);border-color:var(--ink);color:#FFFDF9}
.btn-dark:hover{opacity:.92;color:#FFFDF9}
.eyebrow{display:inline-block;padding:4px 10px;border-radius:999px;background:var(--accent-soft);color:var(--accent);font-size:12px;font-weight:650;margin-bottom:14px}
h1{font-style:normal;font-size:clamp(30px,4.2vw,46px);line-height:1.12;letter-spacing:-0.025em;margin:0 0 14px;overflow-wrap:anywhere;min-width:0}
h2{font-style:normal;font-size:clamp(22px,2.8vw,28px);line-height:1.25;margin:0 0 14px;letter-spacing:-0.015em;overflow-wrap:anywhere}
h3{font-style:normal;font-size:17px;line-height:1.35;margin:0 0 8px}
.lead{color:var(--ink-2);font-size:16px;max-width:56ch;margin:0 0 20px}
.hero-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:32px;align-items:start;padding:44px 0 36px}
.chip-row{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 18px}
.chip{padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink-2);font:600 13px/1.2 inherit;cursor:pointer;white-space:nowrap}
.chip.is-on{background:var(--ink);border-color:var(--ink);color:#FFFDF9}
.cb-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:22px}
.cb-card-flush{border:none;box-shadow:0 1px 4px rgba(36,25,20,.08)}
.cb-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap}
.cb-sliders{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px 16px;margin-bottom:16px}
.cb-sl label{display:flex;justify-content:space-between;font-size:12.5px;color:var(--ink-2);margin-bottom:4px;font-weight:600}
.cb-sl label b{color:var(--ink)}
.cb-sl input[type=range]{width:100%;accent-color:var(--accent)}
.kpi-tray{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin-bottom:14px}
.kpi-cell{background:var(--tray);border-radius:9px;padding:12px 14px}
.kpi-lbl{font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--ink-2)}
.kpi-val{font-size:24px;font-weight:800;line-height:1.15;color:var(--ink);margin-top:4px}
.kpi-val.is-accent{color:var(--accent)}
.cb-bars{background:var(--tray);border-radius:9px;padding:12px 14px;margin-bottom:10px}
.cb-bar-row{display:grid;grid-template-columns:86px minmax(0,1fr) 44px;gap:10px;align-items:center;margin:6px 0;font-size:12.5px}
.cb-bar-lbl{color:var(--ink);font-weight:600;white-space:nowrap}
.cb-bar-track{height:9px;background:#E2D6C8;border-radius:999px;overflow:hidden}
.cb-bar-track i{display:block;height:100%;background:var(--accent);border-radius:999px}
.cb-bar-val{text-align:right;font-weight:700;color:var(--ink-2)}
.muted-note{font-size:12.5px;color:var(--ink-2);margin:0}
.teal-note{font-size:13px;font-weight:650;color:var(--teal);margin:0 0 10px}
.ed-band{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:32px;padding:24px 0 42px;align-items:start}
.num-list{display:flex;flex-direction:column;gap:18px}
.num-item{display:grid;grid-template-columns:36px minmax(0,1fr);gap:12px;align-items:start}
.num-idx{font-size:13px;font-weight:800;color:var(--accent);background:var(--accent-soft);border-radius:7px;height:30px;display:flex;align-items:center;justify-content:center}
.num-item p{margin:4px 0 0;color:var(--ink-2);font-size:14px}
.table-wrap{width:100%;overflow-x:auto;border:1px solid var(--line);border-radius:10px;background:var(--surface)}
.cb-card .table-wrap{border:none;border-radius:8px}
table{width:100%;border-collapse:collapse;font-size:13.5px}
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}
th{background:var(--tray);font-size:12px;text-transform:uppercase;letter-spacing:.03em;color:var(--ink-2)}
tr:last-child td{border-bottom:none}
tr.is-us td{background:var(--accent-soft);font-weight:700}
.guide-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding-bottom:44px}
.guide-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:18px;display:flex;flex-direction:column;gap:8px}
.guide-card p{margin:0;color:var(--ink-2);font-size:13.5px}
.pill-badge{display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;font-size:11.5px;font-weight:700;white-space:nowrap}
.pill-badge.is-ok{background:var(--ok-soft);color:var(--ok)}
.pill-badge.is-warn{background:var(--warn-soft);color:var(--warn)}
.pill-badge.is-bad{background:var(--bad-soft);color:var(--bad)}
.app-top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:28px 0 14px;flex-wrap:wrap}
.cb-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.cb-tab{padding:8px 14px;border-radius:8px;border:none;background:var(--tray);color:var(--ink-2);font:650 13.5px/1.2 inherit;cursor:pointer;white-space:nowrap}
.cb-tab.is-on{background:var(--ink);color:#FFFDF9}
.app-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:20px;align-items:start}
.form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:16px}
.field label{display:block;font-size:12px;font-weight:700;color:var(--ink-2);margin-bottom:4px}
.field input,.field select,textarea{width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:7px;background:var(--surface);color:var(--ink);font:14px/1.4 inherit}
.in-sm{width:100%;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--surface);color:var(--ink);font:13.5px/1.3 inherit}
.cb-check-row{display:flex;align-items:center;gap:12px;padding:9px 12px;background:var(--tray);border-radius:8px;margin-bottom:8px;font-size:13.5px}
.cb-check-id{font-weight:800;color:var(--accent);min-width:44px}
.cb-check-lbl{flex:1;min-width:0}
.csv-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
.tray-box{background:var(--tray);border-radius:10px;padding:16px;margin-bottom:14px}
.code-box{width:100%;min-height:110px;font:12.5px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:10px;margin:6px 0 12px}
.btn-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.article-wrap{max-width:780px;margin:0 auto;padding:34px 0 56px}
article table{margin:16px 0}
article details{background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:12px 14px;margin:10px 0}
article summary{font-weight:700;cursor:pointer}
.pricing-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;max-width:860px;margin:24px auto 52px}
.price-num{font-size:40px;font-weight:850;color:var(--ink);margin:8px 0}
.foot{border-top:1px solid var(--line);padding:22px 0;margin-top:32px;color:var(--ink-2);font-size:12.5px}
.foot-in{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:center}
.foot-links{display:flex;gap:16px;flex-wrap:wrap}
.foot-links a{color:var(--ink-2)}
@media(max-width:900px){
  .hero-split,.ed-band,.app-grid,.pricing-grid{grid-template-columns:minmax(0,1fr)}
  .guide-grid{grid-template-columns:minmax(0,1fr)}
  .csv-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:520px){
  .cb-sliders,.form-grid,.kpi-tray{grid-template-columns:minmax(0,1fr)}
  .wrap{padding:0 14px}
}
`;

function layout({ lang, title, desc, path, body, script = '', jsonLd = '' }) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const switchHref = zh ? (path.replace(/^\/zh/, '') || '/') : (path === '/' ? '/zh' : `/zh${path}`);
  const switchLbl = zh ? 'EN' : '中文';
  return `<!doctype html>
<html lang="${zh ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} — ${SITE.name}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE.origin}${path}">
<link rel="icon" type="image/png" href="/assets/favicon-64.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<meta property="og:title" content="${esc(title)} — ${SITE.name}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE.origin}/assets/logo-512.png">
<style>${CSS}</style>
${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ''}
</head>
<body>
<header class="nav"><div class="wrap nav-in">
  <a class="brand" href="${base || '/'}"><img src="/assets/favicon-64.png" alt="${SITE.name}" width="28" height="28"><span>${SITE.name}</span></a>
  <nav class="nav-links">
    <a href="${base}/app">${zh ? '工作台' : 'Workbench'}</a>
    <a href="${base}/guides">${zh ? '指南' : 'Guides'}</a>
    <a href="${base}/pricing">${zh ? '定价 ($19)' : 'Pricing ($19)'}</a>
  </nav>
  <div class="nav-actions">
    <a class="btn" href="${switchHref}">${switchLbl}</a>
    <button type="button" class="btn" id="top-login">${zh ? '登录' : 'Sign in'}</button>
    <a class="btn btn-dark" href="${base}/app">${zh ? '打开工具' : 'Open App'}</a>
  </div>
</div></header>
<main class="wrap">${body}</main>
<footer class="foot"><div class="wrap foot-in">
  <span>© 2026 ${SITE.name} · ${zh ? '仅作弃单挽回估算与本地表格检查，不代发消息，不构成 CAN-SPAM / TCPA / GDPR 法律认证。' : 'Planning math & CSV hygiene only — sends zero messages and certifies no marketing law.'}</span>
  <div class="foot-links">
    <a href="${base}/guides">${zh ? '指南' : 'Guides'}</a>
    <a href="${base}/pricing">${zh ? '定价' : 'Pricing'}</a>
    <a href="${base}/privacy">${zh ? '隐私' : 'Privacy'}</a>
    <a href="${base}/terms">${zh ? '条款' : 'Terms'}</a>
    <a href="mailto:${SITE.email}">${SITE.email}</a>
  </div>
</div></footer>
<script type="module" src="/src/login.js"></script>
${script}
</body></html>`;
}

export function renderLanding(lang, guides) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const body = `
<section class="hero-split">
  <div>
    <span class="eyebrow">${zh ? '浏览器本地运行 · 无月费 · $19 一次买断' : 'Browser RAM only · Zero renewals · $19 once'}</span>
    <h1>${zh ? '挽回弃单营收，别白白亏掉毛利' : 'Recover abandoned carts without giving away margin'}</h1>
    <p class="lead">${zh ? '面向独立站卖家与代运营团队。测算 1h / 24h / 72h 三步挽回净利与优惠券折损，本地审核 5,000 行弃单表，导出不足 2 KB 零脚本策略卡。' : 'Built for DTC stores and retention agencies. Model 1h / 24h / 72h recovery net profit, spot coupon leakage, audit 5,000 cart CSV rows locally, and export <2 KB zero-JS cards.'}</p>
    <div class="chip-row">
      ${PRESETS.map((p, i) => `<button type="button" class="chip${i === 0 ? ' is-on' : ''}" data-hero-preset="${p.id}">${esc(zh ? p.labelZh : p.labelEn)}</button>`).join('')}
    </div>
    <div class="btn-row">
      <a class="btn btn-pri" href="${base}/app">${zh ? '打开免费工作台 →' : 'Open Free Workbench →'}</a>
      <a class="btn" href="${base}/pricing">${zh ? '查看定价 ($19 买断)' : 'Pricing ($19 once)'}</a>
    </div>
  </div>
  <div class="cb-card" id="hero-cadence-card">
    <div class="cb-head">
      <strong>${zh ? '三步弃单挽回盈利模拟' : 'Live 3-Touch Recovery Cadence'}</strong>
      <span class="pill-badge is-ok">${zh ? '实时演算' : 'LIVE MATH'}</span>
    </div>
    <div class="cb-sliders">
      <div class="cb-sl"><label><span>${zh ? '月弃单数' : 'Monthly Abandoned'}</span><b id="lbl-abandoned">1,200</b></label><input id="sl-abandoned" type="range" min="100" max="5000" step="50" value="1200"></div>
      <div class="cb-sl"><label><span>${zh ? '平均客单价' : 'Avg Cart Value'}</span><b id="lbl-aov">$118</b></label><input id="sl-aov" type="range" min="25" max="600" step="5" value="118"></div>
      <div class="cb-sl"><label><span>${zh ? '商品毛利率' : 'Gross Margin %'}</span><b id="lbl-gm">62%</b></label><input id="sl-gm" type="range" min="20" max="85" step="1" value="62"></div>
      <div class="cb-sl"><label><span>${zh ? '第 3 封券折扣' : 'Touch-3 Coupon %'}</span><b id="lbl-t3">10%</b></label><input id="sl-t3" type="range" min="0" max="25" step="1" value="10"></div>
    </div>
    <div class="kpi-tray">
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '预估月净利' : 'NET PROFIT / MO'}</div><div class="kpi-val is-accent" id="hk-profit">$0</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '挽回订单数' : 'RECOVERED ORDERS'}</div><div class="kpi-val" id="hk-orders">0</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '折扣与折损' : 'COUPON LEAKAGE'}</div><div class="kpi-val" id="hk-leak">$0</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '综合挽回率' : 'BLENDED RECOVERY'}</div><div class="kpi-val" id="hk-rate">0%</div></div>
    </div>
    <p class="teal-note" id="hk-saved"></p>
    <div class="cb-bars" id="hero-bars"></div>
    <p class="muted-note">${zh ? '仅作盈利估算与表格卫生检查，不连接发信通道。' : 'Arithmetic planning only — sends zero live emails or SMS.'}</p>
  </div>
</section>

<section class="ed-band">
  <div>
    <h2>${zh ? '全量发 15% 券，还是分步 0% / 5% / 10%？' : 'Blanket 15% coupon vs tiered 0% / 5% / 10%'}</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>${zh ? '对比项' : 'Metric'}</th><th>${zh ? '全量 15% 券' : 'Blanket 15%'}</th><th>${zh ? '阶梯 0/5/10%' : 'Tiered 0/5/10%'}</th></tr></thead>
      <tbody>
        <tr><td>${zh ? '第 1 封提醒' : 'Touch 1 (1h)'}</td><td>${zh ? '立即给 15% 券' : '15% off right away'}</td><td>${zh ? '纯提醒 0% 券' : 'Pure reminder (0%)'}</td></tr>
        <tr><td>${zh ? '本来会买的人' : 'Full-price buyers'}</td><td>${zh ? '白亏 15% 毛利' : 'Lose 15% margin'}</td><td>${zh ? '大部分原价成交' : 'Pay full price'}</td></tr>
        <tr><td>${zh ? '三年工具开销（10 店）' : '3-yr software (10 stores)'}</td><td>${zh ? '最高 $107,640（Recart）' : 'Up to $107,640 (Recart)'}</td><td><strong>${zh ? '$19 一次买断' : '$19 one-time'}</strong></td></tr>
      </tbody>
    </table></div>
  </div>
  <div class="num-list">
    <div class="num-item"><div class="num-idx">01</div><div><h3>${zh ? '算清真实净利与优惠折损' : 'Price true net profit, not gross revenue'}</h3><p>${zh ? '把毛利率、履约成本、发券让利和“本来会原价下单”的折损一并扣除，杜绝亏本挽回。' : 'Deduct COGS, fulfillment cost, coupon spend, and cannibalized full-price buyers before sending discounts.'}</p></div></div>
    <div class="num-item"><div class="num-idx">02</div><div><h3>${zh ? '浏览器本地审核 5,000 行弃单表' : 'Audit 5,000 cart CSV rows in RAM'}</h3><p>${zh ? '自动标出退订误发、重复订单、高价漏跟进、超 30 天陈旧单、公式风险和邮箱卡号残留。' : 'Flag unsubscribed contacts, duplicates, high-value gaps, stale 30-day carts, formulas, and stray PII offline.'}</p></div></div>
    <div class="num-item"><div class="num-idx">03</div><div><h3>${zh ? '轻巧导出策略卡与流程配置' : 'Ship <2 KB zero-JS cards & JSON flows'}</h3><p>${zh ? '生成不含任何进货成本和客户隐私的静态策略卡、标准 JSON 步骤文件和 90 天只读简报。' : 'Export clean HTML summary cards, import-ready JSON cadence steps, and 90-day revocable briefs.'}</p></div></div>
  </div>
</section>

<section>
  <h2>${zh ? '实用专题指南' : 'Practical Guides'}</h2>
  <div class="guide-grid">
    ${guides.map((g) => `<a class="guide-card" href="${base}/guides/${g.slug}"><h3>${esc(zh ? g.titleZh : g.titleEn)}</h3><p>${esc(zh ? g.descZh : g.descEn)}</p></a>`).join('')}
  </div>
</section>`;
  return layout({
    lang,
    title: zh ? '弃单挽回节奏、净利测算与 5,000 行 CSV 审核工作台' : 'Abandoned Cart Recovery Cadence, Margin & CSV Audit Workbench',
    desc: zh ? '本地测算 1h/24h/72h 弃单挽回净利与优惠券折损，审核 5,000 行弃单表格并导出不足 2 KB 静态策略卡。' : 'Model 1h/24h/72h abandoned cart recovery margins, audit 5,000 CSV rows privately in RAM, and export <2 KB zero-JS playbook cards.',
    path: base || '/',
    body,
    script: '<script type="module" src="/src/landing.js"></script>',
  });
}

export function renderApp(lang) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const body = `
<div class="app-top">
  <h1>${zh ? '弃单挽回与毛利工作台' : 'Cart Recovery & Margin Workbench'}</h1>
  <div class="btn-row">
    <span class="pill-badge is-warn" id="plan-badge">${zh ? '免费 · 上限 20 行' : 'Free · 20-row cap'}</span>
    <button type="button" class="btn btn-pri" data-checkout-pro>${zh ? '购买 Pro ($19)' : 'Buy Pro ($19)'}</button>
  </div>
</div>
<div class="cb-tabs">
  <button type="button" class="cb-tab is-on" data-tab="sim">${zh ? '1. 节奏与净利' : '1. Cadence & Profit'}</button>
  <button type="button" class="cb-tab" data-tab="qa">${zh ? '2. CR01–CR10 与成本' : '2. CR01–CR10 & Cost'}</button>
  <button type="button" class="cb-tab" data-tab="csv">${zh ? '3. 弃单表审核' : '3. Cart CSV'}</button>
  <button type="button" class="cb-tab" data-tab="card">${zh ? '4. 策略卡与 JSON' : '4. Card & JSON'}</button>
</div>
<div class="chip-row">
  ${PRESETS.map((p, i) => `<button type="button" class="chip${i === 0 ? ' is-on' : ''}" data-preset="${p.id}">${esc(zh ? p.labelZh : p.labelEn)}</button>`).join('')}
</div>

<div data-panel="sim">
  <div class="app-grid">
    <div class="cb-card">
      <div class="form-grid">
        <div class="field"><label>${zh ? '店铺名称' : 'Store Name'}</label><input id="in-store" type="text"></div>
        <div class="field"><label>${zh ? '核心场景 / 商品' : 'Playbook Label'}</label><input id="in-sku" type="text"></div>
        <div class="field"><label>${zh ? '月弃单数' : 'Monthly Abandoned'}</label><input id="in-abandoned" type="number" min="1"></div>
        <div class="field"><label>${zh ? '平均客单价 ($)' : 'Avg Cart Value ($)'}</label><input id="in-aov" type="number" min="1"></div>
        <div class="field"><label>${zh ? '毛利率 (%)' : 'Gross Margin (%)'}</label><input id="in-gm" type="number" min="5" max="95"></div>
        <div class="field"><label>${zh ? '单笔固定履约费 ($)' : 'Fixed Fulfill Cost ($)'}</label><input id="in-fixed" type="number" min="0" step="0.5"></div>
        <div class="field"><label>${zh ? '订阅同意比例 (%)' : 'Opt-In Consent (%)'}</label><input id="in-consent" type="number" min="0" max="100"></div>
        <div class="field"><label>${zh ? '原价买家折损率 (%)' : 'Coupon Cannibal (%)'}</label><input id="in-cannibal" type="number" min="0" max="90"></div>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>${zh ? '节点' : 'Step'}</th><th>${zh ? '通道' : 'Channel'}</th><th>${zh ? '挽回率 %' : 'Recovery %'}</th><th>${zh ? '折扣券 %' : 'Coupon %'}</th></tr></thead>
        <tbody id="touch-rows"></tbody>
      </table></div>
      <p style="margin:12px 0 0;font-size:13px"><label><input type="checkbox" id="in-notice" checked> ${zh ? '附带非法律认证与不代发说明' : 'Attach non-legal & non-live-sending disclaimer'}</label></p>
    </div>
    <div class="cb-card">
      <div class="cb-head"><strong>${zh ? '挽回盈利摘要' : 'Recovery Profit Summary'}</strong><span class="pill-badge is-ok" id="sum-badge">PROFITABLE</span></div>
      <div class="kpi-tray">
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '预估月净利' : 'NET PROFIT / MO'}</div><div class="kpi-val is-accent" id="sum-profit">$0</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '挽回订单' : 'ORDERS'}</div><div class="kpi-val" id="sum-orders">0</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '综合挽回率' : 'RECOVERY %'}</div><div class="kpi-val" id="sum-rate">0%</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '优惠与折损' : 'LEAKAGE'}</div><div class="kpi-val" id="sum-leak">$0</div></div>
      </div>
      <p class="teal-note" id="sum-saved"></p>
      <div class="cb-bars" id="sum-bars"></div>
    </div>
  </div>
</div>

<div data-panel="qa" hidden>
  <div class="cb-card" style="margin-bottom:18px">
    <div class="cb-head"><strong>${zh ? 'CR01–CR10 挽回方案核查' : 'CR01–CR10 Recovery Checks'}</strong><span class="pill-badge is-ok" id="qa-summary">10/10</span></div>
    <div id="qa-list"></div>
  </div>
  <div class="cb-card">
    <h3 style="margin-bottom:12px">${zh ? '4×4 三年弃单插件费用对比' : '4×4 Three-Year Cart SaaS Cost Matrix'}</h3>
    <div class="table-wrap"><table>
      <thead><tr><th>${zh ? '方案' : 'Product'}</th><th>${zh ? '计费' : 'Billing'}</th><th>${zh ? '1 店' : '1 Store'}</th><th>${zh ? '3 店' : '3 Stores'}</th><th>${zh ? '5 店' : '5 Stores'}</th><th>${zh ? '10 店' : '10 Stores'}</th></tr></thead>
      <tbody id="cost-body"></tbody>
    </table></div>
  </div>
</div>

<div data-panel="csv" hidden>
  <div class="cb-card">
    <div class="cb-head"><strong>${zh ? '本地弃单 CSV 审核（上限 5,000 行）' : 'Bulk Cart CSV Audit (up to 5,000 rows)'}</strong><button type="button" class="btn btn-pri" id="btn-export-csv">${zh ? '导出安全 CSV' : 'Export Safe CSV'}</button></div>
    <div class="btn-row" style="margin-bottom:10px">
      <input type="file" id="csv-file" accept=".csv,text/csv" hidden>
      <button type="button" class="btn" id="btn-file-csv">${zh ? '上传本地 CSV' : 'Upload Local CSV'}</button>
      <button type="button" class="btn" id="btn-load-clean">${zh ? '载入干净示例' : 'Load Clean Sample'}</button>
      <button type="button" class="btn" id="btn-load-issue">${zh ? '载入异常示例' : 'Load Issue Demo'}</button>
    </div>
    <textarea id="csv-input" rows="7" style="font:12.5px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace"></textarea>
    <p class="teal-note" id="csv-trunc" style="margin-top:6px"></p>
    <div class="csv-kpis">
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '总行数' : 'ROWS'}</div><div class="kpi-val" id="csv-rows">0</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '异常行' : 'ISSUES'}</div><div class="kpi-val" id="csv-issues">0</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '公式风险' : 'FORMULA'}</div><div class="kpi-val" id="csv-formula">0</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '干净占比' : 'CLEAN %'}</div><div class="kpi-val" id="csv-clean">100%</div></div>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>#</th><th>ID</th><th>${zh ? '金额' : 'Value'}</th><th>${zh ? '同意状态' : 'Consent'}</th><th>${zh ? '触碰次数' : 'Touches'}</th><th>${zh ? '标记' : 'Flags'}</th></tr></thead>
      <tbody id="csv-tbody"></tbody>
    </table></div>
  </div>
</div>

<div data-panel="card" hidden>
  <div class="cb-card cb-card-flush">
    <div class="cb-head"><strong>${zh ? '零脚本弃单策略卡（低于 2 KB）' : 'Zero-JS Playbook Card (<2 KB)'}</strong><span class="pill-badge is-ok" id="card-bytes">0 B</span></div>
    <div class="tray-box" id="card-preview"></div>
    <label style="font-size:12.5px;font-weight:700">${zh ? 'HTML 卡片代码' : 'HTML Card Snippet'}</label>
    <textarea class="code-box" id="card-html-box" readonly></textarea>
    <label style="font-size:12.5px;font-weight:700">${zh ? '导入用 JSON 节奏配置' : 'Cadence Flow JSON'}</label>
    <textarea class="code-box" id="json-box" readonly></textarea>
    <div class="btn-row">
      <button type="button" class="btn btn-dark" id="btn-copy-html">${zh ? '复制 HTML' : 'Copy HTML'}</button>
      <button type="button" class="btn" id="btn-copy-json">${zh ? '复制 JSON' : 'Copy JSON'}</button>
      <button type="button" class="btn" id="btn-dl-json">${zh ? '下载 JSON' : 'Download JSON'}</button>
      <button type="button" class="btn btn-pri" id="btn-create-share">${zh ? '生成 90 天简报' : 'Create 90-Day Share'}</button>
    </div>
    <p class="muted-note" id="share-result" style="margin-top:10px"></p>
  </div>
</div>`;
  return layout({
    lang,
    title: zh ? '弃单挽回与毛利工作台' : 'Cart Recovery & Margin Workbench',
    desc: zh ? '编辑三步挽回节点，执行十项检查、5,000 行 CSV 审核与零脚本策略卡导出。' : 'Edit 3-touch recovery steps, verify CR01–CR10, audit 5,000 cart CSV rows, and export <2 KB HTML cards.',
    path: `${base}/app`,
    body,
    script: '<script type="module" src="/src/studio.js"></script>',
  });
}

export function renderPricing(lang) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const body = `
<div style="text-align:center;padding:38px 0 8px">
  <h1>${zh ? '简单直白的一次买断定价' : 'One honest flat price — zero renewals'}</h1>
  <p class="lead" style="margin:0 auto">${zh ? `所有网页工具均不超过 $20。使用优惠码 ${SITE.promoCode} 实付 $${SITE.promoPriceUsd}。` : `Pay once, keep forever. Apply ${SITE.promoCode} for $${SITE.promoPriceUsd} at checkout.`}</p>
</div>
<div class="pricing-grid">
  <div class="cb-card">
    <h3>${zh ? '免费体验版' : 'Free'}</h3>
    <div class="price-num">$0</div>
    <p class="muted-note" style="margin-bottom:16px">${zh ? '无需注册即可使用全部计算与导出草稿。' : 'Full interactive calculator with zero signup.'}</p>
    <ul>
      <li>${zh ? '三步弃单挽回盈利模拟器' : '3-touch recovery profit simulator'}</li>
      <li>${zh ? 'CR01–CR10 核查与三年费用表' : 'CR01–CR10 checks & 3-year cost matrix'}</li>
      <li>${zh ? '最多 20 行 CSV 预览' : 'Up to 20-row CSV preview'}</li>
      <li>${zh ? '低于 2 KB 策略卡与 JSON 导出' : '<2 KB HTML card & JSON flow export'}</li>
    </ul>
    <a class="btn" href="${base}/app" style="margin-top:12px">${zh ? '立即免费使用' : 'Open Free App'}</a>
  </div>
  <div class="cb-card">
    <div class="cb-head"><h3 style="margin:0">CartBench Pro</h3><span class="pill-badge is-ok">${zh ? '一次买断' : 'ONE-TIME'}</span></div>
    <div class="price-num">$${SITE.priceUsd}</div>
    <p class="muted-note" style="margin-bottom:16px">${zh ? `优惠码 ${SITE.promoCode} 折后 $${SITE.promoPriceUsd} · 永久可用` : `With ${SITE.promoCode}: $${SITE.promoPriceUsd} · yours forever`}</p>
    <ul>
      <li>${zh ? '解锁最多 5,000 行浏览器本地 CSV 审核' : 'Up to 5,000-row browser RAM CSV audit'}</li>
      <li>${zh ? '防公式转义 + UTF-8 BOM 安全导出' : 'Formula-safe UTF-8 BOM CSV export'}</li>
      <li>${zh ? '90 天可撤回只读脱敏简报链接' : '90-day revocable read-only share briefs'}</li>
      <li>${zh ? '多店无限次使用，无按店年费' : 'Unlimited stores, zero per-domain renewals'}</li>
    </ul>
    <div class="btn-row" style="margin-top:12px">
      <button type="button" class="btn btn-pri" data-checkout-pro>${zh ? '立即购买 ($19 买断)' : 'Buy Pro ($19 once)'}</button>
      <button type="button" class="btn" data-auth-login>${zh ? 'Google 登录' : 'Google sign-in'}</button>
    </div>
  </div>
</div>`;
  return layout({
    lang,
    title: zh ? '定价（$19 一次买断）' : 'Pricing ($19 One-Time)',
    desc: zh ? 'CartBench Pro 一次买断 $19，解锁 5,000 行弃单表本地审核与 90 天简报。' : 'CartBench Pro costs $19 one-time for 5,000-row local cart CSV auditing and 90-day revocable briefs.',
    path: `${base}/pricing`,
    body,
  });
}

export function renderGuidesIndex(lang, guides) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const body = `<div style="padding:36px 0 18px"><h1>${zh ? '弃单挽回与毛利实战指南' : 'Cart Recovery & Margin Guides'}</h1></div><div class="guide-grid">${guides.map((g) => `<a class="guide-card" href="${base}/guides/${g.slug}"><h3>${esc(zh ? g.titleZh : g.titleEn)}</h3><p>${esc(zh ? g.descZh : g.descEn)}</p></a>`).join('')}</div>`;
  return layout({
    lang,
    title: zh ? '指南目录' : 'Guides',
    desc: zh ? '涵盖弃单挽回节奏、优惠券折损、CSV 合规卫生、三年成本对比与零脚本策略卡。' : 'Five deep guides on recovery cadence math, coupon cannibalization, consent CSV audits, SaaS costs, and <2 KB cards.',
    path: `${base}/guides`,
    body,
  });
}

export function renderGuide(lang, g) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const title = zh ? g.titleZh : g.titleEn;
  const desc = zh ? g.descZh : g.descEn;
  const faqs = zh ? g.faqsZh : g.faqsEn;
  const htmlBody = zh ? g.htmlZh : g.htmlEn;
  const jsonLd = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description: desc,
      publisher: { '@type': 'Organization', name: SITE.name, url: SITE.origin },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ]);
  const body = `<div class="article-wrap">
  <p style="margin:0 0 10px"><a href="${base}/guides">← ${zh ? '返回指南目录' : 'All Guides'}</a></p>
  <h1>${esc(title)}</h1>
  <article>
    ${htmlBody}
    <h2>${zh ? '常见问题' : 'Frequently Asked Questions'}</h2>
    ${faqs.map(([q, a]) => `<details open><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
  </article>
  <div class="cb-card" style="margin-top:24px;text-align:center">
    <h3>${zh ? '立即在浏览器里测算您的店铺方案' : 'Test your own store numbers locally'}</h3>
    <div class="btn-row" style="justify-content:center;margin-top:12px">
      <a class="btn btn-pri" href="${base}/app">${zh ? '打开工作台' : 'Open Workbench'}</a>
      <a class="btn" href="${base}/pricing">${zh ? '查看定价 ($19)' : 'Pricing ($19 once)'}</a>
    </div>
  </div>
</div>`;
  return layout({ lang, title, desc, path: `${base}/guides/${g.slug}`, body, jsonLd });
}

export function renderLegal(lang, kind) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const isPriv = kind === 'privacy';
  const title = isPriv ? (zh ? '隐私说明' : 'Privacy Policy') : (zh ? '使用条款' : 'Terms of Service');
  const text = isPriv
    ? (zh ? '所有弃单 CSV 文件与计算数据均在您的浏览器本地内存处理，绝不上传至远程服务器。仅当您主动点击“生成 90 天简报”时，脱敏摘要数据才会保存于安全数据库并支持随时撤回。' : 'All cart CSV files and profit calculations run strictly inside your browser RAM and never upload to our servers. Only redacted summary fields are stored if you explicitly create a revocable 90-day brief.')
    : (zh ? 'CartBench 仅提供弃单挽回盈利估算、节奏规划与 CSV 表格卫生提醒，不代发任何邮件或短信，也不构成 CAN-SPAM、TCPA、GDPR 或财务法律意见。' : 'CartBench provides indicative abandoned cart math and CSV hygiene reminders only. It sends zero live emails or SMS and does not constitute CAN-SPAM, TCPA, GDPR, or financial legal advice.');
  return layout({ lang, title, desc: title, path: `${base}/${kind}`, body: `<div class="article-wrap"><h1>${title}</h1><p>${text}</p><p>${zh ? '联系邮箱：' : 'Support: '}<a href="mailto:${SITE.email}">${SITE.email}</a></p></div>` });
}

export function renderShareView(lang) {
  const zh = lang === 'zh';
  const body = `<div class="article-wrap"><div class="cb-card" id="share-card"><h1>${zh ? '正在加载弃单挽回简报…' : 'Loading Cart Recovery Brief…'}</h1><p class="muted-note" id="share-body"></p></div></div>`;
  const script = `<script type="module">
const t = new URLSearchParams(location.search).get('t') || '';
const el = document.getElementById('share-card');
if (!t) { el.innerHTML = '<h1>${zh ? '缺少简报令牌' : 'Missing brief token'}</h1>'; }
else {
  fetch('/api/shares/view?t=' + encodeURIComponent(t)).then(r => r.json()).then(d => {
    if (!d.ok) { el.innerHTML = '<h1>${zh ? '简报已失效或已撤回' : 'Brief expired or revoked'}</h1>'; return; }
    const p = d.payload || {};
    el.innerHTML = '<h1>' + (d.title || 'Brief') + '</h1><p class="muted-note">' + (d.teamLabel || '') + '</p><div class="kpi-tray"><div class="kpi-cell"><div class="kpi-lbl">NET PROFIT</div><div class="kpi-val">$' + Number(p.netProfit || 0).toLocaleString() + '</div></div><div class="kpi-cell"><div class="kpi-lbl">ORDERS</div><div class="kpi-val">' + (p.totalOrders ?? 0) + '</div></div></div><p class="muted-note">${zh ? '仅作规划估算参考，不包含任何顾客邮箱或内部成本。' : 'Planning estimate only — zero customer PII or internal COGS.'}</p>';
  }).catch(() => { el.innerHTML = '<h1>${zh ? '加载失败' : 'Failed to load brief'}</h1>'; });
}
</script>`;
  return layout({ lang, title: zh ? '只读简报' : 'Read-Only Brief', desc: 'Revocable 90-day recovery brief', path: `${zh ? '/zh' : ''}/share`, body, script });
}
