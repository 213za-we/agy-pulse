# AGY Pulse

<p align="center">
  <img src="assets/logo.svg" alt="AGY Pulse Logo" width="72" height="72" />
</p>

<p align="center">
  <strong>专为 Google Antigravity 打造的零注入、纯本地遥测分析、模型用量统计、工具调用洞察与官方额度面板。</strong>
</p>

<p align="center">
  <a href="./README.md">English</a> | 简体中文
</p>

<p align="center">
  <img alt="Version" src="https://img.shields.io/badge/version-1.7.1-2563eb" />
  <img alt="Zero Injection" src="https://img.shields.io/badge/architecture-zero--injection%20MCP%20App-10b981" />
  <img alt="Node.js" src="https://img.shields.io/badge/node-%3E%3D22.5-339933" />
  <img alt="License" src="https://img.shields.io/badge/license-MIT-64748b" />
</p>

---

## 为什么做 AGY Pulse？

**AGY Pulse** 是一个严格遵循 Antigravity 官方插件与 MCP Apps（`SEP-1865`）规范的纯本地统计插件。它可以直观展示你的会话上下文占用、Token 消耗与缓存命中率、各模型请求分布、工具调用占比以及官方额度池状态——**完全不修改 `app.asar`，不做 Electron 注入，不开启 CDP 调试端口，也不探测未公开内部接口**。

- **零注入设计**：100% 走官方 Plugin + MCP App 通道，Antigravity 正常升级不会被破坏。
- **运行时零依赖**：后端直接基于 Node.js 内置模块（`node:sqlite` 等）运行，前端已打包为单文件 `ui.html`，安装即用，无需 `node_modules`。
- **纯本地异步增量扫描**：只读解析本地会话元数据与记录，按文件 `(mtime, size)` 做增量缓存，刷新秒开不卡顿；平时零后台外网请求，仅在你手动点击「同步模型库」或「刷新额度」时触发查询。

---

## 核心功能

### 1. 分析与模型（默认首页）
- **多时间维度**：支持 `今日`、`7天`、`30天`、`全部` 一键平滑切换。
- **核心指标**：总 Token（输入 / 缓存命中 / 输出）、缓存命中率、模型请求次数、工具调用次数与估算 API 参考费用。
- **按模型统计与多选无闪烁筛选**：模型列表限高滚动防止页面拉长；支持直接点击多个模型卡片，或打开 **`全部模型`** 弹窗查看本地全部模型、多选同步筛选下方会话，以及浏览官方参考单价表。
- **在线同步模型库（`同步模型库`）**：手动点击即可并发拉取 Antigravity 官方模型文档（`antigravity.google/docs/models.md`）与 OpenRouter 最新公开单价，持久化保存至 `model-catalog.json` 并立即重算面板费用。
- **动态活跃图表与半年热力图**：根据时间范围自适应展示小时/按日分布图，配合紧凑防溢出 6 个月活跃热力图与悬停放大动效。
- **工作区分布与会话检索**：按工作区统计消耗，最近会话表支持表头吸顶滚动、关键词搜索、隐藏子智能体及一键跳转详情。

### 2. 当前会话（Live Session）
- **上下文窗口仪表盘**：对齐 Antigravity 512K 上下文上限（Claude 200K），实时查看当前或指定会话的上下文占用比例。
- **纯净吞吐与步骤拆解**：缓存命中率、中位有效速率（仅统计连续内部执行步，剔除等待用户输入时间）、近 24 步上下文趋势图，以及表头吸顶限高滚动的步骤明细表。
- **静默自动更新**：切换本地页签或从对话窗口切回面板时自动静默刷新本地遥测（2 秒节流 + 增量缓存，不闪屏，且绝不触发 `agy` CLI）。

### 3. 工具调用（Tool Calls）
- **交互式动态环形图与限高排行**：工具分类环形图支持分段扫入动效、悬停发光加粗、中心数值实时切换与点击按分类筛选，右侧频次排行限高内部滚动，视图紧凑平衡。

### 4. 官方额度（CLI Quota）
- **对接官方 CLI**：本机安装官方 `agy` CLI 后，通过 `agy usage --json` 展示 Gemini 与 Claude/GPT 的每周及 5 小时剩余额度、包含模型列表与重置倒计时。
- **三档可控开关（已禁用 / 仅手动 / 3分钟自动）**：默认采用**仅手动**模式，切进本页只秒开展示本地缓存（`quota-cache.json`），绝不自动拉起 `agy.exe`；切到**已禁用**后会在前后端彻底禁止启动外部 CLI（零子进程、Windows 彻底不闪黑框）。

### 5. 实盘报告导出与中英文切换
- **真正落盘导出 `.md` / `.csv`**：由后端直接写入硬盘，默认保存至系统「下载」目录（`Downloads`），文件名附带本地时间戳避免覆盖，CSV 自动添加 UTF-8 BOM 防止 Windows Excel 中文乱码。
- **面板内自由修改导出位置**：点击 `CSV` 右侧的文件夹图标即可自定义保存路径，或一键切换「下载」「桌面」「文档」「插件目录」，设置自动持久化保存。
- **中英双语即时切换**：顶栏 `EN / 中` 实时切换全部文案（包含官方额度卡片与倒计时），语言偏好持久化保存在 `prefs.json`。

---

## 环境要求

- **Google Antigravity**（支持 MCP Apps 的桌面版或 IDE）
- **Node.js `>= 22.5`**（使用内置 `node:sqlite`，无需额外编译）
- *（可选）* 如需使用「官方额度」页签，请安装官方 Antigravity CLI（`agy`）并确保已在 `PATH` 中

---

## 安装方式

### 方式一：直接克隆到 Antigravity 插件目录（推荐）

**Windows（PowerShell）：**
```powershell
git clone https://github.com/213za-we/agy-pulse.git "$env:USERPROFILE\.gemini\config\plugins\agy-pulse"
```

**macOS / Linux：**
```bash
git clone https://github.com/213za-we/agy-pulse.git "$HOME/.gemini/config/plugins/agy-pulse"
```

完成后重启 Antigravity（或刷新 MCP 服务），即可在侧边栏 / 辅助面板中打开 **AGY Pulse**，或在对话中输入：
> `打开 AGY Pulse 面板`

### 方式二：下载 Release 压缩包

1. 前往 [Releases](https://github.com/213za-we/agy-pulse/releases) 下载最新版本压缩包。
2. 解压到 `~/.gemini/config/plugins/agy-pulse/`（确保 `plugin.json` 直接位于该目录下）。
3. 重启 Antigravity 即可生效。

---

## 运行文件与数据路径

插件运行时仅依赖以下 6 个核心文件：

| 文件 | 作用 |
| :--- | :--- |
| `plugin.json` | Antigravity 插件清单 |
| `mcp_config.json` | MCP Stdio 服务启动配置（`node --no-warnings server.mjs`） |
| `server.mjs` | 零依赖 MCP Apps（`SEP-1865`）服务端 |
| `collector.mjs` | 本地 SQLite 与会话日志只读采集器及 `agy` 额度解析器 |
| `ui.html` | 单文件打包好的可视化面板 |
| `assets/logo.svg` | 插件图标 |

用户偏好、在线同步模型价目表与额度缓存存放在独立的 `${PLUGIN_DATA}` 目录（`~/.gemini/antigravity/plugin_data/agy-pulse/`），不污染插件目录：
- `prefs.json` — 语言偏好（`en` / `zh`）、自定义导出目录与额度查询模式（`disabled` / `manual` / `auto`）
- `model-catalog.json` — 点击「同步模型库」后缓存的 Antigravity 官方模型名单与公开参考单价
- `quota-cache.json` — 最近一次官方 `agy usage --json` 查询缓存（3 分钟软有效期）

---

## 本地开发与重新构建

仓库内已包含编译好的 `ui.html`，普通用户安装后无需执行 `npm install`。如需修改前端界面并重新打包：

```bash
npm install
# 修改 src/app.mjs 或 scripts/build-ui.mjs 中的样式
npm run build
# 可选：将 6 个运行时文件同步到本机 Antigravity 插件目录
npm run sync:local
```

---

## 隐私与安全说明

- 仅以只读方式读取本机 Antigravity 会话元数据与记录文件，任何本地会话内容均不上传。
- 绝不修改 Antigravity 主程序、`app.asar` 或 `${PLUGIN_DATA}` 以外的任何配置。
- 平时零后台外网请求——仅在你主动点击「同步模型库」（读取公开 `antigravity.google/docs/models.md` 与 OpenRouter 公开价目表）或「刷新额度」（调用官方 `agy` CLI）时发起查询。

## 开源协议

[MIT](./LICENSE)
