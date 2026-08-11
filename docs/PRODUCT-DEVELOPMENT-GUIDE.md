# Sea Space 产品与后续开发说明

版本：0.5.0  
定位：黑客松可演示 Demo / 后续 SaaS 开发基线  
最后更新：2026-08-09

## 1. 产品定位

Sea Space 是面向出海创始人、品牌团队和跨境企业的内容增长 Agent。它从海外真实讨论中发现适合目标 IP 的选题，生成平台原生内容，把内容产生的客户询盘交给销售处理，并根据销售结果反向更新选题价值。

一句话描述：

> 从海外信号到内容，从内容到客户，再把销售结果反馈给下一轮选题。

它不是通用写作工具，也不是完整 CRM。产品只聚焦以下垂直闭环：

```text
海外信号 → 爆题判断 → 多平台内容 → 内容询盘 → 销售跟进 → 结果回流
```

## 2. 目标用户

- 正在经营海外个人 IP 的中国创始人。
- 需要持续制作英文或本地化内容的出海品牌团队。
- 通过内容寻找海外渠道商、代理商和 B2B 客户的企业。
- 产品、市场和销售人数较少，希望共用一套内容与客户上下文的小团队。

## 3. 核心问题

### 3.1 海外信息分散

团队需要分别查看 X、TikTok、Reddit、Google News、RSS 与 YouTube，很难判断某个话题是单点噪音还是跨平台趋势。

### 3.2 AI 会写，但不知道该写什么

普通生成工具从提示词开始，无法解释选题依据、IP 匹配度和潜在商业价值。

### 3.3 本地化被简化成翻译

TikTok、X、LinkedIn 和 YouTube 的内容节奏、证据结构与 CTA 不同，同一稿件不能直接复制。

### 3.4 内容与销售断开

销售不知道客户由哪条内容吸引而来，内容团队也无法确认播放量是否转化为会议、渠道机会或订单。

## 4. 产品模块

### 4.1 今日工作台

回答“今天该做什么”。展示今日信号、高潜爆题、内容询盘、待跟进线索和各数据源状态。

### 4.2 IP 爆题雷达

聚合 X、TikTok、Reddit、Google News、RSS 和 YouTube，按照热度加速度、跨平台共振、IP 匹配、商业意图、证据可信度与风险进行评分。

每个爆题输出：

- 选题标题与潜力分。
- 数据来源与增长速度。
- 为什么现在值得讲。
- 适合当前 IP 的表达角度。
- 可用英文 Hook。
- 表达或合规风险。

### 4.3 内容工作室

把同一条爆题分别改写为：

- TikTok / Shorts：60 秒创始人短视频。
- X / Twitter：6 条观点串。
- LinkedIn：创始人专业长帖。
- YouTube：8 分钟深度视频结构。

英文为对外发布稿，小号中文用于内部确认含义。工作室还包含长视频字幕提取、片段评分、字幕翻译与短视频二创入口。

### 4.4 销售 Agent

默认采用人工确认模式，而不是自主群发模式。

客户入口可以包括：

- 官网 CTA 表单。
- 企业邮箱。
- WhatsApp Business。
- LinkedIn / X 私信。
- 视频评论、资料领取和活动表单。

Agent 自动完成：

- 收集并整理客户信息。
- 关联来源内容 ID。
- 判断角色、需求、采购信号和阻塞点。
- 生成意向分、跟进路径和英文回复。
- 准备资料、任务和会议建议。

人工必须确认：

- 是否发送消息。
- 是否发送资料包。
- 是否报价。
- 是否预约会议。
- 最终销售状态。

销售状态包括“已约会议、继续培育、无效线索”，结果回写对应内容与爆题。

### 4.5 IP 与品牌资产库

存放创始人人设、目标受众、表达风格、禁用表达、产品事实、认证、案例、市场语气与视觉素材，保证多轮生成保持一致。

### 4.6 数据库维护

展示数据连接器、同步时间、内容信号、爆题候选、内容资产、客户归因、去重、索引重建、导出和备份状态。

## 5. 当前 Demo 的实现

### 5.1 技术栈

- TypeScript。
- 原生 HTML 模板与 DOM 交互。
- 原生 CSS 设计系统。
- Vite 开发与构建。
- `vite-plugin-singlefile` 生成便携单文件 HTML。
- Outfit Variable 与 Noto Sans SC Variable 本地打包。

### 5.2 代码组织

`src/sea-space.ts` 包含：

- Topic 与 Lead 数据类型。
- 美国与东南亚爆题演示数据。
- 内容工作室四个平台模板。
- 客户选择、跟进任务、消息审核和结果反馈状态。
- 页面路由与通用交互绑定。

`src/sea-space.css` 包含：

- 颜色、字体、间距和阴影变量。
- 首页、雷达、工作室、销售、资产库和数据库模块样式。
- 1180、820 与 560 像素响应式断点。
- 动效、焦点状态和减少动态效果支持。

### 5.3 当前演示数据状态

数据全部在浏览器内存中运行：

- 刷新页面后恢复初始状态。
- 不需要后端和数据库。
- 不会调用外部社交平台。
- 不会真实发送客户消息。
- 适合路演、录屏和产品验证，不适合生产环境。

## 6. 正式 SaaS 建议架构

```text
平台 API / RSS / 字幕
        ↓
采集 Worker + 队列
        ↓
清洗、去重、语言识别、主题聚类
        ↓
PostgreSQL + 对象存储 + 向量检索
        ↓
爆题评分服务
        ↓
LLM 内容编排 + 品牌知识检索
        ↓
发布审批 / 内容 ID / 链接归因
        ↓
销售 Agent + CRM / WhatsApp / Email
        ↓
会议、培育、无效、成交反馈
```

### 6.1 数据采集

- RSS 与 Google News：定时任务读取 feed。
- Reddit：官方 API 或获得授权的数据服务。
- X：官方 API 或合规数据服务。
- TikTok：官方授权接口、研究接口或用户自有账号数据。
- YouTube：视频元数据、公开字幕或自有视频字幕。
- 无字幕视频：只对自有或授权素材进行语音识别。

所有来源统一为 `content_signal`：

```ts
type ContentSignal = {
  id: string;
  source: "x" | "tiktok" | "reddit" | "news" | "rss" | "youtube";
  author: string;
  title: string;
  body: string;
  language: string;
  market: string;
  publishedAt: string;
  engagement: Record<string, number>;
  sourceUrl: string;
};
```

### 6.2 爆题评分

建议将评分拆为可解释字段，而不是只存最终分数：

```text
爆题分 =
25% 热度加速度
+ 20% 跨平台共振
+ 25% IP 与市场匹配
+ 20% 商业意图
+ 10% 证据可信度
- 风险扣分
```

不同客户可配置权重。渠道获客型账号应提高商业意图权重，品牌认知型账号可提高跨平台共振权重。

### 6.3 品牌知识与内容生成

每次生成必须携带：

- 爆题及原始证据。
- 目标国家与受众。
- 平台与内容长度。
- IP 人设与表达风格。
- 可引用事实与案例。
- 禁用表达与风险规则。
- CTA 和商业目标。

模型输出应使用 JSON Schema，前端只负责渲染结构化结果，避免直接解析不稳定的自由文本。

### 6.4 客户归因

每条内容生成唯一 `content_id`。CTA 链接携带该 ID，表单、WhatsApp 或 CRM 记录以下字段：

```text
lead_id
content_id
topic_id
source_platform
entry_channel
market
original_message
sales_status
meeting_at
revenue
```

### 6.5 消息权限

默认工作流必须保持：

```text
Agent 生成草稿 → 人工审核 → 加入待发送 → 人工发送或审批后发送
```

报价、合同、付款、会议邀请和承诺性内容不得由模型绕过审批直接发送。所有外发内容需要保留审计日志。

## 7. 推荐数据库表

- `content_signals`：原始海外内容信号。
- `topic_candidates`：聚类后的爆题候选与评分。
- `topic_evidence`：爆题对应的原始证据。
- `brand_profiles`：IP 人设和品牌规则。
- `product_facts`：产品事实、认证、FAQ 和案例。
- `content_assets`：生成稿、字幕、封面与视频片段。
- `content_publications`：发布平台、URL 与内容 ID。
- `lead_attributions`：客户与内容来源的归因关系。
- `sales_actions`：回复、任务、会议和销售状态。
- `feedback_events`：用于更新爆题模型的结果事件。
- `connector_runs`：采集任务、同步状态与错误。

## 8. 建议 API

```text
POST /api/signals/scan
GET  /api/topics
GET  /api/topics/:id
POST /api/content/generate
POST /api/video/analyze
GET  /api/leads
POST /api/leads/:id/actions
POST /api/leads/:id/approve-message
POST /api/leads/:id/feedback
GET  /api/connectors/status
POST /api/maintenance/reindex
POST /api/maintenance/backup
```

## 9. 后续开发优先级

### P0：保留 Demo 稳定性

- 保证单文件 HTML 可独立打开。
- 固定字体和设计变量。
- 为主要页面保存视觉基线。
- 不在演示前接入高风险真实发送能力。

### P1：建立后端与持久化

- PostgreSQL。
- Topic、Content、Lead 和 Feedback 基础 API。
- 用户登录、工作区和权限。
- 演示状态持久化。

### P2：接入可控数据源

- RSS、Google News 和 YouTube 字幕优先。
- 再接 Reddit、X 和 TikTok 合规数据。
- 增加任务队列、失败重试和限流。

### P3：接入模型与品牌知识

- 结构化爆题评分。
- 品牌知识检索。
- 四个平台生成模板。
- 事实引用和风险检查。

### P4：销售与归因

- 网站 CTA 和表单归因。
- Email / WhatsApp / CRM 连接。
- 消息审批与审计。
- 会议、培育、无效和成交反馈。

### P5：视频生产

- 字幕提取与翻译。
- 高密度片段识别。
- Remotion 模板渲染。
- 授权素材与版权记录。

## 10. 开发验收标准

- 新功能不能破坏首页、雷达、工作室、销售、资产库和数据库六个导航页面。
- 390 像素宽度下不得出现页面级横向滚动。
- 1440 像素宽度下主要内容保持在统一容器内。
- 所有英文发布稿都应提供内部中文释义。
- 所有销售外发动作必须标明是否需要人工确认。
- 所有爆题必须能够追溯原始证据。
- 所有客户反馈必须关联 `content_id` 与 `topic_id`。
- 构建必须通过 `npm run build`。

## 11. 不建议现在做的功能

- 完整 CRM 和复杂销售管道。
- 自动化大规模私信或群发。
- 多层组织架构和复杂权限矩阵。
- 自研视频剪辑器。
- 没有来源证据的全自动选题。

这些功能会稀释 Sea Space 的核心差异：从海外信号到内容，再到可验证的销售反馈。

