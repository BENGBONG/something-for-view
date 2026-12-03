(function(root, factory){
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CredybaraMVPEngine = factory();
})(globalThis, () => {
  const copy = v => JSON.parse(JSON.stringify(v));
  function validateConfig(config){
    if (!config || config.mode !== 'mock' || !Array.isArray(config.products)) throw Error('INVALID_CONFIG');
    const r=config.routing;
    if (!r || !['priority','weighted_random'].includes(r.strategy) || !String(r.seed || '').trim() || !Number.isInteger(r.maxCandidates) || r.maxCandidates<1 || !Number.isInteger(r.maxDisplay) || r.maxDisplay<1 || !Number.isFinite(r.timeoutMs) || r.timeoutMs<100) throw Error('INVALID_ROUTING');
    const ids=new Set();
    for(const p of config.products){
      if(!/^[a-z0-9-]+$/.test(p.id) || ids.has(p.id) || !p.providerId || typeof p.name!=='string' || !/^#[0-9a-f]{6}$/i.test(p.color)) throw Error('INVALID_PRODUCT');
      ids.add(p.id);
      if(typeof p.enabled!=='boolean' || !Number.isFinite(p.priority) || !Number.isFinite(p.weight) || p.weight<=0 || !Number.isFinite(p.min) || !Number.isFinite(p.max) || p.min<=0 || p.max<p.min || !Number.isInteger(p.minCredit) || p.minCredit<0 || p.minCredit>3 || !Number.isFinite(p.minIncome) || p.minIncome<0 || !Array.isArray(p.excluded) || (p.allowedStates!=null && !Array.isArray(p.allowedStates)) || !Number.isFinite(p.expiresHours) || p.expiresHours<=0 || p.expiresHours>168) throw Error('INVALID_PRODUCT_RULE');
      if(!['prequalification','lead_acceptance'].includes(p.capability) || !['qualified','declined','pending','error'].includes(p.precheck) || !['accepted','unavailable','pending','error'].includes(p.delivery)) throw Error('INVALID_RESPONSE');
      if(p.capability==='prequalification' && (!(p.apr>0 && p.apr<100) || !Number.isInteger(p.term) || p.term<1 || p.fee!==0)) throw Error('INVALID_TERMS');
    }
    return copy(config);
  }
  function hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
  function stateAllowed(p,state){return !state || (!p.excluded.includes(state) && (!p.allowedStates || !p.allowedStates.length || p.allowedStates.includes(state)));}
  function candidates(config, need, applicationRef){
    const list=config.products.filter(p=>p.enabled && (p.clampAmount || (need.amount>=p.min && need.amount<=p.max)) && stateAllowed(p,need.state));
    const score=p=>-Math.log((hash(`${config.routing.seed}:${applicationRef}:${p.id}`)+1)/4294967297)/p.weight;
    list.sort(config.routing.strategy==='priority' ? (a,b)=>a.priority-b.priority || a.id.localeCompare(b.id) : (a,b)=>score(a)-score(b) || a.id.localeCompare(b.id));
    return list.slice(0,config.routing.maxCandidates);
  }
  function quote(p,amount,now){
    const r=p.apr/1200, monthly=+(amount*r/(1-Math.pow(1+r,-p.term))).toFixed(2);
    return {product_id:p.id,provider_id:p.providerId,display_name:p.name,amount:amount.toFixed(2),currency:'USD',apr_pct:String(p.apr),interest_rate_pct:String(p.apr),term_months:p.term,payment_frequency:'monthly',monthly_payment:monthly.toFixed(2),total_repayment:(monthly*p.term).toFixed(2),fees:'0.00',expires_at:new Date(now+p.expiresHours*3600000).toISOString(),result_type:'mock_prequalified',is_mock:true};
  }
  function overall(results,key){
    const states=results.map(x=>x[key]), positive=key==='precheck_status'?'qualified':'accepted';
    const n=states.filter(x=>x===positive).length;
    if(n) return key==='precheck_status'?(n===states.length?'qualified':'partially_qualified'):(n===states.length?'accepted':'partially_accepted');
    if(states.some(x=>x==='pending' || x==='pending_confirmation')) return 'pending_confirmation';
    if(states.some(x=>x==='error')) return 'failed';
    return 'no_match';
  }
  // Amount sent to a provider: the user's amount raised to its minimum or lowered to its maximum (clamp products only).
  const sentAmount=(p,amount)=>p.clampAmount?Math.max(p.min,Math.min(p.max,amount)):amount;
  function ageOn(dob,now){const d=new Date(`${dob}T00:00:00Z`),t=new Date(now);if(!Number.isFinite(+d))return null;let a=t.getUTCFullYear()-d.getUTCFullYear();if(t.toISOString().slice(5,10)<String(dob).slice(5))a--;return a;}
  function precheck(config,need,ids,ref,now=Date.now()){
    const allowed=candidates(config,{...need,state:''},ref), requested=new Set(ids);
    if(ids.some(id=>!allowed.some(p=>p.id===id))) throw Error('STALE_CANDIDATES');
    const provider_results=allowed.filter(p=>requested.has(p.id)).map(p=>{
      const age=need.dob?ageOn(need.dob,now):null;
      const eligible=stateAllowed(p,need.state) && (need.credit==='' || need.credit==null || +need.credit>=p.minCredit) && need.monthlyIncome>=p.minIncome && (!p.maxAge || age==null || age<=p.maxAge) && (!p.noMilitary || need.military!=='Y');
      const state=eligible?p.precheck:'declined';
      return {provider_id:p.providerId,product_id:p.id,capability:p.capability,precheck_status:state,provider_ref:`mock-ping-${ref}-${p.id}`,reason_code:eligible ? (state==='declined'?'NOT_QUALIFIED':null) : 'NOT_ELIGIBLE',offer:state==='qualified' && p.capability==='prequalification' && p.quoteAtPrecheck!==false?quote(p,sentAmount(p,need.amount),now):null,result_type:state==='qualified' && p.quoteAtPrecheck===false?'apply_to_see_terms':undefined,sent_amount:sentAmount(p,need.amount),expires_at:new Date(now+p.expiresHours*3600000).toISOString(),is_mock:true};
    });
    return {application_ref:ref,overall_status:overall(provider_results,'precheck_status'),provider_results,is_mock:true,checked_at:new Date(now).toISOString()};
  }
  function deliver(config,checked,ids,prior=[],now=Date.now()){
    if(!Array.isArray(ids) || !ids.length || new Set(ids).size!==ids.length) throw Error('INVALID_SELECTION');
    for(const id of ids){
      const result=checked.provider_results.find(x=>x.product_id===id);
      if(!result || result.precheck_status!=='qualified') throw Error('NOT_QUALIFIED');
      if(result.offer && Date.parse(result.offer.expires_at)<=now) throw Error('OFFER_EXPIRED');
    }
    const provider_results=ids.map(id=>{
      const saved=prior.find(x=>x.product_id===id);if(saved)return saved;
      const p=config.products.find(x=>x.id===id);
      const state=p.delivery==='pending'?'pending_confirmation':p.delivery;
      return {product_id:id,provider_id:p.providerId,delivery_status:state,provider_ref:`mock-post-${checked.application_ref}-${id}`,handoff_url:state==='accepted'?`lender.html?lender=${id}&mock=1`:null,is_mock:true};
    });
    return {application_ref:checked.application_ref,overall_status:overall(provider_results,'delivery_status'),provider_results,is_mock:true};
  }
  function validateApplicant(a){
    const errors={};
    const REQUIRED={first:'Enter your first name.',last:'Enter your last name.',street:'Enter your street address.',city:'Enter your city.'};
    for(const key of Object.keys(REQUIRED)) if(!String(a[key]||'').trim())errors[key]=REQUIRED[key];
    if(!/^\d{5}$/.test(a.zip||''))errors.zip='Enter a valid 5-digit U.S. ZIP code.';
    if(!/^[A-Z]{2}$/.test(a.state||''))errors.state='Choose the state you live in.';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email||''))errors.email='Enter a valid email address, like name@example.com.';
    if(!/^\d{10}$/.test(String(a.phone||'').replace(/\D/g,'')))errors.phone='Enter a 10-digit U.S. phone number.';
    if(!Number.isFinite(+a.monthlyIncome)||+a.monthlyIncome<=0)errors.monthlyIncome='Enter monthly gross income above $0.';
    const d=new Date(`${a.dob}T00:00:00Z`),today=new Date();let age=today.getUTCFullYear()-d.getUTCFullYear();
    if(today.toISOString().slice(5,10)<String(a.dob).slice(5))age--;
    if(!/^\d{4}-\d{2}-\d{2}$/.test(a.dob||'') || !Number.isFinite(+d) || d.toISOString().slice(0,10)!==a.dob || age<18 || age>119)errors.dob='Enter a valid date of birth. You must be 18 or older.';
    if(!['employed','self_employed','benefits','unemployed'].includes(a.incomeType))errors.incomeType='Choose your main source of income.';
    if(!['own','rent','other'].includes(a.housing))errors.housing='Choose your housing status: own, rent or other.';
    return errors;
  }
  return {validateConfig,candidates,quote,overall,precheck,deliver,validateApplicant,copy,sentAmount};
});
