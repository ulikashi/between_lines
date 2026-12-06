import { useState, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { flushSync } from 'react-dom'

interface Story {
  id: number
  title: string
  tags: string[]
  place: string
  description: string
}
interface Progress {
  episode?: number
  step: number
  beat?: number
}
interface LibraryState {
  saved: number[]
  runs: Partial<Record<number, Progress>>
}
interface Edition {season:number, image:string, description:string, titles:string[]}
type SeasonStory = Story & Edition & {current:number, ticket:boolean, finished:boolean, completed:Edition[]}
function Archive({story, edition}: {story:Story, edition:Edition}) {
  return <details className="season-archive"><summary>
    <img src={edition.image} alt="" loading="lazy"/>
    <span>{story.title}<small>Сезон {edition.season} · 10 из 10</small></span>
    <b>✓ Завершён</b></summary>
    <p>{edition.description}</p><ol>{edition.titles.map((title,i)=><li key={i}>{title}</li>)}</ol>
  </details>
}
const roots = new WeakMap<Element, Root>()

function paint(container: Element, view: ReactNode) {
  let root = roots.get(container)
  if (!root) {
    root = createRoot(container)
    roots.set(container, root)
  }
  const current = root
  flushSync(() => current.render(view))
}

export function applicationShell(container: Element) {
  paint(container, <>
    <header>
    <a className="logo" href="#" aria-label="На главную">
    <span className="mark">M</span>между<br/>строк<span className="logo-dot">®</span>
    </a>
    <button id="profile" className="profile" aria-label="Мой читательский профиль">
    </button>
    </header>
    <main>
    <section id="frontispiece" aria-labelledby="feature-title">
    </section>
    <section className="library" id="library" hidden>
    <div className="section-heading">
    <h2 id="section-title">Коллекция историй<span>03</span>
    </h2>
    </div>
    <div className="filter-row">
    <div className="filters">
    <button className="chip selected" data-filter="Все">Все истории</button>
    <button className="chip" data-filter="Романтика">Романтика</button>
    <button className="chip" data-filter="Мистика">Мистика</button>
    <button className="chip" data-filter="Драма">Драма</button>
    <button className="chip" data-filter="Приключения">Приключения</button>
    </div>
    <label className="search">⌕ <input placeholder="Найти историю" aria-label="Найти историю"/>
    </label>
    </div>
    <div id="cards" className="cards">
    </div>
    </section>
    </main>
    <footer>
    <span>между строк © 2026</span>
    <button id="about">О проекте </button>
    </footer>
    <nav className="library-tabs" aria-label="Разделы библиотеки">
    <button className="nav active" data-home=""><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 11 12 3l9 8 M5 10v11h5v-7h4v7h5V10"/></svg>Главная</button>
    <button className="nav" data-view="all"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15"/></svg>Истории</button>
    <button className="nav" data-view="mine"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 4H7a3 3 0 0 0 0 6h13 M18 4v6 M20 13H6a3 3 0 0 0 0 6h14 M18 13v6"/></svg>Мои <span id="mycount">0</span>
    </button>
    <button className="nav" data-view="saved"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8c0 7-10 13-10 13Z"/></svg>Избранное</button>
    </nav>
    <dialog id="reader">
    <div className="reader-top">
    <button id="exit" aria-label="Закрыть историю"> В библиотеку</button>
    <span id="reader-title">
    </span>
    <button id="restart">Начать заново </button>
    </div>
    <div className="progress">
    <div id="bar">
    </div>
    </div>
    <div className="reader-layout">
    <div className="reader-art">
    <img id="scene-image" alt="Атмосфера истории"/>
    <div>
    <span id="chapter-label">
    </span>
    <h2 id="scene-title">
    </h2>
    </div>
    </div>
    <article>
    <div id="stats">
    </div>
    <div id="story-text">
    </div>
    <div id="choices">
    </div>
    <p className="autosave">◦ Прогресс сохраняется автоматически в этом браузере</p>
    </article>
    </div>
    </dialog>
    <dialog id="info">
    <button className="close" aria-label="Закрыть">×</button>
    <div id="info-content">
    </div>
    </dialog>
  </>)
}

function Arrow() {
  return <svg aria-hidden="true" width="18" height="16" viewBox="0 0 18 16" fill="none" stroke="currentColor"><path d="M1 8h15m-6-6 6 6-6 6"/></svg>
}

function GoalRing({count,goal}:{count:number,goal:number}) {
  return <svg className="goal-ring" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="44"/>
    {count>0 && <circle cx="50" cy="50" r="44" pathLength="100" strokeDasharray={Math.min(count/goal,1)*100+' 100'} />}
  </svg>
}

function GoalEditor({goal,save}:{goal:number,save:(value:number)=>void}) {
  const [editing,edit]=useState(false)
  const [draft,setDraft]=useState(String(goal))
  if (!editing) return <button className="goal-edit" onClick={()=>{setDraft(String(goal));edit(true)}}>Изменить цель</button>
  return <form className="goal-form" onSubmit={event=>{
    event.preventDefault()
    const value=Number(draft)
    if(Number.isSafeInteger(value) && value>0){edit(false);save(value)}
  }}><label>Серий в день <input autoFocus aria-label="Серий в день" type="number" step="1" min="1" max={Number.MAX_SAFE_INTEGER} required inputMode="numeric" value={draft} onChange={e=>setDraft(e.target.value)}/></label>
  <button>Сохранить</button><button type="button" onClick={()=>edit(false)}>Отмена</button></form>
}

export function feature(container: Element, story: Story, run: Progress | undefined, next: number | null, image: string,
  days: {label:string,count:number}[], goal:number, setGoal:(goal:number)=>void,
  openLibrary:()=>void, openBalance:()=>void, openShop:()=>void) {
  const today=days[6].count
  const total=days.reduce((sum,d)=>sum+d.count,0)
  paint(container, <>
    <article className="reading-slip" data-story-theme={['city','riviera','moon'][story.id]} style={{backgroundImage:`linear-gradient(0deg,#170f17 0%,#20151ba6 42%,transparent 87%),url(${image})`}}>
      <div><p className="folio">{run ? 'Твоя закладка' : 'Первая история'}</p>
      <h1 id="feature-title">{story.title}</h1><p>{run ? 'Сезон '+(Math.floor((next ?? run.episode ?? 0)/10)+1)+' · Серия '+((next ?? run.episode ?? 0)%10+1) : story.place}</p>
      <button className="feature-action" data-play={run ? story.id : undefined} data-preview={run ? undefined : story.id}>
        {next !== null ? <>Начать за 1 <Currency kind="bookmark"/></> : run ? 'Продолжить' : 'Об истории'}</button></div>
    </article>
    <section className="reading-week"><div className="daily-summary"><div><h2>Сегодня прочитано</h2>
      <p>{today>=goal ? 'Цель на день достигнута' : 'Завершённые серии'}</p></div>
      <div className="today-goal"><GoalRing count={today} goal={goal}/><div><b>{today}</b><small>из {goal}</small></div></div>
      </div><GoalEditor goal={goal} save={setGoal}/>
      <div className="week-heading">Последние 7 дней <b>Серий: {total}</b></div>
      <div className="week-days">{days.map((day,i)=><div key={i}><span><GoalRing count={day.count} goal={goal}/><b>{day.count}</b></span><small>{day.label}</small></div>)}</div>
    </section>
    <button className="balance-slip" onClick={openBalance}><strong>Баланс <Arrow/></strong>
      <span><Currency kind="bookmark"/><b id="home-marks">—</b><small>Билеты</small></span>
      <span><Currency kind="pearl"/><b id="home-pearls">—</b><small>Жемчужины</small></span></button>
    <button className="home-shop" onClick={openShop}>
      <span><strong>Лавка</strong><small>Наборы билетов и жемчужин за звёзды</small></span><Arrow/></button>
    <div className="collection-link"><div><h2>Коллекция историй</h2><p>Все истории, жанры и поиск.</p></div>
      <button aria-label="Открыть коллекцию историй" onClick={openLibrary}><Arrow/></button></div>
  </>)
}

function Card({story, saved, image}: {story: SeasonStory, saved: boolean, image: string}) {
  return <article className="card">
    <div className="cover"><img src={image} alt="" loading="lazy" />
      <span className="season-tag">Сезон {story.season}</span><button className="card-open" data-preview={story.id} aria-label={'Об истории «'+story.title+'»'} />
      <button className="bookmark" data-save={story.id} aria-label={'Избранное: '+story.title} aria-pressed={saved}>
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"><path d="M12 20S3 14.3 3 8.6C3 3.8 9.3 2.8 12 7c2.7-4.2 9-3.2 9 1.6C21 14.3 12 20 12 20Z"/></svg>
      </button></div>
    <h3><button className="preview-name" data-preview={story.id}>{story.title}</button></h3>
    <div className="story-summary"><p>{story.description}</p><button className="story-details" data-preview={story.id}>
      Открыть историю <Arrow/>
    </button></div>
  </article>
}

export function library(cards: Element, heading: Element, stories: SeasonStory[], state: LibraryState,
  view: 'all'|'saved'|'mine', filter: string, query: string, recover: () => void) {
  const list = stories.filter(s => (view === 'all' || (view === 'saved' ? state.saved.includes(s.id) : state.runs[s.id]))
    && (filter === 'Все' || s.tags.includes(filter)) && s.title.toLowerCase().includes(query))
  const filtered = Boolean(query) || filter !== 'Все'
  const emptyTitle = filtered ? 'Историй не найдено' : view === 'saved' ? 'Пока нет избранных историй' : 'Здесь будут начатые истории'
  const hint = filtered ? 'Попробуй другое название или выбери все жанры.' : view === 'saved'
    ? 'Нажми на сердечко на обложке, чтобы сохранить историю.' : 'Начни читать, и здесь появится твоя закладка.'
  paint(cards, list.length ? <>{list.map(s => <Card key={s.id} story={s} saved={state.saved.includes(s.id)} image={s.image} />)}
    {list.some(s=>s.completed.length>0) && <section className="season-shelf"><h3>Завершённые сезоны</h3>
      {list.map(s=>s.completed.map(e=><Archive key={s.id+'-'+e.season} story={s} edition={e}/>))}</section>}</>
    : <div className="empty" data-empty-shelf={!filtered && view !== 'all' || undefined}><h3>{emptyTitle}</h3><p>{hint}</p>
      <button onClick={recover}>{filtered ? 'Сбросить поиск и жанр' : 'Выбрать историю'}</button></div>)
  paint(heading, <>{view === 'mine' ? 'Мои истории' : view === 'saved' ? 'Избранное' : 'Коллекция историй'}
    <span>{String(list.length).padStart(2,'0')}</span></>)
}

export function preview(dialog: HTMLDialogElement, story: SeasonStory, play: () => void) {
  paint(dialog, <>
    <button className="preview-close" aria-label="Закрыть" onClick={() => dialog.close()}>×</button>
    <div className="preview-heading"><img src={story.image} width="1024" height="1536" alt=""/>
      <div><p className="preview-genre">{story.tags.join(' · ')}</p><h2 id="preview-title">{story.title}</h2>
        <p className="preview-status">Сезон {story.season} · Серия {story.current} из 10{story.titles.length<10 && <> · Доступно {story.titles.length}</>}</p>
        <p className="preview-description">{story.description}</p>
        <button className="primary preview-start" onClick={() => {dialog.close(); play()}}>
          {story.finished ? 'Итоги серии' : !story.ticket ? 'Продолжить чтение' : <>{story.current===1 ? 'Начать сезон' : 'Начать серию'} · 1 <img className="currency-icon" src="assets/ornaments/bookmark.svg" width="24" height="24" alt="Билет"/></>}</button>
      </div></div>
    {story.completed.map(e=><Archive key={e.season} story={story} edition={e}/>)}</>)
  dialog.showModal()
  dialog.scrollTop=0
  dialog.focus({preventScroll:true})
}

export function choices(container: Element, labels: string[]) {
  paint(container, labels.map((label, index) => <button key={index} data-choice={index}>{label}</button>))
}

function Currency({kind}: {kind: 'bookmark'|'pearl'}) {
  return <img className="currency-icon" width="24" height="24" src={'assets/ornaments/'+kind+'.svg'} alt={kind === 'bookmark' ? 'Билет' : 'Жемчужина'}/>
}

interface Look {
  title: string
  name: string
  image: string
  browsing: boolean
  single: boolean
  price: number
  owned: boolean
}
export function fitting(dialog: HTMLDialogElement, look: Look, turn: (delta: number) => void, wear: () => void) {
  paint(dialog, <section data-browsing={look.browsing}><button type="button" id="close-wardrobe" aria-label="Закрыть гардероб" hidden={!look.browsing} onClick={() => dialog.close()}>×</button>
    <h2 id="fitting-title">{look.title}</h2><div className="fitting-mirror">
      <button type="button" data-turn="-1" aria-label="Предыдущий наряд" disabled={look.single} onClick={() => turn(-1)}>‹</button>
      <img id="fitting-figure" draggable={false} src={look.image} alt={look.name+' в полный рост'}/>
      <button type="button" data-turn="1" aria-label="Следующий наряд" disabled={look.single} onClick={() => turn(1)}>›</button>
    </div><div className="fitting-details" aria-live="polite"><h3 id="look-name">{look.name}</h3>
      {!look.browsing && <p id="look-terms">{!look.price ? 'Бесплатно' : look.owned ? 'Открыто' : <>{look.price}<Currency kind="pearl"/></>}</p>}
      {!look.browsing && <p className="purchase-note" style={{visibility: look.price && !look.owned ? "visible" : "hidden"}}>После покупки наряд навсегда останется в гардеробе.</p>}</div>
    <button id="wear-look" onClick={wear}>Надеть</button></section>)
}

interface TelegramUser {first_name?: string, photo_url?: string}
function Portrait({name, url}: {name: string, url?: string}) {
  const [loaded, setLoaded] = useState(false)
  return <span className="portrait">
    {!loaded && Array.from(name)[0]}
    {url?.startsWith('https://') && <img alt="" hidden={!loaded} referrerPolicy="no-referrer"
      src={url} onLoad={() => setLoaded(true)} onError={() => setLoaded(false)}/>}
  </span>
}
export function profile(container: Element, user: TelegramUser | undefined, state: LibraryState, open: (view: 'mine' | 'saved') => void) {
  const name = user?.first_name || 'Мой профиль'
  paint(container, <div className="reader-profile">
    <div className="identity"><Portrait name={name} url={user?.photo_url}/><h2>{name}</h2></div>
    <div className="account-grid">
      <button onClick={() => open('mine')}><strong>{Object.keys(state.runs).length}</strong>Мои истории</button>
      <button onClick={() => open('saved')}><strong>{state.saved.length}</strong>В избранном</button>
    </div>
    <div className="account-line"><b>Подписка Premium</b><span>Не подключена</span></div>
  </div>)
}

interface Pack {marks?: number, pearls?: number, stars: number}
interface Wallet {streak?: number, marks: number, pearls: number, unlimited?: boolean, packs?: Record<string, Pack>}
function WalletView({shop, available, giftToday, nextGift, wallet, next, message, missing, purchase}: {
  shop:boolean, available:boolean, giftToday: boolean, nextGift:number, wallet: Wallet | null, next: string, message: string, missing?: 'bookmark'|'pearl', purchase: (sku: string) => Promise<void>
}) {
  const [accepted, setAccepted] = useState(false)
  const [busy, setBusy] = useState(false)
  const packs = Object.entries(wallet?.packs ?? {})
  const [selected, select]=useState('')
  const pack=wallet?.packs?.[selected]
  if(shop) return <section className="shop-catalog"><h2>Лавка</h2>{message && <p role="status">{message}</p>}
    {pack ? <><h3>{pack.marks ? 'Билеты' : 'Жемчужины'} · {pack.marks || pack.pearls}</h3>
      <p>Стоимость в звёздах: {pack.stars}</p>
      <label className="purchase-terms"><input type="checkbox" checked={accepted} onChange={e=>setAccepted(e.target.checked)}/> Принимаю условия покупки. Набор зачисляется на этот аккаунт после оплаты. Поддержка и возвраты — /paysupport в боте.</label>
      <button className="pack" disabled={!accepted || busy} onClick={async()=>{setBusy(true);try{await purchase(selected)}finally{setBusy(false)}}}>Перейти к оплате</button>
      <button className="story-details" disabled={busy} onClick={()=>{select('');setAccepted(false)}}>Выбрать другой набор</button></> :
      <>{packs.map(([sku,p])=>{
        const kind=p.marks?'marks':'pearls'
        const base=packs.map(([,item])=>item).filter(item=>item[kind]).sort((a,b)=>a[kind]!-b[kind]!)[0]
        const equivalent=base.stars * p[kind]! / base[kind]!
        const discount=Math.round(100*(1-p.stars/equivalent))
        return <button className={"pack offer "+kind} key={sku} disabled={!available} onClick={()=>select(sku)}>
        <Currency kind={p.marks?'bookmark':'pearl'}/><span><strong>{p.marks || p.pearls}</strong> {p.marks ? (new Intl.PluralRules('ru').select(p.marks)==='few'?'билета':'билетов') : 'жемчужин'}
        {discount>0 && <small className="pack-saving">−{discount}%</small>}</span><b>{discount>0 && <del aria-label={"Цена в малых наборах: "+equivalent+" звёзд"}>{equivalent}</del>}{p.stars} звёзд</b></button>})}
      {!available && <p>Для покупки открой лавку в Telegram. <a href="https://t.me/BetweenLinesApp">Открыть бота</a></p>}</>}</section>
  return <><h2 className="wallet-title">Баланс</h2><div className="account-grid wallet-grid">
    <div><Currency kind="bookmark"/><strong>{wallet?.unlimited ? '∞' : wallet?.marks ?? '—'}</strong><b>Билеты</b><small>Для новых серий</small></div>
    <div><Currency kind="pearl"/><strong>{wallet?.unlimited ? '∞' : wallet?.pearls ?? '—'}</strong><b>Жемчужины</b><small>Для гардероба</small></div></div>
    {message && <p role="status">{message}{missing && <Currency kind={missing}/>}</p>}
    <div className="account-line"><b>Билет каждые 4 часа</b><span>{next}</span></div>
    {wallet && <div className="account-line login-streak">
      <b>Дней подряд · {wallet.streak ?? 0}</b>
      <span>{giftToday ? 'Завтра' : 'За вход'} · {nextGift} жемчужин и 1 билет</span>
      <small>Каждую неделю от 5 до 11 жемчужин. После пропуска начинаешь с 5.</small>
    </div>}
    </>
}
export function wallet(container: Element, props: Parameters<typeof WalletView>[0]) {
  paint(container, <WalletView {...props}/>)
}
export function clear(container: Element) {
  roots.get(container)?.unmount()
  roots.delete(container)
}

export function readerStage(container: Element) {
  paint(container, <>
    <button id="vn-menu-toggle" aria-label="Меню истории" aria-haspopup="dialog">
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M5 8h14M5 16h14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
    </button>
    <div className="vn-stage" tabIndex={0} aria-label="История. Нажмите для следующей реплики">
    <div className="vn-background" aria-hidden="true">
    </div>
    <div className="vn-vignette" aria-hidden="true">
    </div>
    <div id="vn-character" role="img" hidden>
    </div>
    <section className="vn-dialogue" aria-label="Текст истории">
    <div className="vn-speaker" hidden>
    <span id="vn-name">
    </span>
    </div>
    <div className="vn-dialogue-content">
    <div id="vn-live" aria-live="polite" aria-atomic="true">
    <p id="story-text">
    </p>
    </div>
    <div id="choices">
    </div>
    </div>
    </section>
    </div>
  </>)
}

export function readingMenu(container: Element) {
  paint(container, <>
    <header className="reading-cover">
    <span id="menu-story">
    </span>
    <h2 id="menu-episode">
    </h2>
    </header>
 <div className="reading-controls">
  <h3>Настройки чтения</h3>
  <label className="reading-option">
    <span>Звуки истории</span>
    <input type="range" id="reading-sound" min="0" max="100" aria-label="Звуки истории"/>
    </label>
  <label className="reading-option">
    <span>Музыка</span>
    <input type="range" id="reading-music" min="0" max="100" aria-label="Музыка"/>
    </label>
  <label className="reading-option">Крупный шрифт <input type="checkbox" id="reading-large" role="switch"/>
    </label>
  <button id="vn-resume" autoFocus>Продолжить чтение</button>
  <div className="reading-links">
    <button id="vn-home">На главный экран</button>
    <button id="vn-reset">Начать заново</button>
    </div>
 </div>
  </>)
}

export function nameForm(container: Element) {
  paint(container, <>
    <form id="name-form">
    <button type="button" className="name-close" aria-label="Закрыть">×</button>
    <p className="eyebrow">ВАША ИСТОРИЯ</p>
    <h2 id="name-title">Как вас зовут?</h2>
    <p id="name-context">
    </p>
    <label htmlFor="hero-name">Имя героини</label>
    <input id="hero-name" name="hero-name" maxLength={32} autoComplete="given-name" placeholder="Ваше имя"/>
    <p className="name-hint" id="name-hint">
    </p>
    <button className="name-start" type="submit">Начать историю</button>
    </form>
  </>)
}

type Stat = 'truth' | 'trust' | 'boundary'
interface EpisodeResult {
  traits: { key: Stat, label: string, icon: string }[]
  city: boolean
  story: string
  title: string
  number: number
  season: number
  note: string
  decision?: string
  totals: Partial<Record<Stat, number>>
  baseline: Partial<Record<Stat, number>>
  next?: () => void
  replay: () => void
  home: () => void
}
export function finale(container: Element, result: EpisodeResult) {
  const {city, title, number, note, decision, totals, baseline} = result
  const actions = <>
    {result.next && <button id="episode-next" onClick={result.next}>{number===10 ? <>Открыть сезон {result.season+1}</> : <>Следующая серия · 1 <Currency kind="bookmark"/></>}</button>}
    <button id="episode-replay" onClick={result.replay}>Пройти серию заново · 1 <Currency kind="bookmark"/></button>
    <button id="episode-home" onClick={result.home}>На главный экран</button></>
  const rows = result.traits.map(trait => {
    const total = totals[trait.key] ?? 0
    return {...trait, total, gain: total - (baseline[trait.key] ?? 0)}
  })
  paint(container, <div className="finale-postcard"><section className="finale-letter">
      <p className="finale-kicker">{number===10 ? <>Сезон {result.season} завершён</> : <>Сезон {result.season} · Серия {number} завершена</>}</p><h2 id="finale-title">{title}</h2>
      <div className="finale-stats" aria-label="Характер героини">{rows.map(s=><div key={s.key} className="finale-stat">
        <img className="stat-icon" src={'assets/traits/'+s.icon+'.svg'} alt=""/><span className="stat-label">{s.label}</span>
        <span className="stat-value" aria-label={'Всего '+s.total}>{s.total}</span>
        <span className="stat-gain" aria-label={'За серию плюс '+s.gain}>(+{s.gain})</span></div>)}</div>
      <div className="finale-actions">{actions}</div><div className="finale-flourish" aria-hidden="true"/></section></div>)
}
