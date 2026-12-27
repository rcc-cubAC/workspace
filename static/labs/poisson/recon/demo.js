// 交互、任务调度及嵌入页尺寸同步．
'use strict';
const $=id=>document.getElementById(id),canvas=$('canvas'),draw=viewRenderer(canvas);
const start={az:.45,el:.62,zoom:1};
const state={...start,cloud:true,normal:false,surface:true};
let model,busy=false,pending,repaint=0,timer,quality=false;
function render(fast=false){
  if(!model)return;
  $('help').style.visibility=(state.zoom>1.02||Math.abs(state.el)>.94)?'hidden':'visible';
  quality=fast;
  if(fast){clearTimeout(timer);timer=setTimeout(()=>render(false),120);}
  if(!repaint)repaint=requestAnimationFrame(()=>{repaint=0;draw(model,state,quality);});
}
function reset(){Object.assign(state,start);render();}
function zoom(f){state.zoom=Math.max(.5,Math.min(3,state.zoom*f));render(true);}
function rotate(dx,dy){state.az-=dx*.009;state.el=Math.max(-1.57,Math.min(1.57,state.el+dy*.009));render(true);}
$('reset').onclick=reset;$('in').onclick=()=>zoom(1.2);$('out').onclick=()=>zoom(1/1.2);
for(const k of ['cloud','normal','surface'])$(k).onclick=()=>{
  state[k]=!state[k];
  if(!state.cloud&&!state.normal&&!state.surface)state[k==='surface'?'cloud':'surface']=true;
  for(const l of ['cloud','normal','surface'])$(l).setAttribute('aria-pressed',String(state[l]));
  render();
};
const touches=new Map();
function distance(){
  const [a,b]=touches.values();return Math.hypot(a.x-b.x,a.y-b.y);
}
canvas.onpointerdown=e=>{
  if(e.button!==0)return;
  canvas.setPointerCapture(e.pointerId);
  touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
};
canvas.onpointermove=e=>{
  const p=touches.get(e.pointerId);
  if(!p)return;
  const old=touches.size===2?distance():0,x=e.clientX,y=e.clientY;
  if(touches.size===1)rotate(x-p.x,y-p.y);
  p.x=x;p.y=y;
  if(old>3)zoom(distance()/old);
};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
  touches.delete(e.pointerId);if(!touches.size)render();
};
canvas.addEventListener('wheel',e=>{
  e.preventDefault();const dy=e.deltaY*(e.deltaMode===1?12:1);
  zoom(Math.exp(-Math.min(100,Math.max(-100,dy))*.0018));
},{passive:false});
canvas.ondblclick=reset;
canvas.onkeydown=e=>{
  const move={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];
  if(move)rotate(...move);
  else if(e.key==='+'||e.key==='=')zoom(1.2);
  else if(e.key==='-')zoom(1/1.2);
  else if(e.key==='Home')reset();
  else return;
  e.preventDefault();
};
let worker;
function dispatch(){
  if(!pending||busy||!worker)return;
  busy=true;worker.postMessage(pending);pending=null;
}
function adjust(){
  const values={};
  for(const key of ['gap','noise']){
    const el=$(key),v=+el.value;values[key]=v;
    $(key+'Out').textContent=v+'°';el.setAttribute('aria-valuetext',v+' 度');
    el.style.setProperty('--p',100*v/+el.max+'%');
  }
  pending=values;dispatch();
}
const receive=({data})=>{
  busy=false;model=data;
  const [m,e]=data.residual.toExponential(1).split('e');
  $('samples').textContent=data.points.length/3;
  $('tri').textContent=data.faces.length/3;
  $('iso').textContent=data.iso.toFixed(4);
  $('err').innerHTML=m+'×10<sup>'+e.replace('-','−')+'</sup>';
  $('status').textContent='';
  render(Boolean(pending));dispatch();
};
// 本地直接打开文件时，部分浏览器禁用文件来源的 Worker．
function runOnPage(){
  if(worker)worker.terminate();
  worker=null;busy=false;
  const script=document.createElement('script');
  script.src='solver.js';
  script.onload=()=>{
    worker={postMessage:({gap,noise})=>setTimeout(()=>receive({data:window.reconstructDemo(gap,noise)}),0)};
    adjust();
  };
  script.onerror=()=>{$('status').textContent='未能载入本地计算程序．';};
  document.head.appendChild(script);
}
try {
  if(location.protocol==='file:')runOnPage();
  else{
    worker=new Worker('solver.js');
    worker.onmessage=receive;
    worker.onerror=runOnPage;
  }
} catch {runOnPage();}
$('gap').oninput=$('noise').oninput=adjust;
adjust();
let sent=0;
new ResizeObserver(()=>{
  const height=Math.ceil(document.querySelector('main').getBoundingClientRect().height);
  if(sent!==height&&parent!==window){
    parent.postMessage({type:'ps-height',id:'recon',height},location.origin);sent=height;
  }
  render();
}).observe(document.querySelector('main'));
window.addEventListener('resize',()=>render());
