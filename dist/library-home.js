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
 const run = state.runs[story.id];
 $('#frontispiece').innerHTML = `<article class="feature"><img class="feature-art" src="${imageUrl(story)}" alt=""><div class="feature-copy"><p class="folio">${run ? 'Твоя закладка · Серия '+((run.episode||0)+1) : 'История для первого знакомства'}</p><p class="feature-place">${story.place}</p><h1 id="feature-title">${story.title}</h1><p>${story.description}</p><button class="feature-action" ${run ? 'data-play' : 'data-preview'}="${story.id}">${run ? 'Продолжить чтение' : 'Заглянуть в историю'} →</button></div></article><div class="collection-link"><div><h2>Коллекция историй</h2><p>Выбирай реплики и решай, кому доверится героиня.</p></div><button aria-label="Открыть коллекцию историй">→</button></div>`;
 $('.collection-link button').onclick = () => $('[data-view="all"]').click();
}
function showReaderProfile(status) {
 const user = window.Telegram?.WebApp?.initDataUnsafe?.user;
 const story = featuredStory();
 const run = state.runs[story.id];
 info(`<div class="folio">Читательский профиль</div><div class="identity"><span class="portrait"></span><h2></h2></div><div class="account-grid"><div><strong>${Object.keys(state.runs).length}</strong>Начато историй</div><div><strong>${state.saved.length}</strong>В избранном</div></div><div class="account-line"><b>Подписка Premium</b><span>Не подключена</span></div><div class="account-line"><b>${run ? 'Твоя закладка' : 'Первая история'}</b><button class="profile-story"></button></div>`);
 const box = $('#info-content');
 const name = user?.first_name || 'Мой профиль';
 box.querySelector('h2').textContent = name;
 const portrait = box.querySelector('.portrait');
 portrait.textContent = Array.from(name)[0];
 if (user?.photo_url?.startsWith('https://')) {
  const avatar = new Image();
  avatar.alt = ''; avatar.referrerPolicy = 'no-referrer';
  avatar.onload = () => portrait.replaceChildren(avatar);
  avatar.src = user.photo_url;
 }
 const link = box.querySelector('.profile-story');
 link.textContent = story.title + (run ? ' · Серия '+((run.episode||0)+1) : '') + ' →';
 link.onclick = () => { $('#info').close(); if(run) play(story.id); else previewStoryFromProfile(); };
 function previewStoryFromProfile(){ openHome(); $('.feature-action').click(); }
 box.append(status || 'Прогресс сохраняется в этом браузере.');
}
$('[data-home]').onclick = openHome;
$('.logo').onclick = event => { event.preventDefault(); openHome(); };
$('#profile').onclick = () => showReaderProfile();
