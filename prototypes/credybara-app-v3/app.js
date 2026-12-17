/* Credybara Android App V3 · Unified Chat Skeleton + Rich Fintech Hierarchy */
(() => {
  const A = 'assets/';
  const IMG = {
    crest: A + 'v3-splash-crest.png',
    gauge: A + 'v3-score-gauge.png',
    mascot: A + 'credybara-mascot.png',
    cards: A + 'spot-cards.png',
    cash: A + 'spot-cash.png',
    home: A + 'spot-home.png',
    bills: A + 'spot-bills.png',
    p1: A + 'prio-1-total.png',
    p2: A + 'prio-2-monthly.png',
    p3: A + 'prio-3-fast.png',
    p4: A + 'prio-4-flex.png',
    vault: A + 'account-saved-vault.png',
    s1: A + 'state-1-checking.png',
    s2: A + 'state-2-connection.png',
    s3: A + 'state-3-nomatch.png',
    s4: A + 'state-4-resetmail.png',
    s5: A + 'state-5-biometric.png'
  };
  const PURPOSES = [
    ['cards', 'Pay off cards', '$2k – $25k', IMG.cards, 3000, 'Pay off credit cards'],
    ['cash', 'Emergency cash', '$500 – $5k', IMG.cash, 1500, 'Emergency cash'],
    ['home', 'Home & auto', '$1k – $15k', IMG.home, 3500, 'Home or auto repair'],
    ['bills', 'Everyday bills', '$300 – $3k', IMG.bills, 1000, 'Everyday bills']
  ];
  const PRIOS = [
    ['cost', 'Lowest total cost', 'Pay less interest and fees overall', IMG.p1],
    ['monthly', 'Lowest monthly payment', 'Keep each monthly bill smaller', IMG.p2],
    ['fast', 'Pay off faster', 'Shorter term to clear debt sooner', IMG.p3],
    ['flex', 'Flexible credit', 'Broader score eligibility across lenders', IMG.p4]
  ];
  const CREDITS = [
    ['excellent', 'Excellent', '720 or above'],
    ['good', 'Good', '660 – 719'],
    ['fair', 'Fair', '580 – 659'],
    ['needs', 'Needs work', 'Below 580'],
    ['unsure', 'Not sure', 'You can still compare options']
  ];
  const LENDERS = {
    cedar: { name: 'Cedar Lending', short: 'Cedar', color: 'var(--cedar)', apr: '18.90%', mo: 146, total: 3504, sub: '18.90% APR · Fair credit or better' },
    bright: { name: 'Brightpath Credit', short: 'Brightpath', color: 'var(--bright)', apr: '24.99%', mo: 160, total: 3832, sub: '24.99% APR · Fair credit or better' },
    lone: { name: 'LoneStar (TX)', short: 'LoneStar', color: 'var(--lone)', sub: 'Direct TX lender · Any credit considered' }
  };
  const TITLES = {
    '01': '启动页 · 持盾徽章', '02': '首页 · 新用户探索', '03': '首页 · 草稿续填', '04': '首页 · 报价生效',
    '05': '首页 · 报价已过期', '06': '已获批报价 · Bara 对比', '07': '对话 · 输入借款计划', '08': '对话 · AI 理解确认卡',
    '09': '对话 · 确认卡单行编辑', '10': 'Step 1 · 选金额', '11': 'Step 2 · 还款偏好', '12': 'Step 3 · 自评信用',
    '13': 'Step 4 · 示例比价', '14': 'Step 4 · 追问等待', '15': 'Step 4 · 多轮追问与吸顶条', '16': 'Step 5 · 资料与 SSN 授权',
    '17': '协议 · 半屏条款抽屉', '18': 'Step 6 · 预审结果多选', '19': 'Step 6 · 德州直连补充资料', '20': 'Step 6 · 投递结果与自动跳转',
    '21': '机构承接 · Chrome Custom Tab', '22': '兜底 A · 合作贷超推荐', '23': '兜底 B · 全拒无贷超自救', '24': '账户 · 未登录访客',
    '25': '账户 · 已登录', '26': '注册 · 发送验证码前', '27': '注册 · 验证码倒计时', '28': '注册 · 重发验证码',
    '29': '开启指纹与面容', '30': '登录 · BiometricPrompt', '31': '找回密码 · 邮件已发送', '32': '预审轮询等待',
    '33': '连接超时 · 非拒贷', '34': '预审无匹配 · 调额引导', '35': '敏感信息拦截', '36': '表单校验报错'
  };
  const GROUPS = [['首页与启动', 1, 6], ['Bara 对话流', 7, 15], ['资料、预审与机构承接', 16, 23], ['账户与生物识别', 24, 31], ['等待、异常与报错', 32, 36]];
  const ANSWERS = {
    'Why is Cedar cheaper?': "Cedar's 18.90% APR costs $504 in interest and fees over 24 months. Brightpath's 24.99% costs $832 — saving you $328 while staying within your $150/mo budget.",
    'Any prepayment penalty?': 'None of our direct US lenders charge prepayment penalties. Paying extra toward principal lowers your remaining interest right away.',
    'Prepayment penalty?': 'None of our direct US lenders charge prepayment penalties. Paying extra toward principal lowers your remaining interest right away.',
    'Compare fees': "Cedar's example includes a $120 origination fee; Brightpath's includes $150. LoneStar displays exact fees on its site before signing.",
    'Which costs less?': 'Cedar Lending locks in $3,504 total ($146/mo fixed). LoneStar displays its exact APR schedule on its own site so you can compare before signing.',
    'Pay off early?': "Cedar charges $0 prepayment penalty. LoneStar's early-payoff terms are shown clearly in its Truth in Lending box before you sign.",
    'If I open one, do others cancel?': "No. Visiting a lender's site doesn't commit you, and your other prequalified offer stays valid until Dec 22."
  };

  const init = () => ({
    homeState: 'A', signedIn: false, purpose: 'cards', amount: 3000, budget: 150, priority: 'monthly', credit: 'fair',
    prioPicked: false, creditPicked: false,
    sel: { cedar: true, bright: false, lone: true }, ssn: '', ssnShow: false, consent: false,
    preSel: { cedar: true, lone: true }, sim: 'matched', bio: true, idType: 'License', acct: 'Checking',
    acctAge: '2+ yr', dd: 'Yes', payday: 'Fri, Dec 19', tenure: '1–2 yr', routing: '111000025',
    otp: '', regConsent: false, tab: 'create', qa: [], resend: 42,
    switches: { bio: true, alerts: true, emails: true, rates: false }, editField: 'budget', plan: ''
  });
  let S = init();
  let cur = '01', timers = [], prev = [];
  const app = document.getElementById('app');
  const $ = (s, r = app) => r.querySelector(s);
  const $$ = (s, r = app) => [...r.querySelectorAll(s)];
  const fmt = (n) => '$' + Number(n).toLocaleString('en-US');
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const every = (fn, ms) => { const t = setInterval(fn, ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach((t) => { clearTimeout(t); clearInterval(t); }); timers = []; };
  const ms = (n, cls = '') => `<span class="ms ${cls}">${n}</span>`;
  const spark = () => `<svg class="ai-spark" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0.8L9.85 6.15L15.2 8L9.85 9.85L8 15.2L6.15 9.85L0.8 8L6.15 6.15Z"/></svg>`;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- shared components ---------- */
  const status = () => `<div class="statusbar"><span>9:41</span><span>${ms('wifi')} ${ms('signal_cellular_4_bar')} ${ms('battery_full')}</span></div>`;
  const gest = (bg) => `<div class="gesture" ${bg ? `style="background:${bg}"` : ''}><i></i></div>`;
  const avatar = (c = '') => `<div class="avatar ${c}"><img src="${IMG.mascot}" alt=""></div>`;
  const homebar = () => `<div class="appbar"><div class="logo"><img src="${IMG.mascot}" alt=""><span>Credybara</span></div><button class="score-guard" data-act="disclosures" aria-label="Soft check and rate disclosures"><img src="${IMG.gauge}" alt=""><span>No credit impact</span>${ms('chevron_right')}</button></div>`;
  const titlebar = (t, tag) => `<div class="appbar"><span class="page-title">${t}</span>${tag ? `<span class="status-tag">${tag}</span>` : ''}</div>`;
  const flowbar = (step, sub, o = {}) => `<div class="flowbar"><button class="icon-btn" data-act="back" aria-label="Back">${ms('arrow_back')}</button><div class="flow-title">${o.plain ? '' : avatar('s32')}<div class="t ${o.plain ? 'plain' : ''}"><b>${o.title || 'Bara'}</b>${sub ? `<small>${sub}</small>` : ''}</div></div>${o.noClose ? '' : `<button class="icon-btn" data-act="exit" aria-label="Close">${ms('close')}</button>`}</div>${step ? `<div class="progress">${[1, 2, 3, 4, 5, 6].map((i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>` : ''}`;
  const pagebar = (t, close) => `<div class="flowbar"><button class="icon-btn" data-act="back">${ms(close ? 'close' : 'arrow_back')}</button><div class="flow-title"><div class="t plain"><b>${t}</b></div></div></div>`;
  const bubble = (m, first) => {
    if (typeof m === 'string') m = { t: m };
    if (m.s) return `<div class="foot">${m.t}</div>`;
    return `<div class="bubble ${first ? 'first' : ''} ${m.b ? 'b' : ''}">${m.t}${m.q ? `<span class="sub-q">${m.q}</span>` : ''}</div>`;
  };
  const bara = (msgs, o = {}) => `<div class="msg ${o.label ? 'label' : ''}">${avatar(o.live ? 'live' : '')}<div class="col">${o.label ? `<div class="who"><span>Bara</span><i></i><span>US Loan Guide</span></div>` : ''}${msgs.map((m, i) => bubble(m, i === 0)).join('')}</div></div>`;
  const user = (t, chgAct) => `<div class="umsg">${chgAct ? `<button class="chg" data-act="go" data-v="${chgAct}">Change</button>` : ''}<div class="ububble">${esc(t)}</div></div>`;
  const typing = () => `<div class="msg typing-msg">${avatar('live')}<div class="col"><div class="bubble first typing"><i></i><i></i><i></i></div></div></div>`;
  const qchips = (items, act = 'quick-plan') => `<div class="qchips">${items.map(([label, val]) => `<button class="qchip" data-act="${act}" data-v="${esc(val || label)}">${spark()}${label}</button>`).join('')}</div>`;
  const composer = (ph, o = {}) => `<div class="composer ${o.err ? 'err' : ''}">${spark()}<textarea rows="1" placeholder="${ph}" data-composer enterkeyhint="send" maxlength="300">${o.value ? esc(o.value) : ''}</textarea><button class="send ${o.value && !o.err ? 'on' : ''}" data-act="send" aria-label="Send">${ms('arrow_upward')}</button></div>${o.hint === false ? '' : `<div class="hint">${ms('lock')}Don't include your SSN or bank details.</div>`}`;
  const legal = () => `<p class="legal">61 days – 60 mos · 5.99%–35.99% APR · Example: $3,000 over 24 mos at 18.90% APR ($120 fee) = $146/mo ($3,504 total). Not a lender · <a href="#" data-act="disclosures">Disclosures ›</a></p>`;
  const nav = (on) => `<div class="nav-wrap"><div class="navbar">${[['Home', 'home', 'home'], ['Account', 'person', 'account']].map(([l, i, a]) => `<button class="tab ${on === l ? 'on' : ''}" data-act="tab-${a}"><span class="pill">${ms(i)}</span>${l}</button>`).join('')}</div>${gest('var(--nav)')}</div>`;
  const radio = (on) => `<span class="radio ${on ? 'on' : ''}"></span>`;
  const check = (on) => `<span class="check ${on ? 'on' : ''}">${ms('check')}</span>`;
  const tile = (l, c, s = '') => `<span class="tile ${s}" style="background:${c}">${l}</span>`;
  const assure = (t, pad) => `<div class="assure" ${pad ? 'style="padding-left:4px"' : ''}>${ms('verified_user')}${t}</div>`;
  const primary = (label, o = {}) => `<button class="btn-p" data-act="${o.act || 'next'}" ${o.disabled ? 'disabled' : ''}>${o.leadIcon ? ms(o.leadIcon) : ''}${label}${o.icon ? ms(o.icon) : ''}</button>`;
  const textbtn = (label, act, mute, icon) => `<button class="btn-x ${mute ? 'mute' : ''}" data-act="${act}">${icon ? ms(icon) : ''}${label}</button>`;
  const field = (label, o = {}) => `<div class="field">${label ? `<label>${label}</label>` : ''}<div class="inp ${o.err ? 'err' : ''} ${o.ro ? 'ro' : ''}">${o.html || `<input ${o.attrs || ''} value="${esc(o.value || '')}" placeholder="${o.ph || ''}">`}${o.trail || ''}</div>${o.err ? `<div class="emsg">${ms('error')}<span>${o.err}</span></div>` : o.help ? `<div class="help">${o.help}</div>` : ''}</div>`;
  const mwell = (v) => `<div class="mwell">${v.map(([val, lab]) => `<div><small>${lab}</small><b>${val}</b></div>`).join('')}</div>`;
  const purposeObj = () => PURPOSES.find((p) => p[0] === S.purpose) || PURPOSES[0];
  const purposeName = () => purposeObj()[1];
  const purposeFull = () => purposeObj()[5];
  const Q = (k) => {
    const base = { cedar: [146, 3504], bright: [160, 3832] }[k];
    const r = S.amount / 3000;
    return { mo: Math.round(base[0] * r), total: Math.round(base[1] * r), cost: Math.round((base[1] - 3000) * r) };
  };
  const prioLabel = () => ({ cost: 'lowest total cost', monthly: 'lowest monthly payment', fast: 'shortest term', flex: 'flexible credit' }[S.priority]);
  const prioTitle = () => PRIOS.find((p) => p[0] === S.priority)[1];

  /* ---------- screens ---------- */
  const SCREENS = {};
  const scr = (inner, cls = '') => `<div class="scr ${cls}">${status()}${inner}</div>`;

  /* 01 Splash — Upgraded Fintech Shield Crest */
  SCREENS['01'] = () => `<div class="scr splash" data-act="skip-splash">${status()}
    <div style="height:24px"></div>
    <div class="splash-center">
      <img class="splash-crest" src="${IMG.crest}" alt="Credybara">
      <div class="splash-word">Credybara</div>
      <div class="splash-sub">Compare direct US loans at your own pace.</div>
    </div>
    <div class="splash-foot">
      <div class="splash-loader"><i></i></div>
      <div class="splash-badge"><img src="${IMG.gauge}" alt=""><span>Soft credit check · Zero score impact</span></div>
      ${gest()}
    </div>
  </div>`;

  const homeShell = (chat, dockTop = '', ph = 'Tell Bara your amount & budget…') =>
    scr(`${homebar()}<div class="chat home">${chat}</div><div class="dock">${dockTop}${composer(ph, { hint: false })}${legal()}</div>${nav('Home')}`);

  /* 02 Home State A — Chat Thread + Indented 2x2 Illustrated Purpose Cards + Active AI Quick Chips */
  SCREENS['02'] = () => homeShell(
    `${bara([{ t: "Hi, I'm Bara. Compare real US loan options in 2 minutes.", q: 'What do you need the funds for?' }], { label: true, live: true })}
    <div class="ans">
      <div class="tray">
        <div class="pgrid">
          ${PURPOSES.map(([k, n, r, img]) => `<button class="pcard" data-act="purpose" data-v="${k}"><span class="pt">${n}</span><span class="pr">${r}</span><span class="parch"></span><img src="${img}" alt=""></button>`).join('')}
        </div>
      </div>
      <div class="pillars">
        <span>$500 – $35,000</span>
        <i></i>
        <span>Direct US lenders</span>
        <i></i>
        <span>Free to compare</span>
      </div>
    </div>`,
    qchips([['“$3k for cards, ~$150/mo”', 'I need $3,000 to pay off cards, around $150 a month'], ['“$1.5k emergency”', 'Need $1,500 for an emergency, fair credit']])
  );

  /* 03 Home State B — Draft Resume with Rich Step Summary */
  SCREENS['03'] = () => homeShell(
    `${bara([{ t: 'Welcome back! Your loan check is saved locally on this phone.', q: 'Pick up right where you left off?' }], { label: true, live: true })}
    <div class="ans">
      <div class="card pad14" style="border-color:#C6DFD0">
        <div class="row" style="justify-content:space-between">
          <div>
            <div style="font-family:Manrope,sans-serif;font-size:22px;font-weight:800;letter-spacing:-.02em;color:var(--gink)">${fmt(S.amount)} · ${purposeName()}</div>
            <div class="t12">Paused at Step 3 of 6 · ~1 min left</div>
          </div>
          <span class="badge ok">Draft</span>
        </div>
        <div class="progress" style="padding:0">${[1, 2, 3, 4, 5, 6].map((i) => `<i class="${i <= 3 ? 'on' : ''}"></i>`).join('')}</div>
        <div class="well">
          <div class="row" style="gap:8px;font-size:12.5px"><span style="color:var(--green);font-weight:700">✓</span><span class="grow" style="color:var(--ink2)">Plan & priority</span><b style="color:var(--ink)">${fmt(S.amount)} · ${prioTitle().replace(' payment', '')}</b></div>
          <div class="row" style="gap:8px;font-size:12.5px"><span style="color:var(--green);font-weight:700">→</span><span class="grow" style="color:var(--gink);font-weight:600">Next: Step 3</span><b style="color:var(--green)">Estimated credit</b></div>
        </div>
        ${primary(`Resume ${fmt(S.amount)} check`, { act: 'resume', icon: 'arrow_forward' })}
      </div>
      ${textbtn('Start a new loan check', 'new-search', true)}
    </div>`,
    qchips([['“Change amount to $5,000”', 'I need $5,000 to pay off cards, around $180 a month']]),
    'Ask Bara or update your draft…'
  );

  /* 04 Home State C — Active Offers with Highlighted Top Offer & Bara Compare Bar */
  SCREENS['04'] = () => homeShell(
    `${bara([{ t: `Good news, Alex — 2 direct lenders accepted your ${fmt(S.amount)} request.`, q: 'Valid for 6 more days (until Dec 22).' }], { label: true, live: true })}
    <div class="ans">
      <div class="card pad14" style="border-color:var(--green);border-width:1.5px">
        <div class="row" style="justify-content:space-between">
          <b style="font-size:15px">${fmt(S.amount)} · ${purposeName()}</b>
          <span class="badge ok">2 Accepted · 6d left</span>
        </div>
        <button class="rcard sel" data-act="open-lender" data-v="cedar">
          ${tile('C', LENDERS.cedar.color, 's32')}
          <span class="grow">
            <b>Cedar Lending</b>
            <small style="color:var(--gink);font-weight:600">${fmt(Q('cedar').mo)}/mo · 24 mo · 18.90% APR</small>
          </span>
          ${ms('open_in_new', 'link')}
        </button>
        <button class="rcard" data-act="open-lender" data-v="lone" style="background:var(--bg)">
          ${tile('L', LENDERS.lone.color, 's32')}
          <span class="grow">
            <b>LoneStar (TX)</b>
            <small>TX direct lender · Final terms on site</small>
          </span>
          ${ms('open_in_new', 'chev')}
        </button>
        ${primary('Continue to Cedar Lending', { act: 'open-lender', icon: 'open_in_new' })}
      </div>
      <button class="ask-bar" data-act="go" data-v="06">
        <img src="${IMG.mascot}" alt="">
        <span class="grow t14">Ask Bara to compare these 2 offers</span>
        <span class="ask-pill">${spark()}Ask</span>
      </button>
      ${textbtn('Start a new loan check', 'new-search', true)}
    </div>`,
    '',
    'Ask about your 2 accepted offers…'
  );

  /* 05 Home State D — Expired Offers with Saved Profile Context */
  SCREENS['05'] = () => homeShell(
    `${bara(['Welcome back, Alex. Your saved quotes from Nov 28 have expired.', 'Lender rates refresh weekly — a 1-tap re-check takes 30 seconds and still never hurts your credit.'], { label: true, live: true })}
    <div class="ans">
      <div class="card pad14">
        <div class="row">
          <div class="grow">
            <div class="t15" style="color:var(--ink2)">$3,000 · Pay off cards</div>
            <div class="t12">2 prequalified offers · Expired Dec 5</div>
          </div>
          <span class="badge neutral">Expired</span>
        </div>
        <div class="well">
          <div class="row" style="gap:7px;align-items:flex-start">
            ${ms('check_circle', 'fill')}
            <span class="t12" style="color:var(--ink2);line-height:1.4">Your contact & income details are saved. Only SSN soft-check confirmation is needed again.</span>
          </div>
        </div>
        ${primary('Check current $3,000 rates', { act: 'fresh', leadIcon: 'refresh' })}
      </div>
      ${textbtn('Change loan amount or purpose', 'go10', true)}
    </div>`,
    '',
    'Ask Bara or type a new loan amount…'
  );

  /* 06 Saved Offers Comparison with Bara (Single Back Arrow, No Redundant Close) */
  SCREENS['06'] = () => scr(`${flowbar(null, '2 Accepted · 6d left', { noClose: true, title: 'Bara · Saved offers' })}
    <div style="display:flex;gap:8px;padding:4px 16px 10px;border-bottom:1px solid var(--line)">
      ${[['cedar', `${fmt(Q('cedar').mo)}/mo · 18.9%`], ['lone', 'Terms on site']].map(([k, s]) => `<button class="row" data-act="open-lender" data-v="${k}" style="flex:1;gap:8px;padding:8px 9px;border-radius:12px;background:#fff;border:1px solid var(--line);text-align:left">${tile(LENDERS[k].name[0], LENDERS[k].color, 's28')}<span class="grow"><span style="display:block;font-size:12.5px;font-weight:700">${LENDERS[k].short}</span><span class="t12" style="font-size:11px">${s}</span></span>${ms('open_in_new', 'link')}</button>`).join('')}
    </div>
    <div class="chat" data-qa>
      ${user('Compare my 2 accepted offers — which should I finish first?')}
      ${bara([
        `Cedar Lending locks in ${fmt(Q('cedar').mo)}/mo over 24 mos at 18.90% APR (${fmt(Q('cedar').total)} total) — fixed payments under your $150/mo budget and $0 prepayment penalty.`,
        "LoneStar (TX) is a local Texas direct lender that shows its final APR & schedule on its site before you sign.",
        { t: 'Based on your saved prequalifications · Opening a site never commits you.', s: true }
      ])}
      <div class="sugg">${['Which costs less?', 'Pay off early?', 'If I open one, do others cancel?'].map((q) => `<button class="chip" data-act="ask" data-v="${q}">${q}</button>`).join('')}</div>
    </div>
    <div class="dock">${composer('Ask Bara anything about these 2 offers…')}</div>${gest()}`);

  /* 07 Text Plan Input Screen */
  const examples = [
    'Need $3,000 to pay off cards, around $150/mo',
    '$2,000 emergency cash, fair credit',
    '$6,000 home repair, lowest total cost'
  ];
  SCREENS['07'] = (o = {}) => scr(`${flowbar(1, 'Step 1 of 6 · Your plan')}
    <div class="chat">
      ${bara(['Tell me what you need in plain words — amount, purpose, or monthly budget — and I will pre-fill the steps for you.', { t: 'Tap an example below or type your own plan.', s: true }])}
      <div class="ans">
        <div class="tray">
          ${examples.map((e) => `<button class="rcard" data-act="example" data-v="${e}" style="padding:12px 13px"><span class="grow" style="font-size:13.5px;font-weight:600;color:var(--ink);line-height:1.38">“${e}”</span>${ms('arrow_upward', 'link')}</button>`).join('')}
        </div>
      </div>
    </div>
    <div class="dock" data-dock07>
      ${o.blocked
        ? `<div class="alert"><div class="row">${ms('gpp_maybe')}<span>This looks like an SSN or account number, so it wasn't sent. You'll enter your SSN securely in Step 5.</span></div><button class="btn-err" data-act="strip">${ms('backspace')}Remove sensitive numbers</button></div>`
        : `<div class="qchips"><button class="qchip" data-act="append" data-v=", fair credit">${ms('add')}Fair credit</button><button class="qchip" data-act="append" data-v=", pay off in 24 months">${ms('add')}Pay off in 24 mo</button></div>`}
      ${composer('Describe your loan plan…', { value: o.value || S.plan, err: o.blocked, hint: !o.blocked })}
    </div>${gest()}`);

  /* 08 & 09 AI 5-Item Understanding Confirm Card & Bottom Sheet Editor */
  const fieldVals = () => [
    ['purpose', 'Loan purpose', purposeFull()],
    ['amount', 'Loan amount', fmt(S.amount)],
    ['budget', 'Monthly budget', S.budget ? `Up to $${S.budget} / mo` : 'No limit'],
    ['term', 'Payoff time', 'No preference'],
    ['credit', 'Estimated credit', 'Ask me next']
  ];
  const confirmCard = (edit) => `<div class="tray">${fieldVals().map(([k, l, v]) => {
    const on = edit === k;
    const muted = v === 'No preference' || v === 'Ask me next';
    return `<button class="rcard ${on ? 'sel' : ''}" data-act="edit-field" data-v="${k}"><span class="grow"><small>${l}</small><b style="color:${on ? 'var(--gink)' : muted ? 'var(--ink3)' : 'var(--ink)'}">${v}</b></span><span class="edit-pill ${on ? 'on' : ''}">${on ? 'Editing' : 'Edit'}</span></button>`;
  }).join('')}${edit ? '' : `<div style="padding-top:2px">${primary('Looks right — continue', { act: 'confirm-ok', icon: 'arrow_forward' })}</div>`}</div>`;

  SCREENS['08'] = () => scr(`${flowbar(1, 'Step 1 of 6 · Confirm')}
    <div class="chat">
      ${user(S.plan || 'I need $3,000 to pay off cards, around $150 a month')}
      ${bara(["Here's what I understood — tap any row to adjust, or continue below."])}
      <div class="ans">${confirmCard()}</div>
    </div>
    <div class="dock">
      ${qchips([['Make it $2,500', 'Make it $2,500'], ['My credit is fair', 'My credit is fair']], 'tweak-plan')}
      ${composer('Type a change, e.g. “$4,000”…')}
    </div>${gest()}`);

  SCREENS['09'] = () => {
    const isAmt = S.editField === 'amount';
    const presets = isAmt ? [1000, 3000, 5000, 10000] : [100, 150, 200, 0];
    const val = isAmt ? S.amount : S.budget;
    return scr(`${flowbar(1, 'Step 1 of 6 · Confirm')}
      <div class="chat">${bara([`Tap a preset or enter your ${isAmt ? 'loan amount' : 'monthly budget'} below.`])}<div class="ans">${confirmCard(S.editField)}</div></div>
      <div class="scrim" data-act="sheet-done" style="background:transparent"></div>
      <div class="edit-sheet" style="position:relative;z-index:21">
        <div class="row" style="justify-content:space-between"><b style="font-size:15px">${isAmt ? 'Loan amount' : 'Monthly budget'}</b><span class="t12">${isAmt ? '$500 – $35,000' : 'Optional target'}</span></div>
        <div class="chips-f">${presets.map((p) => `<button class="chip ${val === p ? 'sel' : ''}" data-act="preset" data-v="${p}">${p ? (isAmt ? fmt(p) : '$' + p + '/mo') : 'No limit'}</button>`).join('')}</div>
        <div class="row" style="gap:10px">
          <div class="inp grow" style="border:1.5px solid var(--green)"><span style="font-weight:700;color:var(--ink2)">$</span><input data-editval inputmode="numeric" pattern="[0-9]*" value="${val || ''}" placeholder="${isAmt ? '3000' : 'No limit'}"><span class="t13">${isAmt ? 'total' : 'per mo'}</span></div>
          <button class="btn-sm" style="height:48px;padding:0 22px;border-radius:24px;font-size:15px" data-act="sheet-done">Done</button>
        </div>
      </div>${gest('#fff')}`);
  };

  /* 10 Step 1 · Loan Amount (with Visible Draggable Slider + Scale + Presets) */
  SCREENS['10'] = () => {
    const p = ((S.amount - 500) / (35000 - 500)) * 100;
    return scr(`${flowbar(1, 'Step 1 of 6 · Amount')}
      <div class="chat">
        ${user(purposeName(), '02')}
        ${bara([{ t: `Got it — ${purposeName().toLowerCase()}. How much would you like to borrow?`, b: true }])}
        <div class="ans">
          <div class="card pad">
            <div class="row" style="justify-content:space-between"><span class="t13" style="font-weight:600;color:var(--ink2)">Loan amount</span><span class="t12">$500 – $35,000</span></div>
            <div class="stepper">
              <button class="step-btn" data-act="amt-" aria-label="Less">${ms('remove')}</button>
              <div class="amt"><b data-amt>${fmt(S.amount)}</b></div>
              <button class="step-btn" data-act="amt+" aria-label="More">${ms('add')}</button>
            </div>
            <div class="range-wrap">
              <input type="range" min="500" max="35000" step="100" value="${S.amount}" data-range style="--p:${p}%">
              <div class="range-scale"><span>$500</span><span>$35,000</span></div>
            </div>
            <div class="chips-f">${[1000, 3000, 5000, 10000].map((v) => `<button class="chip ${S.amount === v ? 'sel' : ''}" data-act="amt" data-v="${v}">${fmt(v)}</button>`).join('')}</div>
            <button class="btn-p" data-act="next" data-amtbtn>Continue with ${fmt(S.amount)}${ms('arrow_forward')}</button>
          </div>
        </div>
      </div>
      <div class="dock">
        ${qchips([[`“${fmt(S.amount)}, under $150/mo”`, `${fmt(S.amount)}, around $150/mo`], ['“Around $2,500”', '$2,500']])}
        ${composer('Or type amount & budget…')}
      </div>${gest()}`);
  };

  /* 11 Step 2 · Priority (Single-Select Tap-to-Advance, No Redundant Continue) */
  SCREENS['11'] = () => scr(`${flowbar(2, 'Step 2 of 6 · Priority')}
    <div class="chat">
      ${user(`${purposeName()} · ${fmt(S.amount)}`, '10')}
      ${bara([{ t: `What matters most for this ${fmt(S.amount)} loan?`, b: true }, { t: "Tap one to continue — I'll sort your lender examples by it.", s: true }])}
      <div class="ans">
        <div class="tray">
          ${PRIOS.map(([k, n, s, i]) => {
            const on = S.prioPicked && S.priority === k;
            return `<button class="opt ${on ? 'sel' : ''}" data-act="prio" data-v="${k}"><span class="ico-tile"><img src="${i}" alt=""></span><span class="grow"><span class="t15" style="display:block">${n}</span><span class="t12">${s}</span></span>${radio(on)}</button>`;
          }).join('')}
        </div>
      </div>
    </div>
    <div class="dock">
      ${qchips([['Keep monthly under $150', 'Keep monthly under $150/mo'], ['Pay off in 12 months', 'Pay off faster in 12 months']])}
      ${composer('Ask Bara or type your preference…')}
    </div>${gest()}`);

  /* 12 Step 3 · Self-Reported Credit (Single-Select Tap-to-Advance, No Redundant Continue) */
  SCREENS['12'] = () => scr(`${flowbar(3, 'Step 3 of 6 · Credit')}
    <div class="chat">
      ${user(`${fmt(S.amount)} · ${prioTitle().replace(' payment', '')}`, '11')}
      ${bara([{ t: 'Roughly how would you describe your credit?', b: true }, { t: "Tap your range to see examples — this doesn't pull your credit.", s: true }])}
      <div class="ans">
        <div class="tray">
          ${CREDITS.map(([k, n, s]) => {
            const on = S.creditPicked && S.credit === k;
            return `<button class="opt ${on ? 'sel' : ''}" data-act="credit" data-v="${k}"><span class="grow"><span class="t15" style="display:block">${n}</span><span class="t12">${s}</span></span>${radio(on)}</button>`;
          }).join('')}
        </div>
      </div>
    </div>
    <div class="dock">
      ${qchips([['My score is ~630', 'My score is around 630, fair credit'], ['Does checking hurt credit?', 'Does checking options affect my credit score?']], 'credit-chip')}
      ${composer('Not sure? Ask how credit affects APR…')}
    </div>${gest()}`);

  /* 13–15 Step 4 · Rich Financial Comparison Cards + Q&A + Sticky Selection Bar */
  const lcard = (k, o = {}) => {
    const L = LENDERS[k];
    const sel = o.check !== undefined && o.check;
    return `<${o.check !== undefined ? 'button' : 'div'} class="lcard ${sel ? 'sel' : ''} ${o.dim ? 'dim' : ''}" ${o.check !== undefined ? `data-act="${o.act}" data-v="${k}"` : ''}>
      <div class="row">
        ${tile(L.name[0], o.dim ? 'var(--ink4)' : L.color)}
        <div class="grow">
          <div class="name-row"><span class="t15">${L.name}</span>${o.badge ? `<span class="badge ${o.badge[1]}">${o.badge[0]}</span>` : ''}</div>
          <div class="t12">${o.sub || L.sub}</div>
        </div>
        ${o.check !== undefined ? check(sel) : ''}
        ${o.trail ? `<span class="badge ${o.trail[1]}">${o.trail[0]}</span>` : ''}
      </div>
      ${o.metrics ? mwell(o.metrics) : ''}
      ${o.budgetTag || o.costLine ? `<div class="lfoot">${o.budgetTag ? `<span class="badge ${o.budgetTag[1]}">${o.budgetTag[0]}</span>` : ''}${o.costLine ? `<span class="cost-line">${o.costLine}</span>` : ''}</div>` : ''}
      ${o.needs ? `<div style="display:flex;flex-direction:column;gap:5px"><span class="t12">Additional TX fields if chosen</span><div style="display:flex;gap:5px;flex-wrap:wrap">${o.needs.map((n) => `<span class="badge neutral">${n}</span>`).join('')}</div></div>` : ''}
    </${o.check !== undefined ? 'button' : 'div'}>`;
  };

  const budgetPill = (mo) => {
    if (!S.budget) return null;
    const diff = mo - S.budget;
    return diff <= 0 ? [`Within $${S.budget}/mo budget`, 'ok'] : [`$${diff} over $${S.budget}/mo budget`, 'warn'];
  };
  const selCount = () => Object.values(S.sel).filter(Boolean).length;

  SCREENS['13'] = () => {
    const qc = Q('cedar'), qb = Q('bright');
    return scr(`${flowbar(4, 'Step 4 of 6 · Examples')}
      <div data-sticky-slot></div>
      <div class="chat" data-qa>
        ${bara([`Compare 3 examples for ${fmt(S.amount)} (sorted by ${prioLabel()}). Check the providers you'd like to explore.`])}
        <div class="ans" data-cards>
          <div class="receipt-bar"><span class="l">${ms('check_circle', 'fill')}Copy sent to alex.rivera@gmail.com</span><button class="link" data-act="toast" data-v="Comparison link emailed to alex.rivera@gmail.com">Edit</button></div>
          ${lcard('cedar', {
            check: S.sel.cedar, act: 'sel', badge: ['Top pick', 'ok'],
            metrics: [[fmt(qc.mo) + '/mo', 'Est. monthly'], ['24 mos', 'Term'], [fmt(qc.total), 'Total']],
            budgetTag: budgetPill(qc.mo), costLine: `${fmt(S.amount)} + ${fmt(qc.cost)} interest & fee`
          })}
          ${lcard('bright', {
            check: S.sel.bright, act: 'sel',
            metrics: [[fmt(qb.mo) + '/mo', 'Est. monthly'], ['24 mos', 'Term'], [fmt(qb.total), 'Total']],
            budgetTag: budgetPill(qb.mo), costLine: `${fmt(S.amount)} + ${fmt(qb.cost)} interest & fee`
          })}
          <div class="t12" style="padding:2px 2px 0;font-weight:600">Also available to check (exact terms after review)</div>
          ${lcard('lone', { check: S.sel.lone, act: 'sel' })}
          <button class="btn-p" data-act="next" data-cntbtn style="margin-top:2px" ${selCount() ? '' : 'disabled'}>Check real options (${selCount()})${ms('arrow_forward')}</button>
        </div>
        <div class="sugg">${['Why is Cedar cheaper?', 'Prepayment penalty?'].map((q) => `<button class="chip" data-act="ask" data-v="${q}">${q}</button>`).join('')}</div>
      </div>
      <div class="dock">
        ${composer('Ask Bara to compare options…')}
      </div>${gest()}`);
  };

  /* 16 & 17 Step 5 · Details Tray + SSN Soft Credit Check + FCRA Sheet */
  const sumrow = (t, s) => `<div class="rcard"><span class="ico-soft mint" style="width:28px;height:28px;border-radius:14px">${ms('check')}</span><div class="grow"><b>${t}</b><small>${s}</small></div><button class="edit-pill" data-act="go" data-v="36">Edit</button></div>`;
  const ssnOk = () => /^\d{9}$/.test(S.ssn) && !/^(000|666|9)/.test(S.ssn) && S.ssn.slice(3, 5) !== '00' && S.ssn.slice(5) !== '0000';
  const ssnDisplay = () => {
    const d = S.ssn;
    if (S.ssnShow) return d.replace(/^(\d{3})(\d{0,2})(\d{0,4}).*/, (m, a, b, c) => [a, b, c].filter(Boolean).join('-'));
    return d.length > 5 ? '•••-••-' + d.slice(5) : d.replace(/\d/g, '•');
  };

  SCREENS['16'] = () => scr(`${flowbar(5, 'Step 5 of 6 · Your details')}
    <div class="chat">
      ${bara(["Almost done. Review your saved info and authorize a soft check — your credit score won't be affected."])}
      <div class="ans">
        <div class="tray">
          ${sumrow('About you', 'Alex Rivera · Apr 18, 1991 · Non-military')}
          ${sumrow('Phone & home', '(512) 555-0142 · Austin, TX 78701')}
          ${sumrow('Income', '$4,500/mo gross · Paid every 2 weeks')}
        </div>
        <div class="card pad14">
          <div class="row" style="justify-content:space-between"><b style="font-size:15px">Soft credit check</b><span class="badge ok">${ms('lock')}256-bit TLS</span></div>
          ${field('Social Security number (9 digits)', {
            html: `<input data-ssn inputmode="numeric" autocomplete="off" placeholder="•••-••-6742" value="${ssnDisplay()}">`,
            trail: `<button data-act="ssn-eye" aria-label="Show">${ms(S.ssnShow ? 'visibility_off' : 'visibility')}</button>`,
            err: S.ssn.length === 9 && !ssnOk() ? "This isn't a valid Social Security number." : ''
          })}
          <button class="consent" data-act="consent">${check(S.consent)}<span>I authorize soft credit inquiries with ${Object.keys(S.sel).filter((k) => S.sel[k]).map((k) => LENDERS[k].short).join(' & ')} and agree to the <span class="link" data-act="terms">Terms</span>, <span class="link" data-act="terms">Privacy Notice</span>, <span class="link" data-act="terms">FCRA</span> & <span class="link" data-act="terms">E-Sign Disclosures</span>.</span></button>
        </div>
      </div>
    </div>
    <div class="dock">
      <button class="btn-p" data-act="next" data-ssnbtn ${ssnOk() && S.consent ? '' : 'disabled'}>Check available options${ms('arrow_forward')}</button>
      <div class="hint center">${ms('verified_user')}Soft inquiry only · Zero credit score impact</div>
    </div>${gest()}`);

  const softSheet = () => `<div class="scrim" data-act="close-sheet"></div><div class="sheet" style="max-height:80%"><div class="handle"></div>
    <div style="padding:14px 20px 10px;display:flex;align-items:center;gap:12px">
      <img src="${IMG.gauge}" style="width:44px;height:44px;object-fit:contain;flex:none" alt="">
      <div class="grow"><b style="font-family:Manrope,sans-serif;font-size:18px;font-weight:800;letter-spacing:-.02em;display:block">Your credit score stays intact</b><span class="t12">Soft inquiry guarantee & rate disclosures</span></div>
    </div>
    <div style="padding:2px 18px 12px;display:flex;flex-direction:column;gap:10px;overflow:auto">
      <div class="tray">
        <div class="rcard"><div class="grow"><b>0-point credit score impact</b><small>Checking options uses a soft credit inquiry visible only to you. FICO® & VantageScore® are unaffected.</small></div></div>
        <div class="rcard"><div class="grow"><b>5.99% – 35.99% APR · 61 days – 60 mos</b><small>Representative example: $3,000 over 24 mos at 18.90% APR ($120 fee) = $146/mo ($3,504 total).</small></div></div>
        <div class="rcard"><div class="grow"><b>Direct US lenders · Zero Credybara fees</b><small>A lender only runs a final check if you choose an offer and sign directly on their site.</small></div></div>
      </div>
      <button class="btn-t" data-act="close-sheet">Got it</button>
    </div>${gest('#fff')}</div>`;

  const termsSheet = () => `<div class="scrim" data-act="close-sheet"></div><div class="sheet" style="height:77%"><div class="handle"></div><div style="padding:14px 20px 0;display:flex;flex-direction:column;gap:4px"><b style="font-size:20px;letter-spacing:-.01em">FCRA Soft Inquiry Authorization</b><span class="t12">Version 3.2 · Updated Nov 1, 2026</span></div><div class="divi" style="margin:14px 20px 0"></div>
    <div style="flex:1;overflow:auto;padding:14px 20px;display:flex;flex-direction:column;gap:12px;font-size:14px;line-height:1.55;color:var(--ink2)"><p style="margin:0">By checking the box, you authorize Credybara and the lenders you selected to obtain your consumer credit report from one or more reporting agencies.</p><p style="margin:0">This is a soft inquiry. It is visible only to you and never affects your credit score.</p><p style="margin:0">Lenders use this information solely to determine prequalified loan options. Credybara is a marketplace and does not make credit decisions.</p><p style="margin:0">You may withdraw authorization anytime via support@credybara.com.</p></div>
    <div style="padding:8px 20px 10px"><button class="btn-t" data-act="close-sheet">Close</button></div>${gest('#fff')}</div>`;
  SCREENS['17'] = () => SCREENS['16']().replace(/<\/div>$/, termsSheet() + '</div>');

  /* 18 Step 6a · Prequalified Results (Inline Card-Follow CTA + Sticky Fallback) */
  const preCount = () => Object.values(S.preSel).filter(Boolean).length;
  SCREENS['18'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Results')}
    <div data-sticky-slot></div>
    <div class="chat" data-qa>
      ${bara([`2 lenders prequalified your ${fmt(S.amount)} request. Select the ones you want to continue with.`, { t: "Soft check complete · Your credit score wasn't affected.", s: true }])}
      <div class="ans" data-cards>
        ${lcard('cedar', {
          check: S.preSel.cedar, act: 'presel', sub: 'Valid until Dec 22 · Fixed rate', badge: ['Prequalified', 'ok'],
          metrics: [[fmt(Q('cedar').mo) + '/mo', 'Monthly'], ['24 mos', 'Term'], ['18.90%', 'APR']],
          budgetTag: budgetPill(Q('cedar').mo), costLine: `${fmt(Q('cedar').total)} total`
        })}
        ${lcard('lone', { check: S.preSel.lone, act: 'presel', sub: "Final terms shown on LoneStar's site", badge: ['Prescreened', 'ok'], needs: ['Photo ID', 'Bank', 'Payday', 'Job tenure'] })}
        ${lcard('bright', { dim: true, sub: 'Unable to match this request' })}
        <div style="padding-top:2px">${primary(`Continue with ${preCount()} lender${preCount() === 1 ? '' : 's'}`, { disabled: !preCount(), icon: 'arrow_forward' })}</div>
      </div>
      <div class="sugg">${['Which costs less?', 'Pay off early?'].map((q) => `<button class="chip" data-act="ask" data-v="${q}">${q}</button>`).join('')}</div>
    </div>
    <div class="dock">
      ${composer('Ask Bara about these offers…')}
    </div>${gest()}`);

  /* 19 Step 6b · Texas CAB Supplemental Fields (Mint Selected States, Zero Primary CTA Collision) */
  const chipsGroup = (key, opts) => `<div class="chips-f">${opts.map((o) => `<button class="chip ${S[key] === o ? 'sel' : ''}" data-act="pick" data-k="${key}" data-v="${o}">${o}</button>`).join('')}</div>`;
  const abaValid = (r) => {
    if (!/^\d{9}$/.test(r)) return false;
    const d = r.split('').map(Number);
    return (3 * (d[0] + d[3] + d[6]) + 7 * (d[1] + d[4] + d[7]) + (d[2] + d[5] + d[8])) % 10 === 0;
  };
  const BLOCKED_ABA = ['011000015', '021000021'];

  SCREENS['19'] = () => {
    const r = S.routing;
    const rErr = r.length === 9 && !abaValid(r) ? "This routing number doesn't look right. Check the 9 digits on your check." : (BLOCKED_ABA.includes(r) ? "LoneStar can't accept this bank. Try a different checking account." : '');
    const soft = S.dd === 'No' || S.acctAge === '< 3 mo' || S.tenure === '< 3 mo';
    return scr(`${flowbar(6, 'Step 6 of 6 · TX details')}
      <div class="chat">
        ${bara(["LoneStar (TX) needs 4 quick verification items. I've skipped everything you already filled in."])}
        <div class="card pad14">
          <div class="sec-h">1 · Photo ID<small>LoneStar (TX)</small></div>
          ${chipsGroup('idType', ['License', 'Passport', 'Military', 'Green card'])}
          <div class="row" style="gap:10px;align-items:flex-start">${field('ID number', { attrs: 'autocapitalize="characters"', value: '38491027' })}${field('Issuing state', { html: '<select><option>Texas</option><option>Oklahoma</option><option>Louisiana</option><option>New Mexico</option></select>', trail: ms('arrow_drop_down') })}</div>
        </div>
        <div class="card pad14">
          <div class="sec-h">2 · Deposit bank account</div>
          <div class="seg">${['Checking', 'Savings'].map((o) => `<button class="${S.acct === o ? 'on' : ''}" data-act="pick" data-k="acct" data-v="${o}">${o}</button>`).join('')}</div>
          ${field('ABA routing number', { html: `<input data-routing inputmode="numeric" maxlength="9" value="${r}" placeholder="9 digits">`, trail: abaValid(r) && !rErr ? ms('check_circle', 'ok fill') : '', err: rErr, help: abaValid(r) && !rErr ? '✓ Bank of America (Texas)' : '' })}
          ${field('Account number', { html: '<input inputmode="numeric" type="password" value="12344829" maxlength="17">', trail: ms('visibility') })}
          <div class="field"><label>Account age</label>${chipsGroup('acctAge', ['< 3 mo', '3–12 mo', '1–2 yr', '2+ yr'])}</div>
        </div>
        <div class="card pad14">
          <div class="sec-h">3 · Direct deposit & payday</div>
          <div class="seg">${['Yes', 'No'].map((o) => `<button class="${S.dd === o ? 'on' : ''}" data-act="pick" data-k="dd" data-v="${o}">${o === 'Yes' ? 'Direct deposit' : 'Paper check'}</button>`).join('')}</div>
          <div class="field"><label>Next payday</label>${chipsGroup('payday', ['Fri, Dec 19', 'Fri, Jan 2', 'Fri, Jan 16'])}</div>
        </div>
        <div class="card pad14"><div class="sec-h">4 · Time at current job</div>${chipsGroup('tenure', ['< 3 mo', '3–12 mo', '1–2 yr', '2+ yr'])}</div>
        ${soft ? `<div class="warn-note">${ms('info')}<span>LoneStar requires direct deposit and 3+ months tenure. We'll submit to Cedar Lending only.</span></div>` : ''}
      </div>
      <div class="dock solid">${primary(soft || rErr ? 'Submit to Cedar Lending' : 'Submit to 2 lenders', { icon: 'arrow_forward' })}</div>${gest()}`);
  };

  /* 20 Step 6c · Final Delivery & 5s Auto-Redirect */
  SCREENS['20'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Accepted')}
    <div class="chat">
      ${bara([{ t: 'Cedar Lending accepted your request! Review final terms and sign directly on their site.', b: true }])}
      <div class="ans">
        ${lcard('cedar', {
          sub: 'Valid until Dec 22 · No prepayment fee', trail: ['Accepted', 'ok'],
          metrics: [[fmt(Q('cedar').mo) + '/mo', 'Monthly'], ['24 mos', 'Term'], ['18.90%', 'APR']]
        })}
        ${lcard('lone', { sub: "Couldn't match final TX underwriting", trail: ['Not matched', 'neutral'] })}
        ${S.signedIn ? '' : `<div class="card pad14" style="background:var(--bg2)"><div class="row"><img src="${IMG.vault}" style="width:46px;height:46px;object-fit:contain" alt=""><div class="grow"><b style="font-size:14px">Keep this offer for 7 days</b><div class="t12" style="color:var(--ink2)">SSN & bank numbers are never stored.</div></div><button class="btn-o" data-act="go" data-v="26">Save</button></div></div>`}
      </div>
    </div>
    <div class="dock">
      <button class="btn-p" data-act="open-lender" data-v="cedar" data-cd>Continue to Cedar (5s)${ms('open_in_new')}</button>
      ${textbtn('Cancel auto-open', 'cancel-cd', true)}
    </div>${gest()}`);

  /* 21 Chrome Custom Tab */
  SCREENS['21'] = () => `<div class="scr white">${status()}
    <div class="flowbar" style="background:var(--bg2)"><button class="icon-btn" data-act="close-tab">${ms('close')}</button><div class="flow-title"><div class="t"><b>Cedar Lending</b><small>${ms('lock')} cedarlending.com</small></div></div><button class="icon-btn">${ms('more_vert')}</button></div>
    <div class="web">
      <div class="row" style="gap:8px">${tile('C', 'var(--cedar)', 's28')}<b style="font-size:17px;color:var(--cedar)">Cedar Lending</b></div>
      <b style="font-size:22px;letter-spacing:-.01em">Review and sign your loan</b>
      <div class="tila"><div style="grid-column:1/3;font-size:13px;font-weight:700">Truth in Lending Disclosure</div><div><small>Annual percentage rate</small><b>18.90%</b></div><div><small>Finance charge</small><b>$504.00</b></div><div><small>Amount financed</small><b>$3,000.00</b></div><div><small>Total of payments</small><b>$3,504.00</b></div></div>
      <p style="margin:0;font-size:14px;line-height:1.5;color:#444">24 monthly payments of $146.00, starting Jan 19, 2027. $0 prepayment penalty.</p>
      <label style="display:flex;gap:10px;font-size:14px;line-height:1.45;color:#333"><input type="checkbox" style="width:20px;height:20px;margin:0;flex:none"> I have read the loan agreement and agree to sign electronically.</label>
      <button style="height:48px;border-radius:10px;background:var(--cedar);color:#fff;font-size:16px;font-weight:600" data-act="toast" data-v="Final signing happens on the lender's own site.">Sign and accept</button>
    </div>${gest('#fff')}</div>`;

  /* 22 Fallback A · Partner Loan Marketplaces */
  SCREENS['22'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Partner options')}
    <div class="chat">
      ${bara(["Our direct lenders couldn't match this request today. These vetted US partner networks cover 30+ additional lenders.", { t: "Your credit score wasn't affected.", s: true }])}
      <div class="ans">
        ${[['LendNet US', 'var(--nova)', '30+ personal loan lenders · $500–$35k'], ['Pathway Loans', 'var(--bright)', 'Flexible options for fair & building credit']].map(([n, c, d]) => `<div class="lcard"><div class="row">${tile(n[0], c)}<div class="grow"><div class="t15">${n}</div><div class="t12">${d}</div></div><button class="btn-o" data-act="toast" data-v="Opens ${n} in a secure browser tab">Visit${ms('open_in_new')}</button></div></div>`).join('')}
        <div class="row" style="gap:6px;align-items:flex-start">${ms('info')}<span class="t12" style="line-height:1.4">Partner marketplaces operate independently with their own disclosures.</span></div>
      </div>
    </div>
    <div class="dock"><button class="btn-t" data-act="go10">Try a smaller loan amount</button>${textbtn('Start a new search', 'new-search', true)}</div>${gest()}`);

  /* 23 Fallback B · All Declined & No Partner Configured */
  SCREENS['23'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Results')}
    <div class="chat">
      ${bara([{ t: 'We could not match a lender for this request right now.', b: true }, { t: "Soft check only — zero impact on your credit score.", s: true }])}
      <div class="ans">
        <div class="tray">
          ${['Cedar Lending', 'LoneStar (TX)'].map((n) => `<div class="rcard">${tile(n[0], 'var(--ink4)', 's32')}<span class="grow t14" style="color:var(--ink2)">${n}</span><span class="badge neutral">Not matched</span></div>`).join('')}
        </div>
        <div class="sec-h">Ways to improve your match</div>
        <div class="tray">
          ${[['1', 'Try a smaller amount ($1,500)', 'Lower principal matches broader lender tiers', 'smaller'], ['2', 'Verify pre-tax monthly income', 'Include all eligible household income', 'go36'], ['3', 'Free nonprofit credit guidance', 'Certified counselors at NFCC.org', 'nfcc']].map(([n, t, s, a], i) => `<button class="rcard" data-act="${a}"><span class="ico-soft" style="width:28px;height:28px;border-radius:14px;font-size:12.5px;font-weight:700">${n}</span><span class="grow"><b>${t}</b><small>${s}</small></span>${ms(i === 2 ? 'open_in_new' : 'chevron_right', 'chev')}</button>`).join('')}
        </div>
      </div>
    </div>
    <div class="dock">${primary('Try $1,500 instead', { act: 'smaller' })}${textbtn('Edit my details', 'go36', true)}</div>${gest()}`);

  /* 24 & 25 Account Tab (Guest & Signed-in with Layered Trays & Tinted Icon Tiles) */
  const accRow = (ic, t, s, o = {}) => `<button class="rcard" data-act="${o.act || 'toast'}" data-v="${o.v || t}"><span class="ico-soft ${o.mint ? 'mint' : ''}">${ms(ic)}</span><span class="grow"><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span>${o.sw !== undefined ? `<span class="switch ${o.sw ? 'on' : ''}"></span>` : ms('chevron_right', 'chev')}</button>`;

  SCREENS['24'] = () => scr(`${titlebar('Account', 'Not signed in')}
    <div class="body">
      <div class="tray" style="padding:8px">
        <div class="card pad14" style="border:0;box-shadow:none">
          <div class="row" style="gap:13px;align-items:flex-start">
            <img src="${IMG.vault}" style="width:62px;height:62px;object-fit:contain;flex:none" alt="">
            <div class="grow">
              <span class="badge ok" style="margin-bottom:5px">Free 7-day offer vault</span>
              <b style="font-size:16.5px;line-height:1.28;display:block">Save your matched options</b>
              <span class="t12" style="color:var(--ink2);line-height:1.4;display:block;margin-top:3px">Revisit accepted lender links for 7 days. SSN & bank numbers are never stored.</span>
            </div>
          </div>
          <div class="row" style="gap:8px">
            <button class="btn-p" style="flex:1.45;height:46px" data-act="go26">Create free account</button>
            <button class="btn-t" style="flex:1;height:46px;background:var(--bg)" data-act="login">Log in</button>
          </div>
        </div>
      </div>
      <div class="sec-h">Disclosures, privacy & support</div>
      <div class="tray">
        ${accRow('percent', 'Rates & APR (5.99%–35.99%)', '61 days–60 mos representative breakdown', { act: 'disclosures', mint: true })}
        ${accRow('shield', 'Privacy, Terms & FCRA Policy', 'How soft inquiries & direct US lenders work', { act: 'terms' })}
        ${accRow('privacy_tip', 'Do Not Sell or Share My Info', 'CCPA & US state privacy preferences')}
        ${accRow('mail', 'Help & Support', 'support@credybara.com · US Marketplace v3.0')}
      </div>
    </div>${nav('Account')}`);

  SCREENS['25'] = () => scr(`${titlebar('Account')}
    <div class="body" style="gap:11px">
      <div class="card pad14">
        <div class="row">
          <span style="width:42px;height:42px;border-radius:21px;background:var(--mint);color:var(--gink);display:flex;align-items:center;justify-content:center;font-weight:800;flex:none">AR</span>
          <div class="grow">
            <div class="t15">alex.rivera@gmail.com</div>
            <div style="font-size:12px;font-weight:600;color:var(--green);display:flex;align-items:center;gap:4px">${ms('verified', 'fill')}Verified · 7-day vault active</div>
          </div>
          <button class="link" style="font-size:13.5px" data-act="signout">Sign out</button>
        </div>
      </div>
      <div class="sec-h">Security & alerts</div>
      <div class="tray">
        ${[['fingerprint', 'Fingerprint & face unlock', 'Android BiometricPrompt on launch', 'bio'], ['notifications', '7-day offer expiry alerts', 'Notify 24h before offers expire', 'alerts'], ['mail', 'Comparison copy emails', 'Send draft & example summaries', 'emails'], ['trending_down', 'Monthly rate digest', 'Optional market rate updates', 'rates']].map(([i, t, s, k]) => accRow(i, t, s, { sw: S.switches[k], act: 'switch', v: k, mint: k === 'bio' })).join('')}
      </div>
      <div class="sec-h">Disclosures & support</div>
      <div class="tray">
        ${accRow('percent', 'Rates, APR & example', '', { act: 'disclosures' })}
        ${accRow('privacy_tip', 'Do Not Sell or Share My Info')}
        ${accRow('help', 'Help & Support · support@credybara.com')}
      </div>
    </div>${nav('Account')}`);

  /* 26–31 Auth & Biometric Flows */
  const pwOk = () => { const p = ($('[data-pw]') || {}).value || ''; return p.length >= 12 && !/^\d+$/.test(p); };
  SCREENS['26'] = () => S.tab === 'login' ? SCREENS['30']({ noPrompt: true }) : scr(`${pagebar('', true)}
    <div class="body">
      <div class="seg"><button class="on">Create account</button><button data-act="login">Log in</button></div>
      <div><b style="font-family:Manrope,sans-serif;font-size:22px;font-weight:800;letter-spacing:-.02em;display:block">Keep your offers for 7 days</b><span class="t13" style="color:var(--ink2)">We'll email a 6-digit code — SSN & bank numbers are omitted.</span></div>
      ${field('Email address', { attrs: 'type="email" inputmode="email" autocomplete="email" data-email', value: 'alex.rivera@gmail.com' })}
      ${field('Password', { attrs: 'type="password" data-pw autocomplete="new-password"', ph: 'At least 12 characters', help: '12+ characters, not all numbers.' })}
      ${field('Confirm password', { attrs: 'type="password" data-pw2 autocomplete="new-password"', ph: 'Re-enter password' })}
      <button class="consent" data-act="reg-consent">${check(S.regConsent)}<span>I agree to the Credybara <span class="link" data-act="terms">Terms of Use</span> and <span class="link" data-act="terms">Privacy Notice</span>.</span></button>
    </div>
    <div class="dock"><button class="btn-p" data-act="send-code" data-sendcode disabled>Send verification code${ms('arrow_forward')}</button></div>${gest()}`);

  const otpBlock = () => {
    const d = S.otp;
    return `<div class="otp">${[0, 1, 2, 3, 4, 5].map((i) => `<div class="box ${i === Math.min(d.length, 5) && d.length < 6 ? 'on' : ''}">${d[i] || ''}</div>`).join('')}<input data-otp inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="${d}"></div>`;
  };
  SCREENS['27'] = () => {
    const done = S.resend <= 0;
    return scr(`${pagebar('', true)}
      <div class="body">
        <div><b style="font-family:Manrope,sans-serif;font-size:22px;font-weight:800;letter-spacing:-.02em;display:block">Check your email</b><span class="t13" style="color:var(--ink2);line-height:1.4">We sent a 6-digit verification code to alex.rivera@gmail.com.</span></div>
        <div class="row" style="justify-content:space-between"><span style="font-size:13px;font-weight:600;color:var(--ink2)">6-digit code</span>${done ? `<button class="link" style="font-size:13px;display:flex;align-items:center;gap:4px" data-act="resend">${ms('refresh')}Resend code</button>` : `<span data-resend style="font-size:13px;font-weight:500;color:var(--ink4)">Resend in ${S.resend}s</span>`}</div>
        ${otpBlock()}
        <div class="row" style="gap:6px"><span class="t13">Wrong email?</span><button class="link" style="font-size:13px" data-act="go26">Change email</button></div>
        <button class="consent" data-act="reg-consent">${check(S.regConsent)}<span>I agree to the Credybara <span class="link" data-act="terms">Terms of Use</span> and <span class="link" data-act="terms">Privacy Notice</span>.</span></button>
      </div>
      <div class="dock">${primary('Verify & create account', { act: 'verify', disabled: !(S.otp.length === 6 && S.regConsent) })}</div>${gest()}`);
  };
  SCREENS['28'] = SCREENS['27'];

  SCREENS['29'] = () => scr(`${pagebar('', true)}
    <div class="body" style="padding:20px 22px 12px;gap:15px">
      <div class="state"><img src="${IMG.s5}" alt=""><h2>Unlock with fingerprint or face</h2><p>Access your saved 7-day loan offers instantly using Android system biometrics.</p></div>
      <div class="tray">${[['shield', 'Biometric credentials stay inside Android hardware'], ['visibility_off', 'Credybara never sees or stores your biometric data'], ['no_photography', 'Uses system BiometricPrompt — no camera permission']].map(([i, t]) => `<div class="rcard"><span class="ico-soft mint">${ms(i)}</span><span class="t13" style="color:var(--ink);font-weight:600">${t}</span></div>`).join('')}</div>
    </div>
    <div class="dock">${primary('Enable biometric unlock', { act: 'bio-on' })}${textbtn('Not now', 'bio-skip', true)}</div>${gest()}`);

  SCREENS['30'] = (o = {}) => scr(`${pagebar('', true)}
    <div class="body">
      <div class="seg"><button data-act="go26c">Create account</button><button class="on">Log in</button></div>
      <b style="font-family:Manrope,sans-serif;font-size:22px;font-weight:800;letter-spacing:-.02em">Welcome back</b>
      ${field('Email', { attrs: 'type="email" inputmode="email" autocomplete="email"', value: 'alex.rivera@gmail.com' })}
      ${field('Password', { attrs: 'type="password" data-loginpw autocomplete="current-password"', ph: 'Enter password', trail: '<button class="act" data-act="forgot">Forgot?</button>' })}
      ${S.bio ? `<button class="btn-x" data-act="show-prompt">${ms('fingerprint')}Sign in with fingerprint or face</button>` : ''}
    </div>
    <div class="dock">${primary('Log in', { act: 'do-login' })}</div>${gest()}
    ${S.bio && !o.noPrompt ? `<div class="scrim" data-act="close-sheet"></div><div class="sheet" style="padding:22px 24px 0;gap:15px;align-items:center;text-align:center"><div class="row" style="gap:8px"><img src="${IMG.mascot}" style="width:24px;height:24px" alt=""><span class="t12" style="font-weight:600">Credybara · Android BiometricPrompt</span></div><div style="width:100%;text-align:left"><b style="font-size:20px;display:block">Verify your identity</b><span class="t13">alex.rivera@gmail.com</span></div><button class="bio-circle" data-act="bio-pass" aria-label="Authenticate">${ms('fingerprint')}</button><span style="font-size:13.5px;color:var(--ink2)">Touch fingerprint sensor or glance at front camera</span><div class="row" style="width:100%;justify-content:space-between;padding:4px 0 8px"><button class="link" style="font-size:14.5px" data-act="close-sheet">Cancel</button><button class="link" style="font-size:14.5px" data-act="close-sheet-focus">Use password</button></div>${gest('#fff')}</div>` : ''}`);

  SCREENS['31'] = () => scr(`${pagebar('Reset password')}
    <div class="body" style="padding:26px 24px 12px"><div class="state"><img src="${IMG.s4}" alt=""><h2>Check your email</h2><p>If an account exists for alex.rivera@gmail.com, we sent a password reset link. Check inbox or spam.</p></div></div>
    <div class="dock">${primary('Open email app', { act: 'toast-mail' })}<button class="btn-x" data-act="resend-link" data-resendlink>${ms('refresh')}Resend reset link</button>${textbtn('Back to log in', 'login', true)}</div>${gest()}`);

  /* 32–36 Polling, Timeout, No-Match, Sensitive Interception, Form Errors */
  SCREENS['32'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Checking')}
    <div class="body" style="padding:12px 18px 12px;gap:12px">
      <div class="card pad" style="align-items:center;text-align:center">
        <div class="state" style="padding-top:0">
          <img src="${IMG.s1}" alt="">
          <h2>Checking your options…</h2>
          <p>Reviewing ${fmt(S.amount)} with your 2 selected providers. Soft inquiry only — zero impact on credit.</p>
        </div>
        <div class="poll-bar"><i data-pollbar></i></div>
      </div>
      <div class="tray">
        <div class="rcard">
          ${tile('C', LENDERS.cedar.color, 's32')}
          <div class="grow"><b>Cedar Lending</b><small>Estimate verified</small></div>
          <span class="badge ok" data-poll="cedar">Ready ✓</span>
        </div>
        <div class="rcard">
          ${tile('L', LENDERS.lone.color, 's32')}
          <div class="grow"><b>LoneStar (TX)</b><small>Verifying TX eligibility (~5s)…</small></div>
          <span class="badge warn" data-poll="lone">Pending…</span>
        </div>
      </div>
      ${assure('Tapping Check status below never submits twice.', true)}
    </div>
    <div class="dock">${primary('Check request status', { act: 'check-status', leadIcon: 'refresh' })}</div>${gest()}`);

  SCREENS['33'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Connection')}
    <div class="body" style="padding:22px 22px 12px;gap:15px">
      <div class="state"><img src="${IMG.s2}" alt=""><h2>Connection timed out</h2><p>A lender response took too long. This is a network timeout — not a credit decline.</p></div>
      <span class="pill-ok">${ms('check_circle', 'fill')}Your request is safely saved on this phone</span>
    </div>
    <div class="dock">${primary('Check request status', { act: 'check-status', leadIcon: 'refresh' })}${textbtn('Back to Home', 'tab-home', true)}</div>${gest()}`);

  SCREENS['34'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Results')}
    <div class="body" style="padding:22px 20px 12px;gap:15px">
      <div class="state"><img src="${IMG.s3}" alt=""><h2>No matching options yet</h2><p>Nothing was sent to any lender and your credit score wasn't affected.</p></div>
      <div class="tray">
        <button class="rcard" data-act="smaller">
          <span class="ico-soft mint">${ms('trending_down')}</span>
          <span class="grow"><b>Try $1,500 instead of ${fmt(S.amount)}</b><small>Smaller requests qualify across more direct lenders</small></span>
          ${ms('chevron_right', 'chev')}
        </button>
      </div>
    </div>
    <div class="dock">${primary('Try $1,500 instead', { act: 'smaller' })}${textbtn('Review my details', 'go36', true)}</div>${gest()}`);

  SCREENS['35'] = () => SCREENS['07']({ blocked: true, value: 'I need $3,000. My SSN is 512-55-6789' });

  SCREENS['36'] = () => scr(`${flowbar(5, 'Step 5 of 6 · About you')}
    <div class="chat">
      <div data-err-intro>${bara(['Please fix the highlighted fields below before we continue.'])}</div>
      <div class="card pad14">
        <div class="row" style="gap:10px;align-items:flex-start">${field('First name', { value: 'Alex', attrs: 'autocomplete="given-name"' })}${field('Last name', { value: 'Rivera', attrs: 'autocomplete="family-name"' })}</div>
        <div data-f="dob">${field('Date of birth', { attrs: 'inputmode="numeric" data-dob maxlength="10" placeholder="MM/DD/YYYY"', value: '05/01/2010', err: 'You must be 18 or older to apply.' })}</div>
        <div data-f="phone">${field('US mobile number', { attrs: 'type="tel" inputmode="tel" data-phone', value: '(112) 555-0142', err: "US area codes can't start with 0 or 1." })}</div>
        <div class="field" data-f="mil"><label>Active-duty military or dependent (MLA)?</label><div class="chips-f" data-mil>${['Yes', 'No'].map((o) => `<button class="chip" data-act="mil" data-v="${o}" style="height:42px;background:var(--errBg);border:1.5px solid var(--err);color:var(--ink)">${o}</button>`).join('')}</div><div class="emsg" data-milerr>${ms('error')}<span>Select Yes or No.</span></div></div>
      </div>
    </div>
    <div class="dock solid">${primary('Save & continue', { act: 'validate36' })}</div>${gest()}`);

  /* ---------- router ---------- */
  const SPEC = { '13': '13', '14': '13', '15': '13' };
  function go(id, o = {}) {
    clearTimers();
    if (!o.noHistory && cur !== id) prev.push(cur);
    cur = id;
    const base = SPEC[id] || id;
    app.innerHTML = SCREENS[base]();
    app.firstElementChild.classList.add('fade-in');
    after(id, o);
    markDir();
    try { history.replaceState(null, '', '#s=' + id); } catch (e) {}
  }
  const homeId = () => ({ A: '02', B: '03', C: '04', D: '05' }[S.homeState]);
  function back() { const p = prev.pop(); if (!p || p === '01') go(homeId(), { noHistory: true }); else go(p, { noHistory: true }); }

  function after(id, o = {}) {
    const ta = $('[data-composer]');
    if (ta) {
      const fit = () => {
        ta.style.height = '36px';
        const sh = ta.value ? ta.scrollHeight : 36;
        ta.style.height = Math.min(sh, 92) + 'px';
        ta.style.overflowY = sh > 92 ? 'auto' : 'hidden';
        const sb = $('[data-act=send]');
        if (sb) sb.classList.toggle('on', ta.value.trim().length > 0 && !$('.composer.err'));
      };
      ta.addEventListener('input', fit);
      fit();
      ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    }
    if (id === '01') later(() => go(homeId(), { noHistory: true }), 1400);
    if (id === '07' || id === '35') {
      if (id === '07') later(() => ta && ta.focus(), 250);
      if (id === '35') ta.addEventListener('input', () => { if (!sensitive(ta.value)) go('07', { noHistory: true, keep: ta.value }); });
    }
    if (id === '10') bindAmount();
    if (id === '13' || id === '14' || id === '15' || id === '18') {
      bindSticky(id === '18');
      if (id === '14') ask('Why is Cedar cheaper?', { hold: true });
      if (id === '15') { ask('Why is Cedar cheaper?', { instant: true }); ask('Any prepayment penalty?', { instant: true }); }
    }
    if (id === '16' || id === '17') bindSsn();
    if (id === '19') {
      const r = $('[data-routing]');
      r.addEventListener('input', () => {
        r.value = r.value.replace(/\D/g, '').slice(0, 9);
        S.routing = r.value;
        if (r.value.length === 9 || r.value.length === 0) {
          go('19', { noHistory: true });
          const nr = $('[data-routing]'); nr.focus(); nr.setSelectionRange(9, 9);
        }
      });
    }
    if (id === '20') startCountdown();
    if (id === '26') bindRegister();
    if (id === '27' || id === '28') bindOtp(id);
    if (id === '32') poll(o.holdPoll);
    if (id === '36') bind36();
    if (id === '09') { const inp = $('[data-editval]'); later(() => inp && inp.focus(), 200); }
  }

  /* ---------- behaviours ---------- */
  const toastEl = document.getElementById('toast');
  let toastT;
  function toast(t) { toastEl.textContent = t; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2200); }
  const sensitive = (t) => /\b\d{3}[- ]?\d{2}[- ]?\d{4}\b/.test(t) || /\d{13,19}/.test(t.replace(/[\s-]/g, '')) || /(routing|account)\D{0,12}\d{8,17}/i.test(t);

  function parsePlan(t) {
    const amt = t.match(/\$?\s?(\d{1,2}(?:,\d{3})+|\d{3,5}|\d+(?:\.\d)?k)\b/i);
    if (amt && !/(\d+)\s*(?:\/|a|per)\s*mo/i.test(amt[0])) {
      let v = amt[1].toLowerCase();
      v = v.endsWith('k') ? parseFloat(v) * 1000 : parseInt(v.replace(/,/g, ''), 10);
      if (v >= 300) S.amount = Math.min(35000, Math.max(500, Math.round(v / 100) * 100));
    }
    const bud = t.match(/\$?(\d{2,4})\s*(?:\/|a|per)\s*mo/i) || t.match(/(?:under|around|about)\s*\$?(\d{2,4})(?:\s*(?:\/|a|per)?\s*mo|\b)/i);
    if (bud && +bud[1] < 2000) S.budget = parseInt(bud[1], 10);
    if (/card/i.test(t)) S.purpose = 'cards';
    else if (/emergenc|urgent/i.test(t)) S.purpose = 'cash';
    else if (/repair|home|car|auto/i.test(t)) S.purpose = 'home';
    else if (/bill|rent/i.test(t)) S.purpose = 'bills';
    if (/fair/i.test(t)) S.credit = 'fair';
    else if (/good/i.test(t)) S.credit = 'good';
    else if (/excellent/i.test(t)) S.credit = 'excellent';
    if (/fast|12\s*mo/i.test(t)) S.priority = 'fast';
    else if (/total\s*cost/i.test(t)) S.priority = 'cost';
  }

  function send() {
    const ta = $('[data-composer]'); if (!ta) return; const t = ta.value.trim(); if (!t) return;
    if (sensitive(t)) { go('35', { noHistory: true }); const n = $('[data-composer]'); n.value = t; n.focus(); return; }
    if (['07', '02', '03', '05'].includes(cur)) { S.plan = t; parsePlan(t); go('08'); return; }
    if (cur === '08' || cur === '09') { S.plan = t; parsePlan(t); go('08', { noHistory: true }); toast('Plan updated'); return; }
    if (cur === '10') { parsePlan(t); go('11'); return; }
    if (cur === '11') { parsePlan(t); S.prioPicked = true; go('12'); return; }
    if (cur === '12') {
      if (/\?|hurt|affect|score|apr/i.test(t)) {
        ta.value = ''; ta.dispatchEvent(new Event('input'));
        toast('Checking options uses a soft inquiry — zero impact on your score.');
        return;
      }
      parsePlan(t); S.creditPicked = true; go('13'); return;
    }
    if ($('[data-qa]')) { ta.value = ''; ta.dispatchEvent(new Event('input')); ask(t); return; }
    ta.value = ''; ta.dispatchEvent(new Event('input')); toast('Bara noted that preference');
  }

  function ask(q, o = {}) {
    const chat = $('[data-qa]'); if (!chat) return;
    const sugg = chat.querySelector('.sugg');
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;flex-direction:column;gap:10px';
    wrap.innerHTML = user(q) + (o.instant ? '' : typing());
    chat.insertBefore(wrap, sugg);
    S.qa.push(q);
    if (q === 'Why is Cedar cheaper?') {
      ANSWERS[q] = `Cedar's 18.90% APR costs ${fmt(Q('cedar').cost)} in interest & fees over 24 months vs. Brightpath's ${fmt(Q('bright').cost)} — saving you ${fmt(Q('bright').cost - Q('cedar').cost)}${S.budget && Q('cedar').mo <= S.budget ? ` while staying within your $${S.budget}/mo budget` : ''}.`;
    }
    const answer = ANSWERS[q] || 'Based on these examples, Cedar offers the lowest monthly payment and total cost. Final APR is confirmed on each lender site.';
    const isSaved = cur === '06';
    const finish = () => {
      const tm = wrap.querySelector('.typing-msg'); if (tm) tm.remove();
      const a = document.createElement('div');
      a.innerHTML = bara([answer, { t: isSaved ? 'Based on your saved offers · Not a new credit pull.' : 'Based on illustrative examples · Not a loan offer.', s: true }]);
      wrap.appendChild(a.firstElementChild);
      chat.scrollTop = chat.scrollHeight;
      const sb = $('[data-act=send]'); if (sb) { sb.classList.remove('on'); sb.querySelector('.ms').textContent = 'arrow_upward'; }
      if (cur === '14') { cur = '15'; markDir(); }
    };
    chat.scrollTop = chat.scrollHeight;
    if (o.instant) return finish();
    const sb = $('[data-act=send]'); if (sb) { sb.classList.add('on'); sb.querySelector('.ms').textContent = 'stop'; }
    if (cur === '13') { cur = '14'; markDir(); }
    if (!o.hold) later(finish, 1400);
  }

  function bindSticky(isPre) {
    const cards = $('[data-cards]'), chat = $('[data-qa]'), slot = $('[data-sticky-slot]');
    const targetBtn = cards ? (cards.querySelector('.btn-p') || cards) : null;
    if (!targetBtn || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => {
      const show = !e.isIntersecting && e.boundingClientRect.top < e.rootBounds.top + 12;
      if (show && !slot.firstChild) {
        const mapObj = isPre ? S.preSel : S.sel;
        const n = Object.values(mapObj).filter(Boolean).length;
        const names = Object.keys(mapObj).filter((k) => mapObj[k]).map((k) => k === 'cedar' ? `Cedar (${fmt(Q('cedar').mo)}/mo)` : LENDERS[k].short).join(' · ');
        slot.innerHTML = `<div class="sticky-sel"><div class="grow"><b style="font-size:13.5px;color:var(--gink);display:block">${n} selected</b><span class="t12" style="color:var(--ink2)">${names || 'Tap Cards to choose'}</span></div><button class="link" style="display:flex;align-items:center;gap:3px;font-size:13px;padding:6px 8px" data-act="to-cards">${ms('arrow_upward')}Cards</button><button class="btn-sm" data-act="next" ${n ? '' : 'disabled'}>Continue</button></div>`;
      }
      if (!show && slot.firstChild) slot.innerHTML = '';
    }, { root: chat, threshold: 0 });
    io.observe(targetBtn);
  }

  function bindAmount() {
    const r = $('[data-range]');
    const upd = () => {
      S.amount = +r.value;
      r.style.setProperty('--p', ((S.amount - 500) / 34500) * 100 + '%');
      $('[data-amt]').textContent = fmt(S.amount);
      $('[data-amtbtn]').innerHTML = `Continue with ${fmt(S.amount)}${ms('arrow_forward')}`;
      $$('[data-act=amt]').forEach((c) => c.classList.toggle('sel', +c.dataset.v === S.amount));
    };
    r.addEventListener('input', upd);
  }

  function bindSsn() {
    const inp = $('[data-ssn]'); if (!inp) return;
    inp.addEventListener('input', () => {
      const digits = inp.value.replace(/\D/g, '');
      if (inp.value.includes('•')) {
        const kept = S.ssn.slice(0, inp.value.replace(/[^•\d]/g, '').length);
        S.ssn = (kept + digits).slice(0, 9);
      } else S.ssn = digits.slice(0, 9);
      const pos = S.ssn.length;
      inp.value = ssnDisplay();
      refresh16();
      inp.setSelectionRange(inp.value.length, inp.value.length);
      if (pos === 9 && !ssnOk()) go(cur, { noHistory: true });
    });
  }
  const refresh16 = () => { const b = $('[data-ssnbtn]'); if (b) b.disabled = !(ssnOk() && S.consent); };

  function startCountdown() {
    let n = 5; const b = $('[data-cd]');
    const draw = () => { if (b) b.innerHTML = `Continue to Cedar (${n}s)${ms('open_in_new')}`; };
    draw();
    const stop = () => { clearTimers(); if (b) b.innerHTML = `Continue to Cedar${ms('open_in_new')}`; const c = $('[data-act=cancel-cd]'); if (c) c.remove(); };
    every(() => { n -= 1; if (n <= 0) { S.homeState = 'C'; go('21'); } else draw(); }, 1000);
    $('.chat').addEventListener('scroll', stop, { once: true });
    document.addEventListener('visibilitychange', stop, { once: true });
    window._stopCd = stop;
  }

  function bindRegister() {
    const chk = () => {
      const pw = $('[data-pw]').value, pw2 = $('[data-pw2]').value, em = $('[data-email]').value;
      $('[data-sendcode]').disabled = !(pwOk() && pw === pw2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) && S.regConsent);
    };
    $$('.inp input').forEach((i) => i.addEventListener('input', chk)); chk(); window._chkReg = chk;
  }

  function bindOtp() {
    const inp = $('[data-otp]');
    later(() => inp && inp.focus(), 200);
    inp.addEventListener('input', () => {
      S.otp = inp.value.replace(/\D/g, '').slice(0, 6); inp.value = S.otp;
      $$('.otp .box').forEach((b, i) => { b.textContent = S.otp[i] || ''; b.classList.toggle('on', i === Math.min(S.otp.length, 5) && S.otp.length < 6); });
      $('[data-act=verify]').disabled = !(S.otp.length === 6 && S.regConsent);
    });
    if (S.resend > 0) every(() => {
      S.resend -= 1;
      const el = $('[data-resend]');
      if (S.resend <= 0) { cur = '28'; go('28', { noHistory: true }); }
      else if (el) el.textContent = `Resend in ${S.resend}s`;
    }, 1000);
  }

  function poll(hold) {
    const bar = $('[data-pollbar]');
    if (hold) return;
    later(() => { if (bar) bar.style.width = '88%'; const el = $('[data-poll=lone]'); if (el) { el.className = 'badge ok'; el.textContent = 'Ready ✓'; } }, 1100);
    later(() => {
      const target = { matched: '18', partner: '22', declined: '18', timeout: '33', nomatch: '34' }[S.sim];
      go(target, { noHistory: true });
    }, 2300);
  }

  function bind36() {
    const dob = $('[data-dob]'), ph = $('[data-phone]');
    dob.addEventListener('input', () => { let d = dob.value.replace(/\D/g, '').slice(0, 8); dob.value = d.replace(/^(\d{2})(\d{0,2})(\d{0,4}).*/, (m, a, b, c) => [a, b, c].filter(Boolean).join('/')); });
    ph.addEventListener('input', () => { let d = ph.value.replace(/\D/g, '').slice(0, 10); ph.value = d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d; });
    const clr = (wrap) => { const inp = wrap.querySelector('.inp'); inp && inp.classList.remove('err'); const e = wrap.querySelector('.emsg'); e && e.remove(); };
    dob.addEventListener('focus', () => clr($('[data-f=dob]')));
    ph.addEventListener('focus', () => clr($('[data-f=phone]')));
  }

  function validate36() {
    const dob = $('[data-dob]').value, ph = $('[data-phone]').value.replace(/\D/g, '');
    const errs = [];
    const m = dob.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    let dobErr = '';
    if (!m) dobErr = 'Use MM/DD/YYYY, e.g. 04/18/1991.';
    else { const age = (new Date(2026, 11, 17) - new Date(+m[3], +m[1] - 1, +m[2])) / 31557600000; if (age < 18) dobErr = 'You must be 18 or older to apply.'; }
    let phErr = ph.length !== 10 ? 'Enter a 10-digit US mobile number.' : /^[01]/.test(ph) ? "US area codes can't start with 0 or 1." : '';
    const setErr = (key, msg) => {
      const w = $(`[data-f=${key}]`); const inp = w.querySelector('.inp'); const old = w.querySelector('.emsg'); old && old.remove();
      if (msg) { inp.classList.add('err'); w.querySelector('.field').insertAdjacentHTML('beforeend', `<div class="emsg">${ms('error')}<span>${msg}</span></div>`); errs.push(w); }
      else inp.classList.remove('err');
    };
    setErr('dob', dobErr); setErr('phone', phErr);
    if (!S.mil) errs.push($('[data-f=mil]'));
    if (errs.length) { errs[0].scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    toast('Details saved'); go('16');
  }

  /* ---------- actions ---------- */
  const ACT = {
    'skip-splash': () => go(homeId(), { noHistory: true }),
    back,
    exit: () => {
      if (['13', '14', '15', '16', '17', '18', '19', '07', '08', '09', '10', '11', '12', '36', '35'].includes(cur)) {
        S.homeState = 'B'; toast('Draft saved on this phone');
      }
      prev = []; go(homeId(), { noHistory: true });
    },
    'tab-home': () => { prev = []; go(homeId(), { noHistory: true }); },
    'tab-account': () => { prev = []; go(S.signedIn ? '25' : '24', { noHistory: true }); },
    signin: () => { S.tab = 'login'; go('30'); },
    login: () => { S.tab = 'login'; go('30'); },
    purpose: (v) => { S.purpose = v; S.amount = PURPOSES.find((p) => p[0] === v)[4]; go('10'); },
    'quick-plan': (v) => { S.plan = v; parsePlan(v); if (cur === '10') { go('11'); return; } if (cur === '11') { S.prioPicked = true; go('12'); return; } go('08'); },
    'credit-chip': (v) => {
      if (/affect|hurt/i.test(v)) { toast('Soft inquiry only — checking never affects your credit score.'); return; }
      S.credit = 'fair'; S.creditPicked = true; go('13');
    },
    'tweak-plan': (v) => { S.plan = v; parsePlan(v); go('08', { noHistory: true }); toast('Updated: ' + v); },
    resume: () => go('12'),
    'new-search': () => { S = Object.assign(init(), { signedIn: S.signedIn }); prev = []; toast('Started a fresh loan check'); go('02', { noHistory: true }); },
    fresh: () => { S.ssn = ''; S.consent = false; go('16'); },
    go10: () => go('10'),
    'open-lender': () => { if (window._stopCd) window._stopCd(); S.homeState = 'C'; go('21'); },
    'close-tab': () => { window._stopCd = null; back(); },
    go: (v) => go(v),
    go26: () => { S.tab = 'create'; go('26'); },
    go26c: () => { S.tab = 'create'; go('26', { noHistory: true }); },
    go36: () => go('36'),
    example: (v) => { const ta = $('[data-composer]'); ta.value = v; ta.dispatchEvent(new Event('input')); ta.focus(); },
    append: (v) => { const ta = $('[data-composer]'); ta.value = (ta.value.trim() || 'I need $3,000') + v; ta.dispatchEvent(new Event('input')); ta.focus(); },
    strip: () => {
      const ta = $('[data-composer]');
      const t = ta.value.replace(/(my\s+)?(ssn|social security( number)?)( is)?\s*/ig, '').replace(/\b\d{3}[- ]?\d{2}[- ]?\d{4}\b/g, '').replace(/\d{13,19}/g, '').replace(/\s*[.,]\s*$/, '').replace(/\s{2,}/g, ' ').trim();
      go('07', { noHistory: true });
      const n = $('[data-composer]'); n.value = t; n.dispatchEvent(new Event('input')); n.focus();
    },
    send,
    'edit-field': (v) => {
      if (v === 'purpose') { go('10'); return; }
      if (v === 'credit') { go('12'); return; }
      if (v === 'term') { toast('Payoff term is compared in Step 4'); return; }
      S.editField = v; go('09', { noHistory: true });
    },
    preset: (v) => {
      const n = +v;
      if (S.editField === 'amount') S.amount = n; else S.budget = n;
      const inp = $('[data-editval]'); inp.value = n || '';
      $$('[data-act=preset]').forEach((c) => c.classList.toggle('sel', +c.dataset.v === n));
    },
    'sheet-done': () => {
      const v = parseInt(($('[data-editval]') || {}).value, 10);
      if (S.editField === 'amount' && v) S.amount = Math.min(35000, Math.max(500, v));
      if (S.editField === 'budget') S.budget = v || 0;
      go('08', { noHistory: true });
    },
    'confirm-ok': () => go('12'),
    'amt-': () => { S.amount = Math.max(500, S.amount - 500); go('10', { noHistory: true }); },
    'amt+': () => { S.amount = Math.min(35000, S.amount + 500); go('10', { noHistory: true }); },
    amt: (v) => { S.amount = +v; go('10', { noHistory: true }); },
    prio: (v, el) => {
      S.priority = v; S.prioPicked = true;
      $$('[data-act=prio]').forEach((b) => {
        const on = b === el;
        b.classList.toggle('sel', on);
        b.querySelector('.radio').classList.toggle('on', on);
      });
      clearTimers();
      later(() => go('12'), 180);
    },
    credit: (v, el) => {
      S.credit = v; S.creditPicked = true;
      $$('[data-act=credit]').forEach((b) => {
        const on = b === el;
        b.classList.toggle('sel', on);
        b.querySelector('.radio').classList.toggle('on', on);
      });
      clearTimers();
      later(() => go('13'), 180);
    },
    sel: (v, el) => {
      S.sel[v] = !S.sel[v];
      el.classList.toggle('sel', S.sel[v]);
      el.querySelector('.check').classList.toggle('on', S.sel[v]);
      const b = $('[data-cntbtn]');
      b.innerHTML = `Check real options (${selCount()})${ms('arrow_forward')}`;
      b.disabled = !selCount();
    },
    ask: (v) => ask(v),
    'to-cards': () => $('[data-cards]').scrollIntoView({ behavior: 'smooth', block: 'start' }),
    'ssn-eye': () => { S.ssnShow = !S.ssnShow; go(cur, { noHistory: true }); },
    consent: (v, el, e) => { if (e.target.closest('[data-act=terms]')) return; S.consent = !S.consent; el.querySelector('.check').classList.toggle('on', S.consent); refresh16(); },
    terms: (v, el, e) => { e.stopPropagation(); app.firstElementChild.insertAdjacentHTML('beforeend', termsSheet()); if (cur === '16') { cur = '17'; markDir(); } },
    'close-sheet': () => { $$('.scrim, .sheet').forEach((n) => n.remove()); if (cur === '17') { cur = '16'; markDir(); } },
    'close-sheet-focus': () => { $$('.scrim, .sheet').forEach((n) => n.remove()); const p = $('[data-loginpw]'); p && p.focus(); },
    presel: (v) => { S.preSel[v] = !S.preSel[v]; const keep = $('.chat') ? $('.chat').scrollTop : 0; go('18', { noHistory: true }); if ($('.chat')) $('.chat').scrollTop = keep; },
    pick: (v, el) => { S[el.dataset.k] = v; const keep = $('.chat').scrollTop; go(cur, { noHistory: true }); $('.chat').scrollTop = keep; },
    'cancel-cd': () => window._stopCd && window._stopCd(),
    smaller: () => { S.amount = 1500; toast('Amount updated to $1,500'); go('10'); },
    nfcc: () => toast('Opens NFCC.org in a secure browser tab'),
    toast: (v) => toast(v),
    'toast-mail': () => toast('Opens your email app'),
    disclosures: () => { $$('.scrim, .sheet').forEach((n) => n.remove()); app.firstElementChild.insertAdjacentHTML('beforeend', softSheet()); },
    switch: (v, el) => { S.switches[v] = !S.switches[v]; el.querySelector('.switch').classList.toggle('on', S.switches[v]); if (v === 'alerts' && S.switches[v]) toast('Android notification permission enabled'); },
    signout: () => { S.signedIn = false; S.homeState = 'A'; prev = []; go('24', { noHistory: true }); },
    'reg-consent': (v, el, e) => {
      if (e.target.closest('[data-act=terms]')) return;
      S.regConsent = !S.regConsent;
      el.querySelector('.check').classList.toggle('on', S.regConsent);
      if (window._chkReg && cur === '26') window._chkReg();
      const vb = $('[data-act=verify]'); if (vb) vb.disabled = !(S.otp.length === 6 && S.regConsent);
    },
    'send-code': () => { S.resend = 42; S.otp = ''; go('27'); },
    resend: () => { S.resend = 60; toast('New verification code sent'); go('27', { noHistory: true }); },
    verify: () => { if (S.otp === '000000') { toast("Code didn't match — check inbox or resend"); return; } S.signedIn = true; go('29'); },
    'bio-on': () => { S.switches.bio = true; S.bio = true; toast('Biometric unlock enabled'); prev = []; go(S.homeState === 'C' ? '04' : '25', { noHistory: true }); },
    'bio-skip': () => { prev = []; go('25', { noHistory: true }); },
    'show-prompt': () => go('30', { noHistory: true }),
    'bio-pass': () => { S.signedIn = true; toast('Signed in with biometrics'); S.homeState = S.homeState === 'A' ? 'C' : S.homeState; prev = []; go(homeId(), { noHistory: true }); },
    'do-login': () => { const p = $('[data-loginpw]'); if (!p.value) { p.closest('.inp').classList.add('err'); toast('Enter your password'); return; } S.signedIn = true; go('29'); },
    forgot: () => go('31'),
    'resend-link': (v, el) => {
      let n = 60; el.disabled = true; el.style.color = 'var(--ink4)'; toast('Reset link sent again');
      const t = every(() => { n -= 1; el.innerHTML = n > 0 ? `Resend in ${n}s` : `${ms('refresh')}Resend reset link`; if (n <= 0) { clearInterval(t); el.disabled = false; el.style.color = ''; } }, 1000);
    },
    'check-status': () => { S.sim = 'matched'; go('18'); },
    mil: (v) => {
      S.mil = v;
      $$('[data-mil] .chip').forEach((c) => { const on = c.dataset.v === v; c.className = 'chip' + (on ? ' sel' : ''); c.style.cssText = 'height:42px'; });
      const e = $('[data-milerr]'); e && e.remove();
    },
    validate36,
    next: () => {
      if ((cur === '16' || cur === '17') && !(ssnOk() && S.consent)) return;
      if ((cur === '16' || cur === '17') && S.sim === 'partner') { go('32'); return; }
      const flow = { '10': '11', '11': '12', '12': '13', '13': '16', '14': '16', '15': '16', '16': '32', '17': '32', '18': S.preSel.lone ? '19' : '20', '19': S.sim === 'declined' ? (S.partner ? '22' : '23') : '20' };
      go(flow[cur] || homeId());
    }
  };

  app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el || !app.contains(el)) return;
    const a = el.dataset.act;
    if (ACT[a]) { e.preventDefault(); ACT[a](el.dataset.v, el, e); }
  });

  /* ---------- directory & simulators ---------- */
  const JUMP = {
    '02': () => { S.homeState = 'A'; S.signedIn = false; },
    '03': () => { S.homeState = 'B'; },
    '04': () => { S.homeState = 'C'; S.signedIn = true; },
    '05': () => { S.homeState = 'D'; S.signedIn = true; },
    '06': () => { S.homeState = 'C'; S.signedIn = true; },
    '11': () => { S.prioPicked = true; }, '12': () => { S.creditPicked = true; },
    '13': () => { S.qa = []; }, '14': () => { S.qa = []; }, '15': () => { S.qa = []; },
    '16': () => { S.ssn = '512446742'; S.consent = true; },
    '17': () => { S.ssn = '512446742'; S.consent = true; },
    '19': () => { S.routing = '111000025'; },
    '22': () => { S.sim = 'partner'; },
    '23': () => { S.sim = 'declined'; },
    '24': () => { S.signedIn = false; },
    '25': () => { S.signedIn = true; },
    '26': () => { S.tab = 'create'; S.regConsent = false; },
    '27': () => { S.resend = 42; S.otp = '4829'; S.regConsent = true; },
    '28': () => { S.resend = 0; S.otp = '482916'; S.regConsent = true; },
    '30': () => { S.bio = true; S.tab = 'login'; },
    '32': () => { S.sim = 'matched'; },
    '33': () => { S.sim = 'timeout'; },
    '34': () => { S.sim = 'nomatch'; }
  };
  function jump(id) {
    prev = [];
    (JUMP[id] || (() => {}))();
    go(id, { noHistory: true, holdPoll: id === '32' });
    if (id === '17') app.firstElementChild.insertAdjacentHTML('beforeend', termsSheet());
    closeDir();
  }
  function dirHTML() {
    return GROUPS.map(([g, a, b]) => `<h2>${g}</h2>` + Array.from({ length: b - a + 1 }, (_, i) => {
      const id = String(a + i).padStart(2, '0');
      return `<button class="dir-item" data-jump="${id}"><b>${id}</b>${TITLES[id]}</button>`;
    }).join('')).join('');
  }
  function simHTML() {
    return `<h2>Step 6 预审结果模拟</h2><div class="sim">${[['matched', '匹配成功 → 18'], ['partner', '贷超兜底 → 22'], ['declined', '投递全拒 → 23'], ['timeout', '连接超时 → 33'], ['nomatch', '无匹配 → 34']].map(([k, l]) => `<button data-sim="${k}" class="${S.sim === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  }
  function markDir() {
    document.querySelectorAll('.dir-item').forEach((d) => d.classList.toggle('on', d.dataset.jump === cur));
    document.querySelectorAll('[data-sim]').forEach((d) => d.classList.toggle('on', d.dataset.sim === S.sim));
  }
  document.getElementById('side-dir').innerHTML = simHTML() + dirHTML();
  document.getElementById('sheet-dir').innerHTML = simHTML() + dirHTML();
  document.addEventListener('click', (e) => {
    const j = e.target.closest('[data-jump]'); if (j) jump(j.dataset.jump);
    const s = e.target.closest('[data-sim]'); if (s) { S.sim = s.dataset.sim; S.partner = S.sim === 'partner'; markDir(); toast('Step 6 模拟：' + s.textContent); }
  });
  const dirSheet = document.getElementById('dir-sheet');
  document.getElementById('dir-fab').addEventListener('click', () => dirSheet.classList.add('open'));
  dirSheet.addEventListener('click', (e) => { if (e.target === dirSheet || e.target.closest('.close')) closeDir(); });
  function closeDir() { dirSheet.classList.remove('open'); }
  document.getElementById('reset').addEventListener('click', () => { S = init(); prev = []; go('01', { noHistory: true }); });

  /* ---------- responsive mobile/desktop layout ---------- */
  const isMobile = () => matchMedia('(max-width: 768px)').matches || (matchMedia('(pointer: coarse)').matches && innerWidth < 900);
  const phone = document.getElementById('phone');
  function layout() {
    const mob = isMobile();
    document.body.classList.toggle('mobile', mob);
    if (mob) {
      const vw = innerWidth, vh = (window.visualViewport ? visualViewport.height : innerHeight);
      const z = vw / 390;
      app.style.zoom = z;
      app.style.setProperty('--h', (vh / z) + 'px');
      phone.style.transform = '';
      phone.style.height = vh + 'px';
    } else {
      app.style.zoom = '';
      app.style.setProperty('--h', '844px');
      phone.style.height = '';
      const k = Math.min(1, (innerHeight - 48) / 844);
      phone.style.transform = `scale(${k})`;
    }
  }
  addEventListener('resize', layout);
  if (window.visualViewport) visualViewport.addEventListener('resize', () => {
    layout();
    const f = document.activeElement;
    if (f && app.contains(f)) setTimeout(() => f.scrollIntoView({ block: 'nearest' }), 50);
  });
  layout();
  addEventListener('hashchange', () => {
    const m = (location.hash.match(/s=(\d\d)/) || [])[1];
    if (m && m !== cur && SCREENS[SPEC[m] || m]) jump(m);
  });
  const start = (location.hash.match(/s=(\d\d)/) || [])[1];
  if (start && SCREENS[SPEC[start] || start]) jump(start); else go('01', { noHistory: true });
  window.CB = { go, jump, S: () => S };
})();
