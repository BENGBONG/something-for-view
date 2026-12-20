/* Credybara Android App V4 · Launch Edition (Zero AI · 100% Web Backend Contract Parity · Google Play Compliant · 43 Screens) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const app = $('#app');
  const toastEl = $('#toast');
  let toastT = null, pollT = null, delivT = null, partnerT = null, otpT = null, splashT = null, navT = null;

  const PURPOSES = [
    { id: 'cards', label: 'Pay off cards', range: '$2k – $25k', img: 'assets/spot-cards.png', def: 3000 },
    { id: 'cash', label: 'Emergency cash', range: '$500 – $5k', img: 'assets/spot-cash.png', def: 1500 },
    { id: 'home', label: 'Home & auto fix', range: '$1k – $15k', img: 'assets/spot-home.png', def: 5000 },
    { id: 'bills', label: 'Everyday bills', range: '$300 – $3k', img: 'assets/spot-bills.png', def: 1200 },
  ];

  const MORE_PURPOSES = [
    { id: 'medical', label: 'Medical', def: 2000 },
    { id: 'purchase', label: 'Major purchase', def: 4000, wide: true },
    { id: 'moving', label: 'Moving', def: 2500 },
    { id: 'other', label: 'Other', def: 2000 },
  ];

  const PRIORITIES = [
    { id: 'lowest_total', label: 'Lowest total cost', desc: 'Pay less interest and fees overall', img: 'assets/prio-1-total.png' },
    { id: 'lowest_monthly', label: 'Lowest monthly payment', desc: 'Keep each monthly bill smaller', img: 'assets/prio-2-monthly.png' },
    { id: 'pay_faster', label: 'Pay it off faster', desc: 'Shorter loan term to clear debt sooner', img: 'assets/prio-3-fast.png' },
    { id: 'flexible', label: 'Flexible on credit', desc: 'Broader score eligibility across lenders', img: 'assets/prio-4-flex.png' },
  ];

  const CREDITS = [
    { id: 'excellent', label: 'Excellent', desc: '720 or above' },
    { id: 'good', label: 'Good', desc: '660 – 719' },
    { id: 'fair', label: 'Fair', desc: '580 – 659' },
    { id: 'poor', label: 'Needs work', desc: 'Below 580' },
    { id: 'unsure', label: 'Not sure', desc: 'You can still compare options' },
  ];

  const PAY_FREQS = ['Weekly', 'Every 2 weeks', 'Twice a month', 'Monthly'];
  const MONTH_OPTIONS = ['Less than 3 months', '3–12 months', '1–2 years', '2+ years'];
  const SORT_OPTIONS = ['Total cost', 'Monthly', 'Payoff speed', 'Credit fit'];
  const US_STATES = [
    { code: 'TX', label: 'TX (Texas)' },
    { code: 'CA', label: 'CA (California)' },
    { code: 'FL', label: 'FL (Florida)' },
    { code: 'NY', label: 'NY (New York)' },
    { code: 'IL', label: 'IL (Illinois)' },
  ];
  const PAYDAY_BY_FREQ = {
    'Weekly': [
      { label: 'Fri, Dec 19', date: '12/19/2025' },
      { label: 'Fri, Dec 26', date: '12/26/2025' },
    ],
    'Every 2 weeks': [
      { label: 'Fri, Dec 19', date: '12/19/2025' },
      { label: 'Fri, Jan 2', date: '01/02/2026' },
    ],
    'Twice a month': [
      { label: 'Wed, Dec 31', date: '12/31/2025' },
      { label: 'Thu, Jan 15', date: '01/15/2026' },
    ],
    'Monthly': [
      { label: 'Wed, Dec 31', date: '12/31/2025' },
      { label: 'Fri, Jan 30', date: '01/30/2026' },
    ],
  };

  const EMAIL_TYPOS = {
    'gmial.com': 'gmail.com',
    'gmal.com': 'gmail.com',
    'gamil.com': 'gmail.com',
    'gnail.com': 'gmail.com',
    'yaho.com': 'yahoo.com',
    'yahooo.com': 'yahoo.com',
    'hotmial.com': 'hotmail.com',
    'outlok.com': 'outlook.com',
    'iclod.com': 'icloud.com',
  };

  const ZIP_MAP = {
    '78701': [{ city: 'Austin', state: 'TX' }],
    '78750': [{ city: 'Austin', state: 'TX' }, { city: 'Jollyville', state: 'TX' }],
    '75201': [{ city: 'Dallas', state: 'TX' }],
    '77002': [{ city: 'Houston', state: 'TX' }],
    '78205': [{ city: 'San Antonio', state: 'TX' }],
    '90001': [{ city: 'Los Angeles', state: 'CA' }],
    '10001': [{ city: 'New York', state: 'NY' }],
    '33101': [{ city: 'Miami', state: 'FL' }],
    '60601': [{ city: 'Chicago', state: 'IL' }],
  };

  /* Dynamic Agreement Catalogue (mirrors /bara-loan/agreements PLATFORM + INSTITUTION) */
  const AGREEMENTS = {
    fcra: {
      title: 'Credit Inquiry & FCRA Authorization',
      version: 'v2.4 · Platform',
      sections: [
        ['1. Soft Credit Inquiry (Zero Score Impact)', 'By checking the permission box, you provide written instructions under the Fair Credit Reporting Act (FCRA) authorizing Credybara and the specific participating providers you selected to obtain consumer credit report information solely to evaluate prequalified loan options. Soft inquiries never affect your credit score.'],
        ['2. Selected Providers Only', 'Your request details are transmitted strictly to the providers you checked on Step 4 — never broadcast to unaffiliated third-party spam lists.'],
        ['3. Hard Inquiry Only Upon Final Application', 'A hard credit inquiry may occur only if you leave Credybara to complete and sign a formal loan application on a lender’s website, where that lender will obtain separate authorization first.'],
      ],
    },
    esign: {
      title: 'E-Sign & Electronic Disclosures Consent',
      version: 'v1.9 · Platform',
      sections: [
        ['1. Electronic Delivery of Records', 'Under the federal E-SIGN Act, you consent to receive loan comparison summaries, regulatory notices, and account verification communications electronically in this app and via email.'],
        ['2. Hardware & Withdrawal', 'You may view and save disclosures on any modern Android browser or request paper copies or withdraw E-Sign consent anytime by emailing support@credybara.com.'],
      ],
    },
    lender: {
      title: 'Participating Lender Disclosures (Cedar & LoneStar)',
      version: 'v3.1 · Institution',
      sections: [
        ['1. Cedar Lending Soft-Check Notice', 'Cedar Lending evaluates prequalification using a soft bureau pull, verifiable gross income, and state eligibility. Final APR (5.99%–35.99%) and Truth in Lending (TILA) schedules are presented on Cedar’s site prior to signing.'],
        ['2. LoneStar Direct (TX CAB) Disclosure', 'For Texas residents, LoneStar Direct operates in compliance with Texas Credit Access Business (CAB) and OCCC fee schedule disclosure standards. Checking eligibility here carries no obligation.'],
      ],
    },
  };

  const GROUPS = [
    {
      name: '1 · 启动、开屏隐私披露与首页四态',
      items: [
        ['01', '启动页 · 品牌开屏'],
        ['02', '首次启动 · 隐私与协议确认弹窗'],
        ['03', '协议全文 · APP 隐私政策与用户协议'],
        ['04', '首页 · 新用户探索'],
        ['05', '首页 · 草稿续填'],
        ['06', '首页 · 报价生效'],
        ['07', '首页 · 报价已过期'],
        ['08', '流程说明弹窗（How Credybara works）'],
      ],
    },
    {
      name: '2 · 核心比价流程（Step 1–4）',
      items: [
        ['09', 'Step 1 · 选金额'],
        ['10', 'Step 2 · 还款偏好（点选即走）'],
        ['11', 'Step 3 · 自评信用（点选即走）'],
        ['12', 'Step 4 · 接收比价副本邮箱'],
        ['13', 'Step 4 · 示例比价与多选'],
      ],
    },
    {
      name: '3 · 三段式资料与动态协议授权（Step 5）',
      items: [
        ['14', 'Step 5 (1/3) · 基本信息'],
        ['15', 'Step 5 (2/3) · 手机与住址'],
        ['16', 'Step 5 (3/3) · 收入信息'],
        ['17', 'Step 5 · 核对与动态协议软查授权'],
        ['18', 'Step 5 · 回访编辑态（掩码免重填 & 重勾授权）'],
        ['19', '协议弹窗 · 平台与机构动态协议'],
      ],
    },
    {
      name: '4 · 预审、德州补件、受理与兜底（Step 6）',
      items: [
        ['20', 'Step 6 · 预审轮询等待'],
        ['21', 'Step 6 · 预审结果多选'],
        ['22', 'Step 6 · 德州直连补充资料'],
        ['23', '结果页 · 机构受理与自动跳转（10s/5s）'],
        ['24', '机构承接 · Chrome Custom Tab'],
        ['25', '兜底 A · 合作贷超推荐（含自动跳转倒计时）'],
        ['26', '兜底 B · 全拒无贷超自救'],
      ],
    },
    {
      name: '5 · 账户、现网对齐注册登录与找回密码全链路',
      items: [
        ['27', '账户 · 未登录访客'],
        ['28', '账户 · 已登录（有生效报价）'],
        ['29', '账户 · 已登录（新用户空记录缺省）'],
        ['30', '注册 · 发送验证码前（对齐现网 4 字段）'],
        ['31', '注册 · 验证码倒计时（42s）'],
        ['32', '注册 · 重发验证码（无框）'],
        ['33', '登录 · 用户名或邮箱登录'],
        ['34', '找回密码 · 输入邮箱（发送前）'],
        ['35', '找回密码 · 重置邮件已发送'],
        ['36', '重置密码 · 设置新密码（邮件唤起）'],
      ],
    },
    {
      name: '6 · 挽留弹窗、异常边界、费率披露与历史',
      items: [
        ['37', '挽留弹窗 · 返回终止流程确认'],
        ['38', '异常 · 连接超时'],
        ['39', '异常 · 预审无匹配（无合作贷超态）'],
        ['40', '异常 · 报价已过期重查（OFFER_EXPIRED）'],
        ['41', '异常 · 表单校验报错'],
        ['42', '费率与广告披露弹窗（Rates & Advertiser）'],
        ['43', '历史比价详情 · Saved Comparison'],
      ],
    },
  ];

  const DEFAULT_STATE = () => ({
    s: '01',
    appTermsAccepted: false,
    legalTab: 'privacy',
    legalBg: '02',
    guideBg: '04',
    discBg: '04',
    discMode: 'rates',
    exitBg: '09',
    prevBg: '06',
    policyBg: '17',
    policyDoc: 'fcra',
    purpose: 'Pay off cards',
    amount: 3000,
    priority: 'Lowest total cost',
    credit: 'Fair',
    emailInput: 'alex.rivera@gmial.com',
    email: 'alex.rivera@gmail.com',
    emailErr: '',
    picked: ['cedar', 'lonestar'],
    resPicked: ['cedar', 'lonestar'],
    sortIdx: 0,
    firstName: 'Alex',
    lastName: 'Rivera',
    dob: '04/18/1991',
    military: 'No',
    phone: '(512) 555-0142',
    street: '408 Congress Ave',
    street2: 'Apt 4B',
    zip: '78701',
    zipPlaces: [],
    zipMsg: '',
    city: 'Austin',
    state: 'TX',
    employer: 'Travis County Health',
    income: '4,500',
    payFreq: 'Every 2 weeks',
    ssn: '384196742',
    showSsn: false,
    hasSavedSsn: false,
    consent: true,
    txIdType: "Driver's license",
    txIdNum: '38491027',
    txState: 'TX',
    txAcctType: 'Checking',
    txRouting: '111000025',
    txAcctNum: '8820194829',
    txAcctConfirm: '8820194829',
    showAcct: false,
    showAcctConfirm: false,
    txBankMonths: '2+ years',
    txDirectDeposit: 'Yes',
    txPayday: '12/19/2025',
    txJobMonths: '2+ years',
    sim: 'matched',
    lenderSite: 'Cedar Lending',
    countdown: 10,
    countdownCancelled: false,
    partnerCountdown: 5,
    partnerCancelled: false,
    signedIn: false,
    hasSavedRecords: true,
    doNotSell: false,
    regUsername: 'alex_rivera',
    regEmail: 'alex.rivera@gmail.com',
    regPass: 'CalmBara#2026!',
    regConfirm: 'CalmBara#2026!',
    showRegPass: false,
    regAgree: true,
    regMarketing: false,
    regErr: '',
    otp: '482916',
    otpSec: 42,
    loginId: 'alex.rivera@gmail.com',
    loginPass: 'CalmBara#2026!',
    showLoginPass: false,
    forgotEmail: 'alex.rivera@gmail.com',
    forgotErr: '',
    resetPass: 'NewCalmBara#2026',
    resetConfirm: 'NewCalmBara#2026',
    showResetPass: false,
    resetErr: '',
    dirJump: false,
  });

  let S = DEFAULT_STATE();

  const fmt$ = (n) => '$' + Math.round(Number(n) || 0).toLocaleString('en-US');
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function calcLoan(amount, apr, months) {
    const r = apr / 100 / 12;
    const pmt = (amount * r) / (1 - Math.pow(1 + r, -months));
    const total = pmt * months;
    const cost = total - amount;
    return { pmt: Math.round(pmt), total: Math.round(total), cost: Math.round(cost) };
  }

  function getEmailTypo(val) {
    const v = (val || '').trim();
    const parts = v.split('@');
    if (parts.length !== 2 || !parts[0]) return null;
    const dom = parts[1].toLowerCase();
    if (EMAIL_TYPOS[dom]) return `${parts[0]}@${EMAIL_TYPOS[dom]}`;
    return null;
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((val || '').trim());
  }

  function formatSsn(raw, show) {
    const d = (raw || '').replace(/\D/g, '').slice(0, 9);
    if (!d) return '';
    if (show) {
      if (d.length <= 3) return d;
      if (d.length <= 5) return `${d.slice(0, 3)}-${d.slice(3)}`;
      return `${d.slice(0, 3)}-${d.slice(3, 5)}-${d.slice(5)}`;
    }
    if (d.length <= 4) return '•'.repeat(d.length);
    const last4 = d.slice(-4);
    return `••• – •• – ${last4}`;
  }

  function formatDateDigits(raw) {
    const d = String(raw || '').replace(/\D/g, '').slice(0, 8);
    return [d.slice(0, 2), d.slice(2, 4), d.slice(4, 8)].filter(Boolean).join('/');
  }

  function formatPhoneDigits(raw) {
    let d = String(raw || '').replace(/\D/g, '');
    if (d.length > 10 && d.startsWith('1')) d = d.slice(1);
    d = d.slice(0, 10);
    if (d.length < 4) return d;
    if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
    return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
  }

  function formatIncomeDigits(raw) {
    const clean = String(raw || '').replace(/[^0-9.]/g, '');
    const [whole, ...rest] = clean.split('.');
    const formatted = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return rest.length ? `${formatted}.${rest.join('').slice(0, 2)}` : formatted;
  }

  function parseIncomeNum(raw) {
    const n = Number(String(raw || '').replace(/[^0-9.]/g, ''));
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  function isValidRouting(raw) {
    const v = String(raw || '').replace(/\D/g, '');
    if (!/^[0-9]{9}$/.test(v) || v === '000000000') return false;
    return [...v].reduce((n, c, i) => n + Number(c) * [3, 7, 1][i % 3], 0) % 10 === 0;
  }

  function stateLabelFor(code) {
    return (US_STATES.find((st) => st.code === code) || US_STATES[0]).label;
  }

  function maskAcct(raw, show) {
    const d = String(raw || '').replace(/\D/g, '').slice(0, 17);
    if (!d) return '';
    if (show) return d;
    return d.length <= 4 ? '•'.repeat(d.length) : '•••• •••• ' + d.slice(-4);
  }

  function validatePassword12(pw, email, username) {
    const p = pw || '';
    if (p.length < 12) return 'Use at least 12 characters.';
    if (/^\d+$/.test(p)) return 'Include at least one letter.';
    const lower = p.toLowerCase();
    const local = (email || '').split('@')[0].trim().toLowerCase();
    if (local.length >= 3 && lower.includes(local)) return 'Do not include your email in the password.';
    const u = (username || '').trim().toLowerCase();
    if (u.length >= 3 && lower.includes(u)) return 'Do not include your username in the password.';
    return '';
  }

  function clearTimers() {
    clearTimeout(pollT);
    clearTimeout(splashT);
    clearTimeout(navT);
    clearInterval(delivT);
    clearInterval(partnerT);
    clearInterval(otpT);
  }

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 2300);
  }

  function go(id, opts = {}) {
    clearTimers();
    if (id === '03' && S.s !== '03') S.legalBg = S.s;
    if (id === '08' && S.s !== '08') S.guideBg = S.s;
    if (id === '42' && S.s !== '42') { S.discBg = S.s; S.discMode = 'rates'; }
    if (id === '37' && S.s !== '37') S.exitBg = S.s;
    if (id === '19' && S.s !== '19') S.policyBg = S.s;
    if (id === '43' && ['06', '07', '28'].includes(S.s)) S.prevBg = S.s;
    if (id === '23') {
      const count = Math.max(1, S.resPicked.length || 2);
      S.countdown = count === 1 ? 5 : 10;
      S.countdownCancelled = false;
    }
    if (id === '25') {
      S.partnerCountdown = 5;
      S.partnerCancelled = false;
    }
    if (id === '31') { S.otpSec = 42; }
    if (id === '12' && !opts.keepEmail && !S.emailInput) {
      S.emailInput = S.email || 'alex.rivera@gmial.com';
    }
    S.dirJump = !!opts.dirJump;
    S.s = id;
    if (!opts.noHash) {
      try { history.replaceState(null, '', '#s=' + id); } catch (_) {}
    }
    render();
    syncDirs();
  }

  /* ---------- Reusable Shell Fragments ---------- */
  const statusBar = () => `
    <div class="statusbar">
      <span>9:41</span>
      <span style="display:flex;align-items:center;gap:5px">
        <span class="ms">signal_cellular_4_bar</span>
        <span class="ms">wifi</span>
        <span class="ms">battery_full</span>
      </span>
    </div>`;

  const gestureBar = () => `<div class="gesture"><i></i></div>`;

  const homeAppBar = () => `
    <header class="appbar">
      <div class="logo">
        <img src="assets/credybara-mascot.png" alt="Credybara" />
        <span>Credybara</span>
      </div>
    </header>`;

  const flowBar = (title, sub, backAttr, showHelp = true) => `
    <header class="flowbar">
      <button class="icon-btn" ${backAttr} aria-label="Back"><span class="ms">arrow_back</span></button>
      <div class="flow-title">
        ${sub ? `<div class="avatar s32"><img src="assets/credybara-mascot.png" alt="Bara" /></div>` : ''}
        <div class="t ${sub ? '' : 'plain'}">
          <b>${esc(title)}</b>
          ${sub ? `<small>${esc(sub)}</small>` : ''}
        </div>
      </div>
      ${showHelp
        ? `<button class="icon-btn sub" data-act="open-guide" aria-label="How Credybara works"><span class="ms">help</span></button>`
        : `<div style="width:44px"></div>`}
    </header>`;

  const progress = (n) => `<div class="progress">${[1,2,3,4,5,6].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div>`;

  const baraMsg = (html, opts = {}) => `
    <div class="msg">
      <div class="avatar"><img src="assets/credybara-mascot.png" alt="Bara" /></div>
      <div class="col">
        <div class="bubble first ${opts.bold ? 'b' : ''}">${html}</div>
      </div>
    </div>`;

  const userMsg = (text, changeTo, changeAct) => `
    <div class="umsg">
      ${changeAct ? `<button class="chg" data-act="${changeAct}">Change</button>` : changeTo ? `<button class="chg" data-go="${changeTo}">Change</button>` : ''}
      <div class="ububble">${esc(text)}</div>
    </div>`;

  const legalFooter = () => `
    <p class="legal">
      61 days – 60 mos · 5.99% – 35.99% APR · <a href="javascript:void(0)" data-act="open-disc">Disclosures ›</a><br />
      Representative example: $2,000 over 24 mos at 19.9% APR ($0 fee) = $101.69/mo ($2,440.56 total). Credybara is a US loan marketplace, not a lender.
    </p>`;

  const bottomNav = (active) => `
    <div class="nav-wrap">
      <nav class="navbar">
        <button class="tab ${active === 'home' ? 'on' : ''}" data-act="tab-home">
          <span class="pill"><span class="ms">home</span></span>
          <span>Home</span>
        </button>
        <button class="tab ${active === 'account' ? 'on' : ''}" data-act="tab-account">
          <span class="pill"><span class="ms">person</span></span>
          <span>Account</span>
        </button>
      </nav>
      ${gestureBar()}
    </div>`;

  const doneRow = (label, value, editTo, invalidateConsent = false) => `
    <div class="done-row">
      <span class="ms">check_circle</span>
      <span class="dk">${esc(label)}</span>
      <span class="dv">${esc(value)}</span>
      <button class="de" ${invalidateConsent ? `data-act="edit-reconsent" data-val="${editTo}"` : `data-go="${editTo}"`}>Edit</button>
    </div>`;

  const privacyFullHtml = () => `
    <div class="legal-doc">
      <section>
        <h3>1. Marketplace Role (Not a Lender)</h3>
        <p>Credybara operates an independent personal loan comparison marketplace for U.S. consumers. We are not a bank, direct lender, or credit bureau, and we do not make credit decisions.</p>
      </section>
      <section>
        <h3>2. Information We Collect & Purpose</h3>
        <ul>
          <li><b>Loan Inquiry Details:</b> Name, DOB, military status (MLA), address, email, mobile number, income/employer, and SSN (for FCRA soft inquiry only after explicit consent) — collected strictly when you submit a form.</li>
          <li><b>Lender Supplemental Details:</b> State ID and bank routing/account numbers — collected only when required by a direct lender you select.</li>
          <li><b>Account & Diagnostics:</b> Optional username/email/password to save 7-day summaries, plus non-PII stability analytics.</li>
        </ul>
      </section>
      <section>
        <h3>3. Zero Sensitive Android Permissions</h3>
        <p>In full compliance with Google Play’s Personal Loans Policy, Credybara <b>never requests or accesses</b> your Contacts, Photos/Media, SMS, Call Logs, or precise GPS location.</p>
      </section>
      <section>
        <h3>4. Selected Lenders Only & 256-Bit TLS</h3>
        <p>We transmit your request strictly to the participating U.S. lenders you select and authorize. All data is encrypted in transit via 256-bit TLS. Saved 7-day summaries omit your name, phone, SSN, and bank numbers.</p>
      </section>
      <section>
        <h3>5. Account & Data Deletion (support@credybara.com)</h3>
        <p>To delete your Credybara account and personal data at any time, email <b style="color:var(--green)">support@credybara.com</b> from your registered email with subject <b>"Account / Data Deletion Request"</b>. Verified requests are completed within 15 business days (and within CCPA/CPRA statutory timelines), subject only to mandatory federal/state lending audit retention rules.</p>
      </section>
    </div>`;

  const termsFullHtml = () => `
    <div class="legal-doc">
      <section>
        <h3>1. Eligibility & Marketplace Service</h3>
        <p>You must be a U.S. resident aged 18 or older. Credybara is free to explore; illustrative comparisons are not offers of credit. Final approval, APR, fees, and funding schedules are determined solely on the lender’s site.</p>
      </section>
      <section>
        <h3>2. U.S. Personal Loan Terms & APR Range</h3>
        <ul>
          <li><b>Repayment Terms:</b> 61 days to 60 months (no loans requiring full repayment in 60 days or less).</li>
          <li><b>APR Range:</b> 5.99% to 35.99% APR for qualified borrowers.</li>
          <li><b>Representative Example:</b> A $2,000 loan over 24 months at 19.9% APR ($0 origination fee) = $101.69/mo ($2,440.56 total repayment; $440.56 interest).</li>
        </ul>
      </section>
      <section>
        <h3>3. Soft Credit Check vs. Hard Inquiry</h3>
        <p>Checking prequalified options on Credybara uses a soft credit inquiry under the FCRA with zero impact on your credit score. Any hard credit pull occurs only on a lender’s website after separate disclosure and consent.</p>
      </section>
      <section>
        <h3>4. Electronic Communications & Support</h3>
        <p>You agree to receive comparison copies and security codes electronically. Questions or account deletion assistance: <b style="color:var(--green)">support@credybara.com</b>.</p>
      </section>
    </div>`;

  /* ---------- Screen Renderers (01 – 43) ---------- */
  function renderScreen(id) {
    const cedar = calcLoan(S.amount, 18.9, 24);
    const bright = calcLoan(S.amount, 24.99, 24);
    const resStateLabel = stateLabelFor(S.state);
    const txStateLabel = stateLabelFor(S.txState);
    const chosenProviderNames = [
      S.picked.includes('cedar') ? 'Cedar Lending' : null,
      S.picked.includes('bright') ? 'Brightpath Credit' : null,
      S.picked.includes('lonestar') ? 'LoneStar Direct (TX)' : null,
    ].filter(Boolean);
    const providerListText = chosenProviderNames.length ? chosenProviderNames.join(', ') : 'Cedar Lending, LoneStar Direct (TX)';

    switch (id) {
      /* ===== 01 · Splash ===== */
      case '01':
        return `
          <div class="scr splash" data-go="${S.appTermsAccepted ? '04' : '02'}">
            ${statusBar()}
            <div class="splash-center">
              <img class="splash-crest" src="assets/credybara-mascot.png" alt="Credybara" />
              <div class="splash-word">Credybara</div>
              <div class="splash-sub">Compare direct US personal loans<br />at your own pace</div>
            </div>
            <div class="splash-foot">
              <div class="splash-loader"><i></i></div>
              <div class="splash-note">Soft check only · Free to compare</div>
            </div>
            ${gestureBar()}
          </div>`;

      /* ===== 02 · First-Launch Prominent Disclosure & Terms/Privacy Consent ===== */
      case '02':
        return `
          ${renderScreen('01')}
          <div class="scrim"></div>
          <div class="sheet" style="max-height:86%">
            <div class="handle"></div>
            <div style="padding:14px 20px 16px;overflow-y:auto;display:flex;flex-direction:column;gap:12px">
              <div class="row">
                <img src="assets/how-soft-shield.png" alt="" style="width:38px;height:38px;object-fit:contain" />
                <div class="grow">
                  <div style="font-family:Manrope,sans-serif;font-size:18.5px;font-weight:800;letter-spacing:-0.02em;color:var(--ink)">Before you explore</div>
                  <div class="t12">Privacy, data safety & US marketplace terms</div>
                </div>
              </div>
              <div class="t12" style="font-size:12.5px;line-height:1.45;color:var(--ink2)">
                Credybara is a free US loan marketplace — <b style="color:var(--ink)">not a direct lender</b>. Here is how we protect your information:
              </div>
              <div class="disc-points">
                <div class="dp-row">
                  <span class="ms">lock</span>
                  <div><b>Shared only with lenders you pick:</b> Contact, income & soft-check details (256-bit TLS) are sent strictly to the US lenders you select.</div>
                </div>
                <div class="dp-row">
                  <span class="ms">shield</span>
                  <div><b>Zero sensitive device access:</b> We never access your Contacts, Photos, SMS, Call Logs, or precise GPS location.</div>
                </div>
                <div class="dp-row">
                  <span class="ms">verified_user</span>
                  <div><b>Loan range & data deletion:</b> 61 days – 60 mos · 5.99%–35.99% APR. Request account or data deletion anytime at <b>support@credybara.com</b>.</div>
                </div>
              </div>
              <div class="t12" style="line-height:1.46;color:var(--ink2)">
                By tapping <b>Agree & continue</b>, you accept our
                <button type="button" class="plink" data-act="open-legal" data-val="terms">Terms of Use</button>
                and
                <button type="button" class="plink" data-act="open-legal" data-val="privacy">Privacy Policy</button>.
              </div>
              <button class="btn-p" data-act="accept-app-terms">Agree & continue</button>
              <button class="btn-x mute" style="height:32px;font-size:13px" data-act="decline-app-terms">Decline & exit app</button>
            </div>
            ${gestureBar()}
          </div>`;

      /* ===== 03 · Full App Privacy Policy & Terms of Use Reader ===== */
      case '03':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar(S.legalTab === 'terms' ? 'Terms of Use' : 'Privacy Policy', '', `data-go="${S.legalBg || '02'}"`, false)}
            <main class="body" style="gap:11px">
              <div class="seg">
                <button class="${S.legalTab === 'privacy' ? 'on' : ''}" data-act="set-legal-tab" data-val="privacy">Privacy Policy</button>
                <button class="${S.legalTab === 'terms' ? 'on' : ''}" data-act="set-legal-tab" data-val="terms">Terms of Use</button>
              </div>
              <div class="card pad" style="gap:11px">
                <div class="t12">Effective December 2026 · United States</div>
                ${S.legalTab === 'terms' ? termsFullHtml() : privacyFullHtml()}
              </div>
            </main>
            <div class="dock solid">
              <button class="btn-p" data-act="close-legal">${S.legalBg === '02' ? 'Back to consent' : 'Done'}</button>
              ${gestureBar()}
            </div>
          </div>`;

      /* ===== 04 · Home · New User ===== */
      case '04':
        return `
          <div class="scr">
            ${statusBar()}
            ${homeAppBar()}
            <main class="chat home" style="gap:11px">
              ${baraMsg(`Hi, I'm Bara. Compare direct US lenders in 2 minutes.<span class="sub-q">What do you need a loan for?</span>`)}
              <div class="home-purp-card">
                <div class="pgrid">
                  ${PURPOSES.map((p) => `
                    <button class="pcard" data-act="pick-purpose" data-val="${esc(p.label)}" data-def="${p.def}">
                      <span class="pt">${esc(p.label)}</span>
                      <span class="pr">${esc(p.range)}</span>
                      <span class="parch"></span>
                      <img src="${p.img}" alt="" />
                    </button>`).join('')}
                </div>
                <div class="more-purp">
                  <div class="more-head"><span>More purposes</span><span>$500 – $35,000 · Free</span></div>
                  <div class="more-tags">
                    ${MORE_PURPOSES.map((m) => `
                      <button class="more-tag ${m.wide ? 'wide' : ''}" data-act="pick-purpose" data-val="${esc(m.label)}" data-def="${m.def}">${esc(m.label)}</button>`).join('')}
                  </div>
                </div>
              </div>
              <button class="how-band" data-act="open-guide">
                <span class="gh"><b>How it works</b><span>Full guide <span class="ms">chevron_right</span></span></span>
                <span class="how-cols">
                  <span class="how-st"><img src="assets/how-1-plan.png" alt="" /><small>Set plan</small></span>
                  <span class="how-sep">›</span>
                  <span class="how-st"><img src="assets/how-2-compare.png" alt="" /><small>Compare options</small></span>
                  <span class="how-sep">›</span>
                  <span class="how-st"><img src="assets/how-3-direct.png" alt="" /><small>Sign direct</small></span>
                </span>
              </button>
              ${legalFooter()}
            </main>
            ${bottomNav('home')}
          </div>`;

      /* ===== 05 · Home · Resume Draft ===== */
      case '05':
        return `
          <div class="scr">
            ${statusBar()}
            ${homeAppBar()}
            <main class="chat home">
              ${baraMsg(`Welcome back. Pick up right where you left off — your draft is saved on this Android phone.`)}
              <div class="card pad">
                <div class="row">
                  <div class="grow">
                    <div class="t15">$1,200 · Emergency cash</div>
                    <div class="t12">Paused at Step 5 (2/3 · Phone & home)</div>
                  </div>
                  <span class="badge warn">Draft</span>
                </div>
                <div class="well">
                  <div class="row"><span class="t12 grow">Steps 1–3 · Goal & credit</span><b class="t12" style="color:var(--ink)">$1,200 · Fair</b></div>
                  <div class="divi"></div>
                  <div class="row"><span class="t12 grow">Step 4 · Selected lenders</span><b class="t12" style="color:var(--ink)">2 direct lenders</b></div>
                  <div class="divi"></div>
                  <div class="row"><span class="t12 grow">Next up</span><b class="t12" style="color:var(--green)">Phone & address (~1 min)</b></div>
                </div>
                <button class="btn-p" data-act="resume-draft">Continue $1,200 request</button>
              </div>
              <button class="btn-x mute" data-go="04">Start a new loan check instead</button>
              ${legalFooter()}
            </main>
            ${bottomNav('home')}
          </div>`;

      /* ===== 06 · Home · Offers Live ===== */
      case '06':
        return `
          <div class="scr">
            ${statusBar()}
            ${homeAppBar()}
            <main class="chat home">
              ${baraMsg(`2 direct lenders accepted your ${fmt$(S.amount)} request. Valid for 6 more days — finish directly on the lender's site.`)}
              <div class="card pad">
                <div class="row">
                  <div class="grow">
                    <div class="t15">${fmt$(S.amount)} · ${esc(S.purpose)}</div>
                    <div class="t12">Expires Dec 22 · Saved on this device</div>
                  </div>
                  <span class="badge ok">2 Accepted</span>
                </div>
                <div class="well">
                  <div class="row">
                    <div class="tile s32" style="background:var(--cedar)">C</div>
                    <div class="grow">
                      <div class="t14">Cedar Lending</div>
                      <div class="t12">Est. ${fmt$(cedar.pmt)}/mo · 24 mos · 18.90% APR</div>
                    </div>
                    <button class="btn-o" data-act="open-lender" data-val="Cedar Lending">Open <span class="ms">open_in_new</span></button>
                  </div>
                  <div class="divi"></div>
                  <div class="row">
                    <div class="tile s32" style="background:var(--lone)">L</div>
                    <div class="grow">
                      <div class="t14">LoneStar Direct (TX)</div>
                      <div class="t12">Final APR & schedule shown on lender site</div>
                    </div>
                    <button class="btn-o" data-act="open-lender" data-val="LoneStar Direct (TX)">Open <span class="ms">open_in_new</span></button>
                  </div>
                </div>
                <button class="btn-p" data-act="open-lender" data-val="Cedar Lending">Continue to Cedar Lending <span class="ms">open_in_new</span></button>
              </div>
              <div class="list-group">
                <button class="list-row" data-go="43">
                  <span class="art-tile"><img src="assets/icon-ledger-dossier.png" alt="" /></span>
                  <span class="grow"><b>Comparison breakdown</b><small>Full terms, APR & saved product summary</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-go="04">
                  <span class="art-tile"><img src="assets/icon-refresh-compass.png" alt="" /></span>
                  <span class="grow"><b>Start a new loan check</b><small>Try a different amount or goal</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
              </div>
              ${legalFooter()}
            </main>
            ${bottomNav('home')}
          </div>`;

      /* ===== 07 · Home · Offers Expired ===== */
      case '07':
        return `
          <div class="scr">
            ${statusBar()}
            ${homeAppBar()}
            <main class="chat home">
              ${baraMsg(`Welcome back, Alex. Your Nov 28 estimates have expired — start a fresh check anytime without hurting your credit.`)}
              <div class="card pad">
                <div class="row">
                  <div class="grow">
                    <div class="t15">$3,000 · Pay off cards</div>
                    <div class="t12">2 prequalified options · Expired Dec 5</div>
                  </div>
                  <span class="badge neutral">Expired</span>
                </div>
                <div class="t12" style="line-height:1.45">Saved summaries expire after 7 days and are never renewed automatically. Starting a fresh check takes ~2 minutes.</div>
                <button class="btn-p" data-go="04">Check current options</button>
              </div>
              <div class="sec-h"><span>Past activity</span><small>Saved 7+ days</small></div>
              <div class="list-group">
                <button class="list-row" data-go="43">
                  <span class="art-tile"><img src="assets/spot-cards.png" alt="" /></span>
                  <span class="grow"><b>$3,000 · Pay off cards</b><small>Nov 28 · Cedar Lending, LoneStar (TX)</small></span>
                  <span class="stat-dot">Expired</span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-go="43">
                  <span class="art-tile"><img src="assets/spot-home.png" alt="" /></span>
                  <span class="grow"><b>$1,500 · Home & auto fix</b><small>Oct 12 · Continued to Brightpath</small></span>
                  <span class="stat-dot ok">Visited</span>
                  <span class="ms chev">chevron_right</span>
                </button>
              </div>
              ${legalFooter()}
            </main>
            ${bottomNav('home')}
          </div>`;

      /* ===== 08 · FlowGuide Sheet ("How Credybara works") ===== */
      case '08': {
        const bg = renderScreen(S.guideBg && S.guideBg !== '08' ? S.guideBg : '04');
        return `
          ${bg}
          <div class="scrim" data-act="close-guide"></div>
          <div class="sheet" style="max-height:84%">
            <div class="handle"></div>
            <div style="padding:14px 20px 18px;overflow-y:auto;display:flex;flex-direction:column;gap:14px">
              <div class="row">
                <div class="grow">
                  <div class="t15" style="font-size:18px;font-family:Manrope,sans-serif;font-weight:800">How Credybara works</div>
                  <div class="t12" style="margin-top:2px">Direct US loan marketplace · Free & soft check only</div>
                </div>
                <button class="icon-btn" data-act="close-guide" aria-label="Close"><span class="ms">close</span></button>
              </div>
              <div class="guide-list">
                <div class="gl-item">
                  <span class="gl-art"><img src="assets/how-1-plan.png" alt="" /></span>
                  <div class="gl-body">
                    <div class="gl-head"><b>Set your loan plan</b><span class="gl-meta">~60 sec</span></div>
                    <p>Pick your goal, loan amount, repayment priority, and self-reported credit tier.</p>
                  </div>
                </div>
                <div class="gl-item">
                  <span class="gl-art"><img src="assets/how-2-compare.png" alt="" /></span>
                  <div class="gl-body">
                    <div class="gl-head"><b>Compare examples side by side</b><span class="gl-meta">Upfront APR</span></div>
                    <p>Review estimated monthly payments, APR, and total repayment before choosing lenders.</p>
                  </div>
                </div>
                <div class="gl-item">
                  <span class="gl-art"><img src="assets/how-soft-shield.png" alt="" /></span>
                  <div class="gl-body">
                    <div class="gl-head"><b>Soft check with chosen lenders</b><span class="gl-meta">0 score impact</span></div>
                    <p>Check real prequalified offers across direct US lenders without hurting your score.</p>
                  </div>
                </div>
                <div class="gl-item">
                  <span class="gl-art"><img src="assets/how-3-direct.png" alt="" /></span>
                  <div class="gl-body">
                    <div class="gl-head"><b>Finish on the lender's site</b><span class="gl-meta">No obligation</span></div>
                    <p>Inspect final federal TILA disclosures and sign only if an offer fits your budget.</p>
                  </div>
                </div>
              </div>
              <button class="btn-p" data-act="close-guide">Got it</button>
            </div>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 09 · Step 1 · Amount ===== */
      case '09': {
        const pct = Math.round(((S.amount - 500) / (35000 - 500)) * 100);
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 1 of 6 · Amount', 'data-act="try-exit"')}
            ${progress(1)}
            <main class="chat">
              ${userMsg(S.purpose, '04')}
              ${baraMsg(`Got it — ${esc(S.purpose.toLowerCase())}. How much would you like to borrow?`)}
              <div class="ans">
                <div class="card pad">
                  <div class="stepper">
                    <button class="step-btn" data-act="amt-step" data-delta="-200" aria-label="Decrease amount"><span class="ms">remove</span></button>
                    <div class="amt"><b id="amt-val">${fmt$(S.amount)}</b></div>
                    <button class="step-btn" data-act="amt-step" data-delta="200" aria-label="Increase amount"><span class="ms">add</span></button>
                  </div>
                  <div class="range-wrap">
                    <input id="amt-range" type="range" min="500" max="35000" step="100" value="${S.amount}" style="--p:${pct}%" />
                    <div class="range-scale"><span>$500</span><span>$35,000+</span></div>
                  </div>
                  <div class="chips-f">
                    ${[1000, 3000, 5000, 10000].map((v) => `
                      <button class="chip ${S.amount === v ? 'sel' : ''}" data-act="amt-set" data-val="${v}">${fmt$(v)}</button>`).join('')}
                  </div>
                  <button class="btn-p" data-go="10">Continue with ${fmt$(S.amount)}</button>
                </div>
                <div class="assure"><span class="ms">verified_user</span><span>You can adjust your amount anytime before submitting.</span></div>
              </div>
            </main>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 10 · Step 2 · Priority (Tap-to-Advance) ===== */
      case '10':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 2 of 6 · Priority', 'data-go="09"')}
            ${progress(2)}
            <main class="chat">
              ${userMsg(`${S.purpose} · ${fmt$(S.amount)}`, '09')}
              ${baraMsg(`What matters most to you for this ${fmt$(S.amount)} loan? Tap one to continue.`)}
              <div class="ans">
                <div class="tray">
                  ${PRIORITIES.map((p) => {
                    const sel = S.priority === p.label;
                    return `
                      <button class="opt ${sel ? 'sel' : ''}" data-act="pick-prio" data-val="${esc(p.label)}">
                        <span class="ico-tile"><img src="${p.img}" alt="" /></span>
                        <span class="grow">
                          <span class="t15" style="display:block">${esc(p.label)}</span>
                          <span class="t12" style="display:block">${esc(p.desc)}</span>
                        </span>
                        <span class="radio ${sel ? 'on' : ''}"></span>
                      </button>`;
                  }).join('')}
                </div>
                <div class="foot">We'll sort your lender examples around your top priority.</div>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 11 · Step 3 · Credit (Tap-to-Advance) ===== */
      case '11':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 3 of 6 · Credit', 'data-go="10"')}
            ${progress(3)}
            <main class="chat">
              ${userMsg(S.priority, '10')}
              ${baraMsg(`Roughly how would you describe your credit? Tap one to continue.`)}
              <div class="ans">
                <div class="tray">
                  ${CREDITS.map((c) => {
                    const sel = S.credit === c.label;
                    return `
                      <button class="opt ${sel ? 'sel' : ''}" data-act="pick-credit" data-val="${esc(c.label)}">
                        <span class="grow">
                          <span class="t15" style="display:block">${esc(c.label)}</span>
                          <span class="t12" style="display:block">${esc(c.desc)}</span>
                        </span>
                        <span class="radio ${sel ? 'on' : ''}"></span>
                      </button>`;
                  }).join('')}
                </div>
                <div class="assure"><span class="ms">verified_user</span><span>Self-reported only — no credit pull here.</span></div>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 12 · Step 4a · EmailCard (Aligned to Card 5 = Step 4 of 6) ===== */
      case '12': {
        const typo = getEmailTypo(S.emailInput);
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 4 of 6 · Comparison copy', 'data-go="11"')}
            ${progress(4)}
            <main class="chat">
              ${userMsg(`${S.credit} credit`, '11')}
              ${baraMsg(`Your comparison is ready. Where should we email a copy so you can come back to it anytime?`)}
              <div class="ans">
                <div class="card pad">
                  <div class="field">
                    <label for="f-email">Email address</label>
                    <div class="inp ${S.emailErr ? 'err' : ''}">
                      <span class="ms">mail</span>
                      <input id="f-email" type="email" inputmode="email" autocomplete="email" placeholder="name@example.com" value="${esc(S.emailInput)}" />
                    </div>
                    ${typo ? `
                      <button class="typo-pill" data-act="fix-email" data-val="${esc(typo)}">
                        <span>Did you mean <b>${esc(typo)}</b>?</span>
                        <span class="fix-tag">Fix</span>
                      </button>` : ''}
                    ${S.emailErr ? `<div class="emsg"><span class="ms">error</span><span>${esc(S.emailErr)}</span></div>` : ''}
                  </div>
                  <div class="help">We'll email this comparison and reminders about your request. Unsubscribe anytime. See our <button type="button" class="plink" data-act="open-legal" data-val="privacy">Privacy Policy</button>.</div>
                  <button class="btn-p" data-act="submit-email">Show my comparison</button>
                </div>
                <div class="assure"><span class="ms">lock</span><span>No SSN or bank details needed to compare.</span></div>
              </div>
            </main>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 13 · Step 4b · ComparisonCard ===== */
      case '13': {
        const hasCedar = S.picked.includes('cedar');
        const hasBright = S.picked.includes('bright');
        const hasLone = S.picked.includes('lonestar');
        const allPicked = S.picked.length === 3;
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 4 of 6 · Examples', 'data-go="12"')}
            ${progress(4)}
            <main class="chat">
              <div class="receipt-bar">
                <span class="l"><span class="ms">check_circle</span><span>Copy sent to ${esc(S.email)}</span></span>
                <button class="link" style="font-size:12px" data-act="edit-reconsent" data-val="12">Edit</button>
              </div>
              ${baraMsg(`Compare 3 illustrative examples for ${fmt$(S.amount)}. Check the lenders you'd like to explore.`)}
              <div class="ans">
                <div class="ctrl-bar">
                  <button class="ctrl-sort" data-act="cycle-sort">Sort: <b>${esc(SORT_OPTIONS[S.sortIdx])}</b><span class="ms">arrow_drop_down</span></button>
                  <div class="ctrl-links">
                    <button class="ctrl-link" data-act="edit-reconsent" data-val="09">Change amount</button>
                    <button class="ctrl-link" data-act="toggle-all-lenders">${allPicked ? 'Clear' : 'Select all'}</button>
                  </div>
                </div>
                <button class="lcard ${hasCedar ? 'sel' : ''}" data-act="toggle-lender" data-val="cedar">
                  <div class="row">
                    <div class="tile" style="background:var(--cedar)">C</div>
                    <div class="grow">
                      <div class="name-row"><b class="t15">Cedar Lending</b><span class="badge ok">Top pick</span></div>
                      <div class="t12">18.90% APR · Fair credit or better</div>
                    </div>
                    <span class="check ${hasCedar ? 'on' : ''}"><span class="ms">check</span></span>
                  </div>
                  <div class="mwell">
                    <div><small>Est. monthly</small><b>${fmt$(cedar.pmt)}/mo</b></div>
                    <div><small>Term</small><b>24 mos</b></div>
                    <div><small>Total</small><b>${fmt$(cedar.total)}</b></div>
                  </div>
                  <div class="lfoot">
                    <span class="cost-line">${fmt$(S.amount)} + ${fmt$(cedar.cost)} est. interest & fee</span>
                    <span class="badge ok">Lowest total</span>
                  </div>
                </button>

                <button class="lcard ${hasBright ? 'sel' : ''}" data-act="toggle-lender" data-val="bright">
                  <div class="row">
                    <div class="tile" style="background:var(--bright)">B</div>
                    <div class="grow">
                      <div class="name-row"><b class="t15">Brightpath Credit</b></div>
                      <div class="t12">24.99% APR · Fair credit or better</div>
                    </div>
                    <span class="check ${hasBright ? 'on' : ''}"><span class="ms">check</span></span>
                  </div>
                  <div class="mwell">
                    <div><small>Est. monthly</small><b>${fmt$(bright.pmt)}/mo</b></div>
                    <div><small>Term</small><b>24 mos</b></div>
                    <div><small>Total</small><b>${fmt$(bright.total)}</b></div>
                  </div>
                  <div class="lfoot">
                    <span class="cost-line">${fmt$(S.amount)} + ${fmt$(bright.cost)} est. interest & fee</span>
                    <span class="badge neutral">+$${bright.cost - cedar.cost} vs Cedar</span>
                  </div>
                </button>

                <div class="t12" style="padding:2px 2px 0">Also available to check (terms shown after you apply)</div>
                <button class="lcard ${hasLone ? 'sel' : ''}" data-act="toggle-lender" data-val="lonestar">
                  <div class="row">
                    <div class="tile" style="background:var(--lone)">L</div>
                    <div class="grow">
                      <div class="name-row"><b class="t15">LoneStar Direct (TX)</b><span class="badge neutral">Direct TX</span></div>
                      <div class="t12">Any credit considered · Fast TX direct deposit</div>
                    </div>
                    <span class="check ${hasLone ? 'on' : ''}"><span class="ms">check</span></span>
                  </div>
                </button>

                <button class="btn-p" ${S.picked.length ? '' : 'disabled'} data-go="14">
                  Check real options with ${S.picked.length}
                </button>
                <div class="foot">Illustrative terms only — no credit inquiry has been made yet.</div>
              </div>
            </main>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 14 · Step 5 (1/3) · About You ===== */
      case '14':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 5 of 6 · About you', 'data-go="13"')}
            ${progress(5)}
            <main class="chat">
              ${baraMsg(`Next, a few quick details for your ${S.picked.length || 2} chosen lenders — asked once and shared only after you agree.`)}
              <div class="card pad">
                <div class="row">
                  <b class="t15 grow">About you</b>
                  <span class="step-pill">1 of 3</span>
                </div>
                <div class="row">
                  <div class="field">
                    <label for="f-fn">First name</label>
                    <div class="inp"><input id="f-fn" type="text" autocomplete="given-name" value="${esc(S.firstName)}" /></div>
                  </div>
                  <div class="field">
                    <label for="f-ln">Last name</label>
                    <div class="inp"><input id="f-ln" type="text" autocomplete="family-name" value="${esc(S.lastName)}" /></div>
                  </div>
                </div>
                <div class="field">
                  <label for="f-dob">Date of birth</label>
                  <div class="inp"><input id="f-dob" type="text" inputmode="numeric" placeholder="MM/DD/YYYY" value="${esc(S.dob)}" /></div>
                  <div class="help">Type the numbers; slashes are added for you. You must be 18 or older.</div>
                </div>
                <div class="field">
                  <label>Active military duty or dependent?</label>
                  <div class="seg">
                    <button class="${S.military === 'No' ? 'on' : ''}" data-act="set-mil" data-val="No">No</button>
                    <button class="${S.military === 'Yes' ? 'on' : ''}" data-act="set-mil" data-val="Yes">Yes</button>
                  </div>
                  <div class="help">Federal law sets extra protections for service members and their families.</div>
                </div>
                <div class="help">Use your legal name, as on your ID.</div>
                <button class="btn-p" data-go="15">Continue to phone & home</button>
              </div>
              <div class="assure"><span class="ms">lock</span><span>Encrypted with 256-bit TLS · Never sold to spam lists.</span></div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 15 · Step 5 (2/3) · Phone & Home ===== */
      case '15':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 5 of 6 · Phone & home', 'data-go="14"')}
            ${progress(5)}
            <main class="chat">
              <div class="done-group">
                ${doneRow('About you', `${S.firstName} ${S.lastName} · ${S.dob}`, '14')}
              </div>
              <div class="card pad">
                <div class="row">
                  <b class="t15 grow">Phone & home address</b>
                  <span class="step-pill">2 of 3</span>
                </div>
                <div class="field">
                  <label for="f-phone">Mobile phone</label>
                  <div class="inp"><input id="f-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="(512) 555-0142" value="${esc(S.phone)}" /></div>
                  <div class="help">Credybara and chosen lenders may call or text about this request. Consent is not required for a loan. Msg & data rates may apply.</div>
                </div>
                <div class="field">
                  <label for="f-st">Street address</label>
                  <div class="inp"><input id="f-st" type="text" autocomplete="street-address" value="${esc(S.street)}" /></div>
                </div>
                <div class="field">
                  <label for="f-st2">Apartment, suite, etc. (optional)</label>
                  <div class="inp"><input id="f-st2" type="text" value="${esc(S.street2)}" placeholder="Apt 4B" /></div>
                </div>
                <div class="field">
                  <label for="f-zip">ZIP code</label>
                  <div class="inp"><input id="f-zip" type="text" inputmode="numeric" maxlength="5" placeholder="78701" value="${esc(S.zip)}" /></div>
                  ${S.zipPlaces.length > 1 ? `
                    <div class="quick-row" id="zip-choices">
                      <span class="help">Pick your city:</span>
                      ${S.zipPlaces.map((pl) => `
                        <button type="button" class="qchip ${S.city === pl.city && S.state === pl.state ? 'sel' : ''}" data-act="pick-zip-place" data-city="${esc(pl.city)}" data-state="${esc(pl.state)}">${esc(pl.city)}, ${esc(pl.state)}</button>`).join('')}
                    </div>` : ''}
                  ${S.zipMsg ? `<div class="help" id="zip-msg">${esc(S.zipMsg)}</div>` : ''}
                </div>
                <div class="row">
                  <div class="field" style="flex:1.1">
                    <label for="f-city">City</label>
                    <div class="inp"><input id="f-city" type="text" autocomplete="address-level2" value="${esc(S.city)}" /></div>
                  </div>
                  <div class="field" style="flex:0.9">
                    <label>State</label>
                    <button type="button" class="inp" style="justify-content:space-between;text-align:left" data-act="cycle-res-state">
                      <span style="font-size:15px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(resStateLabel)}</span>
                      <span class="ms sel-caret">arrow_drop_down</span>
                    </button>
                  </div>
                </div>
                <button class="btn-p" data-go="16">Continue to income</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 16 · Step 5 (3/3) · Income (Self-Employed Quick Tap + Live Annual Calc) ===== */
      case '16': {
        const isSelfEmp = S.employer.trim().toLowerCase() === 'self-employed';
        const incNum = parseIncomeNum(S.income);
        const annualText = incNum > 0 ? ` About ${fmt$(incNum * 12)} a year.` : '';
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 5 of 6 · Income', 'data-go="15"')}
            ${progress(5)}
            <main class="chat">
              <div class="done-group">
                ${doneRow('About you', `${S.firstName} ${S.lastName} · ${S.dob}`, '14')}
                ${doneRow('Phone & home', `${S.phone} · ${S.city}, ${S.state}`, '15')}
              </div>
              <div class="card pad">
                <div class="row">
                  <b class="t15 grow">Income</b>
                  <span class="step-pill">3 of 3</span>
                </div>
                <div class="field">
                  <label for="f-emp">Employer or income source</label>
                  <div class="inp"><input id="f-emp" type="text" placeholder="e.g. Walmart, Self-employed, or Uber" value="${esc(S.employer)}" /></div>
                  <div class="quick-row">
                    <span class="help">Company name, business name, or tap:</span>
                    <button type="button" id="btn-self-emp" class="qchip ${isSelfEmp ? 'sel' : ''}" data-act="set-self-emp">${isSelfEmp ? '<span class="ms">check</span>' : ''}Self-employed</button>
                  </div>
                </div>
                <div class="field">
                  <label for="f-inc">Monthly income before taxes</label>
                  <div class="inp">
                    <span style="font-weight:700;color:var(--ink2)">$</span>
                    <input id="f-inc" type="text" inputmode="decimal" value="${esc(S.income)}" />
                    <span class="t12">/ mo</span>
                  </div>
                  <div class="help" id="inc-annual">USD per month, before tax.${annualText}</div>
                  <div class="warn-note" id="inc-warn" style="display:${incNum > 40000 ? 'flex' : 'none'}">
                    <span class="ms">info</span>
                    <span>Is this monthly? Most people enter a monthly amount here.</span>
                  </div>
                </div>
                <div class="field">
                  <label>How often are you paid?</label>
                  <div class="chips-grid2">
                    ${PAY_FREQS.map((fq) => `
                      <button class="chip ${S.payFreq === fq ? 'sel' : ''}" data-act="set-freq" data-val="${esc(fq)}">${esc(fq)}</button>`).join('')}
                  </div>
                </div>
                <div class="help">Nothing is sent until you give permission on the next step.</div>
                <button class="btn-p" data-go="${S.hasSavedSsn ? '18' : '17'}">Review & authorize</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 17 · Step 5 · Review & Dynamic Multi-Agreement Consent ===== */
      case '17':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 5 of 6 · Soft check', 'data-go="16"')}
            ${progress(5)}
            <main class="chat">
              ${baraMsg(`Review and permission — checking real options uses a soft pull and won't affect your credit score.`)}
              <div class="done-group">
                ${doneRow('About you', `${S.firstName} ${S.lastName} · ${S.dob}`, '14', true)}
                ${doneRow('Phone & home', `${S.phone} · ${S.city}, ${S.state}`, '15', true)}
                ${doneRow('Income', `$${S.income}/mo · ${S.payFreq}`, '16', true)}
              </div>
              <div class="card pad">
                <div class="row" style="padding-bottom:8px;border-bottom:1px solid var(--soft)">
                  <div class="grow">
                    <div class="t14">${fmt$(S.amount)} · ${esc(S.purpose)}</div>
                    <div class="t12">Recipients: ${esc(providerListText)}</div>
                  </div>
                  <span class="badge neutral"><span class="ms" style="font-size:13px;color:var(--green)">lock</span> 256-bit TLS</span>
                </div>
                <div class="field">
                  <label for="f-ssn">Social Security number</label>
                  <div class="inp">
                    <input id="f-ssn" type="text" inputmode="numeric" value="${esc(formatSsn(S.ssn, S.showSsn))}" />
                    <button class="icon-btn" style="width:36px;height:36px" data-act="toggle-ssn" aria-label="Toggle SSN visibility">
                      <span class="ms">${S.showSsn ? 'visibility_off' : 'visibility'}</span>
                    </button>
                  </div>
                  <div class="help">Encrypted. Sent only to the ${chosenProviderNames.length || 2} providers listed above, only after you agree.</div>
                </div>
                <div class="consent">
                  <button type="button" class="check ${S.consent ? 'on' : ''}" data-act="toggle-consent" aria-label="Toggle permission"><span class="ms">check</span></button>
                  <span>
                    I agree to the
                    <button type="button" class="plink" data-act="open-legal" data-val="terms">Terms of Use</button>,
                    <button type="button" class="plink" data-act="open-legal" data-val="privacy">Privacy Policy</button>,
                    <button type="button" class="plink" data-act="open-policy" data-val="esign">E-Sign Consent</button>, and
                    <button type="button" class="plink" data-act="open-policy" data-val="lender">Provider Disclosures</button>,
                    and authorize a <button type="button" class="plink" data-act="open-policy" data-val="fcra"><b>soft credit check</b></button>
                    by ${esc(providerListText)}.
                  </span>
                </div>
                <details class="fcra-more">
                  <summary>View full FCRA & sharing details</summary>
                  <ul>
                    <li><b>Electronic records:</b> Disclosures and notices delivered electronically under E-Sign.</li>
                    <li><b>Soft inquiry (FCRA):</b> Zero impact on your credit score. Hard pulls occur only if you sign on a lender's site.</li>
                    <li><b>Selected recipients only:</b> Sent strictly to ${esc(providerListText)}.</li>
                  </ul>
                </details>
                ${!S.consent ? `<div class="help" style="color:var(--amber);font-weight:600">Check the box to give permission.</div>` : ''}
              </div>
            </main>
            <div class="dock solid">
              <div class="hint center">Not a loan application or approval.</div>
              <button class="btn-p" ${S.consent ? '' : 'disabled'} data-act="run-prequal">Check available options</button>
              ${gestureBar()}
            </div>
          </div>`;

      /* ===== 18 · Step 5 · Returning Edit State (storedSecret Masked + Fresh Re-Consent Required) ===== */
      case '18': {
        const reConsent = S.s === '18' && !S.dirJump ? S.consent : false;
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 5 of 6 · Re-confirm', 'data-go="16"')}
            ${progress(5)}
            <main class="chat">
              <div class="notice-bar">
                <span class="nl"><span class="ms">info</span><span>Details updated — please re-confirm permission below.</span></span>
              </div>
              <div class="done-group">
                ${doneRow('About you', `${S.firstName} ${S.lastName} · ${S.dob}`, '14', true)}
                ${doneRow('Phone & home', `${S.phone} · ${S.city}, ${S.state}`, '15', true)}
                ${doneRow('Income', `$${S.income}/mo · ${S.payFreq}`, '16', true)}
              </div>
              <div class="card pad">
                <div class="row" style="padding-bottom:8px;border-bottom:1px solid var(--soft)">
                  <div class="grow">
                    <div class="t14">${fmt$(S.amount)} · ${esc(S.purpose)}</div>
                    <div class="t12">Recipients: ${esc(providerListText)}</div>
                  </div>
                  <span class="badge ok">SSN saved</span>
                </div>
                <div class="field">
                  <label>Social Security number</label>
                  <div class="inp ro">
                    <input type="text" readonly value="••• – •• – ${esc((S.ssn || '6742').slice(-4))}" />
                    <button type="button" class="act" data-act="clear-saved-ssn">Change</button>
                  </div>
                  <div class="help">Saved securely. Leave unchanged to keep it.</div>
                </div>
                <div class="consent">
                  <button type="button" class="check ${reConsent ? 'on' : ''}" data-act="toggle-consent" aria-label="Toggle permission"><span class="ms">check</span></button>
                  <span>
                    I agree to the
                    <button type="button" class="plink" data-act="open-legal" data-val="terms">Terms</button>,
                    <button type="button" class="plink" data-act="open-policy" data-val="esign">E-Sign</button>, and
                    <button type="button" class="plink" data-act="open-policy" data-val="lender">Provider Disclosures</button>,
                    and authorize a <button type="button" class="plink" data-act="open-policy" data-val="fcra"><b>soft credit check</b></button>
                    by ${esc(providerListText)}.
                  </span>
                </div>
                ${!reConsent ? `<div class="help" style="color:var(--amber);font-weight:600">Check the box to give permission.</div>` : ''}
              </div>
            </main>
            <div class="dock solid">
              <div class="hint center">Not a loan application or approval.</div>
              <button class="btn-p" ${reConsent ? '' : 'disabled'} data-act="run-prequal">Check available options</button>
              ${gestureBar()}
            </div>
          </div>`;
      }

      /* ===== 19 · Dynamic Platform & Institution Agreement Modal ===== */
      case '19': {
        const doc = AGREEMENTS[S.policyDoc] || AGREEMENTS.fcra;
        const bgId = S.policyBg && S.policyBg !== '19' ? S.policyBg : '17';
        return `
          ${renderScreen(bgId)}
          <div class="scrim" data-go="${bgId}"></div>
          <div class="sheet" style="max-height:84%">
            <div class="handle"></div>
            <div style="padding:14px 18px 18px;overflow-y:auto;display:flex;flex-direction:column;gap:12px">
              <div class="row">
                <div class="grow">
                  <b class="t15" style="font-size:16.5px;display:block">${esc(doc.title)}</b>
                  <span class="t12">Version receipt: ${esc(doc.version)}</span>
                </div>
                <button class="icon-btn" data-go="${bgId}" aria-label="Close"><span class="ms">close</span></button>
              </div>
              <div class="seg">
                <button class="${S.policyDoc === 'fcra' ? 'on' : ''}" data-act="switch-policy" data-val="fcra">FCRA</button>
                <button class="${S.policyDoc === 'esign' ? 'on' : ''}" data-act="switch-policy" data-val="esign">E-Sign</button>
                <button class="${S.policyDoc === 'lender' ? 'on' : ''}" data-act="switch-policy" data-val="lender">Lenders</button>
              </div>
              ${doc.sections.map(([h, p]) => `
                <div class="well">
                  <b class="t14">${esc(h)}</b>
                  <div class="t12" style="line-height:1.48">${esc(p)}</div>
                </div>`).join('')}
              <button class="btn-p" data-go="${bgId}">Back to review</button>
            </div>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 20 · Step 6 · Polling Wait ===== */
      case '20':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 6 of 6 · Checking', 'data-go="17"', false)}
            ${progress(6)}
            <main class="state-page">
              <div class="state-hero" style="padding-bottom:14px">
                <img src="assets/state-1-checking.png" alt="" style="width:116px;height:116px" />
                <h2>Checking real options with ${S.picked.length || 2} lenders…</h2>
                <p>Using a soft credit check — your credit score stays completely intact. Usually takes under 15 seconds.</p>
                <div class="poll-bar"><i id="poll-fill" style="width:${S.dirJump ? '64%' : '28%'}"></i></div>
                <div style="width:100%;display:flex;flex-direction:column;gap:9px;margin-top:8px">
                  <div class="lcard">
                    <div class="row">
                      <div class="tile" style="background:var(--cedar)">C</div>
                      <div class="grow">
                        <div class="t15">Cedar Lending</div>
                        <div class="t12">Soft credit check complete</div>
                      </div>
                      <span class="stat-dot ok">Ready</span>
                    </div>
                  </div>
                  <div class="lcard">
                    <div class="row">
                      <div class="tile" style="background:var(--lone)">L</div>
                      <div class="grow">
                        <div class="t15">LoneStar Direct (TX)</div>
                        <div class="t12">Reviewing state eligibility</div>
                      </div>
                      <span class="badge warn">Reviewing…</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="state-actions">
                <button class="btn-t" data-act="resolve-poll">Check request status now</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 21 · Step 6 · Prequalified Results ===== */
      case '21': {
        const pCedar = S.resPicked.includes('cedar');
        const pLone = S.resPicked.includes('lonestar');
        const allResPicked = S.resPicked.length === 2;
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 6 of 6 · Results', 'data-act="try-exit"')}
            ${progress(6)}
            <main class="chat">
              ${baraMsg(`Good news — 2 direct lenders prequalified your ${fmt$(S.amount)} request. Pick who to continue with.`)}
              <div class="ans">
                <div class="ctrl-bar">
                  <span class="t12" style="font-weight:600;color:var(--ink2)">${S.resPicked.length} of 2 selected</span>
                  <button class="ctrl-link" data-act="toggle-all-res">${allResPicked ? 'Clear' : 'Select all'}</button>
                </div>
                <button class="lcard ${pCedar ? 'sel' : ''}" data-act="toggle-res" data-val="cedar">
                  <div class="row">
                    <div class="tile" style="background:var(--cedar)">C</div>
                    <div class="grow">
                      <div class="name-row"><b class="t15">Cedar Lending</b><span class="badge ok">Prequalified</span></div>
                      <div class="t12">Fixed rate · No extra fields required</div>
                    </div>
                    <span class="check ${pCedar ? 'on' : ''}"><span class="ms">check</span></span>
                  </div>
                  <div class="mwell">
                    <div><small>Est. monthly</small><b>${fmt$(cedar.pmt)}/mo</b></div>
                    <div><small>Term</small><b>24 mos</b></div>
                    <div><small>APR</small><b>18.90%</b></div>
                  </div>
                </button>

                <button class="lcard ${pLone ? 'sel' : ''}" data-act="toggle-res" data-val="lonestar">
                  <div class="row">
                    <div class="tile" style="background:var(--lone)">L</div>
                    <div class="grow">
                      <div class="name-row"><b class="t15">LoneStar Direct (TX)</b><span class="badge ok">TX Match</span></div>
                      <div class="t12">Terms shown after you apply · Direct lender</div>
                    </div>
                    <span class="check ${pLone ? 'on' : ''}"><span class="ms">check</span></span>
                  </div>
                  <div class="meta-tags">
                    <span class="ml">Next step:</span>
                    <span class="mt">Photo ID</span>
                    <span class="mt">Bank</span>
                    <span class="mt">Payday</span>
                    <span class="mt">Job</span>
                  </div>
                </button>

                <div class="lcard dim">
                  <div class="row">
                    <div class="tile" style="background:#B8B0A0">B</div>
                    <div class="grow">
                      <div class="name-row"><b class="t15">Brightpath Credit</b><span class="badge neutral">Unavailable</span></div>
                      <div class="t12">Not available for this request</div>
                    </div>
                  </div>
                </div>

                <button class="btn-p" ${S.resPicked.length ? '' : 'disabled'} data-act="continue-results">
                  Continue with ${S.resPicked.length} lender${S.resPicked.length === 1 ? '' : 's'}
                </button>
                <div class="assure"><span class="ms">verified_user</span><span>Estimates only — each provider sets final terms.</span></div>
              </div>
            </main>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 22 · Step 6 · Texas CAB Provider Details ===== */
      case '22': {
        const routingDigits = S.txRouting.replace(/\D/g, '');
        const abaValid = routingDigits.length === 9 && isValidRouting(routingDigits);
        const abaInvalid = routingDigits.length === 9 && !abaValid;
        const acctMismatch = !!S.txAcctConfirm && S.txAcctConfirm !== S.txAcctNum;
        const ddWarn = S.txDirectDeposit === 'No';
        const bankNewWarn = S.txBankMonths === 'Less than 3 months';
        const jobShortWarn = S.txJobMonths === 'Less than 3 months';
        const loneStarExcluded = ddWarn || bankNewWarn || jobShortWarn;
        const hasCedar = S.resPicked.includes('cedar');
        const eligibleNames = [hasCedar ? 'Cedar Lending' : null, !loneStarExcluded ? 'LoneStar Direct (TX)' : null].filter(Boolean);
        const paydayOpts = PAYDAY_BY_FREQ[S.payFreq] || PAYDAY_BY_FREQ['Every 2 weeks'];
        const canSend = eligibleNames.length > 0 && !abaInvalid && !acctMismatch;
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 6 of 6 · TX details', 'data-go="21"')}
            ${progress(6)}
            <main class="chat">
              ${baraMsg(`Almost done. LoneStar Direct (TX) needs 4 Texas CAB details before we send your request.`)}
              <div class="card pad">
                <div class="row">
                  <div class="tile s28" style="background:var(--lone)">L</div>
                  <b class="t14 grow">1 · Photo ID</b>
                  <span class="badge neutral">Needed by LoneStar</span>
                </div>
                <div class="chips-grid2">
                  ${["Driver's license", 'Military ID', 'U.S. passport', 'Green card'].map((t) =>
                    `<button class="chip ${S.txIdType === t ? 'sel' : ''}" data-act="set-idtype" data-val="${esc(t)}">${esc(t)}</button>`).join('')}
                </div>
                <div class="row">
                  <div class="field" style="flex:1.05">
                    <label for="f-idn">ID number</label>
                    <div class="inp"><input id="f-idn" type="text" value="${esc(S.txIdNum)}" /></div>
                  </div>
                  <div class="field" style="flex:0.95">
                    <label>Issuing state</label>
                    <button type="button" class="inp" style="justify-content:space-between;text-align:left" data-act="cycle-tx-state">
                      <span style="font-size:15px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(txStateLabel)}</span>
                      <span class="ms sel-caret">arrow_drop_down</span>
                    </button>
                  </div>
                </div>

                <div class="divi"></div>
                <b class="t14">2 · Bank account for your loan</b>
                <div class="field">
                  <label>Account type</label>
                  <div class="seg">
                    <button class="${S.txAcctType === 'Checking' ? 'on' : ''}" data-act="set-acct-type" data-val="Checking">Checking</button>
                    <button class="${S.txAcctType === 'Savings' ? 'on' : ''}" data-act="set-acct-type" data-val="Savings">Savings</button>
                  </div>
                </div>
                <div class="field">
                  <label for="f-aba">Routing number</label>
                  <div class="inp ${abaInvalid ? 'err' : ''}" id="aba-wrap">
                    <input id="f-aba" type="text" inputmode="numeric" maxlength="9" placeholder="9 digits" value="${esc(S.txRouting)}" />
                    ${abaValid ? '<span class="ms ok" id="aba-icon">check_circle</span>' : ''}
                  </div>
                  <div class="help">On a check, it's the 9 digits at the bottom left.</div>
                  <div class="help ok" id="aba-ok" style="display:${abaValid ? 'block' : 'none'}">Routing number verified ✓</div>
                  <div class="emsg" id="aba-err" style="display:${abaInvalid ? 'flex' : 'none'}"><span class="ms">error</span><span>This routing number doesn't look right. Check the 9 digits on your check.</span></div>
                </div>
                <div class="field">
                  <label for="f-acn">Account number</label>
                  <div class="inp">
                    <input id="f-acn" type="text" inputmode="numeric" value="${esc(maskAcct(S.txAcctNum, S.showAcct))}" />
                    <button class="icon-btn" style="width:34px;height:34px" data-act="toggle-acct" aria-label="Toggle account number visibility"><span class="ms">${S.showAcct ? 'visibility_off' : 'visibility'}</span></button>
                  </div>
                </div>
                <div class="field">
                  <label for="f-acn2">Re-enter account number</label>
                  <div class="inp ${acctMismatch ? 'err' : ''}" id="acn2-wrap">
                    <input id="f-acn2" type="text" inputmode="numeric" value="${esc(maskAcct(S.txAcctConfirm, S.showAcctConfirm))}" />
                    <button class="icon-btn" style="width:34px;height:34px" data-act="toggle-acct-confirm" aria-label="Toggle re-entered account number visibility"><span class="ms">${S.showAcctConfirm ? 'visibility_off' : 'visibility'}</span></button>
                  </div>
                  <div class="emsg" id="acn2-err" style="display:${acctMismatch ? 'flex' : 'none'}"><span class="ms">error</span><span>Account numbers don't match.</span></div>
                </div>
                <div class="field">
                  <label>How long have you had this account?</label>
                  <div class="chips-grid2">
                    ${MONTH_OPTIONS.map((m) => `
                      <button class="chip ${S.txBankMonths === m ? 'sel' : ''}" data-act="set-bank-mo" data-val="${esc(m)}">${esc(m)}</button>`).join('')}
                  </div>
                  ${bankNewWarn ? `<div class="warn-note"><span class="ms">info</span><span>LoneStar Direct (TX) needs an account you've had for at least 3 months.</span></div>` : ''}
                </div>
                <div class="help">Used to deposit your loan and set up payments. Find both numbers at the bottom of a check or in your banking app.</div>

                <div class="divi"></div>
                <b class="t14">3 · Payday</b>
                <div class="field">
                  <label>Is your pay deposited directly into this account?</label>
                  <div class="seg">
                    <button class="${S.txDirectDeposit === 'Yes' ? 'on' : ''}" data-act="set-dd" data-val="Yes">Yes</button>
                    <button class="${S.txDirectDeposit === 'No' ? 'on' : ''}" data-act="set-dd" data-val="No">No</button>
                  </div>
                  ${ddWarn ? `<div class="warn-note"><span class="ms">info</span><span>LoneStar Direct (TX) needs your pay deposited directly into this account.</span></div>` : ''}
                </div>
                <div class="field">
                  <label for="f-paydate">Next payday</label>
                  <div class="help">You're paid ${esc(S.payFreq.toLowerCase())}, so it's likely one of these. Tap one or type the date.</div>
                  <div class="chips-f">
                    ${paydayOpts.map((opt) => {
                      const sel = S.txPayday === opt.date;
                      return `<button class="chip ${sel ? 'sel' : ''}" data-act="set-payday" data-val="${esc(opt.date)}">${sel ? '<span class="ms">check</span>' : ''}${esc(opt.label)}</button>`;
                    }).join('')}
                  </div>
                  <div class="inp"><input id="f-paydate" type="text" inputmode="numeric" placeholder="MM/DD/YYYY" value="${esc(S.txPayday)}" /></div>
                  <div class="help">Choose a weekday in the next 45 days.</div>
                </div>

                <div class="divi"></div>
                <b class="t14">4 · Job details</b>
                <div class="field">
                  <label>How long have you worked there?</label>
                  <div class="chips-grid2">
                    ${MONTH_OPTIONS.map((m) => `
                      <button class="chip ${S.txJobMonths === m ? 'sel' : ''}" data-act="set-job-mo" data-val="${esc(m)}">${esc(m)}</button>`).join('')}
                  </div>
                  ${jobShortWarn ? `<div class="warn-note"><span class="ms">info</span><span>LoneStar Direct (TX) needs at least 3 months at your current job.</span></div>` : ''}
                </div>
              </div>
            </main>
            <div class="dock solid">
              <div class="dock-sub">
                <span>Sent only to ${esc(eligibleNames.join(' & ') || 'no eligible lenders')}.</span>
                <button data-go="21">Change providers</button>
              </div>
              <button class="btn-p" ${canSend ? '' : 'disabled'} data-go="23">${eligibleNames.length === 1 ? `Send to ${esc(eligibleNames[0])}` : `Send to ${eligibleNames.length} lenders`}</button>
              ${gestureBar()}
            </div>
          </div>`;
      }

      /* ===== 23 · DeliveryCard (10s for Multiple / 5s for Single + One-Way Cancel + Create/Login Dual Retain) ===== */
      case '23': {
        const onlyCedar = S.resPicked.length === 1 && S.resPicked[0] === 'cedar';
        const acceptedCount = onlyCedar ? 1 : 2;
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Your request was sent', '', 'data-go="06"', false)}
            <main class="body" style="padding-top:10px;gap:11px">
              <div class="state" style="padding-top:4px">
                <img src="assets/account-saved-vault.png" alt="" style="width:88px;height:88px" />
                <h2>${acceptedCount} ${acceptedCount === 1 ? 'lender' : 'lenders'} accepted your request</h2>
                <p>Each request is tracked independently. Accepted means you can continue on the lender's site — not final loan approval.</p>
              </div>
              <div class="notice-bar" id="deliv-pill">
                <span class="nl">
                  <span class="ms">schedule</span>
                  <span>${S.countdownCancelled ? 'Automatic redirect cancelled' : `Opening Cedar Lending in ${S.countdown}s…`}</span>
                </span>
                ${S.countdownCancelled ? '' : `<button data-act="cancel-deliv-auto">Cancel</button>`}
              </div>
              <div class="lcard">
                <div class="row">
                  <div class="tile" style="background:var(--cedar)">C</div>
                  <div class="grow">
                    <div class="name-row"><b class="t15">Cedar Lending</b><span class="badge ok">Accepted</span></div>
                    <div class="t12">Fixed rate · No prepayment penalty</div>
                  </div>
                </div>
                <div class="mwell">
                  <div><small>Est. monthly</small><b>${fmt$(cedar.pmt)}/mo</b></div>
                  <div><small>Term</small><b>24 mos</b></div>
                  <div><small>APR</small><b>18.90%</b></div>
                </div>
                <button class="btn-p" style="height:44px;font-size:14.5px" data-act="open-lender" data-val="Cedar Lending">Continue${!S.countdownCancelled ? ` (${S.countdown}s)` : ''} <span class="ms">open_in_new</span></button>
              </div>
              ${!onlyCedar ? `
              <div class="lcard">
                <div class="row">
                  <div class="tile" style="background:var(--lone)">L</div>
                  <div class="grow">
                    <div class="name-row"><b class="t15">LoneStar Direct (TX)</b><span class="badge ok">Accepted</span></div>
                    <div class="t12">Final APR & schedule shown on lender site</div>
                  </div>
                </div>
                <button class="btn-t" style="height:44px;font-size:14.5px" data-act="open-lender" data-val="LoneStar Direct (TX)">Continue to LoneStar <span class="ms">open_in_new</span></button>
              </div>` : ''}
              ${!S.signedIn ? `
              <div class="retain-bar">
                <div class="rb-copy">
                  <b>Keep ${acceptedCount === 1 ? 'this result' : 'these results'} for 7 days?</b>
                  <small>Available until Dec 27 · SSN & bank # omitted</small>
                </div>
                <div class="rb-acts">
                  <button class="btn-o" style="padding:5px 11px;font-size:12.5px" data-go="30">Create account</button>
                  <button class="ctrl-link" data-go="33">Log in</button>
                </div>
              </div>` : ''}
            </main>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 24 · Lender Chrome Custom Tab ===== */
      case '24':
        return `
          <div class="scr white">
            ${statusBar()}
            <header class="flowbar" style="background:#F3F4F6;border-bottom:1px solid #E5E7EB">
              <button class="icon-btn" data-go="06" aria-label="Close Custom Tab"><span class="ms">close</span></button>
              <div class="grow" style="display:flex;align-items:center;gap:6px;min-width:0">
                <span class="ms" style="font-size:16px;color:#1F4D3A">lock</span>
                <div style="min-width:0">
                  <div class="t14" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(S.lenderSite)}</div>
                  <div class="t12" style="font-size:11px">${S.lenderSite.includes('LoneStar') ? 'apply.lonestardirect.com' : 'apply.cedarlending.com'}</div>
                </div>
              </div>
              <button class="icon-btn sub" data-act="toast-cct"><span class="ms">more_vert</span></button>
            </header>
            <main class="web">
              <div class="row">
                <div class="tile" style="background:${S.lenderSite.includes('LoneStar') ? 'var(--lone)' : 'var(--cedar)'}">${S.lenderSite[0]}</div>
                <div>
                  <b style="font-size:17px;display:block">${esc(S.lenderSite)}</b>
                  <span style="font-size:12px;color:#555">Truth in Lending (TILA) Federal Disclosure</span>
                </div>
              </div>
              <div class="tila">
                <div><small>ANNUAL PERCENTAGE RATE</small><b>18.90%</b></div>
                <div><small>FINANCE CHARGE</small><b>${fmt$(cedar.cost)}</b></div>
                <div><small>AMOUNT FINANCED</small><b>${fmt$(S.amount)}</b></div>
                <div><small>TOTAL OF PAYMENTS</small><b>${fmt$(cedar.total)}</b></div>
              </div>
              <div style="font-size:13px;line-height:1.5;color:#444">
                Your payment schedule will be <b>24 monthly payments of ${fmt$(cedar.pmt)}</b>. There is no penalty for paying off your loan early. Signing here creates a binding loan agreement directly with ${esc(S.lenderSite)}.
              </div>
              <button class="btn-p" data-act="finish-sign">Review & e-sign agreement</button>
              <button class="btn-t" data-go="06">Return to Credybara</button>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 25 · Fallback A · PartnerOptions (With autoRedirectSeconds Countdown + Cancel) ===== */
      case '25':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Explore partner options', '', 'data-go="04"', false)}
            <main class="state-page">
              <div style="flex:1;display:flex;flex-direction:column;gap:11px;padding-top:8px">
                <div class="state" style="padding-top:2px">
                  <img src="assets/state-3-nomatch.png" alt="" style="width:96px;height:96px" />
                  <h2>Explore partner options</h2>
                  <p>We couldn't find an available direct lender for this request. These independent US partner networks may have other options.</p>
                </div>
                <div class="notice-bar" id="partner-pill">
                  <span class="nl">
                    <span class="ms">schedule</span>
                    <span>${S.partnerCancelled ? 'Automatic redirect cancelled' : `Opening NovaCredit Network in ${S.partnerCountdown}s…`}</span>
                  </span>
                  ${S.partnerCancelled ? '' : `<button data-act="cancel-partner-auto">Cancel</button>`}
                </div>
                <div class="sec-h"><span>Partner sites</span><small>Independent networks</small></div>
                <div class="lcard">
                  <div class="row">
                    <div class="tile" style="background:var(--nova)">N</div>
                    <div class="grow">
                      <div class="name-row"><b class="t15">NovaCredit Network</b><span class="badge ok">Featured</span></div>
                      <div class="t12">novacreditnetwork.com · Est. range $500 – $10,000</div>
                    </div>
                  </div>
                  <button class="btn-p" style="height:42px;font-size:14px" data-act="open-lender" data-val="NovaCredit Network">Visit NovaCredit Network <span class="ms">open_in_new</span></button>
                </div>
                <div class="lcard">
                  <div class="row">
                    <div class="tile" style="background:var(--bright)">S</div>
                    <div class="grow">
                      <div class="t15">Summit Direct Partners</div>
                      <div class="t12">summitpartners.com · Est. range $1,000 – $15,000</div>
                    </div>
                    <button class="btn-o" data-act="open-lender" data-val="Summit Direct Partners">Visit <span class="ms">open_in_new</span></button>
                  </div>
                </div>
              </div>
              <div class="state-actions">
                <button class="btn-t" data-go="04">Start a new search</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 26 · Fallback B · All Declined Self-Help (No Partners Configured) ===== */
      case '26':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Next steps', '', 'data-go="04"', false)}
            <main class="state-page">
              <div class="state-hero" style="padding-bottom:14px">
                <img src="assets/state-3-nomatch.png" alt="" style="width:108px;height:108px" />
                <h2>None of these lenders can continue right now</h2>
                <p>Your credit score was not affected, and we will not send your request to other providers automatically.</p>
                <div class="list-group" style="width:100%;margin-top:8px">
                  <button class="list-row" data-act="retry-1500">
                    <span class="l-ic g"><span class="ms">trending_down</span></span>
                    <span class="grow"><b>Change amount (try $1,500)</b><small>Smaller loan requests match more lenders</small></span>
                    <span class="ms chev">chevron_right</span>
                  </button>
                  <button class="list-row" data-go="16">
                    <span class="l-ic"><span class="ms">description</span></span>
                    <span class="grow"><b>Edit income & application details</b><small>Include all verifiable pre-tax income</small></span>
                    <span class="ms chev">chevron_right</span>
                  </button>
                  <button class="list-row" data-act="nfcc">
                    <span class="l-ic"><span class="ms">verified_user</span></span>
                    <span class="grow"><b>Nonprofit credit counselor (NFCC)</b><small>Free independent debt & credit union guidance</small></span>
                    <span class="ms chev">open_in_new</span>
                  </button>
                </div>
              </div>
              <div class="state-actions">
                <button class="btn-t" data-go="04">Start a new search</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 27 · Account · Guest ===== */
      case '27':
        return `
          <div class="scr">
            ${statusBar()}
            <header class="appbar">
              <span class="page-title">Account</span>
              <span class="status-tag">Guest</span>
            </header>
            <main class="body">
              <div class="card pad" style="align-items:center;text-align:center">
                <img src="assets/account-saved-vault.png" alt="" style="width:90px;height:90px;object-fit:contain" />
                <div>
                  <div class="t15" style="font-size:17px">Keep your results for 7 days</div>
                  <div class="t12" style="margin-top:4px;line-height:1.45">Compare options without an account, or create one to save matched lenders across visits. Saved summaries omit your name, phone, SSN & bank #.</div>
                </div>
                <div class="row" style="width:100%">
                  <button class="btn-p" style="flex:1;height:46px" data-go="30">Create account</button>
                  <button class="btn-t" style="flex:1;height:46px" data-go="33">Log in</button>
                </div>
              </div>
              <div class="sec-h"><span>Disclosures, privacy & support</span></div>
              <div class="list-group">
                <button class="list-row" data-act="open-disc">
                  <span class="l-ic"><span class="ms">percent</span></span>
                  <span class="grow"><b>Rates, APR & representative example</b><small>5.99% – 35.99% APR · 61 days – 60 mos</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-act="open-legal" data-val="privacy">
                  <span class="l-ic"><span class="ms">description</span></span>
                  <span class="grow"><b>Privacy Policy & Terms of Use</b><small>Data safety & account deletion via support email</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-act="toggle-dns">
                  <span class="l-ic"><span class="ms">privacy_tip</span></span>
                  <span class="grow"><b>Do Not Sell or Share My Info</b><small>${S.doNotSell ? 'Aggregate-only analytics active ✓' : 'Tap to limit analytics to aggregate-only'}</small></span>
                  <span class="stat-dot ${S.doNotSell ? 'ok' : ''}">${S.doNotSell ? 'Active' : 'Manage'}</span>
                </button>
                <button class="list-row" data-act="mail-support">
                  <span class="l-ic"><span class="ms">mail</span></span>
                  <span class="grow"><b>Support · support@credybara.com</b><small>Questions & account/data deletion assistance</small></span>
                  <span class="ms chev">open_in_new</span>
                </button>
              </div>
              <div class="t12" style="text-align:center;padding-bottom:6px">Credybara · US Personal Loan Marketplace · Android v1.0</div>
            </main>
            ${bottomNav('account')}
          </div>`;

      /* ===== 28 · Account · Signed In (Active Saved Summary · Zero Backend-Missing Switches) ===== */
      case '28':
        return `
          <div class="scr">
            ${statusBar()}
            <header class="appbar">
              <span class="page-title">Account</span>
              <button class="link" style="font-size:14px" data-act="sign-out">Log out</button>
            </header>
            <main class="body">
              <div class="card pad14">
                <div class="row">
                  <span class="l-ic g" style="width:24px"><span class="ms">verified</span></span>
                  <div class="grow">
                    <div class="t14">Hi, ${esc(S.regUsername || 'alex_rivera')}</div>
                    <div class="t12">${esc(S.email)} · Summaries omit SSN, phone & bank #</div>
                  </div>
                  <span class="badge ok">Signed in</span>
                </div>
              </div>
              <div class="sec-h"><span>My applications</span><small>Kept up to 7 days</small></div>
              <div class="list-group">
                <button class="list-row" data-go="43">
                  <span class="art-tile"><img src="assets/icon-ledger-dossier.png" alt="" /></span>
                  <span class="grow"><b>${fmt$(S.amount)} · ${esc(S.purpose)}</b><small>2 current options · Valid until Dec 22</small></span>
                  <span class="stat-dot ok">Prequalified</span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-go="04">
                  <span class="art-tile"><img src="assets/icon-refresh-compass.png" alt="" /></span>
                  <span class="grow"><b>Start a new comparison</b><small>Explore a different loan amount or goal</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
              </div>
              <div class="sec-h"><span>Disclosures, privacy & support</span></div>
              <div class="list-group">
                <button class="list-row" data-act="open-disc">
                  <span class="l-ic"><span class="ms">percent</span></span>
                  <span class="grow"><b>Rates, APR & representative example</b><small>5.99% – 35.99% APR · Advertiser disclosure</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-act="open-legal" data-val="privacy">
                  <span class="l-ic"><span class="ms">description</span></span>
                  <span class="grow"><b>Privacy Policy & Terms of Use</b><small>Data safety & account deletion policy</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-act="toggle-dns">
                  <span class="l-ic"><span class="ms">privacy_tip</span></span>
                  <span class="grow"><b>Do Not Sell or Share My Info</b><small>${S.doNotSell ? 'Aggregate-only analytics active ✓' : 'CCPA / state privacy preference'}</small></span>
                  <span class="stat-dot ${S.doNotSell ? 'ok' : ''}">${S.doNotSell ? 'Active' : 'Manage'}</span>
                </button>
                <button class="list-row" data-act="mail-support">
                  <span class="l-ic"><span class="ms">mail</span></span>
                  <span class="grow"><b>Support · support@credybara.com</b><small>Help & account deletion requests</small></span>
                  <span class="ms chev">open_in_new</span>
                </button>
              </div>
            </main>
            ${bottomNav('account')}
          </div>`;

      /* ===== 29 · Account · Signed In (Empty Applications Default State) ===== */
      case '29':
        return `
          <div class="scr">
            ${statusBar()}
            <header class="appbar">
              <span class="page-title">Account</span>
              <button class="link" style="font-size:14px" data-act="sign-out">Log out</button>
            </header>
            <main class="body">
              <div class="card pad14">
                <div class="row">
                  <span class="l-ic g" style="width:24px"><span class="ms">verified</span></span>
                  <div class="grow">
                    <div class="t14">Hi, ${esc(S.regUsername || 'alex_rivera')}</div>
                    <div class="t12">${esc(S.email)} · Summaries omit SSN, phone & bank #</div>
                  </div>
                  <span class="badge ok">Signed in</span>
                </div>
              </div>
              <div class="card pad" style="align-items:center;text-align:center">
                <img src="assets/icon-ledger-dossier.png" alt="" style="width:68px;height:68px;object-fit:contain" />
                <div>
                  <div class="t15" style="font-size:16.5px">No account applications yet</div>
                  <div class="t12" style="margin-top:4px;line-height:1.45">Your saved products will appear here when ready and stay accessible for up to 7 days.</div>
                </div>
                <button class="btn-p" style="height:46px" data-go="04">Find my options</button>
              </div>
              <div class="sec-h"><span>Disclosures, privacy & support</span></div>
              <div class="list-group">
                <button class="list-row" data-act="open-disc">
                  <span class="l-ic"><span class="ms">percent</span></span>
                  <span class="grow"><b>Rates, APR & representative example</b><small>5.99% – 35.99% APR · Disclosures</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-act="open-legal" data-val="privacy">
                  <span class="l-ic"><span class="ms">description</span></span>
                  <span class="grow"><b>Privacy Policy & Terms of Use</b><small>Data safety & account deletion policy</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-act="toggle-dns">
                  <span class="l-ic"><span class="ms">privacy_tip</span></span>
                  <span class="grow"><b>Do Not Sell or Share My Info</b><small>${S.doNotSell ? 'Aggregate-only analytics active ✓' : 'CCPA / state privacy preference'}</small></span>
                  <span class="stat-dot ${S.doNotSell ? 'ok' : ''}">${S.doNotSell ? 'Active' : 'Manage'}</span>
                </button>
                <button class="list-row" data-act="mail-support">
                  <span class="l-ic"><span class="ms">mail</span></span>
                  <span class="grow"><b>Support · support@credybara.com</b><small>Help & account deletion requests</small></span>
                  <span class="ms chev">open_in_new</span>
                </button>
              </div>
            </main>
            ${bottomNav('account')}
          </div>`;

      /* ===== 30 · Sign Up · Pre-Send (100% Backend AuthServiceImpl Parity) ===== */
      case '30':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Create account', '', 'data-go="27"', false)}
            <main class="body" style="gap:10px">
              <div class="seg">
                <button class="on">Create account</button>
                <button data-go="33">Log in</button>
              </div>
              <div class="card pad" style="gap:11px">
                <div>
                  <div class="t15" style="font-size:16.5px">Create your account</div>
                  <div class="t12" style="margin-top:2px">Free to create · Save options for up to 7 days.</div>
                </div>
                <div class="field">
                  <label for="f-run">Username</label>
                  <div class="inp" style="height:44px"><input id="f-run" type="text" autocomplete="username" placeholder="e.g. alex_rivera" value="${esc(S.regUsername)}" /></div>
                  <div class="help">Letters, numbers, and . _ - only.</div>
                </div>
                <div class="field">
                  <label for="f-rem">Email</label>
                  <div class="inp" style="height:44px"><input id="f-rem" type="email" inputmode="email" autocomplete="email" placeholder="name@example.com" value="${esc(S.regEmail)}" /></div>
                </div>
                <div class="field">
                  <label for="f-rpw">Password</label>
                  <div class="inp" style="height:44px">
                    <input id="f-rpw" type="${S.showRegPass ? 'text' : 'password'}" autocomplete="new-password" value="${esc(S.regPass)}" />
                    <button class="icon-btn" style="width:34px;height:34px" data-act="toggle-reg-pw" aria-label="Show password"><span class="ms">${S.showRegPass ? 'visibility_off' : 'visibility'}</span></button>
                  </div>
                </div>
                <div class="field">
                  <label for="f-rcpw">Confirm password</label>
                  <div class="inp" style="height:44px">
                    <input id="f-rcpw" type="${S.showRegPass ? 'text' : 'password'}" autocomplete="new-password" value="${esc(S.regConfirm)}" />
                  </div>
                  <div class="help">At least 12 characters. Avoid common passwords and your email.</div>
                </div>
                ${S.regErr ? `<div class="emsg"><span class="ms">error</span><span>${esc(S.regErr)}</span></div>` : ''}
                <div class="consent">
                  <button type="button" class="check ${S.regAgree ? 'on' : ''}" data-act="toggle-reg-agree"><span class="ms">check</span></button>
                  <span>I agree to <button type="button" class="plink" data-act="open-legal" data-val="terms">Terms of Use</button> and <button type="button" class="plink" data-act="open-legal" data-val="privacy">Privacy Policy</button>.</span>
                </div>
                <div class="consent">
                  <button type="button" class="check ${S.regMarketing ? 'on' : ''}" data-act="toggle-reg-mkt"><span class="ms">check</span></button>
                  <span>Send me reminder emails about my comparison. Optional; unsubscribe anytime.</span>
                </div>
                <button class="btn-p" style="height:48px" ${S.regAgree ? '' : 'disabled'} data-act="send-reg-code">Send verification code</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 31 · Sign Up · OTP Countdown (42s) ===== */
      case '31':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Verify email', '', 'data-go="30"', false)}
            <main class="body">
              <div class="card pad">
                <div>
                  <div class="t15" style="font-size:17px">Enter 6-digit email code</div>
                  <div class="t12" style="margin-top:3px">Sent to <b style="color:var(--ink)">${esc(S.regEmail)}</b></div>
                </div>
                <div class="otp">
                  ${[0,1,2,3,4,5].map((i) => `<div class="box ${i === S.otp.length ? 'on' : ''}">${esc(S.otp[i] || '')}</div>`).join('')}
                  <input id="f-otp" type="text" inputmode="numeric" maxlength="6" value="${esc(S.otp)}" aria-label="6-digit verification code" />
                </div>
                <div class="row">
                  <span class="t12 grow">Check inbox or spam folder</span>
                  <button class="t12" id="otp-timer" data-go="32" style="color:var(--ink3);font-weight:600">Resend in ${S.otpSec}s</button>
                </div>
                <button class="btn-p" data-act="verify-otp">Verify & create account</button>
                <button class="btn-x mute" data-go="30">Change email</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 32 · Sign Up · Resend Ready (Frameless Text Link) ===== */
      case '32':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Verify email', '', 'data-go="30"', false)}
            <main class="body">
              <div class="card pad">
                <div>
                  <div class="t15" style="font-size:17px">Enter 6-digit email code</div>
                  <div class="t12" style="margin-top:3px">Sent to <b style="color:var(--ink)">${esc(S.regEmail)}</b></div>
                </div>
                <div class="otp">
                  ${[0,1,2,3,4,5].map((i) => `<div class="box ${i === S.otp.length ? 'on' : ''}">${esc(S.otp[i] || '')}</div>`).join('')}
                  <input id="f-otp" type="text" inputmode="numeric" maxlength="6" value="${esc(S.otp)}" aria-label="6-digit verification code" />
                </div>
                <div class="row">
                  <span class="t12 grow">Didn't get the code?</span>
                  <button class="link" style="font-size:13px" data-act="resend-code">Resend code</button>
                </div>
                <button class="btn-p" data-act="verify-otp">Verify & create account</button>
                <button class="btn-x mute" data-go="30">Change email</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 33 · Log In (Username or Email + Password Show/Hide) ===== */
      case '33':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Log in', '', 'data-go="27"', false)}
            <main class="body">
              <div class="seg">
                <button data-go="30">Create account</button>
                <button class="on">Log in</button>
              </div>
              <div class="card pad">
                <div>
                  <div class="t15" style="font-size:17px">Welcome back</div>
                  <div class="t12" style="margin-top:3px">Log in to view saved comparisons and results.</div>
                </div>
                <div class="field">
                  <label for="f-lid">Username or email</label>
                  <div class="inp"><input id="f-lid" type="text" autocomplete="username" placeholder="name@example.com" value="${esc(S.loginId)}" /></div>
                </div>
                <div class="field">
                  <div class="row" style="justify-content:space-between">
                    <label for="f-lpw" style="font-size:12.5px;font-weight:600;color:var(--ink2)">Password</label>
                    <button class="ctrl-link" style="padding:0" data-go="34">Forgot password?</button>
                  </div>
                  <div class="inp">
                    <input id="f-lpw" type="${S.showLoginPass ? 'text' : 'password'}" autocomplete="current-password" value="${esc(S.loginPass)}" />
                    <button class="icon-btn" style="width:34px;height:34px" data-act="toggle-login-pw" aria-label="Show password"><span class="ms">${S.showLoginPass ? 'visibility_off' : 'visibility'}</span></button>
                  </div>
                </div>
                <button class="btn-p" data-act="do-login">Log in</button>
              </div>
              <div class="assure" style="justify-content:center"><span class="ms">lock</span><span>Saved summaries never store SSN or bank numbers.</span></div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 34 · Forgot Password · Input Email (Pre-Send) ===== */
      case '34':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Reset your password', '', 'data-go="33"', false)}
            <main class="body">
              <div class="card pad">
                <div>
                  <div class="t15" style="font-size:17px">Reset your password</div>
                  <div class="t12" style="margin-top:3px;line-height:1.45">Enter the email linked to your Credybara account. If eligible, we'll send a password reset link.</div>
                </div>
                <div class="field">
                  <label for="f-fem">Email</label>
                  <div class="inp ${S.forgotErr ? 'err' : ''}">
                    <span class="ms">mail</span>
                    <input id="f-fem" type="email" inputmode="email" autocomplete="email" placeholder="name@example.com" value="${esc(S.forgotEmail)}" />
                  </div>
                  ${S.forgotErr ? `<div class="emsg"><span class="ms">error</span><span>${esc(S.forgotErr)}</span></div>` : ''}
                </div>
                <button class="btn-p" data-act="send-reset-mail">Send reset email</button>
                <button class="btn-x mute" data-go="33">Back to log in</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 35 · Forgot Password · Email Sent (Aligned to Web: Back to log in + Try another email) ===== */
      case '35':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Check your inbox', '', 'data-go="34"', false)}
            <main class="state-page">
              <div class="state-hero">
                <img src="assets/state-4-resetmail.png" alt="" />
                <h2>Check your inbox</h2>
                <p>If eligible, a password reset email has been sent to <b style="color:var(--ink)">${esc(S.forgotEmail || S.email)}</b>. Open the link to choose a new password.</p>
              </div>
              <div class="state-actions">
                <button class="btn-p" data-go="33">Back to log in</button>
                <button class="btn-t" data-act="try-other-reset-email">Try another email</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 36 · Reset Password · Choose a New Password (App Link /reset-password?token=...) ===== */
      case '36':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Choose a new password', '', 'data-go="33"', false)}
            <main class="body">
              <div class="card pad">
                <div>
                  <div class="t15" style="font-size:17px">Choose a new password</div>
                  <div class="t12" style="margin-top:3px">Updating password for <b style="color:var(--ink)">${esc(S.forgotEmail || S.email)}</b></div>
                </div>
                <div class="field">
                  <label for="f-npw">New password</label>
                  <div class="inp">
                    <input id="f-npw" type="${S.showResetPass ? 'text' : 'password'}" autocomplete="new-password" value="${esc(S.resetPass)}" />
                    <button class="icon-btn" style="width:34px;height:34px" data-act="toggle-reset-pw" aria-label="Show password"><span class="ms">${S.showResetPass ? 'visibility_off' : 'visibility'}</span></button>
                  </div>
                </div>
                <div class="field">
                  <label for="f-ncpw">Confirm password</label>
                  <div class="inp">
                    <input id="f-ncpw" type="${S.showResetPass ? 'text' : 'password'}" autocomplete="new-password" value="${esc(S.resetConfirm)}" />
                  </div>
                  <div class="help">At least 12 characters. Avoid common passwords and your email.</div>
                </div>
                ${S.resetErr ? `<div class="emsg"><span class="ms">error</span><span>${esc(S.resetErr)}</span></div>` : ''}
                <button class="btn-p" data-act="save-new-pw">Save new password</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 37 · Exit-Retention Modal ===== */
      case '37': {
        const bg = renderScreen(S.exitBg && S.exitBg !== '37' ? S.exitBg : '09');
        return `
          ${bg}
          <div class="scrim" data-act="stay-flow"></div>
          <div class="sheet">
            <div class="handle"></div>
            <div style="padding:18px 20px 18px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center">
              <img src="assets/credybara-mascot.png" alt="" style="width:62px;height:62px;object-fit:contain" />
              <div>
                <div style="font-family:Manrope,sans-serif;font-size:19px;font-weight:800;color:var(--ink);letter-spacing:-0.02em">Leave your ${fmt$(S.amount)} check?</div>
                <p style="margin:6px 0 0;font-size:13.5px;line-height:1.48;color:var(--ink2);max-width:300px">You're almost there — finishing takes under 2 minutes and checking options won't affect your credit score.</p>
              </div>
              <div style="width:100%;display:flex;flex-direction:column;gap:8px;margin-top:4px">
                <button class="btn-p" data-act="stay-flow">Keep going</button>
                <button class="btn-x mute" data-act="confirm-exit">Save draft & exit</button>
              </div>
            </div>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 38 · Error · Connection Timed Out ===== */
      case '38':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Connection timed out', '', 'data-go="17"', false)}
            <main class="state-page">
              <div class="state-hero">
                <img src="assets/state-2-connection.png" alt="" />
                <h2>Taking longer than expected</h2>
                <p>This is not a credit decision and your score was not affected. Check the status of this request — it will not be sent again.</p>
              </div>
              <div class="state-actions">
                <button class="btn-p" data-go="20">Check status</button>
                <button class="btn-t" data-go="05">Save draft & return home</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 39 · Error · Precheck No Match (Fixed: No Conflicting Partner CTA) ===== */
      case '39':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('No matching options', '', 'data-go="04"', false)}
            <main class="state-page">
              <div class="state-hero">
                <img src="assets/state-3-nomatch.png" alt="" />
                <h2>No matching options this time</h2>
                <p>The selected providers did not return an option for ${fmt$(S.amount)}. We will not send your request to other providers automatically.</p>
              </div>
              <div class="state-actions">
                <button class="btn-p" data-act="edit-reconsent" data-val="09">Change amount</button>
                <button class="btn-t" data-act="edit-reconsent" data-val="14">Edit details</button>
                <button class="btn-x mute" data-go="04">Start a new search</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 40 · Error · In-Flow Offer Expired (OFFER_EXPIRED -> Check again) ===== */
      case '40':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Terms expired', '', 'data-go="04"', false)}
            <main class="state-page">
              <div class="state-hero" style="padding-bottom:14px">
                <img src="assets/icon-refresh-compass.png" alt="" style="width:104px;height:104px" />
                <h2>These terms have expired</h2>
                <p>The provider's prequalified estimate is past its valid timestamp. Check again for current options — still a soft pull with zero score impact.</p>
                <div class="lcard dim" style="width:100%;margin-top:6px">
                  <div class="row">
                    <div class="tile" style="background:#B8B0A0">C</div>
                    <div class="grow">
                      <div class="name-row"><b class="t15">Cedar Lending</b><span class="badge neutral">Terms expired</span></div>
                      <div class="t12">Est. ${fmt$(cedar.pmt)}/mo · Window elapsed</div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="state-actions">
                <button class="btn-p" data-act="recheck-expired">Check again</button>
                <button class="btn-t" data-go="04">Start a new search</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 41 · Error · Form Validation ===== */
      case '41':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 5 of 6 · Fix details', 'data-go="13"')}
            ${progress(5)}
            <main class="chat">
              <div class="warn-note">
                <span class="ms">error</span>
                <span>Check the highlighted fields before continuing.</span>
              </div>
              <div class="card pad">
                <div class="field">
                  <label>Date of birth</label>
                  <div class="inp err"><input type="text" value="04/18/2011" /></div>
                  <div class="emsg"><span class="ms">error</span><span>You must be 18 or older to apply.</span></div>
                </div>
                <div class="field">
                  <label>Mobile phone</label>
                  <div class="inp err"><input type="tel" value="(012) 555-0142" /></div>
                  <div class="emsg"><span class="ms">error</span><span>Area codes don't start with 0 or 1.</span></div>
                </div>
                <div class="field">
                  <label>Street address</label>
                  <div class="inp err"><input type="text" value="Congress Ave" /></div>
                  <div class="emsg"><span class="ms">error</span><span>Enter a street address with a number.</span></div>
                </div>
                <button class="btn-p" data-go="14">Fix & continue</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 42 · Soft-Check, Rates & Advertiser Disclosure Sheet ===== */
      case '42': {
        const bg = renderScreen(S.discBg && S.discBg !== '42' ? S.discBg : '04');
        const isAdv = S.discMode === 'advertiser';
        return `
          ${bg}
          <div class="scrim" data-act="close-disc"></div>
          <div class="sheet" style="max-height:85%">
            <div class="handle"></div>
            <div style="padding:14px 20px 18px;overflow-y:auto;display:flex;flex-direction:column;gap:13px">
              <div class="row">
                <img src="assets/how-soft-shield.png" alt="" style="width:36px;height:36px;object-fit:contain" />
                <div class="grow">
                  <div class="t15" style="font-size:17.5px;font-family:Manrope,sans-serif;font-weight:800">${isAdv ? 'Advertiser disclosure' : 'Rates, examples & soft check'}</div>
                  <div class="t12" style="margin-top:2px">${isAdv ? 'How Credybara is compensated' : 'Marketplace disclosures · Zero score impact'}</div>
                </div>
                <button class="icon-btn" data-act="close-disc" aria-label="Close"><span class="ms">close</span></button>
              </div>
              <div class="seg">
                <button class="${!isAdv ? 'on' : ''}" data-act="set-disc-mode" data-val="rates">Rates & example</button>
                <button class="${isAdv ? 'on' : ''}" data-act="set-disc-mode" data-val="advertiser">Advertiser disclosure</button>
              </div>
              ${!isAdv ? `
              <div class="fact-ledger">
                <div class="fact-row">
                  <div class="fact-k">0 pts<small>Soft pull</small></div>
                  <div class="fact-v">
                    <b>Soft credit inquiry only</b>
                    <p>Checking prequalified options on Credybara never lowers your credit score.</p>
                  </div>
                </div>
                <div class="fact-row">
                  <div class="fact-k">$0 fee<small>Marketplace</small></div>
                  <div class="fact-v">
                    <b>Free to compare · Not a lender</b>
                    <p>Direct US lenders set final APR, origination fees, and repayment schedules.</p>
                  </div>
                </div>
                <div class="fact-row">
                  <div class="fact-k">5.99%–<br />35.99%<small>61d – 60 mos</small></div>
                  <div class="fact-v">
                    <b>Representative APR example</b>
                    <p>$2,000 over 24 mos at 19.9% APR ($0 fee) = $101.69/mo ($2,440.56 total; $440.56 interest).</p>
                  </div>
                </div>
              </div>` : `
              <div class="legal-doc">
                <section>
                  <h3>Provider relationships</h3>
                  <p>Credybara is free for you to use. We may receive compensation from providers in our network when we refer a request. We do not show every loan available in the market.</p>
                </section>
                <section>
                  <h3>Availability & ranking</h3>
                  <p>Compensation can affect which options appear and their order. “Top pick” uses total cost, monthly payment, payoff speed, and credit fit, and does not guarantee approval or the lowest rate.</p>
                </section>
              </div>`}
              <button class="btn-p" data-act="close-disc">Got it</button>
            </div>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 43 · Saved Comparison Details (Strict Backend PII Redaction) ===== */
      case '43':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Saved comparison', '', `data-go="${S.prevBg || '06'}"`)}
            <main class="body">
              <div class="card pad14">
                <div class="row">
                  <div class="grow">
                    <div class="t15">${fmt$(S.amount)} · ${esc(S.purpose)}</div>
                    <div class="t12">Saved summary · Available until Dec 22</div>
                  </div>
                  <span class="badge ok">6d left</span>
                </div>
              </div>
              <div class="sec-h"><span>Saved products</span><small>2 options</small></div>
              <div class="lcard">
                <div class="row">
                  <div class="tile" style="background:var(--cedar)">C</div>
                  <div class="grow">
                    <div class="name-row"><b class="t15">Cedar Lending</b><span class="badge ok">Lowest fixed cost</span></div>
                    <div class="t12">18.90% APR · No prepayment penalty</div>
                  </div>
                </div>
                <div class="mwell">
                  <div><small>Est. monthly</small><b>${fmt$(cedar.pmt)}/mo</b></div>
                  <div><small>Term</small><b>24 mos</b></div>
                  <div><small>Total</small><b>${fmt$(cedar.total)}</b></div>
                </div>
                <button class="btn-p" style="height:44px;font-size:14.5px" data-act="open-lender" data-val="Cedar Lending">Continue to Cedar Lending <span class="ms">open_in_new</span></button>
              </div>
              <div class="lcard">
                <div class="row">
                  <div class="tile" style="background:var(--lone)">L</div>
                  <div class="grow">
                    <div class="name-row"><b class="t15">LoneStar Direct (TX)</b><span class="badge neutral">Direct TX</span></div>
                    <div class="t12">Rate & schedule confirmed on lender site</div>
                  </div>
                </div>
                <button class="btn-t" style="height:44px;font-size:14.5px" data-act="open-lender" data-val="LoneStar Direct (TX)">Continue to LoneStar <span class="ms">open_in_new</span></button>
              </div>
              <div class="sec-h"><span>Privacy redaction</span></div>
              <div class="well">
                <div class="row"><span class="t12 grow">Loan amount & goal</span><b class="t12" style="color:var(--ink)">${fmt$(S.amount)} · ${esc(S.purpose)}</b></div>
                <div class="divi"></div>
                <div class="row"><span class="t12 grow">Omitted from saved summary</span><b class="t12" style="color:var(--green)">Name, phone, SSN & bank #</b></div>
              </div>
              <button class="btn-t" data-go="04">Start a new loan check</button>
            </main>
            ${gestureBar()}
          </div>`;

      default:
        return renderScreen('04');
    }
  }

  function render() {
    if (!app) return;
    app.innerHTML = renderScreen(S.s);
    bindInputs();
    scheduleAuto();
  }

  function scheduleAuto() {
    if (S.s === '01' && !S.dirJump) {
      splashT = setTimeout(() => go(S.appTermsAccepted ? '04' : '02'), 1350);
    }
    if (S.s === '20' && !S.dirJump) {
      requestAnimationFrame(() => {
        const fill = $('#poll-fill');
        if (fill) fill.style.width = '88%';
      });
      pollT = setTimeout(() => resolvePoll(), 2100);
    }
    if (S.s === '23' && !S.dirJump && !S.countdownCancelled) {
      delivT = setInterval(() => {
        if (S.countdownCancelled) { clearInterval(delivT); return; }
        S.countdown -= 1;
        const pill = $('#deliv-pill .nl span:last-child');
        const btn = app.querySelector('.lcard .btn-p');
        if (S.countdown <= 0) {
          clearInterval(delivT);
          S.lenderSite = 'Cedar Lending';
          go('24');
        } else {
          if (pill) pill.textContent = `Opening Cedar Lending in ${S.countdown}s…`;
          if (btn) btn.innerHTML = `Continue (${S.countdown}s) <span class="ms">open_in_new</span>`;
        }
      }, 1000);
    }
    if (S.s === '25' && !S.dirJump && !S.partnerCancelled) {
      partnerT = setInterval(() => {
        if (S.partnerCancelled) { clearInterval(partnerT); return; }
        S.partnerCountdown -= 1;
        const pill = $('#partner-pill .nl span:last-child');
        if (S.partnerCountdown <= 0) {
          clearInterval(partnerT);
          S.lenderSite = 'NovaCredit Network';
          go('24');
        } else if (pill) {
          pill.textContent = `Opening NovaCredit Network in ${S.partnerCountdown}s…`;
        }
      }, 1000);
    }
    if (S.s === '31' && !S.dirJump) {
      otpT = setInterval(() => {
        S.otpSec -= 1;
        const el = $('#otp-timer');
        if (S.otpSec <= 0) {
          clearInterval(otpT);
          go('32');
        } else if (el) {
          el.textContent = `Resend in ${S.otpSec}s`;
        }
      }, 1000);
    }
  }

  function resolvePoll() {
    const map = { matched: '21', partner: '25', declined: '26', timeout: '38', nomatch: '39', expired: '40' };
    go(map[S.sim] || '21');
  }

  function bindInputs() {
    const range = $('#amt-range');
    if (range) {
      range.addEventListener('input', (e) => {
        S.amount = Number(e.target.value);
        const pct = Math.round(((S.amount - 500) / (35000 - 500)) * 100);
        range.style.setProperty('--p', pct + '%');
        const valEl = $('#amt-val');
        if (valEl) valEl.textContent = fmt$(S.amount);
        const cta = app.querySelector('[data-go="10"]');
        if (cta) cta.textContent = `Continue with ${fmt$(S.amount)}`;
        app.querySelectorAll('[data-act="amt-set"]').forEach((b) => {
          b.classList.toggle('sel', Number(b.dataset.val) === S.amount);
        });
      });
    }

    const emailIn = $('#f-email');
    if (emailIn) {
      emailIn.addEventListener('input', (e) => {
        S.emailInput = e.target.value;
        S.emailErr = '';
        const typo = getEmailTypo(S.emailInput);
        const field = emailIn.closest('.field');
        const oldTypo = field.querySelector('.typo-pill');
        if (oldTypo) oldTypo.remove();
        const oldErr = field.querySelector('.emsg');
        if (oldErr) oldErr.remove();
        emailIn.closest('.inp').classList.remove('err');
        if (typo) {
          const btn = document.createElement('button');
          btn.className = 'typo-pill';
          btn.dataset.act = 'fix-email';
          btn.dataset.val = typo;
          btn.innerHTML = `<span>Did you mean <b>${esc(typo)}</b>?</span><span class="fix-tag">Fix</span>`;
          field.appendChild(btn);
        }
      });
    }

    const bindVal = (sel, key) => {
      const el = $(sel);
      if (el) el.addEventListener('input', (e) => { S[key] = e.target.value; });
    };
    bindVal('#f-fn', 'firstName');
    bindVal('#f-ln', 'lastName');
    bindVal('#f-st', 'street');
    bindVal('#f-st2', 'street2');
    bindVal('#f-city', 'city');
    bindVal('#f-run', 'regUsername');
    bindVal('#f-rem', 'regEmail');
    bindVal('#f-rpw', 'regPass');
    bindVal('#f-rcpw', 'regConfirm');
    bindVal('#f-lid', 'loginId');
    bindVal('#f-lpw', 'loginPass');
    bindVal('#f-fem', 'forgotEmail');
    bindVal('#f-npw', 'resetPass');
    bindVal('#f-ncpw', 'resetConfirm');

    const dobEl = $('#f-dob');
    if (dobEl) {
      dobEl.addEventListener('input', (e) => {
        S.dob = formatDateDigits(e.target.value);
        dobEl.value = S.dob;
      });
    }

    const phoneEl = $('#f-phone');
    if (phoneEl) {
      phoneEl.addEventListener('input', (e) => {
        S.phone = formatPhoneDigits(e.target.value);
        phoneEl.value = S.phone;
      });
    }

    const zipEl = $('#f-zip');
    if (zipEl) {
      zipEl.addEventListener('input', (e) => {
        S.zip = e.target.value.replace(/\D/g, '').slice(0, 5);
        zipEl.value = S.zip;
        if (S.zip.length === 5) {
          const matches = ZIP_MAP[S.zip] || [];
          S.zipPlaces = matches;
          if (matches.length === 1) {
            S.city = matches[0].city;
            S.state = matches[0].state;
            S.zipMsg = '';
            render();
            const z2 = $('#f-zip');
            if (z2) { z2.focus(); z2.setSelectionRange(S.zip.length, S.zip.length); }
          } else if (matches.length > 1) {
            S.zipMsg = '';
            render();
            const z2 = $('#f-zip');
            if (z2) { z2.focus(); z2.setSelectionRange(S.zip.length, S.zip.length); }
          } else {
            S.zipMsg = 'ZIP not found. Enter your city and choose your state.';
            render();
            const z2 = $('#f-zip');
            if (z2) { z2.focus(); z2.setSelectionRange(S.zip.length, S.zip.length); }
          }
        } else if (S.zipPlaces.length || S.zipMsg) {
          S.zipPlaces = [];
          S.zipMsg = '';
          render();
          const z2 = $('#f-zip');
          if (z2) { z2.focus(); z2.setSelectionRange(S.zip.length, S.zip.length); }
        }
      });
    }

    const empEl = $('#f-emp');
    if (empEl) {
      empEl.addEventListener('input', (e) => {
        S.employer = e.target.value;
        const btn = $('#btn-self-emp');
        if (btn) {
          const on = S.employer.trim().toLowerCase() === 'self-employed';
          btn.classList.toggle('sel', on);
          btn.innerHTML = `${on ? '<span class="ms">check</span>' : ''}Self-employed`;
        }
      });
    }

    const incEl = $('#f-inc');
    if (incEl) {
      incEl.addEventListener('input', (e) => {
        S.income = formatIncomeDigits(e.target.value);
        incEl.value = S.income;
        const n = parseIncomeNum(S.income);
        const ann = $('#inc-annual');
        if (ann) ann.textContent = `USD per month, before tax.${n > 0 ? ` About ${fmt$(n * 12)} a year.` : ''}`;
        const warn = $('#inc-warn');
        if (warn) warn.style.display = n > 40000 ? 'flex' : 'none';
      });
    }

    const ssnEl = $('#f-ssn');
    if (ssnEl) {
      ssnEl.addEventListener('focus', () => {
        if (!S.showSsn) ssnEl.value = formatSsn(S.ssn, true);
      });
      ssnEl.addEventListener('blur', () => {
        ssnEl.value = formatSsn(S.ssn, S.showSsn);
      });
      ssnEl.addEventListener('input', (e) => {
        const digits = e.target.value.replace(/\D/g, '').slice(0, 9);
        S.ssn = digits;
        ssnEl.value = formatSsn(digits, true);
      });
    }

    const idnEl = $('#f-idn');
    if (idnEl) {
      idnEl.addEventListener('input', (e) => {
        S.txIdNum = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20);
        idnEl.value = S.txIdNum;
      });
    }

    const syncTxSendBtn = () => {
      const btn = app.querySelector('.dock [data-go="23"]');
      if (!btn) return;
      const d = S.txRouting.replace(/\D/g, '');
      const abaInvalid = d.length === 9 && !isValidRouting(d);
      const acctMismatch = !!S.txAcctConfirm && S.txAcctConfirm !== S.txAcctNum;
      const loneExcl = S.txDirectDeposit === 'No' || S.txBankMonths === 'Less than 3 months' || S.txJobMonths === 'Less than 3 months';
      const anyEligible = S.resPicked.includes('cedar') || !loneExcl;
      btn.disabled = !anyEligible || abaInvalid || acctMismatch;
    };

    const abaEl = $('#f-aba');
    if (abaEl) {
      abaEl.addEventListener('input', (e) => {
        S.txRouting = e.target.value.replace(/\D/g, '').slice(0, 9);
        abaEl.value = S.txRouting;
        const valid = S.txRouting.length === 9 && isValidRouting(S.txRouting);
        const invalid = S.txRouting.length === 9 && !valid;
        const wrap = $('#aba-wrap');
        if (wrap) wrap.classList.toggle('err', invalid);
        const ok = $('#aba-ok');
        if (ok) ok.style.display = valid ? 'block' : 'none';
        const err = $('#aba-err');
        if (err) err.style.display = invalid ? 'flex' : 'none';
        const icon = $('#aba-icon');
        if (valid && !icon && wrap) {
          const sp = document.createElement('span');
          sp.className = 'ms ok'; sp.id = 'aba-icon'; sp.textContent = 'check_circle';
          wrap.appendChild(sp);
        } else if (!valid && icon) {
          icon.remove();
        }
        syncTxSendBtn();
      });
    }

    const acnEl = $('#f-acn');
    if (acnEl) {
      acnEl.addEventListener('focus', () => { if (!S.showAcct) acnEl.value = S.txAcctNum; });
      acnEl.addEventListener('blur', () => { acnEl.value = maskAcct(S.txAcctNum, S.showAcct); });
      acnEl.addEventListener('input', (e) => {
        S.txAcctNum = e.target.value.replace(/\D/g, '').slice(0, 17);
        acnEl.value = S.txAcctNum;
        const mismatch = !!S.txAcctConfirm && S.txAcctConfirm !== S.txAcctNum;
        $('#acn2-wrap')?.classList.toggle('err', mismatch);
        const err = $('#acn2-err');
        if (err) err.style.display = mismatch ? 'flex' : 'none';
        syncTxSendBtn();
      });
    }

    const acn2El = $('#f-acn2');
    if (acn2El) {
      acn2El.addEventListener('focus', () => { if (!S.showAcctConfirm) acn2El.value = S.txAcctConfirm; });
      acn2El.addEventListener('blur', () => { acn2El.value = maskAcct(S.txAcctConfirm, S.showAcctConfirm); });
      acn2El.addEventListener('input', (e) => {
        S.txAcctConfirm = e.target.value.replace(/\D/g, '').slice(0, 17);
        acn2El.value = S.txAcctConfirm;
        const mismatch = !!S.txAcctConfirm && S.txAcctConfirm !== S.txAcctNum;
        $('#acn2-wrap')?.classList.toggle('err', mismatch);
        const err = $('#acn2-err');
        if (err) err.style.display = mismatch ? 'flex' : 'none';
        syncTxSendBtn();
      });
    }

    const payDateEl = $('#f-paydate');
    if (payDateEl) {
      payDateEl.addEventListener('input', (e) => {
        S.txPayday = formatDateDigits(e.target.value);
        payDateEl.value = S.txPayday;
        app.querySelectorAll('[data-act="set-payday"]').forEach((b) => {
          b.classList.toggle('sel', b.dataset.val === S.txPayday);
        });
      });
    }

    const otpEl = $('#f-otp');
    if (otpEl) {
      otpEl.addEventListener('input', (e) => {
        S.otp = e.target.value.replace(/\D/g, '').slice(0, 6);
        e.target.value = S.otp;
        const boxes = app.querySelectorAll('.otp .box');
        boxes.forEach((b, i) => {
          b.textContent = S.otp[i] || '';
          b.classList.toggle('on', i === S.otp.length);
        });
      });
    }
  }

  /* ---------- Event Delegation ---------- */
  app?.addEventListener('click', (e) => {
    const actEl = e.target.closest('[data-act]');
    if (actEl) {
      const a = actEl.dataset.act;
      const v = actEl.dataset.val;
      switch (a) {
        case 'accept-app-terms':
          S.appTermsAccepted = true;
          return go('04');
        case 'decline-app-terms':
          return toast('Please accept the Terms & Privacy Policy to use Credybara');
        case 'open-legal':
          S.legalTab = v === 'terms' ? 'terms' : 'privacy';
          return go('03');
        case 'set-legal-tab':
          S.legalTab = v;
          return render();
        case 'close-legal':
          return go(S.legalBg || '04');
        case 'open-guide': return go('08');
        case 'close-guide': return go(S.guideBg || '04');
        case 'open-disc': return go('42');
        case 'set-disc-mode':
          S.discMode = v;
          return render();
        case 'close-disc': return go(S.discBg || '04');
        case 'open-policy':
          S.policyDoc = v || 'fcra';
          return go('19');
        case 'switch-policy':
          S.policyDoc = v || 'fcra';
          return render();
        case 'try-exit': return go('37');
        case 'stay-flow': return go(S.exitBg || '09');
        case 'confirm-exit':
          toast('Draft saved on this phone');
          return go('05');
        case 'tab-home': return go(S.signedIn && S.hasSavedRecords ? '06' : '04');
        case 'tab-account': return go(!S.signedIn ? '27' : S.hasSavedRecords ? '28' : '29');
        case 'pick-purpose':
          S.purpose = v;
          S.amount = Number(actEl.dataset.def) || 3000;
          S.hasSavedSsn = false;
          S.consent = false;
          return go('09');
        case 'resume-draft':
          S.purpose = 'Emergency cash';
          S.amount = 1200;
          return go('15');
        case 'edit-reconsent':
          S.consent = false;
          S.hasSavedSsn = true;
          return go(v || '14');
        case 'clear-saved-ssn':
          S.hasSavedSsn = false;
          S.ssn = '';
          S.showSsn = true;
          return go('17');
        case 'recheck-expired':
          S.consent = false;
          S.hasSavedSsn = true;
          return go('18');
        case 'amt-step': {
          const next = Math.min(35000, Math.max(500, S.amount + Number(actEl.dataset.delta)));
          S.amount = next;
          return render();
        }
        case 'amt-set':
          S.amount = Number(v);
          return render();
        case 'pick-prio':
          S.priority = v;
          render();
          clearTimeout(navT);
          navT = setTimeout(() => go('11'), 180);
          return;
        case 'pick-credit':
          S.credit = v;
          render();
          clearTimeout(navT);
          navT = setTimeout(() => go('12'), 180);
          return;
        case 'fix-email':
          S.emailInput = v;
          S.emailErr = '';
          toast('Email updated to ' + v);
          return render();
        case 'submit-email':
          if (!isValidEmail(S.emailInput)) {
            S.emailErr = 'Enter a valid email, like name@example.com.';
            return render();
          }
          S.email = S.emailInput.trim();
          S.emailErr = '';
          return go('13');
        case 'toggle-lender': {
          const i = S.picked.indexOf(v);
          if (i >= 0) S.picked.splice(i, 1);
          else S.picked.push(v);
          return render();
        }
        case 'cycle-sort':
          S.sortIdx = (S.sortIdx + 1) % SORT_OPTIONS.length;
          toast('Sorted by ' + SORT_OPTIONS[S.sortIdx]);
          return render();
        case 'toggle-all-lenders':
          S.picked = S.picked.length === 3 ? [] : ['cedar', 'bright', 'lonestar'];
          return render();
        case 'set-mil':
          S.military = v;
          return render();
        case 'pick-zip-place':
          S.city = actEl.dataset.city || S.city;
          S.state = actEl.dataset.state || S.state;
          S.zipMsg = '';
          return render();
        case 'cycle-res-state': {
          const idx = US_STATES.findIndex((st) => st.code === S.state);
          S.state = US_STATES[(idx + 1) % US_STATES.length].code;
          return render();
        }
        case 'set-self-emp':
          S.employer = 'Self-employed';
          return render();
        case 'set-freq': {
          S.payFreq = v;
          const sug = PAYDAY_BY_FREQ[v];
          if (sug && sug[0]) S.txPayday = sug[0].date;
          return render();
        }
        case 'toggle-ssn':
          S.showSsn = !S.showSsn;
          return render();
        case 'toggle-consent':
          S.consent = !S.consent;
          S.dirJump = false;
          return render();
        case 'run-prequal':
          return go('20');
        case 'resolve-poll':
          return resolvePoll();
        case 'toggle-res': {
          const i = S.resPicked.indexOf(v);
          if (i >= 0) S.resPicked.splice(i, 1);
          else S.resPicked.push(v);
          return render();
        }
        case 'toggle-all-res':
          S.resPicked = S.resPicked.length === 2 ? [] : ['cedar', 'lonestar'];
          return render();
        case 'continue-results':
          return go(S.resPicked.includes('lonestar') ? '22' : '23');
        case 'set-idtype':
          S.txIdType = v;
          if (v === 'U.S. passport' && S.state) S.txState = S.state;
          return render();
        case 'cycle-tx-state': {
          const idx = US_STATES.findIndex((st) => st.code === S.txState);
          S.txState = US_STATES[(idx + 1) % US_STATES.length].code;
          return render();
        }
        case 'set-acct-type':
          S.txAcctType = v;
          return render();
        case 'toggle-acct':
          S.showAcct = !S.showAcct;
          return render();
        case 'toggle-acct-confirm':
          S.showAcctConfirm = !S.showAcctConfirm;
          return render();
        case 'set-bank-mo':
          S.txBankMonths = v;
          return render();
        case 'set-dd':
          S.txDirectDeposit = v;
          return render();
        case 'set-payday':
          S.txPayday = v;
          return render();
        case 'set-job-mo':
          S.txJobMonths = v;
          return render();
        case 'cancel-deliv-auto':
          S.countdownCancelled = true;
          clearInterval(delivT);
          return render();
        case 'cancel-partner-auto':
          S.partnerCancelled = true;
          clearInterval(partnerT);
          return render();
        case 'open-lender':
          S.countdownCancelled = true;
          S.partnerCancelled = true;
          S.lenderSite = v;
          return go('24');
        case 'finish-sign':
          S.signedIn = true;
          S.hasSavedRecords = true;
          toast('Opened ' + S.lenderSite + ' agreement');
          return go('06');
        case 'toast-cct':
          return toast('Chrome Custom Tab · Secure lender session');
        case 'retry-1500':
          S.amount = 1500;
          S.consent = false;
          return go('09');
        case 'nfcc':
          return toast('Opening nfcc.org (nonprofit counseling)');
        case 'toggle-dns':
          S.doNotSell = !S.doNotSell;
          toast(S.doNotSell ? 'Saved: only aggregate analytics collected' : 'Analytics preference updated');
          return render();
        case 'mail-support':
          return toast('Email support@credybara.com for help or account deletion');
        case 'sign-out':
          S.signedIn = false;
          toast('Logged out');
          return go('27');
        case 'toggle-reg-pw':
          S.showRegPass = !S.showRegPass;
          return render();
        case 'toggle-reg-agree':
          S.regAgree = !S.regAgree;
          return render();
        case 'toggle-reg-mkt':
          S.regMarketing = !S.regMarketing;
          return render();
        case 'send-reg-code': {
          const u = (S.regUsername || '').trim();
          if (!u || !/^[A-Za-z0-9._-]+$/.test(u)) {
            S.regErr = 'Enter a valid username (letters, numbers, . _ - only).';
            return render();
          }
          if (!isValidEmail(S.regEmail)) {
            S.regErr = 'Enter a valid email address.';
            return render();
          }
          const pwErr = validatePassword12(S.regPass, S.regEmail, u);
          if (pwErr) { S.regErr = pwErr; return render(); }
          if (S.regPass !== S.regConfirm) {
            S.regErr = 'Passwords do not match.';
            return render();
          }
          S.regErr = '';
          return go('31');
        }
        case 'verify-otp':
          S.signedIn = true;
          S.email = S.regEmail;
          toast('Account verified · Results saved for up to 7 days');
          return go(S.hasSavedRecords ? '28' : '29');
        case 'resend-code':
          toast('New 6-digit code sent');
          return go('31');
        case 'toggle-login-pw':
          S.showLoginPass = !S.showLoginPass;
          return render();
        case 'do-login':
          S.signedIn = true;
          toast('Signed in as ' + (S.loginId || S.email));
          return go('28');
        case 'send-reset-mail':
          if (!isValidEmail(S.forgotEmail)) {
            S.forgotErr = 'Enter a valid email address.';
            return render();
          }
          S.forgotErr = '';
          return go('35');
        case 'try-other-reset-email':
          S.forgotEmail = '';
          S.forgotErr = '';
          return go('34');
        case 'toggle-reset-pw':
          S.showResetPass = !S.showResetPass;
          return render();
        case 'save-new-pw': {
          const pwErr = validatePassword12(S.resetPass, S.forgotEmail || S.email, S.regUsername);
          if (pwErr) { S.resetErr = pwErr; return render(); }
          if (S.resetPass !== S.resetConfirm) {
            S.resetErr = 'Passwords do not match.';
            return render();
          }
          S.resetErr = '';
          toast('Password reset. Log in with your new password.');
          return go('33');
        }
      }
    }

    const goEl = e.target.closest('[data-go]');
    if (goEl) go(goEl.dataset.go);
  });

  /* ---------- Sidebar & Mobile Directory Sheet ---------- */
  function buildDirHtml() {
    const simHtml = `
      <h2>Step 6 预审结果模拟</h2>
      <div class="sim">
        ${[
          ['matched', '2 家预审通过'],
          ['partner', '合作贷超兜底'],
          ['declined', '全拒自救'],
          ['timeout', '连接超时'],
          ['nomatch', '无匹配调额'],
          ['expired', '报价过期重查'],
        ].map(([k, l]) => `<button data-sim="${k}" class="${S.sim === k ? 'on' : ''}">${l}</button>`).join('')}
      </div>`;

    return simHtml + GROUPS.map((g) => `
      <h2>${g.name}</h2>
      ${g.items.map(([id, name]) => `
        <button class="dir-item ${S.s === id ? 'on' : ''}" data-dir="${id}">
          <b>${id}</b><span>${name}</span>
        </button>`).join('')}`).join('');
  }

  function syncDirs() {
    const html = buildDirHtml();
    const side = $('#side-dir');
    const sheet = $('#sheet-dir');
    if (side) side.innerHTML = html;
    if (sheet) sheet.innerHTML = html;
  }

  function handleDirClick(e) {
    const simBtn = e.target.closest('[data-sim]');
    if (simBtn) {
      S.sim = simBtn.dataset.sim;
      syncDirs();
      toast('Step 6 结果已切换：' + simBtn.textContent);
      return;
    }
    const dirBtn = e.target.closest('[data-dir]');
    if (dirBtn) {
      $('#dir-sheet')?.classList.remove('open');
      go(dirBtn.dataset.dir, { dirJump: true });
    }
  }

  $('#side-dir')?.addEventListener('click', handleDirClick);
  $('#sheet-dir')?.addEventListener('click', handleDirClick);
  $('#dir-fab')?.addEventListener('click', () => $('#dir-sheet')?.classList.add('open'));
  $('#dir-sheet .close')?.addEventListener('click', () => $('#dir-sheet')?.classList.remove('open'));
  $('#dir-sheet')?.addEventListener('click', (e) => {
    if (e.target.id === 'dir-sheet') e.target.classList.remove('open');
  });
  $('#reset')?.addEventListener('click', () => {
    clearTimers();
    S = DEFAULT_STATE();
    go('01');
  });

  /* ---------- Responsive Mobile / Desktop Fit ---------- */
  function fit() {
    const isMob = window.innerWidth <= 560;
    document.body.classList.toggle('mobile', isMob);
    const phone = $('#phone');
    if (!phone || !app) return;
    if (isMob) {
      phone.style.transform = '';
      app.style.width = '100%';
      app.style.height = '100%';
    } else {
      const s = Math.min(1, (window.innerHeight - 40) / 844, (window.innerWidth - 400) / 390);
      phone.style.transform = `scale(${Math.max(0.62, s).toFixed(3)})`;
      app.style.width = '390px';
      app.style.height = '844px';
    }
  }

  if (!window.CREDYBARA_OVERVIEW_MODE) {
    window.addEventListener('resize', fit);
    window.addEventListener('hashchange', () => {
      const m = location.hash.match(/s=(\d{2})/);
      if (m && m[1] !== S.s) go(m[1], { noHash: true, dirJump: true });
    });
  }

  function applyAssetPrefix(html) {
    const pref = window.CREDYBARA_ASSET_PREFIX || '';
    return pref ? html.replace(/src="assets\//g, 'src="' + pref + 'assets/') : html;
  }

  if (window.CREDYBARA_OVERVIEW_MODE) {
    window.CredybaraV4 = {
      GROUPS,
      renderScreenForOverview(id) {
        S = DEFAULT_STATE();
        S.s = id;
        S.dirJump = true;
        S.legalBg = '02';
        S.guideBg = '04';
        S.discBg = '04';
        S.exitBg = '09';
        S.prevBg = '06';
        S.policyBg = '17';
        return applyAssetPrefix(renderScreen(id));
      },
    };
    return;
  }

  fit();
  const initM = location.hash.match(/s=(\d{2})/);
  if (initM) go(initM[1], { noHash: true, dirJump: true });
  else {
    render();
    syncDirs();
  }
})();
