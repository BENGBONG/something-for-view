(() => {
  const E=window.CredybaraMVPEngine, defaults=window.CredybaraMVPConfig;
  let config=defaults;
  try{const saved=JSON.parse(localStorage.getItem('credy_v5_mvp_config'));if(saved)config=E.validateConfig(saved);}catch{}
  const sessions=new Map();
  let service=false;
  const ready=Promise.resolve(); // Static Pages preview: browser mock only.
  async function request(path,body){
    const headers={'Content-Type':'application/json'};
    const token=sessionStorage.getItem('credy_v5_mock_token');if(token)headers['X-Mock-Access']=token;
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),config.routing.timeoutMs);
    try{const response=await fetch(`api/${path}`,{method:body?'POST':'GET',headers,body:body?JSON.stringify(body):undefined,signal:controller.signal});const value=await response.json();if(!response.ok)throw Error(value.error_code||'SERVICE_UNAVAILABLE');return value;}finally{clearTimeout(timer);}
  }
  window.CredybaraMVP={
    ready, get config(){return config;},get service(){return service;},
    async precheck(need,ids,ref,consent){
      await ready;
      if(service)return request('prechecks',{need,product_ids:ids,application_ref:ref,consent});
      if(sessions.has(ref))return sessions.get(ref).checked;
      const checked=E.precheck(config,need,ids,ref);sessions.set(ref,{checked,delivery:null});return checked;
    },
    async deliver(ref,ids,consent){
      if(service)return request(`applications/${ref}/deliver`,{product_ids:ids,consent});
      const s=sessions.get(ref);if(!s)throw Error('SESSION_EXPIRED');
      const old=s.delivery?.provider_results||[];
      const result=E.deliver(config,s.checked,ids,old);
      s.delivery={...result,provider_results:[...old.filter(x=>!ids.includes(x.product_id)),...result.provider_results]};
      s.delivery.overall_status=E.overall(s.delivery.provider_results,'delivery_status');return s.delivery;
    },
    async status(ref){
      if(service)return request(`applications/${ref}`);
      const s=sessions.get(ref);if(!s)throw Error('SESSION_EXPIRED');return {checked:s.checked,delivery:s.delivery};
    }
  };
})();
