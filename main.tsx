import React, { useLayoutEffect, useRef, useState } from "react"
import { createRoot } from "react-dom/client"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, X } from "lucide-react"
import "./styles.css"

const github = "https://github.com/jaiprakashmd18"
const brochureUrl = "/documents/edu-gradient-cornerstone-reference.pdf"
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
  const [deskView, setDeskView] = useState<"print" | "web">("print")
  const selected = current?.series.pieces[current.index]
  const featured = series[0]
  const smartWalls = series[1]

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
          <p className="kicker"><span className="live-mark"/> JAI PRAKASH M D / TBILISI</p>
          <h1 id="name">Designed <span>&amp; built<span className="name-dot">.</span></span></h1>
          <p className="intro">I design brands and build the websites they live on.</p>
          <a className="work-link" href="#work">Explore selected work <ArrowDown size={16} aria-hidden="true"/></a>
        </div>
        <figure className="design-desk">
          <div className="desk-toolbar">
            <span className="kicker">ON THE DESK / SMART WALLS</span>
            <div className="desk-switch" role="group" aria-label="Smart Walls preview">
              <button type="button" aria-pressed={deskView === "print"} onClick={() => setDeskView("print")}>Print</button>
              <button type="button" aria-pressed={deskView === "web"} onClick={() => setDeskView("web")}>Web</button>
            </div>
          </div>
          <div className="desk-stage">
            <a className={`desk-browser ${deskView === "web" ? "desk-front" : ""}`} href={smartWallsUrl} target="_blank" rel="noreferrer" aria-label="Open the Smart Walls website">
              <span className="browser-bar"><i aria-hidden="true"/><span>smart-walls.vercel.app</span></span>
              <span className="browser-preview"><span className="browser-brand">Smart Walls</span><span className="browser-title">A little more space.<br/>A lot more soul.</span></span>
            </a>
            <button className={`desk-print ${deskView === "print" ? "desk-front" : ""}`} type="button" aria-label="Enlarge the Smart Walls business card"
              onClick={event => open(smartWalls, 0, event.currentTarget)}>
              <img src={smartWalls.pieces[0].image} alt="" decoding="async" fetchPriority="high"/>
            </button>
          </div>
          <figcaption className="desk-caption"><span aria-live="polite">{deskView === "print" ? "Business card" : "Website preview"}</span><a href="#smart-walls">See the project <ArrowUpRight size={16} aria-hidden="true"/></a></figcaption>
        </figure>
      </section>

      <section id="work" className="selected-work" aria-labelledby="work-title">
        <div className="section-line"><h2 id="work-title">Selected work<span>.</span></h2><a className="editor-link" href="#archive">Work archive <ArrowDown size={16} aria-hidden="true"/></a></div>
        <article id="smart-walls" className="feature feature-smart">
          <div className="feature-copy"><p className="kicker">PRINT &amp; WEB</p><h3>Smart Walls</h3><p>I designed the business card and built the site for a construction and interiors studio. The card’s QR leads to the website, where visitors can explore an interactive 3D material studio.</p>
            <div className="feature-links"><a className="editor-link" href={smartWallsUrl} target="_blank" rel="noreferrer">Visit Smart Walls <ArrowUpRight size={16} aria-hidden="true"/></a><a className="editor-link" href={smartWallsUrl + "#experience"} target="_blank" rel="noreferrer">Try the 3D room <ArrowUpRight size={16} aria-hidden="true"/></a></div>
          </div>
          <SwipeGallery collection={smartWalls} onOpen={open}/>
        </article>
        <article id="loveline" className="feature feature-love">
          <div className="feature-copy"><p className="kicker">PRODUCT &amp; CAMPAIGN</p><h3>Loveline</h3><p>A private space for long-distance couples. I work on the visual identity, product direction and chat experience. The campaign starts with something people actually say: “Text me when you get home.”</p>
            <div className="feature-links"><a className="editor-link" href="#loveline-case" onClick={() => { const details = document.querySelector<HTMLDetailsElement>("#loveline-case"); if (details) details.open = true }}>See the campaign <ArrowDown size={16} aria-hidden="true"/></a><a className="editor-link" href="https://loveline.space/" target="_blank" rel="noreferrer">Visit Loveline <ArrowUpRight size={16} aria-hidden="true"/></a></div>
          </div>
          <div className="love-spread">
            {[1, 5].map(index => <button key={index} type="button" aria-label={`Enlarge ${featured.pieces[index].title}`} onClick={event => open(featured, index, event.currentTarget)}>
              <img src={featured.pieces[index].image} alt={featured.pieces[index].title} loading="lazy" decoding="async"/>
            </button>)}
          </div>
          <details id="loveline-case" className="love-details"><summary>Full campaign &amp; design notes</summary>
            <p>The heart-shaped phone cord turns a familiar phrase into a visual. Polaroids and sealed letters carry the same idea into shared memories and notes.</p>
            <SwipeGallery collection={featured} onOpen={open}/>
          </details>
        </article>
        <section id="edu-gradient" aria-label="Brochure design">
          <article id="skyline-brochure" className="feature feature-print">
            <div className="feature-copy"><p className="kicker">EDITORIAL / 25 PAGES</p><h3>Cornerstone</h3><p>I designed this property brochure for Skyline Construction while working part-time at IVB.</p>
              <a className="editor-link" href={brochureUrl} target="_blank" rel="noreferrer">Open the brochure <ArrowUpRight size={16} aria-hidden="true"/></a><small className="reference-credit">© 2021 Skyline Construction.</small>
            </div>
            <a className="brochure-spread" href={brochureUrl} target="_blank" rel="noreferrer" aria-label="Open the Cornerstone brochure PDF">
              <img src="/art/cornerstone-spread.webp" alt="Two inside pages of the Cornerstone brochure for Skyline Construction" loading="lazy" decoding="async"/>
            </a>
          </article>
        </section>
      </section>

      <details id="archive" className="archive work-section">
        <summary><span>Work archive<span className="name-dot">.</span></span><span className="archive-action">Browse more work <ArrowDown size={17} aria-hidden="true"/></span></summary>
        <p className="swipe-hint">Swipe through the galleries, or use the arrow buttons. Select a piece to see it full size.</p>
        {series.slice(2).map(collection => <article key={collection.id} id={collection.id} className={`project project-${collection.id}`}>
          <div className="project-info">
            <div className="project-copy"><p className="kicker">{collection.type}</p><h3>{collection.name}</h3>{collection.id === "loveline" && <a className="project-note-link" href="#loveline-case">Read the case study <ArrowDown size={14} aria-hidden="true"/></a>}{collection.id === "smart-walls" && <a className="project-note-link" href={smartWallsUrl} target="_blank" rel="noreferrer">Visit Smart Walls <ArrowUpRight size={14} aria-hidden="true"/></a>}{collection.id === "identities" && <a className="project-note-link" href={orangeKitchenUrl} target="_blank" rel="noreferrer">Visit Orange Kitchen <ArrowUpRight size={14} aria-hidden="true"/></a>}</div>
          </div>
          <SwipeGallery collection={collection} onOpen={open}/>
        </article>)}

      <section id="products" className="products" aria-labelledby="products-title">
        <div className="section-line"><h2 id="products-title">On the web<span>.</span></h2></div>
        <div className="product-list">
          <article><p className="kicker">PRIVATE MESSAGING</p><h3>Loveline</h3><p>I work on the visual identity, product direction, and chat experience for this app for long-distance couples.</p><a href="#loveline">See the campaign <ArrowUpRight size={15} aria-hidden="true"/></a></article>
          <article><p className="kicker">RESTAURANT WEBSITE</p><h3>Orange Kitchen</h3><p>Good Food. Great Taste. Delivered Fresh.</p><a href={orangeKitchenUrl} target="_blank" rel="noreferrer">Visit Orange Kitchen <ArrowUpRight size={15} aria-hidden="true"/></a></article>
          <article><p className="kicker">STUDY PROTOTYPE</p><h3>Medical Slide Tutor</h3><p>A prototype that turns lecture slides into plain-English explanations and revision notes.</p><a href="https://aimedical-self.vercel.app/" target="_blank" rel="noreferrer">Open prototype <ArrowUpRight size={15} aria-hidden="true"/></a></article>
        </div>
      </section>
      </details>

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
