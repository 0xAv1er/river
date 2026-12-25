# River

单人对 AI 的德州扑克教学桌面应用。每位 AI 对手由一段性格提示词驱动，轮到它时一次调用同时决定下注和台词；教练局里教练每步先讲解、可随时暂停提问、每手复盘。

技术栈：Electron（electron-vite）· React + shadcn/ui · Mastra · SQLite（libSQL）。

官网：<https://reflux-studio.github.io/river/>（中文）、[/en/](https://reflux-studio.github.io/river/en/)（英文）。

## 下载

在 [Releases](https://github.com/reflux-studio/river/releases) 下载对应平台的安装包：macOS（Apple Silicon）`.dmg`、Windows `-setup.exe`、Linux `.AppImage`。

安装包用开发者自签证书签名，没有经过 Apple 公证：

- **macOS**：首次打开会提示“无法验证开发者”。到“系统设置 → 隐私与安全性”底部点“仍要打开”。
- **Windows**：SmartScreen 提示时点“更多信息 → 仍要运行”。

首次启动后在设置页添加模型提供方和 API key（支持 Mastra 模型路由里的厂商，以及 OpenAI 兼容接口），并为对手和教练各选一个模型。没有配置模型时无法开桌。

应用会在后台检查 GitHub Releases 上的新版本并自动下载，下载完成后（不在牌桌上时）顶栏出现“重启更新”，退出时也会自动安装。

## 开发

```bash
pnpm install      # 在仓库根目录执行，安装整个 workspace
pnpm dev          # 开发运行桌面端（apps/desktop），数据写在 River-dev 目录
pnpm typecheck    # 所有包的类型检查
pnpm test         # 所有包的测试
pnpm dist         # 打当前平台的安装包到 apps/desktop/dist/
pnpm dev:site     # 开发运行官网（apps/site）
pnpm build:site   # 构建官网到 apps/site/dist/
```

仓库是 pnpm workspace：桌面应用在 `apps/desktop`，官网在 `apps/site`（Astro），共享包在 `packages/`（`@river/engine`、`@river/ui`、`@river/i18n`）。只针对某个包执行命令时可用 `pnpm --filter ./apps/desktop <脚本>`。

## 发布

推送 `v*` 标签（如 `v0.2.0`）会触发 GitHub Actions：版本号取自标签，在 macOS、Windows、Linux 上分别构建，并直接发布为正式 Release（含自动更新用的 `latest*.yml`）。

macOS 安装包使用 `reflux-studio` 组织级的 Apple `Developer ID Application` 证书签名，并支持通过 App Store Connect API Key 进行 Apple 公证：

- **Org Secrets**：`APPLE_CERTIFICATE_P12`（`.p12` base64）、`APPLE_CERTIFICATE_PASSWORD`（导出密码）、`APPLE_API_KEY_P8`（`.p8` base64）、`APPLE_SIGNING_IDENTITY`、`APPLE_TEAM_ID`、`APPLE_API_KEY_ID`、`APPLE_API_ISSUER`

因为本仓库为公开仓库，在组织 Settings → Secrets and variables → Actions 中配置时需将可见性设为 All repositories 或包含本仓库。

本地 `pnpm dist` 会自动使用钥匙串中的 `Developer ID Application` 证书签名（不自动公证，仅用于本地自测）。

官网由 `.github/workflows/site.yml` 在 `main` 上自动发布到 GitHub Pages（仓库 Settings → Pages 的来源需设为 GitHub Actions）；PR 和 `main` 上的检查见 `ci.yml`。

设计与实施过程记录在 `.rivo/issues/` 下（`river-desktop`、`river-v2`、`river-monorepo` 等）。
