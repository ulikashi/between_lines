function showLibraryPage(library) {
 $('#frontispiece').hidden = library;
 $('#library').hidden = !library;
 $('[data-home]').classList.toggle('active', !library);
 window.scrollTo(0, 0);
}
function openHome() {
 document.querySelectorAll('[data-view]').forEach(button => button.classList.remove('active'));
 showLibraryPage(false);
 renderFeature();
}
function featuredStory() {
 return stories.find(story => story.id !== 2 && state.runs[story.id]) || stories[0];
}
function renderFeature() {
 const story = featuredStory();
 ReaderViews.feature($('#frontispiece'), story, state.runs[story.id], imageUrl(story), () => $('[data-view="all"]').click());
}
function showReaderProfile(status) {
 const user = window.Telegram?.WebApp?.initDataUnsafe?.user;
 const story = featuredStory();
 const run = state.runs[story.id];
 info('');
 const box = $('#info-content');
 ReaderViews.profile(box, user, state, story, () => {
   $('#info').close();
   if (run) play(story.id);
   else { openHome(); $('.feature-action').click(); }
 });
 box.append(status || 'Прогресс сохраняется в этом браузере.');
}
$('[data-home]').onclick = openHome;
$('.logo').onclick = event => { event.preventDefault(); openHome(); };
$('#profile').onclick = () => showReaderProfile();

// Keep taps and keyboard activation native. Capture only horizontal drags.
function enableTabScrubbing(bar) {
 const tabs = Array.from(bar.querySelectorAll('.nav'));
 let gesture = null;
 let suppressClick = false;
 function position(x) {
   const first = tabs[0].getBoundingClientRect();
   return Math.max(0, Math.min(tabs.length - 1, (x - first.left) / first.width - 0.5));
 }
 function reset() {
   gesture = null;
   bar.classList.remove('scrubbing');
   bar.style.removeProperty('--scrub-offset');
 }
 bar.addEventListener('pointerdown', event => {
   if (!event.isPrimary || event.button !== 0) return;
   suppressClick = false;
   gesture = {id:event.pointerId, x:event.clientX, dragging:false};
 });
 bar.addEventListener('pointermove', event => {
   if (event.pointerId !== gesture?.id) return;
   if (!gesture.dragging) {
     if (Math.abs(event.clientX - gesture.x) < 4) return;
     gesture.dragging = true;
     bar.setPointerCapture(event.pointerId);
     bar.classList.add('scrubbing');
   }
   bar.style.setProperty('--scrub-offset', position(event.clientX) * 100 + '%');
 });
 bar.addEventListener('pointerup', event => {
   if (event.pointerId !== gesture?.id) return;
   const dragging = gesture.dragging;
   reset();
   if (dragging) {
     suppressClick = true;
     tabs[Math.round(position(event.clientX))].click();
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
     if (type === 'lostpointercapture' && event.target !== bar) return;
     if (event.pointerId === gesture?.id) reset();
   });
 }
}
enableTabScrubbing($('.library-tabs'));
