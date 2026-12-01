const availablePlay=play;
play=function(id){if(id===2)return;reader.classList.toggle('summer-story',id===1);readingMenu.classList.toggle('summer-menu',id===1);availablePlay(id)};
stories[1].description='Ты приехала к морю, чтобы снова услышать себя. Но на чужой премьере узнаёшь собственную историю.';
const preview = document.createElement('dialog');
preview.id = 'story-preview';
preview.setAttribute('aria-labelledby', 'preview-title');
document.body.append(preview);
document.addEventListener('click', event => {
 const trigger = event.target.closest('[data-preview]');
 if (!trigger) return;
 const story = stories[Number(trigger.dataset.preview)];
 const available = story.id !== 2;
 preview.innerHTML = `<button class="preview-close" aria-label="Закрыть">×</button><div class="preview-heading"><img src="${imageUrl(story)}" width="1024" height="1536" alt=""><div><p class="preview-genre">${story.tags.join(' · ')}</p><h2 id="preview-title">${story.title}</h2><p class="preview-status">${story.id===1 ? summerEpisodes.length+' серий' : available ? '3 серии' : 'В разработке'}</p><p class="preview-description">${story.description}</p>${available ? '<button class="primary preview-start"></button>' : ''}</div></div>`;
 preview.querySelector('.preview-close').onclick = () => preview.close();
 if (available) {
  const start = preview.querySelector('.preview-start');
  start.textContent = state.runs[story.id] ? 'Продолжить чтение' : 'Начать читать';
  if(!state.runs[story.id])start.insertAdjacentHTML('beforeend',' · 1 '+currencyIcon('bookmark'));
  start.onclick = () => { preview.close(); play(story.id); };
 }
 preview.showModal();
});
const finale=document.createElement('dialog');finale.id='summer-finale';finale.setAttribute('aria-labelledby','finale-title');document.body.append(finale);
const cityCaseNotes = {
 'Вторичный приезд':'Рут помнит, что я отпустила Джеймса. Я помню, как впервые встретила его сегодня на вокзале.',
 'Дежурный экземпляр':'Стейшн-роуд, квартира шесть. Адрес проступил на листке, когда Джеймс поднёс лампу.',
 'Комната на Стейшн-роуд':'На обороте детского списка — схема пристани. Ключ все эти годы был у меня.',
 'Под сходнями':'На дереве пять черт. Рут вернулась за Томом и слышала его сразу с двух сторон двери.',
 'Проба голоса':'На обороте детской фотографии Эдит написано: «В первый раз после возвращения».',
 'Последний по списку':'Том спит за стеной. Кто дал девочке в жёлтом наш номер телефона?'
};
function cityFinale(run, episode, baseline, actions){
 const entries=[['truth','Наблюдательность'],['trust','Доверие к людям'],['boundary','Решительность']];
 const rows=entries.map(([key,label])=>{
  const total=run[key]||0, gain=total-(baseline[key]||0);
  return `<tr><th scope="row">${label}</th><td>${total}</td><td>+${gain}</td></tr>`;
 }).join('');
 const last=episode.end-1, choice=stories[0].scenes[last][2][run.decisions?.[last]];
 return `<article class="city-record"><div class="city-mast"><span>Пока город спит</span><span>Октябрь 1958</span></div>
 <section class="city-page"><p class="city-dateline">Уиткомб / Серия ${(run.episode||0)+1} завершена</p>
 <h2 id="finale-title">${episode.title}</h2><p class="city-entry">${cityCaseNotes[episode.title]||''}</p>
 ${choice?`<p class="city-decision"><small>Твой последний выбор</small>${choice[0]}</p>`:''}
 <table><caption>Характер героини</caption><thead><tr><td></td><th scope="col">Всего</th><th scope="col">За серию</th></tr></thead><tbody>${rows}</tbody></table>
 <div class="city-actions">${actions}</div></section></article>`;
}
function showSummerFinale(){const r=state.runs[active],ep=currentSummerEpisode(),baseline=r.episodeBaseline||{};const actions=`${(r.episode||0)<activeEpisodes().length-1?'<button id="episode-next">Следующая серия</button>':''}<button id="episode-replay">Пройти серию заново</button><button id="episode-home">На главный экран</button>`;finale.innerHTML=active===0?cityFinale(r,ep,baseline,actions):`<div class="finale-postcard"><div class="finale-view"><div class="finale-caption"><p>${stories[active].title}</p><span>${active===1?'Лето, которое останется с тобой':'Уиткомб'}</span></div></div><section class="finale-letter"><div class="finale-lemon" aria-hidden="true"></div><p class="finale-kicker">Серия ${(r.episode||0)+1} завершена</p><h2 id="finale-title">${ep.title}</h2><div class="finale-stats" aria-label="Характер героини">${[['trust','Мягкость'],['truth','Честность'],['boundary','Опора на себя']].map(([key,label])=>`<div class="finale-stat"><img class="stat-icon" src="assets/ornaments/stat-${key}.svg" alt=""><span class="stat-label">${label}</span><span class="stat-value" aria-label="Всего ${r[key]||0}">${r[key]||0}</span><span class="stat-gain" aria-label="За серию плюс ${(r[key]||0)-(baseline[key]||0)}">(+${(r[key]||0)-(baseline[key]||0)})</span></div>`).join('')}</div><div class="finale-actions">${actions}</div><div class="finale-flourish" aria-hidden="true"></div></section></div>`;finale.classList.toggle('city-finale',active===0);finale.showModal();const next=document.querySelector('#episode-next');if(next){
 next.insertAdjacentHTML('beforeend',' · 1 '+currencyIcon('bookmark'));
 next.onclick=()=>payForReading(active,(r.episode||0)+1,()=>{finale.close();nextSummerEpisode()});
}
const replay=document.querySelector('#episode-replay');
replay.insertAdjacentHTML('beforeend',' · 1 '+currencyIcon('bookmark'));
replay.onclick=()=>payForReading(active,r.episode||0,()=>{finale.close();replaySummerEpisode()});
document.querySelector('#episode-home').onclick=()=>{finale.close();closeReader()};}
const standardAdvance=advanceReading;
advanceReading=function(){if(active!==2&&reader.open&&!readingMenu.open&&state.runs[active].step>=readingEnd()){if(!finale.open)showSummerFinale();return}standardAdvance()};
render();

finale.addEventListener('cancel',event=>{event.preventDefault();finale.close();closeReader()});
reader.addEventListener('close',()=>{if(finale.open)finale.close()});

window.addEventListener('DOMContentLoaded', () => {
 const app = window.Telegram?.WebApp;
 if (!app || app.platform === 'unknown') return;
 app.expand();
 if (app.isVersionAtLeast?.('6.9')) app.setHeaderColor?.('#291519');
 const phone = ['ios', 'android', 'android_x'].includes(app.platform);
 if (phone && app.isVersionAtLeast?.('8.0') && app.requestFullscreen) {
   const syncFullscreen = () => document.documentElement.classList.toggle('telegram-fullscreen', app.isFullscreen);
   app.onEvent('fullscreenChanged', syncFullscreen);
   syncFullscreen();
   if (!app.isFullscreen) app.requestFullscreen();
 }
 document.documentElement.classList.add('telegram-mini');
 const currentDialog = () => [...document.querySelectorAll('dialog[open]')].pop();
 const syncBack = () => currentDialog() ? app.BackButton.show() : app.BackButton.hide();
 app.BackButton.onClick(() => {
   if (finale.open) { finale.close(); closeReader(); }
   else if (readingMenu.open) readingMenu.close();
   else if (reader.open) openReadingMenu();
   else currentDialog()?.close();
 });
 new MutationObserver(syncBack).observe(document.body, {subtree:true, attributes:true, attributeFilter:['open']});
 syncBack();
 app.ready();
});
