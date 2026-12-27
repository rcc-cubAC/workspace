'use strict';
const $=id=>document.getElementById(id);
const canvas=$('view'), ctx=canvas.getContext('2d'), stage=$('stage');
const xy=[[0,0,0],[0,1,0],[1,0,0],[1,1,0],[1,0,1],[1,1,1],[0,0,1],[0,1,1]];
const edges=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,6],[1,7],[2,4],[3,5]];
const faces=[[0,5,1,4],[1,11,2,10],[2,7,3,6],[3,9,0,8],[4,10,6,8],[5,11,7,9]];
// 以百分之一为单位，顶点取奇数，滑块只取偶数，交点始终在棱的内部．
const sets={
  sweep:[15,85,25,35,45,55,65,75],
  one:[15,85,15,15,15,15,15,15],
  pair:[15,85,15,85,15,15,15,15],
  face:[15,85,15,85,15,85,15,85],
  opposite:[15,85,15,15,85,15,15,15]
};
const fixed=v=>(v/100).toFixed(2);
const interpolate=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
// 这些配置在每个正方形面上至多有两个交点．按共面关系逐一连接，得到闭折线．
// 每个三角形的顶点都是立方体棱上的交点，不在面内或体内增设顶点．
function section(values,c) {
  const cuts=new Map(), links=edges.map(()=>[]), patches=[];
  edges.forEach(([a,b],i)=>{
    if((values[a]>c)===(values[b]>c))return;
    const t=(c-values[a])/(values[b]-values[a]);
    cuts.set(i,interpolate(xy[a],xy[b],t));
  });
  for(const face of faces){
    const crossing=face.filter(i=>cuts.has(i));
    if(!crossing.length) continue;
    if(crossing.length!==2)throw Error('配置在公共面上含有四个交点');
    const [a,b]=crossing;
    links[a].push(b);links[b].push(a);
  }
  const visited=new Set();
  for(const start of cuts.keys()){
    if(visited.has(start))continue;
    const loop=[];
    let i=start;
    do{
      visited.add(i);loop.push(i);
      i=links[i].find(j=>!visited.has(j));
    }while(i!==undefined);
    // 六边形交替选取三个顶点组成中心三角形，再补上三个角．
    if(loop.length===6){
      for(const [a,b,d] of [[0,2,4],[0,1,2],[2,3,4],[4,5,0]])patches.push([loop[a],loop[b],loop[d]]);
    }else{
      for(let j=1;j<loop.length-1;j++)patches.push([loop[0],loop[j],loop[j+1]]);
    }
  }
  return {cuts,patches};
}
let w=0,h=0,az,el,zoom;
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
function line(p,q,color,size=1,dash=[]){
  ctx.setLineDash(dash);ctx.strokeStyle=color;ctx.lineWidth=size;
  ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();ctx.setLineDash([]);
}
function dot([x,y],r,fill,stroke){
  ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=fill;ctx.fill();
  ctx.lineWidth=1.7;ctx.strokeStyle=stroke;ctx.stroke();
}
function draw(){
  if(!w||!h)return;
  const values=sets[$('case').value], c=+$('level').value;
  const {cuts,patches}=section(values,c),t=(c-15)/70;
  $('hits').textContent=cuts.size;$('tris').textContent=patches.length;
  $('number').textContent=$('val').textContent=fixed(c);
  $('approx').textContent=(c-15)%7===0?'=':'≈';
  $('t').textContent=t.toFixed(3);$('point').style.left=t*100+'%';
  $('level').setAttribute('aria-valuetext',fixed(c));
  $('minus').disabled=zoom<=0.68;$('plus').disabled=zoom>=1.18;
  canvas.setAttribute('aria-label','立方体内等值为 '+fixed(c)+' 的等值面，含 '+cuts.size+' 个交点和 '+patches.length+' 个三角形．方向键旋转，按加减键缩放．');
  const ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
  const width=Math.abs(ca)+Math.abs(sa),height=ce+Math.abs(se)*width;
  const scale=Math.min((w-78)/1.48*zoom,(h-93)/1.52*zoom,(w-24)/width,(h-55)/height);
  const X=w/2,Y=(h-30)/2;
  function proj([a,b,d]){
    const x=a-.5,y=b-.5,z=d-.5,k=-sa*x+ca*z;
    return [X+scale*(ca*x+sa*z),Y+scale*(se*k-ce*y),se*y+ce*k];
  }
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle='rgba(128,175,226,.16)';
  for(let i=X%19;i<w;i+=19)for(let j=Y%19;j<h-26;j+=19)ctx.fillRect(i,j,1,1);
  const verts=xy.map(proj),P=[];
  for(const [i,v] of cuts)P[i]=proj(v);
  const gold='#ffd268',mint='#56e6ce',pale='#d4e4f7',ink='#0d2036';
  edges.forEach(([a,b])=>line(verts[a],verts[b],'#688fac',1.3,[5,4]));
  const colors=['rgba(233,97,74,.89)','rgba(15,183,183,.88)','rgba(249,157,76,.9)','rgba(34,201,185,.82)'];
  const depth=f=>f.reduce((s,i)=>s+P[i][2],0);
  patches.map((f,i)=>({f,i})).sort((a,b)=>depth(a.f)-depth(b.f)).forEach(({f,i})=>{
    ctx.beginPath();f.forEach((e,j)=>j?ctx.lineTo(...P[e].slice(0,2)):ctx.moveTo(...P[e].slice(0,2)));
    ctx.closePath();
    const start=P[f[0]],end=P[f[2]], paint=ctx.createLinearGradient(start[0],start[1],end[0],end[1]);
    paint.addColorStop(0,colors[i]);paint.addColorStop(1,['#ff8561df','#27ddc7e8','#ffd577eb','#1893afea'][i]);
    ctx.fillStyle=paint;ctx.fill();
    ctx.strokeStyle='#ffe4ba';ctx.lineWidth=1.6;ctx.lineJoin='round';ctx.stroke();
  });
  edges.forEach(([a,b],i)=>{
    const eye=[-sa*ce,se,ca*ce];
    const front=xy[a].some((v,k)=>v===xy[b][k]&&(v-.5)*eye[k]>0);
    if(front||i===0)line(verts[a],verts[b],i===0?gold:'#abcce2',i===0?2.6:1.55);
  });
  verts.forEach((p,i)=>{
    const high=values[i]>c;
    dot(p,5.2,high?mint:ink,high?ink:pale);
  });
  P.forEach(([x,y],i)=>{
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);
    const r=i===0?5.8:4.7;
    ctx.lineWidth=1.7;ctx.fillStyle=gold;ctx.strokeStyle=ink;
    ctx.fillRect(-r,-r,2*r,2*r);ctx.strokeRect(-r,-r,2*r,2*r);
    ctx.restore();
  });
  // 沿各顶点向外的方向优先放置文字．视角变化时，搜索不挡住交点或已有标签的位置．
  const boxes=[], points=verts.concat(Array.from(cuts.keys(),i=>P[i]));
  const font=w<375?12:13;
  ctx.font='550 '+font+'px -apple-system,BlinkMacSystemFont,sans-serif';
  verts.forEach(([x,y],i)=>{
    const label=(i<2?'AB'[i]+' ':'')+fixed(values[i]);
    const rx=Math.ceil(ctx.measureText(label).width/2)+5,ry=10;
    const angle=Math.atan2(y-Y,x-X);
    let best=Infinity, xx,yy;
    for(const extra of [0,15,32,55])for(let k=-8;k<8;k++){
      const u=angle+Math.PI*k/8,cs=Math.cos(u),sn=Math.sin(u);
      const dist=Math.min((rx+8)/Math.abs(cs),(ry+8)/Math.abs(sn))+extra;
      const bx=clamp(x+dist*cs,rx+3,w-rx-3),by=clamp(y+dist*sn,ry+3,h-ry-31);
      let score=Math.abs(k)*4+extra+Math.hypot(bx-x,by-y)/8;
      for(const [px,py] of points)if(Math.abs(bx-px)<rx+7&&Math.abs(by-py)<ry+7)score+=300;
      for(const [px,py,r] of boxes)if(Math.abs(bx-px)<rx+r+2&&Math.abs(by-py)<22)score+=800;
      if(score<best){xx=bx;yy=by;best=score;}
    }
    boxes.push([xx,yy,rx]);
    const col=values[i]>c?mint:pale;
    if(Math.hypot(x-xx,y-yy)>rx+13)line([x,y],[xx,yy],col,.8);
    ctx.fillStyle='rgba(11,27,47,.94)';ctx.beginPath();ctx.roundRect(xx-rx,yy-ry,2*rx,2*ry,5);ctx.fill();
    ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,xx,yy+.5);
  });
}
function reset(){
  az=1.95;el=.48;zoom=1;$('level').value=50;$('case').value='sweep';draw();
}
function resize(){
  w=stage.clientWidth;h=stage.clientHeight;
  const ratio=Math.min(devicePixelRatio||1,3);
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
  ctx.setTransform(ratio,0,0,ratio,0,0);draw();
  if(window.parent!==window&&location.origin!=='null'){
    parent.postMessage({type:'ps-height',id:'cube',height:Math.ceil($('app').getBoundingClientRect().height)},location.origin);
  }
}
function magnify(k){zoom=clamp(zoom*k,.68,1.18);draw();}
function spin(dx,dy){az+=dx;el=clamp(el+dy,-1.5,1.5);draw();}
$('level').addEventListener('input',draw);$('case').addEventListener('change',draw);
$('reset').onclick=reset;$('plus').onclick=()=>magnify(1.1);$('minus').onclick=()=>magnify(1/1.1);
canvas.addEventListener('wheel',e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.002));},{passive:false});
canvas.addEventListener('keydown',e=>{
  const a={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key];
  if(a)spin(...a);else if(['+','=','-'].includes(e.key))magnify(e.key==='-'?1/1.1:1.1);else return;
  e.preventDefault();
});
const pointers=new Map();
function distance(){
  const [a,b]=pointers.values();return Math.hypot(a[0]-b[0],a[1]-b[1]);
}
canvas.addEventListener('pointerdown',e=>{
  canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);
});
canvas.addEventListener('pointermove',e=>{
  const old=pointers.get(e.pointerId);if(!old)return;
  const gap=pointers.size===2?distance():0;
  pointers.set(e.pointerId,[e.clientX,e.clientY]);
  if(pointers.size===1)spin((e.clientX-old[0])*.012,(e.clientY-old[1])*.012);
  else if(gap>1)magnify(distance()/gap);
});
for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,e=>pointers.delete(e.pointerId));
reset();resize();
const observer=new ResizeObserver(resize);observer.observe($('app'));observer.observe(stage);
window.addEventListener('load',resize);
