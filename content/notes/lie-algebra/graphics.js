(() => {
  'use strict';
  const labs=window.lieLabs={};
  const {cos,sin,exp,PI:p,sinh,cosh,sqrt,abs,min,max}=Math;
  const mint='#61e6cf',rose='#ffa3bc',gold='#fed074',indigo='#a6bcff',muted='#bdd0e7',grid='#30465f',base='#101e34',ink='#eff5ff';
  const seq=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n,i));
  const fix=(n,d=3)=>(abs(n)<0.5*10**-d?0:n).toFixed(d).replace('-','−');
  const short=n=>+n.toFixed(2);
  const samples=(n,f)=>seq(n,t=>f(t));
  const clip=x=>Math.max(0,Math.min(1,x));
  const blend=(a,b,t)=>'rgb('+[0,2,4].map(i=>Math.round(parseInt(a.slice(i+1,i+3),16)*(1-clip(t))+parseInt(b.slice(i+1,i+3),16)*clip(t))).join(',')+')';
  function painter(id){
    let svg='';
    function add(markup){svg+=markup;}
    function path(points,color,sw=2,fill='none',dash=''){
      add('<path d="M'+points.map(a=>a.map(short).join(',')).join('L')+'" stroke="'+color+'" stroke-width="'+sw+'" stroke-dasharray="'+(dash||'none')+'" fill="'+fill+'" stroke-linecap="round" stroke-linejoin="round"/>');
    }
    function text(x,y,str,color=muted,anchor='middle',size=19){
      add('<text x="'+short(x)+'" y="'+short(y)+'" fill="'+color+'" text-anchor="'+anchor+'" font-size="'+size+'">'+str+'</text>');
    }
    function circle(x,y,r,fill,stroke='none',sw=1){add('<circle cx="'+short(x)+'" cy="'+short(y)+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>');}
    function line(x,y,x2,y2,c,sw=2,dash=''){path([[x,y],[x2,y2]],c,sw,'none',dash)}
    return {id,add,circle,line,path,text,svg:()=>svg};
  }
  window.liePlot=painter;
  const meta=window.lieMeta={};
  const deg=p/180,unit=[1,0,0],north=[0,1,0],up=[0,0,1];
  const dot=(v,w)=>v.reduce((s,x,i)=>s+x*w[i],0);
  const plus=(v,w,t=1)=>v.map((x,i)=>x+t*w[i]);
  const scale=(v,t)=>v.map(x=>x*t);
  const norm=v=>Math.hypot(...v);
  const between=(v,w)=>2*Math.atan2(norm(plus(v,w,-1)),norm(plus(v,w)));
  const rotX=([x,y,z],s)=>[x,y*cos(s)-z*sin(s),z*cos(s)+y*sin(s)];
  const rotY=([x,y,z],s)=>[x*cos(s)+z*sin(s),y,z*cos(s)-x*sin(s)];
  const rotZ=([x,y,z],s)=>[x*cos(s)-y*sin(s),y*cos(s)+x*sin(s),z];
  function pointer(g,a,b,color,sw=3){
    const dv=plus(a,b,-1),d=norm(dv);
    if(d<1)return;
    const dir=scale(dv,1/d),normal=[dir[1],-dir[0]],q=plus(b,dir,min(.6*d,sw*3));
    g.path([a,q],color,sw);
    g.path([b,plus(q,normal,sw*1.3),plus(q,normal,-sw*1.3),b],color,1,color);
  }
  function point(g,pos,color,r=5){g.circle(...pos,r+4,color+'2a');g.circle(...pos,r,color,base,1.3)}
  // 在八维空间中构造 E₈ 的全部根．沿考克斯特元的一条轨道取第一对傅里叶系数，得到投影平面．
  let E8;
  window.lieCover=()=>{
    const g=painter('roots'),D=seq(7,(_,i)=>seq(7,(_,j)=>+(i===j)));
    const roots=[],simple=[[.5,-.5,-.5,-.5,-.5,-.5,-.5,.5],plus(D[0],D[1]),...seq(5,(_,k)=>plus(D[k+1],D[k],-1))];
    for(let i=0;i<8;i++)for(let j=0;j<i;j++)for(const a of [-1,1])for(const b of [-1,1])roots.push(plus(scale(D[i],a),D[j],b));
    for(let mask=0;mask<256;mask++){
      const v=D.map((_,i)=>(mask>>i)&1?-.5:.5);
      if(v.reduce((a,b)=>a+b)%2===0)roots.push(v);
    }
    let u=scale(D[0],0),v=u,w=D[7];
    for(let k=0;k<30;k++){
      u=plus(u,w,cos(2*p*k/30));v=plus(v,w,sin(2*p*k/30));
      for(const a of simple)w=plus(w,a,-dot(w,a));
    }
    const raw=roots.map(r=>[dot(u,r),dot(v,r)]);
    const radii=[...new Set(raw.map(t=>norm(t).toFixed(5)))].sort((a,b)=>a-b);
    const rmax=+radii[7];
    const pts=raw.map(q=>plus([378,182],q,171/rmax)),ring=raw.map(q=>radii.indexOf(norm(q).toFixed(5)));
    const palette=[gold,rose,'#e6a8ff','#9eafff','#62dfff',mint,'#92efd6',gold];
    E8={roots,pts:raw.map(q=>plus([171,160],q,144/rmax)),ring};
    const paths=palette.map(()=>'');
    for(let i=0;i<240;i++)for(let j=0;j<i;j++){
      if(dot(roots[i],roots[j])!==1)continue;
      paths[max(ring[i],ring[j])]+='M'+pts[i].map(short).join(',')+'L'+pts[j].map(short).join(',');
    }
    paths.forEach((d,i)=>g.add('<path stroke="'+palette[i]+'" opacity="'+(.32-.026*i)+'" stroke-width=".9" fill="none" d="'+d+'"/>'));
    pts.forEach((q,i)=>{const c=palette[ring[i]];g.circle(...q,5.5,c+'23');g.circle(...q,2.3,c)});
    return '<svg viewBox="0 0 675 365" role="img" aria-label="E₈ 的 240 条根在考克斯特平面上的投影">'+g.svg()+'</svg>';
  };
  const angleControl=['angle','观察方位（度）',-180,180,1,-53];
  function sphere(g,cx,cy,r,az,elev=24){
    const a=az*deg,b=elev*deg;
    const proj=([x,y,z])=>[cx+r*(-sin(a)*x+cos(a)*y),cy+r*(sin(b)*(cos(a)*x+sin(a)*y)-cos(b)*z)];
    g.add('<defs><radialGradient id="'+g.id+cx+'" cx=".36" cy=".28" r=".8"><stop stop-color="#254461"/><stop offset="1" stop-color="#101d34"/></radialGradient></defs>');
    g.circle(cx,cy,r,'url(#'+g.id+cx+')','#5b799e',1.3);
    for(let i=-2;i<3;i++){
      const th=i*p/6;
      g.path(seq(80,t=>proj([cos(2*p*t)*cos(th),sin(2*p*t)*cos(th),sin(th)])),i?'#35526e':'#597899',i?.85:1.45);
    }
    for(let i=0;i<6;i++)
      g.path(seq(72,t=>proj(rotZ([cos(2*p*t),0,sin(2*p*t)],i*p/6))),'#35526e',.9);
    const o=[cx,cy];
    for(const [v,l] of [[unit,'x'],[north,'y'],[up,'z']]){
      const w=proj(scale(v,1.1));
      g.path([proj(scale(v,-1)),w],'#91aac7',1.25,'none','4 5');
      const q=proj(scale(v,1.25));g.text(q[0],q[1]+5,l,ink,'middle',16);
    }
    g.circle(cx,cy,3,ink);
    return {o,proj,arrow:(v,col)=>{pointer(g,o,proj(v),col,3.4);point(g,proj(v),col,4.6)}};
  }
  meta.order=['两条视线的终点','金点是最初的镜头方向，淡紫线记录第一次转动．青线与粉线分别记录两种次序下的第二次转动．球心是相机的位置，拖动球面可改变观察方位．',[['t','每次转角（度）',0,90,.5,90],angleControl],12];
  labs.order=({t,angle},g)=>{
    const h=t*deg,a=rotY(unit,h),b=rotX(a,h);
    for(const i of [0,1]){
      const x=i?462:158,col=i?rose:mint;
      g.text(x,25,i?'先绕 x 轴，再绕 y 轴':'先绕 y 轴，再绕 x 轴',col);
      const {proj,arrow}=sphere(g,x,160,94,angle);
      if(!i)g.path(seq(48,s=>proj(rotY(unit,s*h))),indigo,3);
      g.path(seq(48,s=>proj(i?rotY(unit,s*h):rotX(a,s*h))),col,3.6);
      point(g,proj(unit),gold,5);
      arrow(i?a:b,col);
      g.text(x,303,'('+ (i?a:b).map(n=>fix(n,2)).join(', ')+')',ink);
    }
    return '两条视线的夹角为 '+fix(between(a,b)/deg,2)+'°．'+(t===90?'左图的镜头朝北，右图的镜头朝下．':'两条视线的北向分量相差 '+fix(b[1],5)+'．');
  };
  const plane=(g,cx,cy,r,label,xname,yname)=>{
    const at=(x,y)=>[cx+x*r,cy-y*r],o=at(0,0);
    g.text(cx,24,label,ink);
    g.circle(cx,cy,r,'#172e49','#547897',1.5);
    for(let j=0;j<24;j++)g.path([at(cos(j*p/12),sin(j*p/12)),at(.95*cos(j*p/12),.95*sin(j*p/12))],'#6791ac',1);
    for(const k of [-1,1]){
      g.path([o,at(k*1.14,0)],'#57718e',1.5);
      g.path([o,at(0,k*1.12)],'#57718e',1.5);
    }
    g.text(cx+1.2*r,cy+6,xname,muted,'middle',17);
    g.text(cx+16,cy-1.04*r,yname,muted,'start',17);
    const polar=(t,s=1)=>at(cos(t)*s,sin(t)*s);
    return {o,at,polar,arc:(t,s,c)=>g.path(seq(80,u=>polar(t*u,s)),c,3)};
  };
  meta.coordinates=['同一个路标的两组坐标','左图以正东、正北为坐标轴．青线是镜头朝向，粉线指向机身左侧．右图改用相机坐标，两图中的金点都表示正东方的同一个路标．',[['t','相机左转角度（度）',0,180,1,55]],12];
  labs.coordinates=({t},g)=>{
    const a=t*deg,L=plane(g,151,161,99,'固定坐标系','东','北'),R=plane(g,458,161,99,'相机坐标系','前','左');
    for(const [f,h] of [[L,a],[R,0]]){
      pointer(g,f.o,f.polar(h),mint);
      pointer(g,f.o,f.polar(h+p/2),rose);
    }
    L.arc(a,.42,mint);R.arc(-a,1,gold);
    const q=R.polar(-a);
    g.path([R.at(cos(a),0),q,R.at(0,-sin(a))],gold,1.7,'none','4 4');
    g.path([R.o,q],gold,2.2);
    point(g,L.polar(0),gold,6);point(g,q,gold,6);
    g.text(151,303,'p = (1, 0)',gold);g.text(458,303,'q = ('+fix(cos(a),2)+', '+fix(-sin(a),2)+')',gold);
    return '沿镜头方向的坐标为 '+fix(cos(a))+'，沿机身左侧方向的坐标为 '+fix(-sin(a))+'．'+(t>90?'路标位于相机后方．':'');
  };
  meta.spectrum=['复平面上的转动与矩阵的幂','横轴为实部，纵轴为虚部．左图从金点 1 出发，每转一次标出一个点．右图给出旋转矩阵的 n 次幂的两个特征值，重合时显示为同心圆．',[['a','每次转角（度）',0,180,1,40],['n','旋转次数 n',1,12,1,4]]];
  labs.spectrum=({a,n},g)=>{
    const h=a*deg,L=plane(g,151,161,99,'依次旋转 n 次','实','虚'),R=plane(g,458,161,99,'两个特征值','实','虚');
    const q=L.polar(n*h),z=R.polar(n*h),w=R.polar(-n*h);
    g.path(seq(n,(_,i)=>L.polar(i*h)),mint,2);
    for(let i=0;i<=n;i++)point(g,L.polar(i*h),i?mint:gold,4);
    pointer(g,L.o,q,mint,2.7);
    g.path([z,w],muted,1.5,'none','5 6');
    pointer(g,R.o,z,mint);pointer(g,R.o,w,rose);
    point(g,z,mint,7);point(g,w,rose,4.5);
    g.text(151,303,'nθ = '+(n*a)+'°',mint);
    g.text(458,303,'实部 '+fix(cos(n*h)),ink);
    return '旋转 '+n+' 次后的点为 ('+fix(cos(n*h))+', '+fix(sin(n*h))+')．'+(abs(sin(n*h))<1e-9?'两个特征值相等．':'两个特征值的虚部分别为 '+fix(sin(n*h))+' 和 '+fix(-sin(n*h))+'．');
  };
  window.nearestLieRoot=(x,y)=>{
    const d=E8.pts.map(q=>norm(plus(q,[x,y],-1)));
    return d.indexOf(min(...d))+1;
  };
  meta.e8=['八维空间中夹角为六十度的根','点选左图中的任意一条根，金点表示所选的根．青点和粉点分别表示与它内积为 1 的第一类和第二类根．右侧按投影半径从小到大，统计每个圆周上的相邻点数．',[['i','所选根的编号',1,240,1,4]]];
  labs.e8=({i},g)=>{
    const {roots,pts,ring}=E8,j=i-1,counts=Array(8).fill(0);
    let a=0,b=0;
    const near=roots.map((r,k)=>dot(roots[j],r)===1);
    for(let k=0;k<240;k++){
      if(!near[k])continue;
      counts[ring[k]]++;
      if(k<112)a++;else b++;
      g.path([pts[j],pts[k]],k<112?'#377e83':'#88566d',1.1);
    }
    pts.forEach((q,k)=>g.circle(...q,near[k]?3.6:2.35,near[k]?(k<112?mint:rose):'#526788'));
    point(g,pts[j],gold,5);
    g.text(473,30,'各圆周上的相邻点数',ink);
    counts.forEach((n,k)=>{
      const y=58+26*k;
      g.text(367,y+5,k+1,muted,'middle',16);
      g.line(390,y,546,y,grid,9);
      if(n)g.line(390,y,390+156*n/max(...counts),y,ring[j]===k?gold:indigo,9);
      g.text(575,y+5,n,ink,'middle',17);
    });
    g.text(468,292,'第一类 '+a+'　 第二类 '+b,ink,'middle',18);
    return '选定的根为 ('+roots[j].map(n=>String(n).replace('-','−')).join(', ')+')．与它相连的根共有 '+a+' + '+b+' = '+(a+b)+' 条．';
  };
  function axes(g,{xmax,ymax,xs,ys,title,xlabel}){
    const X=x=>56+517*x/xmax,Y=y=>263-204*y/ymax;
    g.text(306,29,title,ink);
    for(const x of xs){
      g.line(X(x),Y(0),X(x),Y(ymax),grid,1.15);
      g.text(X(x),289,x,muted,'middle',17);
    }
    for(const y of ys){
      g.line(X(0),Y(y),X(xmax),Y(y),grid,1.15);
      g.text(43,Y(y)+6,y,muted,'end',17);
    }
    g.text(310,313,xlabel,muted,'middle',16);
    const curve=(f,c,dash='')=>g.path(seq(128,t=>[X(xmax*t),Y(f(xmax*t))]),c,3.1,'none',dash);
    const mark=(x,y,c,r=5)=>point(g,[X(x),Y(y)],c,r);
    return {curve,mark,X,Y};
  }
  meta.second=['交换次序后的北向分量之差','横轴是每次转角的度数，代入公式时换算为弧度 t．青线表示北向分量之差 sin²t，粉色虚线表示近似值 t²，金色竖线标记给定的转角．',[['t','每次转角（度）',0,60,.5,30]],10];
  labs.second=({t},g)=>{
    const {curve,X,mark}=axes(g,{xmax:60,ymax:1.2,xs:[0,10,20,30,40,50,60],ys:[0,.3,.6,.9,1.2],title:'北向分量之差与二阶近似',xlabel:'每次转角（度）'});
    const h=t*deg,v=sin(h)**2;
    g.line(X(t),57,X(t),263,gold,1.6,'6 5');
    curve(x=>(x*deg)**2,rose,'9 7');curve(x=>sin(x*deg)**2,mint);
    mark(t,h*h,rose,6);mark(t,v,mint,4.2);
    return '北向分量之差为 '+fix(v,5)+'，二阶近似值为 '+fix(h*h,5)+'．'+(t===0?'两者的比值在零点没有定义，极限为 1．':'前者除以后者为 '+fix(v/(h*h),5)+'．');
  };
  const trace=(g,s,f,stop,clr)=>{
    g.path(seq(144,t=>s.proj(f(t))),muted,1.6,'none','4 5');
    g.path(seq(144,t=>s.proj(f(t*stop))),clr,3.2);
    point(g,s.proj(unit),gold,5);
    s.arrow(f(stop),clr);
  };
  meta.loop=['四次转动后的镜头方向','左图金点表示初始方向，青线表示实际走过的轨迹．右图比较完成四次转动后的视线夹角与绕竖直轴转过 t² 弧度的近似值．拖动球面可改变观察方位．',[['a','每步转角（度）',1,60,1,35],['t','已完成的动作数',0,4,.02,4],angleControl],12];
  labs.loop=({a,t,angle},g)=>{
    const h=a*deg;
    function path(u){
      let q=unit;
      [rotY,rotX,rotY,rotX].forEach((rot,k)=>q=rot(q,h*(k<2?-1:1)*clip(4*u-k)));
      return q;
    }
    const s=sphere(g,163,162,111,angle);
    trace(g,s,path,t/4,mint);
    const real=between(unit,path(1))/deg,approx=h*h/deg,bar=195/max(approx,real);
    g.text(456,64,'完成四次转动后',ink);
    for(const [n,name,c,y] of [[real,'视线的夹角',mint,120],[approx,'二阶近似',rose,211]]){
      g.text(340,y,name,c,'start',18);g.text(586,y,fix(n,2)+'°',c,'end',18);
      g.line(348,y+26,543,y+26,grid,13);
      g.line(348,y+26,348+bar*n,y+26,c,13);
    }
    return '当前的视线方向为 ('+path(t/4).map(x=>fix(x)).join(', ')+')．四步完成后，视线夹角与二阶近似值相差 '+fix(abs(real-approx),4)+'°．';
  };
  const intensity=['e','角速率之比 ε',0,.8,.01,.2];
  const delta=e=>2*p*e*e/(Math.hypot(1,e)+1);
  const beta=e=>2*Math.asin(sin(delta(e)/2)/Math.hypot(1,e));
  meta.drift=['转轴和镜头各自的轨迹','左图表示在水平面内转动的角速度方向，右图表示视线方向．金点均为正东，虚线补全一个周期内的轨迹．拖动球面可以同时改变两图的观察方位．',[intensity,['t','已经过的周期数',0,1,.005,1],['angle','观察方位（度）',-180,180,1,-20]],12];
  labs.drift=({e,t,angle},g)=>{
    const d=Math.hypot(1,e);
    function view(u){
      const s=2*p*u,b=d*s;
      return rotZ([(e*e+cos(b))/(d*d),-sin(b)/d,-e*(1-cos(b))/(d*d)],s);
    }
    g.text(155,25,'转轴的方向',rose);g.text(461,25,'镜头的方向',mint);
    const L=sphere(g,155,167,105,angle),R=sphere(g,461,167,105,angle);
    if(e>0)trace(g,L,u=>rotZ(unit,2*p*u),t,rose);
    else g.text(154,307,'角速度为零',rose);
    trace(g,R,view,t,mint);
    const end='经过一个周期后，视线与正东的夹角为 '+fix(beta(e)/deg,2)+'°．';
    if(!e)return '相机静止，镜头始终朝东．';
    return t===1?'转轴已回到正东．'+end:'当前视线与正东的夹角为 '+fix(between(unit,view(t))/deg,2)+'°．'+end;
  };
  meta.residual=['一个周期后的两个角度','改变 a，保持 ν 不变．青线表示视线与正东的夹角 β，金线表示机身的转角 δ，粉色虚线表示二阶近似 πε²．所有纵坐标都已换算成度数．',[intensity]];
  labs.residual=({e},g)=>{
    const {curve,mark,X}=axes(g,{xmax:.8,ymax:120,xs:[0,.2,.4,.6,.8],ys:[0,30,60,90,120],title:'转角（度）',xlabel:'角速率之比 ε'});
    g.line(X(e),59,X(e),263,muted,1.5,'5 5');
    for(const [f,c,d,r] of [[x=>p*x*x,rose,'7 7',7],[delta,gold,'',5],[beta,mint,'',3.8]]){
      curve(x=>f(x)/deg,c,d);mark(e,f(e)/deg,c,r);
    }
    return '视线与正东的夹角为 '+fix(beta(e)/deg,2)+'°，机身转角为 '+fix(delta(e)/deg,2)+'°，二阶近似值为 '+fix(180*e*e,2)+'°．';
  };
})();
