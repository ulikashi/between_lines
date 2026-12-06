ReaderViews.applicationShell(document.getElementById('app')!)
const tgReaderId = window.Telegram?.WebApp?.initDataUnsafe?.user?.id
const storageKey = Number.isSafeInteger(tgReaderId) ? 'between-lines-tg-'+tgReaderId : 'between-lines-episodes-v2'
function readLibrary(): SavedLibrary {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (value && Array.isArray(value.saved) && value.runs && typeof value.runs === 'object') return value
  } catch {}
  return {saved: [], runs: {}}
}
let state = readLibrary()
let view: LibraryView = 'all'
let filter = 'Все'
let query = ''
let active = 0

function $<T extends HTMLElement = HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector)
  return element!
}
const imageUrl = (story: Pick<ReaderStory, 'id'>) => ['assets/city.png','assets/summer.png','assets/moon.png'][story.id]
// Storage, purchases and scores keep their original zero-based episode IDs.
function seasonStory(story: ReaderStory) {
  const id = story.id, run = state.runs[id], episodes = episodesFor(id)
  const next = nextUnreadEpisode(id)
  const index = next ?? run?.episode ?? 0
  const season = Math.floor(index / 10) + 1
  const covers = [imageUrl(story), ['assets/city-season-2.png','assets/summer-season-2.png'][id]]
  const descriptions = [story.description, [
    'В Уиткомбе возвращаются люди, которых город успел забыть. Вы с Рут ищете следы своего детства над рыбной лавкой. Почему в чужом окне сушатся чулки твоей куклы?',
    'Теперь твои рассказы читают вслух по воскресеньям. Из Турина приходит предложение издать книгу, Лука собирается уехать, а Карло снова оказывается рядом. Кого ты впустишь в свою новую жизнь?'
  ][id]]
  const edition = (n:number) => ({
    season:n, image:covers[n-1] || imageUrl(story), description:descriptions[n-1] || story.description,
    titles:episodes.slice((n-1)*10,n*10).map(e=>e.title)
  })
  return {...story,...edition(season), current:index%10+1, ticket:!run || next!==null,
    finished:!!run && next===null && run.step>=episodes[index].end,
    completed:Array.from({length:season-1},(_,i)=>edition(season-1-i))}
}
function save() {
  try { localStorage.setItem(storageKey,JSON.stringify(state)) } catch {}
  $('#mycount').textContent = String(Object.keys(state.runs).length)
}
function render() {
  renderFeature()
  ReaderViews.library($('#cards'), $('#section-title'), stories.map(seasonStory), state, view, filter, query, recoverLibrary)
  save()
}
const readerDialog = $<HTMLDialogElement>('#reader')
function newRun(readSequence: number): ReadingProgress {
  return {readSequence,step:0,trust:0,truth:0,boundary:0}
}
function play(id: number, readSequence = 0) {
  active = id
  state.lastStory = id
  state.runs[id] ??= newRun(readSequence)
  save()
  showScene()
  if (!readerDialog.open) readerDialog.showModal()
  document.body.style.overflow = 'hidden'
  requestAnimationFrame(() => { readerDialog.scrollTop = state.runs[id].scroll ?? 0 })
}
function recordFinishedEpisode() {
  const run = state.runs[active]
  if (run.step !== readingEnd()) return
  const key = active + '/' + (run.episode ?? 0)
  state.finishes ??= {}
  state.finishes[key] ??= localDay(new Date())
}
function localDay(date: Date) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-')
}
function showScene() { renderReadingScene() }
function closeReader() {
  readerDialog.close()
  document.body.style.overflow = ''
  render()
}
function choose(index: number) {
  const run = state.runs[active]
  if (consequencesFor(active)[run.step]) {
    chooseSummer(index)
    return
  }
  const choice = stories[active].scenes[run.step][2][index]
  run[choice[1]]++
  run.step++
  recordFinishedEpisode()
  run.beat = run.scroll = 0
  save()
  showScene()
}
document.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return
  const button = event.target.closest<HTMLElement>('[data-play],[data-save],[data-choice],[data-replay],[data-library]')
  if (!button) return
  const data = button.dataset
  if (data.play !== undefined) play(Number(data.play))
  if (data.save !== undefined) {
    const id = Number(data.save)
    state.saved = state.saved.includes(id) ? state.saved.filter(x => x !== id) : [...state.saved,id]
    render()
  }
  if (data.choice !== undefined) selectChoice(Number(data.choice))
  if (data.replay !== undefined) restart()
  if (data.library !== undefined) closeReader()
})
document.querySelectorAll<HTMLElement>('[data-view]').forEach(button => button.onclick = () => {
  showLibraryPage(true)
  view = button.dataset.view as LibraryView
  document.querySelectorAll('.nav').forEach(nav => nav.classList.toggle('active', nav === button))
  render()
})
document.querySelectorAll<HTMLElement>('[data-filter]').forEach(button => button.onclick = () => {
  filter = button.dataset.filter ?? 'Все'
  document.querySelectorAll('.chip').forEach(chip => chip.classList.toggle('selected',chip === button))
  render()
})
const searchInput = $<HTMLInputElement>('.search input')
searchInput.oninput = () => { query = searchInput.value.toLowerCase().trim(); render() }
function recoverLibrary() {
  if (query || filter !== 'Все') {
    searchInput.value = ''
    query = ''
    $('[data-filter="Все"]').click()
    searchInput.focus()
  } else {
    const catalog = $('[data-view="all"]')
    catalog.click()
    catalog.focus()
  }
}
function restart() {
  payForReading(active,0,sequence => {
    state.runs[active] = newRun(sequence)
    save()
    showScene()
    if (readingMenu.open) readingMenu.close()
  })
}
$('#restart').onclick = restart
$('#exit').onclick = closeReader
readerDialog.addEventListener('close', () => { document.body.style.overflow = ''; render() })
function info(html: string) {
  const box = $('#info-content')
  ReaderViews.clear(box)
  box.innerHTML = html
  $<HTMLDialogElement>('#info').showModal()
}
$('#about').onclick=()=>info('<div class="eyebrow">МЕЖДУ СТРОК</div><h2>Твоя версия важна.</h2><p>Первые серии трёх оригинальных интерактивных историй о близости, честности и личных границах. Все персонажи — взрослые.</p><p>Выборы формируют характер героини и отношения. Новая серия стоит 1 '+currencyIcon('bookmark')+'. Повторное прохождение тоже стоит 1 '+currencyIcon('bookmark')+'. Продолжить с сохранённого места можно бесплатно.</p>');$('#info .close').onclick=()=>$<HTMLDialogElement>('#info').close();

let scrollSaveTimer: number;$('#reader').addEventListener('scroll',()=>{clearTimeout(scrollSaveTimer);scrollSaveTimer=window.setTimeout(()=>{if(readerDialog.open&&state.runs[active]){state.runs[active].scroll=$('#reader').scrollTop;save()}},200)});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
