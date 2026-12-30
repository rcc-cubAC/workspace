(() => {
  'use strict';
  const labs=window.pdeLabs;
  const {PI:p,sin,cos,exp,sqrt,pow,abs,max}=Math;
  const mint='#61e6cf',gold='#fed074',pink='#ffa3bc',ink='#eff5ff',muted='#c2d2e8',grid='#374e6c',bg='#101e34';
  const format=(v,d=3)=>(abs(v)<.5*10**-d?0:v).toFixed(d).replace('-','−');
  const val=v=>String(+v.toFixed(3)).replace('-','−');
  const seq=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
  function key(g,x,label,color,dash=''){
    g.line(x,23,x+26,23,color,3.3,dash);g.text(x+34,30,label,color,'start',18);
  }
  function axes(g,l,r,t,b,xs,ys,name){
    const a=xs[0],delta=xs[xs.length-1]-a,bot=ys[0],gap=ys[ys.length-1]-bot;
    const X=v=>l+(v-a)*(r-l)/delta,Y=v=>b-(v-bot)*(b-t)/gap;
    for(const x of xs){g.line(X(x),t,X(x),b,grid,1,'4 4');g.text(X(x),b+23,val(x),muted,'middle',17)}
    for(const y of ys){
      g.line(l,Y(y),r,Y(y),y===0?'#7c90ad':grid,y===0?1.7:1,y===0?'':'4 5');
      g.text(l-10,Y(y)+6,val(y),muted,'end',17)
    }
    if(name)g.text((l+r)/2,b+48,name,muted,'middle',17);
    const line=(f,c,w=3,d='')=>g.path(seq(300,s=>[X(a+s*delta),Y(f(a+s*delta))]),c,w,'none',d);
    const dot=(x,y,c)=>g.circle(X(x),Y(y),5.3,c,bg,1.3);
    const guide=(x,c=gold)=>g.line(X(x),t,X(x),b,c,1.5,'5 5');
    return {X,Y,line,dot,guide}
  }
  const U=(x,t)=>sin(p*x)*cos(2*p*t)+.5*sin(2*p*x)*cos(4*p*t);
  labs.probe=({x,t},g)=>{
    const ys=[-1.5,0,1.5],xs=[0,.25,.5,.75,1];
    const q=axes(g,55,291,62,258,xs,ys,'位置 x/L'),w=axes(g,368,600,62,258,xs,ys,'时间 t/T');
    g.text(172,30,'整根弦的照片',mint);g.text(484,30,'测量点的运动',pink);
    q.line(z=>U(z,t),mint);w.line(z=>U(x,z),pink);
    q.guide(x);w.guide(t);q.dot(x,U(x,t),gold);w.dot(t,U(x,t),gold);
    return '两图中的金点代表同一次测量，位移与 h 之比为 '+format(U(x,t))+'．第二种振动在此处的振幅与 h 之比为 '+format(.5*abs(sin(2*p*x)))+'．';
  };
  labs.fit=({a},g)=>{
    const q=axes(g,56,308,56,258,[0,.25,.5,.75,1],[0,.5,1,1.5,2],'位置 x/L');
    const e=axes(g,377,591,56,258,[0,.5,1,1.5,2],[0,.25,.5,.75],'系数 a');
    key(g,43,'照片',mint);key(g,155,'近似曲线',pink,'6 5');key(g,374,'平方误差 E(a)',gold);
    const target=x=>U(x,0),fit=x=>a*sin(p*x),error=s=>(1-s)**2/2+1/8;
    for(let i=1;i<28;i++){
      const x=i/28;g.line(q.X(x),q.Y(target(x)),q.X(x),q.Y(fit(x)),'#8e728a',1.4);
    }
    q.line(target,mint);q.line(fit,pink,3,'6 5');e.line(error,gold);
    e.dot(1,.125,mint);e.dot(a,error(a),pink);
    return '取 a = '+format(a,2)+' 时，平方误差为 '+format(error(a),4)+'．其中第二种振动贡献 0.125，剩余部分为 '+format(error(a)-.125,4)+'．';
  };
  labs.gradient=({angle},g)=>{
    const X=x=>158+111*x,Y=y=>157-111*y;
    g.text(154,25,'等温线与测量方向',ink,'middle',18);
    g.text(463,25,'沿该方向的升温率',ink,'middle',18);
    g.add('<defs><clipPath id="plate-box"><rect x="47" y="46" width="222" height="222"/></clipPath></defs><g clip-path="url(#plate-box)">');
    const shades=['#183965','#1a5076','#206583','#22798a','#258e90','#31a590','#68bea2','#b5cd95','#fdda8b'];
    for(let i=0;i<shades.length;i++){
      const r=sqrt((30-i*3.5)/10);
      g.add('<ellipse cx="158" cy="157" rx="'+(111*r)+'" ry="'+(111*r/sqrt(2))+'" fill="'+shades[i]+'" stroke="#f4fffe" stroke-opacity=".4" stroke-width=".9"/>');
    }
    g.add('</g>');
    for(const v of [-1,0,1]){
      g.text(X(v),291,val(v),muted,'middle',16);
      g.text(38,Y(v)+5,val(v),muted,'end',16);
    }
    g.text(287,292,'x',muted);g.text(19,55,'y',muted,'middle',16);
    g.circle(X(0),Y(0),3,bg);
    const dx=cos(angle*p/180),dy=sin(angle*p/180);
    const x=X(.3),y=Y(.2),u=x+66*dx,v=y-66*dy;
    g.line(x,y,u,v,bg,3.3);
    g.path([[u,v],[u-13*dx+6*dy,v+13*dy+6*dx],[u-13*dx-6*dy,v+13*dy-6*dx]],bg,1,bg);
    g.circle(x,y,5.7,pink,bg,1.7);
    const q=axes(g,353,593,50,260,[-180,-90,0,90,180],[-10,-5,0,5,10],'方向角（度）');
    const f=a=>-6*cos(p*a/180)-8*sin(p*a/180);
    q.line(f,mint);q.guide(angle);q.dot(angle,f(angle),pink);
    return '测量点 P 的温度为 98.3 摄氏度，当前方向导数为 '+format(f(angle))+' 摄氏度每米．沿负梯度方向移动时，温度下降最快．';
  };
  labs.speeds=({tau},g)=>{
    const q=axes(g,59,589,65,258,[0,.5,1,1.5,2,2.5,3,3.5,4],[0,.3,.6,.9,1.2],'无量纲速率 x');
    const f=s=>x=>4*x*x*exp(-x*x/s)/(sqrt(p)*pow(s,1.5));
    key(g,55,'参考温度',muted,'6 4');key(g,224,'当前温度',mint);key(g,391,'三种特征速率',gold);
    q.line(f(1),muted,2.4,'6 4');q.line(f(tau),mint,3.4);
    const values=[sqrt(tau),2*sqrt(tau/p),sqrt(1.5*tau)];
    for(const x of values){
      g.line(q.X(x),q.Y(0),q.X(x),q.Y(f(tau)(x)),gold,1.6,'4 4');
      q.dot(x,f(tau)(x),gold);
    }
    return '金点从左至右依次对应最概然速率 '+format(values[0])+'、平均速率 '+format(values[1])+' 和均方根速率 '+format(values[2])+'．';
  };
  labs.pointfield=({s,n},g)=>{
    function approx(x){
      let a=1,b=x,w=1,sum=1;
      for(let i=1;i<=n;i++){
        w*=s;sum+=w*b;
        [a,b]=[b,((2*i+1)*x*b-i*a)/(i+1)]
      }
      return sum;
    }
    const actual=x=>1/sqrt(1-2*x*s+s*s),top=Math.ceil(2/(1-s)-1e-7)/2;
    const q=axes(g,82,584,56,258,[-1,-.5,0,.5,1],[-top/4,0,top/2,top],'方向余弦 x = cos θ');
    key(g,60,'精确电势',mint);key(g,220,'展开式部分和',gold,'7 4');key(g,425,'近端误差',pink);
    q.line(actual,mint,3.3);q.line(approx,gold,2.9,'7 4');
    g.line(q.X(1),q.Y(approx(1)),q.X(1),q.Y(actual(1)),pink,4);
    q.dot(1,actual(1),mint);q.dot(1,approx(1),gold);
    return '在离点电荷最近的位置，电势为 '+format(actual(1),4)+'，部分和为 '+format(approx(1),4)+'，相对误差为 '+(pow(s,n+1)<.000001?'不足 0.0001%':format(100*pow(s,n+1),4)+'%')+'．';
  };
  // 周期比的数值参照值由算术几何平均计算，和截断级数独立．
  function period(d){
    let a=1,b=cos(d*p/360);
    for(let i=0;i<9;i++) [a,b]=[(a+b)/2,sqrt(a*b)];
    return 1/a
  }
  function series(d,n){
    const z=sin(d*p/360)**2;
    let t=1,r=1;
    for(let j=1;j<=n;j++){t*=z*((2*j-1)/(2*j))**2;r+=t}
    return r
  }
  // 以小振动周期为时间单位，积分非线性单摆方程．
  // 位置由四阶龙格－库塔法算出，周期数另用椭圆积分核对．
  const steps=500;
  function swing(d){
    const angles=[d*p/180],dt=1/steps;
    const acc=a=>-4*p*p*sin(a);
    let u=angles[0],v=0;
    for(let i=1;i<=steps*12;i++){
      const b=acc(u),c=acc(u+v*dt/2),d1=v+b*dt/2,d2=v+c*dt/2;
      const e=acc(u+d1*dt/2),f=acc(u+d2*dt);
      u+=dt*(v+2*d1+2*d2+v+e*dt)/6;
      v+=dt*(b+2*c+2*e+f)/6;
      angles.push(u);
    }
    return angles
  }
  const small=swing(5),large=swing(90);
  labs.timing=({t},g)=>{
    const i=Math.round(t*steps);
    function draw(x,init,a,col){
      const xy=u=>[x+114*sin(u),106+114*cos(u)];
      g.text(x,29,'初始摆角 '+init+'°',col,'middle',19);
      g.line(x,105,x,224,grid,1.8,'4 5');
      g.line(x-22,94,x+22,94,muted,3);
      g.line(x,94,x,106,muted,2);
      g.path(seq(100,z=>xy((2*z-1)*init*p/180)),muted,1.8,'none','4 4');
      g.line(x,106,...xy(init*p/180),grid,2,'4 4');
      for(let j=10;j>0;j--)if(i>=j*7)g.circle(...xy(a[i-j*7]),5,'rgba('+(init===5?'97,230,207':'255,163,188')+','+(.78-.07*j)+')');
      g.line(x,106,...xy(a[i]),col,3.4);
      g.circle(x,106,5.6,ink,bg,1.4);g.circle(...xy(a[i]),10,col,bg,1.3);
      g.text(x,266,'当前摆角 '+format(a[i]*180/p,1)+'°',col);
      g.text(x,298,'经过 '+format(t/period(init),3)+' 个周期',muted,'middle',18)
    }
    g.line(310,24,310,300,grid,1);
    draw(152,5,small,mint);draw(466,90,large,pink);
    return '同时释放后，左摆完成 '+Math.floor(t/period(5))+' 次完整往复，右摆完成 '+Math.floor(t/period(90))+' 次完整往复．';
  };
  labs.pendulum=({angle,n},g)=>{
    const q=axes(g,252,584,60,258,[0,45,90,135,170],[1,1.5,2,2.5],'最大摆角（度）');
    key(g,241,'周期比',mint);key(g,388,'级数部分和',gold,'6 5');
    const point=a=>[103+75*sin(a*p/180),158+75*cos(a*p/180)];
    const [x,y]=point(angle);
    g.text(100,31,'摆球的极端位置',muted,'middle',17);
    g.path(seq(152,s=>point(angle*(2*s-1))),muted,1.6,'none','4 4');
    g.line(103,158,103,233,grid,2,'3 3');
    g.line(103,158,...point(-angle),muted,2,'5 5');g.circle(...point(-angle),7,muted);
    g.line(103,158,x,y,ink,2.7);g.circle(103,158,5,ink);g.circle(x,y,9,pink);
    g.text(100,289,'最大摆角 '+angle+'°',pink);
    q.line(period,mint,3.5);q.line(x=>series(x,n),gold,3,'6 5');q.guide(angle,pink);
    const actual=period(angle),sum=series(angle,n);
    q.dot(angle,actual,mint);q.dot(angle,sum,gold);
    return '周期比为 '+format(actual,6)+'，部分和为 '+format(sum,6)+'．只用小角度公式，周期会低估约 '+format(100*(1-1/actual),2)+'%．';
  };
})();
