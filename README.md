# Sea Space Portable

Sea Space 是面向出海创始人和品牌团队的内容增长 SaaS Demo。它把海外信号、IP 爆题、多平台内容、销售跟进和结果反馈连接成一条可演示的闭环。

这个目录是从 GoodJob 项目中抽离出的独立便携版本，不依赖 GoodJob 后台即可运行。

## 在线预览

https://opc8838-hub.github.io/Sea-Space/

## 最快打开方式

直接双击：

```text
dist/sea-space.html
```

该文件已经内联 JavaScript、CSS 与字体，不需要安装 Node.js，也不依赖本机字体或网络字体服务，适合拷贝到其他 Mac 或 Windows 电脑展示。

如果浏览器的本地文件策略阻止脚本执行，请使用下面的开发启动方式。

## 开发启动

需要 Node.js 20 或更高版本。

```bash
npm install
npm run dev
```

浏览器访问：

```text
http://127.0.0.1:5188/sea-space.html
```

## 重新生成便携 HTML

```bash
npm run build
```

构建结果：

```text
dist/sea-space.html
```

## 目录说明

```text
sea-space-portable/
├── sea-space.html              # Vite 页面入口
├── src/
│   ├── sea-space.ts            # 页面数据、组件模板与交互
│   └── sea-space.css           # 完整设计系统与响应式样式
├── docs/
│   ├── PRODUCT-DEVELOPMENT-GUIDE.md
│   └── UI-CONSISTENCY-CHECKLIST.md
├── dist/                       # 可直接交付的单文件版本
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 当前版本边界

- 当前为前端交互 Demo，数据来自本地模拟数据。
- 页面不会真实抓取 X、TikTok、Reddit 或 YouTube。
- 销售 Agent 不会真实向客户发送消息。
- 创建跟进、审核发送和销售反馈只保存在当前浏览器会话，刷新后重置。
- 正式产品架构与后续开发顺序见 `docs/PRODUCT-DEVELOPMENT-GUIDE.md`。

## UI 不走样原则

- Outfit Variable 与 Noto Sans SC Variable 已随项目打包。
- 不要把字体改回只在某台电脑存在的 `local(...)` 字体。
- 不要直接修改 `dist/sea-space.html`；应修改 `src/` 后重新执行 `npm run build`。
- 新电脑优先使用最新版 Chrome、Edge 或 Safari。
- 路演建议使用 1440 × 900 或 1920 × 1080，并开启镜像显示器。

