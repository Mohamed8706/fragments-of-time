'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { aboutFrame, archiveHeading, featuredPhotography, featuredProject, hero, moments, pageTitles, photoGroups, photography, profile, projectPath, projects, type Frame, type Project, type Work } from './content'

const shell = 'mx-auto w-full max-w-[1520px] px-5 sm:px-9 lg:px-13'
const section = 'py-16 sm:py-22'
const label = 'text-sm font-medium uppercase tracking-[.17em]'
const display = 'font-editorial font-medium leading-[.91] tracking-[-.045em]'
const linkStyle = 'inline-flex min-h-11 items-center gap-3 border-b border-rule text-sm text-paper transition-colors hover:border-accent hover:text-accent'
const iconButton = 'inline-flex size-11 shrink-0 items-center justify-center border border-rule bg-ink text-paper transition-colors hover:border-accent hover:text-accent'
const nav = [
  ['Fragments', '/'], [pageTitles.photography, '/photography'], [pageTitles.movingImages, '/moving-images'], [pageTitles.films, '/film-projects'], [pageTitles.about, '/about'],
]

type IconName = 'frame' | 'arrow' | 'diagonal' | 'down' | 'up' | 'left' | 'right' | 'close' | 'menu' | 'play' | 'expand'
const paths: Record<IconName, string> = {
  frame: 'M9 4H4v5m11-5h5v5m0 6v5h-5m-6 0H4v-5m8-5v4m-2-2h4',
  arrow: 'M3 12h17m-6-6 6 6-6 6', diagonal: 'M6 18 18 6M8 6h10v10',
  down: 'M12 4v16m-6-6 6 6 6-6', up: 'M12 20V4m-6 6 6-6 6 6',
  left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7',
  close: 'm6 6 12 12M18 6 6 18', menu: 'M4 8h16M4 16h16',
  play: 'm9 5 11 7-11 7Z', expand: 'M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6',
}

function Icon({ name, className = 'size-4' }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

function Wordmark() {
  return <a href="/" className="inline-flex min-h-11 items-center gap-3 text-paper" aria-label={`${profile.name} — Home`}>
    <Icon name="frame" className="size-7 text-accent" />
    <span className="text-sm font-semibold uppercase tracking-[.19em]">{profile.name}</span>
  </a>
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  return <header id="top" className="relative z-10" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); button.current?.focus() }
  }}>
    <div className={`${shell} flex h-18 items-center justify-between gap-5 lg:h-21`}>
      <Wordmark />
      <button ref={button} type="button" className={`${iconButton} md:hidden`} aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
      <nav id="main-nav" aria-label="Main navigation" className={`${open ? 'flex' : 'hidden'} absolute top-full right-0 left-0 flex-col border-b border-rule bg-ink px-5 pb-4 md:static md:flex md:flex-row md:items-center md:gap-5 md:border-none md:bg-transparent md:p-0 lg:gap-8`}>
        {nav.map(([text, href]) => {
          const current = path === href || (href !== '/' && path.startsWith(`${href}/`))
          return <a key={href} href={href} aria-current={current ? (path === href ? 'page' : 'location') : undefined} className={`relative flex min-h-11 items-center text-sm transition-colors hover:text-paper ${current ? 'text-paper after:absolute after:bottom-1 after:left-0 after:h-px after:w-4 after:bg-accent' : 'text-muted'}`}>{text}</a>
        })}
      </nav>
      <span className="hidden items-center gap-2 text-xs uppercase tracking-[.17em] text-accent xl:flex"><span className="size-1.5 rounded-full bg-accent" /> A Visual Diary</span>
    </div>
  </header>
}

function FrameImage({ frame, className = '', priority = false, full = false }: { frame: Frame; className?: string; priority?: boolean; full?: boolean }) {
  const image = useRef<HTMLImageElement>(null)
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    setFailed(false)
    setLoaded(false)
    if (image.current?.complete && image.current.naturalWidth > 0) setLoaded(true)
  }, [frame.src])
  if (failed) return <div role="img" aria-label={`${frame.alt} (image unavailable)`} className={`${className} grid place-items-center bg-panel px-3 text-center text-sm text-muted`}><span>Image unavailable</span></div>
  return <img
    ref={image}
    src={frame.src}
    alt={frame.alt} className={className} loading={priority || full ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}
    decoding="async" data-loading={loaded ? undefined : 'true'}
    style={{ aspectRatio: `${frame.width}/${frame.height}` }}
    onLoad={() => setLoaded(true)}
    onError={() => setFailed(true)}
  />
}

function Footer() {
  return <footer className={`${shell} pb-8`}>
    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-rule pt-6">
      <Wordmark />
      <div className="flex flex-wrap items-center gap-x-6">
        <a className="flex min-h-11 items-center text-sm text-muted hover:text-paper" href={profile.email ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}` : '/about#contact'} target={profile.email ? '_blank' : undefined} rel={profile.email ? 'noopener noreferrer' : undefined}>Email</a>
        {([['Instagram', profile.instagram], ['YouTube', profile.youtube]] as const).map(([text, href]) => href && <a key={text} href={href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 text-sm text-muted hover:text-paper">{text}<Icon name="diagonal" /></a>)}
      </div>
      <a className="flex min-h-11 items-center gap-2 text-sm text-paper hover:text-accent" href="#top">Back to top <Icon name="up" /></a>
    </div>
    <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm text-muted">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      {profile.showReferenceNotice && <span>The opening image, About image, and film or video placeholders are reference photographs.</span>}
    </div>
  </footer>
}

function Hero() {
  return <section className={shell} aria-labelledby="hero-title">
    <div className="relative isolate flex min-h-[510px] flex-col justify-center overflow-hidden bg-[#252020] px-7 py-16 sm:min-h-[570px] sm:px-14 sm:py-22 lg:h-[min(67svh,730px)] lg:min-h-[575px] lg:px-[6.1%]">
      <FrameImage frame={hero} priority className="absolute inset-0 -z-30 h-full w-full object-cover object-[60%_54%] saturate-[.74]" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-black/20" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-[#100e11]/85 via-[#171319]/50 to-transparent" />
      {['top-4 left-4 border-t border-l', 'top-4 right-4 border-t border-r', 'bottom-4 left-4 border-b border-l', 'bottom-4 right-4 border-b border-r'].map(corner => <span key={corner} aria-hidden="true" className={`absolute size-4 border-paper/60 sm:size-6 ${corner}`} />)}
      <div className="motion-safe:animate-[appear_.7s_ease-out_both]">
        <p className={`${label} mb-6 flex items-center gap-3 text-accent sm:mb-8`}><span className="h-px w-7 shrink-0 bg-accent" /> Things I happened to notice</p>
        <h1 id="hero-title" className={`${display} max-w-[920px] text-[clamp(3.5rem,7.65vw,7.8rem)] text-balance`}>{profile.name}</h1>
        <p className="mt-7 max-w-[35rem] text-base leading-relaxed text-paper sm:mt-9 sm:leading-8">{profile.introduction}</p>
      </div>
      <span className="absolute right-8 bottom-8 hidden items-center gap-3 bg-ink/85 px-3 py-2 text-xs uppercase tracking-[.15em] text-paper sm:flex"><Icon name="frame" /> {profile.showReferenceNotice ? 'Opening reference' : 'Opening frame'}</span>
    </div>
    <div className="flex items-center justify-between gap-4 border-b border-rule py-2">
      <a href="#selected" className="flex min-h-11 items-center gap-3 text-sm text-paper hover:text-accent"><Icon name="down" className="size-4 text-accent" /> Browse the fragments</a>
    </div>
  </section>
}

function Heading({ index, title, description }: { index: string; title: string; description?: string }) {
  return <div>
    <p className={`${label} mb-4 text-accent`}>{index}</p>
    <h1 className={`${display} text-[clamp(4rem,9vw,8rem)]`}>{title}</h1>
    {description && <p className="mt-6 max-w-xl text-base leading-7 text-muted">{description}</p>}
  </div>
}

type ViewerState = { items: Work[]; index: number; video?: boolean }

function MediaCard({ item, index, onOpen, video = false, preserve = false, selected = false }: { item: Work; index: number; onOpen: () => void; video?: boolean; preserve?: boolean; selected?: boolean }) {
  return <figure>
    <button type="button" onClick={onOpen} aria-label={`${video ? 'Watch' : 'View photograph:'} ${item.title}`} className={`group relative block w-full overflow-hidden bg-panel text-left ${preserve ? '' : selected ? 'aspect-[5/3]' : 'aspect-video'}`}>
      <FrameImage frame={item.frame} className={`block w-full transition-transform duration-700 ease-out group-hover:scale-[1.035] ${preserve ? 'h-auto object-contain' : 'h-full object-cover'}`} />
      {video ? <span className="absolute inset-0 grid place-items-center"><span className="grid size-14 place-items-center rounded-full border border-paper/75 bg-ink/80 transition-colors group-hover:bg-ink"><Icon name="play" className="size-5" /></span></span>
        : <span className="absolute right-3 bottom-3 grid size-9 place-items-center border border-paper/50 bg-ink/85 text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><Icon name="expand" /></span>}
    </button>
    <figcaption className="flex items-start justify-between gap-3 border-b border-rule py-3 sm:py-4">
      <div><h3 className="font-editorial text-[1.85rem] leading-tight">{item.title}</h3>{item.description && <p className="mt-1 text-sm leading-6 text-muted">{item.description}</p>}</div>
      <span className="pt-2 text-xs tracking-widest text-accent">{String(index + 1).padStart(2, '0')}</span>
    </figcaption>
  </figure>
}

function Selected({ show }: { show: (state: ViewerState) => void }) {
  const filters = [pageTitles.photography, pageTitles.movingImages]
  const [filter, setFilter] = useState(pageTitles.photography)
  const stills = featuredPhotography
  const entries = filter === pageTitles.movingImages ? moments : stills
  return <section id="selected" className={`${shell} scroll-mt-3 pt-12 pb-16 sm:pt-14 sm:pb-22`}>
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div><p className={`${label} mb-3 text-accent`}>01 <span className="mx-1 text-muted">/</span> The Archive</p><h2 className={`${display} text-[clamp(3.5rem,6.5vw,6.3rem)]`}>{archiveHeading}</h2></div>
      <a className={linkStyle} href={filter === pageTitles.movingImages ? '/moving-images' : '/photography'}>{filter === pageTitles.movingImages ? 'More moving moments' : 'More still moments'} <Icon name="diagonal" /></a>
    </div>
    <div className="mt-5 flex flex-wrap gap-x-6 border-b border-rule sm:mt-7" aria-label="Filter fragments">
      {filters.map(name => <button type="button" key={name} onClick={() => setFilter(name)} aria-pressed={filter === name} className={`min-h-11 border-b text-sm transition-colors hover:text-paper ${filter === name ? 'border-accent text-paper' : 'border-transparent text-muted'}`}>{name}</button>)}
    </div>
    <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-12">
      {entries.map((item, index) => {
        const video = moments.includes(item)
        const items = video ? moments : stills
        const span = entries.length === 3 ? 'lg:col-span-4' : [0, 3].includes(index) ? 'lg:col-span-7' : 'lg:col-span-5'
        return <div key={item.id} className={span}><MediaCard item={item} index={index} video={video} preserve={!video} selected onOpen={() => show({ items, index: items.indexOf(item), video })} /></div>
      })}
    </div>
  </section>
}

function FilmCard({ project }: { project: Project }) {
  return <article className="grid items-center gap-7 lg:grid-cols-[1.7fr_1fr] lg:gap-13">
    <a className="group relative block aspect-video overflow-hidden bg-panel" href={projectPath(project.slug)} aria-label={`View project: ${project.title}`}>
      <FrameImage frame={project.frame} className="h-full w-full object-cover object-[50%_61%] brightness-80 saturate-[.77] transition-transform duration-700 group-hover:scale-[1.03] blur-sm" />
      <span className="absolute bottom-4 left-4 bg-ink/90 px-3 py-2 text-xs uppercase tracking-widest text-paper">{project.status}</span>
    </a>
    <div>
      <p className={`${label} text-accent`}>{[project.type, project.year].filter(Boolean).join(' / ')}</p>
      <h2 className={`${display} mt-4 text-[clamp(3.4rem,5vw,6rem)]`}>{project.title}</h2>
      <p className="mt-5 max-w-md text-base leading-7 text-muted">{project.description}</p>
      <a className={`${linkStyle} mt-5`} href={projectPath(project.slug)}>Read about the film <Icon name="diagonal" /></a>
    </div>
  </article>
}

function Home({ show }: { show: (state: ViewerState) => void }) {
  return <>
    <Hero />
    <Selected show={show} />
    <section className="border-y border-rule bg-panel"><div className={`${shell} ${section}`}>
      <p className={`${label} mb-7 text-accent`}>02 <span className="mx-1 text-muted">/</span> Notes for a Film</p>
      <FilmCard project={featuredProject} />
    </div></section>
    <section className={`${shell} ${section} grid gap-7 md:grid-cols-[1fr_2fr]`}>
      <div><p className={`${label} mb-4 text-accent`}>03 / A Personal Note</p><h2 className={`${display} text-6xl`}>{pageTitles.about}</h2></div>
      <div><p className="max-w-3xl font-editorial text-[clamp(2rem,4vw,3.8rem)] leading-[1.05] text-paper">I like looking in places where there doesn’t seem to be much to see.</p><a className={`${linkStyle} mt-6`} href="/about">Read the note <Icon name="diagonal" /></a></div>
    </section>
  </>
}

function PhotoGallery({ show }: { show: (state: ViewerState) => void }) {
  const [category, setCategory] = useState('All')
  const visible = category === 'All' ? photography : photography.filter(photo => photo.category === category)
  return <div className={`${shell} ${section} pt-12`}>
    <Heading index="01 / Still Moments" title={archiveHeading} />
    <div className="mt-8 flex flex-wrap gap-x-5 border-b border-rule" role="group" aria-label="Filter photographs by visual relationship">
      {['All', ...photoGroups].map(name => <button type="button" key={name} aria-pressed={name === category} onClick={() => setCategory(name)} className={`min-h-11 border-b text-left text-sm ${name === category ? 'border-accent text-paper' : 'border-transparent text-muted hover:text-paper'}`}>{name}</button>)}
    </div>
    <div className="mt-8 grid items-center gap-x-7 gap-y-9 sm:grid-cols-12 lg:gap-x-10 lg:gap-y-14">
      {visible.map((photo, index) => {
        const neighbor = visible[index % 2 === 0 ? index + 1 : index - 1]
        const span = photo.emphasis ? 'sm:col-span-7' : neighbor?.emphasis ? 'sm:col-span-5' : 'sm:col-span-6'
        const size = photo.frame.height > photo.frame.width ? 'sm:mx-auto sm:w-full sm:max-w-[23rem]' : ''
        return <div key={photo.id} className={`${span} ${size}`}>
          <MediaCard item={photo} index={index} preserve onOpen={() => show({ items: visible, index })} />
        </div>
      })}
    </div>
  </div>
}

function MovingGallery({ show }: { show: (state: ViewerState) => void }) {
  return <div className={`${shell} ${section} pt-12`}>
    <Heading index="02 / Moving Images" title={pageTitles.movingImages} description="Sometimes I leave the camera running a little longer." />
    <div className="mt-8 grid gap-7 sm:grid-cols-2">
      {moments.map((item, index) => <MediaCard key={item.id} item={item} index={index} video onOpen={() => show({ items: moments, index, video: true })} />)}
    </div>
  </div>
}

function Facts({ entries }: { entries: { label: string; value: string }[] }) {
  return <dl className="grid gap-5 border-y border-rule py-6 sm:grid-cols-3">{entries.map(entry => <div key={entry.label}><dt className={`${label} text-accent`}>{entry.label}</dt><dd className="mt-2 text-base leading-7 text-muted">{entry.value}</dd></div>)}</dl>
}

function FilmIndex() {
  return <div className={`${shell} ${section} pt-12`}>
    <Heading index="03 / Films & Notes" title={pageTitles.films} description="A place for films, including the ones I’m still thinking through." />
    {projects.map(project => <div className="mt-10 space-y-8 border-t border-rule pt-8" key={project.slug}><FilmCard project={project} /><Facts entries={project.credits} /></div>)}
  </div>
}

function youtubeId(value = '') {
  const valid = (id: string | null): id is string => Boolean(id && /^[\w-]{11}$/.test(id))
  if (valid(value)) return value
  try {
    const url = new URL(value)
    const parts = url.pathname.split('/').filter(Boolean)
    const id = url.hostname === 'youtu.be' ? parts[0] : /^(www\.|m\.)?(youtube\.com|youtube-nocookie\.com)$/.test(url.hostname) ? url.searchParams.get('v') ?? (['embed', 'shorts', 'live'].includes(parts[0]) ? parts[1] : null) : null
    return id && valid(id) ? id : null
  } catch { return null }
}

function VideoPlayer({ title, url, frame }: { title: string; url: string; frame: Frame }) {
  const [playing, setPlaying] = useState(false)
  const player = useRef<HTMLIFrameElement>(null)
  const id = youtubeId(url)
  useEffect(() => { if (playing) player.current?.focus() }, [playing])
  if (id && playing) return <div className="bg-panel">
    <iframe ref={player} className="aspect-video w-full" title={`${title} — YouTube video`} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
    <a className={`${linkStyle} mx-3`} href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">Watch on YouTube <Icon name="diagonal" /></a>
  </div>
  return <div className="relative aspect-video overflow-hidden bg-panel">
    <FrameImage frame={frame} className="h-full w-full object-cover brightness-50" />
    {id ? <button type="button" className="absolute inset-0 grid w-full place-items-center focus-visible:-outline-offset-4" onClick={() => setPlaying(true)} aria-label={`Play ${title}`}><span className="grid size-15 place-items-center rounded-full border border-paper bg-ink/85"><Icon name="play" className="size-6" /></span></button>
      : <div className="absolute inset-0 grid place-items-center"><p className="border border-rule bg-ink px-4 py-3 text-center text-sm text-paper">Video not yet published</p></div>}
  </div>
}

function Detail({ project, show }: { project: Project; show: (state: ViewerState) => void }) {
  const index = projects.indexOf(project)
  const neighbors = [projects[index - 1], projects[index + 1]]
  const collections = [{ title: profile.showReferenceNotice ? 'Visual References' : 'Production Stills', items: project.stills }, { title: 'Behind the Scenes', items: project.behindTheScenes }]
  return <article className={`${shell} pb-18`}>
    <a className={`${linkStyle} mb-5`} href="/film-projects"><Icon name="left" /> {pageTitles.films}</a>
    <div className="mx-auto mt-12 max-w-5xl space-y-14 sm:space-y-18">
      <Heading index={[project.type, project.year, project.status].filter(Boolean).join(' / ')} title={project.title} description={project.description} />
      <section aria-label="Film player"><VideoPlayer title={project.title} url={project.youtube} frame={project.frame} /></section>
      {collections.map(({ title, items }) => items?.length ? <section key={title}><h2 className={`${display} mb-6 text-5xl`}>{title}</h2>{title === 'Visual References' && <p className="mb-5 text-sm text-muted">These are reference photographs, not stills from the film or photographs of Cairo.</p>}<div className="grid gap-6 sm:grid-cols-2">{items.map((item, i) => <MediaCard key={item.id} item={item} index={i} onOpen={() => show({ items, index: i })} />)}</div></section> : null)}
      <div className="space-y-8">{project.notes.map(note => <section key={note.title} className="grid gap-3 border-t border-rule pt-5 md:grid-cols-[1fr_1.6fr]"><h2 className="font-editorial text-4xl">{note.title}</h2><p className="leading-7 text-muted">{note.body}</p></section>)}</div>
      <section aria-label="Project credits"><Facts entries={project.credits} /></section>
      <nav className="flex flex-wrap justify-between gap-4" aria-label="More film projects">
        {neighbors[0] && <a className={linkStyle} href={projectPath(neighbors[0].slug)}><Icon name="left" /> Previous: {neighbors[0].title}</a>}
        <a className={linkStyle} href="/film-projects">Back to Little Films</a>
        {neighbors[1] && <a className={linkStyle} href={projectPath(neighbors[1].slug)}>Next: {neighbors[1].title} <Icon name="right" /></a>}
      </nav>
    </div>
  </article>
}

function About() {
  // 📌 List what you're currently exploring in your own work.
  const interests = ['What to leave outside the frame', 'How color changes a scene', 'Filming everyday life', 'When to move the camera', 'Listening before recording', 'What happens between cuts']
  const details = [
    { label: 'What I’ve made', value: profile.experience },
    { label: 'What I film with', value: profile.tools },
    { label: 'What I edit with', value: profile.software },
  ].filter(entry => entry.value.trim())
  return <div className={`${shell} ${section} space-y-16 pt-12`}>
    <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr]">
      <Heading index="04 / About" title={pageTitles.about} description={profile.about} />
      <div className="aspect-[4/3] overflow-hidden bg-panel"><FrameImage frame={aboutFrame} className="h-full w-full object-cover saturate-[.7]" /></div>
    </div>
    <section className="grid gap-6 border-t border-rule pt-8 lg:grid-cols-[1fr_1.5fr]">
      <h2 className={`${display} text-6xl`}>Things I’m Still Learning</h2>
      <ol className="grid gap-x-5 sm:grid-cols-2">{interests.map((interest, index) => <li key={interest} className="flex items-center gap-3 border-b border-rule py-4 text-paper"><span className="text-xs tracking-widest text-accent">{String(index + 1).padStart(2, '0')}</span>{interest}</li>)}</ol>
    </section>
    {details.length > 0 && <section aria-label="Experience and tools"><Facts entries={details} /></section>}
    <section id="contact" className="scroll-mt-8">
      <p className={`${label} text-accent`}>Contact</p><h2 className={`${display} mt-3 text-6xl`}>A Note Back</h2>
      {profile.email ? <a className={`${linkStyle} mt-3`} href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`} target="_blank" rel="noopener noreferrer">{profile.email}<Icon name="diagonal" /></a> : <p className="mt-4 text-sm text-muted">No email listed yet.</p>}
    </section>
  </div>
}

function Viewer({ state, close, move }: { state: ViewerState; close: () => void; move: (step: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const xStart = useRef<number | null>(null)
  const item = state.items[state.index]
  const canMove = !state.video && state.items.length > 1
  useEffect(() => {
    const element = dialog.current
    const opener = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    element?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element?.close()
      document.body.style.overflow = previousOverflow
      opener?.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={dialog} aria-labelledby="viewer-title" className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-ink p-0 text-paper"
    onCancel={event => { event.preventDefault(); close() }}
    onKeyDown={event => {
      if (canMove && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
    <div className="mx-auto flex min-h-dvh max-w-[1550px] flex-col px-4 py-4 sm:px-8">
      <div className="flex items-center justify-between border-b border-rule pb-3"><span className={`${label} text-accent`}>{state.video ? pageTitles.movingImages : `${state.index + 1} / ${state.items.length}`}</span><button autoFocus type="button" className={iconButton} aria-label="Close viewer" onClick={close}><Icon name="close" /></button></div>
      <div className="my-auto flex flex-col py-5">
        {state.video ? <div className="mx-auto w-full max-w-[min(1080px,105vh)]"><VideoPlayer title={item.title} url={item.youtube ?? ''} frame={item.frame} /></div>
          : <div className="flex items-center justify-between gap-2 sm:gap-5">
            {canMove && <button type="button" className={`${iconButton} hidden sm:inline-flex`} onClick={() => move(-1)} aria-label="Previous image"><Icon name="left" /></button>}
            <div className="flex min-w-0 flex-1 justify-center overflow-hidden" onTouchStart={event => { xStart.current = event.touches[0].clientX }} onTouchEnd={event => {
              if (xStart.current === null || !canMove) return
              const delta = event.changedTouches[0].clientX - xStart.current
              xStart.current = null
              if (Math.abs(delta) > 55) move(delta > 0 ? -1 : 1)
            }}><FrameImage key={item.id} frame={item.frame} full className="h-[70dvh] max-w-full object-contain" /></div>
            {canMove && <button type="button" className={`${iconButton} hidden sm:inline-flex`} onClick={() => move(1)} aria-label="Next image"><Icon name="right" /></button>}
          </div>}
        <div className="mt-4 flex items-center justify-center gap-3 text-center">
          {canMove && <button type="button" className={`${iconButton} sm:hidden`} onClick={() => move(-1)} aria-label="Previous image"><Icon name="left" /></button>}
          <div aria-live="polite"><h2 id="viewer-title" className="font-editorial text-4xl">{item.title}</h2>{(item.year || item.location) && <p className="mt-1 text-sm text-accent">{[item.location, item.year].filter(Boolean).join(' · ')}</p>}{item.description && <p className="mx-auto mt-1 max-w-lg text-sm leading-6 text-muted">{item.description}</p>}</div>
          {canMove && <button type="button" className={`${iconButton} sm:hidden`} onClick={() => move(1)} aria-label="Next image"><Icon name="right" /></button>}
        </div>
      </div>
    </div>
  </dialog>
}

export default function Portfolio({ path = '/' }: { path?: string }) {
  const [viewer, setViewer] = useState<ViewerState | null>(null)
  const project = projects.find(entry => projectPath(entry.slug) === path)
  let page: ReactNode
  if (path === '/') page = <Home show={setViewer} />
  else if (path === '/photography') page = <PhotoGallery show={setViewer} />
  else if (path === '/moving-images') page = <MovingGallery show={setViewer} />
  else if (path === '/film-projects') page = <FilmIndex />
  else if (path === '/about') page = <About />
  else if (project) page = <Detail project={project} show={setViewer} />
  else page = <div className={`${shell} ${section}`}><Heading index="404 / Archive" title="Frame not found" /><a className={`${linkStyle} mt-5`} href="/">Return home <Icon name="arrow" /></a></div>
  return <>
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-3 focus:z-20 focus:bg-ink focus:p-3">Skip to content</a>
    <Header path={path} />
    <main id="main" tabIndex={-1}>{page}</main>
    <Footer />
    {viewer && <Viewer state={viewer} close={() => setViewer(null)} move={step => setViewer(current => current && { ...current, index: (current.index + step + current.items.length) % current.items.length })} />}
  </>
}
