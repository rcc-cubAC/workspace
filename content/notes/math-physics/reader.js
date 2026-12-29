(() => {
  'use strict';
  const $=(s,p=document)=>p.querySelector(s), all=(s,p=document)=>[...p.querySelectorAll(s)];
  const page=document.body, toc=$('#index'), tray=$('#files');
  function pref(key,v) {
    try {
      if(v===undefined)return localStorage.getItem('mp-'+key);
      localStorage.setItem('mp-'+key,v);
    } catch {}
  }
  function tone(light){
    page.classList.toggle('paper',light);
    $('#tone').textContent=light?'深色':'浅色';
  }
  tone(pref('tone')==='light');
  page.dataset.size=pref('size')||'0';
  $('.mesh').innerHTML=waveCover();
  const time=(val)=>['t','时间 t',0,2,.005,val];
  const ratio=(val)=>['t','时间比 ct/L',0,2,.005,val];
  const order=(n,k,l='阶数 n')=>['n',l,1,n,1,k];
  const scale='弦长、杆长、波速与热扩散率的数值均取 1．纵轴表示位移或温度与各自初始峰值之比．';
  const labs={
    compare:['同一初始曲线下的弦与杆',scale,[time(.25)],12],
    force:['一段弦两端的拉力','弦长 1 米，中点高度 5 毫米．青色弦段的水平长度为 0.2 米，金色标出两端拉力的方向．竖直分力向上为正．',[['a','左端位置 a（米）',.12,.68,.04,.40]]],
    reflect:['固定端反射','横轴表示位置与弦长之比，纵轴以初始高度为单位．两条虚线分别表示向右和向左传播的半幅行波．',[ratio(.25)],12],
    mode:['固定弦的波节','弦长取 1．纵轴表示位移与最大振幅之比．在两条虚线的交点处，弦始终不动．',[order(6,2),ratio(.08)],20],
    pluck:['行波解与驻波级数','弦长与初始峰高均取 1．金色柱表示已计入的项，灰色柱表示其余各项．柱向上表示正位移，向下表示负位移．',[order(15,5,'保留的最高阶'),ratio(0)],16],
    cool:['振动与冷却',scale,[time(.06)],16],
    ends:['三种端点条件下的温度','横轴表示位置与杆长之比，纵轴以初始最高温度为单位．初温均为同一条三角形曲线．',[['t','无量纲时间 κt/L²',0,1,.005,.08]],13],
    kernel:['热核的高度与宽度','取热扩散率为 1．横轴为位移 z，纵轴为热核的值．金色线段连接曲线上高度为峰值一半的两点．',[['t','时间 t',.05,1,.01,.5]],9],
    drive:['外力频率与弦中点的位移','取 A、L、c 均为 1．横轴为时间，纵轴为中点位移．当外力角频率等于第一阶固有角频率时，两条曲线重合．',[['r','角频率比 Ω/ω₁',.5,1.5,.025,1],['t','时间 t',0,8,.05,2.5]],12],
    plate:['上边界温差向板内的衰减','单位正方形上边的温度为 sin(nπx)，其余三边为零．左图蓝色表示负温，青绿至黄色表示正温，右图给出白色虚线上的温度．',[order(5,1),['y','截线高度 y',0,1,.01,.5]]],
    disk:['加热弧与测温点','金色圆弧上温度为 1，其余圆周上为零．青点沿正半轴移动．右图横坐标为 φ/π，纵坐标为泊松核，阴影面积的一半为青点处的温度．',[['angle','加热弧半角 α（度）',5,175,5,45],['r','测温点半径 r',0,.95,.01,.5]]],
    green:['点源位置与斜率的跃变','区间长度为 1．上图是单位集中力产生的位移，下图是位移对位置的导数．青色和粉色分别表示点源的左侧和右侧．',[['a','点源位置 a',.1,.9,.01,.5]]],
    fem:['折线近似的误差','上图给出单位均布载荷下的位移．下图用精确解减去有限元解，按标出的倍数放大，比较各段内的误差．',[['n','等长单元数',2,12,1,4]]],
    drum:['圆膜的轴对称振动','膜的半径和圆心的初始位移取 1．金色圆周标出内部节圆，右图是沿直径的位移．时间以当前振型的周期为单位．',[order(3,2,'振型序号 n'),['t','经过的周期数',0,1,.01,0]],7],
    sphere:['单位球内的温度截面','左图为过球轴的截面，球面温度为 cos²θ．右图给出该高度沿水平弦的温度，横坐标以球半径为单位．',[['z','截面高度 z',-1,1,.01,.4]]],
    inverse:['由测温记录重建初温','真实初温为 sin(πx)．只有所选阶的系数含有测量误差．横轴为杆上的位置，纵轴为温度，刻度随反推结果调整．',[order(10,10,'含误差的阶数 n'),['T','测温时刻 T',.001,.01,.001,.01]]]
  };
  let stop=()=>{};
  function prepare(fig){
    const k=fig.dataset.kind,[title,note,spec,duration]=labs[k];
    fig.innerHTML='<div class="figtitle"><b>'+title+'</b><div>'+(duration?'<button class="play">播放</button>':'')+'<button class="reset">复位</button></div></div>'+
      '<div class="plot"><svg role="img" aria-label="'+title+'" viewBox="0 0 620 320"></svg></div><div class="params"></div><div class="result"></div><figcaption>'+note+'</figcaption>';
    const inputs=spec.map(([key,text,min,max,step,value])=>{
      const el=document.createElement('label');
      el.innerHTML='<span>'+text+'</span><output></output><input aria-label="'+text+'" name="'+key+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'">';
      $('.params',fig).append(el);
      const input=$('input',el);
      input.oninput=()=>{stop();draw()};
      return input;
    });
    function draw(){
      const v={};
      inputs.forEach(el=>{
        v[el.name]=+el.value;
        el.previousElementSibling.value=(+el.value).toFixed((el.step.split('.')[1]||'').length);
      });
      const g=plotPDE('pic-'+k);
      $('.result',fig).textContent=pdeLabs[k](v,g);
      $('svg',fig).innerHTML=g.svg();
    }
    draw();
    $('.reset',fig).onclick=()=>{stop();inputs.forEach(e=>e.value=e.defaultValue);draw()};
    if(duration){
      const btn=$('.play',fig),range=inputs.find(el=>el.name==='t');
      let job;
      btn.onclick=()=>{
        const running=!!job;
        stop();
        if(running)return;
        let old=-1, start=performance.now();
        const min=+range.min,delta=+range.max-min,init=(+range.value-min)/delta;
        function frame(now){
          if(now-old>=32){
            range.value=min+delta*((init+(now-start)/1000/duration)%1);
            draw();old=now;
          }
          job=requestAnimationFrame(frame);
        }
        job=requestAnimationFrame(frame);btn.textContent='暂停';
        stop=()=>{cancelAnimationFrame(job);job=null;btn.textContent='播放';stop=()=>{}};
      };
    }
  }
  all('.lab').forEach(prepare);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  all('.tex').forEach(el=>{
    const src=el.textContent,display=el.parentNode.classList.contains('eq');
    try{
      katex.render(src,el,{displayMode:display,output:'html',strict:'ignore',throwOnError:true});
      el.setAttribute('aria-label',src);
    }catch(e){el.classList.add('error');console.warn(src,e)}
    const after=el.nextSibling;
    if(!display && after && after.nodeType===3 && /^[，．、）]/.test(after.data)){
      const end=document.createElement('span');
      end.className='punct';
      end.textContent=after.data[0];after.deleteData(0,1);
      const base=all('.katex-html > .base',el).pop();
      if(base){base.insertAdjacentElement('afterend',end);const wrap=document.createElement('span');wrap.style.whiteSpace='nowrap';end.after(wrap);wrap.append(base,end)}
      else el.append(end);
    }
  });
  let active;
  const fit=()=>{
    if(!active||page.classList.contains('printing'))return;
    const items=all('.eq',active);
    items.forEach(el=>el.style.fontSize='');
    const sizes=items.map(el=>{
      const k=$('.katex',el);
      if(!k||!el.clientWidth)return 1;
      return Math.min(1,Math.max(.78,(el.clientWidth-6)/k.scrollWidth));
    });
    items.forEach((el,i)=>{if(sizes[i]<1)el.style.fontSize=sizes[i]+'em'});
  };
  function progress(){
    const length=page.scrollHeight-innerHeight;
    $('.track div').style.width=(length>0?Math.min(100,100*scrollY/length):100)+'%';
  }
  function menu(open){
    page.classList.toggle('opened',open);
    $('.shade').hidden=!open;
    $('.menu').setAttribute('aria-expanded',open);
    toc.inert=innerWidth<=960&&!open;
  }
  function files(open){tray.hidden=!open;$('#save').setAttribute('aria-expanded',open)}
  function visit(first){
    menu(false);files(false);
    const node=document.getElementById(location.hash.slice(1)),article=node?.closest('article')||$('#start');
    if(article!==active){
      stop();active=article;
      all('article').forEach(el=>el.hidden=el!==active);
      const current=$('nav a[href="#'+active.id+'"]');
      all('nav a').forEach(el=>el.removeAttribute('aria-current'));
      current.setAttribute('aria-current','page');
      toc.scrollTop=Math.max(0,current.offsetTop-toc.offsetTop-toc.clientHeight*.54);
      document.title=active.id==='start'?'数学物理方程':active.dataset.title+' · 数学物理方程';
    }
    if(node?.closest('details'))node.closest('details').open=true;
    fit();
    const align=()=>{
      if(active!==article)return;
      if(!node||node===article)window.scrollTo(0,0);
      else node.scrollIntoView({block:'start'});
      progress();
    };
    align();
    if(first)document.fonts.ready.then(()=>{fit();align()});
  }
  $('#tone').onclick=()=>{tone(!page.classList.contains('paper'));pref('tone',page.classList.contains('paper')?'light':'dark')};
  $('#font').onclick=()=>{page.dataset.size=(+page.dataset.size+1)%3;pref('size',page.dataset.size);fit();progress()};
  $('#save').onclick=()=>{menu(false);files(tray.hidden)};
  $('.menu').onclick=()=>menu(!page.classList.contains('opened'));
  $('.shade').onclick=()=>menu(false);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);files(false)}});
  document.addEventListener('click',e=>{
    if(!e.target.closest('#save'))files(false);
    const a=e.target.closest('a');
    if(a?.hash&&a.hash===location.hash&&a.getAttribute('href')[0]==='#')visit();
  });
  all('details').forEach(el=>el.ontoggle=()=>{fit();progress()});
  window.addEventListener('scroll',progress,{passive:true});
  window.addEventListener('resize',()=>{menu(innerWidth<=960&&page.classList.contains('opened'));fit();progress()});
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  window.addEventListener('hashchange',()=>visit());
  visit(true);
  document.fonts.ready.then(()=>window.pdeReady=true);
})();
