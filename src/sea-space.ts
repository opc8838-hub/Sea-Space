import "@fontsource-variable/outfit";
import "@fontsource-variable/noto-sans-sc";
import "./sea-space.css";

type ViewId = "home" | "radar" | "studio" | "sales" | "assets" | "database";

type Topic = {
  id: string;
  title: string;
  score: number;
  growth: string;
  sources: string[];
  intent: string;
  why: string;
  angle: string;
  hooks: string[];
  risk: string;
};

type Lead = {
  id: string;
  name: string;
  company: string;
  market: string;
  score: number;
  source: string;
  channel: string;
  intent: string;
  stage: string;
  evidence: string[];
  blocker: string;
  actions: string[];
  need: string;
  next: string;
  reply: string;
};

const icon = (name: string) => {
  const paths: Record<string, string> = {
    arrow: '<path d="M5 12h14M14 6l6 6-6 6"/>',
    spark: '<path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8L19 17Z"/>',
    scan: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8 11h6M11 8v6"/>',
    copy: '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    play: '<path d="m9 7 8 5-8 5V7Z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'
  };
  return `<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.arrow}</svg>`;
};

const topicsByMarket: Record<string, Topic[]> = {
  "美国": [
    {
      id: "us-local-ai",
      title: "为什么美国用户开始重新讨论本地 AI，而不是把所有数据交给云端？",
      score: 94,
      growth: "+38.6%",
      sources: ["X × 31", "TikTok × 14", "Reddit × 18", "Google News × 9", "YouTube × 6"],
      intent: "产品认知 / 渠道询盘",
      why: "隐私、订阅疲劳和端侧模型能力同时升温。海外讨论关注‘为什么值得换’，而不是单纯参数对比。",
      angle: "用深圳硬件创始人的视角解释：哪些 AI 能力应该留在设备端，以及这会怎样改变产品成本。",
      hooks: [
        "Your AI device should still work when the Wi-Fi dies.",
        "The next AI hardware war is not about a bigger model.",
        "We moved one feature off the cloud—and users noticed immediately."
      ],
      risk: "涉及隐私承诺时需引用真实产品能力，避免绝对化安全表述。"
    },
    {
      id: "us-subscription",
      title: "AI 硬件的订阅费，正在成为美国消费者下单前最大的犹豫点",
      score: 91,
      growth: "+31.2%",
      sources: ["X × 27", "TikTok × 19", "Reddit × 24", "RSS × 11", "YouTube × 4"],
      intent: "购买决策",
      why: "用户并不拒绝订阅，但要求持续可感知的价值。一次性硬件价格与长期服务成本需要被放在同一张账单里解释。",
      angle: "公开拆解一台 AI 设备的推理、存储和售后成本，解释什么时候订阅合理。",
      hooks: ["The hardware is $199. The real price starts after checkout.", "AI subscriptions are not the problem. Invisible value is.", "Here is what your monthly AI fee actually pays for."],
      risk: "成本数字使用区间，不披露供应商保密价格。"
    },
    {
      id: "us-amazon-dtc",
      title: "中国 AI 硬件进入美国，先做 Amazon 还是先做独立站？",
      score: 88,
      growth: "+27.9%",
      sources: ["X × 18", "TikTok × 8", "Google News × 7", "RSS × 16", "Reddit × 8"],
      intent: "渠道合作",
      why: "新品团队在流量、信任和用户数据之间重新权衡，渠道选择本身就是创始人内容。",
      angle: "用 30 天验证框架比较 Amazon 与 DTC，不给万能答案，给判断条件。",
      hooks: ["Amazon gives you demand. DTC gives you memory.", "Do not choose a US sales channel before answering these three questions.", "Your first 100 US customers should teach you more than they pay you."],
      risk: "避免把平台政策描述为固定结论。"
    },
    {
      id: "us-culture",
      title: "功能更多却卖不动：AI 硬件出海最常见的‘产品说明书思维’",
      score: 84,
      growth: "+19.4%",
      sources: ["TikTok × 26", "X × 12", "YouTube × 13", "Reddit × 11", "RSS × 5"],
      intent: "品牌认知",
      why: "海外用户更容易被场景、承诺和使用变化说服，功能堆叠会增加理解成本。",
      angle: "展示同一产品页从中文参数表达改成美国用户场景表达的前后对比。",
      hooks: ["More features can make your product harder to buy.", "This Chinese product page has everything—except a reason to care.", "We deleted 70% of the copy and conversion went up."],
      risk: "转化数据仅在有真实案例时使用。"
    },
    {
      id: "us-founder",
      title: "海外用户真正想看的中国创始人内容，不是办公室参观",
      score: 81,
      growth: "+14.8%",
      sources: ["X × 21", "TikTok × 17", "LinkedIn RSS × 12", "YouTube × 8"],
      intent: "创始人 IP",
      why: "受众需要可信的判断过程、失败细节和供应链视角，而不是包装过度的品牌故事。",
      angle: "一条内容只公开一个真实决策：为什么砍掉功能、如何处理退货、如何挑供应商。",
      hooks: ["The most expensive feature we built never shipped.", "A factory visit will not build trust. This will.", "Here is the product decision I would never repeat."],
      risk: "案例需获得客户或合作伙伴授权。"
    }
  ],
  "东南亚": [
    {
      id: "sea-offline",
      title: "弱网环境正在重新定义东南亚 AI 硬件的产品优先级",
      score: 96,
      growth: "+42.1%",
      sources: ["TikTok × 23", "X × 16", "Google News × 12", "RSS × 14", "YouTube × 9"],
      intent: "渠道与产品定位",
      why: "连接质量、流量价格和设备共享场景，让离线可用性从技术参数变成购买理由。",
      angle: "从端侧 AI 与低带宽设计切入，解释中国供应链如何更快做出本地化版本。",
      hooks: ["AI that needs perfect Wi-Fi is not built for Southeast Asia.", "Offline is not a fallback here. It is the product.", "We redesigned one AI feature for weak networks."],
      risk: "避免把区域市场概括为单一基础设施水平。"
    },
    {
      id: "sea-language",
      title: "英文翻译不等于本地化：东南亚内容增长最容易忽略的语言层级",
      score: 92,
      growth: "+34.7%",
      sources: ["TikTok × 34", "X × 19", "Reddit × 9", "YouTube × 17", "RSS × 8"],
      intent: "内容增长",
      why: "同一市场存在多语言、混合语和不同内容消费习惯，直译会损失语气和信任。",
      angle: "演示同一个 Hook 如何改写成新加坡英语、印尼语和越南语版本。",
      hooks: ["Translation kept the words—and lost the customer.", "One Southeast Asia campaign needs more than one English script.", "Local language is not the last production step."],
      risk: "本地语言版本应由母语者复核。"
    },
    {
      id: "sea-social-commerce",
      title: "从内容到成交只有一步：东南亚社交电商为什么更适合创始人 IP",
      score: 89,
      growth: "+28.3%",
      sources: ["TikTok × 29", "X × 14", "Google News × 10", "RSS × 13", "YouTube × 7"],
      intent: "销售转化",
      why: "直播、短视频与即时沟通天然连接，内容可以直接承担产品教育和销售筛选。",
      angle: "设计‘内容—私信—WhatsApp—分销商’的短链路，不把流量和 CRM 分开。",
      hooks: ["In Southeast Asia, your content is already part of sales.", "The lead form is too late.", "This 30-second video can qualify a distributor."],
      risk: "平台能力和规则按国家分别核验。"
    },
    {
      id: "sea-price",
      title: "不是低价市场：怎样讲清 AI 硬件的总拥有成本",
      score: 85,
      growth: "+20.6%",
      sources: ["TikTok × 16", "X × 11", "Reddit × 7", "RSS × 11"],
      intent: "购买决策",
      why: "耐用性、售后和耗材成本往往比首购价格更影响渠道决策。",
      angle: "用三年成本表替代‘性价比’口号。",
      hooks: ["Cheap hardware can be the expensive choice.", "Your distributor is calculating three years, not checkout price.", "Stop selling price. Show operating cost."],
      risk: "不同国家税费和渠道成本分开说明。"
    },
    {
      id: "sea-channel",
      title: "寻找东南亚渠道商时，内容应该先回答哪三个问题？",
      score: 82,
      growth: "+16.9%",
      sources: ["X × 24", "TikTok × 12", "LinkedIn RSS × 15", "Google News × 5"],
      intent: "渠道询盘",
      why: "渠道商更关心利润空间、售后责任与市场教育成本。把答案做成内容能够提前筛选线索。",
      angle: "每条视频回答一个渠道问题，CTA 引导申请区域合作资料。",
      hooks: ["A distributor does not need another product brochure.", "Answer these before asking for a channel meeting.", "Your content should qualify partners while you sleep."],
      risk: "利润与区域政策不要公开承诺。"
    }
  ]
};

const leads: Lead[] = [
  {
    id: "lead-1",
    name: "Maya Bennett",
    company: "Northline Devices",
    market: "美国 · California",
    score: 87,
    source: "本地 AI 爆题",
    channel: "官网 CTA 表单",
    intent: "北美渠道合作 / 采购评估",
    stage: "高意向 · 待资格确认",
    evidence: ["主动询问 MOQ", "明确北美零售渠道", "索要认证与独家政策"],
    blocker: "尚未确认首年采购量和现有渠道覆盖，暂不直接报价。",
    actions: ["追问首年采购量与覆盖品类", "发送北美合规与 MOQ 资料包", "采购量匹配后预约 20 分钟资格会议"],
    need: "寻找可在北美零售渠道销售的端侧 AI 硬件，希望了解 MOQ、认证和独家区域政策。",
    next: "先确认年采购量与渠道覆盖，再发送北美合规资料包并安排 20 分钟资格会议。",
    reply: "Hi Maya, thanks for reaching out. Your retail focus in California sounds relevant to our edge-AI line. Before I send the channel pack, could you share your expected first-year volume and the retail categories you currently cover? I can then prepare the right certification and MOQ details for a short call."
  },
  {
    id: "lead-2",
    name: "Arif Rahman",
    company: "Nusa Retail Lab",
    market: "印度尼西亚 · Jakarta",
    score: 79,
    source: "弱网 AI 爆题",
    channel: "WhatsApp 入站",
    intent: "小批量 PoC / 本地化验证",
    stage: "中高意向 · 方案确认",
    evidence: ["提出 50 台测试数量", "关注离线语音能力", "明确印尼语适配需求"],
    blocker: "需要确认试点门店环境、语言包范围和 PoC 成功标准。",
    actions: ["发送离线功能与语言覆盖清单", "确认试点门店和目标任务", "建立 50 台 PoC 商机并定义验收指标"],
    need: "关注离线语音能力和印尼语适配，希望先做 50 台零售测试。",
    next: "发送离线功能清单，确认语言包覆盖并建立小批量 PoC 商机。",
    reply: "Hi Arif, the 50-unit retail test is a practical starting point. I’ll share the offline feature matrix and current Bahasa Indonesia coverage. Could you also tell me which store environments and customer tasks you want the pilot to validate?"
  },
  {
    id: "lead-3",
    name: "Jonas Weber",
    company: "Fieldware GmbH",
    market: "德国 · Hamburg",
    score: 68,
    source: "YouTube 切片",
    channel: "LinkedIn 私信",
    intent: "产品调研 / 合规评估",
    stage: "培育中 · 暂不约会",
    evidence: ["观看工业场景切片", "询问现场语音记录", "关注 GDPR 数据处理"],
    blocker: "尚未提供明确项目时间、预算和设备数量，先用合规资料培育。",
    actions: ["发送 GDPR 与端侧数据流说明", "追问项目时间和部署环境", "出现明确数量后再转资格会议"],
    need: "正在评估工业现场语音记录设备，目前处于信息收集阶段。",
    next: "进入培育序列，提供 GDPR 与设备端数据处理说明。",
    reply: "Hi Jonas, I’m sending a concise overview of our on-device data flow and GDPR-related controls. If the workflow fits your field teams, we can then map the recording environment and integration requirements."
  }
];

let currentView: ViewId = "home";
let currentMarket = "美国";
let currentTopics = topicsByMarket[currentMarket];
let selectedTopic = currentTopics[0];
let selectedLead = leads[0];
const scheduledFollowups = new Set<string>();
const approvedMessages = new Set<string>();
const leadFeedback = new Map<string, "meeting" | "nurture" | "invalid">();
let scanTimer: number | undefined;
let toastTimer: number | undefined;

const app = document.querySelector<HTMLDivElement>("#sea-space-app");
if (!app) throw new Error("Sea Space mount element not found");

app.innerHTML = `
  <div class="sea-app">
    <header class="app-topbar">
      <button class="wordmark" type="button" data-route="home" aria-label="Sea Space 首页">
        <span class="wordmark-mark" aria-hidden="true"></span>
        <span class="wordmark-copy"><strong>sea space</strong><span>Global content agent</span></span>
      </button>
      <nav class="primary-nav" aria-label="主导航">
        <button class="nav-button active" type="button" data-view="home"><span class="nav-long">增长</span>工作台</button>
        <button class="nav-button" type="button" data-view="radar">爆题雷达</button>
        <button class="nav-button" type="button" data-view="studio"><span class="nav-long">内容</span>工作室</button>
        <button class="nav-button" type="button" data-view="sales">销售 <span class="nav-long">Agent</span></button>
        <button class="nav-button" type="button" data-view="assets">资产库</button>
        <button class="nav-button" type="button" data-view="database">数据库</button>
      </nav>
      <div class="top-actions">
        <span class="status-chip"><i class="status-dot"></i>6 个信号源已纳入</span>
        <button class="avatar-button" type="button" aria-label="账户设置">KS</button>
      </div>
    </header>

    <main class="main" id="sea-main">
      <section class="view active" id="view-home" aria-labelledby="home-title">
        <div class="hero">
          <div class="hero-copy">
            <div>
              <span class="eyebrow">Sea Space Agent / 今日机会</span>
              <h1 id="home-title">Find the signal.<br><span>Own the story.</span></h1>
              <p>把海外真实讨论变成有证据的爆题、平台原生内容和可跟进的销售线索。</p>
            </div>
            <div class="hero-actions">
              <button class="button acid" type="button" data-route="radar">扫描今日爆题 ${icon("arrow")}</button>
              <button class="button ghost-light" type="button" data-route="studio">打开内容工作室</button>
            </div>
          </div>
          <div class="hero-visual" aria-label="Sea Space 海外内容信号雷达动画">
            <div class="signal-orbit" aria-hidden="true"><i class="orbit-node node-a"></i><i class="orbit-node node-b"></i><i class="orbit-node node-c"></i></div>
            <div class="signal-pill one"><i></i>X / 31 posts</div>
            <div class="signal-pill two"><i></i>TikTok / 14 videos</div>
            <div class="signal-pill three"><i></i>Reddit / 18 threads</div>
            <div class="signal-pill four"><i></i>News + RSS / 20 stories</div>
            <div class="hero-radar-score"><b>94</b><span>topic potential</span></div>
          </div>
        </div>

        <section class="source-coverage" aria-label="爆题雷达数据源">
          <article><span class="source-monogram">X</span><div><b>X Posts</b><small>31 条 · 互动加速度</small></div><em>API</em></article>
          <article><span class="source-monogram">TT</span><div><b>TikTok</b><small>14 条 · 播放与分享</small></div><em>DEMO</em></article>
          <article><span class="source-monogram">RD</span><div><b>Reddit</b><small>18 条 · 痛点讨论</small></div><em>CACHE</em></article>
          <article><span class="source-monogram">GN</span><div><b>Google News</b><small>9 条 · 新闻速度</small></div><em>LIVE</em></article>
          <article><span class="source-monogram">RS</span><div><b>RSS</b><small>11 条 · 垂直媒体</small></div><em>LIVE</em></article>
          <article><span class="source-monogram">YT</span><div><b>YouTube</b><small>6 条 · 视频与字幕</small></div><em>LIVE</em></article>
        </section>

        <section class="metric-strip" aria-label="增长指标">
          <article><span>今日新增信号</span><b>1,562</b><small>较昨日 +21.7%</small></article>
          <article><span>高潜爆题</span><b>12</b><small>5 个建议优先做</small></article>
          <article><span>内容带来询盘</span><b>27</b><small>归因率 81.6%</small></article>
          <article><span>待销售跟进</span><b>8</b><small>3 个高意向</small></article>
        </section>

        <section class="section-block">
          <div class="section-heading">
            <h2>Signal room</h2>
            <p>不是追所有热点。Sea Space 只保留与你的 IP、市场和商业目标同时相关的信号。</p>
          </div>
          <div class="signal-grid">
            <div class="panel" aria-label="最新信号">
              <article class="feed-item" data-route="radar"><span class="source-badge">X</span><div><h3>“本地 AI”讨论从参数转向隐私与持续成本</h3><p>31 条高相关 Posts · 转发速度持续上升</p></div><span class="trend-up">+42.8%</span></article>
              <article class="feed-item" data-route="radar"><span class="source-badge">TT</span><div><h3>离线演示类短视频出现更高分享率</h3><p>14 条同类视频 · 3 个创作者集群</p></div><span class="trend-up">2.4×</span></article>
              <article class="feed-item" data-route="studio"><span class="source-badge">YT</span><div><h3>一条 47 分钟访谈可拆出 3 个高密度片段</h3><p>字幕已就绪 · 英中双语</p></div><span class="trend-up">3 clips</span></article>
              <article class="feed-item" data-route="sales"><span class="source-badge">CRM</span><div><h3>Northline Devices 询问北美渠道合作</h3><p>来自「本地 AI」内容 · 6 分钟前</p></div><span class="trend-up">87 / 100</span></article>
            </div>
            <aside class="panel dark agent-note">
              <span class="label">Sea Space 观察</span>
              <blockquote>“美国市场今天最值得讲的不是模型更大，而是设备离线时依然有用。”</blockquote>
              <footer><span>依据 33 条跨平台证据</span><button class="text-button" type="button" data-route="radar">查看判断</button></footer>
            </aside>
          </div>
        </section>

        <section class="section-block">
          <div class="section-heading"><h2>One loop, not six tools.</h2><p>采集、判断、创作、销售和反馈共用一条内容 ID，能看到内容最终有没有带来业务结果。</p></div>
          <div class="process-track">
            <div class="process-step complete"><span>01 / LISTEN</span><b>海外信号采集</b></div>
            <div class="process-step complete"><span>02 / DECIDE</span><b>IP 爆题评分</b></div>
            <div class="process-step"><span>03 / CREATE</span><b>多平台内容生成</b></div>
            <div class="process-step"><span>04 / CONVERT</span><b>销售反馈回流</b></div>
          </div>
        </section>
      </section>

      <section class="view" id="view-radar" aria-labelledby="radar-title">
        <header class="page-intro">
          <div><span class="eyebrow">IP topic radar / live signals</span><h1 class="cn-display" id="radar-title">找到今天<br>值得讲的事。</h1></div>
          <p>同时读取 X、TikTok、Reddit、Google News、RSS 与 YouTube。先判断趋势是否真实，再衡量它是否适合你的 IP 和商业目标。</p>
        </header>
        <div class="scan-progress" id="scan-progress"><i></i></div>
        <div class="radar-layout">
          <aside class="panel filter-panel">
            <h2>Radar brief</h2><p>调整市场后重新扫描，题目、语气和 CTA 会一起变化。</p>
            <div class="field"><label for="ip-type">IP 人设</label><select id="ip-type"><option>深圳 AI 硬件创始人</option><option>跨境 SaaS 创始人</option><option>供应链专家</option></select></div>
            <div class="field"><label for="target-market">目标市场</label><select id="target-market"><option>美国</option><option>东南亚</option></select></div>
            <div class="field"><label for="target-platform">内容平台</label><select id="target-platform"><option>TikTok + YouTube</option><option>LinkedIn + X</option><option>YouTube 长视频</option></select></div>
            <div class="field"><label for="business-goal">商业目标</label><select id="business-goal"><option>渠道询盘</option><option>品牌认知</option><option>直接销售</option></select></div>
            <button class="button primary" id="scan-button" type="button">${icon("scan")} 重新扫描</button>
            <div class="connector-list" aria-label="数据源状态">
              <div class="connector"><span>X Posts</span><b>API 就绪</b></div>
              <div class="connector review"><span>TikTok</span><b>演示数据</b></div>
              <div class="connector cache"><span>Reddit</span><b>缓存可用</b></div>
              <div class="connector"><span>Google News</span><b>在线</b></div>
              <div class="connector"><span>RSS</span><b>在线</b></div>
              <div class="connector"><span>YouTube</span><b>在线</b></div>
            </div>
          </aside>
          <div>
            <div class="radar-list-head"><h2>Top signals</h2><span id="radar-timestamp">更新于 10:42 · 1,562 条信号</span></div>
            <div class="topic-list" id="topic-list"></div>
          </div>
          <aside class="panel detail-panel" id="topic-detail"></aside>
        </div>
      </section>

      <section class="view" id="view-studio" aria-labelledby="studio-title">
        <header class="page-intro">
          <div><span class="eyebrow">Content studio / localized by design</span><h1 class="cn-display" id="studio-title">一条信号，<br>多种表达。</h1></div>
          <p>先保留事实和观点，再根据平台节奏、目标市场和语言习惯重写，不做机械翻译。</p>
        </header>
        <div class="studio-layout">
          <section class="panel studio-canvas">
            <div class="studio-toolbar">
              <div class="tab-row" role="tablist" aria-label="内容格式">
                <button class="tab-button active" type="button" data-content-tab="short"><span>60 秒视频</span><small>TikTok / Shorts</small></button>
                <button class="tab-button" type="button" data-content-tab="x"><span>X / Twitter</span><small>推文 / 观点串</small></button>
                <button class="tab-button" type="button" data-content-tab="linkedin"><span>LinkedIn</span><small>创始人长帖</small></button>
                <button class="tab-button" type="button" data-content-tab="youtube"><span>YouTube</span><small>长视频脚本</small></button>
              </div>
              <span class="status-chip"><i class="status-dot"></i>事实已核验</span>
            </div>
            <article class="content-sheet" id="content-sheet"></article>
          </section>
          <aside>
            <article class="preview-card">
              <div class="mini-mesh"></div>
              <div class="preview-copy"><span>Cover direction / 封面方向 · 01</span><h3 id="preview-title">AI that stops without Wi-Fi isn't really on-device.</h3></div>
            </article>
            <section class="panel repurpose-panel">
              <h3>Long video → short clips <small>长视频拆短片</small></h3>
              <p>输入自有或已授权的 YouTube 视频，提取字幕并推荐可二创片段。</p>
              <div class="url-row"><input class="url-input" id="video-url" value="https://youtube.com/watch?v=sea-space-demo" aria-label="YouTube 视频地址"><button class="button primary small" id="video-analyze" type="button">分析</button></div>
              <div class="clip-results" id="clip-results">
                <div class="clip-item"><span class="clip-time">02:14</span><div><b>离线能力不是备用方案</b><span>44 秒 · 信息密度 92</span></div><button class="text-button" type="button">预览</button></div>
                <div class="clip-item"><span class="clip-time">11:37</span><div><b>云端成本如何影响订阅</b><span>38 秒 · 冲突强度 87</span></div><button class="text-button" type="button">预览</button></div>
                <div class="clip-item"><span class="clip-time">34:08</span><div><b>产品页从参数转向场景</b><span>51 秒 · 商业意图 84</span></div><button class="text-button" type="button">预览</button></div>
              </div>
            </section>
          </aside>
        </div>
      </section>

      <section class="view" id="view-sales" aria-labelledby="sales-title">
        <header class="page-intro">
          <div><span class="eyebrow">Sales agent / content-to-revenue loop</span><h1 class="cn-display" id="sales-title">把内容询盘，<br>推进到下一步。</h1></div>
          <p>默认采用人工确认模式：Agent 从内容 CTA、网站表单、Email、WhatsApp 或社交私信收集询盘，自动整理和生成回复，但不会擅自联系客户。</p>
        </header>
        <section class="sales-mission panel" aria-labelledby="sales-mission-title">
          <div class="sales-mission-copy">
            <span class="eyebrow">What it solves / 它解决什么</span>
            <h2 id="sales-mission-title">客户怎么进来，<br>Agent 做什么，人在哪里确认。</h2>
            <p>Sea Space 把客户入口、来源内容、客户问题和销售结果放在同一条记录里。它帮助人判断和准备，不替人承诺价格、发送消息或预约会议。</p>
            <div class="sales-mode-banner"><span>默认权限</span><b>不会自动联系客户</b><small>所有外发消息、报价和会议邀请，都需要销售人员确认。</small></div>
          </div>
          <ol class="sales-loop" aria-label="销售 Agent 工作流程">
            <li><span>01</span><div><b>客户从哪里进来</b><small>官网 CTA 表单、Email、WhatsApp、LinkedIn / X 私信</small></div></li>
            <li><span>02</span><div><b>Agent 自动做什么</b><small>收集信息、关联来源内容、判断意向、生成回复与跟进建议</small></div></li>
            <li><span>03</span><div><b>销售人员确认什么</b><small>审核回复、选择资料、决定是否发送、报价或预约会议</small></div></li>
            <li><span>04</span><div><b>系统自动反馈什么</b><small>记录已回复、已约会、培育或无效，并回写内容 ID</small></div></li>
          </ol>
        </section>
        <div class="sales-grid">
          <section class="panel">
            <div class="sales-queue-head"><div><span class="eyebrow">Priority inbox / 优先队列</span><h2>今天先处理谁</h2></div><p>Agent 按明确需求、采购动作和市场匹配度排序，销售只需确认关键判断。</p></div>
            <div class="pipeline-summary">
              <div><span>内容询盘</span><b>27</b><small>本周 +6</small></div><div><span>高意向</span><b>8</b><small>需要人工确认</small></div><div><span>已约会议</span><b id="meeting-count">5</b><small>由内容归因</small></div><div><span>预测管道</span><b>$84k</b><small>加权金额</small></div>
            </div>
            <div class="table-scroll"><table class="lead-table"><thead><tr><th>联系人</th><th>市场</th><th>来源内容</th><th>Agent 判断</th></tr></thead><tbody id="lead-rows"></tbody></table></div>
          </section>
          <aside class="panel sales-agent" id="sales-agent"></aside>
        </div>
      </section>

      <section class="view" id="view-assets" aria-labelledby="assets-title">
        <header class="page-intro">
          <div><span class="eyebrow">Brand memory / one voice everywhere</span><h1 class="cn-display" id="assets-title">让 Sea Space<br>真正像你。</h1></div>
          <p>IP 人设、产品事实、客户案例和各市场表达规范共同构成长期品牌记忆。</p>
        </header>
        <div class="asset-grid">
          <article class="asset-card hero-asset"><span class="eyebrow">IP profile / active</span><h2>Kevin · AI hardware founder</h2><p>务实、直接、以产品决策和供应链细节建立可信度。避免宏大叙事，优先给出可验证的判断过程。</p><div class="asset-list"><div class="asset-line"><span>核心身份</span><b>深圳硬件创业者</b></div><div class="asset-line"><span>主要受众</span><b>海外渠道商 / 创业者</b></div><div class="asset-line"><span>表达风格</span><b>具体、克制、有立场</b></div><div class="asset-line"><span>禁用表达</span><b>全球领先 / 颠覆行业</b></div></div><button class="button acid small" type="button" data-toast="IP 人设编辑将在下一版本开放">编辑 IP 人设</button></article>
          <article class="panel asset-card"><h2>产品知识</h2><p>Agent 生成前必须引用的产品事实。</p><div class="asset-list"><div class="asset-line"><span>产品规格</span><b>18 条</b></div><div class="asset-line"><span>合规与认证</span><b>7 份</b></div><div class="asset-line"><span>常见问题</span><b>24 条</b></div></div></article>
          <article class="panel asset-card"><h2>案例证据</h2><p>允许公开引用的客户结果和采访片段。</p><div class="asset-list"><div class="asset-line"><span>已授权案例</span><b>9</b></div><div class="asset-line"><span>视频片段</span><b>14</b></div><div class="asset-line"><span>待复核</span><b>3</b></div></div></article>
          <article class="panel asset-card"><h2>市场语气</h2><p>不是逐字翻译，而是按当地决策习惯重写。</p><div class="asset-list"><div class="asset-line"><span>美国</span><b>直接 / 证据优先</b></div><div class="asset-line"><span>东南亚</span><b>场景 / 伙伴关系</b></div></div></article>
          <article class="panel asset-card"><h2>视觉素材</h2><p>封面、产品图、创始人素材和品牌模板。</p><div class="asset-list"><div class="asset-line"><span>可用资产</span><b>42</b></div><div class="asset-line"><span>本周新增</span><b>6</b></div></div></article>
        </div>
      </section>

      <section class="view" id="view-database" aria-labelledby="db-title">
        <header class="page-intro">
          <div><span class="eyebrow">Database maintenance / system health</span><h1 class="cn-display" id="db-title">数据清楚，<br>Agent 才可靠。</h1></div>
          <p>集中查看数据源、采集任务、内容资产、客户归因和维护操作。危险操作先预览，再确认。</p>
        </header>
        <section class="db-overview" aria-label="数据库状态">
          <article class="db-stat"><span>主库状态</span><b>Healthy</b></article><article class="db-stat"><span>内容信号</span><b>18,492</b></article><article class="db-stat"><span>归因覆盖率</span><b>81.6%</b></article><article class="db-stat"><span>待处理任务</span><b>3</b></article>
        </section>
        <div class="db-layout">
          <section class="panel">
            <div class="db-panel-head"><h2>Data connectors</h2><button class="button subtle small" type="button" data-toast="连接状态已刷新">刷新状态</button></div>
            <div class="table-scroll"><table class="db-table"><thead><tr><th>数据源</th><th>状态</th><th>最近同步</th><th>本次记录</th></tr></thead><tbody><tr><td><code>x_recent_posts</code></td><td><span class="health">API 就绪</span></td><td>3 分钟前</td><td>248</td></tr><tr><td><code>tiktok_video_signal</code></td><td><span class="health review">演示数据</span></td><td>12 分钟前</td><td>96</td></tr><tr><td><code>google_news</code></td><td><span class="health">在线</span></td><td>2 分钟前</td><td>324</td></tr><tr><td><code>rss_industry</code></td><td><span class="health">在线</span></td><td>8 分钟前</td><td>186</td></tr><tr><td><code>youtube_transcript</code></td><td><span class="health">在线</span></td><td>17 分钟前</td><td>42</td></tr><tr><td><code>reddit_signal</code></td><td><span class="health warning">缓存模式</span></td><td>46 分钟前</td><td>128</td></tr></tbody></table></div>
            <div class="db-panel-head"><h2>Core tables</h2><span class="status-chip">schema v0.4.2</span></div>
            <div class="table-scroll"><table class="db-table"><thead><tr><th>表</th><th>记录数</th><th>最近写入</th><th>状态</th></tr></thead><tbody><tr><td><code>content_signals</code></td><td>18,492</td><td>刚刚</td><td><span class="health">正常</span></td></tr><tr><td><code>topic_candidates</code></td><td>386</td><td>4 分钟前</td><td><span class="health">正常</span></td></tr><tr><td><code>content_assets</code></td><td>142</td><td>21 分钟前</td><td><span class="health">正常</span></td></tr><tr><td><code>lead_attributions</code></td><td>97</td><td>6 分钟前</td><td><span class="health">正常</span></td></tr></tbody></table></div>
          </section>
          <aside class="maintenance-stack">
            <article class="maintenance-action"><h3>导出 Demo 数据</h3><p>生成内容、信号、询盘和归因记录的 JSON 快照。</p><button class="button primary small" type="button" data-maintenance="export">开始导出</button></article>
            <article class="maintenance-action"><h3>清理重复信号</h3><p>检测到 47 条可能重复记录。执行前会生成清理预览。</p><button class="button subtle small" type="button" data-maintenance="dedupe">预览清理</button></article>
            <article class="maintenance-action"><h3>重建爆题索引</h3><p>重新计算关键词、市场和 IP 匹配索引，不影响原始证据。</p><button class="button subtle small" type="button" data-maintenance="reindex">开始重建</button></article>
            <article class="maintenance-action"><h3>数据库备份</h3><p>最近备份：今天 09:10 · 28.4 MB。</p><button class="button subtle small" type="button" data-maintenance="backup">创建备份</button></article>
          </aside>
        </div>
      </section>
    </main>

    <aside class="agent-dock collapsed" id="agent-dock" aria-label="Sea Space Agent">
      <div class="agent-dock-head" id="agent-dock-head"><div class="agent-identity"><i class="agent-dot"></i><div><b>Sea Space Agent</b><span>Listening across 6 sources</span></div></div><button class="dock-toggle" type="button" aria-label="展开 Agent">⌃</button></div>
      <div class="agent-dock-body"><p class="agent-suggestion" id="agent-suggestion">你可以问：今天最值得做哪条内容？为什么？</p><div class="agent-input-row"><input class="agent-input" id="agent-input" placeholder="问 Sea Space…"><button class="agent-send" id="agent-send" type="button" aria-label="发送">${icon("send")}</button></div></div>
    </aside>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
  </div>
`;

const $ = <T extends Element>(selector: string) => document.querySelector<T>(selector);
const $$ = <T extends Element>(selector: string) => [...document.querySelectorAll<T>(selector)];

function route(view: ViewId) {
  currentView = view;
  $$(".view").forEach((item) => item.classList.toggle("active", item.id === `view-${view}`));
  $$(".nav-button").forEach((item) => item.classList.toggle("active", item.getAttribute("data-view") === view));
  $("#agent-dock")?.classList.toggle("context-hidden", view === "sales");
  window.scrollTo({ top: 0, behavior: "smooth" });
  const hints: Record<ViewId, string> = {
    home: "你可以问：今天最值得做哪条内容？为什么？",
    radar: `正在查看${currentMarket}市场。可以让我解释某个爆题的评分。`,
    studio: "我可以把当前内容改成更像创始人口吻，或者翻译成本地化版本。",
    sales: "我已经继承内容来源，可以按询盘意向生成下一步动作。",
    assets: "补充产品事实后，我会在所有内容里保持同一套表达。",
    database: "我可以解释异常任务，但维护操作仍需要你确认。"
  };
  const suggestion = $("#agent-suggestion");
  if (suggestion) suggestion.textContent = hints[view];
}

function toast(message: string) {
  const node = $("#toast");
  if (!node) return;
  node.textContent = message;
  node.classList.add("show");
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => node.classList.remove("show"), 2200);
}

function renderTopics() {
  const list = $("#topic-list");
  if (!list) return;
  list.innerHTML = currentTopics.map((topic, index) => `
    <button class="topic-card${topic.id === selectedTopic.id ? " active" : ""}" type="button" data-topic-id="${topic.id}">
      <span class="topic-rank">0${index + 1}</span>
      <span class="topic-main"><h3>${topic.title}</h3><span class="topic-meta"><span>${topic.growth} 增长</span><span>${topic.intent}</span><span>${topic.sources.length} 类证据</span></span></span>
      <span class="topic-score"><b>${topic.score}</b><small>HIGH POTENTIAL</small></span>
    </button>
  `).join("");
  $$<HTMLButtonElement>("[data-topic-id]").forEach((button) => button.addEventListener("click", () => {
    selectedTopic = currentTopics.find((topic) => topic.id === button.dataset.topicId) || currentTopics[0];
    renderTopics();
    renderTopicDetail();
  }));
}

function renderTopicDetail() {
  const detail = $("#topic-detail");
  if (!detail) return;
  detail.innerHTML = `
    <div class="detail-panel-inner">
      <h2>Why this, why now</h2>
      <div class="detail-score"><b>${selectedTopic.score}</b><span>${selectedTopic.growth} signal velocity<br>${selectedTopic.sources.length} source groups</span></div>
      <div class="detail-section"><span>判断</span><p>${selectedTopic.why}</p></div>
      <div class="detail-section"><span>你的独特角度</span><p>${selectedTopic.angle}</p></div>
      <div class="detail-section"><span>3-second hooks</span><div class="hook-list">${selectedTopic.hooks.map((hook) => `<div class="hook-item">${hook}</div>`).join("")}</div></div>
      <div class="detail-section"><span>证据</span><div class="evidence-row">${selectedTopic.sources.map((source) => `<span class="evidence-tag">${source}</span>`).join("")}</div></div>
      <div class="detail-section"><span>风险</span><p>${selectedTopic.risk}</p></div>
      <button class="button acid" id="generate-topic" type="button">用这个爆题生成内容 ${icon("arrow")}</button>
    </div>
  `;
  $("#generate-topic")?.addEventListener("click", () => {
    renderContent("short");
    route("studio");
    toast("已把爆题和证据交给内容工作室");
  });
}

type ContentKind = "short" | "x" | "linkedin" | "youtube";

type ContentBlock = {
  label: string;
  labelZh: string;
  copy: string;
  translation?: string;
};

type ContentOutput = {
  kicker: string;
  kickerZh: string;
  title: string;
  titleZh?: string;
  blocks: ContentBlock[];
};

function renderContent(kind: ContentKind) {
  const sheet = $<HTMLElement>("#content-sheet");
  const preview = $("#preview-title");
  if (!sheet || !preview) return;
  const topicContext = `中文要点：${selectedTopic.title}`;
  const content: ContentOutput = ({
    short: {
      kicker: "60-second founder video / US TikTok",
      kickerZh: "60 秒创始人短视频 · 美国 TikTok",
      title: selectedTopic.hooks[0],
      titleZh: topicContext,
      blocks: [
        { label: "00–03s / Hook", labelZh: "钩子", copy: selectedTopic.hooks[0], translation: topicContext },
        { label: "03–15s / Tension", labelZh: "制造冲突", copy: "Most AI devices look powerful in a demo. But the moment the connection drops, the feature your customer paid for disappears.", translation: "多数 AI 设备在演示里很强，但网络一断，客户付费购买的核心能力也随之消失。" },
        { label: "15–38s / Proof", labelZh: "给出证据", copy: "We compared the same workflow in the cloud and on-device: response time, recurring cost and what data leaves the room. The trade-off is more practical than the spec sheet suggests.", translation: "把同一流程放到云端和设备端，对比响应速度、持续成本和数据去向，真实取舍比参数表更实际。" },
        { label: "38–53s / Insight", labelZh: "核心观点", copy: selectedTopic.angle },
        { label: "53–60s / CTA", labelZh: "行动引导", copy: "If you are evaluating AI hardware for your market, comment ‘EDGE’ and I’ll send the decision checklist we use with distributors.", translation: "如果你正在为本地市场评估 AI 硬件，评论 EDGE，领取我们的渠道商决策清单。" }
      ]
    },
    x: {
      kicker: "6-post X thread / founder point of view",
      kickerZh: "6 条 X 观点串 · 创始人判断",
      title: "What AI hardware buyers actually pay for.",
      titleZh: "AI 硬件买家真正愿意为什么付费？",
      blocks: [
        { label: "POST 01 / Hook", labelZh: "首条钩子", copy: "AI subscriptions are not the problem. Invisible value is.", translation: "AI 订阅本身不是问题，看不见持续价值才是。" },
        { label: "POST 02 / Objection", labelZh: "用户异议", copy: "Buyers do not reject recurring fees. They reject paying every month for a feature they cannot feel, measure or explain.", translation: "用户并不排斥持续付费，他们排斥的是每月为一种感受不到、量化不了、也说不清的功能买单。" },
        { label: "POST 03 / Evidence", labelZh: "信号证据", copy: `We found the same concern across ${selectedTopic.sources.join(", ")}. One signal is noise. Repetition across platforms is a message worth testing.`, translation: "同一个担忧反复出现在多个平台。单条讨论可能是噪音，跨平台重复出现就值得验证。" },
        { label: "POST 04 / Breakdown", labelZh: "成本拆解", copy: "Show the full equation: hardware price + cloud inference + storage + support. Then mark which value improves every month.", translation: "把完整账单摊开：硬件价格、云端推理、存储和售后，再标出哪些价值会逐月提升。" },
        { label: "POST 05 / Point of view", labelZh: "创始人观点", copy: selectedTopic.angle },
        { label: "POST 06 / CTA", labelZh: "行动引导", copy: "Reply ‘EDGE’ and I’ll send the three-column market-entry checklist. Which country should we analyze next?", translation: "回复 EDGE，领取三栏式市场进入清单。你希望下一期分析哪个国家？" }
      ]
    },
    linkedin: {
      kicker: "Founder post / LinkedIn",
      kickerZh: "LinkedIn 创始人长帖",
      title: "The next AI hardware advantage may be what never leaves the device.",
      titleZh: "下一代 AI 硬件的优势，可能正是那些从不离开设备的数据。",
      blocks: [
        { label: "Opening", labelZh: "开场", copy: "For the last two years, AI hardware pitches started with model size. Our customer conversations start somewhere else: what still works when connectivity, cost or privacy becomes a constraint?", translation: "过去两年，AI 硬件总从模型大小讲起；而客户真正关心的是，当网络、成本或隐私成为限制时，还有什么能力可以继续工作。" },
        { label: "Point of view", labelZh: "核心观点", copy: selectedTopic.angle },
        { label: "Evidence", labelZh: "信号证据", copy: `This week we saw the same question across ${selectedTopic.sources.join(", ")}. The signal is not proof by itself—but it is a reason to test the message now.`, translation: "本周，同一个问题在多个平台重复出现。它还不是结论，但足以让我们现在就验证这套表达。" },
        { label: "CTA", labelZh: "行动引导", copy: "For teams building or distributing AI devices: which capability must stay on-device in your market?", translation: "对于正在开发或分销 AI 设备的团队：在你的市场，哪项能力必须留在设备端？" }
      ]
    },
    youtube: {
      kicker: "8-minute YouTube structure / founder deep dive",
      kickerZh: "8 分钟 YouTube 结构 · 创始人深度讲解",
      title: selectedTopic.title,
      blocks: [
        { label: "00:00 / Cold open", labelZh: "冷开场", copy: selectedTopic.hooks[1], translation: topicContext },
        { label: "00:25 / The market signal", labelZh: "市场信号", copy: selectedTopic.why },
        { label: "02:10 / Cost breakdown", labelZh: "成本拆解", copy: "Compare cloud inference, device BOM and long-term service cost with a simple three-column decision model.", translation: "用一个三栏决策模型，对比云端推理、设备 BOM 和长期服务成本。" },
        { label: "04:20 / Product decision", labelZh: "产品决策", copy: selectedTopic.angle },
        { label: "06:40 / Who this is for", labelZh: "适合谁", copy: "Define the customers and channel partners who gain the most from this trade-off.", translation: "明确哪些客户和渠道伙伴能从这项取舍中获得最大价值。" },
        { label: "07:35 / CTA", labelZh: "行动引导", copy: "Download the market-entry checklist and tell us which country we should analyze next.", translation: "下载市场进入清单，并告诉我们下一期应该分析哪个国家。" }
      ]
    }
  } satisfies Record<ContentKind, ContentOutput>)[kind];
  sheet.innerHTML = `<div class="content-kicker"><span class="kicker">${content.kicker}</span><small>${content.kickerZh}</small></div><h2>${content.title}</h2>${content.titleZh ? `<p class="title-translation">${content.titleZh}</p>` : ""}${content.blocks.map((block) => `<div class="script-block"><div class="script-label"><span>${block.label}</span><small>${block.labelZh}</small></div><div class="script-copy"><p>${block.copy}</p>${block.translation ? `<small>${block.translation}</small>` : ""}</div></div>`).join("")}<div class="script-actions"><button class="button primary" id="copy-content" type="button">${icon("copy")} 复制内容</button><button class="button subtle" type="button" data-toast="已生成中文、英文和印尼语版本">生成多语言版本</button><button class="text-button" type="button" data-route="sales">模拟内容询盘</button></div>`;
  preview.textContent = content.title;
  $("#copy-content")?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(sheet.innerText); toast("内容已复制到剪贴板"); }
    catch { toast("浏览器未授予剪贴板权限"); }
  });
  bindDynamicControls();
}

function renderLeads() {
  const rows = $("#lead-rows");
  if (!rows) return;
  rows.innerHTML = leads.map((lead) => `<tr class="${lead.id === selectedLead.id ? "active" : ""}" data-lead-id="${lead.id}"><td class="lead-name"><b>${lead.name}</b><span>${lead.company}</span></td><td>${lead.market}</td><td><span class="lead-source">${lead.source}</span><small class="lead-channel">${lead.channel}</small></td><td><span class="lead-score">${lead.score}/100</span><small class="lead-stage">${lead.stage}</small></td></tr>`).join("");
  $$<HTMLTableRowElement>("[data-lead-id]").forEach((row) => row.addEventListener("click", () => {
    selectedLead = leads.find((lead) => lead.id === row.dataset.leadId) || leads[0];
    renderLeads();
    renderSalesAgent();
  }));
}

function renderSalesAgent() {
  const agent = $("#sales-agent");
  if (!agent) return;
  const feedback = leadFeedback.get(selectedLead.id);
  const feedbackLabels = { meeting: "已约会议", nurture: "继续培育", invalid: "无效线索" } as const;
  const followupCreated = scheduledFollowups.has(selectedLead.id);
  const messageApproved = approvedMessages.has(selectedLead.id);
  agent.innerHTML = `
    <div class="sales-agent-head">
      <div class="agent-verdict"><span>Agent 已完成初筛</span><b>${selectedLead.score}<small>/100</small></b></div>
      <h2>${selectedLead.name}</h2>
      <p>${selectedLead.company} · ${selectedLead.market} · ${selectedLead.channel}</p>
    </div>
    <div class="sales-agent-body">
      <section class="agent-work-section">
        <div class="agent-section-label"><span>01</span><div><b>判断结论</b><small>为什么值得跟进</small></div></div>
        <h3>${selectedLead.intent}</h3>
        <p>${selectedLead.need}</p>
        <div class="signal-evidence">${selectedLead.evidence.map((item) => `<span>${icon("check")} ${item}</span>`).join("")}</div>
        <div class="agent-caution"><b>当前阻塞点</b><span>${selectedLead.blocker}</span></div>
      </section>
      <section class="agent-work-section">
        <div class="agent-section-label"><span>02</span><div><b>推荐推进路径</b><small>销售确认后执行</small></div></div>
        <ol class="next-action-list">${selectedLead.actions.map((action, index) => `<li><span>${index + 1}</span><p>${action}</p></li>`).join("")}</ol>
        <button class="button ${followupCreated ? "subtle" : "acid"} small followup-button" id="create-followup" type="button" ${followupCreated ? "disabled" : ""}>${followupCreated ? `${icon("check")} 已创建 · 明天 10:00` : `${icon("plus")} 创建跟进任务`}</button>
      </section>
      <section class="agent-work-section">
        <div class="agent-section-label"><span>03</span><div><b>可发送回复</b><small>结合来源内容与客户问题</small></div></div>
        <div class="connection-trace" aria-label="客户连接流程"><span>${selectedLead.channel}</span><i>→</i><span>Agent 整理</span><i>→</i><strong>人工确认发送</strong></div>
        <div class="reply-box" id="reply-box">${selectedLead.reply}</div>
        <div class="message-approval-note"><b>不会自动外发</b><span>当前是 Demo 模式；销售审核后，可复制回复或加入待发送队列。</span></div>
        <div class="sales-agent-actions"><button class="button primary small" id="approve-message" type="button" ${messageApproved ? "disabled" : ""}>${messageApproved ? `${icon("check")} 已审核 · 等待人工发送` : `${icon("check")} 审核并加入待发送`}</button><button class="text-button" id="copy-reply" type="button">${icon("copy")} 复制回复</button><button class="text-button" type="button" data-toast="已改写为更简短的 WhatsApp 版本">改成 WhatsApp</button></div>
      </section>
      <section class="agent-work-section feedback-section">
        <div class="agent-section-label"><span>04</span><div><b>反馈给内容雷达</b><small>告诉系统什么内容带来真实商机</small></div></div>
        <p>销售结果会回写到「${selectedLead.source}」，用于调整该选题的商业意图分，而不只看播放和互动。</p>
        <div class="feedback-actions" role="group" aria-label="记录销售结果">
          <button class="${feedback === "meeting" ? "active" : ""}" type="button" data-sales-feedback="meeting">已约会议</button>
          <button class="${feedback === "nurture" ? "active" : ""}" type="button" data-sales-feedback="nurture">继续培育</button>
          <button class="${feedback === "invalid" ? "active" : ""}" type="button" data-sales-feedback="invalid">无效线索</button>
        </div>
        <div class="feedback-state ${feedback ? "recorded" : ""}"><i></i><span>${feedback ? `已回流：${feedbackLabels[feedback]}，爆题商业价值将重新计算` : "等待销售结果，暂不改变爆题评分"}</span></div>
      </section>
    </div>`;
  $("#copy-reply")?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(selectedLead.reply); toast("英文回复已复制"); }
    catch { toast("浏览器未授予剪贴板权限"); }
  });
  $("#approve-message")?.addEventListener("click", () => {
    approvedMessages.add(selectedLead.id);
    renderSalesAgent();
    toast("回复已审核，等待销售人员发送");
  });
  $("#create-followup")?.addEventListener("click", () => {
    scheduledFollowups.add(selectedLead.id);
    renderSalesAgent();
    toast("跟进任务已创建：明天 10:00");
  });
  $$<HTMLButtonElement>("[data-sales-feedback]").forEach((button) => button.addEventListener("click", () => {
    const value = button.dataset.salesFeedback as "meeting" | "nurture" | "invalid";
    leadFeedback.set(selectedLead.id, value);
    renderSalesAgent();
    const meetingCount = $("#meeting-count");
    if (meetingCount) meetingCount.textContent = String(5 + [...leadFeedback.values()].filter((item) => item === "meeting").length);
    toast(`销售结果已回流：${feedbackLabels[value]}`);
  }));
  bindDynamicControls();
}

function bindDynamicControls() {
  $$<HTMLElement>("[data-route]").forEach((node) => {
    if (node.dataset.bound === "true") return;
    node.dataset.bound = "true";
    node.addEventListener("click", () => route((node.dataset.route || "home") as ViewId));
  });
  $$<HTMLElement>("[data-toast]").forEach((node) => {
    if (node.dataset.bound === "true") return;
    node.dataset.bound = "true";
    node.addEventListener("click", () => toast(node.dataset.toast || "已完成"));
  });
}

$$<HTMLButtonElement>(".nav-button").forEach((button) => button.addEventListener("click", () => route((button.dataset.view || "home") as ViewId)));
bindDynamicControls();
renderTopics();
renderTopicDetail();
renderContent("short");
renderLeads();
renderSalesAgent();

$("#scan-button")?.addEventListener("click", () => {
  const marketSelect = $("#target-market") as HTMLSelectElement | null;
  const button = $("#scan-button") as HTMLButtonElement | null;
  const progress = $("#scan-progress");
  if (!marketSelect || !button || !progress) return;
  currentMarket = marketSelect.value;
  button.disabled = true;
  button.innerHTML = `${icon("scan")} 正在读取海外信号`;
  progress.classList.add("active");
  $$(".topic-card").forEach((card) => card.classList.add("skeleton"));
  if (scanTimer) window.clearTimeout(scanTimer);
  scanTimer = window.setTimeout(() => {
    currentTopics = topicsByMarket[currentMarket] || topicsByMarket["美国"];
    selectedTopic = currentTopics[0];
    renderTopics();
    renderTopicDetail();
    progress.classList.remove("active");
    button.disabled = false;
    button.innerHTML = `${icon("scan")} 重新扫描`;
    const timestamp = $("#radar-timestamp");
    if (timestamp) timestamp.textContent = `刚刚更新 · ${currentMarket === "美国" ? "1,562" : "1,218"} 条信号`;
    toast(`已完成${currentMarket}市场扫描，发现 ${currentTopics.length} 个高潜爆题`);
  }, 1250);
});

$$<HTMLButtonElement>("[data-content-tab]").forEach((button) => button.addEventListener("click", () => {
  $$<HTMLButtonElement>("[data-content-tab]").forEach((item) => item.classList.toggle("active", item === button));
  renderContent((button.dataset.contentTab || "short") as ContentKind);
}));

$("#video-analyze")?.addEventListener("click", () => {
  const button = $("#video-analyze") as HTMLButtonElement | null;
  const input = $("#video-url") as HTMLInputElement | null;
  const results = $("#clip-results");
  if (!button || !input || !results) return;
  if (!input.value.trim().startsWith("http")) {
    toast("请输入有效的视频地址");
    input.focus();
    return;
  }
  button.disabled = true;
  button.textContent = "提取字幕…";
  results.classList.remove("active");
  window.setTimeout(() => {
    button.disabled = false;
    button.textContent = "重新分析";
    results.classList.add("active");
    toast("字幕分析完成，找到 3 个高潜片段");
  }, 1350);
});

const maintenanceConfirm = new Map<string, number>();
$$<HTMLButtonElement>("[data-maintenance]").forEach((button) => button.addEventListener("click", () => {
  const action = button.dataset.maintenance || "action";
  const destructive = action === "dedupe";
  if (destructive && !maintenanceConfirm.has(action)) {
    button.textContent = "确认生成清理预览";
    maintenanceConfirm.set(action, window.setTimeout(() => {
      maintenanceConfirm.delete(action);
      button.textContent = "预览清理";
    }, 4000));
    toast("这是维护操作，请再次点击确认");
    return;
  }
  const pending = maintenanceConfirm.get(action);
  if (pending) window.clearTimeout(pending);
  maintenanceConfirm.delete(action);
  const labels: Record<string, string> = { export: "Demo 数据快照已生成", dedupe: "已生成预览：47 条重复信号，尚未删除", reindex: "爆题索引已重建", backup: "数据库备份已创建" };
  const original = button.textContent || "执行";
  button.disabled = true;
  button.textContent = "处理中…";
  window.setTimeout(() => {
    button.disabled = false;
    button.innerHTML = `${icon("check")} 已完成`;
    toast(labels[action] || "维护任务已完成");
    window.setTimeout(() => { button.textContent = original.includes("确认") ? "预览清理" : original; }, 1600);
  }, 850);
}));

const dock = $("#agent-dock");
const dockHead = $("#agent-dock-head");
dockHead?.addEventListener("click", (event) => {
  if ((event.target as HTMLElement).closest("input")) return;
  dock?.classList.toggle("collapsed");
  const toggle = dock?.querySelector<HTMLButtonElement>(".dock-toggle");
  if (toggle) toggle.textContent = dock?.classList.contains("collapsed") ? "⌃" : "⌄";
});

function sendAgentMessage() {
  const input = $("#agent-input") as HTMLInputElement | null;
  const suggestion = $("#agent-suggestion");
  if (!input || !suggestion || !input.value.trim()) return;
  const query = input.value.trim();
  input.value = "";
  suggestion.textContent = "正在结合当前页面、IP 人设和数据证据生成回答…";
  window.setTimeout(() => {
    const answers: Record<ViewId, string> = {
      home: "今天优先做‘本地 AI’。它同时具备讨论增速、IP 专业匹配和渠道询盘潜力，建议先发 60 秒创始人视频。",
      radar: `当前选题得分 ${selectedTopic.score}。优势来自跨平台共振和明确的信息差；发布时需要注意：${selectedTopic.risk}`,
      studio: "建议保留第一句英文 Hook，把中段的产品参数缩短，增加一个真实决策细节，可信度会更高。",
      sales: `${selectedLead.name} 的关键不是立即报价，而是先确认渠道覆盖和首年采购量，再发送匹配的资料包。`,
      assets: "目前 IP 人设已经足够生成 Demo。下一步最有价值的是补充 3 个可公开的失败决策案例。",
      database: "主库与六类信号源已经进入同一套任务监控。X 等待正式 Bearer Token，TikTok 当前使用演示数据并保留官方授权接入口。"
    };
    suggestion.textContent = answers[currentView];
    toast(`Sea Space 已回答：“${query.slice(0, 18)}${query.length > 18 ? "…" : ""}”`);
  }, 750);
}

$("#agent-send")?.addEventListener("click", sendAgentMessage);
$("#agent-input")?.addEventListener("keydown", (event) => {
  if ((event as KeyboardEvent).key === "Enter") sendAgentMessage();
});

window.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    dock?.classList.remove("collapsed");
    const toggle = dock?.querySelector<HTMLButtonElement>(".dock-toggle");
    if (toggle) toggle.textContent = "⌄";
    ($("#agent-input") as HTMLInputElement | null)?.focus();
  }
});
