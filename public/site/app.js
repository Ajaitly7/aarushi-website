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
  var spyIds = ['about','journey','book','experience','regulus','reading'];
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

  /* ---------- start ---------- */
  renderPosts();
  route();
  onScroll();
  loadPosts().then(function(list){ posts = list; renderPosts(); });
})();
