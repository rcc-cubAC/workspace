(() => {
  'use strict';
  const mint='#61e6cf', pink='#ffa3bc', gold='#fed074', violet='#b8b1ff';
  const ink='#d6e5fa', muted='#a0b6d1', grid='#35516f', bg='#101e34';
  const fmt=(x,n=1)=> (Math.abs(x)<.5*10**-n ? 0 : x).toFixed(n).replace('-','−');
  const sub=n=>String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
  const split=g=>g.line(306,22,306,298,grid,1.2);
  const colors=[mint,pink,violet];
  window.lieMeta.rootplane=[
    '同一组频率在三个方向上的投影',
    '左图中青、粉、紫三条直线分别沿三条根的方向，金线表示频率偏差向量 d，按根向量的一半比例绘制．虚线连接 d 的端点与各垂足．右图横轴是频率差，单位为赫兹，向右为正．',
    [['x','系数 x',-1.2,1.2,.1,1],['y','系数 y',-1.2,1.2,.1,1]]
  ];
  window.lieLabs.rootplane=({x,y},g)=>{
    split(g);
    const cx=149,cy=157,r=93,s=Math.sqrt(3)/2;
    const roots=[[1,0],[-.5,s],[.5,s]], values=[2*x-y,2*y-x,x+y];
    const dx=cx+r*(x-y/2)/2,dy=cy-r*s*y/2;
    const labels=['α₁','α₂','α₁+α₂'], negatives=['−α₁','−α₂','−α₁−α₂'];
    const hex=Array.from({length:7},(_,i)=>[cx+r*Math.cos(i*Math.PI/3),cy-r*Math.sin(i*Math.PI/3)]);
    g.path(hex,grid,1.7,'#142b46');
    roots.forEach(([a,b],i)=>{
      const c=colors[i];
      g.line(cx-a*r,cy+b*r,cx+a*r,cy-b*r,c,1.8);
      g.circle(cx+a*r,cy-b*r,6,c,bg,1.4);
      g.circle(cx-a*r,cy+b*r,5,bg,c,2);
      g.text(cx+a*123,cy-b*126+6,labels[i],c);
      g.text(cx-a*125,cy+b*126+6,negatives[i],c);
    });
    roots.forEach(([a,b],i)=>{
      // 点积还须除以根长平方，绘制频率向量时再缩短一半．
      const len=r*values[i]/4, px=cx+a*len,py=cy-b*len;
      g.line(dx,dy,px,py,colors[i],1.5,'4 4');
      g.circle(px,py,4.5,bg,colors[i],2);
    });
    g.line(cx,cy,dx,dy,gold,3.6);
    g.circle(cx,cy,3.5,ink,bg,1);
    g.circle(dx,dy,6,gold,bg,1.5);
    const zero=461,unit=35;
    g.text(zero,30,'频率差（赫兹）',ink);
    g.line(zero,49,zero,268,grid,1.5,'4 5');
    values.forEach((v,i)=>{
      const y0=93+76*i, c=colors[i];
      g.text(335,y0-18,['d₁ − d₂','d₂ − d₃','d₁ − d₃'][i],c,'start');
      g.text(588,y0-18,fmt(v),c,'end',20);
      g.line(335,y0,587,y0,grid,6);
      g.line(zero,y0,zero+v*unit,y0,c,6);
      g.circle(zero+v*unit,y0,6,c,bg,1.5);
    });
    for(let i=-3;i<=3;i++){
      g.line(zero+i*unit,265,zero+i*unit,271,muted,1.5);
      g.text(zero+i*unit,293,fmt(i,0),muted,'middle',17);
    }
    const d=[x,y-x,-y].map(z=>fmt(z)).join('，');
    return '三路信号的频率偏差为（'+d+'）赫兹．前两路的频率差为 '+fmt(values[0])+' 赫兹，后两路的频率差为 '+fmt(values[1])+' 赫兹，两者之和为 '+fmt(values[2])+' 赫兹．';
  };

  window.lieMeta.weyl=[
    '单根反射对一串根的作用',
    '以 α 为水平正方向，金色虚线是垂直于 α 的反射轴．左图中彩色点为从 β 到 β＋kα 的根，灰点为其余各根．右图把这一串根放大，数字给出各点在 Hα 上的取值．同色线连接反射前后的同一项．',
    [['k','从 β 沿 α 可走的步数 k',1,3,1,3]]
  ];
  window.lieLabs.weyl=({k},g)=>{
    split(g);
    // 取短根长为 1，β 的水平分量为 −k/2，长度平方为 k．
    const cx=151,cy=169,scale=111/Math.sqrt(k), h=Math.sqrt(k-k*k/4);
    const label=['','A₂','B₂','G₂'][k], palette=[mint,violet,gold,pink];
    const col=j=>palette[Math.round(3*j/k)];
    g.text(cx,26,label+' 的根系',ink);
    g.line(24,cy,278,cy,grid,1.4);
    const point=(a,b)=>[cx+(a-k*b/2)*scale,cy-b*h*scale];
    const positive=[[1,0]];
    for(let j=0;j<=k;j++) positive.push([j,1]);
    if(k===3) positive.push([3,2]);
    for(const [a,b] of positive){
      for(const sign of [-1,1]){
        const [x,y]=point(sign*a,sign*b);
        g.line(cx,cy,x,y,grid,1.4);
        g.circle(x,y,5,muted,bg,1.2);
      }
    }
    g.line(cx,40,cx,297,gold,1.8,'5 5');
    g.line(cx,cy,cx+scale,cy,ink,2.5);
    g.text(cx+scale+11,cy+7,'α',ink,'start');
    g.circle(cx,cy,3.5,ink);
    const [x0,y0]=point(0,1);
    g.line(x0,y0,2*cx-x0,y0,mint,1.8);
    g.text(x0-11,y0+5,'β',mint,'end');
    g.text(461,43,'反射前的权',ink);
    g.text(461,286,'反射后的权',ink);
    g.line(352,106,570,106,grid,2);
    g.line(352,218,570,218,grid,2);
    for(let j=0;j<=k;j++){
      const c=col(j), [u,v]=point(j,1), l=352+218*j/k, r=922-l;
      g.circle(u,v,7,c,bg,1.7);
      g.line(l,106,r,218,c,2.5);
      g.circle(l,106,7,c,bg,1.5);
      g.circle(r,218,7,c,bg,1.5);
      g.text(l,84,fmt(2*j-k,0),c,'middle',20);
      g.text(r,251,fmt(k-2*j,0),c,'middle',20);
    }
    return label+' 中，β 在 Hα 上的取值为 −'+k+'．反射把 β 变为 β＋'+(k===1?'':k)+'α，取值变为 '+k+'．'+(k===2?'中间的根 β＋α 在反射轴上，保持不动．':'这一串根中没有落在反射轴上的点．');
  };

  window.lieMeta.dynkin=[
    '分支长度与正定性',
    '左图不计中心，青色、粉色、紫色分支上分别有 p−1、q−1、r−1 个顶点．圆点的大小随达到最小值时的坐标值而变．右图将三个倒数相加，金色竖线标出正定性所需的下界 1．',
    [['p','左支参数 p',2,6,1,2],['q','上支参数 q',2,6,1,3],['r','右支参数 r',2,6,1,5]]
  ];
  window.lieLabs.dynkin=({p,q,r},g)=>{
    split(g);
    const cx=153,cy=187,z=[p,q,r];
    const total=p*q*r,d=p*q+p*r+q*r-total;
    const [,b,c]=z.slice().sort((i,j)=>i-j);
    const name=d>0?(b===2?'D'+sub(c+2):'E'+sub(c+3)):'不满足正定条件';
    const tone=d>0?mint:d===0?gold:pink;
    z.forEach((n,i)=>{
      const [a,b]=[[-26,0],[0,-27],[26,0]][i], hue=colors[i];
      const x=cx+(n-1)*a,y=cy+(n-1)*b;
      g.line(cx,cy,x,y,hue,2.8);
      for(let j=1;j<n;j++){
        g.circle(cx+j*a,cy+j*b,4+6*(1-j/n),bg,hue,2.6);
      }
      g.text(Math.max(32,Math.min(274,x)),y+(i===1?-19:37),['p','q','r'][i]+' = '+n,hue,'middle',18);
    });
    g.circle(cx,cy,13,gold,bg,2);
    g.text(cx,cy+6,'1',bg,'middle',17);
    g.text(cx,279,'顶点数  '+(p+q+r-2),ink);
    const left=335,unit=168;
    g.text(461,36,'三个倒数之和',ink);
    let xx=left;
    z.forEach((n,i)=>{
      const w=unit/n;
      g.text(xx+w/2,93,'1/'+n,colors[i],'middle',17);
      g.path([[xx,107],[xx+w,107],[xx+w,129],[xx,129],[xx,107]],bg,1.4,colors[i]);
      xx+=w;
    });
    g.line(left,146,left+unit*1.5,146,grid,1.5);
    g.line(left+unit,98,left+unit,155,gold,2,'4 3');
    for(let j=0;j<=3;j++){
      const x=left+unit*j/2;
      g.line(x,146,x,154,j===2?gold:muted,1.6);
      g.text(x,176,j/2,j===2?gold:muted,'middle',17);
    }
    g.text(461,222,'最小值   '+fmt(d/total,4),ink);
    g.text(461,278,name,tone,'middle',20);
    const frac=d===0?'0':fmt(d,0)+'/'+total;
    return '将中心值固定为 1，二次型的最小值为 '+frac+'．'+(d>0?'最小值为正，这幅图属于 '+name+' 型．':d===0?'存在非零向量使二次型等于零，单根线性相关．':'二次型可以取负值，这些夹角无法在欧氏空间中同时实现．');
  };
})();
