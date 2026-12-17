/* Credybara Android App V2 · interactive prototype */
(() => {
  const A = 'assets/';
  const IMG = { mascot: A + 'credybara-mascot.png', cards: A + 'spot-cards.png', cash: A + 'spot-cash.png', home: A + 'spot-home.png', bills: A + 'spot-bills.png', p1: A + 'prio-1-total.png', p2: A + 'prio-2-monthly.png', p3: A + 'prio-3-fast.png', p4: A + 'prio-4-flex.png', vault: A + 'account-saved-vault.png', s1: A + 'state-1-checking.png', s2: A + 'state-2-connection.png', s3: A + 'state-3-nomatch.png', s4: A + 'state-4-resetmail.png', s5: A + 'state-5-biometric.png' };
  const PURPOSES = [['cards', 'Pay off credit cards', 'Usually $2k–$25k', IMG.cards, 3000], ['cash', 'Emergency cash', 'Usually $500–$5k', IMG.cash, 1500], ['home', 'Home or car repair', 'Usually $1k–$15k', IMG.home, 3500], ['bills', 'Everyday bills', 'Usually $300–$3k', IMG.bills, 1000]];
  const PRIOS = [['cost', 'Lowest total cost', 'Pay less interest and fees', IMG.p1], ['monthly', 'Lowest monthly payment', 'Smaller bill each month', IMG.p2], ['fast', 'Pay off faster', 'Shorter loan term', IMG.p3], ['flex', 'Flexible credit', 'Wider range of credit scores', IMG.p4]];
  const CREDITS = [['excellent', 'Excellent', '720 or above'], ['good', 'Good', '660 – 719'], ['fair', 'Fair', '580 – 659'], ['needs', 'Needs work', 'Below 580'], ['unsure', 'Not sure', 'You can still compare options']];
  const LENDERS = { cedar: { name: 'Cedar Lending', short: 'Cedar', color: 'var(--cedar)', apr: '18.90%', mo: 146, total: 3504, sub: '18.90% APR · Fair credit or better' }, bright: { name: 'Brightpath Credit', short: 'Brightpath', color: 'var(--bright)', apr: '24.99%', mo: 160, total: 3832, sub: '24.99% APR · Fair credit or better' }, lone: { name: 'LoneStar (TX)', short: 'LoneStar', color: 'var(--lone)', sub: "Rates and terms on lender's site" } };
  const TITLES = { '01': '启动页', '02': '首页 · 新用户', '03': '首页 · 草稿续填', '04': '首页 · 报价生效', '05': '首页 · 报价已过期', '06': '已获批报价 · Bara 对比', '07': '对话 · 输入借款计划', '08': '对话 · AI 理解确认', '09': '对话 · 确认卡单行编辑', '10': 'Step 1 · 选金额', '11': 'Step 2 · 还款偏好', '12': 'Step 3 · 自评信用', '13': 'Step 4 · 示例比价', '14': 'Step 4 · 追问等待', '15': 'Step 4 · 多轮追问与吸顶条', '16': 'Step 5 · 资料与 SSN 授权', '17': '协议 · 半屏条款抽屉', '18': 'Step 6 · 预审结果多选', '19': 'Step 6 · 德州直连补充资料', '20': 'Step 6 · 投递结果与自动跳转', '21': '机构承接 · Chrome Custom Tab', '22': '兜底 A · 合作贷超推荐', '23': '兜底 B · 全拒无贷超自救', '24': '账户 · 未登录访客', '25': '账户 · 已登录', '26': '注册 · 发送验证码前', '27': '注册 · 验证码倒计时', '28': '注册 · 重发验证码', '29': '开启指纹与面容', '30': '登录 · BiometricPrompt', '31': '找回密码 · 邮件已发送', '32': '预审轮询等待', '33': '连接超时 · 非拒贷', '34': '预审无匹配 · 调额引导', '35': '敏感信息拦截', '36': '表单校验报错' };
  const GROUPS = [['首页与启动', 1, 6], ['Bara 对话流', 7, 15], ['资料、预审与机构承接', 16, 23], ['账户与生物识别', 24, 31], ['等待、异常与报错', 32, 36]];
  const ANSWERS = {
    'Why is Cedar cheaper?': "Cedar's 18.90% APR costs $504 in interest and fees over 24 months. Brightpath's 24.99% costs $832, so Cedar saves you $328 and stays under your $150 budget.",
    'Any prepayment penalty?': 'None of these lenders charge one. Paying extra early lowers the interest you owe.',
    'Compare fees': "Cedar's example includes a $120 origination fee. Brightpath's includes $150. LoneStar shows its fees on its own site.",
    'Which costs less?': 'Cedar Lending is $3,504 in total. LoneStar shows its exact total on its site, so compare it there before you sign.',
    'Pay off early?': "Cedar has no prepayment penalty. LoneStar's terms are shown on its site before you sign.",
    'If I open one, do others cancel?': "No. Opening an offer doesn't sign anything, and the other offer stays open until it expires."
  };

  const init = () => ({ homeState: 'A', signedIn: false, purpose: 'cards', amount: 3000, budget: 150, priority: 'monthly', credit: 'fair', sel: { cedar: true, bright: false, lone: true }, ssn: '', ssnShow: false, consent: false, preSel: { cedar: true, lone: true }, sim: 'matched', bio: true, idType: 'License', acct: 'Checking', acctAge: '2+ yr', dd: 'Yes', payday: 'Fri, Dec 19', tenure: '1–2 yr', routing: '111000025', otp: '', regConsent: false, tab: 'create', qa: [], resend: 42, switches: { bio: true, alerts: true, emails: true, rates: false }, editField: 'budget', plan: '' });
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
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- shared pieces ---------- */
  const status = () => `<div class="statusbar"><span>9:41</span><span>${ms('wifi')} ${ms('signal_cellular_4_bar')} ${ms('battery_full')}</span></div>`;
  const gest = (bg) => `<div class="gesture" ${bg ? `style="background:${bg}"` : ''}><i></i></div>`;
  const avatar = (c = '') => `<div class="avatar ${c}"><img src="${IMG.mascot}" alt=""></div>`;
  const homebar = (right) => `<div class="appbar"><div class="logo"><img src="${IMG.mascot}" alt=""><span>Credybara</span></div>${right ? `<button class="text-act" data-act="${right[1]}">${right[0]}</button>` : ''}</div>`;
  const titlebar = (t) => `<div class="appbar"><span class="page-title">${t}</span></div>`;
  const flowbar = (step, sub, o = {}) => `<div class="flowbar"><button class="icon-btn" data-act="back" aria-label="Back">${ms('arrow_back')}</button><div class="flow-title">${o.plain ? '' : avatar('s32')}<div class="t ${o.plain ? 'plain' : ''}"><b>${o.title || 'Bara'}</b>${sub ? `<small>${sub}</small>` : ''}</div></div>${o.noClose ? '' : `<button class="icon-btn" data-act="exit" aria-label="Close">${ms('close')}</button>`}</div>${step ? `<div class="progress">${[1, 2, 3, 4, 5, 6].map((i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>` : ''}`;
  const pagebar = (t, close) => `<div class="flowbar"><button class="icon-btn" data-act="back">${ms(close ? 'close' : 'arrow_back')}</button><div class="flow-title"><div class="t plain"><b>${t}</b></div></div></div>`;
  const bubble = (m, first) => { if (typeof m === 'string') m = { t: m }; return m.s ? `<div class="foot">${m.t}</div>` : `<div class="bubble ${first ? 'first' : ''} ${m.b ? 'b' : ''}">${m.t}</div>`; };
  const bara = (msgs, o = {}) => `<div class="msg ${o.label ? 'label' : ''}">${avatar()}<div class="col">${o.label ? '<div class="who">Bara</div>' : ''}${msgs.map((m, i) => bubble(m, i === 0)).join('')}</div></div>`;
  const user = (t) => `<div class="umsg"><div class="ububble">${esc(t)}</div></div>`;
  const typing = () => `<div class="msg typing-msg">${avatar()}<div class="col"><div class="bubble first typing"><i></i><i></i><i></i></div></div></div>`;
  const composer = (ph, o = {}) => `<div class="composer ${o.err ? 'err' : ''}"><textarea rows="1" placeholder="${ph}" data-composer enterkeyhint="send" maxlength="300">${o.value ? esc(o.value) : ''}</textarea><button class="send" data-act="send" aria-label="Send">${ms('arrow_upward')}</button></div>${o.hint === false ? '' : `<div class="hint">${ms('lock')}Don't include your SSN or bank details.</div>`}`;
  const legal = () => `<p class="legal">APR 5.99%–35.99%, terms 61 days to 60 months. Example: $3,000 over 24 months at 18.90% APR is $146/mo, $3,504 total. Credybara is not a lender. <a href="#" data-act="disclosures">Disclosures</a></p>`;
  const nav = (on) => `<div class="nav-wrap"><div class="navbar">${[['Home', 'home', 'home'], ['Account', 'person', 'account']].map(([l, i, a]) => `<button class="tab ${on === l ? 'on' : ''}" data-act="tab-${a}"><span class="pill">${ms(i)}</span>${l}</button>`).join('')}</div>${gest('var(--nav)')}</div>`;
  const radio = (on) => `<span class="radio ${on ? 'on' : ''}"></span>`;
  const check = (on) => `<span class="check ${on ? 'on' : ''}">${ms('check')}</span>`;
  const tile = (l, c, s = '') => `<span class="tile ${s}" style="background:${c}">${l}</span>`;
  const assure = (t, pad) => `<div class="assure" ${pad ? 'style="padding-left:4px"' : ''}>${ms('verified_user')}${t}</div>`;
  const primary = (label, o = {}) => `<button class="btn-p" data-act="${o.act || 'next'}" ${o.disabled ? 'disabled' : ''}>${label}${o.icon ? ms(o.icon) : ''}</button>`;
  const textbtn = (label, act, mute, icon) => `<button class="btn-x ${mute ? 'mute' : ''}" data-act="${act}">${icon ? ms(icon) : ''}${label}</button>`;
  const field = (label, o = {}) => `<div class="field">${label ? `<label>${label}</label>` : ''}<div class="inp ${o.err ? 'err' : ''} ${o.ro ? 'ro' : ''}">${o.html || `<input ${o.attrs || ''} value="${esc(o.value || '')}" placeholder="${o.ph || ''}">`}${o.trail || ''}</div>${o.err ? `<div class="emsg">${ms('error')}<span>${o.err}</span></div>` : o.help ? `<div class="help">${o.help}</div>` : ''}</div>`;
  const metrics = (v) => `<div class="metrics">${v.map(([a, b]) => `<div><b>${a}</b><small>${b}</small></div>`).join('')}</div>`;
  const purposeName = () => PURPOSES.find((p) => p[0] === S.purpose)[1];
  const Q = (k) => { const base = { cedar: [146, 3504], bright: [160, 3832] }[k]; const r = S.amount / 3000; return { mo: Math.round(base[0] * r), total: Math.round(base[1] * r), cost: Math.round((base[1] - 3000) * r) }; };
  const prioLabel = () => ({ cost: 'lowest total cost', monthly: 'lowest monthly payment', fast: 'shortest term', flex: 'widest credit range' }[S.priority]);

  /* ---------- screens ---------- */
  const SCREENS = {};
  const scr = (inner, cls = '') => `<div class="scr ${cls}">${status()}${inner}</div>`;

  SCREENS['01'] = () => `<div class="scr splash" data-act="skip-splash">${status()}<div class="circle"><img src="${IMG.mascot}" alt="Credybara"></div><div class="brand">Credybara</div><div style="position:absolute;bottom:0;left:0;right:0">${gest()}</div></div>`;

  const homeShell = (chat, ph = 'e.g. $3,000 to pay off cards') => scr(`${homebar(S.signedIn ? null : ['Sign in', 'signin'])}<div class="chat home">${chat}</div><div class="dock">${composer(ph, { hint: false })}${legal()}</div>${nav('Home')}`);

  SCREENS['02'] = () => homeShell(`${bara(["Hi, I'm Bara. I'll help you compare real loan offers from US lenders.", { t: 'What do you need the money for?', b: true }], { label: true })}
    <div class="ans"><div class="card purpose-list">${PURPOSES.map(([k, n, r, i]) => `<button class="opt-row" data-act="purpose" data-v="${k}"><span class="ico-tile"><img src="${i}" alt=""></span><span><span class="t15" style="display:block">${n}</span><span class="t13">${r}</span></span>${ms('chevron_right', 'chev')}</button>`).join('')}</div></div>
    ${assure("This won't affect your credit score.")}`);

  SCREENS['03'] = () => homeShell(`${bara(['Welcome back. Your loan request is saved on this phone.', { t: 'Want to pick up where you left off?', b: true }], { label: true })}
    <div class="ans"><div class="card pad"><div><div style="font-size:26px;font-weight:700;letter-spacing:-.02em">${fmt(S.amount)}</div><div class="t13" style="color:var(--ink2);font-size:14px">${purposeName()}</div></div>
    <div style="display:flex;flex-direction:column;gap:8px"><div class="progress" style="padding:0">${[1, 2, 3, 4, 5, 6].map((i) => `<i class="${i <= 3 ? 'on' : ''}"></i>`).join('')}</div><div class="t13" style="color:var(--ink2);font-weight:600">Step 3 of 6 · Your credit</div></div>
    ${primary('Resume application', { act: 'resume' })}</div>${textbtn('Start a new search', 'new-search', true)}</div>
    ${assure('Nothing has been sent to lenders yet.')}`, 'Ask Bara anything…');

  SCREENS['04'] = () => homeShell(`${bara(['Good news, Alex. 2 lenders accepted your $3,000 request.', { t: 'Offers stay open for 6 more days, until Dec 22.', s: true }], { label: true })}
    <div class="ans"><div class="card">${[['cedar', '$146/mo · 18.90% APR'], ['lone', "Terms on lender's site"]].map(([k, sub], i) => `${i ? '<div class="divi" style="margin-left:62px"></div>' : ''}<div class="row" style="padding:14px 12px 14px 14px">${tile(LENDERS[k].name[0], LENDERS[k].color)}<div class="grow"><div class="t15">${LENDERS[k].name}</div><div class="t13">${sub}</div></div><button class="btn-o" data-act="open-lender" data-v="${k}">Open</button></div>`).join('')}</div>
    <div><button class="chip" data-act="go" data-v="06">${ms('forum')}Compare these 2 offers</button></div></div>
    ${assure("Opening an offer doesn't sign anything.")}`, 'Ask about your offers…');

  SCREENS['05'] = () => homeShell(`${bara(['Welcome back, Alex. Your saved offers from Nov 28 have expired.', "Rates change often, so old offers can't be reopened. A fresh check takes about a minute and won't affect your credit."], { label: true })}
    <div class="ans"><div class="card pad14"><div class="row"><div class="grow"><div class="t15" style="color:var(--ink3)">$3,000 · Pay off credit cards</div><div class="t13">2 offers · Expired Dec 5</div></div><span class="badge neutral">Expired</span></div>
    <div class="row" style="gap:6px;align-items:flex-start">${ms('check_circle', 'fill')}<span class="t13" style="color:var(--ink2);line-height:1.4">Your details are saved. Only your SSN is needed again.</span></div>${primary('Check fresh options', { act: 'fresh' })}</div>${textbtn('Change amount or goal', 'go10', true)}</div>`, 'Ask Bara anything…');

  SCREENS['06'] = () => scr(`${flowbar(null, 'Your saved offers', { noClose: true })}
    <div style="display:flex;gap:8px;padding:4px 16px 10px;border-bottom:1px solid var(--line)">${[['cedar', '$146/mo'], ['lone', 'Terms on site']].map(([k, s]) => `<button class="row" data-act="open-lender" data-v="${k}" style="flex:1;gap:8px;padding:8px 8px 8px 10px;border-radius:12px;background:#fff;border:1px solid var(--line);text-align:left">${tile(LENDERS[k].name[0], LENDERS[k].color, 's28')}<span class="grow"><span style="display:block;font-size:13px;font-weight:600">${LENDERS[k].name}</span><span class="t12">${s}</span></span>${ms('open_in_new')}</button>`).join('')}</div>
    <div class="chat" data-qa>${user('Compare my 2 offers. Which should I finish first?')}${bara(["Cedar Lending is $146/mo for 24 months at 18.90% APR, $3,504 in total. The payment is fixed and there's no prepayment penalty.", "LoneStar shows its final APR and schedule on its own site, so you'll see the exact cost there before you sign.", { t: 'Based on your saved results. Final terms are set by each lender.', s: true }])}
    <div class="sugg">${['Which costs less?', 'Pay off early?', 'If I open one, do others cancel?'].map((q) => `<button class="chip" data-act="ask" data-v="${q}">${q}</button>`).join('')}</div></div>
    <div class="dock">${composer('Ask about these offers…')}</div>${gest()}`);

  const examples = ['Need $3,000 to pay off cards, about $150 a month', '$2,000 for an emergency, fair credit', '$6,000 home repair, lowest total cost'];
  SCREENS['07'] = (o = {}) => scr(`${flowbar(1, 'Step 1 of 6 · Your plan')}
    <div class="chat">${bara(['Tell me what you need in your own words. Amount, purpose, or a monthly budget all help.', { t: 'Try an example or type your own.', s: true }])}
    <div class="ans">${examples.map((e) => `<button class="opt" data-act="example" data-v="${e}" style="font-size:14px;color:var(--ink2);font-weight:500;line-height:1.4">“${e}”</button>`).join('')}</div></div>
    <div class="dock" data-dock07>${o.blocked ? `<div class="alert"><div class="row">${ms('gpp_maybe')}<span>This looks like an SSN or bank number, so it wasn't sent. You'll enter your SSN securely in Step 5.</span></div><button class="btn-err" data-act="strip">${ms('backspace')}Remove numbers</button></div>` : `<div class="row" style="gap:8px"><button class="chip" data-act="append" data-v=", fair credit">${ms('add')}Fair credit</button><button class="chip" data-act="append" data-v=", pay off in 24 months">${ms('add')}Pay off in 24 mo</button></div>`}
    ${composer('Describe your loan plan…', { value: o.value || S.plan, err: o.blocked, hint: !o.blocked })}</div>${gest()}`);

  const fieldVals = () => [['purpose', 'Loan purpose', purposeName()], ['amount', 'Amount', fmt(S.amount)], ['budget', 'Monthly budget', S.budget ? `Up to $${S.budget}/mo` : 'No limit'], ['term', 'Payoff time', 'Not mentioned'], ['credit', 'Credit range', 'Not mentioned']];
  const confirmCard = (edit) => `<div class="card">${fieldVals().map(([k, l, v], i) => `${i ? '<div class="divi"></div>' : ''}<button class="row" data-act="edit-field" data-v="${k}" style="width:100%;text-align:left;padding:11px 14px;${edit === k ? 'background:var(--mint);box-shadow:inset 0 0 0 1.5px var(--green)' : ''}"><span class="grow"><span class="t12" style="display:block">${l}</span><span class="t15" style="color:${v === 'Not mentioned' ? 'var(--ink4)' : edit === k ? 'var(--gink)' : 'var(--ink)'}">${v}</span></span><span style="font-size:14px;font-weight:600;color:${edit === k ? 'var(--gink)' : 'var(--green)'}">${edit === k ? 'Editing' : 'Edit'}</span></button>`).join('')}</div>`;
  SCREENS['08'] = () => scr(`${flowbar(1, 'Step 1 of 6 · Confirm')}<div class="chat">${user(S.plan || 'I need $3,000 to pay off cards, can pay around $150 a month')}${bara(["Here's what I understood. Tap a row to change it."])}<div class="ans">${confirmCard()}</div></div>
    <div class="dock">${primary('Looks right, continue', { act: 'confirm-ok' })}${composer('Type a change, e.g. make it $4,000')}</div>${gest()}`);
  SCREENS['09'] = () => { const isAmt = S.editField === 'amount'; const presets = isAmt ? [1000, 3000, 5000, 10000] : [100, 150, 200, 0]; const val = isAmt ? S.amount : S.budget; return scr(`${flowbar(1, 'Step 1 of 6 · Confirm')}<div class="chat">${bara(["Here's what I understood. Tap a row to change it."])}<div class="ans">${confirmCard(S.editField)}</div></div>
    <div class="scrim" data-act="sheet-done" style="background:transparent"></div><div class="edit-sheet" style="position:relative;z-index:21"><b style="font-size:15px">${isAmt ? 'Loan amount' : 'Monthly budget'}</b>
    <div class="chips-f">${presets.map((p) => `<button class="chip ${val === p ? 'sel' : ''}" data-act="preset" data-v="${p}">${p ? (isAmt ? fmt(p) : '$' + p) : 'No limit'}</button>`).join('')}</div>
    <div class="row" style="gap:10px"><div class="inp grow" style="border:1.5px solid var(--green)"><span style="font-weight:600;color:var(--ink3)">$</span><input data-editval inputmode="numeric" pattern="[0-9]*" value="${val || ''}" placeholder="${isAmt ? '3000' : 'No limit'}"><span class="t13" style="font-size:14px">${isAmt ? 'total' : 'per month'}</span></div><button class="btn-sm" style="height:48px;padding:0 24px;border-radius:24px;font-size:16px" data-act="sheet-done">Done</button></div></div>${gest('#fff')}`); };

  SCREENS['10'] = () => { const p = ((S.amount - 500) / (35000 - 500)) * 100; return scr(`${flowbar(1, 'Step 1 of 6 · Amount')}<div class="chat">${user(purposeName())}${bara([{ t: 'Got it. How much would you like to borrow?', b: true }])}
    <div class="ans"><div class="card pad"><div class="stepper"><button class="step-btn" data-act="amt-" aria-label="Less">${ms('remove')}</button><div class="amt"><b data-amt>${fmt(S.amount)}</b><small>$500 – $35,000</small></div><button class="step-btn" data-act="amt+" aria-label="More">${ms('add')}</button></div>
    <input type="range" min="500" max="35000" step="100" value="${S.amount}" data-range style="--p:${p}%">
    <div class="chips-f">${[1000, 3000, 5000, 10000].map((v) => `<button class="chip ${S.amount === v ? 'sel' : ''}" data-act="amt" data-v="${v}">${fmt(v)}</button>`).join('')}</div></div></div></div>
    <div class="dock"><button class="btn-p" data-act="next" data-amtbtn>Continue with ${fmt(S.amount)}</button>${composer('Or type an amount…')}</div>${gest()}`); };

  SCREENS['11'] = () => scr(`${flowbar(2, 'Step 2 of 6 · Priority')}<div class="chat">${user(fmt(S.amount))}${bara([{ t: 'What matters most for this loan?', b: true }, { t: "Pick one. I'll sort your options by it.", s: true }])}
    <div class="ans">${PRIOS.map(([k, n, s, i]) => `<button class="opt ${S.priority === k ? 'sel' : ''}" data-act="prio" data-v="${k}"><span class="ico-tile"><img src="${i}" alt=""></span><span class="grow"><span class="t15" style="display:block">${n}</span><span class="t13">${s}</span></span>${radio(S.priority === k)}</button>`).join('')}</div></div>
    <div class="dock">${primary('Continue')}${composer('Ask Bara or type your preference…')}</div>${gest()}`);

  SCREENS['12'] = () => scr(`${flowbar(3, 'Step 3 of 6 · Credit')}<div class="chat">${user(PRIOS.find((p) => p[0] === S.priority)[1])}${bara([{ t: 'Roughly how would you describe your credit?', b: true }, { t: "Self-reported. We don't check your credit here.", s: true }])}
    <div class="ans">${CREDITS.map(([k, n, s]) => `<button class="opt ${S.credit === k ? 'sel' : ''}" data-act="credit" data-v="${k}"><span class="grow"><span class="t15" style="display:block">${n}</span><span class="t13">${s}</span></span>${radio(S.credit === k)}</button>`).join('')}</div></div>
    <div class="dock">${primary('Continue')}${composer('Ask how credit affects APR…')}</div>${gest()}`);

  const lcard = (k, o = {}) => { const L = LENDERS[k]; const sel = o.check !== undefined && o.check; return `<${o.check !== undefined ? 'button' : 'div'} class="lcard ${sel ? 'sel' : ''} ${o.dim ? 'dim' : ''}" ${o.check !== undefined ? `data-act="${o.act}" data-v="${k}"` : ''}><div class="row">${tile(L.name[0], o.dim ? 'var(--ink4)' : L.color)}<div class="grow"><div class="name-row"><span class="t15">${L.name}</span>${o.badge ? `<span class="badge ${o.badge[1]}">${o.badge[0]}</span>` : ''}</div><div class="t12">${o.sub || L.sub}</div></div>${o.check !== undefined ? check(sel) : ''}${o.trail ? `<span class="badge ${o.trail[1]}">${o.trail[0]}</span>` : ''}</div>${o.metrics ? metrics(o.metrics) : ''}${o.needs ? `<div style="display:flex;flex-direction:column;gap:6px"><span class="t12">Next you'll add</span><div style="display:flex;gap:6px;flex-wrap:wrap">${o.needs.map((n) => `<span class="badge neutral">${n}</span>`).join('')}</div></div>` : ''}</${o.check !== undefined ? 'button' : 'div'}>`; };
  const selCount = () => Object.values(S.sel).filter(Boolean).length;
  SCREENS['13'] = () => scr(`${flowbar(4, 'Step 4 of 6 · Examples')}<div data-sticky-slot></div><div class="chat" data-qa>${bara([`Here are examples for ${fmt(S.amount)}, sorted by ${prioLabel()}. Check the lenders you'd like to try.`, { t: 'Illustrative examples, not offers. A copy was sent to alex.rivera@gmail.com.', s: true }])}
    <div class="ans" data-cards>${lcard('cedar', { check: S.sel.cedar, act: 'sel', badge: ['Top pick', 'ok'], metrics: [[fmt(Q('cedar').mo) + '/mo', 'Monthly'], ['24 mo', 'Term'], [fmt(Q('cedar').total), 'Total']] })}${lcard('bright', { check: S.sel.bright, act: 'sel', metrics: [[fmt(Q('bright').mo) + '/mo', 'Monthly'], ['24 mo', 'Term'], [fmt(Q('bright').total), 'Total']] })}${lcard('lone', { check: S.sel.lone, act: 'sel' })}</div>
    <div class="sugg">${['Why is Cedar cheaper?', 'Any prepayment penalty?'].map((q) => `<button class="chip" data-act="ask" data-v="${q}">${q}</button>`).join('')}</div></div>
    <div class="dock"><button class="btn-p" data-act="next" data-cntbtn ${selCount() ? '' : 'disabled'}>Check real options (${selCount()})</button>${composer('Ask Bara about these examples…')}</div>${gest()}`);

  const sumrow = (t, s) => `<div class="row" style="padding:12px 14px"><span style="width:28px;height:28px;border-radius:14px;background:var(--mint);display:flex;align-items:center;justify-content:center;flex:none">${ms('check')}</span><div class="grow"><div style="font-size:14px;font-weight:600">${t}</div><div class="t13" style="line-height:1.35">${s}</div></div><button class="link" style="font-size:14px" data-act="go" data-v="36">Edit</button></div>`;
  const ssnOk = () => /^\d{9}$/.test(S.ssn) && !/^(000|666|9)/.test(S.ssn) && S.ssn.slice(3, 5) !== '00' && S.ssn.slice(5) !== '0000';
  const ssnDisplay = () => { const d = S.ssn; if (S.ssnShow) return d.replace(/^(\d{3})(\d{0,2})(\d{0,4}).*/, (m, a, b, c) => [a, b, c].filter(Boolean).join('-')); return d.length > 5 ? '•••-••-' + d.slice(5) : d.replace(/\d/g, '•'); };
  SCREENS['16'] = () => scr(`${flowbar(5, 'Step 5 of 6 · Your details')}<div class="chat">${bara(['Almost done. Check your details, then allow a soft credit check.'])}
    <div class="ans"><div class="card">${sumrow('About you', 'Alex Rivera · Apr 18, 1991 · Not military')}<div class="divi" style="margin-left:54px"></div>${sumrow('Phone & home', '(512) 555-0142 · Austin, TX 78701')}<div class="divi" style="margin-left:54px"></div>${sumrow('Income', '$4,500/mo before tax · Every 2 weeks')}</div>
    <div class="card pad14"><b style="font-size:15px">Soft credit check</b><span style="font-size:13px;font-weight:500;color:var(--ink2);line-height:1.4">Lenders need your SSN for a soft check. It won't affect your credit score.</span>
    ${field('Social Security number', { html: `<input data-ssn inputmode="numeric" autocomplete="off" placeholder="9 digits" value="${ssnDisplay()}">`, trail: `<button data-act="ssn-eye" aria-label="Show">${ms(S.ssnShow ? 'visibility_off' : 'visibility')}</button>`, err: S.ssn.length === 9 && !ssnOk() ? "This isn't a valid Social Security number." : '' })}
    <button class="consent" data-act="consent">${check(S.consent)}<span>I allow ${Object.keys(S.sel).filter((k) => S.sel[k]).map((k) => LENDERS[k].name).join(' and ')} to run a soft credit check, and I agree to the <span class="link" data-act="terms">Terms</span>, <span class="link" data-act="terms">Privacy Notice</span>, <span class="link" data-act="terms">FCRA Authorization</span> and <span class="link" data-act="terms">E-Sign Consent</span>.</span></button></div></div></div>
    <div class="dock"><button class="btn-p" data-act="next" data-ssnbtn ${ssnOk() && S.consent ? '' : 'disabled'}>Check available options</button><div class="hint center">${ms('lock')}Encrypted with 256-bit TLS</div></div>${gest()}`);

  const termsSheet = () => `<div class="scrim" data-act="close-sheet"></div><div class="sheet" style="height:77%"><div class="handle"></div><div style="padding:14px 20px 0;display:flex;flex-direction:column;gap:4px"><b style="font-size:20px;letter-spacing:-.01em">FCRA Soft Inquiry Authorization</b><span class="t12">Version 3.2 · Updated Nov 1, 2026</span></div><div class="divi" style="margin:14px 20px 0"></div>
    <div style="flex:1;overflow:auto;padding:14px 20px;display:flex;flex-direction:column;gap:12px;font-size:14px;line-height:1.55;color:var(--ink2)"><p style="margin:0">By checking the box, you authorize Credybara and the lenders you selected to obtain your credit report from one or more consumer reporting agencies.</p><p style="margin:0">This is a soft inquiry. It is visible only to you and does not affect your credit score.</p><p style="margin:0">Lenders use this information to decide whether they can show you a prequalified offer. Credybara does not make credit decisions.</p><p style="margin:0">You can withdraw this authorization at any time by contacting support@credybara.com.</p></div>
    <div style="padding:8px 20px 10px"><button class="btn-t" data-act="close-sheet">Close</button></div>${gest('#fff')}</div>`;
  SCREENS['17'] = () => SCREENS['16']().replace(/<\/div>$/, termsSheet() + '</div>');

  SCREENS['18'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Results')}<div class="chat">${bara(['2 lenders prequalified you. Pick the ones you want to continue with.', { t: "Soft check only. Your credit score isn't affected.", s: true }])}
    <div class="ans">${lcard('cedar', { check: S.preSel.cedar, act: 'presel', sub: 'Offer valid until Dec 22', badge: ['Prequalified', 'ok'], metrics: [[fmt(Q('cedar').mo) + '/mo', 'Monthly'], ['24 mo', 'Term'], ['18.90%', 'APR']] })}${lcard('lone', { check: S.preSel.lone, act: 'presel', sub: "Final terms on lender's site", badge: ['Prescreened', 'ok'], needs: ['Photo ID', 'Bank', 'Payday', 'Job tenure'] })}${lcard('bright', { dim: true, sub: 'Not available for this request' })}</div></div>
    <div class="dock">${primary(`Continue with ${Object.values(S.preSel).filter(Boolean).length} lender${Object.values(S.preSel).filter(Boolean).length === 1 ? '' : 's'}`, { disabled: !Object.values(S.preSel).some(Boolean) })}${composer('Ask Bara about these results…')}</div>${gest()}`);

  const chipsGroup = (key, opts) => `<div class="chips-f">${opts.map((o) => `<button class="chip ${S[key] === o ? 'sel' : ''}" data-act="pick" data-k="${key}" data-v="${o}">${o}</button>`).join('')}</div>`;
  const abaValid = (r) => { if (!/^\d{9}$/.test(r)) return false; const d = r.split('').map(Number); return (3 * (d[0] + d[3] + d[6]) + 7 * (d[1] + d[4] + d[7]) + (d[2] + d[5] + d[8])) % 10 === 0; };
  const BLOCKED_ABA = ['011000015', '021000021'];
  SCREENS['19'] = () => { const r = S.routing; const rErr = r.length === 9 && !abaValid(r) ? "This routing number doesn't look right. Check the 9 digits on your check." : (BLOCKED_ABA.includes(r) ? "LoneStar can't accept this bank. Try a different account." : ''); const soft = S.dd === 'No' || S.acctAge === '< 3 mo' || S.tenure === '< 3 mo'; return scr(`${flowbar(6, 'Step 6 of 6 · LoneStar details')}<div class="chat">${bara(["LoneStar (TX) needs a few more details. I've skipped anything you already gave me."])}
    <div class="card pad14"><div class="sec-h">Photo ID<small>Needed by LoneStar</small></div>${chipsGroup('idType', ['License', 'Passport', 'Military', 'Green card'])}<div class="row" style="gap:10px;align-items:flex-start">${field('ID number', { attrs: 'autocapitalize="characters"', value: '38491027' })}${field('Issuing state', { html: '<select><option>Texas</option><option>Oklahoma</option><option>Louisiana</option><option>New Mexico</option></select>', trail: ms('arrow_drop_down') })}</div></div>
    <div class="card pad14"><div class="sec-h">Bank account for your loan</div><div class="seg">${['Checking', 'Savings'].map((o) => `<button class="${S.acct === o ? 'on' : ''}" data-act="pick" data-k="acct" data-v="${o}">${o}</button>`).join('')}</div>
    ${field('Routing number', { html: `<input data-routing inputmode="numeric" maxlength="9" value="${r}" placeholder="9 digits">`, trail: abaValid(r) && !rErr ? ms('check_circle', 'ok fill') : '', err: rErr, help: abaValid(r) && !rErr ? 'Bank of America, Texas' : '' })}
    ${field('Account number', { html: '<input inputmode="numeric" type="password" value="12344829" maxlength="17">', trail: ms('visibility') })}
    <div class="field"><label>How long have you had this account?</label>${chipsGroup('acctAge', ['< 3 mo', '3–12 mo', '1–2 yr', '2+ yr'])}</div></div>
    <div class="card pad14"><div class="sec-h">Direct deposit & next payday</div><div class="seg">${['Yes', 'No'].map((o) => `<button class="${S.dd === o ? 'on' : ''}" data-act="pick" data-k="dd" data-v="${o}">${o === 'Yes' ? 'Yes, direct deposit' : 'No'}</button>`).join('')}</div>
    <div class="field"><label>Next payday</label>${chipsGroup('payday', ['Fri, Dec 19', 'Fri, Jan 2', 'Fri, Jan 16'])}</div></div>
    <div class="card pad14"><div class="sec-h">Time at your current job</div>${chipsGroup('tenure', ['< 3 mo', '3–12 mo', '1–2 yr', '2+ yr'])}</div>
    ${soft ? `<div class="warn-note">${ms('info')}<span>LoneStar needs direct deposit and at least 3 months with your bank and job. We'll send this to Cedar Lending only.</span></div>` : ''}</div>
    <div class="dock solid">${primary(soft || rErr ? 'Submit to Cedar Lending' : 'Submit to 2 lenders')}</div>${gest()}`); };

  SCREENS['20'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Done')}<div class="chat">${bara([{ t: 'Cedar Lending accepted your request. Finish on their site to see your final terms.', b: true }])}
    <div class="ans">${lcard('cedar', { sub: 'Finish by Dec 22', trail: ['Accepted', 'ok'], metrics: [[fmt(Q('cedar').mo) + '/mo', 'Monthly'], ['24 mo', 'Term'], ['18.90%', 'APR']] })}${lcard('lone', { sub: "Couldn't continue with this request", trail: ['Not available', 'neutral'] })}
    ${S.signedIn ? '' : `<div class="card pad14" style="background:var(--bg2);border-color:var(--bg2)"><div class="row"><img src="${IMG.vault}" style="width:44px;height:44px;object-fit:contain" alt=""><div class="grow"><b style="font-size:14px">Save this offer for 7 days</b><div class="t12" style="color:var(--ink2);line-height:1.35">We never save your SSN, phone or bank numbers.</div></div></div><div><button class="btn-o" data-act="go" data-v="26">Create account</button></div></div>`}</div></div>
    <div class="dock"><button class="btn-p" data-act="open-lender" data-v="cedar" data-cd>Continue to Cedar (5s)${ms('open_in_new')}</button>${textbtn('Cancel auto-open', 'cancel-cd', true)}</div>${gest()}`);

  SCREENS['21'] = () => `<div class="scr white">${status()}<div class="flowbar" style="background:var(--bg2)"><button class="icon-btn" data-act="close-tab">${ms('close')}</button><div class="flow-title"><div class="t"><b>Cedar Lending</b><small>${ms('lock')} cedarlending.com</small></div></div><button class="icon-btn">${ms('more_vert')}</button></div>
    <div class="web"><div class="row" style="gap:8px">${tile('C', 'var(--cedar)', 's28')}<b style="font-size:17px;color:var(--cedar)">Cedar Lending</b></div><b style="font-size:22px;letter-spacing:-.01em">Review and sign your loan</b>
    <div class="tila"><div style="grid-column:1/3;font-size:13px;font-weight:700">Truth in Lending Disclosure</div><div><small>Annual percentage rate</small><b>18.90%</b></div><div><small>Finance charge</small><b>$504.00</b></div><div><small>Amount financed</small><b>$3,000.00</b></div><div><small>Total of payments</small><b>$3,504.00</b></div></div>
    <p style="margin:0;font-size:14px;line-height:1.5;color:#444">24 monthly payments of $146.00, starting Jan 19, 2027. No prepayment penalty.</p>
    <label style="display:flex;gap:10px;font-size:14px;line-height:1.45;color:#333"><input type="checkbox" style="width:20px;height:20px;margin:0;flex:none"> I have read the loan agreement and agree to sign electronically.</label>
    <button style="height:48px;border-radius:8px;background:var(--cedar);color:#fff;font-size:16px;font-weight:600" data-act="toast" data-v="This is the lender's own page. Signing happens here.">Sign and accept</button></div>${gest('#fff')}</div>`;

  SCREENS['22'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Results')}<div class="chat">${bara(["Our direct lenders couldn't match this request. These partner networks work with more lenders and may still help.", { t: "Your credit score wasn't affected.", s: true }])}
    <div class="ans">${[['LendNet', 'var(--nova)', 'Compares 30+ personal loan lenders'], ['Pathway Loans', 'var(--bright)', 'Options for fair and building credit']].map(([n, c, d]) => `<div class="lcard"><div class="row">${tile(n[0], c)}<div class="grow"><div class="t15">${n}</div><div class="t12">${d}</div></div><button class="btn-o" data-act="toast" data-v="Opens ${n} in a secure browser tab">Visit${ms('open_in_new')}</button></div></div>`).join('')}
    <div class="row" style="gap:6px;align-items:flex-start">${ms('info')}<span class="t12" style="line-height:1.4">These sites are outside Credybara and have their own terms.</span></div></div></div>
    <div class="dock"><button class="btn-t" data-act="go10">Change amount</button>${textbtn('Start a new search', 'new-search', true)}</div>${gest()}`);

  SCREENS['23'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Results')}<div class="chat">${bara([{ t: 'None of these lenders can continue right now.', b: true }, { t: "This soft check didn't affect your credit score.", s: true }])}
    <div class="ans"><div class="card">${['Cedar Lending', 'LoneStar (TX)'].map((n, i) => `${i ? '<div class="divi" style="margin-left:58px"></div>' : ''}<div class="row" style="padding:12px 14px">${tile(n[0], 'var(--ink4)', 's32')}<span class="grow t15" style="color:var(--ink2)">${n}</span><span class="badge neutral">Not available</span></div>`).join('')}</div>
    <div class="sec-h">What you can try</div><div class="card">${[['1', 'Try a smaller amount', '$1,500 has a lower bar for approval', 'smaller'], ['2', 'Check your income', 'Use your monthly income before taxes', 'go36'], ['3', 'Talk to a free counselor', 'Nonprofit credit help at NFCC.org', 'nfcc']].map(([n, t, s, a], i) => `${i ? '<div class="divi" style="margin-left:54px"></div>' : ''}<button class="row" data-act="${a}" style="width:100%;text-align:left;padding:12px 14px"><span style="width:28px;height:28px;border-radius:14px;background:var(--bg2);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:var(--ink2);flex:none">${n}</span><span class="grow"><span class="t15" style="display:block">${t}</span><span class="t12">${s}</span></span>${ms(i === 2 ? 'open_in_new' : 'chevron_right', 'chev')}</button>`).join('')}</div></div></div>
    <div class="dock">${primary('Change amount', { act: 'go10' })}${textbtn('Edit my details', 'go36', true)}</div>${gest()}`);

  const listrow = (ic, t, s, o = {}) => `<button class="listrow" data-act="${o.act || 'toast'}" data-v="${o.v || t}">${ms(ic)}<span class="grow"><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span>${o.sw !== undefined ? `<span class="switch ${o.sw ? 'on' : ''}"></span>` : ms('chevron_right', 'chev')}</button>`;
  SCREENS['24'] = () => scr(`${titlebar('Account')}<div class="body"><div class="card pad"><div class="row" style="gap:14px"><img src="${IMG.vault}" style="width:64px;height:64px;object-fit:contain" alt=""><div class="grow"><b style="font-size:17px;line-height:1.3;display:block">Keep your offers for 7 days</b><span class="t13" style="color:var(--ink2);line-height:1.4">We never save your SSN, phone or bank numbers.</span></div></div>${primary('Create account', { act: 'go26' })}${textbtn('Log in', 'login')}</div>
    <div class="sec-h">Disclosures & support</div><div class="card">${listrow('percent', 'Rates and example', 'APR 5.99%–35.99%', { act: 'disclosures' })}<div class="divi" style="margin-left:50px"></div>${listrow('info', 'Advertiser disclosure', 'How we work with lenders')}<div class="divi" style="margin-left:50px"></div>${listrow('description', 'Privacy, Terms & FCRA', '', { act: 'terms' })}<div class="divi" style="margin-left:50px"></div>${listrow('privacy_tip', 'Do Not Sell or Share My Info')}<div class="divi" style="margin-left:50px"></div>${listrow('help', 'Help & support', 'support@credybara.com')}</div></div>${nav('Account')}`);

  SCREENS['25'] = () => scr(`${titlebar('Account')}<div class="body" style="gap:12px"><div class="card pad14"><div class="row"><span style="width:44px;height:44px;border-radius:22px;background:var(--bg2);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--ink2);flex:none">AR</span><div class="grow"><div class="t15">alex.rivera@gmail.com</div><div style="font-size:12px;font-weight:600;color:var(--green);display:flex;align-items:center;gap:4px">${ms('verified', 'fill')} Verified</div></div><button class="link" style="font-size:14px" data-act="signout">Sign out</button></div></div>
    <div class="sec-h">Security & alerts</div><div class="card">${[['fingerprint', 'Fingerprint & face unlock', 'Use biometrics to sign in', 'bio'], ['notifications', 'Offer expiry alerts', '24 hours before an offer expires', 'alerts'], ['mail', 'Reminder emails', 'Comparison copy and saved progress', 'emails'], ['trending_down', 'Rate updates', 'Monthly, optional', 'rates']].map(([i, t, s, k], n) => `${n ? '<div class="divi" style="margin-left:50px"></div>' : ''}${listrow(i, t, s, { sw: S.switches[k], act: 'switch', v: k })}`).join('')}</div>
    <div class="sec-h">Disclosures & support</div><div class="card">${listrow('percent', 'Rates and example', '', { act: 'disclosures' })}<div class="divi" style="margin-left:50px"></div>${listrow('privacy_tip', 'Do Not Sell or Share My Info')}<div class="divi" style="margin-left:50px"></div>${listrow('help', 'Help & support')}</div></div>${nav('Account')}`);

  const pwOk = () => { const p = ($('[data-pw]') || {}).value || ''; return p.length >= 12 && !/^\d+$/.test(p); };
  SCREENS['26'] = () => S.tab === 'login' ? SCREENS['30']({ noPrompt: true }) : scr(`${pagebar('', true)}<div class="body"><div class="seg"><button class="on">Create account</button><button data-act="login">Log in</button></div>
    <div><b style="font-size:22px;letter-spacing:-.02em;display:block">Save your offers for 7 days</b><span class="t13" style="color:var(--ink2);font-size:14px">We'll email you a code to confirm it's you.</span></div>
    ${field('Email', { attrs: 'type="email" inputmode="email" autocomplete="email" data-email', value: 'alex.rivera@gmail.com' })}
    ${field('Password', { attrs: 'type="password" data-pw autocomplete="new-password"', ph: 'At least 12 characters', help: 'At least 12 characters. Not all numbers.' })}
    ${field('Confirm password', { attrs: 'type="password" data-pw2 autocomplete="new-password"', ph: 'Type it again' })}
    <button class="consent" data-act="reg-consent">${check(S.regConsent)}<span>I agree to the Credybara <span class="link" data-act="terms">Terms of Use</span> and <span class="link" data-act="terms">Privacy Notice</span>.</span></button></div>
    <div class="dock"><button class="btn-p" data-act="send-code" data-sendcode disabled>Send verification code</button></div>${gest()}`);

  const otpBlock = () => { const d = S.otp; return `<div class="otp">${[0, 1, 2, 3, 4, 5].map((i) => `<div class="box ${i === Math.min(d.length, 5) && d.length < 6 ? 'on' : ''}">${d[i] || ''}</div>`).join('')}<input data-otp inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="${d}"></div>`; };
  SCREENS['27'] = () => { const done = S.resend <= 0; return scr(`${pagebar('', true)}<div class="body"><div><b style="font-size:22px;letter-spacing:-.02em;display:block">Check your email</b><span class="t13" style="color:var(--ink2);font-size:14px;line-height:1.4">We sent a 6-digit code to alex.rivera@gmail.com.</span></div>
    <div class="row" style="justify-content:space-between"><span style="font-size:13px;font-weight:600;color:var(--ink2)">Verification code</span>${done ? `<button class="link" style="font-size:13px;display:flex;align-items:center;gap:4px" data-act="resend">${ms('refresh')}Resend code</button>` : `<span data-resend style="font-size:13px;font-weight:500;color:var(--ink4)">Resend in ${S.resend}s</span>`}</div>
    ${otpBlock()}<div class="row" style="gap:6px"><span class="t13">Wrong email?</span><button class="link" style="font-size:13px" data-act="go26">Change</button></div>
    <button class="consent" data-act="reg-consent">${check(S.regConsent)}<span>I agree to the Credybara <span class="link" data-act="terms">Terms of Use</span> and <span class="link" data-act="terms">Privacy Notice</span>.</span></button></div>
    <div class="dock">${primary('Verify and create account', { act: 'verify', disabled: !(S.otp.length === 6 && S.regConsent) })}</div>${gest()}`); };
  SCREENS['28'] = SCREENS['27'];

  SCREENS['29'] = () => scr(`${pagebar('', true)}<div class="body" style="padding:24px 24px 12px;gap:16px"><div class="state"><img src="${IMG.s5}" alt=""><h2>Unlock with fingerprint or face</h2><p>Sign in and open your saved offers with one touch.</p></div>
    <div class="card pad14">${[['shield', 'Your fingerprint and face data stay on this phone.'], ['visibility_off', 'Credybara never sees or stores them.'], ['no_photography', 'No camera permission is needed.']].map(([i, t]) => `<div class="row" style="gap:10px">${ms(i)}<span style="font-size:14px;font-weight:500;color:var(--ink2);line-height:1.4">${t}</span></div>`).join('')}</div></div>
    <div class="dock">${primary('Turn on biometric unlock', { act: 'bio-on' })}${textbtn('Not now', 'bio-skip', true)}</div>${gest()}`);

  SCREENS['30'] = (o = {}) => scr(`${pagebar('', true)}<div class="body"><div class="seg"><button data-act="go26c">Create account</button><button class="on">Log in</button></div><b style="font-size:22px;letter-spacing:-.02em">Welcome back</b>
    ${field('Email', { attrs: 'type="email" inputmode="email" autocomplete="email"', value: 'alex.rivera@gmail.com' })}${field('Password', { attrs: 'type="password" data-loginpw autocomplete="current-password"', ph: 'Password', trail: '<button class="act" data-act="forgot">Forgot?</button>' })}
    ${S.bio ? `<button class="btn-x" data-act="show-prompt">${ms('fingerprint')}Use fingerprint or face</button>` : ''}</div>
    <div class="dock">${primary('Log in', { act: 'do-login' })}</div>${gest()}
    ${S.bio && !o.noPrompt ? `<div class="scrim" data-act="close-sheet"></div><div class="sheet" style="padding:24px 24px 0;gap:16px;align-items:center;text-align:center"><div class="row" style="gap:8px"><img src="${IMG.mascot}" style="width:24px;height:24px" alt=""><span class="t13">Credybara</span></div><div style="width:100%;text-align:left"><div style="font-size:22px">Sign in to Credybara</div><div class="t13" style="font-size:14px;font-weight:400">alex.rivera@gmail.com</div></div><button class="bio-circle" data-act="bio-pass" aria-label="Authenticate">${ms('fingerprint')}</button><span style="font-size:14px;color:var(--ink2)">Touch the sensor or look at your phone</span><div class="row" style="width:100%;justify-content:space-between;padding:4px 0 8px"><button class="link" style="font-size:15px" data-act="close-sheet">Cancel</button><button class="link" style="font-size:15px" data-act="close-sheet-focus">Use password</button></div>${gest('#fff')}</div>` : ''}`);

  SCREENS['31'] = () => scr(`${pagebar('Reset password')}<div class="body" style="padding:28px 24px 12px"><div class="state"><img src="${IMG.s4}" alt=""><h2>Check your email</h2><p>If an account exists for alex.rivera@gmail.com, we sent a link to reset your password. Check your inbox or spam folder.</p></div></div>
    <div class="dock">${primary('Open email app', { act: 'toast-mail' })}<button class="btn-x" data-act="resend-link" data-resendlink>${ms('refresh')}Resend link</button>${textbtn('Back to log in', 'login', true)}</div>${gest()}`);

  SCREENS['32'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Checking')}<div class="body" style="padding:16px 20px 12px;gap:16px"><div class="state"><img src="${IMG.s1}" alt=""><h2>Checking your options</h2><p>Your selected lenders are reviewing your request. This usually takes under a minute.</p></div>
    <div class="card">${['cedar', 'lone'].map((k, i) => `${i ? '<div class="divi" style="margin-left:58px"></div>' : ''}<div class="row" style="padding:12px 14px">${tile(LENDERS[k].name[0], LENDERS[k].color, 's32')}<span class="grow t15">${LENDERS[k].name}</span><span data-poll="${k}" style="display:flex;gap:4px;align-items:center;font-size:13px;font-weight:600;color:var(--ink3)">${ms('hourglass_top')}Reviewing</span></div>`).join('')}</div>${assure("Soft check only. Your credit score isn't affected.", true)}</div>
    <div class="dock">${primary('Checking…', { disabled: true, act: 'check-status' })}</div>${gest()}`);

  SCREENS['33'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Checking')}<div class="body" style="padding:24px 24px 12px;gap:16px"><div class="state"><img src="${IMG.s2}" alt=""><h2>We couldn't finish the check</h2><p>A lender connection timed out. This is not a credit decision, and nothing was declined.</p></div><span class="pill-ok">${ms('check_circle', 'fill')}Your request is saved on this phone</span></div>
    <div class="dock">${primary('Check status', { act: 'check-status' })}${textbtn('Back to Home', 'tab-home', true)}</div>${gest()}`);

  SCREENS['34'] = () => scr(`${flowbar(6, 'Step 6 of 6 · Results')}<div class="body" style="padding:24px 24px 12px;gap:16px"><div class="state"><img src="${IMG.s3}" alt=""><h2>No matching options this time</h2><p>We didn't send an application to any lender, and your credit score wasn't affected.</p></div>
    <button class="card row" data-act="smaller" style="padding:14px;text-align:left"><span style="width:36px;height:36px;border-radius:10px;background:var(--mint);display:flex;align-items:center;justify-content:center;flex:none;color:var(--green)">${ms('trending_down')}</span><span class="grow"><span class="t15" style="display:block">Try $1,500 instead of ${fmt(S.amount)}</span><span class="t12">Smaller amounts match more lenders</span></span>${ms('chevron_right', 'chev')}</button></div>
    <div class="dock">${primary('Try a smaller amount', { act: 'smaller' })}${textbtn('Review my details', 'go36', true)}</div>${gest()}`);

  SCREENS['35'] = () => SCREENS['07']({ blocked: true, value: 'I need $3,000. My SSN is 512-55-6789' });

  SCREENS['36'] = () => scr(`${flowbar(5, 'Step 5 of 6 · About you')}<div class="chat"><div data-err-intro>${bara(['A couple of things need a fix before we continue.'])}</div>
    <div class="card pad14"><div class="row" style="gap:10px;align-items:flex-start">${field('First name', { value: 'Alex', attrs: 'autocomplete="given-name"' })}${field('Last name', { value: 'Rivera', attrs: 'autocomplete="family-name"' })}</div>
    <div data-f="dob">${field('Date of birth', { attrs: 'inputmode="numeric" data-dob maxlength="10" placeholder="MM/DD/YYYY"', value: '05/01/2010', err: 'You must be 18 or older to apply.' })}</div>
    <div data-f="phone">${field('Mobile number', { attrs: 'type="tel" inputmode="tel" data-phone', value: '(112) 555-0142', err: "Area codes don't start with 0 or 1." })}</div>
    <div class="field" data-f="mil"><label>Are you active-duty military or a dependent?</label><div class="chips-f" data-mil>${['Yes', 'No'].map((o) => `<button class="chip" data-act="mil" data-v="${o}" style="height:44px;background:var(--errBg);border:1.5px solid var(--err);color:var(--ink)">${o}</button>`).join('')}</div><div class="emsg" data-milerr>${ms('error')}<span>Choose Yes or No.</span></div></div></div></div>
    <div class="dock solid">${primary('Continue', { act: 'validate36' })}</div>${gest()}`);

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
    try { history.replaceState(null, '', '#s=' + id); } catch (e) { }
  }
  const homeId = () => ({ A: '02', B: '03', C: '04', D: '05' }[S.homeState]);
  function back() { const p = prev.pop(); if (!p || p === '01') go(homeId(), { noHistory: true }); else go(p, { noHistory: true }); }

  function after(id) {
    const ta = $('[data-composer]');
    if (ta) { const fit = () => { ta.style.height = '36px'; ta.style.height = Math.min(ta.scrollHeight, 96) + 'px'; $('[data-act=send]').classList.toggle('on', ta.value.trim().length > 0 && !$('.composer.err')); }; ta.addEventListener('input', fit); fit(); ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }); }
    if (id === '01') later(() => go(homeId(), { noHistory: true }), 1400);
    if (id === '07' || id === '35') { if (id === '07') later(() => ta && ta.focus(), 250); if (id === '35') { ta.addEventListener('input', () => { if (!sensitive(ta.value)) go('07', { noHistory: true, keep: ta.value }); }); } }
    if (id === '10') bindAmount();
    if (id === '13' || id === '14' || id === '15') { bindSticky(); if (id === '14') ask('Why is Cedar cheaper?', { hold: true }); if (id === '15') { ask('Why is Cedar cheaper?', { instant: true }); ask('Any prepayment penalty?', { instant: true }); } }
    if (id === '16' || id === '17') bindSsn();
    if (id === '19') { const r = $('[data-routing]'); r.addEventListener('input', () => { r.value = r.value.replace(/\D/g, '').slice(0, 9); S.routing = r.value; if (r.value.length === 9 || r.value.length === 0) { go('19', { noHistory: true }); const nr = $('[data-routing]'); nr.focus(); nr.setSelectionRange(9, 9); } }); }
    if (id === '20') startCountdown();
    if (id === '26') bindRegister();
    if (id === '27' || id === '28') bindOtp(id);
    if (id === '32') poll();
    if (id === '36') bind36();
    if (id === '09') { const inp = $('[data-editval]'); later(() => inp.focus(), 200); }
  }

  /* ---------- behaviours ---------- */
  const toastEl = document.getElementById('toast');
  let toastT; function toast(t) { toastEl.textContent = t; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2200); }
  const sensitive = (t) => /\b\d{3}[- ]?\d{2}[- ]?\d{4}\b/.test(t) || /\d{13,19}/.test(t.replace(/[\s-]/g, '')) || /(routing|account)\D{0,12}\d{8,17}/i.test(t);

  function parsePlan(t) {
    const amt = t.match(/\$?\s?(\d{1,2}(?:,\d{3})+|\d{3,5}|\d+(?:\.\d)?k)\b/i);
    if (amt) { let v = amt[1].toLowerCase(); v = v.endsWith('k') ? parseFloat(v) * 1000 : parseInt(v.replace(/,/g, ''), 10); if (v >= 300) S.amount = Math.min(35000, Math.max(500, Math.round(v / 100) * 100)); }
    const bud = t.match(/\$?(\d{2,4})\s*(?:\/|a|per)\s*mo/i) || t.match(/(?:around|about)\s*\$?(\d{2,4})\s*(?:a|per)\s*month/i);
    if (bud) S.budget = parseInt(bud[1], 10);
    if (/card/i.test(t)) S.purpose = 'cards'; else if (/emergenc|urgent/i.test(t)) S.purpose = 'cash'; else if (/repair|home|car/i.test(t)) S.purpose = 'home'; else if (/bill|rent/i.test(t)) S.purpose = 'bills';
  }

  function send() {
    const ta = $('[data-composer]'); if (!ta) return; const t = ta.value.trim(); if (!t) return;
    if (sensitive(t)) { go('35', { noHistory: true }); const n = $('[data-composer]'); n.value = t; n.focus(); return; }
    if (cur === '07' || cur === '02' || cur === '03' || cur === '05') { S.plan = t; parsePlan(t); go('08'); return; }
    if (cur === '08' || cur === '09') { parsePlan(t); go('08', { noHistory: true }); toast('Updated'); return; }
    if (cur === '10') { parsePlan(t); go('10', { noHistory: true }); return; }
    if ($('[data-qa]')) { ta.value = ''; ta.dispatchEvent(new Event('input')); ask(t); return; }
    ta.value = ''; ta.dispatchEvent(new Event('input')); toast('Bara will use that to sort your options');
  }

  function ask(q, o = {}) {
    const chat = $('[data-qa]'); if (!chat) return;
    const sugg = chat.querySelector('.sugg');
    const wrap = document.createElement('div'); wrap.style.cssText = 'display:flex;flex-direction:column;gap:12px';
    wrap.innerHTML = user(q) + (o.instant ? '' : typing());
    chat.insertBefore(wrap, sugg);
    S.qa.push(q);
    if (q === 'Why is Cedar cheaper?') ANSWERS[q] = `Cedar's 18.90% APR costs ${fmt(Q('cedar').cost)} in interest and fees over 24 months. Brightpath's 24.99% costs ${fmt(Q('bright').cost)}, so Cedar saves you ${fmt(Q('bright').cost - Q('cedar').cost)}${S.budget && Q('cedar').mo <= S.budget ? ` and stays under your $${S.budget} budget` : ''}.`;
    const answer = ANSWERS[q] || "Good question. Based on these examples, Cedar has the lowest monthly payment and total cost. Final terms come from each lender.";
    const isSaved = cur === '06';
    const finish = () => { const tm = wrap.querySelector('.typing-msg'); if (tm) tm.remove(); const a = document.createElement('div'); a.innerHTML = bara([answer, { t: isSaved ? 'Based on your saved results. Not a new offer.' : 'Based on the examples above. Not a loan offer.', s: true }]); wrap.appendChild(a.firstElementChild); chat.scrollTop = chat.scrollHeight; const sb = $('[data-act=send]'); if (sb) sb.querySelector('.ms').textContent = 'arrow_upward'; if (cur === '14') cur = '15', markDir(); };
    chat.scrollTop = chat.scrollHeight;
    if (o.instant) return finish();
    const sb = $('[data-act=send]'); if (sb) { sb.classList.add('on'); sb.querySelector('.ms').textContent = 'stop'; }
    if (cur === '13') { cur = '14'; markDir(); }
    if (!o.hold) later(finish, 1500);
  }

  function bindSticky() {
    const cards = $('[data-cards]'), chat = $('[data-qa]'), slot = $('[data-sticky-slot]');
    if (!cards || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => {
      const show = !e.isIntersecting && S.qa.length > 0 && e.boundingClientRect.top < e.rootBounds.top + 10;
      if (show && !slot.firstChild) { const n = selCount(); slot.innerHTML = `<div class="sticky-sel"><div class="grow"><b style="font-size:14px;display:block">${n} selected</b><span class="t12">${Object.keys(S.sel).filter((k) => S.sel[k]).map((k) => k === 'cedar' ? `Cedar (${fmt(Q('cedar').mo)}/mo)` : LENDERS[k].short).join(', ')}</span></div><button class="link" style="display:flex;align-items:center;gap:4px;font-size:14px;padding:8px 10px" data-act="to-cards">${ms('arrow_upward')}Cards</button><button class="btn-sm" data-act="next">Continue</button></div>`; }
      if (!show && slot.firstChild) slot.innerHTML = '';
    }, { root: chat, threshold: 0 });
    io.observe(cards);
  }

  function bindAmount() {
    const r = $('[data-range]');
    const upd = () => { S.amount = +r.value; r.style.setProperty('--p', ((S.amount - 500) / 34500) * 100 + '%'); $('[data-amt]').textContent = fmt(S.amount); $('[data-amtbtn]').textContent = 'Continue with ' + fmt(S.amount); $$('[data-act=amt]').forEach((c) => c.classList.toggle('sel', +c.dataset.v === S.amount)); };
    r.addEventListener('input', upd);
  }

  function bindSsn() {
    const inp = $('[data-ssn]'); if (!inp) return;
    inp.addEventListener('input', () => { const digits = inp.value.replace(/\D/g, ''); if (inp.value.includes('•')) { const kept = S.ssn.slice(0, inp.value.replace(/[^•\d]/g, '').length); S.ssn = (kept + digits).slice(0, 9); } else S.ssn = digits.slice(0, 9); const pos = S.ssn.length; inp.value = ssnDisplay(); refresh16(); inp.setSelectionRange(inp.value.length, inp.value.length); if (pos === 9 && !ssnOk()) { go(cur, { noHistory: true }); } });
  }
  const refresh16 = () => { const b = $('[data-ssnbtn]'); if (b) b.disabled = !(ssnOk() && S.consent); };

  function startCountdown() {
    let n = selCountAccepted() > 1 ? 10 : 5; const b = $('[data-cd]');
    const draw = () => { if (b) b.innerHTML = `Continue to Cedar (${n}s)${ms('open_in_new')}`; };
    draw();
    const stop = () => { clearTimers(); if (b) b.innerHTML = `Continue to Cedar${ms('open_in_new')}`; const c = $('[data-act=cancel-cd]'); if (c) c.remove(); };
    every(() => { n -= 1; if (n <= 0) { S.homeState = 'C'; go('21'); } else draw(); }, 1000);
    $('.chat').addEventListener('scroll', stop, { once: true });
    document.addEventListener('visibilitychange', stop, { once: true });
    window._stopCd = stop;
  }
  const selCountAccepted = () => 1;

  function bindRegister() {
    const chk = () => { const pw = $('[data-pw]').value, pw2 = $('[data-pw2]').value, em = $('[data-email]').value; $('[data-sendcode]').disabled = !(pwOk() && pw === pw2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) && S.regConsent); };
    $$('.inp input').forEach((i) => i.addEventListener('input', chk)); chk(); window._chkReg = chk;
  }

  function bindOtp(id) {
    const inp = $('[data-otp]');
    later(() => inp.focus(), 200);
    inp.addEventListener('input', () => { S.otp = inp.value.replace(/\D/g, '').slice(0, 6); inp.value = S.otp; const boxes = $$('.otp .box'); boxes.forEach((b, i) => { b.textContent = S.otp[i] || ''; b.classList.toggle('on', i === Math.min(S.otp.length, 5) && S.otp.length < 6); }); $('[data-act=verify]').disabled = !(S.otp.length === 6 && S.regConsent); });
    if (S.resend > 0) every(() => { S.resend -= 1; const el = $('[data-resend]'); if (S.resend <= 0) { cur = '28'; go('28', { noHistory: true }); } else if (el) el.textContent = `Resend in ${S.resend}s`; }, 1000);
  }

  function poll() {
    later(() => { const el = $('[data-poll=lone]'); if (el) el.innerHTML = `${ms('check_circle', 'fill')}Received`; el && (el.style.color = 'var(--green)'); }, 900);
    later(() => { const el = $('[data-poll=cedar]'); if (el) { el.innerHTML = `${ms('check_circle', 'fill')}Received`; el.style.color = 'var(--green)'; } }, 1800);
    later(() => { const target = { matched: '18', partner: '22', declined: '18', timeout: '33', nomatch: '34' }[S.sim]; go(target, { noHistory: true }); }, 2600);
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
    if (!m) dobErr = 'Use MM/DD/YYYY, like 05/01/1990.'; else { const age = (new Date(2026, 11, 17) - new Date(+m[3], +m[1] - 1, +m[2])) / 31557600000; if (age < 18) dobErr = 'You must be 18 or older to apply.'; }
    let phErr = ph.length !== 10 ? 'Enter a 10-digit mobile number.' : /^[01]/.test(ph) ? "Area codes don't start with 0 or 1." : '';
    const setErr = (key, msg) => { const w = $(`[data-f=${key}]`); const inp = w.querySelector('.inp'); const old = w.querySelector('.emsg'); old && old.remove(); if (msg) { inp.classList.add('err'); w.querySelector('.field').insertAdjacentHTML('beforeend', `<div class="emsg">${ms('error')}<span>${msg}</span></div>`); errs.push(w); } else inp.classList.remove('err'); };
    setErr('dob', dobErr); setErr('phone', phErr);
    if (!S.mil) errs.push($('[data-f=mil]'));
    if (errs.length) { errs[0].scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    toast('Details saved'); go('16');
  }

  /* ---------- actions ---------- */
  const ACT = {
    'skip-splash': () => go(homeId(), { noHistory: true }),
    back, exit: () => { if (['13', '14', '15', '16', '17', '18', '19', '07', '08', '09', '10', '11', '12', '36', '35'].includes(cur)) { S.homeState = 'B'; toast('Draft saved on this phone'); } prev = []; go(homeId(), { noHistory: true }); },
    'tab-home': () => { prev = []; go(homeId(), { noHistory: true }); }, 'tab-account': () => { prev = []; go(S.signedIn ? '25' : '24', { noHistory: true }); },
    signin: () => { S.tab = 'login'; go('30'); }, login: () => { S.tab = 'login'; go('30'); },
    purpose: (v) => { S.purpose = v; S.amount = PURPOSES.find((p) => p[0] === v)[4]; go('10'); },
    resume: () => go('12'), 'new-search': () => { if (confirm('Start a new search? Your saved draft will be cleared.')) { S = Object.assign(init(), { signedIn: S.signedIn }); prev = []; go('02', { noHistory: true }); } },
    fresh: () => { S.ssn = ''; S.consent = false; go('16'); }, go10: () => go('10'),
    'open-lender': () => { if (window._stopCd) window._stopCd(); S.homeState = 'C'; go('21'); }, 'close-tab': () => { window._stopCd = null; back(); },
    go: (v) => go(v), go26: () => { S.tab = 'create'; go('26'); }, go26c: () => { S.tab = 'create'; go('26', { noHistory: true }); }, go36: () => go('36'),
    example: (v) => { const ta = $('[data-composer]'); ta.value = v; ta.dispatchEvent(new Event('input')); ta.focus(); },
    append: (v) => { const ta = $('[data-composer]'); ta.value = (ta.value.trim() || 'I need a loan') + v; ta.dispatchEvent(new Event('input')); ta.focus(); },
    strip: () => { const ta = $('[data-composer]'); const t = ta.value.replace(/(my\s+)?(ssn|social security( number)?)( is)?\s*/ig, '').replace(/\b\d{3}[- ]?\d{2}[- ]?\d{4}\b/g, '').replace(/\d{13,19}/g, '').replace(/\s*[.,]\s*$/, '').replace(/\s{2,}/g, ' ').trim(); go('07', { noHistory: true }); const n = $('[data-composer]'); n.value = t; n.dispatchEvent(new Event('input')); n.focus(); },
    send, 'edit-field': (v) => { if (v === 'purpose') { go('10'); return; } if (v === 'credit') { go('12'); return; } if (v === 'term') { toast('Bara will ask about payoff time later'); return; } S.editField = v; go('09', { noHistory: true }); },
    preset: (v) => { const n = +v; if (S.editField === 'amount') S.amount = n; else S.budget = n; const inp = $('[data-editval]'); inp.value = n || ''; $$('[data-act=preset]').forEach((c) => c.classList.toggle('sel', +c.dataset.v === n)); },
    'sheet-done': () => { const v = parseInt(($('[data-editval]') || {}).value, 10); if (S.editField === 'amount' && v) S.amount = Math.min(35000, Math.max(500, v)); if (S.editField === 'budget') S.budget = v || 0; go('08', { noHistory: true }); },
    'confirm-ok': () => go('12'),
    'amt-': () => { S.amount = Math.max(500, S.amount - 500); go('10', { noHistory: true }); }, 'amt+': () => { S.amount = Math.min(35000, S.amount + 500); go('10', { noHistory: true }); }, amt: (v) => { S.amount = +v; go('10', { noHistory: true }); },
    prio: (v) => { S.priority = v; go('11', { noHistory: true }); }, credit: (v) => { S.credit = v; go('12', { noHistory: true }); },
    sel: (v, el) => { S.sel[v] = !S.sel[v]; el.classList.toggle('sel', S.sel[v]); el.querySelector('.check').classList.toggle('on', S.sel[v]); const b = $('[data-cntbtn]'); b.textContent = `Check real options (${selCount()})`; b.disabled = !selCount(); },
    ask: (v) => ask(v), 'to-cards': () => $('[data-cards]').scrollIntoView({ behavior: 'smooth', block: 'start' }),
    'ssn-eye': () => { S.ssnShow = !S.ssnShow; go(cur, { noHistory: true }); }, consent: (v, el, e) => { if (e.target.closest('[data-act=terms]')) return; S.consent = !S.consent; el.querySelector('.check').classList.toggle('on', S.consent); refresh16(); },
    terms: (v, el, e) => { e.stopPropagation(); if (cur === '16') { app.firstElementChild.insertAdjacentHTML('beforeend', termsSheet()); cur = '17'; markDir(); } else { app.firstElementChild.insertAdjacentHTML('beforeend', termsSheet()); } },
    'close-sheet': () => { $$('.scrim, .sheet').forEach((n) => n.remove()); if (cur === '17') { cur = '16'; markDir(); } if (cur === '30') { cur = '30'; } },
    'close-sheet-focus': () => { $$('.scrim, .sheet').forEach((n) => n.remove()); const p = $('[data-loginpw]'); p && p.focus(); },
    presel: (v) => { S.preSel[v] = !S.preSel[v]; go('18', { noHistory: true }); },
    pick: (v, el) => { S[el.dataset.k] = v; const keep = $('.chat').scrollTop; go(cur, { noHistory: true }); $('.chat').scrollTop = keep; },
    'cancel-cd': () => window._stopCd && window._stopCd(),
    smaller: () => { S.amount = 1500; toast('Amount changed to $1,500'); go('10'); }, nfcc: () => toast('Opens NFCC.org in a secure browser tab'),
    toast: (v) => toast(v), 'toast-mail': () => toast('Opens your email app'), disclosures: () => toast('Opens rates, APR and representative example'),
    switch: (v, el) => { S.switches[v] = !S.switches[v]; el.querySelector('.switch').classList.toggle('on', S.switches[v]); if (v === 'alerts' && S.switches[v]) toast('Android will ask to allow notifications'); },
    signout: () => { S.signedIn = false; S.homeState = 'A'; prev = []; go('24', { noHistory: true }); },
    'reg-consent': (v, el, e) => { if (e.target.closest('[data-act=terms]')) return; S.regConsent = !S.regConsent; el.querySelector('.check').classList.toggle('on', S.regConsent); if (window._chkReg && cur === '26') window._chkReg(); const vb = $('[data-act=verify]'); if (vb) vb.disabled = !(S.otp.length === 6 && S.regConsent); },
    'send-code': () => { S.resend = 42; S.otp = ''; go('27'); }, resend: () => { S.resend = 60; toast('New code sent'); go('27', { noHistory: true }); },
    verify: () => { if (S.otp === '000000') { toast("That code doesn't match. Check your email or resend."); return; } S.signedIn = true; go('29'); },
    'bio-on': () => { S.switches.bio = true; S.bio = true; toast('Biometric unlock is on'); prev = []; go(S.homeState === 'C' ? '04' : '25', { noHistory: true }); }, 'bio-skip': () => { prev = []; go('25', { noHistory: true }); },
    'show-prompt': () => go('30', { noHistory: true }), 'bio-pass': () => { S.signedIn = true; toast('Signed in'); S.homeState = S.homeState === 'A' ? 'C' : S.homeState; prev = []; go(homeId(), { noHistory: true }); },
    'do-login': () => { const p = $('[data-loginpw]'); if (!p.value) { p.closest('.inp').classList.add('err'); toast('Enter your password'); return; } S.signedIn = true; go('29'); },
    forgot: () => go('31'), 'resend-link': (v, el) => { let n = 60; el.disabled = true; el.style.color = 'var(--ink4)'; toast('Reset link sent again'); const t = every(() => { n -= 1; el.innerHTML = n > 0 ? `Resend in ${n}s` : `${ms('refresh')}Resend link`; if (n <= 0) { clearInterval(t); el.disabled = false; el.style.color = ''; } }, 1000); },
    'check-status': () => { S.sim = 'matched'; go('32', { noHistory: true }); },
    mil: (v, el) => { S.mil = v; $$('[data-mil] .chip').forEach((c) => { const on = c.dataset.v === v; c.className = 'chip' + (on ? ' sel' : ''); c.style.cssText = 'height:44px'; }); const e = $('[data-milerr]'); e && e.remove(); },
    validate36,
    next: () => {
      const flow = { '10': '11', '11': '12', '12': '13', '13': '16', '14': '16', '15': '16', '16': '32', '17': '32', '18': S.preSel.lone ? '19' : '20', '19': S.sim === 'declined' ? (S.partner ? '22' : '23') : '20' };
      if (cur === '16' || cur === '17') { if (!(ssnOk() && S.consent)) return; }
      go(flow[cur] || homeId());
    }
  };

  app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]'); if (!el || !app.contains(el)) return;
    const a = el.dataset.act; if (ACT[a]) { e.preventDefault(); ACT[a](el.dataset.v, el, e); }
  });

  /* ---------- directory & simulators ---------- */
  const JUMP = {
    '02': () => { S.homeState = 'A'; S.signedIn = false; }, '03': () => { S.homeState = 'B'; }, '04': () => { S.homeState = 'C'; S.signedIn = true; }, '05': () => { S.homeState = 'D'; S.signedIn = true; },
    '06': () => { S.homeState = 'C'; S.signedIn = true; }, '14': () => { S.qa = []; }, '15': () => { S.qa = []; }, '13': () => { S.qa = []; },
    '16': () => { S.ssn = ''; S.consent = false; }, '17': () => { S.ssn = ''; S.consent = false; }, '19': () => { S.routing = '111000025'; },
    '22': () => { S.sim = 'partner'; }, '23': () => { S.sim = 'declined'; }, '24': () => { S.signedIn = false; }, '25': () => { S.signedIn = true; }, '26': () => { S.tab = 'create'; S.regConsent = false; },
    '27': () => { S.resend = 42; S.otp = '4829'; S.regConsent = true; }, '28': () => { S.resend = 0; S.otp = '482916'; S.regConsent = true; }, '30': () => { S.bio = true; S.tab = 'login'; }, '32': () => { S.sim = 'matched'; }, '33': () => { S.sim = 'timeout'; }, '34': () => { S.sim = 'nomatch'; }
  };
  function jump(id) { prev = []; (JUMP[id] || (() => { }))(); go(id, { noHistory: true }); if (id === '17') { app.firstElementChild.insertAdjacentHTML('beforeend', termsSheet()); } closeDir(); }
  function dirHTML() { return GROUPS.map(([g, a, b]) => `<h2>${g}</h2>` + Array.from({ length: b - a + 1 }, (_, i) => { const id = String(a + i).padStart(2, '0'); return `<button class="dir-item" data-jump="${id}"><b>${id}</b>${TITLES[id]}</button>`; }).join('')).join(''); }
  function simHTML() { return `<h2>Step 6 预审结果模拟</h2><div class="sim">${[['matched', '匹配成功 → 18'], ['partner', '贷超兜底 → 22'], ['declined', '投递全拒 → 23'], ['timeout', '连接超时 → 33'], ['nomatch', '无匹配 → 34']].map(([k, l]) => `<button data-sim="${k}" class="${S.sim === k ? 'on' : ''}">${l}</button>`).join('')}</div>`; }
  function markDir() { document.querySelectorAll('.dir-item').forEach((d) => d.classList.toggle('on', d.dataset.jump === cur)); document.querySelectorAll('[data-sim]').forEach((d) => d.classList.toggle('on', d.dataset.sim === S.sim)); }
  const side = document.getElementById('side-dir'); side.innerHTML = simHTML() + dirHTML();
  const sheetDir = document.getElementById('sheet-dir'); sheetDir.innerHTML = simHTML() + dirHTML();
  document.addEventListener('click', (e) => {
    const j = e.target.closest('[data-jump]'); if (j) jump(j.dataset.jump);
    const s = e.target.closest('[data-sim]'); if (s) { S.sim = s.dataset.sim; S.partner = S.sim === 'partner'; if (S.sim === 'partner') S.sim = 'partner'; markDir(); toast('Step 6 will show: ' + s.textContent); }
  });
  const dirSheet = document.getElementById('dir-sheet');
  document.getElementById('dir-fab').addEventListener('click', () => dirSheet.classList.add('open'));
  dirSheet.addEventListener('click', (e) => { if (e.target === dirSheet || e.target.closest('.close')) closeDir(); });
  function closeDir() { dirSheet.classList.remove('open'); }
  document.getElementById('reset').addEventListener('click', () => { S = init(); prev = []; go('01', { noHistory: true }); });

  /* ---------- layout ---------- */
  const isMobile = () => matchMedia('(max-width: 768px)').matches || (matchMedia('(pointer: coarse)').matches && innerWidth < 900);
  const phone = document.getElementById('phone');
  function layout() {
    const mob = isMobile(); document.body.classList.toggle('mobile', mob);
    if (mob) { const vw = innerWidth, vh = (window.visualViewport ? visualViewport.height : innerHeight); const z = vw / 390; app.style.zoom = z; app.style.setProperty('--h', (vh / z) + 'px'); phone.style.transform = ''; phone.style.height = vh + 'px'; }
    else { app.style.zoom = ''; app.style.setProperty('--h', '844px'); phone.style.height = ''; const k = Math.min(1, (innerHeight - 48) / 844); phone.style.transform = `scale(${k})`; }
  }
  addEventListener('resize', layout); if (window.visualViewport) visualViewport.addEventListener('resize', () => { layout(); const f = document.activeElement; if (f && app.contains(f)) setTimeout(() => f.scrollIntoView({ block: 'nearest' }), 50); });
  layout();
  const start = (location.hash.match(/s=(\d\d)/) || [])[1];
  if (start && SCREENS[SPEC[start] || start]) jump(start); else go('01', { noHistory: true });
  /* expose for poster bridge */
  window.CB = { go, jump, S: () => S, setSimPartner: () => { S.partner = true; } };
  /* partner sim wiring */
  const origNext = ACT.next; ACT.next = () => { if ((cur === '16' || cur === '17') && S.sim === 'partner') { if (!(ssnOk() && S.consent)) return; go('32'); return; } origNext(); };
})();
