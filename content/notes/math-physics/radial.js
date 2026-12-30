(() => {
  'use strict';
  const labs = window.pdeLabs;
  const {PI, cos, sin, sqrt, exp, abs} = Math;
  const mint = '#61e6cf', gold = '#fed074', rose = '#ffa3bc', muted = '#bdcde4';
  const bg = '#101e34', grid = '#344c68', baseline = '#7993b0';
  const sample = (n,f) => Array.from({length:n+1}, (_,j)=>f(j/n));
  const number = (x,d=4) => (abs(x) < .5*10**(-d) ? 0 : x).toFixed(d).replace('-','−');
  function legend(g,x,s,c,dash='') {
    g.line(x,24,x+28,24,c,3.5,dash);
    g.text(x+37,31,s,c,'start',19);
  }

  // 图中的公式取自 NIST DLMF，积分和绘图程序均为本讲义编写，无第三方代码．
  // https://dlmf.nist.gov/3.5#v 以勒让德多项式的根为求积节点．
  // 先在 [-1,1] 上求出零点，再把节点和权重换算到 [0,1]．
  function quadrature(n) {
    const nodes=[];
    for(let k=1;k<=n;k++){
      let x=cos(PI*(k-.25)/(n+.5)),derivative;
      for(let step=0;step<15;step++){
        let p=1,q=x;
        for(let j=2;j<=n;j++) [p,q]=[q,((2*j-1)*x*q-(j-1)*p)/j];
        derivative=n*(p-x*q)/(1-x*x);
        if(abs(q/derivative)<2e-16)break;
        x-=q/derivative;
      }
      nodes.push([(x+1)/2,1/((1-x*x)*derivative**2)]);
    }
    return nodes;
  }
  const nodes=quadrature(72);
  const angular=nodes.map(([u,w])=>[sin(PI*u/2),w]);
  const hyperbolic=nodes.map(([u,w])=>[Math.sinh(6*u),Math.cosh(6*u),6*w]);

  // https://dlmf.nist.gov/10.9#E4 和 https://dlmf.nist.gov/10.9#E5
  // 阶数取零．第一项令 t=sin θ，第二项令 t=sinh s．
  function hankel(z){
    let j=0,y=0,tail=0;
    for(const [q,w] of angular){
      j+=w*cos(z*q);
      y+=w*sin(z*q);
    }
    for(const [s,,w] of hyperbolic)tail+=w*exp(-z*s);
    return [j,y-2*tail/PI];
  }
  // https://dlmf.nist.gov/10.17#E5 远场近似只保留第一项．
  // 同一位置的空间因子不随时间改变，播放时只更新相位．
  let waves;
  labs.outgoing=({t},g)=>{
    if(!waves)waves=sample(504,u=>{
      const z=1+21*u,[j,y]=hankel(z),a=sqrt(2/(PI*z));
      return [z,j,y,a*cos(z-PI/4),a*sin(z-PI/4)];
    });
    const c=cos(2*PI*t),s=sin(2*PI*t);
    const x=z=>76+482*(z-1)/21, y=q=>113-73*q, error=q=>232-348*q;
    legend(g,32,'柱面波实部',mint);
    legend(g,223,'远场近似',gold,'7 6');
    legend(g,395,'实部与近似之差',rose);
    for(let z=1;z<=22;z+=3){
      for(const [a,b] of [[51,175],[196,268]])g.line(x(z),a,x(z),b,grid,1.2,'3 6');
      g.text(x(z),299,z,muted);
    }
    g.text(592,299,'kr',muted,'middle',20);
    for(const [Y,h] of [[y,.8],[error,.1]]){
      for(const q of [-h,0,h]){
        g.line(x(1),Y(q),x(22),Y(q),q?grid:baseline,1.3,q?'5 5':'');
        g.text(63,Y(q)+6,String(q).replace('-','−'),muted,'end',18);
      }
    }
    const values=waves.map(([z,j,b,r,i])=>{
      const u=j*c+b*s,v=r*c+i*s;
      return [x(z),u,v,u-v];
    });
    g.path(values.map(([xx,q])=>[xx,y(q)]),mint,4.1);
    g.path(values.map(([xx,,q])=>[xx,y(q)]),gold,2.35,'none','7 6');
    g.path(values.map(([xx,,,q])=>[xx,error(q)]),rose,3);
    for(const i of [0,216])g.circle(values[i][0],error(values[i][3]),4.4,rose,bg,1.3);
    return '在当前时刻，kr = 1 处的绝对误差为 '+number(abs(values[0][3]),5)+
      '，kr = 10 处为 '+number(abs(values[216][3]),5)+'．';
  };

  // 其余三幅图共用坐标系．每幅图的横、纵坐标分别由相应的刻度决定．
  function axes(g,xs,ys,label){
    const left=73,right=551,top=59,bottom=267;
    const x=r=>left+(right-left)*(r-xs[0])/(xs[xs.length-1]-xs[0]);
    const y=q=>bottom-(bottom-top)*q/ys[ys.length-1];
    for(const r of xs){
      g.line(x(r),top,x(r),bottom,grid,1.2,'3 5');
      g.text(x(r),298,String(r).replace('-','−'));
    }
    for(const h of ys){
      g.line(left,y(h),right,y(h),h?grid:baseline,1.35,h?'4 5':'');
      g.text(left-13,y(h)+6,h,muted,'end',18);
    }
    g.text(592,298,label,muted,'middle',20);
    return [x,y];
  }

  // https://dlmf.nist.gov/10.32#E9 在 z ≥ 0.25 时，s ≥ 6 的积分小于 3×10⁻²⁴．
  function k0(z){
    let a=0;
    for(const [,c,w] of hyperbolic)a+=w*exp(-z*c);
    return a;
  }
  function profile(b){
    const norm=k0(b);
    return sample(256,t=>k0(b*(1+4*t))/norm);
  }
  let comparison;
  labs.screened=({b},g)=>{
    if(!comparison)comparison=profile(1);
    const selected=b===1?comparison:profile(b);
    const [x,y]=axes(g,[1,2,3,4,5],[0,.25,.5,.75,1],'r/a');
    legend(g,48,'βa = '+number(b,2),mint);
    legend(g,249,'βa = 1',gold,'7 6');
    g.circle(453,24,5,rose);
    g.text(470,31,'r = 2a',rose,'start',19);
    const path=values=>values.map((h,j)=>[x(1+j/64),y(h)]);
    g.path(path(selected),mint,4);
    g.path(path(comparison),gold,2.6,'none','7 6');
    const q=selected[64],xx=x(2),yy=y(q);
    g.line(xx,y(0),xx,yy,rose,1.6,'4 6');
    g.line(x(1),yy,xx,yy,rose,1.6,'4 6');
    g.circle(xx,yy,5.5,rose,bg,1.6);
    return '管壁温度为 80 ℃、气温为 20 ℃ 时，r = 2a 处的温差比为 '+number(q,6)+
      '，板温约为 '+number(20+60*q,2)+' ℃．';
  };

  // https://dlmf.nist.gov/18.39#E14 和 https://dlmf.nist.gov/18.9#i
  // 厄米多项式按物理学的约定取 H₁(ξ) = 2ξ．
  function factorial(n){
    let v=1;
    for(let k=2;k<=n;k++)v*=k;
    return v;
  }
  function vibration(n){
    const d=sqrt(PI)*2**n*factorial(n);
    const density=x=>{
      let a=0,h=1;
      for(let j=0;j<n;j++) [a,h]=[h,2*x*h-2*j*a];
      return exp(-x*x)*h*h/d;
    };
    const turn=sqrt(2*n+1);
    // 利用密度的偶对称性，在两个经典转折点之间积分，再取补集．
    let inside=0;
    for(const [u,w] of nodes)inside+=w*density(turn*u);
    return {density,turn,outside:1-2*turn*inside};
  }
  const states=[];
  labs.oscillator=({n},g)=>{
    if(!states[n])states[n]=vibration(n);
    const {density,turn,outside}=states[n];
    const [x,y]=axes(g,[-5,-4,-2,0,2,4,5],[0,.15,.3,.45,.6],'ξ');
    legend(g,29,'概率密度',mint);
    legend(g,200,'经典转折点',gold,'5 5');
    g.add('<rect x="398" y="16" width="21" height="16" rx="3" fill="#844866"/>');
    g.text(430,31,'转折点外的概率',rose,'start',19);
    const path=(lo,hi,count)=>sample(count,t=>{
      const r=lo+(hi-lo)*t;
      return [x(r),y(density(r))];
    });
    for(const [a,b] of [[-5,-turn],[turn,5]]){
      g.path([[x(a),y(0)],...path(a,b,160),[x(b),y(0)]],'none',0,'#844866');
    }
    for(const r of [-turn,turn])g.line(x(r),y(0),x(r),y(.6),gold,2,'5 5');
    g.path(path(-5,5,600),mint,3.6);
    for(const r of [-turn,turn])g.circle(x(r),y(density(r)),4.6,gold,bg,1.3);
    return '经典转折点位于 ξ = ±'+number(turn,3)+'．在两个转折点以外测到粒子的总概率约为 '+
      number(100*outside,2)+'%．';
  };

  // https://dlmf.nist.gov/18.39#E29 取 Z=1，横坐标 x=r/a₀，ρ=2x/n．
  // 用广义拉盖尔多项式的符号变化求节点，避免对非负密度作符号检验．
  function orbital(n,l){
    const p=n-l-1,alpha=2*l+1;
    function laguerre(rho){
      let a=0,b=1;
      for(let j=0;j<p;j++) [a,b]=[b,((2*j+alpha+1-rho)*b-(j+alpha)*a)/(j+1)];
      return b;
    }
    const d=factorial(p)/(n*n*factorial(n+l));
    const density=x=>{
      const rho=2*x/n;
      return d*exp(-rho)*rho**(2*l+2)*laguerre(rho)**2;
    };
    const hi=[0,6,16,32,48][n], ymax=[0,.6,.2,.12,.08][n];
    const roots=[];
    for(let j=1;j<=128&&roots.length<p;j++){
      let a=hi*(j-1)/128,b=hi*j/128;
      const evalAt=x=>laguerre(2*x/n);
      const left=evalAt(a),right=evalAt(b);
      if(right===0)roots.push(b);
      else if(left*right<0){
        for(let k=0;k<48;k++){
          const mid=(a+b)/2;
          if(evalAt(mid)*left>0)a=mid;else b=mid;
        }
        roots.push((a+b)/2);
      }
    }
    return {density,hi,ymax,roots,mean:(3*n*n-l*(l+1))/2};
  }
  const orbitals=new Map();
  labs.atom=({n,l},g)=>{
    const key=n+','+l;
    if(!orbitals.has(key))orbitals.set(key,orbital(n,l));
    const {density,hi,ymax,roots,mean}=orbitals.get(key);
    const [x,y]=axes(g,sample(n===1?6:8,t=>hi*t),sample(4,t=>+(ymax*t).toFixed(3)),'r/a₀');
    legend(g,29,'径向概率密度',mint);
    legend(g,259,'平均半径',gold,'5 5');
    g.circle(455,24,5.5,bg,rose,2.8);
    g.text(471,31,'径向节点',rose,'start',19);
    const line=sample(720,t=>[x(hi*t),y(density(hi*t))]);
    g.path([[x(0),y(0)],...line,[x(hi),y(0)]],'none',0,'#1b3f50');
    g.line(x(mean),y(0),x(mean),y(ymax),gold,2.2,'5 5');
    g.path(line,mint,3.5);
    for(const r of roots)g.circle(x(r),y(0),5.4,bg,rose,2.8);
    return '平均半径为 '+mean+'a₀．'+(roots.length?
      '径向节点处的 r/a₀ 约为 '+roots.map(r=>number(r,3)).join('、')+'．':'在正半径处没有径向节点．');
  };
})();
