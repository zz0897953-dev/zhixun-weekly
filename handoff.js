;(()=>{
 let busy=false,pass=null
 document.addEventListener('click',async e=>{
  const a=e.target.closest('a[href]')
  if(!a||a===pass||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.hasAttribute('download')||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const external=a.protocol==='https:'&&a.target==='_blank'
  if(!external)return
  e.preventDefault()
  if(busy)return
  busy=true
  const host=a.closest('dialog[open]')||document.body
  const panel=document.createElement('div')
  panel.className='transfer'
  panel.setAttribute('aria-hidden','true')
  const start=a.getBoundingClientRect()
  const title=a.closest('article')?.querySelector('h3')||host.querySelector('#paperTitle,#article-title,#title,.story h1')
  const block=document.createElement('div')
  const label=document.createElement('small'),heading=document.createElement('strong')
  label.textContent=a.hostname.replace(/^www\./,'')+'　↗'
  heading.textContent=title?.innerText.replaceAll('\n','')||'智讯周报'
  block.append(label,heading);panel.append(block);host.append(panel)
  const end=label.getBoundingClientRect()
  const ease='cubic-bezier(.22,.75,.22,1)'
  panel.animate([{opacity:0},{opacity:1}],{duration:175,easing:'ease-out'})
  const offset=Math.min(100,Math.max(-100,start.top-end.top))
  label.animate([{opacity:.25,transform:'translateY('+offset+'px)'},{opacity:1,transform:'none'}],{duration:290,easing:ease})
  const slide=heading.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:345,easing:ease})
  await slide.finished.catch(()=>{})
  if(a.isConnected&&(!host.matches('dialog')||host.open)){
   pass=a
   try{a.click()}finally{pass=null}
  }
  busy=false
  function clear(){
   panel.animate([{opacity:1},{opacity:0,transform:'translateY(-12px)'}],{duration:180,easing:'ease-out'}).finished.finally(()=>panel.remove())
  }
  if(document.hidden)document.addEventListener('visibilitychange',clear,{once:true})
  else clear()
 })
 window.addEventListener('pageshow',()=>{document.querySelectorAll('.transfer').forEach(el=>el.remove());busy=false})
})()

if(isSecureContext&&location.protocol!=='file:'&&'serviceWorker' in navigator){
 navigator.serviceWorker.register('./weekly-sw.js').then(()=>navigator.serviceWorker.ready)
 .then(reg=>reg.active?.postMessage('update-weekly')).catch(()=>{})
}
