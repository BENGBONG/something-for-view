/* Credybara Android App V4 · Launch Edition (Zero AI · 100% Web Flow Parity) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const app = $('#app');
  const toastEl = $('#toast');
  let toastT = null, pollT = null, delivT = null, otpT = null, splashT = null, navT = null;

  const PURPOSES = [
    { id: 'cards', label: 'Pay off cards', range: '$2k – $25k', img: 'assets/spot-cards.png', def: 3000 },
    { id: 'cash', label: 'Emergency cash', range: '$500 – $5k', img: 'assets/spot-cash.png', def: 1500 },
    { id: 'home', label: 'Home & auto fix', range: '$1k – $15k', img: 'assets/spot-home.png', def: 5000 },
    { id: 'bills', label: 'Everyday bills', range: '$300 – $3k', img: 'assets/spot-bills.png', def: 1200 },
  ];

  const MORE_PURPOSES = [
    { id: 'medical', label: 'Medical', def: 2000 },
    { id: 'purchase', label: 'Major purchase', def: 4000 },
    { id: 'moving', label: 'Moving', def: 2500 },
    { id: 'wedding', label: 'Wedding', def: 5000 },
    { id: 'other', label: 'Other', def: 2000 },
  ];

  const PRIORITIES = [
    { id: 'lowest_total', label: 'Lowest total cost', desc: 'Pay less interest and fees overall', img: 'assets/prio-1-total.png' },
    { id: 'lowest_monthly', label: 'Lowest monthly payment', desc: 'Keep each monthly bill smaller', img: 'assets/prio-2-monthly.png' },
    { id: 'pay_faster', label: 'Pay off faster', desc: 'Shorter loan term to clear debt sooner', img: 'assets/prio-3-fast.png' },
    { id: 'flexible', label: 'Flexible credit', desc: 'Broader score eligibility across lenders', img: 'assets/prio-4-flex.png' },
  ];

  const CREDITS = [
    { id: 'excellent', label: 'Excellent', desc: '720 or above' },
    { id: 'good', label: 'Good', desc: '660 – 719' },
    { id: 'fair', label: 'Fair', desc: '580 – 659' },
    { id: 'poor', label: 'Needs work', desc: 'Below 580' },
    { id: 'unsure', label: 'Not sure', desc: 'You can still compare options' },
  ];

  const PAY_FREQS = ['Weekly', 'Every 2 weeks', 'Twice a month', 'Monthly'];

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
    '78701': ['Austin', 'TX'],
    '75201': ['Dallas', 'TX'],
    '77002': ['Houston', 'TX'],
    '78205': ['San Antonio', 'TX'],
    '90001': ['Los Angeles', 'CA'],
    '10001': ['New York', 'NY'],
    '33101': ['Miami', 'FL'],
    '60601': ['Chicago', 'IL'],
  };

  const GROUPS = [
    {
      name: '1 · 启动与首页四态',
      items: [
        ['01', '启动页 · 持盾徽章'],
        ['02', '首页 · 新用户探索'],
        ['03', '首页 · 草稿续填'],
        ['04', '首页 · 报价生效'],
        ['05', '首页 · 报价已过期'],
        ['06', '流程指南 · How it works'],
      ],
    },
    {
      name: '2 · 核心比价流程（Step 1–4）',
      items: [
        ['07', 'Step 1 · 选金额'],
        ['08', 'Step 2 · 还款偏好（点选即走）'],
        ['09', 'Step 3 · 自评信用（点选即走）'],
        ['10', 'Step 3b · 接收比价副本邮箱'],
        ['11', 'Step 4 · 示例比价与多选'],
      ],
    },
    {
      name: '3 · 三段式资料与授权（Step 5）',
      items: [
        ['12', 'Step 5 (1/3) · 基本信息'],
        ['13', 'Step 5 (2/3) · 手机与住址'],
        ['14', 'Step 5 (3/3) · 收入信息'],
        ['15', 'Step 5 · 核对与 SSN 软查询授权'],
        ['16', '协议弹窗 · FCRA 与 E-Sign'],
      ],
    },
    {
      name: '4 · 预审、德州补件与兜底（Step 6）',
      items: [
        ['17', 'Step 6 · 预审轮询等待'],
        ['18', 'Step 6 · 预审结果多选'],
        ['19', 'Step 6 · 德州直连补充资料'],
        ['20', 'Step 6 · 投递结果与 5s 跳转'],
        ['21', '机构承接 · Chrome Custom Tab'],
        ['22', '兜底 A · 合作贷超推荐'],
        ['23', '兜底 B · 全拒无贷超自救'],
      ],
    },
    {
      name: '5 · 账户与生物识别',
      items: [
        ['24', '账户 · 未登录访客'],
        ['25', '账户 · 已登录'],
        ['26', '注册 · 发送验证码前'],
        ['27', '注册 · 验证码倒计时（42s）'],
        ['28', '注册 · 重发验证码（无框）'],
        ['29', '开启指纹与面容'],
        ['30', '登录 · BiometricPrompt'],
        ['31', '找回密码 · 邮件已发送'],
      ],
    },
    {
      name: '6 · 异常、披露抽屉与历史明细',
      items: [
        ['32', '异常 · 连接超时'],
        ['33', '异常 · 预审无匹配'],
        ['34', '异常 · 表单校验报错'],
        ['35', '弹窗 · 软查询 0 扣分披露'],
        ['36', '历史比价详情 · Saved Offers'],
      ],
    },
  ];

  const DEFAULT_STATE = () => ({
    s: '01',
    guideBg: '02',
    discBg: '02',
    prevBg: '04',
    purpose: 'Pay off cards',
    amount: 3000,
    priority: 'Lowest total cost',
    credit: 'Fair',
    emailInput: 'alex.rivera@gmial.com',
    email: 'alex.rivera@gmail.com',
    emailErr: '',
    picked: ['cedar', 'lonestar'],
    resPicked: ['cedar', 'lonestar'],
    firstName: 'Alex',
    lastName: 'Rivera',
    dob: '04/18/1991',
    military: 'No',
    phone: '(512) 555-0142',
    street: '408 Congress Ave',
    street2: 'Apt 4B',
    zip: '78701',
    city: 'Austin',
    state: 'TX',
    employer: 'Travis County Health',
    income: '4,500',
    payFreq: 'Every 2 weeks',
    ssn: '384196742',
    showSsn: false,
    consent: true,
    txIdType: "Driver's license",
    txIdNum: '38491027',
    txState: 'TX',
    txAcctType: 'Checking',
    txRouting: '111000025',
    txAcctNum: '8820194829',
    showAcct: false,
    txBankMonths: '24',
    txDirectDeposit: 'Yes',
    txPayday: 'Fri, Dec 19',
    txJobMonths: '30',
    sim: 'matched',
    lenderSite: 'Cedar Lending',
    countdown: 5,
    countdownPaused: false,
    signedIn: false,
    bioOn: true,
    pushOn: true,
    remindOn: true,
    regEmail: 'alex.rivera@gmail.com',
    regPass: '••••••••••',
    regAgree: true,
    otp: '482916',
    otpSec: 42,
    bioSheetOpen: true,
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
    const last4 = d.slice(-4);
    return `••• – •• – ${last4 || '••••'}`;
  }

  function clearTimers() {
    clearTimeout(pollT);
    clearTimeout(splashT);
    clearTimeout(navT);
    clearInterval(delivT);
    clearInterval(otpT);
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 2300);
  }

  function go(id, opts = {}) {
    clearTimers();
    if (id === '06' && S.s !== '06') S.guideBg = S.s;
    if (id === '35' && S.s !== '35') S.discBg = S.s;
    if (id === '36' && ['04', '05', '25'].includes(S.s)) S.prevBg = S.s;
    if (id === '20') { S.countdown = 5; S.countdownPaused = false; }
    if (id === '27') { S.otpSec = 42; }
    if (id === '30') { S.bioSheetOpen = true; }
    if (id === '10' && !opts.keepEmail && !S.emailInput) {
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
      <button class="score-guard" data-act="open-disc" aria-label="No credit impact disclosures">
        <img src="assets/v3-score-gauge.png" alt="" />
        <span>No credit impact</span>
      </button>
    </header>`;

  const flowBar = (title, sub, backTo, showHelp = true) => `
    <header class="flowbar">
      <button class="icon-btn" data-go="${backTo}" aria-label="Back"><span class="ms">arrow_back</span></button>
      <div class="flow-title">
        ${sub ? `<div class="avatar s32"><img src="assets/credybara-mascot.png" alt="Bara" /></div>` : ''}
        <div class="t ${sub ? '' : 'plain'}">
          <b>${esc(title)}</b>
          ${sub ? `<small>${esc(sub)}</small>` : ''}
        </div>
      </div>
      ${showHelp
        ? `<button class="icon-btn sub" data-act="open-guide" aria-label="How it works"><span class="ms">help</span></button>`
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

  const userMsg = (text, changeTo) => `
    <div class="umsg">
      ${changeTo ? `<button class="chg" data-go="${changeTo}">Change</button>` : ''}
      <div class="ububble">${esc(text)}</div>
    </div>`;

  const legalFooter = () => `
    <p class="legal">
      61 days – 60 mos · 5.99% – 35.99% APR · <a href="javascript:void(0)" data-act="open-disc">Disclosures ›</a><br />
      Representative example: $3,000 over 24 mos at 18.90% APR ($120 fee) = $146/mo ($3,504 total). Credybara is a US loan marketplace, not a lender.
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

  /* ---------- Screen Renderers ---------- */
  function renderScreen(id) {
    const cedar = calcLoan(S.amount, 18.9, 24);
    const bright = calcLoan(S.amount, 24.99, 24);

    switch (id) {
      /* ===== 01 · Splash ===== */
      case '01':
        return `
          <div class="scr splash" data-go="02">
            ${statusBar()}
            <div class="splash-center">
              <img class="splash-crest" src="assets/v3-splash-crest.png" alt="Credybara" />
              <div class="splash-word">Credybara</div>
              <div class="splash-sub">Direct US personal loan marketplace<br />Compare real options at your own pace</div>
            </div>
            <div class="splash-foot">
              <div class="splash-loader"><i></i></div>
              <div class="splash-badge">
                <img src="assets/v3-score-gauge.png" alt="" />
                <span>Soft check only · $500–$35,000</span>
              </div>
            </div>
            ${gestureBar()}
          </div>`;

      /* ===== 02 · Home · New User ===== */
      case '02':
        return `
          <div class="scr">
            ${statusBar()}
            ${homeAppBar()}
            <main class="chat home">
              ${baraMsg(`Hi, I'm Bara. Compare direct US lenders in 2 minutes.<span class="sub-q">What do you need a loan for?</span>`, { label: true })}
              <div class="tray">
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
                  <div class="mlab">More purposes</div>
                  <div class="more-tags">
                    ${MORE_PURPOSES.map((m) => `
                      <button class="more-tag" data-act="pick-purpose" data-val="${esc(m.label)}" data-def="${m.def}">${esc(m.label)}</button>`).join('')}
                  </div>
                </div>
              </div>
              <div class="pillars">
                <span>$500 – $35,000</span><i></i><span>Direct US lenders</span><i></i><span>Free to compare</span>
              </div>
              <button class="how-card" data-act="open-guide">
                <span class="gh"><b>How it works</b><span>Guide <span class="ms">chevron_right</span></span></span>
                <span class="how-cols">
                  <span class="how-st"><span class="art"><img src="assets/how-1-plan.png" alt="" /></span><small>Set plan</small></span>
                  <span class="how-sep">›</span>
                  <span class="how-st"><span class="art"><img src="assets/how-2-compare.png" alt="" /></span><small>Compare APR</small></span>
                  <span class="how-sep">›</span>
                  <span class="how-st"><span class="art"><img src="assets/how-3-direct.png" alt="" /></span><small>Sign direct</small></span>
                </span>
              </button>
              ${legalFooter()}
            </main>
            ${bottomNav('home')}
          </div>`;

      /* ===== 03 · Home · Resume Draft ===== */
      case '03':
        return `
          <div class="scr">
            ${statusBar()}
            ${homeAppBar()}
            <main class="chat home">
              ${baraMsg(`Welcome back. Pick up right where you left off — your draft is saved on this Android phone.`, { label: true })}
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
                <button class="btn-p" data-act="resume-draft">Continue $1,200 request <span class="ms">arrow_forward</span></button>
              </div>
              <button class="btn-x mute" data-go="02">Start a new loan check instead</button>
              ${legalFooter()}
            </main>
            ${bottomNav('home')}
          </div>`;

      /* ===== 04 · Home · Offers Live ===== */
      case '04':
        return `
          <div class="scr">
            ${statusBar()}
            ${homeAppBar()}
            <main class="chat home">
              ${baraMsg(`2 direct lenders accepted your ${fmt$(S.amount)} request. Valid for 6 more days — finish directly on the lender's site.`, { label: true })}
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
                <button class="list-row" data-go="36">
                  <span class="art-tile"><img src="assets/icon-ledger-dossier.png" alt="" /></span>
                  <span class="grow"><b>Comparison breakdown</b><small>Full terms, APR & submitted summary</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-go="02">
                  <span class="art-tile"><img src="assets/icon-refresh-compass.png" alt="" /></span>
                  <span class="grow"><b>Start a new loan check</b><small>Try a different amount or goal</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
              </div>
              ${legalFooter()}
            </main>
            ${bottomNav('home')}
          </div>`;

      /* ===== 05 · Home · Offers Expired ===== */
      case '05':
        return `
          <div class="scr">
            ${statusBar()}
            ${homeAppBar()}
            <main class="chat home">
              ${baraMsg(`Welcome back, Alex. Your Nov 28 estimates have expired — re-checking takes 1 tap and still won't hurt your credit.`, { label: true })}
              <div class="card pad">
                <div class="row">
                  <div class="grow">
                    <div class="t15">$3,000 · Pay off cards</div>
                    <div class="t12">2 prequalified options · Expired Dec 5</div>
                  </div>
                  <span class="badge neutral">Expired</span>
                </div>
                <div class="t12" style="line-height:1.45">Lender rates update weekly and expired quotes are never renewed automatically.</div>
                <button class="btn-p" data-go="11">Check current $3,000 options <span class="ms">arrow_forward</span></button>
                <button class="btn-x" data-go="02">Or change loan amount & goal</button>
              </div>
              <div class="sec-h"><span>Past activity</span><small>Saved 7+ days</small></div>
              <div class="list-group">
                <button class="list-row" data-go="36">
                  <span class="art-tile"><img src="assets/spot-cards.png" alt="" /></span>
                  <span class="grow"><b>$3,000 · Pay off cards</b><small>Nov 28 · Cedar Lending, LoneStar (TX)</small></span>
                  <span class="stat-dot">Expired</span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-go="36">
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

      /* ===== 06 · FlowGuide Sheet ("How it works") ===== */
      case '06': {
        const bg = renderScreen(S.guideBg && S.guideBg !== '06' ? S.guideBg : '02');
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

      /* ===== 07 · Step 1 · Amount ===== */
      case '07': {
        const pct = Math.round(((S.amount - 500) / (35000 - 500)) * 100);
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 1 of 6 · Amount', '02')}
            ${progress(1)}
            <main class="chat">
              ${userMsg(S.purpose, '02')}
              ${baraMsg(`Got it — ${esc(S.purpose.toLowerCase())}. How much would you like to borrow?`)}
              <div class="ans">
                <div class="card pad">
                  <div class="row">
                    <span class="t13 grow">Loan amount</span>
                    <span class="t12">$500 – $35,000</span>
                  </div>
                  <div class="stepper">
                    <button class="step-btn" data-act="amt-step" data-delta="-500" aria-label="Decrease amount"><span class="ms">remove</span></button>
                    <div class="amt"><b id="amt-val">${fmt$(S.amount)}</b></div>
                    <button class="step-btn" data-act="amt-step" data-delta="500" aria-label="Increase amount"><span class="ms">add</span></button>
                  </div>
                  <div class="range-wrap">
                    <input id="amt-range" type="range" min="500" max="35000" step="500" value="${S.amount}" style="--p:${pct}%" />
                    <div class="range-scale"><span>$500</span><span>$35,000</span></div>
                  </div>
                  <div class="chips-f">
                    ${[1000, 3000, 5000, 10000].map((v) => `
                      <button class="chip ${S.amount === v ? 'sel' : ''}" data-act="amt-set" data-val="${v}">${fmt$(v)}</button>`).join('')}
                  </div>
                  <button class="btn-p" data-go="08">Continue with ${fmt$(S.amount)} <span class="ms">arrow_forward</span></button>
                </div>
                <div class="assure"><span class="ms">verified_user</span><span>You can adjust your amount anytime before submitting.</span></div>
              </div>
            </main>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 08 · Step 2 · Priority (Tap-to-Advance) ===== */
      case '08':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 2 of 6 · Priority', '07')}
            ${progress(2)}
            <main class="chat">
              ${userMsg(`${S.purpose} · ${fmt$(S.amount)}`, '07')}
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

      /* ===== 09 · Step 3 · Credit (Tap-to-Advance) ===== */
      case '09':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 3 of 6 · Credit', '08')}
            ${progress(3)}
            <main class="chat">
              ${userMsg(S.priority, '08')}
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

      /* ===== 10 · Step 3b · EmailCard (Web Parity + Typo Suggestion) ===== */
      case '10': {
        const typo = getEmailTypo(S.emailInput);
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 3 of 6 · Comparison copy', '09')}
            ${progress(3)}
            <main class="chat">
              ${userMsg(`${S.credit} credit`, '09')}
              ${baraMsg(`Where should we email a private copy of your ${fmt$(S.amount)} comparison?`)}
              <div class="ans">
                <div class="card pad">
                  <div class="field">
                    <label for="f-email">Email address</label>
                    <div class="inp ${S.emailErr ? 'err' : ''}">
                      <span class="ms">mail</span>
                      <input id="f-email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" value="${esc(S.emailInput)}" />
                    </div>
                    ${typo ? `
                      <button class="typo-pill" data-act="fix-email" data-val="${esc(typo)}">
                        <span class="ms" style="font-size:16px">check_circle</span>
                        <span>Did you mean <u>${esc(typo)}</u>? Tap to fix</span>
                      </button>` : ''}
                    ${S.emailErr ? `<div class="emsg"><span class="ms">error</span><span>${esc(S.emailErr)}</span></div>` : ''}
                  </div>
                  <button class="btn-p" data-act="submit-email">Show my comparison <span class="ms">arrow_forward</span></button>
                </div>
                <div class="assure"><span class="ms">lock</span><span>So you never lose your spot · Unsubscribe anytime.</span></div>
              </div>
            </main>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 11 · Step 4 · ComparisonCard ===== */
      case '11': {
        const hasCedar = S.picked.includes('cedar');
        const hasBright = S.picked.includes('bright');
        const hasLone = S.picked.includes('lonestar');
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 4 of 6 · Examples', '10')}
            ${progress(4)}
            <main class="chat">
              <div class="receipt-bar">
                <span class="l"><span class="ms">check_circle</span><span>Copy sent to ${esc(S.email)}</span></span>
                <button class="link" style="font-size:12px" data-go="10">Edit</button>
              </div>
              ${baraMsg(`Compare 3 illustrative examples for ${fmt$(S.amount)}. Check the lenders you'd like to explore.`)}
              <div class="ans">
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

                <div class="t12" style="padding:2px 2px 0">Also available to check (exact terms after review)</div>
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

                <button class="btn-p" ${S.picked.length ? '' : 'disabled'} data-go="12">
                  Check real options (${S.picked.length}) <span class="ms">arrow_forward</span>
                </button>
                <div class="foot">Illustrative examples only — not an offer. Checking real options uses a soft credit pull with zero score impact.</div>
              </div>
            </main>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 12 · Step 5 (1/3) · About You ===== */
      case '12':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 5 of 6 · About you', '11')}
            ${progress(5)}
            <main class="chat">
              ${baraMsg(`Next, a few quick details for your ${S.picked.length || 2} chosen lenders — starting with who you are.`)}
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
                  <div class="help">Must be 18 or older to apply for a US personal loan.</div>
                </div>
                <div class="field">
                  <label>Active military duty or dependent?</label>
                  <div class="seg">
                    <button class="${S.military === 'No' ? 'on' : ''}" data-act="set-mil" data-val="No">No</button>
                    <button class="${S.military === 'Yes' ? 'on' : ''}" data-act="set-mil" data-val="Yes">Yes</button>
                  </div>
                  <div class="help">Required by federal law under the Military Lending Act (MLA).</div>
                </div>
                <button class="btn-p" data-go="13">Continue to phone & home <span class="ms">arrow_forward</span></button>
              </div>
              <div class="assure"><span class="ms">lock</span><span>Encrypted with 256-bit TLS · Never sold to spam lists.</span></div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 13 · Step 5 (2/3) · Phone & Home ===== */
      case '13':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 5 of 6 · Phone & home', '12')}
            ${progress(5)}
            <main class="chat">
              <div class="rcard">
                <span class="ico-soft mint"><span class="ms">check</span></span>
                <span class="grow"><b>1/3 · About you</b><small>${esc(S.firstName)} ${esc(S.lastName)} · DOB ${esc(S.dob)} · Non-military</small></span>
                <button class="edit-pill" data-go="12">Edit</button>
              </div>
              <div class="card pad">
                <div class="row">
                  <b class="t15 grow">Phone & home address</b>
                  <span class="step-pill">2 of 3</span>
                </div>
                <div class="field">
                  <label for="f-phone">Mobile phone</label>
                  <div class="inp"><input id="f-phone" type="tel" inputmode="tel" autocomplete="tel" value="${esc(S.phone)}" /></div>
                </div>
                <div class="field">
                  <label for="f-st">Street address</label>
                  <div class="inp"><input id="f-st" type="text" autocomplete="street-address" value="${esc(S.street)}" /></div>
                </div>
                <div class="field">
                  <label for="f-st2">Apt, suite, or unit (optional)</label>
                  <div class="inp"><input id="f-st2" type="text" value="${esc(S.street2)}" placeholder="Apt 4B" /></div>
                </div>
                <div class="row">
                  <div class="field" style="flex:0.85">
                    <label for="f-zip">ZIP code</label>
                    <div class="inp"><input id="f-zip" type="text" inputmode="numeric" maxlength="5" value="${esc(S.zip)}" /></div>
                  </div>
                  <div class="field" style="flex:1.15">
                    <label>City, State (auto-filled)</label>
                    <div class="inp ro"><input id="f-cs" type="text" readonly value="${esc(S.city)}, ${esc(S.state)}" /></div>
                  </div>
                </div>
                <div class="help">By continuing, you consent to receive service calls or texts from Credybara and your chosen lenders regarding this request. Message & data rates may apply.</div>
                <button class="btn-p" data-go="14">Continue to income <span class="ms">arrow_forward</span></button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 14 · Step 5 (3/3) · Income ===== */
      case '14':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 5 of 6 · Income', '13')}
            ${progress(5)}
            <main class="chat">
              <div class="rcard">
                <span class="ico-soft mint"><span class="ms">check</span></span>
                <span class="grow"><b>1/3 · About you</b><small>${esc(S.firstName)} ${esc(S.lastName)} · DOB ${esc(S.dob)}</small></span>
                <button class="edit-pill" data-go="12">Edit</button>
              </div>
              <div class="rcard">
                <span class="ico-soft mint"><span class="ms">check</span></span>
                <span class="grow"><b>2/3 · Phone & home</b><small>${esc(S.phone)} · ${esc(S.city)}, ${esc(S.state)} ${esc(S.zip)}</small></span>
                <button class="edit-pill" data-go="13">Edit</button>
              </div>
              <div class="card pad">
                <div class="row">
                  <b class="t15 grow">Employment & income</b>
                  <span class="step-pill">3 of 3</span>
                </div>
                <div class="field">
                  <label for="f-emp">Employer or income source</label>
                  <div class="inp"><input id="f-emp" type="text" value="${esc(S.employer)}" /></div>
                </div>
                <div class="field">
                  <label for="f-inc">Monthly income before taxes</label>
                  <div class="inp">
                    <span style="font-weight:700;color:var(--ink2)">$</span>
                    <input id="f-inc" type="text" inputmode="numeric" value="${esc(S.income)}" />
                    <span class="t12">/ mo</span>
                  </div>
                </div>
                <div class="field">
                  <label>How often are you paid?</label>
                  <div class="chips-grid2">
                    ${PAY_FREQS.map((fq) => `
                      <button class="chip ${S.payFreq === fq ? 'sel' : ''}" data-act="set-freq" data-val="${esc(fq)}">${esc(fq)}</button>`).join('')}
                  </div>
                </div>
                <button class="btn-p" data-go="15">Review & authorize <span class="ms">arrow_forward</span></button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 15 · Step 5 · Review & SSN Soft Check Consent ===== */
      case '15':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 5 of 6 · Soft check', '14')}
            ${progress(5)}
            <main class="chat">
              ${baraMsg(`Almost done. Review your saved info and authorize a soft check — your credit score won't be affected.`)}
              <div class="tray">
                <div class="rcard">
                  <span class="grow"><b>About you</b><small>${esc(S.firstName)} ${esc(S.lastName)} · DOB ${esc(S.dob)} · ${S.military === 'No' ? 'Non-military' : 'Military'}</small></span>
                  <button class="edit-pill" data-go="12">Edit</button>
                </div>
                <div class="rcard">
                  <span class="grow"><b>Phone & home</b><small>${esc(S.phone)} · ${esc(S.city)}, ${esc(S.state)} ${esc(S.zip)}</small></span>
                  <button class="edit-pill" data-go="13">Edit</button>
                </div>
                <div class="rcard">
                  <span class="grow"><b>Income</b><small>$${esc(S.income)}/mo · ${esc(S.payFreq)} · ${esc(S.employer)}</small></span>
                  <button class="edit-pill" data-go="14">Edit</button>
                </div>
              </div>
              <div class="card pad">
                <div class="row">
                  <b class="t14 grow">Social Security number</b>
                  <span class="badge ok"><span class="ms" style="font-size:13px">lock</span> 256-bit TLS</span>
                </div>
                <div class="field">
                  <div class="inp">
                    <input id="f-ssn" type="text" inputmode="numeric" value="${esc(formatSsn(S.ssn, S.showSsn))}" />
                    <button class="icon-btn" style="width:36px;height:36px" data-act="toggle-ssn" aria-label="Toggle SSN visibility">
                      <span class="ms">${S.showSsn ? 'visibility_off' : 'visibility'}</span>
                    </button>
                  </div>
                  <div class="help">Soft check only · Never stored in saved comparison summaries.</div>
                </div>
                <button class="consent" data-act="toggle-consent">
                  <span class="check ${S.consent ? 'on' : ''}"><span class="ms">check</span></span>
                  <span>I authorize soft credit inquiries with my ${S.picked.length || 2} chosen lenders and agree to the <b>FCRA & E-Sign Disclosures</b>.</span>
                </button>
                <button class="btn-x" style="height:28px;justify-content:flex-start" data-go="16">Read FCRA & E-Sign disclosures <span class="ms">chevron_right</span></button>
              </div>
            </main>
            <div class="dock solid">
              <button class="btn-p" ${S.consent ? '' : 'disabled'} data-act="run-prequal">Check available options <span class="ms">arrow_forward</span></button>
              ${gestureBar()}
            </div>
          </div>`;

      /* ===== 16 · FCRA & E-Sign Modal ===== */
      case '16':
        return `
          ${renderScreen('15')}
          <div class="scrim" data-go="15"></div>
          <div class="sheet" style="max-height:82%">
            <div class="handle"></div>
            <div style="padding:14px 18px 18px;overflow-y:auto;display:flex;flex-direction:column;gap:12px">
              <div class="row">
                <b class="t15 grow" style="font-size:17px">FCRA & E-Sign Disclosures</b>
                <button class="icon-btn" data-go="15" aria-label="Close"><span class="ms">close</span></button>
              </div>
              <div class="well">
                <b class="t14">1. Soft Credit Inquiry Authorization</b>
                <div class="t12" style="line-height:1.48">By checking the authorization box, you provide written instructions under the Fair Credit Reporting Act (FCRA) permitting your selected direct lenders to obtain a soft consumer report solely to evaluate prequalified loan options. This inquiry will not impact your credit score.</div>
              </div>
              <div class="well">
                <b class="t14">2. Electronic Communications (E-Sign)</b>
                <div class="t12" style="line-height:1.48">You consent to receive disclosures, notices, and comparison summaries electronically on this device and at ${esc(S.email)}.</div>
              </div>
              <div class="well">
                <b class="t14">3. Marketplace Role</b>
                <div class="t12" style="line-height:1.48">Credybara is an independent US personal loan marketplace and does not make credit decisions or issue loans. Final APR, fees, and repayment terms are presented on the lender's site before signing.</div>
              </div>
              <button class="btn-p" data-act="agree-fcra">Agree & return to review</button>
            </div>
            ${gestureBar()}
          </div>`;

      /* ===== 17 · Step 6 · Polling Wait ===== */
      case '17':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 6 of 6 · Checking', '15', false)}
            ${progress(6)}
            <main class="body" style="justify-content:center">
              <div class="state">
                <img src="assets/state-1-checking.png" alt="" />
                <h2>Checking real options with ${S.picked.length || 2} lenders…</h2>
                <p>Using a soft credit check — your credit score stays completely intact. Usually takes under 15 seconds.</p>
                <div class="poll-bar"><i id="poll-fill" style="width:${S.dirJump ? '64%' : '28%'}"></i></div>
              </div>
              <div class="card pad14">
                <div class="row">
                  <div class="tile s28" style="background:var(--cedar)">C</div>
                  <span class="t14 grow">Cedar Lending</span>
                  <span class="badge ok">Ready</span>
                </div>
                <div class="divi"></div>
                <div class="row">
                  <div class="tile s28" style="background:var(--lone)">L</div>
                  <span class="t14 grow">LoneStar Direct (TX)</span>
                  <span class="badge warn"><span class="ms" style="font-size:13px">schedule</span> Reviewing…</span>
                </div>
              </div>
              <button class="btn-t" data-act="resolve-poll">Check request status now</button>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 18 · Step 6 · Prequalified Results ===== */
      case '18': {
        const pCedar = S.resPicked.includes('cedar');
        const pLone = S.resPicked.includes('lonestar');
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 6 of 6 · Results', '02')}
            ${progress(6)}
            <main class="chat">
              ${baraMsg(`Good news — 2 direct lenders prequalified your ${fmt$(S.amount)} request. Pick which options to continue with.`)}
              <div class="ans">
                <button class="lcard ${pCedar ? 'sel' : ''}" data-act="toggle-res" data-val="cedar">
                  <div class="row">
                    <div class="tile" style="background:var(--cedar)">C</div>
                    <div class="grow">
                      <div class="name-row"><b class="t15">Cedar Lending</b><span class="badge ok">Prequalified</span></div>
                      <div class="t12">Fixed rate · No prepayment penalty</div>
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
                      <div class="t12">4 quick Texas CAB items needed for final terms</div>
                    </div>
                    <span class="check ${pLone ? 'on' : ''}"><span class="ms">check</span></span>
                  </div>
                </button>

                <div class="lcard dim">
                  <div class="row">
                    <div class="tile" style="background:#B8B0A0">B</div>
                    <div class="grow">
                      <div class="name-row"><b class="t15">Brightpath Credit</b><span class="badge neutral">Not matched</span></div>
                      <div class="t12">Didn't match your amount & state criteria</div>
                    </div>
                  </div>
                </div>

                <button class="btn-p" ${S.resPicked.length ? '' : 'disabled'} data-act="continue-results">
                  Continue with ${S.resPicked.length} lender${S.resPicked.length === 1 ? '' : 's'} <span class="ms">arrow_forward</span>
                </button>
                <div class="assure"><span class="ms">verified_user</span><span>No obligation until you sign on the lender's site.</span></div>
              </div>
            </main>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 19 · Step 6 · Texas CAB Provider Details ===== */
      case '19':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 6 of 6 · TX details', '18')}
            ${progress(6)}
            <main class="chat">
              ${baraMsg(`LoneStar Direct (TX) needs 4 Texas CAB items to generate your final offer link.`)}
              <div class="card pad">
                <div class="row">
                  <div class="tile s28" style="background:var(--lone)">L</div>
                  <b class="t14 grow">1 · Photo ID</b>
                  <span class="badge neutral">TX required</span>
                </div>
                <div class="chips-grid2">
                  {ID_CHIPS}
                </div>
                <div class="row">
                  <div class="field" style="flex:1.2">
                    <label for="f-idn">ID number</label>
                    <div class="inp"><input id="f-idn" type="text" value="${esc(S.txIdNum)}" /></div>
                  </div>
                  <div class="field" style="flex:0.8">
                    <label for="f-ids">Issuing state</label>
                    <div class="inp">
                      <select id="f-ids">
                        <option value="TX" ${S.txState === 'TX' ? 'selected' : ''}>TX · Texas</option>
                        <option value="CA" ${S.txState === 'CA' ? 'selected' : ''}>CA · California</option>
                        <option value="FL" ${S.txState === 'FL' ? 'selected' : ''}>FL · Florida</option>
                      </select>
                      <span class="ms">arrow_drop_down</span>
                    </div>
                  </div>
                </div>
                <div class="divi"></div>
                <b class="t14">2 · Deposit account</b>
                <div class="seg">
                  <button class="${S.txAcctType === 'Checking' ? 'on' : ''}" data-act="set-acct-type" data-val="Checking">Checking</button>
                  <button class="${S.txAcctType === 'Savings' ? 'on' : ''}" data-act="set-acct-type" data-val="Savings">Savings</button>
                </div>
                <div class="field">
                  <label for="f-aba">ABA routing number (9 digits)</label>
                  <div class="inp">
                    <input id="f-aba" type="text" inputmode="numeric" maxlength="9" value="${esc(S.txRouting)}" />
                    <span class="ms ok">check_circle</span>
                  </div>
                  <div class="help" style="color:var(--green);font-weight:600">✓ Bank of America (TX) verified</div>
                </div>
                <div class="row">
                  <div class="field" style="flex:1.3">
                    <label for="f-acn">Account number</label>
                    <div class="inp">
                      <input id="f-acn" type="text" inputmode="numeric" value="${esc(S.showAcct ? S.txAcctNum : '•••• •••• ' + S.txAcctNum.slice(-4))}" />
                      <button class="icon-btn" style="width:34px;height:34px" data-act="toggle-acct"><span class="ms">${S.showAcct ? 'visibility_off' : 'visibility'}</span></button>
                    </div>
                  </div>
                  <div class="field" style="flex:0.7">
                    <label for="f-bm">Months</label>
                    <div class="inp"><input id="f-bm" type="text" inputmode="numeric" value="${esc(S.txBankMonths)}" /></div>
                  </div>
                </div>
                <div class="divi"></div>
                <b class="t14">3 · Payday & direct deposit</b>
                <div class="seg">
                  <button class="${S.txDirectDeposit === 'Yes' ? 'on' : ''}" data-act="set-dd" data-val="Yes">Direct deposit: Yes</button>
                  <button class="${S.txDirectDeposit === 'No' ? 'on' : ''}" data-act="set-dd" data-val="No">Paper check</button>
                </div>
                <div class="chips-f">
                  ${['Fri, Dec 19', 'Fri, Jan 2', 'Fri, Jan 16'].map((d) => `
                    <button class="chip ${S.txPayday === d ? 'sel' : ''}" data-act="set-payday" data-val="${esc(d)}">${esc(d)}</button>`).join('')}
                </div>
                <div class="divi"></div>
                <b class="t14">4 · Time at current job</b>
                <div class="field">
                  <label for="f-jm">Months with ${esc(S.employer)}</label>
                  <div class="inp"><input id="f-jm" type="text" inputmode="numeric" value="${esc(S.txJobMonths)}" /><span class="t12">months</span></div>
                </div>
              </div>
            </main>
            <div class="dock solid">
              <button class="btn-p" data-go="20">Send to selected lenders <span class="ms">arrow_forward</span></button>
              ${gestureBar()}
            </div>
          </div>`.replace('{ID_CHIPS}', ["Driver's license", 'Military ID', 'U.S. passport', 'Green card'].map((t) =>
            `<button class="chip ${S.txIdType === t ? 'sel' : ''}" data-act="set-idtype" data-val="${esc(t)}">${esc(t)}</button>`).join(''));

      /* ===== 20 · Step 6 · Delivery & Auto-Redirect ===== */
      case '20':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 6 of 6 · Accepted', '04', false)}
            ${progress(6)}
            <main class="body">
              <div class="state">
                <img src="assets/account-saved-vault.png" alt="" />
                <h2>2 lenders accepted your request</h2>
                <p>Finish directly on the lender's site to review final TILA disclosures and sign if the terms work for you.</p>
                <div class="pill-ok" id="deliv-pill">
                  <span class="ms">schedule</span>
                  <span>${S.countdownPaused ? 'Auto-redirect paused' : `Opening Cedar Lending in ${S.countdown}s…`}</span>
                </div>
              </div>
              <div class="card pad14">
                <div class="row">
                  <div class="tile s32" style="background:var(--cedar)">C</div>
                  <div class="grow">
                    <div class="t14">Cedar Lending</div>
                    <div class="t12">Est. ${fmt$(cedar.pmt)}/mo · 24 mos · 18.90% APR</div>
                  </div>
                  <span class="badge ok">Accepted</span>
                </div>
                <button class="btn-p" data-act="open-lender" data-val="Cedar Lending">Continue to Cedar Lending <span class="ms">open_in_new</span></button>
                <button class="btn-x mute" data-act="toggle-pause">${S.countdownPaused ? 'Resume countdown' : 'Pause auto-redirect'}</button>
                <div class="divi"></div>
                <div class="row">
                  <div class="tile s32" style="background:var(--lone)">L</div>
                  <div class="grow">
                    <div class="t14">LoneStar Direct (TX)</div>
                    <div class="t12">Final terms ready on lender site</div>
                  </div>
                  <button class="btn-o" data-act="open-lender" data-val="LoneStar Direct (TX)">Open <span class="ms">open_in_new</span></button>
                </div>
              </div>
              <div class="list-group">
                <div class="list-row">
                  <span class="l-ic g"><span class="ms">verified_user</span></span>
                  <span class="grow"><b>Save these 2 offers for 7 days</b><small>Re-open anytime without re-entering info</small></span>
                  <button class="btn-o" data-go="26">Save</button>
                </div>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 21 · Lender Chrome Custom Tab ===== */
      case '21':
        return `
          <div class="scr white">
            ${statusBar()}
            <header class="flowbar" style="background:#F3F4F6;border-bottom:1px solid #E5E7EB">
              <button class="icon-btn" data-go="04" aria-label="Close Custom Tab"><span class="ms">close</span></button>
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
              <button class="btn-t" data-go="04">Return to Credybara</button>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 22 · Fallback A · Partner Options ===== */
      case '22':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('More options', '', '02', false)}
            <main class="body">
              <div class="state">
                <img src="assets/state-3-nomatch.png" alt="" />
                <h2>Direct lenders didn't match this request</h2>
                <p>Your credit score wasn't affected. You can explore optional US partner networks below, or try a smaller amount.</p>
              </div>
              <div class="sec-h"><span>Partner networks</span><small>Advertiser disclosure</small></div>
              <div class="card pad14">
                <div class="row">
                  <div class="tile s32" style="background:var(--nova)">N</div>
                  <div class="grow">
                    <div class="t14">NovaCredit Network</div>
                    <div class="t12">Broader credit profiles · $500 – $10,000</div>
                  </div>
                  <button class="btn-o" data-act="open-lender" data-val="NovaCredit Network">Visit <span class="ms">open_in_new</span></button>
                </div>
                <div class="divi"></div>
                <div class="row">
                  <div class="tile s32" style="background:var(--bright)">S</div>
                  <div class="grow">
                    <div class="t14">Summit Direct Partners</div>
                    <div class="t12">Flexible installment terms · Soft check</div>
                  </div>
                  <button class="btn-o" data-act="open-lender" data-val="Summit Direct Partners">Visit <span class="ms">open_in_new</span></button>
                </div>
              </div>
              <button class="btn-p" data-act="retry-1500">Try a smaller amount ($1,500) <span class="ms">arrow_forward</span></button>
              <button class="btn-x mute" data-go="02">Back to home</button>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 23 · Fallback B · All Declined Self-Help ===== */
      case '23':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Next steps', '', '02', false)}
            <main class="body">
              <div class="state">
                <img src="assets/state-3-nomatch.png" alt="" />
                <h2>No matching offers right now</h2>
                <p>None of our direct lenders could match this request today. Your credit score was not affected.</p>
              </div>
              <div class="list-group">
                <button class="list-row" data-act="retry-1500">
                  <span class="l-ic g"><span class="ms">trending_down</span></span>
                  <span class="grow"><b>Try a smaller amount ($1,500)</b><small>Smaller loan requests match more lenders</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-go="14">
                  <span class="l-ic"><span class="ms">description</span></span>
                  <span class="grow"><b>Review your income & details</b><small>Include all verifiable household income</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-act="nfcc">
                  <span class="l-ic"><span class="ms">verified_user</span></span>
                  <span class="grow"><b>Free nonprofit credit help (NFCC)</b><small>Independent budgeting & debt guidance</small></span>
                  <span class="ms chev">open_in_new</span>
                </button>
              </div>
              <button class="btn-t" data-go="02">Back to home</button>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 24 · Account · Guest ===== */
      case '24':
        return `
          <div class="scr">
            ${statusBar()}
            <header class="appbar">
              <span class="page-title">Account</span>
              <span class="status-tag">Guest</span>
            </header>
            <main class="body">
              <div class="card pad" style="align-items:center;text-align:center">
                <img src="assets/account-saved-vault.png" alt="" style="width:92px;height:92px;object-fit:contain" />
                <div>
                  <div class="t15" style="font-size:17px">Save your options for 7 days</div>
                  <div class="t12" style="margin-top:4px;line-height:1.45">Re-open accepted lender links on any device. We never store your SSN, phone, or bank numbers in saved summaries.</div>
                </div>
                <div class="row" style="width:100%">
                  <button class="btn-p" style="flex:1;height:46px" data-go="26">Create account</button>
                  <button class="btn-t" style="flex:1;height:46px" data-go="30">Log in</button>
                </div>
              </div>
              <div class="sec-h"><span>Disclosures, privacy & support</span></div>
              <div class="list-group">
                <button class="list-row" data-act="open-disc">
                  <span class="l-ic"><span class="ms">percent</span></span>
                  <span class="grow"><b>Rates, APR & example</b><small>5.99% – 35.99% APR · 61 days – 60 mos</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-act="open-guide">
                  <span class="l-ic"><span class="ms">help</span></span>
                  <span class="grow"><b>How Credybara works</b><small>Step-by-step marketplace guide</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-go="16">
                  <span class="l-ic"><span class="ms">description</span></span>
                  <span class="grow"><b>FCRA, Terms & Privacy</b><small>Do Not Sell or Share My Info</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
              </div>
              <div class="t12" style="text-align:center;padding-bottom:6px">Credybara · Direct US Loan Marketplace · Android v1.0</div>
            </main>
            ${bottomNav('account')}
          </div>`;

      /* ===== 25 · Account · Signed In ===== */
      case '25':
        return `
          <div class="scr">
            ${statusBar()}
            <header class="appbar">
              <span class="page-title">Account</span>
              <button class="link" style="font-size:14px" data-act="sign-out">Sign out</button>
            </header>
            <main class="body">
              <div class="card pad14">
                <div class="row">
                  <div class="ico-soft mint"><span class="ms">verified</span></div>
                  <div class="grow">
                    <div class="t14">${esc(S.email)}</div>
                    <div class="t12">Saved summaries omit SSN & bank #</div>
                  </div>
                  <span class="badge ok">Verified</span>
                </div>
              </div>
              <div class="list-group">
                <button class="list-row" data-go="36">
                  <span class="art-tile"><img src="assets/icon-ledger-dossier.png" alt="" /></span>
                  <span class="grow"><b>$3,000 · Pay off cards</b><small>2 accepted offers · 6 days left</small></span>
                  <span class="stat-dot ok">Active</span>
                  <span class="ms chev">chevron_right</span>
                </button>
              </div>
              <div class="sec-h"><span>Security & alerts</span></div>
              <div class="list-group">
                <button class="list-row" data-act="toggle-bio">
                  <span class="l-ic"><span class="ms">fingerprint</span></span>
                  <span class="grow"><b>Biometric unlock</b><small>Android fingerprint or face unlock</small></span>
                  <span class="switch ${S.bioOn ? 'on' : ''}"></span>
                </button>
                <button class="list-row" data-act="toggle-push">
                  <span class="l-ic"><span class="ms">notifications</span></span>
                  <span class="grow"><b>7-day offer expiry alerts</b><small>Notify 24h before accepted offers expire</small></span>
                  <span class="switch ${S.pushOn ? 'on' : ''}"></span>
                </button>
                <button class="list-row" data-act="toggle-remind">
                  <span class="l-ic"><span class="ms">mail</span></span>
                  <span class="grow"><b>Comparison copy emails</b><small>Send draft link & lender summary</small></span>
                  <span class="switch ${S.remindOn ? 'on' : ''}"></span>
                </button>
              </div>
              <div class="sec-h"><span>Disclosures & support</span></div>
              <div class="list-group">
                <button class="list-row" data-act="open-disc">
                  <span class="l-ic"><span class="ms">percent</span></span>
                  <span class="grow"><b>Rates, APR & example</b><small>5.99% – 35.99% APR · Disclosures</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
                <button class="list-row" data-go="16">
                  <span class="l-ic"><span class="ms">privacy_tip</span></span>
                  <span class="grow"><b>Privacy & Do Not Sell</b><small>CCPA & state privacy opt-out</small></span>
                  <span class="ms chev">chevron_right</span>
                </button>
              </div>
            </main>
            ${bottomNav('account')}
          </div>`;

      /* ===== 26 · Sign Up · Pre-Send ===== */
      case '26':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Create account', '', '24', false)}
            <main class="body">
              <div class="seg">
                <button class="on">Create account</button>
                <button data-go="30">Log in</button>
              </div>
              <div class="card pad">
                <div>
                  <div class="t15" style="font-size:17px">Keep your options for 7 days</div>
                  <div class="t12" style="margin-top:3px">We'll send a 6-digit code to verify your email.</div>
                </div>
                <div class="field">
                  <label for="f-rem">Email address</label>
                  <div class="inp"><input id="f-rem" type="email" inputmode="email" value="${esc(S.regEmail)}" /></div>
                </div>
                <div class="field">
                  <label for="f-rpw">Password (8+ characters)</label>
                  <div class="inp"><input id="f-rpw" type="password" value="${esc(S.regPass)}" /></div>
                </div>
                <button class="consent" data-act="toggle-reg-agree">
                  <span class="check ${S.regAgree ? 'on' : ''}"><span class="ms">check</span></span>
                  <span>I agree to the Credybara Terms of Use and Privacy Notice.</span>
                </button>
                <button class="btn-p" ${S.regAgree ? '' : 'disabled'} data-go="27">Send 6-digit code <span class="ms">arrow_forward</span></button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 27 · Sign Up · OTP Countdown ===== */
      case '27':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Verify email', '', '26', false)}
            <main class="body">
              <div class="card pad">
                <div>
                  <div class="t15" style="font-size:17px">Enter 6-digit code</div>
                  <div class="t12" style="margin-top:3px">Sent to <b style="color:var(--ink)">${esc(S.regEmail)}</b></div>
                </div>
                <div class="otp">
                  ${[0,1,2,3,4,5].map((i) => `<div class="box ${i === S.otp.length ? 'on' : ''}">${esc(S.otp[i] || '')}</div>`).join('')}
                  <input id="f-otp" type="text" inputmode="numeric" maxlength="6" value="${esc(S.otp)}" aria-label="6-digit verification code" />
                </div>
                <div class="row">
                  <span class="t12 grow">Check inbox or spam folder</span>
                  <button class="t12" id="otp-timer" data-go="28" style="color:var(--ink3);font-weight:600">Resend in ${S.otpSec}s</button>
                </div>
                <button class="btn-p" data-act="verify-otp">Verify & create account <span class="ms">arrow_forward</span></button>
                <button class="btn-x mute" data-go="26">Change email address</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 28 · Sign Up · Resend Ready (Frameless Text Link) ===== */
      case '28':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Verify email', '', '26', false)}
            <main class="body">
              <div class="card pad">
                <div>
                  <div class="t15" style="font-size:17px">Enter 6-digit code</div>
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
                <button class="btn-p" data-act="verify-otp">Verify & create account <span class="ms">arrow_forward</span></button>
                <button class="btn-x mute" data-go="26">Change email address</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 29 · Enable Biometrics ===== */
      case '29':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Quick unlock', '', '25', false)}
            <main class="body" style="justify-content:center;align-items:center;text-align:center">
              <div class="bio-circle"><span class="ms">fingerprint</span></div>
              <div style="max-width:300px">
                <div class="page-title" style="font-size:21px;margin-bottom:6px">Unlock with fingerprint or face</div>
                <div class="t13" style="line-height:1.5">Use Android BiometricPrompt to open your saved 7-day offers faster. Credybara never sees your biometric data.</div>
              </div>
              <div style="width:100%;display:flex;flex-direction:column;gap:8px;margin-top:10px">
                <button class="btn-p" data-act="enable-bio">Enable fingerprint or face</button>
                <button class="btn-x mute" data-act="skip-bio">Skip for now</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 30 · Log In + Android BiometricPrompt ===== */
      case '30':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Log in', '', '24', false)}
            <main class="body">
              <div class="seg">
                <button data-go="26">Create account</button>
                <button class="on">Log in</button>
              </div>
              <div class="card pad">
                <div class="t15" style="font-size:17px">Welcome back</div>
                <div class="field">
                  <label for="f-lem">Email address</label>
                  <div class="inp"><input id="f-lem" type="email" value="${esc(S.email)}" /></div>
                </div>
                <div class="field">
                  <label for="f-lpw">Password</label>
                  <div class="inp">
                    <input id="f-lpw" type="password" value="••••••••••" />
                    <button class="act" data-go="31">Forgot?</button>
                  </div>
                </div>
                <button class="btn-p" data-act="do-login">Log in</button>
                <button class="btn-x" data-act="reopen-bio"><span class="ms">fingerprint</span> Sign in with fingerprint or face</button>
              </div>
            </main>
            ${gestureBar()}
            ${S.bioSheetOpen ? `
              <div class="scrim" data-act="close-bio"></div>
              <div class="sheet">
                <div class="handle"></div>
                <div style="padding:16px 22px 20px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center">
                  <div class="row" style="justify-content:center;gap:6px">
                    <img src="assets/credybara-mascot.png" alt="" style="width:20px;height:20px;object-fit:contain" />
                    <span class="t12" style="font-weight:600">Credybara · Android BiometricPrompt</span>
                  </div>
                  <b style="font-size:18px;font-family:Manrope,sans-serif">Sign in with fingerprint or face</b>
                  <span class="status-tag">${esc(S.email)}</span>
                  <div class="t12">Touch the sensor or look at your device to unlock saved 7-day offers</div>
                  <button class="bio-circle" style="background:var(--green);margin:4px 0" data-act="do-login" aria-label="Authenticate">
                    <span class="ms" style="color:#fff">fingerprint</span>
                  </button>
                  <span class="t12" style="color:var(--green);font-weight:600">Tap sensor to verify</span>
                  <div class="row" style="width:100%;margin-top:4px">
                    <button class="btn-x mute" style="flex:1" data-act="close-bio">Cancel</button>
                    <button class="btn-t" style="flex:1.4;height:42px;font-size:13.5px" data-act="close-bio">Use password</button>
                  </div>
                </div>
                ${gestureBar()}
              </div>` : ''}
          </div>`;

      /* ===== 31 · Forgot Password Sent ===== */
      case '31':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Reset password', '', '30', false)}
            <main class="body" style="justify-content:center">
              <div class="card pad" style="align-items:center;text-align:center">
                <div class="bio-circle"><span class="ms">mail</span></div>
                <div class="t15" style="font-size:18px">Check your inbox</div>
                <div class="t13" style="line-height:1.5">We sent a password reset link to <b style="color:var(--ink)">${esc(S.email)}</b>. The link expires in 30 minutes.</div>
                <button class="btn-p" data-act="open-mail">Open email app</button>
                <button class="btn-x mute" data-go="30">Back to log in</button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 32 · Error · Timeout ===== */
      case '32':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Connection timed out', '', '15', false)}
            <main class="body" style="justify-content:center">
              <div class="state">
                <img src="assets/state-2-connection.png" alt="" />
                <h2>Taking longer than expected</h2>
                <p>This is not a denial and your credit score was not affected. Your details are still saved safely on this phone.</p>
              </div>
              <button class="btn-p" data-go="17">Check request status again <span class="ms">refresh</span></button>
              <button class="btn-t" data-go="03">Save draft & return home</button>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 33 · Error · No Match ===== */
      case '33':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('No matches found', '', '02', false)}
            <main class="body" style="justify-content:center">
              <div class="state">
                <img src="assets/state-3-nomatch.png" alt="" />
                <h2>No prequalified matches for ${fmt$(S.amount)}</h2>
                <p>Lenders weigh loan amount, income, and state eligibility together. Adjusting your amount often opens new options.</p>
              </div>
              <button class="btn-p" data-act="retry-1500">Try $1,500 instead <span class="ms">arrow_forward</span></button>
              <button class="btn-t" data-go="22">Explore partner networks</button>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 34 · Error · Form Validation ===== */
      case '34':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Bara', 'Step 5 of 6 · Fix details', '11')}
            ${progress(5)}
            <main class="chat">
              <div class="warn-note">
                <span class="ms">error</span>
                <span>Please fix 3 highlighted fields before checking real options.</span>
              </div>
              <div class="card pad">
                <div class="field">
                  <label>Date of birth</label>
                  <div class="inp err"><input type="text" value="04/18/2011" /></div>
                  <div class="emsg"><span class="ms">error</span><span>You must be at least 18 years old to apply.</span></div>
                </div>
                <div class="field">
                  <label>Mobile phone</label>
                  <div class="inp err"><input type="tel" value="(012) 555-01" /></div>
                  <div class="emsg"><span class="ms">error</span><span>Enter a valid 10-digit US mobile number.</span></div>
                </div>
                <div class="field">
                  <label>Active military duty or dependent?</label>
                  <div class="seg" style="border:1.5px solid var(--err)">
                    <button data-go="12">No</button>
                    <button data-go="12">Yes</button>
                  </div>
                  <div class="emsg"><span class="ms">error</span><span>Please select Yes or No (required by MLA).</span></div>
                </div>
                <button class="btn-p" data-go="12">Fix & continue <span class="ms">arrow_forward</span></button>
              </div>
            </main>
            ${gestureBar()}
          </div>`;

      /* ===== 35 · Soft-Check & APR Disclosure Sheet ===== */
      case '35': {
        const bg = renderScreen(S.discBg && S.discBg !== '35' ? S.discBg : '02');
        return `
          ${bg}
          <div class="scrim" data-act="close-disc"></div>
          <div class="sheet" style="max-height:84%">
            <div class="handle"></div>
            <div style="padding:14px 20px 18px;overflow-y:auto;display:flex;flex-direction:column;gap:14px">
              <div class="row">
                <img src="assets/how-soft-shield.png" alt="" style="width:36px;height:36px;object-fit:contain" />
                <div class="grow">
                  <div class="t15" style="font-size:18px;font-family:Manrope,sans-serif;font-weight:800">Your credit score stays intact</div>
                  <div class="t12" style="margin-top:2px">Soft check & marketplace disclosures</div>
                </div>
                <button class="icon-btn" data-act="close-disc" aria-label="Close"><span class="ms">close</span></button>
              </div>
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
                    <p>$3,000 over 24 mos at 18.90% APR ($120 fee) = $146/mo ($3,504 total).</p>
                  </div>
                </div>
              </div>
              <button class="btn-p" data-act="close-disc">Got it</button>
            </div>
            ${gestureBar()}
          </div>`;
      }

      /* ===== 36 · Saved Comparison Details (Web PreviousComparison Parity) ===== */
      case '36':
        return `
          <div class="scr">
            ${statusBar()}
            ${flowBar('Saved comparison', '', S.prevBg || '04')}
            <main class="body">
              <div class="card pad14">
                <div class="row">
                  <div class="grow">
                    <div class="t15">${fmt$(S.amount)} · ${esc(S.purpose)}</div>
                    <div class="t12">Checked Dec 16 · Copy sent to ${esc(S.email)}</div>
                  </div>
                  <span class="badge ok">6d left</span>
                </div>
              </div>
              <div class="sec-h"><span>Accepted direct lenders</span><small>2 offers</small></div>
              <div class="lcard sel">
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
                    <div class="t12">Final APR & schedule shown on lender site</div>
                  </div>
                  <button class="btn-o" data-act="open-lender" data-val="LoneStar Direct (TX)">Open <span class="ms">open_in_new</span></button>
                </div>
              </div>
              <div class="sec-h"><span>Submitted request summary</span></div>
              <div class="well">
                <div class="row"><span class="t12 grow">Loan amount & goal</span><b class="t12" style="color:var(--ink)">${fmt$(S.amount)} · ${esc(S.purpose)}</b></div>
                <div class="divi"></div>
                <div class="row"><span class="t12 grow">Priority & credit</span><b class="t12" style="color:var(--ink)">${esc(S.priority)} · ${esc(S.credit)}</b></div>
                <div class="divi"></div>
                <div class="row"><span class="t12 grow">Privacy protection</span><b class="t12" style="color:var(--green)">SSN & bank # omitted</b></div>
              </div>
              <button class="btn-t" data-go="02">Start a new loan check</button>
            </main>
            ${gestureBar()}
          </div>`;

      default:
        return renderScreen('02');
    }
  }

  function render() {
    app.innerHTML = renderScreen(S.s);
    bindInputs();
    scheduleAuto();
  }

  function scheduleAuto() {
    if (S.s === '01' && !S.dirJump) {
      splashT = setTimeout(() => go('02'), 1350);
    }
    if (S.s === '17' && !S.dirJump) {
      requestAnimationFrame(() => {
        const fill = $('#poll-fill');
        if (fill) fill.style.width = '88%';
      });
      pollT = setTimeout(() => resolvePoll(), 2100);
    }
    if (S.s === '20' && !S.dirJump) {
      delivT = setInterval(() => {
        if (S.countdownPaused) return;
        S.countdown -= 1;
        const pill = $('#deliv-pill span:last-child');
        if (S.countdown <= 0) {
          clearInterval(delivT);
          S.lenderSite = 'Cedar Lending';
          go('21');
        } else if (pill) {
          pill.textContent = `Opening Cedar Lending in ${S.countdown}s…`;
        }
      }, 1000);
    }
    if (S.s === '27' && !S.dirJump) {
      otpT = setInterval(() => {
        S.otpSec -= 1;
        const el = $('#otp-timer');
        if (S.otpSec <= 0) {
          clearInterval(otpT);
          go('28');
        } else if (el) {
          el.textContent = `Resend in ${S.otpSec}s`;
        }
      }, 1000);
    }
  }

  function resolvePoll() {
    const map = { matched: '18', partner: '22', declined: '23', timeout: '32', nomatch: '33' };
    go(map[S.sim] || '18');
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
        const cta = app.querySelector('[data-go="08"]');
        if (cta) cta.innerHTML = `Continue with ${fmt$(S.amount)} <span class="ms">arrow_forward</span>`;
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
          btn.innerHTML = `<span class="ms" style="font-size:16px">check_circle</span><span>Did you mean <u>${esc(typo)}</u>? Tap to fix</span>`;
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
    bindVal('#f-dob', 'dob');
    bindVal('#f-phone', 'phone');
    bindVal('#f-st', 'street');
    bindVal('#f-st2', 'street2');
    bindVal('#f-emp', 'employer');
    bindVal('#f-inc', 'income');
    bindVal('#f-idn', 'txIdNum');
    bindVal('#f-aba', 'txRouting');
    bindVal('#f-bm', 'txBankMonths');
    bindVal('#f-jm', 'txJobMonths');
    bindVal('#f-rem', 'regEmail');
    bindVal('#f-lem', 'email');

    const zipEl = $('#f-zip');
    if (zipEl) {
      zipEl.addEventListener('input', (e) => {
        S.zip = e.target.value.replace(/\D/g, '').slice(0, 5);
        zipEl.value = S.zip;
        if (ZIP_MAP[S.zip]) {
          [S.city, S.state] = ZIP_MAP[S.zip];
          const cs = $('#f-cs');
          if (cs) cs.value = `${S.city}, ${S.state}`;
        }
      });
    }

    const ssnEl = $('#f-ssn');
    if (ssnEl) {
      ssnEl.addEventListener('input', (e) => {
        const digits = e.target.value.replace(/\D/g, '').slice(0, 9);
        if (digits.length >= 4) S.ssn = digits;
      });
    }

    const idState = $('#f-ids');
    if (idState) idState.addEventListener('change', (e) => { S.txState = e.target.value; });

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
        case 'open-guide': return go('06');
        case 'close-guide': return go(S.guideBg || '02');
        case 'open-disc': return go('35');
        case 'close-disc': return go(S.discBg || '02');
        case 'tab-home': return go(S.signedIn ? '04' : '02');
        case 'tab-account': return go(S.signedIn ? '25' : '24');
        case 'pick-purpose':
          S.purpose = v;
          S.amount = Number(actEl.dataset.def) || 3000;
          return go('07');
        case 'resume-draft':
          S.purpose = 'Emergency cash';
          S.amount = 1200;
          return go('13');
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
          navT = setTimeout(() => go('09'), 180);
          return;
        case 'pick-credit':
          S.credit = v;
          render();
          clearTimeout(navT);
          navT = setTimeout(() => go('10'), 180);
          return;
        case 'fix-email':
          S.emailInput = v;
          S.emailErr = '';
          toast('Email updated to ' + v);
          return render();
        case 'submit-email':
          if (!isValidEmail(S.emailInput)) {
            S.emailErr = 'Please enter a valid email address (e.g. name@gmail.com).';
            return render();
          }
          S.email = S.emailInput.trim();
          S.emailErr = '';
          return go('11');
        case 'toggle-lender': {
          const i = S.picked.indexOf(v);
          if (i >= 0) S.picked.splice(i, 1);
          else S.picked.push(v);
          return render();
        }
        case 'set-mil':
          S.military = v;
          return render();
        case 'set-freq':
          S.payFreq = v;
          return render();
        case 'toggle-ssn':
          S.showSsn = !S.showSsn;
          return render();
        case 'toggle-consent':
          S.consent = !S.consent;
          return render();
        case 'agree-fcra':
          S.consent = true;
          return go('15');
        case 'run-prequal':
          return go('17');
        case 'resolve-poll':
          return resolvePoll();
        case 'toggle-res': {
          const i = S.resPicked.indexOf(v);
          if (i >= 0) S.resPicked.splice(i, 1);
          else S.resPicked.push(v);
          return render();
        }
        case 'continue-results':
          return go(S.resPicked.includes('lonestar') ? '19' : '20');
        case 'set-idtype':
          S.txIdType = v;
          return render();
        case 'set-acct-type':
          S.txAcctType = v;
          return render();
        case 'toggle-acct':
          S.showAcct = !S.showAcct;
          return render();
        case 'set-dd':
          S.txDirectDeposit = v;
          return render();
        case 'set-payday':
          S.txPayday = v;
          return render();
        case 'toggle-pause':
          S.countdownPaused = !S.countdownPaused;
          return render();
        case 'open-lender':
          S.lenderSite = v;
          return go('21');
        case 'finish-sign':
          S.signedIn = true;
          toast('Opened ' + S.lenderSite + ' agreement');
          return go('04');
        case 'toast-cct':
          return toast('Chrome Custom Tab · Secure lender session');
        case 'retry-1500':
          S.amount = 1500;
          return go('07');
        case 'nfcc':
          return toast('Opening nfcc.org (nonprofit counseling)');
        case 'sign-out':
          S.signedIn = false;
          toast('Signed out');
          return go('24');
        case 'toggle-bio':
          S.bioOn = !S.bioOn;
          if (S.bioOn) return go('29');
          return render();
        case 'toggle-push':
          S.pushOn = !S.pushOn;
          return render();
        case 'toggle-remind':
          S.remindOn = !S.remindOn;
          return render();
        case 'toggle-reg-agree':
          S.regAgree = !S.regAgree;
          return render();
        case 'verify-otp':
          S.signedIn = true;
          S.email = S.regEmail;
          return go('29');
        case 'resend-code':
          toast('New 6-digit code sent');
          return go('27');
        case 'enable-bio':
          S.bioOn = true;
          S.signedIn = true;
          toast('Biometric unlock enabled');
          return go('25');
        case 'skip-bio':
          S.signedIn = true;
          return go('25');
        case 'close-bio':
          S.bioSheetOpen = false;
          return render();
        case 'reopen-bio':
          S.bioSheetOpen = true;
          return render();
        case 'do-login':
          S.signedIn = true;
          toast('Signed in as ' + S.email);
          return go('25');
        case 'open-mail':
          return toast('Opening Android email app…');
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
        S.guideBg = '02';
        S.discBg = '02';
        S.prevBg = '04';
        S.bioSheetOpen = true;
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
