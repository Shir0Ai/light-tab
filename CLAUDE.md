# 轻页 · 新标签页 — Agent 工作指南

## 项目概览

- Chromium Manifest V3 扩展（`minimum_chrome_version: 111`），接管新标签页。
- 无框架、无 npm、无编译步骤；仓库根目录就是可「加载解压缩的扩展程序」的目录。
- 运行时只包含 `manifest.json`、`newtab.html`、`newtab.css`、`newtab.js`、`theme-init.js`、`icons/`。
- 界面与文档以简体中文为准；用户可见文案、注释风格保持现有简洁语气。

## 文件地图

| 路径 | 作用 |
| --- | --- |
| `newtab.html` | 页面结构、内联 SVG symbol 图标、设置抽屉、添加/导入收藏夹 `<dialog>` |
| `newtab.css` | 全部样式；`:root` 定义浅色变量，`[data-theme="dark"]` 与 `prefers-color-scheme` 覆盖深色 |
| `newtab.js` | 单个 IIFE（约 3000 行），按 `/* ---------- 模块 ---------- */` 分段：storage、helpers、favicon、theme、clock、weather、quote、wallpaper、search、links/pager、bookmark import、toast、drawer、drag/drop、events、init |
| `theme-init.js` | 在 `<head>` 同步执行，读取 `localStorage['lighttab.theme']` 预置 `data-theme`，避免首帧闪烁 |
| `manifest.json` | 版本号、权限、host 权限、图标 |
| `scripts/build_release.py` | 按 `manifest.json` 版本打包 `dist/light-tab-<version>.zip`，只收运行文件 + `README.md` + `LICENSE` + `icons/*.png` |
| `scripts/build_release.ps1` | 无 Python 时的等价打包脚本，文件清单与产物目标相同 |
| `scripts/make-icons.ps1` | 用 System.Drawing 生成 16/32/48/128 图标到 `icons/` |
| `scripts/verify_project.ps1` | 发布前检查：manifest/文档版本一致、必需文件、DOM id、dist 包与源码一致 |
| `.github/workflows/release.yml` | GitHub Release published 时校验 tag 与 manifest 版本、构建并附加 zip |
| `docs` 类 | `README.md`（用户向）、`PRIVACY.md`、`CHANGELOG.md`、`RELEASE_NOTES.md`（仅当前版本） |

`dist/` 是生成目录（已 gitignore）；`screenshots/` 用于 README 和 Release Notes（当前为 v1.5.3 截图）。

## 架构要点

- **启动流程**：`theme-init.js`（同步）→ `newtab.js` 延迟执行 `init()` → `cacheDom()` 把 HTML id 缓存进 `els` → 从存储读取并校验 `settings` / `links` → 应用主题、时钟、搜索、快捷方式 → 绑定事件 → 并行初始化每日一句、天气、壁纸。
- **DOM 约定**：`newtab.js` 通过 `els.*` 引用元素，新增或改名 id 时需同时改 `cacheDom()` 与 `newtab.html`。`verify_project.ps1` 会检查这一点。
- **存储**：
  - `chrome.storage.local`：`settings`、`links`、`weatherLocation`、`weatherCache`、`quoteCache`。
  - IndexedDB `lighttab-assets` → store `wallpapers` → key `current`：本地壁纸 WebP（最长边 2560，单文件上限 20 MB）。
  - `localStorage`：`lighttab.theme`（防闪烁缓存）；无扩展 API 时所有 storage 键回退到 `localStorage['lighttab.<key>']`，因此直接打开 `newtab.html` 也能预览大部分界面（无 favicon、无收藏夹导入）。
  - 设置项集中在 `DEFAULT_SETTINGS`，并在 `init()` 中做类型/枚举/范围校验；新增设置必须同时补默认值、校验和持久化。不要重命名已有键，除非写迁移。
- **主题与样式**：颜色、圆角、缓动均走 CSS 变量；壁纸模式通过根元素属性（如 `data-wallpaper="on"`、`data-wallpaper-mask`）切换可读性样式。`newtab.css` 末尾有 `prefers-reduced-motion` 与 720/460px 等响应式规则，改动布局需检查窄屏。
- **图标**：先读 `chrome.runtime.getURL('/_favicon/...')`（仅扩展环境），取色失败或缓存没有真实图标时直接向快捷方式所属站点的 `/favicon.ico`、`/apple-touch-icon.png` 发请求；不使用任何第三方图标服务。图标显示与取色互不阻塞。
- **网络边界**：仅 Open-Meteo（天气/地理编码）、ipwho.is（定位）、bing.com（每日一图）、`v2.jinrishici.com`（今日诗词，CORS，无 host 权限）、快捷方式站点自身 favicon、用户填写的壁纸链接。不引入远程字体、CDN、统计或第三方脚本。新增联网行为或权限时同步更新 `PRIVACY.md`、`README.md` 权限表、`RELEASE_NOTES.md` 和 `manifest.json`。
- **可访问性**：设置抽屉是 `role="dialog"` + `inert` + 焦点循环；添加与导入用原生 `<dialog>`；快捷键 `Ctrl/Cmd+K`、`/`、`Esc`、`←`/`→`。改动交互时保留键盘与焦点恢复行为。

## 开发与验证

本机（Windows，2026-12-21 核实）现状：

- Git 2.56.1 已安装（`C:\Program Files\Git\cmd\git.exe`）；当前 shell 若未刷新 PATH，可先 `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')` 或直接用完整路径。仓库已初始化在 `main` 分支，尚无 remote；仓库级提交身份为占位配置 `SYK <syk@localhost>`，关联 GitHub 前请改成真实身份。
- 没有可用的 `node`、`python`：`python` 命令指向 WindowsApps 占位符（退出码 9009），不能运行 `build_release.py`。本机打包改用等价的 `scripts/build_release.ps1`；不要假装 Python 构建成功。
- Edge 位于 `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`。手工验证：`edge://extensions` → 开发人员模式 → 加载解压缩的扩展程序 → 选仓库根目录。
- Windows PowerShell 5.1 读取 UTF-8 文件要加 `-Encoding UTF8` 或用 `[IO.File]::ReadAllText(..., UTF8)`，否则中文会乱码并导致 JSON 解析失败。

常用命令：

```powershell
# 一致性检查（版本、必需文件、DOM id、现有 dist 包与源码）
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/verify_project.ps1

# 打包（有真实 Python 3 时优先用 Python 版；本机用 PowerShell 等价版）
python scripts/build_release.py
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/build_release.ps1

# 重新生成图标（可选）
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/make-icons.ps1
```

没有自动化测试套件。改动后至少做：

1. 运行 `scripts/verify_project.ps1`。
2. 在 Edge 中重新加载扩展并打开新标签页，检查主界面（浅色/深色、时钟对齐与秒、快捷方式分页/整理、搜索、设置抽屉）。
3. 涉及联网功能时检查对应失败回退（天气/每日一句失败、壁纸链接无效、无 favicon 时首字母）。
4. 涉及界面时同步更新 `screenshots/` 与 `RELEASE_NOTES.md` 里的图片引用（后者固定指向 `v<version>` tag 的 raw 地址）。

## 发布流程

1. 同步版本号到以下 5 处（`verify_project.ps1` 会核对）：
   - `manifest.json` 的 `version`
   - `newtab.html` 设置抽屉底部「关于」的 `v<version>`
   - `README.md` 顶部版本徽章
   - `CHANGELOG.md` 新增顶部条目（格式 `## x.y.z — YYYY-MM-DD`）
   - `RELEASE_NOTES.md` 的 `Title` / `Tag` / `Asset`、正文版本号和 raw 链接
2. 必要时更新 `README.md` 特性/权限、`PRIVACY.md`。
3. 运行 `python scripts/build_release.py`（无 Python 时运行 `scripts/build_release.ps1`）生成 `dist/light-tab-<version>.zip`，再运行 `scripts/verify_project.ps1`。
4. 提交并推送、打 tag `v<version>`、在 GitHub 发布 Release；`.github/workflows/release.yml` 会再次校验 manifest 与 tag、重建 zip 并附加。注意 CI 只校验 manifest 与 tag，不校验其余文档版本，所以本地检查不能省。

## 约定

- 编辑遵循 `.editorconfig`：UTF-8、LF、2 空格（Python 4 空格）、文件末尾换行。
- 保持零依赖、零构建；除非用户明确要求，不引入框架、打包器、TypeScript 或第三方运行时库。
- 修改尽量小而聚焦；不要顺手重构整个 `newtab.js` 或改动无关样式。
- 不要手改 `dist/` 里的 zip；它必须由 `build_release.py`（或等价的 `build_release.ps1`）从源码生成。
- Git：`dist/`、`*.zip`、`.claude/settings.local.json` 不入库；提交前先运行 `scripts/verify_project.ps1`。完成一个独立改动就提交一次，不要提交未说明的无关改动。
