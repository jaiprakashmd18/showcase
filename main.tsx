import React, { useLayoutEffect, useRef, useState } from "react"
import { createRoot } from "react-dom/client"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, X } from "lucide-react"
import "./styles.css"

const github = "https://github.com/jaiprakashmd18"
const orangeKitchenUrl = "https://orange-kitchen-lemon.vercel.app/"
const smartWallsUrl = "https://smart-walls.vercel.app/"
type Piece = { image: string; title: string; label: string }
type Series = { id: string; name: string; type: string; pieces: Piece[] }
type Current = { series: Series; index: number }
const piece = (file: string, title: string, label: string): Piece => ({ image: "/art/" + file + ".webp", title, label })
const series: Series[] = [
  {
    id: "loveline", name: "Loveline", type: "Brand campaign",
    pieces: [
      piece("loveline-space-for-two", "A little space for two", "Brand launch"),
      piece("loveline-get-home", "Text me when you get home", "Everyday rituals"),
      piece("loveline-moments", "Save the little moments", "Memories"),
      piece("loveline-open-when", "Open when you miss me", "Letters"),
      piece("loveline-fresh-look", "A fresh look for two", "Swipe to pin"),
      piece("loveline-linked-devices", "Your chats. Another screen.", "QR device linking"),
      piece("loveline-doomsday", "Doomsday December", "Seasonal campaign"),
    ],
  },
  {
    id: "smart-walls", name: "Smart Walls", type: "Business card template",
    pieces: [
      piece("smart-walls-architecture", "Architectural illustration", "Business card template"),
      piece("smart-walls-interior", "Interior photography", "Business card template"),
    ],
  },
  {
    id: "identities", name: "Kitchen identities", type: "Branding & packaging",
    pieces: [
      piece("nugzap-label", "NUGZAP Foods", "Groundnut oil packaging"),
      piece("orange-identity", "Orange Kitchen", "Mascot & wordmark"),
      piece("orange-banner", "Orange Kitchen", "Promotional banner"),
      piece("nugzap-identity", "NUGZAP", "Kitchen identity"),
    ],
  },
  {
    id: "zara-datacenter", name: "Zara Datacenter", type: "Brand identity & recruitment",
    pieces: [
      piece("zdc-interns-required", "Interns Required", "Recruitment poster"),
      piece("zdc-brand-identity", "Zara Datacenter", "Brand identity"),
      piece("zdc-internship", "Open for Internship", "Social announcement"),
      piece("webistzu-logo", "Webistzu", "Logo design"),
    ],
  },
  {
    id: "campaigns", name: "Campaign design", type: "Digital & print",
    pieces: [
      piece("global-poster", "GlobalChat", "Launch poster"),
      piece("global-story", "GlobalChat", "Instagram story"),
      piece("software-flyer", "Software services", "Print flyer"),
    ],
  },
  {
    id: "stationery", name: "Wedding stationery", type: "Print",
    pieces: [
      piece("invitation-cover", "The invitation", "Monogram cover"),
      piece("invitation-details", "The celebration", "Ceremony details"),
      piece("invitation-illustration", "The couple", "Illustrated closing card"),
    ],
  },
]

function SwipeGallery({ collection, onOpen }: {
  collection: Series
  onOpen: (collection: Series, index: number, button: HTMLButtonElement) => void
}) {
  const track = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const length = collection.pieces.length

  function go(index: number) {
    const scroller = track.current
    if (!scroller || index < 0 || index >= length) return
    setActive(index)
    const slide = scroller.children[index] as HTMLElement
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    scroller.scrollTo({ left: slide.offsetLeft, behavior: reduced ? "instant" : "smooth" })
  }

  function sync() {
    const scroller = track.current
    if (!scroller) return
    const x = scroller.scrollLeft
    if (x >= scroller.scrollWidth - scroller.clientWidth - 2 && x > 0) {
      setActive(length - 1)
      return
    }
    let closest = 0
    let distance = Infinity
    for (let i = 0; i < length; i++) {
      const next = Math.abs((scroller.children[i] as HTMLElement).offsetLeft - x)
      if (next < distance) { closest = i; distance = next }
    }
    setActive(closest)
  }

  return <div className="swipe-gallery">
    <ol ref={track} className="swipe-track" aria-label={collection.name + " artwork. Use the arrow keys to browse."}
      tabIndex={0} onScroll={sync} onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault()
          const next = active + (event.key === "ArrowRight" ? 1 : -1)
          const target = track.current?.children[next]?.querySelector("button")
          target?.focus({ preventScroll: true })
          go(next)
        }
      }}>
      {collection.pieces.map((art, index) => <li key={art.image} className="swipe-slide">
        <button className="swipe-art" type="button" aria-label={`View ${art.title} — ${art.label}`}
          onClick={event => onOpen(collection, index, event.currentTarget)}>
          <img src={art.image} alt="" draggable={false} loading="lazy" decoding="async"/>
          <span className="swipe-expand" aria-hidden="true"><ArrowUpRight size={19}/></span>
        </button>
      </li>)}
    </ol>
    <div className="swipe-controls">
      <span className="swipe-caption" aria-live="polite">{collection.pieces[active].title}</span>
      <div className="swipe-progress" aria-label={"Choose a piece from " + collection.name}>
        {collection.pieces.map((art, index) => <button type="button" key={art.image} className="swipe-dot"
          aria-label={`Go to ${art.title} — ${art.label}`} aria-pressed={active === index} onClick={() => go(index)}><span/></button>)}
      </div>
      <div className="swipe-arrows">
        <button type="button" aria-label={"Previous in " + collection.name} aria-disabled={active === 0} onClick={() => go(active - 1)}><ArrowLeft size={19}/></button>
        <button type="button" aria-label={"Next in " + collection.name} aria-disabled={active === length - 1} onClick={() => go(active + 1)}><ArrowRight size={19}/></button>
      </div>
    </div>
  </div>
}

function App() {
  const [current, setCurrent] = useState<Current | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const selected = current?.series.pieces[current.index]
  const featured = series[0]
  const phonePoster = featured.pieces[1]

  useLayoutEffect(() => {
    if (current && dialog.current && !dialog.current.open) {
      dialog.current.showModal()
      close.current?.focus()
    }
  }, [current])

  function open(series: Series, index: number, button: HTMLButtonElement) {
    trigger.current = button
    setCurrent({ series, index })
  }

  function move(step: number) {
    setCurrent(value => value && ({
      series: value.series,
      index: (value.index + step + value.series.pieces.length) % value.series.pieces.length,
    }))
  }

  return <>
    <a className="skip" href="#work">Skip to work</a>
    <header id="top" className="frame masthead">
      <a className="brand" href="#top" aria-label="Jai Prakash home"><span>JP</span><small>PORTFOLIO</small></a>
      <nav aria-label="Main menu"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a><a className="git-link" href={github}>GitHub <ArrowUpRight size={14} aria-hidden="true"/></a></nav>
    </header>
    <main className="frame">
      <section className="hero" aria-labelledby="name">
        <div className="hero-copy">
          <p className="kicker"><span className="live-mark"/> DESIGN & CODE / TBILISI</p>
          <h1 id="name">Jai <span>Prakash<span className="name-dot">.</span></span></h1>
          <p className="intro">I make posters, brand identities, and websites.</p>
          <a className="work-link" href="#work">See my work <ArrowDown size={16} aria-hidden="true"/></a>
        </div>
        <figure className="poster-desk">
          <span className="desk-id" aria-hidden="true">JP / PRINTS</span>
          <svg className="desk-mark" viewBox="0 0 42 42" aria-hidden="true"><path d="M21 0v42M0 21h42M6 6l30 30M36 6 6 36" stroke="currentColor" strokeWidth="1.4" fill="none"/></svg>
          <div className="poster-stack">
            {[1, 2, 0].map((index, position) => {
              const art = featured.pieces[index]
              return <button key={art.image} className={`desk-poster desk-poster-${position}`} type="button"
                aria-label={`Preview ${art.title}`} onClick={event => open(featured, index, event.currentTarget)}>
                <img src={art.image} alt="" width={1000} height={1250} decoding="async" fetchPriority={index === 0 ? "high" : undefined}/>
              </button>
            })}
          </div>
          <figcaption><span>ON THE DESK / LOVELINE</span><a href="#loveline">See the series <ArrowUpRight size={15} aria-hidden="true"/></a></figcaption>
        </figure>
      </section>

      <section id="work" className="work-section" aria-labelledby="work-title">
        <div className="section-line"><h2 id="work-title">Work index<span>.</span></h2></div>
        <p className="swipe-hint">Swipe through the work. Tap any piece to see it full size.</p>
        {series.map(collection => <article key={collection.id} id={collection.id} className={`project project-${collection.id}`}>
          <div className="project-info">
            <div className="project-copy"><p className="kicker">{collection.type}</p><h3>{collection.name}</h3>{collection.id === "loveline" && <a className="project-note-link" href="#loveline-case">Read the case study <ArrowDown size={14} aria-hidden="true"/></a>}{collection.id === "smart-walls" && <a className="project-note-link" href={smartWallsUrl} target="_blank" rel="noreferrer">Visit Smart Walls <ArrowUpRight size={14} aria-hidden="true"/></a>}{collection.id === "identities" && <a className="project-note-link" href={orangeKitchenUrl} target="_blank" rel="noreferrer">Visit Orange Kitchen <ArrowUpRight size={14} aria-hidden="true"/></a>}</div>
          </div>
          <SwipeGallery collection={collection} onOpen={open}/>
          {collection.id === "loveline" && <section id="loveline-case" className="case-study" aria-labelledby="loveline-case-title">
            <div className="case-heading">
              <p className="kicker">LOVELINE / CASE STUDY</p>
              <h4 id="loveline-case-title">A familiar way to say I care.</h4>
              <button className="case-art" type="button" aria-label="Open the full Text me when you get home poster"
                onClick={event => open(featured, 1, event.currentTarget)}>
                <span className="case-art-crop"><img src={phonePoster.image} alt="" loading="lazy" decoding="async"/></span>
                <span className="case-art-caption"><span>Heart-shaped phone cord<br/><small>View full poster</small></span><ArrowUpRight size={18} aria-hidden="true"/></span>
              </button>
            </div>
            <dl className="case-notes">
              <div><dt>The brief</dt><dd>Show what a private messaging app can mean to two people who live far apart, without relying on a screenshot of the chat.</dd></div>
              <div><dt>The visual idea</dt><dd>“Text me when you get home” starts with something couples actually say. The phone cord curls into a heart. The Polaroids and sealed letter carry that same idea into shared memories and notes.</dd></div>
              <div><dt>My role</dt><dd>I work on Loveline’s product direction, visual identity, and chat experience. The seven posters pair everyday moments with product features like pinning a chat and linking a computer.</dd></div>
            </dl>
          </section>}
        </article>)}

        <section id="edu-gradient" aria-labelledby="edu-gradient-title">
          <div className="section-line"><h2 id="edu-gradient-title">Brochure design<span>.</span></h2></div>
          <article id="skyline-brochure" className="reference-brochure">
            <a href="/documents/edu-gradient-cornerstone-reference.pdf" target="_blank" rel="noreferrer" aria-label="Open the Cornerstone brochure PDF">
              <img src="/art/cornerstone-reference.webp" alt="Cover of the Cornerstone brochure for Skyline Construction" loading="lazy"/>
            </a>
            <div><p className="kicker">PRINT DESIGN / 25 PAGES</p><h3>Cornerstone for Skyline Construction</h3>
            <p>I designed this brochure while working part-time at IVB.</p>
            <p className="reference-credit">© 2021 Skyline Construction.</p>
            <a href="/documents/edu-gradient-cornerstone-reference.pdf" target="_blank" rel="noreferrer">Open full brochure <ArrowUpRight size={15} aria-hidden="true"/></a>
            </div>
          </article>
        </section>
      </section>

      <section id="products" className="products" aria-labelledby="products-title">
        <div className="section-line"><h2 id="products-title">On the web<span>.</span></h2></div>
        <div className="product-list">
          <article><p className="kicker">PRIVATE MESSAGING</p><h3>Loveline</h3><p>I work on the visual identity, product direction, and chat experience for this app for long-distance couples.</p><a href="#loveline">See the campaign <ArrowUpRight size={15} aria-hidden="true"/></a></article>
          <article><p className="kicker">RESTAURANT WEBSITE</p><h3>Orange Kitchen</h3><p>Good Food. Great Taste. Delivered Fresh.</p><a href={orangeKitchenUrl} target="_blank" rel="noreferrer">Visit Orange Kitchen <ArrowUpRight size={15} aria-hidden="true"/></a></article>
          <article><p className="kicker">STUDY PROTOTYPE</p><h3>Medical Slide Tutor</h3><p>A prototype that turns lecture slides into plain-English explanations and revision notes.</p><a href="https://aimedical-self.vercel.app/" target="_blank" rel="noreferrer">Open prototype <ArrowUpRight size={15} aria-hidden="true"/></a></article>
        </div>
      </section>

      <section id="about" className="about" aria-labelledby="about-title">
        <div><p className="kicker">ABOUT / JAI PRAKASH M D</p><h2 id="about-title">Hi, I’m Jai<span>.</span></h2></div>
        <div><p>I’m a medical student in Tbilisi. Outside class, I like making visual work and building the websites it lives on.</p><a href={github}>Find me on GitHub <ArrowUpRight size={16} aria-hidden="true"/></a></div>
      </section>
      <section id="contact" className="products" aria-labelledby="contact-title">
        <div className="section-line"><h2 id="contact-title">Get in touch<span>.</span></h2></div>
        <address className="contact-links">
          <a href="mailto:Jaiprakashmdofficial@gmail.com"><span className="kicker">Email</span>Jaiprakashmdofficial@gmail.com</a>
          <a href="https://www.instagram.com/jaiprakashmd/" target="_blank" rel="noreferrer"><span className="kicker">Instagram</span>@jaiprakashmd</a>
          <a href="tel:+995544110280"><span className="kicker">Phone</span>+995 544 11 02 80</a>
        </address>
      </section>
    </main>
    <footer className="frame site-footer"><span>JAI PRAKASH M D / SELECTED WORK</span><a href="#top">Back to top <ArrowUp size={14} aria-hidden="true"/></a></footer>
    <dialog ref={dialog} className="viewer" aria-labelledby="viewer-title"
      onClose={() => { setCurrent(null); trigger.current?.focus({ preventScroll: true }) }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
      onKeyDown={event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1) } }}>
      {current && selected && <figure className="viewer-inner">
        <div className="viewer-top"><div aria-live="polite"><small className="kicker">{current.series.name} / {selected.label}</small><figcaption id="viewer-title">{selected.title}</figcaption></div><button ref={close} type="button" aria-label="Close artwork" onClick={() => dialog.current?.close()}><X size={22}/></button></div>
        <img src={selected.image} alt={selected.title + " — " + selected.label}/>
        <div className="viewer-actions"><button type="button" onClick={() => move(-1)} aria-label="Previous artwork"><ArrowLeft size={20}/></button><span>{current.index + 1} of {current.series.pieces.length}</span><button type="button" onClick={() => move(1)} aria-label="Next artwork"><ArrowRight size={20}/></button></div>
      </figure>}
    </dialog>
  </>
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><App/></React.StrictMode>)
