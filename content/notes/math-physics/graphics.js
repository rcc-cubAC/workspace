(() => {
  'use strict';
  const labs=window.pdeLabs={};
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
  window.plotPDE=painter;
  function graph(g,o={}){
    const {left:l=67,right:r=579,top:t=61,bottom:b=265,xmin=0,xmax=1,ymin=-1,ymax=1,ys=[-1,0,1],xs=[0,0.25,0.5,0.75,1],xlabel='x'}=o;
    const x=X=>l+(r-l)*(X-xmin)/(xmax-xmin),y=Y=>b-(b-t)*(Y-ymin)/(ymax-ymin);
    for(const u of xs){
      g.line(x(u),t,x(u),b,grid,1.2,'3 6');g.text(x(u),b+29,String(u).replace('-','−'));
    }
    for(const u of ys){
      g.line(l,y(u),r,y(u),u===0?'#74899e':grid,u===0?1.8:1.2,u===0?'':'4 6');g.text(l-12,y(u)+7,String(u).replace('-','−'),muted,'end');
    }
    g.line(l,t,l,b,'#58708d',1.2);
    if(xlabel)g.text(r+27,b+29,xlabel,muted,'middle',20);
    const draw=(f,c,w=3.5,d='',n=240)=>g.path(samples(n,z=>{let v=xmin+(xmax-xmin)*z;return [x(v),y(f(v))]}),c,w,'none',d);
    const dot=(a,u,c)=>g.circle(x(a),y(u),5.6,c,base,1.8);
    return {x,y,draw,dot};
  }
  function key(g,x,str,c,d=''){
    g.line(x,25,x+28,25,c,3.5,d);g.text(x+38,32,str,c,'start',20)
  }
  const tri=x=>1-2*abs(x-.5);
  function extension(x){const u=x-2*Math.floor(x/2);return u<1?tri(u):-tri(2-u)}
  const wave=(x,t)=>(extension(x-t)+extension(x+t))/2;
  function heat(t,type=0){
    if(!t)return tri;
    const list=[];
    for(let i=type===2?0:1;i<=160;i++){
      const k=(type===2?i+.5:i)*p;
      const atten=exp(-k*k*t);if(atten<1e-12)break;
      const w=type===1?4*(2*cos(k/2)-1-cos(k)):4*(2*sin(k/2)-sin(k));
      list.push([k,atten*w/(k*k)]);
    }
    return x=>list.reduce((s,[k,b])=>s+b*(type===1?cos(k*x):sin(k*x)),type===1?.5:0);
  }
  labs.compare=labs.cool=({t},g)=>{
    const f=heat(t),h=x=>wave(x,t);
    const q=graph(g,{ymin:-1.05,ymax:1.05});
    key(g,57,'初始曲线',muted,'5 5');key(g,238,'弦的位移',rose);key(g,420,'杆的温度',mint);
    q.draw(tri,muted,2.2,'6 6');q.draw(h,rose,4);q.draw(f,mint,3.5);
    q.dot(.5,h(.5),rose);q.dot(.5,f(.5),mint);
    return '中点位移为 '+fix(h(.5))+'，中点温度为 '+fix(f(.5))+'．';
  };
  labs.force=({a},g)=>{
    const h=x=>tri(x),x=z=>70+480*z,y=z=>241-140*z;
    const b=a+.20;
    g.text(36,32,'竖直位移放大显示',muted,'start',19);
    g.text(587,32,'T = 100 N',gold,'end',19);
    g.line(64,241,562,241,'#849bb8',1.6,'5 5');
    g.path([[70,241],[310,101],[550,241]],'#7e95b0',3);
    const slope=z=>z<.5?1:-1;
    const xs=[a,...(a<.5&&b>.5?[.5]:[]),b];
    g.path(xs.map(z=>[x(z),y(h(z))]),mint,6);
    function arrow(z,k,sign,lab){
      let X=x(z),Y=y(h(z)),U=X+sign*61,V=Y-sign*k*61*140/240,phi=Math.atan2(V-Y,U-X);
      g.line(X,Y,U,V,gold,3.6);
      g.path([[U,V],[U-13*cos(phi-.43),V-13*sin(phi-.43)],[U-13*cos(phi+.43),V-13*sin(phi+.43)]],'none',0,gold);
      g.line(X,Y+8,X,243,mint,1.45,'4 6');
      g.circle(X,Y,5.8,mint,base,1.5);
      g.text(X,271,lab,mint);
      g.text(X,300,fix(z,2),muted);
    }
    arrow(a,slope(a),-1,'a');arrow(b,slope(b),1,'b');
    for(const j of [0,1]){g.circle(x(j),241,7,ink);g.text(x(j),271,j)}
    if(a<.5&&b>.5){
      g.line(310,108,310,185,rose,4);g.path([[302,176],[310,192],[318,176]],'none',0,rose);
    }
    g.text(584,244,'x');
    return '左端竖直分力 '+fix(-slope(a),0)+' N，右端竖直分力 '+fix(slope(b),0)+' N，合力 '+fix(slope(b)-slope(a),0)+' N．';
  };
  labs.reflect=({t},g)=>{
    const q=graph(g);
    const a=x=>extension(x-t)/2,b=x=>extension(x+t)/2;
    key(g,49,'向右传播',gold,'7 5');key(g,237,'向左传播',mint,'3 5');key(g,427,'叠加后的弦',rose);
    q.draw(a,gold,2.8,'7 5');q.draw(b,mint,3,'3 5');q.draw(x=>wave(x,t),rose,4);
    q.dot(.5,wave(.5,t),rose);
    return '两端位移均为零，中点位移与初始高度之比为 '+fix(wave(.5,t))+'．';
  };
  labs.mode=({n,t},g)=>{
    const q=graph(g),phase=cos(n*p*t);
    key(g,65,'两个极端位置',muted,'5 5');key(g,306,'当前位形',rose);key(g,489,'波节',gold);
    q.draw(x=>sin(n*p*x),muted,1.6,'4 6');q.draw(x=>-sin(n*p*x),muted,1.6,'4 6');
    q.draw(x=>phase*sin(n*p*x),rose,4);
    for(let i=0;i<=n;i++)q.dot(i/n,0,gold);
    return '内点中有 '+(n-1)+' 个波节．这一阶的频率是基频的 '+n+' 倍．';
  };
  labs.pluck=({n,t},g)=>{
    const q=graph(g,{top:48,bottom:182,ymin:-1.05,ymax:1.05});
    const exact=x=>wave(x,t);
    function f(x){let sum=0;for(let j=1;j<=n;j+=2)sum+=8*sin(j*p/2)*sin(j*p*x)*cos(j*p*t)/(j*p)**2;return sum}
    key(g,65,'行波解',muted,'5 5');key(g,315,'驻波级数部分和',mint);
    q.draw(exact,muted,3,'6 5');q.draw(f,mint,3.4);q.dot(.5,f(.5),mint);
    g.text(59,233,'各阶对中点位移的贡献',gold,'start',17);
    g.line(68,266,584,266,grid,1);
    for(let j=1;j<=15;j++){
      let x=82+34.5*(j-1),y=j%2?24*cos(j*p*t)/(j*j):0;
      if(abs(y)>1e-7)g.path([[x-5,266],[x+5,266],[x+5,266-y],[x-5,266-y]],'none',0,j<=n?gold:'#73829d');
      g.text(x,310,j,j<=n?ink:muted,'middle',18);
    }
    g.text(596,309,'n');
    return '中点位移按行波解为 '+fix(exact(.5),4)+'，按驻波级数部分和为 '+fix(f(.5),4)+'，绝对误差为 '+fix(abs(exact(.5)-f(.5)),4)+'．';
  };
  labs.ends=({t},g)=>{
    const q=graph(g,{ymin:0,ymax:1,ys:[0,.25,.5,.75,1]});
    const colors=[rose,gold,mint],names=['两端零温','两端绝热','左零温右绝热'];
    const fs=colors.map((c,j)=>{
      key(g,[45,226,405][j],names[j],c);
      const f=heat(t,j);q.draw(f,c,3.6);q.dot(.5,f(.5),c);return f;
    });
    return '中点温度　'+fs.map((f,j)=>names[j]+' '+fix(f(.5))).join('，')+'．';
  };
  labs.kernel=({t},g)=>{
    const F=s=>z=>exp(-z*z/(4*s))/sqrt(4*p*s);
    const q=graph(g,{xmin:-4,xmax:4,ymin:0,ymax:1.3,ys:[0,.4,.8,1.2],xs:[-4,-2,0,2,4],xlabel:'z'});
    const f=F(t);
    key(g,58,'t = 0.25',muted,'5 5');key(g,232,'当前热核',mint);key(g,412,'半高宽',gold);
    q.draw(F(.25),muted,2,'5 5');q.draw(f,mint,4);
    const r=2*sqrt(t*Math.log(2));
    g.line(q.x(-r),q.y(f(r)),q.x(r),q.y(f(r)),gold,2);
    for(const a of [r,-r])q.dot(a,f(a),gold);
    return '峰高 '+fix(f(0))+'，半高处的全宽 '+fix(2*r)+'，全直线上的积分为 1．';
  };
  labs.drive=({r,t},g)=>{
    const f=x=>r===1?x*sin(p*x)/(2*p):(cos(r*p*x)-cos(p*x))/(p*p*(1-r*r));
    const res=x=>x*sin(p*x)/(2*p);
    const q=graph(g,{xmin:0,xmax:8,ymin:-1.3,ymax:1.3,ys:[-1,0,1],xs:[0,2,4,6,8],xlabel:'t'});
    key(g,56,'共振时的位移',muted,'6 5');key(g,340,'当前频率下的位移',rose);
    q.draw(res,muted,2,'5 6',380);q.draw(f,rose,3.2,'',420);
    g.line(q.x(t),q.y(-1.3),q.x(t),q.y(1.3),gold,1.5,'4 5');q.dot(t,f(t),gold);
    return '角频率比为 '+fix(r,3)+'，时刻 '+fix(t,2)+' 的弦中点位移为 '+fix(f(t),4)+'．';
  };
  labs.inverse=({n,T},g)=>{
    const k=p*n,e=.001*exp(k*k*T);
    const f=x=>sin(p*x),h=x=>f(x)+e*sin(k*x);
    const bound=Math.max(1.25,Math.ceil((1+e)*5)/5),b=bound>2?Math.ceil(bound):bound;
    const q=graph(g,{ymin:-b,ymax:b,ys:[-b,0,b],left:b>99?90:68});
    key(g,65,'真实初温',mint);key(g,326,'由测量值反推',rose);
    q.draw(h,rose,3.5,'',400);q.draw(f,mint,3,'5 5');
    return '第 '+n+' 阶测量误差为 0.001，反推后最大温差为 '+fix(e,5)+'．';
  };
  function field(g,w,h,f,limit){
    const cn=document.createElement('canvas');cn.width=w;cn.height=h;
    const ctx=cn.getContext('2d'),buf=ctx.createImageData(w,h);
    const stops=[[23,57,118],[45,163,203],[35,56,83],[32,173,157],[255,214,124]];
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const z=f((i+.5)/w,1-(j+.5)/h);if(z==null)continue;
      const a=clip((z+limit)/(1+limit))*4,k=min(3,Math.floor(a)),off=4*(j*w+i);
      for(let m=0;m<3;m++)buf.data[off+m]=stops[k][m]*(1-a+k)+stops[k+1][m]*(a-k);
      buf.data[off+3]=255;
    }
    ctx.putImageData(buf,0,0);
    g.add('<image x="42" y="42" width="236" height="236" href="'+cn.toDataURL()+'"/>');
  }
  const frames=new Map();
  labs.plate=({n,y},g)=>{
    const f=(x,v)=>sin(n*p*x)*sinh(n*p*v)/sinh(n*p);
    if(!frames.has(n)){const img=painter('');field(img,350,350,f,1);frames.set(n,img.svg())}
    g.add(frames.get(n));g.text(160,27,'薄板温度',ink);
    const y0=278-236*y;
    g.line(42,y0,278,y0,ink,2,'5 4');
    for(let i=0;i<=2;i++){g.text(42+i*118,305,i/2);g.text(32,284-i*118,i/2,muted,'end',17)}
    g.text(449,27,'水平截线上的温度',ink);
    const q=graph(g,{left:346,right:582,top:42,bottom:276,xs:[0,.5,1]});
    q.draw(x=>f(x,y),mint,3.5);
    return '高度 y = '+fix(y,2)+'，截线上温度绝对值的最大值为 '+fix(sinh(n*p*y)/sinh(n*p),5)+'．';
  };
  labs.disk=({angle,r},g)=>{
    const a=angle*p/180;
    g.circle(161,161,113,'#183451',muted,2);
    const arc=s=>[161+113*cos(s),161-113*sin(s)];
    g.path(seq(150,t=>arc(a*(2*t-1))),gold,7);
    const X=161+113*r;
    for(let s=-a;s<=a+.00001;s+=a/8){const [A,B]=arc(s);g.line(X,161,A,B,'#a5b07a',.95)}
    g.circle(161,161,4,muted);g.circle(X,161,6,mint,base,1);
    g.text(160,26,'圆周上的加热弧',gold);g.text(161,307,'测温点半径  '+fix(r,2),mint);
    const f=u=>(1-r*r)/(1-2*r*cos(p*u)+r*r);
    const M=+f(0).toFixed(2);
    const q=graph(g,{left:359,right:587,top:51,bottom:270,xmin:-1,xmax:1,xs:[-1,0,1],ymin:0,ymax:M,ys:[0,M],xlabel:''});
    g.text(464,26,'泊松核的权重',mint);
    const x0=a/p;
    g.path([[q.x(-x0),q.y(0)],...seq(160,t=>[q.x(x0*(2*t-1)),q.y(f(x0*(2*t-1)))]),[q.x(x0),q.y(0)]],'none',0,'#765437');
    q.draw(f,mint,3.5);g.text(530,309,'φ / π',muted,'middle',17);
    const T=2*Math.atan((1+r)/(1-r)*Math.tan(a/2))/p;
    return '圆心温度为 '+fix(a/p)+'，测温点温度为 '+fix(T)+'．';
  };
  window.waveCover=()=>{
    const g=painter('mesh');
    const xy=(x,z)=>[72+410*x+144*z,159-62*x+144*z-69*(.94*sin(p*x)*cos(2*p*z)+.38*sin(3*p*x)*cos(6*p*z))];
    for(let j=0;j<=64;j++){
      const z=j/64;
      const color=z<.54?blend('#8889fc',mint,z/.54):blend(mint,'#ffbd93',(z-.54)/.46);
      const pts=seq(108,x=>xy(x,z));
      g.path([...pts,[626,370],[72,370]],'none',0,'#132641');g.path(pts,color,j%8===0?2.05:1.05);
      if(j)for(let k=0;k<=25;k++){let a=xy(k/25,z-1/64),b=xy(k/25,z);g.line(a[0],a[1],b[0],b[1],color,.42)}
    }
    return '<svg aria-hidden="true" viewBox="0 0 675 365">'+g.svg()+'</svg>';
  };
})();
