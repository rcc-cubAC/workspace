// 泊松重建的数值部分，采用齐次狄利克雷边界条件．
'use strict';
(()=>{
const pi = Math.PI, tau = 2*pi, D = 64, S = D+1, SS = S*S, cells=S**3;
const strides = [1,S,SS], jumps = [0,1,S,S+1,SS,SS+1,SS+S,SS+S+1];
const cols=120, rows=48, du=tau/cols, dv=tau/rows;

// 样本按参数单元中点取值．面积元取两条切向量叉积的长度．
function samples(gap,noise) {
  const pp=[], nn=[], areas=[], selected=[];
  let seed=20261227;
  function rand() {seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed+.5)/4294967296;}
  for(let i=0;i<cols;i++){
    const u=(i+.5)*du-pi/2;
    const c=Math.cos(u),s=Math.sin(u);
    const R=.288+.019*Math.cos(5*u+.25), Rp=-.095*Math.sin(5*u+.25);
    const r=.100+.016*Math.cos(5*u+.65), rp=-.08*Math.sin(5*u+.65);
    const z=.053*Math.sin(3*u+.4),zp=.159*Math.cos(3*u+.4);
    for(let j=0;j<rows;j++){
      const v=(j+.5)*dv, C=Math.cos(v),B=Math.sin(v);
      // 每个参数点使用固定随机数，改变缺失角不改变其余样本．
      const theta=tau*rand(), a=noise*pi/180*Math.sqrt(-2*Math.log(rand()))*Math.cos(tau*rand());
      if(Math.min(i+.5,cols-i-.5)*360/cols<gap/2) continue;
      const l=R+r*C, b=Rp*C+rp+zp*B, q=Math.hypot(l,b);
      const nx=-(l*C*c+b*s)/q,ny=-(l*C*s-b*c)/q,nz=-l*B/q;
      const tx=-B*c,ty=-B*s,tz=C;
      const A=Math.cos(a), P=Math.sin(a)*Math.cos(theta), Q=Math.sin(a)*Math.sin(theta);
      pp.push(l*c,l*s,z+r*B);
      nn.push(A*nx+P*tx+Q*(ny*tz-nz*ty),A*ny+P*ty+Q*(nz*tx-nx*tz),A*nz+P*tz+Q*(nx*ty-ny*tx));
      areas.push(r*q*du*dv);
      if(i%4===1 && j%6===2)selected.push(areas.length-1);
    }
  }
  return {pp,nn,areas,arrows:new Uint16Array(selected)};
}
function corners(pp,i,weight) {
  const x=D*(pp[i]+.5),y=D*(pp[i+1]+.5),z=D*(pp[i+2]+.5);
  const a=x|0,b=y|0,c=z|0,fx=x-a,fy=y-b,fz=z-c;
  for(let m=0;m<8;m++)weight[m]=(m&1?fx:1-fx)*(m&2?fy:1-fy)*(m&4?fz:1-fz);
  return a+b*S+c*SS;
}
function rhs({pp,nn,areas}) {
  const vec=strides.map(()=>new Float64Array(cells)),w=new Float64Array(8);
  for(let j=0;j<areas.length;j++){
    const id=corners(pp,3*j,w);
    for(let m=0;m<8;m++){
      const q=id+jumps[m],f=areas[j]*D**3*w[m];
      for(let k=0;k<3;k++)vec[k][q]+=f*nn[3*j+k];
    }
  }
  // 右端乘 h² 后，来自边中点平均值的因子为 h/2．
  const b=new Float64Array(cells);
  for(let z=1;z<D;z++)for(let y=1;y<D;y++)for(let x=1,i=1+y*S+z*SS;x<D;x++,i++){
    b[i]=(vec[0][i-1]-vec[0][i+1]+vec[1][i-S]-vec[1][i+S]+vec[2][i-SS]-vec[2][i+SS])/(2*D);
  }
  return b;
}

// 奇延拓至 128 个点，通过基 2 快速傅里叶变换计算一型离散正弦变换．
const len=2*D, bits=new Uint16Array(len);
const cos=new Float64Array(D),sin=new Float64Array(D);
const real=new Float64Array(len),imag=new Float64Array(len),eigen=new Float64Array(D);
for(let i=0;i<len;i++){
  for(let m=1,j=i;m<len;m*=2,j>>=1)bits[i]=bits[i]*2+(j&1);
  if(i<D){cos[i]=Math.cos(pi*i/D);sin[i]=-Math.sin(pi*i/D);eigen[i]=2-2*cos[i];}
}
function line(a,off,h) {
  real[0]=real[1]=0;imag.fill(0);
  for(let k=1;k<D;k++) {
    const t=a[off+k*h];real[bits[k]]=t;real[bits[len-k]]=-t;
  }
  for(let half=1;half<len;half*=2){
    const step=len/(2*half);
    for(let i=0;i<len;i+=2*half)for(let j=i,k=0;j<i+half;j++,k+=step){
      const l=j+half,x=real[l]*cos[k]-imag[l]*sin[k],y=real[l]*sin[k]+imag[l]*cos[k];
      real[l]=real[j]-x;imag[l]=imag[j]-y;real[j]+=x;imag[j]+=y;
    }
  }
  for(let k=1;k<D;k++)a[off+k*h]=-imag[k]*.5;
}
function dst3(a){
  for(let i=1;i<D;i++)for(let j=1;j<D;j++){
    line(a,i*S+j*SS,1);
  }
  for(let i=1;i<D;i++)for(let j=1;j<D;j++)line(a,i+j*SS,S);
  for(let i=1;i<D;i++)for(let j=1;j<D;j++)line(a,i+j*S,SS);
}
function solve(b){
  const f=b.slice();dst3(f);
  for(let z=1;z<D;z++)for(let y=1;y<D;y++)for(let x=1,i=1+y*S+z*SS;x<D;x++,i++)
    f[i]*=(2/D)**3/(eigen[x]+eigen[y]+eigen[z]);
  dst3(f);
  let err=0,mag=0;
  for(let z=1;z<D;z++)for(let y=1;y<D;y++)for(let x=1,i=1+y*S+z*SS;x<D;x++,i++){
    const r=6*f[i]-f[i-1]-f[i+1]-f[i-S]-f[i+S]-f[i-SS]-f[i+SS]-b[i];
    err+=r*r;mag+=b[i]*b[i];
  }
  return {f,residual:Math.sqrt(err/mag)};
}
function level(f,pp){
  const w=new Float64Array(8);let sum=0;
  for(let i=0;i<pp.length;i+=3){
    const j=corners(pp,i,w);
    for(let m=0;m<8;m++)sum+=w[m]*f[j+jumps[m]];
  }
  return sum*3/pp.length;
}

// 每个立方体沿同一体对角线剖分为六个四面体，共享相邻单元的交点．
const tets=[[0,1,3,7],[0,3,2,7],[0,2,6,7],[0,6,4,7],[0,4,5,7],[0,5,1,7]];
const triTable=Array.from({length:256},(_,mask)=>{
  const triangles=[];
  for(const t of tets){
    let a=[],b=[];for(const k of t)(mask>>k&1?a:b).push(k);
    if(!a.length||!b.length)continue;
    if(a.length>b.length)[a,b]=[b,a];
    if(a.length===1){for(const j of b)triangles.push(a[0]*8+j);}
    else {
      const [A,B]=a,[C,H]=b;
      triangles.push(A*8+C,B*8+C,A*8+H,A*8+H,B*8+C,B*8+H);
    }
  }
  return triangles;
});
function surface(f,iso) {
  const parts=[],faces=[],lookup=new Int32Array(cells*7);
  const off=new Int8Array(SS+S+2);for(let i=1;i<8;i++)off[jumps[i]]=i-1;
  // 仅为光照平滑法线，等值面顶点仍由原始数值解计算．
  let g=f,tmp;
  for(const step of strides){
    tmp=g.slice();
    for(let i=step;i<cells-step;i++)tmp[i]=.25*(g[i-step]+2*g[i]+g[i+step]);
    g=tmp;
  }
  for(let z=0;z<D;z++)for(let y=0;y<D;y++)for(let x=0,id=y*S+z*SS;x<D;x++,id++){
    let mask=0;
    for(let k=0;k<8;k++)if(f[id+jumps[k]]>iso)mask|=1<<k;
    if(mask===0||mask===255)continue;
    const tris=triTable[mask];
    for(let u=0;u<tris.length;u++){
      const edge=tris[u],a=edge>>3,b=edge&7,A=id+jumps[a],B=id+jumps[b];
      const key=Math.min(A,B)*7+off[Math.abs(B-A)];
      if(!lookup[key]){
        const t=(iso-f[A])/(f[B]-f[A]);
        lookup[key]=parts.length/6+1;
        parts.push((x+(a&1)*(1-t)+(b&1)*t)/D-.5,
           (y+((a>>1)&1)*(1-t)+((b>>1)&1)*t)/D-.5,
           (z+(a>>2)*(1-t)+(b>>2)*t)/D-.5);
        for(const step of strides)parts.push((g[A-step]-g[A+step])*(1-t)+(g[B-step]-g[B+step])*t);
      }
      faces.push(lookup[key]-1);
    }
  }
  return {mesh:new Float32Array(parts),faces:new Uint16Array(faces)};
}
function reconstruct(gap,noise){
  const data=samples(gap,noise), {f,residual}=solve(rhs(data)), iso=level(f,data.pp);
  const {mesh,faces}=surface(f,iso),points=new Float32Array(data.pp),normals=new Float32Array(data.nn);
  if(mesh.length/6>=65536)throw Error('网格顶点过多');
  return {gap,noise,mesh,faces,points,normals,arrows:data.arrows,iso,residual};
}
if(typeof document !== "undefined")window.reconstructDemo=reconstruct;
else self.onmessage=({data})=>{
  const r=reconstruct(data.gap,data.noise);
  self.postMessage(r,[r.mesh.buffer,r.faces.buffer,r.points.buffer,r.normals.buffer,r.arrows.buffer]);
};
})();
