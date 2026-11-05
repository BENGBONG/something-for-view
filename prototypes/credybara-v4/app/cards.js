/* =====================================================================
   TRAFFIC, LANGUAGE AND TRACKING
   ===================================================================== */
const QS = new URLSearchParams(location.search);
const LANG = QS.get('lang') === 'es' ? 'es' : 'en';
const t = (en, es) => LANG === 'es' ? es : en;
// Attribution: first touch wins for the session. Marketing parameters only — never personal data.
const ATTR_KEYS = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','fbclid'];
const ATTR = (() => {
  let saved = {}; try { saved = JSON.parse(sessionStorage.getItem('credy_attr') || '{}'); } catch(e){}
  const now = {}; ATTR_KEYS.forEach(k => { if (QS.get(k)) now[k] = QS.get(k).slice(0,120); });
  const out = Object.keys(saved).length ? saved : now;
  try { sessionStorage.setItem('credy_attr', JSON.stringify(out)); } catch(e){}
  return out;
})();
const SOURCE = ATTR.gclid || /google/i.test(ATTR.utm_source || '') ? 'google'
  : ATTR.fbclid || /facebook|meta|instagram|fb/i.test(ATTR.utm_source || '') ? 'meta'
  : ATTR.utm_source ? ATTR.utm_source : 'direct';
// Google Ads doesn't allow personal loans with APR ≥ 36% in the US, so hide them for Google traffic.
const APR_CAP = SOURCE === 'google' ? 36 : null;
// Template landing pages: /v2/debt-consolidation etc. (message match with the ad).
const LP_SLUGS = {'emergency-expense':'emergency','debt-consolidation':'debt','home-repair':'home','everyday-bills':'bills'};
const LP_SEG = location.pathname.split('/').filter(Boolean).pop() || '';
const LP_KEY = LP_SLUGS[LP_SEG] || null;
const LP_SLUG = LP_KEY ? LP_SEG : '';
const T0 = Date.now();

// Analytics: events go to window.dataLayer (GTM → Google Ads / Meta pixel + CAPI server-side).
// Only whitelisted, non-personal properties are allowed through.
window.dataLayer = window.dataLayer || [];
const EVENTS = [];
const SAFE_PROPS = ['credit','template','amount','priority','step','offers','lenders','lender','source','landing','state','military'];
function track(event, props = {}){
  const clean = {}; SAFE_PROPS.forEach(k => { if (props[k] !== undefined) clean[k] = props[k]; });
  const e = {event, ...clean, source: SOURCE, landing: LP_SLUG || 'home'};
  window.dataLayer.push(e); EVENTS.push({t: ((Date.now()-T0)/1000).toFixed(1), ...e});
}

/* =====================================================================
   DATA (all fictional)
   ===================================================================== */
const ICON = {
  emergency:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  debt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="15" height="10" rx="2"/><path d="M2 10h15"/><rect x="7" y="9" width="15" height="10" rx="2" fill="#fff"/><path d="M7 13h15M11 16h3"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/></svg>',
  bills:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h3"/></svg>',
  other:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
  cost:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2"/></svg>',
  monthly:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/></svg>',
  fast:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18h16"/><path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/></svg>',
  flex:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 12l5 5 9-10"/></svg>',
  alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg>',
  info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  why:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 015 .5c0 1.5-2.5 2-2.5 3.5M12 17v.5"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
  bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};
const TEMPLATES = [
  {key:'emergency', label:'Emergency expense', es:'Gasto de emergencia', about:'an emergency expense', aboutEs:'un gasto de emergencia', amount:2000, bg:'#FCE6D8', fg:'#B4532A', h1:'Unexpected expense?', h1es:'¿Un gasto inesperado?'},
  {key:'debt',      label:'Consolidate credit card debt', es:'Consolidar deudas de tarjetas', about:'consolidating credit card debt', aboutEs:'consolidar deudas de tarjetas', amount:5000, bg:'#DDF1E5', fg:'#1F4D3A', h1:'Pay off credit cards with one loan?', h1es:'¿Pagar tus tarjetas con un solo préstamo?'},
  {key:'home',      label:'Home repair', es:'Reparaciones del hogar', about:'a home repair', aboutEs:'una reparación del hogar', amount:3000, bg:'#FBF0CF', fg:'#5B4210', h1:'Home repair coming up?', h1es:'¿Necesitas reparar tu casa?'},
  {key:'bills',     label:'Everyday bills', es:'Gastos del día a día', about:'everyday bills', aboutEs:'gastos del día a día', amount:1000, bg:'#E5ECF7', fg:'#2D4F86', h1:'Short on bills this month?', h1es:'¿Te faltan fondos para las cuentas?'}
];
const PREFS = [
  {key:'cost',    label:t('Lowest total cost','Menor costo total'),        short:t('Total cost','Costo total'),   hint:t('Pay the least overall','Paga lo menos posible en total')},
  {key:'monthly', label:t('Lowest monthly payment','Pago mensual más bajo'), short:t('Monthly','Mensual'),          hint:t('Smaller payments, usually a longer term','Pagos más bajos, normalmente a más plazo')},
  {key:'fast',    label:t('Pay it off faster','Pagarlo más rápido'),        short:t('Payoff speed','Rapidez'),     hint:t('Shorter term, higher payments','Plazo más corto, pagos más altos')},
  {key:'flex',    label:t('Flexible on credit','Flexible con el crédito'),  short:t('Credit fit','Crédito'),       hint:t('Lenders that consider fair credit','Prestamistas que aceptan crédito regular')}
];
const CREDIT = [
  {v:'',  label:'Not sure'},{v:'3',label:'Excellent (720+)'},{v:'2',label:'Good (660–719)'},
  {v:'1', label:'Fair (580–659)'},{v:'0',label:'Below 580'}
];
const CREDIT_NAME = ['below 580','fair','good','excellent'];
const STATES = ['','AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC'];
const LENDERS = CredybaraMVP.config.products;
const AMT_MIN = 500, AMT_MAX = 15000;
// Rough ZIP3 → state lookup (demo only)
const ZIP3 = [[10,27,'MA'],[28,29,'RI'],[30,38,'NH'],[39,49,'ME'],[50,59,'VT'],[60,69,'CT'],[70,89,'NJ'],[100,149,'NY'],[150,196,'PA'],[197,199,'DE'],[200,205,'DC'],[206,219,'MD'],[220,246,'VA'],[247,268,'WV'],[270,289,'NC'],[290,299,'SC'],[300,319,'GA'],[320,349,'FL'],[350,369,'AL'],[370,385,'TN'],[386,397,'MS'],[400,427,'KY'],[430,459,'OH'],[460,479,'IN'],[480,499,'MI'],[500,528,'IA'],[530,549,'WI'],[550,567,'MN'],[570,577,'SD'],[580,588,'ND'],[590,599,'MT'],[600,629,'IL'],[630,658,'MO'],[660,679,'KS'],[680,693,'NE'],[700,714,'LA'],[716,729,'AR'],[730,749,'OK'],[750,799,'TX'],[800,816,'CO'],[820,831,'WY'],[832,838,'ID'],[840,847,'UT'],[850,865,'AZ'],[870,884,'NM'],[889,898,'NV'],[900,961,'CA'],[967,968,'HI'],[970,979,'OR'],[980,994,'WA'],[995,999,'AK']];
const UNSERVED = ['NY','VT','WV']; // demo: no partner coverage

/* =====================================================================
   HELPERS
   ===================================================================== */
const $ = s => document.querySelector(s);
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const money2 = n => '$' + n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const clamp = n => Math.min(AMT_MAX, Math.max(AMT_MIN, Math.round(n/100)*100));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const zipToState = z => { const n = parseInt(z.slice(0,3),10); const r = ZIP3.find(([a,b]) => n>=a && n<=b); return r ? r[2] : ''; };

// APR as disclosed under Truth in Lending: the yearly rate at which the payments repay the
// amount actually received (loan minus origination fee). With a fee, APR > interest rate.
function trueApr(financed, payment, n){
  let lo = 0, hi = 1;
  for (let i = 0; i < 60; i++){ const r = (lo + hi) / 2, pv = payment * (1 - Math.pow(1 + r, -n)) / r; pv > financed ? lo = r : hi = r; }
  return (lo + hi) / 2 * 12 * 100;
}
// l.apr in LENDERS is the lender's interest rate; the returned object carries rate and true APR.
function calc(l, amount){
  const rate = l.apr, r = rate/100/12, n = l.term;
  const monthly = +(amount*r/(1-Math.pow(1+r,-n))).toFixed(2);
  const interest = monthly*n - amount;
  const feeAmt = amount*l.fee/100;
  const apr = feeAmt ? trueApr(amount - feeAmt, monthly, n) : rate;
  return {...l, rate, apr, amount, monthly, interest, feeAmt, totalCost: interest+feeAmt, total: monthly*n + feeAmt};
}
const SORTS = {
  cost:   (a,b) => a.totalCost-b.totalCost,
  monthly:(a,b) => a.monthly-b.monthly,
  fast:   (a,b) => a.term-b.term || a.totalCost-b.totalCost,
  flex:   (a,b) => a.minCredit-b.minCredit || a.totalCost-b.totalCost
};
// "Best overall": every option is scored on total cost, monthly payment, payoff speed and
// credit fit (each normalized 0–1, lower is better). The visitor's priority counts 3×.
function rank(pref, amount, st, credit = null, strict = false){
  const list = LENDERS.filter(l => l.enabled && l.capability === 'prequalification' && amount>=l.min && amount<=l.max && !l.excluded.includes(st) && !(strict && credit !== null && credit < l.minCredit))
    .map(l => calc(l, amount))
    .filter(l => !(APR_CAP && l.apr >= APR_CAP) && !(A.military === 'yes' && l.apr >= 36));
  const norm = (k, l) => { const v = list.map(x => x[k]), mn = Math.min(...v), mx = Math.max(...v); return mx === mn ? 0 : (l[k]-mn)/(mx-mn); };
  const W = {cost:1, monthly:1, fast:1, flex:1}; W[pref] = 3;
  list.forEach(l => {
    l.score = W.cost*norm('totalCost', l) + W.monthly*norm('monthly', l) + W.fast*norm('term', l) + W.flex*norm('minCredit', l)
            + (credit !== null && credit < l.minCredit ? 3 : 0);
  });
  return {all:list, top:[...list].sort((a,b) => a.score-b.score).slice(0,3)};
}
// Pros and cons are worked out from the actual numbers, relative to the other options shown.
function prosCons(l, set, credit = null){
  const min = k => Math.min(...set.map(x => x[k])), max = k => Math.max(...set.map(x => x[k]));
  const many = set.length > 1;
  const pros = [], cons = [];
  if (many && l.totalCost === min('totalCost')) pros.push(['cost', `Lowest total cost, ${money(max('totalCost') - l.totalCost)} less than the priciest here`]);
  if (many && l.monthly === min('monthly')) pros.push(['monthly', `Lowest monthly payment (${money(l.monthly)}/mo)`]);
  if (many && l.term === min('term')) pros.push(['fast', `Paid off fastest: ${l.term} months`]);
  if (l.fee === 0) pros.push(['fee', 'No origination fee']);
  if (l.minCredit <= 1) pros.push(['flex', `Considers ${CREDIT_NAME[l.minCredit]} credit`]);
  if (many && l.apr === min('apr')) pros.push(['apr', `Lowest APR here (${l.apr.toFixed(2)}%)`]);
  else if (l.apr < 20) pros.push(['apr', `Low APR (${l.apr.toFixed(2)}%)`]);
  if (!pros.length) pros.push(['bal', 'Balanced payment and total cost']);

  if (credit !== null && credit < l.minCredit) cons.push(`May not qualify. Usually needs ${CREDIT_NAME[l.minCredit]} credit`);
  if (many && l.totalCost === max('totalCost')) cons.push(`Costs ${money(l.totalCost - min('totalCost'))} more overall than the cheapest here`);
  if (many && l.monthly === max('monthly')) cons.push(`Highest monthly payment (${money(l.monthly)}/mo)`);
  if (l.term >= 36) cons.push(`Longer term (${l.term} mo) adds interest`);
  if (l.apr >= 30) cons.push(`High APR (${l.apr.toFixed(2)}%)`);
  if (l.fee >= 5) cons.push(`${l.fee}% origination fee (${money(l.feeAmt)})`);
  if (l.minCredit >= 2 && !(credit !== null && credit < l.minCredit)) cons.push('Usually needs good credit (660+)');
  if (!cons.length) cons.push('Not available in every state');
  // Lead with the pro that matches the visitor's priority.
  pros.sort((a,b) => (b[0] === S.pref) - (a[0] === S.pref));
  return {pros: pros.slice(0,3), cons: cons.slice(0,2)};
}
const TAG_FOR = {cost:'Lowest total cost', monthly:'Lowest monthly', fast:'Fastest payoff', fee:'No fee', flex:'Easier credit', apr:'Lowest APR', bal:'Balanced'};
const MINUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 12h12"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12l5 5 9-10"/></svg>';
/* ---- Compare at a glance — also where the visitor picks. One column per product, one row per
        thing to compare; ✓ marks the best value in each row; tap a row name for a plain-English note. ---- */
const IS_V2 = true;
const cmpT = (en, es) => (typeof LANG !== 'undefined' && LANG === 'es') ? es : en;
const advHTML = () => `<details class="adv" style="margin:0 0 10px"><summary>${t('Advertiser disclosure · how we rank','Divulgación de anunciantes · cómo ordenamos')}</summary><p>${t('Credybara is paid by lenders in our network, which may affect which offers appear and their order. “Top pick” uses total cost, monthly payment, payoff speed and credit fit. Not every lender or loan in the market is shown.','Credybara recibe pagos de los prestamistas de su red, lo que puede influir en qué ofertas aparecen y en qué orden. “Mejor opción” considera costo total, pago mensual, plazo y crédito. No mostramos todos los prestamistas del mercado.')}</p></details>`;
const CMP_IC = {
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  stack:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
  pct:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/></svg>'
};
function compareHTML(list, mode, sel = new Set()){
  if (!list.length) return '';
  const pick = mode !== 'readonly';
  const mn = k => Math.min(...list.map(l => l[k])), mx = k => Math.max(...list.map(l => l[k]));
  const short = l => esc(l.name.split(' ')[0]);
  const bar = f => `<span class="cbar"><i style="width:${Math.max(6, f*100)}%"></i></span>`;
  const maxTerm = mx('term'), maxTotal = mx('total');
  const timeline = l => `<span class="ctl"><i style="width:${l.term/maxTerm*100}%"></i>${Array.from({length: Math.ceil(maxTerm/12) - 1}, (_,y) => `<u style="left:${(y+1)*12/maxTerm*100}%"></u>`).join('')}</span>`;
  const stack = l => `<span class="cstack"><i style="width:${l.amount/maxTotal*100}%;background:var(--green-2)"></i><i style="width:${l.interest/maxTotal*100}%;background:var(--peach)"></i><i style="width:${l.feeAmt/maxTotal*100}%;background:var(--honey)"></i></span>`;
  const apr = l => `<span class="capr"><i style="left:${Math.min(l.apr, 60)/60*100}%"></i></span>`;
  const dots = l => `<span class="cdots">${[0,1,2,3].map(i => `<i class="${i <= l.minCredit ? 'on' : ''}" style="--i:${i}"></i>`).join('')}</span>`;
  const CREDIT_SHORT = [cmpT('Any','Cualquiera'), cmpT('Fair+','Regular+'), cmpT('Good+','Bueno+'), cmpT('Excellent','Excelente')];
  const rows = [
    {k:'monthly', ic:ICON.monthly, lbl:cmpT('Monthly','Mensual'),
      tip:cmpT('What you pay each month. Lower feels easier, but it often means a longer loan.','Lo que pagas cada mes. Más bajo se siente más fácil, pero suele significar un préstamo más largo.'),
      val:l => money(l.monthly), num:l => l.monthly, f:'money', viz:l => bar(l.monthly/mx('monthly'))},
    {k:'term', ic:CMP_IC.clock, lbl:cmpT('Payoff time','Plazo'),
      tip:cmpT('How long you\'ll be paying. Each tick is one year. Shorter loans usually cost less overall.','Cuánto tiempo pagarás. Cada marca es un año. Los préstamos más cortos suelen costar menos.'),
      val:l => `${l.term} ${cmpT('mo','m')}`, num:l => l.term, f:'mo', viz:timeline},
    {k:'total', ic:CMP_IC.stack, lbl:cmpT('Total cost','Costo total'),
      tip:cmpT('Total repayment across the full term. Green is principal, orange is interest, yellow is fees.','Todo lo que pagas. Verde es lo prestado, naranja el interés y amarillo los cargos. Los cargos se descuentan del dinero que recibes.'),
      val:l => money(l.total), num:l => l.total, f:'money', sub:l => `<span class="extra">+${money(l.totalCost)}</span>`, viz:stack},
    {k:'apr', ic:CMP_IC.pct, lbl:'APR',
      tip:cmpT('The yearly cost of the loan, including interest and most fees. The best single number for comparing. Green = lower, orange = higher.','El costo anual del préstamo, con intereses y la mayoría de cargos: el mejor número para comparar. Verde = más bajo, naranja = más alto.'),
      val:l => `${l.apr.toFixed(1)}%`, num:l => l.apr, f:'pct', viz:apr},
    {k:'minCredit', ic:ICON.flex, lbl:cmpT('Credit needed','Crédito'),
      tip:cmpT('The credit level this lender usually looks for. Fewer bars = easier to qualify. Not a guarantee either way.','El nivel de crédito que suele pedir. Menos barras = más fácil calificar. No es una garantía.'),
      val:l => CREDIT_SHORT[l.minCredit], sub:l => (S.credit !== '' && +S.credit < l.minCredit) ? `<span class="extra">${cmpT('May not qualify','Podrías no calificar')}</span>` : '', viz:dots}
  ];
  const isWin = (r, l) => list.length > 1 && l[r.k] === mn(r.k) && mn(r.k) !== mx(r.k);
  const wins = Object.fromEntries(list.map(l => [l.id, rows.filter(r => isWin(r, l)).length]));
  const on = l => sel.has(l.id) ? 'sel' : '';
  const ok = `<span class="ok">${CHECK}</span>`;
  return `<section class="cmp ${pick ? '' : 'ro'}" aria-label="${cmpT('Compare at a glance','Compara de un vistazo')}">
    <div class="cmp-top"><h3>${cmpT('Compare at a glance','Compara de un vistazo')}</h3>
      <p class="cap"><span>${money(list[0].amount)}${mode === 'offers' ? cmpT(' · estimates',' · estimados') : mode === 'examples' ? cmpT(' · Examples only, not offers',' · Solo ejemplos, no ofertas') : ''}</span>${list.length > 1 ? `<span><span class="okk">${CHECK}</span>${cmpT('best in row','mejor en la fila')}</span>` : ''}
        <span><i style="background:var(--green-2)"></i>${cmpT('borrowed','prestado')}</span><span><i style="background:var(--peach)"></i>${cmpT('interest','interés')}</span><span><i style="background:var(--honey)"></i>${cmpT('fees','cargos')}</span></p>${advHTML()}</div>
    <div class="cmp-grid" style="--n:${list.length}">
      <div class="cmp-corner"></div>
      ${list.map((l,i) => `<div class="cmp-h ${on(l)}" data-col="${l.id}" style="--d:${i*80}">${pick ? `<button class="box" type="button" data-pick="${l.id}" aria-label="${cmpT('Select','Elegir')} ${esc(l.name)}">${CHECK}</button>` : ''}
        <span class="mono" style="background:${l.color}">${l.name[0]}</span>${short(l)}
        ${i === 0 && list.length > 1 ? `<span class="toppick">${cmpT('Top pick','Mejor opción')}</span>` : ''}<small>${wins[l.id] ? cmpT(`Best in ${wins[l.id]}`, `Mejor en ${wins[l.id]}`) : ''}</small></div>`).join('')}
      ${rows.map((r, ri) => `<div class="cmp-l" style="--d:${200 + ri*110}"><span class="ri ri-${r.k}">${r.ic}</span><details><summary>${r.lbl}</summary><p>${r.tip}</p></details></div>
        ${list.map((l, ci) => `<div class="cmp-c ${isWin(r, l) ? 'win' : ''} ${on(l)}" data-col="${l.id}" style="--d:${260 + ri*110 + ci*70}"><b><span class="cv"${r.num ? ` data-n="${r.num(l)}" data-f="${r.f}"` : ''}>${r.val(l)}</span>${isWin(r, l) ? ok : ''}</b>${r.sub ? r.sub(l) : ''}${r.viz(l)}</div>`).join('')}`).join('')}
      ${pick ? `<div class="cmp-corner cmp-f"></div>${list.map((l, ci) => `<div class="cmp-f ${on(l)}" data-col="${l.id}" style="--d:${260 + rows.length*110 + ci*70}"><button class="pickbtn" type="button" data-pick="${l.id}">${cmpT('Select','Elegir')}</button></div>`).join('')}` : ''}
    </div>
  </section>`;
}
// One or two plain-language takeaways from these exact numbers (customer education).
function lessonsHTML(list){
  if (list.length < 2) return '';
  const short = l => esc(l.name.split(' ')[0]);
  const byMonthly = [...list].sort((a,b) => a.monthly - b.monthly)[0], byCost = [...list].sort((a,b) => a.totalCost - b.totalCost)[0];
  const priciest = [...list].sort((a,b) => b.totalCost - a.totalCost)[0];
  const out = [];
  if (byMonthly.id !== byCost.id) out.push(cmpT(
    `<b>Lowest monthly isn't cheapest:</b> ${short(byMonthly)} costs ${money(byMonthly.totalCost - byCost.totalCost)} more overall than ${short(byCost)}.`,
    `<b>El pago más bajo no es el más barato:</b> ${short(byMonthly)} cuesta ${money(byMonthly.totalCost - byCost.totalCost)} más que ${short(byCost)}.`));
  if (priciest.id !== byCost.id) out.push(cmpT(
    `${short(byCost)} instead of ${short(priciest)} saves ${money(priciest.totalCost - byCost.totalCost)}.`,
    `${short(byCost)} en vez de ${short(priciest)} ahorra ${money(priciest.totalCost - byCost.totalCost)}.`));
  return out.length ? `<div class="cmp-learn">${ICON.bulb}<ul>${out.slice(0,2).map(x => `<li>${x}</li>`).join('')}</ul></div>` : '';
}
// Bar under the table: how many are picked + the next-step button.
const barHTML = () => `<div class="applybar"><span data-count></span><button class="all" type="button" data-all></button><button class="btn" type="button" data-cta></button></div>`;
function bindPicker(root, sel, list, {cta, go, actionBar}){
  const bar = actionBar || root.querySelector('.applybar');
  const sync = () => {
    root.querySelectorAll('[data-col]').forEach(el => el.classList.toggle('sel', sel.has(el.dataset.col)));
    root.querySelectorAll('.pickbtn').forEach(b => { const on = sel.has(b.dataset.pick); b.innerHTML = on ? CHECK + cmpT('Selected','Elegida') : cmpT('Select','Elegir'); b.setAttribute('aria-pressed', on); });
    root.querySelectorAll('.box').forEach(b => b.setAttribute('aria-pressed', sel.has(b.dataset.pick)));
    const n = sel.size;
    bar.classList.remove('bump'); void bar.offsetWidth; bar.classList.add('bump');
    bar.querySelector('[data-count]').textContent = n ? cmpT(`${n} selected`, `${n} elegida${n>1?'s':''}`) : cmpT('Pick one or more','Elige una o más');
    const b = bar.querySelector('[data-cta]'); b.textContent = cta(n); b.disabled = !n;
    bar.querySelector('[data-all]').textContent = n === list.length ? cmpT('Clear','Quitar') : cmpT('Select all','Elegir todas');
    if (actionBar) updatePendingSummary();
  };
  root.onclick = e => {
    const b = e.target.closest('[data-pick]');
    if (!b || root.classList.contains('locked-offers')) return;
    const id = b.dataset.pick; sel.has(id) ? sel.delete(id) : sel.add(id); sync();
  };
  bar.querySelector('[data-all]').addEventListener('click', () => { if (sel.size === list.length) sel.clear(); else list.forEach(l => sel.add(l.id)); sync(); });
  bar.querySelector('[data-cta]').addEventListener('click', () => sel.size && go(list.filter(l => sel.has(l.id)).map(l => l.id)));
  sync();
}

// Comparison motion: start the entrance when the table scrolls into view, and count numbers up.
function countUp(root){
  root.querySelectorAll('.cv[data-n]').forEach(el => {
    const end = +el.dataset.n, f = el.dataset.f, final = el.textContent;
    const delay = parseFloat(getComputedStyle(el.closest('.cmp-c')).getPropertyValue('--d')) || 0;
    const fmt = v => f === 'money' ? money(v) : f === 'mo' ? `${Math.round(v)} ${cmpT('mo','m')}` : `${v.toFixed(1)}%`;
    const t0 = performance.now() + delay + 100;
    el.textContent = fmt(0);
    const tick = now => {
      const p = Math.min(1, Math.max(0, (now - t0) / 750));
      el.textContent = p < 1 ? fmt(end * (1 - Math.pow(1 - p, 3))) : final;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}
const cmpIO = (!reduceMotion && 'IntersectionObserver' in window)
  ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('go'); countUp(e.target); cmpIO.unobserve(e.target); } }), {threshold: .12})
  : null;
new MutationObserver(() => document.querySelectorAll('.cmp:not([data-w])').forEach(c => {
  c.dataset.w = '1';
  cmpIO ? cmpIO.observe(c) : c.classList.add('go');
})).observe(document.body, {childList: true, subtree: true});

function pcHTML(pc){
  return `<div class="pc"><div><h5>Pros</h5><ul>${pc.pros.map(([,t]) => `<li class="pro">${CHECK}<span>${t}</span></li>`).join('')}</ul></div>
    <div><h5>Cons</h5><ul>${pc.cons.map(t => `<li class="con">${MINUS}<span>${t}</span></li>`).join('')}</ul></div></div>`;
}

/* =====================================================================
   STATE
   S = comparison (phase 1), A = application answers (phase 2)
   ===================================================================== */

