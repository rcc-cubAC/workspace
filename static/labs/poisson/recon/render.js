// 纯 Canvas 三维光栅化，在深度缓冲中判别遮挡．
'use strict';
function viewRenderer(canvas) {
  const ctx=canvas.getContext('2d');
  let w,h,dpr,image,depth,screen;
  function resize(fast){
    const ratio=fast?1.1:Math.min(2.5,Math.max(2,window.devicePixelRatio));
    const W=Math.round(canvas.clientWidth*ratio),H=Math.round(canvas.clientHeight*ratio);
    if(W===w&&H===h)return;
    w=canvas.width=W;h=canvas.height=H;dpr=ratio;
    image=ctx.createImageData(w,h);depth=new Float32Array(w*h);
  }
  // 视图坐标下按顶点计算漫反射和高光，在三角形内作重心插值．
  function raster(mesh,faces,M,scale,ox,oy){
    if(!screen||screen.length!==mesh.length)screen=new Float32Array(mesh.length);
    const a=screen,buf=image.data;
    for(let i=0;i<mesh.length;i+=6){
      const x=mesh[i],y=mesh[i+1],z=mesh[i+2];
      a[i]=ox+scale*(M[0]*x+M[1]*y);
      a[i+1]=oy-scale*(M[3]*x+M[4]*y+M[5]*z);
      a[i+2]=M[6]*x+M[7]*y+M[8]*z;
      const px=mesh[i+3],py=mesh[i+4],pz=mesh[i+5];
      const r=1/Math.sqrt(px*px+py*py+pz*pz+.00000001);
      const X=r*(px*M[0]+py*M[1]),Y=r*(px*M[3]+py*M[4]+pz*M[5]),Z=r*(px*M[6]+py*M[7]+pz*M[8]);
      const lum=Math.max(.03,.49+.51*(-.47*X+.69*Y+.55*Z));
      const spec=Math.pow(Math.max(0,-.26*X+.43*Y+.864*Z),30);
      const rim=(1-Math.abs(Z))**3;
      const occ=Math.min(1,.56+1.48*Math.sqrt(x*x+y*y))*(.91+.59*z);
      const q=lum*occ*1.03;
      a[i+3]=5+30*q*q+140*spec+45*rim;
      a[i+4]=35+210*q+80*spec+85*rim;
      a[i+5]=72+156*q+79*spec+99*rim;
    }
    for(let i=0;i<faces.length;i+=3){
      const A=6*faces[i],B=6*faces[i+1],C=6*faces[i+2];
      const x=a[A],y=a[A+1],xb=a[B],yb=a[B+1],xc=a[C],yc=a[C+1];
      const dx=xb-x,dy=yb-y,ex=xc-x,ey=yc-y,det=dx*ey-dy*ex;
      if(Math.abs(det)<.000001)continue;
      const lo=Math.max(0,Math.ceil(Math.min(x,xb,xc))),hi=Math.min(w-1,Math.floor(Math.max(x,xb,xc)));
      const minY=Math.max(0,Math.ceil(Math.min(y,yb,yc))),maxY=Math.min(h-1,Math.floor(Math.max(y,yb,yc)));
      const du=ey/det,dv=-dy/det;
      for(let j=minY;j<=maxY;j++){
        let u=((lo-x)*ey-(j-y)*ex)/det,v=((j-y)*dx-(lo-x)*dy)/det;
        for(let k=lo,p=j*w+lo;k<=hi;k++,p++,u+=du,v+=dv){
          const t=1-u-v;
          if(t<-.00001||u<-.00001||v<-.00001)continue;
          const z=t*a[A+2]+u*a[B+2]+v*a[C+2];
          if(z<=depth[p])continue;
          depth[p]=z;
          const I=4*p;
          buf[I]=t*a[A+3]+u*a[B+3]+v*a[C+3];
          buf[I+1]=t*a[A+4]+u*a[B+4]+v*a[C+4];
          buf[I+2]=t*a[A+5]+u*a[B+5]+v*a[C+5];
          buf[I+3]=255;
        }
      }
    }
    ctx.putImageData(image,0,0);
  }
  function frame(data,state,fast=false){
    resize(fast);
    if(!w||!h)return;
    const {az,el,zoom,normal,cloud,surface}=state;
    const ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
    const M=[ca,sa,0,-sa*se,ca*se,ce,sa*ce,-ca*ce,se];
    const scale=zoom*Math.min(w*1.047,h*Math.min(1.47,.429/(.31*Math.abs(se)+.053*ce+.113)));
    const ox=w*.495,oy=h*.485;
    const project=(x,y,z)=>[ox+scale*(M[0]*x+M[1]*y),oy-scale*(M[3]*x+M[4]*y+M[5]*z),M[6]*x+M[7]*y+M[8]*z];
    depth.fill(-5);image.data.fill(0);ctx.clearRect(0,0,w,h);
    if(surface)raster(data.mesh,data.faces,M,scale,ox,oy);
    // 背景网格只用于显示三维方向，等距线的间隔为 1/8．
    ctx.save();ctx.globalCompositeOperation='destination-over';
    const grad=ctx.createRadialGradient(ox,oy,scale*.1,ox,oy,Math.min(w*.64,scale*.91));
    grad.addColorStop(0,'#5788a340');grad.addColorStop(1,'#5699b700');ctx.strokeStyle=grad;
    ctx.lineWidth=.65*dpr;ctx.beginPath();
    for(let j=-9;j<=9;j++){
      let a=project(j/8,-1.1,-.165),b=project(j/8,1.1,-.165);
      ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
      a=project(-1.1,j/8,-.165);b=project(1.1,j/8,-.165);
      ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
    }
    ctx.stroke();ctx.restore();
    const p=data.points,n=data.normals;
    const pt=i=>project(p[i],p[i+1],p[i+2]);
    const visible=(x,y,z)=>x>=0&&x<w&&y>=0&&y<h&&depth[(y|0)*w+(x|0)]<z+.009;
    if(cloud){
      const radius=Math.max(.81*dpr,Math.min(2.1*dpr,scale*.00315))*(surface?1.17:1.08);
      for(let pass=surface?1:0;pass<2;pass++){
        ctx.fillStyle=pass?'#ffbf5a':'#c9793b9e';
        ctx.strokeStyle=surface?'#723823bb':'#432c2055';ctx.lineWidth=.48*dpr;
        ctx.beginPath();
        for(let i=0;i<p.length;i+=3){
          if(surface&&((i/3)%2||Math.floor(i/144)%2))continue;
          const [x,y,z]=pt(i);
          if(!visible(x,y,z))continue;
          if(!surface&&(z>0?1:0)!==pass)continue;
          const R=radius*(.93+.51*z);
          ctx.moveTo(x+R,y);ctx.arc(x,y,R,0,Math.PI*2);
        }
        ctx.fill();ctx.stroke();
      }
    }
    if(normal){
      ctx.beginPath();
      for(const j of data.arrows){
        const i=3*j,[x,y,z]=pt(i);
        if(!visible(x,y,z))continue;
        const [X,Y]=project(p[i]+.060*n[i],p[i+1]+.060*n[i+1],p[i+2]+.060*n[i+2]);
        const len=Math.hypot(X-x,Y-y);
        if(len<3*dpr) continue;
        const r=Math.min(len*.35,4.2*dpr)/len,dx=(X-x)*r,dy=(Y-y)*r;
        ctx.moveTo(x,y);ctx.lineTo(X,Y);
        ctx.moveTo(X-dx-.55*dy,Y-dy+.55*dx);ctx.lineTo(X,Y);ctx.lineTo(X-dx+.55*dy,Y-dy-.55*dx);
      }
      ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#28132ab0';ctx.lineWidth=3.2*dpr;ctx.stroke();
      ctx.strokeStyle='#ffa4af';ctx.lineWidth=1.65*dpr;ctx.stroke();
    }
    ctx.save();ctx.scale(dpr,dpr);ctx.translate(44,h/dpr-40);ctx.lineWidth=1.7;
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='italic 13px Georgia,serif';
    for(const k of [0,1,2]){
      const color=['#ffa381','#56e9ce','#93afff'][k],x=M[k],y=-M[3+k];
      ctx.strokeStyle=color;ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(23*x,23*y);ctx.stroke();
      if(Math.hypot(x,y)>.3)ctx.fillText('xyz'[k],32*x+((k===1&&Math.abs(x)<.45)?(x<0?-5:5):0),34*y);
    }
    ctx.fillStyle='#f1f8ff';ctx.beginPath();ctx.arc(0,0,2.4,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  return frame;
}
