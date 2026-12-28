(() => {
  'use strict';
  const root = document.getElementById('reader');
  const id = name => document.getElementById(name);
  const all = (query, parent = root) => Array.from(parent.querySelectorAll(query));
  const chapters = all('.chapter');
  const pages = all('[data-folio]');
  const number = id('page-number');
  const totalPages = Number(number.max);
  const narrow = window.matchMedia('(max-width:970px)');
  const nav = id('rnav');
  const filter = id('filter');
  const matches = id('matches');
  const search = pages.map(el => {
    let content = el.closest('.chapter').querySelector('.bodytext');
    let node = el.matches('.banner') ? content.firstElementChild : el.nextElementSibling;
    let value = (el.closest('.chapter').querySelector('.banner p')?.textContent.split('·')[0] || '') + ' ';
    while (node && !node.hasAttribute('data-folio')) {
      if (!node.matches('.math')) value += node.textContent + ' ';
      node = node.nextElementSibling;
    }
    return {page:Number(el.dataset.folio), title:el.closest('.chapter').dataset.title, value:value.toLowerCase()};
  });
  const macros = {"\\P":"\\mathrm{P}","\\E":"\\mathrm{E}","\\R":"\\mathbb{R}","\\N":"\\mathbb{N}","\\F":"\\mathcal{F}","\\G":"\\mathcal{G}","\\ind":"\\mathbf{1}_{#1}","\\Var":"\\operatorname{Var}","\\Cov":"\\operatorname{Cov}"};
  const palette = {cobalt:['3549EA','8CAFFF'],teal:['007473','55DFCF'],violet:['6933C6','C2A1FF'],rust:['C93722','FF8D7B'],ochre:['815214','F5C568']};
  const memory = (k,v) => { try { if (v === undefined) return localStorage.getItem('kolmogorov-' + k); localStorage.setItem('kolmogorov-' + k,v); } catch {} };
  let active, currentPage, focusPages = [], size = Number(memory('font')) || 0;
  let night = memory('color') ? memory('color')==='night' : document.documentElement.dataset.theme==='dark';
  // 将中文标点与前面的行内公式排在一起，按可用宽度缩小过长的公式，必要时允许横向滚动．
  for (const el of all('.math:not(.display)')) {
    const tail=el.nextSibling;
    if (!tail || tail.nodeType!==Node.TEXT_NODE || el.parentElement.matches('.stop')) continue;
    const mark=tail.data.match(/^[，．、；：）】》]+/);
    if (!mark) continue;
    const wrap=document.createElement('span');
    wrap.className='stop';
    el.before(wrap);
    wrap.append(el,mark[0]);
    tail.deleteData(0,mark[0].length);
  }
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
    if (!window.katex) return;
    const slim=active.clientWidth<575;
    const mode=root.dataset.tone+(slim?'-slim':'');
    if (active.dataset.painted===mode) return;
    for (const el of all('.math',active)) {
      if (!preserved.has(el)) preserved.set(el,el.textContent);
      const tex=(slim && el.dataset.narrow) || preserved.get(el);
      if (el.children.length && !el.dataset.narrow && !tex.includes('color{')) continue;
      const colored = tex.replace(/(\\(?:text)?color\{)(\w+)\}/g,(orig,prefix,key) => palette[key]?prefix+'#'+palette[key][Number(night)]+'}':orig);
      katex.render(colored, el, {displayMode:el.classList.contains('display'),macros,throwOnError:false,strict:'ignore'});
    }
    active.dataset.painted=mode;
  }
  function adjust() {
    root.style.setProperty('--base', (matchMedia('(max-width:600px)').matches?17+size:18+size)+'px');
    id('smaller').disabled=size<=-2;
    id('bigger').disabled=size>=6;
    paint();
    const displays=all('.math.display',active);
    for(const el of displays){
      el.classList.remove('wrap','compact','pan');
      el.removeAttribute('tabindex');
    }
    const overflow=el=>el.scrollWidth>el.clientWidth+2;
    const broad=displays.filter(overflow);
    for(const el of broad) {
      if (el.scrollWidth<1.12*el.clientWidth) el.classList.add('compact');
      else if (el.querySelectorAll('.katex-display > .katex > .katex-html > .base').length>1) el.classList.add('wrap');
    }
    for(const el of broad.filter(overflow)) if (el.scrollWidth < el.clientWidth*1.115) el.classList.add('compact');
    for(const el of broad.filter(overflow)) {
      el.classList.add('pan');
      el.tabIndex=0;
    }
    const formulas=all('.math:not(.display)',active);
    all('.long',active).forEach(el=>el.classList.remove('long'));
    all('.stop.fit',active).forEach(el=>el.classList.remove('fit'));
    const wide=[],fit=[];
    for(const el of formulas){
      const unit=el.closest('.stop') || el;
      let block=unit.parentElement;
      while(block && !block.clientWidth) block=block.parentElement;
      if(!block) continue;
      if(Array.from(el.querySelectorAll('.katex-html > .base')).some(b=>b.offsetWidth>block.clientWidth-6)) wide.push(unit);
      else if(unit.matches('.stop')){
        const width=unit.getBoundingClientRect().width;
        if(width>block.clientWidth-1) (width*.855<=block.clientWidth-2 ? fit : wide).push(unit);
      }
    }
    fit.forEach(el=>el.classList.add('fit'));
    wide.forEach(el=>el.classList.add('long'));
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
  let outlineFor, sections=[], marked;
  function outline(){
    if (outlineFor===active) return;
    outlineFor=active;
    nav.querySelector('.rsections')?.remove();
    sections=[];
    marked=null;
    const main=nav.querySelector('a[data-start][aria-current]');
    if (!main) return;
    const list=document.createElement('div');
    list.className='rsections';
    let n='';
    for(const heading of all('[data-folio],.bodytext > h3[id]',active)){
      if (heading.dataset.folio) {n=heading.dataset.folio;continue;}
      const link=document.createElement('a');
      const title=document.createElement('span'), page=document.createElement('small');
      title.textContent=heading.classList.contains('tasks')?'习题':heading.textContent.trim();
      link.href='#'+heading.id;
      page.textContent=n;
      link.append(title,page);
      list.append(link);
      sections.push({heading,link});
    }
    if (sections.length>1) main.after(list);
  }
  function trackSection(){
    const current=sections.filter(item=>item.heading.getBoundingClientRect().top<=Math.max(115,innerHeight*.22)).pop();
    if (marked===current) return;
    marked?.link.removeAttribute('aria-current');
    marked=current;
    marked?.link.setAttribute('aria-current','location');
    if(!narrow.matches && !filter.value) revealMenu();
  }
  function revealMenu(){
    const selected=nav.querySelector('.rsections [aria-current]') || nav.querySelector('a[data-start][aria-current]');
    if (!selected || !nav.clientHeight) return;
    const y=selected.getBoundingClientRect().top - nav.getBoundingClientRect().top;
    if (y<0 || y+selected.offsetHeight>nav.clientHeight) nav.scrollTop += y-nav.clientHeight/2;
  }
  function showPage(n) {
    currentPage=n;
    if (document.activeElement!==number) number.value=n;
    id('rprev').disabled=n===1;
    id('rnext').disabled=n>=totalPages;
    root.style.setProperty('--progress',(100*n/totalPages)+'%');
  }
  function onScroll() {
    trackSection();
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
    outline();
    if(!initial || hash) {
      dest.scrollIntoView({block:'start',behavior:'instant'});
      if(!initial) {
        dest.setAttribute('tabindex','-1');
        dest.focus({preventScroll:true});
      }
    }
    onScroll();
    revealMenu();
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
  id('rnext').onclick=()=>go('#page-'+Math.min(totalPages,currentPage+1));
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
    if(e.metaKey||e.ctrlKey||e.altKey||e.target.closest('input,textarea,select,video,audio,[contenteditable]')||root.classList.contains('open'))return;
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


/* 给定带噪观测时，比较两个等先验概率初值的条件密度． */
(() => {
  const get = id => document.getElementById('post-' + id);
  const chart = get('plot'), noise = get('noise'), obs = get('x');
  if (!chart) return;
  let viewWidth;
  function update() {
    const width = chart.clientWidth;
    if (!width) return;
    viewWidth = Math.max(245,width);
    const W = viewWidth, H = W < 420 ? 179 : 216;
    const x0 = 32, plotWidth = W-45, base = H-26;
    const variance = Number(noise.value), x = Number(obs.value), m = Math.sqrt(1-variance);
    const peak = 1 / Math.sqrt(2*Math.PI*variance);
    const top = Math.ceil(peak*2)/2;
    const sx = z => x0+(z+3)*plotWidth/6;
    const sy = y => base-(base-13)*y/top;
    const density = (z,c) => peak*Math.exp(-((z-c)**2)/(2*variance));
    const percent = p => p<0.0005?'＜0.1%':p>0.9995?'＞99.9%':(100*p).toFixed(1)+'%';
    const pos = 1/(1+Math.exp(-2*m*x/variance));
    const neg = 1-pos;
    get('noise-out').textContent = variance.toFixed(2);
    get('x-out').textContent = x.toFixed(2);
    get('signal').textContent = '均值为 ±'+m.toFixed(2);
    get('neg').textContent = percent(neg);
    get('pos').textContent = percent(pos);
    get('neg-band').style.width = 100*neg+'%';
    chart.setAttribute('viewBox',[0,0,W,H].join(' '));
    let svg = '';
    const grid = (x1,y1,x2,y2) => '<line stroke="var(--meta)" opacity=".23" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';
    const text = (x,y,label,anchor='middle') => '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="var(--meta)" font-size="12">'+label+'</text>';
    for(let i=-3;i<=3;i++) svg+=grid(sx(i),sy(0),sx(i),sy(top))+text(sx(i),base+18,String(i).replace('-','−'));
    for(let i=0;i<=2;i++) {
      const tick=top*i/2;
      svg+=grid(x0,sy(tick),sx(3),sy(tick))+text(x0-6,sy(tick)+4,tick,'end');
    }
    let dots = '';
    for (const [c,col] of [[-m,'var(--neg)'],[m,'var(--pos)']]) {
      let path='';
      for(let k=0;k<=300;k++){
        const z=k/50-3;
        path+=(k?'L':'M')+sx(z).toFixed(2)+' '+sy(density(z,c)).toFixed(2);
      }
      svg+='<path d="'+path+'L'+sx(3)+' '+base+'H'+x0+'Z" fill="'+col+'" opacity=".15"/>';
      svg+='<path d="'+path+'" fill="none" stroke="'+col+'" stroke-width="2.4"/>';
      dots+='<circle cx="'+sx(x)+'" cy="'+sy(density(x,c))+'" r="'+(c<0?5.7:3.8)+'" fill="'+col+'" stroke="var(--paper)" stroke-width="1.2"/>';
    }
    chart.innerHTML = svg+'<line x1="'+sx(x)+'" x2="'+sx(x)+'" y1="4" y2="'+base+'" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/>'+dots;
  }
  noise.addEventListener('input',update);
  obs.addEventListener('input',update);
  get('reset').onclick = () => {noise.value='0.36';obs.value='0.45';update()};
  get('zero').onclick = () => {obs.value='0';update()};
  function position(e) {
    const box=chart.getBoundingClientRect();
    obs.value = (6*((e.clientX-box.left)*viewWidth/box.width-32)/(viewWidth-45)-3).toFixed(2);
    update();
  }
  chart.onpointerdown = e => {chart.setPointerCapture(e.pointerId);position(e)};
  chart.onpointermove = e => {if (chart.hasPointerCapture(e.pointerId)) position(e)};
  new ResizeObserver(update).observe(chart);
  update();
})();

// 行首选择一次试验，列首选择观察时刻．两幅图分别由同一张表的行和列计算．
(() => {
  const demo = document.getElementById('process-demo');
  if (!demo) return;
  const rows = Array.from(demo.querySelectorAll('tbody tr'));
  const outcomes = rows.map(row => row.querySelector('button'));
  const times = Array.from(demo.querySelectorAll('thead button'));
  const paths = rows.map(row => Array.from(row.querySelectorAll('td'), cell => Number(cell.textContent)));
  const marks = demo.querySelectorAll('circle');
  const bars = demo.querySelectorAll('rect');
  const values = demo.querySelectorAll('.prob-values text');
  const fractions = ['0', '1/4', '1/2', '3/4', '1'];
  let sample = outcomes.findIndex(button => button.getAttribute('aria-pressed') === 'true');
  let time = times.findIndex(button => button.getAttribute('aria-pressed') === 'true');

  function draw() {
    const result = outcomes[sample].textContent;
    const path = paths[sample];
    const counts = [0,0,0];
    for (const p of paths) counts[p[time]]++;
    outcomes.forEach((button,i) => {
      button.setAttribute('aria-pressed',String(i===sample));
      rows[i].classList.toggle('selected-trial',i===sample);
      paths[i].forEach((_,j) => rows[i].cells[j+1].classList.toggle('selected-time',j===time));
    });
    times.forEach((button,i) => button.setAttribute('aria-pressed',String(i===time)));
    demo.querySelector('#path-result').textContent = result;
    demo.querySelector('#mass-time').textContent = time;
    const points = path.map((count,i) => {
      const y=102-count*41;
      marks[i].setAttribute('cy',y);
      return marks[i].getAttribute('cx')+','+y;
    });
    demo.querySelector('polyline').setAttribute('points',points.join(' '));
    counts.forEach((count,i) => {
      const height=count*20;
      bars[i].setAttribute('height',height);
      bars[i].setAttribute('y',102-height);
      values[i].setAttribute('y',94-height);
      values[i].textContent=fractions[count];
    });
    demo.querySelector('.process-summary').textContent = '记录 '+result+' 的路径为 '+path.join('、')+'．抛掷 '+time+' 次后，正面总数为 0、1、2 的概率依次为 '+counts.map(n=>fractions[n]).join('、')+'．';
  }
  rows.forEach((row,i) => row.addEventListener('click',()=>{sample=i;draw()}));
  times.forEach((button,i) => button.addEventListener('click',()=>{time=i;draw()}));
  draw();
})();
