(() => {
  'use strict';
  const mint='#61e6cf', pink='#ffa3bc', gold='#fed074', ink='#d6e5fa';
  const base='#101e34', muted='#acbfd8', grid='#304968', axis='#6d89a8';
  const clip=t=>Math.max(0,Math.min(1,t));
  const fmt=(n,d=2)=>(Math.abs(n)<.5*10**(-d)?0:n).toFixed(d).replace('-','−');
  const stages=['t','已完成的动作数',0,4,.01,4];
  function chart(g,origin,scale,xs,ys,title,subtitle) {
    const xy=([x,y])=>[origin[0]+scale[0]*x,origin[1]-scale[1]*y];
    const [l,b]=xy([xs[0],ys[0]]),[r,h]=xy([xs[xs.length-1],ys[ys.length-1]]);
    g.text((l+r)/2,25,title,ink);
    for (const x of xs) {
      const u=xy([x,0])[0];
      g.line(u,h,u,b,x===0?axis:grid,1.25);
      g.text(u,274,String(x).replace('-','−'),muted,'middle',17);
    }
    for (const y of ys) {
      const v=xy([0,y])[1];
      g.line(l,v,r,v,y===0?axis:grid,1.25);
      g.text(l-10,v+6,String(y).replace('-','−'),muted,'end',17);
    }
    g.text((l+r)/2,305,subtitle,ink,'middle',18);
    return xy;
  }
  window.lieMeta.parking=[
    '恢复朝向后的侧移',
    '左图以厘米为单位，横轴沿初始车头方向，纵轴向左．金色尖端标出车头，青线和粉线分别表示前进和倒退，灰色虚线表示尚未走过的路段．右图给出四个动作完成后的侧移量，青线为 40 sin α，金色虚线为 40α．',
    [['a','首次转角 α（弧度）',-1,1,.01,.5],stages.slice()],9
  ];
  window.lieLabs.parking=({a,t},g)=>{
    const u=clip(t-1), v=clip(t-3), theta=a*(clip(t)-clip(t-2));
    const dx=40*Math.cos(a), dy=40*Math.sin(a);
    const x=dx*u-40*v, y=dy*u;
    const mode=['原地转向','前进','恢复朝向','倒退','动作完成'][Math.floor(t)];
    const left=chart(g,[127,148],[2.5,2.5],[-20,0,20,40,60],[-40,-20,0,20,40],'轮轴中点的轨迹',mode);
    const start=left([0,0]), turn=left([dx,dy]), end=left([dx-40,dy]);
    g.path([start,turn,end],muted,2,'none','6 6');
    if (u>0) g.path([start,left([dx*u,dy*u])],mint,4);
    if (v>0) g.path([turn,left([x,y])],pink,4);
    g.circle(...start,4,base,ink,2);
    const [cx,cy]=left([x,y]);
    g.add('<g transform="translate('+cx+' '+cy+') rotate('+(-theta*180/Math.PI)+')">');
    g.circle(0,0,13,base,gold,2);
    g.line(-7,-13,7,-13,ink,5);
    g.line(-7,13,7,13,ink,5);
    g.path([[-4,-5],[12,0],[-4,5],[-4,-5]],gold,1,gold);
    g.add('</g>');
    const right=chart(g,[485,148],[112,2.5],[-1,-.5,0,.5,1],[-40,-20,0,20,40],'最终侧移量（厘米）','首次转角 α（弧度）');
    g.path([right([-1,-40]),right([1,40])],gold,2.5,'none','7 5');
    g.path(Array.from({length:101},(_,k)=>k/50-1).map(z=>right([z,40*Math.sin(z)])),mint,3);
    g.path([right([a,-40]),right([a,dy]),right([0,dy])],ink,1.5,'none','4 5');
    g.circle(...right([a,dy]),6,mint,base,2);
    return '当前中点坐标为（'+fmt(x)+'，'+fmt(y)+'）厘米，车头转角为 '+fmt(theta)+' 弧度．完成四个动作后，侧移量为 '+fmt(dy)+' 厘米，小角度近似给出 '+fmt(40*a)+' 厘米．';
  };

  window.lieMeta.heisenberg=[
    '矩形路径的有向面积',
    '左图的横轴为累计转角，纵轴为累计有向路程．灰色虚线标出矩形，金点标出当前读数．将金点与原点相连，着色部分的有向面积就是第三项读数 z．右图按动作次序画出 z 的变化，逆时针为青色，顺时针为粉色．',
    [['a','转角 a（弧度）',.1,1,.05,.5],['d','绕行方向（正为逆时针）',-1,1,2,1],stages.slice()],9
  ];
  window.lieLabs.heisenberg=({a,d,t},g)=>{
    const b=.4, c=d>0?mint:pink;
    const pts=[[0,0],[a,0],[a,b],[0,b],[0,0]];
    if(d<0) pts.reverse();
    const k=Math.min(3,Math.floor(t)), f=t-k;
    const now=pts[k].map((v,i)=>v+(pts[k+1][i]-v)*f);
    const z=s=>d*a*b*(clip(s-1)+clip(s-2))/2;
    const left=chart(g,[58,248],[218,500],[0,.5,1],[0,.2,.4],'有向路程 y（米）','累计转角 x（弧度）');
    const right=chart(g,[374,148],[55,250],[0,1,2,3,4],[-.4,-.2,0,.2,.4],'面积 z（弧度·米）','已完成的动作数');
    const end=left(now), line=pts.slice(0,k+1).map(left).concat([end]);
    g.path(pts.map(left),muted,2,'none','6 6');
    g.path(line,c,3.5,c+'30');
    g.path([end,left(pts[0])],gold,1.5,'none','4 5');
    // 在走过的边上标出绕行方向．
    for(let j=0;j<=k;j++){
      if(t-j<.65) break;
      const [x0,y0]=left(pts[j]),[x1,y1]=left(pts[j+1]);
      const x=(x0+x1)/2, y=(y0+y1)/2, u=Math.sign(x1-x0), v=Math.sign(y1-y0);
      g.path([[x-5*u+5*v,y-5*v-5*u],[x+3*u,y+3*v],[x-5*u-5*v,y-5*v+5*u]],c,3);
    }
    g.circle(...end,6,gold,base,1.5);
    const point=s=>right([s,z(s)]);
    g.path([0,1,2,3,4].map(point),muted,2,'none','6 6');
    g.path([0,1,2,3].slice(0,k+1).map(point).concat([point(t)]),c,4);
    g.path([right([t,-.4]),point(t)],gold,1.5,'none','4 5');
    g.circle(...point(t),6,gold,base,1.5);
    return '当前转角为 '+fmt(now[0])+' 弧度，有向路程为 '+fmt(now[1])+' 米，累计有向面积为 '+fmt(z(t),3)+' 弧度·米．沿矩形'+(d>0?'逆时针':'顺时针')+'走完一周，有向面积为 '+fmt(z(4),3)+' 弧度·米．';
  };
})();
