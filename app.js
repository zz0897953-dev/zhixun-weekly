const $=s=>document.querySelector(s), cats=['全部','学习与办公','编程辅助','图像与视频','其他']
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let favorites={},only=false,cat='全部',latest=false
try{favorites=JSON.parse(localStorage.getItem('zx.saved.v1'))||{}}catch{}
const icon=id=>'<svg class="icon"><use href="#'+id+'"/></svg>'
const md=s=>s.slice(5,10).replace('-','.')
const info=a=>'<div class="meta"><span class="tag t'+cats.indexOf(a.category)+'">'+esc(a.category)+'</span>'+esc(a.source)+'<i></i>'+esc(a.date.slice(0,10))+'</div>'
const link=a=>'<a href="article.html?id='+encodeURIComponent(a.id)+'">阅读全文</a>'
const enrich=a=>{const g=beginnerGuides[a.id];return g?{...a,title:g.title,summary:g.summary,level:g.level,previousTitle:a.title}:a}
const readingLevel=a=>a.level?'<span class="reading-level">'+esc(a.level)+'</span>':''
const data=()=>({...favorites,...Object.fromEntries(issue.items.map(a=>[a.id,enrich(a)]))})
function render(){
 const q=$('input').value.trim().toLowerCase()
 const rows=(only?Object.keys(favorites).map(k=>enrich(data()[k])):issue.items.map(enrich)).filter(a=>(cat==='全部'||cat===a.category)&&[a.title,a.summary,a.original,a.previousTitle||'',a.term,a.source,a.category].join(' ').toLowerCase().includes(q))
 if(latest)rows.sort((a,b)=>b.date.localeCompare(a.date))
 $('#tabs').innerHTML=cats.map(c=>'<button aria-pressed="'+(c===cat)+'" class="'+(c===cat?'on':'')+'">'+c+'</button>').join('')
 $('#home').classList.toggle('on',!only);$('#saved').classList.toggle('on',only)
 $('#heading').textContent=only?'我的收藏':q?'搜索结果':cat==='全部'?'本周精选':cat
 $('#count').textContent=rows.length+' 篇'
 $('#order span').textContent=latest?'最新发布':'精选优先'
 $('#order').setAttribute('aria-label',latest?'切换为精选优先':'切换为最新发布')
 $('#list').innerHTML=rows.map(a=>'<article class="'+(a.id===issue.items[0].id?'lead':'')+'">'+'<div class="article-index" aria-hidden="true">'+String(issue.items.findIndex(x=>x.id===a.id)+1).padStart(2,'0')+'</div>'+'<div class="copy">'+info(a)+readingLevel(a)+'<h3><button data-open="'+a.id+'">'+esc(a.title)+'</button></h3><p>'+esc(a.summary)+'</p><div class="tail"><span>阅读详情</span>'+link(a)+'</div></div><button class="mark" aria-label="'+(favorites[a.id]?'取消收藏':'收藏文章')+'" aria-pressed="'+!!favorites[a.id]+'" data-save="'+a.id+'">'+icon('save')+'</button></article>').join('')||'<div id="empty">'+(only&&!Object.keys(favorites).length?'还没有收藏，点击文章的书签即可保存在本机。':'暂无匹配资讯，请调整关键词或分类。')+'<br><button id="clear">查看全部资讯</button></div>'
}
const modal=$('dialog')
function show(a){
 const g=a?beginnerGuides[a.id]:null
 if(g){
  $('#content').innerHTML=info(a)+readingLevel(a)+'<h2 id="title">'+esc(g.title)+'</h2>'+beginnerSections(g)+'<div class="tail">'+link(a)+'</div><small>中文整理，尚未逐段核验，请结合官方原文阅读。</small>'
  modal.showModal();modal.scrollTop=0;return
 }
 $('#content').innerHTML=a?info(a)+'<h2 id="title">'+esc(a.title)+'</h2><small>'+esc(a.original)+'</small><h3>原文摘要</h3><p>'+esc(a.summary)+'</p><details><summary>术语解释 · '+esc(a.term)+'</summary><p>'+esc(a.definition)+'</p></details><details open><summary>应用建议</summary><p>'+esc(a.advice)+'</p></details><p>价格 · '+esc(a.price)+'<br>地区 · '+esc(a.region)+'<br>使用条件 · '+esc(a.conditions)+'</p>'+link(a)+'<small>人工智能辅助整理，具体信息请以原文为准。</small>':'<h2 id="title">关于智讯周报</h2><p>为大学生整理一周内值得关注的 AI 工具与应用教程。按上海时间向前取 7 天，最多选出 8 篇。</p><h3>资讯来源</h3><p><a href="https://blog.google/technology/ai/">Google AI</a> · <a href="https://huggingface.co/blog">Hugging Face 社区博客</a></p><p>本机运行 DeepSeek R1 8B，辅助翻译、分类与摘要。编辑核对后发布。仅覆盖上述来源，厂商说法未经独立测评。</p><p>搜索与收藏在浏览器内完成。清除站点数据会删除收藏。</p><p class="credit">界面优化采用 unslop，由 <a href="https://heydamir.design/unslop" target="_blank" rel="noopener noreferrer">Damir Sokolovsky</a> 创作，依据 CC BY 4.0 使用</p>'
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
const params=new URLSearchParams(location.search)
const qp=params.get('q');if(qp)$('input').value=qp
if(params.get('view')==='saved')only=true
render()
if(params.get('view')==='about')show()

