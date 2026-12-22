import React, { useLayoutEffect, useRef, useState } from "react"
import { createRoot } from "react-dom/client"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, X, LayoutGrid, Layers, UserRound, Mail, FolderOpen, Home, Sun, Moon, Phone, Instagram, Search } from "lucide-react"
import "./styles.css"

const github = "https://github.com/jaiprakashmd18"
const onePageUrl = "/documents/jai-prakash-portfolio.pdf"
const brochureUrl = "/documents/edu-gradient-cornerstone-reference.pdf"
const orangeKitchenUrl = "https://orange-kitchen-lemon.vercel.app/"
const smartWallsUrl = "https://smart-walls.vercel.app/"
const meezaUrl = "https://meeza-comic.vercel.app/"
const services = [
  {title:"Brand identity", audience:"For founders and businesses building a recognisable identity.", deliverables:"Logo direction, colour palette, typography and brand applications."},
  {title:"Print & editorial", audience:"For property, retail and service businesses needing tactile customer materials.", deliverables:"Brochures, business cards, flyers and print-ready layouts."},
  {title:"Website design + build", audience:"For businesses and products that need a clear, responsive online presence.", deliverables:"Page design, mobile layouts, interactive front-end and launch handover."},
  {title:"Campaign & social", audience:"For launches, events and brands staying visible across channels.", deliverables:"Poster concepts, social templates, campaign graphics and visual direction."}
]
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
    id: "smart-walls", name: "Smart Walls", type: "Print & website visual direction",
    pieces: [
      piece("smart-walls-architecture", "Architectural business card", "Business card design"),
      piece("smart-walls-interior", "Smart Walls website visual", "Website hero artwork"),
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
          <img src={art.image} alt="" draggable={false} loading={index < 2 || Math.abs(index-active) <= 1 ? "eager" : "lazy"} decoding="async"/>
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
  const [activeSection,setActiveSection]=useState("#top")
  const [commandOpen,setCommandOpen]=useState(false)
  const [commandQuery,setCommandQuery]=useState("")
  const commandRef=useRef<HTMLDialogElement>(null)
  const commandTrigger=useRef<HTMLButtonElement>(null)
  useLayoutEffect(() => {
    const header = document.querySelector<HTMLElement>(".masthead"), dock = document.querySelector<HTMLElement>(".os-dock")
    if (!header || !dock) return
    const measure = () => {
      const top = parseFloat(getComputedStyle(header).top) || 0
      const bottom = parseFloat(getComputedStyle(dock).bottom) || 0
      document.documentElement.style.setProperty("--header-clearance", `${Math.ceil(header.offsetHeight + top + 16)}px`)
      document.documentElement.style.setProperty("--dock-clearance", `${Math.ceil(dock.offsetHeight + bottom + 20)}px`)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(header); observer.observe(dock)
    window.addEventListener("resize", measure)
    return () => { observer.disconnect(); window.removeEventListener("resize", measure) }
  }, [])
  useLayoutEffect(()=>{const key=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setCommandOpen(v=>!v)}};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[])
  useLayoutEffect(()=>{const dialog=commandRef.current;if(!dialog)return;if(commandOpen&&!dialog.open){setCommandQuery("");dialog.showModal()}else if(!commandOpen&&dialog.open){dialog.close()}},[commandOpen])
  useLayoutEffect(()=>{const update=()=>{const ids=["top","launcher-title","work","about","contact"];let current="#top";for(const id of ids){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=window.innerHeight*.35)current="#"+id}setActiveSection(current)};update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);return()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update)}},[])
  const [theme, setTheme] = useState<"dark" | "light">(() => { try { const saved = localStorage.getItem("showcase-theme"); if (saved === "dark" || saved === "light") return saved } catch {} return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" })
  useLayoutEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem("showcase-theme", theme) } catch {} }, [theme])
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
    <header className="frame masthead">
      <a className="brand" href="#top" aria-label="Jai Prakash home"><span>JP</span><small>PORTFOLIO</small></a>
      <nav aria-label="Main menu"><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a><a className="git-link" href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true"/></a></nav><button className="theme-toggle" type="button" aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={19}/> : <Moon size={19}/>}</button>
    </header>
    <main id="top" className="frame">
      <section className="hero" aria-labelledby="name">
        <div className="hero-copy">
          <p className="kicker"><span className="live-mark"/> SHOWCASE OS / JAI PRAKASH M D</p>
          <h1 id="name">Less, <span>but better<span className="name-dot">.</span></span></h1>
          <p className="intro">I design brands and build the websites they live on.</p>
          <div className="hero-actions"><a className="work-link" href="#contact">Start a project <ArrowUpRight size={16} aria-hidden="true"/></a><a className="hire-link" href="#work">Explore selected work <ArrowDown size={16} aria-hidden="true"/></a></div>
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
            <a className={`desk-browser ${deskView === "web" ? "desk-front" : ""}`} href={smartWallsUrl} target="_blank" rel="noreferrer" aria-label="Open the Smart Walls website" tabIndex={deskView === "web" ? 0 : -1} aria-hidden={deskView !== "web"}>
              <span className="browser-bar"><i aria-hidden="true"/><span>smart-walls.vercel.app</span></span>
              <span className="browser-preview"><span className="browser-brand">Smart Walls</span><span className="browser-title">A little more space.<br/>A lot more soul.</span></span>
            </a>
            <button className={`desk-print ${deskView === "print" ? "desk-front" : ""}`} type="button" aria-label="Enlarge the Smart Walls business card" tabIndex={deskView === "print" ? 0 : -1} aria-hidden={deskView !== "print"}
              onClick={event => open(smartWalls, 0, event.currentTarget)}>
              <img src={smartWalls.pieces[0].image} alt="" decoding="async" fetchPriority="high"/>
            </button>
          </div>
          <figcaption className="desk-caption"><span aria-live="polite">{deskView === "print" ? "Business card" : "Website preview"}</span><a href="#smart-walls">See the project <ArrowUpRight size={16} aria-hidden="true"/></a></figcaption>
        </figure>
      </section>

      <section className="os-launcher" aria-labelledby="launcher-title">
        <div className="os-windowbar"><span className="os-lights" aria-hidden="true"><i/><i/><i/></span><span>SHOWCASE / EXPLORER</span><span>06 COLLECTIONS</span></div>
        <div className="os-launcher-body"><p className="kicker">SELECTED COLLECTIONS</p><h2 id="launcher-title">Explore.</h2><p className="os-subtitle">Design, identity and digital experiences.</p>
        <div className="os-folders">{series.map(collection => <button type="button" key={collection.id} className="os-folder" onClick={event=>open(collection,0,event.currentTarget)}><span className="os-folder-art"><img src={collection.pieces[0].image} alt="" loading="lazy"/><FolderOpen size={22} aria-hidden="true"/></span><strong>{collection.name}</strong><small>{collection.pieces.length} pieces · {collection.type}</small></button>)}</div></div>
      </section>
      <section id="work" className="selected-work" aria-labelledby="work-title">
        <div className="section-line"><h2 id="work-title">Selected work<span>.</span></h2><a className="editor-link" href="#archive">Project index <ArrowDown size={16} aria-hidden="true"/></a></div>
        <article id="smart-walls" className="feature feature-smart">
          <div className="feature-copy"><p className="kicker">PRINT &amp; WEB</p><h3>Smart Walls</h3><p>I designed the business card and built the site for a construction and interiors studio. The card’s QR leads to the website, where visitors can explore an interactive 3D material studio.</p>
            <div className="feature-links"><a className="editor-link" href={smartWallsUrl} target="_blank" rel="noreferrer">Visit Smart Walls <ArrowUpRight size={16} aria-hidden="true"/></a><a className="editor-link" href={smartWallsUrl + "#experience"} target="_blank" rel="noreferrer">Try the 3D room <ArrowUpRight size={16} aria-hidden="true"/></a><a className="editor-link" href="#smart-walls-case">See the case study <ArrowDown size={16} aria-hidden="true"/></a></div>
          </div>
          <SwipeGallery collection={smartWalls} onOpen={open}/>
          <section id="smart-walls-case" className="smart-case" aria-labelledby="smart-case-title">
            <p className="kicker">SMART WALLS / MINI CASE STUDY</p>
            <h4 id="smart-case-title">From a card to a room you can explore.</h4>
            <p>I wanted the card to do more than share a number. The QR leads to a site that carries over the card’s warm palette and lets visitors compare room finishes in an interactive concept preview.</p>
            <ol className="case-flow">
              <li><button type="button" className="case-step-art" aria-label="Enlarge the business card" onClick={event => open(smartWalls, 0, event.currentTarget)}><img src={smartWalls.pieces[0].image} alt="" loading="lazy"/></button><strong>The card</strong><span>Warm paper and an architectural line drawing.</span></li>
              <li><a className="case-step-art case-step-qr" href={smartWallsUrl} aria-label="Open the same site as the QR code" target="_blank" rel="noreferrer"><img src="/art/smart-walls-case-qr.svg" alt="Scannable QR for smart-walls.vercel.app" loading="lazy"/></a><strong>The QR</strong><span>Scan it to open the site directly.</span></li>
              <li><a className="case-step-art" href={smartWallsUrl} aria-label="Open the Smart Walls homepage" target="_blank" rel="noreferrer"><img src="/art/smart-walls-web.webp" alt="Warm interior from the Smart Walls homepage" loading="lazy"/></a><strong>The website</strong><span>The card’s palette carries over to the homepage.</span></li>
              <li><a className="case-step-art case-step-room" href={smartWallsUrl + "#experience"} aria-label="Open the interactive material studio" target="_blank" rel="noreferrer"><svg viewBox="0 0 120 90" aria-hidden="true"><path d="M60 7 110 30v38L60 87 10 68V30Z" fill="#dac5a9" stroke="#283b30" strokeWidth="2"/><path d="M10 30 60 52l50-22M60 52v35M60 7v26" fill="none" stroke="#283b30" strokeWidth="2"/><path d="M28 53 49 44l18 8-23 10Z" fill="#775946"/><path d="M69 59 88 51l12 6-18 8v8l-13-6Z" fill="#89927b"/></svg></a><strong>The 3D room</strong><span>Rotate the room and compare Walnut, Sand, and Olive.</span></li>
            </ol>
          </section>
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
          <details open id="loveline-case" className="love-details"><summary>Full campaign &amp; design notes</summary>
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

      <section id="archive" className="project-index work-section" aria-labelledby="project-index-title">
        <div className="section-line"><h2 id="project-index-title">Project index<span>.</span></h2><a className="editor-link" href={onePageUrl} target="_blank" rel="noreferrer">Open one-page PDF <ArrowUpRight size={16} aria-hidden="true"/></a></div>
        <p className="swipe-hint">Open a project by name, or browse the full galleries below.</p>
        <ul className="index-grid">
          <li><a href="#smart-walls"><strong>Smart Walls</strong><span>Print &amp; web</span><ArrowUpRight size={18} aria-hidden="true"/></a></li>
          <li><a href="#loveline"><strong>Loveline</strong><span>Product &amp; campaign</span><ArrowUpRight size={18} aria-hidden="true"/></a></li>
          <li><a href="#skyline-brochure"><strong>Cornerstone</strong><span>Editorial design</span><ArrowUpRight size={18} aria-hidden="true"/></a></li>
          {[
            {label:"GlobalChat", detail:"Launch poster", gallery:"campaigns", item:0},
            {label:"Webistzu", detail:"Logo design", gallery:"zara-datacenter", item:3},
            {label:"Orange Kitchen", detail:"Brand identity", gallery:"identities", item:1},
            {label:"NUGZAP", detail:"Packaging design", gallery:"identities", item:0},
            {label:"Zara Datacenter", detail:"Brand identity", gallery:"zara-datacenter", item:1},
            {label:"Wedding stationery", detail:"Print design", gallery:"stationery", item:0},
            {label:"Software services", detail:"Print flyer", gallery:"campaigns", item:2},
          ].map(({label,detail,gallery,item}) => <li key={label}><button type="button" onClick={event => {const collection = series.find(x => x.id === gallery); if (collection) open(collection,item,event.currentTarget)}}><strong>{label}</strong><span>{detail}</span><ArrowUpRight size={18} aria-hidden="true"/></button></li>)}
          <li><a href={meezaUrl} target="_blank" rel="noreferrer"><strong>Meeza</strong><span>Custom comic website</span><ArrowUpRight size={18} aria-hidden="true"/></a></li>
          <li><a href="https://aimedical-self.vercel.app/" target="_blank" rel="noreferrer"><strong>Medical Slide Tutor</strong><span>Study prototype</span><ArrowUpRight size={18} aria-hidden="true"/></a></li>
        </ul>
      <details open id="archive-galleries" className="archive">
        <summary><span>Work archive<span className="name-dot">.</span></span><span className="archive-action">Browse more work <ArrowDown size={17} aria-hidden="true"/></span></summary>
        <p className="swipe-hint">Swipe through the galleries, or use the arrow buttons. Select a piece to see it full size.</p>
        {series.slice(2).map(collection => <article key={collection.id} id={collection.id} className={`project project-${collection.id}`}>
          <div className="project-info">
            <div className="project-copy"><p className="kicker">{collection.type}</p><h3>{collection.name}</h3>{collection.id === "loveline" && <a className="project-note-link" href="#loveline-case">Read the case study <ArrowDown size={14} aria-hidden="true"/></a>}{collection.id === "smart-walls" && <a className="project-note-link" href={smartWallsUrl} target="_blank" rel="noreferrer">Visit Smart Walls <ArrowUpRight size={14} aria-hidden="true"/></a>}{collection.id === "identities" && <a className="project-note-link" href={orangeKitchenUrl} target="_blank" rel="noreferrer">Visit Orange Kitchen <ArrowUpRight size={14} aria-hidden="true"/></a>}</div>
          </div>
          <SwipeGallery collection={collection} onOpen={open}/>
        </article>)}

      </details>
      <section id="products" className="products" aria-labelledby="products-title">
        <div className="section-line"><h2 id="products-title">On the web<span>.</span></h2></div>
        <div className="product-list">
          <article><p className="kicker">PRIVATE MESSAGING</p><h3>Loveline</h3><p>I work on the visual identity, product direction, and chat experience for this app for long-distance couples.</p><div className="product-links"><a href="#loveline">See the campaign <ArrowDown size={15} aria-hidden="true"/></a><a href="https://loveline.space/" target="_blank" rel="noreferrer">Visit Loveline <ArrowUpRight size={15} aria-hidden="true"/></a></div></article>
          <article><p className="kicker">RESTAURANT WEBSITE</p><h3>Orange Kitchen</h3><p>Good Food. Great Taste. Delivered Fresh.</p><a href={orangeKitchenUrl} target="_blank" rel="noreferrer">Visit Orange Kitchen <ArrowUpRight size={15} aria-hidden="true"/></a></article>
          <article><p className="kicker">COMICS &amp; STORYTELLING</p><h3>Meeza</h3><p>A website for personalised comic orders, template browsing and the Before Midnight story reader.</p><a href={meezaUrl} target="_blank" rel="noreferrer">Visit Meeza <ArrowUpRight size={15} aria-hidden="true"/></a></article>
          <article><p className="kicker">STUDY PROTOTYPE</p><h3>Medical Slide Tutor</h3><p>A prototype that turns lecture slides into plain-English explanations and revision notes.</p><a href="https://aimedical-self.vercel.app/" target="_blank" rel="noreferrer">Open prototype <ArrowUpRight size={15} aria-hidden="true"/></a></article>
        </div>
      </section>
      </section>

      <section id="services" className="services work-section" aria-labelledby="services-title">
        <div className="section-line"><h2 id="services-title">What I can do<span>.</span></h2><a className="editor-link" href="#contact">Discuss a project <ArrowUpRight size={16} aria-hidden="true"/></a></div>
        <p className="services-intro">From a brand’s first impression to the website that brings it to life.</p>
        <div className="service-grid">
          {services.map(service => <article key={service.title}><p className="kicker">SERVICE</p><h3>{service.title}</h3><p>{service.audience}</p><p><strong>Typical deliverables:</strong> {service.deliverables}</p></article>)}
        </div>
        <div className="process" aria-labelledby="process-title">
          <div><p className="kicker">HOW I WORK</p><h3 id="process-title">From brief to finished work.</h3><p>Scope, price and timeline are confirmed together before work begins.</p></div>
          <ol className="process-steps">
            <li><strong>Enquiry</strong><span>Discuss what you need.</span></li>
            <li><strong>Concept</strong><span>Agree on a direction.</span></li>
            <li><strong>Design</strong><span>Refine the details.</span></li>
            <li><strong>Build & handover</strong><span>Deliver the finished work.</span></li>
          </ol>
          <p className="timeline-note"><strong>Plan:</strong> We agree on deliverables, revision rounds and the delivery schedule before starting.</p>
        </div>
      </section>

      <section id="about" className="about" aria-labelledby="about-title">
        <div><p className="kicker">ABOUT / JAI PRAKASH M D</p><h2 id="about-title">Hi, I’m Jai<span>.</span></h2></div>
        <div><p>I’m a medical student in Tbilisi. Outside class, I like making visual work and building the websites it lives on.</p><a href={github}>Find me on GitHub <ArrowUpRight size={16} aria-hidden="true"/></a></div>
      </section>
      <section id="contact" className="products" aria-labelledby="contact-title">
        <div className="section-line"><h2 id="contact-title">Get in touch<span>.</span></h2><a className="editor-link" href={onePageUrl} target="_blank" rel="noreferrer">Open one-page PDF <ArrowUpRight size={16} aria-hidden="true"/></a></div>
        <div className="contact-layout"><div className="contact-main"><address className="contact-links">
          <a href="mailto:jaiprakashmdofficial@gmail.com"><Mail size={17} aria-hidden="true"/><span className="contact-button-label">Email</span></a>
          <a href="tel:+995544110280"><Phone size={17} aria-hidden="true"/><span className="contact-button-label">Phone</span></a>
          <a href="https://www.instagram.com/jaiprakashmd/" target="_blank" rel="noreferrer"><Instagram size={17} aria-hidden="true"/><span className="contact-button-label">Instagram</span></a>
        </address>
        <EnquiryForm/></div><aside className="contact-aside"><span className="kicker">PROJECT ENQUIRIES</span><h3>Let’s make something meaningful.</h3><p>From a first idea to the finished experience.</p><div className="contact-services">{services.map(service => <span key={service.title}>{service.title}</span>)}</div><a className="editor-link" href="#work">Explore selected work <ArrowUpRight size={16} aria-hidden="true"/></a></aside></div>
      </section>
    </main>
    <dialog ref={commandRef} className="command-dialog" onCancel={()=>setCommandOpen(false)} onClose={()=>{setCommandOpen(false);commandTrigger.current?.focus()}} onClick={e=>{if(e.target===e.currentTarget)setCommandOpen(false)}} aria-label="Quick navigation"><div className="command-inner"><div className="command-search"><Search size={20}/><input autoFocus placeholder="Search actions…" aria-label="Search actions" value={commandQuery} onChange={e=>setCommandQuery(e.target.value)}/><button type="button" aria-label="Close menu" onClick={()=>setCommandOpen(false)}><X size={18}/></button></div>{[{label:"Explore projects",href:"#work",Icon:LayoutGrid},{label:"View services",href:"#services",Icon:Layers},{label:"About me",href:"#about",Icon:UserRound},{label:"Start a project",href:"#contact",Icon:Mail},{label:"Switch appearance",href:"",Icon:theme==="dark"?Sun:Moon}].filter(x=>x.label.toLowerCase().includes(commandQuery.toLowerCase())).map(({label,href,Icon})=><button className="command-action" key={label} type="button" onClick={()=>{setCommandOpen(false);if(href)window.location.hash=href;else setTheme(t=>t==="dark"?"light":"dark")}}><Icon size={18}/><span>{label}</span><ArrowUpRight size={15}/></button>)}</div></dialog>
    <nav className="os-dock" aria-label="Showcase dock">{[{href:"#top",label:"Home",Icon:Home},{href:"#launcher-title",label:"Explore",Icon:LayoutGrid},{href:"#work",label:"Work",Icon:Layers},{href:"#about",label:"About",Icon:UserRound},{href:"#contact",label:"Contact",Icon:Mail}].map(({href,label,Icon})=><a key={href} href={href} aria-label={label} aria-current={activeSection===href?"location":undefined}><Icon size={21} aria-hidden="true"/><span>{label}</span></a>)}<button ref={commandTrigger} type="button" aria-label="Open command menu" onClick={()=>setCommandOpen(true)}><Search size={21}/></button></nav>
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

function EnquiryForm(){
 const [status,setStatus]=useState(""),[busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();const form=e.currentTarget; if(busy)return;setBusy(true);setStatus("");
  try{const data=Object.fromEntries(new FormData(form));const res=await fetch("https://formsubmit.co/ajax/jaiprakashmdofficial@gmail.com",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({...data,_subject:"New portfolio enquiry",_template:"table"})});const result=await res.json();if(!res.ok||String(result.success)!=="true")throw new Error("Delivery not confirmed");setStatus("Enquiry accepted. Thank you!");form.reset()}catch{setStatus("Unable to submit right now. Please use the Email button or try again.")}finally{setBusy(false)}
 }
 return <form className="enquiry-form" onSubmit={submit}><h3>Send an enquiry.</h3><p>Tell me what you have in mind.</p><div className="enquiry-fields"><label>Name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label>Project type<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{[...services.map(service=>service.title),"Other / not sure"].map(x=><option key={x}>{x}</option>)}</select></label><label>Budget (optional)<input name="budget" maxLength={100}/></label></div><label>Project details<textarea name="message" required minLength={10} maxLength={3000} rows={5}/></label><input name="_honey" tabIndex={-1} autoComplete="off" hidden/><button type="submit" disabled={busy}>{busy?"Sending…":"Send enquiry"} <ArrowUpRight size={16}/></button><p role="status" aria-live="polite">{status}</p></form>
}
