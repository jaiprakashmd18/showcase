"use client"
import * as React from "react"
import { Paperclip, X } from "lucide-react"
export type FolderSheet = {image:string;alt?:string;code?:string;title:string;detail?:string}
export type FrostedFolderLookbookProps = {title?:string;subtitle?:string;line?:string;footer?:string;wordmark?:string;sheets?:FolderSheet[];openLabel?:string;closeLabel?:string;tint?:string;paper?:string;background?:string;defaultOpen?:boolean;onOpenChange?:(open:boolean)=>void;height?:string;className?:string}
/** Portfolio adaptation of the supplied frosted folder, with full-size artwork viewing. */
export function FrostedFolderLookbook({title="Selected work",subtitle="",line="",footer="Design archive",wordmark="Jai",sheets=[],openLabel="Open collection",closeLabel="Close collection",tint="#62c8d4",paper="#f3f7f9",background="#111815",defaultOpen=false,onOpenChange,height="620px",className=""}:FrostedFolderLookbookProps){
 const [open,setOpen]=React.useState(defaultOpen)
 const [selected,setSelected]=React.useState<FolderSheet|null>(null)
 const dialog=React.useRef<HTMLDialogElement>(null)
 const stage=React.useRef<HTMLDivElement>(null)
 const toggle=()=>{setOpen(!open);onOpenChange?.(!open)}
 React.useEffect(()=>{if(selected)dialog.current?.showModal()},[selected])
 return <div ref={stage} className={'folder-stage '+(open?'is-open ':'')+className} style={{"--tint":tint,"--paper":paper,background,minHeight:height} as React.CSSProperties} onPointerMove={e=>{if(e.pointerType!=="mouse"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--tilt",((e.clientX-r.left)/r.width*8-4)+"deg")}} onPointerLeave={()=>stage.current?.style.setProperty("--tilt","0deg")}>
 <div className="folder-object">
 <div className="folder-back"/>
 <div className="prints">{sheets.slice(0,4).map((sheet,i)=><button key={sheet.image} className="print" style={{"--i":i,"--col":i%2,"--row":Math.floor(i/2)} as React.CSSProperties} disabled={!open} onClick={()=>setSelected(sheet)} aria-label={'View '+sheet.title}><img src={sheet.image} alt={sheet.alt||sheet.title} loading="lazy"/><span>{sheet.title}</span><small>{sheet.detail}</small></button>)}</div>
 <button className="folder-cover" onClick={toggle} aria-expanded={open} tabIndex={open?-1:0}><Paperclip className="paperclip" aria-hidden="true"/><div><h3>{title}</h3><p>{subtitle}</p><p>{line}</p></div><footer><span>{footer}</span><em>{wordmark}</em></footer></button>
 <div className="binder" aria-hidden="true"/>
 </div>
 <button className="folder-toggle" aria-expanded={open} onClick={toggle}>{open?closeLabel:openLabel}</button>
 <dialog ref={dialog} className="art-dialog" onClose={()=>setSelected(null)} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><button onClick={()=>dialog.current?.close()} aria-label="Close artwork"><X/></button>{selected&&<><img src={selected.image} alt={selected.alt||selected.title}/><p>{selected.title}</p></>}</dialog>
 </div>
}
export default FrostedFolderLookbook
