if(!activeEdition){document.querySelector('main').innerHTML='<section class="archive-note"><h2>未找到这一期</h2><p>期号不存在，请从归档目录选择。</p><a href="archive.html">查看期刊归档</a></section>'}else{
const $=s=>document.querySelector(s), cats=['全部','学习与办公','编程辅助','图像与视频','其他']
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let favorites={},only=false,cat='全部',latest=false
try{
 const saved=localStorage.getItem('zx.saved.v2')
 if(saved){favorites=JSON.parse(saved)||{}}
 else{
  const legacy=JSON.parse(localStorage.getItem('zx.saved.v1'))||{}
  for(const [id,item] of Object.entries(legacy)){
   const matches=e=>e.articles.some(a=>a.id===id)
   const edition=weeklyLibrary.editions.find(e=>e.id!==weeklyLibrary.currentEdition&&matches(e))||weeklyLibrary.editions.find(matches)
   if(edition){
    const event=edition.groups.find(g=>g.reports.some(a=>a.id===id))
    const article=event?event.reports[0]:edition.articles.find(a=>a.id===id)
    favorites[edition.id+'/'+article.id]={...article,editionId:edition.id,event}
   }else{favorites['legacy/'+id]={...item,editionId:'legacy',legacyMissing:true}}
  }
  if(Object.keys(legacy).length)localStorage.setItem('zx.saved.v2',JSON.stringify(favorites))
 }
}catch{}
const icon=id=>'<svg class="icon"><use href="#'+id+'"/></svg>'
const md=s=>s.slice(5,10).replace('-','.')
const info=a=>'<div class="meta"><span class="tag t'+cats.indexOf(a.category)+'">'+esc(a.category)+'</span>'+esc(a.source)+'<i></i>'+esc(a.date.slice(0,10))+'</div>'
const link=a=>a.legacyMissing?(/^https:\/\/(blog\.google|huggingface\.co)\//.test(a.url||'')?'<a href="'+esc(a.url)+'" target="_blank" rel="noopener noreferrer">查看收藏原文</a>':'<span>旧版收藏暂缺站内正文</span>'):'<a href="'+editionHref(a.id,a.editionId||activeEdition.id,demoMode)+'">阅读全文</a>'
const enrich=a=>{const g=a.beginner||beginnerGuides[a.id];return g?{...a,title:g.title,summary:g.summary,level:g.level,previousTitle:a.title}:a}
const readingLevel=a=>(a.level?'<span class="reading-level">'+esc(a.level)+'</span>':'')+(a.review?.status==='needs_review'?'<span class="review-badge">自动复核待核对 · 仅供预览</span>':'')
const saveKey=a=>(a.editionId||activeEdition.id)+'/'+a.id
const data=()=>({...favorites,...Object.fromEntries(weeklyLibrary.editions.flatMap(e=>e.groups.map(g=>{const a={...g.reports[0],editionId:e.id,event:e.id===activeEdition.id?(activeGroups.find(x=>x.primaryId===g.primaryId)||g):g};return [saveKey(a),enrich(a)]})))})
const sources=[...new Set(issue.items.map(a=>a.source))]
const selector=$('#source-filter')
for(const name of sources)selector.add(new Option(name,name))
selector.onchange=()=>render()
$('.sources').textContent=(issue.items.length-issue.items.filter(a=>a.brief).length)+' 篇长文 · '+issue.items.filter(a=>a.brief).length+' 条快讯'
if($('#coverage'))$('#coverage').textContent=activeEdition.generation?.sourceHealth && Object.values(activeEdition.generation.sourceHealth).some(x=>x.status==='failed')?'部分来源暂时无法获取。':''
function render(){
 selector.hidden=only
 const q=$('input').value.trim().toLowerCase()
 const savedRows=only?data():{}
 const rows=(only?Object.keys(favorites).map(k=>enrich(savedRows[k])):issue.items.map(enrich)).filter(a=>(only||!selector.value||a.source===selector.value)&&(cat==='全部'||cat===a.category)&&[a.title,a.summary,a.original,a.previousTitle||'',a.term,a.source,a.category].join(' ').toLowerCase().includes(q))
 if(latest)rows.sort((a,b)=>b.date.localeCompare(a.date))
 $('#tabs').innerHTML=cats.map(c=>'<button aria-pressed="'+(c===cat)+'" class="'+(c===cat?'on':'')+'">'+c+'</button>').join('')
 $('#home').classList.toggle('on',!only);$('#saved').classList.toggle('on',only)
 $('#heading').textContent=only?'我的收藏':q?'搜索结果':cat==='全部'?(activeEdition.id===weeklyLibrary.currentEdition?'本周精选':'当期精选'):cat
 $('#count').textContent=rows.length+' 条资讯'
 $('#order span').textContent=latest?'最新发布':'精选优先'
 $('#order').setAttribute('aria-label',latest?'切换为精选优先':'切换为最新发布')
 $('#list').innerHTML=rows.map((a,index)=>'<article class="'+(a.id===issue.items[0]?.id?'lead':'')+'">'+'<div class="article-index" aria-hidden="true">'+String(index+1).padStart(2,'0')+'</div>'+'<div class="copy">'+info(a)+readingLevel(a)+'<h3><button data-open="'+saveKey(a)+'">'+esc(a.title)+'</button></h3><p>'+esc(a.summary)+'</p><div class="tail"><span>阅读详情</span>'+link(a)+'</div>'+reportsHtml(a,esc)+'</div><button class="mark" aria-label="'+(favorites[saveKey(a)]?'取消收藏':'收藏文章')+'" aria-pressed="'+!!favorites[saveKey(a)]+'" data-save="'+saveKey(a)+'">'+icon('save')+'</button></article>').join('')||'<div id="empty">'+(only&&!Object.keys(favorites).length?'还没有收藏，点击文章的书签即可保存在本机。':'暂无匹配资讯，请调整关键词或分类。')+'<br><button id="clear">查看全部资讯</button></div>'
}
const modal=$('dialog')
function show(a){
 const g=a?(a.beginner||beginnerGuides[a.id]):null
 if(g){
  $('#content').innerHTML=info(a)+readingLevel(a)+'<h2 id="title">'+esc(g.title)+'</h2>'+beginnerSections(g)+reportsHtml(a,esc)+'<div class="tail">'+link(a)+'</div><small>中文整理，尚未逐段核验，请结合原文阅读。</small>'
  modal.showModal();modal.scrollTop=0;return
 }
 $('#content').innerHTML=a?info(a)+'<h2 id="title">'+esc(a.title)+'</h2><small>'+esc(a.original)+'</small><h3>原文摘要</h3><p>'+esc(a.summary)+'</p><details><summary>术语解释 · '+esc(a.term)+'</summary><p>'+esc(a.definition)+'</p></details><details open><summary>应用建议</summary><p>'+esc(a.advice)+'</p></details><p>价格 · '+esc(a.price)+'<br>地区 · '+esc(a.region)+'<br>使用条件 · '+esc(a.conditions)+'</p>'+link(a)+'<small>人工智能辅助整理，具体信息请以原文为准。</small>':'<h2 id="title">关于智讯周报</h2><p>每周一早上 8 点按北京时间截取过去七天的资讯，精选长文和快讯合计最多 49 条。</p><h3>本期来源</h3><p>'+sources.map(esc).join(' · ')+'</p><p>本机运行 DeepSeek R1 8B，自动整理和复核。未经人工逐段核验，厂商说法未经独立测评。</p><p>搜索与收藏在浏览器内完成。清除站点数据会删除收藏。</p><p class="credit">界面优化采用 unslop，由 <a href="https://heydamir.design/unslop" target="_blank" rel="noopener noreferrer">Damir Sokolovsky</a> 创作，依据 CC BY 4.0 使用</p>'
 modal.showModal();modal.scrollTop=0
}
function reset(saved){selector.value='';only=saved;cat='全部';$('input').value='';render()}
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
 try{localStorage.setItem('zx.saved.v2',JSON.stringify(favorites))}catch{alert('浏览器未允许保存，收藏仅本次有效。')}
 render()
}
const now=new Date(issue.updated),start=new Date(+now-7*86400000+28800000).toISOString()
$('#period').textContent=issue.updated.slice(0,4)+' / '+md(activeEdition.generation?.windowStart||start)+' — '+md(activeEdition.generation?.windowEnd||issue.updated)
let stale=Date.now()-now>7*86400000
$('#time').textContent=(stale?'往期周报 · ':'更新于 ')+issue.updated.slice(0,16).replace('T',' ')
$('#time').classList.toggle('old',stale)
const params=new URLSearchParams(location.search)
const qp=params.get('q');if(qp)$('input').value=qp
if(params.get('view')==='saved')only=true
render()
if(params.get('view')==='about')show()


$('#edition-title').textContent=activeEdition.title
if(activeEdition.generation?.windowStart){
 const rangeNote=document.createElement('small')
 const fmt=value=>value.slice(5,16).replace('T',' ')
 rangeNote.textContent='采集范围 '+fmt(activeEdition.generation.windowStart)+' — '+fmt(activeEdition.generation.windowEnd)+'（北京时间）'
 $('#edition-title').after(rangeNote)
}
const total=activeGroups.reduce((n,g)=>n+g.reports.length,0)
$('#event-stats').textContent=activeGroups.length+' 条资讯 · '+sources.length+' 个来源'
const demoUrl=new URLSearchParams({edition:activeEdition.id,...(demoMode?{}:{demo:'1'})})
$('#demo-link').href='?'+demoUrl
$('#demo-link').textContent=demoMode?'退出合并演示':'试试看重复条目合并'
if(demoMode){$('#demo-notice').hidden=false;$('#demo-notice').textContent='演示模式 · 额外加入一条首篇文章的重复链接，内容和来源不变。它已并入第一条事件，不会作为新报道发布。展开第一条下方的“已合并”即可查看。'}

}
