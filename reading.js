const beginnerEsc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function beginnerSections(g) {
 const e=beginnerEsc
 if(g.level==='快讯'&&g.extended)return '<section class="beginner-one"><h2>摘要</h2><p>'+e(g.one)+'</p></section><section class="advanced-reading expanded-note"><h2>更多细节</h2><p>'+e(g.changes[0])+'</p></section>'
 if(g.level==='快讯')return '<section class="beginner-one"><h2>快讯</h2><p>'+e(g.one)+'</p></section><section class="advanced-reading"><h2>更多细节</h2><p>'+e(g.changes[0])+'</p></section>'
 return '<section class="beginner-one"><h2>一句话看懂</h2><p>'+e(g.one)+'</p></section>'+
 '<section class="beginner-section"><h2>放到学习生活里</h2><small class="example-label">帮助理解的场景，未经实际使用验证</small><p>'+e(g.example)+'</p></section>'+
 '<section class="beginner-section"><h2>这次有什么变化</h2><ul>'+g.changes.map(x=>'<li>'+e(x)+'</li>').join('')+'</ul></section>'+
 '<section class="beginner-section"><h2>我能直接用吗？</h2><p class="requirements-intro">'+(g.level==='技术进阶'?'这篇主要介绍技术方案，可以先理解用途，再决定是否深入。':'先确认下面的使用条件，再决定是否尝试。')+'</p><dl class="requirements">'+Object.entries(g.requirements).map(([k,v])=>'<div><dt>'+e(k)+'</dt><dd>'+e(v)+'</dd></div>').join('')+'</dl></section>'+
 '<section class="beginner-section"><h2>读懂关键词</h2><dl class="terms">'+g.terms.map(([k,v])=>'<div><dt>'+e(k)+'</dt><dd>'+e(v)+'</dd></div>').join('')+'</dl></section>'
}
