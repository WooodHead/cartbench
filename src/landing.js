/**
 * CartBench 首页交互：不对称分栏三步挽回模拟卡与三套预设实时联动。
 */
import { PRESETS } from './presets.js';
import { evaluateRecoveryCadence } from './calculations.js';

let current = structuredClone(PRESETS[0]);

function fmtMoney(n) {
  return (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString();
}

function renderHero() {
  const res = evaluateRecoveryCadence(current);
  const el = (id) => document.getElementById(id);
  if (el('hk-profit')) el('hk-profit').textContent = fmtMoney(res.netProfit);
  if (el('hk-orders')) el('hk-orders').textContent = String(res.totalOrders);
  if (el('hk-leak')) el('hk-leak').textContent = fmtMoney(res.totalLeakage);
  if (el('hk-rate')) el('hk-rate').textContent = `${res.blendedRecoveryPct}%`;
  if (el('hk-saved')) {
    const zh = document.documentElement.lang.startsWith('zh');
    el('hk-saved').textContent = zh
      ? `比一刀切 15% 全量券多留 ${fmtMoney(res.savedVsBlanket15)}/月`
      : `Saves ${fmtMoney(res.savedVsBlanket15)}/mo vs blanket 15% coupon`;
  }
  const maxOrd = Math.max(1, ...res.touches.map((t) => t.orders));
  const bars = el('hero-bars');
  if (bars) {
    bars.innerHTML = res.touches.map((t) => {
      const pct = Math.max(6, Math.round((t.orders / maxOrd) * 100));
      return `<div class="cb-bar-row"><span class="cb-bar-lbl">${t.label} · ${t.couponPct}%</span><div class="cb-bar-track"><i style="width:${pct}%"></i></div><span class="cb-bar-val">${t.orders}</span></div>`;
    }).join('');
  }
  if (el('lbl-abandoned')) el('lbl-abandoned').textContent = current.monthlyAbandoned.toLocaleString();
  if (el('lbl-aov')) el('lbl-aov').textContent = `$${current.avgCartUsd}`;
  if (el('lbl-gm')) el('lbl-gm').textContent = `${current.grossMarginPct}%`;
  if (el('lbl-t3')) el('lbl-t3').textContent = `${current.touches[2].couponPct}%`;
}

function syncSliders() {
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.value = String(v); };
  set('sl-abandoned', current.monthlyAbandoned);
  set('sl-aov', current.avgCartUsd);
  set('sl-gm', current.grossMarginPct);
  set('sl-t3', current.touches[2].couponPct);
}

function wire() {
  document.querySelectorAll('[data-hero-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PRESETS.find((x) => x.id === btn.dataset.heroPreset);
      if (!p) return;
      current = structuredClone(p);
      document.querySelectorAll('[data-hero-preset]').forEach((b) => b.classList.toggle('is-on', b === btn));
      syncSliders();
      renderHero();
    });
  });
  const bind = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => { fn(Number(el.value)); renderHero(); });
  };
  bind('sl-abandoned', (v) => { current.monthlyAbandoned = v; });
  bind('sl-aov', (v) => { current.avgCartUsd = v; });
  bind('sl-gm', (v) => { current.grossMarginPct = v; });
  bind('sl-t3', (v) => { current.touches[2].couponPct = v; });
  syncSliders();
  renderHero();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
else wire();
