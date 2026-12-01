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
  return r.ok;
 }
 const local=()=>{
  const now=Date.now();
  const w=JSON.parse(localStorage.getItem(walletKey)||'null')||economyRules.create(state,now);
  economyRules.refresh(w,now);
  const status=item?economyRules.buy(w,item,now,false):200;
  if(status===409)throw Error('stale');
  const ok=status===200;
  localStorage.setItem(walletKey,JSON.stringify(w));balance=w;updateBalance();return ok;
 };
 return navigator.locks? navigator.locks.request(walletKey,local):local();
}
function updateBalance(){
 const w=balance;
 walletButton.innerHTML=(w.unlimited?'∞':w.marks)+currencyIcon('bookmark')+'　'+(w.unlimited?'∞':w.pearls)+currencyIcon('pearl');
}
function priceTag(id,cost){return balance?.owned.includes(id)?'Открыто':cost}
async function spend(item,then){
 if(walletBusy)return;
 walletBusy=true;
 try{
  if(await walletRequest(item))then();
  else showWallet('Недостаточно '+(item.includes('-')?currencyIcon('bookmark'):currencyIcon('pearl')));
 }catch{showWallet('Не удалось проверить баланс. Попробуй ещё раз.')}
 finally{walletBusy=false}
}
function showWallet(message=''){
 const w=balance;
 const minutes=w?.next?Math.max(0,Math.ceil((w.next-Date.now()-serverOffset)/60000)):0;
 const amount = key => w?.unlimited ? '∞' : w?.[key] ?? '—';
 const next = minutes && !w?.unlimited ? 'Следующий через '+Math.floor(minutes/60)+' ч '+minutes%60+' мин' : 'До 3 билетов в запасе';
 info(`<div class="folio">Кошелёк читателя</div><h2>Баланс</h2><div class="account-grid wallet-grid"><div>${currencyIcon('bookmark')}<strong>${amount('marks')}</strong><b>Билеты</b><small>Для новых серий</small></div><div>${currencyIcon('pearl')}<strong>${amount('pearls')}</strong><b>Жемчужины</b><small>Для особых выборов</small></div></div>${message ? '<p role="status">'+message+'</p>' : ''}<div class="account-line"><b>Билет каждые 4 часа</b><span>${next}</span></div><div class="account-line"><b>Подарок за вход</b><span>+3 жемчужины в новый день</span></div>`);
 const box=$('#info-content');
 let consent;
 if(Object.keys(w?.packs||{}).length){
  const terms=document.createElement('label');
  consent=document.createElement('input');
  consent.type='checkbox';
  terms.append(consent,' Принимаю условия покупки: выбранное количество зачисляется на этот аккаунт после оплаты. Помощь и возвраты — /paysupport в боте.');
  box.insertAdjacentHTML('beforeend','<h3>Пополнить баланс</h3>');
  terms.className='purchase-terms';
  box.append(terms);
 }
 for(const [sku,p] of Object.entries(w?.packs||{})){
  const button=document.createElement('button');
  button.className='pack';
  button.innerHTML=(p.marks?p.marks+currencyIcon('bookmark'):p.pearls+currencyIcon('pearl'))+'<b>'+p.stars+' ★</b>';
  button.disabled=!consent.checked;
  consent.addEventListener('change',()=>button.disabled=!consent.checked);
  button.onclick=async()=>{
   button.disabled=true;
   try{
    const r=await fetch('/api/stars',{method:'POST',headers:{'X-Telegram-Init-Data':shopTelegram,'Content-Type':'application/json'},body:JSON.stringify({sku})});
    if(!r.ok)throw Error();
    window.Telegram.WebApp.openInvoice((await r.json()).url,async status=>{try{await walletRequest();showWallet(status==='paid'?'Оплата прошла. Зачисление может занять несколько секунд.':status==='pending'?'Telegram обрабатывает оплату.':'')}catch{showWallet('Проверь баланс после подключения.')}});
   }catch{showWallet('Не удалось открыть счёт.')}finally{button.disabled=false}
  };
  box.append(button);
 }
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
