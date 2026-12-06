type LibraryView = 'all' | 'mine' | 'saved'
type Trait = 'truth' | 'boundary' | 'trust'
interface ReadingProgress extends Record<Trait, number> {
  readSequence?: number
  episode?: number
  step: number
  beat?: number
  scroll?: number
}
interface ReaderStory {
  id: number
  title: string
  tags: string[]
  place: string
  description: string
  scenes: [string, string, [string,Trait][]][]
}
declare function readingEnd(): number
interface SavedLibrary {
  lastStory?: number
  goal?: number
  finishes?: Record<string,string>
  saved: number[]
  runs: Record<number, ReadingProgress>
}
interface Window { Telegram?: { WebApp?: { initDataUnsafe?: { user?: {id?: number} } } } }
declare const stories: ReaderStory[]
declare const ReaderViews: typeof import('./views')
declare const cityConsequences: Record<number, unknown>
declare const readingMenu: HTMLDialogElement
declare function consequencesFor(id: number): unknown[]
declare function payForReading(story: number, episode: number, enter: (sequence: number) => void): void
declare function renderFeature(): void
declare function renderReadingScene(): void
declare function showLibraryPage(library: boolean): void
declare function chooseSummer(choice: number): void
declare function currencyIcon(kind: string): string

declare function selectChoice(index: number): void
declare function episodesFor(id:number): {start:number,end:number,title:string}[]
declare function nextUnreadEpisode(id:number): number|null
