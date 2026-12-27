export default {
  slug: 'bulk-5000-row-abandoned-cart-csv-audit-consent-and-pii-guide',
  titleEn: 'Bulk 5,000-Row Abandoned Cart CSV Audit: Consent, PII & Formula Hygiene (2026)',
  titleZh: '5,000 行弃单 CSV 本地审核指南：订阅合规、隐私与防公式风险（2026）',
  descEn: 'Audit up to 5,000 abandoned cart CSV rows privately in browser RAM—catch unsubscribed sends, duplicate carts, stale 30-day rows, formulas, and stray PII.',
  descZh: '在浏览器本地内存审核最多 5,000 行弃单表格，快速揪出退订误发、重复订单、超 30 天老单、公式风险和邮箱卡号残留。',
  htmlEn: `
<p>Exporting thousands of abandoned checkouts from Shopify, WooCommerce, or Wix into a spreadsheet looks harmless until one sloppy re-import sends promotional texts to unsubscribed buyers, leaks raw customer email addresses inside a shared team chat, or triggers a malicious spreadsheet formula on an analyst’s laptop. Auditing exports privately inside browser memory eliminates all three risks before any file leaves your desk.</p>
<p>This guide defines the clean eight-column RFC 4180 abandoned cart CSV schema, documents all seven automated hygiene checks inside CartBench Tab 3, and walks through safe UTF-8 BOM exporting across multi-store workflows.</p>

<h2>1. Standard Eight-Column Abandoned Cart CSV Schema</h2>
<p>CartBench strictly follows <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV syntax</a>, handling quoted commas, double-quote escapes, and mixed operating-system line endings accurately without altering Unicode text:</p>
<table>
<thead><tr><th>Column Name</th><th>Format</th><th>Sample Value</th><th>Audit Role</th></tr></thead>
<tbody>
<tr><td><code>cart_id</code></td><td>Text ID</td><td><code>CRT-201</code></td><td>Detects duplicate cart exports</td></tr>
<tr><td><code>sku_summary</code></td><td>Text</td><td><code>Merino Crewneck Navy M</code></td><td>Flags missing product lines &amp; PII</td></tr>
<tr><td><code>cart_value</code></td><td>Number</td><td><code>118</code></td><td>Spots high-value untouched carts</td></tr>
<tr><td><code>days_open</code></td><td>Integer</td><td><code>2</code></td><td>Flags stale carts over 30 days</td></tr>
<tr><td><code>consent_status</code></td><td>Status</td><td><code>opted_in</code></td><td>Prevents unconsented outreach</td></tr>
<tr><td><code>touches_sent</code></td><td>Integer</td><td><code>1</code></td><td>Pairs with consent &amp; cart value</td></tr>
<tr><td><code>coupon_pct</code></td><td>Number</td><td><code>5</code></td><td>Tracks step discount discipline</td></tr>
<tr><td><code>note</code></td><td>Text</td><td><code>Standard reminder queued</code></td><td>Screens emails, PANs &amp; formulas</td></tr>
</tbody>
</table>

<h2>2. Seven Automated Hygiene Flags &amp; Remediation Steps</h2>
<p>Every row scanned locally checks compliance hygiene against <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener">FTC CAN-SPAM rules</a>, <a href="https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts" target="_blank" rel="noopener">FCC consent requirements</a>, <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP CSV injection guidance</a>, and <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS data minimization standards</a>:</p>
<table>
<thead><tr><th>Flag Code</th><th>Trigger Condition</th><th>Operational Risk</th><th>Recommended Fix</th></tr></thead>
<tbody>
<tr><td><code>FORMULA_RISK</code></td><td>Starts with <code>= + - @ \t \r</code></td><td>Arbitrary execution inside Excel</td><td>Prefix single quote via Safe Export</td></tr>
<tr><td><code>MISSING_FIELD</code></td><td>Blank ID, SKU, value, or consent</td><td>Broken reporting &amp; import failures</td><td>Fill or remove incomplete rows</td></tr>
<tr><td><code>DUPLICATE_CART</code></td><td>Repeated <code>cart_id</code> across rows</td><td>Double sends &amp; inflated counts</td><td>Keep one canonical row per cart</td></tr>
<tr><td><code>UNCONSENTED_OUTREACH</code></td><td>Consent ≠ opted_in &amp; touches &gt; 0</td><td>Opt-out fines &amp; carrier blocks</td><td>Suppress immediately before send</td></tr>
<tr><td><code>HIGH_VALUE_UNATTENDED</code></td><td>Value ≥ $250 &amp; touches = 0</td><td>Big lost orders left untouched</td><td>Prioritize clean support follow-up</td></tr>
<tr><td><code>STALE_CART_OVER_30D</code></td><td><code>days_open &gt; 30</code></td><td>Out-of-stock links &amp; complaints</td><td>Archive stale carts separately</td></tr>
<tr><td><code>PII_DETECTED</code></td><td>Email or card-length digits found</td><td>Accidental personal data exposure</td><td>Redact prior to sharing reports</td></tr>
</tbody>
</table>

<h2>3. Why Zero-Upload Browser RAM Matters for Customer Privacy</h2>
<p>Uploading raw customer export spreadsheets onto random free online formatters exposes sensitive buyer records to unknown cloud storage. Built under <a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR data-minimization rules</a>, <a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener">CCPA consumer protections</a>, and the <a href="https://developer.mozilla.org/en-US/docs/Web/API/File" target="_blank" rel="noopener">MDN local File API</a>, CartBench never transmits uploaded files away from your tab:</p>
<table>
<thead><tr><th>Workflow Method</th><th>Leaves Your Computer?</th><th>Formula Escape</th><th>5,000-Row Speed</th></tr></thead>
<tbody>
<tr><td>Free online converter websites</td><td>Yes (privacy hazard)</td><td>Rarely supported</td><td>Slow queue</td></tr>
<tr><td>Double-clicking raw CSV in Excel</td><td>No</td><td>May auto-run formulas</td><td>Unsafe raw state</td></tr>
<tr><td><strong>CartBench Pro (RAM)</strong></td><td><strong>Never uploaded</strong></td><td><strong>Single-quote + UTF-8 BOM</strong></td><td><strong>Milliseconds</strong></td></tr>
</tbody>
</table>

<h2>4. Catching Unconsented Touches &amp; High-Value Gaps Together</h2>
<p>Notice how two CartBench flags balance compliance and revenue simultaneously. <code>UNCONSENTED_OUTREACH</code> stops you from messaging buyers who opted out or left consent empty—essential for staying respectful and protecting sender reputation. Meanwhile, <code>HIGH_VALUE_UNATTENDED</code> catches genuine $250+ abandoned carts sitting at zero touches so sales reps or support leads can verify stock questions quickly on consented orders. Cross-check exports with <a href="https://support.google.com/docs/answer/40608" target="_blank" rel="noopener">Google Sheets CSV import notes</a> and <a href="https://woocommerce.com/products/abandoned-cart-recovery" target="_blank" rel="noopener">WooCommerce export guides</a> before uploading back into any store tool:</p>
<table>
<thead><tr><th>Pre-Import Check</th><th>Passing Target</th><th>Verified By</th></tr></thead>
<tbody>
<tr><td>Leading UTF-8 BOM (<code>\uFEFF</code>)</td><td>Included automatically</td><td>Safe CSV export button</td></tr>
<tr><td>Formula prefix count</td><td>0 active risks</td><td><code>FORMULA</code> counter = 0</td></tr>
<tr><td>Email / card PAN strings</td><td>0 rows flagged</td><td><code>PII_DETECTED</code> check</td></tr>
<tr><td>Duplicate cart records</td><td>0 duplicates</td><td><code>DUPLICATE_CART</code> check</td></tr>
</tbody>
</table>

<h2>5. Dealing With Stale Carts Older Than Thirty Days</h2>
<p>Many ecommerce plugins dump six-month-old abandoned baskets straight into the same CSV as yesterday’s hot checkouts. Launching campaigns against stale 45- or 90-day records sends shoppers to discontinued colors, broken sale links, and expired coupons—spiking spam complaints instantly. CartBench flags every row with <code>days_open &gt; 30</code> cleanly so you archive old analytics history separately from active 1h–72h recovery cohorts.</p>

<h2>6. Neutralizing Spreadsheet Formula Injection Safely</h2>
<p>Attackers occasionally type strings like <code>=CMD|calc</code> or <code>+HYPERLINK(...)</code> into cart notes or custom engraving inputs. When a store manager opens that raw export in Excel, the program evaluates the string as an executable command. CartBench Safe Export prepends a single quote before non-numeric cells starting with <code>= + - @ \t \r</code> while leaving honest negative numbers untouched—keeping accountants and analysts safe when opening weekly reviews.</p>

<h2>7. Handling Multilingual Characters &amp; Quoted Line Breaks</h2>
<p>International storefronts collect cart notes packed with accented European names, Chinese or Japanese product titles, smart apostrophes, and embedded line breaks inside quoted CSV cells. Legacy tools frequently drop byte-order marks and corrupt text encodings quietly. Always spot-check ten multilingual rows after export and confirm column counts stay uniform from header to footer.</p>

<h2>8. Weekly Ten-Minute Hygiene Routine for Lean Teams</h2>
<p>Download the latest seven days of abandoned checkouts every Monday morning, drop the file into CartBench Tab 3 locally, fix any unconsented or duplicate rows, and save one clean dated copy labeled with store name, row count, and reviewer initials. Ten quiet minutes prevent accidental privacy leaks inside shared Slack channels or agency folders later.</p>

<h2>9. Agency Handoff Checklist Across Multiple Client Stores</h2>
<p>Retention agencies juggling five to ten independent brands should enforce identical CR01–CR10 and CSV checks before every quarterly audit. Never email raw unredacted cart exports containing buyer emails or phone numbers; review anonymized eight-column extracts locally inside CartBench, export the verified UTF-8 BOM file, and share a crisp 90-day revocable brief showing only aggregate totals and step projections.</p>
<table>
<thead><tr><th>Handoff Step</th><th>Owner</th><th>Artifact Shared</th><th>Privacy Rule</th></tr></thead>
<tbody>
<tr><td>1. Raw extract pull</td><td>Store Admin</td><td>Private local file only</td><td>Never paste in shared chat</td></tr>
<tr><td>2. Browser RAM scan</td><td>Retention Analyst</td><td>CR01–CR10 &amp; CSV audit</td><td>Zero upload, fix 7 flag types</td></tr>
<tr><td>3. Clean archive export</td><td>Ops Lead</td><td>UTF-8 BOM safe CSV</td><td>0 formulas, 0 PII, 0 dupes</td></tr>
<tr><td>4. Client sign-off</td><td>Account Manager</td><td>90-day revocable brief</td><td>Aggregate numbers only</td></tr>
</tbody>
</table>
<p>Following those four simple handoff steps removes spreadsheet chaos across growing teams while preserving full accountability on every file version. Even when an analyst rotates off a client account months later, the next specialist opens one spotless folder containing standardized headers, exact export dates, zero raw customer contact strings, and matching JSON cadence documentation ready for immediate quarterly review.</p>
<p>Remember also to spot-check character counts and header order after exporting files containing accented names or multi-language titles from global stores—matching row totals from raw source to clean copy ensures zero authentic orders vanish quietly during cleanup. Pair each archive with a brief note marking which automated flags were reviewed and resolved so future auditors understand every adjustment instantly.</p>
<p>For stores scaling past 5,000 abandoned records during major seasonal launches, split raw exports cleanly by calendar week inside separate local CSV files before running Tab 3. Auditing weekly batches keeps memory usage snappy on ordinary laptops while ensuring every high-value cart and opt-out record receives complete verification before launching follow-up campaigns or sharing summary reports with executives.</p>
<p>Before deleting any raw downloaded file from your local folder, confirm the cleaned UTF-8 BOM replacement opens properly inside LibreOffice Calc, Google Sheets, or Microsoft Excel without triggering security warnings, stripping leading zeroes from SKU codes, or turning long numeric IDs into scientific notation. Taking thirty extra seconds to inspect the first and last five rows guarantees smooth imports back into Shopify, WooCommerce, or Wix—avoiding messy broken links, missing coupon attributions, or duplicate outreach tickets later on.</p>
<p><strong>Operational note:</strong> Local CSV screening supports internal hygiene and basic consent reminders only. It does not certify CAN-SPAM, TCPA, GDPR, or PCI DSS legal compliance.</p>
`,
  htmlZh: `
<p>把几千条弃单记录从 Shopify、WooCommerce 或 Wix 导出成表格，看起来很平常；但如果直接二次导入或放进协作群，很容易闯出三种麻烦：向已退订顾客误发短信邮件、把顾客邮箱明文泄露出去，或者在同事电脑双击打开表格时触发恶意公式。把审核全程放进浏览器本地内存完成，就能在文件离开电脑之前把这些隐患一次清干净。</p>
<p>下文列出 CartBench 识别的标准八列 RFC 4180 弃单表头、七类自动异常标记，以及多店协作时稳妥的安全导出做法。</p>

<h2>1. 弃单审核专用八列标准表头</h2>
<p>严格兼容 <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV 标准</a>，正文中带逗号、引号或不同系统换行符都能准确解析，且原样保留多国文字：</p>
<table>
<thead><tr><th>列名</th><th>格式</th><th>示例值</th><th>审核作用</th></tr></thead>
<tbody>
<tr><td><code>cart_id</code></td><td>文本编号</td><td><code>CRT-201</code></td><td>揪出重复导出的弃单编号</td></tr>
<tr><td><code>sku_summary</code></td><td>文本</td><td><code>Merino Crewneck Navy M</code></td><td>排查漏填商品与隐私残留</td></tr>
<tr><td><code>cart_value</code></td><td>数字</td><td><code>118</code></td><td>识别高金额漏跟进订单</td></tr>
<tr><td><code>days_open</code></td><td>整数</td><td><code>2</code></td><td>标出超过 30 天的陈旧单</td></tr>
<tr><td><code>consent_status</code></td><td>状态</td><td><code>opted_in</code></td><td>严防向未同意客户发消息</td></tr>
<tr><td><code>touches_sent</code></td><td>整数</td><td><code>1</code></td><td>搭配同意状态与金额联查</td></tr>
<tr><td><code>coupon_pct</code></td><td>数字</td><td><code>5</code></td><td>核查折扣是否超上限</td></tr>
<tr><td><code>note</code></td><td>文本</td><td><code>Standard reminder queued</code></td><td>检测邮箱、卡号与公式前缀</td></tr>
</tbody>
</table>

<h2>2. 七类异常标记触发条件与改法</h2>
<p>参照 <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener">FTC 邮件合规指南</a>、<a href="https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts" target="_blank" rel="noopener">FCC 短信授权规则</a>、<a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP 表格公式注入防护</a> 与 <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS 最小化原则</a> 逐行筛查：</p>
<table>
<thead><tr><th>异常标记</th><th>触发条件</th><th>业务与合规风险</th><th>建议处理</th></tr></thead>
<tbody>
<tr><td><code>FORMULA_RISK</code></td><td>非纯数字以 <code>= + - @ \t \r</code> 开头</td><td>Excel 打开自动运行公式</td><td>用安全导出前置单引号转义</td></tr>
<tr><td><code>MISSING_FIELD</code></td><td>编号、商品、金额或同意为空</td><td>统计缺口或导入报错</td><td>补全或剔除残缺记录</td></tr>
<tr><td><code>DUPLICATE_CART</code></td><td><code>cart_id</code> 重复出现</td><td>重复催单与数据虚高</td><td>只保留唯一有效行</td></tr>
<tr><td><code>UNCONSENTED_OUTREACH</code></td><td>未同意订阅且触碰次数 &gt; 0</td><td>投诉罚款与通道封禁</td><td>发送前立刻移出队列</td></tr>
<tr><td><code>HIGH_VALUE_UNATTENDED</code></td><td>金额 ≥ $250 且触碰为 0</td><td>高客单订单白白流失</td><td>合规前提下优先核查跟进</td></tr>
<tr><td><code>STALE_CART_OVER_30D</code></td><td><code>days_open &gt; 30</code></td><td>断货死链与垃圾邮件投诉</td><td>把老单单独归档统计</td></tr>
<tr><td><code>PII_DETECTED</code></td><td>混入邮箱或疑似长卡号</td><td>顾客个人隐私意外外泄</td><td>对外共享前彻底脱敏</td></tr>
</tbody>
</table>

<h2>3. 为什么纯浏览器内存审核更安全</h2>
<p>把原始客户弃单表上传到不明免费在线转换站，容易泄露宝贵买家数据。遵循 <a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR 数据最小化原则</a>、<a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener">CCPA 隐私要求</a> 与 <a href="https://developer.mozilla.org/en-US/docs/Web/API/File" target="_blank" rel="noopener">MDN 本地文件规范</a>，文件全程不离开您的标签页：</p>
<table>
<thead><tr><th>处理方式</th><th>是否离开本机</th><th>公式转义保护</th><th>5,000 行耗时</th></tr></thead>
<tbody>
<tr><td>免费在线格式转换站</td><td>会上传（有泄露隐患）</td><td>几乎不支持</td><td>排队等待较慢</td></tr>
<tr><td>Excel 直接双击原文件</td><td>不会上传</td><td>可能执行危险公式</td><td>原始状态不安全</td></tr>
<tr><td><strong>CartBench Pro（内存）</strong></td><td><strong>绝不上传</strong></td><td><strong>单引号转义 + UTF-8 BOM</strong></td><td><strong>毫秒级完成</strong></td></tr>
</tbody>
</table>

<h2>4. 同时兼顾合规底线与高客单漏单挽回</h2>
<p><code>UNCONSENTED_OUTREACH</code> 帮团队守住不打扰退订顾客的底线；<code>HIGH_VALUE_UNATTENDED</code> 则顺手捞出超过 $250 却一次也没提醒过的大单，在确保订阅合规的前提下优先核查库存与运费。导入其他工具前再对照 <a href="https://support.google.com/docs/answer/40608" target="_blank" rel="noopener">Google Sheets CSV 说明</a> 与 <a href="https://woocommerce.com/products/abandoned-cart-recovery" target="_blank" rel="noopener">WooCommerce 文档</a> 核对四项：</p>
<table>
<thead><tr><th>导出核对项</th><th>合格标准</th><th>核验位置</th></tr></thead>
<tbody>
<tr><td>开头 UTF-8 BOM（<code>\uFEFF</code>）</td><td>已自动写入</td><td>安全导出按钮内置</td></tr>
<tr><td>公式前缀风险数</td><td>0 处异常</td><td>顶部 <code>FORMULA</code> 为 0</td></tr>
<tr><td>邮箱与卡号残留</td><td>0 行命中</td><td><code>PII_DETECTED</code> 标记</td></tr>
<tr><td>重复弃单编号</td><td>0 行重复</td><td><code>DUPLICATE_CART</code> 标记</td></tr>
</tbody>
</table>

<h2>5. 及时分离超过 30 天的陈旧弃单</h2>
<p>不少插件导出时会把半年前的老弃单和昨天刚离开结账页的新单混在同一张表里。拿 45 天甚至 90 天前的记录去群发催单，顾客点开不是缺货就是活动过期，投诉率瞬间升高。通过 <code>STALE_CART_OVER_30D</code> 提前分流，把历史分析归档和当前 1h–72h 激活队列分开处理。</p>

<h2>6. 妥善化解表格公式注入风险</h2>
<p>恶意访客偶尔会在商品备注栏填进 <code>=CMD|calc</code> 或危险超链接表达式。财务或运营在电脑双击打开原始表格时就有执行隐患。点击“导出安全 CSV”会自动给危险开头的非纯数字单元格补上前置单引号，同时保留正常的负小数数值不被误改。</p>

<h2>7. 照顾多国字符与单元格内部换行</h2>
<p>跨境店铺的备注里经常包含欧洲重音字母、中日韩商品名、手机弯引号和换行符。导出后记得抽查十行带特殊符号的记录，确认总列数前后整齐一致、没有发生错列偏移。</p>

<h2>8. 每周一十分钟轻体检习惯</h2>
<p>每周一早上导出过去七天的新增弃单放进 CartBench 第 3 页签快速过一遍，清掉未同意订阅和重复编号，再按“店名 + 日期 + 行数 + 复核人”留存干净副本。花十分钟养成好习惯，就能省下后面漫长的数据善后。</p>

<h2>9. 代运营团队跨店交接防泄露做法</h2>
<p>同时服务五到十家独立站的代理商，不要直接把包含顾客邮箱和手机号的原始表格发进公共群组。先在本地用脱敏八列文件完成审核，确认 <strong>CLEAN %</strong> 为 100%，对外汇报时直接发一条不含个人隐私的 90 天可撤回只读简报即可。</p>
<table>
<thead><tr><th>交接步骤</th><th>负责角色</th><th>对应产物</th><th>隐私要求</th></tr></thead>
<tbody>
<tr><td>1. 拉取原始导出</td><td>店铺管理员</td><td>仅存于本机私密目录</td><td>严禁直接发进公共群聊</td></tr>
<tr><td>2. 本地内存体检</td><td>留存运营</td><td>CR01–CR10 与表格审核</td><td>绝不上传，清干净七类异常</td></tr>
<tr><td>3. 导出干净版本</td><td>运营主管</td><td>UTF-8 BOM 安全表格</td><td>0 公式、0 隐私、0 重复</td></tr>
<tr><td>4. 客户确认存档</td><td>项目顾问</td><td>90 天可撤回只读简报</td><td>只呈现脱敏汇总结果</td></tr>
</tbody>
</table>
<p>照着这四个简洁步骤完成交接，哪怕几个月后换了新的运营同事接手，打开归档文件夹看到的也是表头统一、日期清楚、不含任何客户联系方式的干净文件，并配有对应的 JSON 节奏文档，季度复盘省心又可靠。</p>
<p>跨境多语种店铺导出完成后，也建议顺手核对总行数是否与原始文件对应、带有重音或中文的商品名是否完整保留，确保清理过程中没有误删任何一条有效记录。附上一句简短说明记录已处理过的异常项，后续回头查账一目了然。</p>
<p>遇到大促单周弃单超过 5,000 条的情况，只需按周或按站点拆成多个独立本地 CSV 文件逐批放入第 3 页签体检即可，普通笔记本电脑也能毫秒级顺畅跑完，确保高客单漏单和退订记录一条不漏。</p>
<p><strong>使用边界说明：</strong>本地表格审核仅作运营卫生与订阅提醒之用，不构成 CAN-SPAM、TCPA、GDPR 或 PCI DSS 官方合规认证。</p>
`,
  faqsEn: [
    ['How many abandoned cart CSV rows can CartBench Pro audit locally?', 'Free mode previews 20 rows; Pro ($19 one-time) unlocks up to 5,000 rows processed inside browser memory.'],
    ['Are my uploaded cart CSV files sent to any remote server?', 'No. Parsing, flagging, and UTF-8 BOM safe exporting happen strictly inside your browser tab.'],
    ['Why flag carts older than 30 days?', 'Old records frequently link to discontinued variants or expired promos, triggering spam complaints if messaged.'],
    ['What does UNCONSENTED_OUTREACH catch?', 'Any row where consent_status is not opted_in/yes/true yet touches_sent is greater than zero.'],
    ['How does safe export prevent Excel formula attacks?', 'It prepends a single quote before non-numeric cells beginning with =, +, -, @, tab, or carriage return, plus a UTF-8 BOM.'],
    ['Does passing CSV hygiene certify GDPR or TCPA compliance?', 'No. It serves as an internal hygiene check only; confirm legal policies with qualified counsel.'],
  ],
  faqsZh: [
    ['CartBench Pro 一次最多能审核多少行弃单表格？', '免费版支持预览 20 行；升级 Pro（$19 一次买断）可在浏览器内存审核并安全导出最多 5,000 行。'],
    ['上传的弃单 CSV 会被传到云端吗？', '绝不会。读取、标出异常和安全导出全程在本地浏览器标签页里完成。'],
    ['为什么要标出超过 30 天的陈旧弃单？', '老记录往往对应下架色号或过期活动，继续催单很容易引发垃圾邮件投诉。'],
    ['UNCONSENTED_OUTREACH 会抓出哪些问题？', '专门抓出 consent_status 不是已同意状态，但 touches_sent 已大于 0 的危险记录。'],
    ['安全导出怎样防住 Excel 恶意公式？', '给危险开头的非纯数字文本自动加上前置单引号，并写入 UTF-8 BOM 防止乱码。'],
    ['表格全部绿灯就等于通过 GDPR 或 TCPA 法律认证了吗？', '不是。工具仅作内部卫生核查提醒，正式法规合规仍需结合专业法律意见确认。'],
  ],
};
