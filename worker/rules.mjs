// Stable purchase IDs survive edits to story order. Positions are zero-based.
const sceneCatalog = [
 // {id:'scene:city:station',story:0,step:3,choice:1,kind:'dialogue',cost:8},
];
function createRules(catalog){
 const ranges={dialogue:[5,10],secret:[10,15],bond:[15,25],romance:[25,35],
  intimate:[35,50],turningPoint:[40,50],unique:[50,80]};
 const positions=new Map(), scenePrices=new Map();
 for(const {id,story,step,choice,kind,cost} of catalog){
  const key=[story,step,choice].join(':');
  if(!/^scene:[a-z0-9:-]+$/.test(id)||!Object.hasOwn(ranges,kind)||
     !Number.isInteger(cost)||cost<ranges[kind][0]||cost>ranges[kind][1]||
     positions.has(key)||scenePrices.has(id))throw Error('Invalid premium scene: '+id);
  positions.set(key,id);
  scenePrices.set(id,cost);
 }
 const sceneAt=(story,step,choice)=>positions.get([story,step,choice].join(':'));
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
 const giftPearls=streak=>5+(streak-1)%7;
 function claimGift(w,now){
  const today=day(now);
  if(w.day>=today)return false;
  w.streak=w.day===day(now-86400000)?(w.streak||0)+1:1;
  w.day=today;
  w.pearls+=giftPearls(w.streak);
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
  const cost=scenePrices.get(id)??(Object.hasOwn(prices,id)?prices[id]:undefined);
  if(!episode&&cost===undefined)return 400;
  if(w.owned.includes(id))return 200;
  if(!unlimited){
   if(episode){
    if(w.marks<=0)return 402;
    w.marks--;
    if(w.marks<cap&&!w.next)w.next=now+interval;
   }else{
    if(w.pearls<cost)return 402;
    w.pearls-=cost;
   }
  }
  w.owned.push(id);
  return 200;
 }
 const packs={
  "marks-3-v1":{marks:3,pearls:0,stars:25}, "marks-12-v1":{marks:12,pearls:0,stars:80},
  "pearls-35-v1":{marks:0,pearls:35,stars:50}, "pearls-140-v1":{marks:0,pearls:140,stars:160}
 };
 return {sceneAt,sceneCost:id=>scenePrices.get(id),packs,create,refresh,claimGift,giftPearls,buy,prices,cap,interval};
}
const economyRules=createRules(sceneCatalog);
export {economyRules as rules,createRules};
