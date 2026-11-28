# 轻页 · Light Tab

一个无框架、低占用、离线可用的 Chrome / Edge 新标签页。

[![License: MIT](https://img.shields.io/badge/license-MIT-23786c.svg)](LICENSE)
[![Chromium 111+](https://img.shields.io/badge/Chrome%20%2F%20Edge-111%2B-23786c.svg)](#兼容性)
[![No dependencies](https://img.shields.io/badge/framework-none-23786c.svg)](#项目结构)

> **English** — Light Tab is a minimal new-tab page for Chromium browsers. It is
> framework-free, makes only two optional network calls (weather and a daily
> poem), and keeps everything else on your machine. MIT licensed.

| 浅色 | 深色 |
| --- | --- |
| ![浅色模式](screenshots/light.png) | ![深色模式](screenshots/dark.png) |

> 截图使用演示数据（杭州、18°）。

## 特性

- **横排时钟**：小时主题色填充、分钟描边、秒半透明，没有冒号。数字按墨迹宽度单独分配间距，`1` 不会显得空、`0` 不会显得挤；居中对齐时只以「时 + 分」的宽度为基准，秒不计入居中。
- **搜索与直达**：必应 / 百度 / Google / 知乎 / B 站 / GitHub 切换并记忆；输入域名、`localhost:3000` 这类内容直接打开，否则按关键词搜索。
- **快捷方式**：横向分页，页面不纵向滚动；支持拖动排序、编辑、撤销删除、选择性导入收藏夹；图标直接读取浏览器本地缓存的 favicon，取不到时回退到按名称生成的色块。
- **天气**：可选城市或按 IP 自动定位，地名自动转成中文，显示天气图标（区分昼夜）与温度；缓存 30 分钟，位置缓存 7 天。
- **每日一句**：内置 85 条诗词、古文与现代格言，按日期轮换，点击可换一句；可选每天从「今日诗词」取一首古诗，失败自动回退本地。
- **界面**：液态玻璃材质、无阴影、浅色 / 深色 / 跟随系统；问候与日期、诗句与出处、标题与操作按钮均为两端对齐。
- **打开方式**：快捷方式和搜索可选择在当前页或新标签页打开。
- **低占用**：无 React/Vue、无 background service worker、无远程字体、无统计脚本；页面加载后只有时钟定时器，页面隐藏时暂停。

## 安装

### 从 Release 安装（推荐）

1. 在 [Releases](../../releases) 页下载最新的 `light-tab-x.y.z.zip`。
2. 解压到一个**固定且长期保留**的文件夹（不要放在临时目录）。
3. Chrome 打开 `chrome://extensions/`，Edge 打开 `edge://extensions/`。
4. 打开「开发者模式」，点击「加载已解压缩的扩展」，选择解压后的文件夹（里面应直接看到 `manifest.json`）。
5. 新开标签页。

同一时间只能有一个扩展接管新标签页。如果新标签页没有变化，请在扩展页检查是否还有其他新标签页扩展仍处于启用状态。

### 从源码安装

把本仓库下载到本地（Code → Download ZIP，或使用 Releases 里的源码包），在扩展页直接选择仓库文件夹即可。源码目录可以直接加载，不需要构建。

### 关于 CRX

Chrome 与 Edge 都会自动禁用**非应用商店来源**的 CRX，扩展列表里的开关会变灰。这是浏览器的策略限制，不是包损坏。日常使用请用上面的「加载已解压缩的扩展」；需要 CRX 时（例如企业分发）请自行用私钥打包，并配置浏览器的允许策略。

### 更新

- **解压版**：替换文件夹内容后，在扩展页点「重新加载」。
- **Release zip**：解压覆盖原文件夹，再点「重新加载」；快捷方式和设置保存在扩展 ID 下，不会丢失。

## 使用

| 操作 | 快捷键 |
| --- | --- |
| 聚焦搜索框 | `/` 或 `Ctrl + K` |
| 在新标签页搜索 | `Ctrl + Enter` |
| 关闭菜单 / 设置 / 清空搜索 | `Esc` |
| 切换快捷方式页 | `←` / `→`，或底部圆点、触摸板横向滑动 |
| 整理快捷方式 | 点「整理」后拖动排序、点击编辑、点 × 删除（可撤销） |

「设置」里可以调整外观、时钟位置与秒显示、打开方式、天气、每日一句，以及导入收藏夹、恢复默认快捷方式。

<p align="center">
  <img src="screenshots/settings.png" alt="设置抽屉" width="760">
</p>

## 权限与隐私

| 权限 | 用途 |
| --- | --- |
| `storage` | 保存快捷方式、设置与缓存 |
| `favicon` | 读取浏览器本机缓存的网站图标，不发起网络请求 |
| `bookmarks`（可选） | 只有点击「从收藏夹导入」时才申请 |
| `api.open-meteo.com`、`geocoding-api.open-meteo.com`、`ipwho.is` | 天气与自动定位 |

网络请求只有天气和每日一句两类，都可以在设置里关闭；没有统计、没有远程字体、没有远程脚本。详细说明见 [PRIVACY.md](PRIVACY.md)。

## 自定义

- 默认快捷方式：`newtab.js` 里的 `DEFAULT_LINKS`
- 默认搜索引擎：`newtab.js` 里的 `ENGINES` / `DEFAULT_SETTINGS`
- 问候语：`newtab.js` 里的 `GREETINGS`
- 每日一句：`newtab.js` 里的 `QUOTES`
- 字体、玻璃材质、颜色、间距：`newtab.css` 顶部的 CSS 变量与 `.clock` / `.search-bar` / `.tile` 等规则

改完后在扩展页点「重新加载」。

## 项目结构

```text
.
├── manifest.json          # Manifest V3
├── newtab.html            # 页面结构与 SVG 图标
├── newtab.css             # 全部样式（无框架）
├── newtab.js              # 页面逻辑（时钟、搜索、快捷方式、天气、诗句）
├── theme-init.js          # 首屏主题，避免闪烁
├── icons/                 # 扩展图标
├── screenshots/           # README 截图
├── scripts/
│   └── build_release.py   # 生成 Release zip
├── .github/workflows/
│   └── release.yml        # 打 tag 时自动构建并发布
├── CHANGELOG.md
├── PRIVACY.md
└── LICENSE
```

## 开发

没有构建步骤，扩展直接加载源码：

1. 修改 `newtab.html` / `newtab.css` / `newtab.js`。
2. 在 `chrome://extensions/` 或 `edge://extensions/` 点「重新加载」。
3. 新开标签页查看效果。

发布包只包含扩展运行所需文件（manifest、页面、样式、脚本、图标、README、LICENSE），由 `scripts/build_release.py` 生成，详见下方「发布新版本」。

## 发布新版本

1. 修改 `manifest.json` 的 `version`，并更新 `CHANGELOG.md`，提交到仓库。
2. 在 GitHub 的 **Releases** 页面点击「Draft a new release」，新建 tag（例如 `v1.5.1`），填写说明并发布。
3. Actions 会校验 tag 与 manifest 版本一致，运行 `scripts/build_release.py`，并把 `light-tab-1.5.1.zip` 附加到这个 Release 上。

本地也可以手动打包：

```bash
python3 scripts/build_release.py
# 产物：dist/light-tab-<version>.zip
```

## 兼容性

- Chrome 111+ / Edge 111+。
- 依赖 `dialog`、`inert`、`backdrop-filter`、`IntersectionObserver`、CSS 变量等现代能力。
- 优先使用本机已安装的 OPPO Sans 4.0，没有时回退 HarmonyOS Sans SC / Segoe UI；扩展不打包字体文件。

## 致谢

- 天气数据：[Open-Meteo](https://open-meteo.com/)，IP 定位：[ipwho.is](https://ipwho.is/)
- 古诗接口：[今日诗词](https://www.jinrishici.com/)
- 时钟字体：OPPO Sans（仅调用本机字体，不再分发）

## 许可

[MIT](LICENSE)
