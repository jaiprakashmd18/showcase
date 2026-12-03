import React, { useLayoutEffect, useRef, useState } from "react"
import { createRoot } from "react-dom/client"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, X } from "lucide-react"
import "./styles.css"

const github = "https://github.com/jaiprakashmd18"
type Piece = { image: string; title: string; label: string }
type Series = { id: string; name: string; type: string; note: string; pieces: Piece[] }
type Current = { series: Series; index: number }
const piece = (file: string, title: string, label: string): Piece => ({ image: "/art/" + file + ".webp", title, label })
const series: Series[] = [
  {
    id: "loveline", name: "Loveline", type: "Brand campaign",
    note: "Five posters for a private messaging app for couples. The series moves from everyday check-ins to a darker seasonal concept.",
    pieces: [
      piece("loveline-space-for-two", "A little space for two", "Brand launch"),
      piece("loveline-get-home", "Text me when you get home", "Everyday rituals"),
      piece("loveline-moments", "Save the little moments", "Memories"),
      piece("loveline-open-when", "Open when you miss me", "Letters"),
      piece("loveline-doomsday", "Doomsday December", "Seasonal campaign"),
    ],
  },
  {
    id: "identities", name: "Kitchen identities", type: "Branding & packaging",
    note: "A mascot and wordmark for Orange Kitchen, plus identity and packaging work for NUGZAP.",
    pieces: [
      piece("nugzap-label", "NUGZAP Foods", "Groundnut oil packaging"),
      piece("orange-identity", "Orange Kitchen", "Mascot & wordmark"),
      piece("orange-banner", "Orange Kitchen", "Promotional banner"),
      piece("nugzap-identity", "NUGZAP", "Kitchen identity"),
    ],
  },
  {
    id: "campaigns", name: "Campaign design", type: "Digital & print",
    note: "Social formats for GlobalChat and a print flyer for software services.",
    pieces: [
      piece("global-poster", "GlobalChat", "Launch poster"),
      piece("global-story", "GlobalChat", "Instagram story"),
      piece("software-flyer", "Software services", "Print flyer"),
    ],
  },
  {
    id: "stationery", name: "Wedding stationery", type: "Print",
    note: "An invitation suite that brings a monogram, ceremony details, and an illustration together.",
    pieces: [
      piece("invitation-cover", "The invitation", "Monogram cover"),
      piece("invitation-details", "The celebration", "Ceremony details"),
      piece("invitation-illustration", "The couple", "Illustrated closing card"),
    ],
  },
]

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
      <nav aria-label="Main menu"><a href="#work">Work</a><a href="#about">About</a><a className="git-link" href={github}>GitHub <ArrowUpRight size={14} aria-hidden="true"/></a></nav>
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
        {series.map(collection => <article key={collection.id} id={collection.id} className={`project project-${collection.id}`}>
          <div className="project-info">
            <div className="project-copy"><p className="kicker">{collection.type}</p><h3>{collection.name}</h3><p>{collection.note}</p>{collection.id === "loveline" && <a className="project-note-link" href="#loveline-case">Read the case study <ArrowDown size={14} aria-hidden="true"/></a>}</div>
          </div>
          <div className="art-grid" style={{ "--columns": collection.pieces.length } as React.CSSProperties}>
            {collection.pieces.map((art, index) => <button key={art.image} className={collection.id === "identities" && index === 0 ? "art-tile art-tile-packaging" : "art-tile"} type="button"
              aria-label={`View ${art.title} — ${art.label}`} onClick={event => open(collection, index, event.currentTarget)}>
              <span className="art-image"><img src={art.image} alt="" loading="lazy" decoding="async"/></span>
              <span className="art-meta"><span><small>{art.label}</small><strong>{art.title}</strong></span><ArrowUpRight size={16} aria-hidden="true"/></span>
            </button>)}
          </div>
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
              <div><dt>My role</dt><dd>I work on Loveline’s product direction, visual identity, and chat experience. This series translates that direction into five social posters.</dd></div>
            </dl>
          </section>}
        </article>)}
      </section>

      <section id="products" className="products" aria-labelledby="products-title">
        <div className="section-line"><h2 id="products-title">On the web<span>.</span></h2></div>
        <div className="product-list">
          <article><p className="kicker">PRIVATE MESSAGING</p><h3>Loveline</h3><p>I work on the visual identity, product direction, and chat experience for this app for long-distance couples.</p><a href="#loveline">See the campaign <ArrowUpRight size={15} aria-hidden="true"/></a></article>
          <article><p className="kicker">STUDY PROTOTYPE</p><h3>Medical Slide Tutor</h3><p>A prototype that turns lecture slides into plain-English explanations and revision notes.</p><a href="https://aimedical-self.vercel.app/" target="_blank" rel="noreferrer">Open prototype <ArrowUpRight size={15} aria-hidden="true"/></a></article>
        </div>
      </section>

      <section id="about" className="about" aria-labelledby="about-title">
        <div><p className="kicker">ABOUT / JAI PRAKASH M D</p><h2 id="about-title">Hi, I’m Jai<span>.</span></h2></div>
        <div><p>I’m a medical student in Tbilisi. Outside class, I like making visual work and building the websites it lives on.</p><a href={github}>Find me on GitHub <ArrowUpRight size={16} aria-hidden="true"/></a></div>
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
