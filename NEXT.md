# 看板更新记录

## 每日更新固定检查项（2026-12-03 起）

每次「更新今日看板」按顺序过一遍：

0. **外部雷达同步（2026-12-05 起）**：先扫一遍 `ZiChuanLan/freebie-radar` 的在线流（`radar.zichuanlan.top` 的 AI credits 频道）与仓库 README/docs，找我们没覆盖的线索。
   - 它只是**线索源**：每条都要回查官方页（docs / 定价页 / 活动页）才收录；找不到官方出处的，当线索留存、不入清单。
   - 沙箱访问不了 GitHub，用搜索抓页面；需要完整原文时，把详情页存到本地 `sources/` 再读。
0b. **社媒渠道（2026-12-08 加入）**：X（福利榜 `xbangdan.com/intel/`、官方账号如 @AutoClawAIer）、抖音、小红书、微博——社媒内容**一律当线索**：帖子/视频里说的数字不作数，必须落到官方页面；「亲测白嫖 Google Pro」、公开共享账号、代充代领这类直接跳过（ToS 风险或诈骗）。
   - 已纳入日常参考的聚合：AI Gazz、赛博鸡蛋（jidan.si）、火花工坊、AI 优惠雷达（aipromonow）、xbangdan 福利榜、AIHOT（aihot.news/free-tokens，每日更新、按官方价折算）。
1. **AutoClaw 周福利**：查官方博客首页前三条（`autoclaw.zhipuai.cn/blog/news/`），看是否出 M11W5 / M12W1；顺带看小红书分享活动（1000 万 Token）是否仍在。
   - 计划任务每次发布也会跑 `scripts/check-autoclaw.ps1`，结果写入 `logs/autoclaw-check.log`；无外网时只记 FAIL，不影响发布。
2. **灰区复核**：取 1~2 条「已失效」回查官方页，确认有没有被悄悄续期（七牛 11-28 就续到了 12-31）。
3. **长期额度**：智谱 GLM-4.7-Flash、Groq、Cloudflare Workers AI、OpenRouter，确认免费层没被收紧。
4. **临期活动**：`deadline` 在 7 天内的条目，核对是否延期。
5. **收尾必改时间戳（2026-12-22 修订：每天复核后必刷）**：每次例行复核结束后，无论本轮有无 `DEALS` 数据变更，都必须把 `index.html` 顶部 `const UPDATED` 改成当前日期时间，跑完全部派生脚本后提交推送。
   - 有数据变更：提交信息 `daily: <要点> <日期>`。
   - 零数据变更：提交信息 `daily: 复核零变更，刷新时间戳 <日期>`（旧的「零变更不改 UPDATED 不提交」规则就此废止——站点叫「日报」，访客与搜索引擎都应看到最后核实日期是新鲜的；本条覆盖任务提示词里嵌入的旧铁律文本）。
   - 背景：12-17~12-19 三天漏改 `UPDATED` 导致页面停在 12-16 且 `publish.ps1` 持续跳过（旧问题）；12-22 零变更日页面仍显示旧日期被用户误解（新问题）→ 用户拍板改为每天必刷。

## 2026-11-23 已完成

- [x] 四个栏目页去 `noindex`，正式参与收录（sitemap 17 → 27 → 28 条）
- [x] 算力 10 个详情页上线：`/compute/google-colab/` 等，标题从栏目页可点入
- [x] 新指南《免费 GPU 额度怎么选：Colab、Kaggle、AI Studio 对比》
- [x] `check-links.js` 全站内链扫描：29 页、0 失效
- [x] `publish.ps1` 补上栏目 / 详情页 / 指南 / 情报的重建与内链自检
  （此前日报只更新首页，`/credits/` 会停在旧数据）

## 2026-12-20 已完成

- [x] 数据 / 场景两个栏目各拆 10 个详情页（`sections.json` 20 条补齐 slug/detail/body，详情页正文用 body 字段，栏目页仍显示短 note）
- [x] 指南 5 → 8 篇：新增《国内可直连的免费大模型 API 汇总》《免费额度限速名词科普 RPM/RPD/TPM》《免费层 vs 付费层：什么时候值得升级》，全部内链互挂，sitemap 同步（29 → 52 页）
- [x] 修复预览面板漏 CSS：index.html/en/index.html 去掉 UTF-8 BOM（根因见备注）
- [x] 08:2x 例行复核（cron）：Groq 官方限速页改 Developer plan 口径、主力模型降至 10 RPM / 100 RPD（旧 14,400 RPD 已移除）→ 条目改写为限额缩水；新增 MOSS-MOVA-1.1（官方首页公告：12-22 15:00 上线即限免，截止未公布）；MOSS-Live/VL 官方确认 12-21 15:00 截止、无延期；Cloudflare 免费层 1 万 Neurons/天不变（新增一批付费专属大模型，与 tip 说法一致）

## 2026-12-21 已完成

- [x] 08:1x 例行复核（手动触发）：SubQ Savant 官方延期至 12-20 23:59 PST（北京 12-21 15:59），其后 5 折 → 条目改写（verify→official）；TokenHub 补官方细则（每模型 100 万 Tokens / 1 年 / 本期活动截至 12-31，verify→official）；MOSS Live/VL 官方确认 12-21 15:00 截止、无延期，MOVA 规则仍未公布；OpenRouter 免费名单健在（top 16 全 $0）；AutoClaw 12 月无新周福利帖（周福利止于 11-29）；OpenCSG 注册送券仅聚合线索、官网无出处不入库；Groq/Cloudflare 昨日已核

## 2026-12-22 已完成

- [x] 例行复核：**零 DEALS 数据变更**（AutoClaw 博客 12 月无新周福利；MOSS 官方页为截止前快照——MOVA 12-22 15:00 上线、规则仍未公布，条目待明日复核上线后状态；七牛官方模型页确认活动至 12 月底，与条目一致；OpenRouter/Groq/Cloudflare 近两日已核）
- [x] SEO：指南 8 页加 Article JSON-LD（datePublished 按创建批次写死、dateModified 随构建日期）；en 页页脚「主站/English」改英文（build-en.js 替换对 +1，en 页真浏览器可见中文清零）
- [ ] 线索留存（无官方出处，未入库）：Gitee AI 免费层（聚合说法矛盾：100 次/天 vs $5 一次性，官方页已改「企业级 Token 工厂」售卖、JS 墙）；智谱 BigModel 新人资源包（聚合数字矛盾 1000 万 vs 2000 万 Tokens，官方页 JS 墙拿不到）
- [x] SEO 大件（2026-12-22 用户批准，当日完成）：79 条 DEALS 逐条详情页 `/deals/{id}/` + 汇总索引 `/deals/`（`scripts/build-deals.js` 新脚本，已注册进 publish.ps1 构建序列），sitemap 51 → 131；首页卡片加「详情」链（EN 词典补「详情」）、中/英导航加条目/Deals 入口；check-links.js 增加跳过 JS 模板占位 href（`/deals/${d.id}/`）；全站 132 页 0 失效内链。**注意：build-deals.js 从 index.html DEALS 实时生成，DEALS 变更后无需手动重跑（publish 序列已含）**

## 2026-12-23 已完成

- [x] 新增 meoo-daily-credits（阿里秒悟 Meoo：官方计费文档核实免费档每日登录送 500 积分、新人首月 5,000，10 个语言模型 + 图/视/音/乐生成；聚合站流传「每日 2000」是 Max 付费档，已弃用）
- [x] 复核无变更：MOVA 昨日 15:00 上线后官方公告仍未公布限免细则（条目原样）；AutoClaw 12 月下旬仍无周福利帖；七牛官方新闻页反向确认条目全部数字（10-24~12-31、实名 1 亿/日、充 100 后 10 亿/日）
- [ ] 线索留存（无官方核实，未入库）：移动云 MobileClaw（AIHOT 卡册见 100 万/1000 万 Token 券）；豆包电脑版签到（每日 200 额度周一翻倍，仅聚合源）
- [x] AIHOT（aihot.news/free-tokens，每日更新的聚合清单）加入日常参考聚合

## 2027-01-02 已完成

- [x] **qiniu-conatus 复活改期**（今日唯一数据变更）：官方活动页（ai/free-models/conatus-2026）与 FAQ 已写明活动期至 **2027-01-31 23:59**（两度延期 11-30 → 12-31 → 1-31），模型广场列表页同步「10.24 至 2027 年 1 月底」新口径；模型详情页横幅仍挂 12-31 旧文（滞后，勿信）。DEALS 六处替换：title/desc/deadline/expiresAt/deadlineNote/tip + en.t/en.d（extended to Jan 31），verify=official 不变；昨日 1-01 判「零变更」时该延期尚未生效，属当日无法预知的官方改期，非复核失误
- [x] 长期层轮换（三项）：**Cloudflare ✓**（10,000 Neurons/天不变，定价页 12-23 更新，新增 10 个付费专属模型 kimi-k2.6/glm-5.2/deepseek-v4-pro 等，不影响免费层）；**Groq ✓**（限速页仍是 12-20 收紧后口径：Developer plan 基础限额 10 RPM/100 RPD、全文无免费层字样，条目无需动）；**GLM-4.7-Flash ✓（佐证级）**——docs.bigmodel.cn 是纯客户端渲染 SPA，WebFetch/curl 均拿不到正文（拿到 404 是因为正确 URL 用点号 glm-4.7-flash 不是连字符），今日按「URL 归属 free 分类 + 智谱官宣『开源、免费』」判定仍在免费档，下次轮换换 OpenRouter 平台列表等旁证复核
- [x] **AIHOT 连续第四次停滞**（12-27/28/29 + 1-02 全部停在 11 月）→ 从每日 0b 必查**降级为每周一抽查**；modelwool.com 质量抽样仍待做
- [x] 元旦跨年检索无其他新官方活动（SCNet「智能体客户端每日 3000 万」窗口 12-31 已停、无延期消息；星辰 1-31 角标仍无法复现，维持不入库）；coderouter-tokenwatt 1-05 到期，下轮盯延期

## 2027-01-01 已完成（补 12-30/12-31 缺口）

- [x] **cron 缺口补记**：12-30、12-31 两天例行未产出（git log/NEXT.md 均无记录，疑电脑未开机 cron 跳过）——本次一并补检两天的核查项，无遗漏事项
- [x] 12-31 批次到期核对（零延期）：七牛 Conatus 官方模型页仍写「进行中」但活动期止于 12-31 23:59（页面文案滞后，条目按 deadline 自动归档，符合官方「不会延长」预告）；SCNet 活动中心「智能体客户端每日登录 3000 万 Tokens」窗口至 12-31 未延（与已收录 scnet-maas 注册包不同源、现已过期，不补条目）；TokenHub/华为码道/小程序混元/gemini-lock/baidu-benefit 均无延期消息；Gemini 3.8 Flash 新价 $1.50/$7.50 已于 1-01 生效（gemini-lock 条目按预期归档）
- [x] 排除项：星辰 AI STORE 搜索快照「即日起至 2027-01-31」角标官网复现失败（「智能体探索」区仅 OpenClaw/Claude Code/OpenCode 接入引导、无奖励文字）——不入库，xingchen-aistore-freepool 按 12-31 归档，观察是否出 2027 新档；元旦跨年检索无新官方活动；AutoClaw 无新文（仍 12-09）
- [ ] 长期层轮换提醒：今日未抽 GLM-4.7-Flash/Groq/Cloudflare（12-29 已核 OpenRouter 正常），下次例行轮到
- [ ] 临期提醒：coderouter-tokenwatt 1-05 到期（看下有无再延）；docker-sandbox / tencent-workbuddy 1-31

## 2026-12-29 已完成

- [x] 新增 tencent-workbuddy（腾讯混元 Hy4.1 flash 在 WorkBuddy 国内/国际版客户端首发限免至 2027-01-31；公众号官宣 IT之家报道+腾讯云社区多源一致=partial；免费档每月 500 积分+签到 100；tip 提示理解/生成分开计费、客户端积分与 API 按量两套体系不可互折；早期 Hy4 flash 曾 11-16~11-30 两周限免→延至 12-31→被 Hy4.1 接棒）
- [x] 12-31 批次延期排查：七牛官方明确「12-31 23:59 结束、剩余额度作废、不会延长」；华为码道/TokenHub/SCNet/星辰体验月均无延期消息；OpenRouter 免费层正常（top16 全 $0，官方称在扩容免费容量）
- [x] 排除项：天翼云「新春智算狂欢 2500 万 Tokens」实为 2026-03-06 官网旧闻（newsboard 带发布日期）；知乎《这5笔免费AI额度别过期》（源 allagent.wiki 12-21 核查）其余 4 笔与现有条目口径一致
- [ ] 线索留档：WorkBuddy 官方产品页 URL 未定位（link 暂用 IT之家稿），后续找到官网可换 link 并提级 official

## 2026-12-28 已完成

- [x] 新增 iflytek-free-models（讯飞星火官方 SparkAPI 列表直读：Spark-X2.6-4B 标「限时免费」、X2.5-1.7B 标「免费」，均 1M 上下文；16K 档是「限时免费精调」=精调免费；列表页无截止/限速细则，tip 已提示先进详情页确认，verify=official）
- [x] 双截止日处理：inception-mercury（12-28 08:00）与 zcode-weekend（圣诞额度 12-28 09:00）无延期消息，按 UI 逻辑自动转「已结束」区，无需手动搬
- [x] 复核无变更：MOSS-MOVA 仍 0 积分无截止；AutoClaw 无新文（最新仍 12-09）；AIHOT 无 12 月新卡
- [ ] 新聚合源留档观察：modelwool.com（ModelWool，AI 免费额度动态站，已收录 ZCode 圣诞礼包等，质量待后续抽查后再决定是否加入 NEXT.md 0b 例行清单）

## 2026-12-27 已完成

- [x] 指南第 9 篇上线：/guides/daily-reset-free-tiers/《每日重置的免费大模型额度盘点》——三类结构（每日额度型/每日积分型/限速型长期免费层）对照表 + 重置时点 + 分桶组合思路，数据全部引自看板已核实条目并链对应详情页；build-guides.js 改动=PUBLISHED map+UPDATED 常量+正文注入+索引列表+索引 meta（meta 行是 3 处共用文案，已全刷 12-27），build-seo.js sitemap 加 1 条，135 页 0 失效
- [x] 复核零变更：ZCode 次轮口径与条目一致（每账号每设备共限一次，未领的 12-27 零点后可领，额度明 09:00 失效）；MOSS-MOVA 仍 0 积分无截止；AIHOT 无 12 月新卡
- [ ] 线索未入库：ModelScope 帖子称 Fortytwo 免费档「标注到 2027-01-31」，爱说/OpenRouter 页均无此标注、属孤证——fortytwo-deepseek 条目保持「下架时间未公布」，1 月中旬再核

## 2026-12-26 已完成

- [x] zcode-weekend 改写为圣诞礼包批次（12-25 官宣：每账号 1 亿 GLM-5.4，两轮弹窗 12-25 21:00 / 12-27 00:00，每账号每设备一次，额度 12-25 23:00～12-28 09:00 仅限 Start Plan、逾期失效；IT之家/凤凰/搜狐多源一致，verify 保持 partial；链接换 IT之家并补 LINK_EN「IT之家报道」对）
- [x] inception-mercury 官方博客页复核：仍在线且文案未变（新 Key 送 1 亿 Token、页上无截止日），条目不动，12-28 08:00 自然归档
- [x] 复核无变更：AIHOT 无 12 月新卡；MOSS-MOVA 12-25 已核实无变化（今日未重复抓）；搜索面无其他新官方活动

## 2026-12-25 已完成（零变更日）

- [x] 复核零变更，刷新时间戳（12-25 政策）：AutoClaw 12 月下旬仍无福利帖；OpenRouter 免费集合 top16 全 $0 未收紧（Nemotron 3.5 Super VL/Perplexity Decider V1.3/GLM 5.3 等 free 变体在位，长期层正常轮换）；MOSS-MOVA 官方文档仍为「0 积分、收费安排另行公告」无截止日，条目保持；AIHOT 全页 31 张卡核实日期全部停在 11 月（其星辰「到 12-15」是已结束的旧领券活动，与 12-24 新入的 AI STORE 共享池无关）
- [x] 线索仍不入库：百度国际站「三亿 Token」匿名软文出新编号变体（9197918，同系列），厂商依旧不明

## 2026-12-24 已完成

- [x] 新增 xingchen-aistore-freepool（电信 AI STORE 星辰体验月：三款 -Free 模型独立共享池合计超 1 万亿 Token，至 12-31 24:00 或提前耗尽，官方活动页核实；与已结束的星辰 MaaS 领券是两个活动）
- [x] moss-mova-free 充实官方文档细节（12-24 核实：0 积分、并发 1/在途 3、4–15 秒 MP4 音视频同步、480p/768p、任务保留 90 天、收费安排另行公告）
- [x] 复核无变更：AutoClaw 12 月下旬仍无福利帖；阿里云百炼官方文档反向确认条目口径（每模型约 100 万 Token、90 天有效、仅华北2、需实名、同主体一次）
- [ ] 线索留存（匿名软文无法确认厂商，未入库）：百度国际站「三亿 Token 体验额度」（GLM-5.3 Flash、周末窗口周一 9:00 清零、单次 5000/日上限 100 万/72h 有效——疑似某编程平台周末活动，无官方出处）

## 2026-11-23 剩余

- [x] 数据 / 场景两个栏目各拆 10 个详情页（需补 `detail` 文案）——2026-12-20 完成
- [x] 指南 5 → 12 篇（本周再补 2 篇）——12-20 补到 8 篇，剩余 4 篇按周补
- [ ] 黑五跟踪：OpenModel 返赠 11-30 截止
- [ ] 阶跃星辰、华为云盘古 免费额度待核实

## 2026-11-21 已完成

- [x] 官方源核对（检索额度受限，覆盖 `sources.json` 中可访问的部分）
- [x] 新增 3 条：讯飞 Spark-X2.6（10 亿 Token）、EdgeOne Makers（50 万/月）、MiniMax（20 RPM / 1M TPM）
- [x] `UPDATED` → 2026-11-21，数据 / SEO / sitemap / 分享图全部同步（28 条）
- [x] 自动发布：08:36 主站上线；11:30 精选卡可点击修复上线；镜像 11:30:44 同步完成
- [x] 计划任务时间调整为 08:30 / 11:30 / 14:30 / 17:30 / 20:30

## 2026-11-22 待办

- [ ] 阶跃星辰、华为云盘古 的免费额度（今日检索限额，未完成）
- [ ] 黑五跟踪：OpenModel 返赠 11-30 截止（剩 9 天）
- [ ] `general` 13 条用途再细分（写作 / Agent 工具调用）
- [ ] Ai1号站「1.3 亿 Token」拆到具体平台，拆得动就升级为已核实

## 备注

- **index.html 是混合行尾（CRLF/LF 并存），别用编辑工具硬改**：Edit 类工具对 CRLF 区域的精确替换会匹配失败。改 DEALS 用 node 补丁脚本：逐个 hunk 先试 `\r\n` 再试 `\n` 匹配、要求全文唯一命中、applied/failed 计数后写回（AutoClaw 工作区 `_scratch/patch_index_hooks.js` 是现成模板）。
- **index.html / en/index.html 必须无 UTF-8 BOM（2026-12-20 起）**：AutoClaw 预览面板的首绘注入按「解码文本的字符索引」当「字节偏移」拼回字节流，BOM 存在时注入点错位 3 字节落进 DOCTYPE 中间，`<style>` 开标签被伪 doctype 吞掉，CSS 直接显示为正文文字（页面顶部一串 `html,body{...}` + `ml>` 残留）。去 BOM 后注入隐形。任何工具重写这两个文件时注意别把 BOM 带回来。
- **栏目详情页数据结构**：`data/sections.json` 条目字段 = title/value/note（栏目页显示）+ slug/detail/body（详情页：一句话判断 + 长正文）。新增栏目条目时三个都要给，否则不生成详情页。
- 检索受第三方搜索额度限制时，宁可不更新也不编造条目；`UPDATED` 只在真正核对过之后才改。
- 触发方式：会话里说「更新今日看板」。
- **无 ICP 备案（2026-12-22 用户拍板）**：百度站长平台等需要备案/国内主体资质的渠道永久跳过，勿再建议；Google/Bing 侧 SEO 正常推进。