/* =====================================================================
   V5-MVP mock provider site (stands in for the lender's own website).
   Hand-off: Credybara writes a short-lived package keyed by a one-time token
   (localStorage in this prototype, because the provider opens in a new tab);
   production must use a server-side token exchange instead.
   Everything here is simulated: no credit check, application, signature or money movement.
   ===================================================================== */
(() => {
const QS = new URLSearchParams(location.search);
const CFG = window.CredybaraMVPConfig || {products: []};
const PRODUCTS = Object.fromEntries(CFG.products.map(p => [p.id, p]));
const TAGS = {lumen: 'Fast, simple installment loans', bright: 'Credit for real life', maple: 'Straightforward personal loans', cedar: 'Loans built for what’s next'};
const PREFIX = 'credy_v5_handoff_';
const LEAD_REVIEW_RATE = 21.9; // test-only rate the mock lender assigns after its own review for lead-only products

// Drop expired hand-off packages.
try {
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const k = localStorage.key(i);
    if (!k || !k.startsWith(PREFIX)) continue;
    const v = JSON.parse(localStorage.getItem(k) || 'null');
    if (!v || !(v.expires > Date.now())) localStorage.removeItem(k);
  }
} catch (e) {}

let H = null, fromHandoff = false;
try { H = JSON.parse(localStorage.getItem(PREFIX + QS.get('token')) || 'null'); fromHandoff = !!H; } catch (e) {}
if (!H) H = {
  lender: {id: QS.get('lender') || 'lumen'}, offer: null,
  loan: {amount: 2000, purpose: 'Emergency expense'},
  applicant: {first: 'Alex', last: 'Rivera', dob: '1990-05-01', email: 'alex@example.com', phone: '2025550123', street: '123 Test Street', city: 'Dallas', zip: '75201', state: 'TX', monthlyIncome: 3500, incomeType: 'employed', housing: 'rent'},
  others: []
};

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const money2 = n => '$' + Number(n).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ordinal = n => n + ([11, 12, 13].includes(n % 100) ? 'th' : ({1: 'st', 2: 'nd', 3: 'rd'}[n % 10] || 'th'));
const fmtDate = d => d.toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'});
const phoneFmt = p => { const d = String(p || '').replace(/\D/g, ''); return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : p; };
function nextBusinessDay(from, n = 1) { const d = new Date(from); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } return d; }
const pay = (amt, apr, n) => { const r = apr / 100 / 12; return r ? amt * r / (1 - Math.pow(1 + r, -n)) : amt / n; };
function trueApr(financed, payment, n) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 60; i++) { const r = (lo + hi) / 2, pv = payment * (1 - Math.pow(1 + r, -n)) / r; pv > financed ? lo = r : hi = r; }
  return (lo + hi) / 2 * 12 * 100;
}
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12l5 5 9-10"/></svg>';
const IC = {
  bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-6 9 6"/><path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/></svg>',
  id: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2.5"/><path d="M14 10h4M14 14h3"/></svg>'
};

const base = PRODUCTS[H.lender.id];
if (!base) {
  $('#stepper').hidden = true; $('#sum').hidden = true;
  $('#view').innerHTML = `<div class="card"><h1>This link isn’t available</h1><p class="lead">We couldn’t find the offer this link points to. Go back to Credybara and choose a provider again.</p><div class="actions"><a class="btn pri" href="flow.html">Back to Credybara</a></div></div>`;
  return;
}

const P = H.applicant;
const leadOnly = base.capability === 'lead_acceptance' || base.apr == null;
// Opened directly (no hand-off): show the product's configured test terms for the sample amount.
const offer = H.offer || (leadOnly ? null : {amount: H.loan.amount, apr: base.apr, rate: base.apr, term: base.term, expires_at: new Date(Date.now() + 864e5).toISOString()});
const expired = !!(offer && Date.parse(offer.expires_at) <= Date.now());
const L = {
  id: base.id, name: base.name, color: base.color || '#7A5A2E', tag: TAGS[base.id] || 'Personal loans',
  rate: offer ? +offer.rate || +offer.apr : (base.apr ?? LEAD_REVIEW_RATE),
  term: offer ? +offer.term : (base.term || 24),
  fee: +base.fee || 0, min: +base.min || 500, max: +base.max || 15000
};
const START_AMT = Math.round((offer ? +offer.amount : +H.loan.amount) || 2000);
const MAX_AMT = Math.max(START_AMT, Math.min(L.max, Math.round(START_AMT * 1.4 / 500) * 500));
const TERMS = [L.term - 12, L.term, L.term + 12].filter(t => t >= 12 && t <= 60);
const rateFor = t => Math.min(Math.max(L.rate + (t - L.term) / 12 * 1.5, 5.99), Math.max(L.rate, 35.99));
const AUTOPAY_DISCOUNT = 0.25;
const EMPLOY = {employed: 'Full-time', self_employed: 'Self-employed', benefits: 'Retired / benefits', unemployed: 'Not employed'};

const O = {
  amount: Math.min(Math.max(START_AMT, L.min), MAX_AMT), term: L.term, autopay: false, dueDay: 15, bank: null, income: false, idv: false,
  employment: EMPLOY[P.incomeType] || 'Full-time', employer: '', annual: (+P.monthlyIncome || 0) * 12, housingCost: '', mla: '',
  purpose: H.loan.purpose || 'Personal loan', hard: false, esign: false, agree: false, sig: '', approved: false
};
const ratesKnown = () => !leadOnly || O.approved;
// Amortization with payments billed in cents; the final payment absorbs rounding so the balance ends at $0.00.
function schedule(amount, rate, monthly, n) {
  let bal = amount; const rows = [];
  for (let i = 0; i < n; i++) {
    const interest = Math.round(bal * rate / 100 / 12 * 100) / 100;
    const last = i === n - 1;
    const principal = last ? bal : Math.round((monthly - interest) * 100) / 100;
    bal = last ? 0 : Math.round((bal - principal) * 100) / 100;
    rows.push({interest, principal, bal, payment: Math.round((principal + interest) * 100) / 100});
  }
  return rows;
}
const terms = () => {
  const rate = rateFor(O.term) - (O.approved && O.autopay ? AUTOPAY_DISCOUNT : 0);
  const fee = O.amount * L.fee / 100, monthly = Math.round(pay(O.amount, rate, O.term) * 100) / 100;
  const apr = fee ? trueApr(O.amount - fee, monthly, O.term) : rate;
  const rows = schedule(O.amount, rate, monthly, O.term);
  const total = Math.round(rows.reduce((s, r) => s + r.payment, 0) * 100) / 100;
  return {rate, apr, fee, monthly, rows, total, financed: O.amount - fee, charge: total - (O.amount - fee)};
};

/* ---- Shell ---- */
document.documentElement.style.setProperty('--brand', L.color);
document.documentElement.style.setProperty('--brand-soft', L.color + '1F');
document.title = `${L.name} — Personal loan application (test)`;
$('#logoMk').textContent = L.name[0];
$('#logoName').textContent = L.name;
$('#logoTag').textContent = L.tag;
$('#legal1').textContent = `You were referred by Credybara, a loan marketplace. ${L.name} may compensate Credybara for referrals. Loans are made by ${L.name}; terms are set by ${L.name}, not Credybara.`;
if (!fromHandoff) $('#sourceNote').textContent = ' Opened directly, so sample test details are shown.';

const STEPS = ['Your offer', 'Your details', 'Verify', 'Review & submit', 'Sign', 'Funded'];
let step = 0;
function renderStepper() { $('#stepper').innerHTML = STEPS.map((s, i) => `<div class="${i < step ? 'done' : i === step ? 'cur' : ''}">${s}</div>`).join(''); }
function renderSummary() {
  const t = terms(), known = ratesKnown();
  $('#sum').innerHTML = `<details ${matchMedia('(min-width:900px)').matches ? 'open' : ''}><summary><h3>${step >= 6 ? 'Your loan' : 'Loan summary'} <span>${O.approved ? 'Final test terms' : known ? 'Estimate' : 'Rate after review'}</span></h3></summary>
    <div class="body">
      ${known ? `<div class="mo num"><b>${money2(t.monthly)}</b><span>/month</span></div>` : `<div class="mo"><span>Rate and payment are shown after ${esc(L.name)} reviews your request.</span></div>`}
      <dl class="num">
        <dt>Loan amount</dt><dd>${money(O.amount)}</dd>
        <dt>Term</dt><dd>${O.term} months</dd>
        ${known ? `<dt>Interest rate</dt><dd>${t.rate.toFixed(2)}%</dd>
        <dt>APR</dt><dd>${t.apr.toFixed(2)}%</dd>
        <dt>Origination fee</dt><dd>${L.fee ? money(t.fee) : 'None'}</dd>
        <dt>You receive</dt><dd>${money(t.financed)}</dd>
        <dt>Total of payments</dt><dd>${money(t.total)}</dd>` : ''}
      </dl>
      <p class="ref">Referred by Credybara · ${esc(O.purpose)}</p>
    </div></details>`;
}
function go(n) { step = n; renderStepper(); renderSummary(); VIEWS[n](); window.scrollTo({top: 0, behavior: reduceMotion ? 'auto' : 'smooth'}); }
const actions = (label, {back = true, disabled = false} = {}) => `<div class="actions">${back && step > 0 ? '<button class="back" type="button" data-back>← Back</button>' : ''}<button class="btn pri" type="button" data-next ${disabled ? 'disabled' : ''}>${label}</button></div>`;
function bindNav(onNext) {
  $('#view [data-back]')?.addEventListener('click', () => go(step - 1));
  $('#view [data-next]').addEventListener('click', onNext);
}

/* ---- Screens ---- */
const VIEWS = [
  // 0 · Your offer
  function offerView() {
    const draw = () => {
      const opts = TERMS.map(tm => { const rt = rateFor(tm), m = pay(O.amount, rt, tm); return {tm, rt, m, total: m * tm}; });
      const lowestTotal = Math.min(...opts.map(x => x.total));
      $('#terms').style.setProperty('--n', opts.length);
      $('#terms').innerHTML = opts.map(x => `<button class="term" type="button" role="radio" data-tm="${x.tm}" aria-checked="${x.tm === O.term}">
        ${ratesKnown() && x.total === lowestTotal ? '<span class="tag">Lowest total cost</span>' : ''}
        <span class="t">${x.tm} months</span>
        ${ratesKnown() ? `<span class="m num">${money(x.m)}<small>/mo</small></span><span class="d num">${x.rt.toFixed(2)}% APR · ${money(x.total)} total</span>`
                       : '<span class="m muted">Rate after review</span>'}</button>`).join('');
      $('#terms').querySelectorAll('[data-tm]').forEach(b => b.addEventListener('click', () => { O.term = +b.dataset.tm; draw(); renderSummary(); }));
      $('#amtVal').textContent = money(O.amount);
    };
    $('#view').innerHTML = `<div class="card">
      ${leadOnly ? `<span class="pill brand">Request received from Credybara</span>` : `<span class="pill">${CHECK}Pre-qualified · checking didn’t affect your credit score</span>`}
      <h1>Welcome, ${esc(P.first)}. Let’s finish your loan.</h1>
      <p class="lead">${leadOnly ? `Credybara sent us your request. Choose an amount and term; we’ll show your rate after we review your application.`
        : `Credybara sent us your request. You’re pre-qualified for up to <b>${money(MAX_AMT)}</b>. Adjust the amount and pick a term — you’ll confirm everything before anything is final.`}</p>
      ${expired ? `<div class="notice warn"><b>Your Credybara estimate has expired.</b> We’ll re-check your rate when you submit. It may change.</div>` : ''}
      <div class="amt-box">
        <div class="amt-row"><span>How much do you need?</span><b class="num" id="amtVal"></b></div>
        <input type="range" id="amt" min="${Math.min(L.min, O.amount)}" max="${MAX_AMT}" step="100" value="${O.amount}" aria-label="Loan amount">
        <div class="range-lbl num"><span>${money(Math.min(L.min, O.amount))}</span><span>${money(MAX_AMT)}</span></div>
      </div>
      <h2>Choose your term</h2>
      <div class="terms" id="terms" role="radiogroup" aria-label="Loan term"></div>
      <p class="note">${ratesKnown() ? 'Rates are estimates until we verify your information. Longer terms lower the monthly payment but cost more in total.' : 'No rate is shown yet. This provider reviews your request before offering terms.'} ${L.fee ? `A ${L.fee}% origination fee is deducted from the loan amount.` : 'No origination fee.'}</p>
      ${actions('Continue with this offer', {back: false})}</div>`;
    $('#amt').addEventListener('input', e => { O.amount = +e.target.value; draw(); renderSummary(); });
    draw();
    bindNav(() => go(1));
  },

  // 1 · Your details — prefilled from the hand-off; the lender adds what it needs
  function details() {
    const dob = P.dob ? new Date(P.dob + 'T00:00').toLocaleDateString('en-US') : '';
    const needsEmployer = !['Not employed', 'Retired / benefits'].includes(O.employment);
    $('#view').innerHTML = `<div class="card">
      <h1>Confirm your details</h1>
      <p class="lead">We pre-filled what you shared with Credybara. Update anything that’s changed.</p>
      <div class="prefill">
        <div><span>Name</span><b>${esc(P.first)} ${esc(P.last)}</b></div>
        <div><span>Date of birth</span><b>${esc(dob)}</b></div>
        <div><span>Address</span><b>${esc(P.street)}, ${esc(P.city)}, ${esc(P.state)} ${esc(P.zip)}</b></div>
        <div><span>Email</span><b>${esc(P.email)}</b></div>
        <div><span>Mobile</span><b>${esc(phoneFmt(P.phone))}</b></div>
      </div>
      <p class="from">Shared by Credybara with your permission.</p>
      <h2>Employment &amp; income</h2>
      <div class="grid2">
        <div class="f"><label for="emp">Employment status</label><select id="emp">${['Full-time', 'Part-time', 'Self-employed', 'Retired / benefits', 'Not employed'].map(x => `<option ${x === O.employment ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
        <div class="f" ${needsEmployer ? '' : 'hidden'}><label for="employer">Employer</label><input id="employer" value="${esc(O.employer)}" autocomplete="organization"><p class="err" data-err="employer"></p></div>
        <div class="f"><label for="annual">Annual income (before taxes)</label><input id="annual" class="num" inputmode="numeric" value="${O.annual ? money(O.annual) : ''}"><span class="h">From your Credybara details (monthly × 12). Include all income you want us to consider.</span><p class="err" data-err="annual"></p></div>
        <div class="f"><label for="housing">Monthly rent or mortgage</label><input id="housing" class="num" inputmode="numeric" value="${esc(O.housingCost)}" placeholder="$0"><p class="err" data-err="housing"></p></div>
      </div>
      <h2>Identity</h2>
      <div class="grid2">
        <div class="f"><label for="ssn">Social Security number</label><input id="ssn" class="num" value="•••-••-0000" readonly><span class="h">Test page: a placeholder is used. Never enter a real SSN here.</span></div>
        <div class="f"><label for="mla">Are you active-duty military, or a spouse or dependent of one?</label><select id="mla"><option value="">Choose one</option><option value="no" ${O.mla === 'no' ? 'selected' : ''}>No</option><option value="yes" ${O.mla === 'yes' ? 'selected' : ''}>Yes</option></select><span class="h">Covered borrowers get Military Lending Act protections, including a 36% Military APR limit.</span><p class="err" data-err="mla"></p></div>
      </div>
      ${actions('Continue')}</div>`;
    $('#emp').addEventListener('change', e => {
      O.employment = e.target.value; O.employer = $('#employer').value; O.housingCost = $('#housing').value; O.mla = $('#mla').value;
      const a = +$('#annual').value.replace(/[^\d.]/g, ''); if (a) O.annual = a;
      go(1);
    });
    bindNav(() => {
      const num = v => +String(v).replace(/[^\d.]/g, '');
      const errs = {};
      if (needsEmployer) { O.employer = $('#employer').value.trim(); if (!O.employer) errs.employer = 'Enter your employer.'; }
      O.annual = num($('#annual').value); if (!(O.annual > 0)) errs.annual = 'Enter your annual income before taxes.';
      const hv = $('#housing').value.trim(); O.housingCost = hv; if (hv === '' || isNaN(num(hv))) errs.housing = 'Enter your monthly rent or mortgage. Use $0 if none.';
      O.mla = $('#mla').value; if (!O.mla) errs.mla = 'Choose an answer.';
      $('#view').querySelectorAll('[data-err]').forEach(n => { n.textContent = errs[n.dataset.err] || ''; const i = n.parentElement.querySelector('input,select'); i?.setAttribute('aria-invalid', !!errs[n.dataset.err]); });
      const first = Object.keys(errs)[0];
      if (first) { $('#' + (first === 'mla' ? 'mla' : first)).focus(); return; }
      go(2);
    });
  },

  // 2 · Verify — income (bank link or pay stubs) and identity; both required
  function verify() {
    const draw = () => {
      $('#view').innerHTML = `<div class="card">
        <h1>Verify a couple of things</h1>
        <p class="lead">Most people finish this in about 2 minutes. It helps us confirm your offer and send funds faster.</p>
        <div class="task ${O.income ? 'ok' : ''}">
          <span class="ic">${IC.bank}</span>
          <div style="flex:1;min-width:0">
            <h3>Verify your income</h3>
            ${O.income ? `<p>${esc(O.income)}</p>`
              : `<p>Connect the bank account where you get paid. We’ll also use it to send your money.</p>
                 <div id="bankArea"><button class="btn sec" type="button" data-link>Connect bank account</button>
                 <p class="note">or <button class="linkbtn" type="button" data-upload>upload your 2 most recent pay stubs</button></p></div>`}
          </div>
          <span class="st">${O.income ? 'Verified' : 'Needed'}</span>
        </div>
        <div class="task ${O.idv ? 'ok' : ''}">
          <span class="ic">${IC.id}</span>
          <div style="flex:1;min-width:0">
            <h3>Verify your identity</h3>
            ${O.idv ? `<p>ID matched to ${esc(P.first)} ${esc(P.last)}.</p>`
                    : `<p>Take a photo of your driver’s license or state ID, then a quick selfie.</p><button class="btn sec" type="button" data-idv>Scan my ID</button>`}
          </div>
          <span class="st">${O.idv ? 'Verified' : 'Needed'}</span>
        </div>
        <p class="note">Test page: no camera, files or bank logins are used. In a live flow, bank sign-in happens on a secure page from your bank or a connection provider — never share your bank password with anyone else.</p>
        ${actions('Continue', {disabled: !(O.income && O.idv)})}</div>`;
      $('#view [data-link]')?.addEventListener('click', () => {
        $('#bankArea').innerHTML = `<p style="margin:0 0 6px;font-weight:600">Choose your bank (test)</p><div class="banks">
          ${[['Demo National Bank', '#1D4ED8'], ['Sample Federal Credit Union', '#047857'], ['Example Community Bank', '#9333EA']].map(([n, c]) => `<button class="bank" type="button" data-bank="${n}"><i style="background:${c}">${n[0]}</i>${n}</button>`).join('')}</div>`;
        $('#bankArea').querySelectorAll('[data-bank]').forEach(b => b.addEventListener('click', async () => {
          $('#bankArea').innerHTML = `<p style="margin:0"><span class="spin"></span> Connecting to ${esc(b.dataset.bank)}…</p>`;
          await sleep(reduceMotion ? 50 : 1200);
          O.bank = `${b.dataset.bank} · Checking ••4321`;
          O.income = `${O.bank} connected. Regular deposits of about ${money(O.annual / 12 * 0.78)}/month found.`;
          draw();
        }));
      });
      $('#view [data-upload]')?.addEventListener('click', async () => {
        $('#bankArea').innerHTML = `<p style="margin:0"><span class="spin"></span> Uploading paystub_1.pdf, paystub_2.pdf…</p>`;
        await sleep(reduceMotion ? 50 : 1000);
        O.bank = 'Demo National Bank · Checking ••4321';
        O.income = `2 pay stubs${O.employer ? ' from ' + O.employer : ''} received and reviewed.`;
        draw();
      });
      $('#view [data-idv]')?.addEventListener('click', async e => {
        e.target.outerHTML = `<p style="margin:0"><span class="spin"></span> Checking your ID…</p>`;
        await sleep(reduceMotion ? 50 : 1200);
        O.idv = true; draw();
      });
      bindNav(() => go(3));
    };
    draw();
  },

  // 3 · Review & submit — hard inquiry and E-Sign consent, both unchecked by default
  function review() {
    const t = terms(), known = ratesKnown();
    $('#view').innerHTML = `<div class="card" id="reviewCard">
      <h1>Review and submit</h1>
      <p class="lead">Here’s what you’re applying for. Final terms are confirmed after our review.</p>
      <div class="prefill num">
        <div><span>Loan amount</span><b>${money(O.amount)}</b></div>
        <div><span>Term</span><b>${O.term} months</b></div>
        ${known ? `<div><span>Estimated APR</span><b>${t.apr.toFixed(2)}%</b></div>
        <div><span>Estimated monthly payment</span><b>${money2(t.monthly)}</b></div>` : `<div><span>Rate and payment</span><b>After review</b></div>`}
        <div><span>Origination fee</span><b>${L.fee ? money2(t.fee) : 'None'}</b></div>
        <div><span>Deposit to</span><b>${esc(O.bank)}</b></div>
      </div>
      <label class="check" data-c="hard"><input type="checkbox" data-hard ${O.hard ? 'checked' : ''}><span><b>Credit check authorization.</b> I authorize ${esc(L.name)} to obtain my consumer credit report to review this application. I understand this is a <b>hard inquiry</b> that may affect my credit score.</span></label>
      <label class="check" data-c="esign"><input type="checkbox" data-esign ${O.esign ? 'checked' : ''}><span>I confirm the information I provided is accurate and I consent to receive documents electronically (E-Sign).</span></label>
      <p class="note">Test page: no credit report is requested.</p>
      ${actions('Submit application', {disabled: !(O.hard && O.esign)})}</div>`;
    const sync = () => { $('#view [data-next]').disabled = !(O.hard && O.esign); };
    $('#view [data-hard]').addEventListener('change', e => { O.hard = e.target.checked; sync(); });
    $('#view [data-esign]').addEventListener('change', e => { O.esign = e.target.checked; sync(); });
    bindNav(decide);
  },

  // 4 · Approved — payment date, optional autopay, TILA box, agreement and typed signature
  function sign() {
    const draw = () => {
      const t = terms();
      const first = new Date(); first.setMonth(first.getMonth() + 1); first.setDate(O.dueDay);
      const last = new Date(first); last.setMonth(last.getMonth() + O.term - 1);
      const full = `${P.first} ${P.last}`;
      const sigOk = () => O.sig.trim().toLowerCase() === full.toLowerCase();
      $('#view').innerHTML = `<div class="card">
        <div class="approved"><span class="big">${CHECK}</span><div><h1>You’re approved, ${esc(P.first)}!</h1>
          <p>${esc(L.name)} approved ${money(O.amount)} over ${O.term} months (test decision). Review your final terms and sign to get your money.</p></div></div>
        ${expired || leadOnly ? `<div class="notice">${leadOnly ? `Your rate was set after review: <b>${t.rate.toFixed(2)}%</b>.` : 'Your rate was re-checked after the estimate expired.'}</div>` : ''}
        <h2>Payments</h2>
        <div class="grid2">
          <div class="f"><label for="due">Monthly due date</label><select id="due">${Array.from({length: 28}, (_, i) => `<option value="${i + 1}" ${i + 1 === O.dueDay ? 'selected' : ''}>${ordinal(i + 1)} of each month</option>`).join('')}</select><span class="h">Pick a date right after you get paid.</span></div>
          <div class="toggle"><div><b>Autopay (optional)</b><span>Save ${AUTOPAY_DISCOUNT}% on your rate. Not required to get this loan.</span></div>
            <label class="sw"><input type="checkbox" data-auto ${O.autopay ? 'checked' : ''} aria-label="Autopay"><i></i></label></div>
        </div>
        <h2>Truth in Lending disclosure</h2>
        <dl class="tila num">
          <div><dt>Annual Percentage Rate<small>Cost of credit as a yearly rate</small></dt><dd>${t.apr.toFixed(2)}%</dd></div>
          <div><dt>Finance Charge<small>Dollar amount the credit will cost you</small></dt><dd>${money2(t.charge)}</dd></div>
          <div><dt>Amount Financed<small>Credit provided to you</small></dt><dd>${money2(t.financed)}</dd></div>
          <div><dt>Total of Payments<small>After all scheduled payments</small></dt><dd>${money2(t.total)}</dd></div>
        </dl>
        <p class="note" style="margin-top:4px">Interest rate ${t.rate.toFixed(2)}%${O.autopay ? ' (with autopay discount)' : ''}. ${O.term - 1} monthly payments of <b>${money2(t.monthly)}</b> and a final payment of <b>${money2(t.rows[t.rows.length - 1].payment)}</b>, ${fmtDate(first)} – ${fmtDate(last)}${O.autopay ? ', by autopay from ' + esc(O.bank) : ''}. ${L.fee ? `${L.fee}% origination fee (${money2(t.fee)}) deducted from your loan.` : 'No origination fee.'} No prepayment penalty.</p>
        <h2>Loan agreement</h2>
        <div class="agreement" tabindex="0">
          <h4>Personal Loan Agreement (test)</h4>
          <p>1. <b>Promise to pay.</b> You promise to repay ${money(O.amount)} plus interest at the rate shown above in ${O.term} monthly installments.</p>
          <p>2. <b>Prepayment.</b> You may pay off your loan early at any time without penalty.</p>
          <p>3. <b>Late payments.</b> A late fee may apply if a payment is more than 15 days late (test terms).</p>
          <p>4. <b>Autopay.</b> If enabled, you authorize ${esc(L.name)} to debit your account on each due date. You can cancel autopay at any time.</p>
          <p>5. <b>Credit reporting.</b> We report your payment history to credit bureaus. Late or missed payments may hurt your credit.</p>
          <p>6. <b>Military borrowers.</b> Covered borrowers under the Military Lending Act receive its protections.</p>
          <p>This is placeholder text for a prototype, not a real contract.</p>
        </div>
        <label class="check"><input type="checkbox" data-agree ${O.agree ? 'checked' : ''}><span>I have read the loan agreement and Truth in Lending disclosure, and I agree to their terms.</span></label>
        <div class="f" style="margin-top:12px"><label for="sig">Type your full name to sign</label><input id="sig" class="sig" value="${esc(O.sig)}" placeholder="${esc(full)}" autocomplete="off"><span class="h">Must match ${esc(full)}.</span></div>
        ${actions('Sign and get my money', {back: false, disabled: !(O.agree && sigOk())})}</div>`;
      const sync = () => { $('#view [data-next]').disabled = !(O.agree && sigOk()); };
      $('#due').addEventListener('change', e => { O.dueDay = +e.target.value; draw(); });
      $('#view [data-auto]').addEventListener('change', e => { O.autopay = e.target.checked; draw(); renderSummary(); });
      $('#view [data-agree]').addEventListener('change', e => { O.agree = e.target.checked; sync(); });
      $('#sig').addEventListener('input', e => { O.sig = e.target.value; sync(); });
      bindNav(() => go(5));
    };
    draw();
  },

  // 5 · Funded
  function funded() {
    const now = new Date(), eta = nextBusinessDay(now, 1), t = terms();
    const others = (H.others || []).map(id => PRODUCTS[id]?.name || id);
    $('#view').innerHTML = `<div class="card">
      <span class="pill">${CHECK}Loan accepted (test)</span>
      <h1>Your money is on the way</h1>
      <p class="lead">${money2(t.financed)} is headed to ${esc(O.bank)}. We’ll email ${esc(P.email)} when it’s sent.</p>
      <ol class="timeline">
        <li class="done"><b>Agreement signed</b><span>${fmtDate(now)}, ${now.toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit'})}</span></li>
        <li class="done"><b>Funds sent by ACH</b><span>${fmtDate(now)}</span></li>
        <li class="next"><b>Expected in your account</b><span>By ${fmtDate(eta)} · timing depends on your bank</span></li>
      </ol>
      ${others.length ? `<p class="note">You also sent requests to ${others.map(esc).join(' and ')} through Credybara. Nothing happens with those unless you finish them.</p>` : ''}
      <p class="note">Test page: no money moved.</p>
      ${actions('Go to my account', {back: false})}</div>`;
    bindNav(() => go(6));
  },

  // 6 · Account
  function account() {
    const t = terms();
    const first = new Date(); first.setMonth(first.getMonth() + 1); first.setDate(O.dueDay);
    const rows = t.rows.map((r, i) => { const d = new Date(first); d.setMonth(d.getMonth() + i); return {...r, d}; });
    const show = [...rows.slice(0, 6), rows[rows.length - 1]];
    $('#stepper').innerHTML = '';
    $('#view').innerHTML = `<div class="card">
      <h1>Hi ${esc(P.first)}, here’s your loan</h1>
      <p class="lead">${esc(L.name)} personal loan · ${money(O.amount)} · ${O.term} months · ${t.apr.toFixed(2)}% APR</p>
      <div class="acct-top num">
        <div class="kpi"><span>Current balance</span><b>${money2(O.amount)}</b><div class="progress"><i></i></div><small>0 of ${O.term} payments made</small></div>
        <div class="kpi"><span>Next payment</span><b>${money2(t.monthly)}</b><small>Due ${fmtDate(first)}</small></div>
        <div class="kpi"><span>Autopay</span><b style="font-size:18px">${O.autopay ? 'On' : 'Off'}</b><small>${O.autopay ? esc(O.bank) : 'Pay manually each month'}</small></div>
      </div>
      <div class="actions" style="margin-top:0"><button class="btn sec" type="button" disabled>Make a payment</button><button class="btn sec" type="button" disabled>Pay off early</button></div>
      <h2>Payment schedule</h2>
      <div style="overflow-x:auto"><table class="num"><thead><tr><th>Date</th><th>Payment</th><th>Principal</th><th>Interest</th><th>Balance</th></tr></thead>
        <tbody>${show.map((r, i) => `${i === 6 && O.term > 7 ? `<tr><td colspan="5" style="text-align:center;color:var(--ink-3)">… ${O.term - 7} more payments …</td></tr>` : ''}
          <tr><td>${fmtDate(r.d)}</td><td>${money2(r.payment)}</td><td>${money2(r.principal)}</td><td>${money2(r.interest)}</td><td>${money2(r.bal)}</td></tr>`).join('')}</tbody></table></div>
      <h2>Documents</h2>
      <div class="docs">
        <a href="#" aria-disabled="true">Loan agreement <span>PDF · test</span></a>
        <a href="#" aria-disabled="true">Truth in Lending disclosure <span>PDF · test</span></a>
        <a href="#" aria-disabled="true">Privacy notice <span>PDF · test</span></a>
      </div>
      <p class="note">Test account. No money moved. <a href="flow.html">Back to Credybara</a></p></div>`;
  }
];

// The lender's own decision (only the lender approves). Test decision: always approved.
async function decide() {
  const card = $('#reviewCard');
  card.innerHTML = `<h1>Reviewing your application…</h1><p class="lead">This usually takes under a minute. Please keep this page open.</p>
    <ul class="steps-list">${['Identity verified', 'Income verified', 'Credit report received (test, no real inquiry)', 'Final decision'].map(x => `<li><span class="c">${CHECK}</span>${x}</li>`).join('')}</ul>`;
  for (const li of card.querySelectorAll('li')) { await sleep(reduceMotion ? 60 : 800); li.classList.add('done'); }
  await sleep(300);
  O.approved = true;
  go(4);
}

go(0);
})();
