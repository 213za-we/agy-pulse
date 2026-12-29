# AGY Pulse

<p align="center">
  <img src="assets/logo.svg" alt="AGY Pulse Logo" width="72" height="72" />
</p>

<p align="center">
  <strong>Zero-injection local telemetry, model usage analytics, tool-call insights, and official CLI quota dashboard for Google Antigravity.</strong>
</p>

<p align="center">
  English | <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img alt="Version" src="https://img.shields.io/badge/version-1.7.1-2563eb" />
  <img alt="Zero Injection" src="https://img.shields.io/badge/architecture-zero--injection%20MCP%20App-10b981" />
  <img alt="Node.js" src="https://img.shields.io/badge/node-%3E%3D22.5-339933" />
  <img alt="License" src="https://img.shields.io/badge/license-MIT-64748b" />
</p>

---

## Why AGY Pulse?

**AGY Pulse** is a pure-local, zero-dependency-runtime **Antigravity MCP App (`SEP-1865`)** plugin. It gives you deep visibility into your Antigravity sessions, token economics, model request distribution, tool-call patterns, and official quota pools — **without patching `app.asar`, without Electron injection, without CDP debugging ports, and without probing undocumented RPCs**.

- **Zero Injection**: Runs strictly through Antigravity's official Plugin + MCP App contract. Desktop updates never break it.
- **Zero Runtime `node_modules`**: The MCP server runs directly on built-in Node.js modules (`node:sqlite`, `node:fs`, `node:child_process`) with a self-contained single-file `ui.html`.
- **100% Local & Non-Blocking**: Reads your local Antigravity session metadata/transcripts read-only with async incremental `(mtime, size)` caching. Zero background network traffic; outbound requests happen only when you explicitly click **Sync Models** or **Refresh Quota**.

---

## Features

### 1. Analytics & Models (Default View)
- **Time Windows**: Switch smoothly between `Today`, `7D`, `30D`, and `All`.
- **Core Metrics**: Total tokens (Input / Cache Read / Output), cache hit rate, model request counts, tool calls, and estimated API-equivalent cost.
- **Per-Model Breakdown & Multi-Select Filtering**: Inspect token share, request counts, and unit rates inside a bounded scrollable panel. Click multiple model cards—or open **All Models**—to multi-select and filter sessions in place without flicker.
- **Official Antigravity Model Sync (`Sync Models`)**: On-demand button fetching the official Antigravity model list (`antigravity.google/docs/models.md`) and latest public per-million token rates from OpenRouter, persisted in `model-catalog.json` with immediate dashboard recalculation.
- **Adaptive Activity Visuals**: Hourly/daily activity charts tailored to the active window plus a compact 6-month contribution heatmap with smooth hover zoom.
- **Workspace Distribution & Session Explorer**: Clean workspace breakdown, sticky-header scrollable session table, live search, subagent toggle, and one-click jump into any session.

### 2. Live Session
- **Context Window Gauge**: Real-time context usage percentage against Antigravity's 512K Gemini context ceiling (200K for Claude) for the active or selected session.
- **Clean Throughput & Step Telemetry**: Cache hit rate, median effective speed (`tok/s`, derived strictly from internal execution steps while excluding user-idle waits), 24-step context/cache trend chart, and a sticky-header scrollable step breakdown table.
- **Silent Auto-Sync**: Switching local tabs or returning focus from chat automatically refreshes local telemetry in the background (2s throttle, incremental cache, zero flicker, never triggers `agy` CLI).

### 3. Tool Calls
- **Interactive Animated Donut & Bounded Ranking**: Radial sweep-in tool category donut with hover expansion, dynamic center readout, bidirectional legend highlight, and click-to-filter synced with a height-bounded tool frequency list.

### 4. CLI Quota (Official `agy` Hook)
- **Official Quota Sync**: Queries `agy usage --json` (official Antigravity CLI) when installed, displaying Gemini and Claude/GPT Weekly & 5-Hour remaining pools, model group lists, and live reset countdowns.
- **3-Mode Query Control (`Disabled` / `Manual Only` / `Auto 3m`)**: Defaults to **Manual Only** so switching to the Quota tab only reads local cache (`quota-cache.json`) and never launches `agy.exe` automatically. Set to **Disabled** to completely prevent external CLI execution (zero subprocesses, zero Windows console flashes).

### 5. Direct Disk Export & Bilingual UI
- **Real `.md` & `.csv` Export**: Writes timestamped reports directly to disk (default: your system `Downloads` folder, with UTF-8 BOM on CSV so Excel displays Chinese cleanly).
- **Editable Export Folder**: Click the folder icon next to `MD` / `CSV` to enter any custom directory or pick quick presets (`Downloads`, `Desktop`, `Documents`, `Plugin Folder`).
- **EN / 中文 Toggle**: Instant bilingual interface with persisted preferences (`prefs.json`).

---

## Requirements

- **Google Antigravity** (Desktop or IDE supporting MCP Apps)
- **Node.js `>= 22.5`** (uses built-in `node:sqlite`, zero native compilation required)
- *(Optional)* **Official Antigravity CLI (`agy`)** installed in `PATH` if you want to use the **CLI Quota** tab

---

## Installation

### Option 1: Clone directly into Antigravity's plugin folder (Recommended)

**Windows (PowerShell):**
```powershell
git clone https://github.com/213za-we/agy-pulse.git "$env:USERPROFILE\.gemini\config\plugins\agy-pulse"
```

**macOS / Linux:**
```bash
git clone https://github.com/213za-we/agy-pulse.git "$HOME/.gemini/config/plugins/agy-pulse"
```

Then restart Antigravity (or refresh MCP servers) and open **AGY Pulse** from the sidebar / aux pane, or ask the agent:
> `Open AGY Pulse dashboard`

### Option 2: Download Release Archive

1. Download the latest release from [Releases](https://github.com/213za-we/agy-pulse/releases).
2. Extract it into `~/.gemini/config/plugins/agy-pulse/` (ensure `plugin.json` sits directly inside that folder).
3. Restart Antigravity.

---

## Runtime Files & Data Locations

Only 6 files are required at runtime:

| File | Purpose |
| :--- | :--- |
| `plugin.json` | Antigravity plugin manifest |
| `mcp_config.json` | Stdio MCP server definition (`node --no-warnings server.mjs`) |
| `server.mjs` | Zero-dependency MCP Apps (`SEP-1865`) stdio server |
| `collector.mjs` | Read-only local SQLite + transcript telemetry collector & CLI quota parser |
| `ui.html` | Self-contained bundled dashboard UI |
| `assets/logo.svg` | Plugin icon |

User preferences, synced pricing catalog, and quota cache are stored outside the plugin code directory in Antigravity's `${PLUGIN_DATA}` folder (`~/.gemini/antigravity/plugin_data/agy-pulse/`):
- `prefs.json` — saved UI language (`en` / `zh`), custom export directory, and CLI quota mode (`disabled` / `manual` / `auto`)
- `model-catalog.json` — cached official Antigravity model list & latest public per-million token rates from **Sync Models**
- `quota-cache.json` — last official `agy usage --json` snapshot (3-minute soft TTL)

---

## Development & Building from Source

The compiled `ui.html` is checked into the repo so users can install without running `npm install`. To modify the frontend UI:

```bash
npm install
# Edit src/app.mjs or styles inside scripts/build-ui.mjs
npm run build
# Optionally sync the 6 runtime files to your local Antigravity plugins folder
npm run sync:local
```

---

## Privacy & Security

- Read-only access to local Antigravity conversation metadata and transcripts; no local telemetry ever leaves your machine.
- Never modifies Antigravity binaries, `app.asar`, or user settings outside `${PLUGIN_DATA}`.
- Zero background network traffic — outbound requests occur only on explicit user action: clicking **Sync Models** (reads public `antigravity.google/docs/models.md` and OpenRouter `/api/v1/models`) or **Refresh Quota** (invokes official `agy` CLI).

## License

[MIT](./LICENSE)
