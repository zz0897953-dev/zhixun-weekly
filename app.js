const $=s=>document.querySelector(s), cats=['全部','学习与办公','编程辅助','图像与视频','其他']
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let favorites={},only=false,cat='全部',latest=false
try{favorites=JSON.parse(localStorage.getItem('zx.saved.v1'))||{}}catch{}
const icon=id=>'<svg class="icon"><use href="#'+id+'"/></svg>'
const md=s=>s.slice(5,10).replace('-','.')
const columns=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function art(kind){
 let colors=['#072455','#085ada','#48ecff','#38a1ff'],shape=''
 if(kind==='scan'){
 shape=columns(19,i=>{let r=9+i*4.5
 return '<ellipse cx="180" cy="108" rx="'+r+'" ry="'+r*1.12+'" stroke="url(#rain)" stroke-width="3.1" stroke-dasharray="'+(r*3.5)+' '+(r*.29)+' '+r*2+' '+r*.65+'" transform="rotate('+(25+Math.sin(i*.66)*32)+' 180 108)"/>'})
 +'<path d="M65 64V42H88M272 42H295V64M65 146V168H88M272 168H295V146" stroke="white" stroke-width="3"/><path d="M18 112H342" stroke="#9effff" stroke-width="9" filter="url(#glow)"/><path d="M18 112H342" stroke="#e0ffff" stroke-width="2"/>'
 }else if(kind==='voice'||kind==='speech'){
 colors=kind==='voice'?['#1a1045','#6d2cec','#48eeff','#ff9bd9']:['#003d50','#009fac','#8affc2','#fff']
 shape=columns(54,i=>'<path d="M-5 '+(90+i*.6)+' Q50 '+(20+i*3)+' 100 110 T190 105 T290 90 T370 118" stroke="url(#rain)" transform="rotate('+(i-26)*.57+' 180 105)" opacity=".67"/>')
 }else if(kind==='code'||kind==='game'){
 colors=kind==='code'?['#0b134a','#4255ea','#6ae8ff','#c2d6ff']:['#025564','#04b0ae','#85ffc6','#fff6a5']
 shape='<g transform="translate(80 39) rotate(-6 100 65)"><rect width="200" height="137" rx="16" fill="#132453" stroke="#aafaff" stroke-width="2"/><path d="M0 30H200" stroke="#a4ddff"/>'+columns(3,i=>'<circle fill="'+['#ff797f','#ffd96c','#30e8bf'][i]+'" cx="'+(18+14*i)+'" cy="16" r="4"/>')+'<path stroke="url(#rain)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M70 60L45 81L70 102M130 60L155 81L130 102M110 52L90 110"/></g>'
 }else{
 colors=kind==='live'?['#0f49cb','#618fff','#91fbff','#fff']:['#131f4d','#673fdd','#54f0ff','#fface3']
 shape=columns(28,i=>'<ellipse cx="180" cy="105" rx="92" ry="43" stroke="url(#rain)" stroke-width="2" transform="rotate('+i*6.43+' 180 105)"/>')
 }
 return '<div class="art" aria-hidden="true"><svg viewBox="0 0 360 210" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bg" x2="1" y2=".6"><stop stop-color="'+colors[0]+'"/><stop offset="1" stop-color="'+colors[1]+'"/></linearGradient><linearGradient id="rain" x2="1" y2=".4"><stop stop-color="'+colors[2]+'"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="'+colors[3]+'"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="5"/></filter><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle r=".9" fill="#fff" opacity=".32" cx="2" cy="2"/></pattern></defs><rect width="360" height="210" fill="url(#bg)"/><rect width="360" height="210" fill="url(#dots)"/><g fill="none">'+shape+'</g></svg></div>'
}
const info=a=>'<div class="meta"><span class="tag t'+cats.indexOf(a.category)+'">'+esc(a.category)+'</span>'+esc(a.source)+'<i></i>'+esc(a.date.slice(0,10))+'</div>'
const link=a=>/^https:\/\/(blog\.google|huggingface\.co)\//.test(a.url)?'<a href="'+esc(a.url)+'" target="_blank" rel="noopener noreferrer">查看原文</a>':''
const data=()=>({...favorites,...Object.fromEntries(issue.items.map(a=>[a.id,a]))})
function render(){
 const q=$('input').value.trim().toLowerCase()
 const rows=(only?Object.keys(favorites).map(k=>data()[k]):issue.items).filter(a=>(cat==='全部'||cat===a.category)&&[a.title,a.summary,a.original,a.term,a.source,a.category].join(' ').toLowerCase().includes(q))
 if(latest)rows.sort((a,b)=>b.date.localeCompare(a.date))
 $('#tabs').innerHTML=cats.map(c=>'<button aria-pressed="'+(c===cat)+'" class="'+(c===cat?'on':'')+'">'+c+'</button>').join('')
 $('#home').classList.toggle('on',!only);$('#saved').classList.toggle('on',only)
 $('#heading').textContent=only?'我的收藏':q?'搜索结果':cat==='全部'?'本周精选':cat
 $('#count').textContent=rows.length+' 篇'
 $('#order span').textContent=latest?'最新发布':'精选优先'
 $('#order').setAttribute('aria-label',latest?'切换为精选优先':'切换为最新发布')
 $('#list').innerHTML=rows.map(a=>'<article>'+art(a.art).replaceAll('id="','id="'+a.id).replaceAll('url(#','url(#'+a.id)+'<div class="copy">'+info(a)+'<h3><button data-open="'+a.id+'">'+esc(a.title)+'</button></h3><p>'+esc(a.summary)+'</p><div class="tail"><span>阅读详情</span>'+link(a)+'</div></div><button class="mark" aria-label="'+(favorites[a.id]?'取消收藏':'收藏文章')+'" aria-pressed="'+!!favorites[a.id]+'" data-save="'+a.id+'">'+icon('save')+'</button></article>').join('')||'<div id="empty">'+(only&&!Object.keys(favorites).length?'还没有收藏，点击文章的书签即可保存在本机。':'暂无匹配资讯，请调整关键词或分类。')+'<br><button id="clear">查看全部资讯</button></div>'
}
const modal=$('dialog')
function show(a){
 $('#content').innerHTML=a?info(a)+'<h2 id="title">'+esc(a.title)+'</h2><small>'+esc(a.original)+'</small><h3>原文摘要</h3><p>'+esc(a.summary)+'</p><details><summary>术语解释 · '+esc(a.term)+'</summary><p>'+esc(a.definition)+'</p></details><details open><summary>应用建议</summary><p>'+esc(a.advice)+'</p></details><p>价格 · '+esc(a.price)+'<br>地区 · '+esc(a.region)+'<br>使用条件 · '+esc(a.conditions)+'</p>'+link(a)+'<small>人工智能辅助整理，具体信息请以原文为准。</small>':'<h2 id="title">关于智讯周报</h2><p>为大学生整理一周内值得关注的 AI 工具与应用教程。按上海时间向前取 7 天，最多选出 8 篇。</p><h3>资讯来源</h3><p><a href="https://blog.google/technology/ai/">Google AI</a> · <a href="https://huggingface.co/blog">Hugging Face 社区博客</a></p><p>本机运行 DeepSeek R1 8B，辅助翻译、分类与摘要。编辑核对后发布。仅覆盖上述来源，厂商说法未经独立测评。</p><p>搜索与收藏在浏览器内完成。清除站点数据会删除收藏。</p>'
 modal.showModal();modal.scrollTop=0
}
function reset(saved){only=saved;cat='全部';$('input').value='';render()}
$('#tabs').onclick=e=>{if(e.target.tagName==='BUTTON'){cat=e.target.textContent;render();$('#tabs .on').focus({preventScroll:true})}}
$('#order').onclick=()=>{latest=!latest;render()}
$('#home').onclick=()=>reset(false);$('#saved').onclick=()=>reset(true)
$('#about').onclick=()=>show();$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
$('input').oninput=render
$('#list').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.id==='clear')return reset(false)
 if(b.dataset.open)return show(data()[b.dataset.open])
 const id=b.dataset.save
 if(favorites[id])delete favorites[id];else favorites[id]=data()[id]
 try{localStorage.setItem('zx.saved.v1',JSON.stringify(favorites))}catch{alert('浏览器未允许保存，收藏仅本次有效。')}
 render()
}
const now=new Date(issue.updated),start=new Date(+now-7*86400000+28800000).toISOString()
$('#period').textContent=issue.updated.slice(0,4)+' / '+md(start)+' — '+md(issue.updated)
let stale=Date.now()-now>7*86400000
$('#time').textContent=(stale?'往期周报 · ':'更新于 ')+issue.updated.slice(0,16).replace('T',' ')
$('#time').classList.toggle('old',stale)
render()

