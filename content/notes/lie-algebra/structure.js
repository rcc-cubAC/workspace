(() => {
  'use strict';
  const {PI, sin, cos, hypot, abs} = Math;
  const mint='#61e6cf', rose='#ffa3bc', gold='#fed074', ink='#d6e5fa', grid='#3e536e', bg='#101e34';
  const rad=PI/180;
  const num=(v,n=3)=>(abs(v)<.5*10**-n?0:v).toFixed(n).replace('-','−');
  const arc=(x,y,r,a,b)=>Array.from({length:121},(_,i)=>{
    const t=(a+(b-a)*i/120)*rad;
    return [x+r*cos(t),y-r*sin(t)];
  });
  function axes(g,x,y,r,xlab,ylab,d){
    for(let i=-2;i<=2;i++){
      const j=i*d;
      const c=i===0?'#839bb7':grid;
      g.line(x+j,y-r,x+j,y+r,c,1.2,i?'4 5':'');
      g.line(x-r,y+j,x+r,y+j,c,1.2,i?'4 5':'');
    }
    g.text(x+r+10,y+6,xlab,ink,'start',18);
    g.text(x+15,y-r+2,ylab,ink,'start',18);
  }
  window.lieMeta.killing=[
    '自身配对与基灵型的核',
    '以 X、Y、Z 为标准正交基．左图中，金色表示 X、Z 平面中的单位向量 U，粉色表示将 U 顺时针转过 90° 得到的向量．右图横轴是单位向量 V 从 X 轴向 Z 轴转过的角度，青线表示 B(U,V)．金点与粉点分别对应左图的两个方向．平面外的基向量 Y 与 U 的配对值恒为零．',
    [['s','括号系数 s',-1,1,.05,-1],['angle','U 与 X 的夹角（度）',0,180,1,45]]
  ];
  window.lieLabs.killing=({s,angle},g)=>{
    const x=139,y=156,r=95;
    const val=a=>-2*(s*cos(angle*rad)*cos(a*rad)+sin(angle*rad)*sin(a*rad));
    const u=val(angle),v=val(angle-90),amp=hypot(u,v);
    g.text(142,26,'两个配对方向',ink);
    g.text(462,26,'配对值 B(U,V)',ink);
    g.line(284,18,284,303,grid,1.2);
    axes(g,x,y,102,'X','Z',r/2);
    g.circle(x,y,r,'none','#8da9c7',1.5);
    for(const [a,col] of [[angle,gold],[angle-90,rose]]){
      const X=x+r*cos(a*rad),Y=y-r*sin(a*rad);
      g.line(x,y,X,Y,col,3.2);
      g.circle(X,Y,5.4,col,bg,1.1);
    }
    g.circle(x,y,3.8,ink);
    g.text(139,293,'B(U,U) = '+num(u),gold,'middle',18);
    const X=a=>328+262*(a+180)/360, Y=b=>156-46*b;
    for(const a of [-180,-90,0,90,180]){
      g.line(X(a),61,X(a),251,grid,1.15,'4 4');
      g.text(X(a),273,String(a).replace('-','−')+'°',ink,'middle',17);
    }
    for(const b of [-2,-1,0,1,2]){
      g.line(328,Y(b),590,Y(b),b?grid:'#839bb7',1.25,b?'4 4':'');
      g.text(320,Y(b)+6,String(b).replace('-','−'),ink,'end',17);
    }
    g.path(Array.from({length:361},(_,i)=>[X(i-180),Y(val(i-180))]),mint,3.5);
    for(const [a,b,col] of [[angle,u,gold],[angle-90,v,rose]]){
      g.line(X(a),Y(0),X(a),Y(b),col,1.5,'4 4');
      g.circle(X(a),Y(b),5.8,col,bg,1.5);
    }
    g.text(459,303,'最大绝对值 '+num(amp),mint,'middle',18);
    const result=amp<1e-9?'三个基向量与 U 的配对值都为零，U 属于基灵型的核．':
      abs(u)<1e-9?'U 与自身配对为零，与粉色方向配对为 '+num(v)+'，故 U 不在核中．':
      'U 与自身配对为 '+num(u)+'，所以 U 不在核中．';
    return result+'基灵型矩阵的秩为 '+(s===0?1:3)+'．';
  };
  window.lieMeta.invariant=[
    '四个光点与二阶矩',
    '左图的每一格长 1．青点初始位于水平轴上，粉点初始位于竖直轴上．右图的横、纵坐标分别是旋转后的 a′ 和 b′，每一格表示 0.5．当 q 大于 1 时，金点转过的角度是平板转角的两倍．',
    [['q','青点到中心的距离 q',1,2.4,.1,2],['t','平板转角 θ（度）',0,360,1,45]],16
  ];
  window.lieLabs.invariant=({q,t},g)=>{
    const x=140,w=457,y=161,scale=43;
    const m=(q*q+1)/4,r=(q*q-1)/4,a=r*cos(2*t*rad),b=r*sin(2*t*rad);
    g.text(x,26,'光点的位置',ink);g.text(w,26,'二阶矩的无迹部分',ink);
    g.line(295,18,295,303,grid,1.2);
    axes(g,x,y,109,'x','y',scale);
    axes(g,w,y,109,'a′','b′',scale);
    for(const [angle,radius,col] of [[t,q*scale,mint],[t+90,scale,rose]]){
      const dx=radius*cos(angle*rad),dy=radius*sin(angle*rad);
      g.line(x-dx,y+dy,x+dx,y-dy,col,2.6);
      for(const s of [-1,1]){
        const tx=x+s*dx,ty=y-s*dy;
        g.circle(tx,ty,10,col+'33');g.circle(tx,ty,5.7,col,bg,1);
      }
    }
    if(t)g.path(arc(x,y,30,0,t),ink,1.8,'none','4 4');
    g.circle(x,y,3.2,ink);
    const dx=scale*2*a,dy=scale*2*b;
    if(r>0){
      g.circle(w,y,r*2*scale,'none','#8b9db7',1.6);
      g.path([[w+dx,y],[w+dx,y-dy],[w,y-dy]],gold,1.5,'none','4 4');
      g.line(w,y,w+dx,y-dy,gold,3.3);
      g.circle(w,y,3,ink);
    }
    g.circle(w+dx,y-dy,6,gold,bg,1);
    g.text(x,301,'平板转角 '+t+'°',mint);
    g.text(w,301,r?'累计转角 '+(2*t)+'°':'金点固定在原点',gold);
    return '平均值 m = '+num(m)+'，a′ = '+num(a)+'，b′ = '+num(b)+'．'+
      (r?'水平与竖直方向的均方值分别为 '+num(m+a)+' 和 '+num(m-a)+'．':'各方向的均方值均为 0.5，二阶矩无法确定转角．');
  };
})();
