/* 详情页渲染：按 id 从 issue.items 取标题/来源/日期，从 articleDetails 取中文整理。
 * 数据缺失、内容获取或翻译失败时，给出清晰提示，不直接外跳。
 */
const $d = s => document.querySelector(s)
const escD = x => String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const cats = ['全部','学习与办公','编程辅助','图像与视频','其他']
const catsOf = a => cats.indexOf(a.category)

function fail(title, msg) {
  $d('#article-head').hidden = true
  $d('#article-body').hidden = true
  const box = $d('#article-error')
  box.hidden = false
  box.innerHTML = '<h2>' + escD(title) + '</h2><p>' + escD(msg) + '</p>' +
    '<p>你可以返回首页，从其他条目重新进入。</p>' +
    '<a href="index.html">← 返回本周资讯</a>'
}

function blockHtml(b) {
  const v = escD(b.v == null ? '' : b.v)
  switch (b.t) {
    case 'h': return '<h2>' + v + '</h2>'
    case 'ul': return '<ul>' + (b.v || []).map(x => '<li>' + escD(x) + '</li>').join('') + '</ul>'
    case 'note': return '<p class="note">' + v + '</p>'
    case 'lead': return '<p class="lead">' + v + '</p>'
    default: return '<p>' + v + '</p>'
  }
}

function init() {
  const id = new URLSearchParams(location.search).get('id')
  navHighlight()

  if (typeof issue === 'undefined' || !Array.isArray(issue.items)) {
    return fail('内容暂时无法显示', '资讯列表未能加载，请稍后重试或返回首页。')
  }
  if (!id) return fail('未指定文章', '链接中没有文章编号，请从首页的“阅读全文”入口重新进入。')

  if (!activeEdition) return fail('未找到这一期', '请从往期归档选择存在的期号。')
  const raw = activeEdition.articles.find(x => x.id === id)
  const a = raw ? {...raw, editionId:activeEdition.id} : null
  if (!a) return fail('未找到这篇文章', '文章编号 ' + id + ' 不存在，可能链接已失效或该期周报已更新。')

  let d
  try {
    d = (typeof articleDetails !== 'undefined') ? articleDetails[id] : null
  } catch (e) { d = null }

  if (!d || d.status !== 'ok' || !Array.isArray(d.blocks) || d.blocks.length === 0) {
    return fail('原文内容获取或翻译失败',
      '「' + a.title + '」的原文正文暂时无法显示，可能是来源站点无法访问或翻译未完成。本站没有跳转到外部网页，请稍后重试或返回首页浏览其他条目。')
  }

  const g=beginnerGuides[a.id]
  document.title = (g ? g.title : a.title) + ' · 智讯周报'
  $d('#article-meta').innerHTML =
    '<span class="tag t' + catsOf(a) + '">' + escD(a.category) + '</span>' + escD(a.source) +
    '<i></i>' + escD((a.date || '').slice(0, 10))

  $d('#article-title').textContent = g ? g.title : a.title
  $d('#article-original').textContent = '原始标题 · ' + a.original
  $d('#article-level').textContent = g ? g.level : '中文整理'
  const body = d.blocks.map(blockHtml).join('')
  const original = escD(a.url || '')
  const official = /^https:\/\/(blog\.google|huggingface\.co)\//.test(a.url || '') ? '<a href="' + original + '" target="_blank" rel="noopener noreferrer">访问官方原文</a>' : ''
  const reviewHtml=a.review?.status==='needs_review'?'<section class="review-notice"><h2>自动复核有待核对点</h2><p>此条目仅供本地预览，当前发布程序不会将它自动上传。下列意见来自本地模型，也可能误判。</p><ul>'+a.review.issues.map(x=>'<li>'+escD(x.claim)+'<br>'+escD(x.reason)+'</li>').join('')+'</ul></section>':''
  const glossaryHtml=a.glossarySources&&Object.keys(a.glossarySources).length?'<section class="glossary-sources"><h3>术语背景来源</h3>'+Object.entries(a.glossarySources).map(([term,url])=>'<p><a href="'+escD(url)+'" target="_blank" rel="noopener noreferrer">'+escD(term)+' 官方说明</a></p>').join('')+'</section>':''
  $d('#article-body').innerHTML = reviewHtml+(g ? beginnerSections(g) : '')+glossaryHtml +
    '<details class="advanced-reading"><summary>深入阅读 · 展开原有中文整理</summary><p class="advanced-note">以下保留原有长文，包含较多技术术语，尚未逐段核验。</p>' + body + '</details>' +
    reportsHtml(a,escD) + '<div class="detail-source"><h3>原文出处</h3>' +
    '<p>来源：' + escD(d.sourceLabel || a.source) + (d.published ? ' · 发布于 ' + escD(d.published) : '') + '</p>' +
    '<p>' + official + '</p><p class="source-url">' + original + '</p>' +
    (d.translatedAt ? '<p>中文整理于 ' + escD(d.translatedAt) + '，尚未逐段核验。</p>' : '') +
    '<p>本页为中文整理，不代表发布方中文全文；具体信息以官方原文为准。</p>' +
    '<a class="back" href="index.html">← 返回本周资讯</a></div>'

  $d('#article-head').hidden = false
  $d('#article-body').hidden = false
}

function navHighlight() {
  document.querySelectorAll('nav a').forEach(el => {
    const t = el.getAttribute('href')
    if ((t === 'index.html' && !location.search) || (t === 'index.html?view=saved' && location.search.includes('view=saved')) ||
        (t === 'index.html?view=about' && location.search.includes('view=about'))) el.classList.add('on')
  })
}

init()

if(activeEdition){
 document.querySelectorAll('a[href="index.html"]').forEach(a=>{a.href='index.html?'+new URLSearchParams({edition:activeEdition.id,...(demoMode?{demo:'1'}:{})});if(a.classList.contains('detail-back')||a.classList.contains('back'))a.textContent='← 返回这一期'})
}
