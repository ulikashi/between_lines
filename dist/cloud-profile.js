// The Worker verifies initData and selects the account server-side.
window.addEventListener('DOMContentLoaded',async()=>{
 const tg=window.Telegram?.WebApp;
 if(!tg?.initData || location.hostname.endsWith('github.io'))return;
 let version=0,last='',busy=false,ready=false;
 const headers={'X-Telegram-Init-Data':tg.initData,'Content-Type':'application/json'};
 const label=document.createElement('small');
 label.setAttribute('role','status');
 function status(text){label.textContent=text}
 const button=document.querySelector('#profile');
 button.style.display='block';
 const photoUrl = tg.initDataUnsafe.user?.photo_url;
 if (typeof photoUrl === 'string' && photoUrl.startsWith('https://')) {
  const avatar = new Image();
  avatar.alt = '';
  avatar.referrerPolicy = 'no-referrer';
  avatar.onload = () => button.replaceChildren(avatar);
  avatar.src = photoUrl;
 }
 button.onclick=()=>showReaderProfile(label);
 async function sync(){
  if(!ready||busy||JSON.stringify(state)===last)return;
  busy=true;
  try{
   const snapshot=JSON.stringify(state);
   localStorage.setItem(pendingKey,JSON.stringify({version,state:JSON.parse(snapshot)}));
   const r=await fetch('/api/profile',{method:'PUT',headers,body:JSON.stringify({version,state:JSON.parse(snapshot)})});
   if(r.status===409){ready=false;status('Прогресс изменён на другом устройстве. Открой приложение заново.');return}
   if(!r.ok)throw Error();
   version=(await r.json()).version;last=snapshot;localStorage.removeItem(pendingKey);status('Прогресс сохранён');
  }catch{status('Ожидаем подключения')}finally{busy=false}
 }
 const pendingKey=storageKey+'-pending';
 const prev=save;
 save=function(){prev();if(ready && JSON.stringify(state)!==last)localStorage.setItem(pendingKey,JSON.stringify({version,state}));void sync()};
 try{
  document.querySelector('main').inert=true;
  const r=await fetch('/api/profile',{headers,cache:'no-store'});if(!r.ok)throw Error();
  const p=await r.json();version=p.version;
  if(p.admin)button.onclick=()=>{
   showReaderProfile(label);
   const open=document.createElement('button');
   open.className='feature-action';open.textContent='Статистика приложения →';
   $('#info-content').append(open);
   open.onclick=()=>showAdminStats(headers);
  };
  const pending=JSON.parse(localStorage.getItem(pendingKey)||'null');
  if(pending?.version===version)state=pending.state;
  else if(p.state)state=p.state;
  state.summerOwnedLooks??=['linen'];state.names??={};
  last=p.state?JSON.stringify(p.state):'';ready=true;render();status('');
 }catch{status('Не удалось загрузить прогресс. Открой приложение заново.')}
 finally{document.querySelector('main').inert=false}
 setInterval(sync,3000);
});

async function showAdminStats(headers){
 const box=$('#info-content');
 box.innerHTML='<div class="folio">Управление приложением</div><h2>Статистика</h2><section aria-live="polite">Загрузка…</section><button class="feature-action">Обновить</button>';
 const section=box.querySelector('section'), refresh=box.querySelector('button');
 refresh.onclick=()=>showAdminStats(headers);
 refresh.disabled=true;
 try{
  const response=await fetch('/api/admin',{headers,cache:'no-store'});
  if(!response.ok)throw Error();
  const s=await response.json();
  section.replaceChildren();
  function heading(title){const el=document.createElement('h3');el.textContent=title;section.append(el)}
  function row(title,value){
   const el=document.createElement('div'), label=document.createElement('span'), number=document.createElement('b');
   el.className='account-line';label.textContent=title;number.textContent=value.toLocaleString('ru-RU');el.append(label,number);section.append(el);
  }
  heading('Читатели');
  row('Всего аккаунтов',s.total);row('Первый визит за 7 дней',s.newWeek);
  row('Активные · визит за 7 дней',s.active);row('Без визитов от 7 до 30 дней',s.cooling);row('Уснувшие · более 30 дней',s.sleeping);
  if(s.unknownActivity)row('Дата визита неизвестна',s.unknownActivity);
  heading('Платежи в Telegram Stars');
  row('Платили хотя бы раз',s.buyers);row('Получено, ★',s.gross);row('Возвращено, ★',s.refunds);
  row('Всего после возвратов, ★',s.gross-s.refunds);row('Из них добровольная поддержка, ★',s.donations);
  row('Покупатели Premium',0);
  const note=document.createElement('p');
  note.textContent='Продажи Premium ещё не открыты. Всего учтены сохранённые профили и пользователи, запустившие бота с начала учёта. Активность определяется по запуску бота, открытию приложения и сохранению прогресса. Первый визит — первое зафиксированное посещение. Платежи учитываются с запуска статистики. Обновлено '+new Date(s.now).toLocaleString('ru-RU')+'.';
  section.append(note);
 }catch{section.textContent='Не удалось загрузить статистику. Попробуйте обновить.'}
 finally{refresh.disabled=false}
}
