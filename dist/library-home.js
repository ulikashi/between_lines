function showLibraryPage(library) {
 $('#frontispiece').hidden = library;
 $('#library').hidden = !library;
 $('[data-home]').classList.toggle('active', !library);
 window.scrollTo({top:0,behavior:'instant'});
 const main = $('#app > main');
 if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
   main.animate([{opacity:0,translate:'0 4px'}, {opacity:1,translate:'0 0'}],
     {duration:380,easing:'cubic-bezier(.22,.61,.36,1)'});
 }
}
function openHome() {
 document.querySelectorAll('[data-view]').forEach(button => button.classList.remove('active'));
 showLibraryPage(false);
 renderFeature();
}
function featuredStory() {
 return stories.find(story => story.id === state.lastStory && state.runs[story.id]) || stories.find(story => state.runs[story.id]) || stories[0];
}
function renderFeature() {
 const story = featuredStory();
 const totals = Object.values(state.finishes || {});
 const days = Array.from({length:7}, (_, index) => {
   const date = new Date();
   date.setDate(date.getDate()-6+index);
   return {label:date.toLocaleDateString('ru',{weekday:'short'}), count:totals.filter(day=>day===localDay(date)).length};
 });
 ReaderViews.feature($('#frontispiece'), story, state.runs[story.id], nextUnreadEpisode(story.id), seasonStory(story).season>1 ? seasonStory(story).image : 'assets/backgrounds/'+['city','summer','moon'][story.id]+'-01-hd.jpg', days, state.goal || 1,
   goal => {state.goal=goal;save();renderFeature()}, () => $('[data-view="all"]').click(),
   () => walletButton.click(), () => openShop());
 if(document.querySelector('.wallet-button') && balance) updateBalance();
}
function showReaderProfile(status) {
 const user = window.Telegram?.WebApp?.initDataUnsafe?.user;
 info('');
 const box = $('#info-content');
 ReaderViews.profile(box, user, state, view => {
   $('#info').close();
   $('.search input').value = query = '';
   filter = 'Все';
   document.querySelectorAll('[data-filter]').forEach(chip => chip.classList.toggle('selected',chip.dataset.filter === filter));
   const tab = $('.nav[data-view="'+view+'"]');
   tab.click();
   tab.focus({preventScroll:true});
 });
 if (status) box.append(status);
}
$('[data-home]').onclick = openHome;
$('.logo').onclick = event => { event.preventDefault(); openHome(); };
$('#profile').onclick = () => showReaderProfile();

// Capture on the pressed tab so a stationary touch keeps its native click.
function enableTabScrubbing(bar) {
 const tabs = Array.from(bar.querySelectorAll('.nav'));
 const lens = document.createElement('div');
 lens.className = 'tab-lens';
 lens.setAttribute('aria-hidden', 'true');
 bar.append(lens);
 let motionTimer;
 function showDragMotion() {
   lens.classList.add('in-motion');
   clearTimeout(motionTimer);
   motionTimer = setTimeout(() => lens.classList.remove('in-motion'), 80);
 }
 lens.addEventListener('transitionrun', event => {
   if (event.propertyName === 'transform') lens.classList.add('settling');
 });
 for (const type of ['transitionend','transitioncancel']) {
   lens.addEventListener(type, event => {
     if (event.propertyName === 'transform') lens.classList.remove('settling');
   });
 }
 let gesture = null;
 let suppressClick = false;
 function dragPosition(x) {
   const offset = (x - gesture.x) / gesture.width;
   return Math.max(0, Math.min(tabs.length - 1, gesture.start + offset));
 }
 function reset() {
   gesture = null;
   clearTimeout(motionTimer);
   lens.classList.remove('in-motion');
   bar.classList.remove('scrubbing');
   bar.style.removeProperty('--scrub-offset');
 }
 bar.addEventListener('pointerdown', event => {
   if (!event.isPrimary || event.button !== 0) return;
   suppressClick = false;
   const tab = event.target.closest('.nav');
   if (!tab) return;
   const width = tab.getBoundingClientRect().width;
   const transform = getComputedStyle(lens).transform;
   const start = transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m41 / width;
   gesture = {id:event.pointerId, x:event.clientX, width, start, dragging:false};
   tab.setPointerCapture(event.pointerId);
 });
 bar.addEventListener('pointermove', event => {
   if (event.pointerId !== gesture?.id) return;
   if (!gesture.dragging) {
     if (Math.abs(event.clientX - gesture.x) < 3) return;
     gesture.dragging = true;
     bar.classList.add('scrubbing');
   }
   const offset = dragPosition(event.clientX) * 100 + '%';
   if (offset !== bar.style.getPropertyValue('--scrub-offset')) {
     bar.style.setProperty('--scrub-offset', offset);
     showDragMotion();
   }
 });
 bar.addEventListener('pointerup', event => {
   if (event.pointerId !== gesture?.id) return;
   const dragging = gesture.dragging || Math.abs(event.clientX - gesture.x) >= 3;
   const destination = Math.round(dragPosition(event.clientX));
   reset();
   if (dragging) {
     suppressClick = true;
     tabs[destination].click();
   }
 });
 bar.addEventListener('click', event => {
   if (suppressClick && event.isTrusted && event.detail) {
     event.preventDefault();
     event.stopImmediatePropagation();
     suppressClick = false;
   }
 }, true);
 for (const type of ['pointercancel','lostpointercapture']) {
   bar.addEventListener(type, event => {
     if (event.pointerId === gesture?.id) reset();
   });
 }
}
enableTabScrubbing($('.library-tabs'));
