(function(root, factory){
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CredybaraMVPConfig = factory();
})(globalThis, () => ({
  version: 'v5-mvp-1', mode: 'mock',
  routing: {strategy:'priority', seed:'mvp-20261105', maxCandidates:3, maxDisplay:3, timeoutMs:5000},
  products: [
    // Lumen Test follows the Texas lender (1128): TX only, $200–$800, amount outside is sent at the nearest limit; no quote at precheck; admission rules.
    {id:'lumen', providerId:'mock-lumen', name:'Lumen Test', color:'#6B4C9A', enabled:true, priority:10, weight:50, capability:'prequalification', apr:19.9, term:24, fee:0, min:200, max:800, clampAmount:true, quoteAtPrecheck:false, maxAge:65, noMilitary:true, postRules:true, minCredit:0, minIncome:3000, allowedStates:['TX'], excluded:['NY','VT','WV'], needs:['id','bank','payday','dd','job'], precheck:'qualified', delivery:'accepted', expiresHours:168},
    {id:'bright', providerId:'mock-bright', name:'Brightpath Test', color:'#C06A3A', enabled:true, priority:20, weight:30, capability:'prequalification', apr:24.9, term:36, fee:0, min:500, max:15000, minCredit:1, minIncome:1500, excluded:['NY','VT','WV'], needs:['bank','payday'], precheck:'qualified', delivery:'accepted', expiresHours:168},
    {id:'maple', providerId:'mock-maple', name:'Maple Test', color:'#2F6B52', enabled:true, priority:30, weight:20, capability:'prequalification', apr:15.9, term:18, fee:0, min:1000, max:12000, minCredit:2, minIncome:2000, excluded:['NY','VT','WV'], needs:['bank'], precheck:'qualified', delivery:'unavailable', expiresHours:72},
    {id:'cedar', providerId:'mock-cedar', name:'Cedar Connect Test', color:'#7A5A2E', enabled:false, priority:40, weight:10, capability:'lead_acceptance', apr:null, term:null, fee:0, min:500, max:15000, minCredit:0, minIncome:1000, excluded:['NY','VT','WV'], precheck:'qualified', delivery:'accepted', expiresHours:24}
  ]
}));
