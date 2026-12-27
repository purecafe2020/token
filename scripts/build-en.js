// 生成英文站 en/index.html：复用同一套模板与数据，替换静态文案
const fs = require("fs");
let h = fs.readFileSync("index.html", "utf8");

const P = [
  ['<a class="top-nav" href="/guides/">指南</a>', '<a class="top-nav" href="/guides/">Guides</a>'],
  ['content="https://token.879879.xyz/og-image.png"', 'content="https://token.879879.xyz/og-image-en.png"'],
  ['<html lang="zh-CN">', '<html lang="en">'],
  ['<title>Token 日报 · 免费 AI 额度与优惠每日更新</title>',
   '<title>Token Daily - Free AI Credits and API Deals, Updated Daily</title>'],
  ['content="每天核实并整理国内外大模型 API 的免费 Token 额度、限时优惠与新用户试用金，标注截止时间、限速与坑点，附可追溯的官方来源。"',
   'content="A daily verified list of free tokens, limited-time offers and trial credits for LLM APIs, with deadlines, rate limits and caveats, each linked to an official source."'],
  ['content="免费API,免费Token,大模型API,AI额度,API优惠,OpenRouter,GLM,千问,Gemini,Groq"',
   'content="free AI API,free LLM API,free tokens,API credits,OpenRouter,GLM,Qwen,Gemini,Groq"'],
  ['content="Token 日报"', 'content="Token Daily"'],
  ['content="Token 日报 · 每日更新的免费 AI 额度与优惠"',
   'content="Token Daily - Free AI credits and API deals, updated daily"'],
  ['content="已核实的最新免费额度与限时优惠，标注截止时间、限速与坑点。"',
   'content="Verified free credits and limited-time deals, with deadlines, rate limits and caveats."'],
  ['content="每日更新的免费大模型 API 额度与优惠"',
   'content="Free LLM API credits and deals, updated daily"'],
  ['content="Token 日报：已核实的免费额度与优惠"',
   'content="Token Daily: verified free credits and deals"'],
  ['<h1>Token 日报</h1>', '<h1>Token Daily</h1>'],
  ['<a class="lang-switch" href="/en/">EN</a>', '<a class="lang-switch" href="/">中文</a>'],
  ['<span class="badge-ver">免费额度 · 限时优惠 · 每日核实</span>',
   '<span class="badge-ver">Free credits · Limited deals · Verified daily</span>'],
  ['国内外大模型 API 的免费 Token、限时优惠与新用户试用金 —— 只收录能对上官方文档的，附带截止时间与坑点。',
   'Free tokens, limited-time offers and trial credits from LLM API providers - every entry verified against an official source, with deadlines and caveats.'],
  ['今日精选 <small>力度最大、最值得现在动手的 3 条</small>',
   'Top picks <small>Biggest value, worth acting on now</small>'],
  ['>全部<', '>All<'],
  ['>限时活动<', '>Limited<'],
  ['>永久免费<', '>Free<'],
  ['>试用金<', '>Trial<'],
  ['>避坑 / 已失效<', '>Avoid<'],
  ['>国内外<', '>Global<'],
  ['>国内<', '>China<'],
  ['>海外<', '>Overseas<'],
  ['>全部用途<', '>All uses<'],
  ['>编码/Agent<', '>Coding/Agent<'],
  ['>通用文本<', '>General text<'],
  ['>多模态<', '>Multimodal<'],
  ['>充值优惠<', '>Top-up deals<'],
  ['placeholder="搜平台 / 模型 / 关键词"', 'placeholder="Search platform / model / keyword"'],
  ['>按截止时间<', '>By deadline<'],
  ['>按力度<', '>By value<'],
  ['>按平台名<', '>By platform<'],
  ['<h4>怎么读这个看板</h4>', '<h4>How to read this board</h4>'],
  ['<li><b>已核实</b>＝关键数字能在官方文档/官方活动页找到；<b>部分核实</b>＝官方入口确实存在，但额度数字来自第三方实测；<b>待核实</b>＝入口真实，数字请自行在控制台确认。</li>',
   '<li><b>Verified</b> = key numbers found in official docs or campaign pages; <b>Partly verified</b> = entry exists but numbers come from third-party checks; <b>Unverified</b> = entry is real, confirm the numbers in the console.</li>'],
  ['<li>侧栏「剩余」按本机时间实时计算，绿色为充裕、红色为 7 天内到期；无固定日期的活动标注「相对期限」。</li>',
   '<li>Days left are calculated live; red means expiring within 7 days. Campaigns without a fixed date show a relative window.</li>'],
  ['<li>免费额度通常限速（RPM/RPD）、限并发，且免费层数据可能被用于模型改进 —— 别拿它跑生产或传客户数据。</li>',
   '<li>Free tiers are rate-limited (RPM/RPD) and may use your data for model improvement - do not run production traffic or send customer data through them.</li>'],
  ['<li>同一条目一旦官方下线，会移入「避坑 / 已失效」，保留旧记录用于分辨过期教程。</li>',
   '<li>Entries removed by the provider move to Avoid, kept so you can recognise outdated tutorials.</li>'],
  ['<div>本页数据由每日检索生成 · 收录标准：可复现的领取入口 + 可追溯的官方来源</div>',
   '<div>Rebuilt from a daily research pass: every entry needs a reproducible claim link and a traceable official source.</div>'],
  ['<div style="margin-top:4px"><a href="/guides/" style="color:#2b6de5">指南</a> · <a href="/about/" style="color:#2b6de5">关于</a> · <a href="/privacy/" style="color:#2b6de5">隐私政策</a> · <a href="/contact/" style="color:#2b6de5">联系</a></div>',
   '<div style="margin-top:4px"><a href="/guides/" style="color:#2b6de5">Guides</a> · <a href="/en/about/" style="color:#2b6de5">About</a> · <a href="/en/privacy/" style="color:#2b6de5">Privacy</a> · <a href="/en/contact/" style="color:#2b6de5">Contact</a></div>'],
  ['<div>额度、价格与活动规则可能随时调整，领取前请以官方控制台为准</div>',
   '<div>Quotas, prices and rules change; always confirm in the provider console before claiming.</div>'],
  ['<div style="margin-top:6px">主站：<a href="https://token.879879.xyz" target="_blank" rel="noopener" style="color:#2b6de5">token.879879.xyz</a> · <a href="/en/" style="color:#2b6de5">English</a></div>',
   '<div style="margin-top:6px">Main site: <a href="https://token.879879.xyz" target="_blank" rel="noopener" style="color:#2b6de5">token.879879.xyz</a> · <a href="/" style="color:#2b6de5">中文</a></div>'],
];

let miss = [];
for (const [a, b] of P) {
  if (!h.includes(a)) { miss.push(a.slice(0, 46)); continue; }
  h = h.split(a).join(b);
}

h = h.split('<link rel="canonical" href="https://token.879879.xyz/">')
     .join('<link rel="canonical" href="https://token.879879.xyz/en/">');
h = h.split('content="https://token.879879.xyz/"')
     .join('content="https://token.879879.xyz/en/"');
h = h.replace(/(<nav class="site-nav">)[\s\S]*?(<\/nav>)/, (m, a, b) => `${a}
      <a href="/credits/">Credits</a><a href="/compute/">Compute</a><a href="/data/">Data</a><a href="/use-cases/">Use cases</a><a href="/deals/">Deals</a>
    ${b}`);
h = h.replace(/<!--FEED:START-->[\s\S]*?<!--FEED:END-->/, () => `<!--FEED:START--><div class="feed-bar"><a href="/feed/">Today's feed →</a><span>GitHub trending / Hugging Face models / linux.do picks, with editor notes</span></div><!--FEED:END-->`);
h = h.replace(/<!--GUIDES:START-->[\s\S]*?<!--GUIDES:END-->/, () => `<!--GUIDES:START-->`);
h = h.split('<div style="margin-top:4px"><a href="/guides/" style="color:#2b6de5">指南</a>').join('<div style="margin-top:4px"><a href="/guides/" style="color:#2b6de5">Guides</a>');

// 用英文数据重建 JSON-LD 与 noscript 文本版，避免英文页混入中文
const dm = h.match(/const DEALS = (\[[\s\S]*?\n\]);/);
const D = eval(dm[1]);
const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const EN = "https://token.879879.xyz/en";
const enUm = h.match(/const UPDATED = "(\d{4}-\d{2}-\d{2})/);
const UPDATED_DATE = enUm ? enUm[1] : new Date().toISOString().slice(0, 10);
const isExp = (d) => {
  if (d.type === "trap") return false;
  const end = d.expiresAt
    ? new Date(d.expiresAt)
    : d.deadline
      ? new Date(d.deadline + "T23:59:59")
      : null;
  return !!end && end < new Date(UPDATED_DATE + "T00:00:00");
};
const orderedD = [...D.filter((d) => !isExp(d)), ...D.filter(isExp)];
const ld = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Token Daily",
  description: "Verified free LLM API credits and limited-time deals",
  url: EN + "/",
  numberOfItems: orderedD.length,
  itemListElement: orderedD.map((d, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: strip(d.en.t),
    url: EN + "/#" + d.id,
    description: strip(d.en.d),
  })),
};
const li = orderedD.map((d) => {
  const tail = isExp(d) ? `Expired (ended ${d.deadline})` : d.en.n;
  return `    <li><a href="${esc(d.link)}">${esc(strip(d.en.t))}</a><br><span>${esc((d.en.p || d.platform) + " | " + d.en.v + " | " + tail)}</span></li>`;
}).join("\n");
const block = `
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<noscript>
<section>
<h2>${orderedD.filter((d) => !isExp(d)).length} free credits and deals, verified daily</h2>
<ul>
${li}
</ul>
<p>This page renders with JavaScript; the list above is the text version.</p>
</section>
</noscript>
`;
h = h.replace(/<!--SEO:START-->[\s\S]*?<!--SEO:END-->/, () => `<!--SEO:START-->${block}<!--SEO:END-->`);

fs.mkdirSync("en", { recursive: true });

// 英文站专用词典：注入到 en/index.html 的渲染层（TAG_EN / LINK_EN），
// dealCard 里 Src()/Tag() 按 LANG 取用；中文站不携带这份词典、零开销。
// 每日新增条目尽量复用下方既有标签词；出现新中文标签时在这里补一行，未收录的标签会保留原文。
const TAG_EN = {
  "需实名":"KYC required", "需注册":"Sign-up required", "每日重置":"Resets daily",
  "OpenAI 兼容":"OpenAI-compatible", "无需绑卡":"No card required", "免绑卡":"No card required",
  "避坑":"Trap", "国内直连":"China direct", "需外币卡":"Foreign card required", "需外卡":"Foreign card required",
  "仅客户端内":"In-app only", "仅客户端":"Desktop app only", "无门槛":"No threshold",
  "按模型计算":"Per-model quota", "限时":"Limited time", "按月重置":"Resets monthly",
  "开源模型":"Open-weight models", "1M 上下文":"1M context", "100 万上下文":"1M context",
  "高热度谣言":"Viral hoax", "多模态":"Multimodal", "已结束":"Ended",
  "需充值":"Top-up required", "需新注册":"New sign-ups only", "积分非 Token":"Credits, not tokens",
  "数据共享":"Data sharing", "需登录":"Login required", "免费期短":"Short free window",
  "限期活动":"Limited window", "需海外账号":"Overseas account required", "需手机号":"Phone number required",
  "IDE 内使用":"In-IDE only", "Agentic Coding":"Agentic Coding", "充值返赠":"Top-up bonus",
  "可叠加档位":"Stackable tiers", "美国站":"US site", "涨价预警":"Price-hike alert",
  "免费档仍在":"Free tier remains", "仅北京地域":"Beijing region only", "不支持 Batch":"No Batch API",
  "1 年有效":"Valid 1 year", "新平台":"New platform", "分品类领取":"Per-category claim",
  "自动发放":"Auto-granted", "可后付费":"Pay-as-you-go", "邀请制":"Invite only",
  "小模型免费":"Small models free", "超低延迟":"Ultra-low latency", "含语音转写":"Speech-to-text included",
  "需 Cloudflare 账号":"Cloudflare account required", "边缘部署":"Edge deployment",
  "含图像/语音":"Image & speech included", "需开发者账号":"Developer account required", "欧洲合规":"EU compliant",
  "含代码模型":"Code models included", "11-16 后不含 Gemini":"No Gemini after Nov 16",
  "可关自动扣费":"Auto-billing switch", "需手机验证":"Phone verification required", "含 GPT 系列":"GPT models included",
  "缓存命中超便宜":"Cheap cache hits", "无免费额度":"No free tier", "过期教程":"Outdated tutorial",
  "已下线":"Discontinued", "替代方案见上":"See alternatives above", "模型下架":"Model delisted",
  "需实时查":"Check live", "政策变更":"Policy change", "别当免费源":"Not a free source",
  "限额缩水":"Quota cut", "需实测":"Needs testing", "线索来源":"Lead source",
  "需拆分核实":"Needs verification", "新手向":"Beginner hub", "限领一次":"One per account",
  "无需充值":"No top-up needed", "含语音/音乐":"Speech & music included", "Agent 平台":"Agent platform",
  "含 MaaS 模型":"MaaS models included", "图像输入":"Image input", "返现上限 $100":"Up to $100 back",
  "$1 一次性":"$1 one-time", "折扣不等于免费":"Discount ≠ free", "加赠上限 $1,000":"Bonus cap $1,000",
  "折扣可叠加":"Stackable discounts", "$15 起始额度":"$15 starting credit", "免费仅两天":"Free 2 days only",
  "长期免费":"Free long-term", "周福利已停发":"Weekly perk ended", "隐私权衡":"Privacy trade-off",
  "盗号诈骗":"Account-theft scam", "需发笔记":"Post required", "7 天有效":"Valid 7 days",
  "仅微调":"Fine-tuning only", "无卡":"No card", "需订阅":"Subscription required",
  "不叠加用量":"No usage stacking", "需同一邮箱":"Same email required", "需新注册或付费":"New or paid users",
  "超额 8 折":"Over-quota 20% off", "输入输出全免费":"Input & output free", "券至 12-31":"Voucher until Dec 31",
  "6 个月过期":"Expires in 6 months", "每账号一份":"One per account", "主账号限领":"Main account only",
  "10 日内核销":"Redeem within 10 days", "限小程序内":"In-Mini-Program only", "6 个月有效":"Valid 6 months",
  "多平台":"Multi-platform", "4M 上下文":"4M context", "无需注册":"No sign-up",
  "翻译专用":"Translation-only", "积分限产品内":"Credits in-product", "专用小模型":"Specialized small models",
  "新户赠额":"New-user credit", "30 天有效":"Valid 30 days", "用尽转扣费":"Pay after quota",
  "多模型聚合":"Multi-model gateway", "兼容编程工具":"Coding-tool compatible", "个人版":"Personal plan",
  "每日限额":"Daily cap", "主打韩英":"Korean & English", "一次性赠额":"One-time credit",
  "限时预览":"Limited preview", "含语音/OCR":"Speech & OCR included", "按周给量":"Weekly grant",
  "仅 Nova API":"Nova API only", "需绑卡":"Card required", "$1 可退":"$1 refundable hold",
  "学生加倍":"Students 2x", "3 个月有效":"Valid 3 months", "长上下文":"Long context",
  "限产品内":"In-product only", "数据策略不一":"Mixed data policies", "大杯 MoE":"Large MoE",
  "与 Conatus 并行":"Alongside Conatus", "实时音视频":"Realtime audio/video", "限免":"Free for now",
  "每日领取":"Daily claim", "gpt-oss":"gpt-oss", "262K 上下文":"262K context",
  "编程向":"Coding-focused", "OCR":"OCR", "256K 上下文":"256K context",
  "窗口短":"Short window", "限一次":"One per account"
};
const LINK_EN = {
  "官方活动页":"Official campaign page", "官方活动说明":"Official campaign notes",
  "官方定价页":"Official pricing page", "官方控制台":"Official console",
  "官方限速文档":"Official rate-limit docs", "官方限速文档（原文）":"Official rate-limit docs (source)",
  "官方限速页":"Official rate-limit page", "官方模型文档":"Official model docs",
  "官方新人额度说明":"Official new-user quota notes", "官方新人额度页":"Official new-user quota page",
  "官方计费文档":"Official billing docs", "官方计费说明":"Official billing notes",
  "官方领取文档":"Official claim docs", "官方领取页":"Official claim page",
  "官方免费额度说明":"Official free-tier notes", "官方站点":"Official site",
  "官方免费模型合集":"Official free model collection", "官方模型广场":"Official model plaza",
  "官方免费计划文档":"Official free-plan docs", "官方免费账号页":"Official free-account page",
  "官方价格页":"Official price page", "官方文档":"Official docs",
  "官方实时免费筛选":"Official live :free filter", "官方定价文档":"Official pricing docs",
  "来源页（线索）":"Source page (lead)", "官方产品页":"Official product page",
  "官方额度说明":"Official quota notes", "ZenMux 官网":"ZenMux official site",
  "MonkeyCode 官网":"MonkeyCode official site", "AutoClaw 官网首页":"AutoClaw homepage",
  "xAI 官方文档":"xAI official docs", "假活动事件报道":"Scam coverage report",
  "官方周福利公告":"Official weekly-perk notice", "Fireworks 官网":"Fireworks official site",
  "官方帮助页":"Official help page", "Qoder 官方活动文档":"Qoder campaign docs",
  "硅基流动官网":"SiliconFlow official site", "电信星辰 MaaS":"Telecom Xingchen MaaS",
  "微信云开发文档":"WeChat CloudBase docs", "OpenRouter 模型页":"OpenRouter model page",
  "SubQ 官网":"SubQ official site", "公开接口地址":"Public API endpoint",
  "官方升级公告":"Official upgrade notice", "ScaleDown 官网":"ScaleDown official site",
  "官方 MaaS 活动页":"Official MaaS campaign page", "京东云官网":"JD Cloud official site",
  "收录来源（爱说，含核实日期）":"Source (AiShuo, dated)", "TRAE 官方文档":"TRAE official docs",
  "Raon 官网与文档":"Raon site & docs", "Inception 官方博客":"Inception blog",
  "Cerebras 官方博客":"Cerebras blog", "云知声官网":"Unisound official site",
  "TokenMost 核验页（12-13）":"TokenMost check (Dec 13)", "TokenMost 核验页（12-14）":"TokenMost check (Dec 14)",
  "TokenMost 核验页（12-17）":"TokenMost check (Dec 17)", "AMD 开发者站（中国）":"AMD developer site (CN)",
  "Zen 官方文档":"Zen official docs", "七牛云控制台":"Qiniu console",
  "爱说核验页（12-18）":"AiShuo check (Dec 18)", "Qoder CN 官方文档":"Qoder CN official docs",
  "CodeRouter 官网":"CodeRouter official site", "面壁开放平台":"ModelBest open platform",
  "LongCat 开放平台":"LongCat open platform", "ZCode 官方 X":"ZCode on X", "IT之家报道":"IT Home report", "星火 SparkAPI 官网":"Spark API site",
  "详情":"Details"
};
h = h.split('const DEALS = [').join(
  'const TAG_EN = ' + JSON.stringify(TAG_EN) + ';\n' +
  'const LINK_EN = ' + JSON.stringify(LINK_EN) + ';\n' +
  'const DEALS = ['
);
fs.writeFileSync("en/index.html", h, "utf8");

if (miss.length) console.warn("未匹配的替换项:\n" + miss.join("\n"));

const shell = h.replace(/const DEALS = \[[\s\S]*?\n\];/, "");
const cn = (shell.match(/[\u4e00-\u9fa5]{2,}/g) || []);
const uniq = [...new Set(cn)];
console.log("en/index.html 生成完成，静态区残留中文: " + (uniq.length ? uniq.slice(0, 12).join(" / ") : "无"));