const availablePlay=play;
play=function(id){document.body.dataset.storyTheme=['city','riviera','moon'][id];reader.classList.toggle('summer-story',id===1);readingMenu.classList.toggle('summer-menu',id===1);availablePlay(id)};
stories[1].description='Ты приехала к морю, чтобы снова услышать себя. Но на чужой премьере узнаёшь собственную историю.';
const preview = document.createElement('dialog');
preview.id = 'story-preview';
preview.autofocus = true;
preview.setAttribute('aria-labelledby', 'preview-title');
document.body.append(preview);
document.addEventListener('click', event => {
 const trigger = event.target.closest('[data-preview]');
 if (!trigger) return;
 openSeason(Number(trigger.dataset.preview));
});
function openSeason(id){
 const story = stories[id];
 preview.dataset.storyTheme=['city','riviera','moon'][story.id];
 ReaderViews.preview(preview, seasonStory(story), () => play(story.id));
}
const finale=document.createElement('dialog');finale.id='summer-finale';finale.setAttribute('aria-labelledby','finale-title');document.body.append(finale);
const cityCaseNotes = {
 'Вторичный приезд':'Рут помнит, что я отпустила Джеймса. Я помню, как впервые встретила его сегодня на вокзале.',
 'Дежурный экземпляр':'Стейшн-роуд, квартира шесть. Адрес проступил на листке, когда Джеймс поднёс лампу.',
 'Комната на Стейшн-роуд':'На обороте детского списка — схема пристани. Ключ все эти годы был у меня.',
 'Под сходнями':'На дереве пять черт. Рут вернулась за Томом и слышала его сразу с двух сторон двери.',
 'Проба голоса':'На обороте детской фотографии Эдит написано: «В первый раз после возвращения».',
 'Последний по списку':'Том спит за стеной. Кто дал девочке в жёлтом наш номер телефона?'
};
function showSummerFinale(){
 const run=state.runs[active], episode=currentSummerEpisode(), index=run.episode || 0;
 recordFinishedEpisode();
 save();
 const last=episode.end-1, city=active===0;
 const paidAction=(target,advance)=>()=>payForReading(active,target,()=>{finale.close();advance()});
 ReaderViews.finale(finale, {
  city, traits:storyTraits[active], story:stories[active].title, title:episode.title, number:index%10+1, season:Math.floor(index/10)+1,
  note:cityCaseNotes[episode.title] || '',
  decision:city ? stories[0].scenes[last][2][run.decisions?.[last]]?.[0] : undefined,
  totals:run, baseline:run.episodeBaseline || {},
  next:index < activeEpisodes().length-1 ? (index%10===9 ? ()=>{finale.close();closeReader();openSeason(active)} : paidAction(index+1,nextSummerEpisode)) : undefined,
  replay:paidAction(index,replaySummerEpisode), home:()=>{finale.close();closeReader();openHome()}
 });
 finale.classList.toggle('city-finale',city);
 finale.classList.toggle('moon-finale',active===2);
 finale.showModal();
 finale.scrollTop=0;
}
const standardAdvance=advanceReading;
advanceReading=function(){if(reader.open&&!readingMenu.open&&state.runs[active].step>=readingEnd()){if(!finale.open)showSummerFinale();return}standardAdvance()};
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
