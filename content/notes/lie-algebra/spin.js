(() => {
  'use strict';
  const labs=window.lieLabs,meta=window.lieMeta;
  const gold='#fed074',pink='#ffa3bc',mint='#61e6cf',purple='#b8b1ff',ink='#d6e5fa';
  const grid='#354c6a',base='#101e34',p=Math.PI;
  const sub='₀₁₂₃₄₅₆₇₈₉',num=i=>String(i).replace('-','−');
  const box=(g,x,y,w,h,r,fill)=>g.add('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>');
  meta.ladder=[
    '最高权与升权系数',
    '圆内标出 H 的特征值，粉色和紫色分别标出最高权和最低权．基向量按 F 作用的次序从左到右排列．金色柱高表示 E 作用后，前一个基向量的系数．',
    [['n','最高权 n',1,8,1,3]]
  ];
  labs.ladder=({n},g)=>{
    const h=Math.floor((n+1)**2/4),dx=Math.min(158,526/n);
    g.text(28,33,'权  n − 2k',mint,'start');
    g.text(592,33,'F 的非零系数均为 1',ink,'end',18);
    g.line(310-dx*n/2,86,310+dx*n/2,86,grid,5);
    g.line(24,153,596,153,grid,1);
    g.text(28,183,'升权系数  k(n − k + 1)',gold,'start');
    g.line(24,286,596,286,grid,2);
    for(let k=0;k<=n;k++){
      const x=310+(k-n/2)*dx,c=k*(n-k+1),height=73*c/h;
      const color=k===0?pink:k===n?purple:mint;
      g.circle(x,86,23,'#16344b',color,2);
      g.text(x,93,num(n-2*k),color,'middle',20);
      g.text(x,137,'v'+sub[k],ink,'middle',20);
      if(c) box(g,x-13,286-height,26,height,4,gold);
      else g.circle(x,286,3.5,gold);
      g.text(x,276-height,c,gold);
      g.text(x,309,'k='+k,ink,'middle',17);
    }
    return '最高权为 '+n+'，维数为 '+(n+1)+'．E 消去最左端的 v₀，F 消去最右端的 v'+sub[n]+'．最大的升权系数为 '+h+'．';
  };
  meta.spin=[
    '中子干涉仪的两个出口',
    '绕 z 轴旋转．左图外圈的青点表示原来沿 x 轴的单位向量在平面内的方向，内圈的粉点表示自旋向上态在复平面内的相位．右图横轴为转角，纵轴为出口概率，金色虚线标出当前角度．',
    [['t','旋转角 θ（度）',0,720,1,360]],16
  ];
  labs.spin=({t},g)=>{
    const theta=t*p/180,x=108,y=158,px=u=>275+312*u/720,py=v=>247-176*v;
    const prob=u=>(1+Math.cos(u*p/360))/2;
    g.text(x,33,'方向与相位',ink);
    g.line(14,y,202,y,grid,1.5);
    g.line(x,64,x,252,grid,1.5);
    for(const [r,angle,col] of [[81,theta,mint],[52,-theta/2,pink]]){
      const a=x+r*Math.cos(angle),b=y-r*Math.sin(angle);
      g.circle(x,y,r,'none',grid,2);
      g.line(x,y,a,b,col,3);
      g.circle(a,b,6,col,base,1.5);
    }
    g.circle(x,y,3,ink);
    g.text(x,277,'方向  '+Math.round(t)+'°',mint,'middle',18);
    g.text(x,303,'相位  '+num(Math.round(-t*5)/10)+'°',pink,'middle',18);
    for(const [v,col,label] of [[345,mint,'正号出口'],[507,pink,'负号出口']]){
      g.line(v-62,26,v-39,26,col,3.5);
      g.text(v+10,33,label,col,'middle',18);
    }
    for(const v of [0,.5,1]){
      g.line(px(0),py(v),px(720),py(v),grid,1.5);
      g.text(257,py(v)+6,v,ink,'end',17);
    }
    for(const u of [0,180,360,540,720]){
      g.line(px(u),py(0),px(u),py(1),grid,1,'3 5');
      g.text(px(u),276,u+'°',ink,'middle',17);
    }
    g.text(px(360),303,'旋转角 θ',ink,'middle',18);
    for(const pos of [true,false]){
      const points=Array.from({length:181},(_,i)=>[px(4*i),py(pos?prob(4*i):1-prob(4*i))]);
      g.path(points,pos?mint:pink,3.5);
    }
    g.line(px(t),61,px(t),257,gold,2.2,'4 5');
    const q=prob(t);
    for(const [v,col] of [[q,mint],[1-q,pink]]) g.circle(px(t),py(v),6,col,base,1.8);
    return '转过 '+Math.round(t)+'° 时，中子从正号出口离开的概率为 '+q.toFixed(3)+'，从负号出口离开的概率为 '+(1-q).toFixed(3)+'．';
  };
  meta.couple=[
    '张量积中各个权的重数',
    '左表行首是第一个因子的权，列首是第二个因子的权，格内为两者之和．右图按总权分列，每行代表一个不可约分量．同色方格与圆点的数目都等于该权的重数．',
    [['a','第一个最高权 a',0,4,1,2],['b','第二个最高权 b',0,4,1,1]]
  ];
  labs.couple=({a,b},g)=>{
    const n=a+b,count=Math.min(a,b),step=Math.min(65,214/Math.max(1,a+1,b+1));
    const dx=Math.min(57,220/Math.max(n,1));
    const colors=[gold,'#ffa983',pink,'#e2abff',purple,'#8bbcff','#7ad4f6',mint,'#b5ee94'];
    const color=k=>colors[n?Math.round(8*k/n):4];
    g.text(145,35,'两个因子的权',ink);
    g.text(463,35,'不可约分量中的权',ink);
    g.line(290,16,290,302,grid,1.5);
    const x=k=>160+step*(k-b/2),y=i=>188+step*(i-a/2);
    for(let k=0;k<=b;k++) g.text(x(k),y(0)-step*.57,num(b-2*k),ink,'middle',18);
    for(let i=0;i<=a;i++){
      g.text(x(0)-step*.65,y(i)+6,num(a-2*i),ink,'end',18);
      for(let k=0;k<=b;k++){
        box(g,x(k)-step*.43,y(i)-step*.43,.86*step,.86*step,6,color(i+k));
        g.text(x(k),y(i)+6,num(n-2*i-2*k),base,'middle',18);
      }
    }
    const xx=k=>477+(k-n/2)*dx,dy=Math.min(64,210/(count+1));
    for(let k=0;k<=n;k++){
      g.text(xx(k),71,num(n-2*k),color(k),'middle',17);
      g.line(xx(k),84,xx(k),295,grid,1,'2 6');
    }
    const spins=[],dims=[];
    for(let q=0;q<=count;q++){
      const r=n-2*q,yy=188+(q-count/2)*dy;
      g.text(328,yy+6,'V'+sub[r],ink,'middle',20);
      g.line(xx(q),yy,xx(n-q),yy,grid,3);
      for(let k=q;k<=n-q;k++) g.circle(xx(k),yy,9,color(k),base,1.5);
      spins.push(r%2?r+'/2':String(r/2));
      dims.push(r+1);
    }
    return '总自旋可取 '+spins.join('、')+'．'+(count?'各分量的维数之和为 '+dims.join(' + ')+' = '+(a+1)*(b+1):'张量积本身不可约，维数为 '+(n+1))+'．';
  };
})();
