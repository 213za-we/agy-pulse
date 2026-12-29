import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps';

const I18N = {
  en: {
    zeroBadge: 'Zero-Injection',
    winToday: 'Today',
    win7d: '7D',
    win30d: '30D',
    winAll: 'All',
    winLabelToday: 'Today',
    winLabel7d: 'Last 7 Days',
    winLabel30d: 'Last 30 Days',
    winLabelAll: 'All Time',
    winInactiveTip: 'Time window applies to Analytics & Tool Calls tabs',
    refresh: 'Refresh',
    refreshTitle: 'Refresh local telemetry',
    exportMdTitle: (dir) => (dir ? `Save Markdown report to ${dir}` : 'Save Markdown report'),
    exportCsvTitle: (dir) => (dir ? `Save CSV report to ${dir}` : 'Save CSV report'),
    exportDirBtnTip: (dir) => (dir ? `Export folder: ${dir} (click to change)` : 'Change export folder'),
    exportDirTitle: 'Export Folder',
    exportDirSub: 'MD and CSV reports save directly to this folder',
    exportDirPlaceholder: 'Enter full folder path, e.g. C:\\Users\\...\\Downloads',
    exportDirSave: 'Save Path',
    exportDirSaving: 'Saving...',
    exportDirReset: 'Reset to Downloads',
    presetDownloads: 'Downloads',
    presetDesktop: 'Desktop',
    presetDocuments: 'Documents',
    presetPlugin: 'Plugin Folder',
    tabAnalytics: 'Analytics & Models',
    tabSession: 'Live Session',
    tabTools: 'Tool Calls',
    tabQuota: 'CLI Quota',
    loading: 'Loading local Antigravity telemetry...',
    loadFailed: 'Failed to read telemetry data.',
    refreshFailed: 'Refresh failed: ',
    handshakeFailed: 'MCP App handshake failed: ',
    noData: 'No analytics data available.',
    noSessionsFound: 'No local session transcripts found in ',
    noStepsYet: 'No model steps recorded in this session yet.',
    noModelReqs: 'No model requests in this window.',
    noSessions: 'No matching sessions.',
    noTools: 'No tool calls recorded in this scope.',
    totalTokens: 'Total Tokens',
    inShort: 'In',
    cacheShort: 'Cache',
    outShort: 'Out',
    modelRequests: 'Model Requests',
    toolCallsSub: (tc, avg, sess) => `${tc} tools (${avg}/req) · ${sess} sessions`,
    cacheHitSpeed: 'Cache Hit & Speed',
    medianSub: (tps, days) => `Median ${tps !== null ? tps + ' tok/s' : '—'} · ${days} active day(s)`,
    refApiEst: 'Ref API Estimate',
    refApiSub: (bytes) => `Public API rates · Logs ${bytes}`,
    actTodayTitle: 'Today Hourly Activity (00:00–23:00)',
    act7dTitle: '7-Day Token & Request Trend',
    act30dTitle: '30-Day Daily Activity',
    actAllTitle: '6-Month Activity Heatmap',
    peakHour: (h, tok) => `Peak ${h} (${tok})`,
    peakDay: (d, tok) => `Peak ${d} (${tok})`,
    streak: (n) => `${n}d streak`,
    streakLabel: 'Active Streak',
    peakDayLabel: 'Peak Day',
    avgPerDayLabel: 'Avg / Active Day',
    cacheReusedLabel: 'Cache Reused',
    daysUnit: 'd',
    reqCurve: 'Requests curve',
    heatmapSub: '26-week daily token activity',
    less: 'Less',
    more: 'More',
    modelReqTitle: 'Model Requests & Usage',
    modelFilterHint: 'Click cards to multi-select sessions',
    clearFilter: 'Clear',
    selectedModelsCount: (n) => `${n} selected`,
    allModelsBtn: (n) => `All Models (${n})`,
    allModelsBtnTip: 'View all local models, multi-select session filter, or inspect pricing catalog',
    syncModelsBtn: 'Sync Models',
    syncModelsSyncing: 'Syncing...',
    syncModelsTip: (ts) => (ts ? `Sync latest models & public rates (Last synced: ${ts})` : 'Sync latest models & public API rates from OpenRouter & Antigravity docs'),
    modelPopTabFilter: (n) => `Multi-Filter (${n})`,
    modelPopTabCatalog: (n) => `Pricing Catalog (${n})`,
    modelPopSearch: 'Search models or providers...',
    modelPopSelectAll: 'Select All',
    modelPopClearAll: 'Clear',
    modelPopNoMatch: 'No matching models.',
    modelPopInWindow: 'In window',
    modelPopOtherWindow: '0 in window',
    catalogStatusLive: (ts, n) => `Live synced ${ts} · ${n} models`,
    catalogStatusBuiltin: (n) => `Built-in 2026 rates · ${n} models (click Sync for latest)`,
    catalogColModel: 'Model',
    catalogColRates: 'In / Cache / Out ($/1M)',
    catalogColCtx: 'Ctx',
    catalogBadgeLive: 'LIVE',
    catalogBadgeBuiltin: 'BUILT-IN',
    toastSyncOk: (n) => `Synced ${n} latest models & refreshed costs`,
    toastSyncErr: (e) => `Model sync failed: ${e}`,
    unitPriceTip: (p) => `Rate: $${p.input} / $${p.cacheRead} / $${p.output} per 1M`,
    reqsUnit: 'reqs',
    sessionsUnit: 'session(s)',
    toolCallsUnit: 'tool calls',
    totalShort: 'Total',
    avgCtxShort: 'Avg Ctx',
    avgOutShort: 'Avg Out',
    estShort: 'Est.',
    workspacesTitle: 'Workspaces & Storage',
    localStorageLabel: 'Local Telemetry Footprint',
    dbLabel: 'Summary DB',
    logsLabel: 'Transcripts',
    convsLabel: 'Sessions',
    recentSessionsTitle: 'Recent Sessions',
    searchPlaceholder: 'Search title or workspace...',
    hideSubagents: 'Hide Subagents',
    colSession: 'Session',
    colWorkspace: 'Workspace',
    colModel: 'Model',
    colReqs: 'Reqs',
    colTools: 'Tools',
    colContext: 'Context',
    colTotal: 'Total',
    colUpdated: 'Updated',
    subTag: 'SUB',
    activeSession: 'Active Session',
    workspace: 'Workspace',
    turns: 'Turns',
    requests: 'Requests',
    toolCalls: 'Tool Calls',
    compactions: 'Compactions',
    span: 'Span',
    updated: 'Updated',
    contextWindow: 'Context Window',
    ctxHealthy: 'Healthy',
    ctxActive: 'Active',
    ctxHigh: 'Consider /compact',
    ofLimit: (win, pct) => `of ${win} · ${pct}%`,
    cacheHitRate: 'Cache Hit Rate',
    latestReused: (latest, reused) => `Latest ${latest} · Reused ${reused}`,
    effectiveSpeed: 'Effective Speed (Median)',
    latestLatency: (tps, lat) => `Latest ${tps !== null ? tps + ' tok/s' : '—'} · Latency ${lat !== null ? lat + 's' : '—'}`,
    sessionVolume: 'Session Volume',
    sessionVolSub: (reqs, tools, cost) => `${reqs} reqs · ${tools} tools · Ref <strong>$${cost}</strong>`,
    tokenComp: 'Token Composition',
    tokenCompSub: (c, f, o) => `Cache ${c}% · Fresh ${f}% · Output ${o}%`,
    cacheRead: 'Cache Read',
    freshInput: 'Fresh Input',
    output: 'Output',
    cacheHitCurve: 'Cache Hit % (0–100%)',
    peakContext: 'Peak Context:',
    trendTitle: 'Context & Cache Trend (Latest 24 Steps)',
    trendHint: 'Hover bars for per-step telemetry',
    stepTitle: 'Step Telemetry (Latest 25)',
    stepHint: 'Internal step throughput (excludes user-idle turns)',
    colStep: 'Step',
    colTime: 'Time',
    colFreshIn: 'Fresh In',
    colCache: 'Cache',
    colHit: 'Hit %',
    colOutput: 'Output',
    colSpeed: 'Speed',
    toolAnalytics: 'Tool-Call Analytics',
    scopeWindow: (w) => `Window Scope: ${w}`,
    scopeSession: (t) => `Active Session: ${t}`,
    btnWindowTotal: 'Window Total',
    btnActiveSession: 'Active Session',
    totalToolCalls: 'Total Tool Calls',
    acrossReqs: (r) => `Across ${r} model request(s)`,
    avgToolsPerReq: 'Avg Tools / Request',
    batchingHint: 'Higher ratio = better batching',
    distinctTools: 'Distinct Tools',
    catGroups: (n) => `${n} category group(s)`,
    mostUsedTool: 'Most Used Tool',
    callsShare: (c, p) => `${c} calls (${p}%)`,
    noToolCallsShort: 'No tool calls recorded',
    catSplitTitle: 'Category Breakdown',
    catSplitHint: 'Hover or click slice to filter',
    donutCallsLabel: 'CALLS',
    toolFreqTitle: 'Tool Call Frequency',
    hoverBarHint: 'Hover any bar for details',
    // Quota tab
    quotaChecking: 'Running official <code>agy usage --json</code> to fetch live quota pools (~5s on cold CLI start)...',
    quotaRefreshingBtn: 'Refreshing...',
    quotaReservedPill: 'Official CLI Bridge',
    quotaHeroTitle: 'Official Antigravity CLI Quota Bridge',
    quotaHeroDesc: 'To remain <strong>100% zero-injection</strong> with zero credential scraping, AGY Pulse queries real 5-hour and weekly quota pools via the documented <code>agy usage --json</code> CLI command.',
    quotaBtnCheck: 'Check Official Quota',
    quotaBtnRecheck: 'Re-check Official CLI',
    quotaBtnRefresh: 'Refresh Quota',
    quotaNotDetected: 'agy CLI Not Detected',
    quotaNotDetectedMsg: 'Official Antigravity CLI (agy) was not detected on this machine. Install and sign in to agy, then click Check Quota to fetch live quota pools without any client injection.',
    quotaGuideTitle: 'How to enable live quota polling:',
    quotaGuide1: 'Install the official Antigravity CLI (<code>agy</code>) and sign in once in your terminal;',
    quotaGuide2: 'Return here and click <strong>Re-check Official CLI</strong> — AGY Pulse invokes <code>agy usage --json</code> (no model call consumed) and renders each quota pool.',
    quotaGuideNote: 'All local telemetry tabs (Analytics & Models, Live Session, Tool Calls) work fully without the CLI.',
    quotaConnected: 'Official CLI Connected',
    quotaDetectedCheck: 'CLI Detected (Check Output)',
    quotaDisabledPill: 'CLI Query Disabled',
    quotaDisabledTitle: 'CLI Quota Querying Is Disabled',
    quotaDisabledDesc: 'AGY Pulse will not launch the external <code>agy</code> CLI process (zero background subprocesses, zero console flashes on Windows). Switch to <strong>Manual</strong> or <strong>Auto</strong> above whenever you want to check quota.',
    quotaModeDisabled: 'Disabled',
    quotaModeManual: 'Manual Only',
    quotaModeAuto: 'Auto (3m)',
    quotaModeNoteDisabled: 'CLI querying is turned off — agy.exe will never be spawned.',
    quotaModeNoteManual: 'Manual mode: opening this tab shows cached data only and never spawns agy.exe automatically. Click Refresh Quota to sync.',
    quotaModeNoteAuto: 'Auto mode: refreshes via agy usage --json when opening this tab if cache is older than 3 minutes (~5s cold start).',
    toastQuotaMode: (m) => `CLI Quota mode: ${m}`,
    quotaLoadedMsg: (n, cached) => `Loaded ${n} live quota pool(s) from official agy CLI${cached ? ' (cached snapshot)' : ''}.`,
    quotaRawHint: 'Executed official agy usage --json. Inspect raw output below.',
    quotaPathLabel: 'CLI:',
    quotaCheckedLabel: 'Synced:',
    quotaCacheNote: 'Manual mode by default · zero automatic CLI spawns unless requested',
    quotaRawTitle: 'Raw CLI Output',
    quotaFullReady: 'Full / Ready',
    quotaResetSoon: 'Resetting soon',
    quotaResetsIn: (d, h, m) => (d > 0 ? `Resets in ${d}d ${h}h` : h > 0 ? `Resets in ${h}h ${m}m` : `Resets in ${m}m`),
    quotaResetAtTip: (tStr) => `Exact reset time: ${tStr}`,
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    toastWinSwitched: (w) => `Window switched to ${w}`,
    toastCopied: (fmt, w) => `Copied ${fmt} report (${w})`,
    toastDownloaded: (f) => `Downloaded ${f}`,
    toastSaved: (p) => `Saved to ${p}`,
    toastDirSaved: (d) => `Export folder set to ${d}`,
    toastExportFail: 'Export failed: no data available',
    toastExportErr: (e) => `Export error: ${e}`,
    toastLang: 'Language: English',
  },
  zh: {
    zeroBadge: '零注入 · 纯本地',
    winToday: '今日',
    win7d: '7天',
    win30d: '30天',
    winAll: '全部',
    winLabelToday: '今日',
    winLabel7d: '近 7 天',
    winLabel30d: '近 30 天',
    winLabelAll: '累计全部',
    winInactiveTip: '时间窗口作用于「分析与模型」和「工具调用」页签',
    refresh: '刷新',
    refreshTitle: '刷新本地遥测数据',
    exportMdTitle: (dir) => (dir ? `导出 Markdown 报告到 ${dir}` : '导出 Markdown 报告'),
    exportCsvTitle: (dir) => (dir ? `导出 CSV 报告到 ${dir}` : '导出 CSV 报告'),
    exportDirBtnTip: (dir) => (dir ? `当前导出目录：${dir}（点击修改）` : '修改导出目录'),
    exportDirTitle: '导出保存目录',
    exportDirSub: '点击 MD / CSV 后将直接把报告文件保存到该目录',
    exportDirPlaceholder: '输入完整文件夹路径，例如 C:\\Users\\...\\Downloads',
    exportDirSave: '保存路径',
    exportDirSaving: '保存中...',
    exportDirReset: '恢复默认下载目录',
    presetDownloads: '下载',
    presetDesktop: '桌面',
    presetDocuments: '文档',
    presetPlugin: '插件目录',
    tabAnalytics: '分析与模型',
    tabSession: '当前会话',
    tabTools: '工具调用',
    tabQuota: '官方额度',
    loading: '正在读取本地 Antigravity 遥测数据...',
    loadFailed: '读取遥测数据失败。',
    refreshFailed: '刷新失败：',
    handshakeFailed: 'MCP App 握手失败：',
    noData: '暂无历史统计数据。',
    noSessionsFound: '未在本地找到会话轨迹记录：',
    noStepsYet: '当前会话暂无模型请求记录。',
    noModelReqs: '该时间范围内暂无模型请求记录。',
    noSessions: '没有匹配的会话记录。',
    noTools: '该范围内暂无工具调用记录。',
    totalTokens: '总 Token 消耗',
    inShort: '新增输入',
    cacheShort: '缓存读取',
    outShort: '输出',
    modelRequests: '模型请求次数',
    toolCallsSub: (tc, avg, sess) => `${tc} 次工具（${avg}/请求）· ${sess} 个会话`,
    cacheHitSpeed: '缓存命中与速率',
    medianSub: (tps, days) => `中位速率 ${tps !== null ? tps + ' tok/s' : '—'} · ${days} 个活跃天`,
    refApiEst: 'API 参考费用',
    refApiSub: (bytes) => `按公开单价估算 · 日志 ${bytes}`,
    actTodayTitle: '今日 24 小时活跃分布（00:00–23:00）',
    act7dTitle: '近 7 天 Token 与请求趋势',
    act30dTitle: '近 30 天每日活跃趋势',
    actAllTitle: '近 6 个月活跃热力图',
    peakHour: (h, tok) => `峰值时段 ${h} (${tok})`,
    peakDay: (d, tok) => `峰值日 ${d} (${tok})`,
    streak: (n) => `连续活跃 ${n} 天`,
    streakLabel: '连续活跃',
    peakDayLabel: '单日峰值',
    avgPerDayLabel: '活跃日均消耗',
    cacheReusedLabel: '累计缓存复用',
    daysUnit: ' 天',
    reqCurve: '请求次数曲线',
    heatmapSub: '近 26 周每日 Token 消耗',
    less: '少',
    more: '多',
    modelReqTitle: '各模型请求次数与消耗',
    modelFilterHint: '点击卡片可多选筛选下方会话',
    clearFilter: '清除',
    selectedModelsCount: (n) => `已选 ${n} 个模型`,
    allModelsBtn: (n) => `全部模型 (${n})`,
    allModelsBtnTip: '查看全部本地模型、多选筛选会话或查看公开参考单价表',
    syncModelsBtn: '同步模型库',
    syncModelsSyncing: '同步中…',
    syncModelsTip: (ts) => (ts ? `从 OpenRouter 与官方模型文档同步最新模型与价格（上次同步：${ts}）` : '从 OpenRouter 与 Antigravity 官方文档同步最新模型及公开单价，并刷新页面费用'),
    modelPopTabFilter: (n) => `模型多选 (${n})`,
    modelPopTabCatalog: (n) => `参考单价表 (${n})`,
    modelPopSearch: '搜索模型或厂商...',
    modelPopSelectAll: '全选',
    modelPopClearAll: '清空',
    modelPopNoMatch: '没有匹配的模型。',
    modelPopInWindow: '当前窗口',
    modelPopOtherWindow: '本窗口 0 次',
    catalogStatusLive: (ts, n) => `在线已同步 ${ts} · 共 ${n} 个模型`,
    catalogStatusBuiltin: (n) => `内置 2026 参考单价 · 共 ${n} 个模型（可点击同步获取最新）`,
    catalogColModel: '模型',
    catalogColRates: '输入 / 缓存 / 输出 ($/1M)',
    catalogColCtx: '上下文',
    catalogBadgeLive: '在线',
    catalogBadgeBuiltin: '内置',
    toastSyncOk: (n) => `已同步 ${n} 个最新模型单价，并刷新页面估算`,
    toastSyncErr: (e) => `同步模型库失败：${e}`,
    unitPriceTip: (p) => `参考单价：输入 $${p.input} / 缓存 $${p.cacheRead} / 输出 $${p.output} (每百万)`,
    reqsUnit: '次请求',
    sessionsUnit: '个会话',
    toolCallsUnit: '次工具调用',
    totalShort: '总计',
    avgCtxShort: '均上下文',
    avgOutShort: '均输出',
    estShort: '参考费',
    workspacesTitle: '工作区与本地体量',
    localStorageLabel: '本地遥测占用',
    dbLabel: '索引库',
    logsLabel: '轨迹日志',
    convsLabel: '总会话',
    recentSessionsTitle: '最近会话列表',
    searchPlaceholder: '搜索会话标题或工作区...',
    hideSubagents: '隐藏子智能体',
    colSession: '会话标题',
    colWorkspace: '工作区',
    colModel: '最近模型',
    colReqs: '请求数',
    colTools: '工具数',
    colContext: '上下文',
    colTotal: '总消耗',
    colUpdated: '更新时间',
    subTag: '子',
    activeSession: '当前查看会话',
    workspace: '工作区',
    turns: '用户轮次',
    requests: '模型请求',
    toolCalls: '工具调用',
    compactions: '压缩次数',
    span: '跨度',
    updated: '最近活跃',
    contextWindow: '当前上下文占用',
    ctxHealthy: '健康',
    ctxActive: '适中',
    ctxHigh: '建议 /compact',
    ofLimit: (win, pct) => `参考上限 ${win} · 占比 ${pct}%`,
    cacheHitRate: '缓存命中率',
    latestReused: (latest, reused) => `最近一步 ${latest} · 累计复用 ${reused}`,
    effectiveSpeed: '有效生成速率（中位）',
    latestLatency: (tps, lat) => `最近一步 ${tps !== null ? tps + ' tok/s' : '—'} · 中位耗时 ${lat !== null ? lat + 's' : '—'}`,
    sessionVolume: '本会话累计体量',
    sessionVolSub: (reqs, tools, cost) => `${reqs} 次请求 · ${tools} 次工具 · 参考 <strong>$${cost}</strong>`,
    tokenComp: 'Token 构成比例',
    tokenCompSub: (c, f, o) => `缓存 ${c}% · 新增输入 ${f}% · 输出 ${o}%`,
    cacheRead: '缓存读取',
    freshInput: '新增输入',
    output: '模型输出',
    cacheHitCurve: '缓存命中率曲线 (0–100%)',
    peakContext: '峰值上下文：',
    trendTitle: '近期步骤上下文与缓存命中趋势（近 24 步）',
    trendHint: '悬停柱条查看单步详情',
    stepTitle: '步骤明细（最近 25 步）',
    stepHint: '仅统计连续内部执行步（含首字与思考，已剔除等用户时间）',
    colStep: '步号',
    colTime: '时间',
    colFreshIn: '新增输入',
    colCache: '缓存读取',
    colHit: '命中率',
    colOutput: '输出',
    colSpeed: '速率',
    toolAnalytics: '工具调用分析',
    scopeWindow: (w) => `统计范围：${w}`,
    scopeSession: (t) => `当前会话：${t}`,
    btnWindowTotal: '当前窗口总计',
    btnActiveSession: '仅当前会话',
    totalToolCalls: '累计工具调用',
    acrossReqs: (r) => `分布于 ${r} 次模型请求`,
    avgToolsPerReq: '单次请求平均工具数',
    batchingHint: '数值越高说明并行/批量度越高',
    distinctTools: '涉及工具种类',
    catGroups: (n) => `共 ${n} 个功能分类`,
    mostUsedTool: '最高频工具',
    callsShare: (c, p) => `${c} 次调用（占比 ${p}%）`,
    noToolCallsShort: '暂无工具调用',
    catSplitTitle: '工具分类分布',
    catSplitHint: '悬停预览 · 点击按分类筛选',
    donutCallsLabel: '次调用',
    toolFreqTitle: '工具调用频次排行',
    hoverBarHint: '悬停进度条查看详情',
    // Quota tab
    quotaChecking: '正在调用官方 <code>agy -p /usage</code> 获取实时额度（CLI 首次冷启动需约 4–8 秒）...',
    quotaRefreshingBtn: '刷新中…',
    quotaReservedPill: '官方 CLI 额度通道',
    quotaHeroTitle: '官方 Antigravity CLI 额度查询通道',
    quotaHeroDesc: '为保持 <strong>100% 零注入与零凭证风险</strong>，AGY Pulse 仅通过官方命令 <code>agy usage --json</code> 查询 5 小时与每周真实剩余额度。',
    quotaBtnCheck: '检测并刷新官方额度',
    quotaBtnRecheck: '重新检测官方 CLI',
    quotaBtnRefresh: '刷新额度',
    quotaNotDetected: '未检测到官方 agy CLI',
    quotaNotDetectedMsg: '本机尚未检测到官方 Antigravity CLI（agy）。安装并在终端登录 agy 后，点击下方按钮即可零注入获取真实剩余额度。',
    quotaGuideTitle: '启用方式：',
    quotaGuide1: '安装官方 Antigravity CLI（<code>agy</code>）并在终端运行一次完成登录；',
    quotaGuide2: '回到此处点击 <strong>重新检测官方 CLI</strong>，插件会自动调用 <code>agy usage --json</code>（不消耗模型调用）并可视化展示各模型池余量。',
    quotaGuideNote: '提示：即使不安装 agy CLI，「分析与模型」「当前会话」「工具调用」全部本地功能均可正常使用。',
    quotaConnected: '官方 CLI 已连接',
    quotaDetectedCheck: '已检测到 CLI（请查看输出）',
    quotaDisabledPill: '已禁止 CLI 查询',
    quotaDisabledTitle: '已关闭官方额度 CLI 查询',
    quotaDisabledDesc: '当前已彻底禁止插件启动外部 <code>agy</code> 进程（零外部子进程、Windows 彻底不闪黑框）。需要查看时，在上方切回<strong>仅手动</strong>或<strong>3分钟自动</strong>即可。',
    quotaModeDisabled: '已禁用',
    quotaModeManual: '仅手动',
    quotaModeAuto: '3分钟自动',
    quotaModeNoteDisabled: '已禁用模式：插件绝不启动 agy.exe，彻底避免任何命令窗闪现。',
    quotaModeNoteManual: '仅手动模式：切进本页只显示缓存，绝不自动启动 agy.exe；仅在主动点击「刷新额度」时查询一次。',
    quotaModeNoteAuto: '自动模式：切进本页时若缓存超过 3 分钟将自动调用 agy usage --json 更新（单次冷查询约 5 秒）。',
    toastQuotaMode: (m) => `额度查询模式已切换为：${m}`,
    quotaLoadedMsg: (n, cached) => `已通过官方 agy CLI 获取 ${n} 项实时额度池${cached ? '（本地缓存快照）' : ''}。`,
    quotaRawHint: '已执行官方 agy usage --json，可在下方查看原始输出。',
    quotaPathLabel: 'CLI：',
    quotaCheckedLabel: '同步时间：',
    quotaCacheNote: '默认仅手动刷新 · 切页绝不自动启动 agy.exe',
    quotaRawTitle: '官方 CLI 原始输出',
    quotaFullReady: '满额就绪',
    quotaResetSoon: '即将重置',
    quotaResetsIn: (d, h, m) => (d > 0 ? `${d} 天 ${h} 小时后重置` : h > 0 ? `${h} 小时 ${m} 分钟后重置` : `${m} 分钟后重置`),
    quotaResetAtTip: (tStr) => `预计重置时间：${tStr}`,
    weekdaysShort: ['日', '一', '二', '三', '四', '五', '六'],
    monthsShort: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    toastWinSwitched: (w) => `已切换统计范围：${w}`,
    toastCopied: (fmt, w) => `已复制 ${fmt} 报告（${w}）`,
    toastDownloaded: (f) => `已导出 ${f}`,
    toastSaved: (p) => `已保存至 ${p}`,
    toastDirSaved: (d) => `导出目录已修改为 ${d}`,
    toastExportFail: '导出失败：暂无数据',
    toastExportErr: (e) => `导出出错：${e}`,
    toastLang: '已切换为简体中文',
  },
};

const state = {
  data: null,
  quota: null,
  quotaLoading: false,
  loading: true,
  refreshing: false,
  error: null,
  lang: 'en',
  quotaMode: 'manual',
  exportDir: '',
  defaultExportDir: '',
  exportPresets: [],
  exportPopoverOpen: false,
  exportSaving: false,
  exportDirError: '',
  activeTab: 'analytics',
  window: 'all',
  toolScope: 'window',
  selectedSessionId: null,
  filterModels: new Set(),
  modelPopoverOpen: false,
  modelPopoverTab: 'filter',
  modelPopoverQuery: '',
  modelSyncing: false,
  filterToolCategory: null,
  sessionQuery: '',
  hideSubagents: false,
  shellMounted: false,
};

let toastTimer = null;

function t() {
  return I18N[state.lang] || I18N.en;
}

function getWinLabel(w = state.window) {
  const dict = t();
  return {
    today: dict.winLabelToday,
    '7d': dict.winLabel7d,
    '30d': dict.winLabel30d,
    all: dict.winLabelAll,
  }[w] || w;
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtNum(n) {
  const v = Number(n || 0);
  if (v >= 1_000_000_000) return `${(v / 1_000_000_000).toFixed(2)}B`;
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(2)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`;
  return String(Math.round(v));
}

function fmtBytes(b) {
  const v = Number(b || 0);
  if (v >= 1024 * 1024) return `${(v / (1024 * 1024)).toFixed(2)} MB`;
  if (v >= 1024) return `${(v / 1024).toFixed(1)} KB`;
  return `${v} B`;
}

function fmtSpan(mins) {
  const m = Number(mins || 0);
  if (m < 1) return '<1m';
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  if (h >= 24) return `${Math.floor(h / 24)}d ${h % 24}h`;
  return rem ? `${h}h ${rem}m` : `${h}h`;
}

function fmtPct(v) {
  if (v === null || v === undefined || Number.isNaN(Number(v))) return '—';
  return `${Number(v).toFixed(1)}%`;
}

function fmtTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleTimeString(state.lang === 'zh' ? 'zh-CN' : 'en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function fmtDateTime(msOrIso) {
  if (!msOrIso) return '—';
  const d = new Date(msOrIso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(state.lang === 'zh' ? 'zh-CN' : 'en-US', {
    month: state.lang === 'zh' ? '2-digit' : 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function shortModel(name) {
  return String(name || 'unknown')
    .replace(/^gemini-/i, '')
    .replace(/-tiered-/i, '-');
}

function catClass(cat) {
  const c = String(cat || '').toLowerCase();
  if (c === 'mcp') return 'cat-mcp';
  if (c === 'agent') return 'cat-agent';
  if (c === 'ui') return 'cat-ui';
  if (c === 'web') return 'cat-web';
  return 'cat-builtin';
}

function catColorVar(cat) {
  const c = String(cat || '').toLowerCase();
  if (c === 'mcp') return 'var(--c-purple)';
  if (c === 'agent') return 'var(--c-output)';
  if (c === 'ui') return 'var(--c-cyan)';
  if (c === 'web') return 'var(--c-good)';
  return 'var(--c-fresh)';
}

function localizePool(p) {
  const dict = t();
  const isZh = state.lang === 'zh';

  let group = p.group || p.label || '';
  if (isZh) {
    if (/^gemini\s*models$/i.test(group)) group = 'Gemini 模型';
    else if (/^claude\s+and\s+gpt\s*models$/i.test(group)) group = 'Claude & GPT 模型';
  } else {
    if (/^claude\s+and\s+gpt\s*models$/i.test(group)) group = 'Claude & GPT Models';
  }

  let limit = p.limitName || '';
  if (isZh) {
    if (/weekly/i.test(limit)) limit = '每周额度';
    else if (/five\s*hour|5\s*h/i.test(limit)) limit = '5 小时额度';
  } else {
    if (/weekly/i.test(limit)) limit = 'Weekly Limit';
    else if (/five\s*hour|5\s*h/i.test(limit)) limit = '5-Hour Limit';
  }

  let resetNote = '';
  let resetTip = '';
  if (p.resetAt) {
    const ms = Date.parse(p.resetAt);
    if (!Number.isNaN(ms) && ms > 86_400_000) {
      const diffMs = ms - Date.now();
      if (diffMs <= 0) {
        resetNote = dict.quotaResetSoon;
      } else {
        const totalMin = Math.round(diffMs / 60_000);
        const days = Math.floor(totalMin / 1440);
        const hours = Math.floor((totalMin % 1440) / 60);
        const mins = totalMin % 60;
        resetNote = dict.quotaResetsIn(days, hours, mins);
      }
      resetTip = dict.quotaResetAtTip(fmtDateTime(ms));
    }
  } else if (p.isFull || p.remainingPct >= 100) {
    resetNote = dict.quotaFullReady;
  }

  const title = limit ? `${group} · ${limit}` : group;
  return { title, resetNote, resetTip };
}

function getWinData() {
  if (!state.data?.windows) return null;
  return state.data.windows[state.window] || state.data.windows.all || null;
}

function showToast(msg, duration = 2400) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), duration);
}

function setupTooltip() {
  const tip = document.getElementById('floating-tip');
  if (!tip) return;

  const positionTip = (x, y) => {
    const pad = 12;
    const rect = tip.getBoundingClientRect();
    let left = x + 12;
    let top = y - rect.height - 12;
    if (left + rect.width > window.innerWidth - pad) {
      left = Math.max(pad, x - rect.width - 12);
    }
    if (top < pad) {
      top = Math.min(window.innerHeight - rect.height - pad, y + 16);
    }
    tip.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
  };

  document.addEventListener('pointerover', (e) => {
    const target = e.target.closest('[data-tip]');
    if (!target) return;
    const text = target.getAttribute('data-tip');
    if (!text) return;
    tip.textContent = text;
    tip.classList.add('visible');
    positionTip(e.clientX, e.clientY);
  });

  document.addEventListener('pointermove', (e) => {
    if (!tip.classList.contains('visible')) return;
    const target = e.target.closest('[data-tip]');
    if (!target) {
      tip.classList.remove('visible');
      return;
    }
    positionTip(e.clientX, e.clientY);
  });

  document.addEventListener('pointerout', (e) => {
    const target = e.target.closest('[data-tip]');
    if (!target) return;
    const next = e.relatedTarget?.closest?.('[data-tip]');
    if (!next) tip.classList.remove('visible');
  });
}

function updateChromeLabels() {
  const dict = t();
  const badgeText = document.getElementById('zero-badge-text');
  if (badgeText) badgeText.textContent = dict.zeroBadge;

  const winLabels = { today: dict.winToday, '7d': dict.win7d, '30d': dict.win30d, all: dict.winAll };
  document.querySelectorAll('#window-seg .seg-btn').forEach((b) => {
    const k = b.dataset.window;
    if (winLabels[k]) b.textContent = winLabels[k];
  });

  const tabLabels = {
    analytics: dict.tabAnalytics,
    session: dict.tabSession,
    tools: dict.tabTools,
    quota: dict.tabQuota,
  };
  document.querySelectorAll('#tab-bar .tab-btn').forEach((b) => {
    const k = b.dataset.tab;
    if (tabLabels[k]) b.textContent = tabLabels[k];
  });

  const refSpan = document.getElementById('btn-refresh-label');
  if (refSpan) refSpan.textContent = dict.refresh;
  const refBtn = document.getElementById('btn-refresh');
  if (refBtn) refBtn.title = dict.refreshTitle;

  const mdBtn = document.getElementById('btn-export-md');
  if (mdBtn) {
    mdBtn.removeAttribute('title');
    mdBtn.setAttribute('data-tip', dict.exportMdTitle(state.exportDir));
  }
  const csvBtn = document.getElementById('btn-export-csv');
  if (csvBtn) {
    csvBtn.removeAttribute('title');
    csvBtn.setAttribute('data-tip', dict.exportCsvTitle(state.exportDir));
  }
  const dirBtn = document.getElementById('btn-export-dir');
  if (dirBtn) {
    dirBtn.setAttribute('data-tip', dict.exportDirBtnTip(state.exportDir));
    dirBtn.classList.toggle('active', state.exportPopoverOpen);
  }
  if (state.exportPopoverOpen) renderExportPopover();

  document.querySelectorAll('#lang-toggle .lang-opt').forEach((el) => {
    el.classList.toggle('active', el.dataset.lang === state.lang);
  });
}

function syncIndicators(animate = true) {
  const segGroup = document.getElementById('window-seg');
  const segInd = document.getElementById('seg-indicator');
  const winRelevant = state.activeTab === 'analytics' || state.activeTab === 'tools';
  if (segGroup) {
    segGroup.classList.toggle('seg-dimmed', !winRelevant);
    if (!winRelevant) segGroup.setAttribute('data-tip', t().winInactiveTip);
    else segGroup.removeAttribute('data-tip');
  }
  if (segGroup && segInd) {
    const activeBtn = segGroup.querySelector(`.seg-btn[data-window="${state.window}"]`);
    segGroup.querySelectorAll('.seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.window === state.window);
    });
    if (activeBtn) {
      if (!animate) segInd.style.transition = 'none';
      segInd.style.width = `${activeBtn.offsetWidth}px`;
      segInd.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;
      if (!animate) {
        segInd.getBoundingClientRect();
        segInd.style.transition = '';
      }
    }
  }

  const tabBar = document.getElementById('tab-bar');
  const tabInd = document.getElementById('tab-indicator');
  if (tabBar && tabInd) {
    const activeTab = tabBar.querySelector(`.tab-btn[data-tab="${state.activeTab}"]`);
    tabBar.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === state.activeTab);
    });
    if (activeTab) {
      if (!animate) tabInd.style.transition = 'none';
      tabInd.style.width = `${activeTab.offsetWidth}px`;
      tabInd.style.transform = `translate3d(${activeTab.offsetLeft}px, 0, 0)`;
      if (!animate) {
        tabInd.getBoundingClientRect();
        tabInd.style.transition = '';
      }
    }
  }

  const shimmer = document.getElementById('top-shimmer');
  if (shimmer) shimmer.classList.toggle('active', state.refreshing || state.loading || state.quotaLoading || state.modelSyncing);

  const refBtn = document.getElementById('btn-refresh');
  if (refBtn) {
    refBtn.disabled = state.refreshing;
    refBtn.classList.toggle('spinning', state.refreshing);
  }
}

function mountShell() {
  if (state.shellMounted) return;
  const root = document.getElementById('app');
  if (!root) return;

  root.innerHTML = `
    <div class="top-shimmer" id="top-shimmer"></div>
    <div class="shell">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 13h4l3-7 4 12 3-7 2 2h4"/>
            </svg>
          </div>
          <div class="brand-text">
            <span class="brand-title">AGY Pulse</span>
            <span class="zero-badge"><i class="live-dot"></i><span id="zero-badge-text">Zero-Injection</span></span>
          </div>
        </div>

        <div class="controls">
          <div class="seg-group" id="window-seg" role="tablist" aria-label="Time window">
            <div class="seg-indicator" id="seg-indicator"></div>
            <button type="button" class="seg-btn" data-window="today">Today</button>
            <button type="button" class="seg-btn" data-window="7d">7D</button>
            <button type="button" class="seg-btn" data-window="30d">30D</button>
            <button type="button" class="seg-btn" data-window="all">All</button>
          </div>
          <div class="lang-toggle" id="lang-toggle" role="group" aria-label="Language">
            <button type="button" class="lang-opt" data-lang="en">EN</button>
            <button type="button" class="lang-opt" data-lang="zh">中</button>
          </div>
          <button type="button" class="btn btn-icon" id="btn-refresh" data-action="refresh">
            <svg class="ico-spin" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/>
            </svg>
            <span id="btn-refresh-label">Refresh</span>
          </button>
          <div class="export-wrap" id="export-wrap">
            <button type="button" class="btn" id="btn-export-md" data-action="export-md">MD</button>
            <button type="button" class="btn" id="btn-export-csv" data-action="export-csv">CSV</button>
            <button type="button" class="btn btn-folder" id="btn-export-dir" data-action="toggle-export-dir" aria-label="Export folder">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
              </svg>
            </button>
            <div class="export-popover" id="export-popover" role="dialog" aria-label="Export folder settings"></div>
          </div>
        </div>
      </header>

      <nav class="tabs" id="tab-bar" role="tablist">
        <button type="button" class="tab-btn" data-tab="analytics">Analytics &amp; Models</button>
        <button type="button" class="tab-btn" data-tab="session">Live Session</button>
        <button type="button" class="tab-btn" data-tab="tools">Tool Calls</button>
        <button type="button" class="tab-btn" data-tab="quota">CLI Quota</button>
        <div class="tab-indicator" id="tab-indicator"></div>
      </nav>

      <div id="error-banner"></div>
      <main class="stage" id="view-stage"></main>
    </div>
    <div id="floating-tip" class="floating-tip" role="tooltip"></div>
    <div id="toast" class="toast" aria-live="polite"></div>
  `;

  state.shellMounted = true;
  setupTooltip();
  updateChromeLabels();

  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(() => syncIndicators(false));
    const segEl = document.getElementById('window-seg');
    const tabEl = document.getElementById('tab-bar');
    if (segEl) ro.observe(segEl);
    if (tabEl) ro.observe(tabEl);
  }
  window.addEventListener('resize', () => syncIndicators(false));
  requestAnimationFrame(() => syncIndicators(false));
}

const app = new App({ name: 'AGY Pulse', version: '1.7.1' }, {});

function applyPrefsFromServer(prefs) {
  if (!prefs || typeof prefs !== 'object') return;
  if (prefs.lang === 'zh' || prefs.lang === 'en') state.lang = prefs.lang;
  if (prefs.quotaMode === 'disabled' || prefs.quotaMode === 'manual' || prefs.quotaMode === 'auto') {
    state.quotaMode = prefs.quotaMode;
  }
  if (typeof prefs.exportDir === 'string' && prefs.exportDir) state.exportDir = prefs.exportDir;
  if (typeof prefs.defaultExportDir === 'string' && prefs.defaultExportDir) state.defaultExportDir = prefs.defaultExportDir;
  if (Array.isArray(prefs.exportPresets)) state.exportPresets = prefs.exportPresets;
}

app.ontoolinput = () => {
  if (!state.data) {
    state.loading = true;
    renderView('none');
  }
};

app.ontoolresult = (result) => {
  const isInitial = !state.data;
  state.loading = false;
  state.refreshing = false;
  if (result?.isError) {
    state.error = result?.content?.[0]?.text || t().loadFailed;
  } else if (result?.structuredContent && result.structuredContent.windows) {
    state.data = result.structuredContent;
    applyPrefsFromServer(state.data.prefs);
    if (state.data.quota && !state.quota) {
      state.quota = state.data.quota;
    }
    if (state.data.defaultWindow && !state.selectedSessionId) {
      state.window = state.data.defaultWindow;
    }
    state.selectedSessionId = state.data.activeSession?.id || null;
    state.error = null;
    lastLocalSyncAt = Date.now();
  }
  updateChromeLabels();
  requestAnimationFrame(() => syncIndicators(true));
  renderView(isInitial ? 'tab' : 'soft');
};

app.ontoolcancelled = () => {
  state.loading = false;
  state.refreshing = false;
  syncIndicators(true);
};

app.onhostcontextchanged = (ctx) => {
  if (ctx?.theme) applyDocumentTheme(ctx.theme);
  if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
};

async function persistLang(nextLang) {
  try {
    await app.callServerTool({ name: 'pulse_set_prefs', arguments: { lang: nextLang } });
  } catch { /* non-fatal */ }
}

let lastLocalSyncAt = 0;
let silentSyncInFlight = false;
const SILENT_SYNC_THROTTLE_MS = 2000;

function computeTelemetryFingerprint(d) {
  if (!d) return '';
  const allS = d.windows?.all?.summary || {};
  const todayS = d.windows?.today?.summary || {};
  const cur = d.activeSession || {};
  return [
    allS.totalTokens || 0,
    allS.requests || 0,
    allS.toolCalls || 0,
    allS.sessions || 0,
    todayS.totalTokens || 0,
    todayS.requests || 0,
    cur.id || '',
    cur.latestContext || 0,
    cur.requests || 0,
    cur.toolCallsTotal || 0,
    Array.isArray(cur.steps) ? cur.steps.length : 0,
  ].join('|');
}

async function silentRefreshLocal() {
  if (!state.data || state.loading || state.refreshing || silentSyncInFlight) return;
  if (state.activeTab === 'quota') return;
  if (Date.now() - lastLocalSyncAt < SILENT_SYNC_THROTTLE_MS) return;

  silentSyncInFlight = true;
  const prevFp = computeTelemetryFingerprint(state.data);
  try {
    const args = { window: state.window, skipQuotaPrewarm: true };
    if (state.selectedSessionId) args.conversationId = state.selectedSessionId;
    const res = await app.callServerTool({ name: 'pulse_refresh', arguments: args });
    lastLocalSyncAt = Date.now();
    if (res?.structuredContent?.windows) {
      const nextData = res.structuredContent;
      const nextFp = computeTelemetryFingerprint(nextData);
      state.data = nextData;
      applyPrefsFromServer(state.data.prefs);
      if (state.data.quota && !state.quota) state.quota = state.data.quota;
      state.selectedSessionId = state.data.activeSession?.id || state.selectedSessionId;
      state.error = null;
      if (nextFp !== prevFp && state.activeTab !== 'quota') {
        const scrollY = window.scrollY;
        renderView('none');
        window.scrollTo(0, scrollY);
      }
    }
  } catch { /* silent background check: keep existing view untouched */ }
  finally {
    silentSyncInFlight = false;
  }
}

async function refreshFromServer(nextConvId = state.selectedSessionId) {
  state.refreshing = true;
  state.error = null;
  if (nextConvId) state.selectedSessionId = nextConvId;
  syncIndicators(true);

  const stage = document.getElementById('view-stage');
  if (stage && state.data) stage.classList.add('stage-busy');

  try {
    const args = { window: state.window };
    if (nextConvId) args.conversationId = nextConvId;
    const res = await app.callServerTool({ name: 'pulse_refresh', arguments: args });
    if (res?.structuredContent?.windows) {
      state.data = res.structuredContent;
      applyPrefsFromServer(state.data.prefs);
      if (state.data.quota) state.quota = state.data.quota;
      state.selectedSessionId = state.data.activeSession?.id || nextConvId;
      state.error = null;
      lastLocalSyncAt = Date.now();
      updateChromeLabels();
    }
  } catch (err) {
    state.error = `${t().refreshFailed}${err?.message || String(err)}`;
  } finally {
    state.loading = false;
    state.refreshing = false;
    if (stage) stage.classList.remove('stage-busy');
    syncIndicators(true);
    renderView('soft');
  }
}

async function setQuotaMode(nextMode) {
  if (nextMode !== 'disabled' && nextMode !== 'manual' && nextMode !== 'auto') return;
  if (nextMode === state.quotaMode) return;
  state.quotaMode = nextMode;
  const dict = t();
  const label = nextMode === 'disabled' ? dict.quotaModeDisabled : nextMode === 'auto' ? dict.quotaModeAuto : dict.quotaModeManual;
  showToast(dict.toastQuotaMode(label));
  if (state.activeTab === 'quota') renderView('soft');
  try {
    const res = await app.callServerTool({ name: 'pulse_set_prefs', arguments: { quotaMode: nextMode } });
    if (res?.structuredContent) applyPrefsFromServer(res.structuredContent);
  } catch { /* non-fatal */ }
}

async function checkCliQuota(force = true) {
  if (state.quotaMode === 'disabled') return;
  if (state.quotaLoading) return;
  state.quotaLoading = true;
  syncIndicators(true);
  // Keep existing cards visible while refreshing (only update button state!)
  if (state.activeTab === 'quota') {
    if (state.quota) {
      const btn = document.getElementById('btn-quota-refresh');
      if (btn) {
        btn.disabled = true;
        btn.classList.add('spinning');
        const lbl = btn.querySelector('.qbtn-lbl');
        if (lbl) lbl.textContent = t().quotaRefreshingBtn;
      }
    } else {
      renderView('soft');
    }
  }

  try {
    const res = await app.callServerTool({
      name: 'pulse_check_cli_quota',
      arguments: { force: Boolean(force) },
    });
    if (res?.structuredContent) {
      state.quota = res.structuredContent;
    }
  } catch (err) {
    if (!state.quota) {
      state.quota = {
        ok: false,
        installed: false,
        message: `${err?.message || String(err)}`,
        pools: [],
        rawOutput: '',
      };
    } else {
      showToast(err?.message || 'Quota refresh failed');
    }
  } finally {
    state.quotaLoading = false;
    syncIndicators(true);
    if (state.activeTab === 'quota') renderView('soft');
  }
}

function renderExportPopover() {
  const pop = document.getElementById('export-popover');
  const dirBtn = document.getElementById('btn-export-dir');
  if (!pop) return;
  if (dirBtn) dirBtn.classList.toggle('active', state.exportPopoverOpen);
  pop.classList.toggle('open', state.exportPopoverOpen);
  if (!state.exportPopoverOpen) return;

  const dict = t();
  const presetLabel = (id) => ({
    downloads: dict.presetDownloads,
    desktop: dict.presetDesktop,
    documents: dict.presetDocuments,
    plugin: dict.presetPlugin,
  }[id] || id);

  const curLower = (state.exportDir || '').toLowerCase();
  const chipsHtml = (state.exportPresets || []).map((p) => {
    const isAct = p.path && p.path.toLowerCase() === curLower;
    return `<button type="button" class="ep-chip${isAct ? ' active' : ''}" data-preset-dir="${esc(p.path)}" data-tip="${esc(p.path)}">${esc(presetLabel(p.id))}</button>`;
  }).join('');

  const curInputVal = document.getElementById('export-dir-input')?.value;
  const val = curInputVal !== undefined && state.exportDirError ? curInputVal : (state.exportDir || state.defaultExportDir || '');

  pop.innerHTML = `
    <div class="ep-head">
      <div class="ep-title">${esc(dict.exportDirTitle)}</div>
      <div class="ep-sub">${esc(dict.exportDirSub)}</div>
    </div>
    <input type="text" id="export-dir-input" class="ep-input" value="${esc(val)}" placeholder="${esc(dict.exportDirPlaceholder)}" spellcheck="false" autocomplete="off" />
    ${chipsHtml ? `<div class="ep-presets">${chipsHtml}</div>` : ''}
    ${state.exportDirError ? `<div class="ep-err">${esc(state.exportDirError)}</div>` : ''}
    <div class="ep-actions">
      <button type="button" class="btn ep-btn" data-action="reset-export-dir" ${state.exportSaving ? 'disabled' : ''}>${esc(dict.exportDirReset)}</button>
      <button type="button" class="btn btn-primary ep-btn" data-action="save-export-dir" ${state.exportSaving ? 'disabled' : ''}>${esc(state.exportSaving ? dict.exportDirSaving : dict.exportDirSave)}</button>
    </div>
  `;
}

function toggleExportPopover(force) {
  const next = typeof force === 'boolean' ? force : !state.exportPopoverOpen;
  state.exportPopoverOpen = next;
  if (!next) state.exportDirError = '';
  renderExportPopover();
  if (next) {
    requestAnimationFrame(() => {
      const inp = document.getElementById('export-dir-input');
      if (inp) {
        inp.focus();
        inp.select();
      }
    });
  }
}

async function saveExportDir(rawPath) {
  if (state.exportSaving) return;
  state.exportSaving = true;
  state.exportDirError = '';
  renderExportPopover();
  try {
    const res = await app.callServerTool({
      name: 'pulse_set_prefs',
      arguments: { exportDir: rawPath },
    });
    const sc = res?.structuredContent;
    if (sc && sc.ok === false) {
      state.exportDirError = sc.error || t().toastExportFail;
    } else if (sc) {
      applyPrefsFromServer(sc);
      state.exportPopoverOpen = false;
      state.exportDirError = '';
      updateChromeLabels();
      showToast(t().toastDirSaved(state.exportDir), 3200);
    }
  } catch (err) {
    state.exportDirError = err?.message || String(err);
  } finally {
    state.exportSaving = false;
    renderExportPopover();
  }
}

async function exportReport(format) {
  const dict = t();
  const btnId = format === 'csv' ? 'btn-export-csv' : 'btn-export-md';
  const btn = document.getElementById(btnId);
  if (btn) btn.disabled = true;
  try {
    const res = await app.callServerTool({
      name: 'pulse_export',
      arguments: { window: state.window, format },
    });
    const payload = res?.structuredContent;
    if (!payload?.ok || !payload.savedPath) {
      showToast(payload?.error ? dict.toastExportErr(payload.error) : dict.toastExportFail, 3600);
      return;
    }
    if (payload.exportDir && payload.exportDir !== state.exportDir) {
      state.exportDir = payload.exportDir;
      updateChromeLabels();
    }
    showToast(dict.toastSaved(payload.savedPath), 4200);
  } catch (err) {
    showToast(dict.toastExportErr(err?.message || String(err)), 3600);
  } finally {
    if (btn) btn.disabled = false;
  }
}

function renderGauge(pct) {
  const clamped = Math.max(0, Math.min(100, Number(pct || 0)));
  const r = 20;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped / 100);
  const strokeColor = clamped >= 65 ? 'var(--c-danger)' : clamped >= 35 ? 'var(--c-warn)' : 'var(--c-accent)';
  return `
    <svg class="gauge" viewBox="0 0 52 52" width="52" height="52">
      <circle cx="26" cy="26" r="${r}" fill="none" stroke="var(--c-track)" stroke-width="5"/>
      <circle class="gauge-arc" cx="26" cy="26" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="5"
        stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
        transform="rotate(-90 26 26)"/>
      <text x="26" y="29.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--c-text)">${clamped.toFixed(0)}%</text>
    </svg>
  `;
}

function renderStackedBarChart(items, opts) {
  const dict = t();
  const { showValueAbove = false, labelStep = 1, xLabelFn, tipFn } = opts;
  const maxTok = Math.max(1, ...items.map((x) => x.tokens || 0));
  const maxReq = Math.max(1, ...items.map((x) => x.requests || 0));

  const w = 720;
  const h = 152;
  const padL = 14;
  const padR = 14;
  const padTop = showValueAbove ? 22 : 14;
  const padBot = 24;
  const chartH = h - padTop - padBot;
  const slot = (w - padL - padR) / Math.max(1, items.length);
  const barW = Math.max(6, Math.min(38, slot * 0.6));

  const bars = items
    .map((item, idx) => {
      const cx = padL + idx * slot + slot / 2;
      const tot = item.tokens || 0;
      const bh = tot > 0 ? Math.max(4, (tot / maxTok) * chartH) : 2;
      const y = padTop + chartH - bh;

      const cacheH = tot > 0 ? (bh * (item.cacheReadTokens || 0)) / tot : 0;
      const freshH = tot > 0 ? (bh * (item.inputTokens || 0)) / tot : 0;
      const outH = Math.max(0, bh - cacheH - freshH);

      const xLbl = idx % labelStep === 0 || idx === items.length - 1 ? xLabelFn(item, idx) : '';
      const valLbl = showValueAbove && tot > 0 ? fmtNum(tot) : '';
      const tip = tipFn(item);

      return `
        <g class="chart-bar-grp" data-tip="${esc(tip)}">
          <rect x="${(cx - slot / 2).toFixed(1)}" y="${padTop}" width="${slot.toFixed(1)}" height="${chartH}" fill="transparent"/>
          ${
            tot > 0
              ? `
            <rect class="bar-fresh" x="${(cx - barW / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="var(--c-output)"/>
            <rect class="bar-fresh" x="${(cx - barW / 2).toFixed(1)}" y="${(y + outH).toFixed(1)}" width="${barW.toFixed(1)}" height="${(freshH + cacheH).toFixed(1)}" rx="2" fill="var(--c-fresh)"/>
            <rect class="bar-cache" x="${(cx - barW / 2).toFixed(1)}" y="${(y + outH + freshH).toFixed(1)}" width="${barW.toFixed(1)}" height="${cacheH.toFixed(1)}" rx="2" fill="var(--c-cache)"/>
          `
              : `<rect x="${(cx - barW / 2).toFixed(1)}" y="${(padTop + chartH - 2).toFixed(1)}" width="${barW.toFixed(1)}" height="2" rx="1" fill="var(--c-track)"/>`
          }
          ${valLbl ? `<text x="${cx.toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--c-muted)">${esc(valLbl)}</text>` : ''}
          ${xLbl ? `<text x="${cx.toFixed(1)}" y="${(h - 6).toFixed(1)}" text-anchor="middle" font-size="10" fill="var(--c-muted)">${esc(xLbl)}</text>` : ''}
        </g>
      `;
    })
    .join('');

  const hasReqs = items.some((x) => (x.requests || 0) > 0);
  const reqPts = hasReqs
    ? items
        .map((item, idx) => {
          const cx = padL + idx * slot + slot / 2;
          const py = padTop + chartH - ((item.requests || 0) / maxReq) * (chartH * 0.92);
          return `${cx.toFixed(1)},${py.toFixed(1)}`;
        })
        .join(' ')
    : '';

  return `
    <div class="chart-wrap">
      <svg viewBox="0 0 ${w} ${h}" class="activity-svg">
        <line x1="${padL}" y1="${padTop}" x2="${w - padR}" y2="${padTop}" stroke="var(--c-border)" stroke-dasharray="3 3"/>
        <line x1="${padL}" y1="${padTop + chartH / 2}" x2="${w - padR}" y2="${padTop + chartH / 2}" stroke="var(--c-border)" stroke-dasharray="3 3"/>
        <line x1="${padL}" y1="${padTop + chartH}" x2="${w - padR}" y2="${padTop + chartH}" stroke="var(--c-border)"/>
        ${bars}
        ${reqPts ? `<polyline fill="none" stroke="var(--c-purple)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${reqPts}" pointer-events="none" opacity="0.9"/>` : ''}
      </svg>
      <div class="legend-row">
        <span><i class="dot dot-cache"></i>${esc(dict.cacheRead)}</span>
        <span><i class="dot dot-fresh"></i>${esc(dict.freshInput)}</span>
        <span><i class="dot dot-output"></i>${esc(dict.output)}</span>
        ${reqPts ? `<span><i class="dot dot-req-line"></i>${esc(dict.reqCurve)}</span>` : ''}
      </div>
    </div>
  `;
}

function renderCompactHeatmap(heatmap) {
  const dict = t();
  const data = state.data;
  const list = heatmap || [];
  const maxTok = Math.max(1, ...list.map((d) => d.tokens || 0));
  const firstDow = list.length ? list[0].dow : 0;

  const padded = [];
  for (let i = 0; i < firstDow; i++) padded.push(null);
  for (const d of list) padded.push(d);
  while (padded.length % 7 !== 0) padded.push(null);

  const weekCount = padded.length / 7;
  const monthLabels = [];
  let prevMonth = null;
  for (let w = 0; w < weekCount; w++) {
    const firstValid = padded.slice(w * 7, w * 7 + 7).find(Boolean);
    if (firstValid && firstValid.month !== prevMonth) {
      monthLabels.push(dict.monthsShort[(firstValid.month - 1) % 12] || '');
      prevMonth = firstValid.month;
    } else {
      monthLabels.push('');
    }
  }

  const monthHeader = monthLabels.map((m) => `<div class="hm-month">${esc(m)}</div>`).join('');

  const cols = [];
  for (let w = 0; w < weekCount; w++) {
    const colCells = [];
    for (let r = 0; r < 7; r++) {
      const d = padded[w * 7 + r];
      if (!d) {
        colCells.push('<div class="hm-cell hm-pad"></div>');
        continue;
      }
      let lvl = 0;
      if (d.tokens > 0) {
        const ratio = d.tokens / maxTok;
        if (ratio >= 0.72) lvl = 4;
        else if (ratio >= 0.42) lvl = 3;
        else if (ratio >= 0.16) lvl = 2;
        else lvl = 1;
      }
      const tip = `${d.date} · ${fmtNum(d.tokens)} tokens · ${d.requests} ${dict.reqsUnit} · ${d.toolCalls} ${dict.toolCallsUnit} · ${d.sessions} ${dict.sessionsUnit} · $${d.costUsd.toFixed(4)}`;
      colCells.push(`<div class="hm-cell hm-l${lvl}" data-tip="${esc(tip)}"></div>`);
    }
    cols.push(`<div class="hm-col">${colCells.join('')}</div>`);
  }

  const dowAxis = [1, 3, 5].map((d) => dict.weekdaysShort[d]);
  const allSum = data?.windows?.all?.summary || {};
  const meta = data?.activityMeta || {};
  const avgPerActiveDay = allSum.activeDays > 0 ? Math.round(allSum.totalTokens / allSum.activeDays) : 0;

  return `
    <div class="hm-layout">
      <div class="hm-left">
        <div class="hm-scroll-safe">
          <div class="hm-inner">
            <div class="hm-dow-col">
              <div class="hm-month-spacer"></div>
              <div class="hm-dow-grid">
                <span></span><span>${esc(dowAxis[0])}</span><span></span><span>${esc(dowAxis[1])}</span><span></span><span>${esc(dowAxis[2])}</span><span></span>
              </div>
            </div>
            <div class="hm-body">
              <div class="hm-months" style="grid-template-columns:repeat(${weekCount},13px)">${monthHeader}</div>
              <div class="hm-weeks" style="grid-template-columns:repeat(${weekCount},13px)">${cols.join('')}</div>
            </div>
          </div>
        </div>
        <div class="legend-row" style="margin-top:6px;">
          <span class="muted">${esc(dict.heatmapSub)}</span>
          <span class="hm-scale ml-auto">
            <span class="muted">${esc(dict.less)}</span>
            <i class="hm-swatch hm-l0"></i>
            <i class="hm-swatch hm-l1"></i>
            <i class="hm-swatch hm-l2"></i>
            <i class="hm-swatch hm-l3"></i>
            <i class="hm-swatch hm-l4"></i>
            <span class="muted">${esc(dict.more)}</span>
          </span>
        </div>
      </div>

      <div class="hm-side-stats">
        <div class="hm-stat-item">
          <span class="hm-stat-lbl">${esc(dict.streakLabel)}</span>
          <strong class="hm-stat-val good mono">${meta.streakDays || 0}${esc(dict.daysUnit)}</strong>
        </div>
        <div class="hm-stat-item">
          <span class="hm-stat-lbl">${esc(dict.peakDayLabel)}</span>
          <strong class="hm-stat-val mono">${meta.peakDay ? fmtNum(meta.peakDay.tokens) : '—'}</strong>
          <span class="hm-stat-sub mono">${meta.peakDay ? esc(meta.peakDay.date) : ''}</span>
        </div>
        <div class="hm-stat-item">
          <span class="hm-stat-lbl">${esc(dict.avgPerDayLabel)}</span>
          <strong class="hm-stat-val mono">${fmtNum(avgPerActiveDay)}</strong>
        </div>
        <div class="hm-stat-item">
          <span class="hm-stat-lbl">${esc(dict.cacheReusedLabel)}</span>
          <strong class="hm-stat-val mono">${fmtNum(allSum.cacheReadTokens || 0)}</strong>
        </div>
      </div>
    </div>
  `;
}

function renderActivityPanel() {
  const dict = t();
  const data = state.data;
  const meta = data?.activityMeta || {};
  const w = state.window;

  if (w === 'today') {
    const hourly = data.hourlyToday || [];
    const peak = hourly.reduce((best, h) => (h.tokens > (best?.tokens || 0) ? h : best), null);
    const badge = peak && peak.tokens > 0 ? `<span class="meta-pill">${esc(dict.peakHour(peak.label, fmtNum(peak.tokens)))}</span>` : '';
    const chart = renderStackedBarChart(hourly, {
      showValueAbove: false,
      labelStep: 3,
      xLabelFn: (h) => `${String(h.hour).padStart(2, '0')}h`,
      tipFn: (h) => `${h.label} · ${fmtNum(h.tokens)} tokens · ${h.requests} ${dict.reqsUnit} · ${h.toolCalls} ${dict.toolCallsUnit} · $${h.costUsd.toFixed(4)}`,
    });
    return `<div class="section-head"><h3>${esc(dict.actTodayTitle)}</h3><div class="head-pills">${badge}</div></div>${chart}`;
  }

  if (w === '7d') {
    const days7 = (data.heatmap || []).slice(-7);
    const peak = days7.reduce((best, d) => (d.tokens > (best?.tokens || 0) ? d : best), null);
    const badge = peak && peak.tokens > 0 ? `<span class="meta-pill">${esc(dict.peakDay(peak.date.slice(5), fmtNum(peak.tokens)))}</span>` : '';
    const chart = renderStackedBarChart(days7, {
      showValueAbove: true,
      labelStep: 1,
      xLabelFn: (d) => `${d.month}/${d.day} ${dict.weekdaysShort[d.dow]}`,
      tipFn: (d) => `${d.date} · ${fmtNum(d.tokens)} tokens · ${d.requests} ${dict.reqsUnit} · ${d.toolCalls} ${dict.toolCallsUnit} · $${d.costUsd.toFixed(4)}`,
    });
    return `<div class="section-head"><h3>${esc(dict.act7dTitle)}</h3><div class="head-pills">${badge}</div></div>${chart}`;
  }

  if (w === '30d') {
    const days30 = (data.heatmap || []).slice(-30);
    const peak = days30.reduce((best, d) => (d.tokens > (best?.tokens || 0) ? d : best), null);
    const badge = peak && peak.tokens > 0 ? `<span class="meta-pill">${esc(dict.peakDay(peak.date.slice(5), fmtNum(peak.tokens)))}</span>` : '';
    const chart = renderStackedBarChart(days30, {
      showValueAbove: false,
      labelStep: 5,
      xLabelFn: (d) => `${d.month}/${d.day}`,
      tipFn: (d) => `${d.date} · ${fmtNum(d.tokens)} tokens · ${d.requests} ${dict.reqsUnit} · ${d.toolCalls} ${dict.toolCallsUnit} · $${d.costUsd.toFixed(4)}`,
    });
    return `<div class="section-head"><h3>${esc(dict.act30dTitle)}</h3><div class="head-pills">${badge}</div></div>${chart}`;
  }

  const pills = [];
  if (meta.streakDays > 0) pills.push(`<span class="meta-pill meta-good">${esc(dict.streak(meta.streakDays))}</span>`);
  if (meta.peakDay) pills.push(`<span class="meta-pill">${esc(dict.peakDay(meta.peakDay.date, fmtNum(meta.peakDay.tokens)))}</span>`);
  return `<div class="section-head"><h3>${esc(dict.actAllTitle)}</h3><div class="head-pills">${pills.join('')}</div></div>${renderCompactHeatmap(data.heatmap)}`;
}

async function syncModelCatalogFromServer() {
  if (state.modelSyncing) return;
  const dict = t();
  state.modelSyncing = true;
  syncIndicators(true);
  const btn = document.getElementById('btn-sync-models');
  if (btn) {
    const lockedW = btn.getBoundingClientRect().width;
    if (lockedW > 0) btn.style.width = `${Math.ceil(lockedW)}px`;
    btn.disabled = true;
    btn.classList.add('spinning');
    const lbl = btn.querySelector('.sync-btn-lbl');
    if (lbl) lbl.textContent = dict.syncModelsSyncing;
  }
  const popBtn = document.getElementById('btn-pop-sync-models');
  if (popBtn) {
    const lockedPopW = popBtn.getBoundingClientRect().width;
    if (lockedPopW > 0) popBtn.style.width = `${Math.ceil(lockedPopW)}px`;
    popBtn.disabled = true;
    popBtn.classList.add('spinning');
  }

  try {
    const args = { window: state.window };
    if (state.selectedSessionId) args.conversationId = state.selectedSessionId;
    const res = await app.callServerTool({ name: 'pulse_sync_models', arguments: args });
    const sc = res?.structuredContent;
    if (sc?.telemetry?.windows) {
      state.data = sc.telemetry;
      applyPrefsFromServer(state.data.prefs);
      if (state.data.quota) state.quota = state.data.quota;
      state.selectedSessionId = state.data.activeSession?.id || state.selectedSessionId;
      lastLocalSyncAt = Date.now();
    }
    if (sc?.ok) {
      showToast(dict.toastSyncOk(sc.sync?.syncedCount || state.data?.modelCatalog?.totalModels || 0), 3400);
    } else {
      showToast(dict.toastSyncErr(sc?.sync?.error || 'Network error'), 4200);
    }
  } catch (err) {
    showToast(dict.toastSyncErr(err?.message || String(err)), 4200);
  } finally {
    state.modelSyncing = false;
    syncIndicators(true);
    renderView('soft');
    if (state.modelPopoverOpen) renderModelPopover();
  }
}

function getAllLocalModels() {
  const winModels = getWinData()?.models || [];
  const allModels = state.data?.windows?.all?.models || [];
  const winMap = new Map(winModels.map((m) => [m.model, m]));
  const combined = [];
  for (const m of winModels) {
    combined.push({ ...m, inCurrentWindow: true });
  }
  for (const m of allModels) {
    if (!winMap.has(m.model)) {
      combined.push({ ...m, requests: 0, requestSharePct: 0, inCurrentWindow: false });
    }
  }
  return combined;
}

function renderModelPopover() {
  const pop = document.getElementById('model-popover');
  const btn = document.getElementById('btn-all-models');
  if (!pop) return;
  if (btn) btn.classList.toggle('active', state.modelPopoverOpen);
  pop.classList.toggle('open', state.modelPopoverOpen);
  if (!state.modelPopoverOpen) return;

  const dict = t();
  const localModels = getAllLocalModels();
  const catalog = state.data?.modelCatalog || { syncedAt: null, totalModels: 0, models: [] };
  const q = state.modelPopoverQuery.trim().toLowerCase();

  const tabHeader = `
    <div class="mp-tabs">
      <button type="button" class="mp-tab ${state.modelPopoverTab === 'filter' ? 'active' : ''}" data-model-pop-tab="filter">${esc(dict.modelPopTabFilter(localModels.length))}</button>
      <button type="button" class="mp-tab ${state.modelPopoverTab === 'catalog' ? 'active' : ''}" data-model-pop-tab="catalog">${esc(dict.modelPopTabCatalog(catalog.totalModels || (catalog.models || []).length))}</button>
    </div>
  `;

  let bodyHtml = '';
  if (state.modelPopoverTab === 'filter') {
    const filtered = localModels.filter((m) => !q || m.model.toLowerCase().includes(q));
    const rows = filtered.length
      ? filtered
          .map((m) => {
            const checked = state.filterModels.has(m.model);
            const rateStr = m.unitPricing ? `$${m.unitPricing.input}/$${m.unitPricing.output}` : '';
            return `
              <label class="mp-check-row ${checked ? 'checked' : ''} ${m.inCurrentWindow ? '' : 'is-zero'}">
                <input type="checkbox" data-toggle-model-chk="${esc(m.model)}" ${checked ? 'checked' : ''} />
                <span class="mp-model-name mono">${esc(m.model)}</span>
                <span class="mp-row-right mono">
                  ${rateStr ? `<span class="mp-rate muted">${esc(rateStr)}</span>` : ''}
                  <span class="mp-req-badge">${m.inCurrentWindow ? `${m.requests} ${esc(dict.colReqs)}` : esc(dict.modelPopOtherWindow)}</span>
                </span>
              </label>`;
          })
          .join('')
      : `<div class="empty-note" style="padding:14px 8px;">${esc(dict.modelPopNoMatch)}</div>`;

    bodyHtml = `
      <div class="mp-toolbar">
        <input type="search" id="model-pop-search" class="mp-search" value="${esc(state.modelPopoverQuery)}" placeholder="${esc(dict.modelPopSearch)}" autocomplete="off" />
        <button type="button" class="mp-mini-btn" data-action="model-select-all">${esc(dict.modelPopSelectAll)}</button>
        <button type="button" class="mp-mini-btn" data-action="model-clear-all">${esc(dict.modelPopClearAll)}</button>
      </div>
      <div class="mp-list">${rows}</div>
    `;
  } else {
    const catModels = (catalog.models || []).filter((m) => {
      if (!q) return true;
      return `${m.id} ${m.label} ${m.provider}`.toLowerCase().includes(q);
    });
    const statusText = catalog.syncedAt
      ? dict.catalogStatusLive(fmtDateTime(catalog.syncedAt), catModels.length)
      : dict.catalogStatusBuiltin(catModels.length);

    const catRows = catModels.length
      ? catModels
          .map(
            (m) => `
            <tr>
              <td>
                <div class="mp-cat-name">${esc(m.label || m.id)}</div>
                <div class="mp-cat-id mono muted">${esc(m.id)}</div>
              </td>
              <td class="num mono">$${m.input} / $${m.cacheRead} / $${m.output}</td>
              <td class="num mono muted">${fmtNum(m.contextWindow)}</td>
              <td><span class="mp-src-badge ${m.source === 'live' ? 'src-live' : 'src-builtin'}">${esc(m.source === 'live' ? dict.catalogBadgeLive : dict.catalogBadgeBuiltin)}</span></td>
            </tr>`
          )
          .join('')
      : `<tr><td colspan="4" class="empty-note">${esc(dict.modelPopNoMatch)}</td></tr>`;

    bodyHtml = `
      <div class="mp-toolbar">
        <input type="search" id="model-pop-search" class="mp-search" value="${esc(state.modelPopoverQuery)}" placeholder="${esc(dict.modelPopSearch)}" autocomplete="off" />
        <button type="button" id="btn-pop-sync-models" class="mp-mini-btn mp-mini-primary ${state.modelSyncing ? 'spinning' : ''}" data-action="sync-models" ${state.modelSyncing ? 'disabled' : ''}>
          ${esc(state.modelSyncing ? dict.syncModelsSyncing : dict.syncModelsBtn)}
        </button>
      </div>
      <div class="mp-status muted">${esc(statusText)}</div>
      <div class="mp-list mp-cat-table-wrap">
        <table class="tbl mp-cat-tbl">
          <thead>
            <tr>
              <th>${esc(dict.catalogColModel)}</th>
              <th class="num">${esc(dict.catalogColRates)}</th>
              <th class="num">${esc(dict.catalogColCtx)}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>${catRows}</tbody>
        </table>
      </div>
    `;
  }

  pop.innerHTML = `${tabHeader}${bodyHtml}`;
}

function toggleModelPopover(force) {
  const next = typeof force === 'boolean' ? force : !state.modelPopoverOpen;
  state.modelPopoverOpen = next;
  if (!next) state.modelPopoverQuery = '';
  renderModelPopover();
}

function buildModelFilterSlotHtml() {
  const dict = t();
  const count = state.filterModels.size;
  if (count > 0) {
    const label = count === 1
      ? `${dict.clearFilter}: ${shortModel([...state.filterModels][0])} ×`
      : `${dict.selectedModelsCount(count)} ×`;
    return `<button type="button" class="mini-clear-btn" data-clear-model="1">${esc(label)}</button>`;
  }
  return '';
}

function buildFilteredSessionRowsHtml() {
  const dict = t();
  const q = state.sessionQuery.trim().toLowerCase();
  const hasModelFilter = state.filterModels.size > 0;
  const list = (state.data?.sessions || []).filter((sess) => {
    if (state.hideSubagents && sess.isSubagent) return false;
    if (hasModelFilter) {
      const used = sess.modelsUsed || [sess.latestModel];
      if (!used.some((m) => state.filterModels.has(m))) return false;
    }
    if (q) {
      const hay = `${sess.title} ${sess.workspace} ${sess.latestModel}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const countEl = document.getElementById('sessions-count-pill');
  if (countEl) {
    const totalAll = (state.data?.sessions || []).length;
    countEl.textContent = list.length !== totalAll ? `${list.length} / ${totalAll}` : `${totalAll}`;
  }

  if (!list.length) {
    return `<tr><td colspan="8" class="empty-note">${esc(dict.noSessions)}</td></tr>`;
  }

  return list
    .slice(0, 50)
    .map(
      (sess) => `
      <tr class="clickable-row" data-jump-session="${esc(sess.id)}">
        <td class="title-cell">${sess.isSubagent ? `<span class="tag-sub">${esc(dict.subTag)}</span> ` : ''}${esc(sess.title)}</td>
        <td class="muted" ${sess.workspacePath ? `data-tip="${esc(sess.workspacePath)}"` : ''}>${esc(sess.workspace)}</td>
        <td><span class="pill-model">${esc(shortModel(sess.latestModel))}</span></td>
        <td class="num mono">${sess.requests}</td>
        <td class="num mono">${sess.toolCallsTotal}</td>
        <td class="num mono">${fmtNum(sess.latestContext)}</td>
        <td class="num mono strong">${fmtNum(sess.totalTokens)}</td>
        <td class="num mono muted">${fmtDateTime(sess.latestTimestamp)}</td>
      </tr>`
    )
    .join('');
}

function applyModelFilterInPlace() {
  document.querySelectorAll('.model-card[data-filter-model]').forEach((card) => {
    const isSel = state.filterModels.has(card.dataset.filterModel);
    card.classList.toggle('selected', isSel);
  });
  const slot = document.getElementById('model-filter-slot');
  if (slot) slot.innerHTML = buildModelFilterSlotHtml();

  if (state.modelPopoverOpen && state.modelPopoverTab === 'filter') {
    document.querySelectorAll('#model-popover input[data-toggle-model-chk]').forEach((inp) => {
      const isSel = state.filterModels.has(inp.dataset.toggleModelChk);
      inp.checked = isSel;
      const row = inp.closest('.mp-check-row');
      if (row) row.classList.toggle('checked', isSel);
    });
  }

  const tbody = document.getElementById('sessions-tbody');
  if (tbody) {
    tbody.classList.remove('tbody-fade');
    void tbody.offsetWidth;
    tbody.innerHTML = buildFilteredSessionRowsHtml();
    tbody.classList.add('tbody-fade');
  }
}

function renderAnalyticsTab() {
  const dict = t();
  const data = state.data;
  const win = getWinData();
  const s = win?.summary;
  if (!s) return `<div class="card empty-note">${esc(dict.noData)}</div>`;

  const winLabel = getWinLabel();
  const maxModelReq = Math.max(1, ...(win.models || []).map((m) => m.requests || 0));
  const localModelsCount = getAllLocalModels().length;
  const catalogSyncedAt = data.modelCatalog?.syncedAt ? fmtDateTime(data.modelCatalog.syncedAt) : null;

  const modelCards = (win.models || [])
    .map((m, idx) => {
      const barPct = ((m.requests / maxModelReq) * 100).toFixed(1);
      const isSelected = state.filterModels.has(m.model);
      const ratePart = m.unitPricing ? ` · ${dict.unitPriceTip(m.unitPricing)}` : '';
      const tip = `${m.model} · ${m.requests} ${dict.reqsUnit} (${m.requestSharePct}%) · ${dict.avgCtxShort} ${fmtNum(m.avgContextPerReq)} · ${dict.avgOutShort} ${fmtNum(m.avgOutputPerReq)} · ${m.toolCalls} ${dict.toolCallsUnit}${ratePart}`;
      return `
        <div class="model-card clickable-card ${isSelected ? 'selected' : ''}" data-filter-model="${esc(m.model)}" data-tip="${esc(tip)}" style="--d:${Math.min(idx * 30, 180)}ms">
          <div class="model-card-top">
            <div class="model-title-wrap">
              <div class="model-title-row">
                <span class="model-check-box" aria-hidden="true">✓</span>
                <div class="model-title mono">${esc(m.model)}</div>
              </div>
              <div class="muted">${m.sessions} ${esc(dict.sessionsUnit)} · ${m.toolCalls} ${esc(dict.toolCallsUnit)} · ${m.medianTps !== null ? m.medianTps + ' tok/s' : '—'}</div>
            </div>
            <div class="req-pill">
              <span class="req-num mono">${m.requests}</span>
              <span class="req-lbl">${esc(dict.reqsUnit)} (${m.requestSharePct}%)</span>
            </div>
          </div>
          <div class="hbar-track"><div class="hbar-fill" style="width:${barPct}%"></div></div>
          <div class="model-card-stats mono">
            <span>${esc(dict.totalShort)} <strong>${fmtNum(m.totalTokens)}</strong></span>
            <span>${esc(dict.cacheShort)} <strong class="good">${m.cacheHitPct}%</strong></span>
            <span>${esc(dict.avgCtxShort)} <strong>${fmtNum(m.avgContextPerReq)}</strong></span>
            <span>${esc(dict.avgOutShort)} <strong>${fmtNum(m.avgOutputPerReq)}</strong></span>
            <span>${esc(dict.estShort)} <strong>$${m.costUsd.toFixed(4)}</strong></span>
          </div>
        </div>`;
    })
    .join('');

  const maxWsTok = Math.max(1, ...(win.workspaces || []).map((w) => w.totalTokens || 0));
  const wsRows = (win.workspaces || [])
    .slice(0, 8)
    .map((w) => {
      const pct = ((w.totalTokens / maxWsTok) * 100).toFixed(1);
      const tip = `${w.workspacePath || w.workspace} · ${w.requests} ${dict.reqsUnit} · ${w.toolCalls} ${dict.toolCallsUnit} · $${w.costUsd.toFixed(4)}`;
      return `
        <div class="ws-row" data-tip="${esc(tip)}">
          <div class="ws-row-head">
            <span class="ws-name">${esc(w.workspace)}</span>
            <span class="ws-val mono">${fmtNum(w.totalTokens)} · ${w.requests} ${esc(dict.colReqs)}</span>
          </div>
          <div class="hbar-track hbar-thin"><div class="hbar-fill fill-cyan" style="width:${pct}%"></div></div>
        </div>`;
    })
    .join('');

  const st = data.storage || {};

  return `
    <div class="kpi-grid">
      <div class="card kpi-card stagger" style="--d:0ms">
        <div class="kpi-label">${esc(dict.totalTokens)} (${esc(winLabel)})</div>
        <div class="kpi-value">${fmtNum(s.totalTokens)}</div>
        <div class="kpi-sub">${esc(dict.inShort)} ${fmtNum(s.inputTokens)} · ${esc(dict.cacheShort)} ${fmtNum(s.cacheReadTokens)} · ${esc(dict.outShort)} ${fmtNum(s.outputTokens)}</div>
      </div>
      <div class="card kpi-card stagger" style="--d:35ms">
        <div class="kpi-label">${esc(dict.modelRequests)}</div>
        <div class="kpi-value">${s.requests}</div>
        <div class="kpi-sub">${esc(dict.toolCallsSub(s.toolCalls, s.avgToolsPerReq, s.sessions))}</div>
      </div>
      <div class="card kpi-card stagger" style="--d:70ms">
        <div class="kpi-label">${esc(dict.cacheHitSpeed)}</div>
        <div class="kpi-value good">${s.cacheHitPct}%</div>
        <div class="kpi-sub">${esc(dict.medianSub(s.medianTps, s.activeDays))}</div>
      </div>
      <div class="card kpi-card stagger" style="--d:105ms">
        <div class="kpi-label">${esc(dict.refApiEst)}</div>
        <div class="kpi-value">$${s.costUsd.toFixed(3)}</div>
        <div class="kpi-sub">${esc(dict.refApiSub(fmtBytes(st.transcriptsBytes)))}</div>
      </div>
    </div>

    <div class="card stagger" style="--d:135ms">
      ${renderActivityPanel()}
    </div>

    <div class="split-2col">
      <div class="card card-models-panel stagger" style="--d:165ms">
        <div class="section-head">
          <h3>${esc(dict.modelReqTitle)} (${esc(winLabel)})</h3>
          <div class="model-head-actions">
            <div id="model-filter-slot">${buildModelFilterSlotHtml()}</div>
            <div class="model-picker-wrap" id="model-picker-wrap">
              <button type="button" id="btn-all-models" class="btn btn-xs ${state.modelPopoverOpen ? 'active' : ''}" data-action="toggle-model-popover" data-tip="${esc(dict.allModelsBtnTip)}">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
                  <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
                </svg>
                <span>${esc(dict.allModelsBtn(localModelsCount))}</span>
              </button>
              <div class="model-popover" id="model-popover" role="dialog" aria-label="Models and pricing"></div>
            </div>
            <button type="button" id="btn-sync-models" class="btn btn-xs ${state.modelSyncing ? 'spinning' : ''}" data-action="sync-models" data-tip="${esc(dict.syncModelsTip(catalogSyncedAt))}" ${state.modelSyncing ? 'disabled' : ''}>
              <svg class="ico-spin" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/>
              </svg>
              <span class="sync-btn-lbl">${esc(state.modelSyncing ? dict.syncModelsSyncing : dict.syncModelsBtn)}</span>
            </button>
          </div>
        </div>
        <div class="model-list scroll-bounded">
          ${modelCards || `<div class="empty-note">${esc(dict.noModelReqs)}</div>`}
        </div>
      </div>

      <div class="card stagger" style="--d:190ms">
        <div class="section-head">
          <h3>${esc(dict.workspacesTitle)}</h3>
        </div>
        <div class="ws-list">
          ${wsRows || `<div class="empty-note">${esc(dict.noSessions)}</div>`}
        </div>
        <div class="storage-box">
          <div class="storage-title">${esc(dict.localStorageLabel)}</div>
          <div class="storage-stats mono">
            <span>${esc(dict.convsLabel)} <strong>${st.totalConversations || 0}</strong></span>
            <span>${esc(dict.dbLabel)} <strong>${fmtBytes(st.dbBytes)}</strong></span>
            <span>${esc(dict.logsLabel)} <strong>${fmtBytes(st.transcriptsBytes)}</strong></span>
          </div>
        </div>
      </div>
    </div>

    <div class="card stagger" style="--d:215ms">
      <div class="section-head">
        <div class="section-title-group">
          <h3>${esc(dict.recentSessionsTitle)}</h3>
          <span class="meta-pill mono" id="sessions-count-pill">${(data.sessions || []).length}</span>
        </div>
        <div class="session-toolbar">
          <input type="search" id="session-search" class="search-input" value="${esc(state.sessionQuery)}" placeholder="${esc(dict.searchPlaceholder)}" />
          <label class="chk-label">
            <input type="checkbox" id="chk-hide-sub" ${state.hideSubagents ? 'checked' : ''} />
            <span>${esc(dict.hideSubagents)}</span>
          </label>
        </div>
      </div>
      <div class="table-wrap scroll-table-wrap sessions-table-wrap">
        <table class="tbl">
          <thead>
            <tr>
              <th>${esc(dict.colSession)}</th>
              <th>${esc(dict.colWorkspace)}</th>
              <th>${esc(dict.colModel)}</th>
              <th class="num">${esc(dict.colReqs)}</th>
              <th class="num">${esc(dict.colTools)}</th>
              <th class="num">${esc(dict.colContext)}</th>
              <th class="num">${esc(dict.colTotal)}</th>
              <th class="num">${esc(dict.colUpdated)}</th>
            </tr>
          </thead>
          <tbody id="sessions-tbody">${buildFilteredSessionRowsHtml()}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderStepTrendChart(steps) {
  const dict = t();
  const list = (steps || []).slice(-24);
  if (!list.length) {
    return `<div class="empty-note">${esc(dict.noStepsYet)}</div>`;
  }
  const maxCtx = Math.max(1, ...list.map((s) => s.promptTokens || 0));
  const w = 680;
  const h = 128;
  const padX = 10;
  const padTop = 12;
  const padBot = 16;
  const chartH = h - padTop - padBot;
  const barSlot = (w - padX * 2) / list.length;
  const barW = Math.max(5, Math.min(22, barSlot - 4));

  const bars = list
    .map((s, idx) => {
      const cx = padX + idx * barSlot + barSlot / 2;
      const bh = Math.max(3, ((s.promptTokens || 0) / maxCtx) * chartH);
      const y = padTop + chartH - bh;
      const cachePct = s.cacheHitRate ?? 0;
      const cacheH = (bh * cachePct) / 100;
      const tip = `#${s.stepIndex} (${shortModel(s.model)}) · ${dict.colContext} ${fmtNum(s.promptTokens)} · ${dict.colHit} ${cachePct}% · ${dict.colOutput} ${fmtNum(s.outputTokens)} · ${s.toolCount} ${dict.colTools} · ${s.effectiveTps ?? '—'} tok/s`;
      return `
        <g class="chart-bar-grp" data-tip="${esc(tip)}">
          <rect x="${(cx - barSlot / 2).toFixed(1)}" y="${padTop}" width="${barSlot.toFixed(1)}" height="${chartH}" fill="transparent"/>
          <rect class="bar-fresh" x="${(cx - barW / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="var(--c-fresh)" opacity="0.86"/>
          <rect class="bar-cache" x="${(cx - barW / 2).toFixed(1)}" y="${(y + bh - cacheH).toFixed(1)}" width="${barW.toFixed(1)}" height="${cacheH.toFixed(1)}" rx="3" fill="var(--c-cache)"/>
        </g>
      `;
    })
    .join('');

  const linePts = list
    .map((s, idx) => {
      const cx = padX + idx * barSlot + barSlot / 2;
      const pct = s.cacheHitRate ?? 0;
      const py = padTop + chartH - (pct / 100) * chartH;
      return `${cx.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(' ');

  return `
    <div class="chart-wrap">
      <svg viewBox="0 0 ${w} ${h}" class="trend-svg" preserveAspectRatio="none">
        <line x1="${padX}" y1="${padTop}" x2="${w - padX}" y2="${padTop}" stroke="var(--c-border)" stroke-dasharray="3 3"/>
        <line x1="${padX}" y1="${padTop + chartH / 2}" x2="${w - padX}" y2="${padTop + chartH / 2}" stroke="var(--c-border)" stroke-dasharray="3 3"/>
        <line x1="${padX}" y1="${padTop + chartH}" x2="${w - padX}" y2="${padTop + chartH}" stroke="var(--c-border)"/>
        ${bars}
        <polyline fill="none" stroke="var(--c-output)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" points="${linePts}" pointer-events="none"/>
      </svg>
      <div class="legend-row">
        <span><i class="dot dot-cache"></i>${esc(dict.cacheRead)}</span>
        <span><i class="dot dot-fresh"></i>${esc(dict.freshInput)}</span>
        <span><i class="dot dot-line"></i>${esc(dict.cacheHitCurve)}</span>
        <span class="muted ml-auto">${esc(dict.peakContext)} <strong class="mono">${fmtNum(maxCtx)}</strong></span>
      </div>
    </div>
  `;
}

function renderSessionTab() {
  const dict = t();
  const data = state.data;
  const cur = data?.activeSession;
  const sessions = data?.sessions || [];

  const selectedId = state.selectedSessionId || cur?.id;
  const options = sessions
    .map((s) => {
      const sel = selectedId && s.id === selectedId ? 'selected' : '';
      const subTag = s.isSubagent ? `[${dict.subTag}] ` : '';
      return `<option value="${esc(s.id)}" ${sel}>${esc(subTag + s.title)} · ${esc(s.workspace)} (${s.requests} ${dict.colReqs} · ${fmtNum(s.latestContext)} ctx)</option>`;
    })
    .join('');

  if (!cur) {
    return `<div class="card empty-note">${esc(dict.noSessionsFound + (data?.storage?.agDir || ''))}</div>`;
  }

  const totalT = Math.max(1, cur.totalTokens);
  const cacheShare = ((cur.totalCacheRead / totalT) * 100).toFixed(1);
  const inputShare = ((cur.totalInput / totalT) * 100).toFixed(1);
  const outShare = ((cur.totalOutput / totalT) * 100).toFixed(1);
  const avgHitPct = cur.avgCacheHitRate !== null ? cur.avgCacheHitRate * 100 : null;
  const latestHitPct = cur.latestCacheHit !== null ? cur.latestCacheHit * 100 : null;

  const ctxHealth =
    cur.contextPct >= 60
      ? { label: dict.ctxHigh, cls: 'health-warn' }
      : cur.contextPct >= 25
      ? { label: dict.ctxActive, cls: 'health-mid' }
      : { label: dict.ctxHealthy, cls: 'health-good' };

  const modelPills = (cur.sessionModels || [])
    .map(
      (m) => `
      <span class="model-req-chip" data-tip="${esc(m.model)} · ${m.requests} ${dict.reqsUnit} (${m.requestSharePct}%) · ${fmtNum(m.totalTokens)} tokens · $${m.costUsd.toFixed(4)}">
        <span class="mono">${esc(shortModel(m.model))}</span>
        <strong>${m.requests} ${esc(dict.colReqs)}</strong>
      </span>`
    )
    .join('');

  const stepRows = [...(cur.recentSteps || [])]
    .reverse()
    .slice(0, 25)
    .map((st) => {
      const toolBadges = (st.toolNames || [])
        .slice(0, 2)
        .map((tn) => `<span class="mini-tool">${esc(tn.replace(/^mcp_agy-fast_fast_/, 'fast:'))}</span>`)
        .join('');
      const extraTools = st.toolCount > 2 ? `<span class="mini-tool muted">+${st.toolCount - 2}</span>` : '';
      return `
      <tr>
        <td class="mono muted">#${st.stepIndex}</td>
        <td class="mono muted">${fmtTime(st.createdAt)}</td>
        <td><span class="pill-model">${esc(shortModel(st.model))}</span></td>
        <td class="num mono">${fmtNum(st.inputTokens)}</td>
        <td class="num mono">${fmtNum(st.cacheReadTokens)}</td>
        <td class="num mono ${st.cacheHitRate >= 80 ? 'good' : st.cacheHitRate !== null && st.cacheHitRate < 40 ? 'warn' : ''}">${st.cacheHitRate !== null ? st.cacheHitRate + '%' : '—'}</td>
        <td class="num mono">${fmtNum(st.outputTokens)}</td>
        <td class="num mono strong">${fmtNum(st.promptTokens)}</td>
        <td class="num mono">${st.effectiveTps !== null ? st.effectiveTps + ' t/s' : '—'}</td>
        <td>${st.toolCount > 0 ? `<div class="tool-cell">${toolBadges}${extraTools}</div>` : '<span class="muted">—</span>'}</td>
      </tr>`;
    })
    .join('');

  return `
    <div class="card picker-card stagger" style="--d:0ms">
      <div class="picker-top">
        <label class="picker-label" for="session-select">${esc(dict.activeSession)}</label>
        <div class="model-req-strip">${modelPills}</div>
      </div>
      <div class="picker-row">
        <select id="session-select" class="select">${options}</select>
      </div>
      <div class="meta-strip">
        <span ${cur.workspacePath ? `data-tip="${esc(cur.workspacePath)}"` : ''}>${esc(dict.workspace)} <strong>${esc(cur.workspace)}</strong></span>
        <span>${esc(dict.turns)} <strong>${cur.userTurns}</strong></span>
        <span>${esc(dict.requests)} <strong>${cur.requests}</strong></span>
        <span>${esc(dict.toolCalls)} <strong>${cur.toolCallsTotal}</strong> (${cur.avgToolsPerReq}/req)</span>
        <span>${esc(dict.compactions)} <strong>${cur.compactions}</strong></span>
        <span>${esc(dict.span)} <strong>${fmtSpan(cur.spanMin)}</strong></span>
        <span>${esc(dict.updated)} <strong>${fmtDateTime(cur.latestTimestamp)}</strong></span>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="card kpi-card kpi-with-gauge stagger" style="--d:35ms">
        <div>
          <div class="kpi-label-row">
            <span class="kpi-label">${esc(dict.contextWindow)}</span>
            <span class="health-pill ${ctxHealth.cls}">${esc(ctxHealth.label)}</span>
          </div>
          <div class="kpi-value">${fmtNum(cur.latestContext)}</div>
          <div class="kpi-sub">${esc(dict.ofLimit(fmtNum(cur.latestContextWindow), cur.contextPct))}</div>
        </div>
        ${renderGauge(cur.contextPct)}
      </div>

      <div class="card kpi-card stagger" style="--d:70ms">
        <div class="kpi-label">${esc(dict.cacheHitRate)}</div>
        <div class="kpi-value ${avgHitPct !== null && avgHitPct >= 75 ? 'good' : ''}">${fmtPct(avgHitPct)}</div>
        <div class="kpi-sub">${esc(dict.latestReused(fmtPct(latestHitPct), fmtNum(cur.totalCacheRead)))}</div>
      </div>

      <div class="card kpi-card stagger" style="--d:105ms">
        <div class="kpi-label">${esc(dict.effectiveSpeed)}</div>
        <div class="kpi-value">${cur.medianTps !== null ? `${cur.medianTps} <small>tok/s</small>` : '—'}</div>
        <div class="kpi-sub">${esc(dict.latestLatency(cur.latestTps, cur.medianLatencySec))}</div>
      </div>

      <div class="card kpi-card stagger" style="--d:140ms">
        <div class="kpi-label">${esc(dict.sessionVolume)}</div>
        <div class="kpi-value">${fmtNum(cur.totalTokens)}</div>
        <div class="kpi-sub">${dict.sessionVolSub(cur.requests, cur.toolCallsTotal, cur.totalCostUsd.toFixed(4))}</div>
      </div>
    </div>

    <div class="card stagger" style="--d:165ms">
      <div class="section-head">
        <h3>${esc(dict.tokenComp)}</h3>
        <span class="muted">${esc(dict.tokenCompSub(cacheShare, inputShare, outShare))}</span>
      </div>
      <div class="stack-bar">
        <div class="seg seg-cache" style="width:${cacheShare}%" data-tip="${esc(dict.cacheRead)}: ${fmtNum(cur.totalCacheRead)} (${cacheShare}%)"></div>
        <div class="seg seg-fresh" style="width:${inputShare}%" data-tip="${esc(dict.freshInput)}: ${fmtNum(cur.totalInput)} (${inputShare}%)"></div>
        <div class="seg seg-output" style="width:${outShare}%" data-tip="${esc(dict.output)}: ${fmtNum(cur.totalOutput)} (${outShare}%)"></div>
      </div>
      <div class="legend-row">
        <span><i class="dot dot-cache"></i>${esc(dict.cacheRead)} ${fmtNum(cur.totalCacheRead)}</span>
        <span><i class="dot dot-fresh"></i>${esc(dict.freshInput)} ${fmtNum(cur.totalInput)}</span>
        <span><i class="dot dot-output"></i>${esc(dict.output)} ${fmtNum(cur.totalOutput)}</span>
      </div>
    </div>

    <div class="card stagger" style="--d:190ms">
      <div class="section-head">
        <h3>${esc(dict.trendTitle)}</h3>
        <span class="muted">${esc(dict.trendHint)}</span>
      </div>
      ${renderStepTrendChart(cur.recentSteps)}
    </div>

    <div class="card stagger" style="--d:215ms">
      <div class="section-head">
        <h3>${esc(dict.stepTitle)}</h3>
        <span class="muted">${esc(dict.stepHint)}</span>
      </div>
      <div class="table-wrap scroll-table-wrap steps-table-wrap">
        <table class="tbl">
          <thead>
            <tr>
              <th>${esc(dict.colStep)}</th>
              <th>${esc(dict.colTime)}</th>
              <th>${esc(dict.colModel)}</th>
              <th class="num">${esc(dict.colFreshIn)}</th>
              <th class="num">${esc(dict.colCache)}</th>
              <th class="num">${esc(dict.colHit)}</th>
              <th class="num">${esc(dict.colOutput)}</th>
              <th class="num">${esc(dict.colContext)}</th>
              <th class="num">${esc(dict.colSpeed)}</th>
              <th>${esc(dict.colTools)}</th>
            </tr>
          </thead>
          <tbody>${stepRows || `<tr><td colspan="10" class="empty-note">${esc(dict.noStepsYet)}</td></tr>`}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderCategoryDonut(cats, totalCalls) {
  const dict = t();
  if (!cats.length || totalCalls <= 0) {
    return `<div class="empty-note">${esc(dict.noToolCallsShort)}</div>`;
  }
  const r = 42;
  const circ = 2 * Math.PI * r;
  const gap = cats.length > 1 ? 2.4 : 0;
  let offset = 0;

  const activeCat = state.filterToolCategory && cats.some((c) => c.category === state.filterToolCategory)
    ? state.filterToolCategory
    : null;
  const activeItem = activeCat ? cats.find((c) => c.category === activeCat) : null;

  const arcs = cats
    .map((c, idx) => {
      const rawLen = (c.calls / totalCalls) * circ;
      const len = Math.max(2, rawLen - gap);
      const segOffset = -offset;
      offset += rawLen;
      const isSelected = activeCat === c.category;
      return `<circle
        class="donut-arc ${isSelected ? 'is-selected' : ''}"
        cx="58" cy="58" r="${r}" fill="none"
        stroke="${catColorVar(c.category)}"
        stroke-width="13"
        stroke-linecap="butt"
        stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}"
        stroke-dashoffset="${segOffset.toFixed(2)}"
        style="--arc-delay:${idx * 55}ms;--arc-target:${segOffset.toFixed(2)};--arc-start:${(segOffset + circ * 0.25).toFixed(2)}"
        data-donut-cat="${esc(c.category)}"
        data-donut-calls="${c.calls}"
        data-donut-pct="${c.sharePct}"
        data-donut-color="${catColorVar(c.category)}"
        data-tip="${esc(`${c.category}: ${c.calls} (${c.sharePct}%)`)}"
      />`;
    })
    .join('');

  const legend = cats
    .map(
      (c) => `
      <div class="donut-leg-row ${activeCat === c.category ? 'is-selected' : ''}"
        data-donut-cat="${esc(c.category)}"
        data-donut-calls="${c.calls}"
        data-donut-pct="${c.sharePct}"
        data-donut-color="${catColorVar(c.category)}">
        <span class="donut-leg-left"><i class="dot ${catClass(c.category)}"></i><strong>${esc(c.category)}</strong></span>
        <span class="mono muted">${c.calls} (${c.sharePct}%)</span>
      </div>`
    )
    .join('');

  const centerVal = activeItem ? String(activeItem.calls) : String(totalCalls);
  const centerSub = activeItem ? `${activeItem.category} · ${activeItem.sharePct}%` : dict.donutCallsLabel;
  const centerColor = activeItem ? catColorVar(activeItem.category) : 'var(--c-text)';

  return `
    <div class="donut-box ${activeCat ? 'has-selection' : ''}" id="cat-donut-box"
      data-total-calls="${totalCalls}"
      data-total-label="${esc(dict.donutCallsLabel)}"
      data-selected-cat="${esc(activeCat || '')}"
      data-selected-calls="${activeItem ? activeItem.calls : totalCalls}"
      data-selected-pct="${activeItem ? activeItem.sharePct : ''}"
      data-selected-color="${esc(centerColor)}">
      <div class="donut-ring-wrap">
        <svg viewBox="0 0 116 116" width="136" height="136" class="donut-svg">
          <circle cx="58" cy="58" r="${r}" fill="none" stroke="var(--c-track)" stroke-width="13"/>
          <g transform="rotate(-90 58 58)">${arcs}</g>
        </svg>
        <div class="donut-center" id="donut-center">
          <div class="donut-center-val mono" id="donut-center-val" style="color:${centerColor}">${esc(centerVal)}</div>
          <div class="donut-center-sub" id="donut-center-sub">${esc(centerSub)}</div>
        </div>
      </div>
      <div class="donut-legend">${legend}</div>
    </div>
  `;
}

function updateDonutInteractiveState(hoverCat) {
  const box = document.getElementById('cat-donut-box');
  if (!box) return;
  const valEl = document.getElementById('donut-center-val');
  const subEl = document.getElementById('donut-center-sub');
  const selectedCat = box.dataset.selectedCat || '';
  const focusCat = hoverCat || selectedCat;

  box.classList.toggle('is-hovering', Boolean(hoverCat));
  box.querySelectorAll('[data-donut-cat]').forEach((el) => {
    const match = Boolean(focusCat) && el.dataset.donutCat === focusCat;
    el.classList.toggle('is-active', match);
  });

  if (focusCat) {
    const src = box.querySelector(`.donut-arc[data-donut-cat="${CSS.escape(focusCat)}"]`);
    if (src && valEl && subEl) {
      valEl.textContent = src.dataset.donutCalls || '';
      valEl.style.color = src.dataset.donutColor || 'var(--c-text)';
      subEl.textContent = `${focusCat} · ${src.dataset.donutPct}%`;
      return;
    }
  }
  if (valEl && subEl) {
    valEl.textContent = box.dataset.totalCalls || '0';
    valEl.style.color = 'var(--c-text)';
    subEl.textContent = box.dataset.totalLabel || 'CALLS';
  }
}

function renderToolsTab() {
  const dict = t();
  const win = getWinData();
  const cur = state.data?.activeSession;
  const isSession = state.toolScope === 'session';

  const tools = isSession ? (cur?.sessionTools || []) : (win?.tools || []);
  const totalCalls = isSession ? (cur?.toolCallsTotal || 0) : (win?.summary?.toolCalls || 0);
  const totalReqs = isSession ? (cur?.requests || 0) : (win?.summary?.requests || 0);
  const avgPerReq = totalReqs > 0 ? (totalCalls / totalReqs).toFixed(2) : '0.00';
  const topTool = tools[0];

  const catMap = new Map();
  for (const x of tools) {
    catMap.set(x.category, (catMap.get(x.category) || 0) + x.calls);
  }
  const cats = [...catMap.entries()]
    .map(([category, calls]) => ({
      category,
      calls,
      sharePct: totalCalls > 0 ? Number(((calls / totalCalls) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.calls - a.calls);

  const activeToolCat = state.filterToolCategory && cats.some((c) => c.category === state.filterToolCategory)
    ? state.filterToolCategory
    : null;
  const visibleTools = activeToolCat ? tools.filter((x) => x.category === activeToolCat) : tools;

  const maxCalls = Math.max(1, ...visibleTools.map((x) => x.calls || 0));
  const toolBars = visibleTools
    .map((x, idx) => {
      const pct = ((x.calls / maxCalls) * 100).toFixed(1);
      const tip = `${x.name} [${x.category}] · ${x.calls} (${x.sharePct}%)${x.sessions ? ` · ${x.sessions} ${dict.sessionsUnit}` : ''}`;
      return `
        <div class="tool-row" data-tip="${esc(tip)}" style="--d:${Math.min(idx * 20, 220)}ms">
          <div class="tool-row-head">
            <div class="tool-row-name">
              <span class="cat-badge ${catClass(x.category)}">${esc(x.category)}</span>
              <span class="mono strong">${esc(x.name)}</span>
            </div>
            <div class="tool-row-meta mono">
              <strong>${x.calls}</strong>
              <span class="muted">(${x.sharePct}%)</span>
              ${x.sessions ? `<span class="muted">· ${x.sessions} ${esc(dict.sessionsUnit)}</span>` : ''}
            </div>
          </div>
          <div class="hbar-track"><div class="hbar-fill ${catClass(x.category)}" style="width:${pct}%"></div></div>
        </div>`;
    })
    .join('');

  return `
    <div class="card scope-bar stagger" style="--d:0ms">
      <div>
        <div class="strong">${esc(dict.toolAnalytics)}</div>
        <div class="muted">${esc(isSession ? dict.scopeSession(cur?.title || '—') : dict.scopeWindow(getWinLabel()))}</div>
      </div>
      <div class="scope-pills">
        <button type="button" class="pill-btn ${!isSession ? 'active' : ''}" data-tool-scope="window">${esc(dict.btnWindowTotal)}</button>
        <button type="button" class="pill-btn ${isSession ? 'active' : ''}" data-tool-scope="session">${esc(dict.btnActiveSession)}</button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="card kpi-card stagger" style="--d:35ms">
        <div class="kpi-label">${esc(dict.totalToolCalls)}</div>
        <div class="kpi-value">${totalCalls}</div>
        <div class="kpi-sub">${esc(dict.acrossReqs(totalReqs))}</div>
      </div>
      <div class="card kpi-card stagger" style="--d:70ms">
        <div class="kpi-label">${esc(dict.avgToolsPerReq)}</div>
        <div class="kpi-value">${avgPerReq}</div>
        <div class="kpi-sub">${esc(dict.batchingHint)}</div>
      </div>
      <div class="card kpi-card stagger" style="--d:105ms">
        <div class="kpi-label">${esc(dict.distinctTools)}</div>
        <div class="kpi-value">${tools.length}</div>
        <div class="kpi-sub">${esc(dict.catGroups(cats.length))}</div>
      </div>
      <div class="card kpi-card stagger" style="--d:140ms">
        <div class="kpi-label">${esc(dict.mostUsedTool)}</div>
        <div class="kpi-value kpi-sm mono">${topTool ? esc(topTool.name.replace(/^mcp_agy-fast_fast_/, 'fast:')) : '—'}</div>
        <div class="kpi-sub">${esc(topTool ? dict.callsShare(topTool.calls, topTool.sharePct) : dict.noToolCallsShort)}</div>
      </div>
    </div>

    <div class="split-2col-tools">
      <div class="card stagger" style="--d:165ms">
        <div class="section-head">
          <h3>${esc(dict.catSplitTitle)}</h3>
          <span class="muted">${esc(dict.catSplitHint)}</span>
        </div>
        ${renderCategoryDonut(cats, totalCalls)}
      </div>

      <div class="card stagger" style="--d:190ms">
        <div class="section-head">
          <h3>${esc(dict.toolFreqTitle)}</h3>
          ${
            activeToolCat
              ? `<button type="button" class="mini-clear-btn" data-clear-tool-cat="1">${esc(dict.clearFilter)}: ${esc(activeToolCat)} ×</button>`
              : `<span class="muted">${esc(dict.hoverBarHint)}</span>`
          }
        </div>
        <div class="tool-list scroll-bounded">
          ${toolBars || `<div class="empty-note">${esc(dict.noTools)}</div>`}
        </div>
      </div>
    </div>
  `;
}

function renderQuotaModeSwitch() {
  const dict = t();
  return `
    <div class="scope-pills" role="group" aria-label="CLI Quota mode">
      <button type="button" class="pill-btn ${state.quotaMode === 'disabled' ? 'active' : ''}" data-quota-mode="disabled">${esc(dict.quotaModeDisabled)}</button>
      <button type="button" class="pill-btn ${state.quotaMode === 'manual' ? 'active' : ''}" data-quota-mode="manual">${esc(dict.quotaModeManual)}</button>
      <button type="button" class="pill-btn ${state.quotaMode === 'auto' ? 'active' : ''}" data-quota-mode="auto">${esc(dict.quotaModeAuto)}</button>
    </div>
  `;
}

function renderQuotaTab() {
  const dict = t();
  const q = state.quota;
  const isDisabled = state.quotaMode === 'disabled';
  const modeNote =
    state.quotaMode === 'disabled'
      ? dict.quotaModeNoteDisabled
      : state.quotaMode === 'auto'
        ? dict.quotaModeNoteAuto
        : dict.quotaModeNoteManual;

  if (state.quotaLoading && !q) {
    return `<div class="card empty-note">${dict.quotaChecking}</div>`;
  }

  if (isDisabled) {
    return `
      <div class="card quota-hero stagger" style="--d:0ms">
        <div class="section-head" style="margin-bottom:8px;">
          <span class="status-pill status-off">${esc(dict.quotaDisabledPill)}</span>
          ${renderQuotaModeSwitch()}
        </div>
        <h3>${esc(dict.quotaDisabledTitle)}</h3>
        <p class="muted">${dict.quotaDisabledDesc}</p>
      </div>
    `;
  }

  if (!q) {
    return `
      <div class="card quota-hero stagger" style="--d:0ms">
        <div class="section-head" style="margin-bottom:8px;">
          <span class="status-pill status-idle">${esc(dict.quotaReservedPill)}</span>
          ${renderQuotaModeSwitch()}
        </div>
        <h3>${esc(dict.quotaHeroTitle)}</h3>
        <p class="muted">${dict.quotaHeroDesc}</p>
        <div class="muted" style="margin-top:4px;">${esc(modeNote)}</div>
        <div class="actions-row">
          <button type="button" class="btn btn-primary" data-action="check-quota">${esc(dict.quotaBtnCheck)}</button>
        </div>
      </div>
    `;
  }

  if (!q.installed) {
    return `
      <div class="card quota-hero stagger" style="--d:0ms">
        <div class="section-head" style="margin-bottom:8px;">
          <span class="status-pill status-idle">${esc(dict.quotaNotDetected)}</span>
          ${renderQuotaModeSwitch()}
        </div>
        <h3>${esc(dict.quotaNotDetectedMsg)}</h3>
        <div class="guide-box">
          <div><strong>${esc(dict.quotaGuideTitle)}</strong></div>
          <ol>
            <li>${dict.quotaGuide1}</li>
            <li>${dict.quotaGuide2}</li>
          </ol>
          <div class="muted">${esc(dict.quotaGuideNote)}</div>
        </div>
        <div class="actions-row">
          <button type="button" class="btn btn-primary" data-action="check-quota">${esc(dict.quotaBtnRecheck)}</button>
        </div>
      </div>
    `;
  }

  const poolCards = (q.pools || [])
    .map((p) => {
      const cls = p.remainingPct <= 15 ? 'danger' : p.remainingPct <= 35 ? 'warn' : 'good';
      const loc = localizePool(p);
      return `
        <div class="card pool-card" ${loc.resetTip ? `data-tip="${esc(loc.resetTip)}"` : ''}>
          <div class="section-head" style="margin-bottom:4px;">
            <strong class="pool-title">${esc(loc.title)}</strong>
            <span class="mono strong pool-pct ${cls}">${p.remainingPct}%</span>
          </div>
          ${loc.resetNote ? `<div class="muted" style="margin-bottom:8px;">${esc(loc.resetNote)}</div>` : ''}
          <div class="hbar-track"><div class="hbar-fill fill-${cls}" style="width:${p.remainingPct}%"></div></div>
        </div>`;
    })
    .join('');

  const showRawFallback = (!q.pools || q.pools.length === 0) && q.rawOutput;

  return `
    <div class="card stagger" style="--d:0ms">
      <div class="section-head" style="margin-bottom:6px;">
        <div>
          <span class="status-pill ${q.ok ? 'status-ok' : 'status-warn'}">${esc(q.ok ? dict.quotaConnected : dict.quotaDetectedCheck)}</span>
          ${q.checkedAt ? `<span class="muted" style="margin-left:8px;">${esc(dict.quotaCheckedLabel)} ${fmtDateTime(q.checkedAt)}</span>` : ''}
        </div>
        <div class="quota-controls">
          ${renderQuotaModeSwitch()}
          <button type="button" id="btn-quota-refresh" class="btn btn-primary ${state.quotaLoading ? 'spinning' : ''}" data-action="check-quota" ${state.quotaLoading ? 'disabled' : ''}>
            <svg class="ico-spin" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/>
            </svg>
            <span class="qbtn-lbl">${esc(state.quotaLoading ? dict.quotaRefreshingBtn : dict.quotaBtnRefresh)}</span>
          </button>
        </div>
      </div>
      <div class="muted">${esc(modeNote)}</div>
    </div>
    ${poolCards ? `<div class="pool-grid">${poolCards}</div>` : ''}
    ${showRawFallback ? `<div class="card"><div class="section-head"><h3>${esc(dict.quotaRawTitle)}</h3></div><pre class="raw-pre">${esc(q.rawOutput)}</pre></div>` : ''}
  `;
}

function renderView(mode = 'tab') {
  mountShell();
  syncIndicators(true);

  const errEl = document.getElementById('error-banner');
  if (errEl) {
    errEl.innerHTML = state.error && state.data ? `<div class="error-box">${esc(state.error)}</div>` : '';
  }

  const stage = document.getElementById('view-stage');
  if (!stage) return;

  const tip = document.getElementById('floating-tip');
  if (tip) tip.classList.remove('visible');

  let html = '';
  if (state.loading && !state.data) {
    html = `
      <div class="card loading-card">
        <div class="loading-spinner" aria-hidden="true"></div>
        <div class="loading-title">${esc(t().loading)}</div>
      </div>`;
  } else if (state.error && !state.data) {
    html = `<div class="card error-box">${esc(state.error)}</div>`;
  } else if (state.activeTab === 'analytics') {
    html = renderAnalyticsTab();
  } else if (state.activeTab === 'session') {
    html = renderSessionTab();
  } else if (state.activeTab === 'tools') {
    html = renderToolsTab();
  } else {
    html = renderQuotaTab();
  }

  stage.classList.remove('stage-enter', 'stage-soft', 'no-stagger');
  if (mode === 'tab') {
    void stage.offsetWidth;
    stage.innerHTML = html;
    stage.classList.add('stage-enter');
  } else if (mode === 'soft') {
    stage.classList.add('no-stagger');
    void stage.offsetWidth;
    stage.innerHTML = html;
    stage.classList.add('stage-soft');
  } else {
    stage.classList.add('no-stagger');
    stage.innerHTML = html;
  }
}

document.addEventListener('click', (e) => {
  if (state.exportPopoverOpen && !e.target.closest('#export-wrap')) {
    toggleExportPopover(false);
  }
  if (state.modelPopoverOpen && !e.target.closest('#model-picker-wrap')) {
    toggleModelPopover(false);
  }
  const target = e.target.closest(
    '[data-tab], [data-window], [data-lang], [data-action], [data-jump-session], [data-tool-scope], [data-filter-model], [data-clear-model], [data-preset-dir], [data-quota-mode], [data-model-pop-tab], [data-donut-cat], [data-clear-tool-cat]'
  );
  if (!target) return;

  if (target.dataset.donutCat) {
    const cat = target.dataset.donutCat;
    state.filterToolCategory = state.filterToolCategory === cat ? null : cat;
    renderView('soft');
    return;
  }

  if (target.dataset.clearToolCat) {
    state.filterToolCategory = null;
    renderView('soft');
    return;
  }

  if (target.dataset.modelPopTab) {
    const nextTab = target.dataset.modelPopTab;
    if (nextTab !== state.modelPopoverTab) {
      state.modelPopoverTab = nextTab;
      state.modelPopoverQuery = '';
      renderModelPopover();
    }
    return;
  }

  if (target.dataset.quotaMode) {
    setQuotaMode(target.dataset.quotaMode);
    return;
  }

  if (target.dataset.presetDir !== undefined) {
    const inp = document.getElementById('export-dir-input');
    if (inp) {
      inp.value = target.dataset.presetDir;
      inp.focus();
    }
    state.exportDirError = '';
    const errEl = document.querySelector('#export-popover .ep-err');
    if (errEl) errEl.remove();
    return;
  }

  if (target.dataset.lang) {
    const nextLang = target.dataset.lang === 'zh' ? 'zh' : 'en';
    if (nextLang !== state.lang) {
      state.lang = nextLang;
      updateChromeLabels();
      requestAnimationFrame(() => syncIndicators(true));
      renderView('soft');
      showToast(t().toastLang);
      persistLang(nextLang);
    }
    return;
  }

  if (target.dataset.tab) {
    const nextTab = target.dataset.tab;
    if (nextTab !== state.activeTab) {
      state.modelPopoverOpen = false;
      state.activeTab = nextTab;
      renderView('tab');
      if (nextTab === 'quota') {
        if (state.quotaMode === 'auto') {
          const ageMs = state.quota?.checkedAt ? Date.now() - Date.parse(state.quota.checkedAt) : Infinity;
          if (!state.quota || Number.isNaN(ageMs) || ageMs >= 180_000) {
            checkCliQuota(!state.quota);
          }
        }
      } else {
        silentRefreshLocal();
      }
    }
    return;
  }

  if (target.dataset.window) {
    const nextW = target.dataset.window;
    if (nextW !== state.window) {
      state.window = nextW;
      syncIndicators(true);
      if (state.activeTab === 'analytics' || state.activeTab === 'tools') {
        renderView('soft');
      } else {
        showToast(t().toastWinSwitched(getWinLabel(nextW)));
      }
    }
    return;
  }

  if (target.dataset.toolScope) {
    const nextScope = target.dataset.toolScope;
    if (nextScope !== state.toolScope) {
      state.toolScope = nextScope;
      renderView('soft');
    }
    return;
  }

  if (target.dataset.filterModel) {
    const m = target.dataset.filterModel;
    if (state.filterModels.has(m)) state.filterModels.delete(m);
    else state.filterModels.add(m);
    applyModelFilterInPlace();
    return;
  }

  if (target.dataset.clearModel) {
    state.filterModels.clear();
    applyModelFilterInPlace();
    return;
  }

  if (target.dataset.jumpSession) {
    const sid = target.dataset.jumpSession;
    state.selectedSessionId = sid;
    state.activeTab = 'session';
    renderView('tab');
    refreshFromServer(sid);
    return;
  }

  const act = target.dataset.action;
  if (act === 'refresh') refreshFromServer(state.selectedSessionId);
  else if (act === 'check-quota') checkCliQuota(true);
  else if (act === 'export-md') exportReport('markdown');
  else if (act === 'export-csv') exportReport('csv');
  else if (act === 'toggle-export-dir') toggleExportPopover();
  else if (act === 'toggle-model-popover') toggleModelPopover();
  else if (act === 'sync-models') syncModelCatalogFromServer();
  else if (act === 'model-select-all') {
    for (const m of getAllLocalModels()) state.filterModels.add(m.model);
    applyModelFilterInPlace();
  } else if (act === 'model-clear-all') {
    state.filterModels.clear();
    applyModelFilterInPlace();
  } else if (act === 'save-export-dir') {
    const inp = document.getElementById('export-dir-input');
    saveExportDir(inp ? inp.value : '');
  } else if (act === 'reset-export-dir') {
    saveExportDir('');
  }
});

document.addEventListener('pointerover', (e) => {
  const el = e.target.closest?.('[data-donut-cat]');
  if (!el) return;
  updateDonutInteractiveState(el.dataset.donutCat);
});

document.addEventListener('pointerout', (e) => {
  const el = e.target.closest?.('[data-donut-cat]');
  if (!el) return;
  const next = e.relatedTarget?.closest?.('[data-donut-cat]');
  if (!next) updateDonutInteractiveState(null);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (state.exportPopoverOpen) toggleExportPopover(false);
    if (state.modelPopoverOpen) toggleModelPopover(false);
    return;
  }
  if (state.exportPopoverOpen && e.key === 'Enter' && e.target && e.target.id === 'export-dir-input') {
    e.preventDefault();
    saveExportDir(e.target.value);
  }
});

document.addEventListener('input', (e) => {
  if (e.target && e.target.id === 'session-search') {
    state.sessionQuery = e.target.value || '';
    const tbody = document.getElementById('sessions-tbody');
    if (tbody) tbody.innerHTML = buildFilteredSessionRowsHtml();
  } else if (e.target && e.target.id === 'model-pop-search') {
    state.modelPopoverQuery = e.target.value || '';
    const pos = e.target.selectionStart;
    renderModelPopover();
    const nextInp = document.getElementById('model-pop-search');
    if (nextInp) {
      nextInp.focus();
      if (typeof pos === 'number') nextInp.setSelectionRange(pos, pos);
    }
  }
});

document.addEventListener('change', (e) => {
  if (e.target && e.target.id === 'session-select') {
    refreshFromServer(e.target.value);
  } else if (e.target && e.target.id === 'chk-hide-sub') {
    state.hideSubagents = Boolean(e.target.checked);
    const tbody = document.getElementById('sessions-tbody');
    if (tbody) tbody.innerHTML = buildFilteredSessionRowsHtml();
  } else if (e.target && e.target.dataset?.toggleModelChk) {
    const m = e.target.dataset.toggleModelChk;
    if (e.target.checked) state.filterModels.add(m);
    else state.filterModels.delete(m);
    applyModelFilterInPlace();
  }
});

async function bootstrap() {
  renderView('none');
  try {
    await app.connect();
    const ctx = app.getHostContext();
    if (ctx?.theme) applyDocumentTheme(ctx.theme);
    if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
    setTimeout(() => {
      if (!state.data && !state.error) {
        refreshFromServer(null);
      }
    }, 320);
  } catch (err) {
    state.loading = false;
    state.error = `${t().handshakeFailed}${err?.message || String(err)}`;
    renderView('none');
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    silentRefreshLocal();
  }
});

window.addEventListener('focus', () => {
  silentRefreshLocal();
});

bootstrap();
