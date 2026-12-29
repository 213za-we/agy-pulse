import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outHtmlPath = process.env.AGY_PULSE_OUT_HTML || path.resolve(__dirname, '../ui.html');

const result = await build({
  entryPoints: [path.resolve(__dirname, '../src/app.mjs')],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  minify: true,
  write: false,
});

const jsBundle = result.outputFiles[0].text.replace(/<\/script>/gi, '<\\/script>');

const css = `
:root {
  --c-bg: var(--color-background-primary, #f8fafc);
  --c-surface: var(--color-background-secondary, #ffffff);
  --c-surface-alt: var(--color-background-tertiary, #f1f5f9);
  --c-text: var(--color-text-primary, #0f172a);
  --c-muted: var(--color-text-secondary, #64748b);
  --c-border: var(--color-border-primary, rgba(148, 163, 184, 0.26));
  --c-border-strong: rgba(148, 163, 184, 0.42);
  --c-border-hover: rgba(59, 130, 246, 0.45);
  --c-fg: var(--c-text);
  --c-track: rgba(148, 163, 184, 0.2);
  --c-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
  --shadow-md: 0 12px 28px rgba(15, 23, 42, 0.14);
  --c-scroll: rgba(148, 163, 184, 0.35);
  --c-scroll-hover: rgba(148, 163, 184, 0.58);
  --c-accent: #2563eb;
  --c-accent-soft: rgba(37, 99, 235, 0.12);
  --c-cache: #10b981;
  --c-fresh: #3b82f6;
  --c-output: #f59e0b;
  --c-warn: #f59e0b;
  --c-danger: #ef4444;
  --c-good: #10b981;
  --c-purple: #8b5cf6;
  --c-cyan: #06b6d4;
  --font: var(--font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif);
  --mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
[data-theme="dark"], .dark {
  --c-bg: var(--color-background-primary, #0b1120);
  --c-surface: var(--color-background-secondary, #151e31);
  --c-surface-alt: var(--color-background-tertiary, #0f172a);
  --c-text: var(--color-text-primary, #f1f5f9);
  --c-muted: var(--color-text-secondary, #94a3b8);
  --c-border: var(--color-border-primary, rgba(148, 163, 184, 0.18));
  --c-border-strong: rgba(148, 163, 184, 0.34);
  --c-border-hover: rgba(96, 165, 250, 0.45);
  --c-track: rgba(148, 163, 184, 0.14);
  --c-shadow: 0 6px 20px rgba(0, 0, 0, 0.28);
  --shadow-md: 0 14px 32px rgba(0, 0, 0, 0.42);
  --c-scroll: rgba(148, 163, 184, 0.25);
  --c-scroll-hover: rgba(148, 163, 184, 0.48);
}

* { box-sizing: border-box; scrollbar-width: thin; scrollbar-color: var(--c-scroll) transparent; }
*::-webkit-scrollbar { width: 6px; height: 6px; }
*::-webkit-scrollbar-track { background: transparent; }
*::-webkit-scrollbar-thumb { background: var(--c-scroll); border-radius: 999px; }
*::-webkit-scrollbar-thumb:hover { background: var(--c-scroll-hover); }

html, body {
  margin: 0; padding: 0;
  background: var(--c-bg); color: var(--c-text);
  font-family: var(--font); font-size: 13px; line-height: 1.45;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}

.top-shimmer {
  position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 40;
  background: linear-gradient(90deg, transparent, var(--c-accent), var(--c-cyan), transparent);
  background-size: 200% 100%;
  opacity: 0; pointer-events: none; transition: opacity 200ms ease;
}
.top-shimmer.active { opacity: 1; animation: shimmerMove 1.1s linear infinite; }
@keyframes shimmerMove { from { background-position: 200% 0; } to { background-position: -200% 0; } }

.shell { padding: 14px 16px 24px; max-width: 1240px; margin: 0 auto; }

.topbar {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 10px; margin-bottom: 12px;
}
.brand { display: flex; align-items: center; gap: 9px; }
.brand-mark {
  width: 28px; height: 28px; border-radius: 8px;
  background: linear-gradient(135deg, #2563eb, #06b6d4); color: #fff;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.28);
}
.brand-text { display: flex; align-items: center; gap: 8px; }
.brand-title { font-size: 15.5px; font-weight: 750; letter-spacing: -0.02em; }
.zero-badge {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 11px; padding: 2px 8px; border-radius: 999px;
  background: rgba(16, 185, 129, 0.13); color: var(--c-good); font-weight: 600;
}
.live-dot {
  width: 6px; height: 6px; border-radius: 50%; background: var(--c-good);
  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.55);
  animation: pulseDot 2.2s ease-out infinite;
}
@keyframes pulseDot {
  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.55); }
  70% { box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
  100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
}

.controls { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }

/* Laser-aligned topbar pills (all exact 28px outer height, flex centered) */
.seg-group {
  position: relative; display: inline-flex; align-items: center; height: 28px;
  background: var(--c-surface-alt); border: 1px solid var(--c-border);
  border-radius: 8px; padding: 2px; user-select: none;
  transition: opacity 200ms ease;
}
.seg-group.seg-dimmed { opacity: 0.54; }
.seg-group.seg-dimmed:hover { opacity: 0.92; }
.seg-indicator {
  position: absolute; top: 2px; left: 0; height: 22px;
  border-radius: 6px; background: var(--c-surface);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
  transition: transform 240ms var(--ease), width 240ms var(--ease);
  pointer-events: none; z-index: 0;
}
.seg-btn {
  position: relative; z-index: 1; border: none; background: transparent;
  display: inline-flex; align-items: center; justify-content: center;
  height: 22px; padding: 0 10px; line-height: 1;
  color: var(--c-muted); cursor: pointer;
  font-size: 12px; font-weight: 600; border-radius: 6px;
  transition: color 180ms ease;
}
.seg-btn:hover, .seg-btn.active { color: var(--c-text); }

.lang-toggle {
  display: inline-flex; align-items: center; height: 28px;
  background: var(--c-surface-alt); border: 1px solid var(--c-border);
  border-radius: 8px; padding: 2px; user-select: none;
}
.lang-opt {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 30px; height: 22px; padding: 0 7px; line-height: 1;
  border: none; background: transparent; color: var(--c-muted); cursor: pointer;
  font-size: 11.5px; font-weight: 700; border-radius: 6px;
  transition: background 180ms ease, color 180ms ease, transform 120ms ease;
}
.lang-opt:hover { color: var(--c-text); }
.lang-opt.active {
  background: var(--c-surface); color: var(--c-accent);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
}
.lang-opt:active { transform: scale(0.95); }

.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  height: 28px; padding: 0 10px; line-height: 1;
  border: 1px solid var(--c-border); background: var(--c-surface); color: var(--c-text);
  border-radius: 8px; font-size: 12px; cursor: pointer; font-weight: 600;
  transition: border-color 160ms ease, background 160ms ease, transform 120ms ease, box-shadow 160ms ease;
}
.btn:hover:not(:disabled) {
  border-color: var(--c-border-hover);
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.1);
}
.btn:active:not(:disabled) { transform: scale(0.97); }
.btn:disabled { opacity: 0.65; cursor: default; }
.btn-primary { background: var(--c-accent); color: #fff; border-color: var(--c-accent); }
.btn-primary:hover:not(:disabled) { background: #1d4ed8; border-color: #1d4ed8; }
.btn.spinning .ico-spin { animation: spin360 0.8s linear infinite; }
@keyframes spin360 { to { transform: rotate(360deg); } }

.tabs {
  position: relative; display: flex; gap: 4px;
  border-bottom: 1px solid var(--c-border); margin-bottom: 14px;
  overflow-x: auto; scrollbar-width: none;
}
.tabs::-webkit-scrollbar { display: none; }
.tab-btn {
  position: relative; border: none; background: transparent; color: var(--c-muted);
  cursor: pointer; padding: 8px 13px; font-size: 12.5px; font-weight: 650;
  white-space: nowrap; transition: color 180ms ease;
}
.tab-btn:hover { color: var(--c-text); }
.tab-btn.active { color: var(--c-accent); }
.tab-indicator {
  position: absolute; bottom: 0; left: 0; height: 2px; border-radius: 2px;
  background: var(--c-accent);
  transition: transform 260ms var(--ease), width 260ms var(--ease);
  pointer-events: none;
}

.stage { display: flex; flex-direction: column; gap: 11px; transition: opacity 160ms ease; }
.stage.stage-busy { opacity: 0.62; pointer-events: none; }
.stage-enter { animation: stageFadeIn 220ms var(--ease) both; }
.stage-soft { animation: softFade 150ms ease both; }
@keyframes stageFadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
@keyframes softFade { from { opacity: 0.72; } to { opacity: 1; } }

.stagger { animation: cardRise 280ms var(--ease) both; animation-delay: var(--d, 0ms); }
.no-stagger .stagger,
.no-stagger .model-card,
.no-stagger .tool-row,
.no-stagger .hbar-fill { animation: none !important; }
@keyframes cardRise { from { opacity: 0; transform: translateY(7px); } to { opacity: 1; transform: translateY(0); } }

.tbody-fade { animation: softFade 140ms ease both; }

.split-2col, .split-2col-tools { display: grid; grid-template-columns: 1fr; gap: 11px; }
@media (min-width: 820px) {
  .split-2col { grid-template-columns: 1.55fr 1fr; align-items: start; }
  .split-2col-tools { grid-template-columns: 0.95fr 1.65fr; align-items: start; }
}

.card {
  background: var(--c-surface); border: 1px solid var(--c-border);
  border-radius: 11px; padding: 12px 14px;
  transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms var(--ease);
}
.kpi-card:hover, .model-card:hover, .pool-card:hover {
  border-color: var(--c-border-hover);
  box-shadow: var(--c-shadow);
  transform: translateY(-1.5px);
}

.kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 10px; }
.kpi-card { display: flex; flex-direction: column; justify-content: space-between; gap: 4px; }
.kpi-with-gauge { flex-direction: row; align-items: center; justify-content: space-between; }
.kpi-label-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.kpi-label { font-size: 11.5px; color: var(--c-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.03em; }
.kpi-value { font-size: 21px; font-weight: 750; letter-spacing: -0.025em; font-family: var(--mono); }
.kpi-value.kpi-sm { font-size: 15px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.kpi-value small { font-size: 12px; font-weight: 500; color: var(--c-muted); }
.kpi-sub { font-size: 11px; color: var(--c-muted); }
.gauge { flex-shrink: 0; }
.gauge-arc { transition: stroke-dashoffset 440ms var(--ease); }

.health-pill { font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 999px; }
.health-good { background: rgba(16, 185, 129, 0.14); color: var(--c-good); }
.health-mid { background: rgba(59, 130, 246, 0.14); color: var(--c-fresh); }
.health-warn { background: rgba(245, 158, 11, 0.18); color: var(--c-warn); }

.picker-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 6px; }
.picker-label { font-size: 11.5px; color: var(--c-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.03em; }
.model-req-strip { display: flex; flex-wrap: wrap; gap: 5px; }
.model-req-chip {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 11px; padding: 2px 7px; border-radius: 6px;
  background: var(--c-accent-soft); color: var(--c-accent); cursor: default;
}
.picker-row { display: flex; align-items: center; gap: 8px; }
.select {
  flex: 1; min-width: 180px; width: 100%;
  background: var(--c-surface-alt); color: var(--c-text);
  border: 1px solid var(--c-border); border-radius: 8px; padding: 6px 10px;
  font-size: 12.5px; font-weight: 500; cursor: pointer;
}
.select:hover, .select:focus { border-color: var(--c-accent); outline: none; }
.meta-strip {
  display: flex; flex-wrap: wrap; gap: 6px 14px; margin-top: 9px;
  font-size: 11.5px; color: var(--c-muted);
}
.meta-strip strong { color: var(--c-text); font-weight: 650; }

.section-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  margin-bottom: 9px; flex-wrap: wrap;
}
.section-head h3 { margin: 0; font-size: 13px; font-weight: 700; letter-spacing: -0.01em; }
.head-pills { display: flex; flex-wrap: wrap; gap: 6px; }
.meta-pill {
  font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px;
  background: var(--c-surface-alt); border: 1px solid var(--c-border); color: var(--c-muted);
}
.meta-good { background: rgba(16, 185, 129, 0.13); border-color: rgba(16, 185, 129, 0.28); color: var(--c-good); }
.mini-clear-btn {
  border: 1px solid var(--c-accent); background: var(--c-accent-soft); color: var(--c-accent);
  border-radius: 999px; padding: 2px 9px; font-size: 11px; font-weight: 650; cursor: pointer;
  transition: background 150ms ease, transform 120ms ease;
}
.mini-clear-btn:hover { background: var(--c-accent); color: #fff; }
.mini-clear-btn:active { transform: scale(0.96); }
.muted { color: var(--c-muted); font-size: 11.5px; }
.ml-auto { margin-left: auto; }
.mono { font-family: var(--mono); }
.strong { font-weight: 650; }
.good { color: var(--c-good); }
.warn { color: var(--c-warn); }
.danger { color: var(--c-danger); }

.stack-bar {
  display: flex; height: 10px; border-radius: 6px; overflow: hidden;
  background: var(--c-track); margin-bottom: 8px;
}
.seg { transition: width 420ms var(--ease), opacity 160ms ease; }
.seg:hover { opacity: 0.85; }
.seg-cache { background: var(--c-cache); }
.seg-fresh { background: var(--c-fresh); }
.seg-output { background: var(--c-output); }
.legend-row {
  display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; font-size: 11.5px; color: var(--c-muted);
}
.dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 5px; }
.dot-cache { background: var(--c-cache); }
.dot-fresh { background: var(--c-fresh); }
.dot-output { background: var(--c-output); }
.dot-line { background: var(--c-output); height: 2px; border-radius: 1px; vertical-align: middle; }
.dot-req-line { background: var(--c-purple); height: 2px; border-radius: 1px; vertical-align: middle; }

.activity-svg { width: 100%; height: 152px; display: block; margin-bottom: 6px; }
.trend-svg { width: 100%; height: 128px; display: block; margin-bottom: 6px; }
.chart-bar-grp { cursor: pointer; }
.chart-bar-grp:hover .bar-fresh, .chart-bar-grp:hover .bar-cache { filter: brightness(1.16); }

/* Compact, scrollbar-safe Heatmap with tactile pop & glow (NO black outline) */
.hm-layout {
  display: grid; grid-template-columns: 1fr; gap: 12px; align-items: center;
}
@media (min-width: 860px) {
  .hm-layout { grid-template-columns: minmax(0, 1fr) 230px; gap: 16px; }
}
.hm-left { min-width: 0; }
.hm-scroll-safe { overflow-x: auto; overflow-y: hidden; padding: 6px 6px 8px; }
.hm-inner { display: inline-flex; gap: 6px; align-items: stretch; }
.hm-dow-col { display: flex; flex-direction: column; flex-shrink: 0; }
.hm-month-spacer { height: 17px; }
.hm-dow-grid {
  display: grid; grid-template-rows: repeat(7, 13px); gap: 3px;
  font-size: 10px; color: var(--c-muted); align-items: center; text-align: right; padding-right: 2px;
}
.hm-body { display: flex; flex-direction: column; gap: 4px; }
.hm-months { display: grid; gap: 3px; height: 13px; }
.hm-month { font-size: 10px; color: var(--c-muted); white-space: nowrap; overflow: visible; line-height: 13px; }
.hm-weeks { display: grid; gap: 3px; padding: 2px 3px 3px 2px; }
.hm-col { display: grid; grid-template-rows: repeat(7, 13px); gap: 3px; }
.hm-cell {
  width: 13px; height: 13px; border-radius: 3px;
  transition: transform 150ms var(--ease), filter 150ms ease, box-shadow 150ms ease;
}
.hm-cell:not(.hm-pad):hover {
  transform: scale(1.28);
  filter: brightness(1.15);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.22);
  position: relative;
  z-index: 3;
}
.hm-l1:hover, .hm-l2:hover, .hm-l3:hover, .hm-l4:hover {
  box-shadow: 0 2px 10px rgba(16, 185, 129, 0.45);
}
.hm-pad { background: transparent; }
.hm-l0 { background: var(--c-track); }
.hm-l1 { background: rgba(16, 185, 129, 0.30); }
.hm-l2 { background: rgba(16, 185, 129, 0.55); }
.hm-l3 { background: rgba(16, 185, 129, 0.80); }
.hm-l4 { background: #10b981; }
.hm-scale { display: inline-flex; align-items: center; gap: 3px; }
.hm-swatch { display: inline-block; width: 10px; height: 10px; border-radius: 2px; }

.hm-side-stats {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;
  padding-top: 8px; border-top: 1px solid var(--c-border);
}
@media (min-width: 860px) {
  .hm-side-stats {
    padding-top: 0; padding-left: 14px;
    border-top: none; border-left: 1px solid var(--c-border);
  }
}
.hm-stat-item {
  display: flex; flex-direction: column; gap: 1px;
  padding: 6px 8px; border-radius: 8px;
  background: var(--c-surface-alt); border: 1px solid var(--c-border);
}
.hm-stat-lbl { font-size: 10.5px; color: var(--c-muted); font-weight: 600; }
.hm-stat-val { font-size: 14px; font-weight: 750; }
.hm-stat-sub { font-size: 10px; color: var(--c-muted); }

.hbar-track { height: 7px; background: var(--c-track); border-radius: 999px; overflow: hidden; }
.hbar-thin { height: 5px; }
.hbar-fill {
  height: 100%; border-radius: 999px; background: var(--c-accent);
  transform-origin: left center; animation: growX 420ms var(--ease) both;
}
.fill-cyan { background: linear-gradient(90deg, var(--c-accent), var(--c-cyan)); }
@keyframes growX { from { transform: scaleX(0); } to { transform: scaleX(1); } }

.model-list { display: flex; flex-direction: column; gap: 9px; }
.model-list.scroll-bounded {
  max-height: 360px;
  overflow-y: auto;
  padding-right: 4px;
  padding-top: 2px;
  padding-bottom: 2px;
}
.card-models-panel { overflow: visible; position: relative; z-index: 12; }
.card-models-panel:has(.model-popover.open) { z-index: 40; }
.model-head-actions { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.btn-xs { height: 24px; padding: 0 8px; font-size: 11px; border-radius: 7px; gap: 4px; white-space: nowrap; }
#btn-sync-models { min-width: 96px; }
#btn-pop-sync-models { min-width: 78px; }
.btn-xs.active { border-color: var(--c-accent); color: var(--c-accent); background: var(--c-accent-soft); }
.section-title-group { display: inline-flex; align-items: center; gap: 7px; }
.model-picker-wrap { position: relative; display: inline-flex; }
.model-popover {
  position: absolute;
  top: calc(100% + 7px);
  right: 0;
  z-index: 56;
  width: min(440px, calc(100vw - 32px));
  padding: 10px 11px;
  border-radius: 11px;
  background: var(--c-surface);
  border: 1px solid var(--c-border-strong);
  box-shadow: var(--shadow-md);
  opacity: 0;
  transform: translateY(-4px) scale(0.98);
  pointer-events: none;
  transition: opacity 140ms ease, transform 180ms var(--ease);
}
.model-popover.open {
  opacity: 1;
  transform: translateY(0) scale(1);
  pointer-events: auto;
}
.mp-tabs {
  display: grid; grid-template-columns: 1fr 1fr; gap: 4px;
  background: var(--c-surface-alt); border: 1px solid var(--c-border);
  border-radius: 8px; padding: 2px; margin-bottom: 8px;
}
.mp-tab {
  border: none; background: transparent; color: var(--c-muted); cursor: pointer;
  height: 24px; border-radius: 6px; font-size: 11.5px; font-weight: 650;
  transition: background 150ms ease, color 150ms ease;
}
.mp-tab.active { background: var(--c-surface); color: var(--c-accent); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); }
.mp-toolbar { display: flex; align-items: center; gap: 5px; margin-bottom: 7px; }
.mp-search {
  flex: 1; min-width: 0; height: 26px; padding: 0 8px; border-radius: 6px;
  border: 1px solid var(--c-border); background: var(--c-surface-alt); color: var(--c-text);
  font-size: 11.5px; outline: none;
}
.mp-search:focus { border-color: var(--c-accent); }
.mp-mini-btn {
  height: 26px; padding: 0 8px; border-radius: 6px; border: 1px solid var(--c-border);
  background: var(--c-surface-alt); color: var(--c-text); font-size: 11px; font-weight: 600;
  cursor: pointer; white-space: nowrap; transition: border-color 140ms ease, background 140ms ease;
}
.mp-mini-btn:hover:not(:disabled) { border-color: var(--c-accent); color: var(--c-accent); }
.mp-mini-primary { background: var(--c-accent); border-color: var(--c-accent); color: #fff; }
.mp-mini-primary:hover:not(:disabled) { color: #fff; filter: brightness(1.06); }
.mp-status { font-size: 11px; margin-bottom: 6px; }
.mp-list { max-height: 270px; overflow-y: auto; display: flex; flex-direction: column; gap: 4px; padding-right: 2px; }
.mp-check-row {
  display: flex; align-items: center; gap: 7px; padding: 6px 8px; border-radius: 7px;
  border: 1px solid var(--c-border); background: var(--c-surface-alt); cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;
}
.mp-check-row:hover { border-color: var(--c-border-hover); }
.mp-check-row.checked { border-color: var(--c-accent); background: var(--c-accent-soft); }
.mp-check-row.is-zero { opacity: 0.72; }
.mp-check-row input { margin: 0; accent-color: var(--c-accent); cursor: pointer; }
.mp-model-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11.5px; font-weight: 600; }
.mp-row-right { display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0; font-size: 11px; }
.mp-rate { font-size: 10.5px; }
.mp-req-badge { padding: 1px 6px; border-radius: 999px; background: var(--c-surface); border: 1px solid var(--c-border); font-size: 10.5px; font-weight: 600; }
.mp-cat-table-wrap { display: block; padding-right: 0; }
.mp-cat-tbl th, .mp-cat-tbl td { padding: 5px 6px; font-size: 11px; }
.mp-cat-name { font-weight: 650; color: var(--c-text); line-height: 1.25; }
.mp-cat-id { font-size: 10px; line-height: 1.2; }
.mp-src-badge { display: inline-block; font-size: 9.5px; font-weight: 700; padding: 1px 5px; border-radius: 4px; }
.src-live { background: rgba(16, 185, 129, 0.15); color: var(--c-good); }
.src-builtin { background: var(--c-surface-alt); color: var(--c-muted); border: 1px solid var(--c-border); }

.model-card {
  padding: 10px 12px; border-radius: 9px;
  background: var(--c-surface-alt); border: 1px solid var(--c-border);
  display: flex; flex-direction: column; gap: 8px;
  animation: cardRise 280ms var(--ease) both; animation-delay: var(--d, 0ms);
  transition: border-color 160ms ease, box-shadow 160ms ease, transform 160ms var(--ease);
}
.clickable-card { cursor: pointer; }
.model-card.selected {
  border-color: var(--c-accent);
  box-shadow: 0 0 0 2px var(--c-accent-soft);
}
.model-title-wrap { min-width: 0; }
.model-title-row { display: flex; align-items: center; gap: 6px; }
.model-check-box {
  display: inline-flex; align-items: center; justify-content: center;
  width: 15px; height: 15px; border-radius: 4px; flex-shrink: 0;
  border: 1.5px solid var(--c-border-strong); background: var(--c-surface);
  color: transparent; font-size: 10px; font-weight: 800; line-height: 1;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease, transform 140ms var(--ease);
}
.model-card.selected .model-check-box {
  background: var(--c-accent); border-color: var(--c-accent); color: #fff; transform: scale(1.04);
}
.model-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.model-title { font-size: 12.5px; font-weight: 700; }
.req-pill {
  display: inline-flex; align-items: baseline; gap: 4px;
  padding: 3px 9px; border-radius: 999px;
  background: var(--c-accent-soft); color: var(--c-accent);
}
.req-num { font-size: 14px; font-weight: 750; }
.req-lbl { font-size: 11px; font-weight: 600; }
.model-card-stats { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 11.5px; color: var(--c-muted); }
.model-card-stats strong { color: var(--c-text); }

.ws-list { display: flex; flex-direction: column; gap: 9px; }
.ws-row { display: flex; flex-direction: column; gap: 4px; }
.ws-row-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.ws-name { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ws-val { font-size: 11.5px; color: var(--c-muted); flex-shrink: 0; }
.storage-box { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--c-border); }
.storage-title { font-size: 11px; color: var(--c-muted); font-weight: 650; text-transform: uppercase; letter-spacing: 0.03em; margin-bottom: 6px; }
.storage-stats { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 11.5px; color: var(--c-muted); }
.storage-stats strong { color: var(--c-text); }

.session-toolbar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.search-input {
  background: var(--c-surface-alt); color: var(--c-text);
  border: 1px solid var(--c-border); border-radius: 7px;
  padding: 4px 9px; font-size: 12px; min-width: 170px;
  transition: border-color 160ms ease;
}
.search-input:focus { border-color: var(--c-accent); outline: none; }
.chk-label {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 11.5px; color: var(--c-muted); cursor: pointer; user-select: none;
}

.table-wrap { overflow-x: auto; }
.scroll-table-wrap {
  max-height: 380px;
  overflow-y: auto;
  overflow-x: auto;
  border-radius: 7px;
}
.scroll-table-wrap .tbl thead th {
  position: sticky;
  top: 0;
  z-index: 2;
  background: var(--c-surface);
  box-shadow: inset 0 -1px 0 var(--c-border);
}
.tbl { width: 100%; border-collapse: collapse; font-size: 12px; }
.tbl th, .tbl td {
  padding: 7px 8px; border-bottom: 1px solid var(--c-border); text-align: left; white-space: nowrap;
}
.tbl th { font-size: 11px; color: var(--c-muted); font-weight: 650; text-transform: uppercase; letter-spacing: 0.02em; }
.tbl .num { text-align: right; }
.tbl tbody tr { transition: background 140ms ease; }
.tbl tbody tr:hover { background: var(--c-surface-alt); }
.tbl tbody tr:last-child td { border-bottom: none; }
.clickable-row { cursor: pointer; }
.title-cell { max-width: 260px; overflow: hidden; text-overflow: ellipsis; font-weight: 500; }
.pill-model {
  font-family: var(--mono); font-size: 11px; padding: 2px 6px; border-radius: 5px;
  background: var(--c-surface-alt); border: 1px solid var(--c-border);
}
.tag-sub {
  font-size: 10px; padding: 1px 4px; border-radius: 3px;
  background: rgba(245, 158, 11, 0.16); color: var(--c-warn); font-weight: 700;
}
.tool-cell { display: flex; flex-wrap: wrap; gap: 4px; }
.mini-tool {
  font-family: var(--mono); font-size: 10.5px; padding: 1px 5px; border-radius: 4px;
  background: var(--c-surface-alt); border: 1px solid var(--c-border); color: var(--c-text);
}

.donut-box { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 6px 0; }
.donut-ring-wrap { position: relative; width: 136px; height: 136px; display: flex; align-items: center; justify-content: center; }
.donut-svg { overflow: visible; display: block; }
.donut-arc {
  cursor: pointer;
  animation: donutArcSweep 520ms var(--ease) both;
  animation-delay: var(--arc-delay, 0ms);
  transition: stroke-width 200ms var(--ease), opacity 180ms ease, filter 200ms ease;
}
@keyframes donutArcSweep {
  from { opacity: 0; stroke-dashoffset: var(--arc-start, 0); }
  to { opacity: 1; stroke-dashoffset: var(--arc-target, 0); }
}
.no-stagger .donut-arc { animation: none !important; }
.donut-box.is-hovering .donut-arc:not(.is-active),
.donut-box.has-selection:not(.is-hovering) .donut-arc:not(.is-selected) {
  opacity: 0.32;
}
.donut-arc.is-active,
.donut-box:not(.is-hovering) .donut-arc.is-selected {
  stroke-width: 17.5;
  filter: drop-shadow(0 3px 10px rgba(37, 99, 235, 0.28));
  opacity: 1;
}
.donut-center {
  position: absolute; inset: 0; display: flex; flex-direction: column;
  align-items: center; justify-content: center; pointer-events: none;
  padding: 0 22px; text-align: center;
}
.donut-center-val {
  font-size: 18px; font-weight: 800; line-height: 1.1;
  transition: color 180ms ease, transform 180ms var(--ease);
}
.donut-box.is-hovering .donut-center-val { transform: scale(1.06); }
.donut-center-sub {
  font-size: 10px; font-weight: 600; color: var(--c-muted); margin-top: 2px;
  max-width: 92px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.donut-legend { width: 100%; display: flex; flex-direction: column; gap: 4px; }
.donut-leg-row {
  display: flex; align-items: center; justify-content: space-between; font-size: 12px;
  padding: 5px 8px; border-radius: 7px; border: 1px solid transparent; cursor: pointer;
  transition: background 160ms ease, border-color 160ms ease, transform 160ms var(--ease), opacity 160ms ease;
}
.donut-leg-left { display: inline-flex; align-items: center; }
.donut-leg-row:hover,
.donut-leg-row.is-active,
.donut-leg-row.is-selected {
  background: var(--c-surface-alt);
  border-color: var(--c-border-hover);
  transform: translateX(2px);
}
.donut-box.is-hovering .donut-leg-row:not(.is-active) { opacity: 0.55; }

.scope-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.scope-pills { display: inline-flex; gap: 5px; background: var(--c-surface-alt); padding: 3px; border-radius: 8px; border: 1px solid var(--c-border); }
.pill-btn {
  border: none; background: transparent; color: var(--c-muted); cursor: pointer;
  padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 600;
  transition: background 180ms ease, color 180ms ease;
}
.pill-btn.active { background: var(--c-surface); color: var(--c-text); box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
.tool-list { display: flex; flex-direction: column; gap: 9px; }
.tool-list.scroll-bounded {
  max-height: 440px;
  overflow-y: auto;
  padding-right: 4px;
}
.tool-row {
  padding: 8px 10px; border-radius: 8px; background: var(--c-surface-alt); border: 1px solid var(--c-border);
  display: flex; flex-direction: column; gap: 6px;
  animation: cardRise 240ms var(--ease) both; animation-delay: var(--d, 0ms);
  transition: border-color 160ms ease, transform 160ms ease;
}
.tool-row:hover { border-color: var(--c-border-hover); transform: translateX(2px); }
.tool-row-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.tool-row-name { display: flex; align-items: center; gap: 7px; min-width: 0; }
.tool-row-meta { font-size: 11.5px; flex-shrink: 0; }
.cat-badge { font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 4px; color: #fff; text-transform: uppercase; }
.cat-builtin { background: var(--c-fresh); }
.cat-mcp { background: var(--c-purple); }
.cat-agent { background: var(--c-output); }
.cat-ui { background: var(--c-cyan); }
.cat-web { background: var(--c-good); }

.quota-hero h3 { margin: 8px 0 6px; font-size: 14px; }
.status-pill { display: inline-block; font-size: 11px; font-weight: 650; padding: 2px 9px; border-radius: 999px; }
.status-idle { background: var(--c-surface-alt); color: var(--c-muted); border: 1px solid var(--c-border); }
.status-ok { background: rgba(16, 185, 129, 0.14); color: var(--c-good); }
.status-warn { background: rgba(245, 158, 11, 0.16); color: var(--c-warn); }
.status-off { background: var(--c-surface-alt); color: var(--c-muted); border: 1px solid var(--c-border); }
.quota-controls { display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.pool-desc { font-size: 11px; color: var(--c-muted); margin-bottom: 6px; line-height: 1.35; }
.guide-box {
  background: var(--c-surface-alt); border: 1px solid var(--c-border);
  border-radius: 8px; padding: 10px 12px; margin: 10px 0; font-size: 12px;
}
.guide-box ol { margin: 6px 0; padding-left: 18px; }
.guide-box li { margin-bottom: 4px; }
.actions-row { margin-top: 10px; display: flex; gap: 8px; }
.pool-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 10px; }
.pool-title { font-size: 13px; }
.pool-pct { font-size: 16px; }
.fill-good { background: var(--c-good); }
.fill-warn { background: var(--c-warn); }
.fill-danger { background: var(--c-danger); }
.raw-pre {
  margin: 0; padding: 8px 10px; border-radius: 8px; background: var(--c-surface-alt);
  border: 1px solid var(--c-border); font-family: var(--mono); font-size: 11.5px;
  overflow-x: auto; white-space: pre-wrap; max-height: 240px;
}
code { font-family: var(--mono); font-size: 11.5px; padding: 1px 5px; border-radius: 4px; background: var(--c-surface-alt); }
.empty-note { text-align: center; padding: 22px 12px; color: var(--c-muted); }
.boot-loading,
.loading-card {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 10px; text-align: center; padding: 36px 16px; color: var(--c-muted);
}
.boot-loading { min-height: 180px; }
.loading-spinner {
  width: 22px; height: 22px; border-radius: 50%;
  border: 2.5px solid var(--c-track); border-top-color: var(--c-accent);
  animation: spin360 720ms linear infinite;
}
.loading-title { font-size: 13px; font-weight: 500; color: var(--c-muted); }
.error-box {
  background: rgba(239, 68, 68, 0.12); color: var(--c-danger);
  border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 8px; padding: 9px 12px; margin-bottom: 10px;
}

.floating-tip {
  position: fixed; top: 0; left: 0; z-index: 60; max-width: 320px;
  padding: 6px 10px; border-radius: 8px; font-size: 11.5px; line-height: 1.4;
  background: rgba(15, 23, 42, 0.94); color: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.25);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.26);
  pointer-events: none; opacity: 0; transition: opacity 120ms ease;
}
.floating-tip.visible { opacity: 1; }

.toast {
  position: fixed; bottom: 16px; right: 16px; z-index: 70;
  max-width: min(520px, calc(100vw - 32px)); word-break: break-all;
  padding: 7px 13px; border-radius: 9px;
  background: #0f172a; color: #f8fafc; font-size: 12px; font-weight: 500;
  border: 1px solid rgba(148, 163, 184, 0.22);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.26);
  opacity: 0; transform: translateY(8px); pointer-events: none;
  transition: opacity 180ms ease, transform 220ms var(--ease);
}
.toast.show { opacity: 1; transform: translateY(0); }

.export-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.btn-folder {
  padding: 0;
  width: 28px;
  min-width: 28px;
  justify-content: center;
}
.btn-folder.active {
  border-color: var(--c-accent);
  color: var(--c-accent);
  background: var(--c-accent-soft);
}
.export-popover {
  position: absolute;
  top: calc(100% + 7px);
  right: 0;
  z-index: 55;
  width: min(360px, calc(100vw - 28px));
  padding: 12px 13px;
  border-radius: 11px;
  background: var(--c-surface);
  border: 1px solid var(--c-border-strong);
  box-shadow: var(--shadow-md);
  opacity: 0;
  transform: translateY(-4px) scale(0.98);
  pointer-events: none;
  transition: opacity 140ms ease, transform 180ms var(--ease);
}
.export-popover.open {
  opacity: 1;
  transform: translateY(0) scale(1);
  pointer-events: auto;
}
.ep-head { margin-bottom: 8px; }
.ep-title { font-size: 12.5px; font-weight: 600; color: var(--c-fg); }
.ep-sub { font-size: 11px; color: var(--c-muted); margin-top: 2px; }
.ep-input {
  width: 100%;
  box-sizing: border-box;
  height: 30px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid var(--c-border-strong);
  background: var(--c-surface-alt);
  color: var(--c-fg);
  font-family: var(--mono);
  font-size: 11.5px;
  outline: none;
  transition: border-color 140ms ease, box-shadow 140ms ease;
}
.ep-input:focus {
  border-color: var(--c-accent);
  box-shadow: 0 0 0 2px var(--c-accent-soft);
}
.ep-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 8px;
}
.ep-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid var(--c-border);
  background: var(--c-surface-alt);
  color: var(--c-muted);
  font-size: 11px;
  line-height: 1;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease;
}
.ep-chip:hover {
  color: var(--c-fg);
  border-color: var(--c-border-strong);
}
.ep-chip.active {
  color: var(--c-accent);
  border-color: var(--c-accent);
  background: var(--c-accent-soft);
}
.ep-err {
  margin-top: 7px;
  padding: 5px 8px;
  border-radius: 6px;
  font-size: 11px;
  color: var(--c-danger);
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.25);
}
.ep-actions {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
  margin-top: 10px;
}
.ep-btn { height: 26px; font-size: 11.5px; padding: 0 10px; }
.btn-primary {
  background: var(--c-accent);
  border-color: var(--c-accent);
  color: #ffffff;
}
.btn-primary:hover {
  filter: brightness(1.06);
  background: var(--c-accent);
  border-color: var(--c-accent);
  color: #ffffff;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>AGY Pulse</title>
<style>${css}</style>
</head>
<body>
<div id="app">
  <div class="boot-loading" aria-live="polite">
    <div class="loading-spinner" aria-hidden="true"></div>
    <div class="loading-title">Loading local Antigravity telemetry...</div>
  </div>
</div>
<script>${jsBundle}</script>
</body>
</html>
`;

fs.writeFileSync(outHtmlPath, html, 'utf8');
console.log('Built ui.html:', outHtmlPath, 'size:', Buffer.byteLength(html, 'utf8'), 'bytes');
