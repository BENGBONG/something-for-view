const S={credit:'2',pref:'monthly'}, A={military:'no'};
(() => {
  const root=document.getElementById('scene');let step=0,visible=true,started=performance.now();
  const products=CredybaraMVPConfig.products.filter(p=>p.enabled&&p.capability==='prequalification').map(p=>calc(p,2000)).sort(SORTS.monthly);
  const scenes=[
    ()=>`<p class="story-question">What do you need the loan for?</p><div class="tpl-grid">${TEMPLATES.map((p,i)=>`<div class="tpl ${i===0?'story-picked':''}"><span class="ic" style="background:${p.bg};color:${p.fg}">${ICON[p.key]}</span><span class="lbl">${p.label}</span><span class="amt">${money(p.amount)}</span></div>`).join('')}</div><div class="story-answer">Emergency expense · $2,000</div>`,
    ()=>`<div class="story-answer">Emergency expense · $2,000</div><p class="story-question">What matters most?</p><div class="plan">${PREFS.map(p=>`<div class="opt ${p.key==='monthly'?'story-picked':''}"><span class="oi">${ICON[p.key]}</span><span><span class="t">${p.label}</span><span class="h">${p.hint}</span></span></div>`).join('')}</div>`,
    ()=>`<div class="story-answer">Lower monthly payments</div><p class="story-question">How would you describe your credit?</p><div class="plan">${['Excellent · 720+','Good · 660–719','Fair · 580–659','Needs work · Below 580','Not sure'].map((p,i)=>`<div class="opt ${i===1?'story-picked':''}"><span class="k">${i+1}</span><span class="t">${p}</span></div>`).join('')}</div>`,
    ()=>`<div class="story-answer">Good credit · Compare examples</div>${compareHTML(products,'readonly',new Set())}<p class="fine">Test products · Examples are not approvals.</p>`
  ];
  function render(){root.innerHTML=scenes[step]();root.querySelector('.cmp')?.classList.add('go');root.querySelectorAll('.cv').forEach(x=>x.style.opacity=1);root.classList.remove('scene-enter');void root.offsetWidth;root.classList.add('scene-enter');}
  render();setInterval(()=>{if(!visible)return;const elapsed=performance.now()-started;if(elapsed>=4000){step=(step+1)%4;started=performance.now();render();}parent.postMessage({type:'credybara-walkthrough-step',step,duration:4000,elapsed:performance.now()-started},location.origin==='null'?'*':location.origin);},100);
  addEventListener('message',e=>{if(e.source!==parent)return;if(e.data?.type==='credybara-walkthrough-visibility'){visible=e.data.visible;started=performance.now();}});
})();
