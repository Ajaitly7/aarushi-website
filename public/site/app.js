/* Aarushi Jaitly site script: routing between views, nav, scroll effects, Substack sync, reader, email signup. */
(function(){
  'use strict';
  var SUBSTACK = 'https://aarushijaitly.substack.com';
  var FEED = SUBSTACK + '/feed';

  /* Cover images: Substack's image CDN first, the raw upload as a backup. */
  var S3 = 'https://substack-post-media.s3.amazonaws.com/public/images/';
  function cover(sig, file){
    return {img:'https://substackcdn.com/image/fetch/'+sig+',f_auto,q_auto:good,fl_progressive:steep/'+encodeURIComponent(S3+file), img2:S3+file};
  }
  var C1 = cover('$s_!V3fF!','8e328cf4-13b9-43a3-aaeb-508fa95042f8_740x740.jpeg');
  var C2 = cover('$s_!MT4v!','97186a38-f49d-4956-8043-c58618b9f281_920x1061.jpeg');
  var C3 = cover('$s_!TF9C!','ec7d58ed-6c0a-4aaa-a87c-13a97df751bf_1200x800.jpeg');
  var C4 = cover('$s_!8cfI!','f5260eb0-c677-4159-bd1b-280f95eb0ea1_1536x1048.jpeg');
  var C5 = cover('$s_!JPNQ!','40d397c8-eb37-48af-9eae-a7ec07ba18d0_762x762.png');

  /* Saved copy of the posts, shown if the live feed can't be reached. */
  var SNAPSHOT = [
    {title:'How to explain AI at Thanksgiving without starting a fight', link:SUBSTACK+'/p/how-to-explain-ai-at-thanksgiving', img:C1.img, img2:C1.img2, date:'2026-11-26', desc:'Six questions your family will ask this year, with answers you can give before the pie gets cold.'},
    {title:'AI stocks lost $14 trillion. Look at who lost the least.', link:SUBSTACK+'/p/ai-stocks-lost-14-trillion-look-at', img:C2.img, img2:C2.img2, date:'2026-11-22', desc:'A heatmap of 44 AI stocks shows the market selling hardest the companies that live on someone else’s AI budget.'},
    {title:'Trump, Nvidia, and California Just Exposed AI’s Biggest Blind Spot', link:SUBSTACK+'/p/trump-nvidia-and-california-just', img:C3.img, img2:C3.img2, date:'2026-11-21', desc:'A US-China pledge on military AI, Nvidia’s missing quarterly report, and California’s AI kill switch share one problem: nobody outside can check.'},
    {title:'The largest IPO in history put AI safety on a timer', link:SUBSTACK+'/p/the-largest-ipo-in-history-put-ai', img:C4.img, img2:C4.img2, date:'2026-11-20', desc:'I read the fine print on Anthropic’s IPO. The safety rules expire.'},
    {title:'What “AI Governance” Actually Means (And Why Everyone Uses the Term Wrong)', link:SUBSTACK+'/p/what-ai-ai-governance-actually-means', img:C5.img, img2:C5.img2, date:'2026-09-25', desc:'Two companies were asked, on the same panel, in the same month, whether they have AI governance.'}
  ];

  var $ = function(s,r){return (r||document).querySelector(s)};
  var $$ = function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var posts = SNAPSHOT.slice();

  /* ---------- routing: home / writing / case studies ---------- */
  function show(view){
    $$('.view').forEach(function(v){v.classList.toggle('on', v===view)});
  }
  function route(){
    var h = decodeURIComponent((location.hash||'').slice(1));
    var el = h ? document.getElementById(h) : null;
    var view = el ? (el.classList.contains('view') ? el : el.closest('.view')) : $('#home');
    show(view || $('#home'));
    fbFit();
    if(!el || el.classList.contains('view')){ window.scrollTo({top:0,behavior:'instant'}); }
    else { setTimeout(function(){ el.scrollIntoView(); }, 30); }
    markActive(view && view.id!=='home' ? view.id : null);
    closeMenu();
    closeReader();
    reveal();
  }
  window.addEventListener('hashchange', route);

  /* ---------- nav ---------- */
  var menuBtn = $('.menu-btn'), links = $('#links');
  function closeMenu(){ links.classList.remove('open'); menuBtn.setAttribute('aria-expanded','false'); }
  menuBtn.addEventListener('click', function(){
    var o = links.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(o));
  });
  function markActive(k){
    $$('.links a[data-k]').forEach(function(a){a.classList.toggle('act', a.getAttribute('data-k')===k)});
  }
  /* highlight the section being read on the home view */
  var spyIds = ['about','book','experience','regulus','reading'];
  if('IntersectionObserver' in window){
    var spy = new IntersectionObserver(function(es){
      if(!$('#home').classList.contains('on')) return;
      es.forEach(function(e){ if(e.isIntersecting){ markActive(e.target.id); } });
    },{rootMargin:'-45% 0px -50% 0px'});
    spyIds.forEach(function(id){var n=document.getElementById(id); if(n) spy.observe(n);});
  }
  var bar = $('#bar');
  function onScroll(){
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h>0 ? Math.min(100, window.scrollY/h*100) : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, {passive:true});

  /* ---------- slide-in on scroll ---------- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{rootMargin:'0px 0px -8% 0px'}) : null;
  function reveal(){
    $$('.slide:not(.in)').forEach(function(n){
      if(!io){ n.classList.add('in'); return; }
      io.observe(n);
    });
  }

  /* ---------- Substack posts ---------- */
  function fmt(d){
    var dateOnly = /^\d{4}-\d\d-\d\d$/.test(d);
    var t = new Date(d); if(isNaN(t)) return '';
    var o = {month:'short',day:'numeric',year:'numeric'}; if(dateOnly) o.timeZone='UTC';
    return t.toLocaleDateString('en-US',o);
  }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}); }
  function strip(html){ var d=document.createElement('div'); d.innerHTML=html; return (d.textContent||'').replace(/\s+/g,' ').trim(); }

  function parseFeed(xml){
    var doc = new DOMParser().parseFromString(xml,'text/xml');
    return $$('item',doc).map(function(it){
      var g = function(tag){var n=it.getElementsByTagName(tag)[0]; return n?n.textContent:''};
      var enc = it.getElementsByTagNameNS('*','encoded')[0];
      var html = enc ? enc.textContent : '';
      var d = g('description') || strip(html).slice(0,200);
      var en = it.getElementsByTagName('enclosure')[0];
      var img = en ? en.getAttribute('url') : '';
      if(!img){ var m = /<img[^>]+src=["']([^"']+)["']/i.exec(html); img = m ? m[1] : ''; }
      return {title:g('title'), link:g('link'), date:g('pubDate'), desc:strip(d).slice(0,220), content:html, img:img};
    }).filter(function(p){return p.title && p.link});
  }
  function withTimeout(url){
    var c = ('AbortController' in window) ? new AbortController() : null;
    var t = setTimeout(function(){ if(c) c.abort(); }, 7000);
    return fetch(url, c?{signal:c.signal}:{}).then(function(r){ clearTimeout(t); if(!r.ok) throw new Error(r.status); return r.text(); });
  }
  function loadPosts(){
    /* 1) the site's own server route (no browser restrictions), 2) Substack directly, 3) a public relay */
    var tries = ['/api/substack', FEED, 'https://api.allorigins.win/raw?url='+encodeURIComponent(FEED)];
    return tries.reduce(function(p,u){
      return p.catch(function(){ return withTimeout(u).then(function(t){ var l=parseFeed(t); if(!l.length) throw new Error('empty'); return l; }); });
    }, Promise.reject()).catch(function(){ return SNAPSHOT.slice(); });
  }

  function thumb(p, cls){
    if(!p.img) return '';
    return '<img class="'+cls+'" src="'+esc(p.img)+'" alt="" loading="lazy"'+(p.img2?' data-alt="'+esc(p.img2)+'"':'')+'>';
  }
  /* if a cover fails to load, try the backup address once, then fall back to the colour tile */
  document.addEventListener('error', function(e){
    var t = e.target;
    if(!t || t.tagName!=='IMG' || !t.classList.contains('pimg')) return;
    var a = t.getAttribute('data-alt');
    if(a){ t.removeAttribute('data-alt'); t.src = a; return; }
    var box = t.closest('.cv') || t.closest('.th');
    var card = t.closest('.pc');
    if(box) box.remove(); else t.remove();
    if(card) card.classList.add('noimg');
  }, true);

  function renderHome(){
    var box = $('#home-posts'); if(!box) return;
    box.innerHTML = posts.slice(0,3).map(function(p,i){
      return '<button type="button" class="post slide" data-i="'+i+'" style="--d:'+(i*.08)+'s">'+(p.img?'<span class="th">'+thumb(p,'pimg')+'</span>':'')+'<span class="d">'+esc(fmt(p.date))+'</span><span><h3 class="hb">'+esc(p.title)+'</h3><p>'+esc(p.desc)+'</p></span><span class="arrow" aria-hidden="true">→</span></button>';
    }).join('');
  }
  function renderAll(){
    var box = $('#all-posts'); if(!box) return;
    box.innerHTML = posts.map(function(p,i){
      return '<button type="button" class="pc'+(i===0?' feat':'')+(p.img?'':' noimg')+' slide" data-i="'+i+'" style="--d:'+((i%6)*.06)+'s">'
        + (p.img ? '<span class="cv">'+thumb(p,'pimg')+(i===0?'<span class="new">Latest</span>':'')+'</span>' : '')
        + '<span class="pb"><span class="mono">'+esc(fmt(p.date))+'</span><h3 class="hb">'+esc(p.title)+'</h3><p>'+esc(p.desc)+'</p><span class="go">Read here <span class="arrow" aria-hidden="true">→</span></span></span></button>';
    }).join('');
    var c = $('#post-count'); if(c) c.textContent = posts.length + (posts.length===1?' article':' articles');
  }
  function renderPosts(){ renderHome(); renderAll(); reveal(); }

  /* ---------- reader ---------- */
  var reader = $('#reader'), lastFocus = null;
  function clean(html){
    var doc = new DOMParser().parseFromString(html,'text/html');
    $$('script,style,iframe,object,embed,form,input,button,svg',doc).forEach(function(n){n.remove()});
    $$('.subscription-widget-wrap,.subscription-widget-wrap-editor,.button-wrapper,.captioned-button-wrap',doc).forEach(function(n){n.remove()});
    $$('*',doc).forEach(function(n){
      Array.prototype.slice.call(n.attributes).forEach(function(a){
        if(/^on/i.test(a.name) || /^(style|srcset|class|data-.*)$/i.test(a.name)) n.removeAttribute(a.name);
        if(/^(href|src)$/i.test(a.name) && /^\s*javascript:/i.test(a.value)) n.removeAttribute(a.name);
      });
      if(n.tagName==='A'){ n.setAttribute('target','_blank'); n.setAttribute('rel','noopener'); }
    });
    return doc.body.innerHTML;
  }
  function openReader(i){
    var p = posts[i]; if(!p) return;
    lastFocus = document.activeElement;
    $('#r-date').textContent = fmt(p.date);
    $('#r-title').textContent = p.title;
    $('#r-link').href = p.link;
    var body = $('#r-body');
    var ri = $('#r-img'); if(ri){ if(p.img){ ri.innerHTML = thumb(p,'pimg'); } else { ri.innerHTML = ''; } }
    if(p.content){ body.innerHTML = clean(p.content); }
    else { body.innerHTML = '<p>'+esc(p.desc)+'</p><p>The full article is on Substack.</p>'; }
    reader.classList.add('open'); reader.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    $('#r-close').focus();
  }
  function closeReader(){
    if(!reader.classList.contains('open')) return;
    reader.classList.remove('open'); document.body.style.overflow = '';
    if(lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-i]');
    if(b && (b.classList.contains('post')||b.classList.contains('pc'))){ openReader(+b.getAttribute('data-i')); return; }
    if(e.target === reader || e.target.id==='r-close') closeReader();
  });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeReader(); });

  /* ---------- email signup (finishes on Substack) ---------- */
  $$('form.signup').forEach(function(f){
    var input = $('input',f), a = $('[data-signup]',f);
    function sync(){
      var v = (input.value||'').trim();
      a.href = SUBSTACK + '/subscribe' + (v ? '?email='+encodeURIComponent(v) : '');
    }
    input.addEventListener('input', sync);
    input.addEventListener('keydown', function(e){ if(e.key==='Enter'){ e.preventDefault(); sync(); a.click(); } });
  });


  /* ---------- journey flip book ---------- */
  var FB = {built:false, pos:0, leaves:[], N:0, ready:false};
  function fbCover(){
    return '<div class="cover-in"><svg class="spark" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c.8 6.2 5.8 11.2 12 12-6.2.8-11.2 5.8-12 12-.8-6.2-5.8-11.2-12-12C6.2 11.2 11.2 6.2 12 0z"/></svg>'
      + '<span class="mono">A short book</span><h2>How I got into AI safety</h2>'
      + '<img class="pc-c" src="/site/images/aarushi.jpg" alt="">'
      + '<span class="script">Aarushi Jaitly</span><span class="open">Open the book →</span></div>';
  }
  function fbToc(items){
    var li = items.slice(1).map(function(it,i){
      return '<li><button type="button" data-fb="'+(i+2)+'"><span class="n">'+('0'+(i+1)).slice(-2)+'</span>'+esc(it.getAttribute('data-title')||'')+'</button></li>';
    }).join('');
    return '<div class="toc-pg"><span class="mono">Contents</span><h3>What\'s inside</h3><ol class="toc">'+li+'</ol></div>';
  }
  function fbBuild(){
    if(FB.built) return;
    var src = $('#fb-src'), book = $('#fb-book'); if(!src || !book) return;
    var items = $$('.jch', src); var N = items.length - 1; FB.N = N;
    for(var i=0;i<N+2;i++){
      var leaf = document.createElement('div'); leaf.className = 'leaf';
      var f = document.createElement('div'); f.className = 'face f';
      var b = document.createElement('div'); b.className = 'face b';
      if(i===0){
        f.classList.add('cover'); f.innerHTML = fbCover(); f.setAttribute('role','button'); f.setAttribute('tabindex','0'); f.setAttribute('aria-label','Open the book');
        b.innerHTML = fbToc(items);
      } else {
        f.appendChild($('.ctext', items[i-1]).cloneNode(true));
        if(i<=N) b.appendChild($('.plate', items[i]).cloneNode(true));
      }
      if(i>0 && i<N+1){ f.insertAdjacentHTML('beforeend','<button class="edge n" type="button" tabindex="-1" aria-label="Next page"></button>'); }
      if(i<=N){ b.insertAdjacentHTML('beforeend','<button class="edge p" type="button" tabindex="-1" aria-label="Previous page"></button>'); }
      leaf.appendChild(f); leaf.appendChild(b); book.appendChild(leaf); FB.leaves.push(leaf);
    }
    var L = FB.leaves.length;
    FB.leaves.forEach(function(lf,i){ lf.style.zIndex = L - i; });
    /* dots */
    var dots = $('#fb-dots');
    dots.innerHTML = '';
    for(var d=0; d<=N+1; d++){
      var bt = document.createElement('button'); bt.type='button'; bt.setAttribute('data-fb', d);
      bt.setAttribute('aria-label', d===0 ? 'Cover' : d===1 ? 'Contents' : 'Chapter '+(d-1));
      dots.appendChild(bt);
    }
    FB.built = true; fbUI();
  }
  function fbLabel(p){
    if(p===0) return 'Cover';
    if(p===1) return 'Contents and preface';
    var it = $$('.jch', $('#fb-src'))[p-1];
    return 'Chapter '+(p-1)+' of '+FB.N+' · '+(it ? it.getAttribute('data-title') : '');
  }
  function fbUI(){
    var p = FB.pos;
    $('#fb-label').textContent = fbLabel(p);
    $$('#fb-dots button').forEach(function(b,i){ b.classList.toggle('on', i===p); });
    $('#fb-prev').disabled = (p===0);
    var nx = $('#fb-next'); nx.disabled = (p===FB.N+1);
    nx.firstChild.nodeValue = (p===0 ? 'Open the book →' : 'Turn the page →');
    $('#fb-book').classList.toggle('closed', p===0);
  }
  function fbSettle(leaf, i){
    var L = FB.leaves.length;
    leaf.style.zIndex = leaf.classList.contains('fl') ? (i+1) : (L - i);
  }
  function fbGo(p){
    if(!FB.built) return;
    p = Math.max(0, Math.min(FB.N+1, p));
    var from = FB.pos; if(p===from) return;
    FB.pos = p;
    var L = FB.leaves.length;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    FB.leaves.forEach(function(leaf,i){
      var should = i < p, is = leaf.classList.contains('fl');
      if(should === is) return;
      clearTimeout(leaf._t);
      var gap = Math.abs(i - Math.min(from,p));
      var delay = reduce ? 0 : Math.min(gap*0.07, 0.5);
      leaf.style.transitionDelay = delay+'s';
      leaf.style.zIndex = 300 + (should ? i : (L - i));
      leaf.classList.toggle('fl', should);
      leaf._t = setTimeout(function(){ fbSettle(leaf,i); }, reduce ? 20 : 1200 + delay*1000);
    });
    fbUI();
  }
  function fbFit(){
    var j = $('#journey'); if(!j) return;
    var wide = window.innerWidth >= 920;
    j.classList.toggle('fb-on', wide);
    var ctrl = $('#fb-ctrl'); if(ctrl) ctrl.hidden = !wide;
    if(!wide || !j.classList.contains('on')) return;
    fbBuild();
    var hold = $('#fb-hold'), sc = $('#fb-scale'); if(!hold || !sc) return;
    var w = hold.clientWidth; if(!w) return;
    var s = Math.min(1, w/1000), off = (w - 1000*s)/2;
    sc.style.transform = 'translateX('+off+'px) scale('+s+')';
    hold.style.height = (660*s + 44)+'px';
  }
  window.addEventListener('resize', fbFit);
  document.addEventListener('click', function(e){
    var t = e.target; if(!t || !t.closest) return;
    var g = t.closest('[data-fb]'); if(g && FB.built){ fbGo(+g.getAttribute('data-fb')); return; }
    if(t.closest('#fb-prev')){ fbGo(FB.pos-1); return; }
    if(t.closest('#fb-next')){ fbGo(FB.pos+1); return; }
    if(t.closest('.edge.n')){ fbGo(FB.pos+1); return; }
    if(t.closest('.edge.p')){ fbGo(FB.pos-1); return; }
    if(t.closest('.face.cover') && FB.pos===0){ fbGo(1); }
  });
  document.addEventListener('keydown', function(e){
    var j = $('#journey');
    if(!j || !j.classList.contains('on') || !j.classList.contains('fb-on') || !FB.built) return;
    if(e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if(e.key==='ArrowRight'){ fbGo(FB.pos+1); }
    else if(e.key==='ArrowLeft'){ fbGo(FB.pos-1); }
    else if((e.key==='Enter'||e.key===' ') && e.target && e.target.classList && e.target.classList.contains('cover') && FB.pos===0){ e.preventDefault(); fbGo(1); }
  });
  (function(){
    var hold = $('#fb-hold'), x0 = null, y0 = 0;
    if(!hold) return;
    hold.addEventListener('pointerdown', function(e){ if(e.pointerType==='mouse') return; x0 = e.clientX; y0 = e.clientY; });
    hold.addEventListener('pointerup', function(e){
      if(x0===null) return; var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if(Math.abs(dx) > 60 && Math.abs(dy) < 80){ fbGo(FB.pos + (dx<0 ? 1 : -1)); }
    });
  })();

  /* ---------- start ---------- */
  renderPosts();
  route();
  onScroll();
  loadPosts().then(function(list){ posts = list; renderPosts(); });
})();
