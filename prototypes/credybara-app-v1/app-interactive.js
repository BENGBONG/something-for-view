/* ==========================================================================
   Credybara Android App V1.0 · Full Real-Control Interactive WebApp Engine
   - 100% Real HTML <input>, <input type="range">, <select>, 6-box OTP, M3 Switch
   - Zero fake drawn keyboards, zero static non-draggable bars, zero dead buttons
   ========================================================================== */
(function () {
  "use strict";

  const US_STATES = "AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|DC District of Columbia|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming"
    .split("|")
    .map((s) => ({ code: s.slice(0, 2), label: s.slice(0, 2) + " (" + s.slice(3) + ")" }));

  const ZIP_LOOKUP = {
    "78701": { city: "Austin", state: "TX" },
    "78704": { city: "Austin", state: "TX" },
    "75201": { city: "Dallas", state: "TX" },
    "77002": { city: "Houston", state: "TX" },
    "78205": { city: "San Antonio", state: "TX" },
    "90001": { city: "Los Angeles", state: "CA" },
    "94105": { city: "San Francisco", state: "CA" },
    "60601": { city: "Chicago", state: "IL" },
    "33101": { city: "Miami", state: "FL" },
    "10001": { city: "New York", state: "NY" }
  };

  // All 42 real Texas CAB excluded 9-digit ABA routing numbers
  const TX_EXCLUDED_ABA = new Set([
    "124071889", "125108697", "122287675", "021000018", "067092886", "042287027",
    "103101195", "103113315", "031101279", "091302966", "031919225", "114909165",
    "036076299", "051504739", "031100649", "256072691", "124303162", "124303120",
    "101089742", "114903174", "114924742", "084106768", "071922476", "122244184",
    "124085244", "073972181", "091409669", "273970116", "026014928", "084003997",
    "125109006", "091408843", "121000248", "071922457", "062201601", "264171241",
    "096017418", "041215663", "063192874", "124303201", "113024588", "113011258"
  ]);

  const GOALS = [
    { id: "debt", label: "Pay off cards", range: "$2k – $25k", preset: 3000, art: "spot-cards.png" },
    { id: "emergency", label: "Emergency cash", range: "$500 – $5k", preset: 2000, art: "spot-emergency.png" },
    { id: "home", label: "Home & auto fix", range: "$1k – $15k", preset: 5000, art: "spot-home-auto.png" },
    { id: "bills", label: "Everyday bills", range: "$300 – $3k", preset: 1200, art: "spot-bills.png" }
  ];

  const PRIORITIES = [
    { id: "cost", label: "Lowest total cost", desc: "Pay less interest and fees overall", art: "prio-1-total.png" },
    { id: "monthly", label: "Lowest monthly payment", desc: "Keep each monthly bill smaller", art: "prio-2-monthly.png" },
    { id: "fast", label: "Pay off faster", desc: "Shorter term to clear debt sooner", art: "prio-3-fast.png" },
    { id: "flex", label: "Flexible credit", desc: "Broader score eligibility across lenders", art: "prio-4-flex.png" }
  ];

  const CREDITS = [
    { id: "excellent", label: "Excellent", desc: "720 or above", rank: 3 },
    { id: "good", label: "Good", desc: "660 – 719", rank: 2 },
    { id: "fair", label: "Fair", desc: "580 – 659", rank: 1 },
    { id: "needs_work", label: "Needs work", desc: "Below 580", rank: 0 },
    { id: "not_sure", label: "Not sure", desc: "You can still compare options", rank: 1 }
  ];

  const SCREEN_CATALOG = {
    "01": { title: "启动页-品牌手绘开屏页", note: "冷启动开屏页（1.2s 自动切入首页，也可点击立即跳过）。" },
    "02": { title: "首页-状态A：新客探索态", note: "点击 4 大借款用途卡进入真实滑块选额，或直接点击中部 Bara 输入框打字（移动端自动唤起系统真键盘）。" },
    "03": { title: "首页-状态B：草稿续填态", note: "流程中点右上角 ✕ 退出即自动保存至此状态，实时展示当前金额与停留步数，支持一键恢复或清空重开。" },
    "04": { title: "首页-状态C：7天报价生效态", note: "展示有效获批机构与剩余天数；点击「Ask Bara」进入 06 真实报价 AI 对比页，或点机构打开签约页。" },
    "05": { title: "首页-状态D：报价已过期态", note: "过期报价自动禁用旧外部跳转链接，保留已填非敏感资料，点击一键直达 Step 5 重新确认软查询。" },
    "06": { title: "首页联动-已获批报价 AI 对比页", note: "顶部固定已获批机构快捷签约卡，底部输入框支持真实打字追问条款细节。" },
    "07": { title: "对话流-Bara 纯文字引导输入态", note: "已移除假键盘！直接点击真 <input> 唤起系统键盘打字，支持点选示例句、追加标签；输入 9 位 SSN 实时触发本地拦截。" },
    "08": { title: "对话流-AI 五项理解确认卡", note: "结构化回显用途、金额、月供预算、期望期限、自评信用；点击任意行 Edit 打开底部真实编辑抽屉。" },
    "09": { title: "对话流-确认卡底部单行编辑抽屉", note: "移动端底部停靠编辑坞（预设胶囊 + 真实数字输入框 + 单一 Done 确认键，无 PC 式 Cancel/Save）。" },
    "10": { title: "对话流 Step 1-选金额（真实可拖拽滑块）", note: "支持鼠标/手指丝滑拖拽金额滑块、点击 −/+ 步进、点击预设胶囊，或直接点击大数字输入精确金额！" },
    "11": { title: "对话流 Step 2-还款偏好（标准 Radio）", note: "定制手绘图标 + 标准圆形单选框 Radio（⦿ / ◯），点选后决定比较页默认排序。" },
    "12": { title: "对话流 Step 3-自评信用（标准 Radio）", note: "明确提示自评不查征信，5 档标准单选（Not sure 有效可继续）。" },
    "13": { title: "对话流 Step 4a-前置邮箱与主流程示例比价", note: "邮箱框内置拼写纠错（如输入 gmial.com 自动提示）；机构卡按所选金额实时重算月供与利息，支持排序切换与多选。" },
    "14": { title: "对话流 Step 4b-主流程追问三点脉冲等待态", note: "发送比价问题后在主流程内展示 Bara 三点脉冲思考气泡（• • •），支持点击 ■ 随时中止。" },
    "15": { title: "对话流 Step 4c-多轮追问与真实滚动吸顶条", note: "向下滚动页面使上方机构卡滚出视口时，顶部自动吸顶悬停已选机构操作条（点 Show cards 滚回，点 Continue 进 Step 5）。" },
    "16": { title: "对话流 Step 5-三段资料手风琴与 SSN 软查询", note: "点击任一分段 Edit 展开真实表单（出生日期自动补斜杠、5位 ZIP 自动带出城市与州、SSN 眼睛显隐、协议勾选）。" },
    "17": { title: "协议弹窗-原生半屏条款抽屉", note: "支持切换 E-Sign / Privacy / FCRA 三个法务条款页签阅读全文，关闭后绝不丢失底层表单输入与勾选态。" },
    "18": { title: "对话流 Step 6a-预审匹配结果与机构多选", note: "区分报价型与德州直连线索型，提前标出所需补充资料标签；若 Step 5 改为非 TX 州或军人身份，德州机构自动置灰。" },
    "19": { title: "对话流 Step 6b-德州直连四组完整补充资料", note: "全真控件：内置 42 条德州拒收 ABA 路由号黑名单（如 Chime 031101279）与模 10 校验、账号显隐及直存/时长软剔除逻辑。" },
    "20": { title: "对话流 Step 6c-投递结果与 5s 实时自动跳转", note: "主按钮内 5s 实时倒计时（点 Cancel 可随时取消），倒计时结束或点击立即拉起 Chrome Custom Tabs。" },
    "21": { title: "机构承接-Chrome Custom Tabs 内置浏览器签约", note: "展示真实机构安全域名、动态计算的 TILA 四格披露、可选 AutoPay 降息开关与真实电子签名输入框；点左上角 ✕ 返回原列表。" },
    "22": { title: "异常兜底A-第三方合作贷超推荐（PartnerOptions）", note: "直连未匹配但配置了合作贷超时展示（含 8s 可取消倒计时，排除源渠道防循环）。" },
    "23": { title: "异常兜底B-全部机构拒绝且未配置兜底贷超", note: "隐藏无意义的 7 天账户保存卡，提供「调低金额 / 核对税前收入 / NFCC 咨询」自救指引，点按钮保留资料重查。" },
    "24": { title: "账户Tab-未登录访客态（手绘7天档案夹）", note: "展示脱敏保存价值说明与宽行距合规菜单（支持打开 CCPA 隐私偏好开关与披露抽屉）。" },
    "25": { title: "账户Tab-已登录态（原生 M3 开关）", note: "4 项真实可切换的 Material 3 Switch 开关（指纹/面容解锁、7天到期提醒、申请提醒邮件、月度动态）与退出登录。" },
    "26": { title: "账户注册-状态A：发送验证码前填表态", note: "真实邮箱与密码框（含眼睛显隐、12 位强度实时校验、确认密码比对与条款勾选）。" },
    "27": { title: "账户注册-状态B：42s 倒计时与 6 格真实验证码", note: "6 个真实数字输入框（支持键盘连续输入、退格回跳、一键粘贴 6 位码）+ 纯文本倒计时。" },
    "28": { title: "账户注册-状态C：倒计时结束无边框纯文字重发", note: "倒计时归零切换为无边框纯文字链 ↻ Resend code；点击 Verify 完成后弹出指纹/面容开启引导。" },
    "29": { title: "账户安全-首次注册/登录后引导开启指纹与面容", note: "应用内 Opt-in 半屏引导（基于 Android USE_BIOMETRIC 普通权限，零相机运行时权限弹窗）。" },
    "30": { title: "账户登录-Android 原生 BiometricPrompt 双模态弹窗", note: "点击指纹或面容图标模拟硬件验证通过；点击 Use password instead 收起弹窗直接输入真实账号密码。" },
    "31": { title: "账户找回密码-重置链接已发送确认态", note: "可输入任意邮箱发送重置邮件，展示防枚举统一文案与无边框纯文字重发链。" },
    "32": { title: "状态与缺省-Step 6 预审轮询等待态", note: "手绘水豚沙漏等待动效，逐家状态由 Pending 变为 Ready，防重复外发。" },
    "33": { title: "状态与缺省-机构连接超时与弱网安抚态", note: "明确提示“This is not a credit decision”，展示本地草稿安全徽章并支持幂等重试。" },
    "34": { title: "状态与缺省-预审无匹配且无贷超调额引导", note: "一键将借款金额调低至更容易匹配的 $1,500 并保留已填个人资料。" },
    "35": { title: "状态与缺省-AI 输入框 SSN 与卡号实时脱敏拦截", note: "本地正则拦截 9 位 SSN 或银行卡号，绝不外发大模型，同时保留信用分档位换算结果继续流程。" },
    "36": { title: "状态与缺省-表单字段与验证码赤陶红报错规范", note: "真实触发 #B4432C 暖赤陶红字段报错（无效 SSN、错误 ABA 路由号、错误验证码），用户在输入框一旦修改立即自动消错！" }
  };

  const DIR_GROUPS = [
    { title: "一、启动与首页四态 (01–06)", ids: ["01", "02", "03", "04", "05", "06"] },
    { title: "二、Bara 纯文字 AI 与对话流 (07–15)", ids: ["07", "08", "09", "10", "11", "12", "13", "14", "15"] },
    { title: "三、资料分层、德州直连与承接 (16–23)", ids: ["16", "17", "18", "19", "20", "21", "22", "23"] },
    { title: "四、账户、三态注册与指纹面容 (24–31)", ids: ["24", "25", "26", "27", "28", "29", "30", "31"] },
    { title: "五、轮询、弱网、脱敏与报错 (32–36)", ids: ["32", "33", "34", "35", "36"] }
  ];

  const SCENARIOS = [
    { id: "02", title: "🚀 新客卡片+滑块进件全流程", desc: "02 选用途 → 10 拖拽滑块选额 → 11..13 比价 → 16 填表授权 → 18..21 签约" },
    { id: "07", title: "✨ Bara 纯文字真键盘输入与确认卡", desc: "07 真输入框打字/防 SSN → 08 五项确认卡 → 09 底部单行真输入编辑" },
    { id: "13", title: "💬 比价多轮追问与真实滚动吸顶条", desc: "13 动态重算月供/追问 → 14 三点等待气泡 → 15 向下滚动自动吸顶" },
    { id: "19", title: "🤠 德州直连四组表单与 42 条 ABA 校验", desc: "19 测试真实路由号校验（含 Chime 黑名单拦截）与直存/时长软剔除" },
    { id: "04", title: "🏠 首页状态 C 联动已获批报价 AI 对比", desc: "04 7天生效态点 Ask Bara → 06 真实报价多轮问答 → 21 内置浏览器签约" },
    { id: "26", title: "🔐 三态 6 格真验证码注册与指纹/面容", desc: "26 填密码 → 27/28 真 6 格验证码输入与纯文字重发 → 29/30 生物识别" },
    { id: "23", title: "🛡 全拒无贷超自救态 & 36 实时报错消错", desc: "23 投递全拒无贷超调额自救 / 36 真实输入框赤陶红校验与输入即消错" }
  ];

  // =========================================================================
  // REACTIVE APPLICATION STATE
  // =========================================================================
  const app = {
    activeSpecId: "01",
    screen: "splash",         // "splash" | "home" | "saved_compare" | "flow" | "account" | "auth" | "forgot"
    homeState: "new",         // "new" (02) | "draft" (03) | "active" (04) | "expired" (05)
    flowStep: "amount",       // "ai_prompt"(07) | "ai_confirm"(08) | "ai_redacted"(35) | "amount"(10) | "priority"(11) | "credit"(12) | "email" | "compare"(13-15) | "details"(16/36) | "checking"(32) | "results"(18) | "tx_details"(19) | "delivery"(20) | "partner_fallback"(22) | "all_declined"(23) | "conn_error"(33) | "no_match"(34)

    // Loan Demand
    purpose: "debt",
    amount: 3000,
    monthlyBudget: 150,       // null means no limit
    desiredTerm: null,        // e.g. 24
    priority: "cost",
    credit: "fair",
    sortBy: "cost",

    // AI Chat & Compare Q&A
    promptText: "",
    lastParsedPrompt: "I need $3,000 to pay off cards, can pay around $150 a month",
    editingConfirmField: null, // null | "purpose" | "amount" | "budget" | "term" | "credit"
    compareEmailSubmitted: true,
    compareSelected: { cedar: true, bright: false, lonestar: true },
    compareQa: [],
    aiReplying: false,
    compareStickyVisible: false,
    savedOffersQa: [
      {
        q: "Compare my 2 accepted options — which one should I finish first?",
        a: "Both providers accepted your request. Cedar & Pine offers a predictable fixed monthly payment with zero prepayment penalty, while LoneStar Direct (TX) confirms your exact CAB fee schedule on its portal before you sign."
      }
    ],

    // Step 5 Shared Profile (Editable Real Form!)
    editingSection: null,     // null | "about" | "contact" | "income"
    profile: {
      email: "alex.rivera@gmail.com",
      firstName: "Alex",
      lastName: "Rivera",
      dob: "04/18/1991",
      isMilitary: false,
      phone: "(512) 555-0142",
      street: "1204 Elm Creek Dr",
      apt: "Apt 4B",
      zip: "78701",
      city: "Austin",
      state: "TX",
      employer: " Riverstone Logistics LLC",
      monthlyIncome: "4500",
      payFreq: 14,            // 7, 14, 15, 30
      ssn: "542-81-6742",
      showSsn: false,
      fcraConsent: true,
      // Step 6b Texas Direct Fields
      photoIdType: 2,         // 2, 11, 9, 20
      photoIdNumber: "TX38491027",
      showPhotoId: false,
      photoIdState: "TX",
      accountType: "C",       // "C" | "S"
      routingNumber: "111000025",
      accountNumber: "4829103847",
      showAccountNum: false,
      monthsWithBank: 24,     // 0, 3, 12, 24
      directDeposit: true,
      nextPayDate: "2026-12-26",
      monthsInEmployment: 12  // 0, 3, 12, 24
    },
    errors: {},               // fieldKey -> error message

    // Step 6 Precheck & Delivery
    matchedSelected: { cedar: true, lonestar: true },
    precheckOutcomeMode: "matched", // "matched" | "partner" | "no_match" | "conn_error" | "all_declined"
    deliveryCountdown: 5,
    deliveryAutoCancelled: false,
    partnerCountdown: 8,
    partnerAutoCancelled: false,

    // Account, Registration & Biometrics
    isSignedIn: false,
    biometricsEnabled: true,
    alertsPush: true,
    alertsEmail: true,
    alertsDigest: false,
    ccpaOptOut: false,
    authTab: "register",      // "register" | "login"
    regStep: "form",          // "form" (26) | "otp" (27/28)
    regUsername: "alex_rivera",
    regEmail: "alex.rivera@gmail.com",
    regPassword: "CalmLoan2026!",
    regConfirm: "CalmLoan2026!",
    showRegPwd: false,
    regTerms: true,
    otpDigits: ["4", "8", "2", "9", "", ""],
    otpCooldown: 42,
    otpError: "",
    loginEmail: "alex.rivera@gmail.com",
    loginPassword: "CalmLoan2026!",
    showLoginPwd: false,
    forgotEmail: "alex.rivera@gmail.com",
    forgotSent: true,

    // Overlays / Bottom Sheets
    policySheetTab: null,     // null | "esign" | "privacy" | "fcra" | "rates" | "ccpa"
    showBioOptIn: false,      // Screen 29
    showBioPrompt: false,     // Screen 30
    customTabLender: null,    // null | "cedar" | "lonestar" | "roundsky"
    tilaAutopay: false,
    tilaAgreed: false,
    tilaSignature: ""
  };

  let activeTimers = [];
  let toastTimeout = null;

  function clearTimers() {
    while (activeTimers.length) {
      const t = activeTimers.pop();
      clearTimeout(t);
      clearInterval(t);
    }
  }

  function later(fn, ms) {
    const id = setTimeout(fn, ms);
    activeTimers.push(id);
    return id;
  }

  function every(fn, ms) {
    const id = setInterval(fn, ms);
    activeTimers.push(id);
    return id;
  }

  function toast(msg, ms) {
    const el = document.getElementById("appToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.remove("show"), ms || 2400);
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function money(n) {
    return "$" + Math.round(Number(n) || 0).toLocaleString("en-US");
  }

  function goalObj(id) {
    return GOALS.find((g) => g.id === id) || GOALS[0];
  }

  function creditObj(id) {
    return CREDITS.find((c) => c.id === id) || CREDITS[2];
  }

  function calcMonthly(principal, aprPct, months, fee) {
    const P = Number(principal) || 3000;
    const r = (Number(aprPct) || 18.9) / 100 / 12;
    const n = Number(months) || 24;
    const m = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const mo = Math.round(m);
    const total = mo * n + (Number(fee) || 0);
    return { monthly: mo, total: total, cost: total - P };
  }

  function getQuoteLenders() {
    const P = app.amount;
    const cedar = calcMonthly(P, 18.9, 24, 0);
    const bright = calcMonthly(P, 24.99, 24, 0);
    const maple = calcMonthly(P, 15.9, 18, 0);
    const list = [
      {
        id: "cedar",
        mono: "C",
        color: "#1F4D3A",
        name: "Cedar & Pine",
        fullName: "Cedar & Pine Finance",
        apr: 18.9,
        term: 24,
        minRank: 1,
        minLabel: "Fair credit or better",
        ...cedar
      },
      {
        id: "bright",
        mono: "B",
        color: "#3B5978",
        name: "Brightpath Credit",
        fullName: "Brightpath Credit",
        apr: 24.99,
        term: 24,
        minRank: 0,
        minLabel: "All credit tiers",
        ...bright
      }
    ];
    if (creditObj(app.credit).rank >= 2 && P >= 1000) {
      list.push({
        id: "maple",
        mono: "M",
        color: "#7C4D2B",
        name: "Maple Installment",
        fullName: "Maple Installment Loans",
        apr: 15.9,
        term: 18,
        minRank: 2,
        minLabel: "Good credit (660+)",
        ...maple
      });
    }
    list.sort((a, b) => {
      if (app.sortBy === "monthly") return a.monthly - b.monthly;
      if (app.sortBy === "fast") return a.term - b.term || a.cost - b.cost;
      if (app.sortBy === "flex") return a.minRank - b.minRank || a.cost - b.cost;
      return a.cost - b.cost;
    });
    return list;
  }

  // =========================================================================
  // VALIDATION & GUARDRAIL HELPERS (Aligned with applicationFields.ts & 1128)
  // =========================================================================
  function hasSensitiveDigits(text) {
    if (!text) return false;
    if (/\b\d{3}[-\s]?\d{2}[-\s]?\d{4}\b/.test(text)) return true;
    const stripped = text.replace(/[\s-]/g, "");
    return /\d{9,19}/.test(stripped);
  }

  function scrubSensitiveDigits(text) {
    return String(text || "")
      .replace(/\b\d{3}[-\s]?\d{2}[-\s]?\d{4}\b/g, "")
      .replace(/\b[\d\s-]{9,22}\b/g, "")
      .replace(/\bssn\s*[:is]*\s*/gi, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function isValidABA(routing) {
    const v = String(routing || "").replace(/\D/g, "");
    if (v.length !== 9 || v === "000000000") return false;
    const weights = [3, 7, 1];
    let sum = 0;
    for (let i = 0; i < 9; i++) sum += Number(v[i]) * weights[i % 3];
    return sum % 10 === 0;
  }

  function isValidSSN(ssn) {
    const v = String(ssn || "").replace(/\D/g, "");
    return /^(?!000|666|9)[0-9]{3}(?!00)[0-9]{2}(?!0000)[0-9]{4}$/.test(v);
  }

  function formatPhoneInput(raw) {
    const d = String(raw || "").replace(/\D/g, "").slice(0, 10);
    if (d.length <= 3) return d;
    if (d.length <= 6) return "(" + d.slice(0, 3) + ") " + d.slice(3);
    return "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
  }

  function formatDobInput(raw) {
    const d = String(raw || "").replace(/\D/g, "").slice(0, 8);
    if (d.length <= 2) return d;
    if (d.length <= 4) return d.slice(0, 2) + "/" + d.slice(2);
    return d.slice(0, 2) + "/" + d.slice(2, 4) + "/" + d.slice(4);
  }

  function formatSsnInput(raw) {
    const d = String(raw || "").replace(/\D/g, "").slice(0, 9);
    if (d.length <= 3) return d;
    if (d.length <= 5) return d.slice(0, 3) + "-" + d.slice(3);
    return d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5);
  }

  function checkEmailTypo(email) {
    const m = String(email || "").trim().match(/^([^@\s]+)@([^@\s]+)$/);
    if (!m) return null;
    const fixes = {
      "gmial.com": "gmail.com",
      "gamil.com": "gmail.com",
      "gmail.co": "gmail.com",
      "yaho.com": "yahoo.com",
      "hotmial.com": "hotmail.com",
      "outlok.com": "outlook.com"
    };
    const dom = m[2].toLowerCase();
    return fixes[dom] ? m[1] + "@" + fixes[dom] : null;
  }

  function isTxLocallyEligible() {
    const inc = Number(String(app.profile.monthlyIncome).replace(/\D/g, "")) || 0;
    return app.profile.state === "TX" && !app.profile.isMilitary && inc >= 3000;
  }

  function getTxPostExclusions() {
    const reasons = {};
    const aba = String(app.profile.routingNumber || "").replace(/\D/g, "");
    if (aba.length === 9 && TX_EXCLUDED_ABA.has(aba)) {
      reasons.routingNumber = "LoneStar Direct (TX) can’t send funds to this bank (prepaid/online routing excluded). Try another checking account.";
    }
    if (app.profile.monthsWithBank < 3) {
      reasons.monthsWithBank = "LoneStar Direct (TX) needs an account you’ve had for at least 3 months.";
    }
    if (!app.profile.directDeposit) {
      reasons.directDeposit = "LoneStar Direct (TX) needs your pay deposited directly into this account.";
    }
    if (app.profile.monthsInEmployment < 3) {
      reasons.monthsInEmployment = "LoneStar Direct (TX) needs at least 3 months at your current job.";
    }
    return reasons;
  }

  function parsePromptToDemand(text) {
    const t = String(text || "");
    app.lastParsedPrompt = t;

    // Extract monthly budget first ("$150/mo", "150 a month", "200 monthly")
    const mo = t.match(/\$?\s*([0-9]{2,4})\s*(?:\/\s*mo|a\s+month|per\s+month|monthly)/i);
    if (mo) app.monthlyBudget = Number(mo[1]);

    // Extract loan amount (excluding the monthly budget match)
    const cleanedForAmt = t.replace(/\$?\s*[0-9]{2,4}\s*(?:\/\s*mo|a\s+month|per\s+month|monthly)/gi, "");
    const am = cleanedForAmt.match(/\$\s*([0-9]{1,2}(?:,[0-9]{3})*|[0-9]+)\s*(k)?|\b([0-9]{1,2})\s*k\b|\b([3-9][0-9]{2}|[1-3][0-9]{4}|[1-9][0-9]{3})\b/i);
    if (am) {
      let v = 0;
      if (am[1]) v = Number(am[1].replace(/,/g, "")) * (am[2] ? 1000 : 1);
      else if (am[3]) v = Number(am[3]) * 1000;
      else if (am[4]) v = Number(am[4]);
      if (v >= 500 && v <= 35000) app.amount = Math.round(v / 100) * 100;
      else if (v > 35000) app.amount = 35000;
    }

    // Term
    const tm = t.match(/\b([1-5]?\d)\s*(?:months?|mos?)\b|\b([1-5])\s*years?\b/i);
    if (tm) app.desiredTerm = tm[1] ? Number(tm[1]) : Number(tm[2]) * 12;

    // Purpose
    if (/emergency|medical|urgent|hospital/i.test(t)) app.purpose = "emergency";
    else if (/home|roof|kitchen|car|auto|truck|repair|fix/i.test(t)) app.purpose = "home";
    else if (/bill|rent|utilit|grocer/i.test(t)) app.purpose = "bills";
    else if (/card|debt|consolidat/i.test(t)) app.purpose = "debt";

    // Credit
    if (/excellent|7[2-9]\d|8[0-5]\d/i.test(t)) app.credit = "excellent";
    else if (/good|6[6-9]\d|7[01]\d/i.test(t)) app.credit = "good";
    else if (/fair|5[89]\d|6[0-5]\d/i.test(t)) app.credit = "fair";
    else if (/needs work|poor|bad|5[0-7]\d/i.test(t)) app.credit = "needs_work";
    else if (/not sure|no credit/i.test(t)) app.credit = "not_sure";
  }

  // =========================================================================
  // JUMP TO ANY OF THE 36 PRD STATES (01 .. 36) WITH REAL LIVE CONTROLS
  // =========================================================================
  function jumpToState(id, skipHash) {
    clearTimers();
    app.activeSpecId = id;
    app.policySheetTab = null;
    app.showBioOptIn = false;
    app.showBioPrompt = false;
    app.customTabLender = null;
    app.editingConfirmField = null;
    app.errors = {};

    switch (id) {
      case "01":
        app.screen = "splash";
        later(() => {
          if (app.screen === "splash") jumpToState("02");
        }, 1250);
        break;
      case "02":
        app.screen = "home";
        app.homeState = "new";
        break;
      case "03":
        app.screen = "home";
        app.homeState = "draft";
        break;
      case "04":
        app.screen = "home";
        app.homeState = "active";
        break;
      case "05":
        app.screen = "home";
        app.homeState = "expired";
        break;
      case "06":
        app.screen = "saved_compare";
        break;
      case "07":
        app.screen = "flow";
        app.flowStep = "ai_prompt";
        break;
      case "08":
        app.screen = "flow";
        app.flowStep = "ai_confirm";
        break;
      case "09":
        app.screen = "flow";
        app.flowStep = "ai_confirm";
        app.editingConfirmField = "budget";
        break;
      case "10":
        app.screen = "flow";
        app.flowStep = "amount";
        break;
      case "11":
        app.screen = "flow";
        app.flowStep = "priority";
        break;
      case "12":
        app.screen = "flow";
        app.flowStep = "credit";
        break;
      case "13":
        app.screen = "flow";
        app.flowStep = "compare";
        app.aiReplying = false;
        app.compareStickyVisible = false;
        break;
      case "14":
        app.screen = "flow";
        app.flowStep = "compare";
        if (!app.compareQa.length) {
          app.compareQa.push({
            q: "Why is Cedar cheaper overall than Brightpath?",
            a: "Cedar’s 18.90% APR costs less in total interest over 24 months while keeping your monthly payment predictable."
          });
        }
        app.aiReplying = true;
        app.pendingQuestion = "What if I want to pay the loan off early?";
        later(() => {
          if (app.aiReplying) finishAiCompareReply();
        }, 1600);
        break;
      case "15":
        app.screen = "flow";
        app.flowStep = "compare";
        app.aiReplying = false;
        app.compareQa = [
          {
            q: "Why is Cedar cheaper overall than Brightpath?",
            a: "On a " + money(app.amount) + " loan over 24 months, Cedar’s 18.90% APR saves you " +
               money(calcMonthly(app.amount, 24.99, 24, 0).cost - calcMonthly(app.amount, 18.9, 24, 0).cost) +
               " in total interest compared with Brightpath’s 24.99% APR."
          },
          {
            q: "What if I want to pay the loan off early?",
            a: "None of our direct US lenders charge prepayment penalties. Paying extra toward principal lowers your remaining interest right away."
          }
        ];
        app.compareStickyVisible = true;
        break;
      case "16":
        app.screen = "flow";
        app.flowStep = "details";
        app.editingSection = null;
        break;
      case "17":
        if (app.screen === "splash") {
          app.screen = "flow";
          app.flowStep = "details";
        }
        app.policySheetTab = "fcra";
        break;
      case "18":
        app.screen = "flow";
        app.flowStep = "results";
        break;
      case "19":
        app.screen = "flow";
        app.flowStep = "tx_details";
        break;
      case "20":
        app.screen = "flow";
        app.flowStep = "delivery";
        startDeliveryTimer();
        break;
      case "21":
        if (app.screen === "splash") {
          app.screen = "flow";
          app.flowStep = "delivery";
        }
        app.deliveryAutoCancelled = true;
        app.customTabLender = "cedar";
        app.tilaSignature = app.profile.firstName + " " + app.profile.lastName;
        break;
      case "22":
        app.screen = "flow";
        app.flowStep = "partner_fallback";
        startPartnerTimer();
        break;
      case "23":
        app.screen = "flow";
        app.flowStep = "all_declined";
        break;
      case "24":
        app.isSignedIn = false;
        app.screen = "account";
        break;
      case "25":
        app.isSignedIn = true;
        app.screen = "account";
        break;
      case "26":
        app.screen = "auth";
        app.authTab = "register";
        app.regStep = "form";
        break;
      case "27":
        app.screen = "auth";
        app.authTab = "register";
        app.regStep = "otp";
        app.otpCooldown = 42;
        startOtpTimer();
        break;
      case "28":
        app.screen = "auth";
        app.authTab = "register";
        app.regStep = "otp";
        app.otpCooldown = 0;
        app.otpDigits = ["4", "8", "2", "9", "1", "6"];
        break;
      case "29":
        app.isSignedIn = true;
        app.screen = "account";
        app.showBioOptIn = true;
        break;
      case "30":
        app.screen = "auth";
        app.authTab = "login";
        app.showBioPrompt = true;
        break;
      case "31":
        app.screen = "forgot";
        app.forgotSent = true;
        break;
      case "32":
        app.screen = "flow";
        app.flowStep = "checking";
        later(() => {
          if (app.screen === "flow" && app.flowStep === "checking") {
            const nextMap = {
              matched: "18",
              partner: "22",
              all_declined: "23",
              conn_error: "33",
              no_match: "34"
            };
            jumpToState(nextMap[app.precheckOutcomeMode] || "18");
            app.precheckOutcomeMode = "matched";
          }
        }, 1500);
        break;
      case "33":
        app.screen = "flow";
        app.flowStep = "conn_error";
        break;
      case "34":
        app.screen = "flow";
        app.flowStep = "no_match";
        break;
      case "35":
        app.screen = "flow";
        app.flowStep = "ai_redacted";
        app.credit = "fair";
        break;
      case "36":
        app.screen = "flow";
        app.flowStep = "details";
        app.editingSection = "contact";
        app.profile.ssn = "000-12-3456";
        app.profile.phone = "(012) 555-0199";
        app.profile.fcraConsent = false;
        app.errors = {
          phone: "Area codes don’t start with 0 or 1.",
          ssn: "This isn’t a valid Social Security number (cannot start with 000, 666, or 9).",
          fcraConsent: "Check the box above to authorize a soft credit inquiry."
        };
        break;
      default:
        app.screen = "home";
        app.homeState = "new";
    }

    render();

    // Auto-focus real inputs where appropriate
    if (id === "07") {
      setTimeout(() => {
        const inp = document.getElementById("baraMainPromptInput");
        if (inp) inp.focus();
      }, 60);
    } else if (id === "15") {
      setTimeout(() => {
        const sc = document.getElementById("flowScrollArea");
        if (sc) sc.scrollTop = sc.scrollHeight;
      }, 40);
    }

    if (!skipHash) {
      const nextHash = "#s=" + id;
      if (location.hash !== nextHash) history.replaceState(null, "", nextHash);
    }
  }

  function startDeliveryTimer() {
    clearTimers();
    const acceptedCount = (app.matchedSelected.cedar ? 1 : 0) + (app.matchedSelected.lonestar && isTxLocallyEligible() ? 1 : 0);
    app.deliveryCountdown = acceptedCount > 1 ? 10 : 5;
    app.deliveryAutoCancelled = false;
    every(() => {
      if (app.screen !== "flow" || app.flowStep !== "delivery" || app.deliveryAutoCancelled || app.customTabLender) return;
      app.deliveryCountdown -= 1;
      if (app.deliveryCountdown <= 0) {
        clearTimers();
        app.homeState = "active";
        app.activeSpecId = "21";
        app.customTabLender = "cedar";
        render();
        toast("已在 Chrome Custom Tabs 内打开机构签约页（点左上角 ✕ 可返回原列表）");
      } else {
        const btn = document.getElementById("btnDeliveryAuto");
        const hint = document.getElementById("txtDeliveryCountdown");
        if (btn) btn.textContent = "Continue to Cedar & Pine (" + app.deliveryCountdown + "s) ↗";
        if (hint) hint.textContent = "Auto-opening secure review in " + app.deliveryCountdown + "s…";
      }
    }, 1000);
  }

  function startPartnerTimer() {
    clearTimers();
    app.partnerCountdown = 8;
    app.partnerAutoCancelled = false;
    every(() => {
      if (app.screen !== "flow" || app.flowStep !== "partner_fallback" || app.partnerAutoCancelled || app.customTabLender) return;
      app.partnerCountdown -= 1;
      if (app.partnerCountdown <= 0) {
        clearTimers();
        app.customTabLender = "roundsky";
        app.activeSpecId = "21";
        render();
      } else {
        const btn = document.getElementById("btnPartnerAuto");
        if (btn) btn.textContent = "Check Round Sky (" + app.partnerCountdown + "s) ↗";
      }
    }, 1000);
  }

  function startOtpTimer() {
    clearTimers();
    every(() => {
      if (app.screen !== "auth" || app.regStep !== "otp") return;
      if (app.otpCooldown > 0) {
        app.otpCooldown -= 1;
        if (app.otpCooldown === 0) {
          app.activeSpecId = "28";
          render();
        } else {
          const el = document.getElementById("otpTimerLabel");
          if (el) el.textContent = "Resend in " + app.otpCooldown + "s";
        }
      }
    }, 1000);
  }

  function finishAiCompareReply() {
    const q = app.pendingQuestion || "What if I want to pay the loan off early?";
    app.aiReplying = false;
    app.pendingQuestion = "";
    const cedar = calcMonthly(app.amount, 18.9, 24, 0);
    const bright = calcMonthly(app.amount, 24.99, 24, 0);
    let ans = "For your " + money(app.amount) + " comparison, Cedar & Pine is estimated at $" + cedar.monthly + "/mo ($" + cedar.total.toLocaleString() + " total) vs. Brightpath at $" + bright.monthly + "/mo ($" + bright.total.toLocaleString() + " total) — a difference of " + money(bright.cost - cedar.cost) + " in total interest.";
    if (/early|prepay|penalty/i.test(q)) {
      ans = "None of our participating US personal loan lenders charge prepayment penalties. Paying extra toward principal reduces remaining interest.";
    } else if (/credit|score|hurt|soft/i.test(q)) {
      ans = "Comparing examples and running Step 5 prequalification uses a soft credit inquiry only — zero impact on your FICO score.";
    } else if (/monthly|budget/i.test(q)) {
      const limit = app.monthlyBudget || 150;
      ans = cedar.monthly <= limit
        ? "Cedar’s estimated $" + cedar.monthly + "/mo fits within your $" + limit + "/mo budget target over 24 months."
        : "At " + money(app.amount) + ", 24-month payments start around $" + cedar.monthly + "/mo. Lowering the loan amount or choosing a 36-month term on the lender site can bring monthly bills under $" + limit + "/mo.";
    }
    app.compareQa.push({ q: q, a: ans });
    app.activeSpecId = "15";
    render();
    setTimeout(() => {
      const sc = document.getElementById("flowScrollArea");
      if (sc) sc.scrollTo({ top: sc.scrollHeight, behavior: "smooth" });
    }, 40);
  }

  // =========================================================================
  // SVG ICON HELPERS
  // =========================================================================
  const ICO = {
    sparkle: '<svg style="width:1rem;height:1rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>',
    up: '<svg style="width:0.9375rem;height:0.9375rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>',
    back: '<svg style="width:1.1875rem;height:1.1875rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>',
    close: '<svg style="width:1.125rem;height:1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>',
    check: '<svg style="width:0.8125rem;height:0.8125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    shield: '<svg style="width:0.8125rem;height:0.8125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
    home: '<svg style="width:1.1875rem;height:1.1875rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5z"/></svg>',
    user: '<svg style="width:1.1875rem;height:1.1875rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/></svg>',
    fp: '<svg style="width:1.625rem;height:1.625rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 11c0 3.5-1.5 6.5-4 8.5"/><path d="M12 11a2 2 0 0 1 4 0c0 3.5-1.2 7-3.5 9.5"/><path d="M8 11a4 4 0 0 1 8 0"/><path d="M5 11a7 7 0 0 1 14 0c0 2.5-.6 5-1.8 7"/><path d="M8.5 15.5c-.8 1.5-1.8 2.8-3 3.8"/></svg>',
    face: '<svg style="width:1.625rem;height:1.625rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 8V6a2 2 0 0 1 2-2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M20 16v2a2 2 0 0 1-2 2h-2"/><path d="M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/><path d="M12 10v3h-1"/><path d="M9.5 16c1.5 1.3 3.5 1.3 5 0"/></svg>',
    curveArrow: '<svg style="width:1.1875rem;height:0.8125rem" viewBox="0 0 22 14" fill="none" stroke="#B7AEA0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9.5c5-4.8 11-4.8 17-1"/><path d="M16 4.8L19.5 8.5 15.3 10.8"/></svg>'
  };

  // =========================================================================
  // VIEW RENDERERS
  // =========================================================================
  function renderBottomTabs(activeTab) {
    return `
      <nav class="m3-tabbar" aria-label="Bottom Navigation">
        <div class="m3-tabs-row">
          <button type="button" class="m3-tab-btn ${activeTab === "home" ? "active" : ""}" data-act="tab-home">
            <span class="m3-pill">${ICO.home}</span>
            <span>Home</span>
          </button>
          <button type="button" class="m3-tab-btn ${activeTab === "account" ? "active" : ""}" data-act="tab-account">
            <span class="m3-pill">${ICO.user}</span>
            <span>Account</span>
          </button>
        </div>
        <div class="gesture-bar"><i></i></div>
      </nav>`;
  }

  function renderGpFooter() {
    return `
      <div class="gp-footer">
        <div>61 days – 60 mos · 5.99%–35.99% APR · Free to explore · <button type="button" class="gp-link" data-act="open-policy" data-tab="rates">Disclosures ›</button></div>
        <div>Example: $3,000 over 24 mos at 18.90% APR ($0–$120 fee) = $146/mo ($3,504 total).</div>
      </div>`;
  }

  function renderBaraComposer(inputId, placeholder, quickChips) {
    const blocked = hasSensitiveDigits(app.promptText);
    const chipsHtml = (quickChips || [])
      .map((c) => `<button type="button" class="q-chip" data-act="quick-chip" data-val="${esc(c.val)}" data-mode="${esc(c.mode || "fill")}">${esc(c.label)}</button>`)
      .join("");

    return `
      <div class="bottom-dock">
        ${blocked ? `
          <div style="background:var(--err-bg);border:1px solid var(--err);border-radius:0.6875rem;padding:0.5rem 0.625rem;margin-bottom:0.4375rem;display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
            <span style="font-size:0.7rem;font-weight:700;color:var(--err);line-height:1.35;">🛡 Looks like an SSN or account #. Not sent — enter SSN securely in Step 5.</span>
            <button type="button" class="q-chip" style="border-color:var(--err);color:var(--err);background:#FFF;" data-act="scrub-input" data-target="${inputId}">Remove digits</button>
          </div>` : (chipsHtml ? `<div class="quick-chips-scroll">${chipsHtml}</div>` : "")}
        <form data-act="composer-submit" data-target="${inputId}" style="margin:0;">
          <div class="composer-pill ${blocked ? "is-error" : ""}">
            <span class="sparkle-ico">${ICO.sparkle}</span>
            <input id="${inputId}" class="composer-input" type="text" maxlength="300" autocomplete="off"
              value="${esc(app.promptText)}" placeholder="${esc(placeholder)}" />
            <button type="submit" class="send-circle" ${blocked ? "disabled" : ""} aria-label="Send to Bara">${ICO.up}</button>
          </div>
        </form>
        <div class="guard-hint">🔒 Don’t include your SSN or bank details in chat.</div>
        <div class="gesture-bar" style="height:0.75rem;"><i></i></div>
      </div>`;
  }

  function renderSplash() {
    return `
      <div class="app-view">
        <div class="splash-stage" data-act="skip-splash" title="Tap anywhere to enter Home">
          <div></div>
          <div>
            <div class="splash-hero-art bara-breathe"></div>
            <h1 class="splash-wordmark">Credybara</h1>
            <p class="splash-tagline">Compare real US loans at your own pace.</p>
          </div>
          <div style="width:100%;">
            <div class="splash-loader"><i></i></div>
            <div class="trust-pill">${ICO.shield} Soft check only · Direct US lenders</div>
            <div class="gesture-bar" style="margin-top:0.625rem;"><i></i></div>
          </div>
        </div>
      </div>`;
  }

  function renderHome() {
    const g = goalObj(app.purpose);
    const cedar = calcMonthly(app.amount, 15.5, 24, 0);
    let mainContent = "";

    if (app.homeState === "new") {
      const blocked = hasSensitiveDigits(app.promptText);
      mainContent = `
        <div class="bara-hero-row">
          <div class="bara-live-stage">
            <span class="bara-ground-shadow" aria-hidden="true"></span>
            <div class="bara-mascot-lg bara-breathe"></div>
          </div>
          <div class="comic-bubble">
            <b>Hi! I’m Bara. Need a loan?</b>
            <span>Tap a goal or tell me your plan. Checking options won’t hurt your credit.</span>
          </div>
        </div>

        <div class="bento-tray">
          <div class="tray-head">
            <b>What do you need it for?</b>
            <span>$500 – $35,000</span>
          </div>
          <div class="goal-grid">
            ${GOALS.map((item) => `
              <button type="button" class="goal-card" data-act="pick-goal" data-goal="${item.id}">
                <b>${esc(item.label)}</b>
                <span class="goal-range">${esc(item.range)}</span>
                <i class="goal-arch" aria-hidden="true"></i>
                <i class="goal-art" style="background-image:url('${item.art}')"></i>
              </button>`).join("")}
          </div>
          <form data-act="home-bara-submit" style="margin:0;">
            <div class="home-composer-card ${blocked ? "is-error" : ""}">
              <span class="sparkle-ico">${ICO.sparkle}</span>
              <input id="homeBaraInput" class="composer-input" type="text" maxlength="300" autocomplete="off"
                value="${esc(app.promptText)}" placeholder='Or tell Bara: "$3k for cards, ~$150/mo"' />
              <button type="submit" class="home-send-sq" ${blocked ? "disabled" : ""} aria-label="Send">${ICO.up}</button>
            </div>
          </form>
          ${blocked ? `<div class="field-err-msg" style="padding:0.25rem 0.375rem 0;">🛡 SSN / card digits blocked locally. <button type="button" class="gp-link" data-act="scrub-input" data-target="homeBaraInput">Remove digits</button></div>` : ""}
        </div>

        <div class="how-box">
          <div class="how-divider">How a calm check works</div>
          <div class="how-grid">
            <div class="how-item">
              <span class="how-stage"><em class="how-disc"></em><i style="background-image:url('how-1-plan.png')"></i></span>
              <b>Set your plan</b><span>Amount &amp; budget</span>
            </div>
            <span class="how-arrow" aria-hidden="true">${ICO.curveArrow}</span>
            <div class="how-item">
              <span class="how-stage"><em class="how-disc"></em><i style="background-image:url('how-2-compare.png')"></i></span>
              <b>Compare offers</b><span>Real APR &amp; cost</span>
            </div>
            <span class="how-arrow" aria-hidden="true">${ICO.curveArrow}</span>
            <div class="how-item">
              <span class="how-stage"><em class="how-disc"></em><i style="background-image:url('how-3-lender.png')"></i></span>
              <b>Finish direct</b><span>On lender’s site</span>
            </div>
          </div>
        </div>`;
    } else if (app.homeState === "draft") {
      const stepMap = {
        amount: [1, "Step 1 of 6 · Amount"],
        ai_prompt: [1, "Step 1 of 6 · Your plan"],
        ai_confirm: [1, "Step 1 of 6 · Confirm"],
        priority: [2, "Step 2 of 6 · Priority"],
        credit: [3, "Step 3 of 6 · Credit"],
        email: [4, "Step 4 of 6 · Email"],
        compare: [4, "Step 4 of 6 · Examples"],
        details: [5, "Step 5 of 6 · Your details"],
        tx_details: [6, "Step 6 of 6 · Lender details"]
      };
      const [sIdx, sLabel] = stepMap[app.flowStep] || [5, "Step 5 of 6 · Your details"];
      mainContent = `
        <div>
          <h2 style="margin:2px 0 0.1875rem;font-size:1.25rem;font-weight:800;">Pick up where you left off</h2>
          <p style="margin:0;font-size:0.7625rem;color:var(--muted);">Saved locally on this Android phone · ~1 min left.</p>
        </div>
        <div class="card-box" style="border:1.5px solid var(--green);">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:0.5625rem;">
            <div>
              <b style="font-size:1rem;font-weight:800;">${money(app.amount)} · ${esc(g.label)}</b>
              <span style="display:block;font-size:0.7188rem;color:var(--muted);margin-top:2px;">Paused at ${esc(sLabel)}</span>
            </div>
            <span class="tag-pick">Draft</span>
          </div>
          <div class="seg-track" style="margin-bottom:0.75rem;">
            ${[1, 2, 3, 4, 5, 6].map((n) => `<i class="seg-bar ${n <= sIdx ? "done" : ""}"></i>`).join("")}
          </div>
          <div style="background:var(--paper);border-radius:0.75rem;padding:0.5625rem 0.6875rem;margin-bottom:0.75rem;font-size:0.75rem;display:flex;flex-direction:column;gap:0.3125rem;">
            <div style="display:flex;justify-content:space-between;"><span>Step 1–3 · Need &amp; credit</span><b>${money(app.amount)} · ${esc(creditObj(app.credit).label)}</b></div>
            <div style="display:flex;justify-content:space-between;"><span>Soft credit check</span><b style="color:var(--green);">Not run yet</b></div>
          </div>
          <button type="button" class="btn-primary" data-act="resume-draft">Continue ${money(app.amount)} request →</button>
        </div>
        <button type="button" class="card-box" style="display:flex;align-items:center;justify-content:space-between;text-align:left;cursor:pointer;width:100%;" data-act="fresh-start">
          <div>
            <b style="display:block;font-size:0.825rem;">Start a new loan check</b>
            <span style="font-size:0.7063rem;color:var(--muted);">Replaces current draft and starts a fresh check</span>
          </div>
          <span style="font-size:1.125rem;color:var(--muted);">›</span>
        </button>`;
    } else if (app.homeState === "active") {
      mainContent = `
        <div>
          <h2 style="margin:2px 0 0.1875rem;font-size:1.25rem;font-weight:800;">2 lenders accepted your request</h2>
          <p style="margin:0;font-size:0.7625rem;color:var(--muted);">Valid for 6 more days · Finish signing on lender’s site.</p>
        </div>
        <div class="card-box" style="border:1.5px solid var(--green);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.625rem;">
            <b style="font-size:0.9375rem;">${money(app.amount)} · ${esc(g.label)}</b>
            <span class="tag-pick">2 Accepted · 6d left</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.5rem;margin-bottom:0.75rem;">
            <div style="display:flex;align-items:center;gap:0.5625rem;background:var(--paper);padding:0.5625rem 0.625rem;border-radius:0.75rem;cursor:pointer;" data-act="open-cct" data-lender="cedar">
              <span class="lc-monogram" style="background:#1F4D3A;">C</span>
              <div style="flex:1;min-width:0;">
                <b style="display:block;font-size:0.8125rem;">Cedar &amp; Pine Finance</b>
                <span style="font-size:0.7063rem;color:var(--muted);">Est. $${cedar.monthly}/mo · 24 mo · 15.50% APR</span>
              </div>
              <span style="font-size:0.75rem;font-weight:800;color:var(--green);">Open ↗</span>
            </div>
            <div style="display:flex;align-items:center;gap:0.5625rem;background:var(--paper);padding:0.5625rem 0.625rem;border-radius:0.75rem;cursor:pointer;" data-act="open-cct" data-lender="lonestar">
              <span class="lc-monogram" style="background:#7A4B27;">L</span>
              <div style="flex:1;min-width:0;">
                <b style="display:block;font-size:0.8125rem;">LoneStar Direct (TX)</b>
                <span style="font-size:0.7063rem;color:var(--muted);">TX CAB direct lender · Final terms on site</span>
              </div>
              <span style="font-size:0.75rem;font-weight:800;color:var(--green);">Open ↗</span>
            </div>
          </div>
          <button type="button" class="btn-primary" data-act="open-cct" data-lender="cedar">Continue to Cedar &amp; Pine ↗</button>
        </div>

        <button type="button" class="card-box" style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;width:100%;cursor:pointer;border:1.5px solid #CFE3D6;background:#F5FBF7;" data-act="go-state" data-id="06">
          <div style="display:flex;align-items:center;gap:0.5625rem;text-align:left;">
            <span class="bara-av-sm"></span>
            <b style="font-size:0.8125rem;color:var(--ink);">Ask Bara to compare these 2 options</b>
          </div>
          <span class="tag-pick" style="display:inline-flex;align-items:center;gap:0.25rem;padding:0.25rem 0.625rem;font-size:0.7188rem;">${ICO.sparkle} Ask</span>
        </button>

        <button type="button" class="card-box" style="display:flex;align-items:center;justify-content:space-between;text-align:left;cursor:pointer;width:100%;padding:0.6875rem 0.875rem;" data-act="fresh-start">
          <div>
            <b style="display:block;font-size:0.8125rem;">Start a new loan check</b>
            <span style="font-size:0.6875rem;color:var(--muted);">Need a different loan amount? Start fresh</span>
          </div>
          <span style="font-size:1.125rem;color:var(--muted);">›</span>
        </button>`;
    } else {
      mainContent = `
        <div>
          <h2 style="margin:2px 0 0.1875rem;font-size:1.25rem;font-weight:800;">Welcome back, ${esc(app.profile.firstName)}</h2>
          <p style="margin:0;font-size:0.7625rem;color:var(--muted);">Your saved estimates from Nov 28 have expired.</p>
        </div>
        <div class="card-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
            <div>
              <b style="font-size:0.9375rem;">${money(app.amount)} · ${esc(g.label)}</b>
              <span style="display:block;font-size:0.7rem;color:var(--muted);">2 prequalified offers · Expired Dec 5</span>
            </div>
            <span style="font-size:0.6562rem;font-weight:800;padding:0.1875rem 0.5rem;border-radius:6.1875rem;background:#EFEAE0;color:var(--muted);">Expired</span>
          </div>
          <p style="font-size:0.75rem;color:var(--ink-2);line-height:1.45;margin:0 0 0.75rem;">
            Lender rates update weekly and expired links are disabled for your protection. Your profile details are saved — re-checking takes 1 tap and won’t hurt your credit score.
          </p>
          <button type="button" class="btn-primary" data-act="go-state" data-id="16">Check current ${money(app.amount)} options →</button>
          <button type="button" class="btn-text" style="width:100%;margin-top:0.3125rem;" data-act="go-state" data-id="10">Or change loan amount &amp; goal</button>
        </div>
        <div class="card-box" style="padding:0.6875rem 0.8125rem;">
          <b style="display:block;font-size:0.75rem;color:var(--muted);margin-bottom:0.4375rem;">PAST ACTIVITY</b>
          <div style="display:flex;justify-content:space-between;font-size:0.75rem;padding:0.3125rem 0;border-bottom:1px solid #EFEAE0;">
            <span>${money(app.amount)} · ${esc(g.label)} (Nov 28)</span><span style="color:var(--muted);">Expired</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:0.75rem;padding:0.3125rem 0 0;">
            <span>$1,500 · Car repair (Oct 12)</span><span style="color:var(--green);font-weight:700;">Visited lender</span>
          </div>
        </div>`;
    }

    return `
      <div class="app-view">
        <div class="home-topbar">
          <span class="brand-word">Credybara</span>
          <span class="soft-badge">${ICO.shield} No credit impact</span>
        </div>
        <div class="scroll-y">
          <div class="home-body">${mainContent}</div>
        </div>
        ${renderGpFooter()}
        ${renderBottomTabs("home")}
      </div>`;
  }

  function renderSavedOffersCompare() {
    const cedar = calcMonthly(app.amount, 15.5, 24, 0);
    return `
      <div class="app-view">
        <div class="flow-header">
          <div class="fh-top" style="margin-bottom:0;">
            <div class="fh-left">
              <button type="button" class="icon-btn" data-act="go-state" data-id="04" aria-label="Back">${ICO.back}</button>
              <span class="bara-av-sm"></span>
              <span class="fh-title">Bara · Saved offers</span>
            </div>
            <span class="tag-pick">2 Accepted · 6d left</span>
          </div>
        </div>
        <div class="sticky-pick-bar">
          <div class="spb-info" data-act="open-cct" data-lender="cedar">
            <b>${money(app.amount)} · ${esc(goalObj(app.purpose).label)}</b>
            <span>Cedar ($${cedar.monthly}/mo) · LoneStar (TX)</span>
          </div>
          <button type="button" class="spb-cta" data-act="open-cct" data-lender="cedar">Finish Cedar ↗</button>
        </div>
        <div id="savedCompareScroll" class="scroll-y">
          <div class="stream-pad">
            ${app.savedOffersQa.map((item, idx) => `
              <div class="msg-user"><div class="user-bubble">${esc(item.q)}</div></div>
              <div class="msg-bara">
                <span class="bara-av-sm"></span>
                <div class="bara-bubble">
                  ${esc(item.a)}
                  <small>Based on your saved results · Final contract terms set on lender site.</small>
                </div>
              </div>
              ${idx === 0 ? `
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
                  <div class="card-box" style="padding:0.6875rem;border:1.5px solid var(--green);cursor:pointer;" data-act="open-cct" data-lender="cedar">
                    <span class="tag-pick">Lowest fixed cost</span>
                    <b style="display:block;font-size:0.8125rem;margin:0.375rem 0 2px;">Cedar &amp; Pine</b>
                    <b style="display:block;font-size:0.9375rem;color:var(--green);">$${cedar.monthly}/mo · 24m</b>
                    <span style="font-size:0.6875rem;color:var(--muted);">15.50% APR · $${cedar.total.toLocaleString()} total</span>
                  </div>
                  <div class="card-box" style="padding:0.6875rem;cursor:pointer;" data-act="open-cct" data-lender="lonestar">
                    <span class="stage-pill">TX direct CAB</span>
                    <b style="display:block;font-size:0.8125rem;margin:0.375rem 0 2px;">LoneStar (TX)</b>
                    <b style="display:block;font-size:0.8125rem;color:var(--ink);">Terms on portal</b>
                    <span style="font-size:0.6875rem;color:var(--muted);">Fast direct-deposit funding</span>
                  </div>
                </div>` : ""}
            `).join("")}
          </div>
        </div>
        ${renderBaraComposer("savedOffersInput", "Ask Bara anything about these 2 offers…", [
          { label: "Does checking both hurt credit?", val: "Does checking both links hurt my credit score?", mode: "send" },
          { label: "Can I pay off early?", val: "Is there any fee if I pay off early?", mode: "send" },
          { label: "Open LoneStar site ↗", val: "__OPEN_LONESTAR__", mode: "action" }
        ])}
      </div>`;
  }

  // =========================================================================
  // MAIN CONVERSATIONAL FLOW RENDERER (Steps 1 – 6 & All Exception States)
  // =========================================================================
  function getStepMeta() {
    switch (app.flowStep) {
      case "ai_prompt": return [1, "Step 1 of 6 · Your plan"];
      case "ai_confirm": return [1, "Step 1 of 6 · Confirm"];
      case "ai_redacted": return [3, "Step 3 of 6 · Privacy guard"];
      case "amount": return [1, "Step 1 of 6 · Amount"];
      case "priority": return [2, "Step 2 of 6 · Priority"];
      case "credit": return [3, "Step 3 of 6 · Credit"];
      case "email": return [4, "Step 4 of 6 · Email"];
      case "compare": return [4, "Step 4 of 6 · Examples"];
      case "details": return [5, "Step 5 of 6 · Details"];
      case "checking": return [6, "Step 6 of 6 · Checking"];
      case "results": return [6, "Step 6 of 6 · Results"];
      case "tx_details": return [6, "Step 6 of 6 · TX Direct"];
      case "delivery": return [6, "Complete · Accepted"];
      case "partner_fallback": return [6, "Partner options"];
      case "all_declined": return [6, "Step 6 of 6 · Result"];
      case "conn_error": return [6, "Connection issue"];
      case "no_match": return [6, "Step 6 of 6 · Results"];
      default: return [1, "Step 1 of 6"];
    }
  }

  function renderFlow() {
    const [stepNum, stageLabel] = getStepMeta();
    const g = goalObj(app.purpose);
    let bodyHtml = "";
    let footerDockHtml = "";

    // --- 07: Bara Pure-Text Prompt Entry (Real Input, Zero Fake Keyboard!) ---
    if (app.flowStep === "ai_prompt") {
      const examples = [
        "Need $3,000 to pay off cards, around $150/mo",
        "Need $2,000 emergency cash, fair credit",
        "Need $6,000 home repair, lowest total cost"
      ];
      bodyHtml = `
        <div class="msg-bara">
          <span class="bara-av-sm"></span>
          <div class="bara-bubble">
            Tell me what you need in plain words — <b>amount, goal, or monthly budget</b> — and I’ll pre-fill the steps for you.
          </div>
        </div>
        <div class="bento-tray">
          <div class="tray-head">
            <b>Tap an example or type below</b>
            <button type="button" class="gp-link" data-act="go-state" data-id="10">Or pick cards ›</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.5625rem;">
            ${examples.map((ex) => `
              <button type="button" class="card-box" style="padding:0.8125rem 0.875rem;text-align:left;cursor:pointer;display:flex;justify-content:space-between;align-items:center;border-radius:0.8125rem;" data-act="use-example" data-val="${esc(ex)}">
                <span style="font-size:0.8rem;font-weight:700;color:var(--ink);">“${esc(ex)}”</span>
                <span style="color:var(--green);font-weight:800;">↗</span>
              </button>`).join("")}
          </div>
        </div>`;
      footerDockHtml = renderBaraComposer("baraMainPromptInput", "Type your loan plan (click to summon keyboard)…", [
        { label: "+ Fair credit", val: ", fair credit", mode: "append" },
        { label: "+ Pay off in 24 mos", val: ", pay off in 24 mos", mode: "append" },
        { label: "🛡 Test SSN block", val: "My score is 620, SSN 123-45-6789", mode: "fill" }
      ]);
    }

    // --- 08 / 09: AI 5-Item Understanding Confirmation Card ---
    else if (app.flowStep === "ai_confirm") {
      const rows = [
        { key: "purpose", label: "Loan purpose", val: g.label },
        { key: "amount", label: "Loan amount", val: money(app.amount) },
        { key: "budget", label: "Monthly budget", val: app.monthlyBudget ? "Up to $" + app.monthlyBudget + " / mo" : "No monthly limit" },
        { key: "term", label: "Payoff time", val: app.desiredTerm ? app.desiredTerm + " months" : "No preference" },
        { key: "credit", label: "Estimated credit", val: creditObj(app.credit).label + " (" + creditObj(app.credit).desc + ")" }
      ];
      bodyHtml = `
        <div class="msg-user"><div class="user-bubble">${esc(app.lastParsedPrompt)}</div></div>
        <div class="card-box">
          <h3>Here’s what I understood</h3>
          <p class="card-sub">Review before continuing — tap any row to edit.</p>
          <div style="margin-bottom:0.8125rem;">
            ${rows.map((r) => `
              <div class="confirm-row ${app.editingConfirmField === r.key ? "editing" : ""}" data-act="edit-confirm-row" data-field="${r.key}">
                <div class="cr-left">
                  <span>${esc(r.label)}</span>
                  <b>${esc(r.val)}</b>
                </div>
                <span class="cr-edit-pill">${app.editingConfirmField === r.key ? "Editing" : "Edit"}</span>
              </div>`).join("")}
          </div>
          <button type="button" class="btn-primary" data-act="confirm-understood">Looks right — continue →</button>
        </div>`;
      footerDockHtml = renderBaraComposer("confirmChatInput", 'Type a change, e.g. "Make it $4,500"…', [
        { label: "Make it $2,500", val: "Make it $2,500", mode: "send" },
        { label: "Budget $200/mo", val: "Can pay $200/mo", mode: "send" },
        { label: "Good credit", val: "My credit is good", mode: "send" }
      ]);
    }

    // --- 35: Post-Redaction Local SSN Guardrail State ---
    else if (app.flowStep === "ai_redacted") {
      bodyHtml = `
        <div class="msg-user">
          <div class="user-bubble">
            My score is 620, SSN •••-••-••••
            <div style="font-size:0.6562rem;color:var(--err);margin-top:0.1875rem;font-weight:800;">🛡 9-digit number masked on device</div>
          </div>
        </div>
        <div class="card-box" style="border:1.5px solid var(--amber-bd);background:var(--amber-bg);">
          <b style="display:block;font-size:0.8438rem;color:var(--amber-fg);margin-bottom:0.25rem;">Blocked locally · Never sent to AI chat</b>
          <p style="margin:0;font-size:0.75rem;color:var(--amber-fg);line-height:1.42;">
            We scrubbed those 9 digits on your phone before sending anything. You’ll only enter your SSN in Step 5’s encrypted soft-check box.
          </p>
        </div>
        <div class="card-box">
          <div class="radio-card selected" style="margin-bottom:0.75rem;">
            <div class="rc-text">
              <b>Fair credit (matched from 620)</b>
              <span>580 – 659 · Raw score is not stored</span>
            </div>
            <span class="radio-dot"></span>
          </div>
          <button type="button" class="btn-primary" data-act="go-state" data-id="13">Continue with Fair credit →</button>
        </div>`;
      footerDockHtml = renderBaraComposer("redactedInput", "Ask Bara without sensitive numbers…", []);
    }

    // --- 10: Step 1 Select Amount (REAL Smoothly Draggable Range Slider!) ---
    else if (app.flowStep === "amount") {
      const pct = (((app.amount - 500) / (35000 - 500)) * 100).toFixed(2);
      const presets = [1000, 3000, 5000, 10000];
      bodyHtml = `
        <div class="msg-user">
          <button type="button" class="change-link" data-act="go-state" data-id="02">Change</button>
          <div class="user-bubble">${esc(g.label)}</div>
        </div>
        <div class="msg-bara">
          <span class="bara-av-sm"></span>
          <div class="bara-bubble">Got it — <b>${esc(g.label.toLowerCase())}</b>. How much would you like to borrow?</div>
        </div>
        <div class="card-box amount-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <h3>Loan amount</h3>
            <span style="font-size:0.75rem;font-weight:700;color:var(--muted);">$500 – $35,000</span>
          </div>

          <div class="amt-big-row">
            <button type="button" id="btnAmtMinus" class="step-btn" data-act="amt-step" data-delta="-500" aria-label="Decrease $500">−</button>
            <label class="amt-input-wrap" aria-label="Enter exact dollar amount">
              <span class="amt-prefix">$</span>
              <input id="amtDirectInput" class="amt-direct-input" type="text" inputmode="numeric" value="${app.amount.toLocaleString("en-US")}" />
            </label>
            <button type="button" id="btnAmtPlus" class="step-btn" data-act="amt-step" data-delta="500" aria-label="Increase $500">+</button>
          </div>

          <div class="range-box">
            <input id="amtRangeSlider" class="real-range" type="range" min="500" max="35000" step="100"
              value="${app.amount}" style="--pct:${pct}%" aria-label="Drag loan amount" />
          </div>

          <div class="amt-preset-grid" id="amtPresetRow">
            ${presets.map((v) => `
              <button type="button" class="amt-preset-btn ${app.amount === v ? "selected" : ""}" data-act="amt-preset" data-val="${v}">
                ${money(v)}
              </button>`).join("")}
          </div>

          <button type="button" id="btnAmtContinue" class="btn-primary" data-act="confirm-amount">
            Continue with ${money(app.amount)} →
          </button>
        </div>`;
      footerDockHtml = renderBaraComposer("step1Input", 'Type amount or budget, e.g. "$3,500"…', [
        { label: "$3,000, under $150/mo", val: "Need $3,000, can pay $150/mo", mode: "send" },
        { label: "Around $2,500", val: "$2,500", mode: "send" }
      ]);
    }

    // --- 11: Step 2 Repayment Priority (Sculpted Tray + Strict Circular Radio) ---
    else if (app.flowStep === "priority") {
      bodyHtml = `
        <div class="prior-strip">
          <b>${esc(g.label)} · ${money(app.amount)}</b>
          <button type="button" class="change-link" data-act="go-state" data-id="10">Change</button>
        </div>
        <div class="msg-bara">
          <span class="bara-av-sm"></span>
          <div class="bara-bubble">What matters most to you for this <b>${money(app.amount)}</b> loan? Choose one — we’ll sort your examples by it.</div>
        </div>
        <div class="sculpted-tray">
          <div class="radio-stack">
            ${PRIORITIES.map((p) => `
              <div class="radio-card ${app.priority === p.id ? "selected" : ""}" data-act="pick-priority" data-id="${p.id}" role="radio" aria-checked="${app.priority === p.id}">
                <i class="prio-ico" style="background-image:url('${p.art}')"></i>
                <div class="rc-text"><b>${esc(p.label)}</b><span>${esc(p.desc)}</span></div>
                <span class="radio-dot"></span>
              </div>`).join("")}
          </div>
        </div>`;
      footerDockHtml = renderBaraComposer("step2Input", "Ask Bara or type your preference…", [
        { label: "Keep monthly under $150", val: "Keep monthly under $150/mo", mode: "send" },
        { label: "Pay off in 12 months", val: "Pay off faster in 12 months", mode: "send" }
      ]);
    }

    // --- 12: Step 3 Self-Reported Credit (Sculpted Tray + Strict Circular Radio) ---
    else if (app.flowStep === "credit") {
      const pLabel = (PRIORITIES.find((p) => p.id === app.priority) || PRIORITIES[0]).label;
      bodyHtml = `
        <div class="prior-strip">
          <b>${esc(g.label)} · ${money(app.amount)} · ${esc(pLabel)}</b>
          <button type="button" class="change-link" data-act="go-state" data-id="11">Change</button>
        </div>
        <div class="msg-bara">
          <span class="bara-av-sm"></span>
          <div class="bara-bubble">Roughly how would you describe your credit? <b>Self-reported only</b> — this doesn’t pull your credit.</div>
        </div>
        <div class="sculpted-tray">
          <div class="radio-stack">
            ${CREDITS.map((c) => `
              <div class="radio-card ${app.credit === c.id ? "selected" : ""}" data-act="pick-credit" data-id="${c.id}" role="radio" aria-checked="${app.credit === c.id}">
                <div class="rc-text"><b>${esc(c.label)}</b><span>${esc(c.desc)}</span></div>
                <span class="radio-dot"></span>
              </div>`).join("")}
          </div>
        </div>`;
      footerDockHtml = renderBaraComposer("step3Input", "Not sure? Ask Bara how credit affects APR…", [
        { label: "My score is around 630", val: "My credit score is around 630", mode: "send" },
        { label: "Not sure — continue", val: "not sure", mode: "send" }
      ]);
    }

    // --- 13 / 14 / 15: Step 4 Email Pre-Card + Dynamic Example Comparison + In-Stream Q&A ---
    else if (app.flowStep === "compare") {
      const typoFix = checkEmailTypo(app.profile.email);
      const quotes = getQuoteLenders();
      const checkedQuotes = quotes.filter((q) => app.compareSelected[q.id]);
      const selCount = checkedQuotes.length + (app.compareSelected.lonestar ? 1 : 0);

      bodyHtml = `
        ${!app.compareEmailSubmitted ? `
          <div class="msg-bara">
            <span class="bara-av-sm"></span>
            <div class="bara-bubble"><b>Your ${money(app.amount)} comparison is ready.</b> Where should we email a copy so you never lose your spot?</div>
          </div>
          <form class="card-box" data-act="submit-compare-email">
            <h3>Email me my comparison</h3>
            <p class="card-sub">No account required — just your email to save your comparison link.</p>
            <div class="form-group">
              <label class="form-label" for="cmpEmailInput">Email address</label>
              <div class="field-wrap ${app.errors.compareEmail ? "invalid" : ""}">
                <input id="cmpEmailInput" class="real-input" type="email" value="${esc(app.profile.email)}" placeholder="name@example.com" />
              </div>
              ${app.errors.compareEmail ? `<p class="field-err-msg">${esc(app.errors.compareEmail)}</p>` : ""}
              ${typoFix ? `<div style="margin-top:0.375rem;"><button type="button" class="choice-chip selected" data-act="fix-email-typo" data-fix="${esc(typoFix)}">Did you mean ${esc(typoFix)}?</button></div>` : ""}
            </div>
            <button type="submit" class="btn-primary">Show my comparison →</button>
          </form>
        ` : `
          <div id="compareCardsTopAnchor" class="summary-acc" style="padding:0.5rem 0.75rem;">
            <div class="sa-left">
              <span class="sa-done-dot">✓</span>
              <div class="sa-copy"><span>Copy sent to <b>${esc(app.profile.email)}</b></span></div>
            </div>
            <button type="button" class="change-link" data-act="reopen-compare-email">Edit</button>
          </div>

          <div class="msg-bara">
            <span class="bara-av-sm"></span>
            <div class="bara-bubble">
              Compare <b>${quotes.length + 1} options for ${money(app.amount)}</b> <span style="color:var(--muted);">(illustrative examples, not offers)</span>.
              <button type="button" class="change-link" data-act="go-state" data-id="10">Change amount</button>
            </div>
          </div>

          <div class="quick-chips-scroll" style="padding-bottom:2px;">
            ${PRIORITIES.map((p) => `
              <button type="button" class="choice-chip ${app.sortBy === p.id ? "selected" : ""}" style="padding:0.3125rem 0.625rem;font-size:0.7063rem;" data-act="sort-compare" data-sort="${p.id}">
                ${esc(p.label)}
              </button>`).join("")}
          </div>

          <div id="compareLenderList" style="display:flex;flex-direction:column;gap:0.5625rem;">
            ${quotes.map((q, idx) => {
              const checked = !!app.compareSelected[q.id];
              const limit = app.monthlyBudget || 150;
              const under = q.monthly <= limit;
              return `
                <div class="lender-card ${checked ? "is-checked" : ""}" data-act="toggle-cmp-lender" data-id="${q.id}">
                  <div class="lc-head">
                    <span class="lc-monogram" style="background:${q.color}">${q.mono}</span>
                    <div class="lc-title">
                      <b>${esc(q.name)} ${idx === 0 ? '<span class="tag-pick">Top pick</span>' : ""}</b>
                      <span>${q.apr.toFixed(2)}% APR · ${esc(q.minLabel)}</span>
                    </div>
                    <span class="chk-box ${checked ? "checked" : ""}">${checked ? ICO.check : ""}</span>
                  </div>
                  <div class="lc-metrics">
                    <div><span>Est. monthly</span><b>$${q.monthly}/mo</b></div>
                    <div><span>Term</span><b>${q.term} mos</b></div>
                    <div><span>Total repay</span><b>$${q.total.toLocaleString()}</b></div>
                  </div>
                  <div class="lc-foot">
                    <span class="budget-pill ${under ? "budget-pill-ok" : "budget-pill-over"}">${under ? "Within $" + limit + "/mo budget" : "$" + (q.monthly - limit) + " over $" + limit + "/mo"}</span>
                    <span>${money(app.amount)} + $${q.cost.toLocaleString()} interest</span>
                  </div>
                </div>`;
            }).join("")}

            <div style="font-size:0.6875rem;font-weight:800;color:var(--muted);margin-top:2px;">ALSO AVAILABLE TO CHECK (EXACT TERMS AFTER REVIEW)</div>
            <div class="lender-card ${app.compareSelected.lonestar ? "is-checked" : ""}" data-act="toggle-cmp-lender" data-id="lonestar">
              <div class="lc-head" style="margin-bottom:0;">
                <span class="lc-monogram" style="background:#7A4B27">L</span>
                <div class="lc-title">
                  <b>LoneStar Direct (TX)</b>
                  <span>Licensed TX CAB lender · Rates &amp; schedule shown on site</span>
                </div>
                <span class="chk-box ${app.compareSelected.lonestar ? "checked" : ""}">${app.compareSelected.lonestar ? ICO.check : ""}</span>
              </div>
            </div>

            <button id="compareInlineCta" type="button" class="btn-primary" ${selCount === 0 ? "disabled" : ""} data-act="go-state" data-id="16">
              ${selCount === 0 ? "Select at least 1 provider" : "Check real options with " + selCount + " →"}
            </button>
          </div>

          ${app.compareQa.map((item) => `
            <div class="msg-user"><div class="user-bubble">${esc(item.q)}</div></div>
            <div class="msg-bara">
              <span class="bara-av-sm"></span>
              <div class="bara-bubble">
                ${esc(item.a)}
                <small>Based on illustrative examples above · Not an approval or loan offer.</small>
              </div>
            </div>`).join("")}

          ${app.aiReplying ? `
            <div class="msg-user"><div class="user-bubble">${esc(app.pendingQuestion || "What if I want to pay off early?")}</div></div>
            <div class="msg-bara">
              <span class="bara-av-sm bara-breathe"></span>
              <div class="bara-bubble" style="display:flex;align-items:center;gap:0.5625rem;">
                <span class="typing-dots"><i></i><i></i><i></i></span>
                <span style="font-size:0.75rem;color:var(--muted);font-weight:600;">Bara is checking example terms…</span>
              </div>
            </div>` : ""}
        `}`;

      if (app.compareEmailSubmitted) {
        if (app.aiReplying) {
          footerDockHtml = `
            <div class="bottom-dock">
              <div class="composer-pill" style="background:var(--paper);">
                <span class="sparkle-ico">${ICO.sparkle}</span>
                <span style="flex:1;font-size:0.7812rem;color:var(--muted);font-weight:600;padding:0.375rem 0;">Bara is replying…</span>
                <button type="button" class="send-circle" style="background:var(--err);" data-act="stop-ai-reply" title="Stop reply">■</button>
              </div>
              <div class="guard-hint">Tap ■ to stop reply · Don’t include SSN or bank details.</div>
              <div class="gesture-bar" style="height:0.75rem;"><i></i></div>
            </div>`;
        } else {
          footerDockHtml = renderBaraComposer("compareChatInput", "Ask Bara to compare these examples…", [
            { label: "Why is Cedar cheaper?", val: "Why is Cedar cheaper overall than Brightpath?", mode: "send" },
            { label: "Any prepayment penalty?", val: "What if I want to pay the loan off early?", mode: "send" },
            { label: "Fits my monthly budget?", val: "How does this fit my monthly budget?", mode: "send" }
          ]);
        }
      }
    }

    // --- 16 / 36: Step 5 Shared Details Accordion (3 Real Editable Sections) + 9-Digit SSN + FCRA ---
    else if (app.flowStep === "details") {
      const p = app.profile;
      const freqLabel = { 7: "Weekly", 14: "Every 2 weeks", 15: "Twice a month", 30: "Monthly" }[p.payFreq] || "Every 2 weeks";
      const annualEst = (Number(String(p.monthlyIncome).replace(/\D/g, "")) || 0) * 12;
      const errCount = Object.keys(app.errors).length;

      bodyHtml = `
        ${errCount > 0 ? `
          <div style="background:var(--err-bg);border:1.5px solid var(--err);border-radius:0.8125rem;padding:0.5625rem 0.75rem;display:flex;align-items:center;gap:0.5rem;color:var(--err);font-size:0.75rem;font-weight:800;">
            <span>!</span><span>Check the ${errCount} highlighted field${errCount > 1 ? "s" : ""} below — errors clear as you edit.</span>
          </div>` : `
          <div class="msg-bara">
            <span class="bara-av-sm"></span>
            <div class="bara-bubble">Almost done. Review or edit your shared details and authorize a <b>soft credit check</b> — zero impact on your credit score.</div>
          </div>`}

        <div class="sculpted-tray" style="gap:0.4375rem;padding:0.4375rem;border-radius:1.25rem;">
        <!-- Section 1/3: About You -->
        ${app.editingSection === "about" ? `
          <div class="card-box" style="border:1.5px solid var(--green);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.625rem;">
              <h3>1/3 · About you</h3>
              <button type="button" class="cr-edit-pill" style="border:0;cursor:pointer;" data-act="save-section" data-sec="about">Done ✓</button>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
              <div class="form-group">
                <label class="form-label">First name</label>
                <div class="field-wrap ${app.errors.firstName ? "invalid" : ""}">
                  <input class="real-input" type="text" data-pfield="firstName" value="${esc(p.firstName)}" placeholder="First name" />
                </div>
                ${app.errors.firstName ? `<p class="field-err-msg">${esc(app.errors.firstName)}</p>` : ""}
              </div>
              <div class="form-group">
                <label class="form-label">Last name</label>
                <div class="field-wrap ${app.errors.lastName ? "invalid" : ""}">
                  <input class="real-input" type="text" data-pfield="lastName" value="${esc(p.lastName)}" placeholder="Last name" />
                </div>
                ${app.errors.lastName ? `<p class="field-err-msg">${esc(app.errors.lastName)}</p>` : ""}
              </div>
            </div>
            <div class="form-group">
              <label class="form-label"><span>Date of birth</span><span style="color:var(--muted);font-weight:500;">MM/DD/YYYY (18+)</span></label>
              <div class="field-wrap ${app.errors.dob ? "invalid" : ""}">
                <input class="real-input" type="text" inputmode="numeric" data-pfield="dob" value="${esc(p.dob)}" placeholder="04/18/1991" />
              </div>
              ${app.errors.dob ? `<p class="field-err-msg">${esc(app.errors.dob)}</p>` : ""}
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">Active-duty US military or dependent? (MLA)</label>
              <div class="seg-pills">
                <button type="button" class="seg-pill ${!p.isMilitary ? "selected" : ""}" data-act="set-bool" data-key="isMilitary" data-val="false">No</button>
                <button type="button" class="seg-pill ${p.isMilitary ? "selected" : ""}" data-act="set-bool" data-key="isMilitary" data-val="true">Yes</button>
              </div>
            </div>
          </div>
        ` : `
          <div class="summary-acc">
            <div class="sa-left">
              <span class="sa-done-dot">✓</span>
              <div class="sa-copy">
                <b>1/3 · About you</b>
                <span>${esc(p.firstName)} ${esc(p.lastName)} · DOB ${esc(p.dob)} · ${p.isMilitary ? "Active military" : "Non-military"}</span>
              </div>
            </div>
            <button type="button" class="cr-edit-pill" style="border:0;cursor:pointer;" data-act="open-section" data-sec="about">Edit</button>
          </div>`}

        <!-- Section 2/3: Phone & Home -->
        ${app.editingSection === "contact" ? `
          <div class="card-box" style="border:1.5px solid var(--green);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.625rem;">
              <h3>2/3 · Phone &amp; home</h3>
              <button type="button" class="cr-edit-pill" style="border:0;cursor:pointer;" data-act="save-section" data-sec="contact">Done ✓</button>
            </div>
            <div class="form-group">
              <label class="form-label">US mobile phone (10 digits)</label>
              <div class="field-wrap ${app.errors.phone ? "invalid" : ""}">
                <input class="real-input" type="tel" inputmode="tel" data-pfield="phone" value="${esc(p.phone)}" placeholder="(512) 555-0142" />
              </div>
              ${app.errors.phone ? `<p class="field-err-msg">${esc(app.errors.phone)}</p>` : `<p class="field-hint">Selected lenders may contact you about your loan request (TCPA).</p>`}
            </div>
            <div class="form-group">
              <label class="form-label">Street address (must include house #)</label>
              <div class="field-wrap ${app.errors.street ? "invalid" : ""}">
                <input class="real-input" type="text" data-pfield="street" value="${esc(p.street)}" placeholder="1204 Elm Creek Dr" />
              </div>
              ${app.errors.street ? `<p class="field-err-msg">${esc(app.errors.street)}</p>` : ""}
            </div>
            <div style="display:grid;grid-template-columns:6.875rem 1fr;gap:0.5rem;">
              <div class="form-group">
                <label class="form-label">ZIP code</label>
                <div class="field-wrap ${app.errors.zip ? "invalid" : ""}">
                  <input class="real-input" type="text" inputmode="numeric" maxlength="5" data-pfield="zip" value="${esc(p.zip)}" placeholder="78701" />
                </div>
                ${app.errors.zip ? `<p class="field-err-msg">${esc(app.errors.zip)}</p>` : ""}
              </div>
              <div class="form-group">
                <label class="form-label">City</label>
                <div class="field-wrap ${app.errors.city ? "invalid" : ""}">
                  <input class="real-input" type="text" data-pfield="city" value="${esc(p.city)}" placeholder="Austin" />
                </div>
              </div>
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">State</label>
              <div class="field-wrap">
                <select class="real-select" data-pfield="state">
                  ${US_STATES.map((st) => `<option value="${st.code}" ${p.state === st.code ? "selected" : ""}>${esc(st.label)}</option>`).join("")}
                </select>
              </div>
            </div>
          </div>
        ` : `
          <div class="summary-acc">
            <div class="sa-left">
              <span class="sa-done-dot">✓</span>
              <div class="sa-copy">
                <b>2/3 · Phone &amp; home</b>
                <span>${esc(p.phone)} · ${esc(p.city)}, ${esc(p.state)} ${esc(p.zip)}</span>
              </div>
            </div>
            <button type="button" class="cr-edit-pill" style="border:0;cursor:pointer;" data-act="open-section" data-sec="contact">Edit</button>
          </div>`}
        </div>

        <!-- Section 3/3: Income + SSN Soft Check -->
        <div class="card-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.625rem;">
            <h3>3/3 · Income &amp; soft check</h3>
            <span class="soft-badge" style="font-size:0.6562rem;">🔒 256-bit TLS</span>
          </div>

          ${app.editingSection === "income" ? `
            <div class="form-group">
              <label class="form-label">Employer or income source</label>
              <div class="field-wrap ${app.errors.employer ? "invalid" : ""}">
                <input class="real-input" type="text" data-pfield="employer" value="${esc(p.employer)}" placeholder="Employer or business name" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label"><span>Monthly income (before taxes)</span><span style="color:var(--green);">~$${annualEst.toLocaleString()}/yr</span></label>
              <div class="field-wrap ${app.errors.monthlyIncome ? "invalid" : ""}">
                <span style="font-weight:800;color:var(--green);margin-right:0.25rem;">$</span>
                <input class="real-input" type="text" inputmode="numeric" data-pfield="monthlyIncome" value="${esc(p.monthlyIncome)}" placeholder="4500" />
              </div>
              ${Number(p.monthlyIncome) > 40000 ? `<div class="amber-notice">Please confirm $${Number(p.monthlyIncome).toLocaleString()} is your <b>monthly</b> (not annual) income.</div>` : ""}
              ${app.errors.monthlyIncome ? `<p class="field-err-msg">${esc(app.errors.monthlyIncome)}</p>` : ""}
            </div>
            <div class="form-group">
              <label class="form-label">How often are you paid?</label>
              <div class="seg-pills" style="grid-template-columns:1fr 1fr;">
                ${[[7, "Weekly"], [14, "Every 2 weeks"], [15, "Twice a month"], [30, "Monthly"]].map(([val, lbl]) => `
                  <button type="button" class="seg-pill ${p.payFreq === val ? "selected" : ""}" data-act="set-num" data-key="payFreq" data-val="${val}">${lbl}</button>
                `).join("")}
              </div>
            </div>
          ` : `
            <div style="display:flex;justify-content:space-between;align-items:center;background:var(--paper);border-radius:0.6875rem;padding:0.5625rem 0.6875rem;margin-bottom:0.6875rem;">
              <div style="font-size:0.75rem;">
                <span style="color:var(--muted);display:block;font-size:0.675rem;">Pre-tax monthly income · ${esc(freqLabel)}</span>
                <b>$${(Number(p.monthlyIncome) || 0).toLocaleString()} / mo</b> · ${esc(p.employer.trim())}
              </div>
              <button type="button" class="cr-edit-pill" style="border:0;cursor:pointer;" data-act="open-section" data-sec="income">Edit</button>
            </div>
          `}

          <div class="form-group">
            <label class="form-label">
              <span>Social Security number (9 digits)</span>
              <span style="color:var(--green);font-size:0.6875rem;">Soft check only</span>
            </label>
            <div class="field-wrap ${app.errors.ssn ? "invalid" : ""}">
              <input id="ssnRealInput" class="real-input" type="${p.showSsn ? "text" : "password"}" inputmode="numeric"
                data-pfield="ssn" value="${esc(p.ssn)}" placeholder="123-45-6789" autocomplete="off" />
              <button type="button" class="eye-btn" data-act="toggle-secret" data-key="showSsn">${p.showSsn ? "Hide" : "Show"}</button>
            </div>
            ${app.errors.ssn ? `<p class="field-err-msg">${esc(app.errors.ssn)}</p>` : `<p class="field-hint">Encrypted · Omitted from saved account summaries.</p>`}
          </div>

          <label class="fcra-consent-box">
            <input type="checkbox" ${p.fcraConsent ? "checked" : ""} data-act="toggle-fcra" style="width:1.1875rem;height:1.1875rem;margin-top:2px;accent-color:var(--green);flex:none;" />
            <span style="font-size:0.725rem;line-height:1.45;color:var(--ink-2);">
              I authorize <b>soft credit inquiries</b> under the FCRA with my selected providers and agree to the
              <button type="button" class="gp-link" data-act="open-policy" data-tab="esign">E-Sign</button>,
              <button type="button" class="gp-link" data-act="open-policy" data-tab="privacy">Privacy Notice</button> &amp;
              <button type="button" class="gp-link" data-act="open-policy" data-tab="fcra">FCRA Disclosures ›</button>
            </span>
          </label>
          ${app.errors.fcraConsent ? `<p class="field-err-msg">${esc(app.errors.fcraConsent)}</p>` : ""}
        </div>`;

      footerDockHtml = `
        <div class="bottom-dock" style="padding-top:0.625rem;">
          <button type="button" class="btn-primary" data-act="submit-step5">Check available options →</button>
          <div class="guard-hint">Zero impact on your credit score · Not a loan application yet</div>
          <div class="gesture-bar" style="height:0.75rem;"><i></i></div>
        </div>`;
    }

    // --- 32: Step 6 Precheck Polling Waiting State ---
    else if (app.flowStep === "checking") {
      bodyHtml = `
        <div class="card-box" style="text-align:center;padding:1.25rem 1rem;">
          <div style="width:6.75rem;height:6.75rem;margin:0 auto 0.625rem;background:url('state-1-checking.png') center/contain no-repeat;" class="bara-breathe"></div>
          <h3 style="font-size:1.0625rem;">Checking your options…</h3>
          <p class="card-sub" style="margin-bottom:0;">Waiting for your selected providers on ${money(app.amount)} · Soft inquiry only.</p>
        </div>
        <div class="card-box" style="display:flex;flex-direction:column;gap:0.5625rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.7812rem;">
            <span><b>Cedar &amp; Pine</b> · Fixed installment</span>
            <span class="tag-pick">Ready ✓</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.7812rem;">
            <span><b>LoneStar Direct (TX)</b> · Verifying TX rules…</span>
            <span style="color:var(--muted);font-weight:700;">Pending…</span>
          </div>
        </div>
        <div class="amber-notice" style="margin-top:0;">
          🛡 Do not submit a duplicate request — tap below to query this same request ID.
        </div>`;
      footerDockHtml = `
        <div class="bottom-dock" style="padding-top:0.625rem;">
          <button type="button" class="btn-primary" data-act="go-state" data-id="18">Check request status</button>
          <div class="gesture-bar" style="height:0.75rem;"><i></i></div>
        </div>`;
    }

    // --- 18: Step 6a Prequalified Results Multi-Select ---
    else if (app.flowStep === "results") {
      const cedar = calcMonthly(app.amount, 16.4, 24, 0);
      const txOk = isTxLocallyEligible();
      if (!txOk) app.matchedSelected.lonestar = false;
      const selCount = (app.matchedSelected.cedar ? 1 : 0) + (txOk && app.matchedSelected.lonestar ? 1 : 0);

      bodyHtml = `
        <div class="msg-bara">
          <span class="bara-av-sm"></span>
          <div class="bara-bubble"><b>Good news — ${txOk ? "2 providers" : "1 provider"} matched your profile.</b> Each card shows what extra details it needs before sending.</div>
        </div>

        <div class="lender-card ${app.matchedSelected.cedar ? "is-checked" : ""}" data-act="toggle-matched" data-id="cedar">
          <div class="lc-head">
            <span class="lc-monogram" style="background:#1F4D3A">C</span>
            <div class="lc-title">
              <b>Cedar &amp; Pine <span class="tag-pick">Prequalified</span></b>
              <span>Fixed-rate monthly installment · Expires in 7 days</span>
            </div>
            <span class="chk-box ${app.matchedSelected.cedar ? "checked" : ""}">${app.matchedSelected.cedar ? ICO.check : ""}</span>
          </div>
          <div class="lc-metrics">
            <div><span>Est. monthly</span><b>$${cedar.monthly}/mo</b></div>
            <div><span>APR &amp; term</span><b>16.40% · 24m</b></div>
            <div><span>Total repay</span><b>$${cedar.total.toLocaleString()}</b></div>
          </div>
          <div class="lc-foot">
            <span class="budget-ok">✓ No extra fields needed</span>
            <span>${money(app.amount)} + $${cedar.cost.toLocaleString()} cost</span>
          </div>
        </div>

        <div class="lender-card ${txOk && app.matchedSelected.lonestar ? "is-checked" : ""} ${!txOk ? "is-disabled" : ""}" data-act="toggle-matched" data-id="lonestar">
          <div class="lc-head" style="margin-bottom:0.4375rem;">
            <span class="lc-monogram" style="background:#7A4B27">L</span>
            <div class="lc-title">
              <b>LoneStar Direct (TX) ${txOk ? '<span class="tag-pick">Matched</span>' : ""}</b>
              <span>${txOk ? "Licensed TX CAB direct lender · Terms shown on site" : "Not available (requires TX state, non-military & $3k+ income)"}</span>
            </div>
            ${txOk ? `<span class="chk-box ${app.matchedSelected.lonestar ? "checked" : ""}">${app.matchedSelected.lonestar ? ICO.check : ""}</span>` : ""}
          </div>
          ${txOk ? `<div style="background:var(--paper);border-radius:0.5625rem;padding:0.4375rem 0.5625rem;font-size:0.7063rem;font-weight:700;color:var(--ink-2);">📋 Needs next: Photo ID · Bank &amp; tenure · Payday · Job tenure</div>` : ""}
        </div>

        <div style="font-size:0.6875rem;font-weight:800;color:var(--muted);">NOT MATCHED TODAY</div>
        <div class="lender-card is-disabled" style="padding:0.625rem 0.75rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.75rem;">
            <span><b>Brightpath Credit</b> · Did not match criteria</span>
            <span style="color:var(--muted);font-weight:700;">Unavailable</span>
          </div>
        </div>`;

      footerDockHtml = `
        <div class="bottom-dock" style="padding-top:0.625rem;">
          <button type="button" class="btn-primary" ${selCount === 0 ? "disabled" : ""} data-act="continue-from-results">
            ${selCount === 0 ? "Choose at least 1 provider" : "Continue with " + selCount + (selCount === 1 ? " provider" : " providers") + " →"}
          </button>
          <div class="gesture-bar" style="height:0.75rem;"><i></i></div>
        </div>`;
    }

    // --- 19: Step 6b Texas Direct Lender 4-Group Complete Supplement ---
    else if (app.flowStep === "tx_details") {
      const p = app.profile;
      const excl = getTxPostExclusions();
      const txEligibleNow = Object.keys(excl).length === 0;
      const abaClean = String(p.routingNumber || "").replace(/\D/g, "");
      const abaChecksumOk = isValidABA(abaClean);
      const recipients = [];
      if (app.matchedSelected.cedar) recipients.push("Cedar & Pine");
      if (txEligibleNow) recipients.push("LoneStar Direct (TX)");

      const paydays = [
        { val: "2026-12-26", label: "Fri, Dec 26" },
        { val: "2027-01-09", label: "Fri, Jan 9" },
        { val: "2027-01-23", label: "Fri, Jan 23" }
      ];

      bodyHtml = `
        <div class="summary-acc" style="background:var(--mint-soft);border-color:#C7E0D0;">
          <div class="sa-left">
            <span class="sa-done-dot">✓</span>
            <div class="sa-copy"><span>Pre-filled from Step 5: Name, TX address, income &amp; SSN</span></div>
          </div>
        </div>

        <div class="card-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.625rem;">
            <h3>LoneStar Direct (TX) details</h3>
            <span class="tag-pick">Needed by LoneStar</span>
          </div>

          <!-- 1. Government Photo ID -->
          <div style="font-size:0.7812rem;font-weight:800;margin-bottom:0.375rem;">1. Government photo ID</div>
          <div class="seg-pills" style="grid-template-columns:1fr 1fr;margin-bottom:0.5625rem;">
            ${[[2, "Driver’s license"], [11, "U.S. passport"], [9, "Military ID"], [20, "Green card"]].map(([v, l]) => `
              <button type="button" class="seg-pill ${p.photoIdType === v ? "selected" : ""}" data-act="set-photo-type" data-val="${v}">${l}</button>
            `).join("")}
          </div>
          <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:0.5rem;margin-bottom:0.8125rem;">
            <div>
              <label class="form-label">ID number</label>
              <div class="field-wrap ${app.errors.photoIdNumber ? "invalid" : ""}">
                <input class="real-input" type="${p.showPhotoId ? "text" : "password"}" data-pfield="photoIdNumber" value="${esc(p.photoIdNumber)}" placeholder="ID number" />
                <button type="button" class="eye-btn" data-act="toggle-secret" data-key="showPhotoId">${p.showPhotoId ? "Hide" : "Show"}</button>
              </div>
              ${app.errors.photoIdNumber ? `<p class="field-err-msg">${esc(app.errors.photoIdNumber)}</p>` : ""}
            </div>
            <div>
              <label class="form-label">Issuing state</label>
              <div class="field-wrap">
                <select class="real-select" data-pfield="photoIdState">
                  ${US_STATES.map((st) => `<option value="${st.code}" ${p.photoIdState === st.code ? "selected" : ""}>${st.code}</option>`).join("")}
                </select>
              </div>
            </div>
          </div>

          <!-- 2. Bank Account & Tenure + 42 Excluded ABA Check -->
          <div style="border-top:1px solid #EFEAE0;padding-top:0.6875rem;margin-bottom:0.375rem;display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.7812rem;font-weight:800;">2. Deposit bank account</span>
            <button type="button" class="gp-link" data-act="test-chime-aba" title="Test 42-item excluded ABA list">Test Chime ABA</button>
          </div>
          <div class="seg-pills" style="margin-bottom:0.5625rem;">
            <button type="button" class="seg-pill ${p.accountType === "C" ? "selected" : ""}" data-act="set-str" data-key="accountType" data-val="C">Checking</button>
            <button type="button" class="seg-pill ${p.accountType === "S" ? "selected" : ""}" data-act="set-str" data-key="accountType" data-val="S">Savings</button>
          </div>
          <div class="form-group">
            <label class="form-label">
              <span>9-digit ABA routing number</span>
              ${abaChecksumOk && !excl.routingNumber ? `<span style="color:var(--green);font-size:0.6875rem;">Verified ✓</span>` : ""}
            </label>
            <div class="field-wrap ${app.errors.routingNumber ? "invalid" : ""}">
              <input class="real-input" type="text" inputmode="numeric" maxlength="9" data-pfield="routingNumber" value="${esc(p.routingNumber)}" placeholder="111000025" />
            </div>
            ${app.errors.routingNumber ? `<p class="field-err-msg">${esc(app.errors.routingNumber)}</p>` : ""}
            ${excl.routingNumber ? `<div class="amber-notice">${esc(excl.routingNumber)} <button type="button" class="gp-link" data-act="restore-boa-aba">Use BoA TX (111000025)</button></div>` : ""}
          </div>
          <div class="form-group">
            <label class="form-label"><span>Account number</span><span style="color:var(--muted);font-weight:500;">Tap Show to verify</span></label>
            <div class="field-wrap ${app.errors.accountNumber ? "invalid" : ""}">
              <input class="real-input" type="${p.showAccountNum ? "text" : "password"}" inputmode="numeric" maxlength="17" data-pfield="accountNumber" value="${esc(p.accountNumber)}" placeholder="4–17 digits" />
              <button type="button" class="eye-btn" data-act="toggle-secret" data-key="showAccountNum">${p.showAccountNum ? "Hide" : "Show"}</button>
            </div>
            ${app.errors.accountNumber ? `<p class="field-err-msg">${esc(app.errors.accountNumber)}</p>` : ""}
          </div>
          <div class="form-group">
            <label class="form-label">How long have you had this account?</label>
            <div class="seg-pills" style="grid-template-columns:repeat(4,1fr);">
              ${[[0, "< 3m"], [3, "3–12m"], [12, "1–2y"], [24, "2+ yrs"]].map(([v, l]) => `
                <button type="button" class="seg-pill ${p.monthsWithBank === v ? "selected" : ""}" data-act="set-num" data-key="monthsWithBank" data-val="${v}">${l}</button>
              `).join("")}
            </div>
            ${excl.monthsWithBank ? `<div class="amber-notice">${esc(excl.monthsWithBank)}</div>` : ""}
          </div>

          <!-- 3. Direct Deposit & Soft-Mint Payday Chips -->
          <div style="border-top:1px solid #EFEAE0;padding-top:0.6875rem;margin-bottom:0.375rem;font-size:0.7812rem;font-weight:800;">3. Direct deposit &amp; next payday</div>
          <div class="form-group">
            <label class="form-label">Is your pay deposited directly into this account?</label>
            <div class="seg-pills">
              <button type="button" class="seg-pill ${p.directDeposit ? "selected" : ""}" data-act="set-bool" data-key="directDeposit" data-val="true">Yes · Direct deposit</button>
              <button type="button" class="seg-pill ${!p.directDeposit ? "selected" : ""}" data-act="set-bool" data-key="directDeposit" data-val="false">No</button>
            </div>
            ${excl.directDeposit ? `<div class="amber-notice">${esc(excl.directDeposit)}</div>` : ""}
          </div>
          <div class="form-group">
            <label class="form-label">Next payday</label>
            <div class="chip-row" style="margin-bottom:0.4375rem;">
              ${paydays.map((d) => `
                <button type="button" class="choice-chip ${p.nextPayDate === d.val ? "selected" : ""}" data-act="set-str" data-key="nextPayDate" data-val="${d.val}">
                  ${p.nextPayDate === d.val ? "✓ " : ""}${d.label}
                </button>`).join("")}
            </div>
            <div class="field-wrap">
              <input class="real-input" type="date" data-pfield="nextPayDate" value="${esc(p.nextPayDate)}" />
            </div>
          </div>

          <!-- 4. Employment Tenure -->
          <div style="border-top:1px solid #EFEAE0;padding-top:0.6875rem;margin-bottom:0.375rem;font-size:0.7812rem;font-weight:800;">4. Time at current employer</div>
          <div class="seg-pills" style="grid-template-columns:repeat(4,1fr);">
            ${[[0, "< 3m"], [3, "3–12m"], [12, "1–2y"], [24, "2+ yrs"]].map(([v, l]) => `
              <button type="button" class="seg-pill ${p.monthsInEmployment === v ? "selected" : ""}" data-act="set-num" data-key="monthsInEmployment" data-val="${v}">${l}</button>
            `).join("")}
          </div>
          ${excl.monthsInEmployment ? `<div class="amber-notice">${esc(excl.monthsInEmployment)}</div>` : ""}
        </div>`;

      footerDockHtml = `
        <div class="bottom-dock" style="padding-top:0.625rem;">
          <button type="button" class="btn-primary" ${recipients.length === 0 ? "disabled" : ""} data-act="submit-tx-details">
            ${recipients.length === 0 ? "No eligible providers — change selection" : "Submit to " + (recipients.length === 2 ? "2 selected providers" : recipients[0]) + " →"}
          </button>
          <div style="text-align:center;margin-top:0.25rem;">
            <button type="button" class="btn-text" style="font-size:0.7188rem;padding:0.1875rem;" data-act="go-state" data-id="18">Change selected providers</button>
          </div>
          <div class="gesture-bar" style="height:0.625rem;"><i></i></div>
        </div>`;
    }

    // --- 20: Step 6c Delivery Results & Live 5s/10s Button Countdown ---
    else if (app.flowStep === "delivery") {
      const cedar = calcMonthly(app.amount, 15.5, 24, 0);
      bodyHtml = `
        <div class="msg-bara">
          <span class="bara-av-sm"></span>
          <div class="bara-bubble"><b>2 lenders accepted your request!</b> Accepted is a pre-screen match — review final TILA disclosures on the lender’s site to sign.</div>
        </div>

        <div class="card-box" style="border:1.5px solid var(--green);">
          <div class="lc-head">
            <span class="lc-monogram" style="background:#1F4D3A">C</span>
            <div class="lc-title">
              <b>Cedar &amp; Pine Finance <span class="tag-pick">✓ Accepted</span></b>
              <span>${money(app.amount)} · Est. $${cedar.monthly}/mo · 15.50% APR (24m)</span>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;background:var(--mint-soft);border-radius:0.625rem;padding:0.4375rem 0.625rem;margin-bottom:0.625rem;font-size:0.7188rem;">
            <span id="txtDeliveryCountdown" style="font-weight:700;color:var(--green);">
              ${app.deliveryAutoCancelled ? "Auto-open cancelled · Tap below anytime" : "Auto-opening secure review in " + app.deliveryCountdown + "s…"}
            </span>
            ${!app.deliveryAutoCancelled ? `<button type="button" class="gp-link" data-act="cancel-delivery-auto">Cancel</button>` : ""}
          </div>
          <button id="btnDeliveryAuto" type="button" class="btn-primary" data-act="open-cct" data-lender="cedar">
            ${app.deliveryAutoCancelled ? "Continue to Cedar & Pine ↗" : "Continue to Cedar & Pine (" + app.deliveryCountdown + "s) ↗"}
          </button>
        </div>

        <div class="card-box">
          <div class="lc-head" style="margin-bottom:0.625rem;">
            <span class="lc-monogram" style="background:#7A4B27">L</span>
            <div class="lc-title">
              <b>LoneStar Direct (TX) <span class="tag-pick">✓ Accepted</span></b>
              <span>TX direct lender · Final APR &amp; schedule on site</span>
            </div>
          </div>
          <button type="button" class="btn-outline" data-act="open-cct" data-lender="lonestar">Continue to LoneStar (TX) ↗</button>
        </div>

        ${!app.isSignedIn ? `
          <div class="card-box" style="background:var(--paper);">
            <b style="display:block;font-size:0.8125rem;margin-bottom:0.1875rem;">Keep these accepted links for 7 days?</b>
            <p style="margin:0 0 0.625rem;font-size:0.7188rem;color:var(--muted);line-height:1.4;">Save your offer summary across sessions — we omit your SSN, phone &amp; bank numbers.</p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
              <button type="button" class="btn-outline" style="height:2.375rem;font-size:0.75rem;border-color:var(--green);color:var(--green);" data-act="go-state" data-id="26">Create account</button>
              <button type="button" class="btn-outline" style="height:2.375rem;font-size:0.75rem;" data-act="go-state" data-id="30">Log in</button>
            </div>
          </div>` : ""}`;

      footerDockHtml = `
        <div class="bottom-dock" style="text-align:center;">
          <button type="button" class="btn-text" data-act="fresh-start">Start a new search</button>
          <div class="gesture-bar" style="height:0.625rem;"><i></i></div>
        </div>`;
    }

    // --- 22: Fallback A — Partner Loan Marketplaces Configured ---
    else if (app.flowStep === "partner_fallback") {
      bodyHtml = `
        <div class="msg-bara">
          <span class="bara-av-sm"></span>
          <div class="bara-bubble">None of our direct lenders matched ${money(app.amount)} today (zero impact on your credit score). These vetted US partner networks may have additional options:</div>
        </div>
        <div class="card-box" style="border:1.5px solid var(--amber-bd);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
            <span class="stage-pill" style="background:var(--amber-bg);color:var(--amber-fg);">External partner · Leaves Credybara</span>
            ${!app.partnerAutoCancelled ? `<button type="button" class="gp-link" data-act="cancel-partner-auto">Cancel ${app.partnerCountdown}s</button>` : ""}
          </div>
          <b style="font-size:0.9375rem;display:block;">Round Sky Loan Network</b>
          <span style="font-size:0.7188rem;color:var(--muted);display:block;margin-bottom:0.625rem;">roundsky.com · $500 – $10,000 · All credit considered</span>
          <button id="btnPartnerAuto" type="button" class="btn-primary" data-act="open-cct" data-lender="roundsky">
            ${app.partnerAutoCancelled ? "Check Round Sky ↗" : "Check Round Sky (" + app.partnerCountdown + "s) ↗"}
          </button>
        </div>
        <div class="card-box">
          <b style="font-size:0.875rem;display:block;">Lead Stack Media</b>
          <span style="font-size:0.7188rem;color:var(--muted);display:block;margin-bottom:0.625rem;">leadstackmedia.com · $300 – $5,000 installment network</span>
          <button type="button" class="btn-outline" data-act="open-cct" data-lender="roundsky">Visit Lead Stack Media ↗</button>
        </div>
        <p style="font-size:0.675rem;color:var(--muted);line-height:1.4;margin:0 2px;">Advertiser disclosure: Credybara may receive referral compensation from partner networks. Source affiliate channels are automatically excluded to prevent redirect loops.</p>`;
      footerDockHtml = `
        <div class="bottom-dock" style="text-align:center;">
          <button type="button" class="btn-text" data-act="go-state" data-id="10">Change loan amount</button> ·
          <button type="button" class="btn-text" data-act="fresh-start">Start a new search</button>
          <div class="gesture-bar" style="height:0.625rem;"><i></i></div>
        </div>`;
    }

    // --- 23: Fallback B — All Declined & NO Partner Marketplace Configured ---
    else if (app.flowStep === "all_declined") {
      const lowerSuggestion = Math.max(1000, Math.round(app.amount * 0.5 / 100) * 100);
      bodyHtml = `
        <div class="msg-bara">
          <span class="bara-av-sm"></span>
          <div class="bara-bubble"><b>None of these lenders can continue right now.</b> This soft check had zero impact on your credit score.</div>
        </div>
        <div class="card-box" style="display:flex;flex-direction:column;gap:0.5rem;">
          <div style="display:flex;justify-content:space-between;font-size:0.7625rem;">
            <span><b>Cedar &amp; Pine</b> · No ${money(app.amount)} offer today</span>
            <span style="color:var(--muted);font-weight:700;">Unavailable</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:0.7625rem;border-top:1px solid #EFEAE0;padding-top:0.5rem;">
            <span><b>LoneStar Direct (TX)</b> · Criteria not met</span>
            <span style="color:var(--muted);font-weight:700;">Unavailable</span>
          </div>
        </div>
        <div class="card-box" style="background:var(--paper);">
          <h3 style="font-size:0.875rem;">Adjust your request &amp; re-check</h3>
          <p class="card-sub">Your Step 1–5 profile is still filled in — no need to retype.</p>
          <div style="display:flex;flex-direction:column;gap:0.5rem;">
            <button type="button" class="card-box" style="padding:0.6875rem 0.75rem;text-align:left;cursor:pointer;border:1.5px solid var(--green);background:var(--mint);" data-act="try-lower-amt" data-val="${lowerSuggestion}">
              <b style="display:block;font-size:0.8125rem;color:#143327;">1. Try a smaller amount (e.g. ${money(lowerSuggestion)}) ›</b>
              <span style="font-size:0.7063rem;color:var(--ink-2);">Smaller installment requests have broader approval thresholds</span>
            </button>
            <button type="button" class="card-box" style="padding:0.6875rem 0.75rem;text-align:left;cursor:pointer;" data-act="go-state" data-id="16">
              <b style="display:block;font-size:0.8125rem;">2. Double-check pre-tax income &amp; pay schedule ›</b>
              <span style="font-size:0.7063rem;color:var(--muted);">Make sure you entered gross pre-tax income, not take-home pay</span>
            </button>
            <div style="font-size:0.7rem;color:var(--muted);padding:0.25rem 2px 0;line-height:1.4;">
              3. Facing urgent overdue bills? Free nonprofit credit counselors at <b>NFCC.org</b> can help without taking on debt.
            </div>
          </div>
        </div>`;
      footerDockHtml = `
        <div class="bottom-dock" style="padding-top:0.625rem;">
          <button type="button" class="btn-primary" data-act="try-lower-amt" data-val="${lowerSuggestion}">Change loan amount →</button>
          <div style="text-align:center;margin-top:0.1875rem;">
            <button type="button" class="btn-text" style="font-size:0.75rem;" data-act="go-state" data-id="16">Edit details</button> ·
            <button type="button" class="btn-text" style="font-size:0.75rem;" data-act="fresh-start">Start a new search</button>
          </div>
          <div class="gesture-bar" style="height:0.625rem;"><i></i></div>
        </div>`;
    }

    // --- 33: Connection Timeout / Offline Non-Credit-Decision ---
    else if (app.flowStep === "conn_error") {
      bodyHtml = `
        <div class="card-box" style="text-align:center;padding:1.375rem 1rem;">
          <div style="width:6.5rem;height:6.5rem;margin:0 auto 0.625rem;background:url('state-2-connection.png') center/contain no-repeat;"></div>
          <span class="soft-badge" style="margin-bottom:0.5rem;">${ICO.shield} This is not a credit decision</span>
          <h3 style="font-size:1.0625rem;">We couldn’t complete the check</h3>
          <p class="card-sub" style="margin-bottom:0;">A provider connection timed out or your phone lost signal. Your credit score was not affected.</p>
        </div>
        <div class="summary-acc">
          <div class="sa-left">
            <span class="sa-done-dot">✓</span>
            <div class="sa-copy">
              <b>${money(app.amount)} · ${esc(g.label)}</b>
              <span>Steps 1–5 safely saved on this phone</span>
            </div>
          </div>
          <span class="tag-pick">Draft safe</span>
        </div>`;
      footerDockHtml = `
        <div class="bottom-dock" style="padding-top:0.625rem;">
          <button type="button" class="btn-primary" data-act="go-state" data-id="32">↻ Try checking again</button>
          <div style="text-align:center;margin-top:0.1875rem;">
            <button type="button" class="btn-text" data-act="exit-flow-draft">Return to Home (resume anytime)</button>
          </div>
          <div class="gesture-bar" style="height:0.625rem;"><i></i></div>
        </div>`;
    }

    // --- 34: Precheck No-Match without Partner ---
    else if (app.flowStep === "no_match") {
      bodyHtml = `
        <div class="card-box" style="text-align:center;padding:1.25rem 1rem;">
          <div style="width:6.5rem;height:6.5rem;margin:0 auto 0.625rem;background:url('state-3-nomatch.png') center/contain no-repeat;"></div>
          <h3 style="font-size:1.0625rem;">No matching options this time</h3>
          <p class="card-sub" style="margin-bottom:0;">Selected providers didn’t return an option for ${money(app.amount)} with your current profile. Your credit score was not affected.</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:0.5rem;">
          <button type="button" class="card-box" style="padding:0.75rem 0.875rem;text-align:left;cursor:pointer;border:1.5px solid var(--green);background:var(--mint);" data-act="try-lower-amt" data-val="1500">
            <b style="display:block;font-size:0.825rem;color:#143327;">Try a smaller loan amount ($1,500) ›</b>
            <span style="font-size:0.7063rem;color:var(--ink-2);">Most Fair-credit matches fall between $1,000 and $5,000</span>
          </button>
          <button type="button" class="card-box" style="padding:0.75rem 0.875rem;text-align:left;cursor:pointer;" data-act="go-state" data-id="16">
            <b style="display:block;font-size:0.825rem;">Edit income or home details ›</b>
            <span style="font-size:0.7063rem;color:var(--muted);">Double-check pre-tax monthly income &amp; ZIP code</span>
          </button>
        </div>`;
      footerDockHtml = `
        <div class="bottom-dock" style="padding-top:0.625rem;">
          <button type="button" class="btn-primary" data-act="try-lower-amt" data-val="1500">Change loan amount →</button>
          <div style="text-align:center;margin-top:0.1875rem;">
            <button type="button" class="btn-text" data-act="fresh-start">Start a new search from scratch</button>
          </div>
          <div class="gesture-bar" style="height:0.625rem;"><i></i></div>
        </div>`;
    }

    // Sticky Selection Bar in Step 4 Compare when scrolled down
    const showSticky = app.flowStep === "compare" && app.compareEmailSubmitted && app.compareStickyVisible;
    const cedarEst = calcMonthly(app.amount, 18.9, 24, 0);
    const selNames = [];
    if (app.compareSelected.cedar) selNames.push("Cedar ($" + cedarEst.monthly + "/mo)");
    if (app.compareSelected.bright) selNames.push("Brightpath");
    if (app.compareSelected.maple) selNames.push("Maple");
    if (app.compareSelected.lonestar) selNames.push("LoneStar (TX)");

    return `
      <div class="app-view">
        <div class="flow-header">
          <div class="fh-top">
            <div class="fh-left">
              <button type="button" class="icon-btn" data-act="flow-back" aria-label="Back">${ICO.back}</button>
              <span class="bara-av-sm"></span>
              <span class="fh-title">Bara</span>
            </div>
            <div class="fh-right">
              <span class="stage-pill">${esc(stageLabel)}</span>
              <button type="button" class="icon-btn" data-act="exit-flow-draft" aria-label="Save draft and close">${ICO.close}</button>
            </div>
          </div>
          <div class="seg-track">
            ${[1, 2, 3, 4, 5, 6].map((n) => `<i class="seg-bar ${n <= stepNum ? "done" : ""}"></i>`).join("")}
          </div>
        </div>

        ${showSticky ? `
          <div class="sticky-pick-bar">
            <div class="spb-info" data-act="scroll-to-cards">
              <b>${selNames.length} checked · Show cards ↑</b>
              <span>${esc(selNames.join(" · ") || "Tap to pick providers")}</span>
            </div>
            <button type="button" class="spb-cta" ${selNames.length === 0 ? "disabled" : ""} data-act="go-state" data-id="16">Continue →</button>
          </div>` : ""}

        <div id="flowScrollArea" class="scroll-y">
          <div class="stream-pad">${bodyHtml}</div>
        </div>

        ${footerDockHtml}
      </div>`;
  }

  // =========================================================================
  // ACCOUNT TAB (24 Guest / 25 Signed-In) & AUTH / OTP / FORGOT (26–31)
  // =========================================================================
  function renderAccount() {
    return `
      <div class="app-view">
        <div class="home-topbar" style="padding-top:0.375rem;">
          <span style="font-size:1.25rem;font-weight:800;">Account</span>
          ${app.isSignedIn
            ? `<button type="button" class="choice-chip" style="padding:0.25rem 0.6875rem;font-size:0.7188rem;" data-act="sign-out">Sign out</button>`
            : `<span class="stage-pill">Not signed in</span>`}
        </div>
        <div class="scroll-y">
          <div class="home-body">
            ${!app.isSignedIn ? `
              <div class="card-box" style="text-align:center;padding:1rem;">
                <div style="width:5.875rem;height:5.25rem;margin:0 auto 0.5rem;background:url('account-saved-vault.png') center/contain no-repeat;"></div>
                <span class="tag-pick">Free 7-day offer vault</span>
                <h3 style="margin-top:0.4375rem;">Save your matched options</h3>
                <p class="card-sub">Revisit accepted lender links for up to 7 days — we omit your SSN, phone &amp; bank numbers from saved summaries.</p>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
                  <button type="button" class="btn-primary" style="height:2.5rem;font-size:0.8125rem;" data-act="go-state" data-id="26">Create account</button>
                  <button type="button" class="btn-outline" style="height:2.5rem;font-size:0.8125rem;" data-act="go-state" data-id="30">Log in</button>
                </div>
              </div>
            ` : `
              <div class="card-box" style="display:flex;align-items:center;gap:0.6875rem;">
                <span class="lc-monogram" style="background:var(--green);border-radius:50%;width:2.625rem;height:2.625rem;">AR</span>
                <div style="flex:1;min-width:0;">
                  <b style="display:block;font-size:0.875rem;overflow:hidden;text-overflow:ellipsis;">${esc(app.regEmail)}</b>
                  <span style="font-size:0.7063rem;color:var(--muted);">@${esc(app.regUsername)} · SSN &amp; bank # omitted</span>
                </div>
                <span class="tag-pick">✓ Verified</span>
              </div>

              <div>
                <div style="font-size:0.6875rem;font-weight:800;color:var(--muted);margin:0 0 0.375rem 0.25rem;">SECURITY &amp; ALERTS</div>
                <div class="card-box" style="padding:0.25rem 0.875rem;">
                  <label class="m3-switch-row">
                    <div class="m3-sw-copy"><b>Fingerprint &amp; face unlock</b><span>Use Android BiometricPrompt to unlock 7-day offers</span></div>
                    <span class="m3-switch"><input type="checkbox" ${app.biometricsEnabled ? "checked" : ""} data-act="toggle-sw" data-key="biometricsEnabled" /><i class="m3-slider"></i></span>
                  </label>
                  <label class="m3-switch-row">
                    <div class="m3-sw-copy"><b>7-day offer expiry push alerts</b><span>Notify 24h before accepted offers expire</span></div>
                    <span class="m3-switch"><input type="checkbox" ${app.alertsPush ? "checked" : ""} data-act="toggle-sw" data-key="alertsPush" /><i class="m3-slider"></i></span>
                  </label>
                  <label class="m3-switch-row">
                    <div class="m3-sw-copy"><b>Application reminder emails</b><span>Send comparison copy &amp; draft resume link</span></div>
                    <span class="m3-switch"><input type="checkbox" ${app.alertsEmail ? "checked" : ""} data-act="toggle-sw" data-key="alertsEmail" /><i class="m3-slider"></i></span>
                  </label>
                  <label class="m3-switch-row">
                    <div class="m3-sw-copy"><b>Monthly rate updates</b><span>Optional personal loan rate digest</span></div>
                    <span class="m3-switch"><input type="checkbox" ${app.alertsDigest ? "checked" : ""} data-act="toggle-sw" data-key="alertsDigest" /><i class="m3-slider"></i></span>
                  </label>
                </div>
              </div>
            `}

            <div>
              <div style="font-size:0.6875rem;font-weight:800;color:var(--muted);margin:2px 0 0.375rem 0.25rem;">DISCLOSURES, PRIVACY &amp; SUPPORT</div>
              <div class="card-box" style="padding:2px 0.875rem;">
                ${[
                  ["rates", "Rates, APR (5.99%–35.99%) & example", "61 days – 60 mos representative TILA cost"],
                  ["esign", "Advertiser disclosure & US lenders", "How marketplace compensation works"],
                  ["fcra", "Privacy Notice, Terms & FCRA Policy", "Soft credit inquiry & data retention rules"],
                  ["ccpa", "Do Not Sell or Share My Info (CCPA)", app.ccpaOptOut ? "Opt-out active (analytics restricted)" : "Manage state privacy preference"]
                ].map(([tab, t, sub]) => `
                  <button type="button" style="width:100%;border:0;background:none;padding:0.75rem 0;border-bottom:1px solid #EFEAE0;display:flex;align-items:center;justify-content:space-between;text-align:left;cursor:pointer;" data-act="open-policy" data-tab="${tab}">
                    <div>
                      <b style="display:block;font-size:0.8125rem;color:var(--ink);">${esc(t)}</b>
                      <span style="font-size:0.7rem;color:var(--muted);">${esc(sub)}</span>
                    </div>
                    <span style="font-size:1.0625rem;color:var(--muted);">›</span>
                  </button>`).join("")}
                <div style="padding:0.6875rem 0;font-size:0.75rem;color:var(--muted);display:flex;justify-content:space-between;">
                  <span>Help &amp; Support</span><b style="color:var(--green);">support@credybara.com</b>
                </div>
              </div>
            </div>
          </div>
        </div>
        ${renderBottomTabs("account")}
      </div>`;
  }

  function renderAuth() {
    const isReg = app.authTab === "register";
    return `
      <div class="app-view">
        <div class="flow-header" style="border-bottom:0;padding-bottom:0.25rem;">
          <div class="fh-top" style="margin-bottom:0;">
            <div class="fh-left">
              <button type="button" class="icon-btn" data-act="tab-account" aria-label="Back">${ICO.back}</button>
              <span class="bara-av-sm"></span>
              <span class="fh-title">Credybara</span>
            </div>
            <button type="button" class="icon-btn" data-act="tab-account" aria-label="Close">${ICO.close}</button>
          </div>
        </div>

        <div class="scroll-y">
          <div class="stream-pad" style="padding-top:0.375rem;">
            <div class="auth-switcher">
              <button type="button" class="auth-sw-tab ${isReg ? "active" : ""}" data-act="switch-auth" data-tab="register">Create account</button>
              <button type="button" class="auth-sw-tab ${!isReg ? "active" : ""}" data-act="switch-auth" data-tab="login">Log in</button>
            </div>

            ${isReg && app.regStep === "form" ? `
              <div class="sculpted-tray">
              <form class="card-box" data-act="submit-reg-step1">
                <h3>Keep your options for 7 days</h3>
                <p class="card-sub">Step 1 of 2 · Enter your details to get a 6-digit email verification code.</p>
                <div class="form-group">
                  <label class="form-label">Username</label>
                  <div class="field-wrap ${app.errors.regUsername ? "invalid" : ""}">
                    <input class="real-input" type="text" data-afield="regUsername" value="${esc(app.regUsername)}" placeholder="alex_rivera" />
                  </div>
                  ${app.errors.regUsername ? `<p class="field-err-msg">${esc(app.errors.regUsername)}</p>` : ""}
                </div>
                <div class="form-group">
                  <label class="form-label">Email address</label>
                  <div class="field-wrap ${app.errors.regEmail ? "invalid" : ""}">
                    <input class="real-input" type="email" data-afield="regEmail" value="${esc(app.regEmail)}" placeholder="name@example.com" />
                  </div>
                  ${app.errors.regEmail ? `<p class="field-err-msg">${esc(app.errors.regEmail)}</p>` : ""}
                </div>
                <div class="form-group">
                  <label class="form-label"><span>Password</span><span style="font-size:0.6875rem;color:${app.regPassword.length >= 12 ? "var(--green)" : "var(--muted)"};">12+ chars ${app.regPassword.length >= 12 ? "✓" : ""}</span></label>
                  <div class="field-wrap ${app.errors.regPassword ? "invalid" : ""}">
                    <input class="real-input" type="${app.showRegPwd ? "text" : "password"}" data-afield="regPassword" value="${esc(app.regPassword)}" placeholder="At least 12 characters" />
                    <button type="button" class="eye-btn" data-act="toggle-app-bool" data-key="showRegPwd">${app.showRegPwd ? "Hide" : "Show"}</button>
                  </div>
                  ${app.errors.regPassword ? `<p class="field-err-msg">${esc(app.errors.regPassword)}</p>` : ""}
                </div>
                <div class="form-group">
                  <label class="form-label">Confirm password</label>
                  <div class="field-wrap ${app.errors.regConfirm ? "invalid" : ""}">
                    <input class="real-input" type="${app.showRegPwd ? "text" : "password"}" data-afield="regConfirm" value="${esc(app.regConfirm)}" placeholder="Re-enter password" />
                  </div>
                  ${app.errors.regConfirm ? `<p class="field-err-msg">${esc(app.errors.regConfirm)}</p>` : ""}
                </div>
                <label style="display:flex;align-items:flex-start;gap:0.5rem;cursor:pointer;margin-bottom:0.75rem;">
                  <input type="checkbox" ${app.regTerms ? "checked" : ""} data-act="toggle-app-bool" data-key="regTerms" style="width:1.0625rem;height:1.0625rem;margin-top:2px;accent-color:var(--green);" />
                  <span style="font-size:0.7188rem;color:var(--ink-2);line-height:1.4;">I agree to the Credybara <button type="button" class="gp-link" data-act="open-policy" data-tab="esign">Terms of Use</button> and <button type="button" class="gp-link" data-act="open-policy" data-tab="privacy">Privacy Notice</button>.</span>
                </label>
                ${app.errors.regTerms ? `<p class="field-err-msg" style="margin-bottom:0.625rem;">${esc(app.errors.regTerms)}</p>` : ""}
                <button type="submit" class="btn-primary">Send verification code →</button>
              </form>
              </div>
            ` : isReg && app.regStep === "otp" ? `
              <div class="summary-acc">
                <div class="sa-left">
                  <span class="sa-done-dot">✓</span>
                  <div class="sa-copy">
                    <b>${esc(app.regEmail)}</b>
                    <span>6-digit verification code sent</span>
                  </div>
                </div>
                <button type="button" class="change-link" data-act="reg-change-email">Change</button>
              </div>

              <div class="sculpted-tray">
              <form class="card-box" data-act="verify-otp-submit">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.25rem;">
                  <h3 style="margin:0;font-size:0.9062rem;">Enter 6-digit email code</h3>
                  ${app.otpCooldown > 0
                    ? `<span id="otpTimerLabel" style="font-size:0.75rem;color:var(--muted);font-weight:700;">Resend in ${app.otpCooldown}s</span>`
                    : `<button type="button" style="border:0;background:none;padding:0;color:var(--green);font-size:0.7625rem;font-weight:800;cursor:pointer;" data-act="resend-otp">↻ Resend code</button>`}
                </div>
                <p class="card-sub" style="margin-bottom:0.5rem;">Type digits directly (any 6 digits except 000000), or tap helper below.</p>

                <div class="otp-boxes">
                  ${[0, 1, 2, 3, 4, 5].map((i) => `
                    <input class="otp-digit ${app.otpError ? "invalid" : ""}" type="text" inputmode="numeric" maxlength="1"
                      data-otp-idx="${i}" value="${esc(app.otpDigits[i] || "")}" aria-label="Digit ${i + 1}" />
                  `).join("")}
                </div>
                ${app.otpError ? `<p class="field-err-msg" style="margin-bottom:0.5rem;">${esc(app.otpError)}</p>` : ""}

                <div class="chip-row" style="margin-bottom:0.6875rem;">
                  <button type="button" class="q-chip" data-act="fill-otp" data-code="482916">Fill valid 482916</button>
                  <button type="button" class="q-chip" data-act="fill-otp" data-code="000000">Test invalid 000000</button>
                  ${app.otpCooldown > 0 ? `<button type="button" class="q-chip" data-act="skip-otp-timer">Skip 42s timer →</button>` : ""}
                </div>

                <button type="submit" class="btn-primary" ${app.otpDigits.join("").length < 6 ? "disabled" : ""}>Verify &amp; create account →</button>
              </form>
              </div>
            ` : `
              <div class="sculpted-tray">
              <form class="card-box" data-act="login-submit">
                <h3>Welcome back</h3>
                <p class="card-sub">Sign in to view your saved 7-day loan options.</p>
                <div class="form-group">
                  <label class="form-label">Email address</label>
                  <div class="field-wrap ${app.errors.loginEmail ? "invalid" : ""}">
                    <input class="real-input" type="email" data-afield="loginEmail" value="${esc(app.loginEmail)}" placeholder="name@example.com" />
                  </div>
                  ${app.errors.loginEmail ? `<p class="field-err-msg">${esc(app.errors.loginEmail)}</p>` : ""}
                </div>
                <div class="form-group">
                  <label class="form-label">
                    <span>Password</span>
                    <button type="button" class="gp-link" data-act="open-forgot">Forgot?</button>
                  </label>
                  <div class="field-wrap ${app.errors.loginPassword ? "invalid" : ""}">
                    <input class="real-input" type="${app.showLoginPwd ? "text" : "password"}" data-afield="loginPassword" value="${esc(app.loginPassword)}" placeholder="Enter password" />
                    <button type="button" class="eye-btn" data-act="toggle-app-bool" data-key="showLoginPwd">${app.showLoginPwd ? "Hide" : "Show"}</button>
                  </div>
                  ${app.errors.loginPassword ? `<p class="field-err-msg">${esc(app.errors.loginPassword)}</p>` : ""}
                </div>
                <button type="submit" class="btn-primary" style="margin-bottom:0.5625rem;">Log in</button>
                <button type="button" class="btn-outline" data-act="open-biometric-prompt">
                  Unlock with Fingerprint or Face
                </button>
              </form>
              </div>
            `}
          </div>
        </div>
        <div class="gesture-bar"><i></i></div>
      </div>`;
  }

  function renderForgot() {
    return `
      <div class="app-view">
        <div class="flow-header" style="border-bottom:0;">
          <div class="fh-top" style="margin-bottom:0;">
            <div class="fh-left">
              <button type="button" class="icon-btn" data-act="go-state" data-id="30" aria-label="Back">${ICO.back}</button>
              <span class="bara-av-sm"></span>
              <span class="fh-title">Reset password</span>
            </div>
          </div>
        </div>
        <div class="scroll-y">
          <div class="stream-pad">
            ${!app.forgotSent ? `
              <form class="card-box" data-act="send-forgot-submit">
                <h3>Forgot your password?</h3>
                <p class="card-sub">Enter your account email and we’ll send a one-time password reset link.</p>
                <div class="form-group">
                  <label class="form-label">Email address</label>
                  <div class="field-wrap">
                    <input class="real-input" type="email" data-afield="forgotEmail" value="${esc(app.forgotEmail)}" placeholder="name@example.com" required />
                  </div>
                </div>
                <button type="submit" class="btn-primary">Send reset link →</button>
              </form>
            ` : `
              <div class="card-box" style="text-align:center;padding:1.25rem 1rem;">
                <div style="width:6.5rem;height:6rem;margin:0 auto 0.625rem;background:url('state-4-resetmail.png') center/contain no-repeat;"></div>
                <span class="tag-pick">Reset link sent</span>
                <h3 style="margin-top:0.5rem;font-size:1.0625rem;">Check your inbox</h3>
                <p class="card-sub" style="margin-bottom:0.625rem;">
                  If an account matches <b>${esc(app.forgotEmail)}</b>, we sent a password reset link. Check your spam folder if it doesn’t arrive within 2 minutes.
                </p>
                <button type="button" class="btn-text" style="font-size:0.75rem;" data-act="edit-forgot-email">Try a different email</button>
              </div>
              <div class="summary-acc">
                <span style="font-size:0.75rem;color:var(--muted);">Didn’t get the email?</span>
                <button type="button" style="border:0;background:none;color:var(--green);font-size:0.7625rem;font-weight:800;cursor:pointer;" data-act="resend-forgot">↻ Resend reset link</button>
              </div>
            `}
          </div>
        </div>
        <div class="bottom-dock" style="padding-top:0.625rem;">
          <button type="button" class="btn-primary" data-act="back-to-password-login">Back to log in</button>
          <div class="gesture-bar" style="height:0.75rem;"><i></i></div>
        </div>
      </div>`;
  }

  // =========================================================================
  // MODAL OVERLAYS: 09 Inline Editor | 17 Policy | 29 Bio Opt-In | 30 BioPrompt | 21 CCT
  // =========================================================================
  function renderOverlays() {
    let html = "";

    // 09: Bottom Single-Row Editor Sheet on Confirm Card
    if (app.editingConfirmField) {
      const f = app.editingConfirmField;
      let editorBody = "";
      if (f === "purpose") {
        editorBody = `
          <div class="seg-pills" style="grid-template-columns:1fr 1fr;margin-bottom:0.75rem;">
            ${GOALS.map((g) => `<button type="button" class="seg-pill ${app.purpose === g.id ? "selected" : ""}" data-act="set-str" data-key="purpose" data-val="${g.id}">${esc(g.label)}</button>`).join("")}
          </div>`;
      } else if (f === "amount") {
        editorBody = `
          <div class="chip-row">
            ${[1500, 3000, 5000, 8000].map((v) => `<button type="button" class="choice-chip ${app.amount === v ? "selected" : ""}" data-act="set-num" data-key="amount" data-val="${v}">${money(v)}</button>`).join("")}
          </div>
          <div class="field-wrap" style="margin-bottom:0.75rem;">
            <span style="font-weight:800;color:var(--green);margin-right:0.25rem;">$</span>
            <input id="sheetNumInput" class="real-input" type="number" inputmode="numeric" min="500" max="35000" step="100" value="${app.amount}" />
          </div>`;
      } else if (f === "budget") {
        editorBody = `
          <div class="chip-row">
            ${[[100, "$100/mo"], [150, "$150/mo"], [200, "$200/mo"], [0, "No limit"]].map(([v, l]) => `
              <button type="button" class="choice-chip ${(app.monthlyBudget || 0) === v ? "selected" : ""}" data-act="set-budget-chip" data-val="${v}">${l}</button>
            `).join("")}
          </div>
          <div class="field-wrap" style="margin-bottom:0.75rem;">
            <span style="font-weight:800;color:var(--green);margin-right:0.25rem;">$</span>
            <input id="sheetBudgetInput" class="real-input" type="number" inputmode="numeric" placeholder="No limit" value="${app.monthlyBudget || ""}" />
            <span style="font-size:0.75rem;color:var(--muted);">per month</span>
          </div>`;
      } else if (f === "term") {
        editorBody = `
          <div class="chip-row" style="margin-bottom:0.75rem;">
            ${[[12, "12 mos"], [24, "24 mos"], [36, "36 mos"], [48, "48 mos"], [0, "No preference"]].map(([v, l]) => `
              <button type="button" class="choice-chip ${(app.desiredTerm || 0) === v ? "selected" : ""}" data-act="set-term-chip" data-val="${v}">${l}</button>
            `).join("")}
          </div>`;
      } else if (f === "credit") {
        editorBody = `
          <div class="seg-pills" style="grid-template-columns:1fr 1fr;margin-bottom:0.75rem;">
            ${CREDITS.map((c) => `<button type="button" class="seg-pill ${app.credit === c.id ? "selected" : ""}" data-act="set-str" data-key="credit" data-val="${c.id}">${esc(c.label)}</button>`).join("")}
          </div>`;
      }
      const titles = { purpose: "Loan purpose", amount: "Loan amount", budget: "Monthly budget", term: "Payoff time", credit: "Estimated credit" };
      html += `
        <div class="sheet-backdrop" data-act="save-confirm-sheet">
          <div class="bottom-sheet">
            <div class="sheet-handle"></div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.625rem;">
              <b style="font-size:0.9375rem;">Update ${titles[f] || "item"}</b>
              <span style="font-size:0.7188rem;color:var(--muted);">Tap preset or type</span>
            </div>
            ${editorBody}
            <button type="button" class="btn-primary" data-act="save-confirm-sheet">Done</button>
          </div>
        </div>`;
    }

    // 17: Native Half-Screen Agreements & Disclosures Bottom Sheet
    if (app.policySheetTab) {
      const t = app.policySheetTab;
      const clauses = {
        rates: `
          <p><b>Repayment Period:</b> 61 days to 60 months across participating direct US installment lenders (no short-term &lt;60-day payday products).</p>
          <p><b>APR Range:</b> 5.99% to 35.99% maximum APR (including interest and applicable origination fees under Truth in Lending Act rules).</p>
          <p><b>Representative Example:</b> Borrowing $3,000 over 24 months at 18.90% APR results in 24 monthly payments of $146.00 and a total repayment of $3,504.00.</p>
          <p><b>Marketplace Role:</b> Credybara is a loan marketplace, not a direct lender, and never charges fees to consumers.</p>`,
        esign: `
          <p><b>1. Electronic Delivery (E-Sign):</b> You consent to receive prequalification notices, disclosures, and communications electronically.</p>
          <p><b>2. Advertiser Compensation:</b> Participating lenders may pay Credybara a referral fee when you continue an application. Compensation does not alter your selected comparison sort order.</p>`,
        privacy: `
          <p><b>Data Minimization:</b> Optional 7-day saved offer summaries store lender links and estimated terms while omitting your 9-digit SSN, phone number, and bank account number.</p>
          <p><b>Selected Recipients Only:</b> Your application fields are transmitted exclusively to the specific lenders you check before submitting.</p>`,
        fcra: `
          <p><b>Written Soft-Inquiry Instruction (FCRA):</b> By checking the permission box in Step 5, you provide written instructions under the Fair Credit Reporting Act authorizing your selected providers to perform a <b>soft consumer report inquiry</b> solely to check prequalified options.</p>
          <p><b>Zero Credit Score Impact:</b> Soft inquiries never lower your credit score. A hard credit pull only occurs if you sign a final loan contract on a lender’s own website.</p>`,
        ccpa: `
          <p><b>State Privacy Preference (CCPA / CPRA):</b> Directing us to send your request to lenders you explicitly select is necessary to fulfill your comparison. You may opt out of any non-essential marketing analytics sharing below:</p>
          <label class="m3-switch-row" style="background:var(--paper);padding:0.625rem 0.75rem;border-radius:0.75rem;margin-top:0.5rem;">
            <div class="m3-sw-copy"><b>Do Not Sell or Share My Personal Info</b><span>Restricts analytics to strictly necessary events</span></div>
            <span class="m3-switch"><input type="checkbox" ${app.ccpaOptOut ? "checked" : ""} data-act="toggle-sw" data-key="ccpaOptOut" /><i class="m3-slider"></i></span>
          </label>`
      };
      html += `
        <div class="sheet-backdrop" data-act="close-policy">
          <div class="bottom-sheet">
            <div class="sheet-handle"></div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5625rem;">
              <div>
                <b style="font-size:0.9688rem;display:block;">Agreements &amp; Disclosures</b>
                <span style="font-size:0.6875rem;color:var(--muted);">Version v2026.12 · Form inputs preserved beneath</span>
              </div>
              <button type="button" class="icon-btn" data-act="close-policy">${ICO.close}</button>
            </div>
            <div class="quick-chips-scroll" style="margin-bottom:0.5rem;">
              ${[["fcra", "FCRA Soft Check"], ["rates", "Rates & APR"], ["esign", "E-Sign & Terms"], ["privacy", "Privacy"], ["ccpa", "CCPA Opt-Out"]].map(([k, lbl]) => `
                <button type="button" class="choice-chip ${t === k ? "selected" : ""}" style="padding:0.3125rem 0.625rem;font-size:0.7063rem;" data-act="open-policy" data-tab="${k}">${lbl}</button>
              `).join("")}
            </div>
            <div class="scroll-y" style="font-size:0.7688rem;line-height:1.52;color:var(--ink-2);max-height:18.125rem;padding-right:0.25rem;margin-bottom:0.75rem;">
              ${clauses[t] || clauses.fcra}
            </div>
            <button type="button" class="btn-primary" data-act="close-policy">Close &amp; return</button>
          </div>
        </div>`;
    }

    // 29: Post-Auth Biometric Opt-In Invitation Sheet
    if (app.showBioOptIn) {
      html += `
        <div class="sheet-backdrop" data-act="skip-bio-optin">
          <div class="bottom-sheet" style="text-align:center;">
            <div class="sheet-handle"></div>
            <div style="width:5.5rem;height:5.5rem;margin:0 auto 0.5rem;background:url('state-5-biometric.png') center/contain no-repeat;"></div>
            <span class="soft-badge" style="margin:0 auto 0.5rem;">🔒 Android USE_BIOMETRIC · Stays on device</span>
            <h3 style="font-size:1.0625rem;margin:0 0 0.3125rem;">Enable fingerprint or face?</h3>
            <p class="card-sub">Unlock saved 7-day loan offers without retyping your password. Biometric verification runs inside Android’s hardware TEE — no camera permission required.</p>
            <div style="display:flex;justify-content:center;gap:1.375rem;margin:0.25rem 0 0.875rem;color:var(--green);font-size:0.75rem;font-weight:700;">
              <span style="display:inline-flex;align-items:center;gap:0.375rem;">${ICO.fp} Fingerprint</span>
              <span style="display:inline-flex;align-items:center;gap:0.375rem;">${ICO.face} Face unlock</span>
            </div>
            <button type="button" class="btn-primary" data-act="enable-bio-optin">Enable fingerprint or face</button>
            <button type="button" class="btn-text" style="margin-top:0.25rem;" data-act="skip-bio-optin">Not now (set up later in Account)</button>
          </div>
        </div>`;
    }

    // 30: Android Native BiometricPrompt Dual-Modality Sheet
    if (app.showBioPrompt) {
      html += `
        <div class="sheet-backdrop" data-act="dismiss-bio-prompt">
          <div class="bottom-sheet" style="text-align:center;">
            <div class="sheet-handle"></div>
            <div style="display:flex;align-items:center;justify-content:center;gap:0.4375rem;font-size:0.7188rem;font-weight:700;color:var(--muted);margin-bottom:0.375rem;">
              <span class="bara-av-sm" style="width:1.25rem;height:1.25rem;"></span>
              <span>Credybara · Android BiometricPrompt</span>
            </div>
            <h3 style="font-size:1.0625rem;margin:0 0 0.3125rem;">Verify it’s you</h3>
            <span class="stage-pill" style="margin:0 auto 0.4375rem;display:inline-block;">${esc(app.loginEmail)}</span>
            <p class="card-sub">Tap Fingerprint or Face below to simulate hardware verification</p>
            <div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:0.625rem;margin:0.375rem 0 1rem;">
              <button type="button" style="border:1.5px solid var(--green);background:var(--mint);border-radius:1rem;padding:0.75rem 0.5rem;cursor:pointer;color:var(--green);" data-act="pass-biometric" data-sensor="Fingerprint">
                <div style="width:3rem;height:3rem;border-radius:50%;background:var(--green);color:#FFF;display:flex;align-items:center;justify-content:center;margin:0 auto 0.375rem;animation:bioRing 2.2s infinite;">${ICO.fp}</div>
                <b style="font-size:0.75rem;color:#143327;">Tap Fingerprint</b>
              </button>
              <span style="font-size:0.7188rem;color:var(--muted);font-weight:700;">or</span>
              <button type="button" style="border:1.5px solid var(--green);background:var(--mint);border-radius:1rem;padding:0.75rem 0.5rem;cursor:pointer;color:var(--green);" data-act="pass-biometric" data-sensor="Face Unlock">
                <div style="width:3rem;height:3rem;border-radius:50%;background:var(--green);color:#FFF;display:flex;align-items:center;justify-content:center;margin:0 auto 0.375rem;animation:bioRing 2.2s infinite 0.5s;">${ICO.face}</div>
                <b style="font-size:0.75rem;color:#143327;">Tap Face Unlock</b>
              </button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <button type="button" class="btn-text" style="color:var(--muted);" data-act="dismiss-bio-prompt">Cancel</button>
              <button type="button" class="choice-chip" data-act="dismiss-bio-prompt">Use password instead</button>
            </div>
          </div>
        </div>`;
    }

    // 21: Android Chrome Custom Tabs In-App Lender Contract Signing Page
    if (app.customTabLender) {
      const isTx = app.customTabLender === "lonestar";
      const isPartner = app.customTabLender === "roundsky";
      const apr = app.tilaAutopay ? 15.25 : 15.5;
      const tila = calcMonthly(app.amount, apr, 24, 0);
      const domain = isPartner ? "apply.roundsky.com" : isTx ? "portal.lonestardirect-tx.com" : "apply.cedarpinefinance.com";
      const lenderTitle = isPartner ? "Round Sky Partner Network" : isTx ? "LoneStar Direct (TX CAB)" : "Cedar & Pine Finance";

      html += `
        <div class="cct-overlay">
          <div class="cct-bar">
            <button type="button" class="icon-btn" data-act="close-cct" aria-label="Close Custom Tab and return to Credybara">${ICO.close}</button>
            <div class="cct-url-box">
              <b>${esc(lenderTitle)} — Loan Review</b>
              <span>🔒 https://${domain}</span>
            </div>
            <span class="stage-pill" style="font-size:0.6562rem;">Custom Tab</span>
          </div>
          <div style="background:#E6F4EC;padding:0.375rem 0.875rem;font-size:0.6875rem;font-weight:700;color:#143327;display:flex;justify-content:space-between;">
            <span>External lender site · Pre-filled via token</span>
            <span>✕ returns to Credybara</span>
          </div>
          <div class="scroll-y" style="padding:0.8125rem 0.9375rem;">
            <div class="card-box" style="margin-bottom:0.6875rem;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
                <b style="font-size:0.9375rem;">${esc(lenderTitle)}</b>
                <span class="tag-pick">Pre-screened</span>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;background:#F4F7F5;border-radius:0.75rem;padding:0.625rem;margin-bottom:0.625rem;">
                <div><span style="font-size:0.6562rem;color:var(--muted);display:block;">APR (Truth in Lending)</span><b style="font-size:1rem;">${apr.toFixed(2)}%</b></div>
                <div><span style="font-size:0.6562rem;color:var(--muted);display:block;">Monthly Payment</span><b style="font-size:1rem;color:var(--green);">$${tila.monthly}/mo</b></div>
                <div><span style="font-size:0.6562rem;color:var(--muted);display:block;">Amount Financed</span><b style="font-size:0.875rem;">${money(app.amount)}</b></div>
                <div><span style="font-size:0.6562rem;color:var(--muted);display:block;">Total of 24 Payments</span><b style="font-size:0.875rem;">$${tila.total.toLocaleString()}</b></div>
              </div>
              <label class="m3-switch-row" style="padding:0.375rem 0 2px;">
                <div class="m3-sw-copy"><b>Optional AutoPay (-0.25% APR)</b><span>Not required for loan approval</span></div>
                <span class="m3-switch"><input type="checkbox" ${app.tilaAutopay ? "checked" : ""} data-act="toggle-app-bool" data-key="tilaAutopay" /><i class="m3-slider"></i></span>
              </label>
            </div>

            <form class="card-box" data-act="sign-lender-contract">
              <h3 style="font-size:0.875rem;">Final Lender Verification &amp; E-Signature</h3>
              <p class="card-sub">Applicant: <b>${esc(app.profile.firstName)} ${esc(app.profile.lastName)}</b> · ${esc(app.profile.city)}, ${esc(app.profile.state)}</p>
              <label style="display:flex;align-items:flex-start;gap:0.5rem;cursor:pointer;margin-bottom:0.625rem;">
                <input type="checkbox" ${app.tilaAgreed ? "checked" : ""} data-act="toggle-app-bool" data-key="tilaAgreed" style="width:1.0625rem;height:1.0625rem;margin-top:2px;accent-color:var(--green);" />
                <span style="font-size:0.7188rem;color:var(--ink-2);line-height:1.4;">I agree to ${esc(lenderTitle)}’s Truth-in-Lending Agreement and authorize a final credit review by the lender.</span>
              </label>
              <div class="form-group">
                <label class="form-label">Full legal name (electronic signature)</label>
                <div class="field-wrap">
                  <input class="real-input" type="text" data-afield="tilaSignature" value="${esc(app.tilaSignature)}" placeholder="${esc(app.profile.firstName + " " + app.profile.lastName)}" />
                </div>
              </div>
              <button type="submit" class="btn-primary">Sign &amp; continue on lender site</button>
            </form>
          </div>
          <div class="gesture-bar"><i></i></div>
        </div>`;
    }

    return html;
  }

  // =========================================================================
  // MASTER RENDER & NON-DESTRUCTIVE EVENT DELEGATION
  // =========================================================================
  function render() {
    const root = document.getElementById("appMount");
    if (!root) return;

    let screenHtml = "";
    if (app.screen === "splash") screenHtml = renderSplash();
    else if (app.screen === "home") screenHtml = renderHome();
    else if (app.screen === "saved_compare") screenHtml = renderSavedOffersCompare();
    else if (app.screen === "flow") screenHtml = renderFlow();
    else if (app.screen === "account") screenHtml = renderAccount();
    else if (app.screen === "auth") screenHtml = renderAuth();
    else if (app.screen === "forgot") screenHtml = renderForgot();

    root.innerHTML = screenHtml + renderOverlays();

    bindLiveDomEvents(root);
    updateWorkbenchSidebar();
  }

  function bindLiveDomEvents(root) {
    // 1. REAL Smoothly Draggable Range Slider (60fps in-place DOM updates — never interrupts drag!)
    const slider = document.getElementById("amtRangeSlider");
    const directInp = document.getElementById("amtDirectInput");
    const continueBtn = document.getElementById("btnAmtContinue");
    const presetRow = document.getElementById("amtPresetRow");

    function updateAmountInPlace(newVal, skipDirectInput) {
      const clamped = Math.max(500, Math.min(35000, Math.round((Number(newVal) || 500) / 100) * 100));
      app.amount = clamped;
      const pct = (((clamped - 500) / (35000 - 500)) * 100).toFixed(2) + "%";
      if (slider) {
        slider.value = String(clamped);
        slider.style.setProperty("--pct", pct);
      }
      if (directInp && !skipDirectInput) {
        directInp.value = clamped.toLocaleString("en-US");
      }
      if (continueBtn) {
        continueBtn.textContent = "Continue with " + money(clamped) + " →";
      }
      if (presetRow) {
        presetRow.querySelectorAll("[data-val]").forEach((btn) => {
          btn.classList.toggle("selected", Number(btn.dataset.val) === clamped);
        });
      }
    }

    if (slider) {
      slider.addEventListener("input", () => updateAmountInPlace(slider.value, false));
    }
    if (directInp) {
      directInp.addEventListener("input", () => {
        const raw = Number(directInp.value.replace(/\D/g, ""));
        if (raw >= 500) updateAmountInPlace(raw, true);
      });
      directInp.addEventListener("blur", () => {
        const raw = Number(directInp.value.replace(/\D/g, "")) || 500;
        updateAmountInPlace(raw, false);
      });
    }

    // 2. Real Scroll Listener for Step 4 Sticky Selection Bar (Screen 15)
    const flowScroll = document.getElementById("flowScrollArea");
    if (flowScroll && app.flowStep === "compare" && app.compareEmailSubmitted) {
      flowScroll.addEventListener("scroll", () => {
        const cta = document.getElementById("compareInlineCta");
        if (!cta) return;
        const containerTop = flowScroll.getBoundingClientRect().top;
        const ctaBottom = cta.getBoundingClientRect().bottom;
        const shouldPin = ctaBottom < containerTop + 18;
        if (shouldPin !== app.compareStickyVisible) {
          const savedScroll = flowScroll.scrollTop;
          app.compareStickyVisible = shouldPin;
          app.activeSpecId = shouldPin ? "15" : "13";
          render();
          const newScroll = document.getElementById("flowScrollArea");
          if (newScroll) newScroll.scrollTop = savedScroll;
        }
      });
    }

    // 3. Live Bara Composer Input (Real-time SSN / Account # Guardrail WITHOUT losing cursor focus!)
    root.querySelectorAll(".composer-input").forEach((inp) => {
      inp.addEventListener("input", () => {
        const prevBlocked = hasSensitiveDigits(app.promptText);
        app.promptText = inp.value;
        const nowBlocked = hasSensitiveDigits(app.promptText);
        if (prevBlocked !== nowBlocked) {
          const pos = inp.selectionStart;
          const id = inp.id;
          render();
          const restored = document.getElementById(id);
          if (restored) {
            restored.focus();
            try { restored.setSelectionRange(pos, pos); } catch (e) {}
          }
        }
      });
    });

    // 4. Compare Email Input live typo check
    const cmpEmail = document.getElementById("cmpEmailInput");
    if (cmpEmail) {
      cmpEmail.addEventListener("input", () => {
        const oldTypo = checkEmailTypo(app.profile.email);
        app.profile.email = cmpEmail.value;
        delete app.errors.compareEmail;
        const newTypo = checkEmailTypo(app.profile.email);
        if (oldTypo !== newTypo) {
          const pos = cmpEmail.selectionStart;
          render();
          const r = document.getElementById("cmpEmailInput");
          if (r) { r.focus(); try { r.setSelectionRange(pos, pos); } catch (e) {} }
        }
      });
    }

    // 5. Real Profile Inputs (Step 5 & Step 6b Texas Fields) — Format & Auto-Clear Errors Live!
    root.querySelectorAll("[data-pfield]").forEach((el) => {
      const key = el.dataset.pfield;
      const evName = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evName, () => {
        let val = el.value;
        if (key === "phone") {
          val = formatPhoneInput(val);
          el.value = val;
        } else if (key === "dob") {
          val = formatDobInput(val);
          el.value = val;
        } else if (key === "ssn") {
          val = formatSsnInput(val);
          el.value = val;
        } else if (key === "zip" || key === "routingNumber" || key === "accountNumber" || key === "monthlyIncome") {
          val = val.replace(/\D/g, "");
          el.value = val;
        } else if (key === "photoIdNumber") {
          val = val.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);
          el.value = val;
        }

        app.profile[key] = val;

        // Auto-clear field error immediately when user edits!
        if (app.errors[key]) {
          delete app.errors[key];
          const wrap = el.closest(".field-wrap");
          if (wrap) wrap.classList.remove("invalid");
          const errP = wrap && wrap.parentElement && wrap.parentElement.querySelector(".field-err-msg");
          if (errP) errP.remove();
        }

        // 5-digit ZIP auto-fills City & State
        if (key === "zip" && val.length === 5 && ZIP_LOOKUP[val]) {
          app.profile.city = ZIP_LOOKUP[val].city;
          app.profile.state = ZIP_LOOKUP[val].state;
          app.profile.photoIdState = ZIP_LOOKUP[val].state;
          render();
          toast("✓ ZIP " + val + " → Auto-filled " + app.profile.city + ", " + app.profile.state);
        }

        // 9-digit ABA Routing Number live check against checksum & 42 Texas blacklist
        if (key === "routingNumber" && val.length === 9) {
          render();
        }
      });
    });

    // 6. Auth & Signature Real Inputs
    root.querySelectorAll("[data-afield]").forEach((el) => {
      const key = el.dataset.afield;
      el.addEventListener("input", () => {
        app[key] = el.value;
        if (app.errors[key]) {
          delete app.errors[key];
          const wrap = el.closest(".field-wrap");
          if (wrap) wrap.classList.remove("invalid");
        }
      });
    });

    // 7. 6-Box Real OTP Inputs (Auto-advance, Backspace, Paste 6 digits!)
    const otpInputs = Array.from(root.querySelectorAll("[data-otp-idx]"));
    otpInputs.forEach((inp, idx) => {
      inp.addEventListener("input", (e) => {
        const d = inp.value.replace(/\D/g, "").slice(-1);
        inp.value = d;
        app.otpDigits[idx] = d;
        app.otpError = "";
        render();
        const nextBoxes = document.querySelectorAll("[data-otp-idx]");
        const focusIdx = d && idx < 5 ? idx + 1 : idx;
        if (nextBoxes[focusIdx]) nextBoxes[focusIdx].focus();
      });
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !inp.value && idx > 0) {
          app.otpDigits[idx - 1] = "";
          render();
          const prevBox = document.querySelectorAll("[data-otp-idx]")[idx - 1];
          if (prevBox) prevBox.focus();
        }
      });
      inp.addEventListener("paste", (e) => {
        const pasted = (e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "").slice(0, 6);
        if (pasted) {
          e.preventDefault();
          for (let i = 0; i < 6; i++) app.otpDigits[i] = pasted[i] || "";
          app.otpError = "";
          render();
          const boxes = document.querySelectorAll("[data-otp-idx]");
          if (boxes[Math.min(5, pasted.length - 1)]) boxes[Math.min(5, pasted.length - 1)].focus();
        }
      });
    });
  }

  // =========================================================================
  // GLOBAL CLICK & FORM SUBMIT HANDLER
  // =========================================================================
  function handleActionClick(e) {
    const target = e.target.closest("[data-act]");
    if (!target || target.tagName === "FORM") return;
    if (target.classList.contains("sheet-backdrop") && e.target !== target) return;
    if (e.type === "click" && target.tagName === "INPUT" && target.type === "checkbox") return;
    if (e.type === "click" && target.tagName === "BUTTON" && target.type !== "submit" && target.closest("label")) {
      e.preventDefault();
    }
    const act = target.dataset.act;

    switch (act) {
      case "skip-splash":
        jumpToState("02");
        break;
      case "tab-home":
        clearTimers();
        app.screen = "home";
        app.activeSpecId = { new: "02", draft: "03", active: "04", expired: "05" }[app.homeState] || "02";
        render();
        break;
      case "tab-account":
        clearTimers();
        app.screen = "account";
        app.activeSpecId = app.isSignedIn ? "25" : "24";
        render();
        break;
      case "go-state":
        jumpToState(target.dataset.id);
        break;
      case "pick-goal":
        app.purpose = target.dataset.goal;
        app.amount = goalObj(app.purpose).preset;
        jumpToState("10");
        break;
      case "resume-draft":
        app.screen = "flow";
        if (["delivery", "partner_fallback", "all_declined"].includes(app.flowStep)) app.flowStep = "details";
        app.activeSpecId = "16";
        render();
        break;
      case "fresh-start":
        app.homeState = "new";
        app.flowStep = "amount";
        app.amount = 3000;
        app.purpose = "debt";
        app.compareQa = [];
        jumpToState("02");
        toast("Started a fresh loan check");
        break;
      case "exit-flow-draft":
        clearTimers();
        if (app.flowStep === "delivery") {
          app.homeState = "active";
          jumpToState("04");
        } else {
          app.homeState = "draft";
          jumpToState("03");
          toast("Draft automatically saved on this phone (Home State B)");
        }
        break;
      case "flow-back": {
        const backOrder = {
          ai_prompt: "02",
          ai_confirm: "07",
          ai_redacted: "07",
          amount: "02",
          priority: "10",
          credit: "11",
          compare: "12",
          details: "13",
          checking: "16",
          results: "16",
          tx_details: "18",
          delivery: "19",
          partner_fallback: "16",
          all_declined: "18",
          conn_error: "16",
          no_match: "16"
        };
        jumpToState(backOrder[app.flowStep] || "02");
        break;
      }
      case "amt-step": {
        const delta = Number(target.dataset.delta) || 500;
        app.amount = Math.max(500, Math.min(35000, app.amount + delta));
        render();
        break;
      }
      case "amt-preset":
        app.amount = Number(target.dataset.val) || 3000;
        render();
        break;
      case "confirm-amount":
        jumpToState("11");
        break;
      case "pick-priority":
        app.priority = target.dataset.id;
        app.sortBy = app.priority;
        render();
        setTimeout(() => jumpToState("12"), 150);
        break;
      case "pick-credit":
        app.credit = target.dataset.id;
        app.compareEmailSubmitted = false;
        render();
        setTimeout(() => {
          app.screen = "flow";
          app.flowStep = "compare";
          app.activeSpecId = "13";
          render();
        }, 150);
        break;
      case "reopen-compare-email":
        app.compareEmailSubmitted = false;
        render();
        break;
      case "fix-email-typo":
        app.profile.email = target.dataset.fix;
        delete app.errors.compareEmail;
        render();
        break;
      case "sort-compare":
        app.sortBy = target.dataset.sort;
        render();
        break;
      case "toggle-cmp-lender": {
        const lid = target.dataset.id;
        app.compareSelected[lid] = !app.compareSelected[lid];
        render();
        break;
      }
      case "scroll-to-cards": {
        const sc = document.getElementById("flowScrollArea");
        if (sc) sc.scrollTo({ top: 0, behavior: "smooth" });
        app.compareStickyVisible = false;
        render();
        break;
      }
      case "stop-ai-reply":
        clearTimers();
        app.aiReplying = false;
        app.pendingQuestion = "";
        app.activeSpecId = "13";
        render();
        break;
      case "use-example":
        parsePromptToDemand(target.dataset.val);
        app.promptText = "";
        jumpToState("08");
        break;
      case "quick-chip": {
        const val = target.dataset.val;
        const mode = target.dataset.mode;
        if (val === "__OPEN_LONESTAR__") {
          app.customTabLender = "lonestar";
          render();
          return;
        }
        if (mode === "append") {
          app.promptText = (app.promptText || "Need $3,000 to pay off cards") + val;
          render();
        } else if (mode === "fill") {
          app.promptText = val;
          render();
        } else {
          submitChatText(val);
        }
        break;
      }
      case "scrub-input":
        app.promptText = scrubSensitiveDigits(app.promptText);
        render();
        if (target.dataset.target) {
          const inp = document.getElementById(target.dataset.target);
          if (inp) inp.focus();
        }
        toast("✓ Sensitive digits scrubbed locally");
        break;
      case "edit-confirm-row":
        app.editingConfirmField = target.dataset.field;
        app.activeSpecId = "09";
        render();
        break;
      case "set-budget-chip": {
        const v = Number(target.dataset.val);
        app.monthlyBudget = v > 0 ? v : null;
        render();
        break;
      }
      case "set-term-chip": {
        const v = Number(target.dataset.val);
        app.desiredTerm = v > 0 ? v : null;
        render();
        break;
      }
      case "save-confirm-sheet": {
        const numInp = document.getElementById("sheetNumInput");
        if (numInp && numInp.value) {
          app.amount = Math.max(500, Math.min(35000, Math.round(Number(numInp.value) / 100) * 100));
        }
        const bInp = document.getElementById("sheetBudgetInput");
        if (bInp) {
          const bv = Number(bInp.value);
          app.monthlyBudget = bv > 0 ? bv : null;
        }
        app.editingConfirmField = null;
        app.activeSpecId = "08";
        render();
        break;
      }
      case "confirm-understood":
        if (app.monthlyBudget) app.sortBy = "monthly";
        app.compareEmailSubmitted = true;
        jumpToState("13");
        toast("✓ Skipped answered steps straight to your " + money(app.amount) + " comparison");
        break;
      case "open-section":
        app.editingSection = target.dataset.sec;
        render();
        break;
      case "save-section":
        app.editingSection = null;
        render();
        break;
      case "set-bool":
        app.profile[target.dataset.key] = target.dataset.val === "true";
        render();
        break;
      case "set-num":
        if (target.dataset.key === "amount") app.amount = Number(target.dataset.val);
        else app.profile[target.dataset.key] = Number(target.dataset.val);
        render();
        break;
      case "set-str":
        if (["purpose", "credit"].includes(target.dataset.key)) app[target.dataset.key] = target.dataset.val;
        else app.profile[target.dataset.key] = target.dataset.val;
        render();
        break;
      case "set-photo-type": {
        const v = Number(target.dataset.val);
        app.profile.photoIdType = v;
        if (v === 11) app.profile.photoIdState = app.profile.state; // Passport defaults to residential state
        render();
        break;
      }
      case "toggle-secret":
        app.profile[target.dataset.key] = !app.profile[target.dataset.key];
        render();
        break;
      case "toggle-fcra":
        app.profile.fcraConsent = target.checked;
        delete app.errors.fcraConsent;
        render();
        break;
      case "submit-step5":
        validateAndSubmitStep5();
        break;
      case "toggle-matched": {
        const id = target.dataset.id;
        if (id === "lonestar" && !isTxLocallyEligible()) return;
        app.matchedSelected[id] = !app.matchedSelected[id];
        render();
        break;
      }
      case "continue-from-results":
        if (app.matchedSelected.lonestar && isTxLocallyEligible()) {
          jumpToState("19");
        } else {
          jumpToState("20");
        }
        break;
      case "test-chime-aba":
        app.profile.routingNumber = "031101279"; // Chime — on TX 42 blacklist
        delete app.errors.routingNumber;
        render();
        toast("Filled Chime ABA 031101279 — hits 42-item Texas excluded routing list!");
        break;
      case "restore-boa-aba":
        app.profile.routingNumber = "111000025";
        delete app.errors.routingNumber;
        render();
        break;
      case "submit-tx-details":
        validateAndSubmitTxDetails();
        break;
      case "cancel-delivery-auto":
        app.deliveryAutoCancelled = true;
        clearTimers();
        render();
        toast("Auto-open cancelled");
        break;
      case "cancel-partner-auto":
        app.partnerAutoCancelled = true;
        clearTimers();
        render();
        toast("Partner auto-open cancelled");
        break;
      case "open-cct":
        clearTimers();
        app.deliveryAutoCancelled = true;
        app.partnerAutoCancelled = true;
        app.customTabLender = target.dataset.lender || "cedar";
        app.tilaSignature = app.profile.firstName + " " + app.profile.lastName;
        app.activeSpecId = "21";
        render();
        break;
      case "close-cct":
        app.customTabLender = null;
        if (app.screen === "flow" && app.flowStep === "delivery") app.homeState = "active";
        app.activeSpecId = app.screen === "saved_compare" ? "06" : app.screen === "home" ? "04" : "20";
        render();
        break;
      case "try-lower-amt":
        app.amount = Number(target.dataset.val) || 1500;
        jumpToState("10");
        toast("Profile preserved — adjusted loan amount to " + money(app.amount));
        break;
      case "open-policy":
        app.policySheetTab = target.dataset.tab || "fcra";
        render();
        break;
      case "close-policy":
        app.policySheetTab = null;
        render();
        break;
      case "toggle-sw":
        app[target.dataset.key] = target.checked;
        render();
        toast((target.checked ? "Enabled: " : "Disabled: ") + target.dataset.key);
        break;
      case "toggle-app-bool":
        app[target.dataset.key] = target.type === "checkbox" ? target.checked : !app[target.dataset.key];
        delete app.errors[target.dataset.key];
        render();
        break;
      case "sign-out":
        app.isSignedIn = false;
        jumpToState("24");
        toast("Signed out");
        break;
      case "switch-auth":
        app.authTab = target.dataset.tab;
        app.errors = {};
        app.activeSpecId = app.authTab === "register" ? "26" : "30";
        render();
        break;
      case "reg-change-email":
        app.regStep = "form";
        app.activeSpecId = "26";
        render();
        break;
      case "fill-otp":
        app.otpDigits = String(target.dataset.code || "482916").split("");
        app.otpError = "";
        render();
        break;
      case "skip-otp-timer":
        app.otpCooldown = 0;
        app.activeSpecId = "28";
        render();
        break;
      case "resend-otp":
        app.otpCooldown = 42;
        app.otpError = "";
        app.activeSpecId = "27";
        startOtpTimer();
        render();
        toast("↻ Sent a fresh 6-digit verification code");
        break;
      case "enable-bio-optin":
        app.biometricsEnabled = true;
        app.showBioOptIn = false;
        app.isSignedIn = true;
        app.activeSpecId = "25";
        render();
        toast("✓ Fingerprint & Face Unlock enabled via Android Keystore");
        break;
      case "skip-bio-optin":
        app.biometricsEnabled = false;
        app.showBioOptIn = false;
        app.activeSpecId = "25";
        render();
        break;
      case "open-biometric-prompt":
        app.showBioPrompt = true;
        app.activeSpecId = "30";
        render();
        break;
      case "dismiss-bio-prompt":
        app.showBioPrompt = false;
        render();
        break;
      case "pass-biometric":
        app.showBioPrompt = false;
        app.isSignedIn = true;
        app.homeState = "active";
        jumpToState("04");
        toast("✓ Verified with Android " + (target.dataset.sensor || "Biometrics"));
        break;
      case "open-forgot":
        app.screen = "forgot";
        app.forgotSent = false;
        app.activeSpecId = "31";
        render();
        break;
      case "edit-forgot-email":
        app.forgotSent = false;
        render();
        break;
      case "resend-forgot":
        toast("↻ Reset link resent to " + app.forgotEmail);
        break;
      case "back-to-password-login":
        app.screen = "auth";
        app.authTab = "login";
        app.showBioPrompt = false;
        render();
        break;
    }
  }

  function handleFormSubmit(e) {
    const form = e.target.closest("form[data-act]");
    if (!form) return;
    e.preventDefault();
    const act = form.dataset.act;

    if (act === "home-bara-submit" || act === "composer-submit") {
      const inp = document.getElementById(form.dataset.target || "homeBaraInput");
      const val = (inp ? inp.value : app.promptText).trim();
      if (!val || hasSensitiveDigits(val)) return;
      app.promptText = "";
      submitChatText(val);
    } else if (act === "submit-compare-email") {
      const em = String(app.profile.email || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
        app.errors.compareEmail = "Enter a valid email, like name@example.com.";
        render();
        return;
      }
      delete app.errors.compareEmail;
      app.compareEmailSubmitted = true;
      render();
      toast("✓ Comparison unlocked & copy sent to " + em);
    } else if (act === "submit-reg-step1") {
      const errs = {};
      if (!app.regUsername.trim()) errs.regUsername = "Enter a username.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(app.regEmail.trim())) errs.regEmail = "Enter a valid email address.";
      if (app.regPassword.length < 12 || /^\d+$/.test(app.regPassword)) errs.regPassword = "Use at least 12 characters (not all numbers).";
      if (app.regConfirm !== app.regPassword) errs.regConfirm = "Passwords don’t match.";
      if (!app.regTerms) errs.regTerms = "Check the box to agree to the Terms & Privacy Notice.";
      app.errors = errs;
      if (Object.keys(errs).length) {
        render();
        return;
      }
      app.regStep = "otp";
      app.otpDigits = ["", "", "", "", "", ""];
      app.otpCooldown = 42;
      app.activeSpecId = "27";
      startOtpTimer();
      render();
      setTimeout(() => {
        const firstOtp = document.querySelector('[data-otp-idx="0"]');
        if (firstOtp) firstOtp.focus();
      }, 50);
    } else if (act === "verify-otp-submit") {
      const code = app.otpDigits.join("");
      if (code.length < 6) return;
      if (code === "000000") {
        app.otpError = "That 6-digit code doesn’t match or expired. Try 482916 or tap Resend code.";
        render();
        return;
      }
      clearTimers();
      app.otpError = "";
      app.isSignedIn = true;
      app.homeState = "active";
      app.screen = "account";
      app.showBioOptIn = true;
      app.activeSpecId = "29";
      render();
    } else if (act === "login-submit") {
      const errs = {};
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(app.loginEmail.trim())) errs.loginEmail = "Enter a valid email.";
      if (!app.loginPassword) errs.loginPassword = "Enter your password.";
      app.errors = errs;
      if (Object.keys(errs).length) {
        render();
        return;
      }
      app.isSignedIn = true;
      app.regEmail = app.loginEmail;
      app.homeState = "active";
      jumpToState("04");
      toast("✓ Signed in as " + app.loginEmail);
    } else if (act === "send-forgot-submit") {
      app.forgotSent = true;
      render();
    } else if (act === "sign-lender-contract") {
      if (!app.tilaAgreed) {
        toast("Please check the lender’s Truth-in-Lending agreement box first");
        return;
      }
      app.customTabLender = null;
      app.homeState = "active";
      jumpToState("04");
      toast("✓ Demo complete: Contract signed on lender’s site! Returned to Credybara Home.");
    }
  }

  function submitChatText(text) {
    if (app.screen === "saved_compare") {
      const cedar = calcMonthly(app.amount, 15.5, 24, 0);
      let reply = "Cedar & Pine locks a fixed 15.50% APR ($" + cedar.monthly + "/mo · $" + cedar.total.toLocaleString() + " total), while LoneStar Direct confirms your Texas CAB schedule on its portal.";
      if (/credit|hurt|hard/i.test(text)) {
        reply = "Opening both accepted links does not hurt your credit. Only signing a final loan agreement on a lender’s site triggers that lender’s standard hard inquiry.";
      } else if (/early|prepay/i.test(text)) {
        reply = "Cedar & Pine has $0 prepayment penalty — you can pay extra or pay off early anytime to cut remaining interest.";
      }
      app.savedOffersQa.push({ q: text, a: reply });
      render();
      setTimeout(() => {
        const sc = document.getElementById("savedCompareScroll");
        if (sc) sc.scrollTo({ top: sc.scrollHeight, behavior: "smooth" });
      }, 40);
      return;
    }

    if (app.screen === "flow" && app.flowStep === "compare") {
      app.pendingQuestion = text;
      app.aiReplying = true;
      app.activeSpecId = "14";
      render();
      setTimeout(() => {
        const sc = document.getElementById("flowScrollArea");
        if (sc) sc.scrollTo({ top: sc.scrollHeight, behavior: "smooth" });
      }, 30);
      later(finishAiCompareReply, 950);
      return;
    }

    // Demand parsing across Home / Step 1–3 / Confirm Card
    parsePromptToDemand(text);
    jumpToState("08");
  }

  function validateAndSubmitStep5() {
    const p = app.profile;
    const errs = {};

    if (!/^[A-Za-z][A-Za-z .'-]*$/.test(p.firstName.trim())) errs.firstName = "Enter your legal first name (letters only).";
    if (!/^[A-Za-z][A-Za-z .'-]*$/.test(p.lastName.trim())) errs.lastName = "Enter your legal last name (letters only).";

    const dobM = p.dob.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!dobM) {
      errs.dob = "Use MM/DD/YYYY, like 04/18/1991.";
    } else {
      const yr = Number(dobM[3]);
      if (2026 - yr < 18 || yr < 1920) errs.dob = "You must be 18 or older to apply.";
    }

    const ph = p.phone.replace(/\D/g, "");
    if (ph.length !== 10) errs.phone = "Enter a 10-digit US mobile number.";
    else if (/^[01]/.test(ph)) errs.phone = "Area codes don’t start with 0 or 1.";

    if (!p.street.trim() || !/\d/.test(p.street)) errs.street = "Enter a street address with a house number.";
    if (!/^\d{5}$/.test(p.zip)) errs.zip = "Enter a 5-digit ZIP code.";
    if (!p.city.trim()) errs.city = "Enter your city.";
    if (!p.employer.trim()) errs.employer = "Enter your employer or income source.";
    if (!(Number(p.monthlyIncome) > 0)) errs.monthlyIncome = "Enter pre-tax monthly income above $0.";
    if (!isValidSSN(p.ssn)) errs.ssn = "Enter a valid 9-digit SSN (cannot start with 000, 666, or 9).";
    if (!p.fcraConsent) errs.fcraConsent = "Check the box to authorize a soft credit inquiry.";

    app.errors = errs;
    if (Object.keys(errs).length > 0) {
      if (errs.firstName || errs.lastName || errs.dob) app.editingSection = "about";
      else if (errs.phone || errs.street || errs.zip || errs.city) app.editingSection = "contact";
      else if (errs.employer || errs.monthlyIncome) app.editingSection = "income";
      render();
      return;
    }

    jumpToState("32");
  }

  function validateAndSubmitTxDetails() {
    const p = app.profile;
    const errs = {};
    const excl = getTxPostExclusions();
    if (Object.keys(excl).length === 0) {
      if (!/^[A-Z0-9]{4,20}$/.test(p.photoIdNumber)) errs.photoIdNumber = "Enter 4–20 letters or digits shown on your ID.";
      if (!isValidABA(p.routingNumber)) errs.routingNumber = "This 9-digit ABA routing number failed checksum verification.";
      const acct = String(p.accountNumber || "").replace(/\D/g, "");
      if (acct.length < 4 || acct.length > 17) errs.accountNumber = "Enter a 4 to 17-digit account number.";
    }
    app.errors = errs;
    if (Object.keys(errs).length > 0) {
      render();
      return;
    }
    jumpToState("20");
  }

  // =========================================================================
  // WORKBENCH SIDEBAR & PHONE AUTO-SCALE
  // =========================================================================
  function buildWorkbenchUI() {
    const scList = document.getElementById("wbScenarios");
    if (scList) {
      scList.innerHTML = SCENARIOS.map((s) => `
        <button type="button" class="wb-sc-btn" data-wb-jump="${s.id}">
          <b><span>${esc(s.title)}</span><span>›</span></b>
          <span>${esc(s.desc)}</span>
        </button>`).join("");
    }

    const dirMount = document.getElementById("wbDirectory");
    if (dirMount) {
      dirMount.innerHTML = DIR_GROUPS.map((g) => `
        <div class="wb-dir-grp">
          <div class="wb-dir-grp-t">${esc(g.title)}</div>
          <div class="wb-dir-list">
            ${g.ids.map((id) => `
              <button type="button" class="wb-dir-btn" data-wb-jump="${id}">
                <span class="wb-dir-n">${id}</span>
                <span class="wb-dir-txt">${esc((SCREEN_CATALOG[id] || {}).title || id)}</span>
              </button>`).join("")}
          </div>
        </div>`).join("");
    }

    document.body.addEventListener("click", (e) => {
      const jb = e.target.closest("[data-wb-jump]");
      if (jb) {
        document.body.classList.remove("drawer-open");
        setWorkbenchMode("app");
        jumpToState(jb.dataset.wbJump);
        return;
      }
      const outBtn = e.target.closest("[data-precheck-sim]");
      if (outBtn) {
        setWorkbenchMode("app");
        app.precheckOutcomeMode = outBtn.dataset.precheckSim;
        jumpToState("32");
        toast("Simulating Step 6 precheck → " + app.precheckOutcomeMode);
      }
    });
  }

  function updateWorkbenchSidebar() {
    const id = app.activeSpecId || "02";
    const meta = SCREEN_CATALOG[id] || SCREEN_CATALOG["02"];
    const tagEl = document.getElementById("wbSpecTag");
    const titleEl = document.getElementById("wbSpecTitle");
    const descEl = document.getElementById("wbSpecDesc");

    if (tagEl) tagEl.textContent = "对应画板 " + id + " / 36 · 真控件可交互";
    if (titleEl) titleEl.textContent = meta.title;
    if (descEl) descEl.textContent = meta.note;

    document.querySelectorAll("[data-wb-jump]").forEach((b) => {
      if (b.classList.contains("wb-dir-btn") || b.classList.contains("wb-chip")) {
        b.classList.toggle("active", b.dataset.wbJump === id);
      }
    });
  }

  function setWorkbenchMode(mode) {
    const m = mode === "poster" ? "poster" : "app";
    document.body.setAttribute("data-wb-mode", m);
    document.getElementById("tabModeApp").classList.toggle("active", m === "app");
    document.getElementById("tabModePoster").classList.toggle("active", m === "poster");
  }

  function fitPhoneToViewport() {
    const box = document.getElementById("phoneScaleBox");
    if (!box) return;
    if (window.innerWidth <= 768) {
      box.style.transform = "none";
      box.style.height = "auto";
      return;
    }
    const availH = Math.max(540, window.innerHeight - 92);
    const scale = Math.min(1, availH / 868);
    box.style.transform = "scale(" + scale.toFixed(4) + ")";
    box.style.height = Math.ceil(868 * scale) + "px";
  }

  document.addEventListener("DOMContentLoaded", () => {
    const mount = document.getElementById("appMount");
    if (!mount) return;

    mount.addEventListener("click", handleActionClick);
    mount.addEventListener("change", (e) => {
      if (e.target && e.target.matches('input[type="checkbox"][data-act]')) {
        handleActionClick(e);
      }
    });
    mount.addEventListener("submit", handleFormSubmit);

    buildWorkbenchUI();
    fitPhoneToViewport();
    window.addEventListener("resize", fitPhoneToViewport);

    document.getElementById("tabModeApp").addEventListener("click", () => setWorkbenchMode("app"));
    document.getElementById("tabModePoster").addEventListener("click", () => setWorkbenchMode("poster"));
    document.getElementById("btnResetAll").addEventListener("click", () => {
      app.homeState = "new";
      app.isSignedIn = false;
      app.amount = 3000;
      app.purpose = "debt";
      app.compareQa = [];
      app.errors = {};
      setWorkbenchMode("app");
      jumpToState("01");
      toast("↺ 已重置全部应用状态");
    });
    document.getElementById("btnMobileMenu").addEventListener("click", () => {
      document.body.classList.toggle("drawer-open");
    });
    const floatBtn = document.getElementById("btnMobileFloatDir");
    if (floatBtn) {
      floatBtn.addEventListener("click", () => {
        document.body.classList.toggle("drawer-open");
      });
    }
    const wbRight = document.querySelector(".wb-right");
    if (wbRight) {
      wbRight.addEventListener("click", (e) => {
        if (e.target === wbRight) document.body.classList.remove("drawer-open");
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (app.policySheetTab || app.editingConfirmField || app.showBioOptIn || app.showBioPrompt || app.customTabLender) {
          app.policySheetTab = null;
          app.editingConfirmField = null;
          app.showBioOptIn = false;
          app.showBioPrompt = false;
          app.customTabLender = null;
          render();
        }
      }
    });

    // Poster zoom buttons
    document.querySelectorAll("[data-poster-w]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const img = document.getElementById("posterOverviewImg");
        if (img) img.style.width = btn.dataset.posterW;
      });
    });

    // Initial deep-link routing (#s=10 or #mode=poster)
    const h = location.hash || "";
    if (h.includes("mode=poster") || h.includes("mode=canvas")) {
      setWorkbenchMode("poster");
      jumpToState("02", true);
    } else {
      const m = h.match(/s=(\d{2})/);
      jumpToState(m && SCREEN_CATALOG[m[1]] ? m[1] : "01", true);
    }
  });
})();
