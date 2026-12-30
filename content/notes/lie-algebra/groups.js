(() => {
  'use strict';
  const {PI, sin, cos, atan, hypot, expm1, log1p} = Math;
  const mint='#61e6cf', gold='#fed074', rose='#ffa3bc', violet='#b8b1ff', ink='#d6e5fa';
  const muted='#afc4dd', grid='#314c6a', axis='#6e8da9', base='#101e34';
  const seq=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n,i));
  const degree=PI/180;
  const decimal=(v,p=4)=>v===0?'0':Math.abs(v)>=1e-3?v.toFixed(p):v.toPrecision(3);
  const label=(g,x,y,s,a='middle')=>g.text(x,y,s,muted,a,17);
  function legend(g,x,s,color,dash=''){
    g.line(x,298,x+25,298,color,3,dash);
    g.text(x+33,304,s,ink,'start',18);
  }
  function point(g,p,r,c){
    g.circle(...p,r,c,base,1.8);
  }
  // 曲线均使用等距的自变量采样点．网格原点可以在上方或下方．
  function chart(g,left,right,top,bottom,xmax,ymax,xticks,yticks,fmt,down=false,suffix=''){
    const X=x=>left+(right-left)*x/xmax;
    const Y=y=>down?top+(bottom-top)*y/ymax:bottom-(bottom-top)*y/ymax;
    for(const x of xticks){
      g.line(X(x),top,X(x),bottom,x?grid:axis,x?1:1.6);
      label(g,X(x),bottom+23,x+suffix);
    }
    for(const y of yticks){
      g.line(left,Y(y),right,Y(y),y?grid:axis,y?1:1.6);
      label(g,left-10,Y(y)+6,fmt(y),'end');
    }
    return (x,y)=>[X(x),Y(y)];
  }

  window.lieMeta.exponential=[
    '圆盘上的标记与沿切线计算的位置',
    '左图以圆心为原点，青线是半径为 1 的圆弧，金色折线是 N 步近似．右图横轴是已用时间占总时间的比例，纵轴是半径的相对误差，刻度随误差调整．金线与紫线分别连接分成 N 步和 2N 步时各步的计算值．',
    [['angle','圆盘转角（度）',0,90,1,90],['n','步数 N',1,128,1,4]]
  ];
  window.lieLabs.exponential=({angle,n},g)=>{
    const t=angle*degree,h=t/n;
    const xy=chart(g,49,267,44,244,1.744,1.6,[0,.5,1,1.5],[0,.5,1,1.5],String);
    g.text(161,25,'标记的位置',ink);
    label(g,28,32,'y');label(g,273,267,'x');
    const arc=a=>seq(80,s=>xy(cos(a*s),sin(a*s)));
    g.path([xy(0,0),...arc(PI/2),xy(0,0)],'none',0,'#61e6cf0d');
    g.path(arc(PI/2),axis,1.7,'none','4 5');
    g.path([xy(0,0),...arc(t),xy(0,0)],'none',0,'#61e6cf17');
    const path=[xy(1,0)];
    let x=1,y=0;
    for(let i=0;i<n;i++){
      [x,y]=[x-h*y,y+h*x];
      path.push(xy(x,y));
    }
    const exact=xy(cos(t),sin(t));
    g.line(...xy(0,0),...exact,mint,1.4,'5 4');
    g.line(...xy(0,0),...path[n],gold,1.4,'4 5');
    g.path(arc(t),mint,3.8);
    g.path(path,gold,2.8);
    if(n<=24)path.slice(1,-1).forEach(p=>point(g,p,3.8,gold));
    point(g,path[0],4.8,ink);
    point(g,exact,7.2,mint);
    point(g,path[n],4.8,gold);

    // 对很小的步长，直接求 r−1 容易损失精度．
    const error=(steps,i)=>100*expm1(.5*i*log1p((t/steps)**2));
    const err=error(n,n);
    const unit=err?10**Math.floor(Math.log10(err)):1;
    const ymax=unit*([1,2,4,6,8,10].find(a=>err<=unit*a)||10);
    const fmt=v=>v===0?'0':String(+v.toPrecision(3));
    const pos=chart(g,377,591,44,244,1,ymax,[0,.25,.5,.75,1],[0,.25*ymax,.5*ymax,.75*ymax,ymax],fmt);
    g.text(481,25,'半径相对误差（%）',ink);
    for(const [steps,c] of [[n,gold],[2*n,violet]]){
      const points=seq(steps,(s,i)=>pos(s,error(steps,i)));
      g.path(points,c,3);
      if(steps<=20)points.slice(1,-1).forEach(p=>point(g,p,3.6,c));
      point(g,points[steps],5.6,c);
    }
    legend(g,42,'圆周运动',mint);
    legend(g,178,'切线近似',gold);
    legend(g,378,n+' 步',gold);
    legend(g,498,2*n+' 步',violet);
    if(!angle)return '圆盘尚未转动，标记和两个近似位置都在起点．';
    const angleEst=n*atan(h)/degree;
    return '分成 '+n+' 步，算得半径约为 '+(1+err/100).toFixed(err<1?7:5)+'，转角约为 '+angleEst.toFixed(angle-angleEst<.01?4:2)+'°．步数加倍后，半径相对误差由 '+decimal(err)+'% 减至 '+decimal(error(2*n,2*n))+'%．';
  };

  // 绕 (t,t,b) 所定的轴旋转，转角为向量的长度．只需求旋转矩阵的第一列．
  function rotated(t,b){
    const a=hypot(t,t,b);
    if(!a)return [1,0,0];
    const u=t/a,w=b/a,c=cos(a),s=sin(a),d=1-c;
    return [c+d*u*u,s*w+d*u*u,-s*u+d*u*w];
  }
  function endpoints(angle){
    const t=angle*degree,s=sin(t),c=cos(t);
    const p=[c,s*s,-s*c],q=rotated(t,0),r=rotated(t,t*t/2);
    const distance=v=>hypot(v[0]-p[0],v[1]-p[1],v[2]-p[2]);
    return {p,q,r,one:distance(q),two:distance(r)};
  }
  const curves=seq(120,s=>endpoints(60*s));
  window.lieMeta.adjoint=[
    '两次转动后镜头朝向的近似误差',
    '左图将单位向量的终点投影到 yz 平面，横轴向右为北，纵轴向上为正．青线表示先绕 y 轴再绕 x 轴的精确结果，粉线和金线分别表示用一阶和二阶近似计算的结果．右图横轴是每次转动的角度，纵轴是三维空间中近似终点到精确终点的距离．圆点标出所选角度的结果．',
    [['t','每次转角（度）',0,60,1,30]],12
  ];
  window.lieLabs.adjoint=({t},g)=>{
    g.text(168,25,'视线终点的投影',ink);
    g.text(479,25,'终点距离误差',ink);
    const xy=chart(g,62,270,49,244,.8,.75,[0,.2,.4,.6,.8],[0,.2,.4,.6],v=>v?'−'+v:'0',true);
    label(g,37,32,'z');label(g,297,54,'y');
    const project=p=>xy(p[1],-p[2]);
    const pos=chart(g,371,588,49,244,60,.45,[0,15,30,45,60],[0,.1,.2,.3,.4],String,false,'°');
    const current=endpoints(t);
    g.line(...pos(t,0),...pos(t,.45),muted,1.4,'5 4');
    for(const [key,c,width,dash] of [['q',rose,3,''],['p',mint,4,''],['r',gold,2.5,'5 5']]){
      g.path(curves.map(d=>project(d[key])),c,width,'none',dash);
    }
    for(const [key,e,c] of [['q','one',rose],['r','two',gold]]){
      g.path(curves.map((d,i)=>pos(i/2,d[e])),c,3);
      point(g,pos(t,current[e]),5.4,c);
      g.line(...project(current.p),...project(current[key]),c,1.6,'3 3');
    }
    point(g,project(current.q),5.5,rose);
    point(g,project(current.p),7.3,mint);
    point(g,project(current.r),4.7,gold);
    legend(g,75,'精确值',mint);
    legend(g,252,'一阶近似',rose);
    legend(g,444,'二阶近似',gold,'5 5');
    if(!t)return '转角为零，三种计算所得的单位向量都沿 x 轴正向，两个距离误差均为零．';
    return '两次各转 '+t+'°，一阶近似的终点距离误差为 '+decimal(current.one)+'，二阶近似的误差为 '+decimal(current.two)+'．';
  };
})();
