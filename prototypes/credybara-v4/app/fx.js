// 1128 · Texas lender adaptation on top of the V5-MVP card flow (flow.js keeps steps 1–3, the comparison,
// delivery and handoff). This file replaces: the amount card, email before the comparison, the shared
// details (three parts) and the permission card with SSN, the precheck result, and adds the provider
// details card with the lender's admission rules. Lumen Test is configured as the Texas lender.

const FX_CK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
const FX_EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const fxDigits = s => String(s || '').replace(/\D/g, '');
const fxMaskDate = raw => { const d = fxDigits(raw).slice(0, 8); return d.length > 4 ? d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4) : d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d; };
const fxMaskPhone = raw => { let d = fxDigits(raw); if (d.length === 11 && d[0] === '1') d = d.slice(1); d = d.slice(0, 10); return d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d; };
const fxMaskSSN = raw => { const d = fxDigits(raw).slice(0, 9); return d.length > 5 ? `${d.slice(0, 3)}-${d.slice(3, 5)}-${d.slice(5)}` : d.length > 3 ? `${d.slice(0, 3)}-${d.slice(3)}` : d; };
const fxMaskMoney = raw => { const d = fxDigits(raw).replace(/^0+/, '').slice(0, 6); return d ? (+d).toLocaleString('en-US') : ''; };
const fxParseDate = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s || ''); if (!m) return null; const d = new Date(+m[3], +m[1] - 1, +m[2]); return d.getMonth() === +m[1] - 1 && d.getDate() === +m[2] ? d : null; };
const fxFmt = d => `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}/${d.getFullYear()}`;
const fxAba = r => { if (!/^\d{9}$/.test(r)) return false; const n = r.split('').map(Number); return (3 * (n[0] + n[3] + n[6]) + 7 * (n[1] + n[4] + n[7]) + n[2] + n[5] + n[8]) % 10 === 0; };
const FX_BANKS = {'021000021':'JPMorgan Chase Bank','111000025':'Bank of America','111900659':'Wells Fargo Bank','114000093':'Frost Bank','063216608':'Test Bank of Texas','031100209':'Example Savings Bank'};
// Texas lender's declined routing numbers. Prototype sample only; the real list comes from the lender (Q14).
const FX_BLOCKED = {'031100209': true};
const FX_ZIPS = {'78701':['Austin','TX'],'78205':['San Antonio','TX'],'75201':['Dallas','TX'],'75001':['Addison','TX'],'77002':['Houston','TX'],'76102':['Fort Worth','TX'],'79901':['El Paso','TX'],'10001':['New York','NY'],'90012':['Los Angeles','CA']};
const FX_FREQ = [['W','Weekly'],['B','Every 2 weeks'],['S','Twice a month'],['M','Monthly']];
const FX_FREQ_NAME = {W:'weekly',B:'every 2 weeks',S:'twice a month',M:'monthly'};
const FX_AGE = [['0','Less than 3 months'],['3','3–12 months'],['12','1–2 years'],['24','2+ years']];
const FX_NEED_LABEL = {id:'Photo ID', bank:'Bank account', payday:'Payday', job:'Job details'};
const FX_MAIL_FIX = {'gmial.com':'gmail.com','gmal.com':'gmail.com','gmai.com':'gmail.com','gnail.com':'gmail.com','gmail.co':'gmail.com','yaho.com':'yahoo.com','yahooo.com':'yahoo.com','hotmial.com':'hotmail.com','hotmal.com':'hotmail.com','outlok.com':'outlook.com','iclod.com':'icloud.com'};
const FX_STATE_NAMES = {AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',DE:'Delaware',DC:'District of Columbia',FL:'Florida',GA:'Georgia',HI:'Hawaii',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming'};
// State is a dropdown, as in the MVP frontend: "TX (Texas)", submitted as the 2-letter code.
const fxStateSelect = (key, value) => `<select id="fx-${key}"><option value="">Choose one</option>${Object.keys(FX_STATE_NAMES).map(c => `<option value="${c}" ${value === c ? 'selected' : ''}>${c} (${FX_STATE_NAMES[c]})</option>`).join('')}</select>`;
const fxField = (key, label, input, extra = '') => `<div class="field" data-f="${key}"><label for="fx-${key}">${label}</label>${input}${extra}<span class="field-error" data-err="${key}" role="alert"></span></div>`;
const fxSeg = (key, label, opts, value, cls) => `<div class="field" data-f="${key}"><span class="label" id="fx-${key}-l">${label}</span><div class="fseg ${cls}" role="radiogroup" aria-labelledby="fx-${key}-l">${opts.map(([v, l]) => `<button type="button" role="radio" data-seg="${key}" data-v="${v}" aria-checked="${value === v}">${l}</button>`).join('')}</div><span class="field-error" data-err="${key}" role="alert"></span>`;
function fxShowErrors(root, e){ root.querySelectorAll('[data-err]').forEach(n => { const k = n.dataset.err; n.textContent = e[k] || ''; const f = n.closest('.field'); if (f) f.classList.toggle('bad', !!e[k]); const seg = f && f.querySelector('.fseg'); if (seg) seg.classList.toggle('bad', !!e[k]); }); const first = Object.keys(e)[0]; if (first) root.querySelector(`[data-f="${first}"] input, [data-f="${first}"] button`)?.focus(); }

/* ---------- Amount: $100, then $200–$10,000 in $200 steps; the last stop reads $10,000+ ---------- */
const FX_STOPS = [100]; for (let a = 200; a <= 10000; a += 200) FX_STOPS.push(a);
const fxAmt = a => money(a) + (a >= 10000 ? '+' : '');
askAmount = function(mode){
  baraMsg('<b>How much would you like to borrow?</b>');
  let i = FX_STOPS.reduce((best, x, k) => Math.abs(x - S.amount) < Math.abs(FX_STOPS[best] - S.amount) ? k : best, 0);
  const b = activeCard(`<div class="form amt-card"><div class="amt-top"><h3><label for="amt-range">Loan amount</label></h3><output for="amt-range" class="num"></output></div><div class="amt-row"><button type="button" data-d="-1" aria-label="Previous amount">−</button><input id="amt-range" type="range" min="0" max="${FX_STOPS.length - 1}" step="1"><button type="button" data-d="1" aria-label="Next amount">+</button></div><div class="amt-ends num"><span>$100</span><span>$10,000+</span></div><p class="help">Drag to choose an amount in $200 steps. Use − and + to move one step.</p><div class="form-foot"><button class="btn primary" data-amount type="button">Use this amount</button></div></div>`);
  const input = b.querySelector('input'), out = b.querySelector('output');
  const show = () => { out.textContent = fxAmt(FX_STOPS[i]); input.value = i; input.setAttribute('aria-valuetext', fxAmt(FX_STOPS[i])); };
  show();
  input.oninput = () => { i = +input.value; show(); };
  b.querySelectorAll('[data-d]').forEach(x => x.onclick = () => { i = Math.max(0, Math.min(FX_STOPS.length - 1, i + +x.dataset.d)); show(); });
  b.querySelector('[data-amount]').onclick = () => {
    const a = FX_STOPS[i]; S.amount = a; freeze(); b.remove(); userMsg(fxAmt(a));
    if (mode === 'edit' && S.pref){ setStep(4); renderResults(); return; }
    setStep(2);
    choices('What matters most?', PREFS.map(p => ({value:p.key, label:p.label, hint:p.hint, icon:ICON[p.key]})), value => { S.pref = value; setStep(3); askCredit(); });
  };
};

/* ---------- Step 4: email before the comparison (asked once per search) ---------- */
const fxBaseResults = renderResults;
renderResults = function(keep){ if (S.email) return fxBaseResults(keep); fxAskEmail(() => fxBaseResults(keep)); };
function fxAskEmail(next){
  baraMsg('<b>Your comparison is ready.</b> Where should we email a copy? You can come back to it anytime.');
  const b = activeCard(`<form class="fx" novalidate><div class="fx-head"><h3>Email me my comparison</h3></div>${fxField('email', 'Email', '<input id="fx-email" type="email" inputmode="email" autocomplete="email" placeholder="name@example.com">', '<span class="help" data-fix hidden></span>')}<p class="fine" style="margin:-4px 0 12px">We’ll email this comparison and reminders about your request. Unsubscribe anytime. See our <button class="edit" type="button" data-policy="privacy" style="padding:0">Privacy Notice</button>.</p><div class="fx-foot"><span class="lock" style="margin:0;flex:1">${ICON.lock}No SSN or bank details needed to compare.</span><button class="btn primary" type="submit">Show my comparison</button></div></form>`);
  const form = b.querySelector('form'), input = form.querySelector('input'), fix = form.querySelector('[data-fix]');
  const suggest = () => { const v = input.value.trim(), at = v.lastIndexOf('@'), dom = at > 0 ? v.slice(at + 1).toLowerCase() : ''; const to = FX_MAIL_FIX[dom]; fix.hidden = !to; if (to){ const s = v.slice(0, at + 1) + to; fix.innerHTML = `Did you mean <button class="fixmail" type="button">${esc(s)}</button>?`; fix.querySelector('button').onclick = () => { input.value = s; fix.hidden = true; fxShowErrors(form, {}); input.focus(); }; } };
  input.oninput = () => { suggest(); fxShowErrors(form, {}); };
  form.onsubmit = e => {
    e.preventDefault();
    const v = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v)){ fxShowErrors(form, {email:'Enter a valid email, like name@example.com.'}); return; }
    S.email = v; applicant.email = v; freeze(); b.remove(); userMsg(esc(v)); next();
  };
  input.focus({preventScroll:true});
}
const fxBaseReset = reset;
reset = function(){ fxBaseReset(); S.email = ''; fxD = fxNewDraft(); fxX = fxNewExtra(); };
$('#restart').addEventListener('click', () => { S.email = ''; fxD = fxNewDraft(); fxX = fxNewExtra(); });

/* ---------- Step 5: shared details in three parts, then permission with SSN ---------- */
const fxNewDraft = () => ({first:'', last:'', dob:'', mil:'', phone:'', street:'', apt:'', zip:'', city:'', state:'', employer:'', income:'', freq:'', sec:0, done:[false, false, false]});
let fxD = fxNewDraft();
const FX_SECS = ['About you', 'Phone and home', 'Income'];
function fxSummary(k){
  const d = fxD, dob = fxParseDate(d.dob);
  if (k === 0) return `${esc(d.first)} ${esc(d.last)}${dob ? ' · ' + dob.toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'}) : ''} · ${d.mil === 'Y' ? 'Military' : 'Not military'}`;
  if (k === 1) return `${esc(d.phone)} · ${esc(d.street)}${d.apt ? ' ' + esc(d.apt) : ''}, ${esc(d.city)}, ${esc(d.state)} ${esc(d.zip)}`;
  return `${esc(d.employer)} · $${esc(d.income)}/mo · Paid ${FX_FREQ_NAME[d.freq] || ''}`;
}
function fxSecHTML(k){
  const d = fxD;
  if (k === 0) return `<div class="row2">${fxField('first', 'First name', `<input id="fx-first" autocomplete="given-name" value="${esc(d.first)}">`)}${fxField('last', 'Last name', `<input id="fx-last" autocomplete="family-name" value="${esc(d.last)}">`)}</div>${fxField('dob', 'Date of birth', `<input id="fx-dob" inputmode="numeric" autocomplete="bday" maxlength="10" placeholder="MM/DD/YYYY" value="${esc(d.dob)}">`, '<span class="help">Type the numbers; slashes are added for you. You must be 18 or older.</span>')}${fxSeg('mil', 'Are you on active military duty, or a dependent of someone who is?', [['Y', 'Yes'], ['N', 'No']], d.mil, 'two')}<p class="help" style="margin:-4px 0 12px">Federal law sets extra protections for service members and their families.</p></div>`;
  if (k === 1) return `${fxField('phone', 'Mobile phone', `<input id="fx-phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(512) 555-0142" value="${esc(d.phone)}">`)}<p class="tcpa">By giving your number, you agree that Credybara and the providers you choose may call or text you about this request, including by automated means. Consent is not required to get a loan. Message and data rates may apply.</p>${fxField('street', 'Street address', `<input id="fx-street" autocomplete="address-line1" placeholder="1204 Elm Street" value="${esc(d.street)}">`)}${fxField('apt', 'Apt, suite or unit <span class="opt">(optional)</span>', `<input id="fx-apt" autocomplete="address-line2" value="${esc(d.apt)}">`)}<div class="row-zip">${fxField('zip', 'ZIP code', `<input id="fx-zip" inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="78701" value="${esc(d.zip)}">`)}${fxField('city', 'City', `<input id="fx-city" autocomplete="address-level2" value="${esc(d.city)}">`)}${fxField('state', 'State', fxStateSelect('state', d.state))}</div>`;
  const inc = +fxDigits(d.income);
  return `${fxField('employer', 'Employer or income source', `<input id="fx-employer" autocomplete="organization" value="${esc(d.employer)}">`, '<span class="help">If you’re self-employed, enter your business name.</span>')}${fxField('income', 'Monthly income before taxes', `<div class="inp money"><span class="pre">$</span><input id="fx-income" inputmode="numeric" value="${esc(d.income)}"></div>`, `<span class="help" data-inc-help>${inc ? `About $${(inc * 12).toLocaleString('en-US')} a year.` : 'Include wages, benefits and other regular income. A monthly amount, before taxes.'}</span>`)}${fxSeg('freq', 'How often are you paid?', FX_FREQ, d.freq, 'four')}</div>`;
}
function fxCheckSec(k){
  const d = fxD, e = {}, name = /^[A-Za-z][A-Za-z .'\-]*$/;
  if (k === 0){
    ['first', 'last'].forEach(f => { const x = d[f].trim(); if (!x) e[f] = `Enter your ${f === 'first' ? 'first' : 'last'} name.`; else if (!name.test(x)) e[f] = 'Use letters only.'; });
    const dob = fxParseDate(d.dob), adult = new Date(); adult.setFullYear(adult.getFullYear() - 18); const old = new Date(); old.setFullYear(old.getFullYear() - 100);
    if (!d.dob) e.dob = 'Enter your date of birth.'; else if (!dob) e.dob = 'Use MM/DD/YYYY, like 05/01/1990.'; else if (dob > adult) e.dob = 'You must be 18 or older to apply.'; else if (dob < old) e.dob = 'Check the year.';
    if (!d.mil) e.mil = 'Choose Yes or No.';
  } else if (k === 1){
    const p = fxDigits(d.phone); if (p.length !== 10) e.phone = 'Enter a 10-digit mobile number.'; else if (/^[01]/.test(p)) e.phone = 'Area codes don’t start with 0 or 1.';
    if (!d.street.trim()) e.street = 'Enter your street address.'; else if (!/\d/.test(d.street)) e.street = 'Include your house or building number.';
    if (!/^\d{5}$/.test(d.zip)) e.zip = 'Enter a 5-digit ZIP code.';
    if (!d.city.trim()) e.city = 'Enter your city.';
    if (!FX_STATE_NAMES[d.state]) e.state = 'Choose the state you live in.';
  } else {
    if (!d.employer.trim()) e.employer = 'Enter your employer or income source.';
    if (!+fxDigits(d.income)) e.income = 'Enter your monthly income before taxes.';
    if (!d.freq) e.freq = 'Choose how often you’re paid.';
  }
  return e;
}
showDetails = function(){
  baraMsg('<b>A few details to check your selected options.</b> We ask these once and use them for every provider you pick.');
  const host = activeCard('<div data-fx-details></div>');
  fxD.sec = fxD.done.indexOf(false); if (fxD.sec < 0) fxD.sec = 0;
  fxRenderDetails(host);
};
function fxRenderDetails(host){
  const d = fxD, k = d.sec;
  const card = `<form class="fx" novalidate data-sec="${k}"><div class="fx-head"><h3>${FX_SECS[k]}</h3><span class="fx-count">${k + 1} of 3</span></div>${fxSecHTML(k)}<div class="fx-foot">${k === 0 ? '<span class="fine">Use your legal name, as on your ID.</span>' : k === 1 ? `<span class="lock" style="margin:0;flex:1">${ICON.lock}We use your phone and address only for this request.</span>` : '<span class="fine">Providers use this to check what you can afford.</span>'}<button class="btn primary" type="submit">${k === 2 ? 'Review' : 'Continue'}</button></div></form>`;
  // Done parts sit above the open part, in order.
  const before = FX_SECS.map((t, i) => i < k && d.done[i] ? i : -1).filter(i => i >= 0), after = FX_SECS.map((t, i) => i > k && d.done[i] ? i : -1).filter(i => i >= 0);
  const done = i => `<div class="fx-done"><span class="ok">${FX_CK}</span><b>${FX_SECS[i]}</b><span>${fxSummary(i)}</span><button class="edit" type="button" data-edit-sec="${i}">Edit</button></div>`;
  host.innerHTML = before.map(done).join('') + card + after.map(done).join('');
  const form = host.querySelector('form');
  host.querySelectorAll('[data-edit-sec]').forEach(x => x.onclick = () => { d.sec = +x.dataset.editSec; fxRenderDetails(host); });
  form.querySelectorAll('input,select').forEach(input => input.oninput = input.onchange = () => {
    const f = input.id.slice(3); let v = input.value;
    if (f === 'dob') v = fxMaskDate(v); if (f === 'phone') v = fxMaskPhone(v); if (f === 'income') v = fxMaskMoney(v);
    if (f === 'zip'){ v = fxDigits(v).slice(0, 5); if (v.length === 5){ const z = FX_ZIPS[v]; const st = z ? z[1] : (typeof zipToState === 'function' ? zipToState(v) : ''); if (z && !d.city) { d.city = z[0]; form.querySelector('#fx-city').value = z[0]; } if (st && !d.state){ d.state = st; form.querySelector('#fx-state').value = st; } } }
    if (f === 'state') v = v.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 2);
    if (v !== input.value) input.value = v;
    d[f] = v;
    const err = form.querySelector(`[data-err="${f}"]`); if (err && err.textContent){ err.textContent = ''; err.closest('.field').classList.remove('bad'); }
    if (f === 'income'){ const n = +fxDigits(v), h = form.querySelector('[data-inc-help]'); h.className = 'help' + (n > 40000 ? ' warn' : ''); h.textContent = n ? `About $${(n * 12).toLocaleString('en-US')} a year.${n > 40000 ? ' Is this monthly? Most people enter a monthly amount here.' : ''}` : 'Include wages, benefits and other regular income. A monthly amount, before taxes.'; }
  });
  form.querySelectorAll('[data-seg]').forEach(x => x.onclick = () => { d[x.dataset.seg] = x.dataset.v; form.querySelectorAll(`[data-seg="${x.dataset.seg}"]`).forEach(y => y.setAttribute('aria-checked', y === x)); const err = form.querySelector(`[data-err="${x.dataset.seg}"]`); err.textContent = ''; err.closest('.field').classList.remove('bad'); err.previousElementSibling.classList.remove('bad'); });
  form.onsubmit = e => {
    e.preventDefault();
    const errors = fxCheckSec(k); if (Object.keys(errors).length){ fxShowErrors(form, errors); return; }
    d.done[k] = true;
    const next = d.done.indexOf(false);
    if (next >= 0){ d.sec = next; fxRenderDetails(host); scrollToEl(host.querySelector('form')); return; }
    const dob = fxParseDate(d.dob);
    applicant = {...applicant, first:d.first.trim(), last:d.last.trim(), dob:`${dob.getFullYear()}-${String(dob.getMonth() + 1).padStart(2, '0')}-${String(dob.getDate()).padStart(2, '0')}`, email:S.email, phone:fxDigits(d.phone), street:d.street.trim(), apt:d.apt.trim(), city:d.city.trim(), zip:d.zip, state:d.state, monthlyIncome:+fxDigits(d.income), incomeType:'employed', housing:'rent', military:d.mil, employer:d.employer.trim(), freq:d.freq};
    S.st = applicant.state;
    host.innerHTML = FX_SECS.map((t, i) => `<div class="fx-done"><span class="ok">${FX_CK}</span><b>${t}</b><span>${fxSummary(i)}</span></div>`).join('');
    freeze(); showReview();
  };
}
showReview = function(){
  const ids = [...selected], providers = ids.map(id => LENDERS.find(x => x.id === id));
  baraMsg('<b>Review and permission.</b> One last check before we ask providers for your options.');
  const b = activeCard(`<div class="fx"><div class="fx-head"><h3>Review and permission</h3></div><p class="help" style="margin:0 0 12px">To check real options, providers need your Social Security number for a soft credit check. This does not affect your credit score.</p>${fxField('ssn', 'Social Security number', `<div class="inp"><input id="fx-ssn" type="password" inputmode="numeric" autocomplete="off" maxlength="11" placeholder="123-45-6789"><button class="ib" type="button" data-eye aria-label="Show number">${FX_EYE}</button></div>`, `<span class="lock" style="margin:6px 0 0">${ICON.lock}Encrypted. Sent only to the providers below, only after you agree.</span>`)}<dl class="review"><dt>Request</dt><dd class="num">${fxAmt(S.amount)} · ${esc(S.purpose)}</dd><dt>Providers</dt><dd>${providers.map(p => esc(p.name)).join(', ')}</dd></dl><button class="edit" type="button" data-edit style="padding:0 0 10px">Edit details</button><label class="consent req"><input type="checkbox" data-consent><span>I agree to the <button class="edit" type="button" data-policy="terms">Terms</button> and <button class="edit" type="button" data-policy="privacy">Privacy Notice</button>, and authorize a soft credit check by the ${providers.length} test provider${providers.length === 1 ? '' : 's'} listed above. This test does not obtain a credit report or send data to real lenders.</span></label><p class="field-error" role="alert"></p><div class="fx-foot"><button class="btn primary" type="button" data-check>Check available options</button></div></div>`);
  const ssn = b.querySelector('#fx-ssn'), alert = b.querySelector('[role=alert]');
  ssn.oninput = () => { ssn.value = fxMaskSSN(ssn.value); fxShowErrors(b, {}); };
  b.querySelector('[data-eye]').onclick = e => { const show = ssn.type === 'password'; ssn.type = show ? 'text' : 'password'; e.currentTarget.setAttribute('aria-label', show ? 'Hide number' : 'Show number'); };
  b.querySelector('[data-edit]').onclick = () => { freeze(); showDetails(); };
  b.querySelector('[data-consent]').onchange = () => { alert.textContent = ''; };
  b.querySelector('[data-check]').onclick = () => {
    const d = fxDigits(ssn.value);
    const bad = d.length !== 9 ? 'Enter your 9-digit Social Security number.' : /^(000|666|9)/.test(d) || d.slice(3, 5) === '00' || d.slice(5) === '0000' ? 'This Social Security number isn’t valid. Check the 9 digits.' : '';
    if (bad){ fxShowErrors(b, {ssn:bad}); return; }
    if (!b.querySelector('[data-consent]').checked){ alert.textContent = 'Check the box to give permission.'; return; }
    applicant.ssnLast4 = d.slice(5);
    runPrecheck(ids, b);
  };
};
const fxBaseNeed = need;
need = function(){ return {...fxBaseNeed(), dob:applicant.dob, military:applicant.military}; };

/* ---------- Step 6: choose providers, each showing what extra details it needs ---------- */
renderPrecheck = function(keep){
  S.phase = 'results'; setStep(6);
  const res = checked.provider_results, positive = res.filter(x => x.precheck_status === 'qualified');
  const pending = res.filter(x => x.precheck_status === 'pending'), errors = res.filter(x => x.precheck_status === 'error');
  if (!positive.length){ emptyState(pending.length ? 'pending' : errors.length ? 'error' : 'no_match'); return; }
  baraMsg(`<b>${positive.length} option${positive.length === 1 ? ' is' : 's are'} available.</b> Pick who to continue with. Each shows what extra details it needs.`);
  selected = keep ? new Set([...selected].filter(id => positive.some(x => x.product_id === id))) : new Set(positive.map(x => x.product_id));
  const rows = res.filter(x => ['qualified', 'declined'].includes(x.precheck_status)).map(r => {
    const p = LENDERS.find(x => x.id === r.product_id), ok = r.precheck_status === 'qualified', needs = (p.needs || []).filter(n => FX_NEED_LABEL[n]);
    const num = !ok ? '<b>—</b>No option for this request' : r.offer ? `<b>${money(+r.offer.monthly_payment)}/mo</b>${r.offer.term_months} mo · ${(+r.offer.apr_pct).toFixed(1)}% APR` : 'Terms shown after you apply';
    return `<button type="button" class="fxo${ok ? '' : ' na'}" data-pid="${p.id}" aria-pressed="${ok && selected.has(p.id)}" ${ok ? '' : 'aria-disabled="true"'}><span class="ck">${FX_CK}</span><span class="mono" style="background:${p.color}">${esc(p.name[0])}</span><span class="nm"><b>${esc(p.name)}</b><small>${ok ? `Needs ${needs.length} more detail${needs.length === 1 ? '' : 's'}` : 'Not available for this request'}</small>${ok && needs.length ? `<br><span class="need">${needs.map(n => `<span>${FX_NEED_LABEL[n]}</span>`).join('')}</span>` : ''}</span><span class="num">${num}</span></button>`;
  }).join('');
  const b = activeCard(`<div class="fx"><div class="fx-head"><h3>Choose who to continue with</h3></div>${rows}<p class="field-error" role="alert" style="margin-top:8px"></p><div class="fx-foot"><span class="fine">Estimates. Each provider sets final terms.</span><button class="btn primary" type="button" data-continue></button></div></div>`);
  const btn = b.querySelector('[data-continue]'), label = () => { btn.textContent = selected.size ? `Continue with ${selected.size}` : 'Choose a provider'; };
  label();
  b.querySelectorAll('.fxo:not(.na)').forEach(x => x.onclick = () => { const id = x.dataset.pid; selected.has(id) ? selected.delete(id) : selected.add(id); x.setAttribute('aria-pressed', selected.has(id)); b.querySelector('[role=alert]').textContent = ''; label(); });
  btn.onclick = () => {
    const ids = [...selected];
    if (!ids.length){ b.querySelector('[role=alert]').textContent = 'Choose at least one provider.'; return; }
    if (ids.some(id => { const r = res.find(x => x.product_id === id), exp = r.offer ? r.offer.expires_at : r.expires_at; return exp && Date.parse(exp) <= Date.now(); })){ emptyState('expired'); return; }
    freeze(); userMsg(`Continue with ${ids.map(id => esc(LENDERS.find(p => p.id === id).name)).join(', ')}`);
    fxShowExtra(ids);
  };
  if (pending.length || errors.length) statusRows(res.filter(x => x.precheck_status !== 'qualified' && x.precheck_status !== 'declined'), 'precheck');
};

/* ---------- Provider details: union of the chosen providers' fields, asked once ---------- */
const fxNewExtra = () => ({idType:'DL', idNum:'', idState:'', routing:'', acctType:'C', acct:'', acct2:'', bankAge:'', pay:'', dd:'', jobAge:'', occ:'', eStreet:'', eZip:'', eCity:'', eState:''});
let fxX = fxNewExtra();
function fxPayGuess(freq){
  const t = new Date(); t.setHours(0, 0, 0, 0);
  const fri = new Date(t); do fri.setDate(fri.getDate() + 1); while (fri.getDay() !== 5);
  const step = {W:7, B:14, S:15, M:30}[freq] || 14, second = new Date(fri); second.setDate(fri.getDate() + step);
  while (second.getDay() === 0 || second.getDay() === 6) second.setDate(second.getDate() - 1);
  return [fri, second];
}
function fxPayOk(d){ const t = new Date(); t.setHours(0, 0, 0, 0); const max = new Date(t); max.setDate(t.getDate() + 45); return d && d > t && d <= max && d.getDay() !== 0 && d.getDay() !== 6; }
function fxShowExtra(ids){
  const chosen = ids.map(id => LENDERS.find(p => p.id === id)), need = {};
  chosen.forEach(p => (p.needs || []).forEach(n => (need[n] = need[n] || []).push(p)));
  const rules = chosen.filter(p => p.postRules);
  const names = list => list.length === 2 ? list.map(p => p.name).join(' and ') : list.length > 2 ? list.slice(0, -1).map(p => p.name).join(', ') + ' and ' + list[list.length - 1].name : (list[0] ? list[0].name : '');
  const nExtra = Object.keys(need).filter(k => FX_NEED_LABEL[k]).length;
  if (!fxX.idState) fxX.idState = applicant.state || '';
  baraMsg(nExtra ? `<b>Almost done.</b> ${chosen.length > 1 ? 'These providers need' : esc(chosen[0].name) + ' needs'} a few more details before we send your request.` : '<b>Ready to send.</b> No more details are needed.');
  const b = activeCard('<div class="fx" data-extra></div>');
  const X = fxX;
  const by = key => `<span class="need">${(need[key] || []).map(p => `<span>Needed by ${esc(p.name.replace(/ Test$/, ''))}</span>`).join('')}</span>`;
  const warnOf = () => {
    const w = {}; if (!rules.length) return w;
    const n = rules.map(p => p.name.replace(/ Test$/, '')).join(' and ');
    if (X.dd === 'N') w.dd = `${n} needs your pay deposited directly into this account.`;
    if (X.jobAge === '0') w.jobAge = `${n} needs at least 3 months at your current job.`;
    if (X.bankAge === '0') w.bankAge = `${n} needs an account you’ve had for at least 3 months.`;
    if (FX_BLOCKED[X.routing]) w.routing = `${n} can’t send funds to this bank. Try another account.`;
    return w;
  };
  const activeOf = w => chosen.filter(p => !(p.postRules && Object.keys(w).length));
  function html(){
    let h = `<div class="fx-head"><h3>${nExtra ? `${nExtra} more detail${nExtra === 1 ? '' : 's'} for ${esc(names(chosen))}` : 'Send your request'}</h3></div>`;
    if (nExtra) h += `<p class="fx-why">${chosen.length > 2 ? 'We combined what these providers ask for. Anything more than one needs is asked once.' : chosen.length > 1 ? 'We combined what both providers ask for. Anything they both need is asked once.' : `Only what ${esc(chosen[0].name)} requires. Shared details from step 5 are already filled in.`}</p>`;
    if (need.id) h += `<div class="fx-sec"><h4>Photo ID</h4>${by('id')}</div>${fxSeg('idType', 'ID type', [['DL', 'Driver’s license'], ['MIL', 'Military ID'], ['PP', 'U.S. passport'], ['GC', 'Green card']], X.idType, 'four')}</div><div class="row2">${fxField('idNum', 'ID number', `<input id="fx-idNum" autocomplete="off" value="${esc(X.idNum)}">`)}${fxField('idState', 'Issuing state', fxStateSelect('idState', X.idState))}</div>`;
    if (need.bank) h += `<div class="fx-sec"><h4>Bank account for your loan</h4>${by('bank')}</div><div class="row2">${fxField('routing', 'Routing number', `<input id="fx-routing" inputmode="numeric" maxlength="9" placeholder="9 digits" value="${esc(X.routing)}">`, '<span class="help" data-bank-help></span><span data-warn="routing"></span>')}${fxSeg('acctType', 'Account type', [['C', 'Checking'], ['S', 'Savings']], X.acctType, 'two')}</div></div><div class="row2">${fxField('acct', 'Account number', `<input id="fx-acct" type="password" inputmode="numeric" maxlength="17" autocomplete="off" value="${esc(X.acct)}">`)}${fxField('acct2', 'Re-enter account number', `<input id="fx-acct2" type="password" inputmode="numeric" maxlength="17" autocomplete="off" value="${esc(X.acct2)}">`)}</div>${rules.length ? fxSeg('bankAge', 'How long have you had this account?', FX_AGE, X.bankAge, 'four') + '<span data-warn="bankAge"></span></div>' : ''}<span class="lock">${ICON.lock}Used to deposit your loan and set up payments. Find both numbers at the bottom of a check or in your banking app.</span>`;
    if (need.payday){
      const guess = fxPayGuess(applicant.freq), cur = fxParseDate(X.pay);
      h += `<div class="fx-sec"><h4>Payday</h4>${by('payday')}</div><div class="field" data-f="pay"><span class="label">Next payday</span><div class="quick">${guess.map(g => `<button type="button" data-pay="${fxFmt(g)}" class="${cur && +cur === +g ? 'on' : ''}">${g.toLocaleDateString('en-US', {weekday:'short', month:'short', day:'numeric'})}</button>`).join('')}</div><input id="fx-pay" inputmode="numeric" maxlength="10" placeholder="MM/DD/YYYY" aria-label="Next payday" style="max-width:260px;margin-top:6px" value="${esc(X.pay)}"><span class="help">You’re paid ${FX_FREQ_NAME[applicant.freq] || 'regularly'}, so it’s likely one of these. Tap one or type the date.</span><span class="field-error" data-err="pay" role="alert"></span></div>`;
      if (need.dd) h += fxSeg('dd', 'Is your pay deposited directly into this account?', [['Y', 'Yes'], ['N', 'No']], X.dd, 'two') + '<span data-warn="dd"></span></div>';
    }
    if (need.job) h += `<div class="fx-sec"><h4>Job details</h4>${by('job')}</div>${rules.length ? fxSeg('jobAge', 'How long have you worked there?', FX_AGE, X.jobAge, 'four') + '<span data-warn="jobAge"></span></div>' : ''}${fxField('occ', 'Job title', `<input id="fx-occ" autocomplete="organization-title" placeholder="Store manager" value="${esc(X.occ)}">`)}${fxField('eStreet', 'Employer street address', `<input id="fx-eStreet" autocomplete="off" placeholder="1204 Elm Street" value="${esc(X.eStreet)}">`)}<div class="row-zip">${fxField('eZip', 'ZIP code', `<input id="fx-eZip" inputmode="numeric" maxlength="5" placeholder="78701" value="${esc(X.eZip)}">`)}${fxField('eCity', 'City', `<input id="fx-eCity" value="${esc(X.eCity)}">`)}${fxField('eState', 'State', fxStateSelect('eState', X.eState))}</div>`;
    h += `<div class="fx-foot"><span class="fine" data-send-note></span><button class="btn ghost" type="button" data-back>Change providers</button><button class="btn primary" type="button" data-send></button></div><p class="field-error" role="alert"></p>`;
    return h;
  }
  const root = b.querySelector('[data-extra]');
  root.innerHTML = html();
  function refresh(){
    const w = warnOf(), active = activeOf(w);
    root.querySelectorAll('[data-warn]').forEach(n => { const k = n.dataset.warn; n.innerHTML = w[k] ? `<span class="fx-warn" role="status">${esc(w[k])}</span>` : ''; });
    const note = root.querySelector('[data-send-note]'), send = root.querySelector('[data-send]');
    note.textContent = active.length ? `Sent only to ${names(active)}.` : 'None of your selected providers can take this request. Change providers to continue.';
    note.classList.toggle('warn', !active.length);
    send.textContent = !active.length ? 'Send' : active.length > 1 ? `Send to ${active.length} providers` : `Send to ${active[0].name.replace(/ Test$/, '')}`;
    send.setAttribute('aria-disabled', !active.length);
    const bh = root.querySelector('[data-bank-help]');
    if (bh){ const ok = X.routing.length === 9 && fxAba(X.routing); bh.className = 'help' + (ok ? ' good' : ''); bh.textContent = ok ? (FX_BANKS[X.routing] || 'Routing number found') + ' ✓' : 'On a check, it’s the 9 digits at the bottom left.'; }
  }
  refresh();
  root.querySelectorAll('input,select').forEach(input => input.oninput = input.onchange = () => {
    const f = input.id.slice(3); let v = input.value;
    if (['routing', 'acct', 'acct2'].includes(f)) v = fxDigits(v).slice(0, f === 'routing' ? 9 : 17);
    if (['idState', 'eState'].includes(f)) v = v.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 2);
    if (f === 'idNum') v = v.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 20);
    if (f === 'pay') v = fxMaskDate(v);
    if (f === 'eZip'){ v = fxDigits(v).slice(0, 5); const z = FX_ZIPS[v]; if (z){ if (!X.eCity){ X.eCity = z[0]; root.querySelector('#fx-eCity').value = z[0]; } if (!X.eState){ X.eState = z[1]; root.querySelector('#fx-eState').value = z[1]; } } }
    if (v !== input.value) input.value = v;
    X[f] = v;
    const err = root.querySelector(`[data-err="${f}"]`); if (err && err.textContent){ err.textContent = ''; err.closest('.field').classList.remove('bad'); }
    if (f === 'routing' && v.length === 9 && !fxAba(v)) fxShowErrors(root, {routing:'This routing number doesn’t look right. Check the 9 digits on your check.'});
    if (f === 'pay') root.querySelectorAll('[data-pay]').forEach(x => x.classList.toggle('on', x.dataset.pay === v));
    refresh();
  });
  root.querySelectorAll('[data-seg]').forEach(x => x.onclick = () => { X[x.dataset.seg] = x.dataset.v; root.querySelectorAll(`[data-seg="${x.dataset.seg}"]`).forEach(y => y.setAttribute('aria-checked', y === x)); const err = root.querySelector(`[data-err="${x.dataset.seg}"]`); if (err){ err.textContent = ''; err.closest('.field').classList.remove('bad'); err.previousElementSibling.classList.remove('bad'); } refresh(); });
  root.querySelectorAll('[data-pay]').forEach(x => x.onclick = () => { X.pay = x.dataset.pay; root.querySelector('#fx-pay').value = X.pay; root.querySelectorAll('[data-pay]').forEach(y => y.classList.toggle('on', y === x)); const err = root.querySelector('[data-err="pay"]'); err.textContent = ''; err.closest('.field').classList.remove('bad'); });
  root.querySelector('[data-back]').onclick = () => { freeze(); selected = new Set(ids); renderPrecheck(true); };
  root.querySelector('[data-send]').onclick = () => {
    const e = {};
    if (need.id){ if (!/^[A-Z0-9]{4,20}$/.test(X.idNum)) e.idNum = 'Enter your ID number (4–20 letters or digits).'; if (!FX_STATE_NAMES[X.idState]) e.idState = 'Choose the state that issued your ID.'; }
    if (need.bank){ if (!/^\d{9}$/.test(X.routing)) e.routing = 'Enter the 9-digit routing number.'; else if (!fxAba(X.routing)) e.routing = 'This routing number doesn’t look right. Check the 9 digits on your check.'; if (!/^\d{4,17}$/.test(X.acct)) e.acct = 'Enter your account number (4–17 digits).'; if (X.acct2 !== X.acct || !X.acct2) e.acct2 = 'Account numbers don’t match.'; if (rules.length && !X.bankAge) e.bankAge = 'Choose one.'; }
    if (need.payday){ const pd = fxParseDate(X.pay); if (!X.pay) e.pay = 'Choose your next payday.'; else if (!pd) e.pay = 'Use MM/DD/YYYY.'; else if (!fxPayOk(pd)) e.pay = 'Pick a weekday within the next 45 days.'; }
    if (need.dd && !X.dd) e.dd = 'Choose Yes or No.';
    if (need.job){ if (rules.length && !X.jobAge) e.jobAge = 'Choose one.'; if (!X.occ.trim()) e.occ = 'Enter your job title.'; if (!X.eStreet.trim()) e.eStreet = 'Enter your employer’s street address.'; if (!/^\d{5}$/.test(X.eZip)) e.eZip = 'Enter a 5-digit ZIP code.'; if (!X.eCity.trim()) e.eCity = 'Enter the city.'; if (!FX_STATE_NAMES[X.eState]) e.eState = 'Choose the state.'; }
    if (Object.keys(e).length){ fxShowErrors(root, e); return; }
    const active = activeOf(warnOf()); if (!active.length) return;
    applicant = {...applicant, idType:X.idType, idState:X.idState, accountType:X.acctType, accountLast4:X.acct.slice(-4), bankName:FX_BANKS[X.routing] || '', nextPayday:X.pay, directDeposit:X.dd, monthsWithBank:X.bankAge, monthsInEmployment:X.jobAge, occupation:X.occ};
    send(active.map(p => p.id), b);
  };
}

/* ---------- Handoff: the lender's own page starts from the amount it received (min/max applied) ---------- */
const fxBaseHandoff = handoff;
handoff = function(id){
  const p = LENDERS.find(x => x.id === id), keep = S.amount;
  if (p && p.clampAmount) S.amount = CredybaraMVPEngine.sentAmount(p, keep);
  try { fxBaseHandoff(id); } finally { S.amount = keep; }
};
