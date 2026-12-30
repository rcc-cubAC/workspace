(() => {
  'use strict';
  const ink='#d6e5fa', dim='#9fb5ce', gold='#fed074', mint='#61e6cf', pink='#ffa3bc';
  const stroke='#4a6485', muted='#273c59';
  function rect(g,x,y,w,h,fill,rx=3) {
    g.add('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'"/>');
  }
  function brackets(g,l,r,top,bottom,c) {
    g.path([[l+7,top],[l,top],[l,bottom],[l+7,bottom]],c,1.8);
    g.path([[r-7,top],[r,top],[r,bottom],[r-7,bottom]],c,1.8);
  }
  window.lieMeta.series=[
    '严格上三角矩阵的导出列与下中心列',
    '行号自上而下，列号自左而右．青色和粉色分别标出导出列与下中心列中可独立取值的位置，暗格只能取零．轮数从原代数的第 0 轮算起．',
    [['n','矩阵阶数 n',2,10,1,6],['k','轮数 k',0,9,1,2]]
  ];
  window.lieLabs.series=({n,k},g)=>{
    const draw=(x0,title,s,c)=>{
      const side=194, step=side/n, top=60, left=x0-side/2;
      g.text(x0-7,23,title,c,'middle',20);
      for(let i=0;i<n;i++){
        const z=step*(i+.5);
        g.text(left+z,49,i+1,dim,'middle',17);
        g.text(left-24,top+z+6,i+1,dim,'end',17);
        for(let j=0;j<n;j++){
          const x=left+step*j, y=top+step*i, pad=Math.min(3,step*.075);
          rect(g,x+pad,y+pad,step-2*pad,step-2*pad,j-i>=s?c:muted);
          if(i===j)g.line(x+step*.25,y+step*.25,x+step*.75,y+step*.75,stroke,2.2);
        }
      }
      brackets(g,left-7,left+side+7,top-1,top+side+1,dim);
      const d=Math.max(0,n-s), count=d*(d+1)/2;
      g.text(x0,282,'列号减行号 ≥ '+s,c,'middle',18);
      g.text(x0,309,'维数  '+count,ink,'middle',19);
      return count;
    };
    g.line(310,22,310,297,stroke,1);
    const a=draw(163,'导出列',2**k,mint);
    const b=draw(471,'下中心列',k+1,pink);
    return '第 '+k+' 轮，两列的维数分别为 '+a+' 和 '+b+'．导出列首次为零在第 '+Math.ceil(Math.log2(n))+' 轮，下中心列首次为零在第 '+(n-1)+' 轮．';
  };

  const num=(v,d=2)=>(Math.abs(v)<.5*10**(-d)?0:v).toFixed(d).replace('-','−');
  window.lieMeta.flags=[
    '旋转坐标轴与同时上三角化',
    '左图的金色虚线是 u 所在的直线．青色、粉色线段分别表示第一根基向量 p 和第二根基向量 q．右图为 A 和 B 在这组基下的矩阵，金框标出左下角．',
    [['angle','第一根基向量的转角 θ（度）',0,180,1,0]]
  ];
  window.lieLabs.flags=({angle},g)=>{
    const phi=angle*Math.PI/180;
    const s=Math.sin(phi-Math.PI/4), c=Math.cos(phi-Math.PI/4);
    const xy=(a,r)=>[150+r*Math.cos(a),158-r*Math.sin(a)];
    g.line(294,21,294,298,stroke,1);
    g.circle(150,158,103,'none',stroke,1.3);
    for(const a of [0,Math.PI/2])g.line(...xy(a,113),...xy(a,-113),stroke,1.6);
    g.line(...xy(Math.PI/4,-118),...xy(Math.PI/4,118),gold,2.6,'6 5');
    if(angle)g.path(Array.from({length:65},(_,i)=>xy(i*phi/64,30)),mint,1.8);
    function vector(a,color,label){
      g.line(...xy(a,0),...xy(a,103),color,3.6);
      g.circle(...xy(a,103),5.2,color);
      const [x,y]=xy(a,130);
      g.text(x,y+6,label,color,'middle',20);
    }
    vector(phi,mint,'p');vector(phi+Math.PI/2,pink,'q');
    g.circle(150,158,4,ink);
    function matrix(x,y,name,items){
      g.text(x-63,y+6,name,ink,'middle',20);
      brackets(g,x-37,x+144,y-49,y+49,dim);
      for(let i=0;i<4;i++){
        const u=x+14+i%2*84,v=y+(i<2?-21:21);
        if(i===2){
          rect(g,u-43,v-18,86,36,gold,6);
          rect(g,u-41.4,v-16.4,82.8,32.8,'#3c3940',5);
        }
        g.text(u,v+6,num(items[i],i===2?4:2),i===2?gold:ink,'middle',i===2?17:18);
      }
    }
    matrix(407,90,'A',[c*c,-s*c,-s*c,s*s]);
    matrix(407,224,'B',[s*c,c*c,-s*s,-s*c]);
    return '左下角的两个分量分别为 '+num(-s*c,4)+' 和 '+num(-s*s,4)+'．'+
      (angle===45?'此时 p 与 u 重合，两矩阵同时为上三角形．':
      angle===135?'此时 p 与 v 重合，B 把 p 映到另一条坐标轴上．':'此时 B 不保持 p 所在的直线．');
  };
})();
