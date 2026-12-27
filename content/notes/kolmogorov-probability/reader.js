(() => {
  'use strict';
  const root = document.getElementById('reader');
  const id = name => document.getElementById(name);
  const all = (query, parent = root) => Array.from(parent.querySelectorAll(query));
  const chapters = all('.chapter');
  const pages = all('[data-folio]');
  const number = id('page-number');
  const narrow = window.matchMedia('(max-width:970px)');
  const nav = id('rnav');
  const filter = id('filter');
  const matches = id('matches');
  const search = pages.map((el,i) => {
    let content = el.closest('.chapter').querySelector('.bodytext');
    let node = el.matches('.banner') ? content.firstElementChild : el.nextElementSibling;
    let value = '';
    while (node && !node.hasAttribute('data-folio')) {
      if (!node.matches('.math')) value += node.textContent + ' ';
      node = node.nextElementSibling;
    }
    return {page:i+1, title:el.closest('.chapter').dataset.title, value:value.toLowerCase()};
  });
  const macros = {"\\P":"\\mathrm{P}","\\E":"\\mathrm{E}","\\R":"\\mathbb{R}","\\N":"\\mathbb{N}","\\F":"\\mathcal{F}","\\G":"\\mathcal{G}","\\ind":"\\mathbf{1}_{#1}","\\Var":"\\operatorname{Var}","\\Cov":"\\operatorname{Cov}"};
  const palette = {cobalt:['3549EA','8CAFFF'],teal:['007473','55DFCF'],violet:['6933C6','C2A1FF'],rust:['C93722','FF8D7B'],ochre:['815214','F5C568']};
  const memory = (k,v) => { try { if (v === undefined) return localStorage.getItem('kolmogorov-' + k); localStorage.setItem('kolmogorov-' + k,v); } catch {} };
  let active, currentPage, focusPages = [], size = Number(memory('font')) || 0;
  let night = memory('color') ? memory('color')==='night' : document.documentElement.dataset.theme==='dark';
  const preserved = new WeakMap();
  function paint() {
    root.dataset.tone = night ? 'night' : 'paper';
    id('rtheme').textContent = night ? '浅色' : '夜间';
    document.body.style.background = night ? '#101728' : '#eee9dc';
    if (document.documentElement.dataset.theme !== (night?'dark':'light')) {
      document.documentElement.dataset.theme = night?'dark':'light';
    }
    for (const img of all('img[data-day]',active)) {
      const path = night ? img.dataset.night : img.dataset.day;
      if (img.getAttribute('src')!==path) img.src = path;
    }
    if (!window.katex || active.dataset.painted===root.dataset.tone) return;
    for (const el of all('.math',active)) {
      if (!preserved.has(el)) preserved.set(el,el.textContent);
      const tex=preserved.get(el);
      if (el.children.length && !tex.includes('color{')) continue;
      const colored = tex.replace(/(\\(?:text)?color\{)(\w+)\}/g,(orig,prefix,key) => palette[key]?prefix+'#'+palette[key][Number(night)]+'}':orig);
      katex.render(colored, el, {displayMode:el.classList.contains('display'),macros,throwOnError:false,strict:'ignore'});
    }
    active.dataset.painted=root.dataset.tone;
  }
  function adjust() {
    root.style.setProperty('--base', (matchMedia('(max-width:600px)').matches?17+size:18+size)+'px');
    id('smaller').disabled=size<=-2;
    id('bigger').disabled=size>=6;
    const formulas=all('.math:not(.display)',active);
    formulas.forEach(el=>el.classList.remove('long'));
    const wide=formulas.filter(el=>el.scrollWidth > el.parentElement.clientWidth ||
       Array.from(el.querySelectorAll('.katex-html > .base')).some(b=>b.offsetWidth>el.parentElement.clientWidth-6));
    wide.forEach(el=>{if(!el.parentElement.classList.contains('stop')) el.classList.add('long');});
  }
  function shifted(update) {
    const anchor=all('.bodytext > *',active).find(e=>e.getBoundingClientRect().bottom>90);
    const offset=anchor?.getBoundingClientRect().top;
    update();
    adjust();
    if (anchor && window.scrollY>100) window.scrollBy({top:anchor.getBoundingClientRect().top-offset,behavior:'instant'});
  }
  function toggleNav(show) {
    const mobile = narrow.matches;
    root.classList.toggle('closed',!mobile&&!show);
    root.classList.toggle('open',mobile&&show);
    id('scrim').hidden=!(mobile&&show);
    id('open-toc').setAttribute('aria-expanded',String(show));
    id('reading').inert=mobile&&show;
    if (show&&mobile) {
      nav.querySelector('.rclose').focus({preventScroll:true});
      revealMenu();
    }
  }
  function revealMenu(){
    const selected=nav.querySelector('a[aria-current]');
    if (!selected || !nav.clientHeight) return;
    const y=selected.getBoundingClientRect().top - nav.getBoundingClientRect().top;
    if (y<0 || y+selected.offsetHeight>nav.clientHeight) nav.scrollTop += y-nav.clientHeight/2;
  }
  function showPage(n) {
    currentPage=n;
    if (document.activeElement!==number) number.value=n;
    id('rprev').disabled=n===1;
    id('rnext').disabled=n===100;
    root.style.setProperty('--progress',n+'%');
  }
  function onScroll() {
    const n=focusPages.filter(e=>e.getBoundingClientRect().top<=Math.max(97,innerHeight*.22)).pop() || focusPages[0];
    if(n && currentPage!==Number(n.dataset.folio)) showPage(Number(n.dataset.folio));
  }
  function move(hash,initial=false) {
    const target=id(hash.replace(/^#page=/,'#page-').slice(1));
    const dest=target?.closest('.chapter') ? target : id('page-3');
    active=dest.closest('.chapter');
    chapters.forEach(ch=>ch.hidden=ch!==active);
    root.classList.add('ready');
    paint();
    adjust();
    if(narrow.matches) toggleNav(false);
    focusPages=all('[data-folio]',active);
    for(const link of all('[data-start]',nav)){
      if ('chapter-'+link.dataset.start===active.id) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    nav.querySelector('details').open=active.classList.contains('answer');
    revealMenu();
    if(!initial || hash) {
      dest.scrollIntoView({block:'start',behavior:'instant'});
      if(!initial) {
        dest.setAttribute('tabindex','-1');
        dest.focus({preventScroll:true});
      }
    }
    onScroll();
  }
  function go(hash) {
    if (location.hash!==hash) history.pushState(null,'',hash);
    move(hash);
  }
  root.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#"]');
    if(!link || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (link.closest('#matches')) {filter.value='';filter.dispatchEvent(new Event('input'));}
    go(link.hash);
  });
  id('rprev').onclick=()=>go('#page-'+Math.max(1,currentPage-1));
  id('rnext').onclick=()=>go('#page-'+Math.min(100,currentPage+1));
  id('jumpto').onsubmit=e=>{e.preventDefault();number.blur();go('#page-'+Number(number.value));};
  number.onfocus=()=>number.select();
  number.onchange=()=>{if(!number.validity.valid) number.value=currentPage;};
  id('rtheme').onclick=()=>shifted(()=>{night=!night;memory('color',night?'night':'paper');paint();});
  new MutationObserver(()=>{
    const siteNight=document.documentElement.dataset.theme==='dark';
    if(siteNight!==night) shifted(()=>{night=siteNight;memory('color',night?'night':'paper');paint();});
  }).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  for (const [button,step] of [['smaller',-2],['bigger',2]]) id(button).onclick=()=>shifted(()=>{size=Math.max(-2,Math.min(6,size+step));memory('font',String(size));});
  id('open-toc').onclick=()=>shifted(()=>toggleNav(narrow.matches?!root.classList.contains('open'):root.classList.contains('closed')));
  nav.querySelector('.rclose').onclick=id('scrim').onclick=()=>{toggleNav(false);id('open-toc').focus({preventScroll:true});};
  filter.oninput=()=>{
    const q=filter.value.trim().toLowerCase();
    matches.hidden=!q;
    id('rmenu').hidden=!!q;
    matches.replaceChildren();
    if(!q)return;
    const found=search.filter(s=>s.value.includes(q)||s.title.includes(q)||String(s.page)===q);
    const summary=document.createElement('p'); summary.textContent=found.length?'共 '+found.length+' 页':'未找到相关内容'; matches.append(summary);
    for(const result of found){
      const a=document.createElement('a');a.href='#page-'+result.page;
      const title=document.createElement('span');title.textContent=result.title;
      const n=document.createElement('small');n.textContent=result.page;
      a.append(title,n);matches.append(a);
    }
  };
  filter.onkeydown=e=>{if(e.key==='Enter')matches.querySelector('a')?.click();};
  const dlg=id('magnify'),preview=dlg.querySelector('img');
  let scale=1;
  function zoom(s){
    scale=Math.max(1,Math.min(s,5));
    preview.style.width=scale*100+'%';
    id('zout').disabled=scale===1;id('zin').disabled=scale===5;
  }
  for(const button of all('.drawing'))button.onclick=()=>{
    preview.src=button.querySelector('img').src;
    preview.alt=button.closest('figure').querySelector('figcaption')?.textContent || '讲义插图';
    dlg.showModal();zoom(narrow.matches?1.75:1);
    preview.parentNode.scrollTo(0,0);
  };
  id('zout').onclick=()=>zoom(scale-.5);id('zin').onclick=()=>zoom(scale+.5);
  id('zclose').onclick=()=>dlg.close();
  dlg.onclick=e=>{if(e.target===dlg)dlg.close();};
  document.addEventListener('keydown',e=>{
    if(dlg.open)return;
    if(e.key==='Escape'&&root.classList.contains('open')){id('scrim').click();return;}
    if(e.metaKey||e.ctrlKey||e.altKey||e.target.tagName==='INPUT'||root.classList.contains('open'))return;
    if(e.key==='ArrowLeft')id('rprev').click();
    if(e.key==='ArrowRight')id('rnext').click();
  });
  narrow.addEventListener('change',()=>toggleNav(!narrow.matches));
  let timer;
  window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(adjust,90);});
  window.addEventListener('hashchange',()=>move(location.hash));
  window.addEventListener('scroll',onScroll,{passive:true});
  toggleNav(!narrow.matches);
  move(location.hash,true);
  const firstHash=location.hash;
  document.fonts.ready.then(()=>{
    adjust();
    if(firstHash && firstHash===location.hash) move(firstHash,true);
  });
})();
