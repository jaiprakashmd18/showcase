import React from "react"
import { createRoot } from "react-dom/client"
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react"
import { FrostedFolderLookbook, type FolderSheet } from "@/components/ui/frosted-folder-lookbook"
import "./styles.css"

const sheet = (image:string, title:string, detail:string):FolderSheet => ({ image: `/art/${image}.webp`, title, detail })
const collections = [
  { title: "Kitchen identities", subtitle: "Branding & packaging", tint: "#bf9d59", sheets: [
    sheet("orange-identity", "Orange Kitchen", "Mascot & wordmark"),
    sheet("orange-banner", "Orange Kitchen", "Promotional banner"),
    sheet("nugzap-identity", "NUGZAP", "Home kitchen identity"),
    sheet("nugzap-label", "NUGZAP Foods", "Groundnut oil packaging"),
  ] },
  { title: "Campaign design", subtitle: "Digital & print", tint: "#9da8dd", sheets: [
    sheet("global-poster", "GlobalChat", "Launch poster"),
    sheet("global-story", "GlobalChat", "Instagram story"),
    sheet("software-flyer", "Software services", "Service & pricing flyer"),
  ] },
  { title: "Wedding stationery", subtitle: "An invitation suite", tint: "#d3a8b9", sheets: [
    sheet("invitation-cover", "The invitation", "Monogram cover"),
    sheet("invitation-details", "The celebration", "Ceremony details"),
    sheet("invitation-illustration", "The couple", "Illustrated closing card"),
  ] },
]

function App() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header id="top" className="site-header wrap">
      <a className="wordmark" href="#top"><span aria-hidden="true">JP.</span> Jai Prakash M D</a>
      <nav aria-label="Portfolio"><a href="#work">Work</a><a href="#products">Products</a><a href="#about">About</a></nav>
    </header>
    <main id="main" className="wrap">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="accent-dot"/> Visual design & digital products</p>
          <h1 id="hero-title">Ideas made<br/>{" "}<em>visible.</em></h1>
          <p className="intro">I’m Jai Prakash. I design brand identities, campaigns, and digital products from Tbilisi, Georgia.</p>
          <a className="cta" href="#work">Explore selected work <ArrowDown size={17} aria-hidden="true"/></a>
        </div>
        <figure className="hero-visual">
          <div className="hero-art"><img src="/art/global-poster.webp" alt="GlobalChat launch campaign poster" fetchPriority="high" decoding="async"/></div>
          <figcaption><span><small>Featured project</small><strong>GlobalChat</strong></span><span className="hero-category">Launch campaign</span></figcaption>
        </figure>
      </section>
      <section id="work" className="work-section">
        <div className="section-heading"><div><p className="eyebrow">01 / Design</p><h2>Selected work</h2></div><p>Packaging, campaigns, and print.<br/>Open any collection to see the artwork.</p></div>
        {collections.map((collection, i) => <FrostedFolderLookbook key={collection.title} index={`0${i + 1}`} defaultOpen={i === 0} {...collection}/>)}
      </section>
      <section id="products" className="products">
        <div className="section-heading"><div><p className="eyebrow">02 / Product</p><h2>Digital projects</h2></div><p>Design in the context of a working product.</p></div>
        <div className="product-grid">
          <article className="product-card">
            <div className="love-note" aria-hidden="true"><span>LOVELINE</span><p>A place for <em>two.</em></p></div>
            <div className="product-content"><p className="eyebrow">Previously Ghostline</p><h3>Loveline</h3><p>A private space for long-distance couples. I manage the product direction, visual identity, and chat experience.</p></div>
          </article>
          <article className="product-card">
            <div className="tutor-note" aria-hidden="true"><span>STUDY PROTOTYPE</span><p>From slides<br/>to <em>study notes.</em></p></div>
            <div className="product-content"><p className="eyebrow">Education technology</p><h3>Medical Slide Tutor</h3><p>A study prototype designed to turn lecture slides into plain-English explanations and revision notes.</p><a href="https://aimedical-self.vercel.app/" target="_blank" rel="noreferrer">Open prototype <ArrowUpRight size={16} aria-hidden="true"/></a></div>
          </article>
        </div>
      </section>
      <section id="about" className="about">
        <div><p className="eyebrow">03 / About</p><h2>Jai Prakash M D</h2></div>
        <div><p>I’m a medical student at Georgian National University. Outside the classroom, I build web products and design identities, packaging, and promotional artwork.</p><a href="https://github.com/jaiprakashmd18">Explore my GitHub <ArrowUpRight size={16} aria-hidden="true"/></a></div>
      </section>
    </main>
    <footer className="page-footer wrap"><span>Jai Prakash M D · Selected work</span><a href="#top">Back to top <ArrowUp size={15} aria-hidden="true"/></a></footer>
  </>
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><App/></React.StrictMode>)
