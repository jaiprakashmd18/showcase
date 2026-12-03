import { useEffect, useRef } from "react"
export function VignetteBloom({src}:{src:string}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
  const canvas=ref.current!,ctx=canvas.getContext("2d")
  if(!ctx)return
  let frame=0,disposed=false
  const image=new Image()
  const reduced=matchMedia("(prefers-reduced-motion: reduce)")
  const sample=document.createElement("canvas"),sc=sample.getContext("2d",{willReadFrequently:true})!
  let data:Uint8ClampedArray,cols=0,rows=0
  const resize=()=>{
   if(!image.naturalWidth)return
   const w=Math.round(canvas.clientWidth),h=Math.round(canvas.clientHeight)
   canvas.width=w;canvas.height=h;sample.width=w;sample.height=h
   const scale=Math.max(w/image.width,h/image.height)
   sc.drawImage(image,(w-image.width*scale)/2,(h-image.height*scale)/2,image.width*scale,image.height*scale)
   data=sc.getImageData(0,0,w,h).data;cols=Math.ceil(w/16);rows=Math.ceil(h/16)
  }
  const render=(time:number)=>{
   if(disposed)return
   const w=canvas.width,h=canvas.height
   ctx.fillStyle="#0b1210";ctx.fillRect(0,0,w,h)
   if(data)for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const rgb=[0,0,0];let count=0
    for(let py=y*16;py<Math.min(h,y*16+16);py++)for(let px=x*16;px<Math.min(w,x*16+16);px++){const k=(py*w+px)*4;rgb.forEach((_,c)=>rgb[c]+=data[k+c]);count++}
    const wave=reduced.matches?1:1+Math.sin(x*.17+y*.12-time*.001)*.12
    const color=rgb.map(v=>Math.max(0,Math.min(255,((v/count+12-128)*1.15+128)*wave)))
    ctx.fillStyle='rgb('+color.join(',')+')';ctx.fillRect(x*16,y*16,16,16)
   }
   ctx.save();ctx.globalCompositeOperation="screen";ctx.globalAlpha=.25;ctx.filter="blur(12px)";ctx.drawImage(canvas,0,0);ctx.restore()
   const vignette=ctx.createRadialGradient(w/2,h/2,Math.min(w,h)*.15,w/2,h/2,Math.max(w,h)*.65)
   vignette.addColorStop(0,"transparent");vignette.addColorStop(1,"rgba(0,0,0,.76)");ctx.fillStyle=vignette;ctx.fillRect(0,0,w,h)
   if(!reduced.matches)frame=requestAnimationFrame(render)
  }
  const ro=new ResizeObserver(()=>{resize();if(reduced.matches)render(0)})
  image.onload=()=>{resize();render(0);ro.observe(canvas)}
  image.src=src
  const change=()=>{cancelAnimationFrame(frame);render(0)}
  reduced.addEventListener("change",change)
  return()=>{disposed=true;cancelAnimationFrame(frame);ro.disconnect();reduced.removeEventListener("change",change)}
 },[src])
 return <canvas ref={ref} aria-label="Animated mosaic study of GlobalChat artwork" role="img"/>
}
