/* The only content input is library-data.js, generated from edition snapshots. */
const libraryParams = new URLSearchParams(location.search)
const requestedEdition = libraryParams.get('edition') || weeklyLibrary.currentEdition
const activeEdition = weeklyLibrary.editions.find(e => e.id === requestedEdition)
const demoMode = libraryParams.get('demo') === '1' && !!activeEdition?.demoGroups
const activeGroups = activeEdition ? structuredClone(demoMode ? activeEdition.demoGroups : activeEdition.groups) : []
const issue = {updated: activeEdition?.updated || '', items: activeGroups.map(g => ({...g.reports[0], editionId: activeEdition.id, event: g}))}
const beginnerGuides = Object.fromEntries((activeEdition?.articles || []).map(a => [a.id, a.beginner]))
const articleDetails = Object.fromEntries((activeEdition?.articles || []).map(a => [a.id, a.detail]))
const editionHref = (id, editionId, demo=false) => 'article.html?' + new URLSearchParams({id, edition:editionId, ...(demo?{demo:'1'}:{})})
function reportsHtml(a, escape) {
 const group = a.event || activeGroups.find(g => g.reports.some(r => r.id === a.id))
 if (!group || group.reports.length < 2) return ''
 return '<details class="event-sources"><summary>已合并 ' + group.reports.length + ' 条报道 · ' + escape(group.reason) + '</summary><p>正文采用主条目，其他条目保留在下方供核对。</p><ul>' + group.reports.map((r,i) => '<li><strong>' + (i===0?'主条目':'合并条目') + (r.demo?' · 演示副本':'') + '</strong><span>' + escape(r.source) + ' · ' + escape(r.original) + '</span><a href="' + escape(r.url) + '" target="_blank" rel="noopener noreferrer">查看来源</a></li>').join('') + '</ul></details>'
}
