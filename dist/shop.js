function currencyIcon(kind){
 const alt=kind==='bookmark'?'Билет':'Жемчужина';
 return '<img class="currency-icon" width="24" height="24" src="assets/ornaments/'+kind+'.svg" alt="'+alt+'">';
}
// Signed Telegram sessions use the Durable Object. Browser readers keep a separate wallet.
const shopTelegram=window.Telegram?.WebApp?.initData;
const walletKey=storageKey+'-wallet-v1';
let balance=null, walletBusy=false,serverOffset=0;
const walletButton=document.createElement('button');
walletButton.className='chip wallet-button';
walletButton.innerHTML=currencyIcon('bookmark')+' · '+currencyIcon('pearl');
walletButton.setAttribute('aria-label','Баланс и магазин');
$('#profile').before(walletButton);
async function walletRequest(item){
 if(shopTelegram){
  const r=await fetch('/api/wallet',{method:item?'POST':'GET',headers:{'X-Telegram-Init-Data':shopTelegram,'Content-Type':'application/json'},body:item?JSON.stringify({item}):undefined,cache:'no-store'});
  if(!r.ok&&r.status!==402)throw Error();
  balance=await r.json();
  serverOffset=balance.now-Date.now();
  updateBalance();
  if(balance.gift)showDailyGift();
  return r.ok;
 }
 const local=()=>{
  const now=Date.now();
  const w=JSON.parse(localStorage.getItem(walletKey)||'null')||economyRules.create(state,now);
  economyRules.refresh(w,now);
  const gift=economyRules.claimGift(w,now);
  const status=item?economyRules.buy(w,item,now,false):200;
  if(status===409)throw Error('stale');
  const ok=status===200;
  localStorage.setItem(walletKey,JSON.stringify(w));balance=w;updateBalance();
  if(gift)showDailyGift();
  return ok;
 };
 return navigator.locks? navigator.locks.request(walletKey,local):local();
}
function showDailyGift(){
 const dialog=document.createElement('dialog');
 dialog.className='daily-gift';
 dialog.autofocus=true;
 dialog.setAttribute('aria-labelledby','daily-gift-title');
 dialog.innerHTML='<h2 id="daily-gift-title">Добро пожаловать!</h2><p>Сегодня дарим тебе</p>'
  +'<div class="gift-items"><span>'+currencyIcon('pearl')+(balance.streak?economyRules.giftPearls(balance.streak)+' жемчужин':'3 жемчужины')+'</span><span>'+currencyIcon('bookmark')+'1 билет</span></div>'
  +'<form method="dialog"><button class="story-details">Спасибо</button></form>';
 document.body.append(dialog);
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 dialog.showModal();
 dialog.focus({preventScroll:true});
}
function updateBalance(){
 const w=balance;
 const marks=w.unlimited?'∞':w.marks, pearls=w.unlimited?'∞':w.pearls;
 if($('#home-marks')){ $('#home-marks').textContent=marks; $('#home-pearls').textContent=pearls; }
 walletButton.innerHTML='<span>'+marks+currencyIcon('bookmark')+'</span><span>'+pearls+currencyIcon('pearl')+'</span>';
 walletButton.setAttribute('aria-label','Баланс и магазин. Билеты: '+marks+', жемчужины: '+pearls);
}
function priceTag(id,cost){return balance?.owned.includes(id)?'Открыто':cost}
async function spend(item,then){
 if(walletBusy)return;
 walletBusy=true;
 try{
  if(await walletRequest(item))then();
  else showWallet('Недостаточно ',item.startsWith('read-')?'bookmark':'pearl');
 }catch{showWallet('Не удалось проверить баланс. Попробуй ещё раз.')}
 finally{walletBusy=false}
}
async function openShop(){
 try{await walletRequest();showWallet('',null,true)}catch{showWallet('Не удалось загрузить лавку.',null,true)}
}
function showWallet(message='', missing, shop=false){
 const w=balance;
 const minutes=w?.next?Math.max(0,Math.ceil((w.next-Date.now()-serverOffset)/60000)):0;
 const next = minutes && !w?.unlimited ? 'Следующий через '+Math.floor(minutes/60)+' ч '+minutes%60+' мин' : 'До 3 билетов в запасе';
 info('');
 ReaderViews.wallet($('#info-content'), {shop,available:!!shopTelegram && !!Object.keys(w?.packs || {}).length,wallet:shop && !shopTelegram ? {...w,packs:economyRules.packs} : w, nextGift:economyRules.giftPearls((w?.streak||0)+1), giftToday:!!w?.giftDay && w.giftDay===new Date(Date.now()+serverOffset+3*3600000).toISOString().slice(0,10), next, message, missing, purchase:async sku=>{
   try{
    const r=await fetch('/api/stars',{method:'POST',headers:{'X-Telegram-Init-Data':shopTelegram,'Content-Type':'application/json'},body:JSON.stringify({sku})});
    if(!r.ok)throw Error();
    window.Telegram.WebApp.openInvoice((await r.json()).url,async status=>{try{await walletRequest();showWallet(status==='paid'?'Оплата прошла. Зачисление может занять несколько секунд.':status==='pending'?'Telegram обрабатывает оплату.':'')}catch{showWallet('Проверь баланс после подключения.')}});
   }catch{showWallet('Не удалось открыть счёт.',null,true)}
 }});
}
walletButton.onclick=async()=>{try{await walletRequest();showWallet()}catch{showWallet('Баланс временно недоступен.')}};
const refreshWallet=()=>{if(!document.hidden&&!walletBusy){walletBusy=true;walletRequest().catch(()=>{}).finally(()=>walletBusy=false)}};
document.addEventListener('visibilitychange',refreshWallet);
walletRequest().catch(()=>{});
setInterval(refreshWallet,60000);

function payForReading(story,episode,enter){
 const sequence=(state.runs[story]?.readSequence||0)+1;
 return spend('read-'+story+'-'+episode+'-'+sequence,()=>{
  if(state.runs[story])state.runs[story].readSequence=sequence;
  enter(sequence);
 });
}
for(const selector of ['#vn-reset','#restart']){
 $(selector)?.insertAdjacentHTML('beforeend',' · 1 '+currencyIcon('bookmark'));
}

function choiceLabel(text,story,step,index){
 const id=economyRules.sceneAt(story,step,index);
 if(!id)return text;
 const cost=economyRules.sceneCost(id);
 return text+' · '+priceTag(id,cost+' '+(cost%10===1&&cost!==11?'жемчужина':cost%10>=2&&cost%10<=4&&Math.floor(cost/10)!==1?'жемчужины':'жемчужин'));
}
function selectChoice(index){
 if(walletBusy)return;
 const story=active,run=state.runs[story],step=run.step;
 const id=economyRules.sceneAt(story,step,index);
 if(!id||balance?.owned.includes(id))return choose(index);
 spend(id,()=>{
  if(reader.open&&story===active&&state.runs[story]===run&&run.step===step)choose(index);
 });
}
