const economyRules = (() => {
 const interval=4*3600000, cap=3;
 const prices={linen:0,rose:15,coral:35,ivory:0,silk:15,couture:35};
 const day=now=>new Date(now+3*3600000).toISOString().slice(0,10);
 function create(state,now){
  const owned=['linen'];
  for(const id of state?.summerOwnedLooks||[])if(Object.hasOwn(prices,id))owned.push(id);
  for(const [step,looks] of [[6,['linen','rose','coral']],[11,['ivory','silk','couture']]]){
   const look=looks[state?.runs?.[1]?.outfits?.[step]];
   if(look)owned.push(look);
  }
  for(const story of [0,1]){
   const run=state?.runs?.[story];
   if(run)for(let i=0;i<=Math.min(run.episode||0,99);i++)owned.push(story+'-'+i);
  }
  return {marks:cap,pearls:15,next:0,day:day(now),owned:[...new Set(owned)]};
 }
 function refresh(w,now){
  if(w.next && now>=w.next){
   const count=1+Math.floor((now-w.next)/interval);
   w.marks=Math.min(cap,w.marks+count);
   w.next=w.marks===cap?0:w.next+count*interval;
  }
  if(w.day<day(now)){w.day=day(now);w.pearls+=3}
 }
 function buy(w,id,now,unlimited){
  const episode=typeof id==='string'&&/^[01]-\d{1,2}$/.test(id);
  if(!episode&&!Object.hasOwn(prices,id))return 400;
  if(w.owned.includes(id))return 200;
  if(!unlimited){
   if(episode){
    if(w.marks<=0)return 402;
    w.marks--;
    if(w.marks<cap&&!w.next)w.next=now+interval;
   }else{
    if(w.pearls<prices[id])return 402;
    w.pearls-=prices[id];
   }
  }
  w.owned.push(id);
  return 200;
 }
 return {create,refresh,buy,prices,cap,interval};
})();
export {economyRules as rules};
