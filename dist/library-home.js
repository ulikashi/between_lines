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
