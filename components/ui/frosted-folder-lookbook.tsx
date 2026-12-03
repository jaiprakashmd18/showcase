import * as React from "react"
import { ArrowUpRight, Folder, Minus, Plus, X } from "lucide-react"

export type FolderSheet = { image: string; alt?: string; code?: string; title: string; detail?: string }
type Props = {
  index: string
  title: string
  subtitle: string
  tint: string
  sheets: FolderSheet[]
  defaultOpen?: boolean
  portrait?: boolean
}

export function FrostedFolderLookbook({ index, title, subtitle, tint, sheets, defaultOpen = false, portrait = false }: Props) {
  const id = React.useId()
  const [selected, setSelected] = React.useState<FolderSheet | null>(null)
  const dialog = React.useRef<HTMLDialogElement>(null)
  const trigger = React.useRef<HTMLButtonElement | null>(null)

  React.useLayoutEffect(() => {
    const el = dialog.current
    if (selected && el && !el.open) el.showModal()
  }, [selected])

  return <article className={portrait ? "collection collection-portrait" : "collection"} style={{ "--tint": tint } as React.CSSProperties}>
    <details open={defaultOpen || undefined}>
      <summary>
        <span className="collection-no">{index}</span>
        <span className="collection-icon" aria-hidden="true"><Folder size={22} strokeWidth={1.4}/></span>
        <span className="collection-title">
          <span>{title}</span>
          <small>{subtitle}</small>
        </span>
        <span className="collection-count">{String(sheets.length).padStart(2, "0")} pieces</span>
        <span className="collection-toggle" aria-hidden="true"><Plus size={19}/><Minus size={19}/></span>
      </summary>
      <div className="work-grid">
        {sheets.map(sheet => <button key={sheet.image} type="button" className="work-card"
          aria-label={`View ${sheet.title}, ${sheet.detail ?? "artwork"}`}
          onClick={event => { trigger.current = event.currentTarget; setSelected(sheet) }}>
          <span className="work-image"><img src={sheet.image} alt={sheet.alt ?? ""} loading="lazy" decoding="async"/></span>
          <span className="work-caption">
            <span><strong>{sheet.title}</strong><small>{sheet.detail}</small></span>
            <ArrowUpRight size={17} aria-hidden="true"/>
          </span>
        </button>)}
      </div>
    </details>
    <dialog ref={dialog} className="art-dialog" aria-labelledby={id}
      onClose={() => { setSelected(null); trigger.current?.focus({ preventScroll: true }) }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      {selected && <figure>
        <div className="art-dialog-top">
          <figcaption id={id}><strong>{selected.title}</strong><small>{selected.detail}</small></figcaption>
          <button autoFocus type="button" onClick={() => dialog.current?.close()} aria-label="Close artwork"><X size={22}/></button>
        </div>
        <img src={selected.image} alt={selected.alt ?? [selected.title, selected.detail].filter(Boolean).join(" · ")}/>
      </figure>}
    </dialog>
  </article>
}
