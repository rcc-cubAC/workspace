(() => {
  'use strict';
  const $=(s,p=document)=>p.querySelector(s), all=(s,p=document)=>[...p.querySelectorAll(s)];
  const page=document.body, toc=$('#index'), tray=$('#files');
  function pref(key,v) {
    try {
      if(v===undefined)return localStorage.getItem('lie-'+key);
      localStorage.setItem('lie-'+key,v);
    } catch {}
  }
  function tone(light){
    page.classList.toggle('paper',light);
    $('#tone').textContent=light?'深色':'浅色';
  }
  tone(pref('tone')==='light');
  page.dataset.size=pref('size')||'0';
  $('.mesh').innerHTML=lieCover();
  const labs=window.lieMeta;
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
      if(k==='harmonics'){
        const limit=Number(inputs[0].value);
        inputs[1].max=limit;
        inputs[1].disabled=limit===0;
      }
      inputs.forEach(el=>{
        v[el.name]=+el.value;
        el.previousElementSibling.value=(+el.value).toFixed((el.step.split('.')[1]||'').length);
      });
      const g=liePlot('pic-'+k);
      $('.result',fig).textContent=lieLabs[k](v,g);
      $('svg',fig).innerHTML=g.svg();
    }
    draw();
    $('.reset',fig).onclick=()=>{stop();inputs.forEach((e,i)=>{e.max=spec[i][3];e.value=e.defaultValue});draw()};
    if(['order','loop','drift','harmonics'].includes(k)){
      const svg=$('svg',fig);
      const rotate=inputs.find(el=>el.name==='angle');
      svg.style.touchAction='pan-y';svg.style.cursor='grab';
      let from,angle;
      svg.onpointerdown=e=>{
        if(e.button!==0)return;
        stop();from=e.clientX;angle=+rotate.value;svg.setPointerCapture(e.pointerId);svg.style.cursor='grabbing';
      };
      svg.onpointermove=e=>{
        if(!svg.hasPointerCapture(e.pointerId))return;
        rotate.value=((angle-(e.clientX-from)*360/svg.clientWidth+180)%360+360)%360-180;
        draw();
      };
      svg.onlostpointercapture=()=>{svg.style.cursor='grab'};
    }
    if(k==='e8'){
      const svg=$('svg',fig);
      svg.style.cursor='crosshair';
      svg.onclick=e=>{
        const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        if(q.x>332)return;
        inputs[0].value=window.nearestLieRoot(q.x,q.y);
        draw();
      };
    }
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
      document.title=active.id==='start'?'李代数':active.dataset.title+' · 李代数';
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
  document.fonts.ready.then(()=>window.lieReady=true);
})();
