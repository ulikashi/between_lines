import assert from 'node:assert/strict';
import {rules} from '../worker/rules.mjs';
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
assert.deepEqual([w.marks,w.next,w.pearls],[3,0,18]);
assert.equal(rules.buy(w,'silk',now,false),200);
assert.equal(rules.buy(w,'silk',now,false),200);
assert.equal(w.pearls,3);
assert.equal(rules.buy(w,'coral',now,false),402);
assert.equal(rules.buy(w,'coral',now,true),200);
assert.equal(w.pearls,3);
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
const buyer=101;
const env={ENABLE_STARS:'true',WEBHOOK_SECRET:'test',BOT_TOKEN:'test',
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
