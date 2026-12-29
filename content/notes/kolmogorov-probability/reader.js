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

// 每条路径保留 2048 个细分增量．改变分段数时只改变取样间隔．
(() => {
  const box=document.getElementById('ito-demo');
  if (!box) return;
  const initial=[0.0,0.0284651,0.0604937,0.0619595,0.0450653,0.0209315,0.0216239,-0.0009617,-0.0327114,-0.0283072,-0.02536,-0.0132846,-0.0334807,-0.0333701,-0.0348007,-0.0680752,-0.056187,-0.0491002,0.0036922,0.0081772,0.0049797,0.0322201,0.0366128,0.0566997,0.0486223,0.0534432,0.076077,0.091462,0.0943009,0.0703851,0.0802232,0.0819216,0.0978418,0.10262,0.1266657,0.1255264,0.1299892,0.144723,0.120706,0.1118305,0.1007813,0.1445472,0.1424952,0.1569073,0.1705937,0.1643872,0.1301183,0.1514385,0.1424406,0.1583054,0.1294628,0.1197847,0.1475568,0.1791778,0.1503973,0.1209461,0.119968,0.13606,0.1396067,0.1463144,0.124464,0.1374303,0.1621095,0.1524824,0.1208065,0.1040388,0.1208692,0.0825596,0.0805293,0.058631,0.0557333,0.05033,0.0506804,0.0838527,0.0931492,0.1226204,0.1194956,0.1088981,0.1172687,0.054606,0.0537246,0.0572639,0.0299694,0.0402305,0.0278728,-0.0264662,-0.0311799,-0.0528095,-0.0643132,-0.0676782,-0.0400353,-0.037756,-0.0383855,-0.0297896,-0.0698316,-0.0424284,-0.0662289,-0.0565262,-0.0814248,-0.1030023,-0.1117591,-0.0698685,-0.0544522,-0.0678032,-0.0740856,-0.0995282,-0.100283,-0.1129462,-0.0969946,-0.1269819,-0.1343765,-0.1529824,-0.1688638,-0.1531492,-0.1503582,-0.137427,-0.1111519,-0.0857498,-0.1160624,-0.104197,-0.1431159,-0.144527,-0.1021201,-0.1063994,-0.1145575,-0.1107937,-0.1103975,-0.1098099,-0.1265437,-0.1026402,-0.0829946,-0.0876842,-0.0807295,-0.0661797,-0.0433718,-0.034693,-0.0193333,-0.0251495,-0.0487796,-0.059725,-0.0372045,-0.0155997,-0.0123676,-0.0249054,-0.0181066,0.0186504,0.0485798,0.0334751,0.0325138,0.0004352,-0.0246575,-0.0204977,-0.0199504,0.0013679,0.0293787,0.0478278,0.076991,0.064902,0.0399577,0.051018,0.1102092,0.1180932,0.0926429,0.0979991,0.129501,0.1066448,0.1243973,0.1108924,0.1390183,0.1563743,0.1630932,0.2072887,0.198253,0.1830923,0.2240787,0.2047123,0.2533015,0.2524147,0.2295073,0.2294645,0.2323481,0.2367928,0.2325511,0.2564434,0.2051807,0.1929256,0.1871323,0.2273418,0.1833086,0.1758017,0.1505424,0.1358521,0.1500043,0.1590843,0.1909057,0.1776574,0.1835942,0.2095228,0.2294852,0.2220605,0.2469881,0.2265748,0.266424,0.2698351,0.2673462,0.2733311,0.2920924,0.3305743,0.3274361,0.3193139,0.3322746,0.3130155,0.275535,0.2940066,0.2856227,0.3105218,0.2878348,0.2238361,0.2300892,0.2335127,0.2688774,0.2804905,0.287327,0.3002899,0.2921758,0.2938888,0.2640159,0.2754876,0.2576921,0.2478406,0.2633028,0.2835334,0.2612778,0.3055569,0.2924835,0.3109349,0.3319558,0.336907,0.3407116,0.3804245,0.4000947,0.4099379,0.3696266,0.3531181,0.3788101,0.383098,0.3619944,0.3477983,0.3410329,0.3561929,0.3647448,0.3867838,0.36873,0.3905182,0.3794282,0.3728229,0.4111198,0.4127572,0.4096773,0.4050308,0.3965268,0.4309849,0.4614033,0.4772453,0.4813153,0.5043527,0.5026355,0.5126371,0.5215172,0.5234827,0.559908,0.5986939,0.6279428,0.5856678,0.6262366,0.6417571,0.6318009,0.6312618,0.6564156,0.6823765,0.7012705,0.7043831,0.7051743,0.7235604,0.7215403,0.7016957,0.6879211,0.6848352,0.6921829,0.7422041,0.7119354,0.7224803,0.7204548,0.7271041,0.7570218,0.784453,0.7809794,0.7686575,0.7385414,0.7369666,0.7645212,0.7586638,0.7742179,0.7898646,0.7986426,0.8225967,0.8200856,0.8017577,0.7758494,0.7963306,0.7883306,0.7814591,0.7998944,0.7824581,0.8215753,0.836296,0.8246536,0.8106527,0.8345549,0.8083948,0.7942295,0.7943676,0.798849,0.7991846,0.8077406,0.7997001,0.7970201,0.8249761,0.8392491,0.8293123,0.8672008,0.8232097,0.8250735,0.8398386,0.8613256,0.8637944,0.8552934,0.868236,0.8639612,0.874451,0.8113282,0.8197584,0.8022871,0.823079,0.8396033,0.8557084,0.8467696,0.8563624,0.8488009,0.8535502,0.8505563,0.8313021,0.8749888,0.8909823,0.8455366,0.8652832,0.8344759,0.8293475,0.8164905,0.8046788,0.8099997,0.8028083,0.7708019,0.7706708,0.7787334,0.8178359,0.8086781,0.7823987,0.7739931,0.7884261,0.7688964,0.7529634,0.7652088,0.7649629,0.7698692,0.7559716,0.7377165,0.7305566,0.7271542,0.7197685,0.7292971,0.7413885,0.7534995,0.76409,0.7445166,0.7197812,0.7374968,0.7377765,0.7404693,0.7148407,0.7101681,0.696078,0.6769791,0.6630625,0.6300454,0.6319306,0.6576943,0.6420541,0.6441472,0.6200147,0.6348561,0.6760372,0.6487782,0.6437491,0.675213,0.6833402,0.6858795,0.6407266,0.6374036,0.6576908,0.6894231,0.7035933,0.6907821,0.6756089,0.6354109,0.6116437,0.6364442,0.6339134,0.6043285,0.6334784,0.5965149,0.6243725,0.6172346,0.6247344,0.63975,0.6455469,0.6736448,0.6739968,0.6667744,0.6521495,0.620222,0.6048698,0.6265739,0.6448127,0.6755636,0.7358411,0.7516042,0.7626763,0.73362,0.7282551,0.7767762,0.7884808,0.7854316,0.7922706,0.7503813,0.7319464,0.7030114,0.6557678,0.6727568,0.6940949,0.690192,0.6978454,0.6755881,0.6855959,0.7024586,0.7363731,0.7708592,0.781632,0.7788244,0.7605694,0.7471871,0.7608195,0.7733167,0.7737288,0.8104981,0.8248319,0.825193,0.8209696,0.8226796,0.8017057,0.7800551,0.7877349,0.7748108,0.7688209,0.7957918,0.7915259,0.8205501,0.8203643,0.8538833,0.8641436,0.8252895,0.8526546,0.8480762,0.8046691,0.8071785,0.8106123,0.7820879,0.7686696,0.7807633,0.81197,0.8371778,0.8641961,0.8889587,0.8340549,0.8179964,0.8221334,0.7627269,0.7797453,0.7994431,0.7823106,0.7739071,0.7531507,0.7527552,0.7518611,0.7516999,0.7291226,0.737684,0.7301521,0.7511558,0.7580731,0.7252805,0.6934003,0.6949441,0.6842235,0.6946049,0.7124204,0.7128544,0.6756132,0.6492069,0.6618553,0.6386484,0.6631554,0.661152,0.6726379,0.6531026,0.6508942,0.58546,0.5808591,0.5935541,0.5737372,0.5551199,0.5539424,0.5553763,0.5375182,0.5524507,0.5160882,0.540716,0.5097044,0.4915143,0.5209425,0.4989653,0.4624331,0.4641094,0.4437896,0.4191151,0.4036176,0.3871817,0.3656371,0.3429065,0.3785294,0.3636736,0.3851374,0.3540894,0.3661149,0.338481,0.3283468,0.3423972,0.3306721,0.2872556,0.2750507,0.2715675,0.2842376,0.2621778,0.2555861,0.2569683,0.2205274,0.2181701,0.1998701,0.2095451,0.2071072,0.2034291,0.1500729,0.1476697,0.1394804,0.1186256,0.1073466,0.0794205,0.0832722,0.0978507,0.1110485,0.0995634,0.1366832,0.1555629,0.1346112,0.1315356,0.0955291,0.0929186,0.1086638,0.1366977,0.1274538,0.0879263,0.0841727,0.1142495,0.1174295,0.1456066,0.1638975,0.1983711,0.2115998,0.1969174,0.2067686,0.262836,0.2513915,0.2103783,0.2568667,0.2658967,0.2520484,0.2386366,0.2046044,0.22016,0.2233246,0.2093371,0.1999866,0.1905314,0.2141158,0.2100836,0.2405723,0.2220583,0.2085326,0.1978685,0.185965,0.1839574,0.2066195,0.2333562,0.2096621,0.2379073,0.2400066,0.275111,0.2713982,0.2528988,0.2703416,0.2841164,0.2739859,0.2744725,0.2773579,0.2842335,0.2463384,0.2197005,0.2209257,0.2266703,0.2150833,0.1761845,0.2058693,0.1990617,0.1759324,0.2111708,0.236194,0.2591269,0.2775726,0.2901475,0.2686285,0.2693017,0.2771547,0.2911457,0.3016517,0.2793798,0.2660132,0.2586722,0.2543494,0.2350471,0.1947526,0.1678768,0.1746704,0.174431,0.1872442,0.1455408,0.1363451,0.1560235,0.1126647,0.0887379,0.0519346,0.078699,0.0793818,0.0666988,0.0700092,0.0680142,0.08801,0.1138482,0.1340605,0.1416429,0.1585105,0.1764679,0.2022156,0.1616326,0.1692691,0.1709997,0.174524,0.1690184,0.1673872,0.1783114,0.182709,0.1855402,0.1618311,0.1340666,0.1175398,0.0781516,0.0667384,0.0479775,0.008281,-0.0345613,-0.0449451,-0.0577577,-0.0097201,0.0093637,-0.0079078,-0.0189443,-0.0412869,-0.0586972,-0.0664483,-0.0675351,-0.0813056,-0.0631386,-0.0489027,-0.0056735,-0.0346058,-0.0196619,-0.0279357,-0.0634245,-0.0700868,-0.1063922,-0.1069929,-0.0465075,-0.0176673,0.0225621,0.0489514,0.0147395,0.0238771,0.0270255,0.0366227,0.0136801,-0.0301254,0.0163743,0.0427243,0.0495106,0.038661,0.0426947,0.0152867,0.0364946,0.0401401,0.0368152,0.0273111,0.0258358,0.0287499,0.0198563,0.0411167,0.0457559,0.0436667,0.0246259,0.0515371,0.0801964,0.0954212,0.0546809,0.0469812,0.0689093,0.0697261,0.0979188,0.0882262,0.1058289,0.1174221,0.0633615,0.0543884,0.0491469,0.0352919,0.0155586,0.0506865,0.0480397,0.0654857,0.0358954,-0.0100261,-0.0204784,-0.0114811,-0.0274604,-0.015739,0.0019912,-0.0079238,-0.0092446,-0.0255476,-0.0016811,0.0373975,0.0483723,0.0372127,0.0216239,0.0154633,0.0351272,0.0183995,0.0510828,0.0240776,0.0238982,0.0530065,0.0924194,0.0834189,0.1009272,0.1568345,0.1826491,0.1342264,0.1404371,0.1929452,0.1672697,0.1874495,0.141318,0.1764047,0.1577677,0.1756191,0.1957605,0.1342919,0.1026776,0.1099657,0.0763179,0.0758772,0.0549477,0.0846229,0.0733698,0.0531556,0.0673482,0.0943635,0.0909084,0.0970926,0.1079819,0.097062,0.0708194,0.0825847,0.0747827,0.0445456,0.0634405,0.0730459,0.0761739,0.0595174,0.0545979,0.0680694,0.0787843,0.0605576,0.0406173,0.0481855,0.0522535,0.0710025,0.0454093,0.0657698,0.104736,0.1257092,0.1286067,0.1486299,0.1201891,0.1103908,0.1558988,0.1197786,0.0941963,0.1123783,0.0978668,0.0853796,0.060642,0.0978145,0.0843617,0.0782272,0.0381632,0.0551774,0.0549807,0.0659993,0.1009264,0.1043098,0.0779705,0.0555731,0.0573959,0.0865808,0.0600905,0.0546395,0.0514344,0.0659612,0.0462654,0.053153,0.0704728,0.069636,0.0674698,0.0811433,0.0939908,0.1217968,0.0979548,0.1251451,0.1200983,0.0949321,0.0827073,0.0554481,0.0510205,0.0738701,0.0241556,-0.0019727,0.0150028,0.008352,0.0258664,-0.0034678,-0.0046328,-0.0622188,-0.0809274,-0.0645777,-0.0377191,-0.0016697,-0.0029089,-0.0223004,-0.0308236,-0.0732087,-0.043276,-0.0172464,-0.0373506,0.0031219,-0.0267724,-0.0144066,-0.0322759,-0.0706872,-0.0619401,-0.0875442,-0.061167,-0.0810476,-0.0787161,-0.0893,-0.0863077,-0.1002792,-0.0821492,-0.0686579,-0.0671115,-0.0699161,-0.0263556,-0.0417321,-0.0514331,-0.0343671,-0.0346108,-0.0707199,-0.073856,-0.0823462,-0.1043207,-0.1000182,-0.1251385,-0.1306703,-0.1557621,-0.1212532,-0.1275009,-0.1177303,-0.1114105,-0.0958166,-0.0991467,-0.0824876,-0.0797271,-0.1337751,-0.1268738,-0.1554247,-0.1344418,-0.1296134,-0.1378529,-0.1936047,-0.2408541,-0.2668638,-0.2752419,-0.3057316,-0.2618837,-0.2517593,-0.253717,-0.2755093,-0.2830215,-0.2882708,-0.2980576,-0.2997761,-0.2819952,-0.3209128,-0.315925,-0.2915822,-0.3218314,-0.3260208,-0.334479,-0.3597498,-0.3387682,-0.3459893,-0.3206882,-0.311603,-0.3177708,-0.3114233,-0.3197268,-0.3559928,-0.3245684,-0.316479,-0.2909282,-0.330958,-0.3078258,-0.2896131,-0.2905219,-0.3373845,-0.3351676,-0.3499233,-0.3541897,-0.352974,-0.372974,-0.3758606,-0.3756055,-0.3433451,-0.3455851,-0.2936307,-0.3197694,-0.3227993,-0.2954079,-0.3301325,-0.3164475,-0.3077171,-0.3210286,-0.326346,-0.2921688,-0.3020874,-0.2959356,-0.286385,-0.259694,-0.305375,-0.3379085,-0.3675503,-0.3737432,-0.3601867,-0.3418073,-0.3481481,-0.3146703,-0.3163124,-0.3010495,-0.3178424,-0.2994301,-0.3153268,-0.2897103,-0.2706511,-0.2293402,-0.2387339,-0.2644055,-0.2460729,-0.2390583,-0.2507465,-0.2803257,-0.2626507,-0.3057392,-0.3160331,-0.2923948,-0.2979673,-0.2878373,-0.2770032,-0.2638875,-0.2404941,-0.2260515,-0.2343405,-0.2615412,-0.2678481,-0.2823641,-0.2734204,-0.2462413,-0.2289474,-0.2443325,-0.2398865,-0.2397681,-0.2501704,-0.2214496,-0.2078645,-0.1998804,-0.2268944,-0.2849546,-0.3011781,-0.2759909,-0.2807388,-0.2812911,-0.2871141,-0.2764959,-0.2766915,-0.2388086,-0.241488,-0.2472955,-0.215906,-0.1993177,-0.1839384,-0.1722837,-0.1731395,-0.166131,-0.1542711,-0.1519183,-0.1934371,-0.1630029,-0.1736182,-0.1861869,-0.1937459,-0.2097168,-0.229102,-0.2309637,-0.2114284,-0.2179567,-0.207509,-0.2373719,-0.2206797,-0.2458062,-0.2303483,-0.2467297,-0.2600034,-0.2877586,-0.3158165,-0.3207559,-0.3423082,-0.3472341,-0.322127,-0.3407766,-0.3477875,-0.3500228,-0.3637158,-0.3644502,-0.3593057,-0.336275,-0.3523577,-0.3571352,-0.3606973,-0.3337725,-0.3559106,-0.352152,-0.3351655,-0.3222013,-0.3378541,-0.3607074,-0.4016169,-0.4134333,-0.4190669,-0.4521592,-0.4335381,-0.4299358,-0.4352341,-0.4469513,-0.4364879,-0.4428122,-0.4316252,-0.4422473,-0.4188947,-0.4548926,-0.4785744,-0.4387963,-0.415716,-0.3794644,-0.3969795,-0.3808874,-0.3587777,-0.3385679,-0.3426245,-0.3101125,-0.3009322,-0.3295603,-0.2751143,-0.2723118,-0.2445523,-0.2598857,-0.2805208,-0.2610224,-0.2428594,-0.2593215,-0.2538714,-0.2832244,-0.3286634,-0.3045239,-0.3298199,-0.3134145,-0.2898701,-0.2816808,-0.2481431,-0.2401105,-0.2336322,-0.2336082,-0.2243272,-0.2165382,-0.2372522,-0.2383045,-0.2466034,-0.1837809,-0.1566758,-0.1741171,-0.1609685,-0.1997001,-0.1984823,-0.1583382,-0.1565209,-0.1281716,-0.1363066,-0.1261808,-0.1179148,-0.1664383,-0.1841596,-0.1422717,-0.1606658,-0.134054,-0.0960664,-0.0970716,-0.0748932,-0.0668033,-0.0799459,-0.0670168,-0.0573958,-0.0792005,-0.0890365,-0.1188242,-0.1262749,-0.1271684,-0.148817,-0.1900388,-0.1751504,-0.147159,-0.1672763,-0.1656853,-0.1804718,-0.2387091,-0.1920002,-0.1856024,-0.2166985,-0.188666,-0.1726787,-0.1414422,-0.1252536,-0.1135389,-0.081806,-0.0878783,-0.0825884,-0.106591,-0.1319108,-0.127273,-0.122138,-0.1571831,-0.148942,-0.1265955,-0.1543638,-0.1618711,-0.1239829,-0.1427599,-0.1301302,-0.1127741,-0.1088281,-0.1056063,-0.0930732,-0.0867283,-0.0834226,-0.116035,-0.1106334,-0.1280469,-0.0949733,-0.0459694,-0.0213643,-0.0688953,-0.0468406,-0.0442251,-0.0682806,-0.0951543,-0.0717355,-0.0860561,-0.0878226,-0.086376,-0.0655576,-0.1247051,-0.0975209,-0.1154396,-0.1244072,-0.1107508,-0.1026524,-0.1537425,-0.1404344,-0.1438223,-0.166612,-0.180158,-0.2154454,-0.1981377,-0.1654996,-0.1794333,-0.1898309,-0.2220421,-0.2376554,-0.2601873,-0.2596841,-0.2212645,-0.1979934,-0.1763886,-0.197859,-0.1794016,-0.1953081,-0.2148929,-0.1987082,-0.20095,-0.146029,-0.1418217,-0.148597,-0.1320958,-0.1577203,-0.1426873,-0.1081699,-0.111189,-0.1225654,-0.0977119,-0.1224451,-0.1141823,-0.1258137,-0.1191898,-0.1365646,-0.1231717,-0.1107641,-0.0719816,-0.0800544,-0.0702949,-0.1092416,-0.1266428,-0.1207601,-0.1510183,-0.1533956,-0.1732549,-0.1626713,-0.1494248,-0.1598745,-0.1453681,-0.1576653,-0.1551397,-0.1436138,-0.1312994,-0.1181885,-0.080663,-0.0949519,-0.0983877,-0.1388282,-0.1195548,-0.1443592,-0.1575148,-0.1688326,-0.1596265,-0.1658717,-0.1721489,-0.1704342,-0.1778448,-0.1783428,-0.2000392,-0.2122137,-0.2391373,-0.2202224,-0.200288,-0.1856201,-0.1782428,-0.191585,-0.1793166,-0.2135514,-0.2688385,-0.2950933,-0.2620511,-0.2566386,-0.2223265,-0.2380893,-0.215727,-0.1805617,-0.1586816,-0.1523749,-0.1285372,-0.1386281,-0.0996278,-0.1251422,-0.1419238,-0.1414182,-0.1583616,-0.119611,-0.1047599,-0.1209524,-0.0839206,-0.0539428,-0.0623183,-0.0277843,-0.0015857,-0.012687,-0.025031,-0.0181485,0.0072431,0.0419481,0.0751868,0.0644909,0.0250407,-0.0122656,0.0211189,0.0444856,0.0706416,0.0705871,0.0724712,0.0832217,0.0934309,0.0952345,0.073775,0.0434969,0.04693,0.0434397,0.0747652,0.0511901,0.0072856,-0.0361549,-0.0369375,0.0001114,-0.0075,-0.0229917,-0.0146255,0.0194314,0.0434412,0.0628628,0.0834409,0.0770255,0.0789362,0.0880721,0.1281593,0.0794169,0.0673386,0.0755622,0.0701953,0.0673475,0.061477,0.0403781,0.0515212,0.0801594,0.0722034,0.081916,0.1064475,0.0919443,0.0899426,0.0611382,0.0960766,0.1340906,0.1296449,0.1737926,0.1927331,0.1522707,0.1630782,0.1686247,0.179818,0.19491,0.1848823,0.2099913,0.2169546,0.2588634,0.256377,0.200969,0.2432277,0.2554991,0.2148576,0.2014157,0.1838354,0.204511,0.1905943,0.2162755,0.2050936,0.226329,0.2128259,0.1864305,0.1995015,0.1943422,0.2058051,0.1693049,0.1463554,0.1386765,0.1822281,0.1910602,0.15389,0.084285,0.1253725,0.1327223,0.1047386,0.1265645,0.1454464,0.192901,0.1972007,0.1862248,0.2043403,0.1744576,0.1645645,0.1424725,0.1298297,0.1013772,0.0693666,0.0448183,0.0534461,0.0541217,0.052426,0.0628504,0.0794397,0.0900019,0.1358151,0.1421167,0.1505888,0.1397936,0.1638225,0.1954622,0.1298169,0.1478992,0.1236162,0.1313958,0.1332688,0.1053994,0.075445,0.0697713,0.1277979,0.100374,0.0913896,0.0849813,0.0790671,0.1039303,0.1494188,0.1484193,0.1575807,0.1503843,0.1852127,0.1839911,0.1991378,0.1948484,0.2197681,0.2183057,0.1996503,0.241896,0.1988516,0.2026698,0.1948156,0.1746674,0.2208615,0.2283591,0.2192243,0.1995737,0.207038,0.2069532,0.2016203,0.1869112,0.2206244,0.2254474,0.2212951,0.1935753,0.1763835,0.1925942,0.1759534,0.1903991,0.1879293,0.1966901,0.2043906,0.1947324,0.1888784,0.1873578,0.201887,0.2551043,0.2743746,0.2453923,0.2944512,0.2918455,0.2764975,0.2792587,0.278013,0.2836347,0.2829838,0.2824009,0.3103957,0.3479236,0.35009,0.385193,0.40585,0.4322771,0.4382025,0.4428016,0.4604541,0.4392003,0.4404725,0.4154328,0.4356281,0.4403455,0.4535112,0.4460795,0.4290837,0.4503395,0.4408152,0.4360941,0.4368716,0.4471803,0.4485257,0.4255231,0.4023382,0.4248051,0.4178466,0.4125172,0.392954,0.4135718,0.4239245,0.4119806,0.373903,0.4137665,0.4013611,0.3756244,0.3647521,0.3395711,0.3393978,0.3271588,0.3009396,0.3160087,0.2971173,0.2560575,0.2635764,0.2514411,0.227387,0.1905238,0.1749971,0.161632,0.1509408,0.1398168,0.1677879,0.1912219,0.1981657,0.2106629,0.2005741,0.1683961,0.180174,0.2106178,0.1952271,0.1799292,0.1644708,0.1352221,0.1473676,0.1233728,0.1537826,0.1906033,0.1924998,0.1915556,0.1726757,0.1926633,0.1945478,0.1616324,0.1409792,0.1513505,0.140357,0.1500837,0.1555702,0.1873157,0.1851278,0.2085553,0.232995,0.2622391,0.2546281,0.2608136,0.3170749,0.3127801,0.2994042,0.3020667,0.2760283,0.2571816,0.2477211,0.241456,0.2636696,0.2394234,0.2353639,0.2411539,0.2346908,0.2510845,0.3004701,0.2766038,0.257395,0.2460757,0.2340599,0.2220854,0.2314125,0.2699503,0.3244073,0.3226422,0.2772499,0.3117509,0.3120681,0.3029356,0.3272137,0.3246962,0.3197361,0.300419,0.3207939,0.3394694,0.3206474,0.30826,0.3356569,0.3197604,0.3105454,0.2935848,0.2883027,0.3073176,0.3086691,0.3306833,0.3439711,0.2993172,0.2989949,0.2985114,0.2617535,0.2790443,0.2779176,0.2667672,0.2782395,0.2995057,0.31547,0.3038509,0.3030225,0.3571483,0.328508,0.3301094,0.3308423,0.3640198,0.377591,0.3825011,0.3759633,0.4033785,0.4049239,0.4027895,0.40652,0.4217243,0.4225658,0.4282672,0.4458559,0.429886,0.424623,0.4261948,0.441316,0.4536892,0.4430543,0.4202463,0.4119814,0.4009285,0.4206199,0.4346847,0.4361027,0.4122799,0.3834318,0.3861509,0.399652,0.4079673,0.402369,0.4149776,0.3714361,0.3967883,0.4300288,0.4338826,0.439191,0.4346087,0.4543874,0.4341812,0.4214397,0.4302497,0.3987902,0.4096738,0.4197909,0.4195265,0.4085599,0.4471567,0.4353187,0.4387365,0.4565536,0.4562442,0.4794103,0.4794586,0.4851176,0.4849561,0.4995012,0.485216,0.5048975,0.5277356,0.5046993,0.4716457,0.4423267,0.4247114,0.4399422,0.4413812,0.4829687,0.5178296,0.4839878,0.4754006,0.4687461,0.5042377,0.521561,0.5420471,0.5240925,0.5689604,0.544575,0.5452096,0.5239576,0.5041474,0.5097221,0.4899086,0.5050693,0.5165362,0.5177738,0.5318549,0.5567287,0.5808314,0.5556792,0.5701103,0.5898412,0.5815425,0.573,0.5996755,0.6142726,0.6171804,0.6488517,0.6694354,0.7077523,0.6991849,0.7209274,0.6770968,0.6628656,0.6997659,0.678372,0.6750255,0.6673562,0.6779277,0.7031306,0.7385396,0.7352211,0.7426505,0.7620036,0.787584,0.7814367,0.8113872,0.7796207,0.785774,0.7553551,0.7451546,0.727696,0.766841,0.8037933,0.8209902,0.8245661,0.7813978,0.7438688,0.7479908,0.7641157,0.775466,0.7594038,0.7422972,0.7542469,0.8044259,0.8205397,0.8197055,0.8172575,0.827027,0.8338605,0.802295,0.8363836,0.8464521,0.8587577,0.8488094,0.8732849,0.8956567,0.8796355,0.902331,0.8866039,0.8458531,0.8643688,0.8424512,0.8302516,0.8095983,0.8079792,0.8000598,0.8035996,0.8140116,0.8500328,0.8601196,0.8713576,0.8821973,0.9001621,0.920057,0.926423,0.9007511,0.8795964,0.8859377,0.8789552,0.869916,0.8584392,0.8425771,0.8667496,0.8840361,0.8560065,0.8601941,0.8598062,0.849606,0.8727412,0.8798024,0.8814371,0.8624987,0.8835038,0.8889806,0.8952334,0.8799977,0.9129993,0.8446643,0.8139787,0.7772822,0.748779,0.726082,0.7148939,0.7075534,0.7118607,0.7417493,0.7542245,0.7569695,0.753616,0.7619711,0.7797924,0.7636234,0.8022679,0.801983,0.8208759,0.7668061,0.7710327,0.7623871,0.7924875,0.8148834,0.821943,0.8358253,0.8289933,0.8090248,0.8342856,0.8077578,0.7961708,0.7704392,0.7495434,0.7404733,0.7589395,0.737509,0.7537037,0.7126566,0.6942776,0.6751299,0.6898219,0.7190152,0.6679491,0.6695457,0.70529,0.7058351,0.7421589,0.7676779,0.773979,0.7429687,0.7283815,0.7625004,0.7429057,0.7190031,0.709,0.7369317,0.7392583,0.7056244,0.691761,0.7066907,0.7320801,0.765781,0.7771027,0.787416,0.766062,0.7536368,0.7235403,0.7204017,0.7293665,0.7304097,0.7096663,0.7222852,0.7425546,0.7698733,0.7222855,0.6689638,0.6449532,0.6568276,0.6795732,0.6956841,0.6965329,0.7020541,0.6966401,0.6817363,0.6599741,0.729992,0.7245156,0.7368236,0.7488777,0.7686229,0.7675572,0.7881568,0.832277,0.8182259,0.8054851,0.7834995,0.7756798,0.7486427,0.7559508,0.7707086,0.7974645,0.8258884,0.8176632,0.8218668,0.8043573,0.8057743,0.807848,0.8188978,0.8175949,0.7941014,0.8161591,0.8131968,0.7826789,0.744981,0.7600266,0.7207802,0.7356497,0.7689899,0.7807628,0.7986814,0.8112408,0.7981115,0.8029892,0.7619329,0.7755735,0.7897047,0.7929949,0.8168731,0.8131858,0.7756426,0.8068062,0.8090142,0.7955516,0.7841673,0.776125,0.7806585,0.7528502,0.7552839,0.7475616,0.7619242,0.7549446,0.7689392,0.7496215,0.7574574,0.7508791,0.7743104,0.782546,0.8049501,0.7944879,0.781268,0.7806469,0.7580904,0.7521426,0.7798212,0.7563057,0.7438777,0.7456256,0.7814287,0.8281621,0.8160709,0.8059375,0.8117021,0.7973995,0.7540238,0.7669234,0.7751253,0.7813565,0.7933465,0.7974586,0.7837334,0.7975396,0.7968374,0.800503,0.7765891,0.7785289,0.7774438,0.7586964];
  const [pathPlot,sumPlot]=box.querySelectorAll('svg');
  const buttons=Array.from(box.querySelectorAll('.ito-count button'));
  const limit=1-Math.exp(-1);
  let path=initial, n=32;
  function plot(svg,values,stair){
    const N=values.length-1;
    const low=stair?0:Math.floor(Math.min(0,...path)*2)/2;
    const high=stair?Math.max(.9,Math.ceil(values[N]*10)/10):Math.ceil(Math.max(0,...path)*2)/2;
    const x=r=>36+253*r, y=v=>159-145*(v-low)/(high-low);
    const tick=(a,b,value,anchor='middle')=>'<text text-anchor="'+anchor+'" x="'+a+'" y="'+b+'">'+value+'</text>';
    let html='';
    const ticks=stair?3:Math.max(1,Math.round((high-low)*2));
    for(let i=0;i<=ticks;i++){
      const v=low+(high-low)*i/ticks;
      if(ticks>5 && i%2 && i!==ticks && Math.abs(v)>.001) continue;
      html+='<path d="M36 '+y(v)+'H289" stroke="var(--edge)" stroke-dasharray="4 4"/>'+tick(30,y(v)+4,Number(v.toFixed(2)),'end');
    }
    html+='<path d="M36 13V159H289" stroke="var(--meta)"/>';
    for (const r of [0,.25,.5,.75,1]) html+=tick(x(r),177,r);
    html+=tick(306,177,'r');
    let line='M36 '+y(0);
    for(let i=1;i<=N;i++) line+=stair?' H'+x(i/N)+' V'+y(values[i]):' L'+x(i/N)+' '+y(values[i]);
    html+='<path stroke="currentColor" stroke-width="'+(N<=128?2:1.35)+'" d="'+line+'"/>';
    if(stair){
      let curve='M36 '+y(0);
      for(let i=1;i<=100;i++) curve+=' L'+x(i/100)+' '+y(1-Math.exp(-i/100));
      html+='<path stroke="var(--teal)" stroke-width="2.3" stroke-dasharray="5 4" d="'+curve+'"/>';
    }else if (N<=128) {
      values.forEach((v,i)=>html+='<circle fill="currentColor" cx="'+x(i/N)+'" cy="'+y(v)+'" r="'+(N<=32?2.9:1.65)+'"/>');
    }
    svg.innerHTML=html;
  }
  function render(){
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(+b.textContent===n)));
    const points=path.filter((_,j)=>j%(2048/n)===0), q=[0];
    for(let i=0;i<n;i++) q.push(q[i]+Math.exp(-i/n)*(points[i+1]-points[i])**2);
    plot(pathPlot,points,false);plot(sumPlot,q,true);
    box.querySelector('.ito-est').innerHTML='<span>加权平方和 '+q[n].toFixed(4)+'</span><span>理论极限 '+limit.toFixed(4)+'</span><span>绝对误差 '+Math.abs(q[n]-limit).toFixed(4)+'</span>';
  }
  buttons.forEach(b=>b.addEventListener('click',()=>{n=+b.textContent;render()}));
  box.querySelector('#ito-next').addEventListener('click',()=>{
    path=[0];
    for(let i=1;i<=2048;i++){
      const z=Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());
      path.push(path[i-1]+z/Math.sqrt(2048));
    }
    render();
  });
  box.querySelector('#ito-reset').addEventListener('click',()=>{path=initial;n=32;render()});
  render();
})();
// 每个时刻只根据截至这一步的记录判断计时是否结束．
(() => {
  const panel=document.getElementById('stopping-time');
  if (!panel) return;
  const step=panel.querySelector('#stop-step'), previous=panel.querySelector('#stop-prev'), next=panel.querySelector('#stop-next');
  const paths=[[2,1,2,3,2],[2,3,4,3,4]];
  const descriptions=[
    '两条路径都从 2 出发，尚未到达 3．',
    '青色路径首次到达 3，计时结束．粉色路径到了 1，继续计时．',
    '青色路径已离开 3，首次到达的时刻仍为 1．粉色路径还没到过 3，只能确定 T 大于 2．',
    '两条路径都在 3．粉色路径首次到达，青色路径第二次到达．',
    '两条路径都已离开 3．各自首次到达 3 的时刻仍为第 3 步和第 1 步．'
  ];
  function draw() {
    const n=step.valueAsNumber;
    previous.disabled=n===0;
    next.disabled=n===Number(step.max);
    panel.querySelector('#stop-index').textContent=n;
    step.setAttribute('aria-valuetext',n===0?'起点':'第 '+n+' 步');
    panel.querySelectorAll('.st-axis span').forEach((e,j)=>e.classList.toggle('st-now',j===n+1));
    const history=[];
    panel.querySelectorAll('.st-path').forEach((row,i)=>{
      const seen=paths[i].slice(0,n+1), first=seen.indexOf(3);
      row.querySelectorAll('i').forEach((cell,j)=>{
        cell.classList.toggle('st-unseen',j>n);
        cell.classList.toggle('st-hit',j===first);
        cell.textContent=j>n?'':seen[j];
      });
      const result=first<0?'T > '+n:'T = '+first;
      row.lastElementChild.textContent=result;
      history.push(row.firstElementChild.textContent+'路径经过 '+seen.join('，')+'，'+result+'．');
    });
    panel.querySelector('.st-note').textContent=descriptions[n];
    panel.querySelector('.st-history').setAttribute('aria-label',history.join(''));
  }
  const chart=panel.querySelector('.st-history');
  chart.removeAttribute('aria-hidden');
  chart.setAttribute('role','img');
  previous.addEventListener('click',()=>{step.stepDown();draw()});
  next.addEventListener('click',()=>{step.stepUp();draw()});
  step.addEventListener('input',draw);
  draw();
  panel.hidden=false;
})();
// 后两步的位置和最后一次访问的时刻必须同时揭示，避免提前标出第二步的答案．
(() => {
  const box = document.getElementById('last-visit');
  if (!box) return;
  const bar = box.querySelector('.lv-controls');
  const button = bar.querySelector('button');
  const note = box.querySelector('#visit-note');
  function showLastSteps(show) {
    box.classList.toggle('lv-preview', !show);
    button.setAttribute('aria-expanded', String(show));
    button.textContent = show ? '只看前两步' : '显示后两步';
    note.textContent = show ? '红色标出最后一次返回的时刻' : '第二步都回到起点';
  }
  button.addEventListener('click', () => showLastSteps(box.classList.contains('lv-preview')));
  showLastSteps(false);
  bar.hidden = false;
})();

(() => {
  const panel = document.getElementById('step-count');
  if (!panel) return;
  const buttons = panel.querySelectorAll('[data-axis]');
  const output = panel.querySelector('output');
  const rows = [...panel.querySelectorAll('tbody tr')];
  const sums = [...panel.querySelectorAll('tfoot td')].map(cell => Number(cell.textContent));
  const total = sums.pop();
  const byPath = rows.map(row => row.lastElementChild.textContent).join(' + ');
  const groups = [];
  for (const count of sums) {
    const last = groups[groups.length - 1];
    if (last && last.count === count) last.steps++;
    else groups.push({steps: 1, count});
  }
  const byStep = groups.map(g => g.steps + ' × ' + g.count).join(' + ');
  function countAlong(axis) {
    panel.dataset.sum = axis;
    buttons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.axis === axis)));
    output.textContent = (axis === 'path' ? byPath : byStep) + ' = ' + total + ' 步';
  }
  buttons.forEach(btn => btn.addEventListener('click', () => countAlong(btn.dataset.axis)));
  countAlong('path');
  output.hidden = panel.querySelector('.sc-buttons').hidden = false;
})();
