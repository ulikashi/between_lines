import assert from 'node:assert/strict';
import {rules,createRules} from '../worker/rules.mjs';
import {ReaderProfile} from '../worker/index.mjs';
const now=Date.UTC(2026,10,30,12);
const w=rules.create({runs:{1:{episode:1,outfits:{6:1}}}},now);
assert.deepEqual([w.marks,w.pearls],[3,15]);
assert(w.owned.includes('1-0')&&w.owned.includes('1-1')&&w.owned.includes('rose'));
for(const id of ['0-0','1-2','1-3'])assert.equal(rules.buy(w,id,now,false),200);
assert.equal(rules.buy(w,'1-4',now,false),402);
assert.equal(rules.buy(w,'1-3',now,false),200);
rules.refresh(w,now+4*3600000);
assert.equal(w.marks,1);
rules.refresh(w,now+86400000);
rules.refresh(w,now+86400000);
assert(rules.claimGift(w,now+86400000));
assert.equal(rules.claimGift(w,now+86400000),false);
assert.deepEqual([w.marks,w.next,w.pearls],[4,0,20]);
assert.equal(rules.buy(w,'silk',now,false),200);
assert.equal(rules.buy(w,'silk',now,false),200);
assert.equal(w.pearls,5);
assert.equal(rules.buy(w,'coral',now,false),402);
assert.equal(rules.buy(w,'coral',now,true),200);
assert.equal(w.pearls,5);
const daily=rules.create(null,now);
const start=Date.UTC(2026,11,31,20,59);
for(const [i,reward] of [5,6,7,8,9,10,11,5].entries()){
 const at=i?start+60000+(i-1)*86400000:start;
 const before=daily.pearls;
 assert(rules.claimGift(daily,at));
 assert(!rules.claimGift(daily,at));
 assert.deepEqual([daily.streak,daily.pearls-before,daily.marks],[i+1,reward,4+i]);
}
assert(rules.claimGift(daily,start+9*86400000));
assert.deepEqual([daily.streak,daily.pearls],[1,15+56+5+5]);
const data=new Map(),tx={get:k=>data.get(k),put:(k,v)=>data.set(k,v)};
const profile=new ReaderProfile({storage:{transaction:fn=>fn(tx)}});
const payment={telegram_payment_charge_id:'test',total_amount:1,pack:{marks:2,pearls:5}};
for(let i=0;i<2;i++)await profile.fetch(new Request('https://profile/credit',{method:'POST',body:JSON.stringify(payment)}));
assert.deepEqual([data.get('wallet').marks,data.get('wallet').pearls,data.get('stars')],[5,20,1]);
console.log('Economy checks passed');
for(let i=0;i<2;i++)await profile.fetch(new Request('https://profile/refund',{method:'POST',body:JSON.stringify(payment)}));
assert.deepEqual([data.get('wallet').marks,data.get('wallet').pearls,data.get('stars')],[3,15,0]);
import worker from '../worker/index.mjs';
import {packs,packFor} from '../worker/economy.mjs';
const replies=[];
import {DatabaseSync} from 'node:sqlite';
import {Analytics} from '../worker/analytics.mjs';
const db=new DatabaseSync(':memory:');
const analytics=new Analytics({storage:{sql:{exec(query,...args){
 const rows=db.prepare(query).all(...args);
 return {one:()=>rows[0],toArray:()=>rows};
}}}},{READERS:{idFromName:String}});
const analyticsStub={fetch:(url,opts)=>analytics.fetch(new Request(url,opts))};
const buyer=101;
const env={ENABLE_STARS:'true',WEBHOOK_SECRET:'test',BOT_TOKEN:'test',
 ANALYTICS:{idFromName:String,get:()=>analyticsStub},
 READERS:{idFromName:String,get:id=>{assert.equal(id,String(buyer));return {fetch:(url,options)=>profile.fetch(new Request(url,options))}}}};
const webhook=update=>worker.fetch(new Request('https://test/telegram/update',{
 method:'POST',headers:{'X-Telegram-Bot-Api-Secret-Token':'test'},body:JSON.stringify(update)
}),env);
const originalFetch=globalThis.fetch;
globalThis.fetch=async(url,opts)=>{replies.push(JSON.parse(opts.body));return Response.json({ok:true,result:true})};
try{
 for(const [sku,pack] of Object.entries(packs)){
  const invoice_payload='shop:'+buyer+':'+sku;
  assert.equal(packFor(invoice_payload,buyer+1),null);
  const q={id:'checkout',from:{id:buyer},currency:'XTR',total_amount:pack.stars,invoice_payload};
  await webhook({pre_checkout_query:q});assert.equal(replies.at(-1).ok,true);
  await webhook({pre_checkout_query:{...q,total_amount:1}});assert.equal(replies.at(-1).ok,false);
  const before={...data.get('wallet')};
  const paid={currency:'XTR',total_amount:pack.stars,invoice_payload,telegram_payment_charge_id:'test-'+sku};
  const message={from:q.from,chat:{id:buyer,type:'private'},successful_payment:paid};
  for(let i=0;i<2;i++)await webhook({message});
  assert.equal(data.get('wallet').marks,before.marks+pack.marks);
  assert.equal(data.get('wallet').pearls,before.pearls+pack.pearls);
 }
}finally{globalThis.fetch=originalFetch}
console.log('Stars checkout and delivery checks passed');
const oldWallet=rules.create({runs:{1:{episode:2}}},now);
for(const [item,status,marks] of [
 ['read-1-2-1',200,2],['read-1-2-1',200,2],
 ['read-1-0-2',200,1],['read-1-1-3',200,0],
 ['read-1-0-2',409,0],['read-1-1-4',402,0]
]){
 assert.equal(rules.buy(oldWallet,item,now,false),status);
 assert.equal(oldWallet.marks,marks);
}

const summary=async()=>await (await analyticsStub.fetch('https://metrics/summary')).json();
assert.equal((await summary()).gross,315);
assert.equal((await summary()).buyers,1);
for(let i=0;i<2;i++)await analyticsStub.fetch('https://metrics/visit',{method:'POST',body:JSON.stringify({id:buyer})});
assert.equal((await summary()).active,1);
for(let i=0;i<2;i++)await webhook({message:{chat:{id:buyer},refunded_payment:{
 currency:'XTR',invoice_payload:'shop:101:marks-3-v1',total_amount:25,telegram_payment_charge_id:'test-marks-3-v1'
}}});
assert.equal((await summary()).refunds,25);
assert.equal((await worker.fetch(new Request('https://test/api/admin'),env)).status,401);

const scene={id:'scene:city:test',story:0,step:2,choice:1,kind:'unique',cost:80};
for(const changes of [{cost:81},{cost:49},{kind:'line',cost:5},{kind:'dialogue',cost:11}]){
 assert.throws(()=>createRules([{...scene,...changes}]));
}
const premium=createRules([scene]);
const purse=premium.create(null,now);
assert.equal(premium.sceneAt(0,2,0),undefined);
assert.equal(premium.sceneAt(0,2,1),scene.id);
assert.equal(premium.buy(purse,scene.id,now,false),402);
purse.pearls=95;
for(const seq of [1,2]){
 for(const item of ['read-0-0-'+seq,scene.id,'citytweed'])
  assert.equal(premium.buy(purse,item,now,false),200);
 assert.equal(purse.pearls,0);
}
assert.equal(purse.marks,1);
assert.equal(premium.buy(purse,'scene:fake',now,false),400);
console.log('Premium scene and outfit replay checks passed');
