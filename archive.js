const archiveEsc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
document.querySelector('#archive-explanation').textContent = weeklyLibrary.editions.length===1 ? '目前只有 2026 年 12 月 14 日这一期可确认的内容，因此目录仅展示这一期。界面修改备份不作为往期周报。以后导入新一期时，完整保留上一期的摘要、新手解释和深入阅读正文。' : '按期保留发布时的摘要、新手解释、深入阅读正文和来源。阅读旧刊时，内容保持为当时的版本，使用条件请结合最新官方信息核实。'
document.querySelector('#archive-count').textContent = weeklyLibrary.editions.length + ' 期'
document.querySelector('#archive-list').innerHTML = weeklyLibrary.editions.map(e => {
 const current=e.id===weeklyLibrary.currentEdition
 const categories=[...new Set(e.articles.map(a=>a.category))]
 return '<section class="archive-card"><div><span class="edition-state">'+(current?'最新一期':'已归档')+'</span><h2><a href="index.html?edition='+encodeURIComponent(e.id)+'">'+archiveEsc(e.title)+'</a></h2><p>更新于 '+archiveEsc(e.updated.slice(0,16).replace('T',' '))+' · '+e.articles.length+' 条报道 / '+e.groups.length+' 个事件</p><div class="archive-categories">'+categories.map(c=>'<span>'+archiveEsc(c)+'</span>').join('')+'</div></div><a class="edition-read" href="index.html?edition='+encodeURIComponent(e.id)+'">阅读这一期 →</a></section>'
}).join('')
