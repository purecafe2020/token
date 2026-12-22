// 生成 DEALS 逐条详情页 /deals/{id}/ 与汇总索引 /deals/（数据源：index.html DEALS 数组）
const fs = require("fs");
const path = require("path");

const ORIGIN = "https://token.879879.xyz";
const Root = path.join(__dirname, "..");

const html = fs.readFileSync(path.join(Root, "index.html"), "utf8");
const dm = html.match(/const DEALS = (\[[\s\S]*?\n\]);/);
const DEALS = dm ? eval(dm[1]) : [];
const um = html.match(/const UPDATED = "([^"]+)"/);
const UPDATED = um ? um[1] : "";
if (!DEALS.length) { console.error("FAIL: DEALS 为空"); process.exit(1); }

const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const now = new Date(Date.now() + 8 * 3600 * 1000);
const pad = (n) => String(n).padStart(2, "0");
const TODAY = now.getUTCFullYear() + "-" + pad(now.getUTCMonth() + 1) + "-" + pad(now.getUTCDate());

// 与首页 isExpired 同口径：expiresAt / deadline 早于今天即已结束
const isExpired = (d) => {
  const end = d.expiresAt
    ? new Date(d.expiresAt)
    : d.deadline
      ? new Date(d.deadline + "T23:59:59")
      : null;
  return !!end && end < new Date(TODAY + "T00:00:00");
};
const VERIFY_TXT = { official: "已核实", partial: "部分核实", unverified: "待核实" };

const css = `
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:#f4f5f7;color:#1f2329;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;line-height:1.7;font-size:15px}
  header{background:linear-gradient(120deg,#ff5a00,#ffb300);color:#fff;padding:16px 0}
  .wrap{max-width:820px;margin:0 auto;padding:0 20px}
  header .wrap{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
  header a{color:#fff;text-decoration:none;font-weight:800}
  header nav a{font-weight:400;font-size:13px;margin-right:12px;opacity:.95}
  main{background:#fff;margin:20px auto;max-width:820px;padding:28px 26px;border-radius:10px;border:1px solid #ebedf0}
  h1{font-size:23px;line-height:1.5;margin-bottom:8px}
  h1 .hl{color:#e4393c}
  .meta{color:#8a8f99;font-size:12.5px;margin-bottom:14px}
  .lead{background:#fff7f0;border-left:4px solid #ffb300;padding:10px 14px;border-radius:0 6px 6px 0;margin-bottom:16px}
  .lead b{color:#e4393c;font-size:15px}
  .lead span{color:#5f6672;font-size:13px;margin-left:8px}
  h2{font-size:16.5px;margin:22px 0 8px;padding-left:10px;border-left:4px solid #ff5a00}
  p{margin-bottom:10px;color:#3c4149}
  ul{padding-left:22px;margin-bottom:12px}
  li{margin-bottom:6px;color:#3c4149}
  .dim{color:#8a8f99;font-size:12.5px}
  .expmark{display:inline-block;font-size:11px;font-weight:800;color:#fff;background:#9aa3ad;border-radius:4px;padding:1px 6px;vertical-align:2px}
  .item{padding:14px 0;border-bottom:1px solid #f0f1f3}
  .item:last-child{border-bottom:0}
  .item h2{font-size:15px;margin:0 0 4px;padding:0;border:0;line-height:1.5}
  .item h2 a{color:#1f2329;text-decoration:none}
  .item h2 a:hover{color:#2b6de5}
  .value{font-size:13px;color:#e4393c;font-weight:700;margin-bottom:3px}
  .note{color:#8a8f99;font-size:12.5px}
  .expsep{margin:26px 0 8px;font-size:12.5px;color:#8a8f99;border-top:1px dashed #e0e3e7;padding-top:14px}
  .related{margin-top:24px;padding-top:16px;border-top:1px solid #ebedf0;font-size:13.5px}
  footer{text-align:center;color:#8a8f99;font-size:12px;padding:18px 0 40px}
  footer a{color:#8a8f99;margin:0 6px}
`;

function shell(title, desc, body, slug, ld) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} - Token 日报</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${ORIGIN}/deals/${slug ? slug + "/" : ""}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ""}
<style>${css}</style>
</head>
<body>
<header><div class="wrap"><a href="/">Token 日报</a><nav><a href="/credits/">额度</a><a href="/deals/">条目</a><a href="/guides/">指南</a><a href="/about/">关于</a><a href="/contact/">联系</a></nav></div></header>
<main>${body}</main>
<footer><div>最后核实：${UPDATED} · <a href="/">返回看板</a> · <a href="/en/">English</a></div></footer>
</body>
</html>`;
}

function detailPage(d) {
  const exp = isExpired(d);
  const meta = [
    `<b>${esc(d.platform)}</b>`,
    VERIFY_TXT[d.verify] || "待核实",
    exp
      ? `<span class="expmark">已结束</span>`
      : d.deadlineNote
        ? esc(strip(d.deadlineNote))
        : "长期有效",
  ].join(" · ");
  const sameUse = DEALS.filter((x) => x.use === d.use && x.id !== d.id).slice(0, 3);
  const en = d.en || {};
  const desc = `${d.platform}：${strip(d.desc)}`.slice(0, 158);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: strip(d.title),
    description: desc,
    url: `${ORIGIN}/deals/${d.id}/`,
    mainEntityOfPage: `${ORIGIN}/deals/${d.id}/`,
    dateModified: TODAY,
    inLanguage: "zh-CN",
    author: { "@type": "Organization", name: "Token 日报" },
    publisher: { "@type": "Organization", name: "Token 日报" }
  };
  const body = `
  <div class="meta">${meta}</div>
  <h1>${d.title}</h1>
  <div class="lead"><b>${esc(d.value || "")}</b>${d.valueNote ? `<span>${esc(d.valueNote)}</span>` : ""}</div>
  <h2>官方说明</h2>
  <p>${d.desc}</p>
  <h2>领取提示与坑点</h2>
  <p>${d.tip || "额度与规则以官方页面说明为准。"}</p>
  <h2>官方入口</h2>
  <p><a href="${esc(d.link)}" target="_blank" rel="noopener">${esc(d.linkText)} ↗</a>　<span class="dim">额度与规则以官方控制台实时为准</span></p>
  ${en && en.t ? `<h2>English</h2><p><b>${esc(strip(en.t))}</b></p><p>${esc(strip(en.d))}</p>` : ""}
  ${sameUse.length ? `<h2>同场景条目</h2><ul>${sameUse.map((x) => `<li><a href="/deals/${x.id}/">${esc(x.platform)}：${strip(x.title)}</a></li>`).join("")}</ul>` : ""}
  <div class="related">继续看：<a href="/">每日看板</a> · <a href="/credits/">全部条目</a> · <a href="/guides/">深度指南</a> · <a href="/deals/">条目索引</a></div>`;
  return shell(strip(d.title), esc(desc), body, d.id, ld);
}

function indexPage() {
  const act = DEALS.filter((d) => !isExpired(d));
  const exp = DEALS.filter(isExpired);
  const item = (d) => `<div class="item">
    <h2><a href="/deals/${d.id}/">${esc(d.platform)}：${strip(d.title)}</a></h2>
    <div class="value">${esc(d.value || "")}</div>
    <div class="note">${esc(strip(d.deadlineNote || d.valueNote || ""))}</div>
  </div>`;
  const body = `
  <h1>条目索引（${DEALS.length} 条）</h1>
  <div class="note" style="margin-bottom:14px">全部免费额度与优惠的独立详情页：每页含官方说明、领取提示、坑点、英文摘要与官方入口链接。</div>
  <div class="note-top" style="font-size:12px;color:#9a6b00;background:#fff8e6;border-left:3px solid #ffc53d;padding:6px 10px;border-radius:0 4px 4px 0;margin-bottom:18px">条目每日随看板核实更新；已结束条目保留原文，用于分辨过期教程。</div>
  ${act.map(item).join("")}
  ${exp.length ? `<div class="expsep">以下条目已到截止时间（保留存档）</div>` + exp.map(item).join("") : ""}
  <div class="related">继续看：<a href="/">每日看板</a> · <a href="/credits/">额度栏目</a> · <a href="/guides/">深度指南</a></div>`;
  return shell(
    `条目索引（${DEALS.length} 条）`,
    `全部 ${DEALS.length} 条免费大模型 API 额度与优惠的详情页索引：官方说明、领取提示、坑点与官方入口，每日随看板核实更新。`,
    body,
    "",
    null
  );
}

const outDir = path.join(Root, "deals");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "index.html"), indexPage(), "utf8");
let n = 0;
for (const d of DEALS) {
  const dir = path.join(outDir, d.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), detailPage(d), "utf8");
  n++;
}
console.log(`生成 deals/index.html + ${n} 个条目详情页`);
