export {Analytics} from './analytics.mjs';
function isOwner(env,user){return String(user.id)===env.ADMIN_ID}
function metrics(env,path,data){
 const stats=env.ANALYTICS.get(env.ANALYTICS.idFromName('global'));
 return stats.fetch('https://metrics/'+path,data?{method:'POST',body:JSON.stringify(data)}:{});
}
async function visit(env,id){
 const result=await metrics(env,'visit',{id});
 if(!result.ok)throw Error('Reader statistics unavailable');
}
import {wallet,packs,packFor} from './economy.mjs';
import {rules} from './rules.mjs';
const json = (value,status=200) => Response.json(value,{status,headers:{'Cache-Control':'no-store'}});
const bytes = new TextEncoder();
async function key(secret) {
 return crypto.subtle.importKey('raw',secret,{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);
}
async function authenticate(raw,token) {
 const params = new URLSearchParams(raw);
 const hash = params.get('hash');
 const age = Date.now()/1000 - Number(params.get('auth_date'));
 if (!hash || !/^[0-9a-f]{64}$/.test(hash) || !Number.isFinite(age) || age < -60 || age > 86400) return null;
 params.delete('hash');
 const data = [...params].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>k+'='+v).join('\n');
 const secret = await crypto.subtle.sign('HMAC',await key(bytes.encode('WebAppData')),bytes.encode(token));
 const valid = await crypto.subtle.verify('HMAC',await key(secret),Uint8Array.from(hash.match(/../g),h=>parseInt(h,16)),bytes.encode(data));
 if (!valid) return null;
 const user = JSON.parse(params.get('user') || 'null');
 return Number.isSafeInteger(user?.id) ? user : null;
}
export class ReaderProfile {
 constructor(ctx){this.store=ctx.storage}
 async fetch(request) {
  if(new URL(request.url).pathname==='/wallet'){
   const {item,unlimited}=await request.json();
   return this.store.transaction(async tx=>{
    const now=Date.now(), w=await wallet(tx,now);
    const gift=rules.claimGift(w,now);
    const status=item===undefined?200:rules.buy(w,item,now,unlimited);
    await tx.put('wallet',w);
    return json({...w,unlimited,now,gift},status);
   });
  }
  const path=new URL(request.url).pathname;
  if(path==='/credit'||path==='/refund'){
   const payment=await request.json();
   return this.store.transaction(async tx=>{
    const charge='charge:'+payment.telegram_payment_charge_id;
    const previous=await tx.get(charge);
    if(path==='/refund'){
     if(!previous?.refunded){
      if(previous){
       const w=await wallet(tx,Date.now());
       w.marks-=payment.pack?.marks||0;w.pearls-=payment.pack?.pearls||0;
       if(w.marks<rules.cap&&!w.next)w.next=Date.now()+rules.interval;
       await tx.put('wallet',w);
       await tx.put('stars',(await tx.get('stars')||0)-previous.amount);
      }
      await tx.put(charge,{...previous,refunded:true});
     }
    }else if(!previous){
     await tx.put(charge,{amount:payment.total_amount,at:Date.now()});
     if(payment.pack){
      const w=await wallet(tx,Date.now());
      w.marks+=payment.pack.marks;w.pearls+=payment.pack.pearls;
      if(w.marks>=rules.cap)w.next=0;
      await tx.put('wallet',w);
     }
     await tx.put('stars',(await tx.get('stars')||0)+payment.total_amount);
    }
    return json({ok:true});
   });
  }
  if(request.method==='GET')return json({...await this.store.get('profile')||{version:0,state:null},stars:await this.store.get('stars')||0});
  const body=await request.json();
  return this.store.transaction(async tx=>{
   const old=await tx.get('profile');
   if((old?.version||0)!==body.version)return json({error:'conflict'},409);
   const profile={version:body.version+1,state:body.state};
   await tx.put('profile',profile);
   return json({version:profile.version});
  });
 }
}
async function telegram(env,method,data){
 const r=await fetch('https://api.telegram.org/bot'+env.BOT_TOKEN+'/'+method,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
 const result=await r.json();
 if(!result.ok)throw Error('Telegram '+method+' '+r.status);
 return result.result;
}
const welcome='Добро пожаловать в «Между строк»! На итальянском побережье Веру ждёт квартира с видом на море. И сосед, у которого ключ от той же двери. Открывай библиотеку и выбирай, как начнётся их знакомство.';
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname==='/telegram/setup'&&request.method==='POST'){
  if(!env.WEBHOOK_SECRET||request.headers.get('Authorization')!=='Bearer '+env.WEBHOOK_SECRET)return json({},403);
  const home=url.origin+'/';
  const bot=await telegram(env,'getMe',{});
  await telegram(env,'setChatMenuButton',{menu_button:{type:'web_app',text:'Читать',web_app:{url:home}}});
  await telegram(env,'setMyDescription',{description:welcome});
  await telegram(env,'setWebhook',{url:home+'telegram/update',secret_token:env.WEBHOOK_SECRET,allowed_updates:['message','pre_checkout_query']});
  return json({bot:bot.username,webhook:(await telegram(env,'getWebhookInfo',{})).url});
 }
 if(url.pathname==='/telegram/update'&&request.method==='POST'){
  if(!env.WEBHOOK_SECRET||request.headers.get('X-Telegram-Bot-Api-Secret-Token')!==env.WEBHOOK_SECRET)return json({},403);
  const u=await request.json();
  if(u.pre_checkout_query){
   const q=u.pre_checkout_query;
   const ok=env.ENABLE_STARS==='true'&&q.currency==='XTR'&&packFor(q.invoice_payload,q.from.id)?.stars===q.total_amount;
   await telegram(env,'answerPreCheckoutQuery',{pre_checkout_query_id:q.id,ok,...(ok?{}:{error_message:'Этот счёт сейчас недоступен.'})});
  }
  const m=u.message;
  if(m?.successful_payment||m?.refunded_payment){
   const payment=m.successful_payment||m.refunded_payment;
   const buyer=m.refunded_payment?m.chat.id:m.from.id;
   const pack=packFor(payment.invoice_payload,buyer);
   if(payment.currency==='XTR'&&(pack?.stars===payment.total_amount||(payment.total_amount===25&&payment.invoice_payload==='support:'+buyer))){
    const profile=env.READERS.get(env.READERS.idFromName(String(buyer)));
    const credited=await profile.fetch('https://profile/'+(m.refunded_payment?'refund':'credit'),{method:'POST',body:JSON.stringify({...payment,pack})});
    if(!credited.ok)throw Error('Payment storage unavailable');
    const tracked=await metrics(env,'payment',{charge:payment.telegram_payment_charge_id,buyer,amount:payment.total_amount,kind:pack?'shop':'support',refund:!!m.refunded_payment});
    if(!tracked.ok)throw Error('Payment metrics unavailable');
   }
  }
  const refund=m?.text?.match(/^\/refund (\d+) ([A-Za-z0-9_-]+)$/);
  if(refund&&m.chat.type==='private'&&(env.TESTER_ID?String(m.from.id)===env.TESTER_ID:m.from.username?.toLowerCase()==='ulikashi')){
   await telegram(env,'refundStarPayment',{user_id:Number(refund[1]),telegram_payment_charge_id:refund[2]});
   await telegram(env,'sendMessage',{chat_id:m.chat.id,text:'Возврат выполнен.'});
  }
  if(m?.chat.type==='private'&&/^\/(?:paysupport|support)(?:@\w+)?(?:\s|$)/.test(m.text||'')){
   await telegram(env,'sendMessage',{chat_id:m.chat.id,text:'По вопросам оплаты и возврата напишите @ulikashi. Приложите номер операции из квитанции Telegram и опишите проблему.'});
  }
  if(m?.chat.type==='private'&&/^\/start(?:@\w+)?(?:\s|$)/.test(m.text||'')){await visit(env,m.from.id);await telegram(env,'sendMessage',{chat_id:m.chat.id,text:welcome,reply_markup:{inline_keyboard:[[{text:'Открыть «Между строк»',web_app:{url:url.origin+'/'}}]]}});}
  return json({ok:true});
 }
 if(url.pathname==='/api/stars'&&request.method==='POST'){
  if(env.ENABLE_STARS!=='true')return json({},404);
  const user=await authenticate(request.headers.get('X-Telegram-Init-Data')||'',env.BOT_TOKEN);
  if(!user)return json({},401);
  const {sku}=await request.json();
  if(!Object.hasOwn(packs,sku))return json({},400);
  const p=packs[sku],label=p.marks?'Билеты · '+p.marks:'Жемчужины · '+p.pearls;
  return json({url:await telegram(env,'createInvoiceLink',{title:label,description:'Пополнение в «Между строк». Помощь и возвраты — /paysupport в боте.',payload:'shop:'+user.id+':'+sku,provider_token:'',currency:'XTR',prices:[{label,amount:p.stars}]})});
 }
 if(url.pathname==='/api/wallet'){
  if(!['GET','POST'].includes(request.method))return json({},405);
  const user=await authenticate(request.headers.get('X-Telegram-Init-Data')||'',env.BOT_TOKEN);
  if(!user)return json({},401);
  let item;
  if(request.method==='POST'){
   try{item=(await request.json()).item}catch{return json({},400)}
   if(typeof item!=='string')return json({},400);
  }
  const stub=env.READERS.get(env.READERS.idFromName(String(user.id)));
  const result=await stub.fetch('https://profile/wallet',{method:'POST',body:JSON.stringify({item,unlimited:env.TESTER_ID?String(user.id)===env.TESTER_ID:user.username?.toLowerCase()==='ulikashi'})});
  return json({...await result.json(),packs:env.ENABLE_STARS==='true'?packs:{}},result.status);
 }
 if(url.pathname==='/api/admin'){
  const user=await authenticate(request.headers.get('X-Telegram-Init-Data')||'',env.BOT_TOKEN);
  if(!user||!isOwner(env,user))return json({},user?403:401);
  if(request.method!=='GET')return json({},405);
  const summary=await metrics(env,'summary');
  return json(await summary.json(),summary.status);
 }
 if(url.pathname==='/api/profile'){
  if(!['GET','PUT'].includes(request.method))return json({},405);
  const user=await authenticate(request.headers.get('X-Telegram-Init-Data')||'',env.BOT_TOKEN);
  if(!user)return json({},401);
  const stub=env.READERS.get(env.READERS.idFromName(String(user.id)));
  if(request.method==='GET'){
   const profile=await stub.fetch(request);
   if(!profile.ok)return profile;
   await visit(env,user.id);
   return json({...await profile.json(),admin:isOwner(env,user)});
  }
  const raw=await request.text();if(raw.length>65536)return json({},413);
  let b;try{b=JSON.parse(raw)}catch{return json({},400)}
  if(!Number.isSafeInteger(b?.version)||!Array.isArray(b.state?.saved)||!b.state.runs||typeof b.state.runs!=='object')return json({},400);
  await visit(env,user.id);
  return stub.fetch(new Request(request.url,{method:'PUT',body:raw}));
 }
 return env.ASSETS.fetch(request);
}};
