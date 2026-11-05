const id=new URLSearchParams(location.search).get('lender');
const p=CredybaraMVPConfig.products.find(p=>p.id===id);
document.getElementById('provider').textContent=p?`Continue with ${p.name}`:'Test provider unavailable';
document.getElementById('complete').disabled=!p;
document.getElementById('complete').onclick=()=>document.getElementById('providerStep').innerHTML='<h2>Test handoff completed</h2><p>You reached the end of the simulated journey. This is not a loan approval or funding confirmation.</p>';
