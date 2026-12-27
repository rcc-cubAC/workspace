---
title: 泊松重建笔记
date: 2026-10-29T19:00:00+08:00
lastmod: 2026-12-27T19:33:00+08:00
draft: false
tags:
  - 数字几何处理
  - 表面重建
description: 从带法线的点云估计指示函数的梯度，由最小二乘问题导出泊松方程．三维交互图展示样本缺失、法线分配与等值面提取．
summary: 从指示函数的梯度推导泊松方程，介绍 B 样条离散、八叉树与样本点约束．三维交互图与二维算例展示采样密度、法线误差和局部缺失对重建结果的影响．
---

<style>
.post-content{--math:#1F6E8C;--math-soft:#E3EFF4;--eng:#B5651D;--eng-soft:#F7EBDD;--code:#5E4BB0;--code-soft:#ECE8F7;--surface:var(--entry);--line:var(--border);--muted:var(--secondary);--fg:var(--primary);--bg:var(--theme)}
.dark .post-content,:root[data-theme="dark"] .post-content{--math:#5EB4D2;--math-soft:#17303A;--eng:#E39C52;--eng-soft:#3A2A16;--code:#AD95F3;--code-soft:#2A2340}
@media (prefers-color-scheme:dark){:root[data-theme="auto"] .post-content{--math:#5EB4D2;--math-soft:#17303A;--eng:#E39C52;--eng-soft:#3A2A16;--code:#AD95F3;--code-soft:#2A2340}}
.post-content .lanes{display:grid;gap:10px;margin:14px 0 22px}
.post-content .lane{border-left:4px solid var(--line);padding:8px 14px;background:var(--surface);border-radius:0 8px 8px 0}
.post-content .lane .tag{display:inline-block;font-size:11px;letter-spacing:.12em;font-weight:700;margin-right:8px;padding:1px 7px;border-radius:3px;vertical-align:1px}
.post-content .lane p{margin:0}
.post-content .lane.e{border-color:var(--eng)} .post-content .lane.e .tag{background:var(--eng-soft);color:var(--eng)}
.post-content .lane.c{border-color:var(--code)} .post-content .lane.c .tag{background:var(--code-soft);color:var(--code)}
.post-content figure{margin:18px 0 22px;max-width:100%}
.post-content figure svg{width:100%;height:auto;display:block;max-width:100%}
.post-content figcaption{font-size:.88rem;color:var(--muted);margin-top:8px}
.post-content table,.post-content .katex-display{position:relative}
.post-content .katex-display{overflow-x:auto;overflow-y:hidden;padding:4px 0}
.post-content .katex-display>.katex{min-width:max-content}
.post-content .katex{font-size:1.08em}
.post-content .lane{min-width:0}
.post-content figcaption{font-weight:400}
@media (max-width:600px){.post-content .katex{font-size:1em}.post-content table{font-size:.9em}}
.post-content details{border:1px solid var(--line);border-left:4px solid var(--math);border-radius:0 8px 8px 0;padding:8px 14px;margin:14px 0 22px;background:var(--surface)}
.post-content details summary{cursor:pointer;font-weight:600;color:var(--math)}
.post-content details[open] summary{margin-bottom:10px}
.post-content details>:last-child{margin-bottom:0}
.post-content .fig-img{border:1px solid var(--line);border-radius:8px;max-width:100%}
.post-content .svg-t{font-size:13px;fill:var(--fg)}
.post-content .svg-s{font-size:11.5px;fill:var(--muted)}
.post-content .svg-m{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;fill:var(--fg)}
.post-content .st{stroke:var(--fg);fill:none;stroke-width:1.4}
.post-content .ln{stroke:var(--line);stroke-width:1}
.post-content .ps-experiment{scroll-margin-top:16px;margin:1.5em 0 1.75em}
.post-content .ps-frame{width:100%;display:block;border:none;border-radius:14px;background:#0c162b}
.post-content .ps-caption{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 10px}
.post-content .ps-caption strong{font-size:1.05em;color:var(--math)}
.post-content .ps-caption a{font-size:14px;flex-shrink:0;color:var(--secondary);box-shadow:none;text-decoration:underline;text-underline-offset:4px}
.post-content .ps-experiment figcaption{font-weight:400;font-size:.91em;line-height:1.7}
.post-content .ps-index{display:flex;gap:10px 18px;flex-wrap:wrap;margin:1.05em 0 1.4em}
.post-content .ps-index a{color:var(--math);border-bottom:1px solid var(--math);font-size:.91em;box-shadow:none}
@media(max-width:500px){.top-link{display:none}.post-content .ps-caption strong{font-size:1em}.post-content .ps-index{gap:6px 14px}.post-content .ps-index a{font-size:.82em}}
</style>

<script>
window.addEventListener('message', function (event) {
  const m = event.data;
  if (event.origin !== location.origin || !m || m.type !== 'ps-height') return;
  const frame = document.getElementById('ps-frame-' + m.id);
  if (frame && event.source === frame.contentWindow && Number.isFinite(m.height) && m.height>100 && m.height<2400) {
    frame.style.height = Math.ceil(m.height) + 'px';
  }
});
</script>

<nav class="ps-index" aria-label="三维交互图"><a href="#recon">环面重建</a><a href="#weights">法线分配</a><a href="#cube">等值面提取</a></nav>

## 由点云重建曲面

设三维扫描得到一组样本 $(s,N_s)$，其中 $s$ 是曲面上的点，$N_s$ 是该点的单位法向量．点的位置和法线方向只给出了曲面的局部信息．例如，扫描一个球体时，若有一部分被遮挡，单凭其余样本就无法判断被遮挡的部分是否有凹陷．

泊松重建用一个定义在空间中的函数表示物体的内外．在曲面附近，这个函数沿内法线方向增大．由样本估计它的梯度，再求解泊松方程，就可以用函数的一张等值面近似原曲面．在没有样本的区域，等值面的形状还取决于周围的观测值和计算区域的边界条件．

<figure>
<svg viewBox="0 0 760 110" role="img" aria-label="泊松重建流程">
  <defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L8 5L1 9" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
  <g>
    <rect x="5" y="22" width="135" height="64" rx="8" fill="var(--surface)" stroke="var(--line)"/>
    <text class="svg-t" x="72" y="50" text-anchor="middle">带法线的点云</text>
    <text class="svg-s" x="72" y="70" text-anchor="middle">{(s, N_s)}</text>
    <rect x="160" y="22" width="135" height="64" rx="8" fill="var(--math-soft)" stroke="var(--math)"/>
    <text class="svg-t" x="227" y="50" text-anchor="middle">向量场 V</text>
    <text class="svg-s" x="227" y="70" text-anchor="middle">法线的加权和</text>
    <rect x="315" y="22" width="135" height="64" rx="8" fill="var(--math-soft)" stroke="var(--math)"/>
    <text class="svg-t" x="382" y="50" text-anchor="middle">泊松方程</text>
    <text class="svg-s" x="382" y="70" text-anchor="middle">Δχ = ∇·V</text>
    <rect x="470" y="22" width="135" height="64" rx="8" fill="var(--eng-soft)" stroke="var(--eng)"/>
    <text class="svg-t" x="537" y="50" text-anchor="middle">数值解 χ̃</text>
    <text class="svg-s" x="537" y="70" text-anchor="middle">稀疏线性方程组</text>
    <rect x="625" y="22" width="130" height="64" rx="8" fill="var(--surface)" stroke="var(--line)"/>
    <text class="svg-t" x="690" y="50" text-anchor="middle">等值面</text>
    <text class="svg-s" x="690" y="70" text-anchor="middle">三角网格</text>
    <line x1="140" y1="54" x2="156" y2="54" stroke="var(--muted)" marker-end="url(#ar)"/>
    <line x1="295" y1="54" x2="311" y2="54" stroke="var(--muted)" marker-end="url(#ar)"/>
    <line x1="450" y1="54" x2="466" y2="54" stroke="var(--muted)" marker-end="url(#ar)"/>
    <line x1="605" y1="54" x2="621" y2="54" stroke="var(--muted)" marker-end="url(#ar)"/>
  </g>
</svg>
<figcaption>由样本法线构造向量场 V．泊松方程的右端为 V 的散度．在网格上求得数值解后，以样本处函数值的加权平均数为等值，提取三角网格．</figcaption>
</figure>

PoissonRecon 在八叉树上用有限元法求解泊松方程．文末的二维算例采用规则网格和有限差分法，以圆周为例，比较测量噪声和样本缺失对重建的影响．

<figure class="ps-experiment" id="recon">
<div class="ps-caption"><strong>波纹环面的泊松重建</strong><a href="../../../labs/poisson/recon/" target="_blank" rel="noopener">单独打开</a></div>
<iframe class="ps-frame" id="ps-frame-recon" src="../../../labs/poisson/recon/" title="波纹环面的泊松重建" height="546" loading="lazy"></iframe>
<figcaption>青色曲面是计算所得的等值面．叠加点云时，图中只标出约四分之一的样本，计算使用全部保留的样本．关闭等值面后可查看完整点云．拖动图形可旋转视角，用滚轮或双指可缩放．</figcaption>
</figure>

环面上共有 $120\times48=5760$ 个样本．沿环向删去一段样本，缺口两侧的曲面可能相连，也可能各自封闭．保持法线噪声为零，将缺失角度分别设为 $24^\circ$ 和 $30^\circ$．前一种情形下，重建曲面仍呈环状．后一种情形下，缺口两端分别封闭，原来的环孔消失．这两个角度下的结果与采样方式和网格间距有关．

<details>
<summary>三维算例的离散方法</summary>

每个样本的权重为相应参数单元的曲面面积近似值．将单位立方体的每条边等分成 $64$ 段，按三线性插值权重将法向量分配给相邻的八个网格节点．边界上的函数值取零．在内部节点上，用离散正弦变换求解七点差分方程．

在各样本处对数值解作三线性插值，取所得函数值的算术平均数为等值．将每个网格单元分成六个四面体，在各四面体内作线性插值，求得等值面．下文另以单个立方体说明移动立方体法．

法线噪声指定随机偏转角的标准差，单位为度．偏转角服从均值为零的正态分布，偏转方向在切平面内均匀选取．改变缺失角度时，保留样本的噪声不变．对线性方程组 $Lx=b$，图中的相对残差为 $\lVert Lx-b\rVert_2/\lVert b\rVert_2$，它衡量数值解满足离散方程的程度．

</details>

## 指示函数与泊松方程

设物体占据空间中的有界区域 $M$，边界为分片光滑的闭曲面 $\partial M$．用 $\chi_M$ 表示这个区域的指示函数，$\chi_F$ 表示平滑后的指示函数．

### 指示函数的梯度与内法线

物体的指示函数 $\chi_M$ 在 $M$ 内取 $1$，在 $M$ 外取 $0$．在物体内部和外部，$\chi_M$ 的梯度都为零．跨过曲面时，$\chi_M$ 发生跳跃，因而不能在曲面上按通常的微分定义计算梯度．

以区间 $[a,b]$ 为例．从左到右经过两个端点时，函数值的改变量依次为 $+1$ 和 $-1$，分别是区间在 $a$ 和 $b$ 处的单位内法线．在分布意义下，指示函数的导数为 $\delta(x-a)-\delta(x-b)$．同样，三维区域的指示函数的分布梯度集中在边界上，等于单位内法线 $N_{in}$ 乘以曲面上的面积测度．

取非负连续函数 $F$ 作为平滑核，假定它有紧支集且积分为 $1$，记 $\chi_F=\chi_M*F$．区间的两个端点分别对导数贡献一项，故 $\chi_F'(x)=F(x-a)-F(x-b)$．

<figure>
<svg viewBox="0 0 760 215" role="img" aria-label="区间的指示函数、平滑后的指示函数及其导数">
  <g>
    <text class="svg-s" x="125" y="24" text-anchor="middle">指示函数</text>
    <line class="ln" x1="15" y1="160" x2="240" y2="160"/>
    <polyline class="st" points="20,160 90,160 90,70 170,70 170,160 235,160" stroke="var(--math)"/>
    <text class="svg-m" x="90" y="180" text-anchor="middle">a</text>
    <text class="svg-m" x="170" y="180" text-anchor="middle">b</text>
    <text class="svg-s" x="130" y="62" text-anchor="middle">1</text>
    <text class="svg-s" x="50" y="152" text-anchor="middle">0</text>
  </g>
  <g>
    <text class="svg-s" x="380" y="24" text-anchor="middle">平滑后的指示函数</text>
    <line class="ln" x1="270" y1="160" x2="495" y2="160"/>
    <path class="st" stroke="var(--math)" d="M275 160 L315 160 C335 160, 355 70, 375 70 L395 70 C415 70, 435 160, 455 160 L490 160"/>
    <text class="svg-m" x="345" y="180" text-anchor="middle">a</text>
    <text class="svg-m" x="425" y="180" text-anchor="middle">b</text>
  </g>
  <g>
    <text class="svg-s" x="635" y="24" text-anchor="middle">导数 F(x−a) − F(x−b)</text>
    <line class="ln" x1="525" y1="115" x2="750" y2="115"/>
    <path class="st" stroke="var(--eng)" d="M570 115 Q600 30 630 115"/>
    <path class="st" stroke="var(--eng)" d="M650 115 Q680 200 710 115"/>
    <text class="svg-m" x="600" y="135" text-anchor="middle">a</text>
    <text class="svg-m" x="680" y="100" text-anchor="middle">b</text>
    <text class="svg-s" x="600" y="48" text-anchor="middle">a 处内法线为 +1</text>
    <text class="svg-s" x="680" y="205" text-anchor="middle">b 处内法线为 −1</text>
  </g>
</svg>
<figcaption>区间 [a, b] 的指示函数在 a 处由 0 增至 1，在 b 处由 1 降至 0．图中平滑核的支集宽度小于区间长度，平滑后导数的正、负两部分分别对应两个端点的内法线方向．</figcaption>
</figure>

在三维空间，卷积 $\chi_F(q)=\int_M F(q-p)\,dp$ 是指示函数在 $q$ 附近的加权平均值．若 $F(q-p)$ 关于 $p$ 的支集完全位于物体内部，平均值为 $1$．若支集与物体不相交，平均值为 $0$．支集跨越边界时，平均值随核在内外两侧的权重而变．平滑核的尺度越大，过渡区域通常越宽，尺寸小于这一尺度的几何细节也越难分辨．

在分布意义下，求导与卷积可以交换，因而 $\nabla\chi_F=(\nabla\chi_M)*F$．用 $dS(p)$ 表示曲面面积元，得

$$
\nabla\chi_F(q) = \oint_{\partial M} F(q-p)\,N_{in}(p)\,dS(p)
$$

等式右端只涉及曲面上各点的位置和单位内法线．对给定的 $q$，点 $p$ 处的权重为 $F(q-p)$，核的支集以外的点对积分没有贡献．因此，估计 $\nabla\chi_F(q)$ 时可以直接利用曲面样本，无须预先判断空间中各点位于物体内部还是外部．

<details>
<summary>由散度定理推导曲面积分公式及其几何意义</summary>

设 $F$ 连续可微．从卷积的体积分表达式出发，有

$$
\begin{aligned}
\nabla\chi_F(q)
&= \int_M \nabla_q F(q-p)\,dp \\
&= -\int_M \nabla_p F(q-p)\,dp \\
&= \oint_{\partial M} F(q-p)\,N_{in}(p)\,dS(p)
\end{aligned}
$$

第一个等号利用了积分区域 $M$ 与 $q$ 无关，且核的一阶导数连续有界，故可在积分号下对参数 $q$ 求导．第二个等号来自链式法则．例如，对 $x$ 分量有 $\partial_{q_x}F(q-p)=-\partial_{p_x}F(q-p)$．

第三个等号用到散度定理．设 $N_{out}$ 为单位外法线．分别对三个坐标方向的向量场 $(g,0,0)$、$(0,g,0)$ 和 $(0,0,g)$ 应用散度定理，合并三个分量得

$$
\int_M\nabla g\,dp=\oint_{\partial M} g\,N_{out}\,dS(p)
$$

取 $g(p)=F(q-p)$，体积分前的负号使外法线变为内法线，即 $-N_{out}=N_{in}$．一维情形对应于微积分基本定理（牛顿与莱布尼茨公式） $\int_a^b g'(p)\,dp=g(b)\cdot(+1)+g(a)\cdot(-1)$，其中 $+1$ 和 $-1$ 分别是 $b$ 和 $a$ 处的单位外法线．

法线分量还可以由平移引起的体积变化来解释．设 $e_x$ 为 $x$ 方向的单位向量，$h>0$．在 $\chi_F(q+h e_x)$ 的积分中换元，得到

$$
\chi_F(q+h e_x)=\int_{M-h e_x} F(q-p)\,dp
$$

因此，求 $q$ 右侧距离为 $h$ 的点处的卷积值，等效于固定 $q$ 而将物体向左平移 $h$．两次积分相减，重叠部分相消，只需计算新增区域和移出区域的加权体积之差．平移向量 $-h e_x$ 在外法线方向上的投影为 $-h N_{out,x}=h N_{in,x}$．在光滑的边界点附近，薄层厚度的一阶项为 $h\lvert N_{in,x}\rvert$，新增部分取正号，移出部分取负号．

<figure>
<svg viewBox="0 0 680 330" role="img" aria-label="物体向左平移 h 前后，加权体积的变化来自两侧的薄层">
  <path d="M280 91 A150 110 0 1 0 280 309 A150 110 0 0 1 280 91 Z" fill="var(--math)" opacity="0.35"/>
  <path d="M280 91 A150 110 0 1 1 280 309 A150 110 0 0 0 280 91 Z" fill="var(--eng)" opacity="0.4"/>
  <ellipse cx="300" cy="200" rx="150" ry="110" fill="none" stroke="var(--fg)" stroke-width="1.3"/>
  <ellipse cx="260" cy="200" rx="150" ry="110" fill="none" stroke="var(--fg)" stroke-width="1" stroke-dasharray="5 4"/>
  <circle cx="170" cy="140" r="55" fill="var(--eng)" opacity="0.18"/>
  <circle cx="170" cy="140" r="55" fill="none" stroke="var(--eng)" stroke-width="0.9" stroke-dasharray="3 3"/>
  <circle cx="170" cy="140" r="3" fill="var(--fg)"/>
  <text class="svg-m" x="180" y="132">q</text>
  <line x1="330" y1="60" x2="272" y2="60" stroke="var(--muted)" marker-end="url(#ar)"/>
  <text class="svg-s" x="300" y="46" text-anchor="middle">物体向左平移 h</text>
  <line x1="150" y1="200" x2="118" y2="200" stroke="var(--math)" stroke-width="1.6" marker-end="url(#ar)"/>
  <line x1="450" y1="200" x2="484" y2="200" stroke="var(--eng)" stroke-width="1.6" marker-end="url(#ar)"/>
  <text class="svg-s" x="470" y="110" text-anchor="start">实线表示原边界</text>
  <text class="svg-s" x="470" y="130" text-anchor="start">虚线表示平移后的边界</text>
  <text class="svg-s" x="470" y="160" text-anchor="start" fill="var(--math)">左侧新增区域取正号</text>
  <text class="svg-s" x="470" y="180" text-anchor="start" fill="var(--eng)">右侧移出区域取负号</text>
  <text class="svg-s" x="470" y="210" text-anchor="start">箭头表示外法线方向</text>
  <text class="svg-s" x="470" y="240" text-anchor="start">圆盘表示平滑核的支集</text>
</svg>
<figcaption>椭圆沿水平方向平移．左右两端的法向位移大小为 h，最高点和最低点的法向位移为零．图中平滑核的支集只与左侧新增的薄层相交．</figcaption>
</figure>

将加权体积之差除以 $h$，令 $h$ 趋于零，即得 $\partial_{q_x}\chi_F(q)=\oint_{\partial M} F(q-p)N_{in,x}(p)\,dS(p)$．其余两个分量同理．

</details>

<div class="lanes">
  <div class="lane e"><span class="tag">三维实现</span><p>PoissonRecon 要求输入点的法线定向一致．采用内部取 1 的约定时，公式中的法线均指向内部．若相邻样本的法线方向相反，平滑时两者的贡献可能相互抵消，故应在重建前统一法线方向．</p></div>
  <div class="lane c"><span class="tag">二维算例</span><p>圆周上的单位内法线为 <code>N = -np.stack([np.cos(t), np.sin(t)], 1)</code>．在这里的齐次边界条件下，若将全部法线反向，解与样本处的平均值同时变号，等值线的位置不变，内外判据相反．只将部分法线反向则没有这一性质．</p></div>
</div>

### 由曲面样本估计向量场

设样本位置为 $s$，单位内法线为 $N_s$．将曲面分成若干小片 $P_s$，每片由一个样本代表，面积记为 $\lvert P_s\rvert$．若核权重和法线方向在同一小片内的变化都很小，该片上的积分可近似为样本处的被积函数值乘以面积．对所有曲面片求和，得到向量场

$$
V(q) = \sum_s \lvert P_s\rvert\,F(q-s)\,N_s
$$

这里 $V(q)$ 是 $\nabla\chi_F(q)$ 的近似值．对每个 $q$，位于平滑核支集内的样本按各自的面积和核权重参与求和．若该区域内没有样本，则 $V(q)=0$．

面积权重用来校正采样密度的差异．例如，两个区域面积相等，若一个区域的样本数为另一个的两倍，则平均每个样本所代表的面积只有另一个区域的一半．若给所有样本相同的权重，较密区域的贡献便会偏大．实际计算时，可根据局部采样密度估计每个样本所代表的面积．

平滑核的尺度还须与采样间距相适应．支集过窄时，相邻样本之间可能出现 $V$ 为零的区域．支集过宽时，曲面上相距较远的法线也参与同一次求和，局部细节随之减弱．规则网格中，核的尺度通常随网格间距缩放，支集宽度还取决于核的具体形式．

<div class="lanes">
  <div class="lane e"><span class="tag">三维实现</span><p>三维规则网格上，先将样本的内法线乘以面积权重，再按三线性权重分配给邻近的 8 个节点，由节点系数和基函数近似表示向量场．这些系数一般不等于向量场在节点 $c_o$ 处的取值 $V(c_o)$．</p></div>
  <div class="lane c"><span class="tag">二维算例</span><p>二维示例中的 <code>splat_normals</code> 按双线性权重将法线分配给网格单元的 4 个顶点．<code>area</code> 表示样本所代表的弧长，除以 <code>h**2</code> 使二维平滑核的积分为 1．</p></div>
</div>

### 梯度场的最小二乘拟合

若存在可微函数 $\chi$ 使 $V=\nabla\chi$，则沿任意分段光滑的闭合路径 $C$ 都有 $\oint_C V\cdot d\ell=0$，因为路径起点和终点的函数值相同．对二阶连续可微的 $\chi$，还有 $\nabla\times\nabla\chi=0$．有限采样、法线误差和数值近似都可能使构造出的向量场不满足这些条件．

例如，平面向量场 $V(x,y)=(-y,x)$ 在半径为 $r$、圆心为原点的圆周上处处与圆相切，长度为 $r$．沿向量场的方向积分一周，环流为 $r\cdot 2\pi r=2\pi r^2$．当 $r>0$ 时，环流不为零，因而这个向量场不可能是某个单值函数的梯度．

<figure style="max-width:260px">
<svg viewBox="0 0 220 220" role="img" aria-label="圆周上向量场的方向与圆周相切">
  <circle cx="110" cy="110" r="70" fill="none" stroke="var(--line)" stroke-dasharray="3 3"/>
  <g stroke="var(--math)" stroke-width="1.6" marker-end="url(#ar)">
    <line x1="180" y1="98" x2="180" y2="122"/>
    <line x1="122" y1="180" x2="98" y2="180"/>
    <line x1="40" y1="122" x2="40" y2="98"/>
    <line x1="98" y1="40" x2="122" y2="40"/>
    <line x1="168" y1="151" x2="151" y2="168"/>
    <line x1="69" y1="168" x2="52" y2="151"/>
    <line x1="52" y1="69" x2="69" y2="52"/>
    <line x1="151" y1="52" x2="168" y2="69"/>
  </g>
  <text class="svg-s" x="110" y="115" text-anchor="middle">V = (−y, x)</text>
</svg>
<figcaption>图中以圆心为原点，横轴向右，纵轴向下．沿箭头方向绕圆周一周，向量场与切向位移的内积始终为正，故环流大于零．</figcaption>
</figure>

在计算区域 $\Omega$ 上求函数 $\chi$，使其近似于 $\chi_F$．在给定的边界条件下，要求梯度与 $V$ 的平方误差积分最小，即

$$
\min_{\chi}\int_\Omega\|\nabla\chi-V\|^2\,dq
$$

这与有限维最小二乘问题 $\min_x\|Ax-b\|^2$ 的形式相同．若线性方程 $Ax=b$ 无解，最优解的残差与 $A$ 的列空间正交．同样，在齐次边界条件下，最优梯度是 $V$ 在允许的梯度场所成子空间上的正交投影．与该子空间正交的噪声分量不改变投影，沿梯度场方向的误差仍会影响重建结果．

### 最小二乘问题的泊松方程

有限维最小二乘问题的正规方程为 $A^\top A x=A^\top b$，其中转置由内积关系 $\langle Ax,y\rangle=\langle x,A^\top y\rangle$ 确定．在梯度拟合问题中，线性算子为 $\nabla$，内积为两个标量函数乘积或两个向量场点积的积分．

设 $\eta$ 是在计算区域边界上取零的光滑函数，$W$ 是光滑向量场．对乘积法则 $\nabla\cdot(\eta W)=\nabla\eta\cdot W+\eta\,\nabla\cdot W$ 两端积分．由散度定理，左端的积分为 $\int_{\partial\Omega}\eta W\cdot n\,dS=0$，其中 $n$ 是计算区域的单位外法线．于是

$$
\int_\Omega \nabla\eta\cdot W\,dq = -\int_\Omega \eta\,(\nabla\cdot W)\,dq
$$

左端为 $\langle\nabla\eta,W\rangle$，右端为 $\langle\eta,-\nabla\cdot W\rangle$．因此梯度的形式伴随算子为负散度，记作 $\nabla^\top=-\nabla\cdot$．取 $W=\nabla\chi-V$，由残差与各个 $\nabla\eta$ 正交，得到 $-\nabla\cdot\nabla\chi=-\nabla\cdot V$．利用 $\Delta=\nabla\cdot\nabla$，即得泊松方程

$$
\Delta\chi = \nabla\cdot V
$$

以 $q$ 为球心作一小球，用穿过球面的净流出通量除以球的体积．当半径趋于零时，这个比值的极限就是向量场在 $q$ 处的散度．以平面边界为例，取指向内部的方向为 $x$ 轴正向．若向量场只随 $x$ 变化，且 $V=(v(x),0,0)$，则 $\nabla\cdot V=v'(x)$．当 $v$ 在接近边界时增大、进入内部后减小时，散度就由正变负．对一般曲面，散度的符号分布还受曲率和采样误差的影响．

拉普拉斯算子与球面平均值有关．设 $\chi$ 二阶连续可微，$A_r(q)$ 为它在以 $q$ 为球心、$r$ 为半径的球面上的平均值．对 $\chi$ 在 $q$ 处作泰勒展开，取球面平均后，一次项和二次项中的交叉项由对称性相消，三个方向上位移分量的平方平均值均为 $r^2/3$．因此在三维空间中，$A_r(q)-\chi(q)=r^2\Delta\chi(q)/6+o(r^2)$．

在所有样本的平滑核支集以外，$V=0$，方程化为 $\Delta\chi=0$．此时 $\chi$ 为调和函数，在该区域内任意闭球的球心处，函数值等于球面上的平均值．因而采样缺口内的函数值仍受周围的值约束，等值面可能延伸到缺口内，甚至封闭原有开口．仅凭缺口两侧的样本，不能保证延伸部分与真实曲面一致．

泊松方程还须配合边界条件．规定边界上的函数值可以固定解的加法常数．若求极小时允许边界值自由变化，分部积分所得的边界项要求 $(\nabla\chi-V)\cdot n=0$．当 $V$ 在边界附近为零时，这就是齐次诺伊曼边界条件 $\partial\chi/\partial n=0$．若计算区域连通，满足这一条件的任意两个解相差一个常数．

平滑后的理想指示函数取值在 $[0,1]$ 内，最小二乘解一般没有这一限制．重建时可取样本处函数值的加权平均作为等值，避免预先假定等值为 $0.5$．给解加上常数时，所取的等值也增加同一常数，等值面的位置保持不变．

<details>
<summary>能量的一阶变分与极小条件</summary>

记 $E(\chi)=\int_\Omega\|\nabla\chi-V\|^2\,dq$．设 $\chi^*$ 是满足给定边界值的极小解，$\eta$ 是边界值为零的任意扰动．于是对任意实数 $\varepsilon$，函数 $\chi^*+\varepsilon\eta$ 仍满足原边界条件．定义一元函数

$$
g(\varepsilon)=E(\chi^*+\varepsilon\eta)
$$

由于 $g(\varepsilon)\ge g(0)$，必有 $g'(0)=0$．这个条件对每个允许的扰动方向 $\eta$ 都成立．

例如，设 $f(x,y)=(x-1)^2+(y-2)^2$ 在 $(x^*,y^*)$ 处取最小值．沿方向 $d=(d_1,d_2)$ 取 $g(\varepsilon)=f(x^*+\varepsilon d_1,y^*+\varepsilon d_2)$，则 $g'(0)=2(x^*-1)d_1+2(y^*-2)d_2=0$．分别取 $d=(1,0)$ 和 $d=(0,1)$，得到 $x^*=1$ 和 $y^*=2$．反过来，若两个偏导数都为零，则任意方向的导数都为零．在 $(0,0)$ 处沿 $d=(1,0)$ 取扰动，得到 $g(\varepsilon)=\varepsilon^2-2\varepsilon+5$，故 $g'(0)=-2\ne0$，该点不是极小值点．

对梯度拟合的能量，利用 $\nabla(\chi^*+\varepsilon\eta)=\nabla\chi^*+\varepsilon\nabla\eta$ 展开平方，得到

$$
g(\varepsilon)=
\underbrace{\int_\Omega\|\nabla\chi^*-V\|^2\,dq}_{A}
+2\varepsilon\underbrace{\int_\Omega(\nabla\chi^*-V)\cdot\nabla\eta\,dq}_{B}
+\varepsilon^2\underbrace{\int_\Omega\|\nabla\eta\|^2\,dq}_{C}
$$

因此 $g'(0)=2B$．极小条件 $B=0$ 表明残差与每个允许的扰动梯度都正交．反过来，若对所有 $\eta$ 都有 $B=0$，则 $g(\varepsilon)-g(0)=\varepsilon^2 C\ge0$．所以在这个二次最小化问题中，正交条件也足以保证 $\chi^*$ 使能量取最小值．

等式 $B=0$ 是泊松方程的弱形式．若 $\chi^*$ 与 $V$ 足够光滑，对 $W=\nabla\chi^*-V$ 应用分部积分公式，得到

$$
-\int_\Omega\eta\,(\Delta\chi^*-\nabla\cdot V)\,dq=0
\qquad\text{对所有允许的 }\eta
$$

若连续函数 $\Delta\chi^*-\nabla\cdot V$ 在某个内点为正，它就在该点的一个邻域内为正．取一个支撑在该邻域内、非负且不恒为零的光滑函数 $\eta$，则上式左端严格小于零，产生矛盾．同理可排除负值，故 $\Delta\chi^*=\nabla\cdot V$．光滑性不足时，仍可直接使用弱形式．

这个方程也可由欧拉与拉格朗日方程 $\partial L/\partial\chi-\nabla\cdot\big(\partial L/\partial(\nabla\chi)\big)=0$ 得出．对 $L=\|\nabla\chi-V\|^2$，有 $\partial L/\partial\chi=0$ 和 $\partial L/\partial(\nabla\chi)=2(\nabla\chi-V)$，代入即得同一泊松方程．

</details>

### 连续模型与离散计算

在规则网格上，用有限个基函数的线性组合近似待求函数，记 $\chi$ 的近似解为 $\tilde\chi$．这样，能量只依赖有限个待定系数．

| 连续模型 | 离散计算 | 对应小节 |
| --- | --- | --- |
| 指示函数的平滑近似 | 用节点系数 $x_o$ 表示 $\tilde\chi=\sum_o x_o F_o$ | 基函数与未知数 |
| 平滑核 $F$ 及其尺度 | 采用二次 B 样条时，网格间距为 $w$，各坐标方向的支集宽度为 $3w$ | 基函数与未知数 |
| 由曲面积分估计的向量场 $V$ | 将 $\lvert P_s\rvert N_s$ 按三线性权重分配给邻近节点 | 法线的加权分配 |
| 能量 $\int\lVert\nabla\chi-V\rVert^2$ | 系数的二次函数，$L_{oo'}=\int\nabla F_o\cdot\nabla F_{o'}$，$b_o=\int\nabla F_o\cdot V$ | 矩阵 $L$ 与右端向量 $b$ |
| 泊松方程 $\Delta\chi=\nabla\cdot V$ | 稀疏线性方程组 $Lx=b$ | 矩阵 $L$ 与右端向量 $b$、稀疏线性方程组的求解 |
| 边界条件与解的唯一性 | 狄利克雷条件给定边界值，纯诺伊曼条件下还需固定加法常数才能确定唯一解 | 边界条件 |
| 重建曲面 | 取样本处函数值的加权平均为等值，用 marching cubes 提取等值面 | 等值面的提取 |

## 规则网格上的离散化

计算区域经缩放后为单位立方体，沿每条棱等分为 $2^D$ 段．网格间距为 $w=2^{-D}$，共有 $2^{3D}$ 个立方体单元．八叉树的每个分支都细分到深度 $D$ 时，所得单元恰好组成这样的规则网格．

### 基函数与未知数

每个网格节点 $o$ 对应一个基函数 $F_o$，节点坐标记为 $c_o$．用这些基函数的线性组合近似平滑后的指示函数，记近似解为 $\tilde\chi$．

$$
\tilde\chi(q)=\sum_o x_o F_o(q),\qquad
F_o(q)=F\!\left(\frac{q-c_o}{w}\right)
$$

各基函数由同一个函数 $F$ 经平移和缩放得到．施加边界条件前，待定系数 $x_o$ 的个数等于节点数．系数是否等于节点处的函数值，取决于基函数的选取．

<figure style="max-width:460px">
<svg viewBox="0 0 400 150" role="img" aria-label="一维帽子函数和二次 B 样条的支撑与函数值">
  <line class="ln" x1="30" y1="120" x2="370" y2="120"/>
  <g class="svg-s" text-anchor="middle">
    <text x="40" y="138">−2</text><text x="120" y="138">−1</text><text x="200" y="138">0</text><text x="280" y="138">1</text><text x="360" y="138">2</text>
  </g>
  <polyline points="120,120 200,30 280,120" fill="none" stroke="var(--code)" stroke-width="1.8"/>
  <path d="M80 120 Q120 120 160 75 Q200 30 240 75 Q280 120 320 120" fill="none" stroke="var(--eng)" stroke-width="1.8"/>
  <text class="svg-s" x="211" y="27" style="fill:var(--code)">帽子函数</text>
  <text class="svg-s" x="269" y="72" style="fill:var(--eng)">二次 B 样条</text>
</svg>
<figcaption>横轴以网格间距为单位．帽子函数在 $[-1,1]$ 上分段线性，峰值为 $1$．二次 B 样条在 $[-3/2,3/2]$ 上分段二次，峰值为 $3/4$，一阶导数连续．两者在各自的支集以外都为零．</figcaption>
</figure>

一维帽子函数 $H(t)=\max(0,1-|t|)$ 在原点取值 $1$，在其他整数点取值 $0$．因此用它的整数平移作基函数时，$x_i$ 就是第 $i$ 个节点处的函数值．二次 B 样条在 $0$ 处取值 $3/4$，在 $\pm1$ 处取值 $1/8$．对间距为 $w$ 的一维网格，内部节点处的值为

$$
\tilde\chi(iw)=\tfrac18 x_{i-1}+\tfrac34 x_i+\tfrac18 x_{i+1}
$$

<div class="lanes">
  <div class="lane e"><span class="tag">三维实现</span><p><a href="https://hhoppe.com/poissonrecon.pdf">Kazhdan 等人提出的泊松重建方法</a>采用分段二次的基函数．将区间 $[-1/2,1/2]$ 的指示函数记为 $B$，对三个这样的函数作卷积，得到二次 B 样条 $f=B*B*B$．三维函数取 $F(u)=f(u_x)f(u_y)f(u_z)$，缩放后每个方向的支集宽度均为 $3w$．这种函数也可用作平滑核．若所用的 PoissonRecon 支持选择样条次数，可用 <code>--degree 2</code> 指定二次 B 样条．</p></div>
  <div class="lane c"><span class="tag">二维算例</span><p>二维示例的网格间距为 $h$，节点 $(i,j)$ 的基函数为 $H(q_x/h-i)H(q_y/h-j)$．<code>splat_normals</code> 使用它在样本处的值作为权重．沿网格边，插值函数的斜率等于两端函数值之差除以 $h$，由矩阵 <code>G</code> 计算．<code>map_coordinates</code> 取 <code>order=1</code> 时在单元内作双线性插值，<code>find_contours</code> 则沿单元边作线性插值以确定等值线的交点．</p></div>
</div>

### 法线的加权分配

设样本 $s$ 代表的曲面片面积为 $|P_s|$，该点的单位内法线为 $N_s$．把 $|P_s|N_s$ 分配给样本所在单元的八个顶点．若样本在单元内的相对坐标为 $(f_x,f_y,f_z)$，沿 $x$ 方向的两个权重分别是 $1-f_x$ 和 $f_x$，其余两个方向同理．每个顶点的三线性权重 $\alpha_{o,s}$ 等于三个方向相应权重的乘积．八个权重的总和为

$$
[(1-f_x)+f_x][(1-f_y)+f_y][(1-f_z)+f_z]=1
$$

<figure class="ps-experiment" id="weights">
<div class="ps-caption"><strong>网格单元内的三线性权重</strong><a href="../../../labs/poisson/weights/" target="_blank" rel="noopener">单独打开</a></div>
<iframe class="ps-frame" id="ps-frame-weights" src="../../../labs/poisson/weights/" title="网格单元内的三线性权重" height="570" loading="lazy"></iframe>
<figcaption>拖动橙色样本可在固定高度上移动它，三个滑块分别调节相对坐标．选择一个顶点后，金色箭头表示该顶点分得的向量．蓝色长方体以样本和所选顶点的对角点为两个相对顶点，它的体积占单元体积的比例等于该顶点的权重．</figcaption>
</figure>

例如，样本的相对坐标为 $(5/8,9/16,1/4)$ 时，顶点 $(1,1,0)$ 的权重为

$$
f_x f_y(1-f_z)=\frac58\cdot\frac9{16}\cdot\frac34=\frac{135}{512}.
$$

若保持前两个坐标不变，将样本移到上表面，则 $f_z=1$．下表面四个顶点的权重都为零，上表面四个顶点的权重恰为二维的双线性插值权重．

<figure style="max-width:360px">
<svg viewBox="0 0 320 240" role="img" aria-label="平面网格中样本的内法线与四个顶点的双线性权重">
  <rect x="70" y="40" width="160" height="160" fill="var(--surface)" stroke="var(--line)"/>
  <g stroke="var(--muted)" stroke-dasharray="3 3">
    <line x1="170" y1="110" x2="70" y2="200"/><line x1="170" y1="110" x2="230" y2="200"/>
    <line x1="170" y1="110" x2="70" y2="40"/><line x1="170" y1="110" x2="230" y2="40"/>
  </g>
  <circle cx="70" cy="200" r="5" fill="var(--math)"/><circle cx="230" cy="200" r="5" fill="var(--math)"/>
  <circle cx="70" cy="40" r="5" fill="var(--math)"/><circle cx="230" cy="40" r="5" fill="var(--math)"/>
  <circle cx="170" cy="110" r="4" fill="var(--eng)"/>
  <line x1="170" y1="110" x2="146" y2="92" stroke="var(--eng)" stroke-width="1.8" marker-end="url(#ar)"/>
  <text class="svg-m" x="178" y="124">s</text>
  <text class="svg-s" x="66" y="230" text-anchor="middle">(1−f<tspan baseline-shift="sub" font-size="9">x</tspan>)(1−f<tspan baseline-shift="sub" font-size="9">y</tspan>) = 21/128</text>
  <text class="svg-s" x="236" y="230" text-anchor="middle">f<tspan baseline-shift="sub" font-size="9">x</tspan>(1−f<tspan baseline-shift="sub" font-size="9">y</tspan>) = 35/128</text>
  <text class="svg-s" x="66" y="22" text-anchor="middle">(1−f<tspan baseline-shift="sub" font-size="9">x</tspan>)f<tspan baseline-shift="sub" font-size="9">y</tspan> = 27/128</text>
  <text class="svg-s" x="236" y="22" text-anchor="middle">f<tspan baseline-shift="sub" font-size="9">x</tspan> f<tspan baseline-shift="sub" font-size="9">y</tspan> = 45/128</text>
  <line x1="70" y1="212" x2="170" y2="212" stroke="var(--muted)"/><text class="svg-s" x="120" y="206" text-anchor="middle">f<tspan baseline-shift="sub" font-size="9">x</tspan></text>
  <line x1="242" y1="200" x2="242" y2="110" stroke="var(--muted)"/><text class="svg-s" x="255" y="158">f<tspan baseline-shift="sub" font-size="9">y</tspan></text>
</svg>
<figcaption>样本 $s$ 在单元内的相对坐标为 $f_x=5/8$、$f_y=9/16$，箭头表示内法线的方向．左下、右下、左上和右上四个顶点的权重依次为 $21/128$、$35/128$、$27/128$ 和 $45/128$，总和为 $1$．</figcaption>
</figure>

在三维空间中，若 $F$ 的积分为 $1$，则尺度为 $w$ 的归一化平滑核是 $F_w(q)=w^{-3}F(q/w)$．用八个顶点处的平滑核插值，近似以样本为中心的平滑核，

$$
F_w(q-s)\approx\frac{1}{w^3}\sum_o\alpha_{o,s}F_o(q)
$$

把这个近似式代入向量场的样本求和公式，将同一节点的各项合并，得到

$$
V_w(q)=\sum_o V_o F_o(q),\qquad
V_o=\frac{1}{w^3}\sum_s\alpha_{o,s}|P_s|N_s
$$

对每个样本，所在单元以外各节点的权重均为零．三线性权重等于三个一维帽子函数值的乘积．选用二次 B 样条时，$\alpha_{o,s}$ 和 $F_o(s)$ 一般不同．前者用于分配样本的内法线，后者是二次样条基函数在样本处的值．

同一块曲面上的采样点数增加一倍，平均每个样本代表的面积就减半．对于非均匀采样，可以用局部采样密度的倒数估计面积权重．取固定尺度的平滑核 $K$，令

$$
W(s)=\sum_{s'}K(s-s'),\qquad |P_s|\propto\frac{1}{W(s)}
$$

在网格上近似计算 $W$ 时，每个样本分配给节点 $o$ 的量为 $\alpha_{o,s}$．将各节点的累加值作为系数，用基函数重建标量场，再在样本处求值．采样较密的区域内，$W(s)$ 较大，因而每个样本的面积权重较小．

<div class="lanes">
  <div class="lane c"><span class="tag">二维算例</span><p>二维示例中，半径为 $r$ 的圆按等角度分成 $n$ 段，程序以每段弧长 <code>area = 2 * np.pi * r / n</code> 作为样本权重．每个顶点分得的向量为双线性权重乘以 <code>area / h**2</code> 和单位内法线．若要估计采样密度，可以在同一循环中只累加双线性权重，得到数组 <code>W</code>，再用 <code>map_coordinates(W, (P / h).T, order=1)</code> 求出样本处的密度估计值．取倒数得到相对权重，若已知曲线总长，还可据此归一化．</p></div>
</div>

### 矩阵 L 与右端向量 b

在计算区域 $\Omega$ 内，用 $V_w$ 近似向量场 $V$．将 $\tilde\chi=\sum_o x_oF_o$ 代入能量，得到系数向量 $x$ 的二次函数

$$
E(x)=\int_\Omega\left\|\sum_o x_o\nabla F_o-V_w\right\|^2dq
=x^\top Lx-2b^\top x+C
$$

展开平方时，$x_o$ 与积分变量 $q$ 无关，可以提到积分号外．各项系数为

$$
L_{oo'}=\int_\Omega\nabla F_o\cdot\nabla F_{o'}\,dq,\qquad
b_o=\int_\Omega\nabla F_o\cdot V_w\,dq,\qquad
C=\int_\Omega\|V_w\|^2\,dq
$$

例如，只有两个基函数时，$L_{12}=L_{21}$，两个交叉项合并后给出

$$
E(x_1,x_2)=L_{11}x_1^2+2L_{12}x_1x_2+L_{22}x_2^2-2b_1x_1-2b_2x_2+C
$$

对 $x_1$ 求偏导并令其为零，得到 $L_{11}x_1+L_{12}x_2=b_1$．对 $x_2$ 求偏导得到第二行方程．一般地，$n$ 个自由系数对应 $n$ 个方程，

$$
\frac12\frac{\partial E}{\partial x_o}=\sum_{o'}L_{oo'}x_{o'}-b_o=0,\qquad Lx=b
$$

任取向量 $z$，有 $z^\top Lz=\int_\Omega\|\sum_o z_o\nabla F_o\|^2\,dq\ge 0$．因此 $L$ 对称半正定．若 $Lx=b$，则 $E(x+z)-E(x)=z^\top Lz\ge 0$，所以 $x$ 确实使能量最小．

> 由泊松方程也能得到同一组方程．将 $\Delta\chi=\nabla\cdot V_w$ 的两边乘以测试函数 $F_o$，在 $\Omega$ 上积分并作分部积分．当 $F_o$ 在边界上为零，或 $(\nabla\chi-V_w)\cdot n=0$ 时，边界项消失．在所得弱形式中用 $\tilde\chi$ 近似 $\chi$，依次取每个自由系数对应的基函数作测试函数，就得到上述方程组．这种离散方法称为伽辽金法．

#### 基函数的重叠与矩阵的稀疏性

若两个基函数的支集仅在边界上相接或完全分离，则梯度的内积几乎处处为零，$L_{oo'}=0$．对支集完全位于计算区域内的基函数，令 $u=(q-c_o)/w$，以网格间距为单位记两节点的相对位置为 $d=(c_{o'}-c_o)/w$．变量代换给出

$$
L_{oo'}=w\int_{\mathbb R^3}\nabla F(u)\cdot\nabla F(u-d)\,du
$$

由于 $dq=w^3\,du$，而每次对 $q$ 求导又产生一个因子 $1/w$，总的尺度因子为 $w^3/w^2=w$．在同一层规则网格上，$d$ 是整数向量．二次 B 样条的支集宽度为 $3w$，只有 $|d_x|,|d_y|,|d_z|\le 2$ 时才可能有非零积分．因此每行至多涉及 $5^3=125$ 个位置，包括中心节点．这些积分可以预先计算，组装矩阵时再按 $d$ 查表．边界附近的积分还需考虑支撑的截断和边界条件．

三维基函数是三个一维函数的乘积．以 $x$ 方向的导数为例，

$$
\int_{\mathbb R^3}\partial_x F(u)\,\partial_x F(u-d)\,du
=\underbrace{\int_{\mathbb R} f'(t)f'(t-d_x)\,dt}_{c(d_x)}
\underbrace{\int_{\mathbb R} f(t)f(t-d_y)\,dt}_{a(d_y)}\,a(d_z)
$$

三个方向的积分相加得到

$$
L_{oo'}=w\big[c(d_x)a(d_y)a(d_z)+a(d_x)c(d_y)a(d_z)+a(d_x)a(d_y)c(d_z)\big]
$$

右端向量也可按相对位置计算．代入 $V_w$ 的展开式，得到

$$
b_o=\sum_{o'}V_{o'}\cdot I_{oo'},\qquad
I_{oo'}=\int_\Omega(\nabla F_o)F_{o'}\,dq
$$

记 $r(k)=\int_{\mathbb R}f'(t)f(t-k)\,dt$．在区域内部，向量 $I_{oo'}$ 的 $x$ 分量为 $w^2 r(d_x)a(d_y)a(d_z)$．被积函数中只有一个梯度，尺度因子为 $w^2$．另外两个分量由坐标轮换得到．把至多 $125$ 个相对位置对应的向量存入另一张表，即可逐项计算与 $V_{o'}$ 的内积并求和．

<details>
<summary>二次 B 样条的一维积分表</summary>

二次 B 样条的表达式为

$$
f(t)=\begin{cases}
3/4-t^2,& |t|\le 1/2,\\
(3/2-|t|)^2/2,&1/2<|t|\le 3/2,\\
0,&|t|>3/2
\end{cases}
$$

把 $f(t)$ 和 $f(t-k)$ 的分段点合并，在每段上积分即可．例如，$k=2$ 时，支集仅在 $[1/2,3/2]$ 上重叠．令 $z=t-1/2$，得到

$$
a(2)=\tfrac14\int_0^1(1-z)^2 z^2\,dz=\tfrac1{120},\qquad
c(2)=-\int_0^1(1-z)z\,dz=-\tfrac16
$$

同样计算其余各项，得到下表．其中 $a,c$ 是偶函数，$r$ 是奇函数．

| 相对位置 $k$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $a(k)$ | $1/120$ | $13/60$ | $11/20$ | $13/60$ | $1/120$ |
| $c(k)$ | $-1/6$ | $-1/3$ | $1$ | $-1/3$ | $-1/6$ |
| $r(k)$ | $1/24$ | $5/12$ | $0$ | $-5/12$ | $-1/24$ |

</details>

#### 二维示例中的差分矩阵

二维程序直接在网格边上计算梯度，并在各条边上累加误差平方．将水平边定向为从左到右，竖直边定向为从下到上．矩阵 $G$ 的每一行对应一条边，起点和终点所在列的系数分别为 $-1/h$ 和 $1/h$．对每条边，将两个端点的向量分别投影到边的正方向上，取所得分量的平均值，记为 $v_e$．记 $x$ 为所有节点处的函数值组成的列向量，所得离散能量为 $\|Gx-v\|^2$．

<figure style="max-width:300px">
<svg viewBox="0 0 260 260" role="img" aria-label="二维差分矩阵的五点模板，中心系数为四，四个相邻节点的系数均为负一">
  <g stroke="var(--line)"><line x1="50" y1="130" x2="210" y2="130"/><line x1="130" y1="50" x2="130" y2="210"/></g>
  <g fill="var(--surface)" stroke="var(--line)"><circle cx="50" cy="50" r="16"/><circle cx="210" cy="50" r="16"/><circle cx="50" cy="210" r="16"/><circle cx="210" cy="210" r="16"/></g>
  <g fill="var(--math-soft)" stroke="var(--math)"><circle cx="50" cy="130" r="18"/><circle cx="210" cy="130" r="18"/><circle cx="130" cy="50" r="18"/><circle cx="130" cy="210" r="18"/></g>
  <circle cx="130" cy="130" r="20" fill="var(--math)"/>
  <g class="svg-m" text-anchor="middle" dominant-baseline="central">
    <text x="130" y="130" fill="var(--bg)">4</text>
    <text x="50" y="130">−1</text><text x="210" y="130">−1</text><text x="130" y="50">−1</text><text x="130" y="210">−1</text>
    <text x="50" y="50" fill="var(--muted)">0</text><text x="210" y="50" fill="var(--muted)">0</text><text x="50" y="210" fill="var(--muted)">0</text><text x="210" y="210" fill="var(--muted)">0</text>
  </g>
  <text class="svg-s" x="130" y="248" text-anchor="middle">h²L 在内部节点的五点模板</text>
</svg>
<figcaption>中心节点与四条边相接，对应的对角元为 $4/h^2$，其中每条边贡献 $1/h^2$．中心节点与相邻节点共用一条边，对应元素为 $-1/h^2$．示例程序在网格中心输出的五个非零系数乘以 $h^2$ 后为 <code>[-1, -1, 4, -1, -1]</code>．一维网格的相应系数为 $(-1,2,-1)$．</figcaption>
</figure>

<div class="lanes">
  <div class="lane c"><span class="tag">二维算例</span><p><code>gradient_operator</code> 构造矩阵 <code>G</code>．固定边界值为零后，<code>Gf</code> 只保留自由节点对应的列．程序用 <code>L = Gf.T @ Gf</code> 和 <code>b = Gf.T @ v</code> 组成方程组．由于 $(G^\top G)_{oo'}=\sum_eG_{eo}G_{eo'}$，两个不同节点只有在共用一条边时才对应非零元素．图中的五点模板由网格边上的差分得到．上文的样条方法则直接计算基函数梯度在整个区域上的内积．</p></div>
</div>

在内部节点 $(i,j)$ 处，四条相邻边上的有向分量分别记为 $v_{\text{左}},v_{\text{右}},v_{\text{下}},v_{\text{上}}$．右端向量在该节点处的分量为

$$
(G^\top v)_{ij}=\frac{v_{\text{左}}-v_{\text{右}}}{h}
+\frac{v_{\text{下}}-v_{\text{上}}}{h}
$$

这正是离散散度的相反数．相应地，$G^\top G$ 表示负拉普拉斯算子，方程组离散的是 $-\Delta\tilde\chi=-\nabla\cdot V$．

### 边界条件

计算区域通常比点云的包围立方体略大，使样本与计算区域的边界之间留有一定距离．[PoissonRecon 的参数说明](https://github.com/mkazhdan/PoissonRecon)中，`--scale` 表示计算立方体的边长与样本包围立方体边长之比．例如，取 `--scale 1.1` 时，边长增大 $10\%$．`--bType` 用于指定边界条件．

<figure style="max-width:560px">
<svg viewBox="0 0 520 220" role="img" aria-label="齐次狄利克雷边界条件下的内部等值线与齐次诺伊曼边界条件下可与边界相交的等值线">
  <rect x="10" y="20" width="220" height="180" fill="var(--surface)" stroke="var(--line)"/>
  <path d="M60 120 A60 45 0 0 0 180 120" fill="var(--math-soft)" stroke="var(--math)" stroke-width="1.6"/>
  <path d="M60 120 A60 45 0 0 1 180 120" fill="var(--math-soft)" stroke="var(--math)" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text class="svg-s" x="120" y="40" text-anchor="middle">狄利克雷条件　χ̃ = 0</text>
  <text class="svg-s" x="120" y="190" text-anchor="middle">非零等值线位于区域内部</text>
  <rect x="290" y="20" width="220" height="180" fill="var(--surface)" stroke="var(--line)"/>
  <path d="M290 115 C310 115 320 100 340 90 Q400 60 460 90 C480 100 490 115 510 115 L510 200 L290 200 Z" fill="var(--math-soft)" stroke="none"/>
  <path d="M340 90 Q400 60 460 90" fill="none" stroke="var(--math)" stroke-width="1.6"/>
  <path d="M290 115 C310 115 320 100 340 90" fill="none" stroke="var(--math)" stroke-width="1.4" stroke-dasharray="4 3"/>
  <path d="M460 90 C480 100 490 115 510 115" fill="none" stroke="var(--math)" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text class="svg-s" x="400" y="40" text-anchor="middle">诺伊曼条件　∂χ̃/∂n = 0</text>
  <text class="svg-s" x="400" y="190" text-anchor="middle">等值线可与边界相交</text>
</svg>
<figcaption>实线表示附近有采样点的部分，虚线表示缺少样本处的延拓．右图中，等值线在交点处垂直于计算区域的边界．</figcaption>
</figure>

- **狄利克雷边界条件**（Dirichlet）规定边界上的函数值．若规定 $\tilde\chi$ 在边界上取零，则非零等值面与边界没有交点．在有界区域内，若近似解连续可微，且该等值面非空、其上梯度处处非零，它就是位于区域内部的闭合曲面．
- **诺伊曼边界条件**（Neumann）规定边界上的法向导数．若边界值可以自由变化，梯度误差能量的自然边界条件为 $(\nabla\tilde\chi-V_w)\cdot n=0$，其中 $n$ 是计算区域的单位外法线．当向量场在边界附近为零时，就得到齐次条件 $\partial\tilde\chi/\partial n=0$．此时等值面可以与计算区域的边界相交．

在连通网格上，若保留全部节点，$G\mathbf 1=0$．反过来，若 $Gx=0$，则每条边两端的值相等，故所有节点的值都相等．因此 $L=G^\top G$ 的零空间恰好由常数向量组成．右端向量满足

$$
\mathbf 1^\top b=\mathbf 1^\top G^\top v=(G\mathbf 1)^\top v=0
$$

这保证了方程组有解．为确定唯一的解，可以固定一个节点的值，也可以在与常数向量正交的子空间中用共轭梯度法求解．若等值取样本处函数值的平均数，给解加上常数 $C$，等值也随之增加 $C$，等值面保持不变．

<div class="lanes">
  <div class="lane c"><span class="tag">二维算例</span><p>二维程序用 <code>interior</code> 标记内部节点，再用 <code>Gf = G[:, free]</code> 选出相应的列．这相当于将边界节点固定为零，因为帽子基函数的系数就是节点处的函数值．若改用自然边界条件，可保留所有列，令 <code>L = G.T @ G</code>、<code>b = G.T @ v</code>．例如，将第一个节点的值固定为零后，可对约化后的正定系统调用 <code>spla.cg(L[1:, 1:], b[1:])</code>，再把该节点的值补回解向量．</p></div>
</div>

### 稀疏线性方程组的求解

二维算例采用齐次狄利克雷边界条件．用 $G_f$ 表示矩阵 $G$ 中对应于内部节点的各列组成的矩阵．消去边界节点后，$z^\top Lz=\|G_fz\|^2$．若此式为零，将 $z$ 在边界节点处补零，所得向量在每条边两端的分量都相等．由于网格连通，所有节点的值都等于边界值零．故 $z=0$，消去边界节点后的矩阵正定．

三维重建的未知数可达数百万个．在细网格上作 Gauss-Seidel 迭代，误差中的高频分量通常衰减较快，低频分量衰减较慢．低频分量随位置变化缓慢，在节点较少的粗网格上也能近似表示．

<div class="lanes">
  <div class="lane e"><span class="tag">三维实现</span><p>Kazhdan 与 Hoppe 在 2013 年提出的算法采用逐层加密的多重网格法（cascadic multigrid）．先在粗网格上求近似解，再通过插值求出细网格上的初值，记为 $x_0$．将 $x=x_0+\delta$ 代入细网格方程 $Lx=b$，得 $L\delta=b-Lx_0$．右端是近似解的残差．在每一层用共轭梯度法近似求出修正量 $\delta$，将修正后的解插值到下一层．</p></div>
  <div class="lane c"><span class="tag">二维算例</span><p>二维网格每边有 $65$ 个节点，除去边界后有 $63^2=3969$ 个未知数．<code>spla.spsolve(L, b)</code> 用稀疏 LU 分解直接求解这个方程组．</p></div>
</div>

### 等值面的提取

离散解 $\tilde\chi$ 的值可能超出区间 $[0,1]$，各样本点处的函数值也可能偏离 $0.5$．设样本点集为 $\mathcal P$，各点的权重 $w_p$ 为正．用同一个数 $c$ 近似所有样本点处的函数值，使加权平方误差最小，得

$$
c=\underset{t\in\mathbb R}{\arg\min}\sum_{p\in\mathcal P}w_p\bigl(\tilde\chi(p)-t\bigr)^2
=\frac{\sum_{p\in\mathcal P}w_p\tilde\chi(p)}{\sum_{p\in\mathcal P}w_p}.
$$

取 $\{q\mid\tilde\chi(q)=c\}$ 作为重建曲面．权重相等时，$c$ 就是样本点处函数值的算术平均．

[移动立方体法（marching cubes）](https://examples.vtk.org/site/VTKBook/06Chapter6/)用三角形近似每个立方体内的等值面．设各顶点的函数值均不等于 $c$．函数值大于 $c$ 的顶点在内部，小于 $c$ 的顶点在外部．八个顶点共有 $2^8=256$ 种组合，按立方体的旋转和内外互换归为 $15$ 类，其中一类不产生三角形．

若一条棱的两个端点 $a,b$ 分属内外两类，记 $\chi_a=\tilde\chi(a)$，$\chi_b=\tilde\chi(b)$．沿棱作线性插值，由 $(1-t)\chi_a+t\chi_b=c$ 求得交点

$$
q=(1-t)a+tb,\qquad t=\frac{c-\chi_a}{\chi_b-\chi_a}.
$$

根据顶点的分类查表，即可确定哪些棱上有交点，并将交点连接成三角形．共用一条棱的立方体算出的交点相同．若公共面的四条边上都有交点，两个立方体还须采用同一种连接方式．下图给出了正方形内等值线的几种情形．

<figure>
<svg viewBox="0 0 760 180" role="img" aria-label="正方形内的等值线及对角顶点同侧时的两种连接方式">
  <g>
    <rect x="40" y="40" width="100" height="100" fill="var(--surface)" stroke="var(--line)"/>
    <circle cx="40" cy="140" r="6" fill="var(--math)"/><circle cx="140" cy="140" r="6" fill="var(--surface)" stroke="var(--muted)"/>
    <circle cx="40" cy="40" r="6" fill="var(--surface)" stroke="var(--muted)"/><circle cx="140" cy="40" r="6" fill="var(--surface)" stroke="var(--muted)"/>
    <line x1="40" y1="100" x2="80" y2="140" stroke="var(--eng)" stroke-width="2"/>
    <text class="svg-s" x="90" y="168" text-anchor="middle">一个顶点在内部</text>
  </g>
  <g>
    <rect x="220" y="40" width="100" height="100" fill="var(--surface)" stroke="var(--line)"/>
    <circle cx="220" cy="140" r="6" fill="var(--math)"/><circle cx="320" cy="140" r="6" fill="var(--math)"/>
    <circle cx="220" cy="40" r="6" fill="var(--surface)" stroke="var(--muted)"/><circle cx="320" cy="40" r="6" fill="var(--surface)" stroke="var(--muted)"/>
    <line x1="220" y1="85" x2="320" y2="95" stroke="var(--eng)" stroke-width="2"/>
    <text class="svg-s" x="270" y="168" text-anchor="middle">两个相邻顶点在内部</text>
  </g>
  <g>
    <rect x="400" y="40" width="100" height="100" fill="var(--surface)" stroke="var(--line)"/>
    <circle cx="400" cy="140" r="6" fill="var(--math)"/><circle cx="500" cy="140" r="6" fill="var(--math)"/>
    <circle cx="400" cy="40" r="6" fill="var(--math)"/><circle cx="500" cy="40" r="6" fill="var(--surface)" stroke="var(--muted)"/>
    <line x1="455" y1="40" x2="500" y2="90" stroke="var(--eng)" stroke-width="2"/>
    <text class="svg-s" x="450" y="168" text-anchor="middle">三个顶点在内部</text>
  </g>
  <g>
    <rect x="580" y="40" width="100" height="100" fill="var(--surface)" stroke="var(--line)"/>
    <circle cx="580" cy="140" r="6" fill="var(--math)"/><circle cx="680" cy="40" r="6" fill="var(--math)"/>
    <circle cx="580" cy="40" r="6" fill="var(--surface)" stroke="var(--muted)"/><circle cx="680" cy="140" r="6" fill="var(--surface)" stroke="var(--muted)"/>
    <line x1="580" y1="90" x2="630" y2="140" stroke="var(--eng)" stroke-width="2"/>
    <line x1="630" y1="40" x2="680" y2="90" stroke="var(--eng)" stroke-width="2"/>
    <line x1="580" y1="90" x2="630" y2="40" stroke="var(--eng)" stroke-width="1.2" stroke-dasharray="3 3"/>
    <line x1="630" y1="140" x2="680" y2="90" stroke="var(--eng)" stroke-width="1.2" stroke-dasharray="3 3"/>
    <text class="svg-s" x="630" y="168" text-anchor="middle">两个对角顶点在内部</text>
  </g>
  <text class="svg-s" x="20" y="22">实心点表示 χ̃ &gt; c 的顶点，空心点表示 χ̃ &lt; c 的顶点．</text>
</svg>
<figcaption>二维的移动正方形法（marching squares）将四个顶点分为内外两类，共有 $2^4=16$ 种组合．最右图中，实线和虚线表示两种可选的连接方式．按实线连接，两个空心点所在的区域相通．按虚线连接，两个实心点所在的区域相通．</figcaption>
</figure>

<figure class="ps-experiment" id="cube">
<div class="ps-caption"><strong>立方体内的等值面</strong><a href="../../../labs/poisson/cube/" target="_blank" rel="noopener">单独打开</a></div>
<iframe class="ps-frame" id="ps-frame-cube" src="../../../labs/poisson/cube/" title="立方体内的等值面" height="505" loading="lazy"></iframe>
<figcaption>棱 AB 两端的函数值为 0.15 和 0.85．等值为 0.50 时，交点位于棱的中点．改变等值，图中同时显示交点的位置和三角形的连接方式．</figcaption>
</figure>

保持 $c=0.50$．在初始配置中，等值面与六条棱相交，六个交点围成的多边形分成四个三角形．改为仅在一条体对角线的两端取高值，交点数仍为六个，等值面在这两个顶点附近各有一个三角形．因此，仅凭交点个数无法确定等值面的连接方式．

<div class="lanes">
  <div class="lane e"><span class="tag">三维实现</span><p>在八叉树中，粗网格的一条棱可能对应细网格的两条或多条棱．粗网格只用两端的函数值插值，细网格还用到中间节点的函数值，所得交点可能不同．为避免网格出现裂缝，粗细单元须共用交界处的交点及线段．</p></div>
  <div class="lane c"><span class="tag">二维算例</span><p><code>map_coordinates(chi, (P / h).T, order=1).mean()</code> 先用双线性插值求出各样本点处的函数值，再取算术平均．无噪声的圆形算例中，所得等值约为 $0.49$．<a href="https://scikit-image.org/docs/stable/api/skimage.measure.html#skimage.measure.find_contours"><code>measure.find_contours(chi, iso)</code></a> 按图中的实线规则处理对角情形．返回的坐标以网格间距为单位，乘以 <code>h</code> 即得原坐标系中的位置．</p></div>
</div>

## 样本点约束与屏蔽泊松方程

给定 $\tilde\chi$ 后，改变等值 $c$ 并不改变样本点处的函数值．例如，两个样本点处的值分别为 $0.4$ 和 $0.6$ 时，取等权平均值 $0.5$，两点都不在这张等值面上．

屏蔽泊松重建在拟合梯度的同时，要求各样本点处的函数值尽量接近同一个目标值．[Kazhdan 与 Hoppe 的论文](https://hhoppe.com/screenedpoisson.pdf#page=3)将曲面上的目标值取为 $0$．设 $A$ 为根据采样密度估计的曲面面积，令 $\lambda_p=A w_p/\sum_{s\in\mathcal P}w_s$．权重之和为 $A$，等权时每点的权重为 $A/|\mathcal P|$．加入样本点约束后的能量为

$$
E(\chi)=\int_\Omega\|\nabla\chi-V\|^2\,dq
+\alpha\sum_{p\in\mathcal P}\lambda_p\chi(p)^2,\qquad \alpha\ge 0.
$$

用 $V_w$ 近似 $V$，在基函数张成的空间中求极小解 $\tilde\chi$．设 $\eta$ 是这个空间中任意允许的扰动．规定边界值时，$\eta$ 在边界上取零．令 $E(\tilde\chi+\varepsilon\eta)$ 中 $\varepsilon$ 的一次项系数为零，得

$$
\int_\Omega \nabla\eta\cdot\nabla\tilde\chi\,dq
+\alpha\sum_{p\in\mathcal P}\lambda_p\eta(p)\tilde\chi(p)
=\int_\Omega\nabla\eta\cdot V_w\,dq.
$$

记 $\langle\widetilde Iu,\eta\rangle=\sum_p\lambda_p u(p)\eta(p)$，则上式是屏蔽泊松方程 $(\Delta-\alpha\widetilde I)\tilde\chi=\nabla\cdot V_w$ 的离散弱形式．新增的零阶项只涉及样本点处的函数值．有限的 $\alpha$ 允许这些值偏离目标值．

定义取值矩阵 $W$，第 $p$ 行第 $o$ 列的元素为 $W_{po}=F_o(p)$．于是 $(Wx)_p=\tilde\chi(p)$．样本点约束对能量的贡献为 $\alpha x^\top P x$，其中

$$
P=W^\top\operatorname{diag}(\lambda_p)W,\qquad
P_{oo'}=\sum_{p\in\mathcal P}\lambda_p F_o(p)F_{o'}(p).
$$

若没有样本点使 $F_o$ 和 $F_{o'}$ 同时非零，则 $P_{oo'}=0$．对系数向量 $x$ 求导，原方程组变为 $(L+\alpha P)x=b$．

<div class="lanes">
  <div class="lane e"><span class="tag">三维实现</span><p>加入样本点约束后，仍可逐层求解稀疏方程组．将物体和平滑核沿三个坐标方向都缩小一半，梯度和向量场的大小均增至原来的两倍，体积缩为原来的 $1/8$．因此梯度误差的平方积分缩为原来的 $1/2$，样本点所代表的总面积缩为原来的 $1/4$．为保持两项的相对权重，2013 年的算法在网格每加深一层时将约束系数加倍．<a href="https://github.com/mkazhdan/PoissonRecon">PoissonRecon</a> 的 <code>--pointWeight</code> 控制样本点约束的权重，取 $0$ 即去掉这一项．2013 年论文中的实验取 $\alpha=4$．</p></div>
  <div class="lane c"><span class="tag">二维算例</span><p>二维算例只拟合梯度．若将样本点的目标值取为 $0.5$，可在原能量上加一项 $\beta\|Wx-0.5\mathbf 1\|^2$，其中 $\beta$ 已包含各点相同的权重．<code>W</code> 的列只对应内部节点，<code>ones</code> 为长度等于样本数的全一向量．展开平方后，矩阵为 <code>L2 = L + beta * (W.T @ W)</code>，右端为 <code>b2 = b + 0.5 * beta * (W.T @ ones)</code>．</p></div>
</div>

## 八叉树上的多层离散

将单位立方体沿三个坐标方向各二等分，得到八个子立方体．只对需要提高分辨率的区域继续细分，便得到一棵八叉树．根节点的深度为 $0$．深度为 $d$ 的节点 $o$ 对应边长 $w_o=2^{-d}$、中心为 $c_o$ 的立方体，其基函数为

$$
F_o(q)=F\!\left(\frac{q-c_o}{w_o}\right).
$$

平滑后的指示函数在曲面附近变化较快，需要较细的网格．远离曲面时，函数近似常数，可用较粗的网格表示．在最大深度 $D$ 的限制下，局部采样密度决定了各处的细分程度．

- **法线的加权分配**．在选定的深度上，相邻的八个节点中心围成一个立方体．若样本点 $s$ 位于其中，就将它的单位内法线 $N_s$ 乘以面积 $|P_s|$，按三线性插值权重分配给这八个节点．采样稀疏处可选用较粗的一层，使平滑核覆盖较大的区域．
- **矩阵的组装**．若两个基函数的支集相交部分的体积为零，则 $L_{oo'}=0$．利用八叉树可查找支集重叠的节点对，包括深度不同的节点对．对远离边界的基函数，内积由两个节点的尺度和相对位置决定，可以预先计算并制表．
- **逐层求解**．按深度由浅到深排列基函数．每一层的右端都要扣除已有粗层解的贡献，再求这一层的修正量．
- **等值面的提取**．在叶节点对应的立方体内生成三角形．相邻叶节点深度不同时，在公共面上统一确定等值线段．

若 $D=10$，均匀细分单位立方体需要 $2^{30}$ 个小立方体．若一张光滑曲面的面积约为 $1$，每个面片的面积约为 $(2^{-10})^2$，则面片数约为 $1/(2^{-10})^2=2^{20}$．八叉树只在曲面附近保留细网格．未知数的实际数目还取决于采样密度、各层保留的节点和基函数的支撑范围．

## 圆周的二维重建

在单位正方形内取圆心 $(0.5,0.5)$、半径 $0.3$ 的圆，沿圆周等间距取 $120$ 个样本．网格每边有 $65$ 个节点，间距为 $h=1/64$，边界上的函数值取零．

<figure>
<a href="poisson2d.jpeg" aria-label="放大查看三组圆周重建结果"><img class="fig-img" src="poisson2d.jpeg" alt="圆周的三组重建结果，依次为均匀采样、位置与法线有噪声、缺失一段圆弧"></a>
<figcaption>蓝色越深，函数值越大．黑色箭头表示输入的内法线，红线表示重建曲线．三幅图中的等值 c 均由各自的样本计算得出．</figcaption>
</figure>

左图的等值约为 $0.4933$．计算等值线各顶点到圆心的距离，所得平均值为 $0.3000$，标准差为 $0.0002$．中图在两个坐标上分别加入标准差为 $0.008$ 的高斯噪声，并将法线旋转一个随机角度，角度的标准差为 $0.35$ 弧度．重建曲线在圆周两侧略有起伏．

右图删去了极角在 $0^\circ$ 至 $110^\circ$ 之间的样本，保留了 $83$ 个点．等值线仍然闭合，缺口处的曲线向圆心偏移，最近的顶点距圆心约 $0.219$．这个距离与原半径相差约 $0.081$．

### 离散方程与程序变量

| 计算步骤 | 二维算例 | 程序变量或函数 |
| --- | --- | --- |
| 采样 | 每个样本代表的弧长为 $2\pi r/n$ | `make_samples`，`area` |
| 构造向量场 | 按双线性插值权重将法线分配给四个顶点 | `splat_normals`，`V` |
| 计算差商 | 每行对应一条网格边，两个系数为 $-1/h$ 和 $1/h$ | `gradient_operator`，`G` |
| 处理边界 | 仅保留内部节点对应的列 | `Gf = G[:, free]` |
| 形成正规方程 | $L=G_f^\top G_f$，$b=G_f^\top v$ | `L`，`b` |
| 求解方程组 | 求出内部节点的函数值，边界值取零 | `spla.spsolve`，`chi` |
| 提取等值线 | 以样本处函数值的算术平均数为等值 | `map_coordinates`，`measure.find_contours` |

### Python 程序

程序使用 NumPy、SciPy、scikit-image 和 Matplotlib．运行后，三组重建结果保存在当前目录的 `poisson2d.jpeg` 中．

```python
"""在单位正方形内用有限差分法重建一条平面曲线．

将样本的单位内法线按弧长加权，分配给相邻的网格节点．
用网格边上的差商近似梯度，求解梯度拟合问题的正规方程．
取样本处函数值的算术平均数为等值，用移动正方形法提取曲线．
"""
import numpy as np
import scipy.sparse as sp
import scipy.sparse.linalg as spla
from scipy.ndimage import map_coordinates
from skimage import measure
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager
for _f in ["Noto Sans CJK SC", "Noto Sans CJK TC", "PingFang SC", "Lantinghei SC", "Microsoft YaHei", "SimHei"]:
    if any(_f == x.name for x in font_manager.fontManager.ttflist):
        plt.rcParams["font.family"] = _f; break


# 在圆周上等角度采样，法线指向圆心．
def make_samples(n=120, r=0.3, c=(0.5, 0.5), pos_noise=0.0, nrm_noise=0.0, missing_deg=0.0):
    t = np.linspace(0, 2 * np.pi, n, endpoint=False)
    if missing_deg > 0:
        t = t[t > np.deg2rad(missing_deg)]
    P = np.stack([c[0] + r * np.cos(t), c[1] + r * np.sin(t)], 1)
    N = -np.stack([np.cos(t), np.sin(t)], 1)        # 指示函数在圆内取 1，内法线指向圆心．
    rng = np.random.default_rng(0)
    P = P + pos_noise * rng.standard_normal(P.shape)
    ang = nrm_noise * rng.standard_normal(len(t))
    N = np.stack([N[:, 0] * np.cos(ang) - N[:, 1] * np.sin(ang),
                  N[:, 0] * np.sin(ang) + N[:, 1] * np.cos(ang)], 1)
    area = 2 * np.pi * r / n                        # 采样间隔所对应的弧长
    return P, N, area


# 两个坐标方向都用帽子函数，支集宽度均为 2h．
def splat_normals(P, N, area, M, h):
    V = np.zeros((M, M, 2))                          # 每个节点对应一个二维向量．
    for p, nrm in zip(P, N):
        gx, gy = p / h
        i, j = int(gx), int(gy)
        fx, fy = gx - i, gy - j
        for di, wx in ((0, 1 - fx), (1, fx)):        # 双线性插值的权重为 wx 与 wy 的乘积．
            for dj, wy in ((0, 1 - fy), (1, fy)):
                V[i + di, j + dj] += wx * wy * area / h**2 * nrm
    return V


# 矩阵 G 的每一行表示沿一条有向边的差商．
def gradient_operator(M, h):
    idx = lambda i, j: i * M + j
    rows, cols, vals, r = [], [], [], 0
    for i in range(M - 1):                           # x 方向的边
        for j in range(M):
            rows += [r, r]; cols += [idx(i + 1, j), idx(i, j)]; vals += [1 / h, -1 / h]; r += 1
    for i in range(M):                               # y 方向的边
        for j in range(M - 1):
            rows += [r, r]; cols += [idx(i, j + 1), idx(i, j)]; vals += [1 / h, -1 / h]; r += 1
    return sp.csr_matrix((vals, (rows, cols)), shape=(r, M * M))


def reconstruct(P, N, area, M=65):
    h = 1.0 / (M - 1)
    V = splat_normals(P, N, area, M, h)

    # 取边两端沿该边方向的分量的平均值，次序与 G 的各行一致．
    v = np.concatenate([0.5 * (V[:-1, :, 0] + V[1:, :, 0]).ravel(),
                        0.5 * (V[:, :-1, 1] + V[:, 1:, 1]).ravel()])

    G = gradient_operator(M, h)
    interior = np.zeros((M, M), bool); interior[1:-1, 1:-1] = True
    free = np.flatnonzero(interior.ravel())          # 边界值为零，未知数仅包括内部节点的值．
    Gf = G[:, free]

    # 将平方误差对内部节点的函数值求导，令各偏导数为零．
    L = (Gf.T @ Gf).tocsc()                          # 负拉普拉斯算子的五点差分矩阵
    b = Gf.T @ v                                     # 离散散度的相反数
    x = spla.spsolve(L, b)

    chi = np.zeros(M * M); chi[free] = x; chi = chi.reshape(M, M)

    # 双线性插值得到样本点处的函数值，取其均值为等值．
    iso = map_coordinates(chi, (P / h).T, order=1).mean()
    contours = [c * h for c in measure.find_contours(chi, iso)]
    return chi, iso, contours, L, h


if __name__ == "__main__":
    cases = [("均匀采样", dict()),
             ("位置与法线有噪声", dict(pos_noise=0.008, nrm_noise=0.35)),
             ("缺失 110° 圆弧", dict(missing_deg=110))]

    fig, axes = plt.subplots(1, 3, figsize=(15, 5))
    for ax, (title, kw) in zip(axes, cases):
        P, N, area = make_samples(**kw)
        chi, iso, contours, L, h = reconstruct(P, N, area)
        ax.imshow(chi.T, origin="lower", extent=(0, 1, 0, 1), cmap="Blues", vmin=-0.1, vmax=1.1)
        ax.quiver(P[:, 0], P[:, 1], N[:, 0], N[:, 1], color="k", scale=25, width=0.003)
        for c in contours:
            ax.plot(c[:, 0], c[:, 1], "r-", lw=2)
        ax.set_title(f"{title}    c = {iso:.2f}")
        ax.set_aspect("equal"); ax.set_xlim(0, 1); ax.set_ylim(0, 1)
        if title == "均匀采样":
            r_est = np.linalg.norm(np.vstack(contours) - 0.5, axis=1)
            print(f"平均半径 {r_est.mean():.4f}，标准差 {r_est.std():.4f}（原半径 0.3）")
            # 输出中心节点对应行的非零系数，乘以 h 的平方．
            row = L.getrow(L.shape[0] // 2)
            print("中心节点的非零系数（乘以 h²）", np.round(row.data * h**2, 3))
    plt.tight_layout()
    plt.savefig("poisson2d.jpeg", dpi=140)
    print("图像已保存为 poisson2d.jpeg")
```

改变网格大小 `M` 时，保持圆周上的样本位置和法线不变，就能比较网格间距对重建误差的影响．固定 `M`，分别改变 `pos_noise` 和 `nrm_noise`，可以区分位置误差与法线方向误差的影响．`missing_deg` 指定缺失圆弧的圆心角，单位为度．

## 采样误差与边界

### 开放曲面的边界

物体的真实边界与采样范围的边界有时很难区分．例如，半球面上的样本既可能来自一个完整的半球形薄壳，也可能来自一次只能观测到球体正面的扫描．两组数据可以完全相同，要求重建的曲面却不同．

已知曲面有开口时，可以利用采样密度裁剪网格．在 [PoissonRecon](https://github.com/mkazhdan/PoissonRecon) 中，`--density` 为输出顶点附加反映局部采样密度的估计值．`SurfaceTrimmer` 用 `--trim` 指定阈值，删除低于阈值的部分．采样稀疏的真实曲面也可能被删除，选取阈值时需要对照原始点云．若已有物体的包络网格，还可用 `--envelope` 限制重建范围．

单幅深度图保留了像素之间的邻接关系．若只需重建可见部分，可以将相邻的有效像素反投影到三维空间，在深度连续处连接成三角形，保留遮挡边界和无效区域的边界．

### 法线误差与平滑尺度

相邻样本的法线有小幅随机偏差时，加权求和可以减小一部分误差．若一片区域内的法线都偏向同一方向，这种偏差在求和后仍然存在．若一部分法线方向相反，同一位置附近的法向量还可能相互抵消．因此，重建前需要检查法线的定向是否一致．

平滑核的支集越宽，参与同一次平均的样本通常越多．当两层曲面之间的距离与核的宽度相近时，两侧的法线也可能参与同一次平均，影响薄壁结构的重建．

### PoissonRecon 的常用参数

| 参数 | 含义 |
| --- | --- |
| `--depth` | 八叉树的最大深度 $D$．最细一级的单元边长为计算立方体边长的 $2^{-D}$ 倍． |
| `--samplesPerNode` | 控制自适应细分所需的样本数．增大此值通常会使重建曲面更平滑． |
| `--pointWeight` | 控制样本点约束相对于梯度拟合项的权重．取零时仅拟合梯度． |
| `--bType` | 指定计算区域的边界条件． |
| `--density` | 输出每个顶点的局部采样密度估计值，供后续裁剪使用． |

## 参考文献与程序

- Kazhdan、Bolitho、Hoppe，[Poisson Surface Reconstruction](https://doi.org/10.2312/SGP/SGP06/061-070)，Symposium on Geometry Processing，2006．
- Kazhdan、Hoppe，[Screened Poisson Surface Reconstruction](https://doi.org/10.1145/2487228.2487237)，ACM Transactions on Graphics 32(3)，2013．
- [PoissonRecon](https://github.com/mkazhdan/PoissonRecon)，作者维护的重建程序与参数说明．
