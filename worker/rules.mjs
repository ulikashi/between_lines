const economyRules = (() => {
 const interval=4*3600000, cap=3;
 const prices={linen:0,rose:15,coral:35,ivory:0,silk:15,couture:35,citycoat:0,citytweed:15,citywine:35,moonwork:0,moonblue:15,moonpearl:35};
 const day=now=>new Date(now+3*3600000).toISOString().slice(0,10);
 function create(state,now){
  const owned=['linen'];
  for(const id of state?.summerOwnedLooks||[])if(Object.hasOwn(prices,id))owned.push(id);
  for(const [step,looks] of [[6,['linen','rose','coral']],[11,['ivory','silk','couture']]]){
   const look=looks[state?.runs?.[1]?.outfits?.[step]];
   if(look)owned.push(look);
  }
  for(const story of [0,1,2]){
   const run=state?.runs?.[story];
   if(run)for(let i=0;i<=Math.min(run.episode||0,99);i++)owned.push(story+'-'+i);
  }
  return {marks:cap,pearls:15,next:0,day:'',owned:[...new Set(owned)]};
 }
 function refresh(w,now){
  if(w.next && now>=w.next){
   const count=1+Math.floor((now-w.next)/interval);
   w.marks=Math.min(cap,w.marks+count);
   w.next=w.marks===cap?0:w.next+count*interval;
  }
 }
 function claimGift(w,now){
  const today=day(now);
  if(w.day>=today)return false;
  w.day=today;
  w.pearls+=3;
  w.marks+=1;
  if(w.marks>=cap)w.next=0;
  w.giftDay=today;
  return true;
 }
 function buy(w,id,now,unlimited){
  // A saved sequence number makes a retried episode start a single purchase.
  const visit=typeof id==='string'&&/^read-([012])-(\d{1,2})-([1-9]\d{0,9})$/.exec(id);
  if(visit){
   const [,story,episode,sequence]=visit;
   const last=w.visits?.[story];
   if(last?.sequence===Number(sequence)&&last.episode===episode)return 200;
   if(Number(sequence)!==(last?.sequence||0)+1)return 409;
   if(!unlimited){
    if(w.marks<=0)return 402;
    w.marks--;
    if(w.marks<cap&&!w.next)w.next=now+interval;
   }
   w.visits??={};
   w.visits[story]={sequence:Number(sequence),episode};
   return 200;
  }
  const episode=typeof id==='string'&&/^[012]-\d{1,2}$/.test(id);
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
 const packs={
  "marks-3-v1":{marks:3,pearls:0,stars:25}, "marks-12-v1":{marks:12,pearls:0,stars:80},
  "pearls-35-v1":{marks:0,pearls:35,stars:50}, "pearls-140-v1":{marks:0,pearls:140,stars:160}
 };
 return {packs,create,refresh,claimGift,buy,prices,cap,interval};
})();
export {economyRules as rules};
