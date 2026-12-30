(() => {
  'use strict';
  const labs=window.lieLabs,meta=window.lieMeta;
  const gold='#fed074',mint='#61e6cf',rose='#ffa3bc',violet='#b8b1ff';
  const ink='#d6e5fa',base='#101e34',grid='#37506d',root3=Math.sqrt(3);
  const dim=(p,q)=>(p+1)*(q+1)*(p+q+2)/2;
  function axes(g,x,y,r){
    g.line(x-r,y,x+r,y,grid,1.4);
    g.line(x,y-r,x,y+r,grid,1.4);
  }
  meta.highest=['最高权的外尔群轨道与表示的维数',
    '左图中，金点标出最高权，青点标出反复作单根反射所得的其他权．第一条单根水平向右，第二条单根与它成 120° 角．非零轨道按相同的半径绘制．右表横向为 p，纵向为 q，格内数字给出不可约表示的维数．',
    [['p','基本权 ω₁ 的系数 p',0,4,1,1],['q','基本权 ω₂ 的系数 q',0,4,1,1]]];
  labs.highest=({p,q},g)=>{
    // 在基本权坐标中反复作两种单根反射，保留互不相同的点．
    const orbit=[[p,q]];
    for(const [a,b] of orbit){
      for(const [u,v] of [[-a,b+a],[a+b,-b]]){
        if(!orbit.some(([x,y])=>x===u&&y===v))orbit.push([u,v]);
      }
    }
    const cx=147,cy=159,r=105,k=r/(Math.hypot(p,(p+2*q)/root3)||1);
    const xy=orbit.map(([a,b])=>[cx+k*a,cy-k*(a+2*b)/root3]);
    const angle=([x,y])=>Math.atan2(y-cy,x-cx);
    g.text(cx,27,'最高权的轨道',ink);
    g.line(293,18,293,304,grid,1.4);
    axes(g,cx,cy,115);
    if(orbit.length>1){
      const vertices=[...xy].sort((a,b)=>angle(a)-angle(b));
      g.circle(cx,cy,r,'none',grid,1.4);
      g.path([...vertices,vertices[0]],violet,2,'#202e4d');
      for(const [x,y] of xy)g.line(cx,cy,x,y,'#495e84',1.3,'4 5');
      g.circle(cx,cy,3,ink);
    }
    for(const [x,y] of xy.slice(1))g.circle(x,y,7,mint,base,2);
    g.circle(...xy[0],10,gold,base,2);
    g.text(cx,302,'轨道中有 '+orbit.length+' 个点',mint);
    g.text(470,27,'不可约表示的维数',ink);
    for(let i=0;i<=4;i++){
      const x=375+48*i;
      g.text(x,300,i,rose);
      g.text(332,257-45*i,i,rose);
      for(let j=0;j<=4;j++){
        const y=250-45*j,active=i===p&&j===q;
        const fill=active?gold:(i===j?'#33426a':'#1d3450');
        g.add('<rect x="'+(x-22)+'" y="'+(y-20)+'" width="44" height="40" rx="6" fill="'+fill+'"/>');
        g.text(x,y+7,dim(i,j),active?base:ink);
      }
    }
    g.text(603,300,'p',rose);
    g.text(332,37,'q',rose);
    return '最高权为 ('+p+', '+q+')，维数为 '+(p+1)+' × '+(q+1)+' × '+(p+q+2)+' ÷ 2 = '+dim(p,q)+'．'+
      (orbit.length<dim(p,q)?'轨道外的权及各权的重数也要计入维数．':'这个表示的每个权都在图中，每个权的重数均为 1．');
  };

  meta.triplet=['从三种夸克的权作出九种配对的权',
    '序号 1、2、3 依次代表 u、d、s．两图横坐标为 I₃，纵坐标为 √3 Y / 2．左图从粉点 j 到金点 i 的位移，给出右图中金点的坐标．右图青点表示其余的权，圆内数字为九维张量积中各权的重数．',
    [['i','夸克序号 i',1,3,1,1],['j','反夸克序号 j',1,3,1,3]]];
  labs.triplet=({i,j},g)=>{
    const names=['u','d','s'],h=[1,-1,0],y=[1,1,-2];
    const a=i-1,b=j-1,x0=150,x1=464,y0=160,r=112;
    const left=n=>[x0+r*h[n]/2,y0-r*y[n]/(2*root3)];
    const right=(m,n)=>[x1+r*(h[m]-h[n])/2,y0-r*(y[m]-y[n])/(2*root3)];
    const triangle=names.map((_,n)=>left(n));
    const hex=[[0,1],[0,2],[1,2],[1,0],[2,0],[2,1]].map(pair=>right(...pair));
    g.text(x0,27,'三重态的三个权',ink);
    g.text(x1,27,'张量积的七个权',ink);
    g.line(302,18,302,304,grid,1.4);
    axes(g,x0,y0,108);
    axes(g,x1,y0,118);
    g.path([...triangle,triangle[0]],violet,2);
    g.path([...hex,hex[0]],violet,2);
    const [sx,sy]=left(b),[ex,ey]=left(a),[tx,ty]=right(a,b);
    if(a!==b){
      const dx=(ex-sx)/r,dy=(ey-sy)/r;
      g.line(sx,sy,ex,ey,gold,3);
      g.path([[ex-24*dx-6*dy,ey-24*dy+6*dx],[ex-10*dx,ey-10*dy],[ex-24*dx+6*dy,ey-24*dy-6*dx]],gold,3);
      g.line(x1,y0,tx,ty,gold,3);
    }else g.circle(ex,ey,14,'none',rose,3);
    triangle.forEach(([x,y],n)=>{
      g.circle(x,y,9,n===a?gold:n===b?rose:violet,base,2);
      g.text(x,y+(n===2?37:-23),names[n],ink,'middle',20);
    });
    [...hex,[x1,y0]].forEach(([x,y],n)=>{
      const active=Math.hypot(x-tx,y-ty)<0.01;
      g.circle(x,y,15,active?gold:mint,base,2);
      g.text(x,y+6,n===6?3:1,base,'middle',18);
    });
    g.text(x0,303,names[b]+' 至 '+names[a]+(i===j?'，位移为零':''),gold);
    const twiceI=h[a]-h[b],Y=(y[a]-y[b])/3,Q=(twiceI+Y)/2;
    const num=x=>String(x).replace('-','−');
    const I=Math.abs(twiceI)===1?num(twiceI)+'/2':num(twiceI/2);
    g.text(x1,303,'I₃ = '+I+'，Y = '+num(Y),gold);
    const flavors=['上','下','奇'];
    return flavors[a]+'夸克与反'+flavors[b]+'夸克组成的配对，电荷为 '+num(Q)+'（以元电荷为单位）．'+
      (a===b?'三种同味配对都位于原点，共有三个线性无关的零权态．':'这个权只对应一种配对，重数为 1．');
  };
})();
