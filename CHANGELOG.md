# Changelog

All notable changes to **AGY Pulse** are documented in this file.

## [1.7.1] - 2026-12-29

### Changed
- Scoped the built-in and live-synced model pricing catalog strictly to official Antigravity reasoning models parsed dynamically from `https://antigravity.google/docs/models.md` (plus any models already recorded in local Antigravity transcripts), removing unrelated third-party models from the catalog list.

## [1.7.0] - 2026-12-29

### Added
- **Live Model Catalog & Pricing Sync (`同步模型库` / `Sync Models`)**: Fetches up-to-date model lists and public per-million token pricing from OpenRouter and official Antigravity model docs, persists to `model-catalog.json`, and immediately recalculates dashboard costs.
- **All Models Multi-Select Picker & Pricing Catalog Popover**: View all local models, multi-select models (via cards or checklist) to filter Recent Sessions in place without flicker, and inspect the complete reference pricing table.
- **Interactive Animated Tool Category Donut**: Added radial sweep-in animation, hover expansion/glow, bidirectional legend sync, dynamic center readout, and click-to-filter on the Tool Call Frequency list.
- **Bounded Scrollable Panels**: Added height caps with smooth internal scroll and sticky table headers to Model Requests, Recent Sessions, Step Telemetry, and Tool Call Frequency lists.

### Fixed
- **Model Pricing Accuracy**: Updated built-in 2026 model catalog (Gemini 4 Carbon/Argon/Neon/Helium/Hydrogen, Gemini 3.x/2.5, Claude 5.6/5.5/4.x, GPT-5.x/4.1/o3/o4-mini) and fixed the bug where `/carbon|lite/i` misclassified flagship Gemini 4 Carbon as Flash-Lite.
- **Clean Effective Throughput**: Excluded user-idle/system-wait closing events (`USER_INPUT`, `SYSTEM_MESSAGE`, `CHECKPOINT`, `ERROR_MESSAGE`) when deriving step throughput so human reading/typing delays no longer distort speed metrics.
- **Async Non-Blocking Incremental Scan**: Converted transcript scanning in `collector.mjs` to `fs.promises` with per-file `(mtimeMs, size)` incremental caching so unchanged transcripts are skipped on refresh.

## [1.6.3] - 2026-12-27

### Changed
- Updated Gemini model context window limit in `collector.mjs` from `1,000,000` (1M) to `512,000` (512K) to match Antigravity's effective session context capacity.

## [1.6.2] - 2026-12-06

### Added
- Instant pre-paint loading spinner and status message on panel startup (eliminating blank initial frames while telemetry hydrates).

## [1.6.1] - 2026-12-03

### Changed
- Streamlined the CLI Quota tab layout: removed verbose per-card model lists, redundant status prose, local CLI path clutter, and raw CLI output box (now shown only as a debug fallback when pools fail to parse).

## [1.6.0] - 2026-12-03

### Added
- Persisted 3-mode CLI Quota query switch (**Disabled** / **Manual Only** / **Auto 3m**, stored in `prefs.json`), defaulting to **Manual Only** so opening the Quota tab never launches `agy.exe` automatically.
- Choosing **Disabled** blocks all `agy.exe` process launches on both frontend and backend (zero external subprocesses, zero Windows console flashes).
- Upgraded official quota sync from `agy -p /usage` to `agy usage --json`, displaying exact fractional percentages and model group descriptions.

## [1.5.1] - 2026-12-02

### Fixed
- Switched official `agy -p /usage` CLI quota fetching to strictly on-demand (removed background pre-warming during plugin initialization and dashboard open), eliminating occasional brief console window flashes on Windows when opening non-quota tabs.

## [1.5.0] - 2026-12-02

### Added
- Real disk export for Markdown (`.md`) and CSV (`.csv`) reports directly from the MCP server, bypassing iframe sandbox download restrictions.
- Timestamped report filenames (`agy-pulse-<window>-YYYYMMDD-HHmmss.<ext>`) so repeated exports never overwrite earlier files.
- UTF-8 BOM prefix on exported `.csv` files for clean Chinese rendering in Excel on Windows.
- Editable export directory popover next to the `MD` / `CSV` buttons with custom path input, quick presets (Downloads / Desktop / Documents / Plugin Folder), path validation, and persistent preference storage (`prefs.json`).
- Silent local telemetry auto-refresh when switching between local tabs (`Analytics & Models`, `Live Session`, `Tool Calls`) or returning focus to the panel (2-second throttle, no flicker, and explicitly skips CLI quota pre-warming).

## [1.4.0] - 2026-12-02

### Added
- Full bilingual (`EN` / `简体中文`) localization for official CLI quota pools, reset countdowns, and status badges.
- Memory + disk caching (`quota-cache.json`, 3-minute soft TTL) with event-driven background pre-warming for instant tab switching.
- Non-destructive quota refresh that keeps existing cards visible while syncing.

### Fixed
- Topbar button vertical and horizontal text alignment across `EN / 中` and segmented window controls.

## [1.3.1] - 2026-12-02

### Fixed
- Eliminated full-page flicker when filtering sessions by clicking a model card (surgical in-place DOM update).
- Prevented hover zoom on heatmap cells from spawning vertical scrollbars and removed harsh black hover outlines.
- Added dynamic activity charts adapted to `Today`, `7D`, `30D`, and `All` windows.
- Cleaned up `workspace_uris` parsing so trailing quotes/brackets no longer appear in workspace labels.

## [1.0.0] - 2026-12-02

### Added
- Initial zero-injection Antigravity MCP App plugin (`SEP-1865`) featuring Analytics & Models, Live Session telemetry, Tool Calls analytics, 6-month token heatmap, and official `agy -p /usage` CLI quota integration.
