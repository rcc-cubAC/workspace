---
title: 柯尔莫哥洛夫概率论讲义
date: 2026-12-27T18:10:00+08:00
lastmod: 2026-12-29T11:58:41+08:00
layout: probability
draft: false
tags: [概率论, 随机过程, 数学]
description: 在线阅读概率论与随机过程讲义，含 17 讲正文、习题解答和交互实验．
summary: 从概率公理、条件期望与极限定理，到马尔可夫链、鞅、柯尔莫哥洛夫方程与扩散过程的时间反演．全书 17 讲，附 51 道习题的解答与 10 个交互实验．
ShowToc: false
ShowReadingTime: false
math: false
---

<div id="reader">
<div class="rhead">
<h1>柯尔莫哥洛夫概率论讲义</h1>
<div class="files"><a href="probability.pdf" download>浅米色版 PDF</a><a href="probability-night.pdf" download>夜间版 PDF</a><a href="source.zip" download>源文件</a></div>
</div>
<div class="rtools">
<button type="button" id="open-toc" aria-expanded="false" aria-controls="rnav"><svg width="19" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M0 2h3m3 0h14M0 8h3m3 0h14M0 14h3m3 0h14"/></svg>目录</button>
<div class="pagebar">
<button id="rprev" title="上一页" aria-label="上一页"><svg width="12" height="16" viewBox="0 0 12 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 2 3 8l6 6"/></svg></button>
<form id="jumpto"><input id="page-number" aria-label="页码" type="number" inputmode="numeric" min="1" max="202" required value="3"> / 202</form>
<button id="rnext" title="下一页" aria-label="下一页"><svg width="12" height="16" viewBox="0 0 12 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 2l6 6-6 6"/></svg></button>
</div>
<div class="rstyles"><button id="smaller" aria-label="减小字号">A−</button><button id="bigger" aria-label="增大字号">A+</button><button id="rtheme" aria-label="切换阅读配色">夜间</button></div>
<div class="meter" aria-hidden="true"></div>
</div>
<div class="rspreads">
<nav id="rnav" aria-label="讲义目录">
<div class="rindex"><a href="#page-2">总目录</a><a href="#page-1">封面</a><button type="button" class="rclose" aria-label="关闭目录">关闭</button></div>
<input type="search" id="filter" placeholder="搜索讲义" aria-label="搜索讲义全文">
<div id="matches" hidden></div>
<div id="rmenu">
<h2>概率论篇</h2>
<a href="#page-3" data-start="3"><span>观察与事件</span><small>3</small></a>
<a href="#page-8" data-start="8"><span>概率公理与连续性</span><small>8</small></a>
<a href="#page-15" data-start="15"><span>随机变量与分布</span><small>15</small></a>
<a href="#page-23" data-start="23"><span>期望与勒贝格积分</span><small>23</small></a>
<a href="#page-31" data-start="31"><span>独立性与贝叶斯公式</span><small>31</small></a>
<a href="#page-38" data-start="38"><span>条件期望与正交投影</span><small>38</small></a>
<a href="#page-46" data-start="46"><span>随机变量的收敛方式</span><small>46</small></a>
<a href="#page-52" data-start="52"><span>大数定律</span><small>52</small></a>
<a href="#page-58" data-start="58"><span>中心极限定理</span><small>58</small></a>
<a href="#page-65" data-start="65"><span>扩张定理与零一律</span><small>65</small></a>
<h2>随机过程篇</h2>
<a href="#page-72" data-start="72"><span>样本路径与分布</span><small>72</small></a>
<a href="#page-73" data-start="73"><span>马尔可夫链与转移矩阵</span><small>73</small></a>
<a href="#page-83" data-start="83"><span>首达时间与平稳分布</span><small>83</small></a>
<a href="#page-104" data-start="104"><span>鞅与停时</span><small>104</small></a>
<a href="#page-112" data-start="112"><span>连续时间马尔可夫链</span><small>112</small></a>
<a href="#page-119" data-start="119"><span>柯尔莫哥洛夫前向与后向方程</span><small>119</small></a>
<a href="#page-127" data-start="127"><span>扩散过程与概率密度</span><small>127</small></a>
<a href="#page-144" data-start="144"><span>扩散过程的时间反演</span><small>144</small></a>
<h2>专题</h2>
<a href="#page-156" data-start="156"><span>零概率条件</span><small>156</small></a>
<a href="#page-158" data-start="158"><span>逐步观测</span><small>158</small></a>
<a href="#page-160" data-start="160"><span>马尔可夫桥</span><small>160</small></a>
<details><summary>习题解答</summary>
<a href="#page-162" data-start="162"><span>观察与事件</span><small>162</small></a>
<a href="#page-164" data-start="164"><span>概率公理与连续性</span><small>164</small></a>
<a href="#page-166" data-start="166"><span>随机变量与分布</span><small>166</small></a>
<a href="#page-168" data-start="168"><span>期望与勒贝格积分</span><small>168</small></a>
<a href="#page-170" data-start="170"><span>独立性与贝叶斯公式</span><small>170</small></a>
<a href="#page-172" data-start="172"><span>条件期望与正交投影</span><small>172</small></a>
<a href="#page-174" data-start="174"><span>随机变量的收敛方式</span><small>174</small></a>
<a href="#page-176" data-start="176"><span>大数定律</span><small>176</small></a>
<a href="#page-178" data-start="178"><span>中心极限定理</span><small>178</small></a>
<a href="#page-180" data-start="180"><span>扩张定理与零一律</span><small>180</small></a>
<a href="#page-182" data-start="182"><span>马尔可夫链与转移矩阵</span><small>182</small></a>
<a href="#page-184" data-start="184"><span>首达时间与平稳分布</span><small>184</small></a>
<a href="#page-186" data-start="186"><span>鞅与停时</span><small>186</small></a>
<a href="#page-188" data-start="188"><span>连续时间马尔可夫链</span><small>188</small></a>
<a href="#page-190" data-start="190"><span>柯尔莫哥洛夫前向与后向方程</span><small>190</small></a>
<a href="#page-192" data-start="192"><span>扩散过程与概率密度</span><small>192</small></a>
<a href="#page-194" data-start="194"><span>扩散过程的时间反演</span><small>194</small></a>
</details>
<h2>实验与参考资料</h2>
<a href="#page-196" data-start="196"><span>概率实验</span><small>196</small></a>
<a href="#page-198" data-start="198"><span>随机过程实验</span><small>198</small></a>
<a href="#page-200" data-start="200"><span>参考资料</span><small>200</small></a>
<a href="#page-201" data-start="201"><span>随机过程篇参考资料</span><small>201</small></a>
</div>
<div class="lab-jump"><a href="../../labs/probability/">概率实验室</a><a href="../../labs/stochastic-processes/">随机过程实验室</a><a href="../../labs/markov/">马尔可夫链实验室</a></div>
</nav>
<button id="scrim" type="button" aria-label="关闭目录" hidden></button>
<div id="reading">
<section id="chapter-1" data-title="柯尔莫哥洛夫概率论讲义" class="chapter coverpage" style="--day:#343CDF;--night:#9AB1FF">
<div id="page-1" class="banner" data-folio="1" style="background-image:url(banners/a.webp)"><p>封面　·　第 1 页</p><h2>柯尔莫哥洛夫概率论讲义</h2></div>
<div class="bodytext">
<div class="cover"><a href="#page-3"><img src="probability.webp" data-day="probability.webp" data-night="probability-night.webp" alt="讲义封面，八次抛币的路径与正面总数分布" width="702" height="866" loading="lazy"></a></div>
<div class="try"><a class="" href="#page-3">开始阅读</a> <a class="" href="#page-2">总目录</a></div>
</div><div class="turn">
<a class="next" href="#page-2">总目录</a>
</div></section>
<section id="chapter-2" data-title="总目录" class="chapter indexpage" style="--day:#343CDF;--night:#9AB1FF">
<div id="page-2" class="banner" data-folio="2" style="background-image:url(banners/a.webp)"><p>17 讲　51 道习题　·　第 2 页</p><h2>总目录</h2></div>
<div class="bodytext">
<section class="kp-sec base"><div class="kp-row head"><span>概率论篇</span><span>正文</span><span>解答</span></div>
<div class="kp-row"><a href="#page-3" aria-label="观察与事件，第 3 页">观察与事件<small>样本空间、示性向量、信息与 σ 代数</small></a><a href="#page-3" aria-label="观察与事件，第 3 页">3</a><a href="#page-162" aria-label="观察与事件习题解答，第 162 页">162</a></div>
<div class="kp-row"><a href="#page-8" aria-label="概率公理与连续性，第 8 页">概率公理与连续性<small>可列可加性、无限次抛币、零概率事件</small></a><a href="#page-8" aria-label="概率公理与连续性，第 8 页">8</a><a href="#page-164" aria-label="概率公理与连续性习题解答，第 164 页">164</a></div>
<div class="kp-row"><a href="#page-15" aria-label="随机变量与分布，第 15 页">随机变量与分布<small>原像、分布函数、离散与连续部分</small></a><a href="#page-15" aria-label="随机变量与分布，第 15 页">15</a><a href="#page-166" aria-label="随机变量与分布习题解答，第 166 页">166</a></div>
<div class="kp-row"><a href="#page-23" aria-label="期望与勒贝格积分，第 23 页">期望与勒贝格积分<small>加权和、简单函数、积分与极限</small></a><a href="#page-23" aria-label="期望与勒贝格积分，第 23 页">23</a><a href="#page-168" aria-label="期望与勒贝格积分习题解答，第 168 页">168</a></div>
<div class="kp-row"><a href="#page-31" aria-label="独立性与贝叶斯公式，第 31 页">独立性与贝叶斯公式<small>条件概率、两两独立、后验概率</small></a><a href="#page-31" aria-label="独立性与贝叶斯公式，第 31 页">31</a><a href="#page-170" aria-label="独立性与贝叶斯公式习题解答，第 170 页">170</a></div>
<div class="kp-row"><a href="#page-38" aria-label="条件期望与正交投影，第 38 页">条件期望与正交投影<small>最小二乘法、正交分解、塔式性质</small></a><a href="#page-38" aria-label="条件期望与正交投影，第 38 页">38</a><a href="#page-172" aria-label="条件期望与正交投影习题解答，第 172 页">172</a></div>
<div class="kp-row"><a href="#page-46" aria-label="随机变量的收敛方式，第 46 页">随机变量的收敛方式<small>几乎处处收敛、依概率收敛与依分布收敛</small></a><a href="#page-46" aria-label="随机变量的收敛方式，第 46 页">46</a><a href="#page-174" aria-label="随机变量的收敛方式习题解答，第 174 页">174</a></div>
<div class="kp-row"><a href="#page-52" aria-label="大数定律，第 52 页">大数定律<small>方差估计、平方数子序列、强大数定律</small></a><a href="#page-52" aria-label="大数定律，第 52 页">52</a><a href="#page-176" aria-label="大数定律习题解答，第 176 页">176</a></div>
<div class="kp-row"><a href="#page-58" aria-label="中心极限定理，第 58 页">中心极限定理<small>标准化、正态近似、特征函数</small></a><a href="#page-58" aria-label="中心极限定理，第 58 页">58</a><a href="#page-178" aria-label="中心极限定理习题解答，第 178 页">178</a></div>
<div class="kp-row"><a href="#page-65" aria-label="扩张定理与零一律，第 65 页">扩张定理与零一律<small>有限维分布、柱集、尾事件</small></a><a href="#page-65" aria-label="扩张定理与零一律，第 65 页">65</a><a href="#page-180" aria-label="扩张定理与零一律习题解答，第 180 页">180</a></div>
</section>
<section class="kp-sec process"><div class="kp-row head"><a href="#page-72" aria-label="随机过程篇，第 72 页">随机过程篇</a><span>正文</span><span>解答</span></div>
<div class="kp-row"><a href="#page-73" aria-label="马尔可夫链与转移矩阵，第 73 页">马尔可夫链与转移矩阵<small>转移概率、状态的选取、隐马尔可夫模型与决策</small></a><a href="#page-73" aria-label="马尔可夫链与转移矩阵，第 73 页">73</a><a href="#page-182" aria-label="马尔可夫链与转移矩阵习题解答，第 182 页">182</a></div>
<div class="kp-row"><a href="#page-83" aria-label="首达时间与平稳分布，第 83 页">首达时间与平稳分布<small>首步分析、分布收敛、遍历定理与可逆性</small></a><a href="#page-83" aria-label="首达时间与平稳分布，第 83 页">83</a><a href="#page-184" aria-label="首达时间与平稳分布习题解答，第 184 页">184</a></div>
<div class="kp-row"><a href="#page-104" aria-label="鞅与停时，第 104 页">鞅与停时<small>滤过、可选停止定理与随机游走</small></a><a href="#page-104" aria-label="鞅与停时，第 104 页">104</a><a href="#page-186" aria-label="鞅与停时习题解答，第 186 页">186</a></div>
<div class="kp-row"><a href="#page-112" aria-label="连续时间马尔可夫链，第 112 页">连续时间马尔可夫链<small>指数分布、泊松过程、跳链与生成元</small></a><a href="#page-112" aria-label="连续时间马尔可夫链，第 112 页">112</a><a href="#page-188" aria-label="连续时间马尔可夫链习题解答，第 188 页">188</a></div>
<div class="kp-row"><a href="#page-119" aria-label="柯尔莫哥洛夫前向与后向方程，第 119 页">柯尔莫哥洛夫前向与后向方程<small>概率守恒、转移半群、初值与终值</small></a><a href="#page-119" aria-label="柯尔莫哥洛夫前向与后向方程，第 119 页">119</a><a href="#page-190" aria-label="柯尔莫哥洛夫前向与后向方程习题解答，第 190 页">190</a></div>
<div class="kp-row"><a href="#page-127" aria-label="扩散过程与概率密度，第 127 页">扩散过程与概率密度<small>布朗运动、伊藤公式与扩散方程</small></a><a href="#page-127" aria-label="扩散过程与概率密度，第 127 页">127</a><a href="#page-192" aria-label="扩散过程与概率密度习题解答，第 192 页">192</a></div>
<div class="kp-row"><a href="#page-144" aria-label="扩散过程的时间反演，第 144 页">扩散过程的时间反演<small>反向转移、得分函数、扩散模型与概率流</small></a><a href="#page-144" aria-label="扩散过程的时间反演，第 144 页">144</a><a href="#page-194" aria-label="扩散过程的时间反演习题解答，第 194 页">194</a></div>
</section>
<section class="kp-sec end"><div class="kp-row head"><span>专题、实验与参考资料</span><span>页码</span></div>
<div class="kp-row"><a href="#page-156" aria-label="零概率条件，第 156 页">零概率条件</a><a href="#page-156" aria-label="零概率条件，第 156 页">156</a></div>
<div class="kp-row"><a href="#page-158" aria-label="逐步观测，第 158 页">逐步观测</a><a href="#page-158" aria-label="逐步观测，第 158 页">158</a></div>
<div class="kp-row"><a href="#page-160" aria-label="马尔可夫桥，第 160 页">马尔可夫桥</a><a href="#page-160" aria-label="马尔可夫桥，第 160 页">160</a></div>
<div class="kp-row"><a href="#page-196" aria-label="概率实验，第 196 页">概率实验</a><a href="#page-196" aria-label="概率实验，第 196 页">196</a></div>
<div class="kp-row"><a href="#page-198" aria-label="随机过程实验，第 198 页">随机过程实验</a><a href="#page-198" aria-label="随机过程实验，第 198 页">198</a></div>
<div class="kp-row"><a href="#page-200" aria-label="参考资料，第 200 页">参考资料</a><a href="#page-200" aria-label="参考资料，第 200 页">200</a></div>
<div class="kp-row"><a href="#page-201" aria-label="随机过程篇参考资料，第 201 页">随机过程篇参考资料</a><a href="#page-201" aria-label="随机过程篇参考资料，第 201 页">201</a></div>
</section>
</div><div class="turn">
<a class="prev" href="#page-1">柯尔莫哥洛夫概率论讲义</a>
<a class="next" href="#page-3">观察与事件</a>
</div></section>
<section id="chapter-3" data-title="观察与事件" class="chapter lecture" style="--day:#343CDF;--night:#9AB1FF">
<div id="page-3" class="banner" data-folio="3" style="background-image:url(banners/a.webp)"><p>概率论篇　·　3 至 7 页</p><h2>观察与事件</h2></div>
<div class="bodytext">
<p>将一枚硬币抛掷两次，正面记为 <span class="stop"><span class="math">1</span>，</span>反面记为 <span class="stop"><span class="math">0</span>．</span>若只记第一次的结果，<span class="math">10</span> 和 <span class="math">11</span> 都记作 <span class="stop"><span class="math">1</span>．</span>若只记正面总数，记作 <span class="math">1</span> 的是 <span class="math">01</span> 和 <span class="stop"><span class="math">10</span>．</span>两项记录同为 <span class="math">1</span> 的结果只有 <span class="stop"><span class="math">10</span>．</span></p>
<p>以两次抛掷为一次试验．每一种完整的结果称为一个<strong>样本点</strong>，常用 <span class="math">\omega</span> 表示．全体样本点组成样本空间，记作 <span class="stop"><span class="math">\Omega</span>．</span></p>
<div class="named mainformula"><span class="ename">样本空间</span><div class="math display">\Omega=\{00,01,10,11\}.</div><span class="number">(1)</span></div>
<p>设硬币公平，两次抛掷相互独立．每次出现正面和反面的概率各为 <span class="stop"><span class="math">1/2</span>，</span>且不受另一次结果的影响．因此四个样本点等可能，概率各为 <span class="stop"><span class="math">1/4</span>．</span></p>
<p>记第一次和第二次的结果为 <span class="math">B_1</span> 和 <span class="stop"><span class="math">B_2</span>，</span>正面总数为 <span class="stop"><span class="math">X=B_1+B_2</span>．</span>这三个量都是样本点的函数．例如当 <span class="math">\omega=01</span> 时，</p>
<div class="math display">B_1(01)=0,\qquad B_2(01)=1,\qquad X(01)=0+1=1.</div>
<figure><button type="button" class="drawing" aria-label="放大观察与事件插图"><img width="1068" height="411" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/a-1.svg" data-day="fig/a-1.svg" data-night="fig/a-1-night.svg" alt="观察与事件插图"></button><figcaption><b>图 1</b> 图中每一列对应一个样本点．中行按第一次的结果分组，末行按正面总数分组．每一行中，同一色块内的样本点有相同的观测值．</figcaption></figure>
<p>按 <span class="math">B_1</span> 分组，<span class="math">00,01</span> 同属一组，<span class="math">10,11</span> 同属另一组，两组的概率都是 <span class="stop"><span class="math">2/4=1/2</span>．</span>按 <span class="math">X</span> 分组，正面总数 <span class="math">0,1,2</span> 对应的三组各有一个、两个、一个样本点，概率依次为 <span class="stop"><span class="math">1/4,1/2,1/4</span>．</span></p>
<p>因此，<span class="math">B_1=1</span> 和 <span class="math">X=1</span> 的概率相同，都是 <span class="stop"><span class="math">1/2</span>．</span>若要求两项记录同时为 <span class="stop"><span class="math">1</span>，</span>就只剩下两个色块共有的那一列 <span class="stop"><span class="math">10</span>，</span>概率为 <span class="stop"><span class="math">1/4</span>．</span></p>
<div class="folio" id="page-4" data-folio="4"><a href="#page-4">第 4 页</a></div>
<h3 id="section-a-3-1">事件的交、并与补</h3>
<p>计算两项记录中至少有一项为 <span class="math">1</span> 的概率，需要把两组样本点合在一起．本例中，样本空间 <span class="math">\Omega</span> 的每个子集都表示一个<strong>事件</strong>．若试验结果 <span class="stop"><span class="math">\omega\in A</span>，</span>则称事件 <span class="math">A</span> 发生．记</p>
<div class="math display">\begin{aligned} \text{第一次为正面}\qquad &amp;A=\{B_1=1\}=\{10,11\},\\ \text{恰有一次正面}\qquad &amp;C=\{X=1\}=\{01,10\}. \end{aligned}</div>
<p>两项记录同时为 <span class="math">1</span> 对应交集 <span class="math">A\cap C=\{10\}</span>．至少一项为 <span class="math">1</span> 对应并集 <span class="math">A\cup C=\{01,10,11\}</span>，概率为 <span class="stop"><span class="math">3/4</span>．</span>直接相加会重复计算 <span class="stop"><span class="math">10</span>．</span>事件 <span class="math">A</span> 不发生对应于它在 <span class="math">\Omega</span> 中的补集 <span class="math">A^c=\{00,01\}</span>．</p>
<h3 id="section-a-3-2">示性函数</h3>
<p>对每个样本点，事件发生记 <span class="stop"><span class="math">1</span>，</span>不发生记 <span class="stop"><span class="math">0</span>．</span>所得的函数称为这个事件的示性函数．例如，</p>
<div class="math display">\ind{A}(\omega)= \begin{cases}1,&amp;\omega\in A,\\0,&amp;\omega\notin A.\end{cases} \qquad \ind{A}(01)=0,\quad \ind{A}(10)=1.</div>
<p>按 <span class="math">00,01,10,11</span> 的次序将四个函数值排成一列，得到事件的示性向量．</p>
<figure><button type="button" class="drawing" aria-label="放大观察与事件插图"><img width="1050" height="351" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/a-2.svg" data-day="fig/a-2.svg" data-night="fig/a-2-night.svg" alt="观察与事件插图"></button><figcaption><b>图 2</b> 深色方格表示事件发生．只有样本点 <span class="math">10</span> 所在的第三行，<span class="math">A,C</span> 两列都为 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<p>每行中 <span class="math">A^c</span> 和 <span class="math">A</span> 两列的和为 <span class="stop"><span class="math">1</span>，</span>即 <span class="math">\ind{A^c}=1-\ind{A}</span>．交集一列只有在 <span class="math">A,C</span> 两列都为 <span class="math">1</span> 时才取 <span class="stop"><span class="math">1</span>，</span>故</p>
<div class="named lineeq"><span class="ename">交集</span><div class="math display">\ind{A\cap C}(\omega)=\ind{A}(\omega)\,\ind{C}(\omega).</div><span class="number">(2)</span></div>
<p>把 <span class="math">A,C</span> 两列相加，再减去交集一列，第三行的 <span class="math">2</span> 就变为 <span class="stop"><span class="math">1</span>，</span>其余各行不变．所得并集一列恰有三个 <span class="stop"><span class="math">1</span>．</span></p>
<div class="folio" id="page-5" data-folio="5"><a href="#page-5">第 5 页</a></div>
<h3 id="section-a-3-3">一次观察所能确定的事件</h3>
<p>事件 <span class="math">A</span> 的示性函数恰好就是 <span class="stop"><span class="math">B_1</span>．</span>若要仅凭 <span class="math">B_1</span> 判定事件 <span class="math">C</span> 是否发生，<span class="math">C</span> 的示性函数也必须能由 <span class="math">B_1</span> 算出．样本点 <span class="math">10</span> 和 <span class="math">11</span> 的第一位同为 <span class="stop"><span class="math">1</span>，</span><span class="math">\ind{C}(10)=1</span>，<span class="math">\ind{C}(11)=0</span>．给定 <span class="stop"><span class="math">B_1=1</span>，</span>仍无法确定正面总数是否等于 <span class="stop"><span class="math">1</span>．</span></p>
<div class="key">按观测值把样本空间分组．一个事件能由这项观察确定，当且仅当它是其中若干组的并．</div>
<p>同组的样本点有相同的记录．若记录能确定事件是否发生，示性函数就必须在每组内取同一个值．把取值为 <span class="math">1</span> 的各组合并，恰好得到这个事件．反过来，若事件由若干整组组成，知道记录所属的组就能判定事件是否发生．</p>
<p>按 <span class="math">B_1</span> 分成的两组是 <span class="math">A^c=\{00,01\}</span> 和 <span class="stop"><span class="math">A=\{10,11\}</span>．</span>记示性函数在两组上的值分别为 <span class="stop"><span class="math">a,b</span>．</span>取 <span class="math">1</span> 就选入整组，取 <span class="math">0</span> 就舍去整组．</p>
<figure><button type="button" class="drawing" aria-label="放大观察与事件插图"><img width="918" height="219" style="max-width:88.7%" loading="lazy" decoding="async" src="fig/a-3.svg" data-day="fig/a-3.svg" data-night="fig/a-3-night.svg" alt="观察与事件插图"></button><figcaption><b>图 3</b> 上排是 <span class="stop"><span class="math">00,01</span>，</span>下排是 <span class="stop"><span class="math">10,11</span>．</span>两组都不选时得到空集 <span class="stop"><span class="math">\varnothing</span>，</span>它表示不可能事件．两组都选时得到全集 <span class="stop"><span class="math">\Omega</span>，</span>它表示必然事件．</figcaption></figure>
<p>全部可由 <span class="math">B_1</span> 确定的事件组成一个集合族 <span class="stop"><span class="math">\G</span>．</span>每一组都有选与不选两种可能，因此共有 <span class="math">2^2=4</span> 个事件．</p>
<div class="named lineeq"><span class="ename">第一次的结果</span><div class="math display">\G=\{\varnothing,A^c,A,\Omega\}.</div><span class="number">(3)</span></div>
<p>同理，<span class="math">X</span> 所确定的事件是 <span class="math">\{00\},\{01,10\},\{11\}</span> 三组中任意若干组的并，共有 <span class="math">2^3=8</span> 个，记这个事件族为 <span class="stop"><span class="math">\mathcal H</span>．</span></p>
<p><span class="math">\mathcal H</span> 的事件数是 <span class="math">\G</span> 的两倍，<span class="math">A</span> 却不在 <span class="math">\mathcal H</span> 中，因为 <span class="math">A</span> 包含 <span class="math">10</span> 而不包含同组的 <span class="stop"><span class="math">01</span>．</span>又因 <span class="stop"><span class="math">C\notin\G</span>，</span>两个集合族互不包含．</p>
<p>若两项都记录，由 <span class="math">B_1=b</span> 和 <span class="math">X=x</span> 就能算出 <span class="stop"><span class="math">B_2=x-b</span>．</span>例如 <span class="math">b=x=1</span> 时，第二次必为反面，完整记录是 <span class="stop"><span class="math">10</span>．</span></p>
<div class="folio" id="page-6" data-folio="6"><a href="#page-6">第 6 页</a></div>
<h3 id="section-a-3-4">事件族的封闭性</h3>
<p>由正面总数可以判定 <span class="math">X=1</span> 和 <span class="stop"><span class="math">X=2</span>，</span>也就可以判定它们的并，即至少出现一次正面．取补集又得到两次全是反面．一般地，若一项记录能分别判定几个事件是否发生，便能判定它们的并和各自的补集是否发生．</p>
<p>把抛掷无限继续下去，仍考虑至少出现一次正面的事件．记 <span class="math">E_n</span> 为第 <span class="math">n</span> 次抛掷得到正面的事件．只要有一个 <span class="math">E_n</span> 发生，就有正面出现，故所求事件为</p>
<div class="math display">E_1\cup E_2\cup E_3\cup\cdots=\bigcup_{n=1}^{\infty}E_n.</div>
<p>这样按正整数编号的一列集合的并称为<strong>可列并</strong>．对每个正整数 <span class="stop"><span class="math">m</span>，</span>前 <span class="math">m</span> 项的并都会漏掉第 <span class="math">m+1</span> 次才首次出现正面的结果．</p>
<div class="key">设 <span class="math">\F</span> 是由 <span class="math">\Omega</span> 的一些子集组成的集合族．若 <span class="stop"><span class="math">\Omega\in\F</span>，</span>且 <span class="math">\F</span> 对取补集和可列并封闭，则称 <span class="math">\F</span> 为 <span class="math">\Omega</span> 上的 <span class="math">\sigma</span> 代数．选定 <span class="math">\F</span> 后，属于 <span class="math">\F</span> 的集合称为事件．</div>
<p>这里的封闭性是指，若 <span class="stop"><span class="math">D\in\F</span>，</span>则 <span class="stop"><span class="math">D^c\in\F</span>．</span>若每个 <span class="math">D_n</span> 都在 <span class="math">\F</span> 中，则 <span class="math">\bigcup_{n=1}^{\infty}D_n</span> 也在 <span class="math">\F</span> 中．由于 <span class="math">\varnothing=\Omega^c</span> 属于 <span class="stop"><span class="math">\F</span>，</span>在有限个事件后补上无穷多个空集，便知有限并也属于 <span class="stop"><span class="math">\F</span>．</span></p>
<p>全部事件同时发生，等价于没有一个补事件发生．这就给出德摩根公式</p>
<div class="math display">\bigcap_{n=1}^{\infty}D_n=\left(\bigcup_{n=1}^{\infty}D_n^c\right)^c.</div>
<p>右边依次取补集、可列并和补集，每一步都得到 <span class="math">\F</span> 中的事件，故可列交也属于 <span class="stop"><span class="math">\F</span>．</span>有限交同理．</p>
<h3 id="section-a-3-5">由一族事件生成的 σ 代数</h3>
<p>若只知道 <span class="math">A</span> 是否发生，取补集可判定 <span class="stop"><span class="math">A^c</span>，</span>再取并可得 <span class="stop"><span class="math">\Omega</span>，</span>它的补集是 <span class="stop"><span class="math">\varnothing</span>．</span>这四个集合组成的 <span class="math">\G</span> 已经对取补集和可列并封闭，因为运算后仍是两组 <span class="math">A,A^c</span> 中若干组的并．因此 <span class="math">\G</span> 是含有 <span class="math">A</span> 的最小 <span class="math">\sigma</span> 代数，记作 <span class="stop"><span class="math">\sigma(A)</span>．</span></p>
<p>一般地，包含给定集合族的 <span class="math">\sigma</span> 代数至少有一个，即 <span class="math">\Omega</span> 的所有子集组成的集合族．取所有这类代数的交，它仍含 <span class="stop"><span class="math">\Omega</span>．</span>属于这个交的集合，它们的补集和可列并也属于每一个代数，因而仍在交内．这个交就是包含给定集合族的最小 <span class="math">\sigma</span> 代数，称为它生成的 <span class="math">\sigma</span> 代数．</p>
<div class="folio" id="page-7" data-folio="7"><a href="#page-7">第 7 页</a></div>
<h3 id="section-a-3-6">观察所包含的信息</h3>
<p>在有限样本空间上，一项观察所能判定的事件都是整组的并，构成一个 <span class="math">\sigma</span> 代数．用这个代数表示观察所提供的信息．本例中，</p>
<div class="math display" data-narrow="\begin{gathered}\sigma(B_1)=\G=\sigma(A),\\[4pt] \sigma(X)=\mathcal H.\end{gathered}">\sigma(B_1)=\G=\sigma(A),\qquad \sigma(X)=\mathcal H.</div>
<p>一个代数包含另一个时，前者保留后者的全部信息．本例中两者互不包含．</p>
<h3 id="section-a-3-7">由第一次的结果预测正面总数</h3>
<p>只用 <span class="math">B_1</span> 预测，<span class="math">00</span> 与 <span class="math">01</span> 必须取同一个预测值 <span class="stop"><span class="math">a</span>，</span><span class="math">10</span> 与 <span class="math">11</span> 必须取同一个预测值 <span class="stop"><span class="math">b</span>．</span>与示性函数的区别在于，<span class="math">a,b</span> 现在可取任意实数．按原来的次序排列，得到</p>
<div class="named mainformula"><span class="ename">预测向量</span><div class="math display">z=\begin{pmatrix}a\\a\\b\\b\end{pmatrix} =a\begin{pmatrix}1\\1\\0\\0\end{pmatrix} +b\begin{pmatrix}0\\0\\1\\1\end{pmatrix}.</div><span class="number">(4)</span></div>
<p>右边两列是 <span class="math">A^c,A</span> 的示性向量，线性无关，所有预测向量组成它们张成的平面．实际总数向量 <span class="math">x=(0,1,1,2)^{\mathsf T}</span> 的前两项不同，故不在这个平面内．四个样本点等可能，预测误差平方的平均值为</p>
<div class="math display" data-narrow="\frac{(0-a)^2{+}(1-a)^2{+}(1-b)^2{+}(2-b)^2}{4} =\frac{\|x-z\|^2}{4}.">\frac{(0-a)^2+(1-a)^2+(1-b)^2+(2-b)^2}{4} =\frac{\|x-z\|^2}{4}.</div>
<p>两组都取 <span class="stop"><span class="math">1</span>，</span>均方误差为 <span class="stop"><span class="math">1/2</span>．</span>各取组内平均数 <span class="stop"><span class="math">1/2,3/2</span>，</span>均方误差降为 <span class="stop"><span class="math">1/4</span>．</span>最优预测是平面上离 <span class="math">x</span> 最近的点，见<a href="#page-38">《条件期望与正交投影》</a>．</p>
<h3 class="tasks" id="tasks-a">习题<a href="#page-162">查看解答</a></h3>
<div class="question" id="task-a-1"><a href="#answer-a-1" aria-label="第 1 题解答">1</a><div>只记录两次结果是否相同．写出仅凭这项记录就能判断是否发生的四个事件，并判断第一次为正面这一事件能否由记录确定．</div></div>
<div class="question" id="task-a-2"><a href="#answer-a-2" aria-label="第 2 题解答">2</a><div>写出 <span class="math">A,C</span> 两列的和．证明 <span class="math">\ind{A\cup C}=\ind{A}+\ind{C}-\ind{A\cap C}</span>．</div></div>
<div class="question" id="task-a-3"><a href="#answer-a-3" aria-label="第 3 题解答">3</a><div>按 <span class="math">00,01,10,11</span> 的次序，设 <span class="math">Y</span> 的取值为 <span class="stop"><span class="math">r,s,t,u</span>．</span>求 <span class="math">Y</span> 仅由正面总数确定的充要条件，并写出所有这类向量的一组基．</div></div>
<div class="try"><a href="../../labs/probability/">概率实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-2">总目录</a>
<a class="next" href="#page-8">概率公理与连续性</a>
</div></section>
<section id="chapter-8" data-title="概率公理与连续性" class="chapter lecture" style="--day:#6D31D6;--night:#C6A6FF">
<div id="page-8" class="banner" data-folio="8" style="background-image:url(banners/b.webp)"><p>概率论篇　·　8 至 14 页</p><h2>概率公理与连续性</h2></div>
<div class="bodytext">
<p>将一枚公平硬币独立抛掷三次．计算正面总数时，<span class="math">111</span> 计三次，<span class="math">001</span> 计一次．计算至少有一次正面的概率时，两者各计一次．</p>
<p>下图八列等可能，每行有四个 <span class="stop"><span class="math">1</span>，</span>平均每列有 <span class="math">12/8=3/2</span> 次正面．若每列只留下首次正面，就能算出有正面的列所占的比例．</p>
<figure><button type="button" class="drawing" aria-label="放大概率公理与连续性插图"><img width="1020" height="279" style="max-width:98.6%" loading="lazy" decoding="async" src="fig/b-1.svg" data-day="fig/b-1.svg" data-night="fig/b-1-night.svg" alt="概率公理与连续性插图"></button><figcaption><b>图 4</b> 同一列中，首次正面以后的各次正面均已划去．例如，<span class="math">011</span> 和 <span class="math">010</span> 都计入第二行．</figcaption></figure>
<p>三行保留的圆点数依次为 <span class="stop"><span class="math">4,2,1</span>．</span>故至少出现一次正面的概率为</p>
<div class="math display">\textcolor{cobalt}{\tfrac48}+\textcolor{teal}{\tfrac28}+\textcolor{violet}{\tfrac18} =\tfrac78=1-\P(\{000\}).</div>
<p>再抛一次，已有正面的七列各分为两列，共十四列．再计入第四次才出现正面的 <span class="stop"><span class="math">0001</span>，</span>四次抛掷中至少出现一次正面的概率为</p>
<div class="math display">\textcolor{cobalt}{\tfrac12}+\textcolor{teal}{\tfrac14}+\textcolor{violet}{\tfrac18}+\textcolor{rust}{\tfrac1{16}}=\tfrac{15}{16}.</div>
<h3 id="section-b-8-1">首次出现正面的时刻</h3>
<p>第四次才出现正面的结果只有一种，第三次才出现正面的结果有 <span class="math">0010,0011</span> 两种．差别在于，首次正面以后的各位都可以任取．</p>
<p>记 <span class="math">D_k</span> 为第 <span class="math">k</span> 次抛掷时首次出现正面的事件．若 <span class="stop"><span class="math">k\le n</span>，</span>前 <span class="math">k-1</span> 位全为 <span class="stop"><span class="math">0</span>，</span>第 <span class="math">k</span> 位为 <span class="stop"><span class="math">1</span>，</span>余下 <span class="math">n-k</span> 位任取．<span class="math">2^n</span> 种结果中有 <span class="math">2^{n-k}</span> 种属于 <span class="stop"><span class="math">D_k</span>，</span>故</p>
<div class="math display">\P(D_k)=\frac{2^{n-k}}{2^n}=2^{-k}.</div>
<p>各 <span class="math">D_k</span> 两两不交，合起来只漏掉全为反面的结果．因此</p>
<div class="named lineeq"><span class="ename">至少一次正面</span><div class="math display">\P\left(\bigcup_{k=1}^n D_k\right)=\sum_{k=1}^n 2^{-k}=1-2^{-n}.</div><span class="number">(5)</span></div>
<div class="folio" id="page-9" data-folio="9"><a href="#page-9">第 9 页</a></div>
<h3 id="section-b-8-2">概率空间</h3>
<p>在无限次抛掷中，首次正面可能在任意有限时刻出现．把这些情形合并，得到事件 <span class="math">\bigcup_{k=1}^{\infty}D_k</span>．前 <span class="math">n</span> 项的概率之和是 <span class="stop"><span class="math">1-2^{-n}</span>．</span>无论 <span class="math">n</span> 多大，前 <span class="math">n</span> 项的并总会漏掉 <span class="stop"><span class="math">D_{n+1}</span>．</span>将整个并集的概率规定为这些部分和的极限，便把相加的规则从有限项推广到了可列项．</p>
<p>设 <span class="math">\Omega</span> 为样本空间，<span class="math">\F</span> 为其上的 <span class="math">\sigma</span> 代数．给每个事件 <span class="math">A\in\F</span> 赋一个实数 <span class="stop"><span class="math">\P(A)</span>．</span>概率公理要求 <span class="math">\P(A)\ge0</span> 且 <span class="stop"><span class="math">\P(\Omega)=1</span>，</span>分别称为非负性和归一性．第三条公理规定，对任意两两不交的事件 <span class="math">D_1,D_2,\ldots</span>，</p>
<div class="named mainformula"><span class="ename">可列可加性</span><div class="math display">\P\left(\bigcup_{k=1}^{\infty}D_k\right)=\sum_{k=1}^{\infty}\P(D_k).</div><span class="number">(6)</span></div>
<p>左边的并集属于 <span class="stop"><span class="math">\F</span>，</span>这是 <span class="math">\sigma</span> 代数的封闭性．右边的级数按部分和的极限定义．满足这三条公理的函数 <span class="math">\P</span> 称为<strong>概率测度</strong>，三元组 <span class="math">(\Omega,\F,\P)</span> 称为概率空间．</p>
<p>无限次独立抛掷公平硬币时，<span class="math">D_k</span> 只规定了前 <span class="math">k</span> 位，概率为 <span class="stop"><span class="math">2^{-k}</span>．</span>由可列可加性，</p>
<div class="math display">\P\left(\bigcup_{k=1}^{\infty}D_k\right) =\lim_{n\to\infty}(1-2^{-n})=1.</div>
<h3 id="section-b-8-3">从公理到有限可加性</h3>
<p>在可列可加性公式中，若各 <span class="math">D_k</span> 都取空集，它们仍两两不交，且并集为空集．若 <span class="math">\P(\varnothing)&gt;0</span>，则右边的前 <span class="math">n</span> 项之和 <span class="math">n\P(\varnothing)</span> 无界，级数就无法收敛到左边的有限值．因此 <span class="math">\P(\varnothing)=0</span>．</p>
<p>在两两不交的 <span class="math">D_1,\ldots,D_n</span> 后补上无穷多个空集，并集不变，右边新增的各项都是零，从而得到</p>
<div class="named lineeq"><span class="ename">有限可加性</span><div class="math display">\P\left(\bigcup_{k=1}^n D_k\right)=\sum_{k=1}^n\P(D_k).</div><span class="number">(7)</span></div>
<p>若 <span class="stop"><span class="math">A\subseteq B</span>，</span>把 <span class="math">B</span> 中不属于 <span class="math">A</span> 的部分记为 <span class="math">B\setminus A=B\cap A^c</span>．它与 <span class="math">A</span> 不交，二者的并恰为 <span class="stop"><span class="math">B</span>，</span>所以</p>
<div class="math display">\P(B)=\P(A)+\P(B\setminus A)\ge\P(A).</div>
<p>这就是概率的单调性．令 <span class="stop"><span class="math">B=\Omega</span>，</span>由 <span class="math">\P(\Omega)=1</span> 得 <span class="stop"><span class="math">\P(A)\le1</span>，</span>并且 <span class="math">\P(A^c)=1-\P(A)</span>．</p>
<div class="folio" id="page-10" data-folio="10"><a href="#page-10">第 10 页</a></div>
<h3 id="section-b-8-4">重叠事件的并</h3>
<p>以 <span class="math">A,B</span> 分别表示第一、第二次抛掷为正面．直接相加得 <span class="math">\P(A)+\P(B)=1</span>，比至少一次正面的概率 <span class="math">3/4</span> 多了 <span class="stop"><span class="math">1/4</span>，</span>差额来自被计算两次的 <span class="stop"><span class="math">11</span>．</span></p>
<p>对任意两个事件 <span class="stop"><span class="math">A,B</span>，</span>在 <span class="math">A</span> 之外只需计入 <span class="stop"><span class="math">B\setminus A</span>．</span>这部分就是从 <span class="math">B</span> 中去掉 <span class="math">A\cap B</span> 后余下的集合．由有限可加性，</p>
<div class="math display">\begin{aligned} \P(A\cup B)&amp;=\P(A)+\textcolor{teal}{\P(B\setminus A)},\\ \P(B)&amp;=\P(A\cap B)+\textcolor{teal}{\P(B\setminus A)}. \end{aligned}</div>
<p>由第二式，<span class="math">\P(B\setminus A)=\P(B)-\P(A\cap B)</span>．代入第一式，得到</p>
<div class="named lineeq"><span class="ename">容斥公式</span><div class="math display">\P(A\cup B)=\P(A)+\P(B)-\P(A\cap B).</div><span class="number">(8)</span></div>
<p>抛币时，<span class="math">B\setminus A=\{01\}</span> 恰是第二次才出现正面的事件．至少一次正面的概率为 <span class="math">1/2+1/2-1/4=3/4</span>．</p>
<h3 id="section-b-8-5">逐项分出新增的部分</h3>
<p>第三次才出现正面，要求第三次为正面，前两次都没有正面．对任意一列事件 <span class="math">E_1,E_2,\ldots</span>，记 <span class="math">A_0=\varnothing</span>，<span class="math">A_n=E_1\cup\cdots\cup E_n</span>．第 <span class="math">k</span> 项新增的部分为</p>
<div class="math display">D_k=E_k\setminus A_{k-1}=A_k\setminus A_{k-1}.</div>
<figure><button type="button" class="drawing" aria-label="放大概率公理与连续性插图"><img width="1014" height="234" style="max-width:98.0%" loading="lazy" decoding="async" src="fig/b-2.svg" data-day="fig/b-2.svg" data-night="fig/b-2-night.svg" alt="概率公理与连续性插图"></button><figcaption><b>图 5</b> 若 <span class="math">E_k</span> 表示第 <span class="math">k</span> 次抛掷为正面，则 <span class="math">A_n</span> 表示前 <span class="math">n</span> 次至少有一次正面．每增加一次抛掷，代表前面各次全为反面的灰色部分就缩短一半．</figcaption></figure>
<p>对任意 <span class="stop"><span class="math">i&lt;k</span>，</span><span class="math">D_i</span> 已包含在 <span class="math">A_{k-1}</span> 中，<span class="math">D_k</span> 则与它不交．每个属于并集的样本点都有最早出现的序号 <span class="stop"><span class="math">k</span>，</span>恰好属于这一项 <span class="stop"><span class="math">D_k</span>．</span>因此两列的并集相同．由可列可加性以及 <span class="math">D_k\subseteq E_k</span>，</p>
<div class="named lineeq"><span class="ename">可列次可加性</span><div class="math display">\P\left(\bigcup_{k=1}^{\infty} E_k\right) =\sum_{k=1}^{\infty}\P(D_k)\le\sum_{k=1}^{\infty}\P(E_k).</div><span class="number">(9)</span></div>
<div class="folio" id="page-11" data-folio="11"><a href="#page-11">第 11 页</a></div>
<h3 id="section-b-8-6">递增事件列与下连续性</h3>
<p>抛币时，<span class="math">A_n</span> 表示前 <span class="math">n</span> 次至少有一次正面，<span class="math">\P(A_n)=1-2^{-n}</span>．已计入 <span class="math">A_n</span> 的每种结果，必然也计入 <span class="stop"><span class="math">A_{n+1}</span>．</span>因此，计算所有 <span class="math">A_n</span> 的并集的概率时，不能把这些概率直接相加．</p>
<p>设 <span class="math">A_1\subseteq A_2\subseteq\cdots</span>，记 <span class="math">A=\bigcup_{n=1}^\infty A_n</span>．前 <span class="math">n</span> 项的并就是 <span class="stop"><span class="math">A_n</span>．</span>取 <span class="math">A_0=\varnothing</span>，记 <span class="math">D_k=A_k\setminus A_{k-1}</span>．例如，</p>
<div class="math display">A_3=\textcolor{cobalt}{A_1}\cup \textcolor{teal}{(A_2\setminus A_1)}\cup \textcolor{violet}{(A_3\setminus A_2)}.</div>
<p>一般地，<span class="math">A_n</span> 是前 <span class="math">n</span> 个 <span class="math">D_k</span> 的不交并，<span class="math">A</span> 是全部 <span class="math">D_k</span> 的不交并．分别由有限可加性和可列可加性，</p>
<div class="math display" data-narrow="\begin{gathered}\P(A_n)=\sum_{k=1}^n\P(D_k),\\[4pt] \P(A)=\sum_{k=1}^\infty\P(D_k).\end{gathered}">\P(A_n)=\sum_{k=1}^n\P(D_k),\qquad \P(A)=\sum_{k=1}^\infty\P(D_k).</div>
<p>前一个和是后一个级数的第 <span class="math">n</span> 个部分和．按级数和的定义，</p>
<div class="named mainformula"><span class="ename">下连续性</span><div class="math display">\lim_{n\to\infty}\P(A_n)=\P\left(\bigcup_{n=1}^{\infty} A_n\right).</div><span class="number">(10)</span></div>
<h3 id="section-b-8-7">递减事件列与上连续性</h3>
<p>图中的灰色部分 <span class="math">H_n=A_n^c</span> 逐次缩小．一般地，若 <span class="math">H_1\supseteq H_2\supseteq\cdots</span>，则补集的包含关系反向，<span class="math">H_1^c\subseteq H_2^c\subseteq\cdots</span>．对这列补集应用下连续性，得到</p>
<div class="math display">\begin{aligned} \lim_{n\to\infty}\bigl[1-\P(H_n)\bigr] &amp;=\P\left(\bigcup_{n=1}^{\infty}H_n^c\right)\\ &amp;=1-\P\left(\bigcap_{n=1}^{\infty} H_n\right). \end{aligned}</div>
<p>第二步用了德摩根公式．把等式两边分别从 <span class="math">1</span> 中减去，便有</p>
<div class="named mainformula"><span class="ename">上连续性</span><div class="math display">\lim_{n\to\infty}\P(H_n)=\P\left(\bigcap_{n=1}^{\infty} H_n\right).</div><span class="number">(11)</span></div>
<p>抛币时，<span class="math">H_n</span> 表示前 <span class="math">n</span> 次全为反面，<span class="math">\P(H_n)=2^{-n}</span>．所有 <span class="math">H_n</span> 同时发生就表示始终为反面，概率为 <span class="math">\lim_n 2^{-n}=0</span>．</p>
<div class="folio" id="page-12" data-folio="12"><a href="#page-12">第 12 页</a></div>
<h3 id="section-b-8-8">二进制展开与独立抛币</h3>
<p>讨论 <span class="math">H_{n+1}\subseteq H_n</span>，要求这些事件都属于同一个样本空间．若每次增加一位就另列一张表，两张表中记录的长度就不同．可以把每列画成一段区间，增加一位就将它平分，原来的一段恰好是两小段的并．</p>
<p>取样本空间 <span class="stop"><span class="math">[0,1)</span>，</span>采用区间生成的博雷尔 <span class="math">\sigma</span> 代数．这里使用长度测度的存在性，每个区间 <span class="math">[a,b)</span> 的概率为 <span class="stop"><span class="math">b-a</span>．</span>均匀选取一个数 <span class="stop"><span class="math">u</span>，</span>逐次平分它所在的区间，落在左半段记 <span class="stop"><span class="math">0</span>，</span>右半段记 <span class="stop"><span class="math">1</span>．</span>各段均左闭右开，分界点归入右半段．</p>
<figure><button type="button" class="drawing" aria-label="放大概率公理与连续性插图"><img width="951" height="396" style="max-width:91.9%" loading="lazy" decoding="async" src="fig/b-3.svg" data-day="fig/b-3.svg" data-night="fig/b-3-night.svg" alt="概率公理与连续性插图"></button><figcaption><b>图 6</b> 当 <span class="math">u=0.3</span> 时，金色区间依次给出 <span class="stop"><span class="math">0,01,010</span>．</span>再将 <span class="math">[1/4,3/8)</span> 平分，因 <span class="stop"><span class="math">0.3&lt;5/16</span>，</span>第四位为 <span class="stop"><span class="math">0</span>．</span></figcaption></figure>
<p>每平分一次，区间数加倍，长度减半．平分 <span class="math">n</span> 次后共有 <span class="math">2^n</span> 个互不相交的区间，每段长 <span class="stop"><span class="math">2^{-n}</span>，</span>与前 <span class="math">n</span> 位的所有记录一一对应．</p>
<p>例如，指定第二位为 <span class="stop"><span class="math">1</span>，</span>第四位为 <span class="stop"><span class="math">0</span>，</span>第一、三位仍可任取．符合要求的前四位有 <span class="math">0100,0110,1100,1110</span> 四种．所以第二位为 <span class="math">1</span> 且第四位为 <span class="math">0</span> 的概率为 <span class="stop"><span class="math">4/16=1/4</span>．</span></p>
<p>一般地，指定任意 <span class="math">k</span> 个位置上的值，取 <span class="math">n</span> 为其中最大的序号．在前 <span class="math">n</span> 位中，剩下的 <span class="math">n-k</span> 位各有两种选择．这些记录对应 <span class="math">2^{n-k}</span> 个互不相交的区间，故这 <span class="math">k</span> 位同时取指定值的概率为</p>
<div class="named lineeq"><span class="ename">指定任意 <span class="math">k</span> 位</span><div class="math display">2^{n-k}\cdot2^{-n}=2^{-k}=\underbrace{\tfrac12\cdots\tfrac12}_{k\text{ 个因子}}.</div><span class="number">(12)</span></div>
<p>取 <span class="math">k=1</span> 可知每一位取 <span class="math">0</span> 和 <span class="math">1</span> 的概率都是 <span class="stop"><span class="math">1/2</span>．</span>指定任意有限多个位置的值，联合概率都等于各自概率的乘积，这正是各位相互独立的含义．</p>
<div class="folio" id="page-13" data-folio="13"><a href="#page-13">第 13 页</a></div>
<h3 id="section-b-8-9">概率为零的事件</h3>
<p>在区间模型中，始终为反面与始终为正面的概率相同，两者所含的样本点数却不同．前 <span class="math">n</span> 位全为 <span class="math">0</span> 或全为 <span class="stop"><span class="math">1</span>，</span>分别对应连续 <span class="math">n</span> 次落在左半段或右半段，</p>
<div class="math display">H_n=[0,2^{-n}),\qquad J_n=[1-2^{-n},1).</div>
<figure><button type="button" class="drawing" aria-label="放大概率公理与连续性插图"><img width="954" height="264" style="max-width:92.2%" loading="lazy" decoding="async" src="fig/b-4.svg" data-day="fig/b-4.svg" data-night="fig/b-4-night.svg" alt="概率公理与连续性插图"></button><figcaption><b>图 7</b> 每一行的两段等长．左段含 <span class="stop"><span class="math">0</span>，</span>右段不含 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<p>任取 <span class="stop"><span class="math">u&gt;0</span>，</span>当 <span class="math">n</span> 足够大时，<span class="stop"><span class="math">2^{-n}\le u</span>，</span>所以 <span class="stop"><span class="math">u\notin H_n</span>．</span>只有 <span class="math">u=0</span> 属于每个 <span class="stop"><span class="math">H_n</span>．</span>对右列，任取 <span class="stop"><span class="math">u&lt;1</span>，</span>当 <span class="math">2^{-n}&lt;1-u</span> 时就有 <span class="math">u&lt;1-2^{-n}</span>，故 <span class="stop"><span class="math">u\notin J_n</span>．</span>于是</p>
<div class="math display" data-narrow="\begin{gathered}\bigcap_{n=1}^\infty H_n=\{0\},\\[4pt] \bigcap_{n=1}^\infty J_n=\varnothing.\end{gathered}">\bigcap_{n=1}^\infty H_n=\{0\},\qquad \bigcap_{n=1}^\infty J_n=\varnothing.</div>
<p>两列事件都递减，各项的概率均为 <span class="stop"><span class="math">2^{-n}</span>．</span>由上连续性，两个交集的概率都等于 <span class="math">\lim_{n\to\infty}2^{-n}=0</span>．所以概率为零的事件可以是非空的．</p>
<p>一般地，固定 <span class="stop"><span class="math">u\in[0,1)</span>，</span>记包含它的第 <span class="math">n</span> 层区间为 <span class="stop"><span class="math">I_n</span>．</span>若 <span class="stop"><span class="math">v\ne u</span>，</span>当 <span class="math">2^{-n}&lt;|v-u|</span> 时，<span class="math">I_n</span> 不可能同时包含这两点．故 <span class="math">\{u\}=\bigcap_n I_n</span> 也是事件．由单调性，</p>
<div class="math display">0\le\P(\{u\})\le\P(I_n)=2^{-n}.</div>
<p>此式对每个 <span class="math">n</span> 都成立，故每个单点的概率都是零．整个区间是不可数个单点的并，其概率为 <span class="stop"><span class="math">1</span>．</span>这些单点无法排成一列，故不能对这一并集应用可列可加性．</p>
<h3 id="section-b-8-10">二进制展开的约定</h3>
<p>两个交集的差别来自左闭右开的约定．分界点有两种二进制展开，只能选定一种作为记录．例如，<span class="math">1/2</span> 是第一次平分时的分界点．它归入右半段，随后始终是左端点，故记作 <span class="math">(0.1000\ldots)_2</span>．另一种展开 <span class="math">(0.0111\ldots)_2</span> 表示同一个数，因为 <span class="math">1/4+1/8+\cdots=1/2</span>．所有从某位起全为 <span class="math">1</span> 的记录都被这一约定排除．<a href="#page-65">《扩张定理与零一律》</a>将以全部无穷 <span class="math">0,1</span> 序列为样本空间．</p>
<div class="folio" id="page-14" data-folio="14"><a href="#page-14">第 14 页</a></div>
<h3 id="section-b-8-11">柯尔莫哥洛夫的连续性公理</h3>
<p>抛币时，去掉前 <span class="math">n</span> 次内已出现正面的结果，余下的有两类，一类是更晚才出现正面，另一类是始终为反面．若只考察最终出现正面的事件，就只剩第一类．随着 <span class="math">n</span> 增大，这一类事件递减，交集为空．</p>
<p>含 <span class="math">\Omega</span> 且对取补集和有限并封闭的集合族称为集合代数．柯尔莫哥洛夫在集合代数上规定有限可加性，并引入以下连续性公理．</p>
<div class="key">若事件列 <span class="math">H_1\supseteq H_2\supseteq\cdots</span> 的交集为空集，则 <span class="math">\lim_{n\to\infty}\P(H_n)=0</span>．</div>
<p>这是上连续性的特例．在 <span class="math">\sigma</span> 代数上，有限可加性与这一特例足以推出可列可加性．</p>
<p>设 <span class="math">D_1,D_2,\ldots</span> 两两不交．由于 <span class="math">\sigma</span> 代数对可列并封闭，<span class="math">A=\bigcup_{k=1}^{\infty}D_k</span> 是事件．记去掉前 <span class="math">n</span> 项后的部分为</p>
<div class="math display">R_n=A\setminus\bigcup_{k=1}^{n}D_k.</div>
<p>把 <span class="math">A</span> 分成 <span class="math">D_1,\ldots,D_n,R_n</span> 这 <span class="math">n+1</span> 个两两不交的事件．由有限可加性，</p>
<div class="math display">\P(A)=\sum_{k=1}^n\P(D_k)+\textcolor{rust}{\P(R_n)}.</div>
<p>由 <span class="math">R_{n+1}=R_n\setminus D_{n+1}</span>，有 <span class="math">R_{n+1}\subseteq R_n</span>．每个 <span class="math">\omega\in A</span> 都属于某个 <span class="stop"><span class="math">D_k</span>，</span>当 <span class="math">n\ge k</span> 时，<span class="math">\omega\notin R_n</span>．因此所有 <span class="math">R_n</span> 的交集为空．</p>
<p>由连续性公理，余项 <span class="math">\P(R_n)</span> 趋于零．在上式中取极限，得到</p>
<div class="math display">\P(A)=\lim_{n\to\infty}\sum_{k=1}^n\P(D_k)=\sum_{k=1}^\infty\P(D_k).</div>
<h3 class="tasks" id="tasks-b">习题<a href="#page-164">查看解答</a></h3>
<div class="question" id="task-b-1"><a href="#answer-b-1" aria-label="第 1 题解答">1</a><div>在正整数集上给有限集赋值 <span class="stop"><span class="math">0</span>，</span>给补集有限的集合赋值 <span class="stop"><span class="math">1</span>．</span>验证这个集合代数上的有限可加性，找出违反连续性公理的递减事件列．</div></div>
<div class="question" id="task-b-2"><a href="#answer-b-2" aria-label="第 2 题解答">2</a><div>将一枚公平硬币独立抛掷无穷次．令 <span class="math">T</span> 为首次出现正面的抛掷序号，始终为反面时取 <span class="stop"><span class="math">T=+\infty</span>．</span>求 <span class="stop"><span class="math">\P(T=k)</span>、</span><span class="math">\P(T&gt;n)</span> 和 <span class="math">\P(T&lt;\infty)</span>．</div></div>
<div class="question" id="task-b-3"><a href="#answer-b-3" aria-label="第 3 题解答">3</a><div>在 <span class="math">[0,1)</span> 上取均匀概率，求 <span class="math">Q=[0,1)\cap\mathbb Q</span> 的概率．从 <span class="math">(a,b)\subset[0,1)</span> 删去有理数，求余下部分的长度，说明结果与 <span class="math">Q</span> 的稠密性相容．</div></div>
</div><div class="turn">
<a class="prev" href="#page-3">观察与事件</a>
<a class="next" href="#page-15">随机变量与分布</a>
</div></section>
<section id="chapter-15" data-title="随机变量与分布" class="chapter lecture" style="--day:#006C6C;--night:#62DCD3">
<div id="page-15" class="banner" data-folio="15" style="background-image:url(banners/c.webp)"><p>概率论篇　·　15 至 22 页</p><h2>随机变量与分布</h2></div>
<div class="bodytext">
<p>独立抛掷两次公平硬币，以正面总数 <span class="math">X</span> 作为记录．若改用抽取纸片的办法产生记录，要求每个数出现的概率与抛币时相同．</p>
<p>正面总数有 <span class="math">0,1,2</span> 三个取值．把三个数各写在一张纸片上，等可能地抽取一张，抽到 <span class="math">1</span> 的概率只有 <span class="stop"><span class="math">1/3</span>．</span>抛币时，<span class="math">01,10</span> 都给出 <span class="stop"><span class="math">1</span>，</span>概率合计 <span class="stop"><span class="math">2/4</span>．</span>添一张写有 <span class="math">1</span> 的纸片，四张纸片便与四种等可能的抛币结果一一对应．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量与分布插图"><img width="888" height="225" style="max-width:85.8%" loading="lazy" decoding="async" src="fig/c-1.svg" data-day="fig/c-1.svg" data-night="fig/c-1-night.svg" alt="随机变量与分布插图"></button><figcaption><b>图 8</b> 四张纸片与四种抛币结果一一对应．中间两张都写着 <span class="stop"><span class="math">1</span>，</span>合计概率为 <span class="stop"><span class="math">1/2</span>．</span></figcaption></figure>
<p>两张纸片上的数相同，计算这个数出现的概率就要合并两项．把四个样本点的概率按 <span class="math">00,01,10,11</span> 的顺序排成列向量 <span class="stop"><span class="math">q</span>．</span>用矩阵 <span class="math">M</span> 的三行分别表示 <span class="math">X=0,1,2</span> 的示性函数．例如，样本点 <span class="math">01</span> 使 <span class="stop"><span class="math">X=1</span>，</span>第二列便在第二行填 <span class="stop"><span class="math">1</span>，</span>其余两行填 <span class="stop"><span class="math">0</span>．</span></p>
<div class="math display" data-narrow="\begin{gathered}\underbrace{\begin{pmatrix} \textcolor{cobalt}{1}&amp;0&amp;0&amp;0\\0&amp;\textcolor{rust}{1}&amp;\textcolor{rust}{1}&amp;0\\0&amp;0&amp;0&amp;\textcolor{violet}{1} \end{pmatrix}}_{M} \underbrace{\begin{pmatrix}1/4\\1/4\\1/4\\1/4\end{pmatrix}}_{q} = \underbrace{\begin{pmatrix}\textcolor{cobalt}{1/4}\\\textcolor{rust}{1/2}\\\textcolor{violet}{1/4}\end{pmatrix}}_{Mq} \\[4pt] \begin{matrix} \P(X=0)\\ \P(X=1)\\ \P(X=2) \end{matrix}\end{gathered}">\underbrace{\begin{pmatrix} \textcolor{cobalt}{1}&amp;0&amp;0&amp;0\\0&amp;\textcolor{rust}{1}&amp;\textcolor{rust}{1}&amp;0\\0&amp;0&amp;0&amp;\textcolor{violet}{1} \end{pmatrix}}_{M} \underbrace{\begin{pmatrix}1/4\\1/4\\1/4\\1/4\end{pmatrix}}_{q} = \underbrace{\begin{pmatrix}\textcolor{cobalt}{1/4}\\\textcolor{rust}{1/2}\\\textcolor{violet}{1/4}\end{pmatrix}}_{Mq} \qquad \begin{matrix} \P(X=0)\\ \P(X=1)\\ \P(X=2) \end{matrix}</div>
<p>每个样本点只对应一个取值，所以每列恰有一个 <span class="stop"><span class="math">1</span>．</span>例如，第二行中两个 <span class="math">1</span> 的位置对应 <span class="math">01</span> 和 <span class="stop"><span class="math">10</span>．</span>将这一行的各项与 <span class="math">q</span> 的对应分量相乘再相加，得到</p>
<div class="math display">\P(X=1)=0\cdot\tfrac14+1\cdot\tfrac14+1\cdot\tfrac14+0\cdot\tfrac14=\tfrac12.</div>
<p>乘积 <span class="math">Mq</span> 列出了各取值的概率，给出了正面总数的<strong>分布</strong>．只保留这三个数，<span class="math">01</span> 与 <span class="math">10</span> 各自的概率就无法从中读出了．</p>
<div class="folio" id="page-16" data-folio="16"><a href="#page-16">第 16 页</a></div>
<h3 id="section-c-15-1">不同的样本点概率与相同的分布</h3>
<p>独立抛掷两次公平硬币时，<span class="math">01,10</span> 的概率各为 <span class="stop"><span class="math">1/4</span>．</span>放宽对抛掷方式的限制，保持 <span class="math">X</span> 的取值规则不变．若给 <span class="math">01</span> 的概率加上 <span class="stop"><span class="math">1/8</span>，</span>从 <span class="math">10</span> 的概率中减去 <span class="stop"><span class="math">1/8</span>，</span>两者之和仍是 <span class="stop"><span class="math">1/2</span>，</span>于是</p>
<div class="named lineeq"><span class="ename">相同的分布</span><div class="math display">M\begin{pmatrix}2\\3\\1\\2\end{pmatrix}\frac18 =M\begin{pmatrix}2\\2\\2\\2\end{pmatrix}\frac18 =\begin{pmatrix}1/4\\1/2\\1/4\end{pmatrix}</div><span class="number">(13)</span></div>
<p>两个概率向量之差为 <span class="math">(0,1,-1,0)^{\mathsf T}/8</span>．用 <span class="math">M</span> 左乘这个差向量，相当于将第二列减去第三列，再除以 <span class="stop"><span class="math">8</span>，</span>由于第二列和第三列相同，所得为零向量．因此差向量属于 <span class="math">M</span> 的零空间．</p>
<p>第一次为正面的结果是 <span class="stop"><span class="math">10,11</span>，</span>对应概率向量的第三、四项．在两种模型下，第一次抛出正面的概率分别为</p>
<div class="math display" data-narrow="\begin{gathered}\P_{\text{新}}(B_1=1)=\tfrac18+\tfrac28=\tfrac38,\\[4pt] \P_{\text{原}}(B_1=1)=\tfrac28+\tfrac28=\tfrac12.\end{gathered}">\P_{\text{新}}(B_1=1)=\tfrac18+\tfrac28=\tfrac38,\qquad \P_{\text{原}}(B_1=1)=\tfrac28+\tfrac28=\tfrac12.</div>
<p>给定正面总数的分布 <span class="stop"><span class="math">Mq</span>，</span>既不能唯一确定 <span class="stop"><span class="math">q</span>，</span>也不能唯一确定第一次抛掷结果的分布．</p>
<h3 id="section-c-15-2">数集在样本空间中的原像</h3>
<p>两模型中，至少出现一次正面的概率仍相等．条件 <span class="math">0&lt;X\le2</span> 同时计入 <span class="stop"><span class="math">01,10</span>，</span>还计入 <span class="stop"><span class="math">11</span>．</span>矩阵 <span class="math">M</span> 的第二行 <span class="math">(0,1,1,0)</span> 与第三行相加，得到 <span class="stop"><span class="math">(0,1,1,1)</span>．</span>它与两个概率向量相乘都给出 <span class="stop"><span class="math">3/4</span>．</span></p>
<p>一般地，对实值函数 <span class="math">X</span> 和数轴上的集合 <span class="stop"><span class="math">D</span>，</span>把所有使 <span class="math">X</span> 的值落在 <span class="math">D</span> 中的样本点收集起来，所得集合称为 <span class="math">D</span> 在 <span class="math">X</span> 下的<strong>原像</strong>．</p>
<div class="named lineeq"><span class="ename">原像</span><div class="math display">X^{-1}(D)=\{\omega\in\Omega\mid X(\omega)\in D\}.</div><span class="number">(14)</span></div>
<p>在抛币的例子中，</p>
<div class="math display" data-narrow="\begin{gathered}X^{-1}(\{1\})=\{01,10\},\\[4pt] X^{-1}((0,2])=\{01,10,11\}.\end{gathered}">X^{-1}(\{1\})=\{01,10\},\qquad X^{-1}((0,2])=\{01,10,11\}.</div>
<p>符号 <span class="math">X^{-1}(D)</span> 表示一个集合．同一个值可以有多个样本点与之对应，求原像并不要求 <span class="math">X</span> 有反函数．</p>
<div class="folio" id="page-17" data-folio="17"><a href="#page-17">第 17 页</a></div>
<h3 id="section-c-15-3">原像与可测性</h3>
<p>若只记录第一次的结果，<span class="math">00</span> 与 <span class="math">01</span> 同属一组．原像 <span class="math">\{X=1\}=\{01,10\}</span> 只含这一组中的 <span class="stop"><span class="math">01</span>，</span>故它不属于 <span class="stop"><span class="math">\sigma(B_1)</span>．</span>若概率只在 <span class="math">\sigma(B_1)</span> 上给定，便无法从中算出恰有一次正面的概率．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量与分布插图"><img width="888" height="120" style="max-width:85.8%" loading="lazy" decoding="async" src="fig/c-2.svg" data-day="fig/c-2.svg" data-night="fig/c-2-night.svg" alt="随机变量与分布插图"></button><figcaption><b>图 9</b> 每一行中，同一颜色的样本点属于同一组．<span class="math">\sigma(B_1)</span> 与 <span class="math">\sigma(X)</span> 互不包含．</figcaption></figure>
<p>要使 <span class="math">\P(X\in D)</span> 有定义，原像必须属于事件族 <span class="stop"><span class="math">\F</span>．</span>数轴上由开区间生成的 <span class="math">\sigma</span> 代数记作 <span class="math">\mathcal B(\R)</span>，其中的集合称为博雷尔集．例如，<span class="math">(-\infty,t]</span> 是开半直线 <span class="math">(t,\infty)</span> 的补集，也是博雷尔集．</p>
<div class="key">在概率空间 <span class="math">(\Omega,\F,\P)</span> 上，若对每个博雷尔集 <span class="math">D</span> 都有 <span class="math">X^{-1}(D)\in\F</span>，就称实值函数 <span class="math">X</span> 对 <span class="math">\F</span> 可测．这样的函数称为实随机变量．</div>
<h3 id="section-c-15-4">用半直线检验可测性</h3>
<p>对正面总数，条件 <span class="math">X=1</span> 可写成 <span class="math">X\le1</span> 且 <span class="stop"><span class="math">X&gt;0</span>．</span>一般地，只要对每个实数 <span class="math">t</span> 验证 <span class="math">\{X\le t\}\in\F</span>，即可推出可测性．记</p>
<div class="math display">\mathcal D=\{D\subseteq\R\mid X^{-1}(D)\in\F\}.</div>
<p>由于 <span class="math">X^{-1}(\R)=\Omega</span>，有 <span class="math">\R\in\mathcal D</span>．此外，<span class="math">X(\omega)</span> 属于 <span class="math">D^c</span> 就是它不属于 <span class="stop"><span class="math">D</span>，</span>属于一列集合的并就是它至少属于其中一个集合．因此</p>
<div class="math display" data-narrow="\begin{gathered}X^{-1}(D^c)=\bigl(X^{-1}(D)\bigr)^c,\\[4pt] X^{-1}\Bigl(\bigcup_n D_n\Bigr)=\bigcup_n X^{-1}(D_n).\end{gathered}">X^{-1}(D^c)=\bigl(X^{-1}(D)\bigr)^c,\qquad X^{-1}\Bigl(\bigcup_n D_n\Bigr)=\bigcup_n X^{-1}(D_n).</div>
<p>由 <span class="math">\F</span> 的封闭性，<span class="math">\mathcal D</span> 是数轴上的 <span class="math">\sigma</span> 代数．按假设，它含全部 <span class="stop"><span class="math">(-\infty,t]</span>．</span>对 <span class="stop"><span class="math">a&lt;b</span>，</span>取差集 <span class="math">(-\infty,b]\setminus(-\infty,a]</span> 得到 <span class="stop"><span class="math">(a,b]</span>．</span>再取可列并，</p>
<div class="math display">(a,b)=\bigcup_{n=1}^{\infty}(a,b-1/n].</div>
<p>对每个 <span class="stop"><span class="math">a&lt;x&lt;b</span>，</span>可选 <span class="math">n</span> 使得 <span class="stop"><span class="math">1/n&lt;b-x</span>，</span>故右边包含 <span class="stop"><span class="math">x</span>．</span>反向包含由 <span class="math">b-1/n&lt;b</span> 得到．于是 <span class="math">\mathcal D</span> 含全部开区间，从而含它们生成的全部博雷尔集．</p>
<div class="folio" id="page-18" data-folio="18"><a href="#page-18">第 18 页</a></div>
<h3 id="section-c-15-5">从样本空间到数轴</h3>
<p>对正面总数 <span class="stop"><span class="math">X</span>，</span>集合 <span class="math">D</span> 是否包含 <span class="stop"><span class="math">0,1,2</span>，</span>决定了原像是否包含 <span class="math">\{00\},\{01,10\},\{11\}</span> 这三组．所有原像恰好给出《观察与事件》中的八个事件．一般地，记</p>
<div class="math display">\sigma(X)=\{X^{-1}(D)\mid D\in\mathcal B(\R)\}.</div>
<p>这个集合族含 <span class="stop"><span class="math">\Omega</span>，</span>由原像与补集、可列并的关系可知，它是 <span class="math">\sigma</span> 代数．所以 <span class="math">X</span> 对 <span class="math">\F</span> 可测等价于 <span class="math">\sigma(X)\subseteq\F</span>．</p>
<p>设 <span class="math">X</span> 是随机变量．给数轴上每个博雷尔集 <span class="math">D</span> 赋予它的原像的概率，得到 <span class="math">X</span> 的<strong>分布</strong>．</p>
<div class="named mainformula"><span class="ename">分布</span><div class="math display">\mu_X(D)=\P(X\in D)=\P\bigl(X^{-1}(D)\bigr).</div><span class="number">(15)</span></div>
<p>由概率的非负性，<span class="stop"><span class="math">\mu_X(D)\ge0</span>．</span>又因 <span class="math">\mu_X(\R)=\P(\Omega)=1</span>，只需验证可列可加性．若 <span class="math">D_1,D_2,\ldots</span> 两两不交，同一个 <span class="math">X(\omega)</span> 至多属于其中一个集合，所以各原像也两两不交．于是</p>
<div class="math display">\begin{aligned} \mu_X\Bigl(\bigcup_n D_n\Bigr) &amp;=\P\Bigl(\bigcup_n X^{-1}(D_n)\Bigr)\\ &amp;=\sum_n \P\bigl(X^{-1}(D_n)\bigr)=\sum_n\mu_X(D_n). \end{aligned}</div>
<p>因此 <span class="math">\mu_X</span> 是数轴上的概率测度．</p>
<h3 id="section-c-15-6">分布函数</h3>
<p>检验可测性时，只需考虑左半直线．要确定分布，也只需知道每条左半直线的概率．把 <span class="math">X</span> 不超过 <span class="math">t</span> 的概率记为 <span class="stop"><span class="math">F_X(t)</span>，</span>称 <span class="math">F_X</span> 为 <span class="math">X</span> 的分布函数．</p>
<div class="named mainformula"><span class="ename">分布函数</span><div class="math display">F_X(t)=\P(X\le t)=\mu_X((-\infty,t]).</div><span class="number">(16)</span></div>
<p>例如，正面总数取 <span class="math">0,1,2</span> 的概率分别为 <span class="stop"><span class="math">1/4,1/2,1/4</span>．</span>在 <span class="math">t=1</span> 处，要把取 <span class="math">0</span> 与取 <span class="math">1</span> 的两项都计入，故</p>
<div class="math display">F_X(1)=\P(X=0)+\P(X=1)=\tfrac14+\tfrac12=\tfrac34.</div>
<div class="folio" id="page-19" data-folio="19"><a href="#page-19">第 19 页</a></div>
<h3 id="section-c-15-7">累计概率与区间概率</h3>
<p>已知正面总数不超过 <span class="math">1</span> 的概率为 <span class="stop"><span class="math">3/4</span>，</span>扣除不超过 <span class="math">0</span> 的概率 <span class="stop"><span class="math">1/4</span>，</span>就得到恰有一次正面的概率 <span class="stop"><span class="math">1/2</span>．</span>对每个 <span class="stop"><span class="math">t</span>，</span>将所有满足 <span class="math">k\le t</span> 的概率 <span class="math">\P(X=k)</span> 相加，得到</p>
<div class="math display">F_X(t)=\begin{cases} 0,&amp;t&lt;0,\\ 1/4,&amp;0\le t&lt;1,\\ 3/4,&amp;1\le t&lt;2,\\ 1,&amp;t\ge2. \end{cases}</div>
<figure><button type="button" class="drawing" aria-label="放大随机变量与分布插图"><img width="999" height="279" style="max-width:96.5%" loading="lazy" decoding="async" src="fig/c-3.svg" data-day="fig/c-3.svg" data-night="fig/c-3-night.svg" alt="随机变量与分布插图"></button><figcaption><b>图 10</b> 左图各点的高度等于右图相应位置的跳跃高度．在 <span class="math">t=1</span> 处，空心点表示 <span class="math">\P(X&lt;1)=1/4</span>，实心点表示 <span class="math">\P(X\le1)=3/4</span>．</figcaption></figure>
<p>在 <span class="math">t=1</span> 处，两点的高度差 <span class="math">3/4-1/4=1/2</span> 恰好是 <span class="math">X</span> 落在 <span class="math">(0,1]</span> 内的概率．计入左端点 <span class="stop"><span class="math">0</span>，</span>区间概率就变成 <span class="stop"><span class="math">3/4</span>．</span></p>
<p>一般地，若 <span class="stop"><span class="math">a&lt;b</span>，</span>可以把事件 <span class="math">\{X\le b\}</span> 分成 <span class="math">\{X\le a\}</span> 与 <span class="math">\{a&lt;X\le b\}</span> 两个互不相交的事件．因此</p>
<div class="math display">F_X(b)=F_X(a)+\P(a&lt;X\le b).</div>
<p>移项后得到</p>
<div class="named lineeq"><span class="ename">区间概率</span><div class="math display">\P(a&lt;X\le b)=F_X(b)-F_X(a)\qquad(a&lt;b)</div><span class="number">(17)</span></div>
<p>由此可知，若 <span class="stop"><span class="math">F_X=F_Y</span>，</span>则 <span class="math">\mu_X</span> 和 <span class="math">\mu_Y</span> 在每个半开区间 <span class="math">(a,b]</span> 上取值相等．测度唯一性定理指出，若两个有限测度总质量相同，且在一个对有限交封闭的集合族上一致，则它们在这个集合族生成的 <span class="math">\sigma</span> 代数上一致．</p>
<p>此处两个概率测度的总质量都是 <span class="stop"><span class="math">1</span>．</span>半开区间 <span class="math">(a,b]</span> 连同空集对有限交封闭，且通过可列并可以得到全部开区间，故生成博雷尔 <span class="math">\sigma</span> 代数．因此分布函数唯一确定分布．</p>
<div class="folio" id="page-20" data-folio="20"><a href="#page-20">第 20 页</a></div>
<h3 id="section-c-15-8">分布函数的左右极限</h3>
<p>正面总数只取整数值，<span class="math">\P(X&lt;1)=F_X(0)</span>．对一般实随机变量，<span class="math">0</span> 与 <span class="math">1</span> 之间也可能有取值．若 <span class="stop"><span class="math">s&lt;t</span>，</span>则 <span class="math">\{X\le s\}\subseteq\{X\le t\}</span>，故 <span class="math">F_X(s)\le F_X(t)</span>．又因 <span class="math">X</span> 取有限实数，每个样本点最终都属于 <span class="stop"><span class="math">\{X\le n\}</span>，</span>也最终都不属于 <span class="stop"><span class="math">\{X\le -n\}</span>．</span>由概率的上下连续性，</p>
<div class="math display" data-narrow="\begin{gathered}\lim_{n\to\infty}F_X(-n)=\P(\varnothing)=0,\\[4pt] \lim_{n\to\infty}F_X(n)=\P(\Omega)=1.\end{gathered}">\lim_{n\to\infty}F_X(-n)=\P(\varnothing)=0,\qquad \lim_{n\to\infty}F_X(n)=\P(\Omega)=1.</div>
<p>由单调性，这也是 <span class="math">t</span> 趋于负无穷和正无穷时 <span class="math">F_X(t)</span> 的极限．</p>
<h3 id="section-c-15-9">从右侧趋近</h3>
<p>固定 <span class="stop"><span class="math">t</span>．</span>当 <span class="math">n</span> 增大时，<span class="math">t+1/n</span> 递减，事件 <span class="math">\{X\le t+1/n\}</span> 也递减．若 <span class="math">X(\omega)\le t</span>，则 <span class="math">\omega</span> 属于每一项．若 <span class="math">X(\omega)&gt;t</span>，取 <span class="math">1/n&lt;X(\omega)-t</span>，则 <span class="math">\omega</span> 不属于这一项．所以</p>
<div class="math display">\bigcap_{n=1}^{\infty}\{X\le t+1/n\}=\{X\le t\}.</div>
<p>由上连续性，<span class="math">\lim_{n\to\infty}F_X(t+1/n)=F_X(t)</span>．任取 <span class="math">t&lt;s\le t+1/n</span>，有 <span class="math">F_X(t)\le F_X(s)\le F_X(t+1/n)</span>，故 <span class="math">F_X</span> 在 <span class="math">t</span> 处右连续．</p>
<h3 id="section-c-15-10">从左侧趋近</h3>
<p>事件 <span class="math">\{X\le t-1/n\}</span> 随 <span class="math">n</span> 递增．若 <span class="math">X(\omega)&lt;t</span>，取 <span class="math">1/n&lt;t-X(\omega)</span>，则 <span class="math">\omega</span> 属于这一项．若 <span class="math">X(\omega)\ge t</span>，则 <span class="math">\omega</span> 不属于其中任何一项．故</p>
<div class="math display">\bigcup_{n=1}^{\infty}\{X\le t-1/n\}=\{X&lt;t\}.</div>
<p>由下连续性，<span class="math">F_X(t-1/n)</span> 趋于 <span class="stop"><span class="math">\P(X&lt;t)</span>．</span>对任意 <span class="math">t-1/n\le s&lt;t</span>，由事件的包含关系有</p>
<div class="math display">F_X(t-1/n)\le F_X(s)\le\P(X&lt;t).</div>
<p>因此左极限存在，记为 <span class="stop"><span class="math">F_X(t-)</span>，</span>且</p>
<div class="math display">F_X(t-)=\lim_{n\to\infty}F_X(t-1/n)=\P(X&lt;t).</div>
<p>事件 <span class="math">\{X\le t\}</span> 比 <span class="math">\{X&lt;t\}</span> 多出恰好取 <span class="math">t</span> 的部分，两者的概率之差为</p>
<div class="named mainformula"><span class="ename">跳跃的高度</span><div class="math display">F_X(t)-F_X(t-)=\P(X=t).</div><span class="number">(18)</span></div>
<div class="folio" id="page-21" data-folio="21"><a href="#page-21">第 21 页</a></div>
<h3 id="section-c-15-11">带有下限的仪器读数</h3>
<p>两次抛币时，两个样本点给出同一个正面总数 <span class="stop"><span class="math">1</span>，</span>分布函数在这里跳跃了 <span class="stop"><span class="math">1/2</span>．</span>在均匀分布下，每个单点的概率都是零．把长为半个单位的区间内的数都记作零，也能产生同样高的跳跃．</p>
<p>设 <span class="math">U</span> 在 <span class="math">(0,1)</span> 上均匀分布，各段的概率等于长度．某仪器测量 <span class="stop"><span class="math">2U-1</span>，</span>把所有负值记为零．</p>
<div class="named lineeq"><span class="ename">仪器读数</span><div class="math display">Y=\max\{0,2U-1\}</div><span class="number">(19)</span></div>
<p>当 <span class="math">U\le1/2</span> 时，读数均为零，故 <span class="stop"><span class="math">\P(Y=0)=1/2</span>．</span>左图中水平线 <span class="math">y=1/2</span> 在 <span class="math">u=3/4</span> 处与斜线相交，故 <span class="math">Y\le1/2</span> 等价于 <span class="stop"><span class="math">U\le3/4</span>．</span>右图经过点 <span class="stop"><span class="math">(1/2,3/4)</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大随机变量与分布插图"><img width="1059" height="321" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/c-4.svg" data-day="fig/c-4.svg" data-night="fig/c-4-night.svg" alt="随机变量与分布插图"></button><figcaption><b>图 11</b> 左图水平段的长度等于右图零点处的跳跃高度，均为 <span class="stop"><span class="math">1/2</span>．</span>两图中斜线的斜率分别为 <span class="math">2</span> 和 <span class="stop"><span class="math">1/2</span>．</span></figcaption></figure>
<p>当 <span class="math">0\le t&lt;1</span> 时，零不超过 <span class="stop"><span class="math">t</span>，</span>故 <span class="math">\max\{0,2U-1\}\le t</span> 只要求 <span class="stop"><span class="math">2U-1\le t</span>，</span>即 <span class="stop"><span class="math">U\le(1+t)/2</span>．</span>此时 <span class="math">(1+t)/2</span> 在 <span class="math">1/2</span> 与 <span class="math">1</span> 之间，由均匀分布，</p>
<div class="math display">\P(Y\le t)=\P\bigl(U\le (1+t)/2\bigr)=(1+t)/2.</div>
<p>若 <span class="stop"><span class="math">t&lt;0</span>，</span>则没有读数满足 <span class="stop"><span class="math">Y\le t</span>．</span>若 <span class="stop"><span class="math">t\ge1</span>，</span>则所有读数都满足条件．合起来得到</p>
<div class="math display">F_Y(t)=\begin{cases} 0,&amp;t&lt;0,\\ (1+t)/2,&amp;0\le t&lt;1,\\ 1,&amp;t\ge1. \end{cases}</div>
<p>特别地，<span class="stop"><span class="math">F_Y(0)=1/2</span>，</span><span class="stop"><span class="math">F_Y(0-)=0</span>．</span>区间是否包含零点会改变它的概率．</p>
<div class="math display" data-narrow="\begin{aligned} \P(0\le Y\le1/2)&amp;=F_Y(1/2)-F_Y(0-)=\tfrac34,\\ \P(0&lt;Y\le1/2)&amp;=F_Y(1/2)-F_Y(0)\\ &amp;=\tfrac34-\tfrac12=\tfrac14. \end{aligned}">\begin{aligned} \P(0\le Y\le1/2)&amp;=F_Y(1/2)-F_Y(0-)=\tfrac34,\\ \P(0&lt;Y\le1/2)&amp;=F_Y(1/2)-F_Y(0)=\tfrac34-\tfrac12=\tfrac14. \end{aligned}</div>
<div class="folio" id="page-22" data-folio="22"><a href="#page-22">第 22 页</a></div>
<h3 id="section-c-15-12">单点概率与密度</h3>
<p>对读数 <span class="stop"><span class="math">Y</span>，</span>区间 <span class="math">(0,1/2]</span> 的概率是 <span class="stop"><span class="math">1/4</span>．</span>仅仅添上一个端点，概率就增至 <span class="stop"><span class="math">3/4</span>．</span>这一差额无法由通常的密度积分给出．</p>
<p>若存在非负可测函数 <span class="stop"><span class="math">f</span>，</span>使每个博雷尔集 <span class="math">D</span> 都满足 <span class="math">\P(Y\in D)=\int_D f(y)\,dy</span>，就称 <span class="math">f</span> 为 <span class="math">Y</span> 的概率密度．单点的长度为零，密度在单点上的积分也为零．本例中 <span class="stop"><span class="math">\P(Y=0)=1/2</span>，</span>所以整个分布无法用一个密度表示．</p>
<h3 id="section-c-15-13">读数的混合分布</h3>
<p>去掉零点，只考虑正读数．对 <span class="math">0&lt;a&lt;b&lt;1</span>，<span class="math">Y</span> 落在 <span class="math">(a,b]</span> 内等价于 <span class="math">U</span> 落在 <span class="math">((1+a)/2,(1+b)/2]</span> 内．由区间的长度得</p>
<div class="math display">\P(a&lt;Y\le b)=\frac{1+b}{2}-\frac{1+a}{2}=\frac{b-a}{2}.</div>
<p>因此正读数部分在 <span class="math">(0,1)</span> 上的密度为 <span class="stop"><span class="math">1/2</span>．</span>它恰好是分布函数在这段区间上的导数．将这个密度在 <span class="math">(0,1)</span> 上积分得到 <span class="stop"><span class="math">1/2</span>，</span>另一半概率集中在零点．</p>
<p>对任一博雷尔集 <span class="stop"><span class="math">D</span>，</span>记 <span class="math">\mathbf1_D(0)</span> 为它的示性函数在 <span class="math">0</span> 处的值．当 <span class="math">0\in D</span> 时，零点贡献 <span class="stop"><span class="math">1/2</span>，</span>否则贡献 <span class="stop"><span class="math">0</span>．</span>两部分相加，得到</p>
<div class="named lineeq"><span class="ename">混合分布</span><div class="math display">\mu_Y(D)=\tfrac12\,\mathbf1_D(0)+\tfrac12\int_{D\cap(0,1)}dy.</div><span class="number">(20)</span></div>
<p>这里的积分等于 <span class="math">D</span> 落在 <span class="math">(0,1)</span> 中的部分的长度．取 <span class="math">D=(-\infty,t]</span>，当 <span class="math">0\le t&lt;1</span> 时，第一项是 <span class="stop"><span class="math">1/2</span>，</span>第二项是 <span class="stop"><span class="math">t/2</span>，</span>和为 <span class="stop"><span class="math">(1+t)/2</span>．</span>当 <span class="math">t&lt;0</span> 时，两项都为零．当 <span class="math">t\ge1</span> 时，两项各为 <span class="stop"><span class="math">1/2</span>．</span>这个公式给出的分布函数与直接计算的结果相同，由唯一性可知它给出了 <span class="math">Y</span> 的完整分布．</p>
<h3 class="tasks" id="tasks-c">习题<a href="#page-166">查看解答</a></h3>
<div class="question" id="task-c-1"><a href="#answer-c-1" aria-label="第 1 题解答">1</a><div>列出由正面总数 <span class="math">X</span> 的奇偶性生成的 <span class="math">\sigma</span> 代数中的全部事件．判断 <span class="math">(X-1)^2</span> 是否对这个 <span class="math">\sigma</span> 代数可测．</div></div>
<div class="question" id="task-c-2"><a href="#answer-c-2" aria-label="第 2 题解答">2</a><div>设仪器的读数上限为 <span class="stop"><span class="math">1/2</span>，</span>即 <span class="math">Z=\min\{Y,1/2\}</span>．求 <span class="stop"><span class="math">F_Z</span>、</span><span class="math">\P(Z=0)</span> 和 <span class="stop"><span class="math">\P(Z=1/2)</span>．</span></div></div>
<div class="question" id="task-c-3"><a href="#answer-c-3" aria-label="第 3 题解答">3</a><div>比较 <span class="math">U</span> 和 <span class="math">1-U</span> 的分布，求 <span class="stop"><span class="math">\P(U=1-U)</span>．</span></div></div>
</div><div class="turn">
<a class="prev" href="#page-8">概率公理与连续性</a>
<a class="next" href="#page-23">期望与勒贝格积分</a>
</div></section>
<section id="chapter-23" data-title="期望与勒贝格积分" class="chapter lecture" style="--day:#134EAA;--night:#87C7FF">
<div id="page-23" class="banner" data-folio="23" style="background-image:url(banners/d.webp)"><p>概率论篇　·　23 至 30 页</p><h2>期望与勒贝格积分</h2></div>
<div class="bodytext">
<p>从写有 <span class="math">0,1,2</span> 的三张纸片中等可能地抽取一张，所得数的平均值是 <span class="stop"><span class="math">1</span>．</span>添一张写有 <span class="math">1</span> 的纸片再抽，平均值仍是 <span class="stop"><span class="math">1</span>．</span>若以纸片上所写数的平方计分，两种试验的平均得分就有了差别．</p>
<div class="math display" data-narrow="\begin{gathered}\frac{0+1+4}{3}=\textcolor{violet}{\frac53},\\[4pt] \frac{0+1+1+4}{4}=\textcolor{teal}{\frac32}.\end{gathered}">\frac{0+1+4}{3}=\textcolor{violet}{\frac53},\qquad \frac{0+1+1+4}{4}=\textcolor{teal}{\frac32}.</div>
<p>在第二个试验中，四张纸片里有两张得 <span class="math">1</span> 分．把这两项合在一起，得</p>
<div class="math display">0\cdot\frac14+1\cdot\left(\frac14+\frac14\right)+4\cdot\frac14=\frac32.</div>
<p>各个得分按其出现的概率加权，所得的平均值称为得分的<strong>期望</strong>．</p>
<figure><button type="button" class="drawing" aria-label="放大期望与勒贝格积分插图"><img width="1014" height="219" style="max-width:98.0%" loading="lazy" decoding="async" src="fig/d-1.svg" data-day="fig/d-1.svg" data-night="fig/d-1-night.svg" alt="期望与勒贝格积分插图"></button><figcaption><b>图 12</b> 横坐标表示得分，柱高表示概率，虚线标出期望．新增的纸片得 <span class="math">1</span> 分，低于原来的平均得分 <span class="stop"><span class="math">5/3</span>，</span>因此平均得分有所下降．</figcaption></figure>
<h3 id="section-d-23-1">按样本点与按取值求平均</h3>
<p>四张纸片上的数 <span class="math">0,1,1,2</span> 恰好是独立抛掷公平硬币两次时，<span class="math">00,01,10,11</span> 对应的正面总数 <span class="stop"><span class="math">X</span>．</span>因此 <span class="stop"><span class="math">\E[X^2]=3/2</span>．</span>若把 <span class="math">10</span> 的一部分概率移给 <span class="stop"><span class="math">01</span>，</span>两者的得分相同，平均得分不变．</p>
<p>只要得分由 <span class="math">X</span> 决定，这个结论就成立．设 <span class="math">X=j</span> 时得 <span class="math">v_j</span> 分，记得分为 <span class="stop"><span class="math">v_X</span>，</span>令 <span class="math">v=(v_0,v_1,v_2)^{\mathsf T}</span>．设 <span class="math">q</span> 为四个样本点的概率向量．《随机变量与分布》中的矩阵 <span class="math">M</span> 合并概率，它的转置将 <span class="math">v_1</span> 同时赋给 <span class="stop"><span class="math">01,10</span>．</span></p>
<div class="math display" data-narrow="\begin{gathered}Mq=\begin{pmatrix}q_{00}\\q_{01}+q_{10}\\q_{11}\end{pmatrix}, \\[4pt] M^{\mathsf T}v=\begin{pmatrix}v_0\\v_1\\v_1\\v_2\end{pmatrix}.\end{gathered}">Mq=\begin{pmatrix}q_{00}\\q_{01}+q_{10}\\q_{11}\end{pmatrix}, \qquad M^{\mathsf T}v=\begin{pmatrix}v_0\\v_1\\v_1\\v_2\end{pmatrix}.</div>
<p>将 <span class="math">v_1(q_{01}+q_{10})</span> 展开为两项，就从按三个取值求平均改成了按四个样本点求平均．</p>
<div class="named mainformula"><span class="ename">得分的期望</span><div class="math display">\E[v_X]=v^{\mathsf T}(Mq)=(M^{\mathsf T}v)^{\mathsf T}q</div><span class="number">(21)</span></div>
<div class="folio" id="page-24" data-folio="24"><a href="#page-24">第 24 页</a></div>
<h3 id="section-d-23-2">示性函数和简单函数</h3>
<p>把 <span class="math">10</span> 的概率减少 <span class="stop"><span class="math">1/8</span>，</span>同时将 <span class="math">01</span> 的概率增加 <span class="stop"><span class="math">1/8</span>．</span>按 <span class="math">00,01,10,11</span> 排列，新的概率向量为 <span class="math">(2,3,1,2)^{\mathsf T}/8</span>．恰有一次正面时得 <span class="math">10</span> 分，其余情形得零分．记 <span class="stop"><span class="math">A=\{01,10\}</span>，</span>则平均得分仍为</p>
<div class="math display">10\cdot \P(A)+0\cdot \P(A^c)=10\left(\frac38+\frac18\right)=5.</div>
<p>把 <span class="math">10</span> 分改成 <span class="math">1</span> 分，得分就是事件 <span class="math">A</span> 的示性函数 <span class="stop"><span class="math">\ind A</span>．</span>对任一事件 <span class="stop"><span class="math">A</span>，</span>都有</p>
<div class="math display">\E[\ind A]=1\cdot\P(A)+0\cdot\P(A^c)=\P(A).</div>
<p>原来的平方得分也可以这样表示，<span class="math">X^2=\ind A+4\ind{\{11\}}</span>．一般地，只取有限个实数值的随机变量 <span class="math">T</span> 称为<strong>简单函数</strong>．设其不同取值为 <span class="math">a_1,\ldots,a_m</span>．由可测性，<span class="math">A_j=\{T=a_j\}</span> 都是事件，且恰好把样本空间分成 <span class="math">m</span> 组．</p>
<p>每个样本点只属于一组．在 <span class="math">A_j</span> 上，只有第 <span class="math">j</span> 个示性函数取值为 <span class="stop"><span class="math">1</span>．</span>因此</p>
<div class="named mainformula"><span class="ename">有限加权和</span><div class="math display" data-narrow="\begin{gathered}T=\sum_{j=1}^m a_j\ind{A_j},\\[4pt] \E T=\sum_{j=1}^m a_j\P(A_j)\end{gathered}">T=\sum_{j=1}^m a_j\ind{A_j},\qquad \E T=\sum_{j=1}^m a_j\P(A_j)</div><span class="number">(22)</span></div>
<p>若将 <span class="math">A_j</span> 分成互不相交的两组 <span class="stop"><span class="math">B,C</span>，</span>两组仍取值 <span class="stop"><span class="math">a_j</span>，</span>期望便不变，因为</p>
<div class="math display">a_j\P(B)+a_j\P(C)=a_j\P(B\cup C)=a_j\P(A_j).</div>
<p>因而不同组可以有相同的得分．简单函数的取值只有有限个，每组内却可以有无穷多个样本点．</p>
<h3 id="section-d-23-3">在同一个划分上比较</h3>
<p>若除了按正面总数的平方计分，第一次为正面再加一分，就得把 <span class="math">01,10</span> 分开．一般地，设 <span class="math">S</span> 在各组 <span class="math">B_i</span> 上取值 <span class="stop"><span class="math">b_i</span>，</span><span class="math">T</span> 在各组 <span class="math">A_j</span> 上取值 <span class="stop"><span class="math">a_j</span>．</span>两种划分的各组两两相交，去掉空集，就得到共同的划分．在 <span class="math">B_i\cap A_j</span> 上，<span class="math">S+T</span> 等于 <span class="stop"><span class="math">b_i+a_j</span>．</span>因此</p>
<div class="math display">\E[S+T]=\sum_{i,j}(b_i+a_j)\P(B_i\cap A_j)=\E S+\E T.</div>
<p>其中固定 <span class="math">i</span> 对 <span class="math">j</span> 求和，交集的概率之和是 <span class="stop"><span class="math">\P(B_i)</span>．</span>固定 <span class="math">j</span> 对 <span class="math">i</span> 求和则得 <span class="stop"><span class="math">\P(A_j)</span>．</span>在上述计分规则下，第一次为正面的概率是 <span class="stop"><span class="math">3/8</span>，</span>所以加分后的平均得分是 <span class="stop"><span class="math">3/2+3/8=15/8</span>．</span></p>
<p>同样，若 <span class="stop"><span class="math">S\le T</span>，</span>各组内都有 <span class="stop"><span class="math">b_i\le a_j</span>，</span>乘以各组的概率再相加，得到 <span class="stop"><span class="math">\E S\le\E T</span>．</span></p>
<div class="folio" id="page-25" data-folio="25"><a href="#page-25">第 25 页</a></div>
<h3 id="section-d-23-4">从下方逼近仪器读数</h3>
<p>设 <span class="math">U</span> 在 <span class="math">(0,1)</span> 上均匀分布，仪器读数为 <span class="math">Y=\max\{0,2U-1\}</span>．读数为零的概率是 <span class="stop"><span class="math">1/2</span>，</span>每个确定的正读数的概率都是零．若只计入有正概率的单点，平均读数就成了零．可是 <span class="math">U\ge3/4</span> 时，读数至少为 <span class="stop"><span class="math">1/2</span>，</span>仅这一部分对平均值的贡献就不小于 <span class="stop"><span class="math">1/8</span>．</span></p>
<p>将 <span class="math">[0,1)</span> 等分成 <span class="math">m</span> 段，把落在同一段的读数合并，统一记为该段的左端点，所得近似值记为 <span class="stop"><span class="math">S_m</span>．</span></p>
<div class="math display" data-narrow="\begin{gathered}S_m=\frac{k}{m}\quad\text{当}\quad \frac{k}{m}\le Y&lt;\frac{k+1}{m},\\[4pt] k=0,\ldots,m-1.\end{gathered}">S_m=\frac{k}{m}\quad\text{当}\quad \frac{k}{m}\le Y&lt;\frac{k+1}{m},\qquad k=0,\ldots,m-1.</div>
<p>这些区间的原像都是事件，因而 <span class="math">S_m</span> 是简单函数．例如 <span class="math">u=0.85</span> 时，读数为 <span class="stop"><span class="math">0.70</span>．</span>它在四等分时记作 <span class="stop"><span class="math">2/4</span>，</span>在八等分时记作 <span class="stop"><span class="math">5/8</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大期望与勒贝格积分插图"><img width="1020" height="273" style="max-width:98.6%" loading="lazy" decoding="async" src="fig/d-2.svg" data-day="fig/d-2.svg" data-night="fig/d-2-night.svg" alt="期望与勒贝格积分插图"></button><figcaption><b>图 13</b> 红色斜线表示正读数，阶梯的高度表示近似值．虚线上的两点标出同一个 <span class="math">u</span> 对应的读数和近似值．由于 <span class="math">U</span> 均匀分布，每个矩形的宽度就是取相应近似值的概率．</figcaption></figure>
<p>对于 <span class="stop"><span class="math">k\ge1</span>，</span>读数为正，将 <span class="math">Y</span> 换成 <span class="math">2U-1</span> 并解不等式，得</p>
<div class="math display">\{S_m=k/m\} =\left\{\frac12+\frac{k}{2m}\le U&lt;\frac12+\frac{k+1}{2m}\right\}.</div>
<p>所以每种正的近似值都以概率 <span class="math">1/(2m)</span> 出现．近似值为零还包括 <span class="math">U\le1/2</span> 的情形，概率为 <span class="stop"><span class="math">1/2+1/(2m)</span>．</span>当 <span class="math">m=4</span> 时，<span class="math">S_4</span> 的四个取值为 <span class="math">0,1/4,2/4,3/4</span>，对应的概率为 <span class="math">5/8,1/8,1/8,1/8</span>．因此</p>
<div class="math display">\E S_4=0\cdot\tfrac58+\left(\tfrac14+\tfrac24+\tfrac34\right)\tfrac18=\tfrac3{16}.</div>
<p>一般地，各个矩形的面积相加，得到</p>
<div class="math display">\E S_m=\sum_{k=1}^{m-1}\frac{k}{m}\frac{1}{2m} =\frac{1}{2m^2}\frac{(m-1)m}{2}=\frac14-\frac{1}{4m}.</div>
<p>代入 <span class="math">m=8</span> 得 <span class="stop"><span class="math">7/32</span>，</span>即右图的面积．若改用右端点，每个近似值都增加 <span class="stop"><span class="math">1/m</span>．</span>由 <span class="math">S_m\le Y&lt;S_m+1/m</span>，要使求平均后仍保持大小关系，平均读数只能是两端期望的共同极限 <span class="stop"><span class="math">1/4</span>．</span></p>
<div class="folio" id="page-26" data-folio="26"><a href="#page-26">第 26 页</a></div>
<h3 id="section-d-23-5">非负随机变量的期望</h3>
<p>给读数分组时，每个下界 <span class="math">S_m</span> 都给出平均读数的一个下界 <span class="stop"><span class="math">\E S_m</span>．</span>取所有这些下界的上确界，就得到 <span class="stop"><span class="math">1/4</span>．</span>把分组方式放宽到任意简单函数，便可对没有固定量程的读数作同样的计算．</p>
<p>设 <span class="math">Y</span> 非负，允许取值 <span class="stop"><span class="math">+\infty</span>，</span>且对每个实数 <span class="stop"><span class="math">t</span>，</span><span class="math">\{Y\le t\}</span> 都是事件．取所有满足 <span class="math">0\le T\le Y</span> 的简单函数的期望的上确界，称为 <span class="math">Y</span> 关于概率测度 <span class="math">\P</span> 的<strong>勒贝格积分</strong>．</p>
<div class="named mainformula"><span class="ename">非负函数的积分</span><div class="math display">\E Y=\int_\Omega Y\,d\P=\sup_{\substack{0\le T\le Y\\T\ \text{为简单函数}}}\E T</div><span class="number">(23)</span></div>
<p>取 <span class="math">T=0</span> 可知下界中至少有零．若这些期望无上界，约定 <span class="stop"><span class="math">\E Y=+\infty</span>．</span>若 <span class="math">Y</span> 是简单函数，按有限加权和计算时，每个 <span class="math">\E T</span> 都不超过 <span class="stop"><span class="math">\E Y</span>，</span>取 <span class="math">T=Y</span> 就达到上界，两种定义一致．</p>
<p>只要 <span class="stop"><span class="math">0\le X\le Y</span>，</span>定义 <span class="math">\E X</span> 时用的每一个简单函数也能用于定义 <span class="stop"><span class="math">\E Y</span>，</span>故 <span class="stop"><span class="math">\E X\le\E Y</span>．</span>对仪器读数，利用这一单调性得到</p>
<div class="math display">\frac14-\frac1{4m}=\E S_m\le\E Y\le\E[S_m+1/m] =\frac14+\frac3{4m}.</div>
<p>令 <span class="math">m</span> 趋于无穷，两端趋于同一个数，故 <span class="stop"><span class="math">\E Y=1/4</span>．</span></p>
<h3 id="section-d-23-6">无界随机变量的截断</h3>
<p>若非负随机变量 <span class="math">Y</span> 无上界，等长分组就有无穷多组．先将超过 <span class="math">n</span> 的值一律记为 <span class="stop"><span class="math">n</span>，</span>再以 <span class="math">2^{-n}</span> 为步长向下取整，便得到简单函数．记 <span class="math">\lfloor x\rfloor</span> 为不超过 <span class="math">x</span> 的最大整数，令</p>
<div class="math display">T_n=2^{-n}\lfloor 2^n\min(Y,n)\rfloor.</div>
<figure><button type="button" class="drawing" aria-label="放大期望与勒贝格积分插图"><img width="1002" height="198" style="max-width:96.8%" loading="lazy" decoding="async" src="fig/d-3.svg" data-day="fig/d-3.svg" data-night="fig/d-3-night.svg" alt="期望与勒贝格积分插图"></button><figcaption><b>图 14</b> 取 <span class="stop"><span class="math">Y=1.70</span>．</span>第一次截断得 <span class="stop"><span class="math">T_1=1</span>．</span>此后按步长 <span class="math">1/4</span> 和 <span class="math">1/8</span> 向下取整，分别得 <span class="math">\lfloor6.8\rfloor/4=1.5</span> 和 <span class="math">\lfloor13.6\rfloor/8=1.625</span>．</figcaption></figure>
<p><span class="math">T_n</span> 只取从 <span class="math">0</span> 到 <span class="math">n</span> 的有限多个格点值．从第 <span class="math">n</span> 次到第 <span class="math">n+1</span> 次，原有格点全部保留，上限提高，故 <span class="math">T_{n+1}\ge T_n</span>．在每个 <span class="math">Y</span> 有限的样本点上，一旦 <span class="stop"><span class="math">n&gt;Y</span>，</span>就有 <span class="math">0\le Y-T_n&lt;2^{-n}</span>．若 <span class="stop"><span class="math">Y=+\infty</span>，</span>则 <span class="stop"><span class="math">T_n=n</span>．</span>因此 <span class="math">T_n</span> 逐点递增到 <span class="stop"><span class="math">Y</span>．</span></p>
<div class="folio" id="page-27" data-folio="27"><a href="#page-27">第 27 页</a></div>
<h3 id="section-d-23-7">单调收敛定理</h3>
<p>对有界的仪器读数，近似误差处处不超过一个步长．当 <span class="math">Y</span> 无界时，截断误差 <span class="math">Y-T_n</span> 对每个 <span class="math">n</span> 都无上界．由 <span class="math">T_n\le Y</span> 只能直接得到 <span class="math">\lim_n\E T_n\le\E Y</span>．要证明等号，可以把这个极限同定义中每一个简单函数的期望比较．这一比较也适用于一般的非负递增序列．</p>
<div class="key">若非负随机变量 <span class="math">Y_1\le Y_2\le\cdots</span> 逐点收敛于 <span class="stop"><span class="math">Y</span>，</span>则 <span class="math">\lim_n\E Y_n=\E Y</span>．等式两边允许同时为 <span class="stop"><span class="math">+\infty</span>．</span></div>
<h4>证明</h4>
<p>由期望的单调性，<span class="math">\E Y_n</span> 逐项不减，且不超过 <span class="stop"><span class="math">\E Y</span>．</span>记这列期望的极限为 <span class="stop"><span class="math">L</span>，</span>则 <span class="stop"><span class="math">L\le\E Y</span>．</span>固定任意一个简单函数 <span class="stop"><span class="math">0\le T\le Y</span>．</span></p>
<p>即使 <span class="math">T</span> 处处等于 <span class="stop"><span class="math">Y</span>，</span>也可能每一项 <span class="math">Y_n</span> 都小于 <span class="stop"><span class="math">T</span>．</span>例如，取 <span class="math">T=Y=1</span> 和 <span class="stop"><span class="math">Y_n=1-1/n</span>．</span>若改用 <span class="math">0.99T</span> 作比较，则从 <span class="math">n=100</span> 起便有 <span class="stop"><span class="math">Y_n\ge0.99T</span>．</span></p>
<p>一般地，固定 <span class="stop"><span class="math">0&lt;c&lt;1</span>，</span>记</p>
<div class="math display">C_n=\{\omega\mid Y_n(\omega)\ge cT(\omega)\}.</div>
<p>因 <span class="math">Y_n</span> 递增，一旦不等式成立，往后便一直成立，故 <span class="math">C_n\subseteq C_{n+1}</span>．在 <span class="math">T(\omega)&gt;0</span> 处，极限 <span class="math">Y(\omega)</span> 严格大于 <span class="stop"><span class="math">cT(\omega)</span>，</span>因此从某一项起不等式成立．在 <span class="math">T(\omega)=0</span> 处，由非负性，不等式始终成立．所以 <span class="math">\bigcup_n C_n=\Omega</span>，这里允许不同的样本点从不同的项开始满足不等式．</p>
<p>在 <span class="math">C_n</span> 上取 <span class="stop"><span class="math">cT</span>，</span>在其余地方取零，所得简单函数处处不超过 <span class="stop"><span class="math">Y_n</span>．</span>若 <span class="math">T</span> 在划分的第 <span class="math">j</span> 组 <span class="math">A_j</span> 上取值 <span class="stop"><span class="math">a_j</span>，</span>则</p>
<div class="math display">\E Y_n\ge \E[cT\ind{C_n}] =c\sum_{j=1}^m a_j\P(A_j\cap C_n).</div>
<p>对每个 <span class="stop"><span class="math">j</span>，</span>事件 <span class="math">A_j\cap C_n</span> 递增到 <span class="stop"><span class="math">A_j</span>．</span>由概率的下连续性，<span class="math">\P(A_j\cap C_n)</span> 趋于 <span class="stop"><span class="math">\P(A_j)</span>．</span>右端只有有限项，可以逐项取极限，得到</p>
<div class="math display">L\ge c\sum_{j=1}^m a_j\P(A_j)=c\,\E T.</div>
<p>保持 <span class="math">T</span> 不变，令 <span class="math">c</span> 从下方趋于 <span class="stop"><span class="math">1</span>，</span>得 <span class="stop"><span class="math">L\ge\E T</span>．</span>由于 <span class="math">L</span> 是所有这些期望的上界，必有 <span class="math">L\ge\sup_T\E T=\E Y</span>．结合先前的反向不等式，等式得证．特别地，截断和分组所得的简单函数满足 <span class="math">\lim_n\E T_n=\E Y</span>．</p>
<div class="folio" id="page-28" data-folio="28"><a href="#page-28">第 28 页</a></div>
<h3 id="section-d-23-8">期望的可加性</h3>
<p>在同一组内，两个简单函数都取常值，因而可以逐组相加．对于取值无穷多的非负随机变量 <span class="stop"><span class="math">X,Z</span>，</span>取非负简单函数 <span class="math">S_n,T_n</span> 分别递增到 <span class="stop"><span class="math">X,Z</span>，</span>则 <span class="math">S_n+T_n</span> 递增到 <span class="stop"><span class="math">X+Z</span>．</span>对这三列函数分别应用单调收敛定理，得</p>
<div class="math display">\begin{aligned} \E[X+Z]&amp;=\lim_n\E[S_n+T_n]\\ &amp;=\lim_n(\E S_n+\E T_n)=\E X+\E Z. \end{aligned}</div>
<p>第二行用到了简单函数的可加性．同样，若 <span class="stop"><span class="math">a&gt;0</span>，</span>则 <span class="math">aS_n</span> 递增到 <span class="stop"><span class="math">aX</span>，</span>由 <span class="math">\E[aS_n]=a\E S_n</span> 可得 <span class="stop"><span class="math">\E[aX]=a\E X</span>．</span></p>
<h3 id="section-d-23-9">正部、负部与可积性</h3>
<p>若得分 <span class="math">X</span> 不低于 <span class="stop"><span class="math">-3</span>，</span>可以对 <span class="math">X+3</span> 求期望再减去 <span class="stop"><span class="math">3</span>．</span>若损失无上限，就得分别计算所得和所失．记实随机变量 <span class="math">X</span> 的正部和负部为</p>
<div class="math display">X^+=\max(X,0),\qquad X^-=\max(-X,0).</div>
<p>例如 <span class="math">X=-3</span> 时，<span class="stop"><span class="math">X^+=0</span>，</span><span class="stop"><span class="math">X^-=3</span>．</span>这两个非负随机变量满足</p>
<div class="math display">X=X^+-X^-,\qquad |X|=X^++X^-.</div>
<p>只要 <span class="math">\E X^+</span> 与 <span class="math">\E X^-</span> 至少有一个有限，就定义 <span class="math">\E X=\E X^+-\E X^-</span>．若两者均为正无穷，差没有定义．由非负函数的可加性，</p>
<div class="math display">\E|X|=\E X^++\E X^-.</div>
<p>右端两项均有限等价于 <span class="math">\E|X|&lt;\infty</span>，此时称 <span class="math">X</span> <strong>可积</strong>．</p>
<p>设 <span class="math">X,Z</span> 均可积，记 <span class="stop"><span class="math">W=X+Z</span>．</span>由 <span class="math">|W|\le |X|+|Z|</span> 可知 <span class="math">W</span> 也可积．将 <span class="math">W=X+Z</span> 中的负部移至另一边，得到非负函数之间的等式</p>
<div class="math display">W^++X^-+Z^-=W^-+X^++Z^+.</div>
<p>取期望后各项都有限，移项得 <span class="math">\E W=\E X+\E Z</span>．当 <span class="math">a&gt;0</span> 时，<span class="math">(aX)^\pm=aX^\pm</span>．乘 <span class="math">-1</span> 时，正负部互换．因此对任意实数 <span class="stop"><span class="math">a,b</span>，</span></p>
<div class="named mainformula"><span class="ename">期望的线性性</span><div class="math display">\E[aX+bZ]=a\E X+b\E Z.</div><span class="number">(24)</span></div>
<p>若 <span class="stop"><span class="math">X\le Z</span>，</span>则 <span class="stop"><span class="math">\E[Z-X]\ge0</span>，</span>故 <span class="stop"><span class="math">\E X\le\E Z</span>．</span>由 <span class="math">-|X|\le X\le|X|</span> 得 <span class="math">|\E X|\le \E|X|</span>．</p>
<div class="folio" id="page-29" data-folio="29"><a href="#page-29">第 29 页</a></div>
<h3 id="section-d-23-10">按随机变量的分布积分</h3>
<p>仪器读数 <span class="math">Y</span> 的期望为 <span class="stop"><span class="math">1/4</span>．</span>若每次都加 <span class="math">1</span> 分，平均得分应为 <span class="stop"><span class="math">5/4</span>．</span>只用正读数部分的密度计算，却得到 <span class="math">\tfrac12\int_0^1(1+y)\,dy=3/4</span>．两种算法在计算 <span class="math">Y</span> 的期望时恰好给出相同的值．</p>
<p>有限求和时，得分相同的样本点可以合并计算概率．一般地，给定分布 <span class="math">\mu_Y(D)=\P(Y\in D)</span>，便可直接在数轴上求平均．设 <span class="math">g</span> 为博雷尔可测函数，且 <span class="math">g</span> 非负或 <span class="math">g(Y)</span> 可积，则</p>
<div class="named mainformula"><span class="ename">换元公式</span><div class="math display">\E[g(Y)]=\int_\Omega g(Y(\omega))\,d\P(\omega) =\int_\R g(y)\,\mu_Y(dy).</div><span class="number">(25)</span></div>
<p>右端的积分以 <span class="math">\mu_Y</span> 为概率测度，积分变量是数轴上的 <span class="stop"><span class="math">y</span>．</span>当 <span class="math">g=\ind D</span> 时，<span class="math">\ind D(Y)</span> 恰在 <span class="math">Y\in D</span> 时取值为 <span class="stop"><span class="math">1</span>，</span>所以</p>
<div class="math display">\E[\ind D(Y)]=\P(Y\in D)=\mu_Y(D)=\int_\R\ind D(y)\,\mu_Y(dy).</div>
<p>若 <span class="math">D_1,\ldots,D_m</span> 是数轴的博雷尔划分，且 <span class="math">g</span> 在每个 <span class="math">D_j</span> 上取常值 <span class="stop"><span class="math">a_j</span>，</span>则左右两边分别等于</p>
<div class="math display">\sum_{j=1}^m a_j\P(Y\in D_j) \quad\text{和}\quad \sum_{j=1}^m a_j\mu_Y(D_j).</div>
<p>这两个有限和逐项相等，故公式对简单函数成立．对非负的 <span class="stop"><span class="math">g</span>，</span>用非负简单函数 <span class="math">g_n</span> 从下方逐点递增地逼近 <span class="stop"><span class="math">g</span>．</span>于是 <span class="math">g_n(Y)</span> 也递增到 <span class="stop"><span class="math">g(Y)</span>．</span>对两个概率空间分别应用单调收敛定理，便得到 <span class="math">g</span> 的公式．</p>
<p>当 <span class="math">g(Y)</span> 可积时，先对 <span class="math">g^+</span> 和 <span class="math">g^-</span> 用非负情形的公式．两项积分都有限，可以相减，所得恰为原式．</p>
<h4>零点处的概率</h4>
<p>仪器读数的分布在零点有概率 <span class="stop"><span class="math">1/2</span>，</span>在 <span class="math">(0,1)</span> 上的密度为 <span class="stop"><span class="math">1/2</span>．</span>分别积分，得</p>
<div class="math display">\E[g(Y)]=\tfrac12 g(0)+\tfrac12\int_0^1 g(y)\,dy.</div>
<p>取 <span class="math">g(y)=y</span> 时，第一项为零，第二项为 <span class="stop"><span class="math">1/4</span>，</span>与简单函数逼近的结果一致．再取 <span class="stop"><span class="math">g(y)=1+y</span>．</span>读数为零时也得 <span class="math">1</span> 分，这种情形的概率为 <span class="stop"><span class="math">1/2</span>，</span>所以</p>
<div class="math display">\E[1+Y]=\frac12\cdot1+\frac12\int_0^1(1+y)\,dy =\frac12+\frac34=\frac54.</div>
<p>两种算法相差的 <span class="math">1/2</span> 正是零读数的得分乘以它的概率，故总和为 <span class="stop"><span class="math">1+\E Y=5/4</span>．</span></p>
<div class="folio" id="page-30" data-folio="30"><a href="#page-30">第 30 页</a></div>
<h3 id="section-d-23-11">支配收敛定理</h3>
<p>单调收敛定理要求非负随机变量逐项不减．若只保留逐点收敛，取 <span class="math">(0,1)</span> 上均匀分布的 <span class="stop"><span class="math">U</span>，</span>比较 <span class="math">U^n</span> 与 <span class="math">W_n=n\ind{\{0&lt;U&lt;1/n\}}</span>．固定 <span class="stop"><span class="math">0&lt;u&lt;1</span>，</span><span class="math">u^n</span> 趋于零，<span class="math">W_n(u)</span> 从 <span class="math">n&gt;1/u</span> 起恒为零．两列的极限相同，期望却不同．</p>
<div class="math display">\E W_n=n\,\P(0&lt;U&lt;1/n)=n\cdot\frac1n=1.</div>
<p><span class="math">W_n</span> 取正值的概率缩小到 <span class="stop"><span class="math">1/n</span>，</span>分值恰好增至 <span class="stop"><span class="math">n</span>．</span>相比之下，所有的 <span class="math">U^n</span> 都不超过 <span class="stop"><span class="math">1</span>．</span>同一个可积上界就足以保证期望收敛．</p>
<div class="key">设 <span class="math">W_n</span> 几乎处处收敛于 <span class="stop"><span class="math">W</span>．</span>若存在同一个可积随机变量 <span class="stop"><span class="math">H</span>，</span>使每个 <span class="math">|W_n|\le H</span> 几乎处处成立，则 <span class="math">\lim_n\E W_n=\E W</span>．</div>
<p>“几乎处处”表示除某个概率为零的事件外处处成立．可列个零概率事件的并仍有概率零．在这个并集上将所有变量改为零，期望不变，以下即可逐点讨论．</p>
<h4>证明</h4>
<p>取极限得 <span class="stop"><span class="math">|W|\le H</span>，</span>故 <span class="math">W</span> 也可积．记从第 <span class="math">n</span> 项起误差的上确界为</p>
<div class="math display">D_n=\sup_{k\ge n}|W_k-W|.</div>
<p>由于 <span class="math">\{D_n&gt;t\}=\bigcup_{k\ge n}\{|W_k-W|&gt;t\}</span>，<span class="math">D_n</span> 可测．每一项误差都不超过 <span class="stop"><span class="math">2H</span>．</span>随着 <span class="math">n</span> 增大，取上确界的范围缩小，<span class="math">D_n</span> 逐项不增．由逐点收敛，在每个样本点上，任给 <span class="math">\varepsilon&gt;0</span>，从某一项起所有误差都小于 <span class="stop"><span class="math">\varepsilon</span>，</span>因而此后 <span class="math">D_n\le\varepsilon</span>．所以 <span class="math">D_n</span> 递减到零．</p>
<p>非负的 <span class="math">2H-D_n</span> 递增到 <span class="stop"><span class="math">2H</span>，</span>由单调收敛定理，</p>
<div class="math display">\lim_n(2\E H-\E D_n)=2\E H.</div>
<p>由于 <span class="math">\E H</span> 有限，得 <span class="math">\lim_n\E D_n=0</span>．再由 <span class="math">|\E W_n-\E W|\le\E|W_n-W|\le\E D_n</span> 即得结论．因此 <span class="math">\E[U^n]</span> 趋于零，与 <span class="math">\int_0^1u^n\,du=1/(n+1)</span> 一致．开头的 <span class="math">W_n</span> 则不可能有共同的可积上界．</p>
<h3 class="tasks" id="tasks-d">习题<a href="#page-168">查看解答</a></h3>
<div class="question" id="task-d-1"><a href="#answer-d-1" aria-label="第 1 题解答">1</a><div>求仪器读数 <span class="math">Y</span> 的二阶矩 <span class="math">\E[Y^2]</span> 和方差 <span class="math">\Var(Y)=\E[(Y-\E Y)^2]</span>．</div></div>
<div class="question" id="task-d-2"><a href="#answer-d-2" aria-label="第 2 题解答">2</a><div>对 <span class="stop"><span class="math">k=1,2,\ldots</span>，</span><span class="math">V</span> 取 <span class="math">\pm 2^k</span> 的概率各为 <span class="stop"><span class="math">2^{-k-1}</span>．</span>判断 <span class="math">\E V</span> 是否存在．</div></div>
<div class="question" id="task-d-3"><a href="#answer-d-3" aria-label="第 3 题解答">3</a><div>证明对非负整数值随机变量 <span class="stop"><span class="math">N</span>，</span>有 <span class="math">\E N=\sum_{k=1}^\infty \P(N\ge k)</span>．</div></div>
</div><div class="turn">
<a class="prev" href="#page-15">随机变量与分布</a>
<a class="next" href="#page-31">独立性与贝叶斯公式</a>
</div></section>
<section id="chapter-31" data-title="独立性与贝叶斯公式" class="chapter lecture" style="--day:#AA2459;--night:#FF97BD">
<div id="page-31" class="banner" data-folio="31" style="background-image:url(banners/e.webp)"><p>概率论篇　·　31 至 37 页</p><h2>独立性与贝叶斯公式</h2></div>
<div class="bodytext">
<p>独立抛掷公平硬币两次，正面记为 <span class="stop"><span class="math">1</span>，</span>反面记为 <span class="stop"><span class="math">0</span>．</span>按 <span class="math">00,01,10,11</span> 排列，四种结果各有概率 <span class="stop"><span class="math">1/4</span>．</span>记 <span class="math">A,D</span> 分别为第一次、第二次出现正面的事件．两次都是正面，即 <span class="stop"><span class="math">A\cap D</span>，</span>只对应结果 <span class="stop"><span class="math">11</span>．</span></p>
<p>只记录第一次的结果和只记录是否出现过正面，都能排除某些结果．若第一次为正面，只剩下 <span class="stop"><span class="math">10,11</span>．</span>若至少有一次为正面，还须计入 <span class="stop"><span class="math">01</span>．</span>同一个结果 <span class="math">11</span> 在两组中所占的比例分别是 <span class="math">1/2</span> 和 <span class="stop"><span class="math">1/3</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大独立性与贝叶斯公式插图"><img width="885" height="267" style="max-width:85.5%" loading="lazy" decoding="async" src="fig/e-1.svg" data-day="fig/e-1.svg" data-night="fig/e-1-night.svg" alt="独立性与贝叶斯公式插图"></button><figcaption><b>图 15</b> 彩色边框从左至右分别围出全集、事件 <span class="math">A</span> 和事件 <span class="stop"><span class="math">A\cup D</span>．</span>黄格表示 <span class="stop"><span class="math">A\cap D</span>．</span>由于原来每格的概率相同，给定边框内的事件后，两次都出现正面的条件概率等于黄格数除以框内总格数．</figcaption></figure>
<h3 id="section-e-31-1">条件概率</h3>
<p>按格数求比例用到了各格等可能这一条件．若各格概率不同，就要按概率加权．设已知事件 <span class="math">C</span> 发生，且 <span class="stop"><span class="math">\P(C)&gt;0</span>．</span>事件 <span class="math">H</span> 中符合条件的部分是 <span class="stop"><span class="math">H\cap C</span>，</span>它的概率占 <span class="math">\P(C)</span> 的比例称为给定 <span class="math">C</span> 时 <span class="math">H</span> 的<strong>条件概率</strong>．</p>
<div class="named mainformula"><span class="ename">条件概率</span><div class="math display">\P(H\mid C)=\frac{\P(H\cap C)}{\P(C)}.</div><span class="number">(26)</span></div>
<p>在图中取 <span class="stop"><span class="math">H=A\cap D</span>．</span>由于两个条件所限定的范围都包含黄格，分子都是 <span class="stop"><span class="math">1/4</span>，</span>分母则分别为 <span class="math">2/4</span> 和 <span class="stop"><span class="math">3/4</span>．</span>因此</p>
<div class="math display" data-narrow="\begin{gathered}\P(A\cap D\mid A)=\frac{1/4}{2/4}=\frac12,\\[4pt] \P(A\cap D\mid A\cup D)=\frac{1/4}{3/4}=\frac13.\end{gathered}">\P(A\cap D\mid A)=\frac{1/4}{2/4}=\frac12,\qquad \P(A\cap D\mid A\cup D)=\frac{1/4}{3/4}=\frac13.</div>
<p>固定 <span class="stop"><span class="math">C</span>，</span><span class="math">\P(\,\cdot\mid C)</span> 仍是概率测度．它非负，并且 <span class="math">\P(\Omega\mid C)=\P(C)/\P(C)=1</span>．若 <span class="math">H_i</span> 两两不交，各个 <span class="math">H_i\cap C</span> 仍两两不交，故</p>
<div class="math display">\P\left(\bigcup_i H_i\,\middle|\,C\right) =\frac{\sum_i\P(H_i\cap C)}{\P(C)}=\sum_i\P(H_i\mid C).</div>
<div class="folio" id="page-32" data-folio="32"><a href="#page-32">第 32 页</a></div>
<h3 id="section-e-31-2">事件的独立性</h3>
<p>若只计算第一次为正面的概率，把范围从全部四个结果缩小到第二次为正面的两个结果 <span class="stop"><span class="math">01,11</span>，</span>分子与分母同时减半．于是</p>
<div class="math display">\P(A\mid D)=\frac{\P(A\cap D)}{\P(D)} =\frac{1/4}{1/2}=\frac12=\P(A).</div>
<p>等式两边同乘 <span class="stop"><span class="math">\P(D)</span>，</span>得到一个关于 <span class="math">A,D</span> 对称的条件．一般地，若两个事件满足下面的等式，就称它们<strong>独立</strong>．</p>
<div class="named lineeq"><span class="ename">两个事件独立</span><div class="math display">\P(A\cap D)=\P(A)\P(D).</div><span class="number">(27)</span></div>
<p>当 <span class="math">\P(A)&gt;0</span> 时，把等式两边除以 <span class="stop"><span class="math">\P(A)</span>，</span>也得到 <span class="math">\P(D\mid A)=\P(D)</span>．若 <span class="stop"><span class="math">\P(A)=0</span>，</span>由 <span class="math">A\cap D\subseteq A</span> 知交集的概率为零，乘法等式仍然成立．</p>
<h4>改变条件</h4>
<p>再把范围限制在至少有一次正面的情形．给定 <span class="stop"><span class="math">C=A\cup D</span>，</span>三个等可能的结果为 <span class="stop"><span class="math">01,10,11</span>．</span>其中两个属于 <span class="stop"><span class="math">A</span>，</span>两个属于 <span class="stop"><span class="math">D</span>，</span>只有一个同时属于两者．因此</p>
<div class="math display" data-narrow="\begin{gathered}\P(A\cap D\mid C)=\frac13,\\[4pt] \P(A\mid C)\P(D\mid C)=\frac23\cdot\frac23=\frac49.\end{gathered}">\P(A\cap D\mid C)=\frac13,\qquad \P(A\mid C)\P(D\mid C)=\frac23\cdot\frac23=\frac49.</div>
<p>乘法等式在给定 <span class="math">C</span> 时不成立．例如，已知至少一次为正面，再知道第一次为反面，第二次就必定为正面．</p>
<h3 id="section-e-31-3">三个事件的两两独立性</h3>
<p>在原来的四个等可能结果中，设 <span class="math">K=\{00,11\}</span> 表示两次结果相同．给定任何一次的结果，两次相同的概率仍为 <span class="stop"><span class="math">1/2</span>．</span>确实，<span class="math">A,D,K</span> 的概率都是 <span class="stop"><span class="math">1/2</span>，</span>每两个事件的交集都只有 <span class="stop"><span class="math">11</span>，</span>概率为 <span class="stop"><span class="math">1/4</span>．</span>这三个事件中任意两个都独立，称为两两独立．</p>
<p>按 <span class="math">00,01,10,11</span> 的次序排列样本点，以三个事件的示性函数为列，得</p>
<div class="math display" data-narrow="\begin{gathered}M=\begin{pmatrix}0&amp;0&amp;1\\0&amp;1&amp;0\\1&amp;0&amp;0\\1&amp;1&amp;1\end{pmatrix}, \\[4pt] M^{\mathsf T}M= \begin{pmatrix}\textcolor{cobalt}{2}&amp;1&amp;1\\1&amp;\textcolor{cobalt}{2}&amp;1\\1&amp;1&amp;\textcolor{cobalt}{2}\end{pmatrix}.\end{gathered}">M=\begin{pmatrix}0&amp;0&amp;1\\0&amp;1&amp;0\\1&amp;0&amp;0\\1&amp;1&amp;1\end{pmatrix}, \qquad M^{\mathsf T}M= \begin{pmatrix}\textcolor{cobalt}{2}&amp;1&amp;1\\1&amp;\textcolor{cobalt}{2}&amp;1\\1&amp;1&amp;\textcolor{cobalt}{2}\end{pmatrix}.</div>
<p>两列在同一行都取 <span class="math">1</span> 时，该行才对内积贡献 <span class="stop"><span class="math">1</span>．</span>所以 <span class="math">M^{\mathsf T}M/4</span> 的对角元是各事件的概率，非对角元是成对的交集概率．这些内积只比较了两列．</p>
<div class="folio" id="page-33" data-folio="33"><a href="#page-33">第 33 页</a></div>
<h3 id="section-e-31-4">相互独立</h3>
<p>把三个示性函数逐行相乘，只有最后一行的乘积为 <span class="stop"><span class="math">1</span>．</span>已知 <span class="math">A,D</span> 同时发生时，结果只能是 <span class="stop"><span class="math">11</span>，</span><span class="math">K</span> 必定发生．于是</p>
<div class="math display" data-narrow="\begin{gathered}\P(A\cap D\cap K)=\P(A\cap D)=\frac14,\\[4pt] \P(A)\P(D)\P(K)=\frac18.\end{gathered}">\P(A\cap D\cap K)=\P(A\cap D)=\frac14,\qquad \P(A)\P(D)\P(K)=\frac18.</div>
<p>三个事件<strong>相互独立</strong>，要求每一对都独立，且三个事件同时发生的概率等于三个概率之积．两两独立不能保证后一条．这里任何事件的概率都是 <span class="math">1/4</span> 的整数倍，交集概率不可能是 <span class="stop"><span class="math">1/8</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大独立性与贝叶斯公式插图"><img width="924" height="294" style="max-width:89.3%" loading="lazy" decoding="async" src="fig/e-2.svg" data-day="fig/e-2.svg" data-night="fig/e-2-night.svg" alt="独立性与贝叶斯公式插图"></button><figcaption><b>图 16</b> 三个坐标依次表示 <span class="math">\ind A,\ind D,\ind K</span>．左图四个彩色顶点对应矩阵 <span class="math">M</span> 的四行．右图保留前两个坐标，四个投影点各有概率 <span class="stop"><span class="math">1/4</span>．</span></figcaption></figure>
<p>任取两个坐标，<span class="math">00,01,10,11</span> 都各出现一次．若保留三个坐标，前两个坐标相同时第三个必为 <span class="stop"><span class="math">1</span>，</span>相异时必为 <span class="stop"><span class="math">0</span>．</span>所以八个顶点中只有四个可能出现．若三个事件相互独立，则顶点 <span class="math">111</span> 的概率应为 <span class="stop"><span class="math">1/8</span>．</span>而顶点 <span class="math">110</span> 的概率等于 <span class="math">\P(A\cap D)-\P(A\cap D\cap K)</span>，也应为 <span class="stop"><span class="math">1/4-1/8=1/8</span>．</span></p>
<h4>事件族</h4>
<p>设 <span class="math">(A_i)_{i\in I}</span> 是一族事件．若对每个非空的有限下标集 <span class="math">J\subseteq I</span> 都成立下式，就称这些事件相互独立．</p>
<div class="named mainformula"><span class="ename">相互独立</span><div class="math display">\P\left(\bigcap_{i\in J}A_i\right)=\prod_{i\in J}\P(A_i).</div><span class="number">(28)</span></div>
<p>取 <span class="math">J</span> 只含两个下标便得到两两独立的条件．即使 <span class="math">I</span> 为无限集，定义中也只检验每次取出有限多个事件所得的交集．</p>
<h4>随机变量</h4>
<p>随机变量的独立性可以用它们的取值所确定的事件来定义．设 <span class="math">U_i</span> 为实随机变量．若任取博雷尔集 <span class="stop"><span class="math">E_i</span>，</span>事件 <span class="math">A_i=\{U_i\in E_i\}</span> 都相互独立，就称这些随机变量相互独立．这相当于从各个 <span class="math">\sigma(U_i)</span> 中任取一个事件来检验上式，因为 <span class="math">\sigma(U_i)</span> 正是所有这类原像组成的集合族．</p>
<div class="folio" id="page-34" data-folio="34"><a href="#page-34">第 34 页</a></div>
<h3 id="section-e-31-5">全概率公式</h3>
<p>盒中有三枚公平硬币和一枚正面概率为 <span class="math">3/4</span> 的偏币．等可能地取一枚抛掷，记取到偏币为 <span class="stop"><span class="math">H</span>，</span>第一次抛出正面为 <span class="stop"><span class="math">A</span>．</span>要计算观察到正面后取到偏币的概率 <span class="stop"><span class="math">\P(H\mid A)</span>，</span>还需计入三枚公平币出现正面的情形．事件 <span class="math">A</span> 是 <span class="math">A\cap H</span> 和 <span class="math">A\cap H^c</span> 的不交并．</p>
<p>由条件概率的定义，<span class="math">\P(A\cap H)=\P(H)\P(A\mid H)</span>．对 <span class="math">H^c</span> 也用这个乘法公式，得</p>
<div class="math display">\begin{aligned} \P(A)&amp;=\P(H)\P(A\mid H)+\P(H^c)\P(A\mid H^c)\\ &amp;=\textcolor{rust}{\tfrac14\cdot\tfrac34} +\textcolor{cobalt}{\tfrac34\cdot\tfrac12} =\textcolor{rust}{\tfrac3{16}}+\textcolor{cobalt}{\tfrac6{16}}=\tfrac9{16}. \end{aligned}</div>
<figure><button type="button" class="drawing" aria-label="放大独立性与贝叶斯公式插图"><img width="954" height="288" style="max-width:92.2%" loading="lazy" decoding="async" src="fig/e-3.svg" data-day="fig/e-3.svg" data-night="fig/e-3-night.svg" alt="独立性与贝叶斯公式插图"></button><figcaption><b>图 17</b> 每枚硬币被选中的概率为 <span class="stop"><span class="math">1/4</span>．</span>把这一行等分成四格，每格占 <span class="stop"><span class="math">1/16</span>．</span>实心圆表示正面，偏币占三格，三枚公平币各占两格．右图合计九格．</figcaption></figure>
<p>一般地，设 <span class="math">H_i</span> 构成样本空间的有限或可数划分，且各个 <span class="stop"><span class="math">\P(H_i)&gt;0</span>．</span>每个属于 <span class="math">A</span> 的样本点恰好属于一个 <span class="stop"><span class="math">H_i</span>，</span>所以 <span class="math">A</span> 是各个 <span class="math">A\cap H_i</span> 的不交并．由可列可加性及乘法公式，</p>
<div class="named lineeq"><span class="ename">全概率公式</span><div class="math display">\P(A)=\sum_i\P(A\cap H_i)=\sum_i\P(H_i)\P(A\mid H_i).</div><span class="number">(29)</span></div>
<h3 id="section-e-31-6">贝叶斯公式</h3>
<p>在九个表示正面的格子中，有三个来自偏币．一般地，若 <span class="stop"><span class="math">\P(A)&gt;0</span>，</span>取全概率公式中对应于 <span class="math">H_j</span> 的一项除以总和，得</p>
<div class="named mainformula"><span class="ename">贝叶斯公式</span><div class="math display">\P(H_j\mid A)=\frac{\P(H_j\cap A)}{\P(A)} =\frac{\P(H_j)\P(A\mid H_j)}{\sum_i\P(H_i)\P(A\mid H_i)}.</div><span class="number">(30)</span></div>
<p>取到偏币的先验概率是 <span class="stop"><span class="math">1/4</span>，</span>观察到正面后，后验概率为 <span class="math">(3/16)/(9/16)=1/3</span>．图中 <span class="math">\P(A\mid H)=3/4</span> 与 <span class="math">\P(H\mid A)=3/9</span> 的分子都对应三个红点，分母分别对应偏币所在的四格和出现正面的九格．</p>
<div class="folio" id="page-35" data-folio="35"><a href="#page-35">第 35 页</a></div>
<h3 id="section-e-31-7">给定硬币种类时的独立性</h3>
<p>将刚才选出的硬币再抛一次，记 <span class="math">D</span> 为第二次出现正面．第一次出现正面使取到偏币的概率从 <span class="math">1/4</span> 增至 <span class="stop"><span class="math">1/3</span>．</span>为考察这一变化对第二次抛掷的影响，先分别计算已知硬币种类时的概率．</p>
<p>假设给定硬币种类，两次抛掷独立，即在 <span class="math">\P(\,\cdot\mid H)</span> 和 <span class="math">\P(\,\cdot\mid H^c)</span> 下，<span class="math">A,D</span> 分别满足独立性的乘法等式．例如对偏币有</p>
<div class="math display">\P(A\cap D\mid H)=\P(A\mid H)\P(D\mid H) =\frac34\cdot\frac34.</div>
<p>记 <span class="math">\P(D\mid A\cap H)</span> 为已知选到偏币且首次为正面时，第二次为正面的概率．把分子分母同时除以 <span class="stop"><span class="math">\P(H)</span>，</span>得</p>
<div class="math display">\P(D\mid A\cap H)= \frac{\P(A\cap D\mid H)}{\P(A\mid H)} =\P(D\mid H)=\frac34.</div>
<p>同理 <span class="math">\P(D\mid A\cap H^c)=1/2</span>．因此，在各类硬币中，第一次为正面不改变第二次出现正面的概率．</p>
<h3 id="section-e-31-8">由首次结果预测第二次结果</h3>
<p>硬币种类未知时，须将 <span class="math">3/4</span> 和 <span class="math">1/2</span> 按两种硬币各自的概率加权．未观察第一次结果时，用先验概率作权重，得</p>
<div class="math display">\P(D)=\textcolor{rust}{\tfrac14}\cdot\tfrac34+ \textcolor{cobalt}{\tfrac34}\cdot\tfrac12=\tfrac9{16}.</div>
<p>若已知 <span class="stop"><span class="math">A</span>，</span>则将 <span class="math">A</span> 分成 <span class="math">A\cap H</span> 和 <span class="math">A\cap H^c</span> 两部分．它们在 <span class="math">A</span> 中所占的比例就是两类硬币的后验概率．按这两个比例求平均，得</p>
<div class="math display">\begin{aligned} \P(D\mid A)&amp;=\P(H\mid A)\P(D\mid A\cap H)\\ &amp;\quad+\P(H^c\mid A)\P(D\mid A\cap H^c)\\ &amp;=\textcolor{rust}{\tfrac13}\cdot\tfrac34+ \textcolor{cobalt}{\tfrac23}\cdot\tfrac12=\tfrac7{12}. \end{aligned}</div>
<p>两次计算中，偏币的权重增加了 <span class="stop"><span class="math">1/3-1/4=1/12</span>，</span>公平币的权重相应减少了 <span class="stop"><span class="math">1/12</span>．</span>偏币的正面概率高出 <span class="stop"><span class="math">1/4</span>，</span>故</p>
<div class="math display">\P(D\mid A)-\P(D)=\frac1{12}\left(\frac34-\frac12\right)=\frac1{48}.</div>
<p>这表明在原来的概率测度下两次结果并不独立．若每次抛完都放回硬币，独立地重新抽取，第二次选到偏币的概率仍为 <span class="stop"><span class="math">1/4</span>，</span>上述增量就为零．</p>
<div class="folio" id="page-36" data-folio="36"><a href="#page-36">第 36 页</a></div>
<h3 id="section-e-31-9">联合概率与方差</h3>
<p>第一次出现正面使第二次出现正面的概率增加了 <span class="stop"><span class="math">1/48</span>．</span>为考察盒中偏币的比例对这个增量的影响，把增量乘以 <span class="stop"><span class="math">\P(A)</span>，</span>所得的差为 <span class="math">\P(A\cap D)-\P(A)\P(D)</span>．</p>
<p>给定所取硬币的种类，两次抛掷独立．用偏币时，两次均为正面的概率为 <span class="stop"><span class="math">(3/4)^2</span>．</span>用公平币时，两次均为正面的概率为 <span class="stop"><span class="math">(1/2)^2</span>．</span>由全概率公式，</p>
<div class="math display" data-narrow="\begin{aligned} \P(A\cap D) &amp;=\P(H)\P(A\cap D\mid H)\\ &amp;\quad{}+\P(H^c)\P(A\cap D\mid H^c)\\ &amp;=\frac14\left(\frac34\right)^2+\frac34\left(\frac12\right)^2\\ &amp;=\frac9{64}+\frac{12}{64}=\frac{21}{64}. \end{aligned}">\begin{aligned} \P(A\cap D) &amp;=\P(H)\P(A\cap D\mid H)+\P(H^c)\P(A\cap D\mid H^c)\\ &amp;=\frac14\left(\frac34\right)^2+\frac34\left(\frac12\right)^2 =\frac9{64}+\frac{12}{64}=\frac{21}{64}. \end{aligned}</div>
<p>再除以 <span class="stop"><span class="math">\P(A)=9/16</span>，</span>得到 <span class="math">\P(D\mid A)=(21/64)/(9/16)=7/12</span>，与按后验概率求平均的结果一致．</p>
<p>设 <span class="math">T</span> 为所取硬币的正面概率．由于硬币是随机抽取的，<span class="math">T</span> 也是随机变量，在 <span class="math">H</span> 上等于 <span class="stop"><span class="math">3/4</span>，</span>在 <span class="math">H^c</span> 上等于 <span class="stop"><span class="math">1/2</span>．</span>因此</p>
<div class="math display" data-narrow="\begin{gathered}\E T=\frac14\cdot\frac34+\frac34\cdot\frac12 =\P(A)=\P(D),\\[4pt] \E[T^2]=\P(A\cap D).\end{gathered}">\E T=\frac14\cdot\frac34+\frac34\cdot\frac12 =\P(A)=\P(D),\qquad \E[T^2]=\P(A\cap D).</div>
<p>计算联合概率，先把每枚硬币的正面概率平方，再求平均．计算两个单次概率的乘积，先求平均，再平方．要比较这两个数，考察 <span class="math">T</span> 偏离均值的程度．偏差平方的期望称为<strong>方差</strong>，记为 <span class="math">\Var(T)=\E[(T-\E T)^2]</span>．展开平方，得</p>
<div class="math display">\Var(T)=\E[T^2]-2(\E T)\E T+(\E T)^2 =\E[T^2]-(\E T)^2.</div>
<p>将两项分别用联合概率和单次概率表示，得到</p>
<div class="named lineeq"><span class="ename">共用同一枚硬币</span><div class="math display">\P(A\cap D)-\P(A)\P(D)=\Var(T).</div><span class="number">(31)</span></div>
<p>方差非负，故只要 <span class="stop"><span class="math">\P(A)&gt;0</span>，</span>首次正面就不会降低第二次出现正面的概率．若各枚硬币的正面概率都相同，则 <span class="math">T</span> 是常数，方差为零，两个事件独立．本例中，</p>
<div class="math display">\Var(T)=\frac{21}{64}-\left(\frac9{16}\right)^2 =\frac{84-81}{256}=\frac3{256}.</div>
<p>要由此求出第一次出现正面后第二次正面概率的增量，将 <span class="math">\P(D\mid A)</span> 写成联合概率除以 <span class="stop"><span class="math">\P(A)</span>，</span>再通分，得</p>
<div class="math display">\P(D\mid A)-\P(D) =\frac{\P(A\cap D)-\P(A)\P(D)}{\P(A)} =\frac{3/256}{9/16}=\frac1{48}.</div>
<div class="folio" id="page-37" data-folio="37"><a href="#page-37">第 37 页</a></div>
<h3 id="section-e-31-10">独立随机变量乘积的期望</h3>
<p>若两次独立选币，所选硬币的正面概率分别为 <span class="stop"><span class="math">U,V</span>．</span>给定选币结果，两次独立抛掷，均为正面的概率为 <span class="stop"><span class="math">UV</span>．</span>对选币结果求平均，得 <span class="stop"><span class="math">\E[UV]</span>．</span></p>
<p>一般地，设 <span class="math">U,V</span> 独立且可积，取博雷尔集 <span class="stop"><span class="math">S,R</span>．</span>令 <span class="math">I=\ind{\{U\in S\}}</span>，<span class="math">J=\ind{\{V\in R\}}</span>．只有两个事件同时发生时，乘积 <span class="math">IJ</span> 才等于 <span class="stop"><span class="math">1</span>，</span>因此</p>
<div class="math display">\E[IJ]=\P(U\in S,V\in R)=\P(U\in S)\P(V\in R)=\E[I]\E[J].</div>
<p>中间一步用到独立性．若 <span class="math">f,g</span> 为简单函数，可将 <span class="math">f(U),g(V)</span> 写成两类示性函数的有限线性组合 <span class="math">\sum_i a_i I_i</span> 和 <span class="math">\sum_j b_j J_j</span>，展开乘积得</p>
<div class="math display" data-narrow="\begin{aligned} \E[f(U)g(V)]&amp;=\sum_{i,j}a_i b_j\,\E[I_iJ_j]\\ &amp;=\Bigl(\sum_i a_i\E I_i\Bigr)\Bigl(\sum_j b_j\E J_j\Bigr)\\ &amp;=\E[f(U)]\E[g(V)]. \end{aligned}">\begin{aligned} \E[f(U)g(V)]&amp;=\sum_{i,j}a_i b_j\,\E[I_iJ_j]\\ &amp;=\Bigl(\sum_i a_i\E I_i\Bigr)\Bigl(\sum_j b_j\E J_j\Bigr) =\E[f(U)]\E[g(V)]. \end{aligned}</div>
<p>若 <span class="math">f,g</span> 非负可测且 <span class="math">f(U),g(V)</span> 可积，用非负简单函数 <span class="math">f_n,g_n</span> 分别从下方递增地逼近它们．由于各因子都非负，乘积 <span class="math">f_n(U)g_n(V)</span> 也递增到 <span class="stop"><span class="math">f(U)g(V)</span>．</span>由单调收敛定理，</p>
<div class="math display">\E[f(U)g(V)]=\lim_n\E[f_n(U)]\E[g_n(V)] =\E[f(U)]\E[g(V)].</div>
<p>取 <span class="math">f(x)=g(x)=|x|</span>，得到 <span class="math">\E|UV|=\E|U|\E|V|&lt;\infty</span>，故 <span class="math">UV</span> 可积．再将两个因子分别写成正部与负部之差，得</p>
<div class="math display">UV=U^+V^+-U^+V^--U^-V^++U^-V^-.</div>
<p>逐项用非负情形的公式，得 <span class="math">(\E U^+-\E U^-)(\E V^+-\E V^-)</span>，即</p>
<div class="named mainformula"><span class="ename">独立且可积</span><div class="math display">\E[UV]=\E[U]\E[V].</div><span class="number">(32)</span></div>
<h3 class="tasks" id="tasks-e">习题<a href="#page-170">查看解答</a></h3>
<div class="question" id="task-e-1"><a href="#answer-e-1" aria-label="第 1 题解答">1</a><div>独立抛掷公平硬币两次．等概率选取一次观察，选择与结果独立．已知所选的一次为正面，求两次均为正面的概率，并与已知至少一次为正面的情形比较．</div></div>
<div class="question" id="task-e-2"><a href="#answer-e-2" aria-label="第 2 题解答">2</a><div>设 <span class="math">B_1,B_2</span> 为两次独立公平抛币的结果，<span class="stop"><span class="math">U=B_1+B_2-1</span>，</span><span class="stop"><span class="math">V=U^2</span>．</span>验证 <span class="math">\E[UV]=\E[U]\E[V]</span>，并判断 <span class="math">U,V</span> 是否独立．</div></div>
<div class="question" id="task-e-3"><a href="#answer-e-3" aria-label="第 3 题解答">3</a><div>选币后两次均为正面．将两次结果合并求出偏币的后验概率，再逐次更新验证．</div></div>
</div><div class="turn">
<a class="prev" href="#page-23">期望与勒贝格积分</a>
<a class="next" href="#page-38">条件期望与正交投影</a>
</div></section>
<section id="chapter-38" data-title="条件期望与正交投影" class="chapter lecture" style="--day:#5A25B9;--night:#C5A8FF">
<div id="page-38" class="banner" data-folio="38" style="background-image:url(banners/f.webp)"><p>概率论篇　·　38 至 45 页</p><h2>条件期望与正交投影</h2></div>
<div class="bodytext">
<p>独立抛掷一枚公平硬币两次，反面记为 <span class="stop"><span class="math">0</span>，</span>正面记为 <span class="stop"><span class="math">1</span>．</span>记两次结果为 <span class="stop"><span class="math">B_1,B_2</span>，</span>正面总数为 <span class="stop"><span class="math">X=B_1+B_2</span>．</span>第一次的结果不改变第二次出现正面的概率，却能用来预测总数．预测的改进可以用误差平方的平均值衡量．</p>
<p>尚未观察时，只能选一个常数 <span class="math">c</span> 作预测，误差为 <span class="stop"><span class="math">X-c</span>．</span>四个等可能的样本点 <span class="math">00,01,10,11</span> 上，<span class="math">X</span> 依次取 <span class="stop"><span class="math">0,1,1,2</span>．</span>因此<strong>均方误差</strong>为</p>
<div class="math display">\E[(X-c)^2]=\frac{c^2+2(1-c)^2+(2-c)^2}{4} =c^2-2c+\frac32=(c-1)^2+\frac12 .</div>
<p>取 <span class="math">c=1=\E X</span> 时，均方误差最小，等于 <span class="stop"><span class="math">1/2</span>．</span>此时 <span class="math">00,11</span> 的预测误差分别是 <span class="stop"><span class="math">-1,1</span>，</span>两者恰好分属第一次为反面和第一次为正面的两组．</p>
<h3 id="section-f-38-1">根据第一次的结果预测</h3>
<p>只观察 <span class="math">B_1</span> 时，无法区分 <span class="math">00</span> 和 <span class="stop"><span class="math">01</span>，</span>只能给出同一个预测值，记为 <span class="stop"><span class="math">a</span>．</span>同理，<span class="math">10</span> 和 <span class="math">11</span> 对应的预测值也相同，记为 <span class="stop"><span class="math">b</span>．</span>两组内的实际值分别为 <span class="math">0,1</span> 和 <span class="stop"><span class="math">1,2</span>，</span>每组中两个结果等可能．对各组的均方误差配方，得</p>
<div class="math display">\begin{aligned} B_1=0\quad &amp;\frac{a^2+(1-a)^2}{2}=\frac14+(a-\tfrac12)^2,\\ B_1=1\quad &amp;\frac{(1-b)^2+(2-b)^2}{2}=\frac14+(b-\tfrac32)^2 . \end{aligned}</div>
<p>两组的概率各为 <span class="stop"><span class="math">1/2</span>，</span>总均方误差是上面两式的平均值．取 <span class="math">a=1/2</span> 和 <span class="stop"><span class="math">b=3/2</span>，</span>两个平方项同时为零．最佳预测 <span class="math">B_1+1/2</span> 等于第一次的实际结果加上第二次结果的期望．</p>
<figure><button type="button" class="drawing" aria-label="放大条件期望与正交投影插图"><img width="1044" height="366" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/f-1.svg" data-day="fig/f-1.svg" data-night="fig/f-1-night.svg" alt="条件期望与正交投影插图"></button><figcaption><b>图 18</b> 红点是实际值，空心圆是预测值，黄线长度是误差的绝对值．左图使用常数 <span class="stop"><span class="math">1</span>，</span>右图使用各组的平均值．右图四个误差的平方都是 <span class="stop"><span class="math">1/4</span>，</span>均方误差从 <span class="math">1/2</span> 减至 <span class="stop"><span class="math">1/4</span>．</span></figcaption></figure>
<div class="folio" id="page-39" data-folio="39"><a href="#page-39">第 39 页</a></div>
<h3 id="section-f-38-2">分组平均与投影矩阵</h3>
<p>无论怎样选取 <span class="stop"><span class="math">a,b</span>，</span>预测向量的前两项相等，后两项也相等．按 <span class="math">00,01,10,11</span> 排列，记实际值向量为 <span class="stop"><span class="math">x</span>，</span>预测向量为 <span class="stop"><span class="math">z</span>．</span>取矩阵 <span class="math">R</span> 的两列分别为事件 <span class="math">\{B_1=0\}</span> 和 <span class="math">\{B_1=1\}</span> 的示性向量，则</p>
<div class="math display">x=\begin{pmatrix}0\\1\\1\\2\end{pmatrix},\qquad R=\begin{pmatrix}\textcolor{cobalt}{1}&amp;0\\\textcolor{cobalt}{1}&amp;0\\0&amp;\textcolor{violet}{1}\\0&amp;\textcolor{violet}{1}\end{pmatrix},\qquad z=R\binom ab=\begin{pmatrix}a\\a\\b\\b\end{pmatrix}.</div>
<p>所有允许的预测向量恰好组成 <span class="math">R</span> 的列空间．把两组均方误差按各组概率加权，得</p>
<div class="math display">\frac14\|x-z\|^2=\frac14+\frac12(a-\tfrac12)^2+\frac12(b-\tfrac32)^2 .</div>
<p>左端是距离平方的四分之一．最佳预测就是这个平面上离 <span class="math">x</span> 最近的点．</p>
<p>记 <span class="stop"><span class="math">e=x-z</span>．</span>取组内平均值作预测时，第一组中 <span class="math">e_1+e_2=0+1-2a=0</span>，第二组中 <span class="math">e_3+e_4=1+2-2b=0</span>．这两个和正是 <span class="math">e</span> 与 <span class="math">R</span> 的两列的内积．因此 <span class="math">e</span> 和整个列空间正交．代入 <span class="math">z</span> 得</p>
<div class="named lineeq"><span class="ename">正规方程</span><div class="math display" data-narrow="\begin{gathered}R^{\mathsf T}e=0,\\[4pt] R^{\mathsf T}R\binom ab=R^{\mathsf T}x.\end{gathered}">R^{\mathsf T}e=0,\qquad R^{\mathsf T}R\binom ab=R^{\mathsf T}x.</div><span class="number">(33)</span></div>
<p>两列正交，长度平方都是 <span class="stop"><span class="math">2</span>，</span>所以 <span class="math">R^{\mathsf T}R=2I</span>．右端为 <span class="math">(1,3)^{\mathsf T}</span>，除以 <span class="math">2</span> 得到两组平均值．左乘 <span class="math">R</span> 将它们分别填回各组，所得预测为 <span class="stop"><span class="math">Qx</span>，</span>其中</p>
<div class="named mainformula"><span class="ename">投影矩阵</span><div class="math display">Q=R(R^{\mathsf T}R)^{-1}R^{\mathsf T}=\tfrac12 RR^{\mathsf T}.</div><span class="number">(34)</span></div>
<figure><button type="button" class="drawing" aria-label="放大条件期望与正交投影插图"><img width="948" height="330" style="max-width:91.6%" loading="lazy" decoding="async" src="fig/f-2.svg" data-day="fig/f-2.svg" data-night="fig/f-2-night.svg" alt="条件期望与正交投影插图"></button><figcaption><b>图 19</b> 矩阵 <span class="math">Q</span> 的两个有色方块分别计算组内平均值．对组内相等的数再取平均，结果不变，故 <span class="stop"><span class="math">Q^2=Q</span>．</span>对残差取组内平均，得到 <span class="stop"><span class="math">Q(x-Qx)=0</span>．</span></figcaption></figure>
<div class="folio" id="page-40" data-folio="40"><a href="#page-40">第 40 页</a></div>
<h3 id="section-f-38-3">概率不等时的组内平均</h3>
<p>将 <span class="math">00,01,10,11</span> 的概率从 <span class="math">1/4</span> 改为 <span class="math">p_1,p_2,p_3,p_4</span>．若 <span class="stop"><span class="math">p_1+p_2&gt;0</span>，</span>第一组对均方误差的贡献为</p>
<div class="math display">p_1(0-a)^2+p_2(1-a)^2 =(p_1+p_2)\left(a-\frac{p_2}{p_1+p_2}\right)^2+\frac{p_1p_2}{p_1+p_2}.</div>
<p>故最佳预测为 <span class="math">a=p_2/(p_1+p_2)</span>．第二组中 <span class="math">X</span> 取 <span class="stop"><span class="math">1,2</span>，</span>减去 <span class="math">1</span> 后可用同一公式．若 <span class="stop"><span class="math">p_3+p_4&gt;0</span>，</span>则 <span class="math">b=1+p_4/(p_3+p_4)</span>．</p>
<p>例如，正面概率为 <span class="math">3/4</span> 时，独立抛掷两次，四种结果的概率为 <span class="stop"><span class="math">(1,3,3,9)/16</span>．</span>代入两式，得</p>
<div class="math display" data-narrow="\begin{gathered}a=\frac{3}{1+3}=\tfrac34,\\[4pt] b=1+\frac9{3+9}=\tfrac74 .\end{gathered}">a=\frac{3}{1+3}=\tfrac34,\qquad b=1+\frac9{3+9}=\tfrac74 .</div>
<p>第一组的残差之和为 <span class="math">-3/4+1/4=-1/2</span>．由 <span class="math">(p_1+p_2)a=p_2</span>，加权后有 <span class="math">p_1(0-a)+p_2(1-a)=0</span>．第二组的加权和也为零．记 <span class="math">D=\operatorname{diag}(p_1,p_2,p_3,p_4)</span>，残差向量为 <span class="stop"><span class="math">e</span>，</span>则</p>
<div class="named lineeq"><span class="ename">加权正规方程</span><div class="math display">R^{\mathsf T}De=\binom{p_1e_1+p_2e_2}{p_3e_3+p_4e_4}=\binom00 .</div><span class="number">(35)</span></div>
<h3 id="section-f-38-4">组内积分保持不变</h3>
<p>记 <span class="math">A_i=\{B_1=i\}</span>，<span class="math">Y</span> 为最佳预测，<span class="math">\int_A X\,d\P=\E[X\ind A]</span> 为 <span class="math">X</span> 在 <span class="math">A</span> 内的加权和．由加权残差之和为零，得</p>
<div class="math display" data-narrow="\begin{gathered}\int_{A_i} X\,d\P=\int_{A_i} Y\,d\P,\\[4pt] i=0,1 .\end{gathered}">\int_{A_i} X\,d\P=\int_{A_i} Y\,d\P,\qquad i=0,1 .</div>
<figure><button type="button" class="drawing" aria-label="放大条件期望与正交投影插图"><img width="1068" height="330" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/f-3.svg?v=2" data-day="fig/f-3.svg?v=2" data-night="fig/f-3-night.svg?v=2" alt="左图柱高表示正面总数，右图柱高表示预测值．柱宽为样本点的概率，两图中蓝色面积都为 3/16，紫色面积都为 21/16．"></button><figcaption><b>图 20</b> 柱宽表示样本点的概率，柱高表示实际值或预测值．蓝色两柱的总面积为 <span class="math">0+3/16=(4/16)(3/4)</span>．紫色两柱的总面积为 <span class="math">(3+18)/16=(12/16)(7/4)</span>．</figcaption></figure>
<p>两组积分相加得 <span class="math">\E Y=\E X=24/16</span>．因此，在 <span class="math">\sigma(B_1)=\{\varnothing,A_0,A_1,\Omega\}</span> 中的每个事件上，预测值与实际值的积分都相等．</p>
<div class="folio" id="page-41" data-folio="41"><a href="#page-41">第 41 页</a></div>
<h3 id="section-f-38-5">由有限划分构造条件期望</h3>
<p>两组上积分相等还不能确定预测值，因为取 <span class="math">Y=X</span> 也满足这些等式，实际总数却不能由第一次的结果确定．还需要限制 <span class="math">Y</span> 只能依赖已有的观测．</p>
<p>设观测所能确定的事件组成 <span class="math">\F</span> 的子 <span class="math">\sigma</span> 代数 <span class="stop"><span class="math">\G</span>．</span>例如，只记录第一次抛掷的结果时，<span class="math">\G=\sigma(B_1)</span>．若观测能确定 <span class="math">Y</span> 的值，就能确定 <span class="math">Y</span> 是否落入任一博雷尔集，即 <span class="math">Y</span> 是 <span class="math">\G</span> 可测的．</p>
<div class="key">设 <span class="math">\E|X|&lt;\infty</span>．可积的随机变量 <span class="math">Y</span> 称为给定 <span class="math">\G</span> 时 <span class="math">X</span> 的<strong>条件期望</strong>，记为 <span class="stop"><span class="math">\E[X\mid\G]</span>，</span>如果 <span class="math">Y</span> 是 <span class="math">\G</span> 可测的，并且对每个 <span class="math">A\in\G</span> 都有 <span class="math">\int_A Y\,d\P=\int_A X\,d\P</span>．</div>
<p>设 <span class="math">C_1,\ldots,C_r</span> 两两不交，并集为 <span class="stop"><span class="math">\Omega</span>，</span>且 <span class="math">\G</span> 由这个划分生成．此时 <span class="math">\G</span> 中的每个事件都是若干组的并．如果 <span class="math">Y</span> 在一组内取两个不同的值，在两值之间取一个数 <span class="stop"><span class="math">t</span>，</span>事件 <span class="math">\{Y\le t\}</span> 就只包含这组的一部分，因而不属于 <span class="stop"><span class="math">\G</span>．</span>所以 <span class="math">Y</span> 在每组上必为常数．</p>
<p>记 <span class="math">Y</span> 在 <span class="math">C_i</span> 上的值为 <span class="stop"><span class="math">y_i</span>．</span>把 <span class="math">A=C_i</span> 代入积分等式，得到</p>
<div class="math display">y_i\P(C_i)=\E[X\ind{C_i}] .</div>
<p>在正概率的组上，两边同除以 <span class="math">\P(C_i)</span> 就能求出 <span class="stop"><span class="math">y_i</span>．</span>在零概率的组上，等式两边恒为零，可取 <span class="stop"><span class="math">y_i=0</span>．</span>由此构造出</p>
<div class="named mainformula"><span class="ename">分组公式</span><div class="math display">Y=\sum_{i:\,\P(C_i)&gt;0}\frac{\E[X\ind{C_i}]}{\P(C_i)}\,\ind{C_i}.</div><span class="number">(36)</span></div>
<p>每一项的系数有限，因为 <span class="math">|\E[X\ind{C_i}]|\le\E|X|&lt;\infty</span>．因此 <span class="math">Y</span> 是有界的简单函数，可积且 <span class="math">\G</span> 可测．对组成 <span class="math">A</span> 的各组分别写出积分等式再相加，便得到定义对每个 <span class="math">A\in\G</span> 所要求的等式．</p>
<h4>条件概率</h4>
<p>将事件的示性函数作为待预测的量，条件期望就给出了条件概率．对任意事件 <span class="stop"><span class="math">D\in\F</span>，</span>取 <span class="stop"><span class="math">X=\ind D</span>，</span>定义 <span class="math">\P(D\mid\G)=\E[\ind D\mid\G]</span>．由于 <span class="math">\ind D\ind{C_i}=\ind{D\cap C_i}</span>，上式在每个正概率的组上给出</p>
<div class="math display">\P(D\mid\G)=\frac{\P(D\cap C_i)}{\P(C_i)}\quad\text{在 }C_i\text{ 上}.</div>
<p>给定一组，右端是一个数．给定整个划分，各组的条件概率就组成一个随机变量．例如，预测两次均为正面的事件时，观察到首次反面，这个值为零，观察到首次正面，它就等于第二次出现正面的条件概率．</p>
<div class="folio" id="page-42" data-folio="42"><a href="#page-42">第 42 页</a></div>
<h3 id="section-f-38-6">一般情形的存在性与唯一性</h3>
<p>设 <span class="math">U</span> 在 <span class="math">(0,1)</span> 上均匀分布，观测到 <span class="math">U</span> 后，<span class="math">U^2</span> 也就完全确定了．若用分组公式计算 <span class="math">\E[U^2\mid\sigma(U)]</span>，每一组 <span class="math">\{U=u\}</span> 的概率都是零，分子和分母同时为零．积分等式却可以直接验证，取 <span class="math">Y=U^2</span> 就满足定义．</p>
<p>对任意连续分布的观测量，单点概率都是零．要在一般的 <span class="math">\G</span> 上构造条件期望，可以把各个可观测事件上的积分看成一个集合函数．</p>
<p>先设 <span class="math">X\ge 0</span> 且 <span class="math">\E X&lt;\infty</span>．在可测空间 <span class="math">(\Omega,\G)</span> 上定义</p>
<div class="math display">\mu(A)=\P(A),\qquad \nu(A)=\int_A X\,d\P,\qquad A\in\G .</div>
<p>其中 <span class="math">\mu</span> 是原概率测度在 <span class="math">\G</span> 上的限制．若 <span class="math">A_1,A_2,\ldots</span> 两两不交，则 <span class="math">X\sum_{i=1}^n\ind{A_i}</span> 单调递增到 <span class="math">X\ind{\cup_i A_i}</span>．由单调收敛定理，</p>
<div class="math display">\nu\Bigl(\bigcup_{i=1}^{\infty}A_i\Bigr)=\lim_n\sum_{i=1}^n\nu(A_i).</div>
<p>因此 <span class="math">\nu</span> 是测度，且 <span class="math">\nu(\Omega)=\E X&lt;\infty</span>．在 <span class="math">\mu(A)=0</span> 的事件上，<span class="math">X</span> 的积分为零，所以 <span class="math">\nu</span> 对 <span class="math">\mu</span> 绝对连续．</p>
<p>这里引用拉东与尼科迪姆定理的有限测度形式．若同一可测空间上的两个有限测度满足 <span class="math">\nu</span> 对 <span class="math">\mu</span> 绝对连续，则存在非负可测函数 <span class="stop"><span class="math">Y</span>，</span>使得</p>
<div class="math display" data-narrow="\begin{gathered}\nu(A)=\int_A Y\,d\mu\\[4pt]\text{对每个 }A\in\G\text{ 成立}.\end{gathered}">\nu(A)=\int_A Y\,d\mu\qquad\text{对每个 }A\in\G\text{ 成立}.</div>
<p>定理所用的可测空间是 <span class="stop"><span class="math">(\Omega,\G)</span>，</span>因此 <span class="math">Y</span> 是 <span class="math">\G</span> 可测的．对 <span class="math">\G</span> 中事件的示性函数，按 <span class="math">\mu</span> 和按 <span class="math">\P</span> 所得的积分相同．用非负简单函数从下方逼近 <span class="stop"><span class="math">Y</span>，</span>可知对 <span class="math">Y</span> 的积分也相同．取 <span class="math">A=\Omega</span> 得 <span class="math">\E Y=\E X&lt;\infty</span>．这就验证了定义的全部条件．对一般可积的 <span class="stop"><span class="math">X</span>，</span>将 <span class="math">X^+</span> 与 <span class="math">X^-</span> 分别作上述构造，再将所得两个随机变量相减，积分之差就是 <span class="math">X</span> 的积分．</p>
<h4>唯一性</h4>
<p>设 <span class="math">Y,Y'</span> 都满足定义．若 <span class="math">Y</span> 在某些样本点上大于 <span class="stop"><span class="math">Y'</span>，</span>可测性保证这种差别也能由观测判定．具体地，对每个正整数 <span class="stop"><span class="math">m</span>，</span>事件 <span class="math">A_m=\{Y-Y'\ge1/m\}</span> 属于 <span class="stop"><span class="math">\G</span>，</span>故</p>
<div class="math display">0=\int_{A_m}(Y-Y')\,d\P\ \ge\ \frac1m\P(A_m) .</div>
<p>于是每个 <span class="math">A_m</span> 都是零概率事件．任意正数都不小于某个 <span class="stop"><span class="math">1/m</span>，</span>所以 <span class="math">\{Y&gt;Y'\}=\bigcup_m A_m</span> 的概率为零．交换 <span class="math">Y,Y'</span> 得到 <span class="math">\P(Y'&gt;Y)=0</span>．因此条件期望在几乎处处相等的意义下唯一．</p>
<div class="folio" id="page-43" data-folio="43"><a href="#page-43">第 43 页</a></div>
<h3 id="section-f-38-7">逐次取条件期望</h3>
<p>按第一次的结果分组，正面总数的最佳预测分别是 <span class="math">1/2</span> 和 <span class="stop"><span class="math">3/2</span>．</span>若不再区分两组，把这两个数取平均，恰好又得到原来的常数预测 <span class="stop"><span class="math">1</span>．</span></p>
<p>一般地，设 <span class="math">X</span> 可积，<span class="math">\mathcal H\subseteq\G\subseteq\F</span>．记 <span class="math">Y=\E[X\mid\G]</span>，<span class="math">W=\E[Y\mid\mathcal H]</span>．第二次取条件期望保证 <span class="math">W</span> 可积且 <span class="math">\mathcal H</span> 可测．对任意 <span class="math">A\in\mathcal H</span>，</p>
<div class="math display">\int_A W\,d\P=\int_A Y\,d\P=\int_A X\,d\P .</div>
<p>第一个等号来自 <span class="math">W</span> 的定义．第二个等号用到了 <span class="stop"><span class="math">A\in\G</span>，</span>这正是要求 <span class="math">\mathcal H\subseteq\G</span> 的原因．所以 <span class="math">W</span> 满足给定 <span class="math">\mathcal H</span> 时 <span class="math">X</span> 的条件期望的定义．由唯一性，几乎处处有</p>
<div class="named mainformula"><span class="ename">塔式性质</span><div class="math display">\E[\E[X\mid\G]\mid\mathcal H]=\E[X\mid\mathcal H].</div><span class="number">(37)</span></div>
<p>取 <span class="math">\mathcal H=\{\varnothing,\Omega\}</span>，任何 <span class="math">\mathcal H</span> 可测的实随机变量都是常数，由 <span class="math">\Omega</span> 上的积分等式可知这个常数是原变量的期望．在公平硬币的例子中，两组的概率各为 <span class="stop"><span class="math">1/2</span>，</span>故</p>
<div class="math display">\E Y=\tfrac12\cdot\tfrac12+\tfrac12\cdot\tfrac32=1=\E X .</div>
<h3 id="section-f-38-8">残差与有界随机变量的乘积</h3>
<p>在抛币的例子中，残差与两个示性向量都正交，因而与它们的任意线性组合正交．对于一般的 <span class="stop"><span class="math">\G</span>，</span>仍记 <span class="math">Y=\E[X\mid\G]</span>，<span class="stop"><span class="math">R_0=X-Y</span>．</span>由定义，<span class="math">R_0</span> 可积，对每个 <span class="math">A\in\G</span> 都有 <span class="math">\E[R_0\ind A]=0</span>．若 <span class="math">S=\sum_i c_i\ind{A_i}</span> 是 <span class="math">\G</span> 可测的简单函数，则</p>
<div class="math display">\E[R_0 S]=\sum_i c_i\E[R_0\ind{A_i}]=0 .</div>
<p>设 <span class="math">Z</span> 是任意有界的 <span class="math">\G</span> 可测随机变量．把它的取值范围分成有限个长度不超过 <span class="math">1/n</span> 的小区间，各区间用左端点代替其中的值，得到简单函数 <span class="stop"><span class="math">S_n</span>．</span>各区间的原像都在 <span class="math">\G</span> 中，且 <span class="math">|Z-S_n|\le1/n</span>．因此</p>
<div class="math display">|\E[R_0 Z]|=|\E[R_0(Z-S_n)]|\le\frac{\E|R_0|}{n}.</div>
<p>左端与 <span class="math">n</span> 无关，右端趋于零，故对所有这样的 <span class="math">Z</span> 都有</p>
<div class="named lineeq"><span class="ename">乘积等式</span><div class="math display">\E[XZ]=\E[YZ],\qquad Y=\E[X\mid\G].</div><span class="number">(38)</span></div>
<p>取 <span class="math">Z</span> 在两组上分别等于 <span class="stop"><span class="math">a,b</span>，</span>则 <span class="math">\E[(X-Y)Z]</span> 就是两组的残差积分分别乘以 <span class="math">a,b</span> 后的和．每组的积分都是零，所以任取 <span class="stop"><span class="math">a,b</span>，</span>这个和都为零．</p>
<div class="folio" id="page-44" data-folio="44"><a href="#page-44">第 44 页</a></div>
<h3 id="section-f-38-9">平方可积性与正交性</h3>
<p>比较 <span class="math">Y</span> 和 <span class="math">Z</span> 的均方误差，要算残差 <span class="math">X-Y</span> 与预测值之差 <span class="math">Y-Z</span> 的乘积的期望．即使 <span class="math">X</span> 平方可积，<span class="math">Y-Z</span> 也可能无界．设 <span class="math">\E[X^2]&lt;\infty</span>．在平方可积随机变量组成的空间 <span class="math">L^2</span> 中，把几乎处处相等的随机变量视为同一个元素，定义</p>
<div class="math display" data-narrow="\begin{gathered}\langle U,V\rangle=\E[UV],\\[4pt] \|U\|_2^2=\E[U^2].\end{gathered}">\langle U,V\rangle=\E[UV],\qquad \|U\|_2^2=\E[U^2].</div>
<p>由柯西不等式，<span class="math">\E|UV|\le\|U\|_2\|V\|_2</span>．取 <span class="math">V=1</span> 可知平方可积的随机变量也可积，故 <span class="math">Y=\E[X\mid\G]</span> 存在．其中可用 <span class="math">\G</span> 可测随机变量表示的元素组成子空间 <span class="stop"><span class="math">L^2(\G)</span>．</span></p>
<p>例如，公平硬币的四个样本点上，<span class="math">\E[UV]</span> 就是两个取值向量的内积除以 <span class="stop"><span class="math">4</span>．</span>两向量正交时，这个期望也为零．</p>
<h4>条件期望的长度</h4>
<p>若能在乘积等式中取 <span class="stop"><span class="math">Z=Y</span>，</span>就有 <span class="math">\E[Y^2]=\E[XY]</span>．为避开有界性限制，先取 <span class="math">T_n=Y\ind{\{|Y|\le n\}}</span>．它有界且 <span class="math">\G</span> 可测．当 <span class="math">|Y|\le n</span> 时，<span class="math">YT_n=T_n^2=Y^2</span>，其余点上两者都是零．于是</p>
<div class="math display">\|T_n\|_2^2=\E[YT_n]=\E[XT_n]\le\|X\|_2\|T_n\|_2 .</div>
<p>若 <span class="math">\|T_n\|_2&gt;0</span>，两边同除以 <span class="math">\|T_n\|_2</span> 得 <span class="math">\|T_n\|_2\le\|X\|_2</span>．若它等于零，这个不等式也成立．随着 <span class="math">n</span> 增大，<span class="math">T_n^2</span> 单调递增到 <span class="stop"><span class="math">Y^2</span>，</span>故由单调收敛定理，</p>
<div class="math display">\E[Y^2]=\lim_n\E[T_n^2]\le\E[X^2]&lt;\infty .</div>
<p>因此 <span class="stop"><span class="math">Y\in L^2(\G)</span>．</span>再由 <span class="math">(X-Y)^2\le 2X^2+2Y^2</span>，可知残差 <span class="math">X-Y</span> 也平方可积．</p>
<h4>去掉有界性限制</h4>
<p>要将正交关系推广到平方可积的预测量，可以先截断，再取极限．设 <span class="stop"><span class="math">Z\in L^2(\G)</span>，</span>取其 <span class="math">\G</span> 可测的代表．令 <span class="math">Z_n=Z\ind{\{|Z|\le n\}}</span>．每个 <span class="math">Z_n</span> 都有界，故 <span class="math">\E[(X-Y)Z_n]=0</span>．又有</p>
<div class="math display" data-narrow="\begin{gathered}|(X-Y)Z_n|\le |X-Y|\,|Z|,\\[4pt] \E[|X-Y|\,|Z|]\le\|X-Y\|_2\|Z\|_2&lt;\infty .\end{gathered}">|(X-Y)Z_n|\le |X-Y|\,|Z|,\qquad \E[|X-Y|\,|Z|]\le\|X-Y\|_2\|Z\|_2&lt;\infty .</div>
<p>由于 <span class="math">Z_n</span> 逐点收敛到 <span class="stop"><span class="math">Z</span>，</span>且上述可积上界与 <span class="math">n</span> 无关，支配收敛定理给出</p>
<div class="named mainformula"><span class="ename">正交性</span><div class="math display">\langle X-Y,Z\rangle=\lim_n\E[(X-Y)Z_n]=0 .</div><span class="number">(39)</span></div>
<p>残差与 <span class="math">L^2(\G)</span> 中的每个元素正交．在有限样本空间中，这正是加权正规方程给出的条件．</p>
<div class="folio" id="page-45" data-folio="45"><a href="#page-45">第 45 页</a></div>
<h3 id="section-f-38-10">均方误差的分解</h3>
<p>设 <span class="math">Y=\E[X\mid\G]</span>，<span class="math">Z</span> 是任意只依赖给定观测的平方可积预测．两者都属于 <span class="stop"><span class="math">L^2(\G)</span>．</span>用 <span class="math">Z</span> 代替 <span class="stop"><span class="math">Y</span>，</span>误差就从 <span class="math">X-Y</span> 变为 <span class="stop"><span class="math">(X-Y)+(Y-Z)</span>．</span>其中 <span class="math">Y-Z</span> 仍在这个子空间内，故与 <span class="math">X-Y</span> 正交．展开平方，交叉项的期望为零，得到</p>
<div class="math display" data-narrow="\begin{aligned} &amp;\E[(X-Z)^2] \\ &amp;=\E[(X-Y)^2]\\ &amp;\quad{}+2\E[(X-Y)(Y-Z)]\\ &amp;\quad{}+\E[(Y-Z)^2]\\ &amp;=\E[(X-Y)^2]+\E[(Y-Z)^2]. \end{aligned}">\begin{aligned} \E[(X-Z)^2] &amp;=\E[(X-Y)^2]+2\E[(X-Y)(Y-Z)]+\E[(Y-Z)^2]\\ &amp;=\E[(X-Y)^2]+\E[(Y-Z)^2]. \end{aligned}</div>
<p>第二行中最后一项非负，而且仅当 <span class="math">Z=Y</span> 几乎处处成立时为零．因此条件期望 <span class="math">Y</span> 是 <span class="math">X</span> 在 <span class="math">L^2(\G)</span> 上的<strong>正交投影</strong>，也是均方误差最小的预测．</p>
<figure><button type="button" class="drawing" aria-label="放大条件期望与正交投影插图"><img width="984" height="270" style="max-width:95.1%" loading="lazy" decoding="async" src="fig/f-4.svg" data-day="fig/f-4.svg" data-night="fig/f-4-night.svg" alt="条件期望与正交投影插图"></button><figcaption><b>图 21</b> 平面表示子空间 <span class="stop"><span class="math">L^2(\G)</span>．</span>红色直角边表示用 <span class="math">Y</span> 预测时的残差，蓝色直角边表示预测值之差．两条直角边的长度平方之和等于斜边的长度平方．</figcaption></figure>
<p>在公平硬币的例子中，令 <span class="stop"><span class="math">Z=1</span>，</span><span class="stop"><span class="math">Y=B_1+1/2</span>．</span>直接相减得</p>
<div class="math display">X-Y=B_2-\tfrac12,\qquad Y-Z=B_1-\tfrac12 .</div>
<p>两项都等可能地取 <span class="stop"><span class="math">\pm1/2</span>，</span>所以平方的期望各为 <span class="stop"><span class="math">1/4</span>．</span>常数预测的均方误差为 <span class="stop"><span class="math">1/2</span>．</span>观察第一次结果，恰能消除其中由第一次抛掷产生的 <span class="stop"><span class="math">1/4</span>．</span>剩下的误差 <span class="math">B_2-1/2</span> 只取决于第二次抛掷，与第一次的结果独立．</p>
<h3 class="tasks" id="tasks-f">习题<a href="#page-172">查看解答</a></h3>
<div class="question" id="task-f-1"><a href="#answer-f-1" aria-label="第 1 题解答">1</a><div>将正面概率改为 <span class="stop"><span class="math">p</span>，</span>独立抛掷两次．求给定第一次结果时，正面总数的最佳均方预测和最小均方误差．</div></div>
<div class="question" id="task-f-2"><a href="#answer-f-2" aria-label="第 2 题解答">2</a><div>两次独立公平抛币中，取 <span class="math">\G=\sigma(B_1)</span>，<span class="math">\mathcal H=\sigma(B_2)</span>．比较 <span class="math">\E[\E[B_2\mid\G]\mid\mathcal H]</span> 和 <span class="math">\E[B_2\mid\mathcal H]</span>，指出塔式性质所需的条件．</div></div>
<div class="question" id="task-f-3"><a href="#answer-f-3" aria-label="第 3 题解答">3</a><div>在单位正方形内均匀取点 <span class="stop"><span class="math">(U,V)</span>．</span>求 <span class="math">\P(V\le U\mid\sigma(U))</span> 及 <span class="stop"><span class="math">\P(V\le U)</span>．</span></div></div>
<div class="try"><a href="../../labs/probability/">概率实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-31">独立性与贝叶斯公式</a>
<a class="next" href="#page-46">随机变量的收敛方式</a>
</div></section>
<section id="chapter-46" data-title="随机变量的收敛方式" class="chapter lecture" style="--day:#2244BF;--night:#99B7FF">
<div id="page-46" class="banner" data-folio="46" style="background-image:url(banners/g.webp)"><p>概率论篇　·　46 至 51 页</p><h2>随机变量的收敛方式</h2></div>
<div class="bodytext">
<p>用零预测一个只取 <span class="math">0,1</span> 的随机变量，预测错误时平方误差为 <span class="stop"><span class="math">1</span>，</span>预测正确时为 <span class="stop"><span class="math">0</span>．</span>因此均方误差恰好等于预测错误的概率．在 <span class="math">[0,1)</span> 上按均匀分布取一个样本点 <span class="stop"><span class="math">\omega</span>，</span>用同一个 <span class="math">\omega</span> 确定下图中两列绝对误差 <span class="math">X_n,Y_n</span> 的全部取值．</p>
<p>图中第 <span class="math">n</span> 行的有色区间表示第 <span class="math">n</span> 项取 <span class="math">1</span> 的范围，区间外取 <span class="stop"><span class="math">0</span>．</span>各区间均左闭右开．第 <span class="math">k</span> 组有 <span class="math">2^k</span> 行，从 <span class="math">k=0</span> 开始编号．同组各行颜色相同．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量的收敛方式插图"><img width="1041" height="537" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/g-1.svg" data-day="fig/g-1.svg" data-night="fig/g-1-night.svg" alt="随机变量的收敛方式插图"></button><figcaption><b>图 22</b> 两图同一行的有色区间等长．在 <span class="math">\omega=1/3</span> 处，前十项中 <span class="math">X_1,X_2,X_5,X_{10}</span> 取 <span class="stop"><span class="math">1</span>，</span>而 <span class="math">Y_n</span> 只在 <span class="math">n=1,2</span> 时取 <span class="stop"><span class="math">1</span>．</span>黄点标出这些位置．</figcaption></figure>
<p>前两组共有 <span class="math">1+2=3</span> 行．第 <span class="math">2</span> 组占第 <span class="math">4</span> 至 <span class="math">7</span> 行，左图的四个区间依次为</p>
<div class="math display">[0,\tfrac14),\quad [\tfrac14,\tfrac24),\quad [\tfrac24,\tfrac34),\quad [\tfrac34,1).</div>
<p>其中只有第二个区间包含 <span class="stop"><span class="math">1/3</span>，</span>所以 <span class="stop"><span class="math">X_5(1/3)=1</span>．</span>右图这四行都取区间 <span class="stop"><span class="math">[0,1/4)</span>，</span>故在 <span class="math">1/3</span> 处四项都为 <span class="stop"><span class="math">0</span>．</span></p>
<p>由均匀分布，每项取 <span class="math">1</span> 的概率等于有色区间的长度．</p>
<div class="math display" data-narrow="\begin{array}{rccccccccc} n&amp;1&amp;2&amp;3&amp;4&amp;5&amp;6&amp;7&amp;8&amp;\cdots\\[2pt] \P(X_n{=}1)&amp;1&amp;1/2&amp;1/2&amp;1/4&amp;1/4&amp;1/4&amp;1/4&amp;1/8&amp;\cdots\\ \P(Y_n{=}1)&amp;1&amp;1/2&amp;1/2&amp;1/4&amp;1/4&amp;1/4&amp;1/4&amp;1/8&amp;\cdots \end{array}">\begin{array}{rccccccccc} n&amp;1&amp;2&amp;3&amp;4&amp;5&amp;6&amp;7&amp;8&amp;\cdots\\[2pt] \P(X_n=1)&amp;1&amp;1/2&amp;1/2&amp;1/4&amp;1/4&amp;1/4&amp;1/4&amp;1/8&amp;\cdots\\ \P(Y_n=1)&amp;1&amp;1/2&amp;1/2&amp;1/4&amp;1/4&amp;1/4&amp;1/4&amp;1/8&amp;\cdots \end{array}</div>
<p>两列对应项的分布相同，预测错误的概率都趋于零．沿同一条竖线看，左图每组都有一次错误，右图在 <span class="math">1/3</span> 处从第 <span class="math">3</span> 行起就再也没有错误．</p>
<div class="folio" id="page-47" data-folio="47"><a href="#page-47">第 47 页</a></div>
<h3 id="section-g-46-1">依概率收敛与几乎处处收敛</h3>
<p>表中每个概率只涉及一次预测．要把这种比较用于任意实随机变量，须规定能容许多大的误差．例如，若容许的误差为 <span class="stop"><span class="math">1/2</span>，</span>两列中误差超过限度的概率正是表中所列的数．</p>
<p>设 <span class="math">X_n</span> 和 <span class="math">X</span> 是同一概率空间上的实随机变量，记误差的绝对值为 <span class="stop"><span class="math">D_n=|X_n-X|</span>．</span>若对每个固定的 <span class="math">\varepsilon&gt;0</span>，误差超过 <span class="math">\varepsilon</span> 的概率都趋于零，就称 <span class="math">X_n</span> <strong>依概率收敛</strong>到 <span class="stop"><span class="math">X</span>．</span></p>
<div class="named mainformula"><span class="ename">依概率收敛</span><div class="math display" data-narrow="\begin{gathered}\lim_{n\to\infty}\P(D_n&gt;\varepsilon)=0\\[4pt](\varepsilon&gt;0).\end{gathered}">\lim_{n\to\infty}\P(D_n&gt;\varepsilon)=0\qquad(\varepsilon&gt;0).</div><span class="number">(40)</span></div>
<p>在区间的例子中，第 <span class="math">0</span> 组只有第 <span class="math">1</span> 行．当 <span class="math">k\ge1</span> 时，第 <span class="math">k</span> 组之前共有 <span class="math">1+2+\cdots+2^{k-1}=2^k-1</span> 行．因此第 <span class="math">k</span> 组从第 <span class="math">2^k</span> 行开始，到第 <span class="math">2^{k+1}-1</span> 行结束．把行号写成 <span class="stop"><span class="math">n=2^k+j</span>，</span>其中 <span class="math">0\le j&lt;2^k</span>．两列的第 <span class="math">n</span> 项分别是</p>
<div class="math display" data-narrow="\begin{gathered}X_n=\ind{[j/2^k,(j+1)/2^k)},\\[4pt] Y_n=\ind{[0,1/2^k)}.\end{gathered}">X_n=\ind{[j/2^k,(j+1)/2^k)},\qquad Y_n=\ind{[0,1/2^k)}.</div>
<p>以零为极限考察这两列误差．当 <span class="math">0&lt;\varepsilon&lt;1</span> 时，误差超过 <span class="math">\varepsilon</span> 恰好是示性函数取 <span class="math">1</span> 的事件，所以</p>
<div class="named lineeq"><span class="ename">第 <span class="math">k</span> 组</span><div class="math display">\P(|X_n|&gt;\varepsilon)=\P(|Y_n|&gt;\varepsilon)=2^{-k}.</div><span class="number">(41)</span></div>
<p>当 <span class="math">\varepsilon\ge1</span> 时，两边的概率都是零．随着 <span class="math">n</span> 增大，组号 <span class="math">k</span> 也趋于无穷，因此两列都依概率收敛到零．</p>
<h3 id="section-g-46-2">固定样本点后的极限</h3>
<p>在同一条记录上，只取 <span class="math">0,1</span> 的误差趋于零，等价于从某一项起再也没有错误．最后一次出错的时刻可以随样本点而变．一般地，若除去一个零概率集合后，每个 <span class="math">\omega</span> 都满足 <span class="math">X_n(\omega)</span> 趋于 <span class="stop"><span class="math">X(\omega)</span>，</span>就称 <span class="math">X_n</span> <strong>几乎处处收敛</strong>到 <span class="stop"><span class="math">X</span>，</span>也称几乎必然收敛到 <span class="stop"><span class="math">X</span>．</span></p>
<div class="named mainformula"><span class="ename">几乎处处收敛</span><div class="math display">\P\bigl(\{\omega\mid\lim_{n\to\infty}D_n(\omega)=0\}\bigr)=1.</div><span class="number">(42)</span></div>
<p>左图每组内的区间恰好将 <span class="math">[0,1)</span> 分割一次．例如第 <span class="math">3</span> 组有八段，<span class="math">1/3</span> 属于 <span class="stop"><span class="math">[2/8,3/8)</span>，</span>对应 <span class="stop"><span class="math">n=8+2=10</span>．</span>对任意 <span class="stop"><span class="math">\omega</span>，</span>每组恰有一项为 <span class="stop"><span class="math">1</span>，</span>从第 <span class="math">1</span> 组起每组也至少有一项为 <span class="stop"><span class="math">0</span>．</span>于是 <span class="math">X_n(\omega)</span> 中有无穷多个 <span class="math">1</span> 和无穷多个 <span class="stop"><span class="math">0</span>，</span>处处没有极限．</p>
<p>右图中，对任意 <span class="stop"><span class="math">\omega&gt;0</span>，</span>取 <span class="math">K</span> 使 <span class="math">2^{-K}\le\omega</span>．从第 <span class="math">K</span> 组起，所有区间都不含 <span class="stop"><span class="math">\omega</span>．</span>只有在 <span class="math">\omega=0</span> 处，各项恒为 <span class="stop"><span class="math">1</span>．</span>单点 <span class="math">\{0\}</span> 的概率为零，所以 <span class="math">Y_n</span> 几乎处处收敛到零．</p>
<div class="folio" id="page-48" data-folio="48"><a href="#page-48">第 48 页</a></div>
<h3 id="section-g-46-3">单项误差与此后各项的误差</h3>
<p>两图在第 <span class="math">4</span> 行出错的概率都是 <span class="stop"><span class="math">1/4</span>．</span>从第 <span class="math">4</span> 行起至少错一次的概率，须对各行出错的事件取并集后再算．设 <span class="stop"><span class="math">D_n=|X_n-X|</span>．</span>给定 <span class="math">\varepsilon&gt;0</span>，记</p>
<div class="math display" data-narrow="\begin{gathered}A_N=\{D_N&gt;\varepsilon\},\\[4pt] H_N=\bigcup_{n=N}^\infty A_n .\end{gathered}">A_N=\{D_N&gt;\varepsilon\},\qquad H_N=\bigcup_{n=N}^\infty A_n .</div>
<p><span class="math">A_N</span> 表示第 <span class="math">N</span> 项的误差超过 <span class="stop"><span class="math">\varepsilon</span>，</span><span class="math">H_N</span> 表示从第 <span class="math">N</span> 项起至少有一项误差超过 <span class="stop"><span class="math">\varepsilon</span>．</span>在两列示性函数的例子中，取 <span class="stop"><span class="math">X=0</span>，</span><span class="math">\varepsilon=1/2</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量的收敛方式插图"><img width="1020" height="159" style="max-width:98.6%" loading="lazy" decoding="async" src="fig/g-2.svg" data-day="fig/g-2.svg" data-night="fig/g-2-night.svg" alt="随机变量的收敛方式插图"></button><figcaption><b>图 23</b> 紫色表示第 <span class="math">4</span> 项取 <span class="math">1</span> 的区间，绿色表示从第 <span class="math">4</span> 项起所有取 <span class="math">1</span> 的区间的并集．左图第 <span class="math">4</span> 至 <span class="math">7</span> 项的区间已经覆盖 <span class="stop"><span class="math">[0,1)</span>，</span>右图第 <span class="math">4</span> 项的区间包含其后所有区间．</figcaption></figure>
<p>对移动区间，无论 <span class="math">N</span> 多大，第 <span class="math">N</span> 行之后都还有完整的一组，故 <span class="stop"><span class="math">\P(H_N)=1</span>．</span>对左端点固定的区间，各行区间逐次缩小，故 <span class="stop"><span class="math">H_N=A_N</span>，</span>从第 <span class="math">N</span> 项起至少出现一次非零值的概率 <span class="math">\P(H_N)</span> 趋于零．</p>
<h4>几乎处处收敛推出依概率收敛</h4>
<p>因为 <span class="math">H_N=A_N\cup H_{N+1}</span>，所以 <span class="math">H_{N+1}\subseteq H_N</span>．同时属于所有 <span class="stop"><span class="math">H_N</span>，</span>等价于无论 <span class="math">N</span> 多大，总有 <span class="math">n\ge N</span> 使 <span class="math">D_n&gt;\varepsilon</span>．即</p>
<div class="math display">\bigcap_{N=1}^\infty H_N=\{D_n&gt;\varepsilon\text{ 发生无穷多次}\}.</div>
<p>若 <span class="math">D_n(\omega)</span> 趋于零，上述不等式在这个样本点上只能成立有限次．因此几乎处处收敛时，交集的概率为零．由概率的上连续性，</p>
<div class="math display" data-narrow="\begin{gathered}0\le \P(A_N)\le \P(H_N),\\[4pt] \lim_N\P(H_N)=\P\Bigl(\bigcap_N H_N\Bigr)=0 .\end{gathered}">0\le \P(A_N)\le \P(H_N),\qquad \lim_N\P(H_N)=\P\Bigl(\bigcap_N H_N\Bigr)=0 .</div>
<p>这对任意 <span class="math">\varepsilon&gt;0</span> 都成立，故 <span class="math">X_n</span> 依概率收敛到 <span class="stop"><span class="math">X</span>．</span></p>
<h4>由误差超过限度的次数判定收敛</h4>
<p>只需对每个正整数 <span class="stop"><span class="math">m</span>，</span>取 <span class="math">\varepsilon=1/m</span> 验证 <span class="math">\P(H_N)</span> 趋于零．此时对每个 <span class="stop"><span class="math">m</span>，</span>误差无穷多次超过 <span class="math">1/m</span> 的事件概率为零．反之，若某点处误差不趋于零，就有某个 <span class="math">\delta&gt;0</span> 使 <span class="math">D_n\ge\delta</span> 对无穷多个 <span class="math">n</span> 成立．取 <span class="math">m</span> 使 <span class="math">1/m&lt;\delta</span>，在这些项上就有 <span class="stop"><span class="math">D_n&gt;1/m</span>．</span>故不收敛到零的事件正是上述事件的可列并，因而可测且概率为零．</p>
<div class="folio" id="page-49" data-folio="49"><a href="#page-49">第 49 页</a></div>
<h3 id="section-g-46-4">均方收敛与大误差的概率</h3>
<p>示性函数的平方等于自身，所以用零预测时，均方误差等于出错的概率．一般的误差有大有小，知道均方误差也能估计大误差发生的概率．设 <span class="math">X_n</span> 和 <span class="math">X</span> 的二阶矩都有限．若均方误差趋于零，就称 <span class="math">X_n</span> <strong>均方收敛</strong>到 <span class="stop"><span class="math">X</span>，</span>也称在 <span class="math">L^2</span> 中收敛到 <span class="stop"><span class="math">X</span>．</span></p>
<div class="named mainformula"><span class="ename">均方收敛</span><div class="math display">\lim_n\|X_n-X\|_2^2=\lim_n\E[(X_n-X)^2]=0.</div><span class="number">(43)</span></div>
<p>例如，若 <span class="math">\E[D_n^2]=0.0001</span>，则在 <span class="math">D_n&gt;0.1</span> 的事件上，平方误差至少为 <span class="stop"><span class="math">0.01</span>．</span>仅这个事件对均方误差的贡献就不小于 <span class="math">0.01\,\P(D_n&gt;0.1)</span>，故 <span class="math">\P(D_n&gt;0.1)\le0.0001/0.01=0.01</span>．</p>
<p>一般地，若 <span class="math">D_n&gt;\varepsilon</span>，则 <span class="math">D_n^2\ge\varepsilon^2</span>．在其余样本点上，<span class="stop"><span class="math">D_n^2\ge0</span>．</span>合并两种情形，取期望，再除以 <span class="math">\varepsilon^2</span>，得到</p>
<div class="named lineeq"><span class="ename">误差估计</span><div class="math display" data-narrow="\begin{gathered}\varepsilon^2\ind{\{D_n&gt;\varepsilon\}}\le D_n^2,\\[4pt] \P(D_n&gt;\varepsilon)\le\frac{\E[D_n^2]}{\varepsilon^2}.\end{gathered}">\varepsilon^2\ind{\{D_n&gt;\varepsilon\}}\le D_n^2,\qquad \P(D_n&gt;\varepsilon)\le\frac{\E[D_n^2]}{\varepsilon^2}.</div><span class="number">(44)</span></div>
<p>固定 <span class="math">\varepsilon&gt;0</span>，若均方误差 <span class="math">\E[D_n^2]</span> 趋于零，则 <span class="math">\P(D_n&gt;\varepsilon)</span> 也趋于零．这就证明了均方收敛推出依概率收敛．</p>
<h3 id="section-g-46-5">均方收敛与几乎处处收敛的反例</h3>
<p>均方收敛仍容许同一个样本点上的误差反复变大．移动区间的例子中，<span class="math">X_n</span> 为示性函数，故 <span class="stop"><span class="math">X_n^2=X_n</span>．</span>于是</p>
<div class="math display">\E[X_5^2]=1/4,\qquad \E[X_{10}^2]=1/8,\qquad \E[X_n^2]=\P(X_n=1)=2^{-k}.</div>
<p>这里 <span class="math">2^k\le n&lt;2^{k+1}</span>．同理 <span class="math">\E[Y_n^2]=2^{-k}</span>．两列都均方收敛到零，但 <span class="math">X_n(\omega)</span> 在每个样本点上都没有极限．</p>
<p>要使误差几乎处处趋于零，而均方误差保持不变，可以缩短区间，同时增大区间内的误差．在 <span class="math">[0,1)</span> 上取均匀概率．设 <span class="math">Z_n</span> 在 <span class="math">[0,1/n)</span> 上取值 <span class="stop"><span class="math">a_n</span>，</span>其余地方取零．要使 <span class="stop"><span class="math">a_n^2/n=1</span>，</span>取 <span class="math">a_n=\sqrt n</span> 即可．对每个 <span class="stop"><span class="math">\omega&gt;0</span>，</span>只要 <span class="math">n&gt;1/\omega</span>，此后各项就都取零，所以 <span class="math">Z_n</span> 几乎处处收敛到零．此时</p>
<div class="math display">\E[Z_n^2]=(\sqrt n)^2\P([0,1/n))=n\cdot\frac1n=1 .</div>
<p>对固定的 <span class="math">\varepsilon&gt;0</span>，当 <span class="math">n&gt;\varepsilon^2</span> 时，<span class="math">\P(|Z_n|&gt;\varepsilon)=1/n</span>．误差超过限度的概率趋于零，均方误差始终为 <span class="stop"><span class="math">1</span>．</span>因此依概率收敛也不能推出均方收敛．</p>
<div class="folio" id="page-50" data-folio="50"><a href="#page-50">第 50 页</a></div>
<h3 id="section-g-46-6">依分布收敛与分布函数的连续点</h3>
<p>前面三种收敛方式都要计算 <span class="stop"><span class="math">X_n-X</span>．</span>若只知道各自的分布，仍可比较两者落在同一区间内的概率．取区间 <span class="stop"><span class="math">(-\infty,t]</span>，</span>记 <span class="math">F_n(t)=\P(X_n\le t)</span>，<span class="math">F(t)=\P(X\le t)</span>．若下式在 <span class="math">F</span> 的每个连续点 <span class="math">t</span> 成立，就称 <span class="math">X_n</span> <strong>依分布收敛</strong>到 <span class="stop"><span class="math">X</span>．</span></p>
<div class="named mainformula"><span class="ename">依分布收敛</span><div class="math display">\lim_{n\to\infty}F_n(t)=F(t).</div><span class="number">(45)</span></div>
<p>这时 <span class="math">X_n</span> 和 <span class="math">X</span> 可以定义在不同的概率空间上．</p>
<h4>交换两种结果的取值</h4>
<p>交换两个等可能结果上的取值，分布保持不变．按公平硬币的反面、正面排列，对每个 <span class="stop"><span class="math">n</span>，</span>令</p>
<div class="math display">X=\begin{bmatrix}0\\1\end{bmatrix},\qquad X_n=\begin{bmatrix}1\\0\end{bmatrix},\qquad X_n-X=\begin{bmatrix}1\\-1\end{bmatrix}.</div>
<figure><button type="button" class="drawing" aria-label="放大随机变量的收敛方式插图"><img width="969" height="111" style="max-width:93.6%" loading="lazy" decoding="async" src="fig/g-3.svg" data-day="fig/g-3.svg" data-night="fig/g-3-night.svg" alt="随机变量的收敛方式插图"></button><figcaption><b>图 24</b> 蓝色表示取 <span class="stop"><span class="math">0</span>，</span>红色表示取 <span class="stop"><span class="math">1</span>．</span>两幅图中每种颜色都占一半，故 <span class="stop"><span class="math">F_n=F</span>．</span></figcaption></figure>
<p>因此 <span class="math">X_n</span> 依分布收敛到 <span class="stop"><span class="math">X</span>．</span>两个样本点上差的绝对值都为 <span class="stop"><span class="math">1</span>，</span>故每个 <span class="math">n</span> 都有 <span class="math">\P(|X_n-X|&gt;1/2)=1</span>，依概率收敛不成立．</p>
<h4>跳跃点处的函数值</h4>
<p>令 <span class="math">X_n</span> 恒等于 <span class="stop"><span class="math">1/n</span>，</span><span class="math">X</span> 恒等于零．此时误差处处趋于零，考察分布函数在零点的取值．常数 <span class="math">a</span> 的分布函数在 <span class="math">t&lt;a</span> 时为零，在 <span class="math">t\ge a</span> 时为 <span class="stop"><span class="math">1</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大随机变量的收敛方式插图"><img width="1020" height="285" style="max-width:98.6%" loading="lazy" decoding="async" src="fig/g-4.svg" data-day="fig/g-4.svg" data-night="fig/g-4-night.svg" alt="随机变量的收敛方式插图"></button><figcaption><b>图 25</b> 黄色圆点标出 <span class="math">t=0</span> 处的函数值．对每个 <span class="stop"><span class="math">n</span>，</span>都有 <span class="stop"><span class="math">0&lt;1/n</span>，</span>所以 <span class="stop"><span class="math">F_n(0)=0</span>．</span>极限分布函数在零点跳跃，<span class="stop"><span class="math">F(0)=1</span>．</span></figcaption></figure>
<p>若 <span class="stop"><span class="math">t&lt;0</span>，</span>则 <span class="math">F_n(t)=F(t)=0</span>．若 <span class="stop"><span class="math">t&gt;0</span>，</span>则当 <span class="math">n&gt;1/t</span> 时，<span class="math">F_n(t)=F(t)=1</span>．因此依分布收敛成立，只有跳跃点 <span class="math">0</span> 处不满足函数值的收敛．</p>
<div class="folio" id="page-51" data-folio="51"><a href="#page-51">第 51 页</a></div>
<h3 id="section-g-46-7">依概率收敛推出依分布收敛</h3>
<p>上例中，误差 <span class="math">1/n</span> 趋于零，<span class="math">F_n(0)</span> 与 <span class="math">F(0)</span> 始终相差 <span class="stop"><span class="math">1</span>．</span>比较分布函数时，可以将阈值向两侧各移动一段距离．设 <span class="math">X_n</span> 依概率收敛到 <span class="stop"><span class="math">X</span>．</span>先取阈值 <span class="stop"><span class="math">5</span>，</span>容许误差为 <span class="stop"><span class="math">0.1</span>．</span>在 <span class="math">|X_n-X|\le0.1</span> 时，若 <span class="stop"><span class="math">X\le4.9</span>，</span>则 <span class="math">X_n\le X+0.1\le5</span>．同样，若 <span class="stop"><span class="math">X_n\le5</span>，</span>则 <span class="math">X\le X_n+0.1\le5.1</span>．记 <span class="math">q_n=\P(|X_n-X|&gt;0.1)</span>．在误差超过 <span class="math">0.1</span> 的事件上，两次估计都可能失效．把该事件的概率计入上下界，得</p>
<div class="math display">F(4.9)-q_n\le F_n(5)\le F(5.1)+q_n .</div>
<p>一般地，取 <span class="math">t\in\R</span> 和 <span class="stop"><span class="math">\delta&gt;0</span>，</span>令 <span class="math">B_n=\{|X_n-X|&gt;\delta\}</span>，<span class="stop"><span class="math">q_n=\P(B_n)</span>．</span>上述两次估计分别对应下面的事件包含关系</p>
<div class="math display" data-narrow="\begin{gathered}\{X\le t-\delta\}\subseteq\{X_n\le t\}\cup B_n,\\[4pt] \{X_n\le t\}\subseteq\{X\le t+\delta\}\cup B_n.\end{gathered}">\{X\le t-\delta\}\subseteq\{X_n\le t\}\cup B_n,\qquad \{X_n\le t\}\subseteq\{X\le t+\delta\}\cup B_n.</div>
<p>例如，第一个包含关系中，若 <span class="math">X\le t-\delta</span> 且 <span class="math">B_n</span> 不发生，则 <span class="math">X_n\le X+\delta\le t</span>．由并集的概率不超过各事件概率之和，得 <span class="math">F(t-\delta)\le F_n(t)+q_n</span>．对第二个包含关系同样取概率，整理得</p>
<div class="named lineeq"><span class="ename">分布函数的界</span><div class="math display">F(t-\delta)-q_n\le F_n(t)\le F(t+\delta)+q_n .</div><span class="number">(46)</span></div>
<p>现在固定 <span class="math">F</span> 的一个连续点 <span class="stop"><span class="math">t</span>．</span>给定任意 <span class="stop"><span class="math">\eta&gt;0</span>，</span>由连续性，可先选定 <span class="stop"><span class="math">\delta&gt;0</span>，</span>使 <span class="math">F(t-\delta)</span> 和 <span class="math">F(t+\delta)</span> 与 <span class="math">F(t)</span> 的差的绝对值都小于 <span class="stop"><span class="math">\eta/2</span>．</span>对于这个固定的 <span class="stop"><span class="math">\delta</span>，</span>依概率收敛保证存在 <span class="stop"><span class="math">N</span>，</span>使得 <span class="math">n\ge N</span> 时 <span class="math">q_n&lt;\eta/2</span>．代入两边的界，得到</p>
<div class="math display">F(t)-\eta&lt;F_n(t)&lt;F(t)+\eta\qquad(n\ge N).</div>
<p>这就证明了 <span class="math">F_n(t)</span> 趋于 <span class="stop"><span class="math">F(t)</span>．</span>在常数 <span class="math">1/n</span> 的例子中，<span class="math">t=0</span> 是跳跃点，任意 <span class="math">\delta&gt;0</span> 都有 <span class="math">F(-\delta)=0</span> 和 <span class="stop"><span class="math">F(\delta)=1</span>，</span>上下界无法同时接近 <span class="stop"><span class="math">F(0)</span>．</span></p>
<h3 class="tasks" id="tasks-g">习题<a href="#page-174">查看解答</a></h3>
<div class="question" id="task-g-1"><a href="#answer-g-1" aria-label="第 1 题解答">1</a><div>在移动区间的例子中，只保留每组的第一项．写出 <span class="math">X_{2^k}(\omega)</span>，求极限为零的点集，并判断这个子序列的几乎处处收敛性．</div></div>
<div class="question" id="task-g-2"><a href="#answer-g-2" aria-label="第 2 题解答">2</a><div>在 <span class="math">[0,1)</span> 上取均匀概率，令 <span class="math">Z_n=n^\alpha\ind{[0,1/n)}</span>．分别求使 <span class="math">Z_n</span> 几乎处处收敛到零、均方收敛到零的实数 <span class="math">\alpha</span> 的取值范围．</div></div>
<div class="question" id="task-g-3"><a href="#answer-g-3" aria-label="第 3 题解答">3</a><div>设 <span class="math">X_n</span> 依分布收敛到常数 <span class="stop"><span class="math">c</span>．</span>利用 <span class="math">c</span> 两侧的连续点，证明 <span class="math">X_n</span> 依概率收敛到 <span class="stop"><span class="math">c</span>．</span></div></div>
</div><div class="turn">
<a class="prev" href="#page-38">条件期望与正交投影</a>
<a class="next" href="#page-52">大数定律</a>
</div></section>
<section id="chapter-52" data-title="大数定律" class="chapter lecture" style="--day:#006B6B;--night:#60DBBD">
<div id="page-52" class="banner" data-folio="52" style="background-image:url(banners/h.webp)"><p>概率论篇　·　52 至 57 页</p><h2>大数定律</h2></div>
<div class="bodytext">
<p>独立重复抛掷一枚公平硬币．设前 <span class="math">100</span> 次出现 <span class="math">55</span> 次正面，前 <span class="math">400</span> 次共出现 <span class="math">210</span> 次正面．正面总数和正面频率与各自期望之差为</p>
<div class="math display" data-narrow="\begin{array}{rcc} &amp; \text{总数的偏差} &amp;\text{频率的偏差}\\[3pt] n{=}100 &amp;55-50=\textcolor{rust}{5} &amp;\frac{55}{100}-\frac12=\textcolor{teal}{0.05}\\[6pt] n{=}400 &amp;210-200=\textcolor{rust}{10}&amp;\frac{210}{400}-\frac12=\textcolor{teal}{0.025}\end{array}">\begin{array}{rcc} \text{总数的偏差}&amp;55-50=\textcolor{rust}{5}&amp;210-200=\textcolor{rust}{10}\\[3pt] \text{频率的偏差}&amp;\dfrac{55}{100}-\dfrac12=\textcolor{teal}{0.05}&amp; \dfrac{210}{400}-\dfrac12=\textcolor{teal}{0.025} \end{array}</div>
<p>抛掷次数增至四倍，总数的偏差加倍，频率的偏差减半．比较所有可能的记录时，可分别求两种偏差的平方的期望．</p>
<h3 id="section-h-52-1">总数与频率的方差</h3>
<p>设各次抛掷相互独立，出现正面的概率均为 <span class="stop"><span class="math">p</span>．</span>第 <span class="math">i</span> 次出现正面时记 <span class="stop"><span class="math">B_i=1</span>，</span>否则记 <span class="stop"><span class="math">B_i=0</span>．</span>正面总数为 <span class="math">S_n=\sum_{i=1}^n B_i</span>，频率为 <span class="stop"><span class="math">M_n=S_n/n</span>．</span>因 <span class="stop"><span class="math">\E B_i=p</span>，</span>由期望的线性性得 <span class="stop"><span class="math">\E S_n=np</span>，</span><span class="stop"><span class="math">\E M_n=p</span>．</span></p>
<p>由 <span class="math">B_i^2=B_i</span> 得 <span class="math">\Var(B_i)=p-p^2</span>．计算总数的方差时，将 <span class="math">S_n-np</span> 写成各项偏差之和，展开平方，得</p>
<div class="math display">\Var(S_n)=\sum_{i=1}^n\E[(B_i-p)^2] +2\sum_{1\le i&lt;j\le n}\E[(B_i-p)(B_j-p)].</div>
<p>独立性使每个交叉项的期望等于 <span class="math">\E[B_i-p]\,\E[B_j-p]=0</span>．因此各项偏差在 <span class="math">L^2</span> 中两两正交，第一个和式中的 <span class="math">n</span> 个方差相加即得 <span class="stop"><span class="math">\Var(S_n)</span>．</span>又因 <span class="math">M_n-p=(S_n-np)/n</span>，平方后分母为 <span class="stop"><span class="math">n^2</span>，</span>故</p>
<div class="named mainformula"><span class="ename">两个方差</span><div class="math display" data-narrow="\begin{gathered}\Var(S_n)=np(1-p),\\[4pt] \Var(M_n)=\frac{p(1-p)}n.\end{gathered}">\Var(S_n)=np(1-p),\qquad \Var(M_n)=\frac{p(1-p)}n.</div><span class="number">(47)</span></div>
<p>标准差是方差的非负平方根．当 <span class="math">p=1/2</span> 时，两者分别为 <span class="math">\sqrt n/2</span> 和 <span class="stop"><span class="math">1/(2\sqrt n)</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大大数定律插图"><img width="1002" height="204" style="max-width:96.8%" loading="lazy" decoding="async" src="fig/h-1.svg" data-day="fig/h-1.svg" data-night="fig/h-1-night.svg" alt="大数定律插图"></button><figcaption><b>图 26</b> 例如 <span class="math">n=400</span> 时，正面总数的标准差为 <span class="stop"><span class="math">20/2=10</span>，</span>正面频率的标准差为 <span class="stop"><span class="math">1/40=0.025</span>．</span>出现 <span class="math">210</span> 次正面时，两项偏差各为一个标准差．若出现 <span class="math">200</span> 次正面，两项偏差都为零，标准差不变．</figcaption></figure>
<div class="folio" id="page-53" data-folio="53"><a href="#page-53">第 53 页</a></div>
<h3 id="section-h-52-2">频率偏离期望的概率</h3>
<p>频率的标准差随抛掷次数增加而减小．取固定的偏差限度 <span class="stop"><span class="math">1/4</span>，</span>考察频率与 <span class="math">1/2</span> 相差至少 <span class="math">1/4</span> 的概率．独立抛掷一枚公平硬币 <span class="math">4</span> 次，正面频率 <span class="math">M_4</span> 有五个可能的取值．其中 <span class="math">0,1/4,3/4,1</span> 与 <span class="math">1/2</span> 相差至少 <span class="stop"><span class="math">1/4</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大大数定律插图"><img width="906" height="285" style="max-width:87.5%" loading="lazy" decoding="async" src="fig/h-2.svg" data-day="fig/h-2.svg" data-night="fig/h-2-night.svg" alt="大数定律插图"></button><figcaption><b>图 27</b> 每格代表一种等可能的结果．恰有一个或三个正面时，偏差的绝对值等于 <span class="stop"><span class="math">1/4</span>，</span>这两列也计入红色区域．</figcaption></figure>
<p>红色四列共有 <span class="math">1+4+4+1=10</span> 格，故 <span class="math">\P(|M_4-1/2|\ge1/4)=10/16</span>．蓝列表示恰有两次正面，概率为 <span class="math">\binom42/16=6/16</span>．取补事件，同样得到 <span class="stop"><span class="math">1-6/16=10/16</span>．</span></p>
<h3 id="section-h-52-3">切比雪夫不等式</h3>
<p>抛 <span class="math">400</span> 次时，须将正面总数不超过 <span class="math">100</span> 或不少于 <span class="math">300</span> 的概率相加．若只求上界，可直接用上一讲的均方误差估计，并把恰好达到限度的情形也计入．设 <span class="math">Y</span> 的均值为 <span class="stop"><span class="math">\mu</span>，</span>方差有限，给定 <span class="math">\varepsilon&gt;0</span>，记 <span class="math">A=\{|Y-\mu|\ge\varepsilon\}</span>．在 <span class="math">A</span> 上，平方偏差至少为 <span class="math">\varepsilon^2</span>．在 <span class="math">A^c</span> 上，平方偏差非负．合起来得到逐点成立的不等式</p>
<div class="math display">(Y-\mu)^2\ge\varepsilon^2\ind A .</div>
<p>取期望，左端为 <span class="stop"><span class="math">\Var(Y)</span>，</span>右端为 <span class="math">\varepsilon^2\P(A)</span>．两边同除以正数 <span class="math">\varepsilon^2</span>，得</p>
<div class="named mainformula"><span class="ename">切比雪夫不等式</span><div class="math display">\P(|Y-\mu|\ge\varepsilon)\le\frac{\Var(Y)}{\varepsilon^2}.</div><span class="number">(48)</span></div>
<p>取 <span class="stop"><span class="math">Y=M_n</span>，</span>代入上一页的均值和方差，得</p>
<div class="named lineeq"><span class="ename">频率偏差</span><div class="math display">\P(|M_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}.</div><span class="number">(49)</span></div>
<p>取 <span class="stop"><span class="math">p=1/2</span>，</span><span class="math">\varepsilon=1/4</span>，上界为 <span class="math">(1/4)/(n/16)=4/n</span>．当 <span class="math">n=4</span> 时，上界为 <span class="stop"><span class="math">1</span>，</span>高于精确值 <span class="stop"><span class="math">10/16</span>．</span>当 <span class="math">n=400</span> 时，上界为 <span class="stop"><span class="math">4/400=1/100</span>．</span>若仍抛 <span class="math">400</span> 次，将偏差限度减到 <span class="stop"><span class="math">0.1</span>，</span>所考察的事件扩大，上界相应增至 <span class="math">(1/4)/(400\cdot0.1^2)=1/16</span>．</p>
<div class="folio" id="page-54" data-folio="54"><a href="#page-54">第 54 页</a></div>
<h3 id="section-h-52-4">样本均值的弱大数定律</h3>
<p>对每个固定的 <span class="math">\varepsilon&gt;0</span>，频率偏差的概率上界是一个常数除以 <span class="stop"><span class="math">n</span>，</span>随 <span class="math">n</span> 增大趋于零．这就证明了伯努利试验的<strong>弱大数定律</strong>，即 <span class="math">M_n</span> 依概率收敛于 <span class="stop"><span class="math">p</span>．</span></p>
<p>频率是示性变量的平均值．求出单次试验的均值和方差以后，计算平均值的方差只用到了各项偏差两两正交．</p>
<p>设 <span class="math">Y_1,Y_2,\ldots</span> 独立同分布，均值为 <span class="stop"><span class="math">\mu</span>，</span>方差为 <span class="math">\sigma^2&lt;\infty</span>．记前 <span class="math">n</span> 项的样本均值为 <span class="math">\overline Y_n=(Y_1+\cdots+Y_n)/n</span>．各项同分布，故均值和方差都相同．各项独立，故 <span class="math">Y_i-\mu</span> 与 <span class="math">Y_j-\mu</span> 在 <span class="math">i\ne j</span> 时正交．与计算正面频率时一样，</p>
<div class="math display" data-narrow="\begin{gathered}\E\overline Y_n=\frac{n\mu}{n}=\mu,\\[4pt] \E[(\overline Y_n-\mu)^2]=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}{n}.\end{gathered}">\E\overline Y_n=\frac{n\mu}{n}=\mu,\qquad \E[(\overline Y_n-\mu)^2]=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}{n}.</div>
<p>右端趋于零，故样本均值均方收敛于 <span class="stop"><span class="math">\mu</span>．</span>再用切比雪夫不等式得</p>
<div class="named mainformula"><span class="ename">有限方差情形</span><div class="math display" data-narrow="\begin{gathered}\P(|\overline Y_n-\mu|\ge\varepsilon) \le\frac{\sigma^2}{n\varepsilon^2},\\[4pt]\varepsilon&gt;0.\end{gathered}">\P(|\overline Y_n-\mu|\ge\varepsilon) \le\frac{\sigma^2}{n\varepsilon^2},\qquad\varepsilon&gt;0.</div><span class="number">(50)</span></div>
<p>因此 <span class="math">\overline Y_n</span> 也依概率收敛于 <span class="stop"><span class="math">\mu</span>．</span>若各项均值、方差相同且两两不相关，上述交叉项的期望仍为零，结论依然成立．</p>
<h3 id="section-h-52-5">从给定时刻起的全部偏差</h3>
<p>前 <span class="math">400</span> 次若恰有 <span class="math">200</span> 次正面，频率就等于 <span class="stop"><span class="math">1/2</span>．</span>若随后 <span class="math">400</span> 次全是正面，频率便升到 <span class="stop"><span class="math">3/4</span>，</span>偏差又达到 <span class="stop"><span class="math">1/4</span>．</span></p>
<p>对一条无限抛币的记录，频率收敛于 <span class="math">p</span> 意味着，对每个 <span class="math">\varepsilon&gt;0</span>，存在一个 <span class="stop"><span class="math">N</span>，</span>使所有 <span class="math">n\ge N</span> 都满足 <span class="math">|M_n-p|&lt;\varepsilon</span>．记</p>
<div class="math display" data-narrow="\begin{gathered}A_n=\{|M_n-p|\ge\varepsilon\},\\[4pt] H_N=\bigcup_{n\ge N}A_n .\end{gathered}">A_n=\{|M_n-p|\ge\varepsilon\},\qquad H_N=\bigcup_{n\ge N}A_n .</div>
<p>事件 <span class="math">H_N</span> 表示从第 <span class="math">N</span> 次起，至少有一次频率偏差的绝对值达到 <span class="stop"><span class="math">\varepsilon</span>．</span>偏差的绝对值无穷多次达到这一限度，等价于每个 <span class="math">H_N</span> 都发生．几乎处处收敛要求 <span class="math">\P(\bigcap_N H_N)=0</span>．</p>
<p>例如 <span class="stop"><span class="math">p=1/2</span>，</span><span class="math">\varepsilon=1/4</span> 时，<span class="math">\P(A_{400})\le1/100</span>．若用可列次可加性估计 <span class="stop"><span class="math">\P(H_{400})</span>，</span>再代入各个时刻的上界，就得到</p>
<div class="math display">\P(H_{400})\le\sum_{n=400}^{\infty}\P(A_n) \le\sum_{n=400}^{\infty}\frac4n=\infty .</div>
<p>发散的是上界组成的级数．用这组上界估计 <span class="stop"><span class="math">\P(H_N)</span>，</span>无论 <span class="math">N</span> 多大，所得结果都是无穷大．</p>
<div class="folio" id="page-55" data-folio="55"><a href="#page-55">第 55 页</a></div>
<h3 id="section-h-52-6">平方数时刻的频率</h3>
<p>上界 <span class="math">4/n</span> 对全部时刻求和发散．若只考察第 <span class="math">1,4,9,16,\ldots</span> 次抛掷后的频率，在第 <span class="math">k^2</span> 次，频率与 <span class="math">1/2</span> 相差至少 <span class="math">1/4</span> 的概率就以 <span class="math">4/k^2</span> 为上界．对 <span class="stop"><span class="math">k\ge2</span>，</span></p>
<div class="math display">\frac1{k^2}\le\frac1{k(k-1)}=\frac1{k-1}-\frac1k .</div>
<p>取 <span class="stop"><span class="math">L\ge K\ge2</span>．</span>从 <span class="math">k=K</span> 加到 <span class="stop"><span class="math">k=L</span>，</span>右端相邻项相消，得 <span class="stop"><span class="math">1/(K-1)-1/L</span>．</span>令 <span class="math">L</span> 趋于无穷，得到 <span class="math">\sum_{k\ge K}1/k^2\le1/(K-1)</span>．因此从 <span class="math">400=20^2</span> 起，在平方数时刻至少出现一次上述偏差的概率至多为 <span class="math">4/(20-1)=4/19</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大大数定律插图"><img width="933" height="303" style="max-width:90.1%" loading="lazy" decoding="async" src="fig/h-3.svg" data-day="fig/h-3.svg" data-night="fig/h-3-night.svg" alt="大数定律插图"></button><figcaption><b>图 28</b> 图中各柱的高度为概率上界 <span class="math">4/n</span> 的四分之一．第 <span class="math">1,4,9,16,25</span> 根柱为蓝色，高度依次为 <span class="math">1,1/4,1/9,1/16,1/25</span>．蓝柱的高度之和对应级数 <span class="math">\sum_{k\ge1}1/k^2</span>．</figcaption></figure>
<h4>博雷尔和坎泰利的第一引理</h4>
<p>将检查的起点推迟到 <span class="stop"><span class="math">K^2</span>，</span>令 <span class="math">K</span> 趋于无穷，上界 <span class="math">4/(K-1)</span> 就趋于零．设 <span class="math">E_1,E_2,\ldots</span> 是一列事件．若 <span class="math">\sum_k\P(E_k)&lt;\infty</span>，则几乎必然只有有限多个 <span class="math">E_k</span> 发生．</p>
<p>事实上，无穷多个事件发生，等价于无论从哪个下标开始，其后总有事件发生．因此对每个 <span class="math">K</span> 都有</p>
<div class="math display">\P\left(\bigcap_{j=1}^{\infty}\bigcup_{k\ge j}E_k\right) \le \P\left(\bigcup_{k\ge K}E_k\right) \le \sum_{k\ge K}\P(E_k).</div>
<p>右端为收敛级数的余项，随 <span class="math">K</span> 增大趋于零，故左端为零．引理不要求各事件独立．</p>
<p>对一般的 <span class="math">p</span> 和固定的 <span class="math">\varepsilon&gt;0</span>，取 <span class="stop"><span class="math">E_k=A_{k^2}</span>，</span>即在第 <span class="math">k^2</span> 次抛掷后检查频率．由切比雪夫不等式，</p>
<div class="math display">\sum_{k=1}^{\infty}\P(E_k) \le\frac{p(1-p)}{\varepsilon^2}\sum_{k=1}^{\infty}\frac1{k^2}&lt;\infty.</div>
<p>由引理，几乎必然只有有限多个 <span class="math">k</span> 满足 <span class="math">|M_{k^2}-p|\ge\varepsilon</span>．各次检查用到的抛币记录彼此重叠，这不影响引理的应用．</p>
<div class="folio" id="page-56" data-folio="56"><a href="#page-56">第 56 页</a></div>
<h3 id="section-h-52-7">从固定的偏差限度到收敛</h3>
<p>给定偏差限度后，引理排除了一个零概率事件．不同限度排除的事件可能不同，取限度 <span class="math">1,1/2,1/3,\ldots</span> 就只需排除可列多个事件．对正整数 <span class="stop"><span class="math">m</span>，</span>记 <span class="math">F_m</span> 为从某个 <span class="math">k</span> 起，所有平方数时刻的频率都满足 <span class="math">|M_{k^2}-p|&lt;1/m</span> 的事件．上页的结论给出 <span class="stop"><span class="math">\P(F_m)=1</span>．</span>若这些条件中有任意一个不成立，就落在某个 <span class="math">F_m^c</span> 中．由可列次可加性，</p>
<div class="math display">\P\left(\bigcup_{m\ge1}F_m^c\right) \le\sum_{m\ge1}\P(F_m^c)=0.</div>
<p>因此 <span class="math">F=\bigcap_{m\ge1}F_m</span> 的概率为 <span class="stop"><span class="math">1</span>．</span>固定 <span class="math">F</span> 中的一条记录．给定任意 <span class="math">\varepsilon&gt;0</span>，可取整数 <span class="math">m&gt;1/\varepsilon</span>．这条记录属于 <span class="stop"><span class="math">F_m</span>，</span>故当 <span class="math">k</span> 充分大时，</p>
<div class="math display">|M_{k^2}-p|&lt;1/m&lt;\varepsilon .</div>
<p>这就证明了在同一个概率为 <span class="math">1</span> 的事件 <span class="math">F</span> 上，<span class="math">M_{k^2}</span> 收敛于 <span class="stop"><span class="math">p</span>．</span></p>
<h3 id="section-h-52-8">两个平方数之间的频率</h3>
<p>已知第 <span class="math">100</span> 次和第 <span class="math">121</span> 次的频率，不能断定第 <span class="math">110</span> 次的频率介于两者之间．遇到反面时频率可能下降，正面总数 <span class="math">S_n</span> 却每次只增加 <span class="math">0</span> 或 <span class="stop"><span class="math">1</span>，</span>因而单调不减．</p>
<figure><button type="button" class="drawing" aria-label="放大大数定律插图"><img width="882" height="306" style="max-width:85.2%" loading="lazy" decoding="async" src="fig/h-4.svg" data-day="fig/h-4.svg" data-night="fig/h-4-night.svg" alt="大数定律插图"></button><figcaption><b>图 29</b> 在相邻两个平方数 <span class="math">10^2</span> 和 <span class="math">11^2</span> 处，设正面总数分别为 <span class="math">51</span> 和 <span class="stop"><span class="math">62</span>．</span>红线表示单调性给出的界．前 <span class="math">100</span> 次之后再抛 <span class="math">10</span> 次，至多新增 <span class="math">10</span> 个正面，故 <span class="math">S_{110}\le51+10=61</span>．</figcaption></figure>
<p>对所有 <span class="math">100\le n\le121</span>，有 <span class="math">51\le S_n\le62</span>．分子非负，用最小的分子和最大的分母可得下界．同理可得上界．于是</p>
<div class="math display">\frac{51}{121}\le\frac{51}n\le M_n\le\frac{62}n\le\frac{62}{100}.</div>
<p>例如，若第 <span class="math">101</span> 至 <span class="math">110</span> 次全为反面，末尾 <span class="math">11</span> 次全为正面，则 <span class="math">M_{110}=51/110</span>，低于两端的频率，仍在这两个界之内．</p>
<div class="folio" id="page-57" data-folio="57"><a href="#page-57">第 57 页</a></div>
<h3 id="section-h-52-9">正面频率的强大数定律</h3>
<p>上例的两个界分别等于两端的频率乘以 <span class="math">100/121</span> 和 <span class="stop"><span class="math">121/100</span>．</span>给定 <span class="stop"><span class="math">n\ge1</span>，</span>取 <span class="math">k=\lfloor\sqrt n\rfloor</span>，则 <span class="math">k^2\le n&lt;(k+1)^2</span>．由正面总数非负且单调不减，</p>
<div class="math display">\frac{S_{k^2}}{(k+1)^2}\le\frac{S_n}{n}\le\frac{S_{(k+1)^2}}{k^2}.</div>
<p>将两端的总数分别写成抛掷次数乘以频率，得</p>
<div class="named mainformula"><span class="ename">频率的上下界</span><div class="math display">\frac{k^2}{(k+1)^2}\,M_{k^2} \le M_n\le \frac{(k+1)^2}{k^2}\,M_{(k+1)^2}.</div><span class="number">(51)</span></div>
<p>当 <span class="math">n</span> 趋于无穷时，<span class="math">k</span> 也趋于无穷．在上页构造的事件 <span class="math">F</span> 上，<span class="math">M_{k^2}</span> 和 <span class="math">M_{(k+1)^2}</span> 都趋于 <span class="stop"><span class="math">p</span>．</span>因 <span class="math">(k+1)^2/k^2=(1+1/k)^2</span> 趋于 <span class="stop"><span class="math">1</span>，</span>它的倒数也趋于 <span class="stop"><span class="math">1</span>．</span>由夹逼定理，<span class="math">M_n</span> 在 <span class="math">F</span> 上逐点趋于 <span class="stop"><span class="math">p</span>．</span>因此</p>
<div class="named lineeq"><span class="ename">强大数定律</span><div class="math display">\P\left(\lim_{n\to\infty}M_n=p\right)=1.</div><span class="number">(52)</span></div>
<p>若只在 <span class="math">2^k</span> 次抛掷后检查频率，<span class="math">\sum_k2^{-k}</span> 有限，子序列也几乎处处收敛于 <span class="stop"><span class="math">p</span>．</span>此时相邻两次的抛掷总数之比为 <span class="stop"><span class="math">2</span>，</span>同样的估计只能给出极限分别为 <span class="math">p/2</span> 和 <span class="math">2p</span> 的上下界．当 <span class="math">p&gt;0</span> 时，两者不同．</p>
<div class="key">柯尔莫哥洛夫强大数定律　若实随机变量 <span class="math">Y_1,Y_2,\ldots</span> 独立同分布，且 <span class="math">\E|Y_1|&lt;\infty</span>，则样本均值几乎处处收敛于 <span class="stop"><span class="math">\E Y_1</span>．</span></div>
<p>这里引用一般可积情形的结论．方差有限时，可对正部和负部分别用平方数子序列法，详见习题．</p>
<h3 class="tasks" id="tasks-h">习题<a href="#page-176">查看解答</a></h3>
<div class="question" id="task-h-1"><a href="#answer-h-1" aria-label="第 1 题解答">1</a><div>用切比雪夫不等式求一个对所有 <span class="math">p</span> 都适用的试验次数 <span class="stop"><span class="math">n</span>，</span>使得 <span class="math">\P(|M_n-p|\ge0.05)\le 0.05</span>．</div></div>
<div class="question" id="task-h-2"><a href="#answer-h-2" aria-label="第 2 题解答">2</a><div>把一次公平抛币的结果重复记录 <span class="math">n</span> 次．求记录均值的方差，并证明记录均值不依概率收敛到 <span class="stop"><span class="math">1/2</span>．</span></div></div>
<div class="question" id="task-h-3"><a href="#answer-h-3" aria-label="第 3 题解答">3</a><div>设 <span class="math">Y_i</span> 独立同分布，方差有限．先证明 <span class="math">Y_i\ge0</span> 时的强大数定律，再用正部、负部处理一般情形．</div></div>
<div class="try"><a href="../../labs/probability/">概率实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-46">随机变量的收敛方式</a>
<a class="next" href="#page-58">中心极限定理</a>
</div></section>
<section id="chapter-58" data-title="中心极限定理" class="chapter lecture" style="--day:#942961;--night:#FFA0B4">
<div id="page-58" class="banner" data-folio="58" style="background-image:url(banners/i.webp)"><p>概率论篇　·　58 至 64 页</p><h2>中心极限定理</h2></div>
<div class="bodytext">
<p>独立重复抛掷一枚公平硬币，记前 <span class="math">n</span> 次的正面总数为 <span class="stop"><span class="math">S_n</span>．</span>由大数定律，正面频率 <span class="math">S_n/n</span> 落在 <span class="math">1/2</span> 的任一固定邻域内的概率趋于 <span class="stop"><span class="math">1</span>．</span></p>
<p>把邻域缩小到一个点，频率就须<strong>恰好等于</strong> <span class="stop"><span class="math">1/2</span>．</span>这要求正反两面出现的次数相同，奇数次抛掷时不可能发生．</p>
<p>抛 <span class="math">2m</span> 次，共有 <span class="math">2^{2m}</span> 种等可能的结果．其中有 <span class="math">\binom{2m}{m}</span> 种恰有 <span class="math">m</span> 次正面，故 <span class="math">q_{2m}=\P(S_{2m}=m)=2^{-2m}\binom{2m}{m}</span>．例如 <span class="stop"><span class="math">q_2=2/4=1/2</span>，</span><span class="math">q_{12}=\binom{12}6/2^{12}=924/4096\approx0.2256</span>，<span class="math">q_{48}=\binom{48}{24}/2^{48}\approx0.1146</span>．比较相邻两个偶数，得</p>
<div class="math display">\frac{q_{2m+2}}{q_{2m}}=\frac14\frac{(2m+2)!}{(2m)!}\frac{(m!)^2}{((m+1)!)^2} =\frac{(2m+2)(2m+1)}{4(m+1)^2} =\frac{2m+1}{2m+2}&lt;1.</div>
<h3 id="section-i-58-1">总数与频率的标准化</h3>
<p>比值小于 <span class="math">1</span> 说明 <span class="math">q_{2m}</span> 递减，尚未确定其极限．介于单点和固定邻域之间，可取半径为一个标准差的邻域．总数 <span class="math">S_n</span> 的均值为 <span class="stop"><span class="math">n/2</span>，</span>标准差为 <span class="stop"><span class="math">\sqrt n/2</span>．</span>频率 <span class="math">S_n/n</span> 的均值为 <span class="stop"><span class="math">1/2</span>，</span>标准差为 <span class="stop"><span class="math">1/(2\sqrt n)</span>．</span>把随机变量减去均值，再除以标准差，称为<strong>标准化</strong>．右端分子、分母同乘以 <span class="stop"><span class="math">n</span>，</span>就得到左端的标准化总数．</p>
<div class="named mainformula"><span class="ename">标准化</span><div class="math display">Z_n=\frac{S_n-n/2}{\sqrt n/2} =\frac{S_n/n-1/2}{1/(2\sqrt n)}.</div><span class="number">(53)</span></div>
<p>上一讲中，<span class="math">S_{100}=55</span> 和 <span class="math">S_{400}=210</span> 标准化后都得到 <span class="stop"><span class="math">1</span>．</span>正面多出现一次，<span class="math">Z_n</span> 增加 <span class="stop"><span class="math">2/\sqrt n</span>．</span>以每个可能的取值为中心，画一个宽为 <span class="math">2/\sqrt n</span> 的矩形，使其面积等于该取值的概率．</p>
<figure><button type="button" class="drawing" aria-label="放大中心极限定理插图"><img width="1053" height="339" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/i-1.svg" data-day="fig/i-1.svg" data-night="fig/i-1-night.svg" alt="中心极限定理插图"></button><figcaption><b>图 30</b> 横轴为 <span class="stop"><span class="math">Z_n</span>．</span>中央矩形对应 <span class="stop"><span class="math">S_n=n/2</span>．</span>抛币次数由 <span class="math">12</span> 增至 <span class="stop"><span class="math">48</span>，</span>宽度由 <span class="math">1/\sqrt3</span> 变为 <span class="stop"><span class="math">1/\sqrt{12}</span>，</span>面积由 <span class="math">q_{12}</span> 变为 <span class="stop"><span class="math">q_{48}</span>．</span>红线是标准正态密度．</figcaption></figure>
<div class="folio" id="page-59" data-folio="59"><a href="#page-59">第 59 页</a></div>
<h3 id="section-i-58-2">从矩形的面积到正态近似</h3>
<p>图中两个中央矩形的面积相差近一倍，顶边却都接近红线的最高点．可用矩形的高度检验两者相差多少．设 <span class="math">G</span> 服从均值为 <span class="stop"><span class="math">0</span>、</span>方差为 <span class="math">1</span> 的正态分布，称为标准正态分布．它的密度和分布函数分别为</p>
<div class="math display" data-narrow="\begin{gathered}g(z)=\frac{1}{\sqrt{2\pi}}e^{-z^2/2}, \\[4pt] \Phi(x)=\P(G\le x)=\int_{-\infty}^{x}g(z)\,dz .\end{gathered}">g(z)=\frac{1}{\sqrt{2\pi}}e^{-z^2/2}, \qquad \Phi(x)=\P(G\le x)=\int_{-\infty}^{x}g(z)\,dz .</div>
<p>上页中央矩形的面积为 <span class="stop"><span class="math">q_n</span>，</span>高度为面积除以宽度，即 <span class="stop"><span class="math">q_n\sqrt n/2</span>．</span>代入两组数值得</p>
<div class="math display" data-narrow="\begin{gathered}n=12\quad 0.225586\sqrt3\approx0.3907,\\[4pt] n=48\quad 0.114567\sqrt{12}\approx0.3969.\end{gathered}">n=12\quad 0.225586\sqrt3\approx0.3907,\qquad n=48\quad 0.114567\sqrt{12}\approx0.3969.</div>
<p>中央矩形的面积约减半，高度更接近正态密度的峰值 <span class="math">g(0)\approx0.3989</span>．</p>
<h4>三个相邻矩形</h4>
<p>若用红线下的面积近似相邻几个矩形的总面积，积分区间的两个端点就会影响近似值．抛币 <span class="math">12</span> 次，正面出现 <span class="math">5</span> 至 <span class="math">7</span> 次的概率等于上页左图中央三个矩形的面积之和．将横轴从标准化的 <span class="math">Z_{12}</span> 改回正面总数 <span class="stop"><span class="math">S_{12}</span>，</span>三个矩形的宽度均为 <span class="stop"><span class="math">1</span>，</span>中心分别为 <span class="stop"><span class="math">5,6,7</span>．</span>相应的结果数为 <span class="math">\binom{12}{5}=792</span>，<span class="math">\binom{12}{6}=924</span>，<span class="math">\binom{12}{7}=792</span>，故</p>
<div class="named lineeq"><span class="ename">精确值</span><div class="math display">\P(5\le S_{12}\le7)=\frac{792+924+792}{4096}\approx0.6123.</div><span class="number">(54)</span></div>
<figure><button type="button" class="drawing" aria-label="放大中心极限定理插图"><img width="960" height="219" style="max-width:92.8%" loading="lazy" decoding="async" src="fig/i-2.svg" data-day="fig/i-2.svg" data-night="fig/i-2-night.svg" alt="中心极限定理插图"></button><figcaption><b>图 31</b> 正面出现 <span class="math">5</span> 次对应 <span class="stop"><span class="math">[4.5,5.5]</span>，</span>出现 <span class="math">7</span> 次对应 <span class="stop"><span class="math">[6.5,7.5]</span>．</span>左图只积分到这两个矩形的中点，黄色部分各占半格．右图的积分区间覆盖三个完整的矩形．</figcaption></figure>
<p>将 <span class="math">S_{12}</span> 减去均值 <span class="stop"><span class="math">6</span>，</span>除以标准差 <span class="stop"><span class="math">\sqrt3</span>，</span>区间 <span class="math">[5,7]</span> 就变为 <span class="math">[-1/\sqrt3,1/\sqrt3]</span>．以标准正态分布在此区间的概率作近似，得 <span class="math">\Phi(1/\sqrt3)-\Phi(-1/\sqrt3)\approx0.4363</span>，低于精确值．</p>
<p>将原区间两端各向外移半格，称为<strong>连续性修正</strong>．新端点与均值相距 <span class="stop"><span class="math">1.5</span>，</span>故修正后的近似值为</p>
<div class="named lineeq"><span class="ename">正态近似</span><div class="math display">\Phi(1.5/\sqrt3)-\Phi(-1.5/\sqrt3)\approx0.6135.</div><span class="number">(55)</span></div>
<p>与二项概率直接比较，得这次近似的绝对误差约为 <span class="stop"><span class="math">0.0012</span>．</span>这个误差由 <span class="math">n=12</span> 时的两次计算得出，中心极限定理本身给出的是概率的极限．</p>
<div class="folio" id="page-60" data-folio="60"><a href="#page-60">第 60 页</a></div>
<h3 id="section-i-58-3">独立同分布随机变量的中心极限定理</h3>
<p>频率的标准差为 <span class="stop"><span class="math">1/(2\sqrt n)</span>，</span>相邻取值只差 <span class="stop"><span class="math">1/n</span>．</span>取均值上下一个标准差，区间内的取值个数趋于无穷，标准化后端点始终为 <span class="math">-1</span> 和 <span class="stop"><span class="math">1</span>．</span>这一变换也适用于一般的独立同分布随机变量．设 <span class="math">X_1,X_2,\ldots</span> 独立同分布，均值为 <span class="stop"><span class="math">\mu</span>，</span>方差为 <span class="stop"><span class="math">\sigma^2</span>，</span>其中 <span class="math">0&lt;\sigma^2&lt;\infty</span>．记 <span class="math">T_n=X_1+\cdots+X_n</span>．由期望的线性性与独立变量的方差可加性，得 <span class="stop"><span class="math">\E T_n=n\mu</span>，</span><span class="math">\Var(T_n)=n\sigma^2</span>．以正数 <span class="math">\sigma\sqrt n</span> 为标准差，定义</p>
<div class="math display">Z_n=\frac{T_n-n\mu}{\sigma\sqrt n}.</div>
<p>由期望的线性性，<span class="math">\E Z_n=(n\mu-n\mu)/(\sigma\sqrt n)=0</span>．减去常数不改变方差，而除以 <span class="math">\sigma\sqrt n</span> 使方差变为 <span class="math">n\sigma^2/(\sigma^2n)=1</span>．等可能取 <span class="math">-1,1</span> 的变量也有这两个矩，故仅凭它们不能确定分布．在上述独立同分布的条件下，中心极限定理给出</p>
<div class="named mainformula"><span class="ename">中心极限定理</span><div class="math display" data-narrow="\begin{gathered}\lim_{n\to\infty}\P(Z_n\le x)=\Phi(x),\\[4pt] x\in\R.\end{gathered}">\lim_{n\to\infty}\P(Z_n\le x)=\Phi(x),\qquad x\in\R.</div><span class="number">(56)</span></div>
<p>标准正态分布函数 <span class="math">\Phi</span> 处处连续，因此上式等价于 <span class="math">Z_n</span> 依分布收敛于 <span class="stop"><span class="math">G</span>．</span>对固定的 <span class="stop"><span class="math">a&lt;b</span>，</span>将 <span class="math">x=b</span> 与 <span class="math">x=a</span> 处的分布函数值相减，得到</p>
<div class="math display">\lim_{n\to\infty}\P(a&lt;Z_n\le b)=\Phi(b)-\Phi(a).</div>
<p>例如，取 <span class="stop"><span class="math">a=-1</span>，</span><span class="stop"><span class="math">b=1</span>．</span>将不等式各项乘以 <span class="math">\sigma\sqrt n</span>，再加上 <span class="stop"><span class="math">n\mu</span>，</span>便得到总数在均值上下一个标准差内的概率极限，</p>
<div class="math display">\lim_{n\to\infty}\P(n\mu-\sigma\sqrt n&lt;T_n\le n\mu+\sigma\sqrt n) =\Phi(1)-\Phi(-1)\approx0.6827.</div>
<h3 id="section-i-58-4">恰有一半正面的概率</h3>
<p>取 <span class="math">X_j</span> 为第 <span class="math">j</span> 次公平抛币出现正面的示性变量，则 <span class="math">\mu=\sigma=1/2</span>．总数和频率标准化后相同，故频率落在上述范围内的概率极限也约为 <span class="stop"><span class="math">0.6827</span>．</span>若只取正中一点，可先用任意短的固定区间覆盖它．对偶数 <span class="stop"><span class="math">n=2m</span>，</span>频率等于 <span class="math">1/2</span> 恰好对应 <span class="stop"><span class="math">Z_{2m}=0</span>．</span>对任意固定的 <span class="stop"><span class="math">\delta&gt;0</span>，</span></p>
<div class="math display">q_{2m}=\P(Z_{2m}=0)\le\P(-\delta&lt;Z_{2m}\le\delta).</div>
<p>由区间概率的极限，右端趋于 <span class="math">\Phi(\delta)-\Phi(-\delta)</span>．给定 <span class="math">\varepsilon&gt;0</span>，由 <span class="math">\Phi</span> 在零点连续，可先取 <span class="math">\delta</span> 使此差小于 <span class="math">\varepsilon/2</span>．再取充分大的 <span class="stop"><span class="math">m</span>，</span>使右端与其极限相差小于 <span class="math">\varepsilon/2</span>，便有 <span class="math">q_{2m}&lt;\varepsilon</span>．所以 <span class="math">q_{2m}</span> 的极限为零．结合奇数次的情形，恰有一半正面的概率趋于零．这个论证没有给出单个矩形面积的相对误差．</p>
<div class="folio" id="page-61" data-folio="61"><a href="#page-61">第 61 页</a></div>
<h3 id="section-i-58-5">特征函数与独立求和</h3>
<p>将和写在指数上，便有 <span class="math">e^{it(X_1+X_2)}=e^{itX_1}e^{itX_2}</span>．由独立性，可分别计算两个因子的期望再相乘．对实随机变量 <span class="stop"><span class="math">Y</span>，</span>定义它的<strong>特征函数</strong>为</p>
<div class="named lineeq"><span class="ename">特征函数</span><div class="math display" data-narrow="\begin{gathered}\varphi_Y(t)=\E e^{itY}=\E\cos(tY)+i\,\E\sin(tY),\\[4pt] t\in\R.\end{gathered}">\varphi_Y(t)=\E e^{itY}=\E\cos(tY)+i\,\E\sin(tY),\qquad t\in\R.</div><span class="number">(57)</span></div>
<p>这里 <span class="stop"><span class="math">i^2=-1</span>．</span>第二个等号来自欧拉公式，复随机变量的期望按实部和虚部分别计算．由于 <span class="stop"><span class="math">|e^{itY}|=1</span>，</span>这个期望总存在，并且</p>
<div class="math display" data-narrow="\begin{gathered}|\varphi_Y(t)|\le\E|e^{itY}|=1,\\[4pt] \varphi_Y(0)=1 .\end{gathered}">|\varphi_Y(t)|\le\E|e^{itY}|=1,\qquad \varphi_Y(0)=1 .</div>
<h4>公平抛币</h4>
<p>设 <span class="math">B</span> 为正面示性变量．标准化后，<span class="math">Y=(B-1/2)/(1/2)=2B-1</span> 等可能地取 <span class="stop"><span class="math">-1,1</span>．</span>故</p>
<div class="math display">\E e^{itY}=\tfrac12(e^{-it}+e^{it})=\cos t.</div>
<p>独立抛两次，<span class="math">Y_1+Y_2</span> 取 <span class="math">-2,0,2</span> 的概率分别为 <span class="stop"><span class="math">1/4,1/2,1/4</span>．</span>于是</p>
<div class="math display">\E e^{it(Y_1+Y_2)}=\frac{e^{-2it}+2+e^{2it}}{4} =\left(\frac{e^{-it}+e^{it}}2\right)^2=\cos^2t.</div>
<p>平方展开后，两个交叉项分别对应 <span class="math">01</span> 和 <span class="stop"><span class="math">10</span>．</span></p>
<h3 id="section-i-58-6">标准化总和的特征函数</h3>
<p>在中心极限定理的条件下，令 <span class="math">Y_j=(X_j-\mu)/\sigma</span>，则各 <span class="math">Y_j</span> 仍独立同分布，均值为零，方差为一．记共同的特征函数为 <span class="stop"><span class="math">\varphi</span>．</span>因 <span class="math">T_n-n\mu=\sigma\sum_{j=1}^nY_j</span>，故 <span class="math">Z_n=(Y_1+\cdots+Y_n)/\sqrt n</span>．指数的加法公式给出</p>
<div class="math display">e^{itZ_n}=\prod_{j=1}^n e^{itY_j/\sqrt n}.</div>
<p>将每个因子写成余弦与 <span class="math">i</span> 倍正弦之和．展开后，每项都是 <span class="math">i</span> 的某个幂乘以 <span class="math">n</span> 个实因子的乘积．其中第 <span class="math">j</span> 个实因子只依赖 <span class="stop"><span class="math">Y_j</span>．</span>由独立性，乘积的期望等于各因子期望之积．合并各项，再利用同分布性，得到</p>
<div class="named mainformula"><span class="ename">独立求和</span><div class="math display">\varphi_{Z_n}(t)=\prod_{j=1}^n\E e^{itY_j/\sqrt n} =\left[\varphi\left(\textcolor{teal}{\frac{t}{\sqrt n}}\right)\right]^{\textcolor{violet}{n}}.</div><span class="number">(58)</span></div>
<p>公平抛币时，<span class="math">Z_4=(Y_1+\cdots+Y_4)/2</span> 的特征函数为 <span class="stop"><span class="math">\cos^4(t/2)</span>．</span>一般的 <span class="math">n</span> 次抛掷给出 <span class="math">\cos^n(t/\sqrt n)</span>．</p>
<div class="folio" id="page-62" data-folio="62"><a href="#page-62">第 62 页</a></div>
<h3 id="section-i-58-7">标准正态分布的特征函数</h3>
<p>为比较 <span class="math">\cos^n(t/\sqrt n)</span> 的极限与标准正态分布的特征函数，先求出后者．记标准正态变量 <span class="math">G</span> 的特征函数为</p>
<div class="math display" data-narrow="\begin{gathered}\psi(t)=\int_{\R}e^{itx}g(x)\,dx,\\[4pt] g(x)=\frac1{\sqrt{2\pi}}e^{-x^2/2}.\end{gathered}">\psi(t)=\int_{\R}e^{itx}g(x)\,dx,\qquad g(x)=\frac1{\sqrt{2\pi}}e^{-x^2/2}.</div>
<p>对 <span class="math">t</span> 求导会产生因子 <span class="stop"><span class="math">ix</span>，</span>而密度满足 <span class="stop"><span class="math">g'(x)=-xg(x)</span>．</span>利用这个关系，可以将 <span class="math">\psi'</span> 写成 <span class="math">\psi</span> 的倍数．</p>
<h4>在积分号内求导</h4>
<p>交换求导与积分需要控制差商的绝对值．对任意实数 <span class="stop"><span class="math">v</span>，</span>由 <span class="math">|\sin(v/2)|\le |v|/2</span>，</p>
<div class="math display">|e^{iv}-1|=|e^{iv/2}-e^{-iv/2}|=2|\sin(v/2)|\le |v|.</div>
<p>当 <span class="math">h\ne0</span> 时，在差商中提出因子 <span class="stop"><span class="math">e^{itx}</span>，</span>得到</p>
<div class="math display">\left|\frac{e^{i(t+h)x}-e^{itx}}h\right| =\frac{|e^{ihx}-1|}{|h|}\le |x|.</div>
<p>差商逐点趋于 <span class="stop"><span class="math">ixe^{itx}</span>．</span>由密度的对称性和 <span class="stop"><span class="math">g'(x)=-xg(x)</span>，</span></p>
<div class="math display">\E|G|=2\int_0^\infty xg(x)\,dx =-2\int_0^\infty g'(x)\,dx=2g(0)&lt;\infty .</div>
<p>因此差商的实部和虚部的绝对值都不超过可积函数 <span class="stop"><span class="math">|x|</span>．</span>分别应用支配收敛定理，将极限移到积分号内，得</p>
<div class="math display">\psi'(t)=i\int_{\R}xe^{itx}g(x)\,dx =-i\int_{\R}e^{itx}g'(x)\,dx .</div>
<h4>分部积分</h4>
<p>对 <span class="math">g'(x)</span> 积分，对 <span class="math">e^{itx}</span> 求导，积分中就重新出现 <span class="stop"><span class="math">e^{itx}g(x)</span>．</span>先在区间 <span class="math">[-R,R]</span> 上计算，</p>
<div class="math display">\int_{-R}^R e^{itx}g'(x)\,dx =\left[e^{itx}g(x)\right]_{-R}^R-it\int_{-R}^Re^{itx}g(x)\,dx .</div>
<p>令 <span class="math">R</span> 趋于无穷，边界项的模至多为 <span class="stop"><span class="math">2g(R)</span>，</span>趋于零．右端的积分趋于 <span class="stop"><span class="math">\psi(t)</span>．</span>两边同乘以 <span class="stop"><span class="math">-i</span>，</span>得 <span class="math">\psi'(t)=(-i)(-it)\psi(t)=-t\psi(t)</span>．</p>
<p>因此 <span class="math">e^{t^2/2}\psi(t)</span> 的导数为零．由 <span class="stop"><span class="math">\psi(0)=1</span>，</span>这个乘积恒为 <span class="stop"><span class="math">1</span>．</span>于是</p>
<div class="named mainformula"><span class="ename">正态分布</span><div class="math display">\psi(t)=e^{-t^2/2},\qquad \left[\psi\left(\frac{t}{\sqrt n}\right)\right]^n =\left(e^{-t^2/(2n)}\right)^n=e^{-t^2/2}.</div><span class="number">(59)</span></div>
<p>独立标准正态变量之和经标准化后，特征函数保持不变．</p>
<div class="folio" id="page-63" data-folio="63"><a href="#page-63">第 63 页</a></div>
<h3 id="section-i-58-8">原点附近的二阶展开</h3>
<p>比较 <span class="math">\varphi(t/\sqrt n)^n</span> 与 <span class="math">\psi(t/\sqrt n)^n</span>，首先要估计单个因子之差．固定 <span class="stop"><span class="math">t\ne0</span>，</span>令 <span class="stop"><span class="math">u=t/\sqrt n</span>．</span>由 <span class="stop"><span class="math">nu^2=t^2</span>，</span>若因子之差除以 <span class="math">u^2</span> 后趋于零，原差乘以 <span class="math">n</span> 后也趋于零．公平抛币时，<span class="math">\varphi(u)=\cos u</span>．它与 <span class="math">\psi(u)=e^{-u^2/2}</span> 在原点的常数项都是 <span class="stop"><span class="math">1</span>，</span>一次项都是零，二次项都是 <span class="stop"><span class="math">-u^2/2</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大中心极限定理插图"><img width="765" height="240" style="max-width:73.9%" loading="lazy" decoding="async" src="fig/i-3.svg" data-day="fig/i-3.svg" data-night="fig/i-3-night.svg" alt="中心极限定理插图"></button><figcaption><b>图 32</b> 固定 <span class="stop"><span class="math">t=1</span>，</span>横轴为抛币次数 <span class="stop"><span class="math">n</span>．</span>蓝点的高度是 <span class="math">\cos^n(1/\sqrt n)</span>，例如 <span class="math">n=4</span> 时为 <span class="math">\cos^4(1/2)\approx0.5931</span>．红线的高度为 <span class="math">\psi(1)=e^{-1/2}</span>．</figcaption></figure>
<p>这三个系数只由总概率、均值和二阶矩决定．为证明这一点，取 <span class="stop"><span class="math">Y=Y_1</span>，</span>则 <span class="stop"><span class="math">\E Y=0</span>，</span><span class="stop"><span class="math">\E Y^2=1</span>．</span>上页的差商估计适用于任意实数，故</p>
<div class="math display">\left|\frac{e^{i(u+h)Y}-e^{iuY}}h\right|\le |Y|.</div>
<p>由柯西与施瓦茨不等式，<span class="math">\E|Y|\le\sqrt{\E Y^2}=1</span>．因此可用支配收敛定理在期望内求导，得 <span class="math">\varphi'(u)=\E[iYe^{iuY}]</span>．</p>
<p>再求一次导数，差商多出因子 <span class="stop"><span class="math">iY</span>，</span>模的上界变为 <span class="stop"><span class="math">Y^2</span>．</span>由二阶矩有限，可再次使用支配收敛定理，得</p>
<div class="math display">\varphi''(u)=-\E[Y^2e^{iuY}].</div>
<p>当 <span class="math">u</span> 趋于 <span class="math">u_0</span> 时，被积函数逐点趋于 <span class="math">-Y^2e^{iu_0Y}</span>，模仍由 <span class="math">Y^2</span> 控制，故 <span class="math">\varphi''</span> 连续．在原点，</p>
<div class="math display">\varphi(0)=1,\qquad \varphi'(0)=i\E Y=0,\qquad \varphi''(0)=-\E Y^2=-1 .</div>
<p>对实部和虚部分别用二阶泰勒公式，得到</p>
<div class="math display">\varphi(u)=\varphi(0)+u\varphi'(0)+\frac{u^2}{2}\varphi''(0)+o(u^2).</div>
<p>代入三个系数，再将 <span class="math">e^{-u^2/2}</span> 在零点展开，得</p>
<div class="named mainformula"><span class="ename">二阶展开</span><div class="math display" data-narrow="\begin{gathered}\varphi(u)=1-\tfrac12u^2+o(u^2),\\[4pt] \psi(u)=1-\tfrac12u^2+o(u^2).\end{gathered}">\varphi(u)=1-\tfrac12u^2+o(u^2),\qquad \psi(u)=1-\tfrac12u^2+o(u^2).</div><span class="number">(60)</span></div>
<p>记号 <span class="math">o(u^2)</span> 表示余项除以 <span class="math">u^2</span> 后趋于零．两式的余项可以不同．</p>
<div class="folio" id="page-64" data-folio="64"><a href="#page-64">第 64 页</a></div>
<h3 id="section-i-58-9">从特征函数的极限到分布收敛</h3>
<p>两列数即使都趋于 <span class="stop"><span class="math">1</span>，</span>取 <span class="math">n</span> 次幂后也可能有不同的极限．例如 <span class="math">1</span> 和 <span class="math">1-1/n</span> 的 <span class="math">n</span> 次幂分别趋于 <span class="math">1</span> 和 <span class="stop"><span class="math">e^{-1}</span>．</span>两者之差恰为 <span class="stop"><span class="math">1/n</span>，</span>上页的展开给出了更小的误差．固定 <span class="stop"><span class="math">t\ne0</span>，</span>令 <span class="stop"><span class="math">u=t/\sqrt n</span>，</span><span class="stop"><span class="math">a=\varphi(u)</span>，</span><span class="stop"><span class="math">b=\psi(u)</span>．</span>两式的常数项、一次项和二次项完全相同，故 <span class="math">(a-b)/u^2</span> 趋于零．又因 <span class="stop"><span class="math">nu^2=t^2</span>，</span></p>
<div class="math display">n|a-b|=t^2\left|\frac{\varphi(u)-\psi(u)}{u^2}\right| \quad\text{随 }n\text{ 增大趋于零．}</div>
<p>比较两个标准化总和的特征函数，需要估计取 <span class="math">n</span> 次幂后的差．将幂差分解为</p>
<div class="math display">a^n-b^n=(a-b)(a^{n-1}+a^{n-2}b+\cdots+b^{n-1}).</div>
<p>由于 <span class="stop"><span class="math">|a|,|b|\le1</span>，</span>括号内的 <span class="math">n</span> 项每项的模均不超过 <span class="stop"><span class="math">1</span>．</span>由三角不等式，</p>
<div class="named mainformula"><span class="ename">幂差估计</span><div class="math display">|\varphi_{Z_n}(t)-e^{-t^2/2}|=|a^n-b^n|\le n|a-b|.</div><span class="number">(61)</span></div>
<p>右端趋于零．在 <span class="math">t=0</span> 处，两个特征函数的值都为 <span class="stop"><span class="math">1</span>．</span>因此对每个实数 <span class="stop"><span class="math">t</span>，</span><span class="math">\varphi_{Z_n}(t)</span> 都趋于 <span class="stop"><span class="math">\psi(t)</span>．</span></p>
<div class="key">莱维连续性定理　设 <span class="math">W_n</span> 和 <span class="math">W</span> 是实随机变量．若对每个实数 <span class="math">t</span> 都有 <span class="math">\lim_n\varphi_{W_n}(t)=\varphi_W(t)</span>，则 <span class="math">W_n</span> 依分布收敛于 <span class="stop"><span class="math">W</span>．</span></div>
<p>这里引用该定理中由特征函数推得分布收敛的方向．取 <span class="stop"><span class="math">W_n=Z_n</span>，</span><span class="stop"><span class="math">W=G</span>．</span>上面的逐点极限正好是 <span class="math">G</span> 的特征函数，故 <span class="math">Z_n</span> 依分布收敛于 <span class="stop"><span class="math">G</span>．</span>由 <span class="math">\Phi</span> 处处连续，<span class="math">\P(Z_n\le x)</span> 在每个 <span class="math">x</span> 处都趋于 <span class="stop"><span class="math">\Phi(x)</span>．</span>这就证明了中心极限定理．</p>
<h3 class="tasks" id="tasks-i">习题<a href="#page-178">查看解答</a></h3>
<div class="question" id="task-i-1"><a href="#answer-i-1" aria-label="第 1 题解答">1</a><div>独立抛一枚公平硬币 <span class="math">48</span> 次．求正面总数从 <span class="math">21</span> 到 <span class="math">27</span> 对应的矩形个数，将 <span class="math">\P(21\le S_{48}\le27)</span> 写成二项概率之和，并用连续性修正作正态近似．</div></div>
<div class="question" id="task-i-2"><a href="#answer-i-2" aria-label="第 2 题解答">2</a><div>设 <span class="math">B_j</span> 为独立公平抛币的正面示性变量．求 <span class="math">Y_j=2B_j-1</span> 和 <span class="math">W_n=(Y_1+\cdots+Y_n)/\sqrt n</span> 的特征函数，利用对数求 <span class="math">W_n</span> 的特征函数的极限．</div></div>
<div class="question" id="task-i-3"><a href="#answer-i-3" aria-label="第 3 题解答">3</a><div>将一次公平抛币的结果重复记录 <span class="math">n</span> 次，仍按独立情形的公式标准化总和．求所得结果落在 <span class="math">[-1,1]</span> 内的概率，并指出上述证明中失效的步骤．</div></div>
<div class="try"><a href="../../labs/probability/">概率实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-52">大数定律</a>
<a class="next" href="#page-65">扩张定理与零一律</a>
</div></section>
<section id="chapter-65" data-title="扩张定理与零一律" class="chapter lecture" style="--day:#4134CA;--night:#ADA9FF">
<div id="page-65" class="banner" data-folio="65" style="background-image:url(banners/j.webp)"><p>概率论篇　·　65 至 71 页</p><h2>扩张定理与零一律</h2></div>
<div class="bodytext">
<p>设 <span class="math">B_n</span> 表示第 <span class="math">n</span> 次抛掷的结果，反面记为 <span class="stop"><span class="math">0</span>，</span>正面记为 <span class="stop"><span class="math">1</span>．</span>两次抛掷得到 <span class="math">00,01,10,11</span> 的概率之比为 <span class="stop"><span class="math">1:1:1:3</span>．</span>右表列出两次的联合分布．只保留第一次的结果，应得到左表．</p>
<div class="math display" data-narrow="\begin{gathered}\begin{array}{c|cc} B_1 &amp; 0&amp;1\\ \hline \P &amp;\color{teal}1/3&amp;\color{cobalt}2/3 \end{array} \\[6pt] \begin{array}{c|cccc} (B_1,B_2)&amp;00&amp;01&amp;10&amp;11\\ \hline \P &amp;\color{teal}1/6&amp;\color{teal}1/6&amp;\color{cobalt}1/6&amp;\color{cobalt}1/2 \end{array}\end{gathered}">\begin{array}{c|cc} B_1 &amp; 0&amp;1\\ \hline \P &amp;\color{teal}1/3&amp;\color{cobalt}2/3 \end{array} \qquad\qquad \begin{array}{c|cccc} (B_1,B_2)&amp;00&amp;01&amp;10&amp;11\\ \hline \P &amp;\color{teal}1/6&amp;\color{teal}1/6&amp;\color{cobalt}1/6&amp;\color{cobalt}1/2 \end{array}</div>
<p>事件 <span class="math">\{B_1=0\}</span> 由 <span class="math">00</span> 和 <span class="math">01</span> 组成．这两种结果互斥，概率相加得 <span class="stop"><span class="math">1/6+1/6=1/3</span>．</span>同样，首位为 <span class="math">1</span> 的概率为 <span class="stop"><span class="math">1/6+1/2=2/3</span>．</span>这样从联合分布求出了第一位的<strong>边缘分布</strong>．</p>
<p>按 <span class="math">00,01,10,11</span> 排列，首位为 <span class="math">0</span> 的两项与首位为 <span class="math">1</span> 的两项可分别用矩阵的两行求和．</p>
<div class="named lineeq"><span class="ename">对第二位求和</span><div class="math display">\begin{pmatrix}1&amp;1&amp;0&amp;0\\0&amp;0&amp;1&amp;1\end{pmatrix} \frac16\begin{pmatrix}1\\1\\1\\3\end{pmatrix} =\frac16\begin{pmatrix}2\\4\end{pmatrix} =\begin{pmatrix}1/3\\2/3\end{pmatrix}.</div><span class="number">(62)</span></div>
<p>若左表改为 <span class="stop"><span class="math">(1/2,1/2)</span>，</span>它给出 <span class="math">\P(B_1=0)=1/2</span>，右表仍给出 <span class="stop"><span class="math">1/3</span>．</span>两表各自都是概率分布，合在一起就有矛盾．</p>
<figure><button type="button" class="drawing" aria-label="放大扩张定理与零一律插图"><img width="1023" height="276" style="max-width:98.8%" loading="lazy" decoding="async" src="fig/j-1.svg" data-day="fig/j-1.svg" data-night="fig/j-1-night.svg" alt="扩张定理与零一律插图"></button><figcaption><b>图 33</b> 各段长度表示相应记录的概率．前两行中，<span class="math">00</span> 与 <span class="math">01</span> 两段合起来正好覆盖首位为 <span class="math">0</span> 的区间．末行改用另一张首位分布表，首位为 <span class="math">0</span> 的区间多出 <span class="stop"><span class="math">1/2-1/3=1/6</span>．</span></figcaption></figure>
<p>一般地，记 <span class="math">q(s)</span> 为记录以有限数字串 <span class="math">s</span> 开头的概率．将以 <span class="math">s</span> 开头的记录按下一位分成两组．两张表要描述同一次试验，就须满足</p>
<div class="named mainformula"><span class="ename">相容条件</span><div class="math display">q(s0)+q(s1)=q(s).</div><span class="number">(63)</span></div>
<p>反过来，从短记录延长到长记录时，<span class="math">q(11)=1/2</span> 只确定 <span class="math">q(110)</span> 与 <span class="math">q(111)</span> 的和．这两项可以各为 <span class="stop"><span class="math">1/4</span>，</span>也可以分别为 <span class="math">1/8</span> 和 <span class="stop"><span class="math">3/8</span>．</span></p>
<div class="folio" id="page-66" data-folio="66"><a href="#page-66">第 66 页</a></div>
<h3 id="section-j-65-1">用同一个均匀随机数生成整条记录</h3>
<p>设每个有限串 <span class="math">s</span> 的概率 <span class="math">q(s)</span> 都已给定，各项非负，满足相容条件，且 <span class="math">q(\text{空串})=1</span>．从空串起，每多写一位，每项分成两项，总和仍为 <span class="stop"><span class="math">1</span>．</span></p>
<p>若按各张表分别抽样，第一次抽得 <span class="stop"><span class="math">0</span>，</span>再按两位的表抽样，可能抽得 <span class="stop"><span class="math">11</span>．</span>要让短记录始终是长记录的开头，可以让所有抽样共用同一个随机数．</p>
<p>沿用上一页的联合分布．在 <span class="math">[0,1)</span> 上均匀取一点 <span class="stop"><span class="math">u</span>．</span>按 <span class="math">00,01,10,11</span> 的次序划分区间，每段长度等于前两次抛掷得到该结果的联合概率．前两段的总长为 <span class="stop"><span class="math">1/3</span>，</span>第三段长 <span class="stop"><span class="math">1/6</span>，</span>因此 <span class="math">10</span> 对应 <span class="stop"><span class="math">[1/3,1/2)</span>．</span>若 <span class="math">q(100)=q(101)=1/12</span>，就将第三段平分．落在左半段时第三位为 <span class="stop"><span class="math">0</span>，</span>落在右半段时第三位为 <span class="stop"><span class="math">1</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大扩张定理与零一律插图"><img width="924" height="285" style="max-width:89.3%" loading="lazy" decoding="async" src="fig/j-2.svg" data-day="fig/j-2.svg" data-night="fig/j-2-night.svg" alt="扩张定理与零一律插图"></button><figcaption><b>图 34</b> 下图放大了上图中标为 <span class="math">10</span> 的区间．分界点是 <span class="math">1/3+1/12=5/12</span>．由于 <span class="math">1/3&lt;0.39&lt;5/12</span>，点 <span class="math">u=0.39</span> 对应的前三位为 <span class="stop"><span class="math">100</span>．</span></figcaption></figure>
<p>保持前两位的分布不变，改设在已知前两位为 <span class="math">10</span> 时，第三位取 <span class="math">0</span> 的概率是 <span class="stop"><span class="math">1/4</span>．</span>由乘法公式，<span class="math">q(100)=(1/6)(1/4)=1/24</span>，<span class="math">q(101)=(1/6)(3/4)=1/8</span>．分界点移到 <span class="stop"><span class="math">1/3+1/24=3/8</span>．</span>因 <span class="math">3/8&lt;0.39&lt;1/2</span>，前三位变为 <span class="stop"><span class="math">101</span>，</span>前两位仍为 <span class="stop"><span class="math">10</span>．</span></p>
<h3 id="section-j-65-2">逐层细分区间</h3>
<p>空串对应整个区间．若 <span class="math">s</span> 已对应于长度为 <span class="math">q(s)</span> 的区间 <span class="stop"><span class="math">I_s=[a,b)</span>，</span>规定</p>
<div class="math display" data-narrow="\begin{gathered}I_{s0}=[a,a+q(s0)),\\[4pt] I_{s1}=[a+q(s0),b).\end{gathered}">I_{s0}=[a,a+q(s0)),\qquad I_{s1}=[a+q(s0),b).</div>
<p>由相容条件，分界点在 <span class="math">a</span> 与 <span class="math">b</span> 之间，右段长 <span class="math">b-a-q(s0)=q(s1)</span>．各段左闭右开，长度为零的区间为空集．所以每个 <span class="math">u</span> 在每一层恰好属于一段．</p>
<p>每个子区间都包含在原区间内，故前 <span class="math">n</span> 位一经确定，以后无论再分多少次都保持不变．把每层新添的数字按次序写下，得到一条无穷序列 <span class="stop"><span class="math">W(u)</span>．</span></p>
<div class="folio" id="page-67" data-folio="67"><a href="#page-67">第 67 页</a></div>
<h3 id="section-j-65-3">从柱集到序列上的概率</h3>
<p>在上述构造中，<span class="math">u\in[1/3,1/2)</span> 恰好等价于 <span class="math">W(u)</span> 以 <span class="math">10</span> 开头．取样本空间 <span class="math">\Omega=\{0,1\}^{\N}</span>，其中每个样本点 <span class="math">\omega</span> 是一条无穷序列．坐标函数 <span class="math">B_n(\omega)=\omega_n</span> 取出第 <span class="math">n</span> 位．所有以 <span class="math">s</span> 开头的序列组成<strong>柱集</strong> <span class="stop"><span class="math">[s]</span>．</span>例如</p>
<div class="math display" data-narrow="\begin{gathered}[10]=\{B_1=1\}\cap\{B_2=0\},\\[4pt] \{B_2=0\}=[00]\cup[10].\end{gathered}">[10]=\{B_1=1\}\cap\{B_2=0\},\qquad \{B_2=0\}=[00]\cup[10].</div>
<p>每个柱集都由有限个坐标条件取交得到．反过来，事件 <span class="math">\{B_n=0\}</span> 是所有长度为 <span class="math">n</span> 且末位为 <span class="math">0</span> 的串对应的柱集之并，<span class="math">\{B_n=1\}</span> 也有类似表示．所以柱集生成的 <span class="math">\sigma</span> 代数恰好是 <span class="math">\F=\sigma(B_1,B_2,\ldots)</span>．</p>
<p>用 <span class="math">\lambda</span> 表示 <span class="math">[0,1)</span> 上的长度测度．按区间的构造，<span class="math">W(u)</span> 以 <span class="math">s</span> 开头等价于 <span class="stop"><span class="math">u\in I_s</span>，</span>故</p>
<div class="named lineeq"><span class="ename">柱集的原像</span><div class="math display">W^{-1}([s])=I_s,\qquad \lambda(I_s)=q(s).</div><span class="number">(64)</span></div>
<p>原像可测的集合构成一个 <span class="math">\sigma</span> 代数，因为取原像保持全集、补集和可列并．这个 <span class="math">\sigma</span> 代数包含全部柱集，故也包含 <span class="stop"><span class="math">\F</span>．</span>于是 <span class="math">W</span> 可测，可以定义</p>
<div class="named mainformula"><span class="ename">序列的分布</span><div class="math display">\P(A)=\lambda(W^{-1}(A)),\qquad A\in\F.</div><span class="number">(65)</span></div>
<p>全集的原像是 <span class="stop"><span class="math">[0,1)</span>，</span>互斥事件的原像也互斥，所以 <span class="math">\P</span> 的总质量为 <span class="stop"><span class="math">1</span>，</span>且继承了 <span class="math">\lambda</span> 的可列可加性．每个柱集都满足 <span class="stop"><span class="math">\P([s])=q(s)</span>．</span>例如 <span class="math">\P([10])=1/2-1/3=1/6</span>．某些无穷序列的原像可以为空集．</p>
<h3 id="section-j-65-4">实值序列的扩张定理</h3>
<p>对实值序列，乘积 <span class="math">\sigma</span> 代数由各坐标落在博雷尔集中的事件生成．忽略第 <span class="math">n+1</span> 项，就要允许它取任意实数．因此，前 <span class="math">n</span> 项落在 <span class="math">D</span> 内，在前 <span class="math">n+1</span> 项的联合分布中对应 <span class="stop"><span class="math">D\times\R</span>．</span></p>
<div class="key">柯尔莫哥洛夫扩张定理　设 <span class="math">\mu_n</span> 是 <span class="math">\R^n</span> 上的博雷尔概率测度．若对每个 <span class="math">n\ge1</span> 和每个博雷尔集 <span class="math">D\subseteq\R^n</span> 都有 <span class="math">\mu_{n+1}(D\times\R)=\mu_n(D)</span>，则在 <span class="math">\R^\N</span> 的乘积 <span class="math">\sigma</span> 代数上存在唯一的概率测度，使前 <span class="math">n</span> 个坐标的联合分布为 <span class="stop"><span class="math">\mu_n</span>．</span></div>
<p>实值情形的存在性见 Durrett 教材附录 A.3．在两种情形下，唯一性的难点都在于涉及无穷多个坐标的事件．</p>
<div class="folio" id="page-68" data-folio="68"><a href="#page-68">第 68 页</a></div>
<h3 id="section-j-65-5">用有限次观察逼近事件</h3>
<p>独立抛掷一枚公平硬币无穷多次．记 <span class="math">A</span> 为至少出现一次正面，<span class="math">C_n</span> 为前 <span class="math">n</span> 次中至少出现一次正面．有限维分布给出 <span class="stop"><span class="math">\P(C_n)</span>．</span>若前 <span class="math">n</span> 次全为反面，仍无法断定 <span class="math">A</span> 不发生．</p>
<p>用 <span class="math">C_n</span> 代替 <span class="stop"><span class="math">A</span>，</span>只会漏掉前 <span class="math">n</span> 次全为反面、以后出现过正面的记录．因此</p>
<div class="math display">\P(A\setminus C_n)\le \P(B_1=0,\ldots,B_n=0)=2^{-n}.</div>
<p>取 <span class="stop"><span class="math">n=20</span>，</span>漏判的概率就小于百万分之一．一般地，用事件 <span class="math">C</span> 逼近 <span class="math">A</span> 时，可能漏掉 <span class="math">A</span> 中的结果，也可能计入 <span class="math">A</span> 以外的结果．两类误差合起来就是<strong>对称差</strong></p>
<div class="math display">A\triangle C=(A\setminus C)\cup(C\setminus A).</div>
<figure><button type="button" class="drawing" aria-label="放大扩张定理与零一律插图"><img width="1014" height="204" style="max-width:98.0%" loading="lazy" decoding="async" src="fig/j-3.svg" data-day="fig/j-3.svg" data-night="fig/j-3-night.svg" alt="扩张定理与零一律插图"></button><figcaption><b>图 35</b> 实线框内是 <span class="stop"><span class="math">A</span>，</span>虚线框内是 <span class="stop"><span class="math">C</span>．</span>粉色区域是 <span class="math">A\setminus C=C^c\setminus A^c</span>，黄色区域是 <span class="math">C\setminus A=A^c\setminus C^c</span>．所以 <span class="math">A^c\triangle C^c=A\triangle C</span>．</figcaption></figure>
<p>从 <span class="math">\P(A)</span> 和 <span class="math">\P(C)</span> 中各减去公共部分的概率 <span class="stop"><span class="math">\P(A\cap C)</span>，</span>剩下两个非负数．它们之差的绝对值不超过它们的和，所以</p>
<div class="named lineeq"><span class="ename">概率之差</span><div class="math display">|\P(A)-\P(C)|\le \P(A\triangle C).</div><span class="number">(66)</span></div>
<h3 id="section-j-65-6">单个坐标条件的有限组合</h3>
<p>对实值序列 <span class="math">B_1,B_2,\ldots</span>，将形如 <span class="math">\{B_i\in D_i\}</span> 的事件作有限次交、并、补运算，其中 <span class="math">D_i</span> 为博雷尔集．所得的集合族记为 <span class="stop"><span class="math">\mathcal A</span>．</span>它含有全集，对补集和有限并封闭，称为集合代数．它生成 <span class="math">\F=\sigma(B_1,B_2,\ldots)</span>．</p>
<p>每个 <span class="math">C\in\mathcal A</span> 只涉及有限多个坐标．例如，<span class="math">\{B_1&gt;0\}\cup\{B_3\le 1\}</span> 由前三项就能确定．二元情形下，每个由前 <span class="math">n</span> 位确定的事件都可写成若干个长度为 <span class="math">n</span> 的串所对应的柱集之并．</p>
<div class="key">有限逼近　给定概率测度 <span class="stop"><span class="math">\P</span>，</span>对每个 <span class="math">A\in\F</span> 和每个 <span class="math">\varepsilon&gt;0</span>，都存在 <span class="math">C\in\mathcal A</span>，使 <span class="math">\P(A\triangle C)&lt;\varepsilon</span>．</div>
<div class="folio" id="page-69" data-folio="69"><a href="#page-69">第 69 页</a></div>
<h3 id="section-j-65-7">有限逼近的证明</h3>
<p>要证明所有事件都能逼近，只须验证能逼近的事件构成一个包含生成族的 <span class="math">\sigma</span> 代数．记 <span class="math">\mathcal D</span> 为 <span class="math">\F</span> 中能以任意精度逼近的事件组成的集合族．若 <span class="math">A\in\mathcal A</span>，取 <span class="math">C=A</span> 就有零误差，故 <span class="math">\mathcal A\subseteq\mathcal D</span>．又因 <span class="math">A^c\triangle C^c=A\triangle C</span>，以 <span class="math">C^c</span> 逼近 <span class="math">A^c</span> 的误差相同，故 <span class="math">\mathcal D</span> 对补集封闭．</p>
<p>设 <span class="math">A_1,A_2,\ldots\in\mathcal D</span>，记 <span class="math">A=\bigcup_{i\ge1}A_i</span>．为证明 <span class="math">A\in\mathcal D</span>，把允许的误差 <span class="math">\varepsilon</span> 分成两半，一半用于截取有限项，另一半用于逼近这些项．</p>
<p>令 <span class="math">U_m=\bigcup_{i=1}^m A_i</span>．因为 <span class="math">U_m</span> 递增且并集为 <span class="stop"><span class="math">A</span>，</span>由概率的下连续性，<span class="math">\P(A\setminus U_m)=\P(A)-\P(U_m)</span> 趋于零．故可固定一个 <span class="stop"><span class="math">m</span>，</span>使</p>
<div class="math display">\P(A\setminus U_m)&lt;\varepsilon/2.</div>
<p>对每个 <span class="stop"><span class="math">i\le m</span>，</span>由 <span class="math">A_i\in\mathcal D</span>，可取 <span class="math">C_i\in\mathcal A</span>，使 <span class="math">\P(A_i\triangle C_i)&lt;\varepsilon/(2m)</span>．令 <span class="math">C=\bigcup_{i=1}^m C_i</span>，则 <span class="math">C\in\mathcal A</span>．只要每对 <span class="math">A_i,C_i</span> 的判断一致，<span class="math">U_m</span> 与 <span class="math">C</span> 的判断也一致．所以</p>
<div class="math display">A\triangle C\subseteq (A\setminus U_m)\cup\bigcup_{i=1}^m(A_i\triangle C_i).</div>
<p>由并集的概率上界，<span class="math">\P(A\triangle C)&lt;\varepsilon/2+m\cdot\varepsilon/(2m)=\varepsilon</span>．于是 <span class="math">\mathcal D</span> 对可列并封闭．它是包含 <span class="math">\mathcal A</span> 的 <span class="math">\sigma</span> 代数，故 <span class="math">\F=\sigma(\mathcal A)\subseteq\mathcal D</span>．再由定义得 <span class="math">\mathcal D=\F</span>．</p>
<h3 id="section-j-65-8">扩张的唯一性</h3>
<p>设 <span class="math">\P,\mathrm Q</span> 给出相同的有限维分布．每个 <span class="math">C\in\mathcal A</span> 只涉及前若干项，故 <span class="math">\P(C)=\mathrm Q(C)</span>．若用 <span class="math">C</span> 逼近 <span class="stop"><span class="math">A</span>，</span>就有</p>
<div class="math display">\P(A)-\mathrm Q(A)=[\P(A)-\P(C)]+[\mathrm Q(C)-\mathrm Q(A)].</div>
<p>第一项要用 <span class="math">\P(A\triangle C)</span> 估计，第二项要用 <span class="math">\mathrm Q(A\triangle C)</span> 估计．若分别选两个近似事件，中间两项就未必抵消．为使同一个 <span class="math">C</span> 同时满足两项要求，可控制两个误差的平均值．</p>
<p>对概率测度 <span class="math">\nu=(\P+\mathrm Q)/2</span> 应用有限逼近，取 <span class="math">C</span> 使 <span class="math">\nu(A\triangle C)&lt;\varepsilon</span>．对上式应用三角不等式，得</p>
<div class="math display" data-narrow="\begin{aligned} &amp;|\P(A)-\mathrm Q(A)|\\ &amp;\le |\P(A)-\P(C)|+|\mathrm Q(C)-\mathrm Q(A)|\\ &amp;\le \P(A\triangle C)+\mathrm Q(A\triangle C)&lt;2\varepsilon. \end{aligned}">\begin{aligned} |\P(A)-\mathrm Q(A)|&amp;\le |\P(A)-\P(C)|+|\mathrm Q(C)-\mathrm Q(A)|\\ &amp;\le \P(A\triangle C)+\mathrm Q(A\triangle C)&lt;2\varepsilon. \end{aligned}</div>
<p>因为 <span class="math">\varepsilon</span> 可任意小，对每个 <span class="math">A\in\F</span> 都有 <span class="math">\P(A)=\mathrm Q(A)</span>．</p>
<div class="folio" id="page-70" data-folio="70"><a href="#page-70">第 70 页</a></div>
<h3 id="section-j-65-9">尾事件与相互独立的两段记录</h3>
<p>把“至少出现一次正面”改成“出现无穷多次正面”，记后一事件为 <span class="stop"><span class="math">A</span>．</span>若整条记录只有一次正面，删去开头几项就可能删去这一次正面．若正面有无穷多次，删去任意有限项后，余下的正面仍有无穷多次．因此，从任意第 <span class="math">m</span> 项开始的整段记录都能确定 <span class="math">A</span> 是否发生．具体地，对每个 <span class="stop"><span class="math">m\ge1</span>，</span></p>
<div class="math display">A=\bigcap_{r\ge m}\bigcup_{k\ge r}\{B_k=1\}.</div>
<p>内层并集表示从第 <span class="math">r</span> 次起至少有一次正面．外层交集要求这个条件对所有 <span class="math">r\ge m</span> 成立．右边只涉及第 <span class="math">m</span> 项及以后的记录．</p>
<p>一般地，令 <span class="math">\mathcal T_m=\sigma(B_m,B_{m+1},\ldots)</span>．若事件 <span class="math">A</span> 对每个 <span class="math">m</span> 都满足 <span class="math">A\in\mathcal T_m</span>，就称 <span class="math">A</span> 为<strong>尾事件</strong>．这些事件组成尾 <span class="math">\sigma</span> 代数</p>
<div class="named lineeq"><span class="ename">尾代数</span><div class="math display">\mathcal T=\bigcap_{m\ge1}\mathcal T_m.</div><span class="number">(67)</span></div>
<div class="key">柯尔莫哥洛夫零一律　若 <span class="math">B_1,B_2,\ldots</span> 是相互独立的实随机变量，每个尾事件的概率都等于 <span class="math">0</span> 或 <span class="stop"><span class="math">1</span>．</span>各变量可以有不同的分布．</div>
<p>设 <span class="math">A</span> 为尾事件，<span class="math">C\in\mathcal A</span> 只涉及前 <span class="math">n</span> 项．为应用独立性，逼近 <span class="math">A</span> 时须避开 <span class="math">C</span> 涉及的坐标．因 <span class="math">A\in\mathcal T_{n+1}</span>，对 <span class="math">B_{n+1},B_{n+2},\ldots</span> 用有限逼近，可取只涉及后段有限项的 <span class="stop"><span class="math">D</span>，</span>使 <span class="math">\P(A\triangle D)</span> 任意小．</p>
<figure><button type="button" class="drawing" aria-label="放大扩张定理与零一律插图"><img width="915" height="117" style="max-width:88.4%" loading="lazy" decoding="async" src="fig/j-4.svg" data-day="fig/j-4.svg" data-night="fig/j-4-night.svg" alt="扩张定理与零一律插图"></button><figcaption><b>图 36</b> 前段长度固定后，可在后段选取 <span class="stop"><span class="math">D</span>，</span>使 <span class="math">\P(A\triangle D)</span> 任意小．</figcaption></figure>
<p>以 <span class="math">C</span> 为例，每个坐标只涉及有限个条件．按各条件是否成立将该坐标的取值范围分成有限个互斥的博雷尔集．例如，条件 <span class="math">B_1&gt;0</span> 和 <span class="math">B_1\le 1</span> 将实轴分为 <span class="stop"><span class="math">(-\infty,0]</span>、</span><span class="stop"><span class="math">(0,1]</span>、</span><span class="stop"><span class="math">(1,\infty)</span>．</span></p>
<p>每个坐标各选一格，将相应的条件取交，例如 <span class="math">\{0&lt;B_1\le1\}\cap\{B_2&gt;0\}</span>．在所得的每一组内，决定 <span class="math">C</span> 的所有条件都有确定的真假值．所以 <span class="math">C</span> 是若干互斥组的并．后段的 <span class="math">D</span> 也有同样的分解．</p>
<div class="folio" id="page-71" data-folio="71"><a href="#page-71">第 71 页</a></div>
<h3 id="section-j-65-10">从分段独立到零一律</h3>
<p>记前后两段的分解为 <span class="math">C=\bigcup_i C_i</span> 和 <span class="math">D=\bigcup_j D_j</span>，其中每一组内部互斥．各交集 <span class="math">C_i\cap D_j</span> 也两两互斥．每个 <span class="math">C_i</span> 和每个 <span class="math">D_j</span> 都是单个坐标条件的交，两组涉及的坐标互不重叠．由相互独立性，<span class="math">\P(C_i\cap D_j)=\P(C_i)\P(D_j)</span>．求和得</p>
<div class="math display">\P(C\cap D)=\sum_{i,j}\P(C_i)\P(D_j) =\left(\sum_i\P(C_i)\right)\left(\sum_j\P(D_j)\right)=\P(C)\P(D).</div>
<p>在这个等式中用 <span class="math">A</span> 代替 <span class="stop"><span class="math">D</span>．</span>左端的误差不超过 <span class="math">\P(A\triangle D)</span>，因为 <span class="math">(C\cap A)\triangle(C\cap D)=C\cap(A\triangle D)</span>．右端的误差为 <span class="math">\P(C)|\P(A)-\P(D)|</span>，也不超过 <span class="math">\P(A\triangle D)</span>．因此</p>
<div class="math display">|\P(C\cap A)-\P(C)\P(A)|\le 2\P(A\triangle D).</div>
<p>固定 <span class="math">C</span> 后，右边可以任意小．这就证明了每个 <span class="math">C\in\mathcal A</span> 都与 <span class="math">A</span> 独立．</p>
<h3 id="section-j-65-11">尾事件与自身独立</h3>
<p>尾事件 <span class="math">A</span> 未必属于 <span class="stop"><span class="math">\mathcal A</span>，</span>无法直接取 <span class="stop"><span class="math">C=A</span>．</span>再对整列变量应用有限逼近，取 <span class="math">C\in\mathcal A</span> 使 <span class="math">\P(A\triangle C)&lt;\varepsilon</span>．在刚证明的等式 <span class="math">\P(C\cap A)=\P(C)\P(A)</span> 中，用 <span class="math">A</span> 代替 <span class="stop"><span class="math">C</span>．</span>两端的误差各小于 <span class="stop"><span class="math">\varepsilon</span>，</span>所以</p>
<div class="math display">|\P(A\cap A)-\P(A)^2|&lt;2\varepsilon.</div>
<p>令 <span class="math">\varepsilon</span> 趋于零，再利用 <span class="stop"><span class="math">A\cap A=A</span>，</span>得到</p>
<div class="named mainformula"><span class="ename">零一律</span><div class="math display">\P(A)=\P(A)^2,\qquad \P(A)(1-\P(A))=0.</div><span class="number">(68)</span></div>
<p>因此尾事件的概率只能是 <span class="math">0</span> 或 <span class="stop"><span class="math">1</span>．</span>例如，独立抛掷公平硬币，从第 <span class="math">m</span> 次起连续 <span class="math">n</span> 次均为反面的概率为 <span class="stop"><span class="math">2^{-n}</span>．</span>令 <span class="math">n</span> 趋于无穷，从第 <span class="math">m</span> 次起一直为反面的概率为零．对 <span class="math">m</span> 取可列并，得正面出现无穷多次的概率为 <span class="stop"><span class="math">1</span>．</span></p>
<h3 class="tasks" id="tasks-j">习题<a href="#page-180">查看解答</a></h3>
<div class="question" id="task-j-1"><a href="#answer-j-1" aria-label="第 1 题解答">1</a><div>利用本讲开头的联合分布，求前两位各自为 <span class="math">1</span> 的概率，判断两次抛币的独立性．</div></div>
<div class="question" id="task-j-2"><a href="#answer-j-2" aria-label="第 2 题解答">2</a><div>独立抛币，第 <span class="math">k</span> 次正面的概率分别取 <span class="math">2^{-k}</span> 和 <span class="stop"><span class="math">1/(k+1)</span>．</span>求两种情形下正面出现无穷多次的概率．可先计算连续若干次全为反面的概率．</div></div>
<div class="question" id="task-j-3"><a href="#answer-j-3" aria-label="第 3 题解答">3</a><div>反复记录同一次公平抛币的结果．证明“正面出现无穷多次”是尾事件，求其概率，并指出零一律证明中失效的等式．</div></div>
</div><div class="turn">
<a class="prev" href="#page-58">中心极限定理</a>
<a class="next" href="#page-72">随机过程篇</a>
</div></section>
<section id="chapter-72" data-title="随机过程篇" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-72" class="banner" data-folio="72" style="background-image:url(banners/process.webp)"><p>柯尔莫哥洛夫概率论讲义　·　第 72 页</p><h2>随机过程篇</h2></div>
<div class="bodytext">
<h3 id="section-n-72-1">样本路径与分布</h3>
<p>独立抛掷一枚公平硬币两次，反面记为 <span class="stop"><span class="math">0</span>，</span>正面记为 <span class="stop"><span class="math">1</span>．</span>结果 <span class="math">01</span> 和 <span class="math">10</span> 都只有一次正面，正面出现的时刻不同．</p>
<p>记 <span class="math">S_n</span> 为前 <span class="math">n</span> 次抛掷的正面总数，规定 <span class="stop"><span class="math">S_0=0</span>．</span>表中每行对应一种试验结果，四行各有概率 <span class="stop"><span class="math">1/4</span>．</span>对同一个试验结果，三个随机变量 <span class="math">S_0,S_1,S_2</span> 分别给出三个时刻的总数．</p>
<figure id="process-demo" aria-label="两次抛掷的样本路径与正面总数的分布">
<div class="process-grid">
<table aria-label="每行是一种抛掷结果，每列是一个时刻的正面总数">
<thead><tr><th scope="col">结果</th><th scope="col"><button type="button" aria-pressed="false" aria-label="抛掷前的分布">S<sub>0</sub></button></th><th scope="col"><button type="button" aria-pressed="false" aria-label="第一次抛掷后的分布">S<sub>1</sub></button></th><th scope="col"><button type="button" aria-pressed="true" aria-label="第二次抛掷后的分布">S<sub>2</sub></button></th></tr></thead>
<tbody>
<tr><th scope="row"><button type="button" aria-pressed="false" aria-label="两次反面，记录 00">00</button></th><td>0</td><td>0</td><td>0</td></tr>
<tr><th scope="row"><button type="button" aria-pressed="true" aria-label="先反后正，记录 01">01</button></th><td>0</td><td>0</td><td>1</td></tr>
<tr><th scope="row"><button type="button" aria-pressed="false" aria-label="先正后反，记录 10">10</button></th><td>0</td><td>1</td><td>1</td></tr>
<tr><th scope="row"><button type="button" aria-pressed="false" aria-label="两次正面，记录 11">11</button></th><td>0</td><td>1</td><td>2</td></tr>
</tbody></table>
<div class="path-plot"><div><span id="path-result">01</span> 的样本路径</div><svg viewBox="0 0 172 130" aria-hidden="true">
<path class="grid-lines" d="M23 20H163 M23 61H163"/><path class="zero-line" d="M23 12V102H163"/>
<g class="ticks"><text x="38" y="13" font-style="italic">S<tspan dy="3" font-size="72%">n</tspan></text><text x="10" y="25">2</text><text x="10" y="66">1</text><text x="10" y="107">0</text><text x="35" y="123">0</text><text x="92" y="123">1</text><text x="149" y="123">2</text><text x="165" y="123" font-style="italic">n</text></g>
<polyline stroke="currentColor" stroke-width="3.5" stroke-linejoin="round" points="35,102 92,102 149,61" fill="none"/>
<circle cx="35" cy="102" r="5.5"/><circle cx="92" cy="102" r="5.5"/><circle cx="149" cy="61" r="5.5"/>
</svg></div>
<div class="mass-plot"><div>S<sub id="mass-time">2</sub> 的分布</div><svg viewBox="0 0 172 130" aria-hidden="true">
<path class="zero-line" d="M7 102H165"/>
<g class="ticks"><text x="32" y="123">0</text><text x="86" y="123">1</text><text x="140" y="123">2</text></g>
<rect x="16" y="82" width="32" height="20" rx="2"/><rect x="70" y="62" width="32" height="40" rx="2"/><rect x="124" y="82" width="32" height="20" rx="2"/>
<g class="prob-values"><text x="32" y="74">1/4</text><text x="86" y="54">1/2</text><text x="140" y="74">1/4</text></g>
</svg></div>
</div>
<figcaption>选择行首的抛掷结果，查看一条样本路径．选择列首的时刻，查看正面总数的分布．</figcaption>
<span class="process-summary" role="status" aria-atomic="true"></span>
</figure>
<p>固定试验结果，沿一行读出总数的变化．蓝框中的 <span class="math">01</span> 对应 <span class="stop"><span class="math">0,0,1</span>，</span>这条路径出现的概率为 <span class="stop"><span class="math">1/4</span>．</span>结果 <span class="math">10</span> 对应另一条路径 <span class="stop"><span class="math">0,1,1</span>．</span></p>
<p>固定时刻，沿一列统计各个取值的概率．绿框中的 <span class="math">S_2</span> 在 <span class="math">01,10</span> 两行都等于 <span class="stop"><span class="math">1</span>，</span>故 <span class="math">\P(S_2=1)=1/4+1/4=1/2</span>．右图三根柱的高度依次为 <span class="math">S_2</span> 取 <span class="math">0,1,2</span> 的概率 <span class="stop"><span class="math">1/4,1/2,1/4</span>．</span></p>
<p>一般地，同一概率空间上按时间编号的一族随机变量 <span class="math">(X_t)_{t\in T}</span> 称为<strong>随机过程</strong>．固定样本点 <span class="math">\omega</span> 得到一条<strong>样本路径</strong> <span class="math">(X_t(\omega))_{t\in T}</span>．固定时刻 <span class="stop"><span class="math">t</span>，</span><span class="math">X_t</span> 的分布就是过程在该时刻的分布．本例中 <span class="stop"><span class="math">T=\{0,1,2\}</span>，</span>过程为 <span class="math">(S_0,S_1,S_2)</span>．</p>
<h3 id="section-n-72-2">第一次抛掷后的条件分布</h3>
<p>试验开始前，<span class="math">\P(S_2=2)=1/4</span>．第一次抛掷后，表中只有两行与已知结果相符．</p>
<p>若第一次是反面，可能的结果为 <span class="stop"><span class="math">00,01</span>，</span>两次抛掷至多出现一次正面．若第一次是正面，可能的结果为 <span class="stop"><span class="math">10,11</span>，</span>两者等可能，其中只有 <span class="math">11</span> 使 <span class="stop"><span class="math">S_2=2</span>．</span>因此</p>
<div class="math display" data-narrow="\begin{gathered}\P(S_2=2\mid S_1=0)=0,\\[4pt] \P(S_2=2\mid S_1=1)=\tfrac12.\end{gathered}">\P(S_2=2\mid S_1=0)=0,\qquad \P(S_2=2\mid S_1=1)=\tfrac12.</div>
<p>再抛一次．无论前两次是 <span class="math">01</span> 还是 <span class="stop"><span class="math">10</span>，</span>都有 <span class="stop"><span class="math">S_2=1</span>．</span>第三次抛掷独立于前两次，故两条路径上 <span class="math">S_3</span> 取 <span class="math">1,2</span> 的概率各为 <span class="stop"><span class="math">1/2</span>．</span>一般地，若 <span class="stop"><span class="math">S_n=i</span>，</span>下一次抛掷后总数取 <span class="math">i,i+1</span> 的概率也各为 <span class="stop"><span class="math">1/2</span>．</span>已知当前总数，先前正面出现的次序不影响下一时刻总数的分布．</p>
</div><div class="turn">
<a class="prev" href="#page-65">扩张定理与零一律</a>
<a class="next" href="#page-73">马尔可夫链与转移矩阵</a>
</div></section>
<section id="chapter-73" data-title="马尔可夫链与转移矩阵" class="chapter lecture" style="--day:#0A6982;--night:#65D9E7">
<div id="page-73" class="banner" data-folio="73" style="background-image:url(banners/k.webp)"><p>随机过程篇　·　73 至 82 页</p><h2>马尔可夫链与转移矩阵</h2></div>
<div class="bodytext">
<p>两次抛掷后，<span class="math">01</span> 与 <span class="math">10</span> 的正面总数相同，因而对下一次总数的预测相同．现在改用两种状态，考察下一状态的分布怎样随当前状态而变．每轮独立抛掷两次公平硬币，反面记为 <span class="stop"><span class="math">0</span>，</span>正面记为 <span class="stop"><span class="math">1</span>．</span>记第 <span class="math">n</span> 轮结束时的状态为 <span class="stop"><span class="math">X_n</span>，</span>规定 <span class="stop"><span class="math">X_0=0</span>．</span></p>
<p>若 <span class="stop"><span class="math">X_n=0</span>，</span>下一轮两次均为正面时取 <span class="stop"><span class="math">X_{n+1}=1</span>，</span>否则取 <span class="stop"><span class="math">0</span>．</span>若 <span class="stop"><span class="math">X_n=1</span>，</span>则 <span class="math">X_{n+1}</span> 等于下一轮第二次抛掷的结果．</p>
<figure><button type="button" class="drawing" aria-label="放大马尔可夫链与转移矩阵插图"><img width="1068" height="339" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/k-1.svg" data-day="fig/k-1.svg" data-night="fig/k-1-night.svg" alt="马尔可夫链与转移矩阵插图"></button><figcaption><b>图 37</b> 左图方格内的数是 <span class="stop"><span class="math">X_{n+1}</span>．</span>右图蓝段和黄段的长度分别表示转入 <span class="math">0</span> 和 <span class="math">1</span> 的概率．</figcaption></figure>
<p>第二轮的四种抛掷结果等可能，且与第一轮独立．若 <span class="stop"><span class="math">X_1=0</span>，</span>只有 <span class="math">11</span> 使 <span class="stop"><span class="math">X_2=1</span>．</span>若 <span class="stop"><span class="math">X_1=1</span>，</span>则 <span class="math">01,11</span> 都使 <span class="stop"><span class="math">X_2=1</span>．</span>故</p>
<div class="named lineeq"><span class="ename">第二轮</span><div class="math display">\P(X_2=1\mid X_1=0)=\tfrac14,\quad \P(X_2=1\mid X_1=1)=\tfrac12.</div><span class="number">(69)</span></div>
<p>这两个概率不同，故 <span class="math">X_1</span> 与 <span class="math">X_2</span> 不独立．再比较两条路径 <span class="math">(X_0,X_1,X_2)=(0,0,1)</span> 和 <span class="stop"><span class="math">(0,1,1)</span>．</span>两条路径都以 <span class="math">1</span> 结束，故 <span class="math">X_3</span> 都由第三轮第二次抛掷决定，取 <span class="math">1</span> 的概率均为 <span class="stop"><span class="math">1/2</span>．</span></p>
<h3 id="section-k-73-1">给定当前状态的下一步分布</h3>
<p>设离散时间随机过程 <span class="math">X_0,X_1,\ldots</span> 取值于有限集合 <span class="stop"><span class="math">S</span>，</span>称 <span class="math">S</span> 为状态空间．设事件 <span class="math">X_0=i_0,\ldots,X_n=i</span> 的概率为正．若对每段这样的历史和每个 <span class="math">j\in S</span> 都有</p>
<div class="named mainformula"><span class="ename">马尔可夫性</span><div class="math display">\P(X_{n+1}=j\mid X_0=i_0,\ldots,X_n=i) =\P(X_{n+1}=j\mid X_n=i),</div><span class="number">(70)</span></div>
<p>则称这个过程为<strong>马尔可夫链</strong>．抛币例中，下一状态由当前状态和两次新的抛掷确定．新的抛掷与过去独立，故给定当前状态后，更早的记录不影响下一状态的条件分布．</p>
<div class="folio" id="page-74" data-folio="74"><a href="#page-74">第 74 页</a></div>
<h3 id="section-k-73-2">一步转移与路径概率</h3>
<p>从 <span class="math">0</span> 出发，两轮后处于 <span class="math">1</span> 的路径有两条．要计算每条路径出现的概率，须知道每一步从当前状态转到下一状态的概率．若从状态 <span class="math">i</span> 一步转到 <span class="math">j</span> 的条件概率与时刻 <span class="math">n</span> 无关，称链为<strong>时间齐次</strong>的．记 <span class="math">P_{ij}=\P(X_{n+1}=j\mid X_n=i)</span>．以起点为行、终点为列，得到转移矩阵 <span class="stop"><span class="math">P</span>．</span>抛币的规则每轮相同，状态按 <span class="math">0,1</span> 排列，故</p>
<div class="named lineeq"><span class="ename">转移矩阵</span><div class="math display">P=\begin{pmatrix}P_{00}&amp;P_{01}\\P_{10}&amp;P_{11}\end{pmatrix} =\begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix}.</div><span class="number">(71)</span></div>
<p>固定行号 <span class="stop"><span class="math">i</span>，</span>各列给出从 <span class="math">i</span> 出发时下一状态的分布．所以 <span class="stop"><span class="math">P_{ij}\ge0</span>，</span>且 <span class="math">\sum_jP_{ij}=1</span>．例如第二行表示从 <span class="math">1</span> 出发，转入 <span class="math">0</span> 和留在 <span class="math">1</span> 各有一半的概率．</p>
<p>用 <span class="math">001</span> 表示状态路径 <span class="math">(X_0,X_1,X_2)=(0,0,1)</span>．由乘法公式，先留在 <span class="math">0</span> 再转到 <span class="math">1</span> 的概率为 <span class="math">1\cdot P_{00}P_{01}=3/16</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大马尔可夫链与转移矩阵插图"><img width="1014" height="354" style="max-width:98.0%" loading="lazy" decoding="async" src="fig/k-2.svg" data-day="fig/k-2.svg" data-night="fig/k-2-night.svg" alt="马尔可夫链与转移矩阵插图"></button><figcaption><b>图 38</b> 沿路径将两步转移概率相乘，得到路径概率．右侧每个彩色小格代表 <span class="stop"><span class="math">1/16</span>．</span></figcaption></figure>
<p>从 <span class="math">0</span> 出发，两步后处于 <span class="math">1</span> 的路径只有 <span class="math">001</span> 和 <span class="stop"><span class="math">011</span>，</span>二者互不相交，故</p>
<div class="named lineeq"><span class="ename">两步转移</span><div class="math display">\P(X_2=1)=\textcolor{rust}{\tfrac34\cdot\tfrac14}+ \textcolor{violet}{\tfrac14\cdot\tfrac12}=\tfrac5{16}.</div><span class="number">(72)</span></div>
<p>设 <span class="math">p_i(0)=\P(X_0=i)</span>．一般地，乘法公式中每一步原以此前整段路径为条件，由马尔可夫性可改为只给定前一状态．对于齐次链，</p>
<div class="named mainformula"><span class="ename">路径概率</span><div class="math display">\P(X_0=i_0,\ldots,X_n=i_n)=p_{i_0}(0)\prod_{r=1}^{n}P_{i_{r-1}i_r}.</div><span class="number">(73)</span></div>
<p>若某一因子为零，路径从该处起就已不可能发生，等式两边同为零．</p>
<div class="folio" id="page-75" data-folio="75"><a href="#page-75">第 75 页</a></div>
<h3 id="section-k-73-3">按中间状态分解多步转移概率</h3>
<p>从 <span class="math">0</span> 出发，<span class="math">n</span> 轮后处于 <span class="stop"><span class="math">1</span>．</span>若 <span class="stop"><span class="math">n\ge2</span>，</span>中间 <span class="math">n-1</span> 轮各有两种状态，共有 <span class="math">2^{n-1}</span> 条路径．按其中一轮的状态可分为两组．记 <span class="math">P_{ij}(n)</span> 为从 <span class="math">i</span> 出发，经过 <span class="math">n</span> 步处于 <span class="math">j</span> 的概率．走零步时只能停在起点，故 <span class="stop"><span class="math">P(0)=I</span>．</span>走一步时 <span class="stop"><span class="math">P(1)=P</span>．</span></p>
<p>若要从 <span class="math">i</span> 走两步到 <span class="stop"><span class="math">j</span>，</span>第一步的终点 <span class="math">k</span> 可以是任一状态．经 <span class="math">k</span> 到达 <span class="math">j</span> 的概率是 <span class="stop"><span class="math">P_{ik}P_{kj}</span>．</span>对 <span class="math">k</span> 求和，正好是矩阵 <span class="math">P</span> 的第 <span class="math">i</span> 行与第 <span class="math">j</span> 列相乘．例如，从 <span class="math">1</span> 出发，两步后仍在 <span class="math">1</span> 的概率为</p>
<div class="math display">P_{11}(2)=P_{10}P_{01}+P_{11}P_{11} =\tfrac12\cdot\tfrac14+\tfrac12\cdot\tfrac12=\tfrac6{16}.</div>
<p>从 <span class="math">0</span> 出发已有 <span class="math">P_{01}(2)=5/16</span>．各行的和都是 <span class="stop"><span class="math">1</span>，</span>故 <span class="math">P_{00}(2)=11/16</span>，<span class="math">P_{10}(2)=10/16</span>．于是</p>
<div class="named lineeq"><span class="ename">两步转移矩阵</span><div class="math display">P(2)=P^2=\frac1{16}\begin{pmatrix}11&amp;5\\10&amp;6\end{pmatrix}.</div><span class="number">(74)</span></div>
<p>对 <span class="math">m+n</span> 步的路径，以第 <span class="math">m</span> 步后的状态 <span class="math">k</span> 分组．前一段到达 <span class="math">k</span> 的概率为 <span class="stop"><span class="math">P_{ik}(m)</span>．</span>给定这段路径，后一段到达 <span class="math">j</span> 的概率只依赖 <span class="math">k</span> 和步数 <span class="stop"><span class="math">n</span>．</span>这里用到了马尔可夫性和时间齐次性．各组相加得</p>
<div class="named mainformula"><span class="ename">多步转移</span><div class="math display">P_{ij}(m+n)=\sum_{k\in S}P_{ik}(m)P_{kj}(n).</div><span class="number">(75)</span></div>
<p>这称为查普曼与柯尔莫哥洛夫等式．矩阵形式是 <span class="math">P(m+n)=P(m)P(n)</span>．取 <span class="stop"><span class="math">n=1</span>，</span>由 <span class="math">P(0)=I</span> 逐步得到 <span class="stop"><span class="math">P(m)=P^m</span>．</span></p>
<h3 id="section-k-73-4">分布的递推</h3>
<p>当起点随机时，记 <span class="math">p_i(n)=\P(X_n=i)</span>，将各项排成行向量 <span class="stop"><span class="math">p(n)</span>．</span>时刻 <span class="math">n</span> 处于 <span class="math">i</span> 且下一步到达 <span class="math">j</span> 的概率为 <span class="stop"><span class="math">p_i(n)P_{ij}</span>．</span>对所有可能的起点求和，得</p>
<div class="named lineeq"><span class="ename">一步更新</span><div class="math display">p_j(n+1)=\sum_{i\in S}p_i(n)P_{ij},\quad p(n+1)=p(n)P.</div><span class="number">(76)</span></div>
<p>于是 <span class="stop"><span class="math">p(n)=p(0)P^n</span>．</span>抛币例中 <span class="stop"><span class="math">p(0)=(1,0)</span>，</span>故 <span class="math">p(1)=(3/4,1/4)</span>．第二轮开始时，处于状态 <span class="math">0,1</span> 的概率分别为 <span class="stop"><span class="math">3/4,1/4</span>．</span>用这两个概率给 <span class="math">P</span> 的两行加权，得</p>
<div class="math display">p(2)=\tfrac34(\tfrac34,\tfrac14)+\tfrac14(\tfrac12,\tfrac12) =(\tfrac{11}{16},\tfrac5{16}).</div>
<div class="folio" id="page-76" data-folio="76"><a href="#page-76">第 76 页</a></div>
<h3 id="section-k-73-5">状态函数与条件期望</h3>
<p>第二轮结束时，若状态为 <span class="stop"><span class="math">0</span>，</span>就得到 <span class="math">16</span> 元，若状态为 <span class="stop"><span class="math">1</span>，</span>就得到 <span class="math">32</span> 元．给各状态指定一个数，就定义了一个<strong>状态函数</strong> <span class="stop"><span class="math">f</span>．</span>本例中 <span class="math">f(0)=16,f(1)=32</span>，实际报酬为 <span class="stop"><span class="math">f(X_2)</span>．</span></p>
<p>由上一页求得的分布 <span class="math">p(2)=(11/16,5/16)</span>，可直接算出期望报酬</p>
<div class="named lineeq"><span class="ename">按第二轮状态计算</span><div class="math display">\E[f(X_2)]=\tfrac{11}{16}\cdot16+\tfrac5{16}\cdot32=21.</div><span class="number">(77)</span></div>
<p>若在第一轮结束时预测报酬，转移矩阵的两行给出不同的权重．若 <span class="stop"><span class="math">X_1=0</span>，</span>须两次正面才得 <span class="math">32</span> 元，概率为 <span class="stop"><span class="math">1/4</span>．</span>若 <span class="stop"><span class="math">X_1=1</span>，</span>只须最后一次为正面，得 <span class="math">32</span> 元的概率为 <span class="stop"><span class="math">1/2</span>．</span></p>
<p>给定第一轮的状态 <span class="stop"><span class="math">i</span>，</span>记期望报酬为 <span class="math">g(i)=\E[f(X_2)\mid X_1=i]</span>．于是</p>
<div class="named lineeq"><span class="ename">条件期望</span><div class="math display">\begin{aligned} g(0)&amp;=\tfrac34\cdot16+\tfrac14\cdot32=20,\\ g(1)&amp;=\tfrac12\cdot16+\tfrac12\cdot32=24. \end{aligned}</div><span class="number">(78)</span></div>
<figure><button type="button" class="drawing payoff-bars" aria-label="放大查看两种状态下的期望报酬"><img width="1062" height="213" style="max-width:100.0%" loading="eager" decoding="async" src="fig/k-3.svg?v=2" data-day="fig/k-3.svg?v=2" data-night="fig/k-3-night.svg?v=2" alt="第一轮状态为 0 时，期望报酬为 20 元，乘以 3/4 得 15 元．第一轮状态为 1 时，期望报酬为 24 元，乘以 1/4 得 6 元．"><span class="payoff-mobile" aria-hidden="true"><span class="payoff-legend"><span>得到 16 元</span><span>得到 32 元</span></span><span class="payoff-row"><span class="payoff-title"><span>第一轮状态为 0</span><span>期望报酬 20 元</span></span><span class="payoff-prob" style="--left:75%"><span>3/4</span><span>1/4</span></span><span class="payoff-weight">按第一轮的概率加权　(3/4) × 20 = 15</span></span><span class="payoff-row"><span class="payoff-title"><span>第一轮状态为 1</span><span>期望报酬 24 元</span></span><span class="payoff-prob" style="--left:50%"><span>1/2</span><span>1/2</span></span><span class="payoff-weight">按第一轮的概率加权　(1/4) × 24 = 6</span></span></span></button><figcaption><b>图 39</b> 蓝段和黄段的长度分别表示得到 <span class="math">16</span> 元和 <span class="math">32</span> 元的条件概率．</figcaption></figure>
<p>按第一轮的分布 <span class="math">p(1)=(3/4,1/4)</span> 对上述两个条件期望加权，由全期望公式得</p>
<div class="named lineeq"><span class="ename">按第一轮状态计算</span><div class="math display">\E[f(X_2)]=\tfrac34\cdot20+\tfrac14\cdot24=15+6=21.</div><span class="number">(79)</span></div>
<p>将 <span class="math">f</span> 写成列向量 <span class="math">(16,32)^{\mathsf T}</span>．转移矩阵 <span class="math">P</span> 的两行分别给出计算 <span class="math">g(0)</span> 和 <span class="math">g(1)</span> 的权重，故 <span class="math">g=Pf=(20,24)^{\mathsf T}</span>．一般地，若 <span class="math">\P(X_n=i)&gt;0</span>，则</p>
<div class="named mainformula"><span class="ename">一步条件期望</span><div class="math display" data-narrow="\begin{aligned} &amp;\E[f(X_{n+1})\mid X_n=i]\\ &amp;=\sum_{j\in S}P_{ij}f(j)=(Pf)(i). \end{aligned}">\E[f(X_{n+1})\mid X_n=i]=\sum_{j\in S}P_{ij}f(j)=(Pf)(i).</div><span class="number">(80)</span></div>
<p>把分布写成行向量，则 <span class="payoff-eq"><span class="math">p(n)f=\sum_i p_i(n)f(i)=\E[f(X_n)]</span>．</span>两种算法分别先算 <span class="math">p(1)P</span> 和 <span class="stop"><span class="math">Pf</span>．</span>由矩阵乘法的结合律，<span class="payoff-eq"><span class="math">[p(1)P]f=p(1)[Pf]=21</span>．</span></p>
<p>用 <span class="math">P^m</span> 的第 <span class="math">i</span> 行作权重，得 <span class="payoff-eq"><span class="math">\E[f(X_{n+m})\mid X_n=i]=(P^m f)(i)</span>．</span>若 <span class="math">f</span> 是状态 <span class="math">j</span> 的示性函数，求和中只留下第 <span class="math">j</span> 项，故 <span class="math">P^m f</span> 是 <span class="math">P^m</span> 的第 <span class="math">j</span> 列．</p>
<div class="folio" id="page-77" data-folio="77"><a href="#page-77">第 77 页</a></div>
<h3 id="section-k-73-6">状态的选取</h3>
<p class="change-text">在同一个抛币试验中，若每轮只记录状态是否改变，所得的过程不具有马尔可夫性．若还记录当前处于哪个状态，扩充后的过程就具有马尔可夫性．</p>
<p class="change-text">仍从 <span class="math">X_0=0</span> 出发．第 <span class="math">n</span> 轮若有 <span class="math">X_n\ne X_{n-1}</span>，记 <span class="stop"><span class="math">Y_n=1</span>，</span>否则记 <span class="stop"><span class="math">Y_n=0</span>．</span>固定 <span class="stop"><span class="math">Y_2=0</span>，</span>分别求 <span class="math">Y_1=0</span> 和 <span class="math">Y_1=1</span> 时第三轮改变状态的概率．</p>
<p class="change-text">若 <span class="math">(Y_1,Y_2)=(0,0)</span>，则 <span class="stop"><span class="math">X_1=X_2=0</span>．</span>第三轮须两次均为正面，状态才变为 <span class="stop"><span class="math">1</span>．</span></p>
<p class="change-text">若 <span class="math">(Y_1,Y_2)=(1,0)</span>，则 <span class="stop"><span class="math">X_1=X_2=1</span>．</span>第三轮第二次抛出反面时，状态变为 <span class="stop"><span class="math">0</span>．</span></p>
<figure><button type="button" class="drawing change-chart" aria-label="放大查看第三轮改变状态的条件概率"><img width="1062" height="306" style="max-width:100.0%" loading="eager" decoding="async" src="fig/k-4.svg?v=2" data-day="fig/k-4.svg?v=2" data-night="fig/k-4-night.svg?v=2" alt="第二轮结束时处于状态 0，第三轮仅在两次都为正面时改变状态，概率为 1/4．处于状态 1 时，第三轮最后一次为反面就改变状态，概率为 1/2．"><span class="change-data" aria-hidden="true"><span class="change-header">第三轮抛掷结果</span><span class="change-row"><span class="change-pair"><span>前两轮记录 (0, 0)</span><span>当前状态 0</span></span><span class="change-toss"><span class="same">00</span><span class="same">01</span><span class="same">10</span><span class="changed">11</span></span><span class="change-prob">第三轮从 0 变到 1 的概率为 1/4</span></span><span class="change-row"><span class="change-pair"><span>前两轮记录 (1, 0)</span><span>当前状态 1</span></span><span class="change-toss"><span class="changed">00</span><span class="same">01</span><span class="changed">10</span><span class="same">11</span></span><span class="change-prob">第三轮从 1 变到 0 的概率为 1/2</span></span></span></button><figcaption><b>图 40</b> 每行的四个方格表示第三轮的等可能结果，粉色标出使状态改变的结果．</figcaption></figure>
<p class="change-text">记录 <span class="math">(0,0)</span> 和 <span class="math">(1,0)</span> 出现的概率分别为 <span class="math">P_{00}P_{00}=9/16</span> 和 <span class="math">P_{01}P_{11}=2/16</span>，均为正．给定这两种记录，第三轮改变状态的概率分别为</p>
<div class="named lineeq"><span class="ename">给定两次记录</span><div class="math display">\begin{aligned} \P(Y_3=1\mid Y_1=0,Y_2=0)&amp;=P_{01}=\tfrac14,\\ \P(Y_3=1\mid Y_1=1,Y_2=0)&amp;=P_{10}=\tfrac12. \end{aligned}</div><span class="number">(81)</span></div>
<p class="change-text">若只知道 <span class="stop"><span class="math">Y_2=0</span>，</span>两段记录都有可能．它们的概率之和为 <span class="stop"><span class="math">11/16</span>．</span>分别用 <span class="math">9/16</span> 和 <span class="math">2/16</span> 除以 <span class="stop"><span class="math">11/16</span>，</span>得到给定 <span class="math">Y_2=0</span> 时两段记录的条件概率 <span class="math">9/11</span> 和 <span class="stop"><span class="math">2/11</span>．</span>因此</p>
<div class="math display">\P(Y_3=1\mid Y_2=0)=\tfrac9{11}\cdot\tfrac14+\tfrac2{11}\cdot\tfrac12=\tfrac{13}{44}.</div>
<p class="change-text">若 <span class="math">(Y_n)</span> 具有马尔可夫性，再给出 <span class="math">Y_1</span> 时，第三轮改变状态的概率仍应是 <span class="stop"><span class="math">13/44</span>．</span>实际算得 <span class="math">1/4</span> 和 <span class="stop"><span class="math">1/2</span>，</span>故 <span class="math">(Y_n)</span> 不具有马尔可夫性．</p>
<p class="change-text"><span class="math">Y_2=0</span> 只说明状态未变，无法确定状态是 <span class="math">0</span> 还是 <span class="stop"><span class="math">1</span>．</span>若记 <span class="math">Z_n=(X_n,Y_n)</span>，两段记录给出的 <span class="math">Z_2</span> 分别为 <span class="math">(0,0)</span> 和 <span class="stop"><span class="math">(1,0)</span>，</span>第一项就区分了这两种情形．</p>
<p class="change-text">一般地，给定 <span class="stop"><span class="math">Z_n=(i,b)</span>，</span>只需用第一项 <span class="math">i</span> 就能确定下一轮转到各状态 <span class="math">j</span> 的概率 <span class="stop"><span class="math">P_{ij}</span>．</span>由 <span class="math">i,j</span> 又能确定新记录．若 <span class="stop"><span class="math">j=i</span>，</span>则 <span class="math">Z_{n+1}=(j,0)</span>，若 <span class="stop"><span class="math">j\ne i</span>，</span>则 <span class="math">Z_{n+1}=(j,1)</span>．因此，给定 <span class="math">Z_n</span> 后，更早的记录不再影响 <span class="math">Z_{n+1}</span> 的分布．这就证明了 <span class="math">(Z_n)</span> 是齐次马尔可夫链．</p>
<div class="folio" id="page-78" data-folio="78"><a href="#page-78">第 78 页</a></div>
<h3 id="section-k-73-7">由相邻状态估计转移概率</h3>
<p>在记录 <span class="math">0,0,1,0</span> 中，状态 <span class="math">0</span> 出现三次，最后一次已没有后继状态．从 <span class="math">0</span> 出发的两次转移，一次到 <span class="stop"><span class="math">0</span>，</span>一次到 <span class="stop"><span class="math">1</span>．</span>用这段记录估计 <span class="math">P_{01}</span> 得 <span class="stop"><span class="math">1/2</span>，</span>与抛币规则给出的 <span class="math">1/4</span> 有差别．</p>
<p>一般地，<span class="math">x_0,\ldots,x_n</span> 中有 <span class="math">n</span> 次转移，末项 <span class="math">x_n</span> 只作终点．记其中从 <span class="math">i</span> 到 <span class="math">j</span> 的次数为 <span class="stop"><span class="math">N_{ij}</span>，</span>从 <span class="math">i</span> 出发的次数为 <span class="stop"><span class="math">N_i</span>，</span>则</p>
<div class="math display" data-narrow="\begin{gathered}N_{ij}=\sum_{t=0}^{n-1}\ind{\{x_t=i,\,x_{t+1}=j\}},\\[4pt] N_i=\sum_jN_{ij}.\end{gathered}">N_{ij}=\sum_{t=0}^{n-1}\ind{\{x_t=i,\,x_{t+1}=j\}},\qquad N_i=\sum_jN_{ij}.</div>
<p>将从 <span class="math">i</span> 出发的转移按终点分组，用到达 <span class="math">j</span> 的频率估计 <span class="stop"><span class="math">P_{ij}</span>，</span>即</p>
<div class="named lineeq"><span class="ename">频率估计</span><div class="math display" data-narrow="\begin{gathered}\widehat P_{ij}=\frac{N_{ij}}{N_i},\\[4pt] N_i&gt;0.\end{gathered}">\widehat P_{ij}=\frac{N_{ij}}{N_i},\qquad N_i&gt;0.</div><span class="number">(82)</span></div>
<p>若 <span class="stop"><span class="math">N_i=0</span>，</span>这段记录没有提供从 <span class="math">i</span> 出发的转移信息．</p>
<p>马尔可夫统计了普希金《叶甫盖尼·奥涅金》中的 <span class="math">20\,000</span> 个字母．将辅音记为 <span class="stop"><span class="math">0</span>，</span>元音记为 <span class="stop"><span class="math">1</span>，</span>则 <span class="math">19\,999</span> 对相邻字母给出</p>
<div class="math display" data-narrow="\begin{gathered}(N_{ij})=\begin{pmatrix}3827&amp;7534\\7534&amp;1104\end{pmatrix}, \\[4pt]\widehat P\approx\begin{pmatrix}0.337&amp;0.663\\0.872&amp;0.128\end{pmatrix}.\end{gathered}">(N_{ij})=\begin{pmatrix}3827&amp;7534\\7534&amp;1104\end{pmatrix}, \qquad\widehat P\approx\begin{pmatrix}0.337&amp;0.663\\0.872&amp;0.128\end{pmatrix}.</div>
<p>第一行的和为 <span class="stop"><span class="math">11\,361</span>，</span>故辅音之后的元音频率为 <span class="stop"><span class="math">7534/11361</span>．</span>第二行的和为 <span class="stop"><span class="math">8638</span>，</span>元音之后的元音频率为 <span class="stop"><span class="math">1104/8638</span>．</span>要判断一阶马尔可夫假设是否合适，还需考察前一个字母类别相同时，更早的字母对这一频率的影响．</p>
<div class="try"><a href="../../labs/markov/#letters">实验　相邻状态与元音频率</a></div>
<h3 id="section-k-73-8">自回归模型中的前缀状态</h3>
<p>若预测下一个符号需要用到更早的符号，可以把已经出现的整段序列作为状态．设 <span class="math">W_n</span> 为第 <span class="math">n</span> 个符号，<span class="math">w_{1:n}=(w_1,\ldots,w_n)</span> 为前 <span class="math">n</span> 个符号的一组取值，<span class="math">w_{1:0}</span> 为空串．将给定前缀后下一符号为 <span class="math">w</span> 的条件概率记为 <span class="math">q(w\mid w_{1:n})</span>．乘法公式的首项是 <span class="math">q(w_1\mid w_{1:0})</span>，即第一个符号的概率．依次相乘得</p>
<div class="named lineeq"><span class="ename">自回归分解</span><div class="math display">\P(W_1=w_1,\ldots,W_T=w_T)=\prod_{n=0}^{T-1}q(w_{n+1}\mid w_{1:n}).</div><span class="number">(83)</span></div>
<p>若以整个前缀 <span class="math">H_n=(W_1,\ldots,W_n)</span> 为状态，给定 <span class="math">H_n</span> 便知道此前所有前缀，故 <span class="math">(H_n)</span> 具有马尔可夫性．若只保留末尾两个符号，要保持原来的预测，就须保证末尾两项相同的前缀给出相同的下一符号分布．</p>
<div class="folio" id="page-79" data-folio="79"><a href="#page-79">第 79 页</a></div>
<h3 id="section-k-73-9">隐状态与观测</h3>
<p>用相邻状态的频率估计转移概率，前提是能直接观察状态．现设仪器每次以概率 <span class="math">3/4</span> 读对状态．第一次读到 <span class="math">1</span> 时，实际状态为 <span class="math">1</span> 的概率还取决于观测前的状态分布．在<strong>隐马尔可夫模型</strong>中，<span class="math">X_n</span> 按矩阵 <span class="math">P</span> 转移，读数记为 <span class="stop"><span class="math">O_n</span>．</span>给定整段状态路径后，各次读数相互独立，每次读数的分布只依赖当时的状态．给定 <span class="stop"><span class="math">X_n=j</span>，</span>读到 <span class="math">y</span> 的概率称为发射概率，记为 <span class="stop"><span class="math">B_{jy}</span>．</span></p>
<p>仍用抛币例中的转移规则．在两种状态下，读错的概率均为 <span class="stop"><span class="math">1/4</span>．</span>于是</p>
<div class="math display" data-narrow="\begin{gathered}P=\begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix}, \\[4pt] B=\begin{pmatrix}3/4&amp;1/4\\1/4&amp;3/4\end{pmatrix}.\end{gathered}">P=\begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix}, \qquad B=\begin{pmatrix}3/4&amp;1/4\\1/4&amp;3/4\end{pmatrix}.</div>
<p>两个矩阵的行号都表示当前状态．<span class="math">P</span> 的列号表示下一状态，<span class="math">B</span> 的列号表示本次读数．例如 <span class="math">P_{10}=1/2</span> 是从 <span class="math">1</span> 转到 <span class="math">0</span> 的概率，<span class="math">B_{10}=1/4</span> 是在状态 <span class="math">1</span> 时误读为 <span class="math">0</span> 的概率．</p>
<h3 id="section-k-73-10">给定首次读数的状态分布</h3>
<p>设 <span class="stop"><span class="math">X_0=0</span>，</span>则 <span class="math">X_1</span> 的分布为 <span class="stop"><span class="math">(3/4,1/4)</span>．</span>为判断首次读到 <span class="math">1</span> 时状态为 <span class="math">1</span> 的概率，须比较误读和读对这两种情形．按乘法公式，</p>
<div class="math display">\begin{aligned} \P(X_1=0,O_1=1)&amp;=\tfrac34\cdot\tfrac14=\tfrac3{16},\\ \P(X_1=1,O_1=1)&amp;=\tfrac14\cdot\tfrac34=\tfrac3{16}. \end{aligned}</div>
<figure><button type="button" class="drawing" aria-label="放大马尔可夫链与转移矩阵插图"><img width="1062" height="276" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/k-5.svg" data-day="fig/k-5.svg" data-night="fig/k-5-night.svg" alt="马尔可夫链与转移矩阵插图"></button><figcaption><b>图 41</b> 上、下两行分别对应 <span class="stop"><span class="math">X_1=0,1</span>．</span>前两列中每个亮格代表 <span class="math">1/16</span> 的概率．读数为 <span class="math">1</span> 的共有六格，故以此为条件时，末列中每格代表 <span class="math">1/6</span> 的条件概率．</figcaption></figure>
<p>两个联合概率相加，得首次读到 <span class="math">1</span> 的概率 <span class="math">\P(O_1=1)=6/16</span>．已知首次读到 <span class="stop"><span class="math">1</span>，</span>实际状态为 <span class="math">1</span> 的条件概率为</p>
<div class="named lineeq"><span class="ename">观测后的概率</span><div class="math display">\P(X_1=1\mid O_1=1)=\frac{3/16}{6/16}=\frac12.</div><span class="number">(84)</span></div>
<p>观测前，状态 <span class="math">0</span> 的概率是状态 <span class="math">1</span> 的三倍．状态 <span class="math">1</span> 下读到 <span class="math">1</span> 的概率又是状态 <span class="math">0</span> 下的三倍．相乘后，两个状态的权重恰好相等．</p>
<div class="folio" id="page-80" data-folio="80"><a href="#page-80">第 80 页</a></div>
<h3 id="section-k-73-11">预测与滤波的递推</h3>
<p>根据历次读数推算当前状态的条件分布，称为<strong>滤波</strong>．把已知读数写成事件 <span class="math">D_n=\{O_1=o_1,\ldots,O_n=o_n\}</span>，设 <span class="stop"><span class="math">\P(D_n)&gt;0</span>．</span>定义</p>
<div class="named lineeq"><span class="ename">滤波分布</span><div class="math display">r_n(i)=\P(X_n=i\mid D_n),\qquad r_0=p(0).</div><span class="number">(85)</span></div>
<p>下一次读数到来之前，先预测状态．按 <span class="math">X_n=i</span> 分组，给定当前状态后，已有读数不再改变下一状态的分布，故</p>
<div class="math display">s_j=\P(X_{n+1}=j\mid D_n)=\sum_i r_n(i)P_{ij}.</div>
<p>若下一状态为 <span class="stop"><span class="math">j</span>，</span>新读数为 <span class="math">y</span> 的条件概率为 <span class="stop"><span class="math">B_{jy}</span>．</span>于是</p>
<div class="math display">\P(X_{n+1}=j,O_{n+1}=y\mid D_n)=s_j B_{jy}.</div>
<p>对状态求和，得 <span class="math">\P(O_{n+1}=y\mid D_n)=\sum_i s_iB_{iy}</span>．若该和为正，将状态 <span class="math">j</span> 与读数 <span class="math">y</span> 的联合条件概率除以读到 <span class="math">y</span> 的条件概率，得</p>
<div class="named mainformula"><span class="ename">滤波递推</span><div class="math display" data-narrow="\begin{gathered}r_{n+1}(j)=\frac{s_jB_{jy}}{\sum_i s_iB_{iy}},\\[4pt] s=r_nP.\end{gathered}">r_{n+1}(j)=\frac{s_jB_{jy}}{\sum_i s_iB_{iy}},\qquad s=r_nP.</div><span class="number">(86)</span></div>
<p>在上面的两状态链中，第一次读到 <span class="math">1</span> 后，<span class="math">r_1=(1/2,1/2)</span>．两行转移概率各占一半，故对第二步的预测为</p>
<div class="math display">s=\tfrac12(\tfrac34,\tfrac14)+\tfrac12(\tfrac12,\tfrac12)=(\tfrac58,\tfrac38).</div>
<p>若第二次仍读到 <span class="stop"><span class="math">1</span>，</span>两个状态的权重依次为 <span class="math">(5/8)(1/4)=5/32</span> 和 <span class="math">(3/8)(3/4)=9/32</span>．归一化后，<span class="math">r_2=(5/14,9/14)</span>．</p>
<h3 id="section-k-73-12">读数序列的依赖关系</h3>
<p>将前两次读数由 <span class="math">11</span> 改成 <span class="stop"><span class="math">01</span>．</span>首次读到 <span class="math">0</span> 时，<span class="math">X_1=0,1</span> 与 <span class="math">O_1=0</span> 的联合概率分别为 <span class="math">(3/4)^2=9/16</span> 和 <span class="stop"><span class="math">(1/4)^2=1/16</span>，</span>故 <span class="math">r_1=(9/10,1/10)</span>．此时 <span class="math">s_1=(9/10)(1/4)+(1/10)(1/2)=11/40</span>，<span class="stop"><span class="math">s_0=29/40</span>．</span>第二次读到 <span class="math">1</span> 时，两个权重为 <span class="math">(29/40)(1/4)=29/160</span> 和 <span class="math">(11/40)(3/4)=33/160</span>，故 <span class="stop"><span class="math">r_2(1)=33/62</span>．</span></p>
<p>记 <span class="stop"><span class="math">z=r_2(1)</span>．</span>第三轮处于状态 <span class="math">1</span> 的概率为 <span class="math">u=(1-z)/4+z/2</span>，故读到 <span class="math">1</span> 的概率为 <span class="math">(1-u)/4+3u/4=(3+z)/8</span>．读数 <span class="math">11</span> 和 <span class="math">01</span> 对应的 <span class="math">z</span> 分别为 <span class="math">9/14</span> 和 <span class="stop"><span class="math">33/62</span>，</span>第三次读到 <span class="math">1</span> 的概率分别为 <span class="math">51/112</span> 和 <span class="stop"><span class="math">219/496</span>．</span>第二次读数相同，第一次读数仍影响预测，故读数序列不具有马尔可夫性．</p>
<div class="folio" id="page-81" data-folio="81"><a href="#page-81">第 81 页</a></div>
<h3 id="section-k-73-13">动作与受控转移</h3>
<p>仍按终点状态 <span class="math">0,1</span> 分别支付 <span class="math">16,32</span> 元．现在允许在状态 <span class="math">0</span> 选择动作．选 <span class="math">a</span> 可立即得到 <span class="math">5</span> 元，下一步以概率 <span class="math">1/4</span> 转入 <span class="stop"><span class="math">1</span>．</span>选 <span class="math">b</span> 没有即时收入，转入 <span class="math">1</span> 的概率增至 <span class="stop"><span class="math">1/2</span>．</span>在状态 <span class="math">1</span> 只有一种动作，得到 <span class="math">17</span> 元后留在 <span class="stop"><span class="math">1</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大马尔可夫链与转移矩阵插图"><img width="1038" height="216" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/k-6.svg" data-day="fig/k-6.svg" data-night="fig/k-6-night.svg" alt="马尔可夫链与转移矩阵插图"></button><figcaption><b>图 42</b> 还剩一步，终点报酬为 <span class="math">f(0)=16,f(1)=32</span>．蓝段和黄段分别表示到达 <span class="math">0</span> 和 <span class="math">1</span> 的概率．计入本步报酬后，动作 <span class="math">a</span> 的总期望较大．</figcaption></figure>
<p>从 <span class="math">0</span> 出发，两个动作分别按原矩阵 <span class="math">P</span> 的第一行和第二行转移．只剩一步时，选 <span class="math">a</span> 的期望终点报酬为 <span class="math">(3/4)\cdot16+(1/4)\cdot32=20</span> 元，选 <span class="math">b</span> 为 <span class="math">(16+32)/2=24</span> 元．从 <span class="math">a</span> 改为 <span class="stop"><span class="math">b</span>，</span>终点报酬的期望增加 <span class="math">4</span> 元，即时收入减少 <span class="math">5</span> 元．故选 <span class="stop"><span class="math">a</span>，</span>期望总报酬为 <span class="math">25</span> 元．从 <span class="math">1</span> 出发则得 <span class="math">17+32=49</span> 元．</p>
<p>在<strong>马尔可夫决策过程</strong>中，状态 <span class="math">i</span> 下可选的动作组成非空有限集 <span class="stop"><span class="math">A(i)</span>．</span>给定状态 <span class="math">i</span> 和动作 <span class="stop"><span class="math">a</span>，</span>下一状态与本步报酬的联合分布不依赖更早的历史．记转入 <span class="math">j</span> 的概率为 <span class="stop"><span class="math">P_{ij}(a)</span>，</span>假定报酬可积，记本步报酬的条件期望为 <span class="stop"><span class="math">r(i,a)</span>．</span>只剩一步时，由期望的线性性，期望总报酬为</p>
<div class="named lineeq"><span class="ename">一步决策</span><div class="math display">V(i,a)=r(i,a)+\sum_j P_{ij}(a)f(j).</div><span class="number">(87)</span></div>
<h3 id="section-k-73-14">固定策略下的转移矩阵</h3>
<p>动作的选择规则确定后，可以求出只涉及状态的转移矩阵．在每个状态指定选择各动作的概率，称为一项随机策略．若每一步都只按当前状态 <span class="math">i</span> 以概率 <span class="math">\mu(a\mid i)</span> 选取动作 <span class="stop"><span class="math">a</span>，</span>则先选 <span class="math">a</span> 再转入 <span class="math">j</span> 的概率为 <span class="math">\mu(a\mid i)P_{ij}(a)</span>．对动作求和，</p>
<div class="named mainformula"><span class="ename">固定策略</span><div class="math display">P^\mu_{ij}=\sum_{a\in A(i)}\mu(a\mid i)P_{ij}(a).</div><span class="number">(88)</span></div>
<p>右边只依赖 <span class="stop"><span class="math">i,j</span>，</span>故固定策略下的状态过程是齐次马尔可夫链．例如在状态 <span class="math">0</span> 以相等概率选取两个动作，转入 <span class="math">1</span> 的概率为 <span class="math">(1/4+1/2)/2=3/8</span>，总期望为 <span class="math">(25+24)/2=24.5</span>．</p>
<div class="folio" id="page-82" data-folio="82"><a href="#page-82">第 82 页</a></div>
<h3 id="section-k-73-15">有限步决策与贝尔曼方程</h3>
<p>从 <span class="math">0</span> 出发，还剩两步．第一步到达 <span class="math">0</span> 或 <span class="math">1</span> 后，最后一步连同终点报酬的最大期望分别为 <span class="math">25</span> 元和 <span class="math">49</span> 元．若第二步按最优策略行动，第一步选 <span class="math">a</span> 的期望总报酬为 <span class="math">5+(3/4)\cdot25+(1/4)\cdot49=36</span> 元．选 <span class="math">b</span> 则为 <span class="math">(25+49)/2=37</span> 元．因此，在状态 <span class="math">0</span> 还剩两步时应选 <span class="stop"><span class="math">b</span>，</span>只剩一步时应选 <span class="stop"><span class="math">a</span>．</span></p>
<p>记 <span class="math">V_h(i)</span> 为从 <span class="math">i</span> 出发还剩 <span class="math">h</span> 步时，各步报酬与终点报酬之和的最大期望．若已到终点，只得 <span class="stop"><span class="math">V_0(i)=f(i)</span>．</span>上例中 <span class="stop"><span class="math">V_1(0)=25</span>，</span><span class="stop"><span class="math">V_1(1)=49</span>，</span><span class="stop"><span class="math">V_2(0)=37</span>．</span></p>
<p>设 <span class="stop"><span class="math">h\ge1</span>，</span>各状态的 <span class="math">V_{h-1}</span> 及最优策略已求出．第一步选 <span class="stop"><span class="math">a</span>，</span>若到达 <span class="stop"><span class="math">j</span>，</span>余下 <span class="math">h-1</span> 步的期望报酬至多为 <span class="stop"><span class="math">V_{h-1}(j)</span>．</span>按第一步的去向求平均，加上本步的期望报酬，得总期望的上界</p>
<div class="math display">r(i,a)+\sum_jP_{ij}(a)V_{h-1}(j).</div>
<p>到达 <span class="math">j</span> 后采用该状态对应的最优策略，就能同时达到各个条件下的上界．随机选取首个动作只会得到上述各值的加权平均，至多等于最大值．动作集有限，最大值可以取到．由此归纳得到</p>
<div class="named mainformula"><span class="ename">贝尔曼方程</span><div class="math display">V_h(i)=\max_{a\in A(i)}\left\{r(i,a)+\sum_jP_{ij}(a)V_{h-1}(j)\right\}.</div><span class="number">(89)</span></div>
<p>在自回归模型中，以前缀 <span class="math">H_n</span> 为状态、下一词元为动作，条件分布 <span class="math">q</span> 就给出一项策略．若把整段回答视为一个动作，一次问答就构成单步决策．基于人类反馈的强化学习可利用人对不同回答的偏好训练奖励模型，再用其评分改进生成策略．</p>
<h3 class="tasks" id="tasks-k">习题<a href="#page-182">查看解答</a></h3>
<div class="question" id="task-k-1"><a href="#answer-k-1" aria-label="第 1 题解答">1</a><div>对从 <span class="math">0</span> 出发的原链，求 <span class="math">\P(X_3=1)</span> 及 <span class="math">\P(X_1=1\mid X_3=1)</span>．</div></div>
<div class="question" id="task-k-2"><a href="#answer-k-2" aria-label="第 2 题解答">2</a><div>交换 <span class="math">P</span> 的两行得 <span class="stop"><span class="math">R</span>．</span>从 <span class="math">0</span> 出发，奇数步用 <span class="stop"><span class="math">P</span>，</span>偶数步用 <span class="stop"><span class="math">R</span>．</span>判断马尔可夫性和时间齐次性，比较按 <span class="math">PR</span> 和 <span class="math">RP</span> 转移的两步分布．若每步可依状态选 <span class="math">P</span> 或 <span class="stop"><span class="math">R</span>，</span>求两步后处于 <span class="math">1</span> 的最大概率．</div></div>
<div class="question" id="task-k-3"><a href="#answer-k-3" aria-label="第 3 题解答">3</a><div>按 <span class="math">(0,0),(0,1),(1,0),(1,1)</span> 的次序排列状态，写出 <span class="math">Z_1</span> 的分布和 <span class="math">Z_n</span> 的转移矩阵．求 <span class="math">\P(Y_3=1\mid Y_2=0)</span>．</div></div>
</div><div class="turn">
<a class="prev" href="#page-72">随机过程篇</a>
<a class="next" href="#page-83">首达时间与平稳分布</a>
</div></section>
<section id="chapter-83" data-title="首达时间与平稳分布" class="chapter lecture" style="--day:#9A2B60;--night:#FFA0C7">
<div id="page-83" class="banner" data-folio="83" style="background-image:url(banners/l.webp)"><p>随机过程篇　·　83 至 103 页</p><h2>首达时间与平稳分布</h2></div>
<div class="bodytext">
<p>从 <span class="math">2</span> 出发作对称随机游走，每步向左或向右走一格的概率各为 <span class="stop"><span class="math">1/2</span>．</span>到达 <span class="math">0</span> 或 <span class="math">6</span> 后便停在该处，称为吸收．求先到达 <span class="math">6</span> 的概率和到达任一端点所需的平均步数．</p>
<p>记 <span class="math">X_n</span> 为走了 <span class="math">n</span> 步后的位置，<span class="stop"><span class="math">X_0=2</span>．</span>首次到达端点的时刻记为 <span class="stop"><span class="math">\tau</span>，</span>此时的位置为 <span class="stop"><span class="math">X_\tau</span>．</span>下图中，粉色路径在第 <span class="math">6</span> 步到达 <span class="stop"><span class="math">0</span>，</span>青色路径在第 <span class="math">8</span> 步到达 <span class="stop"><span class="math">6</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="1032" height="414" style="max-width:99.7%" loading="lazy" decoding="async" src="fig/l-1.svg" data-day="fig/l-1.svg" data-night="fig/l-1-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 43</b> 横坐标为步数 <span class="stop"><span class="math">n</span>，</span>纵坐标为位置 <span class="stop"><span class="math">X_n</span>．</span>白圈标出首次到达端点的位置和时刻．</figcaption></figure>
<h3 id="section-l-83-1">首达时间与停时</h3>
<p>第一次到达 <span class="math">3</span> 时停止计时，记步数为 <span class="stop"><span class="math">T</span>．</span>计时结束后，游走仍可继续．</p>
<p>只看图中的前两步．粉色路径经过 <span class="stop"><span class="math">2,1,2</span>，</span>还没到过 <span class="stop"><span class="math">3</span>，</span>故 <span class="stop"><span class="math">T&gt;2</span>，</span>此时还不知道 <span class="math">T</span> 的确切值．青色路径经过 <span class="stop"><span class="math">2,3,4</span>，</span>第一步就到了 <span class="stop"><span class="math">3</span>，</span>故 <span class="stop"><span class="math">T=1</span>．</span></p>
<div id="stopping-time" role="group" aria-label="逐步查看两条路径首次到达 3 的时刻" hidden>
<div class="st-controls"><label for="stop-step">观察到第 <output for="stop-step" id="stop-index">2</output> 步</label><div class="st-buttons"><button type="button" id="stop-prev" aria-label="退回一步">上一步</button><input id="stop-step" type="range" min="0" max="4" step="1" value="2" aria-label="观察步数"><button type="button" id="stop-next" aria-label="再走一步">下一步</button></div></div>
<div class="st-history" aria-hidden="true">
<div class="st-axis"><span>步数</span><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>计时结果</span></div>
<div class="st-path"><span>粉色</span><i></i><i></i><i></i><i></i><i></i><span></span></div>
<div class="st-path"><span>青色</span><i></i><i></i><i></i><i></i><i></i><span></span></div>
</div>
<div class="st-note" role="status" aria-live="polite" aria-atomic="true"></div>
</div>
<p>事件 <span class="math">\{T\le n\}</span> 表示在第 <span class="math">n</span> 步或此前已停止计时．若对每个 <span class="stop"><span class="math">n</span>，</span>仅凭 <span class="math">X_0,\ldots,X_n</span> 就能判断该事件是否发生，就称 <span class="math">T</span> 为<strong>停时</strong>．本例中只需检查记录中是否出现过 <span class="stop"><span class="math">3</span>．</span></p>
<div id="last-visit"><p>另取两条路径．记 <span class="math">L</span> 为时刻 <span class="math">0,1,\ldots,4</span> 中最后一次位于 <span class="math">2</span> 的时刻．</p>
<div class="lv-controls" hidden><span id="visit-note" aria-live="polite">只看前两步</span><button type="button" aria-controls="visit-paths visit-reason" aria-expanded="false">显示后两步</button></div><div class="scroll-table" id="visit-paths"><table aria-label="前四步内最后一次位于 2 的时刻"><thead><tr><th scope="col">路径</th><th scope="col">起点</th><th scope="col"><span>第一步</span><span class="lv-compact" aria-hidden="true">1</span></th><th scope="col"><span>第二步</span><span class="lv-compact" aria-hidden="true">2</span></th><th scope="col"><span>第三步</span><span class="lv-compact" aria-hidden="true">3</span></th><th scope="col"><span>第四步</span><span class="lv-compact" aria-hidden="true">4</span></th><th scope="col"><span class="math">L</span></th></tr></thead><tbody><tr><th scope="row">甲</th><td><span class="math">2</span></td><td><span class="math">3</span></td><td><span class="math lv-last">2</span></td><td><span class="math">3</span></td><td><span class="math">4</span></td><td><span class="math">2</span></td></tr><tr><th scope="row">乙</th><td><span class="math">2</span></td><td><span class="math">3</span></td><td><span class="math">2</span></td><td><span class="math">3</span></td><td><span class="math lv-last">2</span></td><td><span class="math">4</span></td></tr></tbody></table></div>
<p id="visit-reason">走完第二步时，两条路径的记录都是 <span class="stop"><span class="math">2,3,2</span>．</span>此时停止计时，就会漏掉乙在第四步的返回．若继续计时，又会错过甲的最后一次返回．仅凭前两步无法判断 <span class="math">L\le2</span> 是否成立，故 <span class="math">L</span> 不是停时．</p></div>
<div class="folio" id="page-84" data-folio="84"><a href="#page-84">第 84 页</a></div>
<h3 id="section-l-83-4">按第一步的去向列方程</h3>
<p>第一次到达 <span class="math">0</span> 或 <span class="math">6</span> 时，游走便被吸收．对任意状态集合 <span class="stop"><span class="math">B</span>，</span>第一次进入 <span class="math">B</span> 的时刻称为 <span class="math">B</span> 的<strong>首达时间</strong>，记为</p>
<div class="named lineeq"><span class="ename">首达时间</span><div class="math display" data-narrow="\begin{gathered}\tau_B=\inf\{n\ge 0\mid X_n\in B\},\\[4pt]\inf\varnothing=\infty.\end{gathered}">\tau_B=\inf\{n\ge 0\mid X_n\in B\},\qquad\inf\varnothing=\infty.</div><span class="number">(90)</span></div>
<p>若从 <span class="math">B</span> 中出发，则 <span class="stop"><span class="math">\tau_B=0</span>．</span>若始终未进入 <span class="stop"><span class="math">B</span>，</span>则 <span class="math">\tau_B=\infty</span>．检查 <span class="math">X_0,\ldots,X_n</span> 中是否有一项属于 <span class="stop"><span class="math">B</span>，</span>就能判断 <span class="math">\tau_B\le n</span> 是否成立，故 <span class="math">\tau_B</span> 是停时．</p>
<p>从 <span class="math">2</span> 出发，游走可以在 <span class="math">2</span> 和 <span class="math">3</span> 之间往返任意多次，因而有无穷多条到达端点的路径．按第一步的去向分类，只需考虑从 <span class="math">1</span> 和从 <span class="math">3</span> 出发的两种情形．</p>
<p>取 <span class="math">\tau=\tau_{\{0,6\}}</span>．从 <span class="math">i</span> 出发时，概率和期望记为 <span class="stop"><span class="math">\P_i,\E_i</span>，</span>先到达 <span class="math">6</span> 的概率记为 <span class="stop"><span class="math">h_i</span>，</span>平均步数记为 <span class="stop"><span class="math">m_i=\E_i\tau</span>．</span>由马尔可夫性，若第一步到了 <span class="stop"><span class="math">1</span>，</span>余下的游走与从 <span class="math">1</span> 出发的游走同分布．总步数还要加上已走的第一步．</p>
<div class="scroll-table walk-step"><table><tr><td>第一步到达</td><td>概率</td><td>此后先到 <span class="math">6</span> 的概率</td><td>总步数的条件期望</td></tr><tr><td><span class="math">1</span></td><td><span class="math">1/2</span></td><td><span class="math">h_1</span></td><td><span class="math">1+m_1</span></td></tr><tr><td><span class="math">3</span></td><td><span class="math">1/2</span></td><td><span class="math">h_3</span></td><td><span class="math">1+m_3</span></td></tr></table></div>
<p>按第一步两种去向的概率加权，得到</p>
<div class="math display" data-narrow="\begin{aligned} h_2&amp;=\tfrac12 h_1+\tfrac12 h_3,\\ m_2&amp;=\tfrac12(1+m_1)+\tfrac12(1+m_3)\\ &amp;=1+\tfrac12(m_1+m_3). \end{aligned}">\begin{aligned} h_2&amp;=\tfrac12 h_1+\tfrac12 h_3,\\ m_2&amp;=\tfrac12(1+m_1)+\tfrac12(1+m_3) =1+\tfrac12(m_1+m_3). \end{aligned}</div>
<p>步数非负，即使期望为无穷，上述加法仍有意义．从端点出发时步数为零．对各内点作同样的计算，连同边界条件，得</p>
<div class="named mainformula"><span class="ename">首步方程</span><div class="math display" data-narrow="\begin{aligned} h_i&amp;=\tfrac12(h_{i-1}+h_{i+1}),\\ h_0&amp;=0,\quad h_6=1,\\ m_i&amp;=1+\tfrac12(m_{i-1}+m_{i+1}),\\ m_0&amp;=0,\quad m_6=0. \end{aligned}">\begin{aligned} h_i&amp;=\tfrac12(h_{i-1}+h_{i+1}),&amp; h_0&amp;=0,\quad h_6=1,\\ m_i&amp;=1+\tfrac12(m_{i-1}+m_{i+1}),&amp;m_0&amp;=0,\quad m_6=0. \end{aligned}</div><span class="number">(91)</span></div>
<h3 id="section-l-83-23">起点与右端吸收概率</h3>
<p>将首步方程的第一式两边乘以 <span class="stop"><span class="math">2</span>，</span>移项得</p>
<div class="math display">h_{i+1}-h_i=h_i-h_{i-1}.</div>
<p>六个相邻差都相等，和为 <span class="stop"><span class="math">h_6-h_0=1</span>，</span>所以每向右移动一格，先到达 <span class="math">6</span> 的概率增加 <span class="stop"><span class="math">1/6</span>．</span>从 <span class="math">2</span> 出发，先到达 <span class="math">6</span> 的概率为 <span class="stop"><span class="math">h_2=2/6=1/3</span>．</span></p>
<div class="folio" id="page-85" data-folio="85"><a href="#page-85">第 85 页</a></div>
<h3 id="section-l-83-3">吸收前走过的步数</h3>
<p>求 <span class="math">h_i</span> 时用到了相邻两项的差．要计算 <span class="stop"><span class="math">m_{i+1}-m_i</span>，</span>须先证明平均步数有限，否则可能出现两个无穷大相减的情形．</p>
<p>游走没有固定的步数上限．要估计较长的路径对平均步数的贡献，可以逐步计数．以图 <span class="math">43</span> 为例，走了这一步记 <span class="stop"><span class="math">1</span>，</span>此前已吸收记 <span class="stop"><span class="math">0</span>．</span></p>
<div id="step-count"><div class="sc-buttons" role="group" aria-label="计数方法" hidden><button type="button" aria-pressed="true" data-axis="path">按路径计数</button><button type="button" aria-pressed="false" data-axis="step">按步次计数</button></div><table aria-label="每条路径在吸收前走过的步数"><thead><tr><th scope="col">步次</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th><th scope="col">7</th><th scope="col">8</th><th scope="col">合计</th></tr></thead><tbody><tr><th scope="row">粉色路径</th><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td class="unused">0</td><td class="unused">0</td><td>6</td></tr><tr><th scope="row">青色路径</th><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>8</td></tr></tbody><tfoot><tr><th scope="row">路径数</th><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>1</td><td>1</td><td>14</td></tr></tfoot></table><output aria-live="polite" hidden></output></div>
<p>按行相加，两条路径共走了 <span class="math">6+8=14</span> 步．逐列相加，前六步各有两条路径，后两步各有一条，合计也是 <span class="math">6\times2+2\times1=14</span> 步．</p>
<p>走完 <span class="math">n</span> 步时仍在内点的路径才走第 <span class="math">n+1</span> 步．第 <span class="math">n+1</span> 列的值是 <span class="math">\ind{\{\tau&gt;n\}}</span>，从 <span class="math">i</span> 出发时，均值为 <span class="math">\P_i(\tau&gt;n)</span>．逐行加到第 <span class="math">r</span> 列就得到 <span class="stop"><span class="math">\min(\tau,r)</span>，</span>故</p>
<div class="math display">\E_i\min(\tau,r)=\sum_{n=0}^{r-1}\P_i(\tau&gt;n).</div>
<p>当 <span class="math">r</span> 增大时，<span class="math">\min(\tau,r)</span> 非负且单调趋于 <span class="stop"><span class="math">\tau</span>．</span>由单调收敛定理，</p>
<div class="named lineeq"><span class="ename">平均吸收时间</span><div class="math display">m_i=\E_i\tau=\sum_{n\ge0}\P_i(\tau&gt;n).</div><span class="number">(92)</span></div>
<h3 id="section-l-83-2">从位置 2 出发的平均步数</h3>
<p>表中走了第七步的路径也走了第八步．从 <span class="math">2</span> 出发，每走一步，位置的奇偶性就改变一次．两端都是偶数，走了第 <span class="math">2k+1</span> 步就必定还要走第 <span class="math">2k+2</span> 步．</p>
<p>走完 <span class="math">2k</span> 步仍未吸收时，位置只能是 <span class="math">2</span> 或 <span class="stop"><span class="math">4</span>．</span>由马尔可夫性，接下来两步的四种走法仍然等可能．从 <span class="math">2</span> 出发只有连续向左才会吸收，从 <span class="math">4</span> 出发只有连续向右才会吸收．两种情形下再走两步仍未吸收的条件概率都是 <span class="stop"><span class="math">3/4</span>，</span>故</p>
<div class="math display">\P_2(\tau&gt;2k+2)=\tfrac34\,\P_2(\tau&gt;2k).</div>
<p>由 <span class="math">\P_2(\tau&gt;0)=1</span> 得 <span class="math">\P_2(\tau&gt;2k)=\P_2(\tau&gt;2k+1)=(3/4)^k</span>．每两项一组，得</p>
<div class="math display">m_2=2\sum_{k=0}^\infty(3/4)^k=\frac{2}{1-3/4}=8.</div>
<div class="folio" id="page-86" data-folio="86"><a href="#page-86">第 86 页</a></div>
<h3 id="section-l-83-24">起点与平均吸收时间</h3>
<p>将路径关于中点反射，得到 <span class="stop"><span class="math">m_4=m_2=8</span>．</span>从奇数位置出发，第一步就到偶数位置，故各 <span class="math">m_i</span> 都有限．将首步方程 <span class="math">2m_i=2+m_{i-1}+m_{i+1}</span> 移项，得</p>
<div class="math display">m_{i+1}-m_i=(m_i-m_{i-1})-2.</div>
<p>记 <span class="math">d_i=m_i-m_{i-1}</span>．从左到右，六个相邻差依次为</p>
<div class="math display">d_1,\quad d_1-2,\quad d_1-4,\quad d_1-6,\quad d_1-8,\quad d_1-10.</div>
<p>两端的平均步数都是零，故六个差的和为 <span class="stop"><span class="math">m_6-m_0=0</span>，</span>即 <span class="stop"><span class="math">6d_1-30=0</span>．</span>于是 <span class="stop"><span class="math">d_1=5</span>，</span><span class="stop"><span class="math">d_2=3</span>．</span>从 <span class="math">m_0=0</span> 起逐项相加，得 <span class="stop"><span class="math">m_1=5</span>，</span><span class="stop"><span class="math">m_2=8</span>，</span><span class="stop"><span class="math">m_3=9</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="996" height="315" style="max-width:96.2%" loading="lazy" decoding="async" src="fig/l-2.svg" data-day="fig/l-2.svg" data-night="fig/l-2-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 44</b> 横坐标为起点 <span class="stop"><span class="math">i</span>．</span>左图给出先到达 <span class="math">6</span> 的概率，右图给出到达任一端点的平均步数．红点表示从 <span class="math">2</span> 出发的结果．</figcaption></figure>
<p>平均步数有限，故游走以概率 <span class="math">1</span> 到达端点．从 <span class="math">2</span> 出发，先到达 <span class="math">0</span> 的概率为 <span class="stop"><span class="math">1-1/3=2/3</span>．</span></p>
<h3 id="section-l-83-25">区间长度的影响</h3>
<p>把右端点改为整数 <span class="stop"><span class="math">N\ge2</span>，</span>令 <span class="math">\tau=\tau_{\{0,N\}}</span>．从任一内点一直向右走，<span class="math">N</span> 步内必到右端，概率至少为 <span class="stop"><span class="math">2^{-N}</span>．</span>由马尔可夫性，<span class="math">\P_i(\tau&gt;kN)\le(1-2^{-N})^k</span>．每 <span class="math">N</span> 项一组，按等比级数求和得 <span class="stop"><span class="math">m_i\le N2^N</span>．</span></p>
<p>右端吸收概率 <span class="math">h_i</span> 的相邻差为 <span class="stop"><span class="math">1/N</span>．</span>由 <span class="math">d_j=d_1-2(j-1)</span> 得</p>
<div class="math display">m_i=\sum_{j=1}^i d_j=i d_1-i(i-1).</div>
<p>由 <span class="math">m_N=0</span> 得 <span class="stop"><span class="math">d_1=N-1</span>．</span>因此</p>
<div class="named lineeq"><span class="ename">对称随机游走</span><div class="math display">h_i=\frac{i}{N},\qquad m_i=i(N-i).</div><span class="number">(93)</span></div>
<p>起点和右端点同时加倍，<span class="stop"><span class="math">h_4=4/12=1/3</span>，</span>平均步数增至原来的四倍，即 <span class="math">32</span> 步．</p>
<div class="folio" id="page-87" data-folio="87"><a href="#page-87">第 87 页</a></div>
<h3 id="section-l-83-7">吸收前的访问次数</h3>
<p>从 <span class="math">2</span> 出发，凡是先到达 <span class="math">6</span> 的路径，最后一步都从 <span class="math">5</span> 走到 <span class="stop"><span class="math">6</span>．</span>每次到达 <span class="stop"><span class="math">5</span>，</span>下一步都有一半的概率走到 <span class="stop"><span class="math">6</span>．</span>为了从最后一步计算右端吸收概率，需要知道吸收前平均访问多少次 <span class="stop"><span class="math">5</span>．</span></p>
<p>例如，粉色路径依次经过 <span class="math">2,1,2,3,2,1,0</span>．最后的 <span class="math">0</span> 是终点，前六个位置是六步的出发位置．记 <span class="math">V_j</span> 为吸收前访问内点 <span class="math">j</span> 的次数，起点也计一次．这条路径上有</p>
<div class="math display">(V_1,V_2,V_3,V_4,V_5)=(2,3,1,0,0).</div>
<p>青色路径两次从 <span class="math">5</span> 出发，第一次走到 <span class="stop"><span class="math">4</span>，</span>第二次走到 <span class="stop"><span class="math">6</span>．</span>每一步都从一个内点出发，故 <span class="math">V_1+\cdots+V_5=\tau</span>．因此，五个期望访问次数的和就是平均吸收时间．</p>
<h3 id="section-l-83-5">各时刻处在内点的概率</h3>
<p>计算平均步数时，每走一步记一次．现在只在这一步从 <span class="math">j</span> 出发时记一次，便把 <span class="math">\P_i(\tau&gt;n)</span> 换成了 <span class="stop"><span class="math">\P_i(X_n=j)</span>．</span>由于吸收后无法返回内点，只需保留内点之间的转移概率．按 <span class="math">1,\ldots,5</span> 的顺序排列这些概率，得到矩阵 <span class="stop"><span class="math">K</span>．</span>另用列向量 <span class="math">r</span> 记录从各内点一步到达 <span class="math">6</span> 的概率．</p>
<div class="math display" data-narrow="\begin{gathered}K=\tfrac12\begin{pmatrix}0&amp;1&amp;0&amp;0&amp;0\\1&amp;0&amp;1&amp;0&amp;0\\0&amp;1&amp;0&amp;1&amp;0\\0&amp;0&amp;1&amp;0&amp;1\\0&amp;0&amp;0&amp;1&amp;0\end{pmatrix}, \\[4pt] r=\tfrac12\begin{pmatrix}0\\0\\0\\0\\1\end{pmatrix}.\end{gathered}">K=\tfrac12\begin{pmatrix}0&amp;1&amp;0&amp;0&amp;0\\1&amp;0&amp;1&amp;0&amp;0\\0&amp;1&amp;0&amp;1&amp;0\\0&amp;0&amp;1&amp;0&amp;1\\0&amp;0&amp;0&amp;1&amp;0\end{pmatrix}, \qquad r=\tfrac12\begin{pmatrix}0\\0\\0\\0\\1\end{pmatrix}.</div>
<p>第一行和最后一行的和都只有 <span class="stop"><span class="math">1/2</span>，</span>因为从 <span class="math">1</span> 或 <span class="math">5</span> 出发，另有一半的概率走到端点．从 <span class="math">2</span> 出发，两步后回到 <span class="math">2</span> 只能经由 <span class="math">1</span> 或 <span class="stop"><span class="math">3</span>，</span>故</p>
<div class="math display">(K^2)_{22}=K_{21}K_{12}+K_{23}K_{32}=\tfrac12.</div>
<p>同理，<span class="math">(K^n)_{ij}=\P_i(X_n=j)</span>．第 <span class="math">i</span> 行的和正是 <span class="math">\P_i(\tau&gt;n)</span>．</p>
<p>把各内点的 <span class="math">h_i,m_i</span> 分别排成列向量 <span class="stop"><span class="math">h,m</span>．</span>首步方程中，内点的贡献为 <span class="stop"><span class="math">Kh,Km</span>．</span>一步到达 <span class="math">6</span> 对右端吸收概率的贡献为 <span class="stop"><span class="math">r</span>，</span>走出第一步对平均步数的贡献为全 <span class="math">1</span> 列向量 <span class="stop"><span class="math">\mathbf1</span>．</span>因此 <span class="stop"><span class="math">h=Kh+r</span>，</span><span class="math">m=Km+\mathbf1</span>，即</p>
<div class="named lineeq"><span class="ename">内点方程</span><div class="math display">(I-K)h=r,\qquad (I-K)m=\mathbf1.</div><span class="number">(94)</span></div>
<div class="folio" id="page-88" data-folio="88"><a href="#page-88">第 88 页</a></div>
<h3 id="section-l-83-6">期望访问次数与基本矩阵</h3>
<p>对内点 <span class="stop"><span class="math">i,j</span>，</span>把时刻 <span class="math">0</span> 至 <span class="math">n</span> 处在 <span class="math">j</span> 的概率相加，得到从 <span class="math">i</span> 出发这段时间内访问 <span class="math">j</span> 的期望次数．将所有起点和访问位置的结果写在一起，得到</p>
<div class="math display">F_n=I+K+\cdots+K^n.</div>
<p>单位矩阵 <span class="math">I</span> 计入了起点的一次访问．各项非负，第 <span class="math">i</span> 行的和为 <span class="math">\sum_{k=0}^n\P_i(\tau&gt;k)</span>，不超过 <span class="stop"><span class="math">\E_i\tau</span>，</span>所以每个元素都收敛．</p>
<p>将 <span class="math">F_n</span> 左乘 <span class="stop"><span class="math">K</span>，</span>所得各项的幂次都增加 <span class="stop"><span class="math">1</span>．</span>两式相减，中间各项抵消，得</p>
<div class="math display">F_n-KF_n=(I+K+\cdots+K^n)-(K+\cdots+K^{n+1})=I-K^{n+1}.</div>
<p>右乘 <span class="math">K</span> 有同样的结果．<span class="math">K^{n+1}</span> 的各行之和都趋于零，故每个元素也趋于零．取极限就得到吸收链的<strong>基本矩阵</strong></p>
<div class="named mainformula"><span class="ename">基本矩阵</span><div class="math display">F=\sum_{k=0}^\infty K^k=(I-K)^{-1}.</div><span class="number">(95)</span></div>
<p>吸收后不再访问 <span class="stop"><span class="math">j</span>，</span>所以 <span class="math">V_j=\sum_{n\ge0}\ind{\{X_n=j\}}</span>．由单调收敛定理，</p>
<div class="named lineeq"><span class="ename">期望访问次数</span><div class="math display">\E_i V_j=\sum_{n=0}^{\infty}\P_i(X_n=j)=F_{ij}.</div><span class="number">(96)</span></div>
<h3 id="section-l-83-26">从位置 2 出发的期望访问次数</h3>
<p>计算 <span class="math">F</span> 的第二行时，记 <span class="stop"><span class="math">v_j=F_{2j}</span>．</span>除最初在 <span class="math">2</span> 的一次访问外，每次到达 <span class="math">j</span> 都来自相邻内点．由 <span class="stop"><span class="math">F=I+FK</span>，</span>五个方程为</p>
<div class="math display" data-narrow="\begin{aligned} v_1&amp;=v_2/2,\\ v_2&amp;=1+(v_1+v_3)/2,\\ v_3&amp;=(v_2+v_4)/2,\\ v_4&amp;=(v_3+v_5)/2,\\ v_5&amp;=v_4/2. \end{aligned}">\begin{aligned} v_1&amp;=v_2/2, &amp; v_2&amp;=1+(v_1+v_3)/2,\\ v_3&amp;=(v_2+v_4)/2, &amp; v_4&amp;=(v_3+v_5)/2,\qquad v_5=v_4/2. \end{aligned}</div>
<p>从最右边开始，先由 <span class="math">v_5=v_4/2</span> 得 <span class="stop"><span class="math">v_4=2v_5</span>，</span>再依次得到</p>
<div class="math display" data-narrow="\begin{gathered}v_3=2v_4-v_5=3v_5,\\[4pt] v_2=2v_3-v_4=4v_5.\end{gathered}">v_3=2v_4-v_5=3v_5,\qquad v_2=2v_3-v_4=4v_5.</div>
<p>因此 <span class="stop"><span class="math">v_1=2v_5</span>．</span>代入含常数项的方程，得 <span class="math">4v_5=1+5v_5/2</span>，即 <span class="stop"><span class="math">v_5=2/3</span>．</span>所以</p>
<div class="math display">(v_1,v_2,v_3,v_4,v_5)=\tfrac13(4,8,6,4,2).</div>
<div class="folio" id="page-89" data-folio="89"><a href="#page-89">第 89 页</a></div>
<h3 id="section-l-83-27">由访问次数求吸收概率</h3>
<p>从 <span class="math">2</span> 出发，吸收前访问位置 <span class="math">5</span> 的期望次数为 <span class="stop"><span class="math">2/3</span>．</span>每次从 <span class="math">5</span> 出发都有一半的概率走到 <span class="stop"><span class="math">6</span>．</span>到达 <span class="math">6</span> 之后就停在那里，所以从 <span class="math">5</span> 到 <span class="math">6</span> 的转移至多发生一次．</p>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="1074" height="339" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/l-3.svg" data-day="fig/l-3.svg" data-night="fig/l-3-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 45</b> 左图的行表示起点 <span class="stop"><span class="math">i</span>，</span>列表示访问位置 <span class="stop"><span class="math">j</span>，</span>格内数值为 <span class="stop"><span class="math">3F_{ij}</span>．</span>右图把红框中的五个数各除以 <span class="stop"><span class="math">3</span>，</span>得到从 <span class="math">2</span> 出发时各内点的期望访问次数．</figcaption></figure>
<p>对每个 <span class="stop"><span class="math">n</span>，</span>从 <span class="math">5</span> 到 <span class="math">6</span> 的一步转移发生在第 <span class="math">n+1</span> 步的概率为</p>
<div class="math display">\P_2(X_n=5,X_{n+1}=6)=\P_2(X_n=5)\cdot\tfrac12.</div>
<p>不同步数对应的事件互斥，并集就是先到达 <span class="math">6</span> 的事件．相加得</p>
<div class="math display">h_2=\tfrac12\sum_{n\ge0}\P_2(X_n=5)=\tfrac12 F_{25}=\tfrac13.</div>
<p>把图中五个期望访问次数相加，则有 <span class="math">m_2=(4+8+6+4+2)/3=8</span>．这两个结果正是内点方程两边左乘 <span class="math">F</span> 所得的 <span class="math">h=Fr</span> 和 <span class="math">m=F\mathbf1</span> 的第二个分量．</p>
<h3 id="section-l-83-28">吸收后的位置分布</h3>
<p>从 <span class="math">2</span> 出发，走到第 <span class="math">n</span> 步时已在 <span class="math">6</span> 的路径，下一步仍在 <span class="stop"><span class="math">6</span>．</span>所以事件 <span class="math">\{X_n=6\}</span> 随 <span class="math">n</span> 递增，并集为最终在 <span class="math">6</span> 吸收的事件．由概率的下连续性，<span class="math">\P_2(X_n=6)</span> 趋于 <span class="stop"><span class="math">h_2=1/3</span>．</span>同理，<span class="math">\P_2(X_n=0)</span> 趋于 <span class="stop"><span class="math">2/3</span>．</span></p>
<p>由于仍在内点的概率 <span class="math">\P_2(\tau&gt;n)</span> 趋于零，按 <span class="math">0,1,\ldots,6</span> 的顺序排列各位置的概率，极限分布为</p>
<div class="math display">(2/3,0,0,0,0,0,1/3).</div>
<p>若一开始就按这个分布选择起点，游走必定从端点出发．此后无论走多少步，位置分布都保持不变．</p>
<div class="folio" id="page-90" data-folio="90"><a href="#page-90">第 90 页</a></div>
<h3 id="section-l-83-8">平稳分布</h3>
<p>若初始分布为 <span class="stop"><span class="math">\pi</span>，</span>经过一步转移后分布仍为 <span class="stop"><span class="math">\pi</span>，</span>就称 <span class="math">\pi</span> 为这条链的<strong>平稳分布</strong>．设 <span class="math">P</span> 为有限状态齐次链的转移矩阵，则</p>
<div class="named mainformula"><span class="ename">平稳方程</span><div class="math display">\pi P=\pi,\qquad \pi_i\ge0,\qquad \sum_i\pi_i=1.</div><span class="number">(97)</span></div>
<p>由 <span class="math">\pi P=\pi</span> 反复右乘 <span class="stop"><span class="math">P</span>，</span>得 <span class="stop"><span class="math">\pi P^n=\pi</span>．</span>两端吸收的随机游走从任一起点出发，仍在内点的概率都趋于零．平稳时这个概率恒定，故只能为零．反过来，任意分配在两个端点上的概率都保持不变．因此全部平稳分布为</p>
<div class="math display">(1-a,0,0,0,0,0,a),\qquad 0\le a\le1.</div>
<p>从 <span class="math">2</span> 或 <span class="math">4</span> 出发所得的极限分布分别对应 <span class="math">a=1/3</span> 或 <span class="stop"><span class="math">a=2/3</span>．</span></p>
<h3 id="section-l-83-9">状态改变时的概率流</h3>
<p>在上一讲的抛币链中，两个状态之间可以相互转移．设当前分布为 <span class="stop"><span class="math">\pi</span>，</span>转移矩阵为</p>
<div class="math display">P=\begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix}.</div>
<p>从 <span class="math">i</span> 转到 <span class="math">j</span> 的联合概率 <span class="math">\P(X_n=i,X_{n+1}=j)=\pi_iP_{ij}</span> 称为从 <span class="math">i</span> 到 <span class="math">j</span> 的概率流．要使下一步处于 <span class="math">1</span> 的概率仍为 <span class="stop"><span class="math">\pi_1</span>，</span>须有</p>
<div class="math display" data-narrow="\begin{gathered}\tfrac14\pi_0+\tfrac12\pi_1=\pi_1,\\[4pt] \tfrac14\pi_0=\tfrac12\pi_1.\end{gathered}">\tfrac14\pi_0+\tfrac12\pi_1=\pi_1,\qquad \tfrac14\pi_0=\tfrac12\pi_1.</div>
<p>所以 <span class="stop"><span class="math">\pi_0=2\pi_1</span>．</span>由 <span class="math">\pi_0+\pi_1=1</span>，解得唯一的平稳分布 <span class="math">\pi=(2/3,1/3)</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="906" height="390" style="max-width:87.5%" loading="lazy" decoding="async" src="fig/l-4.svg" data-day="fig/l-4.svg" data-night="fig/l-4-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 46</b> 色带宽度表示联合概率．两个方向的条件转移概率分别为 <span class="math">1/4</span> 和 <span class="stop"><span class="math">1/2</span>．</span>两条交叉色带等宽，概率流均为 <span class="stop"><span class="math">1/6</span>．</span></figcaption></figure>
<div class="folio" id="page-91" data-folio="91"><a href="#page-91">第 91 页</a></div>
<h3 id="section-l-83-10">平稳分布与分布的极限</h3>
<p>从平稳分布出发，链在每个时刻都服从同一个分布．现在固定从状态 <span class="math">0</span> 出发，考察第 <span class="math">n</span> 步的分布能否趋于这个平稳分布．记 <span class="math">x_n=\P(X_n=0)</span>．两状态链在时刻 <span class="math">n</span> 的分布为 <span class="stop"><span class="math">(x_n,1-x_n)</span>，</span>只需求出 <span class="stop"><span class="math">x_n</span>．</span></p>
<p>对抛币链，按前一时刻的状态分类，得</p>
<div class="math display">x_{n+1}=\tfrac34 x_n+\tfrac12(1-x_n)=\tfrac12+\tfrac14 x_n.</div>
<p>平稳时 <span class="math">x_n</span> 恒等于 <span class="stop"><span class="math">2/3</span>，</span>故 <span class="math">2/3=1/2+(1/4)(2/3)</span>．两式相减，得到</p>
<div class="named lineeq"><span class="ename"></span><div class="math display" data-narrow="\begin{gathered}x_{n+1}-\tfrac23=\tfrac14(x_n-\tfrac23),\\[4pt] x_n=\tfrac23+(\tfrac14)^n(x_0-\tfrac23).\end{gathered}">x_{n+1}-\tfrac23=\tfrac14(x_n-\tfrac23),\qquad x_n=\tfrac23+(\tfrac14)^n(x_0-\tfrac23).</div><span class="number">(98)</span></div>
<p>偏差每步缩小为原来的四分之一．无论 <span class="math">x_0</span> 取何值，<span class="math">x_n</span> 都趋于 <span class="stop"><span class="math">2/3</span>．</span></p>
<p>若每步一定改变状态，转移矩阵为 <span class="math">S=\bigl(\begin{smallmatrix}0&amp;1\\1&amp;0\end{smallmatrix}\bigr)</span>，则 <span class="math">x_{n+1}=1-x_n</span>．平稳方程 <span class="math">x=1-x</span> 仍有唯一解 <span class="stop"><span class="math">1/2</span>．</span>减去这个解，得到</p>
<div class="math display">x_{n+1}-\tfrac12=-(x_n-\tfrac12).</div>
<p>这次偏差只改变符号，绝对值保持不变．从 <span class="math">0</span> 出发时 <span class="stop"><span class="math">x_0=1</span>，</span>所以 <span class="math">x_n</span> 在 <span class="math">1</span> 与 <span class="math">0</span> 之间交替变化．</p>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="1074" height="297" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/l-5.svg" data-day="fig/l-5.svg" data-night="fig/l-5-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 47</b> 横坐标为步数，纵坐标为从 <span class="math">0</span> 出发在第 <span class="math">n</span> 步处于 <span class="math">0</span> 的概率．虚线标出平稳概率．左图为抛币链，右图为交替链．</figcaption></figure>
<p>用矩阵表示，两状态分布之差总是 <span class="math">v=(1,-1)</span> 的倍数．用矩阵的第一行减去第二行，可得 <span class="stop"><span class="math">vP=v/4</span>，</span><span class="stop"><span class="math">vS=-v</span>．</span>这两个系数分别给出了图中偏差每步的变化．</p>
<h3 id="section-l-83-29">分布极限满足的方程</h3>
<p>对任意有限链，记 <span class="math">p(n)</span> 为第 <span class="math">n</span> 步的分布．若 <span class="math">p(n)</span> 收敛到 <span class="stop"><span class="math">\pi</span>，</span>则 <span class="math">p(n+1)</span> 也收敛到 <span class="stop"><span class="math">\pi</span>．</span>在 <span class="math">p(n+1)=p(n)P</span> 两边取极限，得到 <span class="stop"><span class="math">\pi=\pi P</span>．</span>交替链说明，仅凭平稳方程有唯一解，还不能断定 <span class="math">p(n)</span> 收敛．</p>
<div class="folio" id="page-92" data-folio="92"><a href="#page-92">第 92 页</a></div>
<h3 id="section-l-83-11">对各时刻的分布取平均</h3>
<p>交替链从 <span class="math">0</span> 出发，在时刻 <span class="math">0,1,\ldots,2k-1</span> 中，恰有 <span class="math">k</span> 个时刻处于 <span class="stop"><span class="math">0</span>，</span>另有 <span class="math">k</span> 个时刻处于 <span class="stop"><span class="math">1</span>．</span>将这 <span class="math">2k</span> 个时刻的分布相加再除以 <span class="stop"><span class="math">2k</span>，</span>结果正是平稳分布 <span class="stop"><span class="math">(1/2,1/2)</span>．</span></p>
<p>对任一有限链，独立于链在 <span class="math">0,\ldots,n-1</span> 中等概率抽取一个时刻 <span class="stop"><span class="math">T</span>．</span>给定 <span class="stop"><span class="math">T=k</span>，</span>所观察到的状态服从 <span class="stop"><span class="math">p(k)</span>．</span>因此 <span class="math">X_T</span> 的分布为</p>
<div class="math display">a_n=\frac{p(0)+p(1)+\cdots+p(n-1)}n.</div>
<p>这称为分布的<strong>切萨罗平均</strong>．对 <span class="math">a_n</span> 再作一步转移，每个 <span class="math">p(k)</span> 变成 <span class="stop"><span class="math">p(k+1)</span>．</span>例如 <span class="math">n=4</span> 时，</p>
<div class="math display">\begin{aligned} 4a_4 &amp;=p(0)+p(1)+p(2)+p(3),\\ 4a_4P &amp;=p(1)+p(2)+p(3)+p(4). \end{aligned}</div>
<p>两式相减，只剩 <span class="stop"><span class="math">p(4)-p(0)</span>．</span>一般地，</p>
<div class="named mainformula"><span class="ename">首末两项之差</span><div class="math display">a_nP-a_n=\frac{p(n)-p(0)}{n}.</div><span class="number">(99)</span></div>
<p>每个概率都在 <span class="math">0</span> 与 <span class="math">1</span> 之间，所以 <span class="math">a_nP</span> 与 <span class="math">a_n</span> 的每个分量至多相差 <span class="stop"><span class="math">1/n</span>．</span></p>
<h3 id="section-l-83-12">有限链的平稳分布必定存在</h3>
<p>要由上式得到一个平稳分布，只需找出 <span class="math">a_n</span> 的一个收敛子列．每个 <span class="math">a_n</span> 都是概率向量，所有分量都在 <span class="math">[0,1]</span> 中．有限维空间中的有界序列必有收敛子列，记其中一列的极限为 <span class="stop"><span class="math">\pi</span>．</span></p>
<p>设这个子列为 <span class="stop"><span class="math">a_{n_k}</span>．</span>取极限后，各分量仍非负且和为 <span class="stop"><span class="math">1</span>，</span>所以 <span class="math">\pi</span> 是概率向量．矩阵乘法中每个分量都只涉及有限项求和，故 <span class="math">a_{n_k}P</span> 趋于 <span class="stop"><span class="math">\pi P</span>．</span>于是</p>
<div class="math display">\pi P-\pi=\lim_{k\to\infty}(a_{n_k}P-a_{n_k})=0.</div>
<p>因此任一有限链至少有一个平稳分布，而且 <span class="math">a_n</span> 的每个收敛子列的极限都是平稳分布．两端吸收的随机游走有无穷多个平稳分布，抛币链和交替链则都只有一个．</p>
<div class="folio" id="page-93" data-folio="93"><a href="#page-93">第 93 页</a></div>
<h3 id="section-l-83-13">不可约性与平稳分布的唯一性</h3>
<p>两端吸收的游走一旦到达某个端点，就再也到不了另一个端点．抛币链和交替链中，从任一状态都可以到达另一状态．对于有限链，这种互相可达的性质足以保证平稳分布唯一．</p>
<p>若对任意状态 <span class="math">i,j</span> 都存在整数 <span class="stop"><span class="math">m\ge0</span>，</span>使得 <span class="math">(P^m)_{ij}&gt;0</span>，则称链<strong>不可约</strong>．这里的步数 <span class="math">m</span> 可以随起点和终点改变．</p>
<h3 id="section-l-83-30">平稳概率的正性</h3>
<p>从一个具有正概率的状态出发，沿正概率路径可以到达的任何状态，在平稳分布中都应具有正概率．事实上，设 <span class="stop"><span class="math">\pi_i&gt;0</span>，</span>对任意 <span class="math">j</span> 选取使 <span class="math">(P^m)_{ij}&gt;0</span> 的步数 <span class="stop"><span class="math">m</span>．</span>由 <span class="stop"><span class="math">\pi P^m=\pi</span>，</span></p>
<div class="math display">\pi_j=\sum_k\pi_k(P^m)_{kj}\ge\pi_i(P^m)_{ij}&gt;0.</div>
<p>上述推导用到了不可约性，对各分量之和则没有要求．因此，在不可约链中，满足 <span class="math">wP=w</span> 的非零非负行向量 <span class="math">w</span> 也必定每个分量都为正．</p>
<h3 id="section-l-83-31">两个平稳分布的比较</h3>
<p>设 <span class="math">\mu,\pi</span> 都是平稳分布．从 <span class="math">\mu</span> 的每个分量中减去 <span class="math">c</span> 倍的 <span class="math">\pi</span> 的对应分量，并要求各差都非负．因为 <span class="stop"><span class="math">\pi_i&gt;0</span>，</span>这等价于对每个 <span class="math">i</span> 都有 <span class="math">c\le\mu_i/\pi_i</span>．取允许的最大值</p>
<div class="math display" data-narrow="\begin{gathered}c=\min_i\frac{\mu_i}{\pi_i},\\[4pt] w=\mu-c\pi.\end{gathered}">c=\min_i\frac{\mu_i}{\pi_i},\qquad w=\mu-c\pi.</div>
<p>此时 <span class="math">w</span> 的各分量非负，至少有一项为零．又有 <span class="math">wP=\mu P-c\pi P=w</span>．由上面的正性结论，若 <span class="math">w</span> 有任一正分量，就不可能有零分量．因此 <span class="stop"><span class="math">w=0</span>，</span>即 <span class="stop"><span class="math">\mu=c\pi</span>．</span>两边分量求和得 <span class="stop"><span class="math">1=c</span>，</span>故 <span class="stop"><span class="math">\mu=\pi</span>．</span></p>
<h3 id="section-l-83-32">平均分布的极限</h3>
<p>现在 <span class="math">a_n</span> 的每个收敛子列都以同一个 <span class="math">\pi</span> 为极限．若 <span class="math">a_n</span> 不收敛到 <span class="stop"><span class="math">\pi</span>，</span>就能选出一个子列，使每一项与 <span class="math">\pi</span> 的距离都大于某个固定的正数．这个子列有界，可以再取收敛子列，其极限就与 <span class="math">\pi</span> 不同，产生矛盾．因此 <span class="math">a_n</span> 收敛到 <span class="stop"><span class="math">\pi</span>．</span></p>
<p>交替链也满足这个结论．要进一步得到各时刻的分布 <span class="math">p(n)</span> 本身的收敛性，还需考察链能在哪些时刻返回起点．</p>
<div class="folio" id="page-94" data-folio="94"><a href="#page-94">第 94 页</a></div>
<h3 id="section-l-83-14">返回步数与周期</h3>
<p>抛币链从 <span class="math">0</span> 或 <span class="math">1</span> 出发，一步后处于 <span class="math">0</span> 的概率分别为 <span class="math">3/4</span> 和 <span class="stop"><span class="math">1/2</span>，</span>相差 <span class="stop"><span class="math">1/4</span>．</span>交替链从 <span class="math">0</span> 出发只能在偶数步回到 <span class="stop"><span class="math">0</span>，</span>从 <span class="math">1</span> 出发只能在奇数步到达 <span class="stop"><span class="math">0</span>．</span>无论走多少步，两个概率之差的绝对值始终为 <span class="stop"><span class="math">1</span>．</span></p>
<p>对有限不可约链，记从 <span class="math">i</span> 出发有可能回到 <span class="math">i</span> 的正步数的集合为</p>
<div class="math display">R_i=\{n\ge1\mid(P^n)_{ii}&gt;0\}.</div>
<p>这些步数的最大公约数称为状态 <span class="math">i</span> 的<strong>周期</strong>．交替链的返回步数是 <span class="stop"><span class="math">2,4,6,\ldots</span>，</span>周期为 <span class="stop"><span class="math">2</span>．</span>抛币链从各状态出发都可能一步返回，周期为 <span class="stop"><span class="math">1</span>．</span>若所有状态的周期都是 <span class="stop"><span class="math">1</span>，</span>就称链为非周期链．</p>
<h3 id="section-l-83-33">所有起点和终点共用的步数</h3>
<p>如果从每个起点出发，走 <span class="math">m</span> 步都有正概率到达每个终点，各行分布就有一部分相同．这一部分与起点无关，可用来估计起点对分布的影响．为此要找一个 <span class="stop"><span class="math">m</span>，</span>使 <span class="math">P^m</span> 的每个元素都为正．不可约性允许每对起点和终点用不同的步数．若链还具有非周期性，只要 <span class="math">m</span> 充分大，就能选取恰好走 <span class="math">m</span> 步的路径．</p>
<p>例如，若从 <span class="math">i</span> 出发能在 <span class="math">2</span> 步或 <span class="math">3</span> 步后回到 <span class="stop"><span class="math">i</span>，</span>就能把这些返回路径首尾相接．所有正偶数都可写成若干个 <span class="math">2</span> 的和，每个大于 <span class="math">1</span> 的奇数都可写成一个 <span class="math">3</span> 加若干个 <span class="stop"><span class="math">2</span>．</span>所以从第 <span class="math">2</span> 步起，每一步都有可能回到 <span class="stop"><span class="math">i</span>．</span></p>
<p>更一般地，设 <span class="math">b</span> 和 <span class="math">b+1</span> 都是返回步数．先连续走 <span class="math">k</span> 段长为 <span class="math">b</span> 的返回路径，总步数为 <span class="stop"><span class="math">kb</span>．</span>若把其中 <span class="math">r</span> 段改为长 <span class="math">b+1</span> 的返回路径，就得到</p>
<div class="math display">(k-r)b+r(b+1)=kb+r,\qquad 0\le r\le k.</div>
<p>当 <span class="math">n\ge b^2</span> 时，作带余除法 <span class="stop"><span class="math">n=kb+r</span>，</span>有 <span class="stop"><span class="math">k\ge b&gt;r</span>，</span>所以每个这样的 <span class="math">n</span> 都是返回步数．</p>
<p>设从 <span class="math">x</span> 到 <span class="math">i</span> 需要 <span class="math">u</span> 步，从 <span class="math">i</span> 到 <span class="math">y</span> 需要 <span class="math">v</span> 步．只要 <span class="stop"><span class="math">m\ge u+v+b^2</span>，</span>就能在 <span class="math">i</span> 处安排一段长为 <span class="math">m-u-v</span> 的返回路径．起点和终点的组合只有有限多个，取所有这些下界的最大值，便得到共同的 <span class="stop"><span class="math">m</span>．</span></p>
<p>选取 <span class="math">m</span> 用到了两个相邻的返回步数 <span class="stop"><span class="math">b,b+1</span>．</span>还须从周期为 <span class="math">1</span> 推出这两个步数的存在．</p>
<div class="folio" id="page-95" data-folio="95"><a href="#page-95">第 95 页</a></div>
<h3 id="section-l-83-34">周期为 1 时的相邻返回步数</h3>
<p>固定状态 <span class="stop"><span class="math">i</span>．</span>将两条返回路径首尾相接，得到的仍是一条返回路径，所以两个返回步数之和仍在 <span class="math">R_i</span> 中．利用这一点可以证明，两个不同返回步数之间的最小正差，恰好是所有返回步数的最大公约数．</p>
<p>记最小正差为 <span class="stop"><span class="math">d=a-b</span>，</span>其中 <span class="stop"><span class="math">a,b\in R_i</span>．</span>任取 <span class="stop"><span class="math">n\in R_i</span>，</span>作带余除法 <span class="stop"><span class="math">n=qd+r</span>，</span>其中 <span class="stop"><span class="math">0\le r&lt;d</span>．</span>将 <span class="math">d=a-b</span> 代入，再在两边各加一个返回步数 <span class="stop"><span class="math">b</span>，</span>得</p>
<div class="math display">n+(q+1)b=(qa+b)+r.</div>
<p>左边是 <span class="math">n</span> 步的返回路径再接上 <span class="math">q+1</span> 段长为 <span class="math">b</span> 的返回路径．右边的 <span class="math">qa+b</span> 也能由返回路径拼成．这两个返回步数相差 <span class="stop"><span class="math">r</span>．</span>若 <span class="stop"><span class="math">r&gt;0</span>，</span>就得到比 <span class="math">d</span> 更小的正差，故 <span class="stop"><span class="math">r=0</span>．</span></p>
<p>因此 <span class="math">d</span> 整除所有返回步数．反过来，任何公约数都整除 <span class="stop"><span class="math">a-b=d</span>，</span>所以 <span class="math">d</span> 是最大公约数．周期为 <span class="math">1</span> 时就有 <span class="stop"><span class="math">a=b+1</span>，</span>这补足了选取共同步数 <span class="math">m</span> 所需的条件．</p>
<h3 id="section-l-83-15">转移矩阵各行的共同部分</h3>
<p>取定 <span class="math">m</span> 使 <span class="math">P^m</span> 的各项为正后，可以从每行中减去同一个正向量．先看抛币链，它的转移矩阵 <span class="math">P</span> 已经满足条件，可以取 <span class="stop"><span class="math">m=1</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="1068" height="255" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/l-6.svg" data-day="fig/l-6.svg" data-night="fig/l-6-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 48</b> 蓝色和黄色分别表示下一步处于 <span class="math">0</span> 和 <span class="math">1</span> 的概率．从两行中都减去 <span class="stop"><span class="math">(1/2,1/4)</span>，</span>第一行余下 <span class="stop"><span class="math">(1/4,0)</span>，</span>第二行余下 <span class="stop"><span class="math">(0,1/4)</span>．</span></figcaption></figure>
<p>对任意初始分布 <span class="stop"><span class="math">p=(p_0,p_1)</span>，</span>按 <span class="math">p_0,p_1</span> 对图中两行加权．两行共有的部分与起点无关，余下的部分为 <span class="math">(p_0/4,p_1/4)</span>，故</p>
<div class="math display">pP=(1/2,1/4)+\tfrac14p.</div>
<p>若另一初始分布为 <span class="stop"><span class="math">q</span>，</span>则 <span class="math">pP-qP=(p-q)/4</span>．抛币链每一步都将两种初始分布的差缩小为原来的四分之一．</p>
<div class="folio" id="page-96" data-folio="96"><a href="#page-96">第 96 页</a></div>
<h3 id="section-l-83-16">有限不可约非周期链的分布收敛</h3>
<p>一般地，设 <span class="math">P^m</span> 的各项为正．与抛币链一样，先在每一列取出各行共有的概率．取 <span class="math">c_j</span> 为第 <span class="math">j</span> 列最小值的一半，记 <span class="stop"><span class="math">c=(c_j)</span>，</span><span class="math">\varepsilon=\sum_j c_j</span>．取一半保证 <span class="math">0&lt;\varepsilon&lt;1</span>．</p>
<p>从每一行中减去 <span class="stop"><span class="math">c</span>，</span>所得各项非负，行和为 <span class="math">1-\varepsilon</span>．再将各项除以行和，得到转移矩阵 <span class="stop"><span class="math">B</span>．</span>用 <span class="math">\mathbf1</span> 表示全为 <span class="math">1</span> 的列向量，则 <span class="math">\mathbf1 c</span> 的每一行都等于 <span class="stop"><span class="math">c</span>．</span>于是</p>
<div class="named lineeq"><span class="ename">矩阵分解</span><div class="math display">P^m=\mathbf1 c+(1-\varepsilon)B.</div><span class="number">(100)</span></div>
<p>对分布 <span class="math">p</span> 及平稳分布 <span class="stop"><span class="math">\pi</span>，</span>由 <span class="math">p\mathbf1=\pi\mathbf1=1</span> 得</p>
<div class="math display" data-narrow="\begin{gathered}pP^m=c+(1-\varepsilon)pB,\\[4pt] \pi=c+(1-\varepsilon)\pi B.\end{gathered}">pP^m=c+(1-\varepsilon)pB,\qquad \pi=c+(1-\varepsilon)\pi B.</div>
<p>两式相减，得 <span class="math">pP^m-\pi=(1-\varepsilon)(p-\pi)B</span>．</p>
<p>用 <span class="math">\|v\|_1=\sum_j|v_j|</span> 度量行向量的大小．由于 <span class="math">B</span> 的元素非负且每行之和为 <span class="stop"><span class="math">1</span>，</span>由三角不等式，</p>
<div class="math display">\|vB\|_1=\sum_j\left|\sum_i v_iB_{ij}\right| \le\sum_i|v_i|\sum_j B_{ij}=\|v\|_1.</div>
<p>取 <span class="stop"><span class="math">v=p-\pi</span>，</span>便得到每经过 <span class="math">m</span> 步的估计</p>
<div class="named mainformula"><span class="ename">距离收缩</span><div class="math display">\|pP^m-\pi\|_1\le(1-\varepsilon)\|p-\pi\|_1.</div><span class="number">(101)</span></div>
<p>将 <span class="math">n</span> 写成 <span class="stop"><span class="math">km+r</span>，</span>其中 <span class="stop"><span class="math">0\le r&lt;m</span>．</span>先走 <span class="math">r</span> 步，再连续用 <span class="math">k</span> 次上式，得</p>
<div class="math display">\|pP^n-\pi\|_1\le(1-\varepsilon)^k\|pP^r-\pi\|_1\le2(1-\varepsilon)^k.</div>
<p>最后一步用到两个概率向量的距离至多为 <span class="stop"><span class="math">1+1=2</span>．</span>当 <span class="math">n</span> 趋于无穷时，<span class="math">k</span> 也趋于无穷，故从任意初始分布出发都有 <span class="math">pP^n</span> 收敛到 <span class="stop"><span class="math">\pi</span>．</span></p>
<h3 id="section-l-83-35">网页排名中的随机跳转</h3>
<p>若两组网页互无链接，沿链接转移就无法离开起点所在的那一组．PageRank 每一步以概率 <span class="math">d</span> 沿网页链接转移，以概率 <span class="math">1-d</span> 从所有网页中均匀选取一页，其中 <span class="stop"><span class="math">0&lt;d&lt;1</span>．</span>记均匀分布为 <span class="stop"><span class="math">u</span>，</span>链接矩阵为 <span class="stop"><span class="math">L</span>．</span>有出链时等概率选一条，无出链时用 <span class="math">u</span> 作为该行．于是</p>
<div class="math display">G=dL+(1-d)\mathbf1u.</div>
<p>各行共有 <span class="stop"><span class="math">(1-d)u</span>，</span>所以每步后分布间的距离至多为原来的 <span class="math">d</span> 倍．平稳分布的各分量就是各页的排名分数．</p>
<div class="try"><a href="../../labs/markov/#rank">实验　转移矩阵与网页排名</a></div>
<div class="folio" id="page-97" data-folio="97"><a href="#page-97">第 97 页</a></div>
<h3 id="section-l-83-17">一条路径上的访问频率</h3>
<p>从位置 <span class="math">2</span> 出发的吸收游走，走到第 <span class="math">n</span> 步时处于 <span class="math">6</span> 的概率趋于 <span class="stop"><span class="math">1/3</span>．</span>若只观察一条路径，最终停在 <span class="math">6</span> 的路径只有最初有限个时刻不在 <span class="stop"><span class="math">6</span>，</span>最终停在 <span class="math">0</span> 的路径则一次也没有到过 <span class="stop"><span class="math">6</span>．</span>因此一条路径上位置 <span class="math">6</span> 的访问频率趋于 <span class="math">1</span> 或 <span class="stop"><span class="math">0</span>，</span>两个结果出现的概率分别为 <span class="math">1/3</span> 和 <span class="stop"><span class="math">2/3</span>．</span></p>
<p>对任一条链，记前 <span class="math">n</span> 个时刻 <span class="math">0,\ldots,n-1</span> 中状态 <span class="math">j</span> 出现的次数为 <span class="stop"><span class="math">N_j(n)</span>，</span>出现的频率为 <span class="stop"><span class="math">L_n(j)</span>．</span>于是</p>
<div class="math display" data-narrow="\begin{gathered}N_j(n)=\sum_{k=0}^{n-1}\ind{\{X_k=j\}},\\[4pt] L_n(j)=\frac{N_j(n)}n.\end{gathered}">N_j(n)=\sum_{k=0}^{n-1}\ind{\{X_k=j\}},\qquad L_n(j)=\frac{N_j(n)}n.</div>
<p>对所有可能的路径取期望，得到前面定义的平均分布的第 <span class="math">j</span> 个分量</p>
<div class="math display">\E L_n(j)=\frac1n\sum_{k=0}^{n-1}\P(X_k=j)=(a_n)_j.</div>
<p>吸收游走的例子说明，知道 <span class="math">\E L_n(j)</span> 的极限，还不足以确定每条路径上的频率极限．对有限不可约链，可以进一步证明，几乎每条路径的频率向量 <span class="math">L_n</span> 都趋于同一个平稳分布 <span class="stop"><span class="math">\pi</span>．</span></p>
<h3 id="section-l-83-36">出发次数与到达次数</h3>
<p>要证明频率极限满足平稳方程，先比较一条路径上从 <span class="math">j</span> 出发的次数与到达 <span class="math">j</span> 的次数．例如，抛币链前五步经过的位置依次为 <span class="stop"><span class="math">0,0,1,1,0,1</span>，</span>其中第一个 <span class="math">0</span> 是起点．</p>
<div class="scroll-table walk-count"><table><tr><td>步数</td><td><span class="math">1</span></td><td><span class="math">2</span></td><td><span class="math">3</span></td><td><span class="math">4</span></td><td><span class="math">5</span></td></tr><tr><td>出发状态</td><td><span class="math">0</span></td><td><span class="math">0</span></td><td><span class="math">1</span></td><td><span class="math">1</span></td><td><span class="math">0</span></td></tr><tr><td>到达状态</td><td><span class="math">0</span></td><td><span class="math">1</span></td><td><span class="math">1</span></td><td><span class="math">0</span></td><td><span class="math">1</span></td></tr></table></div>
<p>五步中有两步从 <span class="math">1</span> 出发，三步到达 <span class="stop"><span class="math">1</span>．</span>这是因为终点为 <span class="stop"><span class="math">1</span>，</span>起点为 <span class="stop"><span class="math">0</span>．</span>一般地，记前 <span class="math">n</span> 步中从 <span class="math">i</span> 到 <span class="math">j</span> 的转移次数为 <span class="stop"><span class="math">C_{ij}(n)</span>．</span>到达次数统计 <span class="math">X_1,\ldots,X_n</span>，出发次数统计 <span class="math">X_0,\ldots,X_{n-1}</span>．中间各项相消，得</p>
<div class="math display">\sum_i C_{ij}(n)-N_j(n)=\ind{\{X_n=j\}}-\ind{\{X_0=j\}}.</div>
<p>因此到达和出发次数至多相差一次．两边除以 <span class="math">n</span> 后，这个差趋于零．</p>
<div class="folio" id="page-98" data-folio="98"><a href="#page-98">第 98 页</a></div>
<h3 id="section-l-83-18">由转移次数求频率极限</h3>
<p>在路径 <span class="math">0,0,1,1,0,1</span> 的五步中，从 <span class="math">0</span> 出发的三步依次到达 <span class="stop"><span class="math">0,1,1</span>，</span>从 <span class="math">1</span> 出发的两步依次到达 <span class="stop"><span class="math">1,0</span>．</span>这样按出发状态分组，就能比较从 <span class="math">i</span> 到 <span class="math">j</span> 的实际次数 <span class="math">C_{ij}(n)</span> 和按转移概率计算的 <span class="stop"><span class="math">N_i(n)P_{ij}</span>．</span></p>
<p>对每个状态 <span class="stop"><span class="math">i</span>，</span>按 <span class="math">P</span> 的第 <span class="math">i</span> 行预先独立抽样无穷次．各行的样本和初始状态相互独立．第 <span class="math">r</span> 次从 <span class="math">i</span> 出发，就取第 <span class="math">i</span> 行的第 <span class="math">r</span> 个样本作为下一状态．给定此前的路径，只确定了已用过的样本，下一项仍服从第 <span class="math">i</span> 行的分布．因此这样生成的路径与原链有相同的分布．</p>
<p>第 <span class="math">i</span> 行前 <span class="math">N_i(n)</span> 个样本中，恰有 <span class="math">C_{ij}(n)</span> 个等于 <span class="stop"><span class="math">j</span>．</span>由强大数定律，该行前 <span class="math">r</span> 个样本中 <span class="math">j</span> 的频率几乎处处趋于 <span class="stop"><span class="math">P_{ij}</span>．</span>状态对只有有限多个，所有这些极限以概率 <span class="math">1</span> 同时成立．以下只考虑这些极限同时成立的情形．</p>
<p>若 <span class="math">N_i(n)</span> 趋于无穷，可在上述极限中取 <span class="stop"><span class="math">r=N_i(n)</span>．</span>当 <span class="math">N_i(n)&gt;0</span> 时，</p>
<div class="math display">\frac{C_{ij}(n)}n-L_n(i)P_{ij} =\frac{N_i(n)}n\left(\frac{C_{ij}(n)}{N_i(n)}-P_{ij}\right).</div>
<p>右边括号内的差趋于零，括号外的因子至多为 <span class="stop"><span class="math">1</span>．</span>若 <span class="math">N_i(n)</span> 有界，则 <span class="math">C_{ij}(n)\le N_i(n)</span> 也有界，左边两项分别趋于零．</p>
<h3 id="section-l-83-37">有限不可约链的遍历定理</h3>
<p>对出发状态 <span class="math">i</span> 求和，并利用到达次数与出发次数至多相差一次，得</p>
<div class="math display">L_n(j)-(L_nP)_j =\frac{N_j(n)-\sum_i C_{ij}(n)}n +\sum_i\left(\frac{C_{ij}(n)}n-L_n(i)P_{ij}\right).</div>
<p>右边两项都趋于零．因此 <span class="math">L_n</span> 的每个收敛子列的极限都满足平稳方程．由平稳分布的唯一性，和平均分布 <span class="math">a_n</span> 的证明一样，得到 <span class="math">L_n</span> 几乎处处收敛到 <span class="stop"><span class="math">\pi</span>．</span></p>
<p>将状态函数 <span class="math">f</span> 的取值按状态分组，得到</p>
<div class="named mainformula"><span class="ename">遍历定理</span><div class="math display">\lim_{n\to\infty}\frac1n\sum_{k=0}^{n-1}f(X_k)=\lim_{n\to\infty}\sum_i L_n(i) f(i)=\sum_i\pi_i f(i).</div><span class="number">(102)</span></div>
<p>这对任何初始分布都几乎处处成立，无需非周期性．又因 <span class="stop"><span class="math">\pi_i&gt;0</span>，</span><span class="math">N_i(n)</span> 趋于无穷，故 <span class="math">C_{ij}(n)/N_i(n)</span> 也几乎处处趋于 <span class="stop"><span class="math">P_{ij}</span>．</span></p>
<div class="folio" id="page-99" data-folio="99"><a href="#page-99">第 99 页</a></div>
<h3 id="section-l-83-19">相隔若干步的两个观测值</h3>
<p>在抛币链的一条长路径上，状态 <span class="math">1</span> 的频率趋于 <span class="stop"><span class="math">1/3</span>．</span>若只观察有限步，频率会有波动．为了和独立抽样的结果比较，需要计算不同时刻的观测值之间的协方差．</p>
<p>对两状态链，记 <span class="stop"><span class="math">a=P_{01}</span>，</span><span class="stop"><span class="math">b=P_{11}</span>，</span>其中 <span class="math">0&lt;a,b&lt;1</span>．设链从平稳分布出发，记 <span class="stop"><span class="math">p=\P(X_t=1)</span>．</span>由于 <span class="math">X_{t+1}</span> 只取 <span class="stop"><span class="math">0,1</span>，</span>它的条件均值就是下一步处于 <span class="math">1</span> 的条件概率．当 <span class="math">X_t=0</span> 时这个概率为 <span class="stop"><span class="math">a</span>，</span>当 <span class="math">X_t=1</span> 时为 <span class="stop"><span class="math">b</span>．</span>记 <span class="stop"><span class="math">\rho=b-a</span>，</span>则</p>
<div class="math display">\E[X_{t+1}\mid X_t]=a+\rho X_t.</div>
<p>两边取期望，平稳性给出 <span class="stop"><span class="math">p=a+\rho p</span>，</span>即 <span class="stop"><span class="math">p=a/(1-\rho)</span>．</span>两式相减，得到</p>
<div class="math display">\E[X_{t+1}-p\mid X_t]=\rho(X_t-p).</div>
<h3 id="section-l-83-38">从一步预测到多步预测</h3>
<p>以间隔两步为例，给定 <span class="math">X_t</span> 和 <span class="stop"><span class="math">X_{t+1}</span>，</span>由马尔可夫性，预测 <span class="math">X_{t+2}</span> 只需用到 <span class="stop"><span class="math">X_{t+1}</span>．</span>再对 <span class="math">X_t</span> 取条件期望，得</p>
<div class="math display" data-narrow="\begin{aligned} &amp;\E[X_{t+2}-p\mid X_t] \\ &amp;=\E\bigl[\E[X_{t+2}-p\mid X_t,X_{t+1}]\mid X_t\bigr]\\ &amp;=\E[\rho(X_{t+1}-p)\mid X_t]\\ &amp;=\rho^2(X_t-p). \end{aligned}">\begin{aligned} \E[X_{t+2}-p\mid X_t] &amp;=\E\bigl[\E[X_{t+2}-p\mid X_t,X_{t+1}]\mid X_t\bigr]\\ &amp;=\E[\rho(X_{t+1}-p)\mid X_t]\\ &amp;=\rho^2(X_t-p). \end{aligned}</div>
<p>每增加一步，条件均值与 <span class="math">p</span> 之差就多乘一个 <span class="stop"><span class="math">\rho</span>．</span>依次递推，得到 <span class="math">\E[X_{t+h}-p\mid X_t]=\rho^h(X_t-p)</span>．</p>
<p>计算协方差时，先给定 <span class="stop"><span class="math">X_t</span>，</span>此时 <span class="math">X_t-p</span> 可以提出条件期望．于是</p>
<div class="math display">\Cov(X_t,X_{t+h}) =\E\bigl[(X_t-p)\E[X_{t+h}-p\mid X_t]\bigr].</div>
<p>代入上式，并利用 <span class="math">X_t</span> 服从参数为 <span class="math">p</span> 的伯努利分布，得</p>
<div class="named lineeq"><span class="ename">滞后协方差</span><div class="math display">\Cov(X_t,X_{t+h})=\rho^h\E[(X_t-p)^2]=p(1-p)\rho^h.</div><span class="number">(103)</span></div>
<p>两个时刻的方差都为 <span class="stop"><span class="math">p(1-p)</span>，</span>因此相关系数为 <span class="stop"><span class="math">\rho^h</span>．</span>抛币链中 <span class="math">\rho=1/2-1/4=1/4</span>，各个间隔的相关系数均为正．若 <span class="stop"><span class="math">b&lt;a</span>，</span>相关系数的符号则随间隔的奇偶交替改变．</p>
<div class="folio" id="page-100" data-folio="100"><a href="#page-100">第 100 页</a></div>
<h3 id="section-l-83-39">相关性对频率方差的影响</h3>
<p>对从平稳分布出发的两状态链，记 <span class="math">\overline X_n=(X_1+\cdots+X_n)/n</span> 为状态 <span class="math">1</span> 的频率．由协方差的双线性，</p>
<div class="math display">\Var(\overline X_n)=\frac1{n^2}\sum_{s=1}^n\sum_{t=1}^n\Cov(X_s,X_t).</div>
<p>每项协方差只取决于间隔 <span class="stop"><span class="math">h=|s-t|</span>．</span>下图取 <span class="stop"><span class="math">n=6</span>，</span><span class="stop"><span class="math">a=3/4</span>，</span><span class="stop"><span class="math">b=1/4</span>，</span>所以 <span class="stop"><span class="math">p=1/2</span>，</span><span class="stop"><span class="math">\rho=-1/2</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="909" height="279" style="max-width:87.8%" loading="lazy" decoding="async" src="fig/l-7.svg" data-day="fig/l-7.svg" data-night="fig/l-7-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 49</b> 左图的行、列分别代表观测时刻 <span class="stop"><span class="math">s,t</span>．</span>每格表示相关系数 <span class="stop"><span class="math">\rho^{|s-t|}</span>，</span>蓝色为正，红色为负．右图按间隔分组，列出每组的项数和相关系数之和．</figcaption></figure>
<p>主对角线上有 <span class="math">n</span> 项．当 <span class="math">h&gt;0</span> 时，较早的时刻可取 <span class="stop"><span class="math">1,\ldots,n-h</span>，</span>再交换两个时刻的次序，共有 <span class="math">2(n-h)</span> 项．例如 <span class="math">n=6</span> 时，间隔为 <span class="math">1</span> 的项就有 <span class="math">2(6-1)=10</span> 个．所以</p>
<div class="math display">n^2\Var(\overline X_n)=p(1-p)\left[n+2\sum_{h=1}^{n-1}(n-h)\rho^h\right].</div>
<p>两边除以 <span class="stop"><span class="math">n^2</span>，</span>并提出独立抽样时的频率方差 <span class="stop"><span class="math">p(1-p)/n</span>，</span>得</p>
<div class="named lineeq"><span class="ename">频率的方差</span><div class="math display">\Var(\overline X_n)=\frac{p(1-p)}{n}\left[1+2\sum_{h=1}^{n-1}(1-h/n)\rho^h\right].</div><span class="number">(104)</span></div>
<p>固定 <span class="math">h</span> 后，<span class="math">1-h/n</span> 趋于 <span class="stop"><span class="math">1</span>．</span>因 <span class="stop"><span class="math">|\rho|&lt;1</span>，</span>从任一间隔 <span class="math">H</span> 起，和式中各项绝对值之和至多为 <span class="math">\sum_{h\ge H}|\rho|^h</span>，可随 <span class="math">H</span> 增大而任意小．所以可逐项取极限，括号内的量趋于</p>
<div class="math display">1+2\sum_{h=1}^{\infty}\rho^h=1+\frac{2\rho}{1-\rho}=\frac{1+\rho}{1-\rho}.</div>
<p>图中 <span class="stop"><span class="math">\rho=-1/2</span>．</span>当 <span class="math">n=6</span> 时，按右图逐行相加再除以 <span class="stop"><span class="math">6</span>，</span>方差与独立抽样时的方差之比为</p>
<div class="math display">\frac{6-5+2-3/4+1/4-1/16}{6}=\frac{13}{32}.</div>
<p>当 <span class="math">n</span> 趋于无穷时，这个比值趋于 <span class="stop"><span class="math">1/3</span>．</span>抛币链中 <span class="stop"><span class="math">\rho=1/4</span>，</span>方差比则趋于 <span class="stop"><span class="math">5/3</span>．</span></p>
<div class="folio" id="page-101" data-folio="101"><a href="#page-101">第 101 页</a></div>
<h3 id="section-l-83-20">平稳链的时间反演</h3>
<p>交换观测次序，协方差不变，联合分布却可能改变．倒序观察时，已知当前状态 <span class="stop"><span class="math">i</span>，</span>所求的是上一状态为 <span class="math">j</span> 的概率．</p>
<p>设链从平稳分布 <span class="math">\pi</span> 出发，各 <span class="stop"><span class="math">\pi_i&gt;0</span>．</span>正向观察时，<span class="math">X_n=j</span> 且 <span class="math">X_{n+1}=i</span> 的联合概率为 <span class="stop"><span class="math">\pi_jP_{ji}</span>．</span>除以 <span class="math">\P(X_{n+1}=i)=\pi_i</span>，得</p>
<div class="named lineeq"><span class="ename">反向转移</span><div class="math display">\bar P_{ij}=\P(X_n=j\mid X_{n+1}=i)=\frac{\pi_jP_{ji}}{\pi_i}.</div><span class="number">(105)</span></div>
<p>例如再给定 <span class="stop"><span class="math">X_{n+2}=k</span>，</span>其中 <span class="stop"><span class="math">P_{ik}&gt;0</span>．</span>由马尔可夫性，</p>
<div class="math display">\P(X_n=j\mid X_{n+1}=i,X_{n+2}=k) =\frac{\pi_jP_{ji}P_{ik}}{\pi_iP_{ik}}=\bar P_{ij}.</div>
<p>给定更长的未来路径时，只要其条件概率为正，也可约去相同的转移概率乘积．故倒序观察仍得到齐次马尔可夫链．</p>
<h3 id="section-l-83-21">细致平衡与可逆性</h3>
<p>若 <span class="stop"><span class="math">\bar P=P</span>，</span>称链对 <span class="math">\pi</span> <strong>可逆</strong>．两边同乘 <span class="stop"><span class="math">\pi_i</span>，</span>可知可逆等价于</p>
<div class="named mainformula"><span class="ename">细致平衡</span><div class="math display">\pi_iP_{ij}=\pi_jP_{ji}.</div><span class="number">(106)</span></div>
<p>对任意概率向量 <span class="stop"><span class="math">\pi</span>，</span>若上述等式成立，对 <span class="math">i</span> 求和便得</p>
<div class="math display">(\pi P)_j=\sum_i\pi_iP_{ij}=\pi_j\sum_iP_{ji}=\pi_j.</div>
<p>末式用到第 <span class="math">j</span> 行的和为 <span class="stop"><span class="math">1</span>．</span>故细致平衡足以保证平稳．</p>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="1002" height="327" style="max-width:96.8%" loading="lazy" decoding="async" src="fig/l-8.svg" data-day="fig/l-8.svg" data-night="fig/l-8-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 50</b> 红色表示顺时针概率流，蓝色表示逆时针概率流．左图两向相等．</figcaption></figure>
<p>右图每个顶点流入和流出各为 <span class="stop"><span class="math">1/3</span>，</span>均匀分布是平稳分布．每条边两向的概率流分别为 <span class="math">6/24</span> 和 <span class="stop"><span class="math">2/24</span>，</span>故链不可逆．</p>
<div class="folio" id="page-102" data-folio="102"><a href="#page-102">第 102 页</a></div>
<h3 id="section-l-83-22">给定目标分布的采样方法</h3>
<p>求平稳分布时，已知转移矩阵 <span class="stop"><span class="math">P</span>，</span>要求 <span class="stop"><span class="math">\pi</span>．</span>在马尔可夫链蒙特卡罗方法（MCMC）中，给定的是目标分布 <span class="stop"><span class="math">\pi</span>．</span>为了用一条路径的时间平均估计 <span class="math">\sum_i\pi_i f(i)</span>，需要构造一条以 <span class="math">\pi</span> 为平稳分布的不可约链．</p>
<p>设有限个状态的权重为 <span class="stop"><span class="math">w_i&gt;0</span>，</span>目标分布为 <span class="stop"><span class="math">\pi_i=w_i/Z</span>，</span>其中 <span class="stop"><span class="math">Z=\sum_i w_i</span>．</span>当状态很多时，计算 <span class="math">Z</span> 可能很困难．用两个状态的权重之比和两个方向的提议概率，就能计算接受概率，无需求出 <span class="stop"><span class="math">Z</span>．</span></p>
<h3 id="section-l-83-40">候选状态与接受概率</h3>
<p>在状态 <span class="stop"><span class="math">i</span>，</span>按提议矩阵 <span class="math">Q</span> 的第 <span class="math">i</span> 行抽取候选状态 <span class="stop"><span class="math">j</span>．</span>以概率 <span class="math">A_{ij}</span> 接受这个提议并转入 <span class="stop"><span class="math">j</span>，</span>否则留在 <span class="stop"><span class="math">i</span>．</span>对不同的两个状态 <span class="stop"><span class="math">i,j</span>，</span>实际转移概率为 <span class="math">P_{ij}=Q_{ij}A_{ij}</span>．剩余概率为 <span class="math">P_{ii}=1-\sum_{j\ne i}P_{ij}</span>．</p>
<p>将 <span class="math">P_{ij}</span> 和 <span class="math">\pi_i</span> 的表达式代入细致平衡等式，两边同乘 <span class="stop"><span class="math">Z</span>，</span>得</p>
<div class="math display">w_i Q_{ij} A_{ij}=w_j Q_{ji} A_{ji}.</div>
<p>由于两个接受概率都不超过 <span class="stop"><span class="math">1</span>，</span>两边的共同值至多为 <span class="math">w_iQ_{ij}</span> 和 <span class="math">w_jQ_{ji}</span> 中较小的一个．令共同值恰好等于这个较小值，即</p>
<div class="math display">w_iQ_{ij}A_{ij}=\min\{w_iQ_{ij},w_jQ_{ji}\}.</div>
<p>在 <span class="math">Q_{ij}&gt;0</span> 时，两边除以 <span class="stop"><span class="math">w_iQ_{ij}</span>，</span>得到 Metropolis 与 Hastings 的接受规则</p>
<div class="named mainformula"><span class="ename">接受概率</span><div class="math display">A_{ij}=\min\left\{1,\frac{w_jQ_{ji}}{w_iQ_{ij}}\right\}.</div><span class="number">(107)</span></div>
<p>若 <span class="stop"><span class="math">Q_{ji}=0</span>，</span>则本次提议必被拒绝．若 <span class="math">Q_{ij}=Q_{ji}&gt;0</span>，两个提议概率相消，接受概率为 <span class="math">\min\{1,w_j/w_i\}</span>．这就是对称提议下的 Metropolis 算法．</p>
<h3 id="section-l-83-41">时间平均中的重复状态</h3>
<p>若任意两个状态都可经由若干条能双向提议的边相连，由于权重为正，沿这些边转移的概率也为正，故链不可约．由遍历定理，时间平均几乎处处收敛到目标期望．</p>
<p>例如配套实验中，前五步连同起点依次为 <span class="stop"><span class="math">2,2,2,3,4,4</span>．</span>拒绝一次提议也经过了一步，故状态 <span class="math">2</span> 的频率为 <span class="stop"><span class="math">3/6</span>．</span>若只记录起点和发生变化后的状态，就只剩 <span class="stop"><span class="math">2,3,4</span>，</span>算出的频率为 <span class="stop"><span class="math">1/3</span>．</span></p>
<div class="try"><a href="../../labs/markov/#metro">实验　Metropolis 采样</a></div>
<div class="folio" id="page-103" data-folio="103"><a href="#page-103">第 103 页</a></div>
<h3 id="section-l-83-42">用接受规则构造抛币链</h3>
<p>要使状态 <span class="math">0,1</span> 的长期频率分别为 <span class="stop"><span class="math">2/3,1/3</span>，</span>可取权重 <span class="stop"><span class="math">w_0=4,w_1=2</span>．</span>无论当前处于哪个状态，都以相等的概率提议 <span class="math">0</span> 或 <span class="stop"><span class="math">1</span>．</span>此时 <span class="math">Q_{01}=Q_{10}=1/2</span>，按对称提议的接受规则计算，得</p>
<div class="scroll-table walk-metro"><table><tr><td>转移方向</td><td>提议概率</td><td>接受概率</td><td>实际转移概率</td></tr><tr><td>从 <span class="math">0</span> 到 <span class="math">1</span></td><td><span class="math">1/2</span></td><td><span class="math">\min\{1,2/4\}</span><wbr><span class="math">=1/2</span></td><td><span class="math">(1/2)(1/2)</span><wbr><span class="math">=1/4</span></td></tr><tr><td>从 <span class="math">1</span> 到 <span class="math">0</span></td><td><span class="math">1/2</span></td><td><span class="math">\min\{1,4/2\}</span><wbr><span class="math">=1</span></td><td><span class="math">(1/2)\cdot1</span><wbr><span class="math">=1/2</span></td></tr></table></div>
<p>从每个状态出发，未转入另一状态就留在原处．因此 <span class="stop"><span class="math">P_{00}=3/4</span>，</span><span class="stop"><span class="math">P_{11}=1/2</span>，</span>所得矩阵正是抛币链的转移矩阵．正反两向的概率流均为 <span class="math">(2/3)(1/4)=(1/3)(1/2)=1/6</span>．</p>
<h3 id="section-l-83-43">三条链的长期行为</h3>
<p>以下比较指定时刻的概率、各时刻概率的平均值和单条路径上的频率．抛币链与交替链从 <span class="math">0</span> 出发，吸收游走从 <span class="math">2</span> 出发．</p>
<div class="scroll-table walk-limits"><table><tr><td>观察的状态 <span class="math">j</span></td><td><span class="math">\P(X_n=j)</span> 的极限</td><td><span class="math">(a_n)_j</span> 的极限</td><td><span class="math">L_n(j)</span> 的极限</td></tr><tr><td>抛币链的 <span class="math">0</span></td><td><span class="math">2/3</span></td><td><span class="math">2/3</span></td><td><span class="math">2/3</span></td></tr><tr><td>交替链的 <span class="math">0</span></td><td>不存在</td><td><span class="math">1/2</span></td><td><span class="math">1/2</span></td></tr><tr><td>吸收游走的 <span class="math">6</span></td><td><span class="math">1/3</span></td><td><span class="math">1/3</span></td><td><span class="math">0</span> 或 <span class="math">1</span></td></tr></table></div>
<p>前两条链都不可约，频率几乎处处收敛到平稳概率．吸收游走的频率极限取决于最终到达的端点．</p>
<h3 class="tasks" id="tasks-l">习题<a href="#page-184">查看解答</a></h3>
<div class="question" id="task-l-1"><a href="#answer-l-1" aria-label="第 1 题解答">1</a><div>在 <span class="math">0,\ldots,4</span> 上，两端吸收．从内点向右、向左的概率分别为 <span class="math">2/3</span> 和 <span class="stop"><span class="math">1/3</span>．</span>求从 <span class="math">1</span> 出发先到达 <span class="math">4</span> 的概率及到达任一端点的平均步数．</div></div>
<div class="question" id="task-l-2"><a href="#answer-l-2" aria-label="第 2 题解答">2</a><div>在 <span class="math">0,\ldots,6</span> 上，两端吸收．每步以 <span class="math">1/2</span> 的概率停在原内点，向左、向右的概率各为 <span class="stop"><span class="math">1/4</span>．</span>求从 <span class="math">2</span> 出发的右端吸收概率和平均吸收时间．</div></div>
<div class="question" id="task-l-3"><a href="#answer-l-3" aria-label="第 3 题解答">3</a><div>在 <span class="math">0,1,2</span> 上，每步等可能地停留或按 <span class="math">0,1,2,0</span> 的次序前进一格．求平稳分布，检验细致平衡．从 <span class="math">0</span> 出发，分别求 <span class="math">\P_0(X_n=0)</span> 和访问频率 <span class="math">L_n(0)</span> 的极限．</div></div>
<div class="try"><a href="../../labs/stochastic-processes/">随机过程实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-73">马尔可夫链与转移矩阵</a>
<a class="next" href="#page-104">鞅与停时</a>
</div></section>
<section id="chapter-104" data-title="鞅与停时" class="chapter lecture" style="--day:#4729B9;--night:#BAA9FF">
<div id="page-104" class="banner" data-folio="104" style="background-image:url(banners/q.webp)"><p>随机过程篇　·　104 至 111 页</p><h2>鞅与停时</h2></div>
<div class="bodytext">
<p>上一讲的对称游走从 <span class="math">2</span> 出发，到达 <span class="math">0</span> 或 <span class="math">6</span> 时被吸收．先到达 <span class="math">6</span> 的概率为 <span class="stop"><span class="math">1/3</span>，</span>平均走 <span class="math">8</span> 步．吸收位置的期望 <span class="math">6\cdot(1/3)=2</span> 等于起点．从出发到吸收，位置平方的期望增加了 <span class="math">36\cdot(1/3)-2^2=8</span>，恰好等于平均步数．</p>
<p>先在整数轴上作无吸收边界的简单对称随机游走．将它在首次到达 <span class="math">0</span> 或 <span class="math">6</span> 时停住，就得到上一讲的过程．记 <span class="stop"><span class="math">X_0=2</span>，</span><span class="math">X_n=2+\xi_1+\cdots+\xi_n</span>．各步增量 <span class="math">\xi_j</span> 相互独立，各以概率 <span class="math">1/2</span> 取 <span class="math">1</span> 和 <span class="stop"><span class="math">-1</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大鞅与停时插图"><img width="1068" height="366" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/q-1.svg" data-day="fig/q-1.svg" data-night="fig/q-1-night.svg" alt="鞅与停时插图"></button><figcaption><b>图 51</b> 黄色两点都表示 <span class="stop"><span class="math">X_2=2</span>．</span>一条路径先到 <span class="stop"><span class="math">3</span>，</span>另一条先到 <span class="stop"><span class="math">1</span>．</span>仅凭 <span class="math">X_2</span> 无法判断第一步是否到过 <span class="stop"><span class="math">3</span>．</span></figcaption></figure>
<p>由 <span class="math">\xi_j=X_j-X_{j-1}</span>，前 <span class="math">n</span> 步的位置和增量可互相确定．它们生成同一个事件族</p>
<div class="named lineeq"><span class="ename">自然滤过</span><div class="math display" data-narrow="\begin{gathered}\F_0=\{\varnothing,\Omega\},\\[4pt] \F_n=\sigma(\xi_1,\ldots,\xi_n)\quad(n\ge1).\end{gathered}">\F_0=\{\varnothing,\Omega\},\qquad \F_n=\sigma(\xi_1,\ldots,\xi_n)\quad(n\ge1).</div><span class="number">(108)</span></div>
<p>例如 <span class="math">\{X_1=3\}\in\F_2</span>，而 <span class="math">\{X_1=3\}\notin\sigma(X_2)</span>．在 <span class="math">(\Omega,\F,\P)</span> 上，递增的子 <span class="math">\sigma</span> 代数列 <span class="math">\F_0\subseteq\F_1\subseteq\cdots\subseteq\F</span> 称为<strong>滤过</strong>．若每个 <span class="math">M_n</span> 都对 <span class="math">\F_n</span> 可测，称 <span class="math">(M_n)</span> 适应于该滤过．</p>
<p>给定前 <span class="math">n</span> 步，下一步增量仍以相等概率取 <span class="stop"><span class="math">\pm1</span>，</span>故</p>
<div class="math display">\E[X_{n+1}\mid\F_n]=X_n+\E[\xi_{n+1}\mid\F_n]=X_n+0.</div>
<p>这里 <span class="math">X_n</span> 对 <span class="math">\F_n</span> 可测，且 <span class="stop"><span class="math">|X_n|\le2+n</span>，</span>所以位置过程满足以下定义．</p>
<div class="key">设 <span class="math">(M_n)</span> 适应于 <span class="stop"><span class="math">(\F_n)</span>，</span>且对每个 <span class="math">n\ge0</span> 都有 <span class="math">\E|M_n|&lt;\infty</span>．若 <span class="math">\E[M_{n+1}\mid\F_n]=M_n</span> 几乎处处成立，则称 <span class="math">(M_n)</span> 为关于 <span class="math">(\F_n)</span> 的鞅．</div>
<div class="folio" id="page-105" data-folio="105"><a href="#page-105">第 105 页</a></div>
<h3 id="section-q-97-1">多步预测与当前值</h3>
<p>对称游走再走一步，位置的条件均值等于当前位置．再走若干步也有同样的等式．设 <span class="math">(M_n)</span> 为鞅，<span class="stop"><span class="math">m&lt;n</span>．</span>因 <span class="math">\F_m\subseteq\F_{n-1}</span>，应用塔式性质和鞅的定义得</p>
<div class="math display">\E[M_n\mid\F_m]=\E\bigl[\E[M_n\mid\F_{n-1}]\mid\F_m\bigr] =\E[M_{n-1}\mid\F_m].</div>
<p>逐次将下标减到 <span class="stop"><span class="math">m</span>，</span>得 <span class="math">\E[M_n\mid\F_m]=\E[M_m\mid\F_m]=M_m</span>．再取期望就有 <span class="math">\E M_n=\E M_m</span>．这里 <span class="math">m,n</span> 都是预先指定的时刻．</p>
<p>只知道期望相等，无法推出鞅的条件．例如，令 <span class="stop"><span class="math">Y_0=0</span>，</span><span class="math">Y_n=(-1)^n\xi_1</span>，<span class="stop"><span class="math">n\ge1</span>．</span>由于 <span class="math">\xi_1</span> 等概率取 <span class="math">1</span> 和 <span class="stop"><span class="math">-1</span>，</span>每一项的期望都为零．第一步后 <span class="math">\xi_1</span> 已知，所以 <span class="math">\E[Y_2\mid\F_1]=\xi_1</span>，与 <span class="math">Y_1=-\xi_1</span> 恰好相反．</p>
<h3 id="section-q-97-2">首次返回与最后一次返回</h3>
<p>吸收发生在哪一步取决于路径．若要在某一步决定是否停止，所用的条件必须在这一步就能判断．比较从 <span class="math">2</span> 出发首次返回 <span class="math">2</span> 的时刻 <span class="math">R</span> 和截至第 <span class="math">4</span> 步最后一次位于 <span class="math">2</span> 的时刻 <span class="stop"><span class="math">L</span>．</span>约定 <span class="math">\inf\varnothing=\infty</span>，起点也计入 <span class="math">L</span> 的候选时刻．</p>
<div class="math display" data-narrow="\begin{gathered}R=\inf\{n\ge1\mid X_n=2\},\\[4pt] L=\max\{0\le n\le4\mid X_n=2\}.\end{gathered}">R=\inf\{n\ge1\mid X_n=2\},\qquad L=\max\{0\le n\le4\mid X_n=2\}.</div>
<figure><button type="button" class="drawing" aria-label="放大鞅与停时插图"><img width="1032" height="306" style="max-width:99.7%" loading="lazy" decoding="async" src="fig/q-2.svg" data-day="fig/q-2.svg" data-night="fig/q-2-night.svg" alt="鞅与停时插图"></button><figcaption><b>图 52</b> 两条路径的前三个位置都是 <span class="stop"><span class="math">2,3,2</span>，</span>故首次返回时刻均为 <span class="stop"><span class="math">R=2</span>．</span>左图后两步到达 <span class="stop"><span class="math">3,4</span>，</span>右图后两步到达 <span class="stop"><span class="math">3,2</span>．</span>红圈标出的最后一次返回时刻分别为 <span class="math">2</span> 和 <span class="stop"><span class="math">4</span>．</span></figcaption></figure>
<p>记录 <span class="math">2,3,2</span> 已能确定 <span class="stop"><span class="math">R=2</span>．</span>要认定 <span class="stop"><span class="math">L=2</span>，</span>还须排除第 <span class="math">4</span> 步回到 <span class="math">2</span> 的可能．</p>
<p>设 <span class="math">\tau</span> 取值于 <span class="math">\{0,1,\ldots\}\cup\{\infty\}</span>．若每个时刻 <span class="math">n</span> 都能根据当时的记录判断是否已经停止，即 <span class="math">\{\tau\le n\}\in\F_n</span>，就称 <span class="math">\tau</span> 为关于 <span class="math">(\F_n)</span> 的<strong>停时</strong>．</p>
<p>事件 <span class="math">\{R\le n\}</span> 是 <span class="math">\{X_j=2\}</span> 对 <span class="math">1\le j\le n</span> 的并．每一项属于 <span class="math">\F_j\subseteq\F_n</span>，所以 <span class="math">R</span> 是停时．图中两条路径的前两步完全相同，左图满足 <span class="stop"><span class="math">L\le2</span>，</span>右图不满足．故 <span class="math">\{L\le2\}\notin\F_2</span>，<span class="math">L</span> 不是停时．</p>
<div class="folio" id="page-106" data-folio="106"><a href="#page-106">第 106 页</a></div>
<h3 id="section-q-97-3">停止后的过程</h3>
<p>为比较随机时刻与固定时刻的期望，把鞅在停时 <span class="math">\tau</span> 以后的值固定为停止时的值．记 <span class="math">n\wedge\tau=\min(n,\tau)</span>，令 <span class="math">Z_n=M_{n\wedge\tau}</span>．例如，<span class="math">\tau=2</span> 时得到 <span class="math">M_0,M_1,M_2,M_2,\ldots</span>．若 <span class="stop"><span class="math">\tau=\infty</span>，</span>则每个有限时刻都有 <span class="stop"><span class="math">Z_n=M_n</span>．</span></p>
<div class="key">设 <span class="math">(M_n)</span> 是鞅，<span class="math">\tau</span> 是关于同一滤过的停时，则 <span class="math">(M_{n\wedge\tau})</span> 也是鞅．若存在常数 <span class="math">N</span> 使 <span class="math">\tau\le N</span> 几乎处处成立，则 <span class="math">\E M_\tau=\E M_0</span>．后一结论称为有界停时的可选停止定理．</div>
<p>对 <span class="stop"><span class="math">k\ge1</span>，</span>事件 <span class="math">\{\tau=k\}</span> 是 <span class="math">\{\tau\le k\}</span> 与 <span class="math">\{\tau\le k-1\}</span> 的差集，属于 <span class="stop"><span class="math">\F_k</span>．</span>当 <span class="math">k=0</span> 时，<span class="math">\{\tau=0\}=\{\tau\le0\}\in\F_0</span>．在时刻 <span class="math">n</span> 以前已经停止的路径上取相应的 <span class="stop"><span class="math">M_k</span>，</span>其余路径上取 <span class="stop"><span class="math">M_n</span>，</span>得到</p>
<div class="math display">Z_n=\sum_{k=0}^{n-1}M_k\ind{\{\tau=k\}}+M_n\ind{\{\tau\ge n\}}.</div>
<p>最后一个事件是前面各事件之并的补集．各项都对 <span class="math">\F_n</span> 可测，绝对值分别不超过相应的 <span class="math">|M_k|</span> 或 <span class="stop"><span class="math">|M_n|</span>，</span>所以这个有限和也可积．</p>
<h3 id="section-q-97-4">下一步的增量</h3>
<p>第 <span class="math">n+1</span> 步的增量是否计入 <span class="stop"><span class="math">Z</span>，</span>在第 <span class="math">n</span> 步结束时已经确定．若 <span class="stop"><span class="math">\tau\le n</span>，</span>则 <span class="stop"><span class="math">Z_{n+1}=Z_n</span>．</span>若 <span class="stop"><span class="math">\tau&gt;n</span>，</span>则 <span class="stop"><span class="math">\tau\ge n+1</span>，</span>这一步的增量全部保留，即使恰在这一步停止也是如此．于是</p>
<div class="named mainformula"><span class="ename">停止后的增量</span><div class="math display">Z_{n+1}-Z_n=\ind{\{\tau&gt;n\}}(M_{n+1}-M_n).</div><span class="number">(109)</span></div>
<p>对任意 <span class="stop"><span class="math">A\in\F_n</span>，</span>在 <span class="math">A</span> 上对右端积分，实际只在 <span class="math">A\cap\{\tau&gt;n\}</span> 上积分．这个交集仍属 <span class="stop"><span class="math">\F_n</span>，</span>故取条件期望时可以提出示性函数，得到</p>
<div class="math display">\E[Z_{n+1}-Z_n\mid\F_n] =\ind{\{\tau&gt;n\}}\bigl(\E[M_{n+1}\mid\F_n]-M_n\bigr)=0 .</div>
<p>因此 <span class="math">\E[Z_{n+1}\mid\F_n]=Z_n</span>，停止后的过程也是鞅．</p>
<p>若有固定整数 <span class="math">N</span> 使 <span class="math">\tau\le N</span> 几乎处处成立，则 <span class="math">Z_N=M_\tau</span> 几乎处处成立．鞅在两个确定时刻 <span class="math">0</span> 和 <span class="math">N</span> 的期望相等，故</p>
<div class="math display">\E M_\tau=\E Z_N=\E Z_0=\E M_0.</div>
<div class="folio" id="page-107" data-folio="107"><a href="#page-107">第 107 页</a></div>
<h3 id="section-q-97-5">在确定的步数处截断吸收时间</h3>
<p>在开头的例子中，游走可以在 <span class="math">2</span> 和 <span class="math">3</span> 之间往返任意多次．即使平均只走 <span class="math">8</span> 步，也无法预先指定一个一定够用的步数上限．</p>
<p>一般地，设 <span class="math">0&lt;i&lt;N</span> 为整数．从 <span class="math">i</span> 出发在整数轴上作简单对称随机游走，记其概率与期望为 <span class="stop"><span class="math">\P_i,\E_i</span>．</span>令 <span class="math">\tau</span> 为首次到达 <span class="math">0</span> 或 <span class="math">N</span> 的时刻．由前 <span class="math">k</span> 步可判断 <span class="stop"><span class="math">\tau\le k</span>，</span>故 <span class="math">\tau</span> 是停时．当 <span class="math">N\ge3</span> 时，可在两个相邻内点间往返，指定这样一条长为 <span class="math">n</span> 的路径，其概率为 <span class="stop"><span class="math">2^{-n}&gt;0</span>．</span></p>
<p>至多观察 <span class="math">n</span> 步，记 <span class="math">\tau_n=\tau\wedge n</span>．若 <span class="stop"><span class="math">k&lt;n</span>，</span>则 <span class="math">\{\tau_n\le k\}=\{\tau\le k\}\in\F_k</span>．若 <span class="stop"><span class="math">k\ge n</span>，</span>则 <span class="math">\{\tau_n\le k\}=\Omega</span>．所以 <span class="math">\tau_n</span> 是有界停时．此时的 <span class="math">X_{\tau_n}</span> 正是上一讲吸收游走在第 <span class="math">n</span> 步的位置．</p>
<h3 id="section-q-97-6">由位置和位置的平方得到两个鞅</h3>
<p>位置 <span class="math">X_n</span> 是鞅，这能解释停止位置的期望．开头还算出，从出发到吸收，位置平方的期望增加了 <span class="stop"><span class="math">8</span>，</span>平均也走了 <span class="math">8</span> 步．给定 <span class="stop"><span class="math">\F_n</span>，</span>下一个位置等可能地取 <span class="math">X_n+1</span> 和 <span class="stop"><span class="math">X_n-1</span>，</span>因此走一步时，</p>
<div class="math display">\E_i[X_{n+1}^2\mid\F_n] =\tfrac12(X_n+1)^2+\tfrac12(X_n-1)^2=X_n^2+1.</div>
<p>位置的平方每步平均增加 <span class="stop"><span class="math">1</span>．</span>减去已经走过的步数，得到 <span class="stop"><span class="math">Y_n=X_n^2-n</span>．</span>它适应于自然滤过，且 <span class="math">|Y_n|\le(i+n)^2+n</span>，每一项都可积．又有</p>
<div class="math display">\E_i[Y_{n+1}\mid\F_n]=X_n^2+1-(n+1)=Y_n,</div>
<p>所以 <span class="math">(Y_n)</span> 也是鞅．在有界停时 <span class="math">\tau_n</span> 处，两个鞅的期望分别等于初值 <span class="math">i</span> 和 <span class="stop"><span class="math">i^2</span>，</span>即</p>
<div class="named mainformula"><span class="ename">截断后的等式</span><div class="math display" data-narrow="\begin{gathered}\E_i X_{\tau_n}=i,\\[4pt] \E_i X_{\tau_n}^2-\E_i\tau_n=i^2.\end{gathered}">\E_i X_{\tau_n}=i,\qquad \E_i X_{\tau_n}^2-\E_i\tau_n=i^2.</div><span class="number">(110)</span></div>
<p>截断后，位置的平方有两部分贡献．已吸收的路径取端点的平方，仍在内点的路径取第 <span class="math">n</span> 步位置的平方，即</p>
<div class="math display">X_{\tau_n}^2=\sum_{k=0}^n X_k^2\ind{\{\tau=k\}}+X_n^2\ind{\{\tau&gt;n\}}.</div>
<p>在 <span class="math">\{\tau&gt;n\}</span> 上求和项为零，故这里尚无须假定 <span class="math">\tau</span> 有限．</p>
<div class="folio" id="page-108" data-folio="108"><a href="#page-108">第 108 页</a></div>
<h3 id="section-q-97-7">从截断步数到实际吸收时间</h3>
<p>从 <span class="math">2</span> 出发，端点为 <span class="stop"><span class="math">0,6</span>．</span>若最多走四步，前两步均向左时 <span class="stop"><span class="math">\tau_4=2</span>，</span>概率为 <span class="stop"><span class="math">1/4</span>．</span>其余路径在第 <span class="math">2</span> 步仍处于内点，第 <span class="math">3</span> 步位置为奇数，也到不了端点，故 <span class="stop"><span class="math">\tau_4=4</span>．</span>此时</p>
<div class="math display">\E_2\tau_4=2\cdot\tfrac14+4\cdot\tfrac34=3.5.</div>
<figure><button type="button" class="drawing" aria-label="放大鞅与停时插图"><img width="954" height="366" style="max-width:92.2%" loading="lazy" decoding="async" src="fig/q-3.svg" data-day="fig/q-3.svg" data-night="fig/q-3-night.svg" alt="鞅与停时插图"></button><figcaption><b>图 53</b> 从 <span class="math">2</span> 出发，前四步全向右才会到达 <span class="stop"><span class="math">6</span>，</span>故第二行蓝段长为 <span class="stop"><span class="math">1/16</span>．</span>紫段表示已到达 <span class="math">0</span> 的概率，虚线标出其极限 <span class="stop"><span class="math">2/3</span>．</span>绿色部分仍在内点，右列是截断后的平均步数．</figcaption></figure>
<p>图中平均步数逐渐接近 <span class="stop"><span class="math">8</span>．</span>对任意起点 <span class="math">i</span> 和右端点 <span class="stop"><span class="math">N</span>，</span>由 <span class="math">0\le X_{\tau_n}\le N</span> 得 <span class="math">X_{\tau_n}^2\le NX_{\tau_n}</span>．两个截断等式给出</p>
<div class="math display">\E_i\tau_n=\E_iX_{\tau_n}^2-i^2\le N\E_i X_{\tau_n}-i^2=i(N-i).</div>
<p>因为 <span class="math">\tau_n</span> 非负且逐点递增到 <span class="stop"><span class="math">\tau</span>，</span>单调收敛定理给出 <span class="math">\E_i\tau=\lim_n\E_i\tau_n\le i(N-i)</span>．若 <span class="math">\tau=\infty</span> 有正概率，期望就会无穷大．所以 <span class="math">\tau</span> 几乎处处有限．</p>
<p>在每条有限时间内吸收的路径上，当 <span class="math">n\ge\tau</span> 时，<span class="math">X_{\tau_n}=X_\tau</span>．位置及其平方分别由可积常数 <span class="math">N</span> 和 <span class="math">N^2</span> 控制．由支配收敛定理，</p>
<div class="math display" data-narrow="\begin{gathered}\E_i X_\tau=i,\\[4pt] \E_i\tau=\E_iX_\tau^2-i^2.\end{gathered}">\E_i X_\tau=i,\qquad \E_i\tau=\E_iX_\tau^2-i^2.</div>
<p>由于 <span class="math">X_\tau</span> 只取 <span class="stop"><span class="math">0,N</span>，</span>有 <span class="math">X_\tau=N\ind{\{X_\tau=N\}}</span>，且 <span class="math">X_\tau^2=NX_\tau</span>．第一式给出 <span class="math">N\P_i(X_\tau=N)=i</span>，第二式给出 <span class="math">\E_i\tau=Ni-i^2</span>．</p>
<div class="named mainformula"><span class="ename">先达概率与平均步数</span><div class="math display" data-narrow="\begin{gathered}\P_i(X_\tau=N)=\frac{i}{N},\\[4pt] \E_i\tau=i(N-i).\end{gathered}">\P_i(X_\tau=N)=\frac{i}{N},\qquad \E_i\tau=i(N-i).</div><span class="number">(111)</span></div>
<p>取 <span class="stop"><span class="math">i=2,N=6</span>，</span>先到达 <span class="math">6</span> 和 <span class="math">0</span> 的概率分别为 <span class="stop"><span class="math">1/3,2/3</span>．</span>平均步数等于位置平方的期望增量 <span class="math">6\cdot2-2^2=8</span>．</p>
<div class="folio" id="page-109" data-folio="109"><a href="#page-109">第 109 页</a></div>
<h3 id="section-q-97-8">非对称随机游走的两个鞅</h3>
<p>若把向右的概率从 <span class="math">1/2</span> 增至 <span class="stop"><span class="math">2/3</span>，</span>从 <span class="math">2</span> 出发更可能先到达 <span class="stop"><span class="math">6</span>．</span>此时每步平均向右移动 <span class="stop"><span class="math">1/3</span>，</span>位置本身已不是鞅．一般地，仍从 <span class="math">i</span> 出发，端点为 <span class="stop"><span class="math">0,N</span>．</span>各步独立，向右、向左的概率分别为 <span class="math">p</span> 和 <span class="stop"><span class="math">q=1-p</span>，</span>其中 <span class="math">0&lt;p&lt;1</span> 且 <span class="stop"><span class="math">p\ne q</span>．</span>扣除每步的平均增量 <span class="stop"><span class="math">p-q</span>，</span>得</p>
<div class="math display">\E_i[X_{n+1}-(n+1)(p-q)\mid\F_n]=X_n+(p-q)-(n+1)(p-q) =X_n-n(p-q).</div>
<p>在吸收时，<span class="math">X_\tau-(p-q)\tau</span> 同时含有停止位置和步数．要单独求出右端吸收概率，可找一个只依赖于位置的鞅．取 <span class="stop"><span class="math">f(x)=r^x</span>，</span>其中 <span class="stop"><span class="math">r&gt;0</span>．</span>向右走一步函数值乘以 <span class="stop"><span class="math">r</span>，</span>向左则除以 <span class="stop"><span class="math">r</span>，</span>故</p>
<div class="named lineeq"><span class="ename">一步条件期望</span><div class="math display">\E_i[r^{X_{n+1}}\mid\F_n]=r^{X_n}(pr+q/r).</div><span class="number">(112)</span></div>
<p>令括号中的因子为 <span class="stop"><span class="math">1</span>，</span>同乘 <span class="stop"><span class="math">r</span>，</span>利用 <span class="math">p+q=1</span> 得</p>
<div class="math display">pr^2-r+q=(r-1)(pr-q)=0.</div>
<p>根 <span class="math">1</span> 给出常数函数．取另一根 <span class="stop"><span class="math">r=q/p</span>，</span>则 <span class="stop"><span class="math">r\ne1</span>，</span>两端的函数值 <span class="math">1</span> 和 <span class="math">r^N</span> 不同．以上两个过程都由前 <span class="math">n</span> 步确定，且每个固定时刻的位置只能取有限多个值，因而每一项均可积．</p>
<h3 id="section-q-97-9">吸收时间的尾概率</h3>
<p>停止后的位置限于 <span class="math">0</span> 和 <span class="math">N</span> 之间，因此 <span class="math">r^{X_{\tau_n}}</span> 有界．另一个鞅还含有步数 <span class="stop"><span class="math">\tau_n</span>，</span>需要估计吸收时间的尾概率．若第 <span class="math">(k+1)N</span> 步后尚未吸收，则第 <span class="math">kN</span> 步后尚未吸收，且随后 <span class="math">N</span> 步中至少有一步向左，否则必已到达右端点．这 <span class="math">N</span> 步与此前独立，至少一步向左的概率是 <span class="stop"><span class="math">1-p^N</span>．</span>因此</p>
<div class="math display">\P_i(\tau&gt;(k+1)N)\le(1-p^N)\P_i(\tau&gt;kN)\le(1-p^N)^{k+1},</div>
<p>最后一个不等式是从 <span class="math">\P_i(\tau&gt;0)=1</span> 开始逐次代入得到的．</p>
<p>由 <span class="math">\tau=\sum_{j\ge0}\ind{\{\tau&gt;j\}}</span> 和单调收敛定理，可将期望写成尾概率之和．当 <span class="math">kN\le j&lt;(k+1)N</span> 时，<span class="math">\P_i(\tau&gt;j)\le\P_i(\tau&gt;kN)</span>，故</p>
<div class="math display">\E_i\tau=\sum_{j\ge0}\P_i(\tau&gt;j) \le N\sum_{k\ge0}(1-p^N)^k=\frac{N}{p^N}&lt;\infty .</div>
<div class="folio" id="page-110" data-folio="110"><a href="#page-110">第 110 页</a></div>
<h3 id="section-q-97-10">非对称情形的吸收概率与平均步数</h3>
<p>设 <span class="stop"><span class="math">r=q/p</span>，</span>记 <span class="math">h_i=\P_i(X_\tau=N)</span>．在有界停时 <span class="math">\tau_n=\tau\wedge n</span> 对指数鞅和扣除平均增量的位置鞅分别应用可选停止定理，得到</p>
<div class="math display" data-narrow="\begin{gathered}\E_i r^{X_{\tau_n}}=r^i,\\[4pt] \E_i X_{\tau_n}-(p-q)\E_i\tau_n=i .\end{gathered}">\E_i r^{X_{\tau_n}}=r^i,\qquad \E_i X_{\tau_n}-(p-q)\E_i\tau_n=i .</div>
<p>已知 <span class="math">\E_i\tau&lt;\infty</span>，所以 <span class="math">\tau</span> 几乎处处有限．在这样的路径上，从 <span class="math">n=\tau</span> 起，两个停止值都固定下来．由 <span class="math">0\le X_{\tau_n}\le N</span> 和 <span class="math">\tau_n\le\tau</span>，有</p>
<div class="math display" data-narrow="\begin{gathered}0&lt;r^{X_{\tau_n}}\le\max(1,r^N),\\[4pt] |X_{\tau_n}-(p-q)\tau_n|\le N+|p-q|\tau.\end{gathered}">0&lt;r^{X_{\tau_n}}\le\max(1,r^N),\qquad |X_{\tau_n}-(p-q)\tau_n|\le N+|p-q|\tau.</div>
<p>右端均可积，故可用支配收敛定理取极限．在左端点和右端点，指数函数分别取 <span class="math">1</span> 和 <span class="stop"><span class="math">r^N</span>，</span>位置分别为 <span class="math">0</span> 和 <span class="stop"><span class="math">N</span>，</span>于是</p>
<div class="math display" data-narrow="\begin{gathered}(1-h_i)+r^Nh_i=r^i,\\[4pt] Nh_i-(p-q)\E_i\tau=i .\end{gathered}">(1-h_i)+r^Nh_i=r^i,\qquad Nh_i-(p-q)\E_i\tau=i .</div>
<p>由第一式得 <span class="math">(1-r^N)h_i=1-r^i</span>．因 <span class="math">r\ne1</span> 且 <span class="stop"><span class="math">p\ne q</span>，</span>两式可依次解出</p>
<div class="named mainformula"><span class="ename">非对称情形</span><div class="math display" data-narrow="\begin{gathered}h_i=\frac{1-r^i}{1-r^N},\\[4pt] \E_i\tau=\frac{Nh_i-i}{p-q}.\end{gathered}">h_i=\frac{1-r^i}{1-r^N},\qquad \E_i\tau=\frac{Nh_i-i}{p-q}.</div><span class="number">(113)</span></div>
<figure><button type="button" class="drawing" aria-label="放大鞅与停时插图"><img width="1047" height="342" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/q-4.svg" data-day="fig/q-4.svg" data-night="fig/q-4-night.svg" alt="鞅与停时插图"></button><figcaption><b>图 54</b> 两端为 <span class="math">0</span> 和 <span class="stop"><span class="math">6</span>．</span>蓝色实点对应 <span class="stop"><span class="math">p=1/2</span>，</span>红色空心圆对应 <span class="stop"><span class="math">p=2/3</span>．</span>从 <span class="math">1</span> 出发，蓝点的平均步数为 <span class="math">1\cdot(6-1)=5</span>．对红点，<span class="math">h_1=(1-1/2)/(1-1/64)=32/63</span>，故平均步数为 <span class="math">3(6h_1-1)=43/7</span>．</figcaption></figure>
<p>改从 <span class="math">2</span> 出发，仍取 <span class="stop"><span class="math">N=6,p=2/3</span>，</span>则 <span class="stop"><span class="math">q=1/3</span>，</span><span class="stop"><span class="math">r=1/2</span>，</span><span class="stop"><span class="math">p-q=1/3</span>．</span>代入得</p>
<div class="math display">h_2=\frac{1-1/4}{1-1/64}=\frac{16}{21},\qquad \E_2\tau=3\left(6\cdot\frac{16}{21}-2\right)=\frac{54}{7}.</div>
<p>从 <span class="math">1</span> 出发，平均步数从 <span class="math">5</span> 增至 <span class="stop"><span class="math">43/7</span>．</span>从 <span class="math">2</span> 出发，右端吸收概率从 <span class="math">1/3</span> 增至 <span class="stop"><span class="math">16/21</span>，</span>平均步数却从 <span class="math">8</span> 减至 <span class="stop"><span class="math">54/7</span>．</span></p>
<div class="folio" id="page-111" data-folio="111"><a href="#page-111">第 111 页</a></div>
<h3 id="section-q-97-11">单侧首达时间与取极限的条件</h3>
<p>两端吸收时，停止位置始终有界．去掉右端点后，从 <span class="math">1</span> 出发作简单对称随机游走，记首次到达 <span class="math">0</span> 的时刻为 <span class="stop"><span class="math">H</span>．</span>若在整数 <span class="math">b\ge2</span> 处另设吸收端点，记到达任一端点的时刻为 <span class="stop"><span class="math">\sigma_b</span>，</span>则</p>
<div class="math display" data-narrow="\begin{gathered}\P_1(X_{\sigma_b}=0)=1-\frac1b,\\[4pt] \E_1\sigma_b=b-1.\end{gathered}">\P_1(X_{\sigma_b}=0)=1-\frac1b,\qquad \E_1\sigma_b=b-1.</div>
<p>先到达 <span class="math">0</span> 时 <span class="math">H</span> 有限，故 <span class="math">\P_1(H&lt;\infty)\ge1-1/b</span>．由 <span class="math">\sigma_b\le H</span> 得 <span class="stop"><span class="math">\E_1H\ge b-1</span>．</span>令 <span class="math">b</span> 趋于无穷得</p>
<div class="named mainformula"><span class="ename">单侧吸收</span><div class="math display">\P_1(H&lt;\infty)=1,\qquad \E_1H=\infty.</div><span class="number">(114)</span></div>
<figure><button type="button" class="drawing" aria-label="放大鞅与停时插图"><img width="1032" height="249" style="max-width:99.7%" loading="lazy" decoding="async" src="fig/q-5.svg" data-day="fig/q-5.svg" data-night="fig/q-5-night.svg" alt="鞅与停时插图"></button><figcaption><b>图 55</b> 宽度为先到达 <span class="math">b</span> 的概率 <span class="stop"><span class="math">1/b</span>，</span>高度为 <span class="stop"><span class="math">b</span>，</span>矩形面积恒为 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<p>若 <span class="math">H</span> 有限，取 <span class="math">b&gt;\max_{0\le k\le H}X_k</span>，就有 <span class="stop"><span class="math">\sigma_b=H</span>．</span>故 <span class="math">X_{\sigma_b}</span> 几乎处处收敛到 <span class="stop"><span class="math">X_H=0</span>，</span>而每个 <span class="math">b</span> 都有 <span class="math">\E_1 X_{\sigma_b}=b\cdot(1/b)=1</span>．</p>
<p>按时间截断，<span class="math">H\wedge n</span> 是有界停时，故 <span class="math">\E_1X_{H\wedge n}=1</span>．当 <span class="math">n\ge H</span> 时，<span class="math">X_{H\wedge n}=0</span>．若这些非负变量有共同的可积上界，支配收敛定理将给出 <span class="stop"><span class="math">1=\E_1X_H=0</span>，</span>产生矛盾．可见停时几乎处处有限不足以保证期望不变．</p>
<h3 class="tasks" id="tasks-q">习题<a href="#page-186">查看解答</a></h3>
<div class="question" id="task-q-1"><a href="#answer-q-1" aria-label="第 1 题解答">1</a><div>从 <span class="math">0</span> 出发作简单对称随机游走．若第二步向右，令 <span class="stop"><span class="math">L=2</span>，</span>否则令 <span class="stop"><span class="math">L=1</span>．</span>判断 <span class="math">L</span> 是否为自然滤过的停时，并计算 <span class="stop"><span class="math">\E X_L</span>．</span></div></div>
<div class="question" id="task-q-2"><a href="#answer-q-2" aria-label="第 2 题解答">2</a><div>设鞅 <span class="math">(M_n)</span> 满足 <span class="math">|M_{n+1}-M_n|\le C</span>，其中 <span class="math">C</span> 为常数．若同一滤过下的停时 <span class="math">\tau</span> 满足 <span class="math">\E\tau&lt;\infty</span>，证明 <span class="math">\E M_\tau=\E M_0</span>．</div></div>
<div class="question" id="task-q-3"><a href="#answer-q-3" aria-label="第 3 题解答">3</a><div>设简单对称随机游走从 <span class="math">2</span> 出发，<span class="math">\tau</span> 为首次到达 <span class="math">0</span> 或 <span class="math">6</span> 的时刻．证明 <span class="math">X_n^3-3nX_n</span> 是鞅，并求 <span class="math">\E_2[\tau\mid X_\tau=6]</span>．</div></div>
</div><div class="turn">
<a class="prev" href="#page-83">首达时间与平稳分布</a>
<a class="next" href="#page-112">连续时间马尔可夫链</a>
</div></section>
<section id="chapter-112" data-title="连续时间马尔可夫链" class="chapter lecture" style="--day:#126A5B;--night:#77DEBA">
<div id="page-112" class="banner" data-folio="112" style="background-image:url(banners/m.webp)"><p>随机过程篇　·　112 至 118 页</p><h2>连续时间马尔可夫链</h2></div>
<div class="bodytext">
<p>从 <span class="math">0</span> 出发交替跳跃，跳后的状态依次为 <span class="math">1,0,1,0,\ldots</span>．上一讲用步数计时．若每步用时不同，要确定时刻 <span class="math">t</span> 的状态 <span class="stop"><span class="math">X_t</span>，</span>还须知道跳跃发生的时刻．</p>
<figure><button type="button" class="drawing" aria-label="放大连续时间马尔可夫链插图"><img width="1068" height="315" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/m-1.svg" data-day="fig/m-1.svg" data-night="fig/m-1-night.svg" alt="连续时间马尔可夫链插图"></button><figcaption><b>图 56</b> 实心点表示跳跃时刻的新状态，空心点表示跳跃前的状态．</figcaption></figure>
<p>从进入一个状态到下一次离开所经历的时间称为<strong>停留时间</strong>．图中前两次跳跃发生在 <span class="math">0.4</span> 和 <span class="stop"><span class="math">1.6</span>，</span>故在 <span class="math">[0.4,1.6)</span> 内系统处于 <span class="stop"><span class="math">1</span>，</span>停留了 <span class="math">1.6-0.4=1.2</span> 个时间单位．</p>
<p>在 <span class="math">[0,3)</span> 内，两个状态各出现两次，停留时间合计却分别为 <span class="math">0.4+0.3=0.7</span> 和 <span class="stop"><span class="math">1.2+1.1=2.3</span>．</span></p>
<h3 id="section-m-105-1">指数分布与剩余停留时间</h3>
<p>图中到 <span class="math">t=1</span> 时，系统已在 <span class="math">1</span> 停留了 <span class="math">0.6</span> 个时间单位．若只凭当前状态就能预测未来，剩余停留时间的分布应与已停留的时长无关．设各次停留时间独立，在状态 <span class="math">i</span> 的停留时间 <span class="math">T</span> 服从指数分布 <span class="math">\operatorname{Exp}(q_i)</span>，参数 <span class="stop"><span class="math">q_i&gt;0</span>．</span>由尾概率积分公式，</p>
<div class="named lineeq"><span class="ename">停留时间</span><div class="math display" data-narrow="\begin{gathered}\P(T&gt;t)=e^{-q_it},\\[4pt] \E T=\int_0^\infty e^{-q_it}\,dt=\frac1{q_i}.\end{gathered}">\P(T&gt;t)=e^{-q_it},\qquad \E T=\int_0^\infty e^{-q_it}\,dt=\frac1{q_i}.</div><span class="number">(115)</span></div>
<p>取 <span class="stop"><span class="math">q_0=2</span>，</span><span class="stop"><span class="math">q_1=1</span>，</span>则在状态 <span class="math">0</span> 和 <span class="math">1</span> 的平均停留时间分别为 <span class="math">1/2</span> 和 <span class="stop"><span class="math">1</span>．</span></p>
<p>若已停留 <span class="math">s</span> 个时间单位，即 <span class="stop"><span class="math">T&gt;s</span>，</span>再停留超过 <span class="math">t</span> 个时间单位的条件是 <span class="stop"><span class="math">T&gt;s+t</span>．</span>后者蕴含前者，故</p>
<div class="named mainformula"><span class="ename">无记忆性</span><div class="math display">\P(T&gt;s+t\mid T&gt;s)=\frac{e^{-q_i(s+t)}}{e^{-q_i s}}=e^{-q_i t}.</div><span class="number">(116)</span></div>
<p>因此即使已在 <span class="math">1</span> 停留了 <span class="math">0.6</span> 个时间单位，再等超过 <span class="math">t</span> 的概率仍为 <span class="stop"><span class="math">e^{-t}</span>．</span>此后各次停留独立于过去，故未来状态的条件分布只由当前状态决定．</p>
<div class="folio" id="page-113" data-folio="113"><a href="#page-113">第 113 页</a></div>
<h3 id="section-m-105-2">连续时间的转移概率</h3>
<p>从 <span class="math">0</span> 出发，时刻 <span class="math">t</span> 处于 <span class="math">1</span> 等价于在 <span class="math">(0,t]</span> 内跳了奇数次．若逐次列举，就要计入一次、三次、五次等无穷多种情形．</p>
<p>设状态空间 <span class="math">S</span> 有限．若给定截至时刻 <span class="math">s</span> 的历史后，<span class="math">X_{s+t}=j</span> 的条件概率只依赖当前状态 <span class="stop"><span class="math">X_s=i</span>、</span>终点 <span class="math">j</span> 和间隔 <span class="stop"><span class="math">t</span>，</span>称 <span class="math">(X_t)_{t\ge0}</span> 为<strong>时间齐次的连续时间马尔可夫链</strong>．记从 <span class="math">i</span> 出发经过 <span class="math">t</span> 处于 <span class="math">j</span> 的概率为 <span class="stop"><span class="math">P_{ij}(t)</span>，</span>则 <span class="stop"><span class="math">P(0)=I</span>，</span><span class="math">P(t)</span> 每一行都是概率分布．上例中 <span class="math">P_{00}(t)</span> 包括从未离开和离开后又返回的概率．</p>
<h3 id="section-m-105-3">跳跃时刻的状态与速率矩阵</h3>
<p>若从 <span class="math">i</span> 出发可能跳到不同状态，计算 <span class="math">P_{ij}(t)</span> 还要计入各次跳跃的去向．设每次进入 <span class="math">i</span> 后停留时间服从 <span class="math">\operatorname{Exp}(q_i)</span>，离开时以概率 <span class="math">R_{ij}</span> 跳到 <span class="stop"><span class="math">j\ne i</span>．</span>给定 <span class="stop"><span class="math">i</span>，</span>停留时间与去向独立，二者的联合分布与此前的历史无关．</p>
<p>记初始状态为 <span class="stop"><span class="math">J_0</span>，</span>第 <span class="math">k</span> 次跳跃后的状态为 <span class="stop"><span class="math">J_k</span>．</span>给定 <span class="math">J_k=i</span> 后，下一状态的分布是 <span class="math">R</span> 的第 <span class="math">i</span> 行．这个离散时间马尔可夫链称为<strong>嵌入链</strong>．在 <span class="math">q_i&gt;0</span> 时，每次跳跃都离开原状态，故 <span class="stop"><span class="math">R_{ii}=0</span>，</span><span class="math">\sum_{j\ne i}R_{ij}=1</span>．</p>
<p>比较两个状态在短时间内跳到同一终点的概率，还要考虑各自的离开速率．由独立性，从 <span class="math">i</span> 出发，首次跳跃在时间 <span class="math">h</span> 内发生且去向为 <span class="math">j\ne i</span> 的概率为</p>
<div class="math display">(1-e^{-q_i h})R_{ij}.</div>
<p>除以 <span class="math">h</span> 再令 <span class="math">h</span> 从右侧趋于零，由指数函数在零点的导数，得到 <span class="stop"><span class="math">q_iR_{ij}</span>．</span>将这些速率排成矩阵，对角元取总离开速率的负值，得到</p>
<div class="named mainformula"><span class="ename">速率矩阵</span><div class="math display" data-narrow="\begin{gathered}Q_{ij}=q_iR_{ij}\quad(j\ne i),\\[4pt] Q_{ii}=-q_i.\end{gathered}">Q_{ij}=q_iR_{ij}\quad(j\ne i),\qquad Q_{ii}=-q_i.</div><span class="number">(117)</span></div>
<p>每行元素之和为 <span class="math">-q_i+q_i\sum_{j\ne i}R_{ij}=0</span>．若 <span class="stop"><span class="math">q_i=0</span>，</span>则进入 <span class="math">i</span> 后永远停在该处，称 <span class="math">i</span> 为吸收状态．此时 <span class="math">Q</span> 的第 <span class="math">i</span> 行全为零，约定嵌入链以后都停在 <span class="stop"><span class="math">i</span>，</span>即 <span class="stop"><span class="math">R_{ii}=1</span>．</span></p>
<p>在交替跳跃的两状态链中，从 <span class="math">0</span> 离开一定到 <span class="stop"><span class="math">1</span>，</span>反之亦然．故</p>
<div class="named lineeq"><span class="ename">两个矩阵</span><div class="math display" data-narrow="\begin{gathered}R=\begin{pmatrix}0&amp;1\\1&amp;0\end{pmatrix},\\[4pt] Q=\begin{pmatrix}-2&amp;2\\1&amp;-1\end{pmatrix}.\end{gathered}">R=\begin{pmatrix}0&amp;1\\1&amp;0\end{pmatrix},\qquad Q=\begin{pmatrix}-2&amp;2\\1&amp;-1\end{pmatrix}.</div><span class="number">(118)</span></div>
<p>这里 <span class="math">Q_{01}=2</span> 是速率，量纲为时间的倒数．给定离开 <span class="stop"><span class="math">0</span>，</span>跳到 <span class="math">1</span> 的概率是 <span class="stop"><span class="math">Q_{01}/q_0=1</span>．</span>若两个速率都改为 <span class="stop"><span class="math">2</span>，</span>矩阵 <span class="math">R</span> 不变，各次停留时间就同分布了．</p>
<div class="folio" id="page-114" data-folio="114"><a href="#page-114">第 114 页</a></div>
<h3 id="section-m-105-4">独立指数等待时间与泊松计数</h3>
<p>若各状态的离开速率相同，跳跃次数的分布便与所经过的状态无关．设各次等待时间 <span class="math">T_1,T_2,\ldots</span> 相互独立，均服从 <span class="math">\operatorname{Exp}(\lambda)</span>，其中 <span class="stop"><span class="math">\lambda&gt;0</span>．</span>令 <span class="stop"><span class="math">S_0=0</span>，</span>第 <span class="math">k</span> 次事件发生在 <span class="math">S_k=T_1+\cdots+T_k</span>．记 <span class="math">(0,t]</span> 内发生的事件数为 <span class="stop"><span class="math">N(t)</span>，</span>则</p>
<div class="named lineeq"><span class="ename">计数与时刻</span><div class="math display">\{N(t)=k\}=\{S_k\le t&lt;S_{k+1}\}.</div><span class="number">(119)</span></div>
<p>各 <span class="math">T_k</span> 独立同分布，均值 <span class="math">1/\lambda</span> 有限．由强大数定律，<span class="math">S_k/k</span> 几乎必然趋于 <span class="math">1/\lambda&gt;0</span>，故 <span class="math">S_k</span> 几乎必然趋于无穷．因此在任意有限时段内，事件次数几乎必然有限．这个计数过程称为速率为 <span class="math">\lambda</span> 的<strong>泊松过程</strong>．</p>
<figure><button type="button" class="drawing" aria-label="放大连续时间马尔可夫链插图"><img width="834" height="306" style="max-width:80.6%" loading="lazy" decoding="async" src="fig/m-2.svg" data-day="fig/m-2.svg" data-night="fig/m-2-night.svg" alt="连续时间马尔可夫链插图"></button><figcaption><b>图 57</b> 在 <span class="math">S_2</span> 处计数增至 <span class="stop"><span class="math">2</span>，</span>在 <span class="math">S_3</span> 处增至 <span class="stop"><span class="math">3</span>．</span>黄色区间的长度是等待第三次事件所用的时间 <span class="stop"><span class="math">T_3</span>．</span></figcaption></figure>
<p>记 <span class="math">u_k(t)=\P(N(t)=k)</span>．由 <span class="math">T_1&gt;t</span> 得 <span class="math">u_0(t)=e^{-\lambda t}</span>．给定首次事件发生在 <span class="stop"><span class="math">s\le t</span>，</span>余下等待时间与 <span class="math">T_1</span> 独立，且与原序列同分布．要使总次数为 <span class="stop"><span class="math">k</span>，</span>在余下的 <span class="math">t-s</span> 内还需发生 <span class="math">k-1</span> 次．对 <span class="math">1-e^{-\lambda s}</span> 求导得首次等待时间的密度 <span class="math">\lambda e^{-\lambda s}</span>，按此密度积分得</p>
<div class="named lineeq"><span class="ename">按首次事件分解</span><div class="math display" data-narrow="\begin{gathered}u_k(t)=\int_0^t\lambda e^{-\lambda s}u_{k-1}(t-s)\,ds,\\[4pt] k\ge1.\end{gathered}">u_k(t)=\int_0^t\lambda e^{-\lambda s}u_{k-1}(t-s)\,ds,\qquad k\ge1.</div><span class="number">(120)</span></div>
<p>取 <span class="stop"><span class="math">k=1</span>，</span>两个指数因子的乘积为 <span class="math">e^{-\lambda s}e^{-\lambda(t-s)}=e^{-\lambda t}</span>，与 <span class="math">s</span> 无关．再将 <span class="math">u_1</span> 代回递推式，得到</p>
<div class="math display">\begin{aligned} u_1(t)&amp;=\lambda e^{-\lambda t}\int_0^t ds=\lambda t e^{-\lambda t},\\ u_2(t)&amp;=\lambda^2e^{-\lambda t}\int_0^t(t-s)\,ds =\tfrac12(\lambda t)^2e^{-\lambda t}. \end{aligned}</div>
<p>因子 <span class="math">1/2</span> 来自对剩余时间 <span class="math">t-s</span> 的积分．同一积分还给出更高次幂的系数．</p>
<div class="folio" id="page-115" data-folio="115"><a href="#page-115">第 115 页</a></div>
<h3 id="section-m-105-5">泊松分布与独立增量</h3>
<p>由 <span class="math">u_0,u_1,u_2</span> 可见，每次积分都多出一个 <span class="math">t</span> 的因子．设 <span class="math">u_{k-1}(v)=e^{-\lambda v}(\lambda v)^{k-1}/(k-1)!</span>．取 <span class="stop"><span class="math">v=t-s</span>，</span>代入递推式，得</p>
<div class="math display">\begin{aligned} u_k(t)&amp;=\int_0^t\lambda e^{-\lambda s}e^{-\lambda(t-s)} \frac{\lambda^{k-1}(t-s)^{k-1}}{(k-1)!}\,ds\\ &amp;=e^{-\lambda t}\frac{\lambda^k}{(k-1)!} \int_0^t(t-s)^{k-1}\,ds . \end{aligned}</div>
<p>积分等于 <span class="math">\int_0^t v^{k-1}dv=t^k/k</span>．分母中的 <span class="math">k</span> 与 <span class="math">(k-1)!</span> 相乘得到 <span class="stop"><span class="math">k!</span>．</span>由 <span class="math">u_0(t)=e^{-\lambda t}</span> 出发，归纳可得</p>
<div class="named mainformula"><span class="ename">泊松分布</span><div class="math display" data-narrow="\begin{gathered}\P(N(t)=k)=e^{-\lambda t}\frac{(\lambda t)^k}{k!},\\[4pt] k=0,1,\ldots\end{gathered}">\P(N(t)=k)=e^{-\lambda t}\frac{(\lambda t)^k}{k!},\qquad k=0,1,\ldots</div><span class="number">(121)</span></div>
<p>当 <span class="math">k\ge1</span> 时，<span class="math">k/k!=1/(k-1)!</span>，故 <span class="math">ku_k(t)=\lambda t\,u_{k-1}(t)</span>．对 <span class="math">k</span> 求和，将指标改为 <span class="stop"><span class="math">j=k-1</span>，</span>得</p>
<div class="named lineeq"><span class="ename">平均次数</span><div class="math display">\E N(t)=\sum_{k=1}^\infty ku_k(t) =\lambda t\sum_{j=0}^\infty u_j(t)=\lambda t.</div><span class="number">(122)</span></div>
<p>若交替链两种速率均为 <span class="stop"><span class="math">\lambda</span>，</span>则 <span class="math">P_{01}(t)=u_1(t)+u_3(t)+\cdots</span>．将 <span class="math">e^{\lambda t}</span> 和 <span class="math">e^{-\lambda t}</span> 的级数相减，恰好留下奇数次项的两倍，故 <span class="math">P_{01}(t)=e^{-\lambda t}(e^{\lambda t}-e^{-\lambda t})/2</span>．取 <span class="math">\lambda=2,t=1/2</span>，平均跳一次，恰跳一次和不跳的概率都是 <span class="stop"><span class="math">e^{-1}</span>．</span></p>
<h3 id="section-m-105-6">从任意固定时刻重新计数</h3>
<p>若从固定时刻 <span class="math">s</span> 起重新计数，<span class="math">s</span> 可能落在一次等待中间．设截至 <span class="math">s</span> 已发生 <span class="math">k</span> 次事件，已知前 <span class="math">k</span> 次等待时间和 <span class="math">T_{k+1}&gt;s-S_k</span>，其中 <span class="math">k=0</span> 时取 <span class="stop"><span class="math">S_0=0</span>．</span></p>
<p>由独立性，给定这段历史后，对 <span class="math">T_{k+1}</span> 的限制只有它超过已等待的时长 <span class="stop"><span class="math">a=s-S_k</span>．</span>再等超过 <span class="math">v</span> 的概率为</p>
<div class="math display">\P(T_{k+1}&gt;a+v\mid T_{k+1}&gt;a)=e^{-\lambda v}.</div>
<p>此式与 <span class="math">k,a</span> 无关．后续等待仍相互独立，也独立于这次剩余的等待时间．因此给定截至 <span class="math">s</span> 的历史，<span class="math">(s,s+t]</span> 内的计数仍服从参数为 <span class="math">\lambda t</span> 的泊松分布．</p>
<p>这一条件分布只依赖区间长度，故 <span class="math">N(s+t)-N(s)</span> 与过去独立．按先后次序逐段应用这一结论，便得不相交时段的计数相互独立．</p>
<div class="folio" id="page-116" data-folio="116"><a href="#page-116">第 116 页</a></div>
<h3 id="section-m-105-7">用同一个泊松过程构造各状态的跳跃</h3>
<p>原来的交替链从 <span class="math">0</span> 和 <span class="math">1</span> 离开的速率分别为 <span class="math">2</span> 和 <span class="stop"><span class="math">1</span>．</span>相邻的停留时间分布不同，实际跳跃的计数不是齐次泊松过程，无法直接把泊松分布的奇数项相加．</p>
<p>若允许一次更新后状态不变，就可以让两种状态共用速率为 <span class="math">2</span> 的泊松过程．每次事件发生时更新一次，处于 <span class="math">i</span> 时以概率 <span class="math">d_i</span> 离开．时间 <span class="math">h</span> 内恰有一次更新的概率为 <span class="math">2he^{-2h}=2h+o(h)</span>，至少两次的概率为 <span class="stop"><span class="math">o(h)</span>，</span>故离开的概率为 <span class="stop"><span class="math">2d_i h+o(h)</span>．</span></p>
<p>要使离开速率分别为 <span class="math">2</span> 和 <span class="stop"><span class="math">1</span>，</span>须取 <span class="stop"><span class="math">d_0=1</span>，</span><span class="stop"><span class="math">d_1=1/2</span>．</span>因此从 <span class="math">0</span> 一定跳到 <span class="stop"><span class="math">1</span>，</span>从 <span class="math">1</span> 则以相等的概率跳到 <span class="math">0</span> 或留在 <span class="stop"><span class="math">1</span>．</span>一次更新的转移矩阵为</p>
<div class="named lineeq"><span class="ename">一次更新</span><div class="math display">U=\begin{pmatrix}0&amp;1\\1/2&amp;1/2\end{pmatrix} =I+\tfrac12\begin{pmatrix}-2&amp;2\\1&amp;-1\end{pmatrix}.</div><span class="number">(123)</span></div>
<figure><button type="button" class="drawing" aria-label="放大连续时间马尔可夫链插图"><img width="1008" height="162" style="max-width:97.4%" loading="lazy" decoding="async" src="fig/m-3.svg" data-day="fig/m-3.svg" data-night="fig/m-3-night.svg" alt="连续时间马尔可夫链插图"></button><figcaption><b>图 58</b> 红点标出四次跳跃．在黄点所示的时刻 <span class="math">0.8</span> 和 <span class="stop"><span class="math">2.3</span>，</span>更新前后都处于状态 <span class="stop"><span class="math">1</span>．</span>例如，从 <span class="math">0.4</span> 到 <span class="math">1.6</span> 的停留时间为 <span class="stop"><span class="math">1.2</span>，</span>中途的更新没有中断这次停留．</figcaption></figure>
<p>一般地，取 <span class="math">\lambda&gt;0</span> 且 <span class="math">\lambda\ge\max_i q_i</span>．将每次事件时的转移矩阵取为 <span class="math">U=I+Q/\lambda</span>．于是</p>
<div class="math display" data-narrow="\begin{gathered}U_{ii}=1-\frac{q_i}{\lambda},\\[4pt] U_{ij}=\frac{q_i}{\lambda}R_{ij}\quad(j\ne i).\end{gathered}">U_{ii}=1-\frac{q_i}{\lambda},\qquad U_{ij}=\frac{q_i}{\lambda}R_{ij}\quad(j\ne i).</div>
<p>对角元非负，且 <span class="math">Q</span> 的行和为零，故 <span class="math">U</span> 的各行都是概率分布．设离散链 <span class="math">(Z_k)</span> 按 <span class="math">U</span> 转移，独立于速率为 <span class="math">\lambda</span> 的泊松过程 <span class="stop"><span class="math">N(t)</span>．</span>定义 <span class="stop"><span class="math">X_t=Z_{N(t)}</span>．</span>这种构造称为<strong>匀化法</strong>．</p>
<p>匹配了短时间内的离开速率，还须核对整段停留时间的分布．从 <span class="math">i</span> 出发，记首次离开时间为 <span class="stop"><span class="math">T</span>．</span>给定 <span class="stop"><span class="math">N(t)=k</span>，</span>要使 <span class="stop"><span class="math">T&gt;t</span>，</span>每次更新都须留在 <span class="stop"><span class="math">i</span>，</span>概率为 <span class="stop"><span class="math">U_{ii}^k</span>．</span>按 <span class="math">k</span> 求和，得</p>
<div class="math display">\begin{aligned} \P_i(T&gt;t) &amp;=e^{-\lambda t}\sum_{k=0}^\infty\frac{(\lambda t U_{ii})^k}{k!}\\ &amp;=e^{-\lambda t}e^{\lambda t U_{ii}} =e^{-\lambda t(1-U_{ii})}=e^{-q_it}. \end{aligned}</div>
<p>这里 <span class="math">\P_i</span> 表示从状态 <span class="math">i</span> 出发时的概率．若 <span class="stop"><span class="math">q_i&gt;0</span>，</span>实际停留时间正好服从 <span class="math">\operatorname{Exp}(q_i)</span>．若 <span class="stop"><span class="math">q_i=0</span>，</span>则 <span class="stop"><span class="math">U_{ii}=1</span>，</span>过程永远留在 <span class="stop"><span class="math">i</span>．</span></p>
<div class="folio" id="page-117" data-folio="117"><a href="#page-117">第 117 页</a></div>
<h3 id="section-m-105-8">离开时的去向与任意时刻的分布</h3>
<p>设 <span class="stop"><span class="math">q_i&gt;0</span>．</span>若第 <span class="math">k</span> 次更新才首次离开 <span class="stop"><span class="math">i</span>，</span>则前 <span class="math">k-1</span> 次都留在 <span class="stop"><span class="math">i</span>．</span>给定首次离开发生在第 <span class="math">k</span> 次更新，跳到 <span class="math">j\ne i</span> 的条件概率为</p>
<div class="math display">\frac{U_{ii}^{k-1}U_{ij}}{U_{ii}^{k-1}(1-U_{ii})} =\frac{U_{ij}}{1-U_{ii}} =\frac{q_iR_{ij}/\lambda}{q_i/\lambda}=R_{ij}.</div>
<p>这里要求分母为正．结果与 <span class="math">k</span> 无关，更新时刻又独立于离散链，故去向与停留时间独立．实际跳跃后可从新状态重复此构造．跳跃次数不超过泊松事件次数，所以有限时间内几乎必然只跳有限次，称为<strong>不爆炸</strong>．</p>
<p>计算 <span class="math">P_{01}(t)</span> 时，可以按更新次数分组，组内允许多次改变状态．一般地，由独立性，<span class="math">\P_i(X_t=j\mid N(t)=k)=(U^k)_{ij}</span>．按泊松概率加权得</p>
<div class="named mainformula"><span class="ename">匀化公式</span><div class="math display" data-narrow="\begin{gathered}P(t)=\sum_{k=0}^{\infty}e^{-\lambda t}\frac{(\lambda t)^k}{k!}U^k,\\[4pt] U^0=I.\end{gathered}">P(t)=\sum_{k=0}^{\infty}e^{-\lambda t}\frac{(\lambda t)^k}{k!}U^k,\qquad U^0=I.</div><span class="number">(124)</span></div>
<h3 id="section-m-105-9">短时展开与生成元</h3>
<p>从 <span class="math">0</span> 出发，首次跳到 <span class="math">1</span> 的速率为 <span class="stop"><span class="math">2</span>．</span>要说明到时刻 <span class="math">h</span> 处于 <span class="math">1</span> 的概率也以这个速率增加，只须估计多次更新的贡献．记 <span class="math">O(h^2)</span> 表示绝对值不超过常数乘以 <span class="math">h^2</span> 的余项．当 <span class="math">h</span> 从右侧趋于零时，</p>
<div class="math display">\begin{aligned} \P(N(h)=0)&amp;=e^{-\lambda h}=1-\lambda h+O(h^2),\\ \P(N(h)=1)&amp;=\lambda h e^{-\lambda h}=\lambda h+O(h^2),\\ \P(N(h)\ge2)&amp;=1-e^{-\lambda h}(1+\lambda h)=O(h^2). \end{aligned}</div>
<p>最后一行中常数项和一次项都相消．每个 <span class="math">(U^k)_{ij}</span> 都在 <span class="math">[0,1]</span> 内，故对每个矩阵元，匀化公式中 <span class="math">k\ge2</span> 各项的和至多为 <span class="stop"><span class="math">\P(N(h)\ge2)</span>．</span>保留前两项，得</p>
<div class="math display">P(h)=(1-\lambda h)I+\lambda hU+O(h^2) =I+hQ+O(h^2).</div>
<p>减去 <span class="math">I</span> 后除以 <span class="stop"><span class="math">h</span>，</span>余项趋于零．这个右导数称为链的生成元．</p>
<div class="named lineeq"><span class="ename">生成元</span><div class="math display">Q=\lim_{h\downarrow0}\frac{P(h)-I}{h}.</div><span class="number">(125)</span></div>
<p>例如，<span class="math">P_{01}(h)=2h+o(h)</span>，<span class="math">P_{10}(h)=h+o(h)</span>．这里 <span class="math">o(h)</span> 除以 <span class="math">h</span> 后趋于零，故 <span class="math">O(h^2)</span> 也可写成 <span class="stop"><span class="math">o(h)</span>．</span></p>
<div class="folio" id="page-118" data-folio="118"><a href="#page-118">第 118 页</a></div>
<h3 id="section-m-105-10">连续时间链与嵌入链的平稳分布</h3>
<p>交替链按跳跃次数计，两个状态各占一半．按固定时间间隔观察时，还需考虑停留时间．设概率行向量 <span class="math">\pi</span> 满足 <span class="math">\pi P(t)=\pi</span> 对所有 <span class="math">t</span> 成立，称为连续时间链的平稳分布．由生成元的定义，</p>
<div class="math display">\pi Q=\lim_{h\downarrow0}\frac{\pi P(h)-\pi}{h}=0.</div>
<p>反过来，若 <span class="stop"><span class="math">\pi Q=0</span>，</span>则 <span class="math">\pi U=\pi+\pi Q/\lambda=\pi</span>．反复右乘 <span class="math">U</span> 得 <span class="stop"><span class="math">\pi U^k=\pi</span>．</span>将它代入匀化公式，因泊松概率之和为 <span class="stop"><span class="math">1</span>，</span>得 <span class="stop"><span class="math">\pi P(t)=\pi</span>．</span></p>
<p>若链不可约且各 <span class="stop"><span class="math">q_i&gt;0</span>，</span>记嵌入链的平稳分布为 <span class="stop"><span class="math">\alpha</span>，</span>则 <span class="math">\alpha R=\alpha</span>．取 <span class="math">D=\operatorname{diag}(q_i)</span>，由 <span class="math">Q_{ij}=q_iR_{ij}</span>（<span class="stop"><span class="math">i\ne j</span>）</span>得 <span class="stop"><span class="math">Q=D(R-I)</span>．</span>于是</p>
<div class="math display">\pi Q=0\quad\text{等价于}\quad(\pi D)R=\pi D .</div>
<p>嵌入链有限且不可约，平稳分布唯一．故 <span class="math">\pi D</span> 归一化后就是 <span class="stop"><span class="math">\alpha</span>，</span>即 <span class="math">\pi_i q_i</span> 与 <span class="math">\alpha_i</span> 成正比．除以 <span class="stop"><span class="math">q_i</span>，</span>再令各分量之和为 <span class="stop"><span class="math">1</span>，</span>得</p>
<div class="named mainformula"><span class="ename">按停留时间加权</span><div class="math display">\pi_i=\frac{\alpha_i/q_i}{\sum_j\alpha_j/q_j}.</div><span class="number">(126)</span></div>
<figure><button type="button" class="drawing" aria-label="放大连续时间马尔可夫链插图"><img width="837" height="150" style="max-width:80.9%" loading="lazy" decoding="async" src="fig/m-4.svg" data-day="fig/m-4.svg" data-night="fig/m-4-night.svg" alt="连续时间马尔可夫链插图"></button><figcaption><b>图 59</b> 在 <span class="math">0,1</span> 各停留一次为一个周期．平均停留时间分别为 <span class="math">1/2</span> 和 <span class="stop"><span class="math">1</span>，</span>所以按时间加权时，状态 <span class="math">1</span> 的权重是状态 <span class="math">0</span> 的两倍．</figcaption></figure>
<p>交替链的 <span class="math">\alpha=(1/2,1/2)</span>，故权重为 <span class="stop"><span class="math">(1/4,1/2)</span>，</span>归一化得 <span class="math">\pi=(1/3,2/3)</span>．</p>
<h3 class="tasks" id="tasks-m">习题<a href="#page-188">查看解答</a></h3>
<div class="question" id="task-m-1"><a href="#answer-m-1" aria-label="第 1 题解答">1</a><div>在两状态的例子中，设初始状态为 <span class="stop"><span class="math">0</span>．</span>求 <span class="math">(0,t]</span> 内恰有一次实际跳跃的概率，并计算 <span class="math">t=\ln 2</span> 时的值．</div></div>
<div class="question" id="task-m-2"><a href="#answer-m-2" aria-label="第 2 题解答">2</a><div>设 <span class="math">N</span> 是速率为 <span class="math">\lambda</span> 的泊松过程，<span class="stop"><span class="math">t&gt;0</span>．</span>给定 <span class="stop"><span class="math">N(t)=1</span>，</span>求唯一一次事件的发生时刻在 <span class="math">(0,t]</span> 上的条件分布．</div></div>
<div class="question" id="task-m-3"><a href="#answer-m-3" aria-label="第 3 题解答">3</a><div>将两状态的离开速率分别改为 <span class="stop"><span class="math">a,b&gt;0</span>．</span>求连续时间链的平稳分布，并用强大数定律求前 <span class="math">n</span> 个完整周期中状态 <span class="math">1</span> 的时间比例的极限．</div></div>
</div><div class="turn">
<a class="prev" href="#page-104">鞅与停时</a>
<a class="next" href="#page-119">柯尔莫哥洛夫前向与后向方程</a>
</div></section>
<section id="chapter-119" data-title="柯尔莫哥洛夫前向与后向方程" class="chapter lecture" style="--day:#253DC3;--night:#93B8FF">
<div id="page-119" class="banner" data-folio="119" style="background-image:url(banners/n.webp)"><p>随机过程篇　·　119 至 126 页</p><h2>柯尔莫哥洛夫前向与后向方程</h2></div>
<div class="bodytext">
<p>上一讲的交替链从 <span class="math">0</span> 出发，跳到 <span class="math">1</span> 的速率为 <span class="stop"><span class="math">2</span>，</span>返回 <span class="math">0</span> 的速率为 <span class="stop"><span class="math">1</span>．</span>要计算时刻 <span class="math">t</span> 处于 <span class="math">1</span> 的概率 <span class="stop"><span class="math">p_1(t)</span>，</span>可以把所有奇数次跳跃的概率相加．两种速率不同，无法直接把泊松概率的奇数项相加．记首次到达 <span class="math">1</span> 的时刻为 <span class="stop"><span class="math">\tau</span>，</span>由首次停留时间的分布得</p>
<div class="math display">\P(\tau\le t)=1-\P(\tau&gt;t)=1-e^{-2t}.</div>
<p>取 <span class="stop"><span class="math">T=\ln 2</span>，</span>到过 <span class="math">1</span> 的概率为 <span class="stop"><span class="math">3/4</span>．</span>其中一部分路径在 <span class="math">T</span> 时已回到 <span class="stop"><span class="math">0</span>．</span></p>
<p>从时刻 <span class="math">t</span> 到 <span class="stop"><span class="math">t+h</span>，</span>只需按 <span class="math">X_t</span> 分成两组，无须追溯此前的跳跃次数．记 <span class="math">p_0(t)=1-p_1(t)</span>．由生成元的短时展开，<span class="math">P_{01}(h)=2h+o(h)</span>，<span class="math">P_{10}(h)=h+o(h)</span>，故 <span class="math">P_{11}(h)=1-h+o(h)</span>．按两组的概率加权，</p>
<div class="math display">\begin{aligned} p_1(t+h)&amp;=p_0(t)P_{01}(h)+p_1(t)P_{11}(h)\\ &amp;=2h\,p_0(t)+(1-h)p_1(t)+o(h). \end{aligned}</div>
<p>减去 <span class="stop"><span class="math">p_1(t)</span>，</span>再除以 <span class="stop"><span class="math">h</span>，</span>得 <span class="math">2p_0(t)-p_1(t)+o(h)/h</span>．令 <span class="math">h</span> 从右侧趋于零，最后一项消失．左右导数相等的证明见下页．代入 <span class="math">p_0(t)=1-p_1(t)</span>，得</p>
<div class="named mainformula"><span class="ename">前向方程</span><div class="math display" data-narrow="\begin{gathered}p_1&#x27;(t)=\textcolor{teal}{2p_0(t)}-\textcolor{rust}{p_1(t)} =2-3p_1(t),\\[4pt] p_1(0)=0.\end{gathered}">p_1'(t)=\textcolor{teal}{2p_0(t)}-\textcolor{rust}{p_1(t)} =2-3p_1(t),\qquad p_1(0)=0.</div><span class="number">(127)</span></div>
<p>平稳时流入与流出相等，解 <span class="math">2-3p_1=0</span> 得 <span class="stop"><span class="math">p_1=2/3</span>．</span>考察与平稳概率的差 <span class="stop"><span class="math">v=p_1-2/3</span>，</span>则 <span class="stop"><span class="math">v'=-3v</span>．</span>由 <span class="math">(e^{3t}v)'=e^{3t}(3v+v')=0</span> 得 <span class="math">e^{3t}v(t)=v(0)=-2/3</span>．所以</p>
<div class="named lineeq"><span class="ename">状态概率</span><div class="math display" data-narrow="\begin{gathered}p_1(t)=\tfrac23(1-e^{-3t}),\\[4pt] p_1(\ln 2)=\tfrac23(1-\tfrac18)=\tfrac7{12}.\end{gathered}">p_1(t)=\tfrac23(1-e^{-3t}),\qquad p_1(\ln 2)=\tfrac23(1-\tfrac18)=\tfrac7{12}.</div><span class="number">(128)</span></div>
<figure><button type="button" class="drawing" aria-label="放大柯尔莫哥洛夫前向与后向方程插图"><img width="924" height="357" style="max-width:89.3%" loading="lazy" decoding="async" src="fig/n-1.svg" data-day="fig/n-1.svg" data-night="fig/n-1-night.svg" alt="柯尔莫哥洛夫前向与后向方程插图"></button><figcaption><b>图 60</b> 绿线是截至 <span class="math">t</span> 到过 <span class="math">1</span> 的概率，蓝线是在 <span class="math">t</span> 时处于 <span class="math">1</span> 的概率．取 <span class="stop"><span class="math">T=\ln2</span>，</span>两者相差 <span class="stop"><span class="math">3/4-7/12=1/6</span>，</span>即曾到过 <span class="stop"><span class="math">1</span>，</span>在 <span class="math">T</span> 时处于 <span class="math">0</span> 的概率．</figcaption></figure>
<div class="folio" id="page-120" data-folio="120"><a href="#page-120">第 120 页</a></div>
<h3 id="section-n-112-1">两个时刻之间的转移矩阵</h3>
<p>上页按中间状态分组时，只用到了马尔可夫性．若速率随时间变化，同样长的两段时间可能有不同的转移概率．设状态空间 <span class="math">S</span> 有限，记 <span class="math">P_{ij}(s,t)</span> 为从时刻 <span class="math">s</span> 的状态 <span class="math">i</span> 出发、在 <span class="math">t</span> 处于 <span class="math">j</span> 的概率．按 <span class="math">X_r=k</span> 分组，给定 <span class="math">k</span> 后从 <span class="math">r</span> 到 <span class="math">t</span> 的转移与起点 <span class="math">i</span> 无关，故</p>
<div class="math display">P_{ij}(s,t)=\sum_{k\in S}P_{ik}(s,r)P_{kj}(r,t).</div>
<p>每项是两段转移概率的乘积．求和就是前一矩阵第 <span class="math">i</span> 行与后一矩阵第 <span class="math">j</span> 列的内积．</p>
<div class="named lineeq"><span class="ename">转移矩阵的乘法</span><div class="math display">P(s,t)=P(s,r)P(r,t),\qquad s\le r\le t.</div><span class="number">(129)</span></div>
<p>其中 <span class="stop"><span class="math">P(s,s)=I</span>．</span>要比较从左、右两侧改变 <span class="math">t</span> 时的差商，设速率矩阵 <span class="math">Q(t)</span> 连续，且在每个有界区间上有一致的短时展开</p>
<div class="math display">P(t,t+h)=I+hQ(t)+E(t,h).</div>
<p>即对任意 <span class="stop"><span class="math">L&gt;0</span>，</span>在 <span class="math">0\le t\le L</span> 上，各项 <span class="math">|E_{ij}(t,h)|/h</span> 的上确界都随 <span class="math">h</span> 从右侧趋于零而趋于零．因此起点改为 <span class="math">t-h</span> 时仍能使用这一估计．</p>
<h3 id="section-n-112-2">固定起点的前向方程</h3>
<p>保持 <span class="math">s</span> 不变，在 <span class="math">t</span> 之后增加长度为 <span class="math">h</span> 的一段．由矩阵乘法，</p>
<div class="math display" data-narrow="\begin{aligned} &amp;P(s,t+h)-P(s,t)\\ &amp;=P(s,t)P(t,t+h)-P(s,t)I\\ &amp;=P(s,t)\bigl[hQ(t)+E(t,h)\bigr]. \end{aligned}">\begin{aligned} P(s,t+h)-P(s,t)&amp;=P(s,t)P(t,t+h)-P(s,t)I\\ &amp;=P(s,t)\bigl[hQ(t)+E(t,h)\bigr]. \end{aligned}</div>
<p>右端趋于零，故 <span class="math">P(s,t+h)</span> 趋于 <span class="stop"><span class="math">P(s,t)</span>．</span>两边除以 <span class="stop"><span class="math">h</span>，</span>得</p>
<div class="math display">\frac{P(s,t+h)-P(s,t)}h=P(s,t)Q(t)+P(s,t)\frac{E(t,h)}h .</div>
<p>因 <span class="math">E(t,h)/h</span> 趋于零，终点时刻的右导数为 <span class="stop"><span class="math">P(s,t)Q(t)</span>．</span></p>
<p>在 <span class="math">t&gt;s</span> 时，左侧的差同样可分解为</p>
<div class="math display">P(s,t)-P(s,t-h)=P(s,t-h)[P(t-h,t)-I].</div>
<p>第一个因子的各项都在 <span class="math">[0,1]</span> 内，第二个因子趋于零，故 <span class="math">P(s,t-h)</span> 趋于 <span class="stop"><span class="math">P(s,t)</span>．</span>再除以 <span class="stop"><span class="math">h</span>，</span>由短时展开和 <span class="math">Q(t-h)</span> 趋于 <span class="stop"><span class="math">Q(t)</span>，</span>所得左导数也等于 <span class="stop"><span class="math">P(s,t)Q(t)</span>．</span>因此</p>
<div class="named mainformula"><span class="ename">前向方程</span><div class="math display" data-narrow="\begin{gathered}\partial_t P(s,t)=P(s,t)Q(t),\\[4pt] P(s,s)=I.\end{gathered}">\partial_t P(s,t)=P(s,t)Q(t),\qquad P(s,s)=I.</div><span class="number">(130)</span></div>
<div class="folio" id="page-121" data-folio="121"><a href="#page-121">第 121 页</a></div>
<h3 id="section-n-112-3">固定终点的后向方程</h3>
<p>若要求在指定时刻 <span class="math">t</span> 处于 <span class="math">1</span> 的概率，出发时刻晚了 <span class="stop"><span class="math">h</span>，</span>就少了一段可能发生跳跃的时间．固定 <span class="stop"><span class="math">t</span>，</span>把起点从 <span class="math">s</span> 推迟至 <span class="stop"><span class="math">s+h</span>，</span>其中 <span class="math">0&lt;h&lt;t-s</span>．按时间次序分解原转移矩阵，被去掉的一段 <span class="math">[s,s+h]</span> 对应左边的因子．</p>
<figure><button type="button" class="drawing" aria-label="放大柯尔莫哥洛夫前向与后向方程插图"><img width="846" height="354" style="max-width:81.7%" loading="lazy" decoding="async" src="fig/n-2.svg" data-day="fig/n-2.svg" data-night="fig/n-2-night.svg" alt="柯尔莫哥洛夫前向与后向方程插图"></button><figcaption><b>图 61</b> 上图在末尾增加一段，下图从开头去掉一段．红色区间的转移矩阵只写到 <span class="math">h</span> 的一次项．两个乘积都按从早到晚的次序排列．</figcaption></figure>
<p>原转移矩阵是 <span class="math">P(s,t)=P(s,s+h)P(s+h,t)</span>．新的转移矩阵可写成 <span class="stop"><span class="math">IP(s+h,t)</span>．</span>用新矩阵减去原矩阵，得</p>
<div class="math display">P(s+h,t)-P(s,t)=-[P(s,s+h)-I]P(s+h,t).</div>
<p>负号来自 <span class="stop"><span class="math">I-P(s,s+h)</span>．</span>右端第一因子趋于零，第二因子的各项有界，故 <span class="math">P(s+h,t)</span> 趋于 <span class="stop"><span class="math">P(s,t)</span>．</span>现在除以 <span class="stop"><span class="math">h</span>，</span>得到</p>
<div class="math display">\frac{P(s+h,t)-P(s,t)}h =-\left[Q(s)+\frac{E(s,h)}h\right]P(s+h,t).</div>
<p>令 <span class="math">h</span> 趋于零，右导数为 <span class="stop"><span class="math">-Q(s)P(s,t)</span>．</span>在 <span class="math">s&gt;0</span> 时，由 <span class="math">P(s-h,t)=P(s-h,s)P(s,t)</span> 得</p>
<div class="math display">\frac{P(s,t)-P(s-h,t)}h =-\frac{P(s-h,s)-I}{h}P(s,t).</div>
<p>分式中的矩阵趋于 <span class="stop"><span class="math">Q(s)</span>，</span>故左导数与右导数相同．由此得到</p>
<div class="named mainformula"><span class="ename">后向方程</span><div class="math display" data-narrow="\begin{gathered}\partial_s P(s,t)=-Q(s)P(s,t),\\[4pt] P(t,t)=I.\end{gathered}">\partial_s P(s,t)=-Q(s)P(s,t),\qquad P(t,t)=I.</div><span class="number">(131)</span></div>
<p>前向方程对终点时刻求导，生成元乘在右侧．后向方程对起点时刻求导，生成元乘在左侧．在 <span class="math">s=t&gt;0</span> 处，前者取右导数，后者取左导数．</p>
<div class="folio" id="page-122" data-folio="122"><a href="#page-122">第 122 页</a></div>
<h3 id="section-n-112-4">时间齐次情形与矩阵指数</h3>
<p>两状态例子中的速率恒定．一般地，若转移概率只依赖间隔 <span class="stop"><span class="math">r=t-s</span>，</span>就记 <span class="stop"><span class="math">P(s,t)=P(r)</span>．</span>由 <span class="stop"><span class="math">P(0)=I</span>，</span><span class="math">P(r+h)=P(r)P(h)</span>，这族矩阵构成<strong>转移半群</strong>．此时生成元 <span class="math">Q</span> 是常矩阵，因 <span class="math">\partial_t r=1</span>，<span class="math">\partial_s r=-1</span>，有</p>
<div class="math display">\begin{aligned} \partial_tP(s,t)&amp;=P'(r)=P(r)Q,\\ \partial_sP(s,t)&amp;=-P'(r)=-QP(r). \end{aligned}</div>
<p>第二式两边的负号抵消．因此对间隔 <span class="math">r</span> 求导时两式同号，且 <span class="stop"><span class="math">P(r)Q=QP(r)</span>．</span></p>
<p>由 <span class="math">P'=PQ</span> 反复求导，得 <span class="stop"><span class="math">P''=PQ^2</span>，</span>一般地 <span class="math">P^{(k)}(0)=Q^k</span>．按这些系数写出候选解，约定 <span class="stop"><span class="math">Q^0=I</span>，</span>定义</p>
<div class="named mainformula"><span class="ename">矩阵指数</span><div class="math display">e^{rQ}=\sum_{k=0}^\infty\frac{r^kQ^k}{k!} =I+rQ+\frac{r^2Q^2}{2!}+\cdots .</div><span class="number">(132)</span></div>
<p>每一项中的 <span class="math">Q^k</span> 都由矩阵乘法计算．为说明可以逐项求导，记 <span class="math">\|A\|=\max_i\sum_j|A_{ij}|</span>，即各行绝对值之和的最大值．由三角不等式，</p>
<div class="math display">\sum_j |(AB)_{ij}|\le\sum_k |A_{ik}|\sum_j|B_{kj}| \le \|A\|\,\|B\|.</div>
<p>因此 <span class="math">\|Q^k\|\le\|Q\|^k</span>．在 <span class="math">|r|\le L</span> 上，原级数各项的范数之和至多为 <span class="stop"><span class="math">e^{L\|Q\|}</span>，</span>导数级数也有上界 <span class="math">\|Q\|e^{L\|Q\|}</span>，两级数都绝对一致收敛．逐项求导，令 <span class="stop"><span class="math">j=k-1</span>，</span>得</p>
<div class="math display">\frac{d}{dr}e^{rQ}=\sum_{k=1}^\infty\frac{r^{k-1}Q^k}{(k-1)!} =\sum_{j=0}^\infty\frac{r^jQ^j}{j!}Q=e^{rQ}Q.</div>
<p>把 <span class="math">Q</span> 提到左边也得到 <span class="stop"><span class="math">Qe^{rQ}</span>．</span>在 <span class="math">r=0</span> 时只有首项 <span class="math">I</span> 留下，故矩阵指数满足两个方程及初始条件．</p>
<h3 id="section-n-112-5">解的唯一性</h3>
<p>若 <span class="stop"><span class="math">F'=FQ</span>，</span><span class="stop"><span class="math">F(0)=I</span>，</span>要消去导数中的因子 <span class="stop"><span class="math">Q</span>，</span>可右乘 <span class="stop"><span class="math">e^{-rQ}</span>．</span>由乘积法则，</p>
<div class="math display">\frac{d}{dr}\bigl(F(r)e^{-rQ}\bigr)=FQe^{-rQ}-FQe^{-rQ}=0.</div>
<p>故 <span class="math">F(r)e^{-rQ}=I</span>．取 <span class="math">F(r)=e^{rQ}</span> 得 <span class="math">e^{rQ}</span> 与 <span class="math">e^{-rQ}</span> 互逆．再取 <span class="math">F=P</span> 并右乘 <span class="stop"><span class="math">e^{rQ}</span>，</span>得到唯一解 <span class="stop"><span class="math">P(r)=e^{rQ}</span>．</span></p>
<div class="folio" id="page-123" data-folio="123"><a href="#page-123">第 123 页</a></div>
<h3 id="section-n-112-6">矩阵指数的概率解释</h3>
<p>速率矩阵的对角元通常为负，级数各项的符号不能直接说明 <span class="math">e^{rQ}</span> 的元素非负．取 <span class="math">\lambda&gt;0</span> 且 <span class="math">\lambda\ge\max_i(-Q_{ii})</span>，令 <span class="math">U=I+Q/\lambda</span>，则 <span class="math">rQ=\lambda rU-\lambda rI</span>．两项可交换，故将指数级数相乘，按总次数合并可用二项式公式．又因 <span class="math">e^{-\lambda rI}=e^{-\lambda r}I</span>，得</p>
<div class="math display">e^{rQ}=e^{-\lambda r}e^{\lambda rU} =\sum_{k=0}^\infty e^{-\lambda r}\frac{(\lambda r)^k}{k!}U^k .</div>
<p>这就是匀化公式．每个 <span class="math">U^k</span> 都是随机矩阵，系数是泊松事件发生 <span class="math">k</span> 次的概率，总和为 <span class="stop"><span class="math">1</span>．</span>所以 <span class="math">e^{rQ}</span> 的各项非负，每行之和为 <span class="stop"><span class="math">1</span>．</span></p>
<h3 id="section-n-112-7">两个特征值与转移概率</h3>
<p>开头算得从 <span class="math">0</span> 出发时，状态 <span class="math">1</span> 的概率与平稳值相差 <span class="math">\tfrac23e^{-3r}</span>．要比较两个起点的影响，须同时求出转移矩阵的两行．此时</p>
<div class="math display" data-narrow="\begin{gathered}Q=\begin{pmatrix}-2&amp;2\\1&amp;-1\end{pmatrix},\\[4pt] \det(zI-Q)=(z+2)(z+1)-2=z(z+3).\end{gathered}">Q=\begin{pmatrix}-2&amp;2\\1&amp;-1\end{pmatrix},\qquad \det(zI-Q)=(z+2)(z+1)-2=z(z+3).</div>
<p>两个特征值为 <span class="math">0</span> 和 <span class="stop"><span class="math">-3</span>．</span>将平稳分布 <span class="math">\pi=(1/3,2/3)</span> 写成两行相同的矩阵 <span class="stop"><span class="math">\Pi</span>，</span>即 <span class="math">\Pi_{ij}=\pi_j</span>．由于 <span class="math">\sum_k\pi_k=1</span>，有</p>
<div class="math display" data-narrow="\begin{gathered}(\Pi^2)_{ij}=\sum_k\pi_k\pi_j=\pi_j,\\[4pt] (I-\Pi)^2=I-2\Pi+\Pi^2=I-\Pi .\end{gathered}">(\Pi^2)_{ij}=\sum_k\pi_k\pi_j=\pi_j,\qquad (I-\Pi)^2=I-2\Pi+\Pi^2=I-\Pi .</div>
<p>由 <span class="math">\pi=(1/3,2/3)</span>，<span class="math">I-\Pi</span> 的两行依次为 <span class="math">(2/3,-2/3)</span> 和 <span class="stop"><span class="math">(-1/3,1/3)</span>．</span>将每项乘以 <span class="stop"><span class="math">-3</span>，</span>恰好得到 <span class="stop"><span class="math">Q</span>．</span>因此当 <span class="math">k\ge1</span> 时，<span class="math">Q^k=(-3)^k(I-\Pi)</span>．将指数级数的常数项单独写出，余下各项提出公共因子 <span class="stop"><span class="math">I-\Pi</span>，</span>得到</p>
<div class="math display">P(r)=I+(e^{-3r}-1)(I-\Pi).</div>
<div class="named lineeq"><span class="ename">转移矩阵</span><div class="math display">P(r)=\Pi+e^{-3r}(I-\Pi).</div><span class="number">(133)</span></div>
<figure><button type="button" class="drawing" aria-label="放大柯尔莫哥洛夫前向与后向方程插图"><img width="1020" height="198" style="max-width:98.6%" loading="lazy" decoding="async" src="fig/n-3.svg" data-day="fig/n-3.svg" data-night="fig/n-3-night.svg" alt="柯尔莫哥洛夫前向与后向方程插图"></button><figcaption><b>图 62</b> 取 <span class="stop"><span class="math">T=\ln 2</span>．</span>上下两行分别从 <span class="math">0,1</span> 出发．在 <span class="math">T</span> 时，上行绿色部分占 <span class="stop"><span class="math">7/12</span>．</span>两行中蓝色部分之差 <span class="math">P_{00}(r)-P_{10}(r)=e^{-3r}</span> 依次为 <span class="stop"><span class="math">1,1/2,1/8,0</span>．</span>最后一幅表示极限．</figcaption></figure>
<div class="folio" id="page-124" data-folio="124"><a href="#page-124">第 124 页</a></div>
<h3 id="section-n-112-8">初始分布的前向演化</h3>
<p>若只求从给定分布 <span class="math">p(0)</span> 出发在时刻 <span class="math">t</span> 的分布 <span class="stop"><span class="math">p(t)</span>，</span>可以直接计算一个行向量．允许速率随时间变化，记 <span class="math">Q(t)</span> 的元素为 <span class="stop"><span class="math">q_{ij}(t)</span>．</span>按起点分组得</p>
<div class="math display" data-narrow="\begin{gathered}p_j(t)=\sum_i p_i(0)P_{ij}(0,t),\\[4pt] p(t)=p(0)P(0,t).\end{gathered}">p_j(t)=\sum_i p_i(0)P_{ij}(0,t),\qquad p(t)=p(0)P(0,t).</div>
<p>这里 <span class="math">t</span> 是转移区间的终点．用前向方程求导，得到 <span class="math">p'(t)=p(0)P(0,t)Q(t)</span>．将前两个因子合并，得到</p>
<div class="named mainformula"><span class="ename">初值问题</span><div class="math display">p'(t)=p(t)Q(t),\qquad p(0)\ \text{给定}.</div><span class="number">(134)</span></div>
<p>取第 <span class="math">j</span> 列，分出对角项，再用 <span class="math">Q(t)</span> 第 <span class="math">j</span> 行的行和为零，得</p>
<div class="math display">\begin{aligned} p'_j(t)&amp;=\sum_{i\ne j}p_i(t)q_{ij}(t)+p_j(t)q_{jj}(t)\\ &amp;=\textcolor{teal}{\sum_{i\ne j}p_i(t)q_{ij}(t)} -\textcolor{rust}{p_j(t)\sum_{k\ne j}q_{jk}(t)}. \end{aligned}</div>
<p>第一项为流入 <span class="math">j</span> 的总速率，第二项为流出的总速率．流出一处即流入另一处，故 <span class="math">\sum_j p'_j(t)=0</span>．</p>
<h3 id="section-n-112-9">给定终值的后向计算</h3>
<p>若只求终点为 <span class="math">1</span> 的概率，所需的是转移矩阵中对应的一列．一般地，将各状态的终点报酬写成列向量 <span class="stop"><span class="math">f</span>．</span>记 <span class="math">u_i(t)</span> 为时刻 <span class="math">t</span> 从 <span class="math">i</span> 出发时 <span class="math">f(X_T)</span> 的期望．即使 <span class="math">\P(X_t=i)=0</span> 也可从 <span class="math">i</span> 出发计算．当该概率为正时，<span class="math">u_i(t)=\E[f(X_T)\mid X_t=i]</span>．按终点分组得</p>
<div class="math display" data-narrow="\begin{gathered}u_i(t)=\sum_jP_{ij}(t,T)f(j),\\[4pt] u(t)=P(t,T)f .\end{gathered}">u_i(t)=\sum_jP_{ij}(t,T)f(j),\qquad u(t)=P(t,T)f .</div>
<p>这次 <span class="math">t</span> 是区间的起点，故 <span class="math">u'(t)=-Q(t)P(t,T)f</span>．由 <span class="math">P(T,T)=I</span> 得</p>
<div class="named mainformula"><span class="ename">终值问题</span><div class="math display">u'(t)=-Q(t)u(t),\qquad u(T)=f.</div><span class="number">(135)</span></div>
<p>取第 <span class="math">i</span> 行，用 <span class="math">q_{ii}(t)=-\sum_{j\ne i}q_{ij}(t)</span> 合并同类项，得</p>
<div class="math display">-u_i'(t)=\sum_{j\ne i}q_{ij}(t)\bigl(u_j(t)-u_i(t)\bigr).</div>
<p>若 <span class="math">f</span> 为常数，则所有差都为零，也可由 <span class="math">Q(t)\mathbf 1=0</span> 看出．</p>
<div class="folio" id="page-125" data-folio="125"><a href="#page-125">第 125 页</a></div>
<h3 id="section-n-112-10">中间时刻的条件期望</h3>
<p>前向方程求出从初始分布到时刻 <span class="math">t</span> 的行向量，后向方程求出从 <span class="math">t</span> 到终点的期望报酬列向量．两者相乘，得</p>
<div class="math display">p(t)u(t)=\sum_i \P(X_t=i)\,\E[f(X_T)\mid X_t=i].</div>
<p>概率为零的状态不计入和式．由全期望公式，结果等于 <span class="stop"><span class="math">\E f(X_T)</span>，</span>与分组时刻 <span class="math">t</span> 无关．用前向与后向方程也能验证这一点．由乘积求导法则，</p>
<div class="math display" data-narrow="\begin{aligned} &amp;\frac{d}{dt}\{p(t)u(t)\} \\ &amp;=p&#x27;(t)u(t)+p(t)u&#x27;(t)\\ &amp;=p(t)Q(t)u(t)-p(t)Q(t)u(t)=0 . \end{aligned}">\begin{aligned} \frac{d}{dt}\{p(t)u(t)\} &amp;=p'(t)u(t)+p(t)u'(t)\\ &amp;=p(t)Q(t)u(t)-p(t)Q(t)u(t)=0 . \end{aligned}</div>
<p>分别代入 <span class="stop"><span class="math">t=0,T</span>，</span>得</p>
<div class="named mainformula"><span class="ename">全期望公式</span><div class="math display">p(0)u(0)=p(t)u(t)=p(T)f.</div><span class="number">(136)</span></div>
<p>取 <span class="math">t=0</span> 就按起点加权，取 <span class="math">t=T</span> 则直接按终点分布加权．在中途分组还可以分别算出经过各个状态的路径对总期望的贡献．</p>
<p>取 <span class="math">f=(0,1)^{\mathsf T}</span>，报酬为事件 <span class="math">\{X_T=1\}</span> 的示性函数，<span class="math">u_i(t)</span> 为时刻 <span class="math">t</span> 从 <span class="math">i</span> 出发在 <span class="math">T</span> 处于 <span class="math">1</span> 的概率．在开头的链中取 <span class="math">T=\ln 2</span> 和 <span class="stop"><span class="math">t=T/3</span>，</span>则</p>
<div class="math display" data-narrow="\begin{gathered}e^{-3t}=e^{-T}=\tfrac12,\\[4pt] e^{-3(T-t)}=e^{-2T}=\tfrac14.\end{gathered}">e^{-3t}=e^{-T}=\tfrac12,\qquad e^{-3(T-t)}=e^{-2T}=\tfrac14.</div>
<p>从 <span class="math">0</span> 出发，<span class="math">p(t)</span> 是 <span class="math">P(t)</span> 的第一行，<span class="math">u(t)</span> 是 <span class="math">P(T-t)</span> 的第二列．分别代入 <span class="math">P(r)=\Pi+e^{-3r}(I-\Pi)</span>，得到</p>
<div class="math display">\begin{aligned} p(t)&amp;=(1/3,2/3)+\tfrac12(2/3,-2/3)=(2/3,1/3),\\ u(t)&amp;=\binom{2/3}{2/3}+\tfrac14\binom{-2/3}{1/3}=\binom{1/2}{3/4}. \end{aligned}</div>
<figure><button type="button" class="drawing" aria-label="放大柯尔莫哥洛夫前向与后向方程插图"><img width="975" height="240" style="max-width:94.2%" loading="lazy" decoding="async" src="fig/n-4.svg" data-day="fig/n-4.svg" data-night="fig/n-4-night.svg" alt="柯尔莫哥洛夫前向与后向方程插图"></button><figcaption><b>图 63</b> 第一行表示时刻 <span class="math">t</span> 处于 <span class="math">0</span> 且终点为 <span class="math">1</span> 的概率 <span class="math">(2/3)(1/2)=1/3</span>．第二行表示两时刻都处于 <span class="math">1</span> 的概率 <span class="math">(1/3)(3/4)=1/4</span>．相加得 <span class="stop"><span class="math">7/12</span>．</span></figcaption></figure>
<div class="folio" id="page-126" data-folio="126"><a href="#page-126">第 126 页</a></div>
<h3 id="section-n-112-11">分段常数生成元与转移次序</h3>
<p>交换两段的次序，速率矩阵的积分不变．设两段各长 <span class="stop"><span class="math">L=\ln 2</span>，</span>分别只许从 <span class="math">0</span> 到 <span class="math">1</span> 或从 <span class="math">1</span> 到 <span class="stop"><span class="math">0</span>，</span>速率均为 <span class="stop"><span class="math">1</span>．</span>从非吸收态出发，不跳的概率为 <span class="stop"><span class="math">e^{-L}=1/2</span>，</span>跳后即吸收．</p>
<div class="math display">\begin{aligned} Q_A&amp;=\begin{pmatrix}-1&amp;1\\0&amp;0\end{pmatrix},&amp; A&amp;=e^{LQ_A}=\begin{pmatrix}1/2&amp;1/2\\0&amp;1\end{pmatrix},\\ Q_B&amp;=\begin{pmatrix}0&amp;0\\1&amp;-1\end{pmatrix},&amp; B&amp;=e^{LQ_B}=\begin{pmatrix}1&amp;0\\1/2&amp;1/2\end{pmatrix}. \end{aligned}</div>
<figure><button type="button" class="drawing" aria-label="放大柯尔莫哥洛夫前向与后向方程插图"><img width="990" height="267" style="max-width:95.7%" loading="lazy" decoding="async" src="fig/n-5.svg" data-day="fig/n-5.svg" data-night="fig/n-5-night.svg" alt="柯尔莫哥洛夫前向与后向方程插图"></button><figcaption><b>图 64</b> 从 <span class="math">0</span> 出发，绿色所占比例为处于 <span class="math">1</span> 的概率．</figcaption></figure>
<p>从 <span class="math">0</span> 出发，按 <span class="math">AB</span> 须先跳到 <span class="math">1</span> 再留在 <span class="stop"><span class="math">1</span>，</span>故 <span class="math">(AB)_{01}=(1/2)^2</span>．按 <span class="math">BA</span> 首段必留在 <span class="stop"><span class="math">0</span>，</span>故 <span class="math">(BA)_{01}=1\cdot(1/2)</span>．分别相乘得</p>
<div class="named lineeq"><span class="ename">两种次序</span><div class="math display" data-narrow="\begin{gathered}AB=\begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix},\\[4pt] BA=\begin{pmatrix}1/2&amp;1/2\\1/4&amp;3/4\end{pmatrix}.\end{gathered}">AB=\begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix},\qquad BA=\begin{pmatrix}1/2&amp;1/2\\1/4&amp;3/4\end{pmatrix}.</div><span class="number">(137)</span></div>
<p>积分同为 <span class="stop"><span class="math">L(Q_A+Q_B)</span>，</span>其指数无法区分这两种次序．须分段求解，再按时间次序相乘．</p>
<h3 class="tasks" id="tasks-n">习题<a href="#page-190">查看解答</a></h3>
<div class="question" id="task-n-1"><a href="#answer-n-1" aria-label="第 1 题解答">1</a><div>在本讲最初的两状态链中，求 <span class="math">u_0(t)</span> 和 <span class="stop"><span class="math">u_1(t)</span>，</span>终值为 <span class="math">f=(0,1)^{\mathsf T}</span>．计算两者之差并验证后向方程．</div></div>
<div class="question" id="task-n-2"><a href="#answer-n-2" aria-label="第 2 题解答">2</a><div>仍从 <span class="math">0</span> 出发，取 <span class="stop"><span class="math">T=\ln 2</span>，</span><span class="stop"><span class="math">t=T/3</span>．</span>求给定 <span class="math">X_T=1</span> 时 <span class="math">X_t=0</span> 的条件概率，并与 <span class="math">u_0(t)</span> 比较．</div></div>
<div class="question" id="task-n-3"><a href="#answer-n-3" aria-label="第 3 题解答">3</a><div>设状态 <span class="math">1</span> 的累计停留时间为 <span class="math">H_T=\int_0^T\ind{\{X_s=1\}}\,ds</span>．从 <span class="math">0</span> 出发，求 <span class="math">\E H_T</span> 及 <span class="math">\E H_T/T</span> 在 <span class="math">T</span> 趋于无穷时的极限．</div></div>
<div class="try"><a href="../../labs/stochastic-processes/">随机过程实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-112">连续时间马尔可夫链</a>
<a class="next" href="#page-127">扩散过程与概率密度</a>
</div></section>
<section id="chapter-127" data-title="扩散过程与概率密度" class="chapter lecture" style="--day:#93287D;--night:#F5A8E7">
<div id="page-127" class="banner" data-folio="127" style="background-image:url(banners/o.webp)"><p>随机过程篇　·　127 至 143 页</p><h2>扩散过程与概率密度</h2></div>
<div class="bodytext">
<p>在直线上作对称随机游走，每步独立地向左或向右走 <span class="stop"><span class="math">h</span>，</span>概率各为 <span class="stop"><span class="math">1/2</span>．</span>一步的位移均值为零，方差为 <span class="stop"><span class="math">h^2</span>．</span>走 <span class="math">n</span> 步后，总位移的方差为 <span class="stop"><span class="math">nh^2</span>．</span>若固定步数，步长减半，方差就只剩原来的四分之一．</p>
<p>为了在格点越来越密时仍能观察到扩散，每当步长减半，就把同一时间内的平均步数增至四倍．取单位时间内的平均步数为 <span class="stop"><span class="math">1/h^2</span>，</span>使单位时间内的位移方差保持为 <span class="stop"><span class="math">1</span>．</span></p>
<p>记截至时刻 <span class="math">t</span> 向右和向左的跳跃次数为 <span class="math">N_+(t)</span> 和 <span class="stop"><span class="math">N_-(t)</span>．</span>设它们是两个独立的泊松过程，速率均为 <span class="stop"><span class="math">1/(2h^2)</span>．</span>从原点出发，位置为</p>
<div class="named lineeq"><span class="ename">格点上的位置</span><div class="math display">X_t^{(h)}=h\bigl(N_+(t)-N_-(t)\bigr).</div><span class="number">(138)</span></div>
<p>两个计数都服从参数为 <span class="math">\lambda=t/(2h^2)</span> 的泊松分布，均值与方差都等于 <span class="stop"><span class="math">\lambda</span>．</span>两个计数之差的均值为零．由于两者独立，作差时方差相加，</p>
<div class="math display">\Var(X_t^{(h)})=h^2(\lambda+\lambda)=t .</div>
<p>两方向的平均跳跃次数之和为 <span class="math">2\lambda=t/h^2</span>．取 <span class="stop"><span class="math">t=1</span>，</span>步长由 <span class="math">1/2</span> 减至 <span class="math">1/4</span> 时，平均跳跃次数由 <span class="math">4</span> 增至 <span class="stop"><span class="math">16</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大扩散过程与概率密度插图"><img width="1062" height="285" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/o-1.svg" data-day="fig/o-1.svg" data-night="fig/o-1-night.svg" alt="扩散过程与概率密度插图"></button><figcaption><b>图 65</b> 每个矩形的宽度为 <span class="stop"><span class="math">h</span>，</span>高度为 <span class="math">\P(X_1^{(h)}=kh)/h</span>，面积为该格点的概率．红线是标准正态密度．两图只画出 <span class="math">|kh|\le3</span> 的格点．</figcaption></figure>
<p>例如，位置为零恰好要求两个计数相等．两者都为 <span class="math">j</span> 的概率是两个相同的泊松概率之积．对 <span class="math">j</span> 求和，得</p>
<div class="named lineeq"><span class="ename">原点的概率</span><div class="math display">\P(X_t^{(h)}=0)=\sum_{j=0}^\infty\left(e^{-\lambda}\frac{\lambda^j}{j!}\right)^2.</div><span class="number">(139)</span></div>
<p>左图中 <span class="stop"><span class="math">t=1</span>，</span><span class="stop"><span class="math">h=1/2</span>，</span>故 <span class="stop"><span class="math">\lambda=2</span>．</span>原点的概率约为 <span class="stop"><span class="math">0.207</span>，</span>除以 <span class="math">h</span> 得到中间一格的高度，约为 <span class="stop"><span class="math">0.414</span>．</span></p>
<div class="folio" id="page-128" data-folio="128"><a href="#page-128">第 128 页</a></div>
<h3 id="section-o-120-1">格点上位移的正态极限</h3>
<p>图中步长减半后，各个矩形的顶边更接近正态密度曲线．要比较两种分布，可以同时计入所有格点的概率．位移的特征函数正是将各格点上的 <span class="math">e^{i\xi kh}</span> 按这些概率加权求和．设 <span class="math">N</span> 服从参数为 <span class="math">\lambda</span> 的泊松分布．将概率代入期望，利用指数函数的幂级数，得</p>
<div class="math display">\E z^N=e^{-\lambda}\sum_{j=0}^\infty\frac{(\lambda z)^j}{j!} =e^{\lambda(z-1)} .</div>
<p>由于 <span class="math">e^{i\xi X_t^{(h)}}=(e^{i\xi h})^{N_+(t)}(e^{-i\xi h})^{N_-(t)}</span>，两个因子独立，可分别取期望再相乘．于是</p>
<div class="math display">\begin{aligned} \E e^{i\xi X_t^{(h)}}&amp;=\exp\{\lambda(e^{i\xi h}-1)+\lambda(e^{-i\xi h}-1)\}\\ &amp;=\exp\{2\lambda(\cos(\xi h)-1)\}. \end{aligned}</div>
<p>这里用了 <span class="math">e^{iu}+e^{-iu}=2\cos u</span>．代入 <span class="math">2\lambda=t/h^2</span>，固定 <span class="stop"><span class="math">\xi</span>，</span>用 <span class="math">\cos(\xi h)=1-\xi^2h^2/2+O(h^4)</span> 展开，得</p>
<div class="named lineeq"><span class="ename">指数中的极限</span><div class="math display">\frac{t}{h^2}\bigl(\cos(\xi h)-1\bigr)=-\frac{t\xi^2}{2}+O(h^2).</div><span class="number">(140)</span></div>
<p>所得极限特征函数 <span class="math">e^{-t\xi^2/2}</span> 在原点连续，正是 <span class="math">N(0,t)</span> 的特征函数．由莱维连续性定理，对每个固定的 <span class="stop"><span class="math">t&gt;0</span>，</span><span class="math">X_t^{(h)}</span> 依分布收敛于 <span class="stop"><span class="math">N(0,t)</span>．</span></p>
<h3 id="section-o-120-2">两个时刻的位置</h3>
<p>同一个标准正态变量 <span class="math">Z</span> 也能给出一族位置 <span class="stop"><span class="math">\sqrt t\,Z</span>，</span>每个时刻的分布都是 <span class="stop"><span class="math">N(0,t)</span>．</span>在这个过程中，时刻 <span class="math">s&gt;0</span> 的位置完全决定了以后的位置．格点游走的情形不同．取 <span class="stop"><span class="math">0&lt;s&lt;t</span>．</span>位置 <span class="math">X_s^{(h)}</span> 与随后位移 <span class="math">X_t^{(h)}-X_s^{(h)}</span> 分别由不相交时间段内的跳跃次数确定，因而独立．第二个变量的分布只依赖时间长度 <span class="stop"><span class="math">t-s</span>．</span>分别用 <span class="math">\xi</span> 和 <span class="math">\eta</span> 表示这两个变量的特征函数的自变量．由独立性，联合特征函数是两者的乘积，极限为</p>
<div class="math display">\exp(-s\xi^2/2)\exp\bigl(-(t-s)\eta^2/2\bigr).</div>
<p>这是两个独立正态变量 <span class="stop"><span class="math">A\sim N(0,s)</span>、</span><span class="math">B\sim N(0,t-s)</span> 的联合特征函数．两个时刻的位置由第一段位移和总位移给出，因此位置的联合分布趋于 <span class="math">(A,A+B)</span> 的分布．由独立性，<span class="stop"><span class="math">\Cov(A,B)=0</span>，</span>故极限分布中的两个分量满足 <span class="math">\Cov(A,A+B)=\Var A+\Cov(A,B)=s</span>．</p>
<p>对于任意有限个时刻，先按时间顺序排列，再对每段增量作同一计算．各段的极限增量独立，方差为相应的时间长度．依次累加这些增量，便得到各时刻位置的联合分布极限．</p>
<div class="folio" id="page-129" data-folio="129"><a href="#page-129">第 129 页</a></div>
<h3 id="section-o-120-3">布朗运动与热核</h3>
<p>上述极限中，不相交时间段的位移相互独立，位移方差等于时间长度．再要求路径连续，就得到布朗运动．一维<strong>标准布朗运动</strong> <span class="math">W_t</span> 满足 <span class="stop"><span class="math">W_0=0</span>，</span>不相交时间段上的增量相互独立，且对 <span class="stop"><span class="math">0\le s&lt;t</span>，</span></p>
<div class="math display">W_t-W_s\sim N(0,t-s).</div>
<p>此外，以概率 <span class="stop"><span class="math">1</span>，</span>函数 <span class="math">t\mapsto W_t</span> 连续．前面求得的格点过程的极限与布朗运动在任意有限个时刻的联合分布一致，这称为有限维分布收敛．若要证明路径空间上的弱收敛，还须控制短时间内整条路径的振荡，通常需要证明紧性．</p>
<p>从 <span class="math">x_0</span> 出发，时刻 <span class="math">t</span> 的位置为 <span class="stop"><span class="math">x_0+W_t</span>．</span>当 <span class="math">t&gt;0</span> 时，它的密度为</p>
<div class="named mainformula"><span class="ename">热核</span><div class="math display">G_t(x-x_0)=\frac1{\sqrt{2\pi t}}\exp\!\left[-\frac{(x-x_0)^2}{2t}\right].</div><span class="number">(141)</span></div>
<figure><button type="button" class="drawing" aria-label="放大扩散过程与概率密度插图"><img width="894" height="282" style="max-width:86.4%" loading="lazy" decoding="async" src="fig/o-2.svg" data-day="fig/o-2.svg" data-night="fig/o-2-night.svg" alt="扩散过程与概率密度插图"></button><figcaption><b>图 66</b> 初始位置为零．时间扩大为四倍，标准差增至两倍，峰值减半．每条曲线下的总面积均为 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<p>图中密度在原点逐渐减小，在远离原点的地方起初却逐渐增大．这两种变化都可以用密度曲线的二阶导数来描述．令 <span class="stop"><span class="math">z=x-x_0</span>．</span>对空间变量求导一次，得 <span class="math">\partial_zG_t=-(z/t)G_t</span>．再用乘积求导法则，对照时间导数，</p>
<div class="math display">\begin{aligned} \partial_{zz}G_t&amp;=-\frac1tG_t-\frac zt\,\partial_zG_t =\left(\frac{z^2}{t^2}-\frac1t\right)G_t,\\ \partial_tG_t&amp;=\left(-\frac1{2t}+\frac{z^2}{2t^2}\right)G_t =\tfrac12\partial_{zz}G_t. \end{aligned}</div>
<p>因此 <span class="math">\rho(t,x)=G_t(x-x_0)</span> 满足热方程 <span class="math">\partial_t\rho=\tfrac12\partial_{xx}\rho</span>．</p>
<p>初始分布是集中在 <span class="math">x_0</span> 处的单位点质量．取任意有界连续函数 <span class="stop"><span class="math">f</span>．</span>当 <span class="math">t</span> 从右侧趋于零时，连续性保证 <span class="math">f(x_0+W_t)</span> 几乎处处趋于 <span class="stop"><span class="math">f(x_0)</span>．</span>由支配收敛定理，它的期望也趋于 <span class="stop"><span class="math">f(x_0)</span>．</span>这说明了热核满足初始条件的意义．</p>
<div class="folio" id="page-130" data-folio="130"><a href="#page-130">第 130 页</a></div>
<h3 id="section-o-120-4">从格点方程到热方程</h3>
<p>位置的正态密度随时间变化．描述这种变化的热方程也可以从格点上的前向方程推导出来．记 <span class="math">p_k(t)=\P(X_t^{(h)}=kh)</span>．在每个格点上，向左和向右的跳跃速率均为 <span class="stop"><span class="math">1/(2h^2)</span>．</span>前向方程中，流入项来自左右两个相邻点，流出项来自当前格点上的两种跳跃，</p>
<div class="math display">p'_k(t)=\frac{p_{k-1}(t)+p_{k+1}(t)}{2h^2} -\frac{2p_k(t)}{2h^2}.</div>
<p>除以 <span class="stop"><span class="math">h</span>，</span>矩形高度 <span class="math">p_k(t)/h</span> 满足同样的方程．在右端用光滑函数 <span class="math">\rho(t,x)</span> 在相邻三点的值代替三个高度．固定 <span class="stop"><span class="math">t</span>，</span>简记 <span class="math">g(x)=\rho(t,x)</span>．若四阶空间导数在附近有界，泰勒展开给出</p>
<div class="math display">g(x\pm h)=g(x)\pm hg'(x)+\frac{h^2}2g''(x) \pm\frac{h^3}6g'''(x)+O(h^4).</div>
<p>两式相加，奇次项消去．再减去 <span class="stop"><span class="math">2g(x)</span>，</span>得到</p>
<div class="named lineeq"><span class="ename">差分算子</span><div class="math display">\frac{g(x-h)-2g(x)+g(x+h)}{2h^2} =\tfrac12g''(x)+O(h^2).</div><span class="number">(142)</span></div>
<p>右端的主项就是热方程中的空间导数项．这个计算说明差分算子作用于光滑函数时的极限．要证明各矩形的高度收敛到密度，还需要另外的估计．</p>
<h3 id="section-o-120-5">布朗运动的二次变差</h3>
<p>在格点方程中，二阶项 <span class="math">h^2g''(x)/2</span> 乘上跳跃速率后仍有贡献．沿一条布朗运动路径计算 <span class="math">W_t^2</span> 的变化，也会遇到二阶项．若一段内的位置由 <span class="math">w</span> 变为 <span class="stop"><span class="math">w+\Delta W</span>，</span>平方就增加了 <span class="math">2w\Delta W+(\Delta W)^2</span>．将 <span class="math">[0,t]</span> 等分为 <span class="math">n</span> 段，记 <span class="stop"><span class="math">\delta=t/n</span>，</span>第 <span class="math">j</span> 段的增量为 <span class="stop"><span class="math">\Delta W_j</span>．</span>每个增量都与 <span class="math">\sqrt\delta\,Z</span> 同分布，其中 <span class="stop"><span class="math">Z\sim N(0,1)</span>．</span>由标准正态的矩母函数 <span class="math">e^{u^2/2}=1+u^2/2+u^4/8+\cdots</span>，得 <span class="math">\E Z^2=1</span> 和 <span class="math">\E Z^4=4!/8=3</span>．因此增量平方的方差为 <span class="math">3\delta^2-\delta^2=2\delta^2</span>．令</p>
<div class="math display">Q_n=\sum_{j=1}^n(\Delta W_j)^2 .</div>
<p>由于各项独立，<span class="math">\E Q_n=n\delta=t</span>，且</p>
<div class="named mainformula"><span class="ename">均方误差</span><div class="math display">\E[(Q_n-t)^2]=\Var(Q_n)=2n\delta^2=\frac{2t^2}{n}.</div><span class="number">(143)</span></div>
<p>因此各段的平方项相加，在均方意义下趋于 <span class="stop"><span class="math">t</span>．</span>这个极限称为布朗运动在 <span class="math">[0,t]</span> 上的<strong>二次变差</strong>．</p>
<div class="folio" id="page-131" data-folio="131"><a href="#page-131">第 131 页</a></div>
<h3 id="section-o-120-6">伊藤积分中的左端点</h3>
<p>用二次变差可求出各段起点位置与随后增量的乘积之和的极限．取分割 <span class="math">0=t_0&lt;t_1&lt;\cdots&lt;t_n=t</span>，记 <span class="math">\Delta W_j=W_{t_{j+1}}-W_{t_j}</span>，其中 <span class="stop"><span class="math">0\le j&lt;n</span>．</span>逐段展开，得</p>
<div class="math display">W_{t_{j+1}}^2-W_{t_j}^2=2W_{t_j}\Delta W_j+(\Delta W_j)^2 .</div>
<p>求和时，中间各项相消．由 <span class="stop"><span class="math">W_0=0</span>，</span>得</p>
<div class="math display">\sum_j W_{t_j}\Delta W_j =\tfrac12\left(W_t^2-\sum_j(\Delta W_j)^2\right).</div>
<p>等分时，右边的增量平方和依均方收敛于 <span class="stop"><span class="math">t</span>，</span>故左端点和的均方极限为</p>
<div class="named lineeq"><span class="ename">一个伊藤积分</span><div class="math display">\int_0^t W_r\,dW_r=\frac12(W_t^2-t).</div><span class="number">(144)</span></div>
<p>若改用右端点，每项会多出 <span class="math">(\Delta W_j)^2</span>，极限就会增加 <span class="stop"><span class="math">t</span>．</span>取左端点时，乘在增量前的系数在该段开始时就已知．</p>
<p>设 <span class="math">\F_r</span> 表示初值和截至时刻 <span class="math">r</span> 的布朗运动所提供的信息，初值与布朗运动独立．设 <span class="math">H_r</span> 对 <span class="math">\F_r</span> 可测，平方可积且均方连续，即当 <span class="math">u</span> 趋于 <span class="math">r</span> 时，<span class="math">\E|H_u-H_r|^2</span> 趋于零．记</p>
<div class="math display">I_n=\sum_{j=0}^{n-1}H_{t_j}\Delta W_j .</div>
<p>增量 <span class="math">\Delta W_j</span> 独立于 <span class="stop"><span class="math">\F_{t_j}</span>，</span>条件均值为零，条件二阶矩为 <span class="stop"><span class="math">t_{j+1}-t_j</span>．</span>于是 <span class="stop"><span class="math">\E I_n=0</span>．</span>若 <span class="stop"><span class="math">i&lt;j</span>，</span>则 <span class="math">H_{t_i}\Delta W_i H_{t_j}</span> 在时刻 <span class="math">t_j</span> 已知，故</p>
<div class="math display">\E[H_{t_i}\Delta W_i H_{t_j}\Delta W_j] =\E[H_{t_i}\Delta W_i H_{t_j}\,\E(\Delta W_j\mid\F_{t_j})]=0 .</div>
<p>展开 <span class="math">I_n^2</span> 取期望，只剩下 <span class="math">\sum_j\E[H_{t_j}^2](t_{j+1}-t_j)</span>．</p>
<p>设两种分割的最大段长都不超过 <span class="stop"><span class="math">\delta</span>．</span>合并分点后，每个小段上的两个系数为 <span class="stop"><span class="math">H_r,H_u</span>，</span>其中 <span class="math">r,u</span> 是原来两个区间的左端点，故 <span class="math">|r-u|\le\delta</span>．对系数之差应用上式，两个近似和之差的二阶矩不超过 <span class="math">t\sup_{|r-u|\le\delta}\E|H_r-H_u|^2</span>．由闭区间上的一致均方连续性，当 <span class="math">\delta</span> 趋于零时，这个上界也趋于零．近似和的均方极限称为<strong>伊藤积分</strong>．对二阶矩取极限，得</p>
<div class="named mainformula"><span class="ename">伊藤等距公式</span><div class="math display">\E\left[\left(\int_0^t H_r\,dW_r\right)^2\right]=\int_0^t\E[H_r^2]\,dr.</div><span class="number">(145)</span></div>
<p>伊藤积分的期望仍为零．例如 <span class="stop"><span class="math">\E W_t^2=t</span>，</span>所以 <span class="math">(W_t^2-t)/2</span> 的期望为零．</p>
<div class="folio" id="page-132" data-folio="132"><a href="#page-132">第 132 页</a></div>
<h3 id="section-o-120-7">漂移和局部方差</h3>
<p>在布朗运动上加一个确定的位移，再改变随机增量的大小，就能分别调节位移的均值和方差．设 <span class="math">X_t=x_0+bt+\sigma W_t</span>，其中 <span class="math">b,\sigma</span> 是常数．在长度为 <span class="math">h</span> 的时间段上，位移为 <span class="math">bh+\sigma(W_{t+h}-W_t)</span>，故</p>
<div class="math display" data-narrow="\begin{gathered}\E[X_{t+h}-X_t]=bh,\\[4pt] \Var(X_{t+h}-X_t)=\sigma^2h.\end{gathered}">\E[X_{t+h}-X_t]=bh,\qquad \Var(X_{t+h}-X_t)=\sigma^2h.</div>
<p>若 <span class="stop"><span class="math">b=1</span>，</span><span class="stop"><span class="math">\sigma=2</span>，</span>时间从 <span class="math">1</span> 缩短至 <span class="stop"><span class="math">1/4</span>，</span>平均位移从 <span class="math">1</span> 减为 <span class="stop"><span class="math">1/4</span>，</span>标准差从 <span class="math">2</span> 减为 <span class="stop"><span class="math">1</span>．</span></p>
<p>例如，指向原点的漂移随位置而变．允许 <span class="math">b,\sigma</span> 依赖时间和位置，记 <span class="stop"><span class="math">a=\sigma^2</span>．</span>一维伊藤扩散满足</p>
<div class="named mainformula"><span class="ename">随机微分方程</span><div class="math display">dX_t=b(t,X_t)\,dt+\sigma(t,X_t)\,dW_t.</div><span class="number">(146)</span></div>
<p>其中 <span class="math">b</span> 是漂移系数，<span class="math">\sigma</span> 是扩散系数．微分式的含义是</p>
<div class="math display">X_t=X_0+\int_0^t b(r,X_r)\,dr+\int_0^t\sigma(r,X_r)\,dW_r .</div>
<p>设初值平方可积且与布朗运动独立，系数连续．在每个有限时间段上，假定存在常数 <span class="stop"><span class="math">K</span>，</span>使 <span class="math">c=b,\sigma</span> 都满足</p>
<div class="math display" data-narrow="\begin{gathered}|c(t,x)-c(t,y)|\le K|x-y|,\\[4pt] |c(t,x)|\le K(1+|x|).\end{gathered}">|c(t,x)-c(t,y)|\le K|x-y|,\qquad |c(t,x)|\le K(1+|x|).</div>
<p>第一式是全局利普希茨条件，第二式限制增长速度．由存在唯一性定理，给定初值与布朗运动，存在唯一的强解．这表示每一时刻的解可由初值和截至该时刻的布朗运动确定，且同一组输入产生的两条解路径以概率 <span class="math">1</span> 相同．</p>
<h3 id="section-o-120-8">伊藤公式与二阶项</h3>
<p>第 131 页中，<span class="math">W_t^2</span> 的二阶项累加得到 <span class="stop"><span class="math">t</span>．</span>若改求 <span class="math">e^{-t}W_t^2</span> 的增量，平方项就多了权重 <span class="stop"><span class="math">e^{-r}</span>．</span>对一般的 <span class="stop"><span class="math">u(r,X_r)</span>，</span>普通链式法则遗漏的平方项还可能随位置而变．</p>
<p>设 <span class="math">u</span> 的偏导数 <span class="math">\partial_r u,\partial_xu,\partial_{xx}u</span> 存在且连续，记</p>
<div class="math display">L_ru=b\,\partial_xu+\tfrac12\sigma^2\,\partial_{xx}u.</div>
<p>各项都在 <span class="math">(r,X_r)</span> 处取值．伊藤公式的微分形式为</p>
<div class="named lineeq"><span class="ename">伊藤公式</span><div class="math display">du=(\partial_ru+L_ru)\,dr+\sigma\,\partial_xu\,dW_r.</div><span class="number">(147)</span></div>
<p>对 <span class="math">u(r,x)=x^2</span> 和 <span class="stop"><span class="math">X_r=W_r</span>，</span>二阶项等于 <span class="math">\tfrac12\cdot 1^2\cdot 2\,dr=dr</span>，从 <span class="math">0</span> 到 <span class="math">t</span> 积分正好得到 <span class="stop"><span class="math">t</span>．</span></p>
<div class="folio" id="page-133" data-folio="133"><a href="#page-133">第 133 页</a></div>
<h3 id="section-o-120-9">沿一条路径展开函数增量</h3>
<p>以 <span class="math">u(r,x)=e^{-r}x^2</span> 为例，先固定 <span class="math">r</span> 计算平方的变化，再固定新的位置计算 <span class="math">e^{-r}</span> 的变化，两项相加就是函数的增量．对一般的 <span class="math">u</span> 也可这样分成两项，分别对位置和时间展开．</p>
<p>固定 <span class="stop"><span class="math">t&gt;0</span>，</span>把 <span class="math">[0,t]</span> 等分为 <span class="math">n</span> 段，记 <span class="stop"><span class="math">h=t/n</span>，</span><span class="stop"><span class="math">t_j=jh</span>，</span><span class="stop"><span class="math">x_j=X_{t_j}</span>，</span><span class="math">\Delta X_j=x_{j+1}-x_j</span>．以下求和均取 <span class="stop"><span class="math">0\le j&lt;n</span>．</span>在第 <span class="math">j</span> 段插入中间值 <span class="math">u(t_j,x_{j+1})</span>，得到</p>
<div class="math display">\begin{aligned} \Delta u_j&amp;=u(t_{j+1},x_{j+1})-u(t_j,x_j)\\ &amp;=\textcolor{cobalt}{u(t_j,x_{j+1})-u(t_j,x_j)}\\ &amp;\quad+\textcolor{teal}{u(t_{j+1},x_{j+1})-u(t_j,x_{j+1})}. \end{aligned}</div>
<p>记 <span class="math">H_{t_j}=\partial_xu(t_j,x_j)</span>，<span class="math">G_{t_j}=\partial_{xx}u(t_j,x_j)</span>，<span class="math">D_{t_j}=\partial_ru(t_j,x_j)</span>．对第一个差值作空间变量的泰勒展开，对第二个差值用时间变量的中值定理．分别记空间和时间的中间点为 <span class="math">\xi_j</span> 和 <span class="stop"><span class="math">s_j</span>，</span>则</p>
<div class="math display">\begin{aligned} \Delta u_j &amp;=\textcolor{cobalt}{H_{t_j}\Delta X_j+\tfrac12\partial_{xx}u(t_j,\xi_j)(\Delta X_j)^2}\\ &amp;\quad+\textcolor{teal}{\partial_ru(s_j,x_{j+1})h}. \end{aligned}</div>
<p>将中间点上的导数换成左端点上的导数，差额记为 <span class="stop"><span class="math">R_j</span>．</span>于是</p>
<div class="math display">\Delta u_j=D_{t_j}h+H_{t_j}\Delta X_j+\tfrac12G_{t_j}(\Delta X_j)^2+R_j .</div>
<h3 id="section-o-120-10">余项的大小</h3>
<p>两处替换产生的误差之和为</p>
<div class="math display">\begin{aligned} R_j={}&amp;[\partial_ru(s_j,x_{j+1})-D_{t_j}]h\\ &amp;+\tfrac12[\partial_{xx}u(t_j,\xi_j)-G_{t_j}](\Delta X_j)^2. \end{aligned}</div>
<p>沿一条连续路径，<span class="math">X_r</span> 在 <span class="math">[0,t]</span> 上有界且一致连续，故 <span class="math">\max_j|\Delta X_j|</span> 趋于零．在包含这条路径的闭矩形上，两个连续偏导数 <span class="math">\partial_r u</span> 和 <span class="math">\partial_{xx}u</span> 都一致连续．让中间点在各自的区间内任意取值，将两个方括号内的差取绝对值，再对所有中间点和所有小段取最大值，记为 <span class="math">\varepsilon_n</span>．于是 <span class="math">\varepsilon_n</span> 沿这条路径趋于零，且</p>
<div class="math display">\sum_j |R_j|\le\varepsilon_n\left(t+\tfrac12\sum_j(\Delta X_j)^2\right).</div>
<p>时间项 <span class="math">\sum_j D_{t_j}h</span> 是普通黎曼和，沿连续路径趋于 <span class="math">\int_0^t\partial_r u(r,X_r)\,dr</span>．要让余项之和也趋于零，还须控制上式中的位移平方和．</p>
<div class="folio" id="page-134" data-folio="134"><a href="#page-134">第 134 页</a></div>
<h3 id="section-o-120-11">一阶项中的两个积分</h3>
<p>一阶项 <span class="math">\sum_j H_{t_j}\Delta X_j</span> 中，漂移产生普通积分，布朗运动产生伊藤积分．记 <span class="stop"><span class="math">B_r=b(r,X_r)</span>，</span><span class="math">S_r=\sigma(r,X_r)</span>，<span class="math">H_r=\partial_xu(r,X_r)</span>，<span class="math">G_r=\partial_{xx}u(r,X_r)</span>．由随机微分方程的积分形式，</p>
<div class="math display">\Delta X_j=\int_{t_j}^{t_{j+1}} B_r\,dr+\int_{t_j}^{t_{j+1}}S_r\,dW_r .</div>
<p>暂设 <span class="math">|B|,|S|,|H|,|G|</span> 均不超过常数 <span class="stop"><span class="math">K\ge1</span>．</span>对 <span class="math">t_j\le r&lt;t_{j+1}</span>，记 <span class="math">H^{(n)}_r=H_{t_j}</span>．乘以左端点的值再求和，得</p>
<div class="math display" data-narrow="\begin{aligned} &amp;\sum_j H_{t_j}\Delta X_j\\ &amp;=\int_0^t H^{(n)}_r B_r\,dr+\int_0^t H^{(n)}_r S_r\,dW_r .\end{aligned}">\sum_j H_{t_j}\Delta X_j =\int_0^t H^{(n)}_r B_r\,dr+\int_0^t H^{(n)}_r S_r\,dW_r .</div>
<p>把第 <span class="math">j</span> 段继续细分，<span class="math">H_{t_j}</span> 在每个小段开始时都已知，故能把它乘入该段的每一项．乘以 <span class="math">H_{t_j}</span> 后，近似误差的二阶矩至多为原来的 <span class="math">K^2</span> 倍，仍趋于零．</p>
<p>由路径连续性，<span class="math">H^{(n)}</span> 一致趋于 <span class="stop"><span class="math">H</span>，</span>故普通积分趋于 <span class="math">\int_0^t H_rB_r\,dr</span>．随机积分的误差由伊藤等距公式给出，</p>
<div class="math display" data-narrow="\begin{aligned} &amp;\E\left|\int_0^t(H^{(n)}_r-H_r)S_r\,dW_r\right|^2\\ &amp;=\int_0^t\E\left[(H^{(n)}_r-H_r)^2S_r^2\right]dr .\end{aligned}">\E\left|\int_0^t(H^{(n)}_r-H_r)S_r\,dW_r\right|^2 =\int_0^t\E\left[(H^{(n)}_r-H_r)^2S_r^2\right]dr .</div>
<p>右边期望内的量以概率 <span class="math">1</span> 趋于零，且不超过 <span class="stop"><span class="math">4K^4</span>．</span>由支配收敛定理，随机积分在均方意义下趋于 <span class="math">\int_0^t H_rS_r\,dW_r</span>．</p>
<h3 id="section-o-120-12">有界条件的处理</h3>
<p>在平方函数的例子中，<span class="math">H_r=2W_r</span> 就没有统一的常数界．设 <span class="math">V</span> 是任一连续过程，<span class="math">V_r</span> 由截至 <span class="math">r</span> 的信息确定．将超过 <span class="math">K</span> 的值改为 <span class="stop"><span class="math">K</span>，</span>低于 <span class="math">-K</span> 的值改为 <span class="stop"><span class="math">-K</span>，</span>得 <span class="stop"><span class="math">V^{[K]}</span>．</span>令</p>
<div class="math display">A_K=\left\{\sup_{0\le r\le t}|V_r|\le K\right\}.</div>
<p>在 <span class="math">A_K</span> 上，对任意整数 <span class="stop"><span class="math">m\ge K</span>，</span><span class="math">V^{[m]}</span> 与 <span class="math">V^{[K]}</span> 的左端点和都相同．两者的均方极限在该事件上也几乎处处相同．连续路径在有限时间内有界，故 <span class="math">\P(A_K)</span> 随 <span class="math">K</span> 增大趋于 <span class="stop"><span class="math">1</span>．</span>这样就能在各 <span class="math">A_K</span> 上用截断积分一致地定义积分 <span class="stop"><span class="math">I</span>．</span></p>
<p>设 <span class="math">I_n</span> 为 <span class="math">V</span> 的左端点和，<span class="math">I_n^{[K]}</span> 和 <span class="math">I^{[K]}</span> 为截断后的和与积分．对任意 <span class="stop"><span class="math">\delta&gt;0</span>，</span></p>
<div class="math display">\P(|I_n-I|&gt;\delta)\le \P(A_K^c)+\P(|I_n^{[K]}-I^{[K]}|&gt;\delta).</div>
<p>固定 <span class="math">K</span> 令 <span class="math">n</span> 趋于无穷，第二项趋于零．再令 <span class="math">K</span> 趋于无穷，第一项也趋于零．因此未截断的左端点和依概率收敛于 <span class="stop"><span class="math">I</span>．</span></p>
<div class="folio" id="page-135" data-folio="135"><a href="#page-135">第 135 页</a></div>
<h3 id="section-o-120-13">位移平方和中的漂移与扩散</h3>
<p>泰勒展开中的二阶项含有 <span class="math">(\Delta X_j)^2</span>．若一段内的漂移为零、扩散系数恒为 <span class="stop"><span class="math">S_{t_j}</span>，</span>这个平方就等于 <span class="math">S_{t_j}^2(\Delta W_j)^2</span>．为估计一般情形下两者的差，仍取上页的有界条件．记 <span class="math">\Delta W_j=W_{t_{j+1}}-W_{t_j}</span>，并令</p>
<div class="math display" data-narrow="\begin{aligned} A_j&amp;=\int_{t_j}^{t_{j+1}} B_r\,dr,\\ C_j&amp;=S_{t_j}\Delta W_j,\\ J_j&amp;=\int_{t_j}^{t_{j+1}}(S_r-S_{t_j})\,dW_r . \end{aligned}">\begin{aligned} A_j&amp;=\int_{t_j}^{t_{j+1}} B_r\,dr,\qquad C_j=S_{t_j}\Delta W_j,\\ J_j&amp;=\int_{t_j}^{t_{j+1}}(S_r-S_{t_j})\,dW_r . \end{aligned}</div>
<p>于是 <span class="math">\Delta X_j=C_j+A_j+J_j</span>．由 <span class="stop"><span class="math">|A_j|\le Kh</span>，</span>得</p>
<div class="math display">\sum_j A_j^2\le nK^2h^2=K^2th .</div>
<p>对 <span class="math">J_j</span> 逐段应用伊藤等距公式．记 <span class="math">S^{(n)}_r=S_{t_j}</span>，其中 <span class="math">t_j\le r&lt;t_{j+1}</span>．由 <span class="math">S</span> 的连续性和界 <span class="math">|S_r-S^{(n)}_r|\le 2K</span>，支配收敛定理给出</p>
<div class="math display">\sum_j \E J_j^2=\int_0^t \E|S_r-S^{(n)}_r|^2\,dr \ \longrightarrow\ 0 .</div>
<p>令 <span class="stop"><span class="math">F_j=A_j+J_j</span>．</span>由 <span class="math">F_j^2\le 2A_j^2+2J_j^2</span>，得 <span class="math">\E\sum_j F_j^2\to0</span>．另一方面，<span class="math">S_{t_j}</span> 与 <span class="math">\Delta W_j</span> 独立，故</p>
<div class="math display">\E\sum_j C_j^2=\sum_j h\,\E S_{t_j}^2\le K^2t .</div>
<h3 id="section-o-120-14">交叉项的估计</h3>
<p>平方展开后，<span class="math">(\Delta X_j)^2-C_j^2=2C_jF_j+F_j^2</span>．交叉项中的两个因子未必独立．先对有限和、再对期望用柯西与施瓦茨不等式，得</p>
<div class="math display" data-narrow="\begin{aligned} &amp;\E\sum_j |C_jF_j|\\ &amp;\le \E\left[\left(\sum_j C_j^2\right)^{1/2} \left(\sum_j F_j^2\right)^{1/2}\right]\\ &amp;\le\left(\E\sum_j C_j^2\right)^{1/2} \left(\E\sum_j F_j^2\right)^{1/2}. \end{aligned}">\begin{aligned} \E\sum_j |C_jF_j| &amp;\le \E\left[\left(\sum_j C_j^2\right)^{1/2} \left(\sum_j F_j^2\right)^{1/2}\right]\\ &amp;\le\left(\E\sum_j C_j^2\right)^{1/2} \left(\E\sum_j F_j^2\right)^{1/2}. \end{aligned}</div>
<p>第一个因子有界，第二个趋于零．因此 <span class="math">\E\sum_j|(\Delta X_j)^2-C_j^2|</span> 趋于零．乘上有界权重 <span class="math">G_{t_j}</span> 后，总误差的绝对值至多为逐段误差绝对值之和的 <span class="math">K</span> 倍，故其期望仍趋于零．</p>
<div class="folio" id="page-136" data-folio="136"><a href="#page-136">第 136 页</a></div>
<h3 id="section-o-120-15">带有随机权重的二次变差</h3>
<p>二阶项的两倍现可用 <span class="math">\sum_j G_{t_j} S_{t_j}^2(\Delta W_j)^2</span> 近似．若把每个 <span class="math">(\Delta W_j)^2</span> 换成均值 <span class="stop"><span class="math">h</span>，</span>就得到黎曼和．各段的权重可以相互依赖，须检验这些替换引起的总误差．</p>
<p>记 <span class="math">U_j=G_{t_j} S_{t_j}^2</span>，<span class="math">Z_j=U_j((\Delta W_j)^2-h)</span>．在时刻 <span class="math">t_j</span> 已知 <span class="stop"><span class="math">U_j</span>，</span>而 <span class="math">\Delta W_j</span> 独立于 <span class="stop"><span class="math">\F_{t_j}</span>，</span>服从 <span class="stop"><span class="math">N(0,h)</span>．</span>由第 130 页的二阶矩和四阶矩计算，</p>
<div class="math display" data-narrow="\begin{gathered}\E[Z_j\mid\F_{t_j}]=0,\\[4pt] \E[Z_j^2\mid\F_{t_j}]=2h^2U_j^2 .\end{gathered}">\E[Z_j\mid\F_{t_j}]=0,\qquad \E[Z_j^2\mid\F_{t_j}]=2h^2U_j^2 .</div>
<p>若 <span class="stop"><span class="math">i&lt;j</span>，</span>则 <span class="math">Z_i</span> 在时刻 <span class="math">t_j</span> 已知，故</p>
<div class="math display">\E[Z_i Z_j]=\E[Z_i\E(Z_j\mid\F_{t_j})]=0 .</div>
<p>展开误差和的平方并取期望后，只剩下各段误差的二阶矩．由 <span class="stop"><span class="math">|U_j|\le K^3</span>，</span></p>
<div class="math display">\E\left(\sum_j Z_j\right)^2 =2h^2\sum_j\E U_j^2\le 2K^6th .</div>
<p>故误差和均方收敛于零．将黎曼和 <span class="math">\sum_j U_jh</span> 取极限，结合上页的估计，得</p>
<div class="math display">\sum_j G_{t_j}(\Delta X_j)^2 \ \xrightarrow{\ \mathrm{P}\ }\ \int_0^t G_r S_r^2\,dr .</div>
<p>均方误差或平均绝对误差趋于零，都能推出依概率收敛．取权重恒为 <span class="stop"><span class="math">1</span>，</span>即得 <span class="math">\sum_j(\Delta X_j)^2</span> 依概率收敛于 <span class="math">\int_0^t S_r^2\,dr</span>．</p>
<h3 id="section-o-120-16">从平方和到泰勒余项</h3>
<p>去掉有界条件时，同时截断 <span class="stop"><span class="math">B,S,H,G</span>．</span>用截断后的 <span class="math">B,S</span> 所定义的两个积分之和代替 <span class="stop"><span class="math">\Delta X_j</span>．</span>在四个过程均未被截断的事件上，积分和权重都不变．按第 134 页的估计，先令 <span class="math">n</span> 增大，再令 <span class="math">K</span> 增大，一阶项和二阶项的结论仍成立．</p>
<p>平方和收敛到有限的随机变量，故对任意 <span class="stop"><span class="math">\eta&gt;0</span>，</span>可取常数 <span class="stop"><span class="math">M</span>，</span>使充分大的 <span class="math">n</span> 都满足 <span class="math">\P(\sum_j(\Delta X_j)^2&gt;M)&lt;\eta</span>．事实上，记平方和为 <span class="stop"><span class="math">V_n</span>，</span>极限为 <span class="stop"><span class="math">V</span>．</span>先令 <span class="math">\P(V&gt;M-1)&lt;\eta/2</span>，再令 <span class="math">\P(|V_n-V|&gt;1)&lt;\eta/2</span>，即可得到这个界．</p>
<p>在 <span class="math">V_n\le M</span> 时，第 133 页的余项绝对值之和至多为 <span class="math">\varepsilon_n(t+M/2)</span>．故对任意 <span class="stop"><span class="math">\delta&gt;0</span>，</span></p>
<div class="math display">\P\left(\sum_j|R_j|&gt;\delta\right) \le\eta+\P\left(\varepsilon_n&gt;\frac{\delta}{t+M/2}\right).</div>
<p>由于 <span class="math">\varepsilon_n</span> 以概率 <span class="math">1</span> 趋于零，右边第二项趋于零．又因 <span class="math">\eta</span> 任意，余项之和依概率趋于零．</p>
<div class="folio" id="page-137" data-folio="137"><a href="#page-137">第 137 页</a></div>
<h3 id="section-o-120-17">伊藤公式的积分形式</h3>
<p>各段的函数增量相加，中间项相消，得到 <span class="math">u(t,X_t)-u(0,X_0)</span>，与分割无关．将三项的极限代入，余项之和趋于零．由依概率极限的唯一性，对每个固定的 <span class="stop"><span class="math">t</span>，</span>以概率 <span class="math">1</span> 有</p>
<div class="math display" data-narrow="\begin{aligned} &amp;u(t,X_t)-u(0,X_0)\\ &amp;=\int_0^t\bigl(\partial_ru+b\,\partial_xu +\textcolor{violet}{\tfrac12\sigma^2\,\partial_{xx}u}\bigr)\,dr\\ &amp;\quad+\int_0^t\sigma\,\partial_xu\,dW_r . \end{aligned}">\begin{aligned} u(t,X_t)-u(0,X_0) &amp;=\int_0^t\bigl(\partial_ru+b\,\partial_xu +\textcolor{violet}{\tfrac12\sigma^2\,\partial_{xx}u}\bigr)\,dr\\ &amp;\quad+\int_0^t\sigma\,\partial_xu\,dW_r . \end{aligned}</div>
<p>各个被积函数都在 <span class="math">(r,X_r)</span> 处取值．这就是式（147）．二阶项中的 <span class="math">1/2</span> 来自泰勒展开，<span class="math">\sigma^2</span> 来自位移平方和的极限．</p>
<h3 id="section-o-120-18">带时间因子的平方函数</h3>
<p>回到 <span class="stop"><span class="math">X_r=W_r</span>，</span><span class="math">u(r,x)=e^{-r}x^2</span> 的例子．时刻 <span class="math">r</span> 越早，位移平方的权重 <span class="math">e^{-r}</span> 越大．三个偏导数为</p>
<div class="math display" data-narrow="\begin{gathered}\partial_ru=-e^{-r}x^2,\\ \partial_xu=2e^{-r}x,\\ \partial_{xx}u=2e^{-r}.\end{gathered}">\partial_ru=-e^{-r}x^2,\quad \partial_xu=2e^{-r}x,\quad \partial_{xx}u=2e^{-r}.</div>
<p>代入 <span class="stop"><span class="math">b=0</span>、</span><span class="stop"><span class="math">\sigma=1</span>，</span>得到</p>
<div class="math display">e^{-t}W_t^2=\int_0^t e^{-r}(1-W_r^2)\,dr +2\int_0^t e^{-r}W_r\,dW_r .</div>
<p>取 <span class="stop"><span class="math">t=1</span>．</span>上式中二阶项的贡献是 <span class="math">\int_0^1 e^{-r}\,dr=1-e^{-1}</span>，约为 <span class="stop"><span class="math">0.6321</span>．</span>将 <span class="math">[0,1]</span> 等分为 <span class="math">n</span> 段，二阶项的近似值为</p>
<div class="math display">Q_n=\sum_{j=0}^{n-1}e^{-j/n}(W_{(j+1)/n}-W_{j/n})^2 .</div>
<figure id="ito-demo" aria-label="布朗增量的加权平方和">
<div class="ito-toolbar">
<div class="ito-count" role="group" aria-label="等分段数"><span>段数</span><button type="button" aria-pressed="false">8</button><button type="button" aria-pressed="true">32</button><button type="button" aria-pressed="false">128</button><button type="button" aria-pressed="false">512</button><button type="button" aria-pressed="false">2048</button></div>
<div class="ito-action"><button id="ito-next" type="button">换一条路径</button><button id="ito-reset" type="button">恢复书中示例</button></div>
</div>
<div class="ito-plots">
<div><div>布朗运动在各分点的取值</div><svg viewBox="0 0 314 188" role="img" aria-label="模拟路径"></svg></div>
<div><div>加权平方和的累积值</div><svg viewBox="0 0 314 188" role="img" aria-label="加权平方和与理论极限"></svg></div>
</div>
<div class="ito-est" role="status" aria-atomic="true"></div>
<figcaption>改变段数时，取样点来自同一条模拟路径．紫色阶梯线在每段末尾加上该段的加权平方，绿色虚线为 <span class="stop"><span class="math">1-e^{-r}</span>．</span>加密分割时，单条路径上的误差未必逐次减小．</figcaption>
</figure>
<div class="folio" id="page-138" data-folio="138"><a href="#page-138">第 138 页</a></div>
<h3 id="section-o-120-19">从期望增量求生成元</h3>
<p>对 <span class="math">W_t^2=2\int_0^t W_r\,dW_r+t</span> 取期望，伊藤积分的期望为零，所以 <span class="stop"><span class="math">\E W_t^2=t</span>．</span>每经过一个单位时间，位置平方的期望就增加 <span class="stop"><span class="math">1</span>．</span>若把平方换成 <span class="stop"><span class="math">f</span>，</span>把布朗运动换成一般的扩散过程，期望的变化率还可能取决于出发位置．记 <span class="math">\E_{t,x}</span> 为从时刻 <span class="stop"><span class="math">t</span>、</span>位置 <span class="math">x</span> 出发的期望，<span class="math">\Var_{t,x}</span> 为同一起始条件下的方差．对于光滑且有紧支集的函数 <span class="stop"><span class="math">f</span>，</span>即在某个有界区间外恒为零的光滑函数，考察经过短时间 <span class="math">h</span> 后 <span class="math">f(X_{t+h})</span> 的期望．</p>
<p>伊藤公式中的 <span class="math">u(r,x)=f(x)</span> 与时间无关．从 <span class="math">t</span> 积分到 <span class="stop"><span class="math">t+h</span>，</span>由于 <span class="stop"><span class="math">X_t=x</span>，</span></p>
<div class="math display">f(X_{t+h})-f(x)=\int_t^{t+h}L_rf(X_r)\,dr +\int_t^{t+h}f'(X_r)\sigma(r,X_r)\,dW_r .</div>
<p>在所考虑的时间段内，<span class="math">f'</span> 有紧支集，<span class="math">\sigma</span> 在该支集上有界，因此第二个积分平方可积，期望为零．取期望并除以 <span class="stop"><span class="math">h</span>，</span></p>
<div class="math display">\frac{\E_{t,x}f(X_{t+h})-f(x)}h =\frac1h\int_t^{t+h}\E_{t,x}[L_rf(X_r)]\,dr .</div>
<p>当 <span class="math">r</span> 从右侧趋于 <span class="math">t</span> 时，由路径连续性和有界收敛定理，被积函数趋于 <span class="stop"><span class="math">L_tf(x)</span>．</span>所以右端的时间平均也趋于这个值．这个极限定义了扩散过程在时刻 <span class="math">t</span> 的<strong>生成元</strong>．</p>
<div class="named mainformula"><span class="ename">生成元</span><div class="math display">L_tf(x)=b(t,x)f'(x)+\tfrac12a(t,x)f''(x).</div><span class="number">(148)</span></div>
<h3 id="section-o-120-20">位移的前两个矩</h3>
<p>用一次和二次多项式检验生成元，可以从短时间位移的均值和方差求出漂移和局部方差率．从固定点 <span class="math">x</span> 出发，在前面的线性增长条件下，解在有限时段内四阶矩有界．因此对下面两个多项式，伊藤积分仍平方可积，时间平均的极限也成立．</p>
<div class="math display" data-narrow="\begin{aligned} f_1(y)&amp;=y-x,\\ L_tf_1(y)&amp;=b(t,y),\\ f_2(y)&amp;=(y-x)^2,\\ L_tf_2(y)&amp;=2(y-x)b(t,y)+a(t,y). \end{aligned}">\begin{aligned} f_1(y)&amp;=y-x,&amp; L_tf_1(y)&amp;=b(t,y),\\ f_2(y)&amp;=(y-x)^2,&amp;L_tf_2(y)&amp;=2(y-x)b(t,y)+a(t,y). \end{aligned}</div>
<p>在起点 <span class="math">y=x</span> 代入，令 <span class="math">\Delta X=X_{t+h}-x</span>，便得到</p>
<div class="named lineeq"><span class="ename">短时间位移</span><div class="math display" data-narrow="\begin{gathered}\E_{t,x}\Delta X=b(t,x)h+o(h),\\[4pt] \E_{t,x}[(\Delta X)^2]=a(t,x)h+o(h).\end{gathered}">\E_{t,x}\Delta X=b(t,x)h+o(h),\qquad \E_{t,x}[(\Delta X)^2]=a(t,x)h+o(h).</div><span class="number">(149)</span></div>
<p>均值的平方为 <span class="stop"><span class="math">O(h^2)</span>，</span>减去它不改变二阶矩的一阶项．因此 <span class="math">a(t,x)</span> 是位移方差除以时间长度后的极限，称为局部方差率．</p>
<div class="folio" id="page-139" data-folio="139"><a href="#page-139">第 139 页</a></div>
<h3 id="section-o-120-21">从生成元到密度的前向方程</h3>
<p>对有限状态马尔可夫链，<span class="math">pQf</span> 可以写为 <span class="stop"><span class="math">p(Qf)</span>，</span>也可以写为 <span class="stop"><span class="math">(pQ)f</span>．</span>前一种算法让生成元作用于函数，后一种算法让它作用于分布．在实轴上，已经知道怎样由 <span class="math">L_tf</span> 求 <span class="math">\E f(X_t)</span> 的变化率．要单独求出密度的变化率，就须把 <span class="math">f</span> 的导数转移到其他因子上．</p>
<p>设 <span class="math">X_t</span> 在 <span class="math">t&gt;0</span> 时有密度 <span class="stop"><span class="math">\rho(t,x)</span>．</span>对任意光滑紧支集函数 <span class="stop"><span class="math">f</span>，</span>先按 <span class="math">X_t</span> 的分布对期望增量公式求平均，再取时间导数，得</p>
<div class="named lineeq"><span class="ename">弱形式</span><div class="math display">\frac{d}{dt}\int_\R f\rho\,dx =\int_\R\bigl(bf'+\tfrac12af''\bigr)\rho\,dx.</div><span class="number">(150)</span></div>
<p>这里 <span class="math">b,a,\rho</span> 在 <span class="math">(t,x)</span> 处取值，撇号表示空间导数．等式只用到 <span class="math">f</span> 的导数，因而在密度的导数尚未确定时也能使用．</p>
<p>假设 <span class="math">\partial_t\rho</span>、<span class="math">\partial_x(b\rho)</span>、<span class="math">\partial_x(a\rho)</span> 和 <span class="math">\partial_{xx}(a\rho)</span> 连续．在左端，<span class="math">f</span> 的支集有界，可将时间导数移入积分号．右端的一阶项作一次分部积分，二阶项作两次．由于 <span class="math">f</span> 与 <span class="math">f'</span> 在充分远处都为零，各次分部积分的边界项均消失．</p>
<div class="math display">\begin{aligned} \int_\R f'b\rho\,dx&amp;=-\int_\R f\,\partial_x(b\rho)\,dx,\\ \int_\R f''a\rho\,dx&amp;=-\int_\R f'\,\partial_x(a\rho)\,dx\\ &amp;=\int_\R f\,\partial_{xx}(a\rho)\,dx. \end{aligned}</div>
<p>代回弱形式，得到</p>
<div class="math display">\int_\R f\left[\partial_t\rho+\partial_x(b\rho) -\tfrac12\partial_{xx}(a\rho)\right]dx=0 .</div>
<p>方括号内的连续函数若在某点为正，就会在一个小区间内为正．在其中取非负且不恒为零的光滑紧支集函数 <span class="stop"><span class="math">f</span>，</span>积分就会为正．同理可排除负值．这就得到福克与普朗克方程．</p>
<div class="named mainformula"><span class="ename">前向方程</span><div class="math display">\partial_t\rho=L_t^*\rho=-\partial_x(b\rho)+\tfrac12\partial_{xx}(a\rho).</div><span class="number">(151)</span></div>
<p>由 <span class="math">\int (L_tf)\rho\,dx=\int f(L_t^*\rho)\,dx</span>，称 <span class="math">L_t^*</span> 为 <span class="math">L_t</span> 关于 <span class="math">dx</span> 的形式伴随算子．当 <span class="math">a</span> 随位置改变时，二阶导数作用于乘积 <span class="stop"><span class="math">a\rho</span>．</span>取 <span class="stop"><span class="math">b=0</span>、</span><span class="stop"><span class="math">a=1</span>，</span>就得到本讲开头的热方程．若 <span class="math">b=\sigma=0</span> 且初值固定，分布始终是点质量，此时没有通常意义下的密度．</p>
<div class="folio" id="page-140" data-folio="140"><a href="#page-140">第 140 页</a></div>
<h3 id="section-o-120-22">给定终值的后向方程</h3>
<p>若只求终止时刻 <span class="math">T</span> 的平均报酬，可以直接计算条件期望，省去求整个密度的步骤．设终值为 <span class="stop"><span class="math">g(X_T)</span>．</span>已知时刻 <span class="math">s</span> 的位置为 <span class="stop"><span class="math">x</span>，</span>记 <span class="math">u(s,x)=\E_{s,x}g(X_T)</span>．例如 <span class="stop"><span class="math">X_t=W_t</span>，</span><span class="math">g(x)=x^2</span> 时，剩余位移服从 <span class="stop"><span class="math">N(0,T-s)</span>，</span>所以</p>
<div class="math display">u(s,x)=\E[(x+W_T-W_s)^2]=x^2+T-s .</div>
<p>在 <span class="math">s=T</span> 时，<span class="stop"><span class="math">u(T,x)=x^2</span>．</span>若将出发时刻推迟 <span class="stop"><span class="math">h</span>，</span>出发位置保持为 <span class="stop"><span class="math">x</span>，</span>剩余位移的方差就少了 <span class="stop"><span class="math">h</span>，</span>预测值也减少 <span class="stop"><span class="math">h</span>．</span>在 <span class="math">s&lt;T</span> 时，<span class="math">\partial_su=-1</span>，<span class="math">\partial_{xx}u=2</span>，于是 <span class="math">\partial_su+\tfrac12\partial_{xx}u=0</span>．</p>
<p>一般地，对 <span class="math">0&lt;h&lt;T-s</span>，先根据 <span class="math">X_{s+h}</span> 预测终值，再根据 <span class="math">X_s=x</span> 取期望．由马尔可夫性，一旦给定 <span class="stop"><span class="math">X_{s+h}</span>，</span>更早的状态不再改变终值的条件期望．应用条件期望的塔式性质得</p>
<div class="named lineeq"><span class="ename">两次预测</span><div class="math display">u(s,x)=\E_{s,x}[u(s+h,X_{s+h})].</div><span class="number">(152)</span></div>
<p>设 <span class="math">u</span> 的一阶时间导数和一、二阶空间导数连续，且这些函数和 <span class="math">u</span> 至多呈多项式增长．从固定点出发的解在有限时段内各阶矩有界，因而伊藤公式中的随机积分期望为零．在 <span class="math">[s,s+h]</span> 上取期望，得到</p>
<div class="math display">0=\E_{s,x}[u(s+h,X_{s+h})]-u(s,x) =\int_s^{s+h}\E_{s,x}[(\partial_r u+L_r u)(r,X_r)]\,dr .</div>
<p>与求生成元时一样，除以 <span class="math">h</span> 后令 <span class="math">h</span> 趋于零．时间平均的极限就是被积函数在起点的值，所以</p>
<div class="named mainformula"><span class="ename">后向方程</span><div class="math display">\partial_su+L_su=0,\qquad u(T,x)=g(x).</div><span class="number">(153)</span></div>
<p>前向方程从初始密度求以后的密度．后向方程从已知的函数 <span class="math">g</span> 求较早时刻的预测函数．两者可用同一个期望核对．若可在积分号下求导，且分部积分时边界项消失，则</p>
<div class="math display">\frac d{ds}\int_\R u\rho\,dx =\int_\R(-\rho L_su+uL_s^*\rho)\,dx=0 .</div>
<p>所以 <span class="math">\int u(s,x)\rho(s,x)\,dx</span> 与 <span class="math">s</span> 无关．在 <span class="math">s=T</span> 代入终值条件，就得到 <span class="stop"><span class="math">\E g(X_T)</span>．</span>例如，从原点出发的布朗运动满足 <span class="stop"><span class="math">\E W_s^2=s</span>．</span>将预测值 <span class="math">x^2+T-s</span> 按时刻 <span class="math">s</span> 的分布取平均，得到 <span class="stop"><span class="math">s+T-s=T</span>，</span>正好等于 <span class="stop"><span class="math">\E W_T^2</span>．</span></p>
<div class="folio" id="page-141" data-folio="141"><a href="#page-141">第 141 页</a></div>
<h3 id="section-o-120-23">区间内的概率与边界条件</h3>
<p>区间内概率的增减取决于概率从两个端点流入和流出的速率．前向方程的右端是一个空间导数．将它写成 <span class="math">\partial_t\rho=-\partial_xJ</span>，其中</p>
<div class="named mainformula"><span class="ename">概率流</span><div class="math display">J=b\rho-\tfrac12\partial_x(a\rho).</div><span class="number">(154)</span></div>
<p>规定从左向右为正方向．在 <span class="math">[\ell,r]</span> 上积分，由微积分基本定理得</p>
<div class="math display">\frac{d}{dt}\int_\ell^r\rho(t,x)\,dx =-\int_\ell^r\partial_xJ(t,x)\,dx=J(t,\ell)-J(t,r).</div>
<p>左端点处向右的流量增加区间内的概率，右端点处向右的流量减少区间内的概率．</p>
<h4>从原点出发的布朗运动</h4>
<p>对布朗运动，可以用两个端点的概率流求出区间 <span class="math">[-1,1]</span> 内概率的变化率．取 <span class="stop"><span class="math">b=0</span>，</span><span class="stop"><span class="math">a=1</span>，</span><span class="math">\rho(t,x)=G_t(x)</span>，由 <span class="math">\partial_xG_t(x)=-xG_t(x)/t</span>，得 <span class="math">J(t,x)=xG_t(x)/(2t)</span>．在 <span class="math">[-1,1]</span> 两端，<span class="stop"><span class="math">J(t,-1)&lt;0</span>，</span><span class="stop"><span class="math">J(t,1)&gt;0</span>．</span>由于热核是偶函数，</p>
<div class="math display">\frac d{dt}\P(-1\le W_t\le 1)=-\frac{G_t(1)}{t}.</div>
<p>当 <span class="math">t=1</span> 时，变化率为 <span class="math">-e^{-1/2}/\sqrt{2\pi}\approx-0.242</span>．</p>
<h3 id="section-o-120-24">反射与吸收</h3>
<p>上述布朗运动离开 <span class="math">[-1,1]</span> 后仍可返回．若要计算截至 <span class="math">t</span> 从未离开区间内部的概率，就应在首次到达端点时停止计数．边界处的处理方式决定了密度所满足的条件．以下假设端点附近系数光滑且 <span class="stop"><span class="math">a&gt;0</span>．</span>反射边界禁止概率穿过端点，故 <span class="stop"><span class="math">J=0</span>．</span>若两端都反射，区间内的总概率不变．</p>
<p>若过程到达端点就终止，则该端点处取 <span class="stop"><span class="math">\rho=0</span>．</span>内部密度的积分是尚未被吸收的概率．若把已吸收的路径记在端点上，计算总概率时还要加上端点处的概率质量．</p>
<p>在有限区间上，前向方程与后向方程的分部积分还会产生边界项．由 <span class="math">J=b\rho-\tfrac12\partial_x(a\rho)</span> 得</p>
<div class="math display">\int_\ell^r \rho L_tu\,dx =\int_\ell^r u L_t^*\rho\,dx+ \left[uJ+\tfrac12a\rho\,\partial_xu\right]_\ell^r .</div>
<p>反射端点的后向条件为 <span class="math">\partial_xu=0</span>，与 <span class="math">J=0</span> 一起使方括号内两项都为零．若终止后收益为零，则在吸收端点取 <span class="stop"><span class="math">u=\rho=0</span>，</span>两项同样消失．</p>
<div class="folio" id="page-142" data-folio="142"><a href="#page-142">第 142 页</a></div>
<h3 id="section-o-120-25">位置不同的局部方差率</h3>
<p>在 <span class="math">[0,1]</span> 上，设两端反射，内部漂移为零，局部方差率为 <span class="stop"><span class="math">a(x)=(1+x)^2</span>．</span>比较分布保持不变时，位置落在左、右两个半区间的概率．若初始密度 <span class="math">\pi</span> 使以后各时刻的密度始终等于 <span class="stop"><span class="math">\pi</span>，</span>称 <span class="math">\pi</span> 为平稳密度．</p>
<p>此时 <span class="math">\partial_t\rho=0</span>，由前向方程得 <span class="math">\partial_xJ=0</span>．所以概率流在整个区间上是同一个常数．由反射边界条件，<span class="stop"><span class="math">J(0)=0</span>，</span>这个常数为零．代入 <span class="math">b=0</span> 后，得到</p>
<div class="math display">0=J(x)=-\tfrac12\frac d{dx}[(1+x)^2\pi(x)] .</div>
<p>可见 <span class="math">(1+x)^2\pi(x)</span> 也等于常数，记作 <span class="stop"><span class="math">C</span>．</span>归一化给出</p>
<div class="math display">1=C\int_0^1\frac{dx}{(1+x)^2} =C\left[-\frac1{1+x}\right]_0^1=\frac C2 .</div>
<p>因此 <span class="math">\pi(x)=2/(1+x)^2</span>．在两个长度相同的区间内，局部方差率较小的一侧有较大的平稳概率．</p>
<figure><button type="button" class="drawing" aria-label="放大扩散过程与概率密度插图"><img width="990" height="288" style="max-width:95.7%" loading="lazy" decoding="async" src="fig/o-3.svg" data-day="fig/o-3.svg" data-night="fig/o-3-night.svg" alt="扩散过程与概率密度插图"></button><figcaption><b>图 67</b> 左图为单位时间的局部方差，右图为平稳密度．两者的乘积恒为 <span class="stop"><span class="math">2</span>．</span>平稳时，左半区间的概率为 <span class="stop"><span class="math">2/3</span>，</span>右半区间的概率为 <span class="stop"><span class="math">1/3</span>．</span></figcaption></figure>
<p>对平稳密度积分，左半区间的概率为</p>
<div class="math display">\int_0^{1/2}\frac{2}{(1+x)^2}\,dx =2\left(1-\frac{1}{1+1/2}\right)=\frac23 .</div>
<p>右半区间的概率为 <span class="stop"><span class="math">1-2/3=1/3</span>．</span>若误将概率流的第二项写成 <span class="stop"><span class="math">-a\pi'/2</span>，</span>就会推得 <span class="math">\pi</span> 为常数．把均匀密度 <span class="math">\pi=1</span> 代回正确的公式，结果为</p>
<div class="math display">J(x)=-\tfrac12\frac d{dx}(1+x)^2=-(1+x).</div>
<p>它在两个端点都非零，不满足反射边界条件．</p>
<p>在整条实轴上，指向原点的漂移也能产生平稳分布．例如，取 <span class="stop"><span class="math">b(x)=-x</span>，</span><span class="stop"><span class="math">a=2</span>，</span>零概率流条件为 <span class="stop"><span class="math">\pi'=-x\pi</span>，</span>标准正态密度恰好满足它．</p>
<div class="folio" id="page-143" data-folio="143"><a href="#page-143">第 143 页</a></div>
<h3 id="section-o-120-26">线性漂移与平稳正态分布</h3>
<p>从固定点出发，也能得到上述平稳分布作为极限．奥恩斯坦与乌伦贝克过程（OU 过程）满足 <span class="math">dX_t=-X_t\,dt+\sqrt2\,dW_t</span>．设 <span class="stop"><span class="math">X_0=x_0</span>．</span>对 <span class="math">e^tX_t</span> 用伊藤公式，得 <span class="math">d(e^tX_t)=e^tX_t\,dt+e^t\,dX_t</span>．代入 <span class="stop"><span class="math">dX_t</span>，</span>两项漂移相消，余下 <span class="math">\sqrt2 e^t\,dW_t</span>．从 <span class="math">0</span> 积分到 <span class="stop"><span class="math">t</span>，</span>再乘以 <span class="stop"><span class="math">e^{-t}</span>，</span>得到</p>
<div class="math display">X_t=e^{-t}x_0+\sqrt2\int_0^t e^{-(t-r)}\,dW_r .</div>
<p>被积函数是确定的，左端点和是独立正态增量的线性组合．这些和均方收敛，方差由伊藤等距公式趋于</p>
<div class="math display">2\int_0^t e^{-2(t-r)}\,dr=\bigl[e^{-2(t-r)}\bigr]_0^t=1-e^{-2t}.</div>
<p>所以积分项服从中心正态分布，<span class="math">X_t</span> 的分布为 <span class="math">N(e^{-t}x_0,1-e^{-2t})</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大扩散过程与概率密度插图"><img width="1014" height="294" style="max-width:98.0%" loading="lazy" decoding="async" src="fig/o-4.svg" data-day="fig/o-4.svg" data-night="fig/o-4-night.svg" alt="扩散过程与概率密度插图"></button><figcaption><b>图 68</b> 从 <span class="math">2</span> 出发，时刻 <span class="math">\log 2</span> 和 <span class="math">\log 4</span> 的均值分别为 <span class="math">1</span> 和 <span class="stop"><span class="math">1/2</span>，</span>方差分别为 <span class="math">3/4</span> 和 <span class="stop"><span class="math">15/16</span>．</span>虚线标出各分布的均值．</figcaption></figure>
<p>若 <span class="stop"><span class="math">x_0=2</span>，</span>密度在 <span class="math">x=2e^{-t}</span> 处取最大值．该处 <span class="math">\partial_x\rho=0</span>，故 <span class="math">J=-2e^{-t}\rho&lt;0</span>．当 <span class="math">t</span> 趋于无穷时，分布趋于 <span class="stop"><span class="math">N(0,1)</span>．</span></p>
<p>若初值服从 <span class="math">N(0,1)</span> 且与 <span class="math">W</span> 独立，显式解中两项独立，方差之和为 <span class="math">e^{-2t}+1-e^{-2t}=1</span>．所以初始分布保持不变，平稳时 <span class="math">J=-x\pi-\pi'=0</span>．</p>
<h3 class="tasks" id="tasks-o">习题<a href="#page-192">查看解答</a></h3>
<div class="question" id="task-o-1"><a href="#answer-o-1" aria-label="第 1 题解答">1</a><div>设向右、向左的跳跃速率分别为 <span class="math">(1+h)/(2h^2)</span> 和 <span class="stop"><span class="math">(1-h)/(2h^2)</span>，</span><span class="stop"><span class="math">0&lt;h&lt;1</span>．</span>求从零出发时 <span class="math">X_t^{(h)}</span> 的均值、方差及 <span class="math">h</span> 趋于零时的分布极限．</div></div>
<div class="question" id="task-o-2"><a href="#answer-o-2" aria-label="第 2 题解答">2</a><div>设 <span class="math">dX_t=dt+2\,dW_t</span>．求 <span class="math">u(s,x)=\E_{s,x}[X_T^2]</span>，验证后向方程和终值条件．</div></div>
<div class="question" id="task-o-3"><a href="#answer-o-3" aria-label="第 3 题解答">3</a><div>将反射区间 <span class="math">[0,1]</span> 上的局部方差改为 <span class="stop"><span class="math">a(x)=1+x</span>，</span>仍取 <span class="stop"><span class="math">b=0</span>．</span>求平稳密度与平稳时落在左半区间的概率．</div></div>
</div><div class="turn">
<a class="prev" href="#page-119">柯尔莫哥洛夫前向与后向方程</a>
<a class="next" href="#page-144">扩散过程的时间反演</a>
</div></section>
<section id="chapter-144" data-title="扩散过程的时间反演" class="chapter lecture" style="--day:#075A94;--night:#7BCEFF">
<div id="page-144" class="banner" data-folio="144" style="background-image:url(banners/p.webp)"><p>随机过程篇　·　144 至 155 页</p><h2>扩散过程的时间反演</h2></div>
<div class="bodytext">
<p>已知起点，转移矩阵给出终点的分布．若已知终点，推断起点时还须考虑各状态原有的概率．取一条转移矩阵对称的两状态链，设</p>
<div class="math display" data-narrow="\begin{gathered}p(0)=\bigl(\tfrac34,\tfrac14\bigr),\\[4pt] P=\begin{pmatrix}3/4&amp;1/4\\1/4&amp;3/4\end{pmatrix}.\end{gathered}">p(0)=\bigl(\tfrac34,\tfrac14\bigr),\qquad P=\begin{pmatrix}3/4&amp;1/4\\1/4&amp;3/4\end{pmatrix}.</div>
<p>记 <span class="math">A_{ij}=\P(X_0=i,X_1=j)</span>．由乘法公式，<span class="math">A_{ij}=p_i(0)P_{ij}</span>．例如 <span class="math">A_{01}=(3/4)(1/4)=3/16</span>．各列求和得到时刻 <span class="math">1</span> 的分布．</p>
<div class="named lineeq"><span class="ename">联合分布</span><div class="math display" data-narrow="\begin{gathered}A=\frac1{16}\begin{pmatrix}9&amp;3\\1&amp;3\end{pmatrix},\\[4pt] p(1)=\bigl(\tfrac{10}{16},\tfrac6{16}\bigr).\end{gathered}">A=\frac1{16}\begin{pmatrix}9&amp;3\\1&amp;3\end{pmatrix},\qquad p(1)=\bigl(\tfrac{10}{16},\tfrac6{16}\bigr).</div><span class="number">(155)</span></div>
<p>给定起点 <span class="stop"><span class="math">X_0=1</span>，</span>终点为 <span class="math">0</span> 的概率是 <span class="math">(1/16)/(4/16)=1/4</span>．给定终点 <span class="stop"><span class="math">X_1=1</span>，</span>起点为 <span class="math">0</span> 的概率是 <span class="math">(3/16)/(6/16)=1/2</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大扩散过程的时间反演插图"><img width="1092" height="318" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/p-1.svg" data-day="fig/p-1.svg" data-night="fig/p-1-night.svg" alt="扩散过程的时间反演插图"></button><figcaption><b>图 69</b> 每格代表 <span class="math">1/16</span> 的概率．已知 <span class="math">X_0=1</span> 时，四格中有一格表示 <span class="stop"><span class="math">10</span>．</span>已知 <span class="math">X_1=1</span> 时，六格中有三格表示 <span class="stop"><span class="math">01</span>．</span></figcaption></figure>
<p>由较晚的状态 <span class="math">j</span> 反推较早的状态 <span class="stop"><span class="math">i</span>．</span>当 <span class="math">p_j(1)&gt;0</span> 时，</p>
<div class="math display">\bar P_{ji}=\P(X_0=i\mid X_1=j) =\frac{A_{ij}}{\sum_k A_{kj}}=\frac{p_i(0)P_{ij}}{p_j(1)}.</div>
<p>例如，矩阵 <span class="math">A</span> 的第一列除以列和 <span class="stop"><span class="math">10/16</span>，</span>得到 <span class="math">9/10</span> 和 <span class="stop"><span class="math">1/10</span>．</span>这两个数是反向矩阵的第一行．对第二列作同样计算，得</p>
<div class="named mainformula"><span class="ename">反向转移矩阵</span><div class="math display">\bar P=\begin{pmatrix}9/10&amp;1/10\\1/2&amp;1/2\end{pmatrix}.</div><span class="number">(156)</span></div>
<p>保持 <span class="math">P</span> 不变，将初始分布改为 <span class="stop"><span class="math">(1/2,1/2)</span>，</span>则 <span class="stop"><span class="math">A=P/2</span>，</span>两列的和均为 <span class="stop"><span class="math">1/2</span>．</span>这时 <span class="math">\bar P=P^{\mathsf T}=P</span>．同一个 <span class="math">P</span> 对应了两种反向转移．</p>
<div class="folio" id="page-145" data-folio="145"><a href="#page-145">第 145 页</a></div>
<h3 id="section-p-137-1">反向时钟与转移密度</h3>
<p>连续观察多步时，即使正向转移矩阵始终相同，每一步的起点分布也可能不同．倒序观察时须用各步实际的起点分布重新计算转移概率．对于连续状态，把联合概率表换成联合密度即可．设 <span class="math">X_t</span> 是马尔可夫过程，固定终止时刻 <span class="stop"><span class="math">T</span>．</span>把原路径按相反次序排列，得到<strong>时间反演</strong>过程</p>
<div class="math display">Y_s=X_{T-s},\qquad 0\le s\le T .</div>
<p>反向时间 <span class="math">s</span> 从零开始增加，<span class="stop"><span class="math">Y_0=X_T</span>，</span><span class="stop"><span class="math">Y_T=X_0</span>．</span>记 <span class="stop"><span class="math">t=T-s</span>，</span>则 <span class="stop"><span class="math">Y_s=X_t</span>，</span><span class="math">Y_{s+h}=X_{t-h}</span>．例如 <span class="math">T=2</span> 时，<span class="math">Y_0,Y_1,Y_2</span> 依次是 <span class="stop"><span class="math">X_2,X_1,X_0</span>．</span></p>
<p>记 <span class="math">X_t</span> 的密度为 <span class="stop"><span class="math">\rho(t,x)</span>．</span>给定 <span class="math">X_r=y</span> 时，<span class="math">X_t</span> 的条件密度记为 <span class="stop"><span class="math">k_{r,t}(y,x)</span>，</span>其中 <span class="stop"><span class="math">r&lt;t</span>．</span>对于 <span class="stop"><span class="math">0&lt;h\le t</span>，</span>两个时刻的联合密度和较晚时刻的边缘密度分别为</p>
<div class="math display" data-narrow="\begin{gathered}A(y,x)=\rho(t-h,y)k_{t-h,t}(y,x),\\[4pt] \rho(t,x)=\int_\R A(y,x)\,dy .\end{gathered}">A(y,x)=\rho(t-h,y)k_{t-h,t}(y,x),\qquad \rho(t,x)=\int_\R A(y,x)\,dy .</div>
<p>在有限状态的例子中，联合概率的一列除以列和，得到反向转移的一行．现在固定 <span class="stop"><span class="math">x</span>，</span>用积分代替列和．对满足 <span class="math">\rho(t,x)&gt;0</span> 的几乎所有 <span class="stop"><span class="math">x</span>，</span>得到 <span class="math">Y_{s+h}</span> 在给定 <span class="math">Y_s=x</span> 时的密度</p>
<div class="named mainformula"><span class="ename">反向转移密度</span><div class="math display">\bar k_{s,s+h}(x,y) =\frac{\rho(t-h,y)\,k_{t-h,t}(y,x)}{\rho(t,x)}.</div><span class="number">(157)</span></div>
<p>关于 <span class="math">y</span> 积分，分子恰好给出分母，故反向密度的积分为 <span class="stop"><span class="math">1</span>．</span></p>
<h3 id="section-p-137-2">连续两步的反向转移</h3>
<p>从 <span class="math">X_2</span> 推断 <span class="stop"><span class="math">X_1</span>，</span>再从 <span class="math">X_1</span> 推断 <span class="stop"><span class="math">X_0</span>，</span>第二步只用到了 <span class="stop"><span class="math">X_1</span>．</span>检验这样计算是否遗漏了 <span class="math">X_2</span> 所提供的信息，可以比较三次观察的联合密度．取 <span class="stop"><span class="math">T=2</span>，</span>记 <span class="math">X_0,X_1,X_2</span> 的取值为 <span class="stop"><span class="math">z,y,x</span>．</span>从末时刻的密度出发，连续乘以两个反向转移密度，</p>
<div class="math display">\begin{aligned} &amp;\rho(2,x)\frac{\rho(1,y)k_{1,2}(y,x)}{\rho(2,x)} \frac{\rho(0,z)k_{0,1}(z,y)}{\rho(1,y)}\\ &amp;\qquad =\rho(0,z)k_{0,1}(z,y)k_{1,2}(y,x). \end{aligned}</div>
<p>右端正是三个时刻的联合密度．对任意有限个时刻，各中间密度都以同样的方式相消．因此倒序的联合密度可按相邻两时刻的转移密度分解，<span class="math">Y</span> 也具有马尔可夫性．</p>
<div class="folio" id="page-146" data-folio="146"><a href="#page-146">第 146 页</a></div>
<h3 id="section-p-137-3">由两个正态密度求后验分布</h3>
<p>布朗运动每段位移的均值为零．若已知时刻 <span class="math">2</span> 的位置为 <span class="stop"><span class="math">3</span>，</span>倒推一步时的平均位移却可以不为零．设 <span class="stop"><span class="math">X_t=X_0+W_t</span>，</span>其中 <span class="math">W</span> 是标准布朗运动，<span class="math">X_0\sim N(0,1)</span> 与 <span class="math">W</span> 独立．取 <span class="stop"><span class="math">T=2</span>，</span>则 <span class="math">X_1=X_0+W_1</span> 的方差为 <span class="stop"><span class="math">2</span>．</span>又因为</p>
<div class="math display">X_2=X_1+(W_2-W_1),</div>
<p>后一个增量独立于 <span class="stop"><span class="math">X_1</span>，</span>方差为 <span class="stop"><span class="math">1</span>．</span>所以 <span class="math">X_2\sim N(0,3)</span>，而给定 <span class="math">X_1=y</span> 时，<span class="math">X_2</span> 服从 <span class="stop"><span class="math">N(y,1)</span>．</span></p>
<p>现在给定 <span class="math">X_2=3</span> 求 <span class="math">X_1</span> 的分布．<span class="math">X_1</span> 原来的密度称为先验密度．在 <span class="math">X_2</span> 的条件密度中固定观测值 <span class="stop"><span class="math">3</span>，</span>将所得表达式看作 <span class="math">y</span> 的函数，称为似然函数．用热核 <span class="math">G_t</span> 表示均值为零、方差为 <span class="math">t</span> 的正态密度，贝叶斯公式给出</p>
<div class="named lineeq"><span class="ename">后验密度</span><div class="math display">\bar k_{0,1}(3,y) =\frac{\textcolor{cobalt}{G_2(y)}\,\textcolor{teal}{G_1(3-y)}}{G_3(3)}.</div><span class="number">(158)</span></div>
<p>分母与 <span class="math">y</span> 无关．要识别后验分布，只需将分子中两个指数的和配方，</p>
<div class="math display">\frac{y^2}4+\frac{(3-y)^2}2 =\frac34(y^2-4y+6)=\frac34(y-2)^2+\frac32 .</div>
<p>所以后验密度正比于 <span class="math">e^{-3(y-2)^2/4}</span>．与正态密度中的 <span class="math">(y-m)^2/(2v)</span> 比较，得 <span class="stop"><span class="math">m=2</span>，</span><span class="stop"><span class="math">1/(2v)=3/4</span>，</span>即 <span class="stop"><span class="math">v=2/3</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大扩散过程的时间反演插图"><img width="1056" height="330" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/p-2.svg" data-day="fig/p-2.svg" data-night="fig/p-2-night.svg" alt="扩散过程的时间反演插图"></button><figcaption><b>图 70</b> 蓝线以 <span class="math">0</span> 为中心，绿线以 <span class="math">3</span> 为中心．两者相乘再归一化得到红线．绿线对应的方差较小，条件均值 <span class="math">2</span> 离 <span class="math">3</span> 较近．</figcaption></figure>
<p>对任意观测值 <span class="stop"><span class="math">x</span>，</span>同样配方得到</p>
<div class="math display">X_1\mid X_2=x\sim N(2x/3,\,2/3).</div>
<p>事件 <span class="math">\{X_2=3\}</span> 的概率为零．密度比给出的条件密度关于 <span class="math">x</span> 连续，且 <span class="stop"><span class="math">G_3(3)&gt;0</span>．</span>代入 <span class="stop"><span class="math">x=3</span>，</span>反向一步的平均位移为 <span class="stop"><span class="math">2-3=-1</span>．</span></p>
<div class="folio" id="page-147" data-folio="147"><a href="#page-147">第 147 页</a></div>
<h3 id="section-p-137-4">从高斯转移求反向漂移</h3>
<p>给定 <span class="stop"><span class="math">X_2=3</span>，</span>倒推一步的平均位移为 <span class="stop"><span class="math">-1</span>．</span>在同一模型中，把观测间隔缩短为 <span class="stop"><span class="math">h</span>，</span>再求条件平均位移与 <span class="math">h</span> 之比的极限，就得到反向漂移．取 <span class="stop"><span class="math">t=2-s</span>，</span><span class="stop"><span class="math">Y_s=X_t</span>，</span><span class="stop"><span class="math">0&lt;h\le t</span>，</span>记 <span class="stop"><span class="math">q=1+t=3-s</span>．</span>此时 <span class="math">X_t</span> 的方差为 <span class="stop"><span class="math">q</span>，</span>较早时刻 <span class="math">X_{t-h}</span> 的方差为 <span class="stop"><span class="math">q-h</span>，</span>最后一段增量的方差为 <span class="stop"><span class="math">h</span>．</span>给定 <span class="stop"><span class="math">X_t=x</span>，</span><span class="math">X_{t-h}</span> 的后验密度正比于 <span class="math">G_{q-h}(y)G_h(x-y)</span>．配方得</p>
<div class="math display">\frac{y^2}{q-h}+\frac{(x-y)^2}h =\frac{x^2}q+\frac{q}{h(q-h)} \left(y-\frac{q-h}{q}x\right)^2 .</div>
<p>第一项对 <span class="math">y</span> 是常数．第二项中平方的系数为条件方差的倒数，故</p>
<div class="named mainformula"><span class="ename">反向一步</span><div class="math display">Y_{s+h}\mid Y_s=x\sim N\!\left(\frac{q-h}{q}x,\frac{h(q-h)}q\right).</div><span class="number">(159)</span></div>
<p>从条件均值中减去当前位置 <span class="stop"><span class="math">x</span>，</span>得到平均位移 <span class="stop"><span class="math">-hx/q</span>．</span>因此</p>
<div class="math display" data-narrow="\begin{gathered}\frac{\E[Y_{s+h}-Y_s\mid Y_s=x]}h=-\frac xq,\\[4pt] \frac{\Var(Y_{s+h}\mid Y_s=x)}h=1-\frac hq.\end{gathered}">\frac{\E[Y_{s+h}-Y_s\mid Y_s=x]}h=-\frac xq,\qquad \frac{\Var(Y_{s+h}\mid Y_s=x)}h=1-\frac hq.</div>
<p>令 <span class="math">h</span> 趋于零，反向漂移为 <span class="stop"><span class="math">-x/(3-s)</span>，</span>局部方差率为 <span class="stop"><span class="math">1</span>．</span>考虑具有这两个系数的方程，</p>
<div class="named lineeq"><span class="ename">反向扩散</span><div class="math display" data-narrow="\begin{gathered}dY_s=-\frac{Y_s}{3-s}\,ds+d\bar W_s,\\[4pt] Y_0\sim N(0,3).\end{gathered}">dY_s=-\frac{Y_s}{3-s}\,ds+d\bar W_s,\qquad Y_0\sim N(0,3).</div><span class="number">(160)</span></div>
<p>这里 <span class="math">\bar W</span> 是与初值独立的标准布朗运动．为核对完整的转移分布，对 <span class="math">Y_s/(3-s)</span> 使用乘积公式，</p>
<div class="math display">d\left(\frac{Y_s}{3-s}\right)=\frac{dY_s}{3-s} +\frac{Y_s}{(3-s)^2}\,ds=\frac{d\bar W_s}{3-s}.</div>
<p>积分得</p>
<div class="math display">\frac{Y_{s+h}}{q-h}=\frac{Y_s}{q}+\int_s^{s+h}\frac{d\bar W_r}{3-r}.</div>
<p>积分与 <span class="math">Y_s</span> 独立，服从中心正态分布．由伊藤等距公式，其方差为</p>
<div class="math display">\int_s^{s+h}\frac{dr}{(3-r)^2}=\frac1{q-h}-\frac1q.</div>
<p>等式两边乘以 <span class="stop"><span class="math">q-h</span>，</span>得到 <span class="stop"><span class="math">Y_{s+h}</span>．</span>给定 <span class="stop"><span class="math">Y_s=x</span>，</span>第一项为常数 <span class="stop"><span class="math">(q-h)x/q</span>，</span>第二项均值为零，故条件方差为</p>
<div class="math display">(q-h)^2\left(\frac1{q-h}-\frac1q\right) =(q-h)^2\frac h{q(q-h)}=\frac{h(q-h)}q .</div>
<p>两种构造的初始分布和转移分布相同，故有限维分布相同．取 <span class="stop"><span class="math">s=0</span>、</span><span class="stop"><span class="math">h=1</span>、</span><span class="stop"><span class="math">x=3</span>，</span>就得到上页的 <span class="stop"><span class="math">N(2,2/3)</span>．</span></p>
<div class="folio" id="page-148" data-folio="148"><a href="#page-148">第 148 页</a></div>
<h3 id="section-p-137-5">两次条件期望与反向生成元</h3>
<p>上例中，正向漂移为零，反向漂移为 <span class="stop"><span class="math">-x/(1+t)</span>．</span>这个式子恰好等于正向密度 <span class="math">G_{1+t}(x)</span> 的对数导数．一般扩散的转移密度往往没有显式公式，仍可由正向密度和生成元求出反向漂移．考虑实轴上的扩散 <span class="math">dX_t=b(t,X_t)\,dt+\sigma(t,X_t)\,dW_t</span>，记 <span class="stop"><span class="math">a=\sigma^2</span>．</span>假设在 <span class="math">[0,T]\times\R</span> 上，<span class="math">b,\sigma</span> 光滑有界，对 <span class="math">x</span> 一致满足利普希茨条件，<span class="math">a</span> 有正下界，密度 <span class="stop"><span class="math">\rho&gt;0</span>，</span>且 <span class="math">\partial_t\rho,\partial_x\rho,\partial_{xx}\rho</span> 连续．</p>
<p>固定 <span class="stop"><span class="math">s&lt;T</span>，</span>令 <span class="stop"><span class="math">t=T-s</span>．</span>为计算 <span class="math">Y</span> 的生成元，取光滑紧支集函数 <span class="stop"><span class="math">f,g</span>，</span>记 <span class="math">\rho_t=\rho(t,\cdot)</span>．两个方向的转移分别作用于函数 <span class="math">g</span> 和 <span class="stop"><span class="math">f</span>，</span></p>
<div class="math display">\begin{aligned} P_{t-h,t}g(y)&amp;=\E[g(X_t)\mid X_{t-h}=y],\\ R_h f(x)&amp;=\E[f(X_{t-h})\mid X_t=x]. \end{aligned}</div>
<p>为了将未知的 <span class="math">R_h f</span> 用已知的正向转移表示，取 <span class="math">H=f(X_{t-h})g(X_t)</span>．给定较晚的状态 <span class="math">X_t=x</span> 时，可将 <span class="math">g(x)</span> 提出条件期望．给定较早的状态 <span class="math">X_{t-h}=y</span> 时，则可提出 <span class="stop"><span class="math">f(y)</span>．</span>由两个转移算子的定义，</p>
<div class="math display">\begin{aligned} \E[H\mid X_t=x]&amp;=g(x)R_h f(x),\\ \E[H\mid X_{t-h}=y]&amp;=f(y)P_{t-h,t}g(y). \end{aligned}</div>
<p>第一式按密度 <span class="math">\rho_t</span> 积分，第二式按 <span class="math">\rho_{t-h}</span> 积分，两式都等于 <span class="stop"><span class="math">\E H</span>，</span>故</p>
<div class="named lineeq"><span class="ename">两次条件期望</span><div class="math display">\int g\rho_t R_h f\,dx=\int f\rho_{t-h}P_{t-h,t}g\,dy.</div><span class="number">(161)</span></div>
<p>两边减去 <span class="math">\int fg\rho_t</span>，除以 <span class="stop"><span class="math">h</span>．</span>在右端加减 <span class="stop"><span class="math">f\rho_{t-h}g</span>，</span>将转移的变化和密度的变化分开，</p>
<div class="math display">\int g\rho_t\frac{R_hf-f}h\,dx =\int f\left[\rho_{t-h}\frac{P_{t-h,t}g-g}h +g\frac{\rho_{t-h}-\rho_t}h\right]dy.</div>
<p>第二个差商趋于 <span class="math">-\partial_t\rho_t=-L_t^*\rho_t</span>．负号来自较早时刻 <span class="stop"><span class="math">t-h</span>．</span>第一个差商由正向的期望增量公式给出，</p>
<div class="math display">\frac{P_{t-h,t}g(y)-g(y)}h =\frac1h\int_{t-h}^t\E_{t-h,y}[L_rg(X_r)]\,dr .</div>
<p>由系数有界和伊藤等距公式，区间内 <span class="math">\E_{t-h,y}|X_r-y|^2</span> 至多为常数乘以 <span class="stop"><span class="math">h+h^2</span>．</span>故在这段时间内，<span class="math">X_r</span> 依概率接近 <span class="stop"><span class="math">y</span>．</span>由于 <span class="math">L_rg</span> 有界连续，上式趋于 <span class="stop"><span class="math">L_tg(y)</span>．</span></p>
<p>在 <span class="math">f</span> 的紧支集上，两个差商的绝对值均有一致上界，故可在积分号下取极限．右端的极限为</p>
<div class="math display">\int f(\rho_t L_tg-gL_t^*\rho_t)\,dy .</div>
<div class="folio" id="page-149" data-folio="149"><a href="#page-149">第 149 页</a></div>
<h3 id="section-p-137-6">密度导数在反向漂移中的作用</h3>
<p>反向漂移中与密度有关的项，来自把正向生成元中的空间导数转移到密度与函数的乘积上．将反向差商 <span class="math">(R_hf-f)/h</span> 乘以 <span class="math">g\rho_t</span> 再积分，所得极限记为 <span class="math">\int g\rho_t\bar L_sf\,dx</span>．这是反向生成元的弱形式．在正向项中使用伴随关系，把作用于 <span class="math">g</span> 的生成元转移到 <span class="math">f\rho_t</span> 上，得</p>
<div class="math display">\int g\rho_t\bar L_sf\,dx =\int g\bigl[L_t^*(\rho_t f)-fL_t^*\rho_t\bigr]\,dx .</div>
<p>由于 <span class="math">g</span> 任意，右边方括号内的函数给出了 <span class="math">\rho_t\bar L_sf</span>．在固定时刻 <span class="stop"><span class="math">t</span>，</span>用撇号表示对位置求导，记 <span class="stop"><span class="math">B=b\rho_t</span>，</span><span class="stop"><span class="math">A=a\rho_t</span>．</span>根据前向方程中的 <span class="stop"><span class="math">L_t^*</span>，</span></p>
<div class="math display" data-narrow="\begin{aligned} &amp;L_t^*(\rho_t f)-fL_t^*\rho_t \\ &amp;=-(Bf)&#x27;+fB&#x27;+\tfrac12[(Af)&#x27;&#x27;-fA&#x27;&#x27;]\\ &amp;=-Bf&#x27;+A&#x27;f&#x27;+\tfrac12Af&#x27;&#x27; . \end{aligned}">\begin{aligned} L_t^*(\rho_t f)-fL_t^*\rho_t &amp;=-(Bf)'+fB'+\tfrac12[(Af)''-fA'']\\ &amp;=-Bf'+A'f'+\tfrac12Af'' . \end{aligned}</div>
<p>这里 <span class="math">(Af)''=A''f+2A'f'+Af''</span>，所以 <span class="math">A'f'</span> 的系数为 <span class="stop"><span class="math">1</span>．</span>由于 <span class="stop"><span class="math">\rho_t&gt;0</span>，</span>将 <span class="math">f'</span> 和 <span class="math">f''</span> 的系数分别除以 <span class="stop"><span class="math">\rho_t</span>，</span>得</p>
<div class="math display" data-narrow="\begin{gathered}\frac{-B+A&#x27;}{\rho_t}=-b+\frac{a&#x27;\rho_t+a\rho_t&#x27;}{\rho_t} =-b+a&#x27;+a\frac{\rho_t&#x27;}{\rho_t},\\[4pt] \frac{A}{2\rho_t}=\frac a2.\end{gathered}">\frac{-B+A'}{\rho_t}=-b+\frac{a'\rho_t+a\rho_t'}{\rho_t} =-b+a'+a\frac{\rho_t'}{\rho_t},\qquad \frac{A}{2\rho_t}=\frac a2.</div>
<p>与 <span class="math">\bar L_sf=\bar b f'+\bar a f''/2</span> 比较，得到</p>
<div class="named mainformula"><span class="ename">反向系数</span><div class="math display" data-narrow="\begin{gathered}\bar b(s,x)=-b+\partial_xa+a\,\partial_x\log\rho,\\[4pt] \bar a(s,x)=a.\end{gathered}">\bar b(s,x)=-b+\partial_xa+a\,\partial_x\log\rho,\qquad \bar a(s,x)=a.</div><span class="number">(162)</span></div>
<p>右端均在 <span class="math">(t,x)=(T-s,x)</span> 处计算．其中 <span class="math">\partial_xa</span> 来自 <span class="stop"><span class="math">(a\rho_t)'</span>，</span>而 <span class="math">\rho_t'/\rho_t=\partial_x\log\rho</span> 称为密度的<strong>得分函数</strong>．上例中 <span class="stop"><span class="math">b=0</span>，</span><span class="stop"><span class="math">a=1</span>，</span>故反向漂移恰好等于得分函数．</p>
<p>上述计算确定了系数．在所列条件下，Haussmann 与 Pardoux 的时间反演定理保证 <span class="math">Y</span> 确是相应的扩散过程．相对于反向过程的历史，存在标准布朗运动 <span class="stop"><span class="math">\bar W</span>，</span>使得</p>
<div class="math display" data-narrow="\begin{gathered}dY_s=\bar b(s,Y_s)\,ds+\sigma(T-s,Y_s)\,d\bar W_s,\\[4pt] Y_0\sim\rho_T .\end{gathered}">dY_s=\bar b(s,Y_s)\,ds+\sigma(T-s,Y_s)\,d\bar W_s,\qquad Y_0\sim\rho_T .</div>
<p>若改用递减的原时间 <span class="stop"><span class="math">t</span>，</span>因 <span class="stop"><span class="math">ds=-dt</span>，</span>乘在 <span class="math">dt</span> 上的漂移系数是 <span class="stop"><span class="math">-\bar b</span>．</span>反向噪声的增量须独立于反向过程此前的历史．在布朗运动的例子中，<span class="math">Y_0=X_2=X_1+(W_2-W_1)</span>，所以</p>
<div class="math display">\Cov(W_2-W_1,Y_0)=\Var(W_2-W_1)=1 .</div>
<p>因此原增量和它的相反数都不能直接充当反向布朗运动的增量．</p>
<div class="folio" id="page-150" data-folio="150"><a href="#page-150">第 150 页</a></div>
<h3 id="section-p-137-7">由后验均值求得分函数</h3>
<p>对加性高斯噪声，求得分函数可以改为根据当前观测预测初值．设 <span class="stop"><span class="math">X_t=X_0+W_t</span>，</span>初值与 <span class="math">W</span> 独立，初始密度为 <span class="stop"><span class="math">\rho_0</span>，</span>且 <span class="math">\E X_0^2&lt;\infty</span>．固定 <span class="stop"><span class="math">t&gt;0</span>，</span>将条件密度按初始分布平均，得</p>
<div class="math display">\rho(t,x)=\int_\R\rho_0(y)G_t(x-y)\,dy .</div>
<p>高斯卷积在 <span class="math">t&gt;0</span> 时光滑且严格为正．在任意 <span class="math">[\varepsilon,T]</span> 上，其中 <span class="math">\varepsilon&gt;0</span>，可应用时间反演公式．本例 <span class="stop"><span class="math">b=0</span>，</span><span class="stop"><span class="math">a=1</span>，</span>故反向漂移就是 <span class="math">\partial_x\log\rho(t,x)</span>．</p>
<p>由 <span class="math">\partial_xG_t(x-y)=(y-x)G_t(x-y)/t</span>，且固定 <span class="math">t</span> 时这个导数有界，可在积分号下求导．再除以 <span class="math">\rho(t,x)</span> 得</p>
<div class="math display">\partial_x\log\rho(t,x)=\int_\R\frac{y-x}t\, \frac{\rho_0(y)G_t(x-y)}{\rho(t,x)}\,dy .</div>
<p>第二个因子正是给定 <span class="math">X_t=x</span> 时 <span class="math">X_0</span> 的后验密度．因而</p>
<div class="named mainformula"><span class="ename">得分函数</span><div class="math display">\partial_x\log\rho(t,x) =\frac{\E[X_0\mid X_t=x]-x}t.</div><span class="number">(163)</span></div>
<p>若 <span class="math">X_0\sim N(0,1)</span>，则 <span class="math">\rho(t,x)=G_{1+t}(x)</span>，得分函数为 <span class="stop"><span class="math">-x/(1+t)</span>．</span>后验均值为 <span class="math">x-tx/(1+t)=x/(1+t)</span>．已知 <span class="stop"><span class="math">X_2=3</span>，</span>时刻 <span class="math">1</span> 和 <span class="math">0</span> 的位置的条件均值分别为 <span class="math">2</span> 和 <span class="stop"><span class="math">1</span>．</span></p>
<h4>两个正态分布的混合</h4>
<p>初值有两种可能的来源时，观测还会改变各个来源在后验分布中的权重．初始分布取 <span class="math">N(-2,1/2)</span> 和 <span class="math">N(2,1/2)</span> 的等权混合．当 <span class="math">t=1/2</span> 时，两个分量的方差都增至 <span class="stop"><span class="math">1</span>，</span>密度正比于</p>
<div class="math display">e^{-(x-2)^2/2}+e^{-(x+2)^2/2} =2e^{-2-x^2/2}\cosh(2x).</div>
<figure><button type="button" class="drawing" aria-label="放大扩散过程的时间反演插图"><img width="1011" height="372" style="max-width:97.7%" loading="lazy" decoding="async" src="fig/p-3.svg" data-day="fig/p-3.svg" data-night="fig/p-3-night.svg" alt="扩散过程的时间反演插图"></button><figcaption><b>图 71</b> 上图为混合密度，两条虚线是各分量对密度的贡献．对上式取对数再求导，<span class="math">-x^2/2</span> 给出 <span class="stop"><span class="math">-x</span>，</span><span class="math">\log\cosh(2x)</span> 给出 <span class="stop"><span class="math">2\tanh(2x)</span>．</span>下图表示两项之和，紫色为正，红色为负．</figcaption></figure>
<div class="folio" id="page-151" data-folio="151"><a href="#page-151">第 151 页</a></div>
<h3 id="section-p-137-8">离散时间的高斯加噪过程</h3>
<p>要从末态倒推得到服从数据分布的样本，先得从末态分布中取样．直接加上布朗运动，给定初值 <span class="math">y</span> 的条件均值始终为 <span class="stop"><span class="math">y</span>，</span>方差还随时间增大．去噪扩散概率模型（DDPM）在每次加噪前先将原来的向量缩短，使条件均值逐渐接近零，各坐标的条件方差接近 <span class="stop"><span class="math">1</span>．</span>以下 <span class="math">t</span> 是整数步数，<span class="math">X_0</span> 服从 <span class="math">d</span> 维数据分布，<span class="math">I</span> 为 <span class="math">d</span> 阶单位矩阵．</p>
<p>设 <span class="math">Z_1,\ldots,Z_T</span> 是相互独立且与 <span class="math">X_0</span> 独立的标准正态向量．取 <span class="math">0&lt;\alpha_t&lt;1</span>，记 <span class="math">\beta_t=1-\alpha_t</span>．</p>
<div class="named mainformula"><span class="ename">正向转移</span><div class="math display">X_t=\sqrt{\alpha_t}\,X_{t-1}+\sqrt{\beta_t}\,Z_t .</div><span class="number">(164)</span></div>
<p>各步的 <span class="math">\alpha_t</span> 可以不同，此时转移规律随步数而变．以两步为例，</p>
<div class="math display">X_2=\sqrt{\alpha_2\alpha_1}\,X_0 +\sqrt{\alpha_2\beta_1}\,Z_1+\sqrt{\beta_2}\,Z_2 .</div>
<p>后两项独立，每个坐标的方差之和是 <span class="math">\alpha_2(1-\alpha_1)+1-\alpha_2=1-\alpha_1\alpha_2</span>．一般地，记 <span class="math">\bar\alpha_t=\prod_{j=1}^t\alpha_j</span>，<span class="math">\bar\alpha_0=1</span>．给定初值后，每个坐标的方差满足</p>
<div class="math display" data-narrow="\begin{gathered}v_0=0,\\[4pt] v_t=\alpha_t v_{t-1}+\beta_t .\end{gathered}">v_0=0,\qquad v_t=\alpha_t v_{t-1}+\beta_t .</div>
<p>改写成 <span class="math">1-v_t=\alpha_t(1-v_{t-1})</span>，逐次代入，得 <span class="math">v_t=1-\bar\alpha_t</span>．由独立正态向量的线性组合仍为正态向量，记 <span class="math">m_t=\sqrt{\bar\alpha_t}</span>，则</p>
<div class="named lineeq"><span class="ename">多步转移</span><div class="math display">X_t\mid X_0=y\ \sim\ \mathcal N(m_t y,v_t I).</div><span class="number">(165)</span></div>
<figure><button type="button" class="drawing" aria-label="放大扩散过程的时间反演插图"><img width="1050" height="291" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/p-4.svg" data-day="fig/p-4.svg" data-night="fig/p-4-night.svg" alt="扩散过程的时间反演插图"></button><figcaption><b>图 72</b> 紫色和绿色分别表示初值为 <span class="math">-1</span> 和 <span class="math">1</span> 时的条件密度．随 <span class="math">\bar\alpha_t</span> 减小，两条曲线逐渐接近．</figcaption></figure>
<p>当 <span class="math">\bar\alpha_T</span> 很小时，对固定的 <span class="stop"><span class="math">y</span>，</span>末步条件均值接近零，协方差接近 <span class="stop"><span class="math">I</span>．</span>因此反向采样常从标准正态分布出发．两条曲线越接近，单凭末态观测就越难区分两种初值．</p>
<div class="folio" id="page-152" data-folio="152"><a href="#page-152">第 152 页</a></div>
<h3 id="section-p-137-9">观测值与初始状态的后验概率</h3>
<p>观测值相同时，噪声的大小决定了这次观测能在多大程度上区分两种初值．取一维数据，<span class="math">X_0</span> 等可能地取 <span class="math">-1</span> 和 <span class="stop"><span class="math">1</span>．</span>简记 <span class="stop"><span class="math">m=m_t</span>，</span><span class="stop"><span class="math">v=v_t</span>．</span>在同一观测值 <span class="math">x</span> 处，图中两个条件密度的比为</p>
<div class="math display">\frac{G_v(x-m)}{G_v(x+m)} =\exp\!\left(\frac{(x+m)^2-(x-m)^2}{2v}\right)=e^{2mx/v}.</div>
<p>记 <span class="math">r=\P(X_0=1\mid X_t=x)</span>，则另一初值的后验概率为 <span class="stop"><span class="math">1-r</span>．</span>两种初值的先验概率都是 <span class="stop"><span class="math">1/2</span>，</span>故贝叶斯公式给出 <span class="math">r/(1-r)=e^{2mx/v}</span>．两边同乘 <span class="math">(1-r)e^{-2mx/v}</span>，得 <span class="math">r(1+e^{-2mx/v})=1</span>，于是</p>
<div class="named lineeq"><span class="ename">初值的后验概率</span><div class="math display">\P(X_0=1\mid X_t=x)=\frac1{1+e^{-2mx/v}}.</div><span class="number">(166)</span></div>
<p>例如 <span class="math">\bar\alpha_t=0.64</span>，则 <span class="stop"><span class="math">m=0.8</span>，</span><span class="stop"><span class="math">v=0.36</span>．</span>若 <span class="stop"><span class="math">x=0.45</span>，</span>则 <span class="stop"><span class="math">2mx/v=2</span>，</span>故 <span class="math">r=1/(1+e^{-2})\approx0.881</span>．若 <span class="stop"><span class="math">x=0</span>，</span>两种初值的后验概率都为 <span class="stop"><span class="math">1/2</span>．</span>即使固定 <span class="stop"><span class="math">x=0.45</span>，</span>当 <span class="math">m</span> 趋于零、<span class="math">v</span> 趋于 <span class="math">1</span> 时，指数 <span class="math">2mx/v</span> 也趋于零，故 <span class="math">r</span> 趋于 <span class="stop"><span class="math">1/2</span>．</span></p>
<div id="posterior" class="posterior" role="group" aria-labelledby="post-title">
<div class="post-row"><strong id="post-title">两种初值的后验概率</strong><button type="button" id="post-reset">恢复初始值</button></div>
<div class="post-inputs">
<label for="post-noise">噪声方差 <output id="post-noise-out" for="post-noise">0.36</output><input id="post-noise" type="range" min="0.04" max="0.96" step="0.01" value="0.36"></label>
<label for="post-x">观测值 <i>x</i> <output id="post-x-out" for="post-x">0.45</output><input id="post-x" type="range" min="-2" max="2" step="0.01" value="0.45"></label>
</div>
<div class="post-row post-label"><span>条件密度</span><span id="post-signal">均值为 ±0.80</span></div>
<svg id="post-plot" role="img" aria-label="两个初值的条件密度曲线，竖线表示当前观测值" xmlns="http://www.w3.org/2000/svg"></svg>
<div class="post-row post-label"><span>后验概率</span><button type="button" id="post-zero">令 <i>x</i> = 0</button></div>
<div class="post-band"><div id="post-neg-band"></div></div>
<div class="post-row post-values" aria-live="polite">
<span>初值 −1　<output id="post-neg"></output></span>
<span>初值 +1　<output id="post-pos"></output></span>
</div>
<div class="post-explain">两个初值的先验概率均为 1/2．竖线与两条曲线交点的高度之比，等于下方两段色带的长度之比．固定观测值，增大噪声方差，两个后验概率都趋近于 1/2．</div>
</div>
<h3 id="section-p-137-10">噪声预测与得分函数</h3>
<p>上例的后验均值为 <span class="stop"><span class="math">r-(1-r)=2r-1</span>．</span>若初值很多，可以利用训练时记录的噪声估计得分函数，免去逐个求后验概率的计算．对固定的 <span class="stop"><span class="math">t</span>，</span>可直接用独立于 <span class="math">X_0</span> 的标准正态向量 <span class="math">Z</span> 生成 <span class="math">X_t=mX_0+\sqrt v\,Z</span>．这里 <span class="math">Z</span> 合并了前 <span class="math">t</span> 步的噪声．给定 <span class="stop"><span class="math">X_0=y</span>，</span>条件密度 <span class="math">k_t(y,x)</span> 正比于 <span class="math">\exp[-\|x-my\|^2/(2v)]</span>．对各坐标求导得</p>
<div class="math display">\nabla_x k_t(y,x)=-\frac{x-my}{v}k_t(y,x).</div>
<p>设初始分布为 <span class="stop"><span class="math">\mu</span>，</span>它也可以是离散分布．将条件密度按初始分布平均，就得到 <span class="math">X_t</span> 的边缘密度</p>
<div class="math display">\rho_t(x)=\int k_t(y,x)\,\mu(dy).</div>
<p>核的导数有界，可以在积分号下求导．再除以 <span class="math">\rho_t(x)</span> 得</p>
<div class="math display">\nabla\log\rho_t(x) =-\int\frac{x-my}v\,\frac{k_t(y,x)\,\mu(dy)}{\rho_t(x)} =-\frac{\E[Z\mid X_t=x]}{\sqrt v}.</div>
<p>第二个等号使用了初值的后验分布和 <span class="math">Z=(X_t-mX_0)/\sqrt v</span>．</p>
<p>训练时，<span class="math">X_0</span> 和加入的 <span class="math">Z</span> 都已知．若仅根据 <span class="math">X_t</span> 和 <span class="math">t</span> 预测 <span class="stop"><span class="math">Z</span>，</span>由条件期望的最小均方误差性质，最优预测为 <span class="math">\E[Z\mid X_t]</span>．因此将噪声预测值除以 <span class="stop"><span class="math">-\sqrt v</span>，</span>就得到得分函数的估计．</p>
<div class="folio" id="page-153" data-folio="153"><a href="#page-153">第 153 页</a></div>
<h3 id="section-p-137-11">由噪声预测求反向一步的均值</h3>
<p>预测的 <span class="math">Z</span> 包含前 <span class="math">t</span> 步的全部噪声，反向一步只须估计 <span class="stop"><span class="math">X_{t-1}</span>．</span>为求两者的关系，先取 <span class="stop"><span class="math">t\ge2</span>，</span>同时给定 <span class="math">X_0=y</span> 和 <span class="stop"><span class="math">X_t=x</span>．</span>用 <span class="math">z</span> 表示中间状态 <span class="stop"><span class="math">X_{t-1}</span>．</span>由多步转移与最后一步转移，<span class="math">z</span> 的条件密度正比于</p>
<div class="math display">\exp\!\left[-\frac12\left( \frac{\|z-m_{t-1}y\|^2}{v_{t-1}} +\frac{\|x-\sqrt{\alpha_t}\,z\|^2}{\beta_t}\right)\right].</div>
<p>将括号内的式子写成 <span class="math">A\|z\|^2-2B^{\mathsf T}z+C</span>．这里 <span class="math">C</span> 与 <span class="math">z</span> 无关，利用 <span class="math">v_t=\alpha_t v_{t-1}+\beta_t</span>，得到</p>
<div class="math display" data-narrow="\begin{gathered}A=\frac1{v_{t-1}}+\frac{\alpha_t}{\beta_t} =\frac{v_t}{\beta_t v_{t-1}},\\[4pt] B=\frac{m_{t-1}y}{v_{t-1}}+\frac{\sqrt{\alpha_t}\,x}{\beta_t}.\end{gathered}">A=\frac1{v_{t-1}}+\frac{\alpha_t}{\beta_t} =\frac{v_t}{\beta_t v_{t-1}},\qquad B=\frac{m_{t-1}y}{v_{t-1}}+\frac{\sqrt{\alpha_t}\,x}{\beta_t}.</div>
<p>配方后，含 <span class="math">z</span> 的项为 <span class="stop"><span class="math">A\|z-B/A\|^2</span>．</span>故条件协方差为 <span class="stop"><span class="math">I/A</span>，</span>条件均值为</p>
<div class="math display">\frac BA=\frac{\beta_t m_{t-1}y+\sqrt{\alpha_t}\,v_{t-1}x}{v_t}.</div>
<p>由 <span class="math">m_t=\sqrt{\alpha_t}\,m_{t-1}</span> 和 <span class="math">m_ty=x-\sqrt{v_t}\,Z</span>，分子乘以 <span class="math">\sqrt{\alpha_t}</span> 后成为</p>
<div class="math display">\beta_t(x-\sqrt{v_t}Z)+\alpha_t v_{t-1}x =v_tx-\beta_t\sqrt{v_t}Z .</div>
<p>再除以 <span class="math">\sqrt{\alpha_t}\,v_t</span>，得到</p>
<div class="math display">\frac BA=\frac1{\sqrt{\alpha_t}} \left(x-\frac{\beta_t}{\sqrt{v_t}}Z\right).</div>
<p>在上式中，<span class="math">Z=(x-m_ty)/\sqrt{v_t}</span> 由初值 <span class="math">y</span> 和观测值 <span class="math">x</span> 确定．若只给定 <span class="stop"><span class="math">X_t=x</span>，</span>则对 <span class="math">X_0</span> 的各个可能取值按后验分布求平均．由条件期望的塔式性质，</p>
<div class="math display">\E[X_{t-1}\mid X_t] =\E\bigl[\E[X_{t-1}\mid X_0,X_t]\mid X_t\bigr].</div>
<p>内层期望为上式中的 <span class="stop"><span class="math">B/A</span>．</span>其中 <span class="math">x</span> 保持不变，对 <span class="math">Z</span> 取条件期望，得</p>
<div class="named mainformula"><span class="ename">反向均值</span><div class="math display">\E[X_{t-1}\mid X_t=x]=\frac1{\sqrt{\alpha_t}} \left(x-\frac{\beta_t}{\sqrt{v_t}}\E[Z\mid X_t=x]\right).</div><span class="number">(167)</span></div>
<p>当 <span class="math">t=1</span> 时，直接由 <span class="math">X_0=(X_1-\sqrt{\beta_1}Z_1)/\sqrt{\alpha_1}</span> 也能得到同一均值公式．</p>
<p>只给定 <span class="math">X_t</span> 时，各个初值对应的条件分布按后验概率混合，一般不再是正态分布．例如 <span class="math">X_0</span> 等可能地取 <span class="math">\pm1</span> 时，给定 <span class="stop"><span class="math">X_1=0</span>，</span>反向均值为零，<span class="math">X_0</span> 却只能取 <span class="stop"><span class="math">\pm1</span>．</span>DDPM 用噪声预测值估计反向均值，用高斯转移近似反向分布．即使均值准确，分布仍可能有误差．</p>
<div class="folio" id="page-154" data-folio="154"><a href="#page-154">第 154 页</a></div>
<h3 id="section-p-137-12">概率流的速度与反向采样</h3>
<p>生成样本时，目标是恢复初始分布．在连续时间中，即使每一步的条件分布不同，也能使各时刻的位置分布与反向扩散相同．区间内概率的变化率只取决于两端的概率流，因此可让每个位置的概率流反向．记正向概率流为 <span class="stop"><span class="math">J</span>，</span>在 <span class="math">\rho&gt;0</span> 处定义速度</p>
<div class="named lineeq"><span class="ename">概率流速度</span><div class="math display">v=\frac J\rho=b-\frac{\partial_x(a\rho)}{2\rho}.</div><span class="number">(168)</span></div>
<p>前向方程成为连续性方程 <span class="math">\partial_t\rho=-\partial_x(v\rho)</span>．若只有确定性运动 <span class="math">dZ_t/dt=v(t,Z_t)</span>，同样可由普通求导法则得</p>
<div class="math display">\frac d{dt}\E f(Z_t)=\E[f'(Z_t)v(t,Z_t)] .</div>
<p>对光滑紧支集函数 <span class="math">f</span> 作分部积分，得到的密度方程正是这个连续性方程．</p>
<p>设 <span class="math">v</span> 光滑且对空间变量一致满足利普希茨条件．由常微分方程的存在唯一性定理，从每个起点出发都有唯一的轨道．沿这些轨道运输初始分布，就得到连续性方程的唯一解．改用反向时间，令 <span class="math">Z_0</span> 的密度为 <span class="stop"><span class="math">\rho_T</span>，</span>取 <span class="math">dZ_s/ds=-v(T-s,Z_s)</span>．由于</p>
<div class="math display" data-narrow="\begin{gathered}\partial_s\rho(T-s,x)=-\partial_t\rho(t,x) =\partial_x(v\rho)(t,x),\\[4pt] t=T-s,\end{gathered}">\partial_s\rho(T-s,x)=-\partial_t\rho(t,x) =\partial_x(v\rho)(t,x),\qquad t=T-s,</div>
<p><span class="math">\rho(T-s,x)</span> 满足反向速度的连续性方程和同一初始条件．因此各时刻 <span class="math">Z_s</span> 和反向扩散 <span class="math">Y_s</span> 都有相同的边缘分布．</p>
<h3 id="section-p-137-13">终值预测和较早状态的分布</h3>
<p>后向方程根据较早的位置预测终值，时间反演根据较晚的位置推断较早的位置．这两种条件的次序不同．取 <span class="stop"><span class="math">X_t=X_0+W_t</span>，</span><span class="math">X_0\sim N(0,1)</span> 与 <span class="math">W</span> 独立，<span class="stop"><span class="math">T=2</span>．</span>后向方程</p>
<div class="math display" data-narrow="\begin{gathered}\partial_tu+\tfrac12\partial_{xx}u=0,\\[4pt] u(2,x)=g(x)\end{gathered}">\partial_tu+\tfrac12\partial_{xx}u=0,\qquad u(2,x)=g(x)</div>
<p>求的是 <span class="math">u(t,x)=\E[g(X_2)\mid X_t=x]</span>．取 <span class="stop"><span class="math">g(x)=x</span>，</span>解为 <span class="stop"><span class="math">u(t,x)=x</span>，</span>因为剩余位移的均值为零．与本讲开头的后验均值比较，得到</p>
<div class="math display" data-narrow="\begin{gathered}\textcolor{cobalt}{\E[X_2\mid X_1=x]=x},\\[4pt] \textcolor{rust}{\E[X_1\mid X_2=x]=\tfrac23x}.\end{gathered}">\textcolor{cobalt}{\E[X_2\mid X_1=x]=x},\qquad \textcolor{rust}{\E[X_1\mid X_2=x]=\tfrac23x}.</div>
<p>第一式中给定的是较早的状态 <span class="stop"><span class="math">X_1=x</span>，</span>求的是 <span class="math">X_2</span> 的条件均值．第二式中给定的是末态 <span class="stop"><span class="math">X_2=x</span>，</span>求的是 <span class="math">X_1</span> 的条件均值．从同一末态 <span class="math">x=3</span> 出发，反向扩散在下一单位时间后的位置均值为 <span class="stop"><span class="math">2</span>．</span>概率流方程只规定了各时刻的边缘分布，还须单独计算从 <span class="math">3</span> 出发的轨道．</p>
<div class="folio" id="page-155" data-folio="155"><a href="#page-155">第 155 页</a></div>
<h3 id="section-p-137-14">相同的边缘分布与不同的联合分布</h3>
<p>仍取 <span class="stop"><span class="math">X_t=X_0+W_t</span>，</span><span class="math">X_0\sim N(0,1)</span> 与 <span class="math">W</span> 独立，<span class="stop"><span class="math">T=2</span>．</span>此时 <span class="stop"><span class="math">b=0</span>，</span><span class="stop"><span class="math">a=1</span>，</span><span class="math">\partial_x\log\rho=-x/(1+t)</span>．由 <span class="math">v=-\tfrac12\partial_x\log\rho</span> 得</p>
<div class="math display">\frac{dZ_s}{ds}=-\frac{Z_s}{2(3-s)} .</div>
<p>对非零起点，分离变量积分，得 <span class="math">\log|Z_s/Z_0|=\tfrac12\log[(3-s)/3]</span>．零起点对应恒为零的解．因而当 <span class="math">Z_0\sim N(0,3)</span> 时，</p>
<div class="named mainformula"><span class="ename">反向概率流</span><div class="math display" data-narrow="\begin{gathered}Z_s=Z_0\sqrt{\frac{3-s}{3}},\\[4pt] \Var(Z_s)=3-s.\end{gathered}">Z_s=Z_0\sqrt{\frac{3-s}{3}},\qquad \Var(Z_s)=3-s.</div><span class="number">(169)</span></div>
<figure><button type="button" class="drawing" aria-label="放大扩散过程的时间反演插图"><img width="870" height="348" style="max-width:84.1%" loading="lazy" decoding="async" src="fig/p-5.svg" data-day="fig/p-5.svg" data-night="fig/p-5-night.svg" alt="扩散过程的时间反演插图"></button><figcaption><b>图 73</b> 固定起点 <span class="stop"><span class="math">3</span>．</span>红线给出常微分方程的解，蓝线给出反向扩散的条件均值，阴影表示均值上下各一个条件标准差的范围．</figcaption></figure>
<p>给定起点 <span class="math">3</span> 时，<span class="stop"><span class="math">Z_1=\sqrt6</span>，</span><span class="math">Y_1</span> 服从 <span class="stop"><span class="math">N(2,2/3)</span>．</span>对任一起点，两个条件方差分别为 <span class="math">0</span> 和 <span class="stop"><span class="math">2/3</span>，</span>故 <span class="math">(Z_0,Z_1)</span> 与 <span class="math">(Y_0,Y_1)</span> 的分布不同．</p>
<p>各时刻的边缘分布都是 <span class="stop"><span class="math">N(0,3-s)</span>，</span>仍不足以确定整条路径的分布．</p>
<h3 class="tasks" id="tasks-p">习题<a href="#page-194">查看解答</a></h3>
<div class="question" id="task-p-1"><a href="#answer-p-1" aria-label="第 1 题解答">1</a><div>在上述高斯例子中，给定 <span class="stop"><span class="math">Y_0=3</span>，</span>先求 <span class="math">Y_1</span> 的条件分布，再由 <span class="math">Y_1</span> 求 <span class="math">Y_2</span> 的分布．与直接从 <span class="math">Y_0</span> 计算的结果比较．</div></div>
<div class="question" id="task-p-2"><a href="#answer-p-2" aria-label="第 2 题解答">2</a><div>设平稳扩散的密度为 <span class="math">\rho(x)=1/[\pi(1+x^2)]</span>，方差率为 <span class="math">a(x)=2+\sin x</span>，概率流速度为零．求正、反向漂移，并说明漏掉 <span class="math">\partial_xa</span> 会使 <span class="math">x=0</span> 处的结果有何变化．</div></div>
<div class="question" id="task-p-3"><a href="#answer-p-3" aria-label="第 3 题解答">3</a><div>取 <span class="math">Y_0,Z_0</span> 的分布均为 <span class="stop"><span class="math">N(0,3)</span>．</span>计算并比较 <span class="math">\Cov(Y_0,Y_2)</span> 与 <span class="math">\Cov(Z_0,Z_2)</span>，再由此求两个过程在这段时间内增量的方差．</div></div>
<div class="try"><a href="../../labs/stochastic-processes/">随机过程实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-127">扩散过程与概率密度</a>
<a class="next" href="#page-156">零概率条件</a>
</div></section>
<section id="chapter-156" data-title="零概率条件" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-156" class="banner" data-folio="156" style="background-image:url(banners/n.webp)"><p>专题讨论　·　156 至 157 页</p><h2>零概率条件</h2></div>
<div class="bodytext">
<h3 id="section-n-149-1">从正概率事件逼近一条直线</h3>
<p>在单位正方形 <span class="math">[0,1)^2</span> 内均匀取点 <span class="stop"><span class="math">(U,V)</span>．</span>已知点落在一条水平带内，它落在左半部的概率为 <span class="stop"><span class="math">1/2</span>，</span>与带宽无关．把水平带缩到正方形的底边，原来的面积计算就遇到了困难．记 <span class="math">A=\{U\le 1/2\}</span>．对正方形内任一面积为正的可测区域 <span class="stop"><span class="math">B</span>，</span>由<a href="#page-31">条件概率公式</a>得</p>
<div class="math display">\P(A\mid B)=\frac{\text{区域 }A\cap B\text{ 的面积}}{\text{区域 }B\text{ 的面积}}.</div>
<p>取 <span class="stop"><span class="math">B=\{V=0\}</span>，</span>分子和分母同时为零．若用越来越窄的区域逼近底边，就能逐次计算面积之比，再取极限．</p>
<h3 id="section-n-149-2">两种逼近底边的方式</h3>
<p>先观测纵坐标 <span class="stop"><span class="math">V</span>．</span>当读数小于 <span class="math">\varepsilon</span> 时，点落在水平带 <span class="math">B_\varepsilon=\{V&lt;\varepsilon\}</span> 内．取 <span class="math">0&lt;\varepsilon&lt;1/2</span>．水平带宽 <span class="stop"><span class="math">1</span>，</span>高 <span class="stop"><span class="math">\varepsilon</span>，</span>左半部面积为 <span class="math">\varepsilon/2</span>，故 <span class="math">\P(A\mid B_\varepsilon)=1/2</span>．</p>
<p>改为观测 <span class="stop"><span class="math">W=V/(1+U)</span>．</span>由于 <span class="stop"><span class="math">1+U&gt;0</span>，</span>读数为零仍表示点在底边上．读数小于 <span class="math">\varepsilon</span> 时，点所在的区域为 <span class="math">C_\varepsilon=\{W&lt;\varepsilon\}=\{V&lt;\varepsilon(1+U)\}</span>．在横坐标 <span class="math">u</span> 处，区域的高度为 <span class="math">\varepsilon(1+u)</span>，不超过 <span class="math">2\varepsilon&lt;1</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大零概率条件插图"><img width="900" height="417" style="max-width:87.0%" loading="lazy" decoding="async" src="fig/seminar-1.svg" data-day="fig/seminar-1.svg" data-night="fig/seminar-1-night.svg" alt="零概率条件插图"></button><figcaption><b>图 74</b> 取 <span class="math">\varepsilon=1/3</span>．两图都以 <span class="math">\varepsilon/8</span> 为一个面积单位．黄色部分在左半部，蓝色部分在右半部．</figcaption></figure>
<p>右图在 <span class="math">u=0,1/2,1</span> 处的高度依次为 <span class="math">\varepsilon,3\varepsilon/2,2\varepsilon</span>．两个梯形的宽均为 <span class="stop"><span class="math">1/2</span>，</span>故由梯形面积公式得</p>
<div class="math display">\begin{aligned} \P(A\cap C_\varepsilon)&amp;=\tfrac12\cdot\tfrac12(\varepsilon+3\varepsilon/2)=5\varepsilon/8,\\ \P(A^c\cap C_\varepsilon)&amp;=\tfrac12\cdot\tfrac12(3\varepsilon/2+2\varepsilon)=7\varepsilon/8. \end{aligned}</div>
<p>两项相加即得 <span class="math">\P(C_\varepsilon)=12\varepsilon/8</span>，所以 <span class="math">\P(A\mid C_\varepsilon)=5/12</span>．</p>
<div class="folio" id="page-157" data-folio="157"><a href="#page-157">第 157 页</a></div>
<h3 id="section-n-149-3">两种面积之比的极限</h3>
<p>当 <span class="math">\varepsilon</span> 递减到零时，<span class="math">B_\varepsilon</span> 和 <span class="math">C_\varepsilon</span> 都递减到同一条底边 <span class="math">\{V=0\}=\{W=0\}</span>．以各区域的总面积为单位，比较左半部所占的比例，得</p>
<figure><button type="button" class="drawing" aria-label="放大零概率条件插图"><img width="951" height="126" style="max-width:91.9%" loading="lazy" decoding="async" src="fig/seminar-2.svg" data-day="fig/seminar-2.svg" data-night="fig/seminar-2-night.svg" alt="零概率条件插图"></button></figure>
<p>水平带的左右两部分等大．斜边下方的两个梯形中，右侧的面积始终是左侧的 <span class="math">7/5</span> 倍．因此两个条件概率的极限分别为 <span class="math">1/2</span> 和 <span class="stop"><span class="math">5/12</span>．</span>仅指定底边，无法确定该取哪一个极限．</p>
<h3 id="section-n-149-4">给定观测值的条件概率</h3>
<p>观测 <span class="math">V</span> 时，记 <span class="math">f(V)=\E[\ind{A}\mid V]</span>．由<a href="#page-38">条件期望的定义</a>，对任意博雷尔集 <span class="math">D\subset[0,1)</span>，应有</p>
<div class="math display">\int_D f(v)\,dv=\P(A,V\in D).</div>
<p>由于 <span class="math">U,V</span> 独立，右边等于 <span class="math">\P(A)\P(V\in D)=\frac12\int_D dv</span>．所以可取 <span class="stop"><span class="math">f(v)=1/2</span>．</span>若仅将 <span class="math">f(0)</span> 改成 <span class="stop"><span class="math">0</span>，</span>所有积分仍然相等．这两个函数是同一条件概率的不同<strong>版本</strong>．</p>
<p>若要求 <span class="math">f</span> 在零点右连续，便只能取 <span class="stop"><span class="math">f(0)=1/2</span>．</span>例如，若 <span class="stop"><span class="math">f(0)&gt;1/2</span>，</span>则有 <span class="math">\delta&gt;0</span> 使 <span class="math">f</span> 在 <span class="math">[0,\delta)</span> 上都大于 <span class="stop"><span class="math">1/2</span>，</span>这与取 <span class="math">D=[0,\delta)</span> 时的积分等式矛盾．同理可排除 <span class="stop"><span class="math">f(0)&lt;1/2</span>．</span></p>
<h3 id="section-n-149-5">改用另一个观测量</h3>
<p>改用 <span class="math">W</span> 时，右侧梯形的高度较大，<span class="math">W</span> 和 <span class="math">U</span> 不再独立．令 <span class="math">g(W)=\E[\ind{A}\mid W]</span>．对 <span class="math">0&lt;r&lt;1/2</span>，上一页的面积计算给出</p>
<div class="math display" data-narrow="\begin{gathered}\P(A,W&lt;r)=\tfrac58 r,\\[4pt] \P(W&lt;r)=\tfrac32 r.\end{gathered}">\P(A,W&lt;r)=\tfrac58 r,\qquad \P(W&lt;r)=\tfrac32 r.</div>
<p>对 <span class="math">r</span> 求导可知，<span class="math">W</span> 在这段区间上的密度为 <span class="stop"><span class="math">3/2</span>．</span>又因 <span class="math">\P(A,W&lt;r)=\E[g(W)\ind{\{W&lt;r\}}]</span>，故 <span class="math">\int_0^r g(w)(3/2)\,dw=5r/8</span>．两边求导，得 <span class="math">g(w)(3/2)=5/8</span> 几乎处处成立．可取 <span class="stop"><span class="math">g(w)=5/12</span>，</span>若要求在零点右连续，则 <span class="stop"><span class="math">g(0)=5/12</span>．</span></p>
<div class="key">同一条底边可由 <span class="math">V=0</span> 或 <span class="math">W=0</span> 表示．分别选取在零点右连续的版本，便得到 <span class="math">f(0)=1/2</span> 和 <span class="stop"><span class="math">g(0)=5/12</span>．</span></div>
</div><div class="turn">
<a class="prev" href="#page-144">扩散过程的时间反演</a>
<a class="next" href="#page-158">逐步观测</a>
</div></section>
<section id="chapter-158" data-title="逐步观测" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-158" class="banner" data-folio="158" style="background-image:url(banners/n.webp)"><p>专题讨论　·　158 至 159 页</p><h2>逐步观测</h2></div>
<div class="bodytext">
<h3 id="section-n-151-1">逐位观测与条件期望</h3>
<p>仍在单位正方形内均匀取点 <span class="stop"><span class="math">(U,V)</span>．</span>这次只观测横坐标 <span class="stop"><span class="math">U</span>，</span>预测点是否在对角线下方．记 <span class="math">Y=\ind{\{V\le U\}}</span>．给定 <span class="stop"><span class="math">U=u</span>，</span><span class="math">V</span> 在 <span class="math">[0,1)</span> 上均匀分布，故可取</p>
<div class="math display">\P(Y=1\mid U=u)=\P(V\le u\mid U=u)=u.</div>
<p>因此 <span class="math">\E[Y\mid U]=U</span>．若只读出 <span class="math">U</span> 的前几位，同一读数对应一个区间．仅凭这个读数，区间内各点的预测值必须相同．</p>
<h3 id="section-n-151-2">从前几位确定一个区间</h3>
<p>把 <span class="math">[0,1)</span> 等分成 <span class="math">2^n</span> 个左闭右开的区间，宽度均为 <span class="stop"><span class="math">h=2^{-n}</span>．</span>二进制小数的前 <span class="math">n</span> 位确定了 <span class="math">U</span> 所在的区间．对于有两种写法的数，约定采用末尾全为零的写法．</p>
<p>例如 <span class="math">U=2/3=(0.1010\ldots)_2</span>．读到第一位 <span class="stop"><span class="math">1</span>，</span>可确定 <span class="stop"><span class="math">U\in[1/2,1)</span>．</span>再读到 <span class="stop"><span class="math">0</span>，</span>可将范围缩至左半部 <span class="stop"><span class="math">[1/2,3/4)</span>．</span>第三位为 <span class="stop"><span class="math">1</span>，</span>故 <span class="math">U\in[5/8,3/4)</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大逐步观测插图"><img width="996" height="330" style="max-width:96.2%" loading="lazy" decoding="async" src="fig/seminar-3.svg" data-day="fig/seminar-3.svg" data-night="fig/seminar-3-night.svg" alt="逐步观测插图"></button><figcaption><b>图 75</b> 横轴为 <span class="stop"><span class="math">u</span>，</span>纵轴为预测值．虚线固定在 <span class="stop"><span class="math">u=2/3</span>．</span>蓝色阶梯在每个区间的中点处与绿色对角线相交．</figcaption></figure>
<h3 id="section-n-151-3">条件平均等于区间中点</h3>
<p>记前 <span class="math">n</span> 位生成的 <span class="math">\sigma</span> 代数为 <span class="stop"><span class="math">\G_n</span>，</span><span class="math">L_n=\E[Y\mid\G_n]</span>．在已知 <span class="math">a\le U&lt;a+h</span> 时，样本点落在宽 <span class="math">h</span> 的竖条内．其中满足 <span class="math">V\le U</span> 的部分在横坐标 <span class="math">u</span> 处高 <span class="stop"><span class="math">u</span>．</span>以这部分面积除以整条面积，得</p>
<div class="math display">L_n=\frac1h\int_a^{a+h}u\,du =\frac{(a+h)^2-a^2}{2h} =a+\frac h2 .</div>
<p>以 <span class="math">U=2/3</span> 为例，只知第一位时，区间中点为 <span class="math">(1/2+1)/2=3/4</span>．再依次读出第二、三位，中点变为 <span class="math">(1/2+3/4)/2=5/8</span> 和 <span class="math">(5/8+3/4)/2=11/16</span>．由于区间宽度为 <span class="stop"><span class="math">2^{-n}</span>，</span>对每个 <span class="math">U</span> 都有 <span class="math">|L_n-U|\le 2^{-n-1}</span>．</p>
<div class="folio" id="page-159" data-folio="159"><a href="#page-159">第 159 页</a></div>
<h3 id="section-n-151-4">下一次预测的条件平均</h3>
<p>前两位为 <span class="math">10</span> 时，预测值为 <span class="stop"><span class="math">5/8</span>．</span>若第三位为 <span class="stop"><span class="math">1</span>，</span>预测值升至 <span class="stop"><span class="math">11/16</span>．</span>若为 <span class="stop"><span class="math">0</span>，</span>则降至 <span class="stop"><span class="math">9/16</span>．</span>两者等可能，平均值仍是 <span class="stop"><span class="math">5/8</span>．</span>一般地，给定前 <span class="math">n</span> 位，<span class="math">U</span> 等可能地落在当前区间的左半部或右半部，故</p>
<div class="math display">\E[L_{n+1}\mid\G_n]= \tfrac12(a+h/4)+\tfrac12(a+3h/4) =a+h/2=L_n.</div>
<p>每个 <span class="math">L_n</span> 都是 <span class="math">\G_n</span> 可测的，且 <span class="stop"><span class="math">0\le L_n\le1</span>．</span>连同上式，这正好给出<a href="#page-104">鞅的定义</a>．</p>
<h3 id="section-n-151-5">两种误差的平方平均</h3>
<p>随着读出的位数增加，<span class="math">L_n</span> 趋于 <span class="stop"><span class="math">U</span>．</span>即使能准确读出 <span class="stop"><span class="math">U</span>，</span>通常也无法确定 <span class="stop"><span class="math">Y</span>．</span>为计算多读一位能使均方误差减少多少，将误差写成 <span class="math">Y-L_n=(Y-U)+(U-L_n)</span>．平方后，因 <span class="math">U-L_n</span> 是 <span class="math">U</span> 的函数，且 <span class="math">\E[Y-U\mid U]=0</span>，交叉项的期望为</p>
<div class="math display">\E[(Y-U)(U-L_n)] =\E[(U-L_n)\E[Y-U\mid U]]=0.</div>
<p>因此均方误差是两项平方的期望之和．给定 <span class="stop"><span class="math">U=u</span>，</span><span class="math">Y</span> 服从参数为 <span class="math">u</span> 的伯努利分布，故</p>
<div class="math display">\E[(Y-U)^2]=\int_0^1 u(1-u)\,du=\tfrac12-\tfrac13=\tfrac16.</div>
<p>对于第二项，在每个宽度为 <span class="math">h</span> 的小区间上，<span class="math">U-L_n</span> 在 <span class="math">[-h/2,h/2)</span> 上均匀分布．每个区间给出的平方平均都等于</p>
<div class="math display">\frac1h\int_{-h/2}^{h/2}t^2\,dt =\frac{2}{3h}\left(\frac h2\right)^3=\frac{h^2}{12}.</div>
<p>代入 <span class="stop"><span class="math">h=2^{-n}</span>，</span>两项之和为</p>
<div class="named mainformula"><span class="ename">均方误差</span><div class="math display">\E[(Y-L_n)^2]=\textcolor{violet}{\tfrac16} +\textcolor{rust}{\frac1{12\cdot4^n}}.</div><span class="number">(170)</span></div>
<figure><button type="button" class="drawing" aria-label="放大逐步观测插图"><img width="804" height="216" style="max-width:77.7%" loading="lazy" decoding="async" src="fig/seminar-4.svg" data-day="fig/seminar-4.svg" data-night="fig/seminar-4-night.svg" alt="逐步观测插图"></button></figure>
<p>每多读一位，区间宽度减半，红色部分就减至原来的四分之一．即使已知 <span class="math">U</span> 的全部数位，<span class="math">V</span> 仍未观测，紫色部分仍为 <span class="stop"><span class="math">1/6</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-156">零概率条件</a>
<a class="next" href="#page-160">马尔可夫桥</a>
</div></section>
<section id="chapter-160" data-title="马尔可夫桥" class="chapter extra" style="--day:#0A6982;--night:#65D9E7">
<div id="page-160" class="banner" data-folio="160" style="background-image:url(banners/k.webp)"><p>专题讨论　·　160 至 161 页</p><h2>马尔可夫桥</h2></div>
<div class="bodytext">
<h3 id="section-k-153-1">给定终点的马尔可夫链</h3>
<p>在<a href="#page-119">前向与后向方程</a>一讲中，两状态链从 <span class="math">0</span> 出发，由 <span class="math">0</span> 跳至 <span class="math">1</span> 的速率为 <span class="stop"><span class="math">2</span>，</span>反向速率为 <span class="stop"><span class="math">1</span>．</span>取 <span class="stop"><span class="math">T=\ln 2</span>，</span>时刻 <span class="math">T</span> 处于 <span class="math">1</span> 的概率为 <span class="stop"><span class="math">7/12</span>．</span>现在只保留满足 <span class="math">X_T=1</span> 的路径，重新计算中途处于 <span class="math">1</span> 的概率．这种给定起点和终点的条件过程称为<strong>马尔可夫桥</strong>．</p>
<h3 id="section-k-153-2">中间时刻的分布</h3>
<p>在中间时刻 <span class="math">0&lt;t&lt;T</span> 处于 <span class="math">i</span> 的路径中，只有一部分在时刻 <span class="math">T</span> 处于 <span class="stop"><span class="math">1</span>．</span>前向方程给出 <span class="math">p_i(t)=\P(X_t=i)</span>，后向方程给出 <span class="math">u_i(t)=P_{i1}(t,T)</span>．当 <span class="math">p_i(t)&gt;0</span> 时，<span class="math">u_i(t)</span> 正是给定 <span class="math">X_t=i</span> 后终点为 <span class="math">1</span> 的条件概率． 从 <span class="math">0</span> 出发，<span class="math">p_1(t)=\tfrac23(1-e^{-3t})</span>．若从 <span class="math">1</span> 出发，在方程 <span class="math">p_1^\prime=2-3p_1</span> 中将初值改为 <span class="stop"><span class="math">1</span>．</span>经过 <span class="math">T-t</span> 后处于 <span class="math">1</span> 的概率为</p>
<div class="math display">u_1(t)=\tfrac23+(1-\tfrac23)e^{-3(T-t)}.</div>
<p>由乘法公式，<span class="math">\P(X_t=i,X_T=1)=p_i(t)u_i(t)</span>．对 <span class="math">i</span> 求和，得终点为 <span class="math">1</span> 的概率</p>
<div class="math display">\sum_i p_i(t)u_i(t)=p_1(T) =\tfrac23(1-e^{-3\ln2})=\tfrac23(1-\tfrac18)=\tfrac7{12}.</div>
<p>已知终点为 <span class="stop"><span class="math">1</span>，</span>时刻 <span class="math">t</span> 也处于 <span class="math">1</span> 的条件概率为</p>
<div class="named mainformula"><span class="ename">中间分布</span><div class="math display">\P(X_t=1\mid X_T=1)=\frac{p_1(t)u_1(t)}{p_1(T)}.</div><span class="number">(171)</span></div>
<figure><button type="button" class="drawing" aria-label="放大马尔可夫桥插图"><img width="930" height="396" style="max-width:89.9%" loading="lazy" decoding="async" src="fig/bridge-1.svg" data-day="fig/bridge-1.svg" data-night="fig/bridge-1-night.svg" alt="马尔可夫桥插图"></button><figcaption><b>图 76</b> 蓝线表示 <span class="stop"><span class="math">\P(X_t=1)</span>，</span>绿线表示 <span class="math">\P(X_t=1\mid X_T=1)</span>．到时刻 <span class="stop"><span class="math">T</span>，</span>两者分别为 <span class="math">7/12</span> 和 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<p>当 <span class="math">t=T/3</span> 时，<span class="stop"><span class="math">e^{-3t}=1/2</span>，</span><span class="math">e^{-3(T-t)}=1/4</span>，故 <span class="stop"><span class="math">p_1(t)=1/3</span>，</span><span class="stop"><span class="math">u_1(t)=3/4</span>．</span>给定终点后，中途处于 <span class="math">1</span> 的概率由 <span class="math">1/3</span> 增至 <span class="math">(1/3)(3/4)/(7/12)=3/7</span>．</p>
<div class="folio" id="page-161" data-folio="161"><a href="#page-161">第 161 页</a></div>
<h3 id="section-k-153-3">指定终点后的转移概率</h3>
<p>设 <span class="math">0\le s&lt;t&lt;T</span>，<span class="stop"><span class="math">p_i(s)&gt;0</span>．</span>若已知 <span class="stop"><span class="math">X_s=i</span>，</span>就可以把时刻 <span class="math">s</span> 的状态 <span class="math">i</span> 作为新的起点．要从终点为 <span class="math">1</span> 的路径中求出时刻 <span class="math">t</span> 处于 <span class="math">j</span> 的比例，先求这两个事件同时发生的条件概率．由乘法公式，</p>
<div class="math display">\begin{aligned} &amp;\P(X_t=j,X_T=1\mid X_s=i)\\ &amp;\quad=P_{ij}(s,t)\,\P(X_T=1\mid X_s=i,X_t=j)\\ &amp;\quad=P_{ij}(s,t)\,u_j(t). \end{aligned}</div>
<p>最后一步用了马尔可夫性．同样，增加时刻 <span class="math">s</span> 以前的观测也不改变右边．对 <span class="math">j</span> 求和，左边成为 <span class="stop"><span class="math">u_i(s)</span>，</span>所以 <span class="math">u_i(s)=\sum_j P_{ij}(s,t)u_j(t)</span>．若 <span class="stop"><span class="math">u_i(s)&gt;0</span>，</span>所求转移概率是</p>
<div class="math display">P^*_{ij}(s,t)=\P(X_t=j\mid X_s=i,X_T=1) =\frac{\P(X_t=j,X_T=1\mid X_s=i)}{\P(X_T=1\mid X_s=i)}.</div>
<p>分子为上面算出的联合条件概率，分母为 <span class="stop"><span class="math">u_i(s)</span>，</span>故</p>
<div class="named mainformula"><span class="ename">桥的转移概率</span><div class="math display">P^*_{ij}(s,t)=\frac{P_{ij}(s,t)u_j(t)}{u_i(s)}.</div><span class="number">(172)</span></div>
<p>固定 <span class="stop"><span class="math">i</span>，</span>对 <span class="math">j</span> 求和，结果是 <span class="stop"><span class="math">1</span>．</span>这些转移概率不依赖 <span class="math">s</span> 以前的状态，因而给定终点后的过程依然具有马尔可夫性．</p>
<h3 id="section-k-153-4">跳跃速率随剩余时间的变化</h3>
<p>离 <span class="math">T</span> 越近，从 <span class="math">0</span> 出发后能在 <span class="math">T</span> 时处于 <span class="math">1</span> 的概率越小．在终点为 <span class="math">1</span> 的路径中，若此刻还在 <span class="stop"><span class="math">0</span>，</span>余下的时间内就至少要跳一次．要计算此刻的跳跃速率，对 <span class="math">j\ne i</span> 取 <span class="stop"><span class="math">t=s+h</span>，</span>将桥的转移概率除以 <span class="stop"><span class="math">h</span>．</span>由 <span class="math">u_j</span> 的连续性和生成元的定义，</p>
<div class="math display">\begin{aligned} q^*_{ij}(s) &amp;=\lim_{h\downarrow0}\frac{P_{ij}(s,s+h)}{h} \frac{u_j(s+h)}{u_i(s)} =q_{ij}\frac{u_j(s)}{u_i(s)} . \end{aligned}</div>
<p>令 <span class="stop"><span class="math">s=T/3</span>，</span>则 <span class="math">e^{-3(T-s)}=1/4</span>．从 <span class="math">0</span> 和 <span class="math">1</span> 出发，在 <span class="math">T</span> 时处于 <span class="math">1</span> 的概率分别为 <span class="math">u_0(s)=\tfrac23(1-e^{-3(T-s)})=1/2</span> 和 <span class="math">u_1(s)=\tfrac23+\tfrac13e^{-3(T-s)}=3/4</span>．故</p>
<div class="math display" data-narrow="\begin{gathered}q^*_{01}(s)=2\frac{3/4}{1/2}=3,\\[4pt] q^*_{10}(s)=1\frac{1/2}{3/4}=\frac23 .\end{gathered}">q^*_{01}(s)=2\frac{3/4}{1/2}=3,\qquad q^*_{10}(s)=1\frac{1/2}{3/4}=\frac23 .</div>
<p>原链的速率恒为 <span class="math">2</span> 和 <span class="stop"><span class="math">1</span>．</span>给定终点后，在 <span class="math">s=T/3</span> 时，这两个速率分别为 <span class="math">3</span> 和 <span class="stop"><span class="math">2/3</span>．</span>当 <span class="math">s</span> 趋近 <span class="math">T</span> 时，<span class="math">u_0(s)</span> 趋于零，<span class="math">u_1(s)</span> 趋于 <span class="stop"><span class="math">1</span>．</span>因此从 <span class="math">0</span> 跳至 <span class="math">1</span> 的速率趋于无穷，从 <span class="math">1</span> 离开的速率趋于零．</p>
</div><div class="turn">
<a class="prev" href="#page-158">逐步观测</a>
<a class="next" href="#page-162">观察与事件</a>
</div></section>
<section id="chapter-162" data-title="观察与事件" class="chapter answer" style="--day:#343CDF;--night:#9AB1FF">
<div id="page-162" class="banner" data-folio="162" style="background-image:url(banners/a.webp)"><p>习题解答　·　162 至 163 页</p><h2>观察与事件</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-a">返回习题</a>
<h3 id="answer-a-1"><a href="#task-a-1" aria-label="返回第 1 题">1</a> 两次抛掷结果相同的事件</h3>
<p>设 <span class="math">D</span> 为两次结果相同的事件．相同的两种结果是 <span class="stop"><span class="math">00,11</span>，</span>不同的两种结果是 <span class="stop"><span class="math">01,10</span>．</span>这项记录把样本空间分成两组，</p>
<div class="math display">D=\{00,11\},\qquad D^c=\{01,10\}.</div>
<p>每组选取或舍去，得到的事件为</p>
<div class="math display">\sigma(D)=\bigl\{\varnothing,\{00,11\},\{01,10\},\Omega\bigr\}.</div>
<figure><button type="button" class="drawing" aria-label="放大观察与事件插图"><img width="870" height="171" style="max-width:84.1%" loading="lazy" decoding="async" src="fig/a-sol-1.svg" data-day="fig/a-sol-1.svg" data-night="fig/a-sol-1-night.svg" alt="观察与事件插图"></button><figcaption><b>图 77</b> 蓝色的两个样本点属于 <span class="stop"><span class="math">D</span>，</span>黄色的两个属于 <span class="stop"><span class="math">D^c</span>．</span>四幅图依次表示不选、只选第一组、只选第二组、两组都选．</figcaption></figure>
<p>第一次为正面的事件 <span class="math">A=\{10,11\}</span> 在 <span class="math">D</span> 和 <span class="math">D^c</span> 中各含一个样本点．例如同样记录为“两次相同”，<span class="math">00</span> 的第一次为反面，<span class="math">11</span> 的第一次为正面．因此 <span class="math">A\notin\sigma(D)</span>，仅凭这项记录无法确定第一次的结果．</p>
<h3 id="answer-a-2"><a href="#task-a-2" aria-label="返回第 2 题">2</a> 消除重复计数</h3>
<p>按 <span class="math">00,01,10,11</span> 排列，<span class="math">A=\{10,11\}</span> 与 <span class="math">C=\{01,10\}</span> 两列相加，得到</p>
<div class="math display">\begin{pmatrix}0\\0\\1\\1\end{pmatrix} +\begin{pmatrix}0\\1\\1\\0\end{pmatrix} =\begin{pmatrix}0\\1\\2\\1\end{pmatrix}.</div>
<p>交集 <span class="math">A\cap C=\{10\}</span> 对应第三行．从和中减去交集一列，得到</p>
<div class="math display">\begin{pmatrix}0\\1\\2\\1\end{pmatrix} -\begin{pmatrix}0\\0\\1\\0\end{pmatrix} =\begin{pmatrix}0\\1\\1\\1\end{pmatrix}.</div>
<p>最后一列恰好对应 <span class="math">A\cup C=\{01,10,11\}</span>．</p>
<div class="folio" id="page-163" data-folio="163"><a href="#page-163">第 163 页</a></div>
<h3 id="section-a-155-1">一般事件的并集</h3>
<p>对任意两个事件 <span class="stop"><span class="math">A,C</span>，</span>固定样本点 <span class="stop"><span class="math">\omega</span>．</span>它可能不属于这两个事件中的任何一个，恰属一个，或同时属于两个．逐项列出函数值，得到</p>
<div class="math display">\begin{array}{c|ccc|c} \text{所属事件}&amp;\ind{A}&amp;\ind{C}&amp;\ind{A\cap C}&amp;\ind{A\cup C}\\ \hline \text{都不属于}&amp;0&amp;0&amp;0&amp;0\\ \text{只属于 }A&amp;1&amp;0&amp;0&amp;1\\ \text{只属于 }C&amp;0&amp;1&amp;0&amp;1\\ \text{同时属于}&amp;1&amp;1&amp;1&amp;1 \end{array}</div>
<p>每行中，前两项的和减去第三项都等于最后一项，所以</p>
<div class="math display">\ind{A\cup C}=\ind{A}+\ind{C}-\ind{A\cap C}.</div>
<p>在有限样本空间上，给每个样本点处的等式乘上该点的概率，再对所有样本点求和．例如，<span class="math">\ind{A\cap C}</span> 仅在 <span class="math">A\cap C</span> 内取 <span class="stop"><span class="math">1</span>，</span>其加权和为 <span class="stop"><span class="math">\P(A\cap C)</span>．</span>其余三项同理，得到 <span class="math">\P(A\cup C)=\P(A)+\P(C)-\P(A\cap C)</span>．</p>
<h3 id="answer-a-3"><a href="#task-a-3" aria-label="返回第 3 题">3</a> 同组样本点上的函数值</h3>
<p>把两个函数的值按样本点列在一起，</p>
<div class="math display">\begin{array}{c|cccc} \omega&amp;00&amp;01&amp;10&amp;11\\ \hline X(\omega)&amp;0&amp;1&amp;1&amp;2\\ Y(\omega)&amp;r&amp;\textcolor{rust}{s}&amp;\textcolor{rust}{t}&amp;u \end{array}</div>
<p>若 <span class="stop"><span class="math">Y=f(X)</span>，</span>则 <span class="stop"><span class="math">s=f(1)=t</span>．</span>反过来，若 <span class="stop"><span class="math">s=t</span>，</span>取 <span class="stop"><span class="math">f(0)=r</span>，</span><span class="stop"><span class="math">f(1)=s</span>，</span><span class="stop"><span class="math">f(2)=u</span>，</span>就有 <span class="stop"><span class="math">Y=f(X)</span>．</span>所以所求充要条件为 <span class="stop"><span class="math">s=t</span>．</span></p>
<p>三组的示性向量给出分解</p>
<div class="math display">\begin{pmatrix}r\\s\\s\\u\end{pmatrix} =r\begin{pmatrix}1\\0\\0\\0\end{pmatrix} +s\begin{pmatrix}0\\1\\1\\0\end{pmatrix} +u\begin{pmatrix}0\\0\\0\\1\end{pmatrix}.</div>
<p>若左边是零向量，从第一、第二、第四行依次得到 <span class="stop"><span class="math">r=s=u=0</span>．</span>因此右边三个向量线性无关，又能表示每个符合条件的向量，故构成一组基．一般地，划分中不同组没有公共样本点，示性向量的内积为零．故 <span class="math">m</span> 个非空组的示性向量两两正交，张成一个 <span class="math">m</span> 维子空间．</p>
</div><div class="turn">
<a class="prev" href="#page-160">马尔可夫桥</a>
<a class="next" href="#page-164">概率公理与连续性</a>
</div></section>
<section id="chapter-164" data-title="概率公理与连续性" class="chapter answer" style="--day:#6D31D6;--night:#C6A6FF">
<div id="page-164" class="banner" data-folio="164" style="background-image:url(banners/b.webp)"><p>习题解答　·　164 至 165 页</p><h2>概率公理与连续性</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-b">返回习题</a>
<h3 id="answer-b-1"><a href="#task-b-1" aria-label="返回第 1 题">1</a> 有限可加性与连续性</h3>
<p>设 <span class="math">\mathcal A</span> 由 <span class="math">\N</span> 的所有有限子集及其补集组成，记题设的赋值为 <span class="stop"><span class="math">p</span>．</span>取补集将这两类集合互换．两个有限集的并有限．若 <span class="math">A^c</span> 有限，则 <span class="math">(A\cup B)^c\subseteq A^c</span> 也有限．又因 <span class="math">\N</span> 的补集为空集，全集也在 <span class="math">\mathcal A</span> 中．故 <span class="math">\mathcal A</span> 包含全集，对取补集和有限并封闭，是集合代数．</p>
<p>设 <span class="math">A,B\in\mathcal A</span> 且 <span class="math">A\cap B=\varnothing</span>．若两者均有限，<span class="math">p(A\cup B)=0=0+0</span>．若其中之一的补集有限，不妨设 <span class="math">A^c</span> 有限，则 <span class="math">B\subseteq A^c</span> 有限，<span class="math">p(A\cup B)=1=1+0</span>．两个补集有限的集合不可能互不相交，因为它们的交集的补集仍是有限集．以上两种情形已包含全部可能．将两两不交的集合逐次合并，就得到有限可加性．</p>
<p>要使每个集合的概率都为 <span class="stop"><span class="math">1</span>，</span>可以每次只从全集中删去有限个数．依次删去 <span class="stop"><span class="math">1,2,\ldots</span>，</span>取 <span class="math">H_n=\{k\in\N:k\ge n\}</span>．每个 <span class="math">H_n</span> 的补集只有 <span class="math">n-1</span> 个元素，故</p>
<div class="math display">\begin{array}{rcll} H_1&amp;=&amp;\{1,2,3,4,5,\ldots\} &amp; \textcolor{cobalt}{p(H_1)=1}\\ H_2&amp;=&amp;\{\phantom{1,}2,3,4,5,\ldots\} &amp; \textcolor{cobalt}{p(H_2)=1}\\ H_3&amp;=&amp;\{\phantom{1,2,}3,4,5,\ldots\} &amp; \textcolor{cobalt}{p(H_3)=1}\\ H_4&amp;=&amp;\{\phantom{1,2,3,}4,5,\ldots\} &amp; \textcolor{cobalt}{p(H_4)=1} \end{array}</div>
<p>对每个正整数 <span class="stop"><span class="math">k</span>，</span>都有 <span class="math">k\notin H_{k+1}</span>，所以这列递减集合的交集为空集．<span class="math">p(H_n)</span> 恒为 <span class="stop"><span class="math">1</span>，</span>极限仍为 <span class="stop"><span class="math">1</span>，</span>所以 <span class="math">p</span> 不满足连续性公理．在这个例子中，所有单点集的并就是 <span class="stop"><span class="math">\N</span>，</span>属于 <span class="stop"><span class="math">\mathcal A</span>，</span>可列可加性却不成立．事实上，</p>
<div class="math display" data-narrow="\begin{gathered}p(\N)=1,\\[4pt] \sum_{k=1}^{\infty}p(\{k\})=\sum_{k=1}^{\infty}0=0.\end{gathered}">p(\N)=1,\qquad \sum_{k=1}^{\infty}p(\{k\})=\sum_{k=1}^{\infty}0=0.</div>
<p>此外，所有偶数单点集的并为偶数集．它和它的补集都是无限集，所以它不属于 <span class="stop"><span class="math">\mathcal A</span>，</span>故 <span class="math">\mathcal A</span> 对可列并不封闭．</p>
<div class="folio" id="page-165" data-folio="165"><a href="#page-165">第 165 页</a></div>
<h3 id="answer-b-2"><a href="#task-b-2" aria-label="返回第 2 题">2</a> 首次出现正面的时刻</h3>
<p>事件 <span class="math">\{T=4\}</span> 和 <span class="math">\{T&gt;4\}</span> 分别规定前四次的结果为 <span class="math">0001</span> 和 <span class="stop"><span class="math">0000</span>，</span>概率同为 <span class="stop"><span class="math">1/16</span>．</span>这里 <span class="math">T&gt;4</span> 也包括始终没有正面的情形．</p>
<p>一般地，<span class="math">T=k</span> 要求前 <span class="math">k-1</span> 次为反面，第 <span class="math">k</span> 次为正面．<span class="math">T&gt;n</span> 要求前 <span class="math">n</span> 次均为反面．由独立性，</p>
<div class="math display">\P(T=k)=\left(\frac12\right)^{k-1}\frac12=2^{-k},\qquad \P(T&gt;n)=\left(\frac12\right)^n=2^{-n}.</div>
<p>事件 <span class="math">\{T&lt;\infty\}</span> 是各事件 <span class="math">\{T=k\}</span> 的不交并．它的补集是所有 <span class="math">\{T&gt;n\}</span> 的交集．前 <span class="math">n</span> 个事件的概率之和是 <span class="stop"><span class="math">1-2^{-n}</span>，</span>这也等于 <span class="stop"><span class="math">1-\P(T&gt;n)</span>．</span>分别应用可列可加性和上连续性，得到</p>
<div class="math display" data-narrow="\begin{gathered}\P(T&lt;\infty)=\lim_{n\to\infty}\sum_{k=1}^n 2^{-k}=1,\\[4pt] \P(T=\infty)=\lim_n 2^{-n}=0.\end{gathered}">\P(T&lt;\infty)=\lim_{n\to\infty}\sum_{k=1}^n 2^{-k}=1,\qquad \P(T=\infty)=\lim_n 2^{-n}=0.</div>
<h3 id="answer-b-3"><a href="#task-b-3" aria-label="返回第 3 题">3</a> 有理数集的概率</h3>
<p>将 <span class="math">[0,1)</span> 中的有理数写成最简分数，先按分母、再按分子从小到大排列，得到 <span class="math">0,1/2,1/3,2/3,1/4,3/4,\ldots</span>．记第 <span class="math">k</span> 个数为 <span class="stop"><span class="math">q_k</span>．</span>每个分母下只有有限个分子，所以每个有理数都能排到．最简分数的表示唯一，因而下列并集的各项两两不交．由单点的概率为零和可列可加性，</p>
<div class="math display" data-narrow="\begin{gathered}Q=\bigcup_{k=1}^\infty\{q_k\},\\[4pt] \P(Q)=\sum_{k=1}^\infty\P(\{q_k\})=0.\end{gathered}">Q=\bigcup_{k=1}^\infty\{q_k\},\qquad \P(Q)=\sum_{k=1}^\infty\P(\{q_k\})=0.</div>
<p>有理数集在 <span class="math">[0,1)</span> 中稠密，因而每个非空开区间 <span class="math">(a,b)\subset[0,1)</span> 都含有有理数．由单调性，<span class="math">\P((a,b)\cap Q)\le\P(Q)=0</span>．从区间中删去所有有理数，余下部分的长度为</p>
<div class="math display">\P((a,b)\setminus Q)=\P((a,b))-\P((a,b)\cap Q)=b-a.</div>
<p>稠密性只要求每个非空开区间都与 <span class="math">Q</span> 相交．在这里，每个这样的交集都含有无穷多个点，长度仍是零．</p>
</div><div class="turn">
<a class="prev" href="#page-162">观察与事件</a>
<a class="next" href="#page-166">随机变量与分布</a>
</div></section>
<section id="chapter-166" data-title="随机变量与分布" class="chapter answer" style="--day:#006C6C;--night:#62DCD3">
<div id="page-166" class="banner" data-folio="166" style="background-image:url(banners/c.webp)"><p>习题解答　·　166 至 167 页</p><h2>随机变量与分布</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-c">返回习题</a>
<h3 id="answer-c-1"><a href="#task-c-1" aria-label="返回第 1 题">1</a> 奇偶性生成的事件</h3>
<p>正面总数为奇数的事件是 <span class="stop"><span class="math">A=\{X=1\}</span>，</span>为偶数的事件是 <span class="math">A^c=\{X=0\}\cup\{X=2\}</span>．由这两个集合生成的 <span class="math">\sigma</span> 代数含有四个事件．</p>
<div class="math display">A=\{01,10\},\qquad A^c=\{00,11\},\qquad\varnothing,\qquad\Omega.</div>
<p>按 <span class="math">00,01,10,11</span> 的顺序列出各样本点上的函数值．</p>
<div class="math display">\begin{array}{rcccc} X &amp;0&amp;1&amp;1&amp;2\\ X-1&amp;-1&amp;0&amp;0&amp;1\\ (X-1)^2&amp;\textcolor{cobalt}{1}&amp;\textcolor{rust}{0}&amp;\textcolor{rust}{0}&amp;\textcolor{cobalt}{1} \end{array}</div>
<p><span class="math">X-1</span> 在 <span class="math">A^c</span> 上有两个不同的取值，平方后两者都变成 <span class="stop"><span class="math">1</span>．</span>记 <span class="stop"><span class="math">W=(X-1)^2</span>，</span>则 <span class="stop"><span class="math">W=\ind{A^c}</span>．</span>对任意实数 <span class="stop"><span class="math">t</span>，</span></p>
<div class="math display">\{W\le t\}=\begin{cases} \varnothing,&amp;t&lt;0,\\ A,&amp;0\le t&lt;1,\\ \Omega,&amp;t\ge1. \end{cases}</div>
<p>三种原像都在 <span class="math">\sigma(A)</span> 中，故 <span class="math">W</span> 对它可测．对于平方前的变量，<span class="math">\{X-1\le-1\}=\{00\}</span> 只含 <span class="math">A^c</span> 中的一个样本点，故 <span class="math">X-1</span> 对它不可测．</p>
<h3 id="answer-c-2"><a href="#task-c-2" aria-label="返回第 2 题">2</a> 上限处的跳跃</h3>
<p>读数达到上限 <span class="math">1/2</span> 的条件是 <span class="stop"><span class="math">Y\ge1/2</span>，</span>等价于 <span class="stop"><span class="math">2U-1\ge1/2</span>，</span>即 <span class="stop"><span class="math">U\ge3/4</span>．</span>所以 <span class="math">\P(Z=1/2)=1-3/4=1/4</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量与分布插图"><img width="882" height="111" style="max-width:85.2%" loading="lazy" decoding="async" src="fig/c-sol-1.svg" data-day="fig/c-sol-1.svg" data-night="fig/c-sol-1-night.svg" alt="随机变量与分布插图"></button><figcaption><b>图 78</b> 三个区间的长度分别是 <span class="stop"><span class="math">1/2,1/4,1/4</span>，</span>对应读数为零、在上下限之间、等于上限这三种情形．</figcaption></figure>
<div class="folio" id="page-167" data-folio="167"><a href="#page-167">第 167 页</a></div>
<h3 id="section-c-159-1">读数的分布函数</h3>
<p>下限处仍有 <span class="math">\P(Z=0)=\P(U\le1/2)=1/2</span>．若 <span class="stop"><span class="math">t&lt;1/2</span>，</span>所有被改记为上限的读数都大于 <span class="stop"><span class="math">t</span>，</span>其余读数保持不变．因此 <span class="math">Z\le t</span> 与 <span class="math">Y\le t</span> 是同一个事件．当 <span class="math">t\ge1/2</span> 时，所有读数都不超过 <span class="stop"><span class="math">t</span>．</span>因此</p>
<div class="math display">F_Z(t)=\begin{cases} 0 &amp; t&lt;0,\\ (1+t)/2 &amp; 0\le t&lt;1/2,\\ 1 &amp; t\ge1/2. \end{cases}</div>
<p>在 <span class="math">t=1/2</span> 处，取左极限时使用第二段，求函数值时使用第三段．因此</p>
<div class="math display" data-narrow="\begin{gathered}F_Z(1/2-)=\frac{1+1/2}{2}=\frac34,\\[4pt] F_Z(1/2)=1.\end{gathered}">F_Z(1/2-)=\frac{1+1/2}{2}=\frac34,\qquad F_Z(1/2)=1.</div>
<p>上限处的跳跃高度为 <span class="stop"><span class="math">1-3/4=1/4</span>，</span>与直接计算的结果一致．</p>
<h3 id="answer-c-3"><a href="#task-c-3" aria-label="返回第 3 题">3</a> 同分布与相等</h3>
<p>当 <span class="math">0\le t\le1</span> 时，区间 <span class="math">(0,t]</span> 和 <span class="math">[1-t,1)</span> 长度相同，所以</p>
<div class="math display">\P(U\le t)=t=\P(U\ge1-t)=\P(1-U\le t).</div>
<p>当 <span class="math">t&lt;0</span> 时，两者的分布函数都等于 <span class="stop"><span class="math">0</span>，</span>当 <span class="math">t&gt;1</span> 时都等于 <span class="stop"><span class="math">1</span>．</span>因此 <span class="math">U</span> 与 <span class="math">1-U</span> 同分布．两者相等当且仅当 <span class="stop"><span class="math">U=1/2</span>，</span>所以 <span class="stop"><span class="math">\P(U=1-U)=0</span>．</span></p>
<p>再比较 <span class="math">U+(1-U)</span> 和 <span class="stop"><span class="math">U+U</span>．</span>前者恒为 <span class="stop"><span class="math">1</span>，</span>后者等于 <span class="stop"><span class="math">2U</span>．</span>若 <span class="stop"><span class="math">0&lt;t&lt;2</span>，</span>则</p>
<div class="math display">\P(2U\le t)=\P(U\le t/2)=t/2.</div>
<p>因此 <span class="math">2U</span> 在 <span class="math">(0,2)</span> 上均匀分布．两次相加时，每个加数都在 <span class="math">(0,1)</span> 上均匀分布．第一种情形中，第一个加数增加多少，第二个就减少多少．第二种情形中，两个加数始终相等．要确定和的分布，还需知道两个加数之间的依赖关系．</p>
</div><div class="turn">
<a class="prev" href="#page-164">概率公理与连续性</a>
<a class="next" href="#page-168">期望与勒贝格积分</a>
</div></section>
<section id="chapter-168" data-title="期望与勒贝格积分" class="chapter answer" style="--day:#134EAA;--night:#87C7FF">
<div id="page-168" class="banner" data-folio="168" style="background-image:url(banners/d.webp)"><p>习题解答　·　168 至 169 页</p><h2>期望与勒贝格积分</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-d">返回习题</a>
<h3 id="answer-d-1"><a href="#task-d-1" aria-label="返回第 1 题">1</a> 二阶矩与方差</h3>
<p>仪器读数 <span class="math">Y=\max\{0,2U-1\}</span> 在零点处有概率 <span class="stop"><span class="math">1/2</span>，</span>在 <span class="math">(0,1)</span> 上以密度 <span class="math">1/2</span> 分布．按 <span class="math">Y</span> 的分布积分，在换元公式中取 <span class="stop"><span class="math">g(y)=y^2</span>，</span>得到</p>
<div class="math display">\E[Y^2]=\frac12\cdot0^2+\frac12\int_0^1 y^2\,dy =\frac12\left[\frac{y^3}{3}\right]_0^1=\frac16.</div>
<p>也可以按 <span class="math">U</span> 的分布积分．在 <span class="math">u\le1/2</span> 时，读数为零．在 <span class="math">u&gt;1/2</span> 时，读数为 <span class="stop"><span class="math">2u-1</span>．</span>作代换 <span class="stop"><span class="math">y=2u-1</span>，</span>下限 <span class="math">1/2</span> 对应 <span class="stop"><span class="math">y=0</span>，</span>上限 <span class="math">1</span> 对应 <span class="stop"><span class="math">y=1</span>，</span>且 <span class="stop"><span class="math">du=dy/2</span>，</span>所以</p>
<div class="math display">\E[Y^2]=\int_{1/2}^1 (2u-1)^2\,du=\frac12\int_0^1 y^2\,dy.</div>
<p>用 <span class="math">\E Y=1/4</span> 计算方差．先展开平方，再逐项取期望，得</p>
<div class="math display">\begin{aligned} \Var(Y)&amp;=\E\bigl[(Y-1/4)^2\bigr] =\E[Y^2]-\tfrac12\E Y+\tfrac1{16}\\ &amp;=\tfrac16-\tfrac18+\tfrac1{16}=\tfrac5{48}. \end{aligned}</div>
<p>直接计算离均差的平方时，零点处的贡献变为 <span class="math">\tfrac12(0-1/4)^2=1/32</span>．区间 <span class="math">(0,1)</span> 的贡献为</p>
<div class="math display">\frac12\int_0^1(y-1/4)^2\,dy =\frac{(3/4)^3-(-1/4)^3}{6}=\frac7{96}.</div>
<p>两部分相加得 <span class="math">3/96+7/96=5/48</span>，与展开平方的算法一致．</p>
<h3 id="answer-d-2"><a href="#task-d-2" aria-label="返回第 2 题">2</a> 正部与负部的期望</h3>
<p>每对取值 <span class="math">2^k,-2^k</span> 的概率之和为 <span class="stop"><span class="math">2^{-k}</span>．</span>从 <span class="math">k=1</span> 开始求和，得到总概率 <span class="stop"><span class="math">1</span>．</span>正部 <span class="math">V^+</span> 在 <span class="math">V=2^k</span> 时等于 <span class="stop"><span class="math">2^k</span>，</span>在 <span class="math">V&lt;0</span> 时为零．因此</p>
<div class="math display">\E V^+=\sum_{k=1}^\infty 2^k\,2^{-k-1} =\sum_{k=1}^\infty\frac12=+\infty.</div>
<p>同样，<span class="math">V^-</span> 在 <span class="math">V=-2^k</span> 时等于 <span class="stop"><span class="math">2^k</span>，</span>故 <span class="math">\E V^-=+\infty</span>．两个期望均为正无穷，<span class="math">\E V</span> 没有定义．</p>
<div class="folio" id="page-169" data-folio="169"><a href="#page-169">第 169 页</a></div>
<h3 id="section-d-161-1">两种截断方式</h3>
<p>若先把 <span class="math">2^k</span> 和 <span class="math">-2^k</span> 对应的贡献相加，每一对都相互抵消．这里的求和次序会影响结果．若每次保留 <span class="math">m</span> 对正负取值，和为零．若多保留下一个正值，它对期望的贡献为 <span class="math">2^{m+1}2^{-m-2}=1/2</span>．比较两种截断，</p>
<div class="math display" data-narrow="\begin{gathered}S_m=V\ind{\{-2^m\le V\le2^m\}},\\[4pt] T_m=V\ind{\{-2^m\le V\le2^{m+1}\}}.\end{gathered}">S_m=V\ind{\{-2^m\le V\le2^m\}},\qquad T_m=V\ind{\{-2^m\le V\le2^{m+1}\}}.</div>
<p><span class="math">S_m</span> 保留了 <span class="math">m</span> 对正负取值，<span class="math">T_m</span> 还多保留了一个正值 <span class="stop"><span class="math">2^{m+1}</span>，</span>所以</p>
<div class="math display" data-narrow="\begin{gathered}\E S_m=\frac m2-\frac m2=0,\\[4pt] \E T_m=\frac{m+1}2-\frac m2=\frac12.\end{gathered}">\E S_m=\frac m2-\frac m2=0,\qquad \E T_m=\frac{m+1}2-\frac m2=\frac12.</div>
<p>对于固定的 <span class="math">V</span> 值，只要 <span class="stop"><span class="math">2^m\ge|V|</span>，</span>两种截断都等于 <span class="stop"><span class="math">V</span>．</span>因此两列随机变量有相同的逐点极限，期望的极限却不同．若存在可积的 <span class="math">H</span> 使每个 <span class="stop"><span class="math">|S_m|\le H</span>，</span>取极限就得 <span class="stop"><span class="math">|V|\le H</span>，</span>与 <span class="math">\E|V|=+\infty</span> 矛盾．对 <span class="math">T_m</span> 也一样，两列都不满足支配收敛定理的条件．</p>
<h3 id="answer-d-3"><a href="#task-d-3" aria-label="返回第 3 题">3</a> 尾概率求和公式</h3>
<p>取定一个样本点，设 <span class="math">N</span> 在该点的值是 <span class="stop"><span class="math">r</span>．</span>不超过 <span class="math">r</span> 的正整数恰好有 <span class="math">r</span> 个．若只考察前 <span class="math">m</span> 个正整数，符合条件的个数便是 <span class="stop"><span class="math">\min(r,m)</span>．</span>例如 <span class="math">r=3</span> 时，前五个示性函数的值依次为 <span class="stop"><span class="math">1,1,1,0,0</span>．</span>一般地，</p>
<div class="math display">\min(N,m)=\sum_{k=1}^m\ind{\{N\ge k\}}.</div>
<p>右边是有限和，逐项取期望，得到</p>
<div class="math display">\E[\min(N,m)]=\sum_{k=1}^m\P(N\ge k).</div>
<p>左边的非负随机变量随 <span class="math">m</span> 递增到 <span class="stop"><span class="math">N</span>，</span>右边是非负级数的部分和．由单调收敛定理，</p>
<div class="math display">\E N=\lim_m\E[\min(N,m)]=\sum_{k=1}^\infty\P(N\ge k).</div>
<p>这里允许两边同时为正无穷．例如独立地抛掷公平硬币，记首次出现正面时的抛掷次数为 <span class="stop"><span class="math">N</span>．</span>前 <span class="math">m</span> 次全为反面的概率 <span class="math">2^{-m}</span> 趋于零，所以永不出现正面的概率为零，在该事件上约定 <span class="stop"><span class="math">N=0</span>．</span>除去这个事件，<span class="math">N\ge k</span> 等价于前 <span class="math">k-1</span> 次都是反面，故 <span class="math">\E N=\sum_{k=1}^\infty 2^{-(k-1)}=2</span>．</p>
</div><div class="turn">
<a class="prev" href="#page-166">随机变量与分布</a>
<a class="next" href="#page-170">独立性与贝叶斯公式</a>
</div></section>
<section id="chapter-170" data-title="独立性与贝叶斯公式" class="chapter answer" style="--day:#AA2459;--night:#FF97BD">
<div id="page-170" class="banner" data-folio="170" style="background-image:url(banners/e.webp)"><p>习题解答　·　170 至 171 页</p><h2>独立性与贝叶斯公式</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-e">返回习题</a>
<h3 id="answer-e-1"><a href="#task-e-1" aria-label="返回第 1 题">1</a> 观察方式与条件概率</h3>
<p>完整的结果由两次抛币结果和所选的观察位置组成．两次抛币有四种等可能的结果．观察位置有两种选法，且选择与抛币结果独立．所以每种完整结果的概率都是 <span class="math">(1/4)(1/2)=1/8</span>．</p>
<p>记 <span class="math">C</span> 为所选位置出现正面的事件．选中第一次时，符合条件的结果为 <span class="stop"><span class="math">10,11</span>．</span>选中第二次时，符合条件的结果为 <span class="stop"><span class="math">01,11</span>．</span>圆圈标出所选的位置．</p>
<figure><button type="button" class="drawing" aria-label="放大独立性与贝叶斯公式插图"><img width="600" height="120" style="max-width:58.0%" loading="lazy" decoding="async" src="fig/e-sol-1.svg" data-day="fig/e-sol-1.svg" data-night="fig/e-sol-1-night.svg" alt="独立性与贝叶斯公式插图"></button></figure>
<p>这四种完整结果中，<span class="math">11</span> 占了两种．记 <span class="math">B</span> 为两次都是正面的事件，便有</p>
<div class="math display">\P(B\mid C)=\frac{\P(B\cap C)}{\P(C)}=\frac{2/8}{4/8}=\frac12.</div>
<p>若条件改为至少有一次正面，则 <span class="math">01,10,11</span> 各配上任一位置都符合条件，共有六种完整结果，其中 <span class="math">11</span> 仍占两种，故已知至少有一次正面时，两次都是正面的条件概率为 <span class="stop"><span class="math">2/6=1/3</span>．</span>若要求所选位置为正面，<span class="math">01</span> 与 <span class="math">10</span> 各有一种选法会因所选位置为反面而被排除．</p>
<h3 id="answer-e-2"><a href="#task-e-2" aria-label="返回第 2 题">2</a> 不相关与独立</h3>
<p>把 <span class="math">B_1,B_2</span> 依次代入 <span class="math">U=B_1+B_2-1</span> 和 <span class="stop"><span class="math">V=U^2</span>，</span>按四种等可能的结果求平均．</p>
<div class="math display" data-narrow="\begin{gathered}\begin{array}{crrrr}(B_1,B_2)&amp;00&amp;01&amp;10&amp;11\\U &amp;-1&amp;0&amp;0&amp;1\\ V &amp;1&amp;0&amp;0&amp;1\\ UV&amp;-1&amp;0&amp;0&amp;1\end{array}\\[5pt]\begin{aligned}\E U&amp;=(-1+0+0+1)/4=0,\\ \E V&amp;=(1+0+0+1)/4=1/2,\\ \E[UV]&amp;=(-1+0+0+1)/4=0.\end{aligned}\end{gathered}">\begin{array}{crrrrl} (B_1,B_2)&amp;00&amp;01&amp;10&amp;11&amp;\text{期望}\\ U &amp;-1&amp;0&amp;0&amp;1 &amp;(-1+0+0+1)/4=0\\ V &amp; 1&amp;0&amp;0&amp;1 &amp;(1+0+0+1)/4=1/2\\ UV&amp;-1&amp;0&amp;0&amp;1 &amp;(-1+0+0+1)/4=0 \end{array}</div>
<p>第一行数值与最后一行相同，因为 <span class="math">U</span> 只取 <span class="stop"><span class="math">-1,0,1</span>，</span>故 <span class="stop"><span class="math">UV=U^3=U</span>．</span>于是 <span class="math">\E[UV]=0=\E[U]\E[V]</span>，即 <span class="math">U,V</span> 不相关．</p>
<p>由 <span class="stop"><span class="math">V=U^2</span>，</span>两个事件 <span class="math">\{U=0\}</span> 与 <span class="math">\{V=0\}</span> 完全相同，都只含 <span class="stop"><span class="math">01,10</span>．</span>因此</p>
<div class="math display" data-narrow="\begin{gathered}\P(U=0,V=0)=\frac12,\\[4pt] \P(U=0)\P(V=0)=\frac14.\end{gathered}">\P(U=0,V=0)=\frac12,\qquad \P(U=0)\P(V=0)=\frac14.</div>
<p>这一对事件不独立，故 <span class="math">U,V</span> 不独立．若 <span class="math">U,V</span> 独立，则 <span class="math">U^2,V</span> 也应当独立，因为 <span class="math">U^2</span> 的取值由 <span class="math">U</span> 确定．本例中 <span class="math">U^2=V</span> 且 <span class="stop"><span class="math">V^2=V</span>，</span>所以 <span class="stop"><span class="math">\E[U^2V]=1/2</span>，</span>而 <span class="math">\E[U^2]\E[V]=1/4</span>．</p>
<div class="folio" id="page-171" data-folio="171"><a href="#page-171">第 171 页</a></div>
<h3 id="answer-e-3"><a href="#task-e-3" aria-label="返回第 3 题">3</a> 一次更新与逐次更新</h3>
<p>记选中偏币为 <span class="stop"><span class="math">H</span>，</span>第一次出现正面为 <span class="stop"><span class="math">A</span>，</span>第二次出现正面为 <span class="stop"><span class="math">D</span>．</span>给定硬币种类，两次抛掷独立．故给定偏币时，两次均为正面的概率是 <span class="stop"><span class="math">(3/4)^2</span>，</span>给定公平币时是 <span class="stop"><span class="math">(1/2)^2</span>．</span></p>
<p>事件 <span class="math">A\cap D</span> 表示两次均为正面．按抽到的币种，将它分为两个互斥事件 <span class="math">H\cap A\cap D</span> 和 <span class="math">H^c\cap A\cap D</span>．由乘法公式，</p>
<div class="math display" data-narrow="\begin{aligned} \P(H\cap A\cap D)&amp;=\P(H)\P(A\cap D\mid H)\\ &amp;=\tfrac14(\tfrac34)^2=\tfrac9{64},\\[4pt] \P(H^c\cap A\cap D)&amp;=\P(H^c)\P(A\cap D\mid H^c)\\ &amp;=\tfrac34(\tfrac12)^2=\tfrac{12}{64}. \end{aligned}">\begin{aligned} \P(H\cap A\cap D)&amp;=\P(H)\P(A\cap D\mid H) =\tfrac14(\tfrac34)^2=\tfrac9{64},\\ \P(H^c\cap A\cap D)&amp;=\P(H^c)\P(A\cap D\mid H^c) =\tfrac34(\tfrac12)^2=\tfrac{12}{64}. \end{aligned}</div>
<p>因而在两次均为正面的条件下，偏币的后验概率是</p>
<div class="math display">\P(H\mid A\cap D)= \frac{9/64}{9/64+12/64}=\frac{9}{21}=\frac37.</div>
<h3 id="section-e-163-1">把第一次的后验概率用于第二次计算</h3>
<p>只观察第一次正面时，偏币与公平币的后验概率分别为</p>
<div class="math display" data-narrow="\begin{gathered}\P(H\mid A)=\frac{(1/4)(3/4)}{(1/4)(3/4)+(3/4)(1/2)}=\frac13, \\[4pt] \P(H^c\mid A)=\frac23.\end{gathered}">\P(H\mid A)=\frac{(1/4)(3/4)}{(1/4)(3/4)+(3/4)(1/2)}=\frac13, \qquad \P(H^c\mid A)=\frac23.</div>
<p>给定硬币种类后，第一次正面不改变第二次出现正面的概率，所以 <span class="math">\P(D\mid A\cap H)=3/4</span>，<span class="math">\P(D\mid A\cap H^c)=1/2</span>．在条件概率测度 <span class="math">\P(\,\cdot\mid A)</span> 下用贝叶斯公式，得</p>
<div class="math display">\P(H\mid A\cap D) =\frac{(1/3)(3/4)}{(1/3)(3/4)+(2/3)(1/2)} =\frac{1/4}{7/12}=\frac37.</div>
<p>两种计算的关系也可以用概率之比表示．将偏币与公平币的后验概率相除时，贝叶斯公式中的分母相消，得到</p>
<div class="math display">\frac{\P(H\mid A)}{\P(H^c\mid A)} =\frac{\P(H)}{\P(H^c)}\frac{\P(A\mid H)}{\P(A\mid H^c)} =\frac13\cdot\frac32=\frac12.</div>
<p>给定币种，第二次出现正面的概率仍分别是 <span class="math">3/4</span> 和 <span class="stop"><span class="math">1/2</span>．</span>因此第二次观察到正面后，这个比值再乘 <span class="math">(3/4)/(1/2)=3/2</span>，由 <span class="math">1/2</span> 变为 <span class="stop"><span class="math">3/4</span>．</span>两种硬币的后验概率之和为 <span class="stop"><span class="math">1</span>，</span>比为 <span class="stop"><span class="math">3:4</span>，</span>所以偏币的后验概率是 <span class="stop"><span class="math">3/(3+4)=3/7</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-168">期望与勒贝格积分</a>
<a class="next" href="#page-172">条件期望与正交投影</a>
</div></section>
<section id="chapter-172" data-title="条件期望与正交投影" class="chapter answer" style="--day:#5A25B9;--night:#C5A8FF">
<div id="page-172" class="banner" data-folio="172" style="background-image:url(banners/f.webp)"><p>习题解答　·　172 至 173 页</p><h2>条件期望与正交投影</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-f">返回习题</a>
<h3 id="answer-f-1"><a href="#task-f-1" aria-label="返回第 1 题">1</a> 由组内概率计算加权平均</h3>
<p>记 <span class="stop"><span class="math">X=B_1+B_2</span>．</span>先设 <span class="stop"><span class="math">0&lt;p&lt;1</span>，</span>则 <span class="math">B_1=0</span> 和 <span class="math">B_1=1</span> 两组都有正概率．在第 <span class="math">i</span> 组内，<span class="math">X</span> 的两个可能值是 <span class="math">i</span> 和 <span class="stop"><span class="math">i+1</span>．</span>由独立性，</p>
<div class="math display">\P(X=i+1\mid B_1=i) =\frac{\P(B_1=i,B_2=1)}{\P(B_1=i)} =\frac{\P(B_1=i)p}{\P(B_1=i)}=p .</div>
<p>因此两个值的条件概率依次为 <span class="math">1-p</span> 和 <span class="stop"><span class="math">p</span>，</span>组内平均值为</p>
<div class="math display">i(1-p)+(i+1)p=i+p .</div>
<p>由于 <span class="math">X</span> 有界，条件期望就是最佳均方预测．两组合起来得到 <span class="stop"><span class="math">Y=B_1+p</span>．</span>残差中的 <span class="math">B_1</span> 相消，故</p>
<div class="math display" data-narrow="\begin{aligned} \E[(X-Y)^2]&amp;=\E[(B_2-p)^2]\\ &amp;=(1-p)(0-p)^2+p(1-p)^2\\ &amp;=p(1-p)\bigl[p+(1-p)\bigr]\\ &amp;=p(1-p). \end{aligned}">\begin{aligned} \E[(X-Y)^2]&amp;=\E[(B_2-p)^2]\\ &amp;=(1-p)(0-p)^2+p(1-p)^2\\ &amp;=p(1-p)\bigl[p+(1-p)\bigr]=p(1-p). \end{aligned}</div>
<p>若 <span class="stop"><span class="math">p=0</span>，</span>则两次结果都是反面，<span class="math">X=Y=0</span> 几乎处处成立．若 <span class="stop"><span class="math">p=1</span>，</span>则 <span class="math">X=Y=2</span> 几乎处处成立．两种情形中，另一组的概率为零，那一组的预测值不影响均方误差．</p>
<h4>用矩阵核对</h4>
<p>以 <span class="math">p=3/4</span> 为例．按 <span class="math">00,01,10,11</span> 的次序，四个样本点的概率为 <span class="stop"><span class="math">(1,3,3,9)/16</span>．</span>第一组的两个概率同除以 <span class="stop"><span class="math">4/16</span>，</span>第二组的同除以 <span class="stop"><span class="math">12/16</span>，</span>都得到组内权重 <span class="stop"><span class="math">1/4,3/4</span>．</span>将各组的加权平均值填回这一组，得到</p>
<div class="math display">\frac14\begin{pmatrix} \textcolor{cobalt}{1}&amp;\textcolor{cobalt}{3}&amp;0&amp;0\\ \textcolor{cobalt}{1}&amp;\textcolor{cobalt}{3}&amp;0&amp;0\\ 0&amp;0&amp;\textcolor{violet}{1}&amp;\textcolor{violet}{3}\\ 0&amp;0&amp;\textcolor{violet}{1}&amp;\textcolor{violet}{3} \end{pmatrix} \begin{pmatrix}0\\1\\1\\2\end{pmatrix} =\begin{pmatrix}\textcolor{cobalt}{3/4}\\\textcolor{cobalt}{3/4}\\\textcolor{violet}{7/4}\\\textcolor{violet}{7/4}\end{pmatrix}.</div>
<p>两组内的残差依次都是 <span class="stop"><span class="math">-3/4,1/4</span>，</span>加权和为 <span class="math">(1/4)(-3/4)+(3/4)(1/4)=0</span>．</p>
<div class="folio" id="page-173" data-folio="173"><a href="#page-173">第 173 页</a></div>
<h3 id="answer-f-2"><a href="#task-f-2" aria-label="返回第 2 题">2</a> 两次观测所生成的事件族</h3>
<p>本题的硬币是公平的，四个样本点的概率均为 <span class="stop"><span class="math">1/4</span>．</span>第一次的结果将样本空间分成 <span class="math">\{00,01\}</span> 和 <span class="math">\{10,11\}</span> 两组，这个划分生成 <span class="stop"><span class="math">\G</span>．</span>每组内 <span class="math">B_2</span> 等可能地取 <span class="stop"><span class="math">0,1</span>，</span>故 <span class="math">\E[B_2\mid\G]=1/2</span>．常数 <span class="math">1/2</span> 本身是 <span class="math">\mathcal H</span> 可测的，在每个 <span class="math">A\in\mathcal H</span> 上的积分都等于 <span class="stop"><span class="math">\P(A)/2</span>．</span>因此</p>
<div class="math display">\E\big[\E[B_2\mid\G]\mid\mathcal H\big] =\E[1/2\mid\mathcal H]=1/2 .</div>
<p>另一方面，<span class="math">\mathcal H</span> 由第二次的结果生成．在 <span class="math">\{00,10\}</span> 上，<span class="math">B_2</span> 恒为 <span class="stop"><span class="math">0</span>，</span>在 <span class="math">\{01,11\}</span> 上恒为 <span class="stop"><span class="math">1</span>．</span>取组内平均不改变这两个值，故 <span class="math">\E[B_2\mid\mathcal H]=B_2</span>．两个条件期望在四个样本点上处处不同．</p>
<p>塔式性质在这里要求 <span class="math">\mathcal H\subseteq\G</span>．事件 <span class="math">\{B_2=1\}=\{01,11\}</span> 属于 <span class="stop"><span class="math">\mathcal H</span>，</span>却只包含 <span class="math">\G</span> 的每一组中的一个样本点，因而不属于 <span class="stop"><span class="math">\G</span>．</span></p>
<h3 id="answer-f-3"><a href="#task-f-3" aria-label="返回第 3 题">3</a> 利用竖直截线计算条件概率</h3>
<p>令 <span class="stop"><span class="math">D=\{V\le U\}</span>．</span>在横坐标为 <span class="math">u</span> 的竖直截线上，满足 <span class="math">v\le u</span> 的部分长为 <span class="stop"><span class="math">u</span>，</span>因此取 <span class="math">Y=U</span> 作为条件概率的候选值．</p>
<figure><button type="button" class="drawing" aria-label="放大条件期望与正交投影插图"><img width="615" height="273" style="max-width:59.4%" loading="lazy" decoding="async" src="fig/f-sol-1.svg" data-day="fig/f-sol-1.svg" data-night="fig/f-sol-1-night.svg" alt="条件期望与正交投影插图"></button><figcaption><b>图 79</b> 横坐标取定为 <span class="math">u</span> 的事件概率为零．截线长度给出被积函数，对一组横坐标积分才能得到面积．</figcaption></figure>
<p><span class="math">Y</span> 有界且 <span class="math">\sigma(U)</span> 可测．<span class="math">\sigma(U)</span> 中的每个事件都能写成 <span class="stop"><span class="math">\{U\in B\}</span>，</span>其中 <span class="math">B</span> 为 <span class="math">[0,1]</span> 上的博雷尔集．由均匀分布，按竖直截线积分得</p>
<div class="math display">\int_{\{U\in B\}}\ind D\,d\P =\int_B\left(\int_0^u 1\,dv\right)du =\int_B u\,du=\int_{\{U\in B\}} U\,d\P .</div>
<p>故 <span class="math">\P(D\mid\sigma(U))=U</span> 几乎处处成立．取 <span class="stop"><span class="math">B=[0,1]</span>，</span>得 <span class="stop"><span class="math">\P(D)=1/2</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-170">独立性与贝叶斯公式</a>
<a class="next" href="#page-174">随机变量的收敛方式</a>
</div></section>
<section id="chapter-174" data-title="随机变量的收敛方式" class="chapter answer" style="--day:#2244BF;--night:#99B7FF">
<div id="page-174" class="banner" data-folio="174" style="background-image:url(banners/g.webp)"><p>习题解答　·　174 至 175 页</p><h2>随机变量的收敛方式</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-g">返回习题</a>
<h3 id="answer-g-1"><a href="#task-g-1" aria-label="返回第 1 题">1</a> 移动区间每组的首项</h3>
<p>第 <span class="math">k</span> 组从第 <span class="math">2^k</span> 行开始．在组内编号 <span class="math">j=0</span> 时，有色区间为 <span class="stop"><span class="math">[0,2^{-k})</span>，</span>即</p>
<div class="math display">X_{2^k}(\omega)=\ind{[0,2^{-k})}(\omega) =\begin{cases}1,&amp;0\le\omega&lt;2^{-k},\\0,&amp;2^{-k}\le\omega&lt;1.\end{cases}</div>
<p>例如，<span class="math">\omega=1/3</span> 时，保留的是原图第 <span class="math">1,2,4,8,\ldots</span> 行．第 <span class="math">5</span> 行虽有 <span class="stop"><span class="math">X_5(1/3)=1</span>，</span>它属于第 <span class="math">2</span> 组的第二项，故略去．前四个保留区间的长度为 <span class="math">1,1/2,1/4,1/8</span>，所以</p>
<div class="math display">X_1(1/3)=1,\quad X_2(1/3)=1,\quad X_4(1/3)=0,\quad X_8(1/3)=0.</div>
<p>固定 <span class="stop"><span class="math">\omega&gt;0</span>．</span>由于 <span class="math">2^{-k}</span> 递减到零，可取 <span class="math">K</span> 使 <span class="math">2^{-K}\le\omega</span>．对所有 <span class="stop"><span class="math">k\ge K</span>，</span>均有 <span class="math">2^{-k}\le2^{-K}\le\omega</span>．区间右端点不属于区间，所以即使取等号，<span class="math">X_{2^k}(\omega)</span> 也等于零．在 <span class="math">\omega=0</span> 处，各项恒为 <span class="stop"><span class="math">1</span>．</span></p>
<p>极限为零的集合是 <span class="stop"><span class="math">(0,1)</span>，</span>其概率等于 <span class="stop"><span class="math">1</span>，</span>故这个子序列几乎处处收敛到零．原序列在每一点上都有无穷多项为 <span class="stop"><span class="math">1</span>，</span>其中一些项在取子序列时被略去．对于每个 <span class="stop"><span class="math">\omega&gt;0</span>，</span>取子序列后只有有限项为 <span class="stop"><span class="math">1</span>．</span></p>
<h4>起始组号依赖样本点</h4>
<p>若 <span class="stop"><span class="math">\omega=1/3</span>，</span>可取 <span class="stop"><span class="math">K=2</span>．</span>若 <span class="stop"><span class="math">\omega=1/300</span>，</span>因为 <span class="math">2^8=256&lt;300&lt;512=2^9</span>，最小的 <span class="math">K</span> 为 <span class="stop"><span class="math">9</span>．</span>对任意给定的 <span class="stop"><span class="math">K</span>，</span>区间 <span class="math">(0,2^{-K})</span> 内的每个点在第 <span class="math">K</span> 组的首项仍取 <span class="stop"><span class="math">1</span>．</span></p>
<h3 id="answer-g-2"><a href="#task-g-2" aria-label="返回第 2 题">2</a> 区间长度与函数高度</h3>
<p>当 <span class="math">\omega&gt;0</span> 时，只要 <span class="math">n&gt;1/\omega</span>，就有 <span class="math">1/n&lt;\omega</span>，从而 <span class="math">Z_n(\omega)=0</span>．这个结论与 <span class="math">\alpha</span> 无关．在 <span class="math">\omega=0</span> 处，<span class="math">Z_n(0)=n^\alpha</span>，当 <span class="math">\alpha&lt;0</span> 时它趋于零，当 <span class="math">\alpha=0</span> 时恒为 <span class="stop"><span class="math">1</span>，</span>当 <span class="math">\alpha&gt;0</span> 时趋于无穷．单点 <span class="math">\{0\}</span> 的概率为零，因此所有实数 <span class="math">\alpha</span> 都使 <span class="math">Z_n</span> 几乎处处收敛到零．</p>
<p>由于示性函数的平方等于自身，<span class="math">Z_n^2=n^{2\alpha}\ind{[0,1/n)}</span>．取期望得</p>
<div class="math display">\E[Z_n^2]=n^{2\alpha}\P([0,1/n))=n^{2\alpha-1}.</div>
<p>指数 <span class="math">2\alpha-1</span> 为负时，右边趋于零，指数为零时恒为 <span class="stop"><span class="math">1</span>，</span>指数为正时趋于无穷．所以均方收敛到零的充要条件是 <span class="math">\alpha&lt;1/2</span>．</p>
<div class="folio" id="page-175" data-folio="175"><a href="#page-175">第 175 页</a></div>
<h3 id="section-g-167-1">均方误差的临界情形</h3>
<p>当 <span class="math">\alpha=1/2</span> 时，<span class="math">Z_n^2</span> 的图像在长度为 <span class="math">1/n</span> 的区间上高为 <span class="stop"><span class="math">n</span>．</span>均方误差等于这个矩形的面积．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量的收敛方式插图"><img width="873" height="276" style="max-width:84.3%" loading="lazy" decoding="async" src="fig/g-sol-1.svg" data-day="fig/g-sol-1.svg" data-night="fig/g-sol-1-night.svg" alt="随机变量的收敛方式插图"></button><figcaption><b>图 80</b> 从 <span class="math">n=4</span> 到 <span class="stop"><span class="math">n=16</span>，</span><span class="math">Z_n^2</span> 的高度变为四倍，底长缩至四分之一，面积仍为 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<p>同一个例子中，平均绝对误差为 <span class="math">\E|Z_n|=n^\alpha/n=n^{\alpha-1}</span>．要使它趋于零只需 <span class="stop"><span class="math">\alpha&lt;1</span>．</span>例如取 <span class="stop"><span class="math">\alpha=3/4</span>，</span>则</p>
<div class="math display">\E|Z_n|=n^{-1/4},\qquad \E[Z_n^2]=n^{1/2}.</div>
<p>此时平均绝对误差趋于零，均方误差趋于无穷．</p>
<h3 id="answer-g-3"><a href="#task-g-3" aria-label="返回第 3 题">3</a> 依分布收敛到常数</h3>
<p>令 <span class="math">F_n</span> 为 <span class="math">X_n</span> 的分布函数，<span class="math">F</span> 为常数 <span class="math">c</span> 的分布函数．由于常数随机变量在每个样本点都等于 <span class="stop"><span class="math">c</span>，</span>所以</p>
<div class="math display">F(t)=\begin{cases}0,&amp;t&lt;c,\\1,&amp;t\ge c.\end{cases}</div>
<p>在 <span class="math">t=c</span> 处，定义未要求 <span class="math">F_n(c)</span> 收敛．固定 <span class="math">\varepsilon&gt;0</span>，点 <span class="math">c-\varepsilon</span> 和 <span class="math">c+\varepsilon</span> 都是 <span class="math">F</span> 的连续点．由依分布收敛，</p>
<div class="math display" data-narrow="\begin{gathered}\lim_n F_n(c-\varepsilon)=0,\\[4pt] \lim_n F_n(c+\varepsilon)=1 .\end{gathered}">\lim_n F_n(c-\varepsilon)=0,\qquad \lim_n F_n(c+\varepsilon)=1 .</div>
<p>相减得到 <span class="math">\P(c-\varepsilon&lt;X_n\le c+\varepsilon)</span> 趋于 <span class="stop"><span class="math">1</span>．</span>这个区间不含左端点，包含在闭区间 <span class="math">[c-\varepsilon,c+\varepsilon]</span> 内，故</p>
<div class="math display">0\le\P(|X_n-c|&gt;\varepsilon) \le 1-\bigl[F_n(c+\varepsilon)-F_n(c-\varepsilon)\bigr].</div>
<p>右端趋于零，因此 <span class="math">X_n</span> 依概率收敛到 <span class="stop"><span class="math">c</span>．</span>这里的极限是常数，误差超过 <span class="math">\varepsilon</span> 的概率完全由 <span class="math">X_n</span> 的分布决定．</p>
</div><div class="turn">
<a class="prev" href="#page-172">条件期望与正交投影</a>
<a class="next" href="#page-176">大数定律</a>
</div></section>
<section id="chapter-176" data-title="大数定律" class="chapter answer" style="--day:#006B6B;--night:#60DBBD">
<div id="page-176" class="banner" data-folio="176" style="background-image:url(banners/h.webp)"><p>习题解答　·　176 至 177 页</p><h2>大数定律</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-h">返回习题</a>
<h3 id="answer-h-1"><a href="#task-h-1" aria-label="返回第 1 题">1</a> 与正面概率无关的上界</h3>
<p>切比雪夫不等式给出的概率上界为 <span class="math">p(1-p)/(n\varepsilon^2)</span>．取定 <span class="math">\varepsilon=0.05</span> 后，若要同一个 <span class="math">n</span> 对所有 <span class="math">p</span> 都适用，就要使这个上界在 <span class="math">0\le p\le1</span> 上的最大值也不超过 <span class="stop"><span class="math">0.05</span>．</span></p>
<p>分子配方得</p>
<div class="math display">p(1-p)=\frac14-\left(p-\frac12\right)^2\le\frac14.</div>
<p>在 <span class="math">p=1/2</span> 处等号成立．因此对任意 <span class="stop"><span class="math">p</span>，</span></p>
<div class="math display">\P(|M_n-p|\ge0.05)\le\frac{1}{4n(0.05)^2}=\frac{100}n .</div>
<p>由 <span class="math">100/n\le0.05</span> 得 <span class="math">n\ge100/0.05=2000</span>．取 <span class="math">n=2000</span> 即可．这是用切比雪夫不等式得到的充分条件，实际所需的最少次数可能更小．</p>
<p>这里控制的是某个指定时刻的偏差．例如，从第 <span class="math">2000</span> 次起至少一次偏差达到 <span class="stop"><span class="math">0.05</span>，</span>对应的事件为 <span class="math">\bigcup_{n\ge2000}\{|M_n-p|\ge0.05\}</span>，上面的单次估计不能直接用作这个并集的概率上界．</p>
<h3 id="answer-h-2"><a href="#task-h-2" aria-label="返回第 2 题">2</a> 重复记录的方差</h3>
<p>记一次公平抛币的正面示性变量为 <span class="stop"><span class="math">B</span>，</span>则 <span class="stop"><span class="math">\E B=1/2</span>，</span><span class="stop"><span class="math">\Var(B)=1/4</span>．</span>以 <span class="math">n=4</span> 为例，</p>
<div class="math display" data-narrow="\begin{gathered} \text{独立抛四次}\\ \Var(B_1+B_2+B_3+B_4)=4\times\tfrac14=1,\\ \text{重复记录四次}\\ \Var(B+B+B+B)=4^2\times\tfrac14=4. \end{gathered}">\begin{aligned} \text{独立抛四次}\quad &amp;\Var(B_1+B_2+B_3+B_4)=4\times\tfrac14=1,\\ \text{重复记录四次}\quad &amp;\Var(B+B+B+B)=4^2\times\tfrac14=4. \end{aligned}</div>
<p>将中心化的总和与自身相乘，一共有 <span class="math">4\times4=16</span> 项．第一行的四次抛掷独立，十二个交叉项的期望都是零．第二行的十六项均为 <span class="stop"><span class="math">(B-1/2)^2</span>，</span>每项的期望都是 <span class="stop"><span class="math">1/4</span>．</span>总数除以 <span class="math">4</span> 后，方差除以 <span class="stop"><span class="math">16</span>，</span>所得均值的方差分别为 <span class="math">1/16</span> 和 <span class="stop"><span class="math">1/4</span>．</span></p>
<p>一般地，重复记录 <span class="math">n</span> 次的均值仍是 <span class="stop"><span class="math">nB/n=B</span>，</span>方差始终为 <span class="stop"><span class="math">1/4</span>．</span>无论抛币结果如何，<span class="stop"><span class="math">|B-1/2|=1/2</span>，</span>故对每个 <span class="math">n</span> 都有</p>
<div class="math display">\P\left(\left|\frac{nB}{n}-\frac12\right|&gt;\frac14\right)=1 .</div>
<p>记录均值与 <span class="math">1/2</span> 相差超过 <span class="math">1/4</span> 的概率恒为 <span class="stop"><span class="math">1</span>，</span>所以记录均值不依概率收敛到 <span class="stop"><span class="math">1/2</span>．</span></p>
<div class="folio" id="page-177" data-folio="177"><a href="#page-177">第 177 页</a></div>
<h3 id="answer-h-3"><a href="#task-h-3" aria-label="返回第 3 题">3</a> 正部与负部的分解</h3>
<p>记 <span class="math">T_n=Y_1+\cdots+Y_n</span>，<span class="stop"><span class="math">\mu=\E Y_1</span>，</span><span class="math">\sigma^2=\Var(Y_1)&lt;\infty</span>．独立同分布保证 <span class="stop"><span class="math">\E T_n=n\mu</span>，</span><span class="math">\Var(T_n)=n\sigma^2</span>．</p>
<h3 id="section-h-169-1">非负随机变量</h3>
<p>先设各 <span class="stop"><span class="math">Y_i\ge0</span>．</span>在 <span class="math">n=k^2</span> 时，样本均值的方差为 <span class="math">k^2\sigma^2/k^4=\sigma^2/k^2</span>．对每个正整数 <span class="stop"><span class="math">m</span>，</span>由切比雪夫不等式，</p>
<div class="math display">\sum_{k=1}^{\infty}\P\left(\left|\frac{T_{k^2}}{k^2}-\mu\right|\ge\frac1m\right) \le m^2\sigma^2\sum_{k=1}^{\infty}\frac1{k^2}&lt;\infty.</div>
<p>由博雷尔和坎泰利的第一引理，几乎必然只有有限多个 <span class="math">k</span> 的偏差达到 <span class="stop"><span class="math">1/m</span>．</span>对所有 <span class="math">m</span> 取概率为 <span class="math">1</span> 的事件的交，在此交集上，<span class="math">T_{k^2}/k^2</span> 收敛于 <span class="stop"><span class="math">\mu</span>．</span></p>
<p>非负性保证 <span class="math">T_n</span> 单调不减，且更换分母时不等号方向确定．对 <span class="math">k^2\le n&lt;(k+1)^2</span>，</p>
<div class="math display">\frac{k^2}{(k+1)^2}\frac{T_{k^2}}{k^2} \le\frac{T_n}n\le \frac{(k+1)^2}{k^2}\frac{T_{(k+1)^2}}{(k+1)^2}.</div>
<p>左右两端的第一个因子均趋于 <span class="stop"><span class="math">1</span>，</span>第二个因子均几乎处处趋于 <span class="stop"><span class="math">\mu</span>．</span>因此 <span class="math">T_n/n</span> 几乎处处趋于 <span class="stop"><span class="math">\mu</span>．</span></p>
<h3 id="section-h-169-2">一般实随机变量</h3>
<p>若 <span class="math">Y_i</span> 可取负值，部分和可能下降．令 <span class="math">Y_i^+=\max(Y_i,0)</span>，<span class="math">Y_i^-=\max(-Y_i,0)</span>，则 <span class="math">Y_i=Y_i^+-Y_i^-</span>．各项分别取同一个函数，独立性和同分布性仍然成立，故正部和负部各自组成独立同分布序列．</p>
<p>由 <span class="math">(Y_i^\pm)^2\le Y_i^2</span> 及 <span class="math">\E Y_i^2=\sigma^2+\mu^2&lt;\infty</span>，两列都满足上面的条件．它们的样本均值分别几乎处处收敛于 <span class="math">\E Y_1^+</span> 和 <span class="stop"><span class="math">\E Y_1^-</span>．</span>两个收敛事件的交仍有概率 <span class="stop"><span class="math">1</span>．</span>在交集上，</p>
<div class="math display">\lim_{n\to\infty}\frac{T_n}n =\lim_{n\to\infty}\left(\frac1n\sum_{i=1}^nY_i^+-\frac1n\sum_{i=1}^nY_i^-\right) =\E Y_1^+-\E Y_1^-=\mu .</div>
</div><div class="turn">
<a class="prev" href="#page-174">随机变量的收敛方式</a>
<a class="next" href="#page-178">中心极限定理</a>
</div></section>
<section id="chapter-178" data-title="中心极限定理" class="chapter answer" style="--day:#942961;--night:#FFA0B4">
<div id="page-178" class="banner" data-folio="178" style="background-image:url(banners/i.webp)"><p>习题解答　·　178 至 179 页</p><h2>中心极限定理</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-i">返回习题</a>
<h3 id="answer-i-1"><a href="#task-i-1" aria-label="返回第 1 题">1</a> 二项概率的连续性修正</h3>
<p>正面次数 <span class="math">21,22,\ldots,27</span> 共 <span class="math">27-21+1=7</span> 个整数，每个整数对应一个宽为 <span class="math">1</span> 的矩形．在 <span class="math">48</span> 次抛掷中选出 <span class="math">k</span> 次出现正面，有 <span class="math">\binom{48}{k}</span> 种选择．每种选择的概率为 <span class="stop"><span class="math">2^{-48}</span>，</span>不同选择对应的事件互不相交，故</p>
<div class="math display">\P(21\le S_{48}\le27) =2^{-48}\sum_{k=21}^{27}\binom{48}{k}\approx0.68767319 .</div>
<p>最左边的矩形以 <span class="math">21</span> 为中心，左边界为 <span class="stop"><span class="math">20.5</span>．</span>最右边的矩形以 <span class="math">27</span> 为中心，右边界为 <span class="stop"><span class="math">27.5</span>．</span>修正后的积分区间为 <span class="stop"><span class="math">[20.5,27.5]</span>，</span>宽度等于七个矩形的总宽度．</p>
<p>总数的均值为 <span class="stop"><span class="math">48/2=24</span>，</span>标准差为 <span class="math">\sqrt{48/4}=\sqrt{12}</span>．两端分别标准化得</p>
<div class="math display" data-narrow="\begin{gathered}\frac{20.5-24}{\sqrt{12}}=-\frac{3.5}{\sqrt{12}},\\[4pt] \frac{27.5-24}{\sqrt{12}}=\frac{3.5}{\sqrt{12}} .\end{gathered}">\frac{20.5-24}{\sqrt{12}}=-\frac{3.5}{\sqrt{12}},\qquad \frac{27.5-24}{\sqrt{12}}=\frac{3.5}{\sqrt{12}} .</div>
<p>标准正态密度关于原点对称，故 <span class="math">\Phi(-x)=1-\Phi(x)</span>．于是正态近似值为</p>
<div class="math display">\Phi(3.5/\sqrt{12})-\Phi(-3.5/\sqrt{12}) =2\Phi(3.5/\sqrt{12})-1\approx0.68767858 .</div>
<p>绝对误差约为 <span class="stop"><span class="math">0.0000054</span>．</span>若省去连续性修正，两端与均值的距离都变为 <span class="stop"><span class="math">3</span>，</span>近似值为 <span class="math">2\Phi(3/\sqrt{12})-1\approx0.6135</span>．由于 <span class="math">3/\sqrt{12}=1.5/\sqrt3</span>，这个近似值恰与抛币 <span class="math">12</span> 次时中央三个矩形经修正后的近似值相同．</p>
<h3 id="answer-i-2"><a href="#task-i-2" aria-label="返回第 2 题">2</a> 标准化总和的特征函数</h3>
<p>由 <span class="stop"><span class="math">Y_j=2B_j-1</span>，</span><span class="math">Y_j</span> 等可能地取 <span class="math">-1</span> 和 <span class="stop"><span class="math">1</span>，</span>故 <span class="math">\varphi_{Y_j}(t)=(e^{it}+e^{-it})/2=\cos t</span>．在 <span class="math">\E e^{itY_j/\sqrt n}</span> 中，乘在 <span class="math">iY_j</span> 上的实数是 <span class="stop"><span class="math">t/\sqrt n</span>，</span>故每个 <span class="math">Y_j/\sqrt n</span> 的特征函数为 <span class="math">\cos(t/\sqrt n)</span>．由于这些变量相互独立，</p>
<div class="math display">\varphi_{W_n}(t)=\prod_{j=1}^n\varphi_{Y_j}(t/\sqrt n) =\cos^n(t/\sqrt n).</div>
<div class="folio" id="page-179" data-folio="179"><a href="#page-179">第 179 页</a></div>
<h3 id="section-i-171-1">用对数计算幂的极限</h3>
<p>固定 <span class="stop"><span class="math">t</span>．</span>当 <span class="math">t=0</span> 时，特征函数恒为 <span class="stop"><span class="math">1</span>．</span>设 <span class="stop"><span class="math">t\ne0</span>，</span>取 <span class="math">u_n=t/\sqrt n</span>，则 <span class="math">u_n</span> 趋于零．当 <span class="math">n</span> 充分大时，<span class="math">|u_n|&lt;\pi/2</span>，于是 <span class="math">\cos u_n&gt;0</span>，可以取实对数．</p>
<p>令 <span class="math">v_n=\cos u_n-1</span>．由余弦函数在原点的泰勒展开，</p>
<div class="math display">v_n=-\frac{u_n^2}{2}+o(u_n^2) =-\frac{t^2}{2n}+o(1/n).</div>
<p>因此 <span class="math">v_n</span> 趋于零，<span class="math">nv_n</span> 趋于 <span class="stop"><span class="math">-t^2/2</span>．</span>当 <span class="math">n</span> 充分大时，<span class="math">0&lt;|u_n|&lt;\pi/2</span>，故 <span class="stop"><span class="math">v_n&lt;0</span>．</span>由 <span class="math">\log(1+v)</span> 在零点的导数为 <span class="stop"><span class="math">1</span>，</span>有 <span class="math">\log(1+v_n)/v_n</span> 趋于 <span class="stop"><span class="math">1</span>．</span>故</p>
<div class="math display">\log\varphi_{W_n}(t) =n\log(1+v_n) =(nv_n)\frac{\log(1+v_n)}{v_n}.</div>
<p>右端的极限为 <span class="stop"><span class="math">-t^2/2</span>．</span>由指数函数的连续性，<span class="math">\varphi_{W_n}(t)</span> 趋于 <span class="stop"><span class="math">e^{-t^2/2}</span>．</span>取 <span class="stop"><span class="math">t=1</span>，</span>分别代入 <span class="math">n=12</span> 和 <span class="stop"><span class="math">n=48</span>，</span>得到 <span class="math">\cos^{12}(1/\sqrt{12})\approx0.6022</span> 和 <span class="math">\cos^{48}(1/\sqrt{48})\approx0.6055</span>．两者与极限 <span class="math">e^{-1/2}\approx0.6065</span> 的差约为 <span class="math">0.0043</span> 和 <span class="stop"><span class="math">0.0011</span>．</span></p>
<h3 id="answer-i-3"><a href="#task-i-3" aria-label="返回第 3 题">3</a> 重复记录与独立试验</h3>
<p>以 <span class="math">B</span> 表示一次抛币的正面示性变量．重复记录 <span class="math">n</span> 次所得总数为 <span class="stop"><span class="math">nB</span>．</span>按独立抛币时的公式计算，得到</p>
<div class="math display">\frac{nB-n/2}{\sqrt n/2}=\sqrt n\,(2B-1).</div>
<p>无论 <span class="math">B</span> 取 <span class="math">0</span> 还是 <span class="stop"><span class="math">1</span>，</span>上式的绝对值都为 <span class="stop"><span class="math">\sqrt n</span>．</span>它落在 <span class="math">[-1,1]</span> 内的概率在 <span class="math">n=1</span> 时为 <span class="stop"><span class="math">1</span>，</span>在 <span class="math">n\ge2</span> 时为 <span class="stop"><span class="math">0</span>．</span></p>
<p>这些记录完全相同，无法用独立性将乘积的期望写成期望之积．例如 <span class="math">n=4</span> 时，重复记录所得变量为 <span class="stop"><span class="math">2(2B-1)</span>，</span>特征函数为 <span class="stop"><span class="math">\cos(2t)</span>．</span>独立抛币时则为 <span class="stop"><span class="math">\cos^4(t/2)</span>．</span>在 <span class="math">t=\pi/2</span> 处，两者分别为 <span class="math">-1</span> 和 <span class="stop"><span class="math">1/4</span>．</span></p>
<p>重复记录时，<span class="math">\Var(nB)=n^2/4</span>．若改用实际标准差 <span class="stop"><span class="math">n/2</span>，</span>标准化后得到 <span class="stop"><span class="math">2B-1</span>，</span>仍等可能地取 <span class="math">-1</span> 和 <span class="stop"><span class="math">1</span>，</span>其分布与 <span class="math">n</span> 无关．</p>
</div><div class="turn">
<a class="prev" href="#page-176">大数定律</a>
<a class="next" href="#page-180">扩张定理与零一律</a>
</div></section>
<section id="chapter-180" data-title="扩张定理与零一律" class="chapter answer" style="--day:#4134CA;--night:#ADA9FF">
<div id="page-180" class="banner" data-folio="180" style="background-image:url(banners/j.webp)"><p>习题解答　·　180 至 181 页</p><h2>扩张定理与零一律</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-j">返回习题</a>
<h3 id="answer-j-1"><a href="#task-j-1" aria-label="返回第 1 题">1</a> 边缘分布与独立性</h3>
<p>行标是第一位，列标是第二位．左表按题设填写，右表按独立性填写．例如，右表中 <span class="math">01</span> 的概率是第一行的行和乘以第二列的列和，即 <span class="math">(1/3)(2/3)=2/9</span>．</p>
<div class="math display" data-narrow="\begin{gathered}\begin{array}{c|cc|c} &amp;0&amp;1&amp;\text{行和}\\ \hline 0&amp;1/6&amp;1/6&amp;\color{teal}1/3\\ 1&amp;1/6&amp;\color{rust}1/2&amp;\color{teal}2/3\\ \hline \text{列和}&amp;\color{cobalt}1/3&amp;\color{cobalt}2/3&amp;1 \end{array} \\[6pt] \begin{array}{c|cc|c} &amp;0&amp;1&amp;\text{行和}\\ \hline 0&amp;1/9&amp;2/9&amp;\color{teal}1/3\\ 1&amp;2/9&amp;\color{rust}4/9&amp;\color{teal}2/3\\ \hline \text{列和}&amp;\color{cobalt}1/3&amp;\color{cobalt}2/3&amp;1 \end{array}\end{gathered}">\begin{array}{c|cc|c} &amp;0&amp;1&amp;\text{行和}\\ \hline 0&amp;1/6&amp;1/6&amp;\color{teal}1/3\\ 1&amp;1/6&amp;\color{rust}1/2&amp;\color{teal}2/3\\ \hline \text{列和}&amp;\color{cobalt}1/3&amp;\color{cobalt}2/3&amp;1 \end{array} \qquad \begin{array}{c|cc|c} &amp;0&amp;1&amp;\text{行和}\\ \hline 0&amp;1/9&amp;2/9&amp;\color{teal}1/3\\ 1&amp;2/9&amp;\color{rust}4/9&amp;\color{teal}2/3\\ \hline \text{列和}&amp;\color{cobalt}1/3&amp;\color{cobalt}2/3&amp;1 \end{array}</div>
<p>以 <span class="math">[10]</span> 表示前两位为 <span class="math">10</span> 的事件，其余记号类似．第二行的两个数相加，得到第一位为正面的概率．同样，第二列的和给出第二位为正面的概率．</p>
<div class="math display" data-narrow="\begin{aligned} \P(B_1=1)&amp;=\P([10])+\P([11])\\ &amp;=1/6+1/2=2/3,\\ \P(B_2=1)&amp;=\P([01])+\P([11])\\ &amp;=1/6+1/2=2/3 . \end{aligned}">\begin{aligned} \P(B_1=1)&amp;=\P([10])+\P([11])=1/6+1/2=2/3,\\ \P(B_2=1)&amp;=\P([01])+\P([11])=1/6+1/2=2/3 . \end{aligned}</div>
<p>若两次结果独立，两个正面同时出现的概率应为 <span class="stop"><span class="math">(2/3)^2=4/9</span>．</span>左表右下角的概率为 <span class="stop"><span class="math">1/2</span>，</span>与 <span class="math">4/9</span> 不同，故两次结果相互依赖．</p>
<p>从条件概率也能看出这种依赖关系．给定第一位是正面，第二位也为正面的条件概率等于右下角的数除以第二行的行和．</p>
<div class="math display">\P(B_2=1\mid B_1=1)=\frac{\P([11])}{\P(B_1=1)} =\frac{1/2}{2/3}=\frac34.</div>
<p>第二次正面的概率由原来的 <span class="math">2/3</span> 变成了 <span class="stop"><span class="math">3/4</span>．</span></p>
<h3 id="section-j-173-1">相同的边缘分布可以对应不同的联合分布</h3>
<p>右表保留了左表的行和、列和，每个格子的概率取相应行和与列和的乘积．把第一位的分布写成列向量，第二位的分布写成行向量，二者相乘即得右表的四个联合概率．</p>
<div class="named lineeq"><span class="ename">独立时的联合分布</span><div class="math display">\begin{pmatrix}1/3\\2/3\end{pmatrix} \begin{pmatrix}1/3&amp;2/3\end{pmatrix} =\frac19\begin{pmatrix}1&amp;2\\2&amp;4\end{pmatrix}.</div><span class="number">(173)</span></div>
<p>这个矩阵的第二行等于第一行的两倍，秩为 <span class="stop"><span class="math">1</span>．</span>两张表的边缘分布相同，事件 <span class="math">\{B_1=B_2=1\}</span> 的概率却不同．扩张定理要求给定各个长度的联合分布，仅给出每一个坐标的分布还不够．</p>
<div class="folio" id="page-181" data-folio="181"><a href="#page-181">第 181 页</a></div>
<h3 id="answer-j-2"><a href="#task-j-2" aria-label="返回第 2 题">2</a> 正面出现无穷多次的概率</h3>
<p>记 <span class="math">H_m</span> 为从第 <span class="math">m</span> 次起至少出现一次正面的事件，<span class="math">A</span> 为正面出现无穷多次的事件．用并集和交集表示这两个事件，得到</p>
<div class="math display" data-narrow="\begin{gathered}H_m=\bigcup_{k\ge m}\{B_k=1\},\\[4pt] A=\bigcap_{m\ge1}H_m.\end{gathered}">H_m=\bigcup_{k\ge m}\{B_k=1\},\qquad A=\bigcap_{m\ge1}H_m.</div>
<p>只要有一个 <span class="math">H_m</span> 不发生，全部正面就都集中在前 <span class="math">m-1</span> 次中．</p>
<h4>正面概率为 <span class="math">2^{-k}</span></h4>
<p>对每个 <span class="math">m</span> 都有 <span class="math">A\subseteq H_m</span>．利用并集的概率上界，再对等比级数求和，得到</p>
<div class="math display">0\le \P(A)\le \P(H_m)\le\sum_{k=m}^\infty 2^{-k} =\frac{2^{-m}}{1-1/2}=2^{1-m}.</div>
<p>令 <span class="math">m</span> 趋于无穷，得 <span class="stop"><span class="math">\P(A)=0</span>．</span>这个上界对任意相依关系都成立．</p>
<h4>正面概率为 <span class="math">1/(k+1)</span></h4>
<p>固定 <span class="stop"><span class="math">m</span>，</span>令 <span class="math">F_{m,n}</span> 表示从第 <span class="math">m</span> 次到第 <span class="math">n</span> 次全为反面．由独立性，各次反面的概率相乘，得到</p>
<div class="math display">\P(F_{m,n})=\prod_{k=m}^n\frac{k}{k+1} =\frac{m}{m+1}\,\frac{m+1}{m+2}\cdots\frac{n}{n+1} =\frac{m}{n+1}.</div>
<p>增加一次抛掷，全为反面的条件就多一项．故 <span class="math">F_{m,n}</span> 随 <span class="math">n</span> 递减，交集为 <span class="stop"><span class="math">H_m^c</span>．</span>由上连续性，<span class="math">\P(H_m^c)=\lim_n m/(n+1)=0</span>．由于 <span class="math">A^c=\bigcup_{m\ge1}H_m^c</span>，有 <span class="math">\P(A^c)\le\sum_{m\ge1}\P(H_m^c)=0</span>，即 <span class="stop"><span class="math">\P(A)=1</span>．</span></p>
<h3 id="answer-j-3"><a href="#task-j-3" aria-label="返回第 3 题">3</a> 独立性的作用</h3>
<p>设唯一一次抛币的结果为 <span class="stop"><span class="math">B</span>，</span>每次记录都是 <span class="stop"><span class="math">B_m=B</span>．</span>若 <span class="stop"><span class="math">B=1</span>，</span>则所有记录均为正面．若 <span class="stop"><span class="math">B=0</span>，</span>则一次正面也没有．因此对每个 <span class="math">m</span> 都有 <span class="math">A=\{B_m=1\}\in\sigma(B_m,B_{m+1},\ldots)</span>．所以 <span class="math">A</span> 是尾事件，且 <span class="math">\P(A)=\P(B=1)=1/2</span>．</p>
<p>取 <span class="stop"><span class="math">C=\{B_1=1\}</span>，</span><span class="stop"><span class="math">D=\{B_2=1\}</span>．</span>两者分别只用第一项和第二项，却都等于 <span class="stop"><span class="math">A</span>，</span>故</p>
<div class="math display" data-narrow="\begin{gathered}\P(C\cap D)=\tfrac12,\\[4pt] \P(C)\P(D)=\tfrac14.\end{gathered}">\P(C\cap D)=\tfrac12,\qquad \P(C)\P(D)=\tfrac14.</div>
<p>前后两段的交集概率无法写成乘积，零一律证明中的独立性条件在这里失效．</p>
</div><div class="turn">
<a class="prev" href="#page-178">中心极限定理</a>
<a class="next" href="#page-182">马尔可夫链与转移矩阵</a>
</div></section>
<section id="chapter-182" data-title="马尔可夫链与转移矩阵" class="chapter answer" style="--day:#0A6982;--night:#65D9E7">
<div id="page-182" class="banner" data-folio="182" style="background-image:url(banners/k.webp)"><p>习题解答　·　182 至 183 页</p><h2>马尔可夫链与转移矩阵</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-k">返回习题</a>
<h3 id="answer-k-1"><a href="#task-k-1" aria-label="返回第 1 题">1</a> 给定终点的中间状态</h3>
<p>从 <span class="math">0</span> 出发，<span class="math">X_1</span> 的分布为 <span class="stop"><span class="math">(3/4,1/4)</span>．</span>从时刻 <span class="math">1</span> 到时刻 <span class="math">3</span> 还有两步．因此要用 <span class="math">P^2</span> 中对应终点 <span class="math">1</span> 的一列计算条件概率．从状态 <span class="math">0</span> 和 <span class="math">1</span> 出发，两步后到达 <span class="math">1</span> 的概率分别为</p>
<div class="math display" data-narrow="\begin{gathered}\P(X_3=1\mid X_1=0)=\tfrac5{16},\\[4pt] \P(X_3=1\mid X_1=1)=\tfrac6{16}.\end{gathered}">\P(X_3=1\mid X_1=0)=\tfrac5{16},\qquad \P(X_3=1\mid X_1=1)=\tfrac6{16}.</div>
<p>按 <span class="math">X_1</span> 的分布加权，得</p>
<div class="math display">\P(X_3=1)=\tfrac34\cdot\tfrac5{16}+\tfrac14\cdot\tfrac6{16} =\tfrac{15}{64}+\textcolor{rust}{\tfrac6{64}}=\tfrac{21}{64}.</div>
<p>和式的第二项是 <span class="math">X_1=1</span> 与 <span class="math">X_3=1</span> 同时发生的概率．除以终点为 <span class="math">1</span> 的概率，得到</p>
<div class="math display">\P(X_1=1\mid X_3=1)= \frac{\P(X_1=1,X_3=1)}{\P(X_3=1)}=\frac{6/64}{21/64}=\frac27 .</div>
<h3 id="answer-k-2"><a href="#task-k-2" aria-label="返回第 2 题">2</a> 转移矩阵的次序</h3>
<p>原转移矩阵及交换两行后的转移矩阵为</p>
<div class="math display" data-narrow="\begin{gathered}P=\begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix},\\[4pt] R=\begin{pmatrix}1/2&amp;1/2\\3/4&amp;1/4\end{pmatrix}.\end{gathered}">P=\begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix},\qquad R=\begin{pmatrix}1/2&amp;1/2\\3/4&amp;1/4\end{pmatrix}.</div>
<p>每步所用的矩阵由步数确定，再根据当前状态选定该矩阵的一行．这一行给出下一状态的全部概率，故有马尔可夫性．从 <span class="math">0</span> 到 <span class="math">1</span> 的概率在前两步分别为 <span class="stop"><span class="math">1/4,1/2</span>，</span>故此链不具有时间齐次性．</p>
<p>第一步的分布分别为 <span class="math">(3/4,1/4)</span> 和 <span class="stop"><span class="math">(1/2,1/2)</span>．</span>右乘第二步的矩阵，得到</p>
<div class="math display">\begin{aligned} (1,0)PR&amp;=(\tfrac34,\tfrac14) \begin{pmatrix}1/2&amp;1/2\\3/4&amp;1/4\end{pmatrix} =(\tfrac9{16},\tfrac7{16}),\\ (1,0)RP&amp;=(\tfrac12,\tfrac12) \begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix} =(\tfrac{10}{16},\tfrac6{16}). \end{aligned}</div>
<p>例如 <span class="math">PR</span> 对应的第二个分量为 <span class="math">(3/4)(1/2)+(1/4)(1/4)=7/16</span>，其中两项分别来自第一步到达状态 <span class="math">0</span> 和 <span class="math">1</span> 的路径．两步分布不同，故 <span class="stop"><span class="math">PR\ne RP</span>．</span></p>
<div class="folio" id="page-183" data-folio="183"><a href="#page-183">第 183 页</a></div>
<h3 id="section-k-175-1">根据中间状态选择动作</h3>
<p>矩阵 <span class="math">P</span> 从状态 <span class="math">0,1</span> 转入 <span class="math">1</span> 的概率依次为 <span class="stop"><span class="math">1/4,1/2</span>．</span>交换两行便得到 <span class="stop"><span class="math">R</span>．</span>现允许每一步根据当前状态选择 <span class="math">P</span> 或 <span class="stop"><span class="math">R</span>．</span>取终点报酬 <span class="math">f(i)=\ind{\{i=1\}}</span>，各步报酬均取零．此时最大化终点报酬的期望，恰好就是最大化终点为 <span class="math">1</span> 的概率．</p>
<p>若只剩最后一步，选择使转入 <span class="math">1</span> 的概率较大的矩阵．于是</p>
<div class="math display">\begin{aligned} V_1(0)&amp;=\max\{P_{01},R_{01}\}=\max\{1/4,1/2\}=1/2,\\ V_1(1)&amp;=\max\{P_{11},R_{11}\}=\max\{1/2,1/4\}=1/2. \end{aligned}</div>
<p>在 <span class="math">0</span> 处选 <span class="stop"><span class="math">R</span>，</span>在 <span class="math">1</span> 处选 <span class="stop"><span class="math">P</span>，</span>即可达到这两个最大值．第一步无论选哪个矩阵，都是把两个 <span class="math">1/2</span> 按中间状态的概率加权，所以 <span class="stop"><span class="math">V_2(0)=1/2</span>．</span></p>
<h3 id="answer-k-3"><a href="#task-k-3" aria-label="返回第 3 题">3</a> 增广状态</h3>
<p>第一轮从 <span class="math">0</span> 出发，结束时 <span class="math">Z_1</span> 只能取 <span class="math">(0,0)</span> 或 <span class="stop"><span class="math">(1,1)</span>．</span>当 <span class="math">X_n=0</span> 时，下一步的状态也只有这两种．当 <span class="math">X_n=1</span> 时，下一步的状态为 <span class="math">(0,1)</span> 或 <span class="stop"><span class="math">(1,0)</span>，</span>概率各为 <span class="stop"><span class="math">1/2</span>．</span>按题设次序，初始分布和转移矩阵分别为</p>
<div class="math display" data-narrow="\begin{gathered}(\tfrac34,0,0,\tfrac14),\\[4pt] \begin{pmatrix} 3/4&amp;0&amp;0&amp;1/4\\ 3/4&amp;0&amp;0&amp;1/4\\ 0&amp;1/2&amp;1/2&amp;0\\ 0&amp;1/2&amp;1/2&amp;0 \end{pmatrix}.\end{gathered}">(\tfrac34,0,0,\tfrac14),\qquad \begin{pmatrix} 3/4&amp;0&amp;0&amp;1/4\\ 3/4&amp;0&amp;0&amp;1/4\\ 0&amp;1/2&amp;1/2&amp;0\\ 0&amp;1/2&amp;1/2&amp;0 \end{pmatrix}.</div>
<p><span class="math">Z_1</span> 的分布只在第一、第四个分量为正．故 <span class="math">Z_2</span> 的分布是上述矩阵的第一行和第四行按 <span class="math">3/4,1/4</span> 加权的结果，</p>
<div class="math display">\tfrac34(\tfrac34,0,0,\tfrac14)+\tfrac14(0,\tfrac12,\tfrac12,0) =\tfrac1{16}(9,2,2,3).</div>
<p>由上式，<span class="math">\P(Z_2=(0,0))=9/16</span>，<span class="math">\P(Z_2=(1,0))=2/16</span>．这两个状态恰好对应第二轮没有改变状态的事件，故 <span class="math">\P(Y_2=0)=(9+2)/16=11/16</span>．给定 <span class="stop"><span class="math">Y_2=0</span>，</span>第二轮结束时原链的状态分布为</p>
<div class="math display">\P(X_2=0\mid Y_2=0)=\frac{9/16}{11/16}=\frac9{11},\quad \P(X_2=1\mid Y_2=0)=\frac{2/16}{11/16}=\frac2{11}.</div>
<p>若 <span class="stop"><span class="math">X_2=0</span>，</span>第三轮由 <span class="math">0</span> 变到 <span class="math">1</span> 的概率为 <span class="stop"><span class="math">1/4</span>．</span>若 <span class="stop"><span class="math">X_2=1</span>，</span>第三轮由 <span class="math">1</span> 变到 <span class="math">0</span> 的概率为 <span class="stop"><span class="math">1/2</span>．</span>按上述条件分布加权，得</p>
<div class="math display">\P(Y_3=1\mid Y_2=0)=\tfrac9{11}\cdot\tfrac14+\tfrac2{11}\cdot\tfrac12=\tfrac{13}{44}.</div>
</div><div class="turn">
<a class="prev" href="#page-180">扩张定理与零一律</a>
<a class="next" href="#page-184">首达时间与平稳分布</a>
</div></section>
<section id="chapter-184" data-title="首达时间与平稳分布" class="chapter answer" style="--day:#9A2B60;--night:#FFA0C7">
<div id="page-184" class="banner" data-folio="184" style="background-image:url(banners/l.webp)"><p>习题解答　·　184 至 185 页</p><h2>首达时间与平稳分布</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-l">返回习题</a>
<h3 id="answer-l-1"><a href="#task-l-1" aria-label="返回第 1 题">1</a> 非对称游走的首步方程</h3>
<p>从任一内点出发，在四步内到达端点的概率至少为 <span class="stop"><span class="math">(2/3)^4</span>，</span>逐段使用这个下界，得 <span class="math">\P_i(\tau&gt;4k)\le (1-(2/3)^4)^k</span>，故平均吸收时间有限．</p>
<p>记右端吸收概率为 <span class="stop"><span class="math">h_i</span>．</span>第一步后分别以概率 <span class="math">1/3,2/3</span> 到达 <span class="stop"><span class="math">i-1,i+1</span>，</span>所以</p>
<div class="math display" data-narrow="\begin{gathered}h_i=\tfrac13h_{i-1}+\tfrac23h_{i+1},\\[4pt] i=1,2,3.\end{gathered}">h_i=\tfrac13h_{i-1}+\tfrac23h_{i+1},\qquad i=1,2,3.</div>
<p>两边乘以 <span class="stop"><span class="math">3</span>，</span>则 <span class="math">3h_i=h_{i-1}+2h_{i+1}</span>，边值为 <span class="stop"><span class="math">h_0=0,h_4=1</span>．</span>移项得</p>
<div class="named lineeq"><span class="ename"></span><div class="math display">h_{i+1}-h_i=\tfrac12(h_i-h_{i-1}).</div><span class="number">(174)</span></div>
<p>第一个差 <span class="stop"><span class="math">h_1-h_0=h_1</span>，</span>由递推关系，后面三个差依次是 <span class="math">h_1/2,h_1/4,h_1/8</span>．四个差相加为 <span class="stop"><span class="math">h_4-h_0=1</span>，</span>所以 <span class="math">h_1(1+1/2+1/4+1/8)=1</span>，即 <span class="stop"><span class="math">h_1=8/15</span>．</span></p>
<h3 id="section-l-177-1">平均吸收时间的非齐次方程</h3>
<p>记 <span class="stop"><span class="math">m_i=\E_i\tau</span>．</span>从内点 <span class="math">i</span> 出发，计入第一步，得到 <span class="math">m_i=1+m_{i-1}/3+2m_{i+1}/3</span>．乘以 <span class="math">3</span> 得 <span class="math">3m_i=3+m_{i-1}+2m_{i+1}</span>，且 <span class="stop"><span class="math">m_0=m_4=0</span>．</span>从内点出发，一步的平均位移为 <span class="math">(-1)(1/3)+1(2/3)=1/3</span>．因此线性函数 <span class="math">ci</span> 经过一步平均增加 <span class="stop"><span class="math">c/3</span>，</span>而走完一步后剩余的平均步数比 <span class="math">m_i</span> 少 <span class="stop"><span class="math">1</span>．</span>令 <span class="stop"><span class="math">u_i=m_i+ci</span>，</span>选取 <span class="math">c</span> 使这两项变化抵消．由 <span class="math">m_j=u_j-cj</span> 得</p>
<div class="math display" data-narrow="\begin{aligned} 3(u_i-ci)&amp;=3+u_{i-1}-c(i-1)\\ &amp;\quad{}+2u_{i+1}-2c(i+1),\\ 3u_i&amp;=u_{i-1}+2u_{i+1}+3-c. \end{aligned}">\begin{aligned} 3(u_i-ci)&amp;=3+u_{i-1}-c(i-1)+2u_{i+1}-2c(i+1),\\ 3u_i&amp;=u_{i-1}+2u_{i+1}+3-c. \end{aligned}</div>
<p>这里含 <span class="math">i</span> 的线性项正好相消．故取 <span class="stop"><span class="math">c=3</span>，</span>得到 <span class="math">3u_i=u_{i-1}+2u_{i+1}</span>，边值为 <span class="stop"><span class="math">u_0=0,u_4=12</span>．</span>将 <span class="math">u_i</span> 除以 <span class="math">12</span> 后，商满足与 <span class="math">h_i</span> 相同的递推关系及边值．相邻差由边值唯一确定，因此 <span class="stop"><span class="math">u_i=12h_i</span>．</span>由 <span class="math">m_i=u_i-3i</span> 得</p>
<div class="named lineeq"><span class="ename"></span><div class="math display">m_1=12h_1-3=12\cdot\frac8{15}-3=\frac{17}{5}.</div><span class="number">(175)</span></div>
<div class="folio" id="page-185" data-folio="185"><a href="#page-185">第 185 页</a></div>
<h3 id="answer-l-2"><a href="#task-l-2" aria-label="返回第 2 题">2</a> 停留对平均时间的影响</h3>
<p>记新游走的右端吸收概率和平均吸收时间为 <span class="math">\tilde h_i,\tilde m_i</span>．连续向右直至吸收的概率至少为 <span class="stop"><span class="math">(1/4)^6</span>，</span>所以 <span class="math">\tilde m_i</span> 有限．在各内点处，</p>
<div class="named lineeq"><span class="ename"></span><div class="math display">\begin{aligned} \tilde h_i&amp;=\tfrac14\tilde h_{i-1}+\tfrac12\tilde h_i+\tfrac14\tilde h_{i+1},\\ \tilde m_i&amp;=1+\tfrac14\tilde m_{i-1}+\tfrac12\tilde m_i+\tfrac14\tilde m_{i+1}. \end{aligned}</div><span class="number">(176)</span></div>
<p>将停留项移至左边，再将等式两边乘以 <span class="stop"><span class="math">2</span>，</span>得到</p>
<div class="math display">\begin{aligned} \tilde h_i&amp;=\tfrac12(\tilde h_{i-1}+\tilde h_{i+1}),\\ \tilde m_i&amp;=2+\tfrac12(\tilde m_{i-1}+\tilde m_{i+1}). \end{aligned}</div>
<p>第一式与对称游走完全相同．第二式两边同除以 <span class="math">2</span> 后，<span class="math">\tilde m_i/2</span> 满足对称游走的平均吸收时间方程，且在两端都为零．由边值问题解的唯一性，<span class="math">\tilde h_i=i/6</span>，<span class="math">\tilde m_i=2i(6-i)</span>．从 <span class="math">2</span> 出发，右端吸收概率为 <span class="stop"><span class="math">1/3</span>，</span>平均步数为 <span class="stop"><span class="math">16</span>．</span></p>
<p>也可以直接计算等待一次移动所需的平均步数 <span class="stop"><span class="math">g</span>．</span>每次有一半的概率留在原地，此后仍须平均等待 <span class="math">g</span> 步，故 <span class="stop"><span class="math">g=1+g/2</span>，</span>即 <span class="stop"><span class="math">g=2</span>．</span>每次等待的步数与移动方向独立，向左、向右仍然等可能．给定到吸收为止共需 <span class="math">k</span> 次移动，平均要走 <span class="math">2k</span> 步．从 <span class="math">2</span> 出发平均移动 <span class="math">8</span> 次，故平均要走 <span class="math">16</span> 步．</p>
<h3 id="answer-l-3"><a href="#task-l-3" aria-label="返回第 3 题">3</a> 平稳状态下的单向概率流</h3>
<p>按 <span class="math">0,1,2</span> 的顺序排列状态，转移矩阵为</p>
<div class="named lineeq"><span class="ename"></span><div class="math display">P=\tfrac12\begin{pmatrix}1&amp;1&amp;0\\0&amp;1&amp;1\\1&amp;0&amp;1\end{pmatrix}.</div><span class="number">(177)</span></div>
<p>均匀分布右乘 <span class="math">P</span> 时，每个分量都是对应的列和乘以 <span class="stop"><span class="math">1/3</span>．</span>每列之和为 <span class="stop"><span class="math">1</span>，</span>故 <span class="math">\pi=(1/3,1/3,1/3)</span> 满足 <span class="stop"><span class="math">\pi P=\pi</span>．</span></p>
<p>由 <span class="math">0</span> 到 <span class="math">1</span> 的概率流为 <span class="stop"><span class="math">1/6</span>，</span>反向的概率流为零，细致平衡不成立．这个例子中每个状态都从前一个状态得到 <span class="math">1/6</span> 的概率，同时向下一个状态转出 <span class="stop"><span class="math">1/6</span>．</span></p>
<p>按给定次序走至多两步，就能从任一状态到达另一状态，故链不可约．由遍历定理，从 <span class="math">0</span> 出发，<span class="math">L_n(0)</span> 几乎处处趋于 <span class="stop"><span class="math">\pi_0=1/3</span>．</span></p>
<p>要判断指定时刻的概率是否收敛，再考察周期．每个状态都有 <span class="math">1/2</span> 的概率一步返回，周期均为 <span class="stop"><span class="math">1</span>．</span>故从 <span class="math">0</span> 出发，第 <span class="math">n</span> 步的分布收敛到 <span class="stop"><span class="math">\pi</span>，</span>特别地，<span class="math">\P_0(X_n=0)</span> 趋于 <span class="stop"><span class="math">1/3</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-182">马尔可夫链与转移矩阵</a>
<a class="next" href="#page-186">鞅与停时</a>
</div></section>
<section id="chapter-186" data-title="鞅与停时" class="chapter answer" style="--day:#4729B9;--night:#BAA9FF">
<div id="page-186" class="banner" data-folio="186" style="background-image:url(banners/q.webp)"><p>习题解答　·　186 至 187 页</p><h2>鞅与停时</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-q">返回习题</a>
<h3 id="answer-q-1"><a href="#task-q-1" aria-label="返回第 1 题">1</a> 依赖下一步增量的随机时刻</h3>
<p>题设规定第二步向左时 <span class="stop"><span class="math">L=1</span>，</span>向右时 <span class="stop"><span class="math">L=2</span>．</span>要在第一步后判断是否已经停止，就要判断事件</p>
<div class="math display">\{L\le1\}=\{\xi_2=-1\}.</div>
<p>在第一步向右的两条路径中，第二步向左时这个事件发生，第二步向右时它不发生．而 <span class="math">\F_1=\sigma(\xi_1)</span> 中的事件在这两条路径上一定同时发生或同时不发生．所以 <span class="math">\{L\le1\}\notin\F_1</span>，<span class="math">L</span> 不是停时．</p>
<p>第一步一定计入停止位置，第二步只在向右时计入．从 <span class="math">0</span> 出发，有</p>
<div class="math display">\begin{aligned} X_L&amp;=\xi_1+\xi_2\ind{\{\xi_2=1\}} =\xi_1+\ind{\{\xi_2=1\}},\\ \E X_L&amp;=\E\xi_1+\P(\xi_2=1)=0+\tfrac12=\tfrac12. \end{aligned}</div>
<p>这与 <span class="math">\E X_0=0</span> 不同．尽管 <span class="stop"><span class="math">L\le2</span>，</span>是否保留第二步的增量取决于该增量自身．取关于 <span class="math">\F_1</span> 的条件期望时，无法将 <span class="math">\ind{\{L&gt;1\}}</span> 提到期望符号外．</p>
<h3 id="answer-q-2"><a href="#task-q-2" aria-label="返回第 2 题">2</a> 有界增量与可积停时</h3>
<p>由 <span class="math">\E\tau&lt;\infty</span> 可知 <span class="math">\tau</span> 几乎处处有限．令 <span class="math">\tau_n=n\wedge\tau</span>．每个 <span class="math">\tau_n</span> 都是有界停时，故 <span class="math">\E M_{\tau_n}=\E M_0</span>．在 <span class="math">\tau</span> 有限的路径上，只要 <span class="stop"><span class="math">n\ge\tau</span>，</span>就有 <span class="math">M_{\tau_n}=M_\tau</span>．</p>
<p>要将期望中的 <span class="math">M_{\tau_n}</span> 换成极限 <span class="stop"><span class="math">M_\tau</span>，</span>还需给出与 <span class="math">n</span> 无关的可积上界．从初值起逐项累加，利用每一步的增量上界，得</p>
<div class="math display">|M_{\tau_n}|\le |M_0|+\sum_{j=1}^{\tau_n}|M_j-M_{j-1}| \le |M_0|+C\tau_n\le |M_0|+C\tau.</div>
<p>鞅的定义保证 <span class="math">\E|M_0|&lt;\infty</span>，题设保证 <span class="math">C\E\tau&lt;\infty</span>．由支配收敛定理，</p>
<div class="math display">\E M_\tau=\lim_{n\to\infty}\E M_{\tau_n}=\E M_0.</div>
<p>从 <span class="math">1</span> 出发首次到达 <span class="math">0</span> 的例子中，每步增量的绝对值恒为 <span class="stop"><span class="math">1</span>，</span>首达时间 <span class="math">H</span> 的期望却为无穷大，所以上界 <span class="math">1+H</span> 不可积．</p>
<div class="folio" id="page-187" data-folio="187"><a href="#page-187">第 187 页</a></div>
<h3 id="answer-q-3"><a href="#task-q-3" aria-label="返回第 3 题">3</a> 给定吸收端点的平均步数</h3>
<p>设 <span class="math">Y_n=X_n^3-3nX_n</span>．在整数轴上的随机游走中，<span class="math">Y_n</span> 由前 <span class="math">n</span> 步确定，且 <span class="stop"><span class="math">|X_n|\le 2+n</span>．</span>所以</p>
<div class="math display">|Y_n|\le (2+n)^3+3n(2+n),</div>
<p>对每个固定的 <span class="stop"><span class="math">n</span>，</span>右端都是有限常数．因此 <span class="math">Y_n</span> 适应于自然滤过，每一项也都可积．</p>
<p>给定 <span class="stop"><span class="math">\F_n</span>，</span>将两个等可能位置的立方展开，含奇次增量的项相互抵消，得到</p>
<div class="math display">\E_2[X_{n+1}^3\mid\F_n] =\tfrac12(X_n+1)^3+\tfrac12(X_n-1)^3=X_n^3+3X_n .</div>
<p>又有 <span class="math">\E_2[X_{n+1}\mid\F_n]=X_n</span>，所以</p>
<div class="math display">\E_2[Y_{n+1}\mid\F_n]=X_n^3+3X_n-3(n+1)X_n=Y_n.</div>
<p>这就验证了鞅的条件．</p>
<h3 id="section-q-179-1">在两个端点上分别计算停止值</h3>
<p>记 <span class="math">A=\{X_\tau=6\}</span>，<span class="math">\tau_n=n\wedge\tau</span>．由对称随机游走的吸收公式，<span class="math">\E_2\tau=2(6-2)=8</span>，<span class="math">\P_2(A)=2/6=1/3</span>．因此 <span class="math">\tau</span> 几乎处处有限，<span class="math">Y_{\tau_n}</span> 几乎处处收敛到 <span class="stop"><span class="math">Y_\tau</span>．</span>由 <span class="math">0\le X_{\tau_n}\le6</span> 和 <span class="math">\tau_n\le\tau</span>，有</p>
<div class="math display">|Y_{\tau_n}|\le6^3+3\tau\cdot6=216+18\tau.</div>
<p>右端可积．先对 <span class="math">\tau_n</span> 应用可选停止定理，再用支配收敛定理取极限，得 <span class="math">\E_2 Y_\tau=Y_0=2^3=8</span>．</p>
<p>在 <span class="math">A^c</span> 上，<span class="stop"><span class="math">X_\tau=0</span>，</span>故 <span class="stop"><span class="math">Y_\tau=0</span>．</span>在 <span class="math">A</span> 上，<span class="stop"><span class="math">X_\tau=6</span>，</span>故 <span class="math">Y_\tau=216-18\tau</span>．以两个事件的概率为权重，分别计算条件期望，得</p>
<div class="math display">8=\E_2Y_\tau=\tfrac13\bigl(216-18\,\E_2[\tau\mid A]\bigr)+\tfrac23\cdot0.</div>
<p>解得 <span class="math">\E_2[\tau\mid A]=(72-8)/6=32/3</span>．再由全期望公式，<span class="math">8=\tfrac13\cdot\tfrac{32}3+\tfrac23\,\E_2[\tau\mid A^c]</span>，故先到达 <span class="math">0</span> 时的平均步数为 <span class="stop"><span class="math">20/3</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-184">首达时间与平稳分布</a>
<a class="next" href="#page-188">连续时间马尔可夫链</a>
</div></section>
<section id="chapter-188" data-title="连续时间马尔可夫链" class="chapter answer" style="--day:#126A5B;--night:#77DEBA">
<div id="page-188" class="banner" data-folio="188" style="background-image:url(banners/m.webp)"><p>习题解答　·　188 至 189 页</p><h2>连续时间马尔可夫链</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-m">返回习题</a>
<h3 id="answer-m-1"><a href="#task-m-1" aria-label="返回第 1 题">1</a> 一次实际跳跃</h3>
<p>记在 <span class="math">0</span> 的首次停留时间为 <span class="stop"><span class="math">A</span>，</span>随后在 <span class="math">1</span> 的停留时间为 <span class="stop"><span class="math">B</span>．</span>二者相互独立，分别服从 <span class="math">\operatorname{Exp}(2)</span> 和 <span class="math">\operatorname{Exp}(1)</span>．前两次跳跃的时刻是 <span class="math">A</span> 和 <span class="stop"><span class="math">A+B</span>，</span>所以恰有一次跳跃的条件是</p>
<div class="math display">A\le t&lt;A+B .</div>
<p>给定首次跳跃时刻 <span class="stop"><span class="math">A=s\le t</span>，</span>截至 <span class="math">t</span> 只有一次跳跃，等价于在状态 <span class="math">1</span> 的停留时间 <span class="math">B</span> 超过 <span class="stop"><span class="math">t-s</span>．</span>由于 <span class="math">B</span> 与 <span class="math">A</span> 独立，<span class="math">\P(B&gt;t-s\mid A=s)=e^{-(t-s)}</span>．乘以首次跳跃时刻的密度 <span class="stop"><span class="math">2e^{-2s}</span>，</span>再对 <span class="math">s</span> 积分，得</p>
<div class="math display">\begin{aligned} \P(A\le t&lt;A+B) &amp;=\int_0^t 2e^{-2s}e^{-(t-s)}\,ds\\ &amp;=2e^{-t}\int_0^t e^{-s}\,ds\\ &amp;=2e^{-t}(1-e^{-t}). \end{aligned}</div>
<p>取 <span class="stop"><span class="math">t=\ln 2</span>，</span>恰有一次跳跃的概率为 <span class="math">2(1/2-1/4)=1/2</span>．无跳跃的概率为 <span class="stop"><span class="math">e^{-2t}=1/4</span>，</span>至少两次跳跃的概率为 <span class="math">1-1/4-1/2=1/4</span>．</p>
<p>若只要求 <span class="stop"><span class="math">X_t=1</span>，</span>还要计入三次、五次等所有奇数次跳跃的情形．因此，恰有一次跳跃的概率只是 <span class="math">P_{01}(t)</span> 的一部分．</p>
<h3 id="answer-m-2"><a href="#task-m-2" aria-label="返回第 2 题">2</a> 一次泊松事件的条件分布</h3>
<p>记首次等待时间为 <span class="stop"><span class="math">T_1</span>．</span>给定 <span class="stop"><span class="math">N(t)=1</span>，</span>唯一的事件就发生在 <span class="stop"><span class="math">T_1</span>．</span>对 <span class="stop"><span class="math">0\le s\le t</span>，</span>将 <span class="math">(0,t]</span> 分成两个不相交的区间．事件在 <span class="math">s</span> 以前或恰在 <span class="math">s</span> 发生，要求第一段恰有一次，第二段没有事件．因此</p>
<div class="math display" data-narrow="\begin{aligned} &amp;\P(T_1\le s,N(t)=1) \\ &amp;=\P(N(s)=1,N(t)-N(s)=0)\\ &amp;=\lambda s e^{-\lambda s}e^{-\lambda(t-s)}\\ &amp;=\lambda s e^{-\lambda t}. \end{aligned}">\begin{aligned} \P(T_1\le s,N(t)=1) &amp;=\P(N(s)=1,N(t)-N(s)=0)\\ &amp;=\lambda s e^{-\lambda s}e^{-\lambda(t-s)} =\lambda s e^{-\lambda t}. \end{aligned}</div>
<p>第二行利用了两个区间上增量的独立性．在上式中取 <span class="math">s=t</span> 得 <span class="math">\P(N(t)=1)=\lambda t e^{-\lambda t}&gt;0</span>．故</p>
<div class="math display">\P(T_1\le s\mid N(t)=1) =\frac{\lambda s e^{-\lambda t}}{\lambda t e^{-\lambda t}}=\frac{s}{t}.</div>
<p>条件分布是 <span class="math">(0,t]</span> 上的均匀分布，与速率 <span class="math">\lambda</span> 无关．</p>
<div class="folio" id="page-189" data-folio="189"><a href="#page-189">第 189 页</a></div>
<h3 id="answer-m-3"><a href="#task-m-3" aria-label="返回第 3 题">3</a> 平稳分布与时间比例</h3>
<p>设从 <span class="math">0</span> 离开的速率为 <span class="stop"><span class="math">a</span>，</span>从 <span class="math">1</span> 离开的速率为 <span class="stop"><span class="math">b</span>．</span>取匀化速率 <span class="stop"><span class="math">\lambda=a+b</span>．</span>因 <span class="stop"><span class="math">a,b&gt;0</span>，</span>它大于两个离开速率．一次更新的矩阵为</p>
<div class="math display">U=I+\frac1{a+b}\begin{pmatrix}-a&amp;a\\ b&amp;-b\end{pmatrix} =\frac1{a+b}\begin{pmatrix}b&amp;a\\ b&amp;a\end{pmatrix}.</div>
<p>两行都等于 <span class="math">\pi=(b,a)/(a+b)</span>．任意概率向量 <span class="math">\nu=(\nu_0,\nu_1)</span> 右乘 <span class="math">U</span> 得</p>
<div class="math display">\nu U=\nu_0\pi+\nu_1\pi=\pi.</div>
<p>特别地，<span class="stop"><span class="math">\pi U=\pi</span>，</span>故 <span class="math">\pi Q=\lambda(\pi U-\pi)=0</span>，所以 <span class="math">\pi</span> 是连续时间链的平稳分布．反之，若 <span class="math">\nu</span> 平稳，则 <span class="stop"><span class="math">\nu Q=0</span>，</span>进而 <span class="stop"><span class="math">\nu U=\nu</span>．</span>结合上式即得 <span class="stop"><span class="math">\nu=\pi</span>．</span></p>
<h3 id="section-m-181-1">一个完整周期内的两段停留</h3>
<p>从状态 <span class="math">0</span> 出发，经过一次在 <span class="math">0</span> 的停留和一次在 <span class="math">1</span> 的停留，回到 <span class="math">0</span> 时完成一个周期．记第 <span class="math">k</span> 个周期的两段停留时间为 <span class="math">A_k</span> 和 <span class="stop"><span class="math">B_k</span>．</span>前 <span class="math">n</span> 个完整周期中，在状态 <span class="math">1</span> 停留的时间占全部时间的比例为</p>
<div class="math display">F_n=\frac{\sum_{k=1}^n B_k}{\sum_{k=1}^n(A_k+B_k)} =\frac{\frac1n\sum_{k=1}^n B_k} {\frac1n\sum_{k=1}^n A_k+\frac1n\sum_{k=1}^n B_k}.</div>
<p>这里的分母是各周期长度的平均值．两列停留时间各自独立同分布，且 <span class="stop"><span class="math">\E A_k=1/a</span>、</span><span class="math">\E B_k=1/b</span> 都有限．分别应用强大数定律，两个样本均值同时收敛的事件概率为 <span class="stop"><span class="math">1</span>．</span>在这一事件上，</p>
<div class="math display" data-narrow="\begin{gathered}\lim_{n\to\infty}\frac1n\sum_{k=1}^n A_k=\frac1a,\\[4pt] \lim_{n\to\infty}\frac1n\sum_{k=1}^n B_k=\frac1b.\end{gathered}">\lim_{n\to\infty}\frac1n\sum_{k=1}^n A_k=\frac1a,\qquad \lim_{n\to\infty}\frac1n\sum_{k=1}^n B_k=\frac1b.</div>
<p>分母的极限 <span class="math">1/a+1/b</span> 严格为正，可以取商的极限，得到</p>
<div class="math display">\lim_{n\to\infty}F_n=\frac{1/b}{1/a+1/b} =\frac{a}{a+b}=\pi_1.</div>
<p>例如，取 <span class="stop"><span class="math">a=2,b=1</span>，</span>每个周期在两个状态各停留一次，状态 <span class="math">1</span> 的时间比例却趋于 <span class="stop"><span class="math">2/3</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-186">鞅与停时</a>
<a class="next" href="#page-190">柯尔莫哥洛夫前向与后向方程</a>
</div></section>
<section id="chapter-190" data-title="柯尔莫哥洛夫前向与后向方程" class="chapter answer" style="--day:#253DC3;--night:#93B8FF">
<div id="page-190" class="banner" data-folio="190" style="background-image:url(banners/n.webp)"><p>习题解答　·　190 至 191 页</p><h2>柯尔莫哥洛夫前向与后向方程</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-n">返回习题</a>
<h3 id="answer-n-1"><a href="#task-n-1" aria-label="返回第 1 题">1</a> 终值与两个起点的差别</h3>
<p>令 <span class="stop"><span class="math">r=T-t</span>．</span>由于 <span class="stop"><span class="math">f(0)=0</span>，</span><span class="stop"><span class="math">f(1)=1</span>，</span>按终点状态分组，得</p>
<div class="math display">u_i(t)=P_{i0}(r)\cdot0+P_{i1}(r)\cdot1=P_{i1}(r).</div>
<p>因此 <span class="math">u(t)</span> 是 <span class="math">P(r)</span> 的第二列．矩阵 <span class="math">\Pi</span> 的第二列为 <span class="math">(2/3,2/3)^{\mathsf T}</span>，从单位矩阵的第二列减去它，得到 <span class="math">(-2/3,1/3)^{\mathsf T}</span>．代入 <span class="math">P(r)=\Pi+e^{-3r}(I-\Pi)</span>，得</p>
<div class="math display" data-narrow="\begin{gathered}u_0(t)=\tfrac23(1-e^{-3r}),\\[4pt] u_1(t)=\tfrac23+\tfrac13e^{-3r}.\end{gathered}">u_0(t)=\tfrac23(1-e^{-3r}),\qquad u_1(t)=\tfrac23+\tfrac13e^{-3r}.</div>
<p>相减时常数项相消，故</p>
<div class="math display">u_1(t)-u_0(t)=\left(\tfrac13+\tfrac23\right)e^{-3r}=e^{-3r}.</div>
<p>从 <span class="math">t</span> 到 <span class="math">T</span> 的间隔越长，两个条件概率的差越小．当 <span class="math">t=T</span> 时，间隔为零，代回即得 <span class="stop"><span class="math">u_0(T)=0</span>，</span><span class="stop"><span class="math">u_1(T)=1</span>．</span></p>
<h3 id="section-n-183-1">对起点时刻求导</h3>
<p>求导时 <span class="math">T</span> 固定，故 <span class="stop"><span class="math">dr/dt=-1</span>．</span>复合函数求导给出</p>
<div class="math display">\frac{d}{dt}e^{-3r}=(-3)e^{-3r}\frac{dr}{dt}=3e^{-3r}.</div>
<p>分别乘以两个分量中指数项的系数 <span class="math">-2/3</span> 和 <span class="stop"><span class="math">1/3</span>，</span>得到</p>
<div class="math display">u'(t)=\binom{-2e^{-3r}}{e^{-3r}}.</div>
<p>另一方面，将生成元乘在列向量的左侧，得到</p>
<div class="math display">\begin{aligned} -Qu(t)&amp;=-\begin{pmatrix}-2&amp;2\\1&amp;-1\end{pmatrix} \binom{u_0(t)}{u_1(t)}\\ &amp;=\binom{-2(u_1(t)-u_0(t))}{u_1(t)-u_0(t)} =\binom{-2e^{-3r}}{e^{-3r}}. \end{aligned}</div>
<p>所以 <span class="stop"><span class="math">u'(t)=-Qu(t)</span>，</span>且已验证 <span class="stop"><span class="math">u(T)=f</span>．</span></p>
<div class="folio" id="page-191" data-folio="191"><a href="#page-191">第 191 页</a></div>
<h3 id="answer-n-2"><a href="#task-n-2" aria-label="返回第 2 题">2</a> 给定终点的条件分布</h3>
<p>取 <span class="stop"><span class="math">T=\ln 2</span>，</span><span class="stop"><span class="math">t=T/3</span>，</span>则 <span class="stop"><span class="math">e^{-3t}=1/2</span>，</span><span class="math">e^{-3(T-t)}=1/4</span>．由从 <span class="math">0</span> 出发的状态概率和上一题的结果，</p>
<div class="math display" data-narrow="\begin{gathered}p_0(t)=1-\tfrac23(1-\tfrac12)=\tfrac23,\\[4pt] u_0(t)=\tfrac23(1-\tfrac14)=\tfrac12 .\end{gathered}">p_0(t)=1-\tfrac23(1-\tfrac12)=\tfrac23,\qquad u_0(t)=\tfrac23(1-\tfrac14)=\tfrac12 .</div>
<p>两者相乘给出中间状态为 <span class="math">0</span> 且终点为 <span class="math">1</span> 的联合概率 <span class="math">p_0(t)u_0(t)=1/3</span>．终点为 <span class="math">1</span> 的概率是 <span class="math">p_1(T)=(2/3)(1-1/8)=7/12</span>，故</p>
<div class="math display">\P(X_t=0\mid X_T=1) =\frac{\P(X_t=0,X_T=1)}{\P(X_T=1)} =\frac{1/3}{7/12}=\frac47.</div>
<figure><button type="button" class="drawing" aria-label="放大柯尔莫哥洛夫前向与后向方程插图"><img width="882" height="165" style="max-width:85.2%" loading="lazy" decoding="async" src="fig/n-sol-1.svg" data-day="fig/n-sol-1.svg" data-night="fig/n-sol-1-night.svg" alt="柯尔莫哥洛夫前向与后向方程插图"></button><figcaption><b>图 81</b> 每格概率为 <span class="stop"><span class="math">1/12</span>．</span>终点为 <span class="math">1</span> 的七格中，四格的中间状态为 <span class="stop"><span class="math">0</span>，</span>三格为 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<p>后向方程所求的 <span class="math">u_0(t)=\P(X_T=1\mid X_t=0)</span> 使用同一个分子，分母变为 <span class="stop"><span class="math">p_0(t)=2/3</span>，</span>因此结果是 <span class="math">(1/3)/(2/3)=1/2</span>．</p>
<h3 id="answer-n-3"><a href="#task-n-3" aria-label="返回第 3 题">3</a> 累计停留时间</h3>
<p>在状态 <span class="math">1</span> 上，示性函数取值为 <span class="stop"><span class="math">1</span>，</span>其余时间为 <span class="stop"><span class="math">0</span>，</span>故积分 <span class="math">H_T</span> 就是所有处于 <span class="math">1</span> 的时间段的总长度．被积函数非负，由托内利定理可交换积分与期望的次序．在时刻 <span class="stop"><span class="math">s</span>，</span><span class="math">\ind{\{X_s=1\}}</span> 的期望等于处于状态 <span class="math">1</span> 的概率 <span class="stop"><span class="math">p_1(s)</span>，</span>故</p>
<div class="math display" data-narrow="\begin{aligned} \E H_T&amp;=\int_0^T \E[\ind{\{X_s=1\}}]\,ds\\ &amp;=\int_0^T p_1(s)\,ds\\ &amp;=\frac23\int_0^T(1-e^{-3s})\,ds\\ &amp;=\frac{2T}3-\frac29(1-e^{-3T}). \end{aligned}">\begin{aligned} \E H_T&amp;=\int_0^T \E[\ind{\{X_s=1\}}]\,ds =\int_0^T p_1(s)\,ds\\ &amp;=\frac23\int_0^T(1-e^{-3s})\,ds =\frac{2T}3-\frac29(1-e^{-3T}). \end{aligned}</div>
<p>当 <span class="math">T&gt;0</span> 时，两边同除以 <span class="stop"><span class="math">T</span>．</span>由 <span class="math">0\le 1-e^{-3T}\le1</span>，有</p>
<div class="math display">0\le\frac23-\frac{\E H_T}{T}\le\frac{2}{9T}.</div>
<p>令 <span class="math">T</span> 趋于无穷，得到 <span class="math">\E H_T/T</span> 趋于 <span class="stop"><span class="math">2/3</span>．</span>若改从平稳分布出发，各时刻均有 <span class="stop"><span class="math">p_1(s)=2/3</span>，</span>故每个 <span class="math">T&gt;0</span> 都有 <span class="stop"><span class="math">\E H_T/T=2/3</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-188">连续时间马尔可夫链</a>
<a class="next" href="#page-192">扩散过程与概率密度</a>
</div></section>
<section id="chapter-192" data-title="扩散过程与概率密度" class="chapter answer" style="--day:#93287D;--night:#F5A8E7">
<div id="page-192" class="banner" data-folio="192" style="background-image:url(banners/o.webp)"><p>习题解答　·　192 至 193 页</p><h2>扩散过程与概率密度</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-o">返回习题</a>
<h3 id="answer-o-1"><a href="#task-o-1" aria-label="返回第 1 题">1</a> 非对称跳跃的漂移</h3>
<p>记向右、向左的跳跃速率分别为 <span class="math">\lambda_+</span> 和 <span class="stop"><span class="math">\lambda_-</span>．</span>代入题设可得</p>
<div class="math display" data-narrow="\begin{gathered}\lambda_++\lambda_-=\frac{(1+h)+(1-h)}{2h^2}=\frac1{h^2}, \\[4pt] \lambda_+-\lambda_-=\frac1h .\end{gathered}">\lambda_++\lambda_-=\frac{(1+h)+(1-h)}{2h^2}=\frac1{h^2}, \qquad \lambda_+-\lambda_-=\frac1h .</div>
<p>两方向的总速率与对称情形相同．区别在于向右跳跃的平均次数比向左多 <span class="stop"><span class="math">t/h</span>，</span>而每步长为 <span class="stop"><span class="math">h</span>，</span>故平均位移为 <span class="stop"><span class="math">t</span>．</span></p>
<p>具体地，两个计数 <span class="math">N_+(t),N_-(t)</span> 相互独立，分别服从参数为 <span class="math">\lambda_+ t,\lambda_-t</span> 的泊松分布．由 <span class="math">X_t^{(h)}=h(N_+(t)-N_-(t))</span> 得</p>
<div class="named lineeq"><span class="ename">位移的矩</span><div class="math display">\begin{aligned} \E X_t^{(h)}&amp;=ht(\lambda_+-\lambda_-)=t,\\ \Var(X_t^{(h)})&amp;=h^2t(\lambda_++\lambda_-)=t . \end{aligned}</div><span class="number">(178)</span></div>
<p>要确定分布极限，还需要计算特征函数．记 <span class="stop"><span class="math">\theta=\xi h</span>，</span>由独立性，位移的特征函数是下面两个期望的乘积，</p>
<div class="math display">\begin{aligned} \E e^{i\theta N_+(t)}&amp;=\exp\{\lambda_+t(e^{i\theta}-1)\},\\ \E e^{-i\theta N_-(t)}&amp;=\exp\{\lambda_-t(e^{-i\theta}-1)\}. \end{aligned}</div>
<p>代入 <span class="math">e^{\pm i\theta}=\cos\theta\pm i\sin\theta</span>．两指数相加，整理为</p>
<div class="math display">t(\lambda_++\lambda_-)(\cos\theta-1) +it(\lambda_+-\lambda_-)\sin\theta .</div>
<p>因此</p>
<div class="named lineeq"><span class="ename">特征函数</span><div class="math display">\E e^{i\xi X_t^{(h)}}=\exp\!\left\{t\left[\frac{\cos(\xi h)-1}{h^2} +i\,\frac{\sin(\xi h)}h\right]\right\}.</div><span class="number">(179)</span></div>
<p>固定 <span class="stop"><span class="math">\xi</span>，</span>令 <span class="math">h</span> 趋于零，两个实数比值的极限分别为 <span class="math">-\xi^2/2</span> 和 <span class="stop"><span class="math">\xi</span>．</span>所以极限特征函数为 <span class="math">e^{it\xi-t\xi^2/2}</span>．它在原点连续，由莱维连续性定理，对任意固定的 <span class="stop"><span class="math">t&gt;0</span>，</span>位移依分布收敛于 <span class="stop"><span class="math">N(t,t)</span>．</span>这正是带单位漂移的布朗运动 <span class="math">t+W_t</span> 在时刻 <span class="math">t</span> 的分布．</p>
<div class="folio" id="page-193" data-folio="193"><a href="#page-193">第 193 页</a></div>
<h3 id="answer-o-2"><a href="#task-o-2" aria-label="返回第 2 题">2</a> 终值的条件二阶矩</h3>
<p>从时刻 <span class="math">s</span> 的位置 <span class="math">x</span> 出发，积分得</p>
<div class="math display">X_T=x+\int_s^T1\,dr+2\int_s^T dW_r =x+T-s+2(W_T-W_s).</div>
<p>记 <span class="stop"><span class="math">m=x+T-s</span>．</span>将右端平方，得到</p>
<div class="math display">X_T^2=m^2+4m(W_T-W_s)+4(W_T-W_s)^2 .</div>
<p>增量与时刻 <span class="math">s</span> 的信息独立，均值为零，方差为 <span class="stop"><span class="math">T-s</span>．</span>取条件期望，第二项消失，第三项给出 <span class="stop"><span class="math">4(T-s)</span>．</span>故</p>
<div class="named lineeq"><span class="ename">条件期望</span><div class="math display">u(s,x)=(x+T-s)^2+4(T-s).</div><span class="number">(180)</span></div>
<p>在 <span class="math">s=T</span> 时，<span class="stop"><span class="math">u(T,x)=x^2</span>，</span>符合终值条件．由于 <span class="math">\partial_s m=-1</span>，<span class="math">\partial_xm=1</span>，有 <span class="math">\partial_su=-2m-4</span>，<span class="math">\partial_xu=2m</span>，<span class="math">\partial_{xx}u=2</span>．将 <span class="math">b=1</span> 和 <span class="math">a=2^2=4</span> 代入生成元，得</p>
<div class="math display">\partial_su+L_su=(-2m-4)+2m+\tfrac12\cdot4\cdot2=0 .</div>
<p>因此这个条件期望也满足后向方程．</p>
<h3 id="answer-o-3"><a href="#task-o-3" aria-label="返回第 3 题">3</a> 反射边界下的平稳密度</h3>
<p>在平稳状态下，前向方程化为 <span class="stop"><span class="math">J'(x)=0</span>，</span>因此整个区间内的概率流相同．反射边界要求 <span class="stop"><span class="math">J(0)=J(1)=0</span>，</span>故内部也有 <span class="stop"><span class="math">J=0</span>．</span>代入 <span class="math">b=0</span> 和 <span class="stop"><span class="math">a(x)=1+x</span>，</span>得</p>
<div class="math display" data-narrow="\begin{gathered}-\frac12\frac d{dx}[(1+x)\pi(x)]=0,\\[4pt] (1+x)\pi(x)=C .\end{gathered}">-\frac12\frac d{dx}[(1+x)\pi(x)]=0,\qquad (1+x)\pi(x)=C .</div>
<p>由概率密度的积分为 <span class="stop"><span class="math">1</span>，</span>得到 <span class="math">1=C\int_0^1 dx/(1+x)=C\log 2</span>．</p>
<div class="named lineeq"><span class="ename">平稳密度</span><div class="math display" data-narrow="\begin{gathered}\pi(x)=\frac{1}{(1+x)\log 2},\\[4pt] 0\le x\le1.\end{gathered}">\pi(x)=\frac{1}{(1+x)\log 2},\qquad 0\le x\le1.</div><span class="number">(181)</span></div>
<p>左半区间的概率为</p>
<div class="math display">\int_0^{1/2}\pi(x)\,dx =\frac{\log(1+1/2)-\log 1}{\log 2} =\frac{\log(3/2)}{\log 2}\approx0.585 .</div>
<p>在平稳分布下，落在左半区间的概率随局部方差率而变．当 <span class="math">a</span> 为常数时，左右两半各占 <span class="stop"><span class="math">1/2</span>．</span>当 <span class="math">a(x)=1+x</span> 时，左半区间占约 <span class="stop"><span class="math">0.585</span>．</span>当 <span class="math">a(x)=(1+x)^2</span> 时，左半区间占 <span class="stop"><span class="math">2/3</span>．</span>在这三种情况下，平稳密度都与局部方差率成反比．</p>
</div><div class="turn">
<a class="prev" href="#page-190">柯尔莫哥洛夫前向与后向方程</a>
<a class="next" href="#page-194">扩散过程的时间反演</a>
</div></section>
<section id="chapter-194" data-title="扩散过程的时间反演" class="chapter answer" style="--day:#075A94;--night:#7BCEFF">
<div id="page-194" class="banner" data-folio="194" style="background-image:url(banners/p.webp)"><p>习题解答　·　194 至 195 页</p><h2>扩散过程的时间反演</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-p">返回习题</a>
<h3 id="answer-p-1"><a href="#task-p-1" aria-label="返回第 1 题">1</a> 两步反向转移</h3>
<p>取 <span class="stop"><span class="math">q=3-s</span>．</span>从 <span class="math">Y_s=x</span> 出发，经过时间 <span class="stop"><span class="math">h</span>，</span>反向转移的条件均值为 <span class="stop"><span class="math">(q-h)x/q</span>，</span>条件方差为 <span class="stop"><span class="math">h(q-h)/q</span>．</span>给定 <span class="stop"><span class="math">Y_0=3</span>，</span>第一步取 <span class="stop"><span class="math">q=3</span>，</span><span class="stop"><span class="math">h=1</span>，</span>所以</p>
<div class="math display">Y_1\mid Y_0=3\sim N(2,2/3).</div>
<p>第二步取 <span class="stop"><span class="math">q=2</span>，</span><span class="stop"><span class="math">h=1</span>，</span>得到 <span class="math">Y_2\mid Y_1=y\sim N(y/2,1/2)</span>．由马尔可夫性，已知 <span class="math">Y_1</span> 后，再给定 <span class="math">Y_0</span> 不改变这一步的条件分布．</p>
<p>可以用两个独立的标准正态变量 <span class="math">\xi_1,\xi_2</span> 依次抽样．在 <span class="math">Y_0=3</span> 的条件下，</p>
<div class="math display">\begin{aligned} Y_1&amp;=2+\sqrt{2/3}\,\xi_1,\\ Y_2&amp;=\tfrac12Y_1+\sqrt{1/2}\,\xi_2 =1+\sqrt{1/6}\,\xi_1+\sqrt{1/2}\,\xi_2 . \end{aligned}</div>
<p>因此 <span class="math">Y_2</span> 的条件均值为 <span class="stop"><span class="math">1</span>，</span>条件方差为 <span class="stop"><span class="math">1/6+1/2=2/3</span>．</span>直接取 <span class="stop"><span class="math">q=3</span>，</span><span class="stop"><span class="math">h=2</span>，</span>得到条件均值 <span class="math">(3-2)\times3/3=1</span>，条件方差 <span class="stop"><span class="math">2(3-2)/3=2/3</span>．</span>两种方法得到同一个正态分布 <span class="stop"><span class="math">N(1,2/3)</span>．</span></p>
<h3 id="answer-p-2"><a href="#task-p-2" aria-label="返回第 2 题">2</a> 变方差率下的反向漂移</h3>
<p>由 <span class="math">v=0</span> 得 <span class="math">b\rho=(a\rho)'/2</span>．由于 <span class="stop"><span class="math">\rho(x)&gt;0</span>，</span>将乘积求导后除以密度，得到</p>
<div class="math display">b=\frac12\left(a'+a\frac{\rho'}{\rho}\right),\qquad \bar b=-b+\frac{(a\rho)'}{\rho}=-b+2b=b .</div>
<p>对 <span class="math">\log\rho(x)=-\log\pi-\log(1+x^2)</span> 求导，得 <span class="math">\rho'/\rho=-2x/(1+x^2)</span>．又由 <span class="math">a(x)=2+\sin x</span> 得 <span class="stop"><span class="math">a'(x)=\cos x</span>．</span>所以两个方向的漂移均为</p>
<div class="math display">b(x)=\bar b(x)=\frac{\cos x}{2}-\frac{x(2+\sin x)}{1+x^2}.</div>
<p>在 <span class="math">x=0</span> 处，<span class="stop"><span class="math">a'(0)=1</span>，</span>而 <span class="stop"><span class="math">\rho'(0)=0</span>．</span>正确的反向漂移为 <span class="stop"><span class="math">-1/2+1=1/2</span>．</span>若忽略 <span class="stop"><span class="math">a'(0)</span>，</span>将得到 <span class="stop"><span class="math">-1/2</span>，</span>与正确结果符号相反．</p>
<div class="folio" id="page-195" data-folio="195"><a href="#page-195">第 195 页</a></div>
<h3 id="answer-p-3"><a href="#task-p-3" aria-label="返回第 3 题">3</a> 两时刻的协方差</h3>
<p>反向扩散从 <span class="math">s=0</span> 到 <span class="stop"><span class="math">s=2</span>，</span>取 <span class="math">q=3</span> 和 <span class="stop"><span class="math">h=2</span>．</span>于是给定 <span class="math">Y_0=x</span> 时，<span class="math">Y_2</span> 的条件分布为 <span class="stop"><span class="math">N(x/3,2/3)</span>．</span>反向概率流则给出 <span class="math">Z_2=Z_0/\sqrt3</span>．</p>
<p>两个过程的初值均服从 <span class="stop"><span class="math">N(0,3)</span>，</span>终值均服从 <span class="stop"><span class="math">N(0,1)</span>，</span>均值都是零．因此协方差等于乘积的期望．对反向扩散，先根据 <span class="math">Y_0</span> 取条件期望，便可把 <span class="math">Y_0</span> 提到条件期望外面，</p>
<div class="math display">\begin{aligned} \Cov(Y_0,Y_2)&amp;=\E[\E(Y_0Y_2\mid Y_0)]\\ &amp;=\E[Y_0\,\E(Y_2\mid Y_0)] =\tfrac13\E[Y_0^2]=1 . \end{aligned}</div>
<p>对概率流，终值由初值完全确定，直接代入得</p>
<div class="math display">\Cov(Z_0,Z_2)=\E[Z_0^2/\sqrt3]=3/\sqrt3=\sqrt3 .</div>
<figure><button type="button" class="drawing" aria-label="放大扩散过程的时间反演插图"><img width="984" height="282" style="max-width:95.1%" loading="lazy" decoding="async" src="fig/p-sol-1.svg" data-day="fig/p-sol-1.svg" data-night="fig/p-sol-1-night.svg" alt="扩散过程的时间反演插图"></button><figcaption><b>图 82</b> 左图的椭圆为联合密度的等高线，蓝线为条件均值 <span class="stop"><span class="math">Y_0/3</span>．</span>右图的联合分布集中在直线 <span class="math">Z_2=Z_0/\sqrt3</span> 上．</figcaption></figure>
<p>在左图中，给定横坐标后，纵坐标仍有方差 <span class="stop"><span class="math">2/3</span>．</span>右图中给定横坐标后，纵坐标的方差为零．两图中横、纵坐标的标准差都是 <span class="math">\sqrt3</span> 和 <span class="stop"><span class="math">1</span>．</span>将协方差除以这两个标准差的乘积，得</p>
<div class="math display" data-narrow="\begin{gathered}\operatorname{Corr}(Y_0,Y_2)=\frac1{\sqrt3},\\[4pt] \operatorname{Corr}(Z_0,Z_2)=\frac{\sqrt3}{\sqrt3}=1.\end{gathered}">\operatorname{Corr}(Y_0,Y_2)=\frac1{\sqrt3},\qquad \operatorname{Corr}(Z_0,Z_2)=\frac{\sqrt3}{\sqrt3}=1.</div>
<p>两时刻的取值均有零均值．将差的平方展开，再逐项取期望，得</p>
<div class="math display">\begin{aligned} \Var(Y_2-Y_0)&amp;=1+3-2\cdot1=2,\\ \Var(Z_2-Z_0)&amp;=1+3-2\sqrt3=4-2\sqrt3 . \end{aligned}</div>
<p>还可用正向布朗运动核对第一式．按时间反演的定义，<span class="math">Y_2-Y_0=X_0-X_2=-W_2</span>，方差确为 <span class="stop"><span class="math">2</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-192">扩散过程与概率密度</a>
<a class="next" href="#page-196">概率实验</a>
</div></section>
<section id="chapter-196" data-title="概率实验" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-196" class="banner" data-folio="196" style="background-image:url(banners/n.webp)"><p>课后研习　·　196 至 197 页</p><h2>概率实验</h2></div>
<div class="bodytext">
<div class="try"><a href="../../labs/probability/">打开概率实验室</a></div>
<h3 id="section-n-189-1">从抛币记录到正面频率</h3>
<h3 id="section-n-189-2">一条路径与一组路径</h3>
<p>在<a href="../../labs/probability/">概率实验室</a>的“抛币路径”中，正面记为 <span class="stop"><span class="math">1</span>，</span>反面记为 <span class="stop"><span class="math">0</span>．</span>独立抛掷公平硬币八次，记录 <span class="math">10110100</span> 的概率是 <span class="math">(1/2)^8=1/256</span>．这条路径终止在正面总数为 <span class="math">4</span> 的位置．图中间的柱子表示所有到达同一位置的路径的概率之和．</p>
<p>从八个位置中依次选取四个，有 <span class="math">8\cdot7\cdot6\cdot5</span> 种选法．同一组位置按不同次序选取，会被重复计算 <span class="math">4!</span> 次．所以符合条件的记录共有</p>
<div class="math display">\binom84=\frac{8\cdot7\cdot6\cdot5}{4\cdot3\cdot2\cdot1}=70</div>
<p>条．这些记录互斥，每条的概率都是 <span class="stop"><span class="math">1/256</span>，</span>故恰有四次正面的概率为 <span class="stop"><span class="math">70/256</span>．</span></p>
<p>把正面概率 <span class="math">p</span> 从 <span class="math">1/2</span> 调至 <span class="stop"><span class="math">1/4</span>，</span>再调至 <span class="stop"><span class="math">3/4</span>．</span>两次调节后，中间那根柱子一样高，因为符合条件的路径始终有 <span class="math">70</span> 条，每条的概率都是 <span class="stop"><span class="math">p^4(1-p)^4</span>．</span>将 <span class="math">p</span> 与 <span class="math">1-p</span> 互换，乘积 <span class="math">70p^4(1-p)^4</span> 保持不变．</p>
<h3 id="section-n-189-3">只知道第一次结果时的预测误差</h3>
<p>在“条件期望”中，独立抛掷公平硬币两次，每种记录的概率为 <span class="stop"><span class="math">1/4</span>．</span>用第一次的结果预测正面总数 <span class="stop"><span class="math">X</span>．</span>第一次为反面时，<span class="math">00</span> 和 <span class="math">01</span> 的预测值必须相同，记为 <span class="stop"><span class="math">a</span>．</span>同理，<span class="math">10</span> 和 <span class="math">11</span> 的预测值同为 <span class="stop"><span class="math">b</span>．</span>记预测量为 <span class="stop"><span class="math">Z</span>．</span></p>
<div class="math display">\begin{array}{c|cccc} \text{记录}&amp;00&amp;01&amp;10&amp;11\\ \hline X&amp;0&amp;1&amp;1&amp;2\\ Z&amp;a&amp;a&amp;b&amp;b \end{array}</div>
<p>平方误差取平均后得</p>
<div class="math display" data-narrow="\begin{aligned} &amp;\E[(X-Z)^2] \\ &amp;=\tfrac14\big[a^2+(1-a)^2\\ &amp;\quad{}+(1-b)^2+(2-b)^2\big]\\ &amp;=\tfrac14+\tfrac12(a-\tfrac12)^2\\ &amp;\quad{}+\tfrac12(b-\tfrac32)^2 . \end{aligned}">\begin{aligned} \E[(X-Z)^2] &amp;=\tfrac14\big[a^2+(1-a)^2+(1-b)^2+(2-b)^2\big]\\ &amp;=\tfrac14+\tfrac12(a-\tfrac12)^2+\tfrac12(b-\tfrac32)^2 . \end{aligned}</div>
<p>第二行由配方得到．若忽略第一次的结果，始终用总数的均值预测，即取 <span class="stop"><span class="math">a=b=1</span>，</span>均方误差为 <span class="stop"><span class="math">1/2</span>．</span>改用各组的条件平均 <span class="stop"><span class="math">a=1/2,b=3/2</span>，</span>后两项同时为零，均方误差降至最小值 <span class="stop"><span class="math">1/4</span>．</span></p>
<p>将两个预测值向中间各移 <span class="stop"><span class="math">0.2</span>，</span>即取 <span class="stop"><span class="math">a=0.7,b=1.3</span>．</span>两个偏差为 <span class="math">0.2</span> 和 <span class="stop"><span class="math">-0.2</span>，</span>平均值为零，平方的平均值为 <span class="stop"><span class="math">0.04</span>．</span>这正是均方误差从 <span class="math">0.25</span> 增至 <span class="math">0.29</span> 的原因．</p>
<div class="folio" id="page-197" data-folio="197"><a href="#page-197">第 197 页</a></div>
<h3 id="section-n-189-4">频率的标准差与一次实验的误差</h3>
<p>在“大数定律”中取 <span class="stop"><span class="math">p=1/2</span>，</span>先抛掷 <span class="math">400</span> 次，再继续抛到 <span class="math">1600</span> 次．表中第一组的绝对误差减小，第二组的绝对误差增大．重复整组实验，频率的波动可用标准差度量．</p>
<p>记 <span class="math">S_n</span> 为前 <span class="math">n</span> 次抛掷的正面总数．每次抛掷的示性变量方差为 <span class="stop"><span class="math">p(1-p)=1/4</span>，</span>由独立性得 <span class="math">\Var(S_n)=n/4</span>．频率为 <span class="stop"><span class="math">S_n/n</span>，</span>故</p>
<div class="math display" data-narrow="\begin{gathered}\Var(S_n/n)=\frac{n/4}{n^2}=\frac1{4n},\\[4pt] \sqrt{\Var(S_n/n)}=\frac1{2\sqrt n}.\end{gathered}">\Var(S_n/n)=\frac{n/4}{n^2}=\frac1{4n},\qquad \sqrt{\Var(S_n/n)}=\frac1{2\sqrt n}.</div>
<p>抛掷次数从 <span class="math">400</span> 增至 <span class="math">1600</span> 时，标准差由 <span class="math">1/40</span> 减至 <span class="stop"><span class="math">1/80</span>．</span>表中每行使用同一个随机数种子，前 <span class="math">400</span> 次结果相同．</p>
<div class="scroll-table"><table><tr><td></td><td colspan="2"><span class="math">n=400</span></td><td colspan="2"><span class="math">n=1600</span></td></tr><tr><td>种子</td><td>频率</td><td>绝对误差</td><td>频率</td><td>绝对误差</td></tr><tr><td><span class="math">1933</span></td><td><span class="math">181/400</span></td><td><span class="math">0.0475</span></td><td><span class="math">786/1600</span></td><td><span class="math">0.00875</span></td></tr><tr><td><span class="math">1935</span></td><td><span class="math">203/400</span></td><td><span class="math">0.0075</span></td><td><span class="math">777/1600</span></td><td><span class="math">0.014375</span></td></tr></table></div>
<p>例如第二行，前 <span class="math">400</span> 次比 <span class="math">200</span> 多三次正面，前 <span class="math">1600</span> 次比 <span class="math">800</span> 少二十三次正面．相应的绝对误差分别为 <span class="math">3/400</span> 和 <span class="stop"><span class="math">23/1600</span>．</span>标准差描述重复实验中频率的波动，单条路径上的绝对误差可以暂时增大．</p>
<h3 id="section-n-189-5">距均值一个标准差以内的概率</h3>
<p>正面频率偏离 <span class="math">p</span> 不超过一个标准差，等价于总数 <span class="math">S_n</span> 偏离 <span class="math">np</span> 不超过 <span class="math">\sqrt{np(1-p)}</span>．在“中心极限定理”中取 <span class="stop"><span class="math">n=12,p=1/2</span>．</span>此时均值为 <span class="stop"><span class="math">6</span>，</span>标准差为 <span class="stop"><span class="math">\sqrt3</span>．</span>区间 <span class="math">[6-\sqrt3,6+\sqrt3]</span> 中只有 <span class="math">5,6,7</span> 三个整数，故</p>
<div class="math display">\P(5\le S_{12}\le7)=\frac{\binom{12}5+\binom{12}6+\binom{12}7}{2^{12}} =\frac{792+924+792}{4096}\approx0.6123 .</div>
<p>取 <span class="stop"><span class="math">n=48</span>，</span>均值为 <span class="stop"><span class="math">24</span>，</span>标准差为 <span class="stop"><span class="math">\sqrt{12}</span>，</span>区间中有 <span class="math">21</span> 至 <span class="math">27</span> 七个整数．仍按二项分布计算，得</p>
<div class="math display">\P(21\le S_{48}\le27)=2^{-48}\sum_{k=21}^{27}\binom{48}{k}\approx0.6877.</div>
<p>保持 <span class="stop"><span class="math">n=48</span>，</span>改取 <span class="stop"><span class="math">p=0.05</span>．</span>均值为 <span class="stop"><span class="math">2.4</span>，</span>标准差约为 <span class="stop"><span class="math">1.51</span>．</span>区间约为 <span class="stop"><span class="math">[0.89,3.91]</span>，</span>只含整数 <span class="stop"><span class="math">1,2,3</span>，</span>三项概率之和约为 <span class="stop"><span class="math">0.6968</span>．</span>作<a href="#page-58">正态近似</a>时，每个整数 <span class="math">k</span> 对应 <span class="math">[k-1/2,k+1/2)</span>．连续性修正后在 <span class="math">[0.5,3.5)</span> 上积分，约得 <span class="stop"><span class="math">0.6627</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-194">扩散过程的时间反演</a>
<a class="next" href="#page-198">随机过程实验</a>
</div></section>
<section id="chapter-198" data-title="随机过程实验" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-198" class="banner" data-folio="198" style="background-image:url(banners/n.webp)"><p>课后研习　·　198 至 199 页</p><h2>随机过程实验</h2></div>
<div class="bodytext">
<div class="try"><a href="../../labs/stochastic-processes/">打开随机过程实验室</a></div>
<h3 id="section-n-191-1">转移概率与长期频率</h3>
<p>在<a href="../../labs/markov/">马尔可夫链实验室</a>中，元音比例和采样频率分别从模拟路径算出，网页排名则直接由分布算出．改变随机数种子会影响前两项的模拟结果，按同一初始分布迭代所得的排名始终相同．</p>
<h3 id="section-n-191-2">相邻两项的相关性</h3>
<p>在<a href="../../labs/markov/#letters">元音频率实验</a>中，辅音记为 <span class="stop"><span class="math">0</span>，</span>元音记为 <span class="stop"><span class="math">1</span>．</span>取 <span class="math">a=P_{01}=7534/11361</span>，<span class="math">b=P_{11}=1104/8638</span>．从平稳分布出发，记元音概率为 <span class="stop"><span class="math">p</span>．</span>按前一字母分类，得</p>
<div class="math display" data-narrow="\begin{gathered}p=(1-p)a+pb,\\[4pt] p=\frac{a}{1-b+a}=\frac{8638}{19999}.\end{gathered}">p=(1-p)a+pb,\qquad p=\frac{a}{1-b+a}=\frac{8638}{19999}.</div>
<p>因 <span class="math">1-b=7534/8638</span>，分子与分母可约去 <span class="stop"><span class="math">7534</span>．</span>另取等长的独立样本，每次出现元音的概率仍为 <span class="stop"><span class="math">p</span>．</span>两组频率的均值相同．由<a href="#section-l-83-39">频率的方差公式</a>，样本量充分大时，链中元音频率的方差与独立样本中元音频率的方差之比近似为</p>
<div class="math display" data-narrow="\begin{gathered}\frac{1+\rho}{1-\rho} \approx\frac{1-0.5353}{1+0.5353}\approx0.303,\\[4pt] \rho=b-a.\end{gathered}">\frac{1+\rho}{1-\rho} \approx\frac{1-0.5353}{1+0.5353}\approx0.303,\qquad \rho=b-a.</div>
<p>相邻字母负相关，元音频率的方差较小．改变随机数种子，模拟曲线随之改变，表中的标准差由有限样本的方差公式算出，始终不变．</p>
<h3 id="section-n-191-3">分布的迭代</h3>
<p>在<a href="../../labs/markov/#rank">网页排名实验</a>中，初始分布为 <span class="math">u=(1/3,1/3,1/3)</span>，阻尼系数为 <span class="stop"><span class="math">0.85</span>．</span>设链接矩阵为 <span class="stop"><span class="math">L</span>．</span>按链接转移时，从 <span class="math">A</span> 到 <span class="math">C</span> 的概率为 <span class="stop"><span class="math">1/2</span>，</span>从 <span class="math">B</span> 到 <span class="math">C</span> 的概率为 <span class="stop"><span class="math">1</span>．</span>页面 <span class="math">C</span> 没有出链，从中等概率选择三个页面之一．因此</p>
<div class="math display">(uL)_C=\frac13\left(\frac12+1+\frac13\right)=\frac{11}{18}.</div>
<p>每步还有 <span class="math">0.15</span> 的概率按 <span class="math">u</span> 选页，故第一步后位于 <span class="math">C</span> 的概率为 <span class="math">0.85(11/18)+0.15/3=205/360</span>．此后沿链接转移时用当前分布 <span class="stop"><span class="math">p(n)</span>，</span>随机选页时仍用 <span class="stop"><span class="math">u</span>，</span>即 <span class="math">p(n+1)=0.85p(n)L+0.15u</span>．</p>
<h3 id="section-n-191-4">访问次数的计法</h3>
<p>在<a href="../../labs/markov/#metro">采样实验</a>中，状态 <span class="math">2</span> 的目标概率为 <span class="stop"><span class="math">4/10</span>．</span>从 <span class="math">2</span> 出发，取种子 <span class="stop"><span class="math">8</span>，</span>前五步连同起点为 <span class="stop"><span class="math">2,2,2,3,4,4</span>．</span>按时刻计数，<span class="math">2</span> 的频率为 <span class="stop"><span class="math">3/6</span>．</span>只记录起点和移动后的状态，得到 <span class="stop"><span class="math">2,3,4</span>，</span>频率为 <span class="stop"><span class="math">1/3</span>．</span>由遍历定理，估计 <span class="math">4/10</span> 时应计入每次停留．</p>
<div class="folio" id="page-199" data-folio="199"><a href="#page-199">第 199 页</a></div>
<h3 id="section-n-191-5">中间时刻与终点概率</h3>
<p>在<a href="../../labs/stochastic-processes/">随机过程实验室</a>中，链从 <span class="math">0</span> 出发，从 <span class="math">0</span> 跳至 <span class="math">1</span> 的速率为 <span class="stop"><span class="math">2</span>，</span>反向速率为 <span class="stop"><span class="math">1</span>．</span>固定 <span class="stop"><span class="math">T=\ln2</span>，</span>只改变中间时刻 <span class="stop"><span class="math">t</span>．</span>记 <span class="math">p_i(t)=\P(X_t=i)</span>，<span class="math">u_i(t)=P_{i1}(t,T)</span>．按时刻 <span class="math">t</span> 的状态分类，得</p>
<div class="math display">\P(X_T=1)=p_0(t)u_0(t)+p_1(t)u_1(t).</div>
<p>在 <span class="math">t=T/3</span> 时，<span class="math">p(t)=(2/3,1/3)</span>，<span class="math">u(t)=(1/2,3/4)^{\mathsf T}</span>．两项乘积分别为 <span class="math">(2/3)(1/2)=1/3</span> 和 <span class="math">(1/3)(3/4)=1/4</span>．相加得 <span class="stop"><span class="math">7/12</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大随机过程实验插图"><img width="849" height="285" style="max-width:82.0%" loading="lazy" decoding="async" src="fig/experiments-1.svg" data-day="fig/experiments-1.svg" data-night="fig/experiments-1-night.svg" alt="随机过程实验插图"></button><figcaption><b>图 83</b> 取 <span class="stop"><span class="math">t=2T/3</span>，</span>则 <span class="stop"><span class="math">e^{-3t}=1/4</span>，</span><span class="math">e^{-3(T-t)}=1/2</span>．蓝色部分为 <span class="math">p_0u_0=(1/2)(1/3)=1/6</span>，绿色部分为 <span class="math">p_1u_1=(1/2)(5/6)=5/12</span>，总高度仍为 <span class="stop"><span class="math">7/12</span>．</span></figcaption></figure>
<h3 id="section-n-191-6">随机游走的两种平均时间</h3>
<p>对称随机游走从 <span class="math">2</span> 出发，到达 <span class="math">0</span> 或 <span class="math">6</span> 时停止，记停止时刻为 <span class="stop"><span class="math">\tau</span>．</span>由<a href="#section-l-83-4">首步分析</a>，先到达 <span class="math">6</span> 的概率为 <span class="stop"><span class="math">2/6=1/3</span>，</span>平均步数为 <span class="math">m_2=\E_2\tau=2(6-2)=8</span>．</p>
<p>保持起点不变，按终点分组，记 <span class="math">c_j=\E_2[\tau\mid X_\tau=j]</span>．由<a href="#answer-q-3">鞅与停时习题解答</a>得 <span class="stop"><span class="math">c_6=32/3</span>．</span>按两组的概率加权，得</p>
<div class="math display">8=\tfrac23c_0+\tfrac13\cdot\tfrac{32}3,\qquad c_0=\tfrac32\left(8-\tfrac{32}9\right)=\tfrac{20}3.</div>
<p>全部路径的平均步数应与 <span class="math">8</span> 比较，先到达 <span class="math">6</span> 的那一组应与 <span class="math">32/3</span> 比较．</p>
<h3 id="section-n-191-7">反向转移的条件方差</h3>
<p>设 <span class="stop"><span class="math">X_t=X_0+W_t</span>，</span>初值服从标准正态分布且与布朗运动独立，令 <span class="stop"><span class="math">Y_r=X_{2-r}</span>．</span>取 <span class="stop"><span class="math">r=1,h=1/2</span>．</span>此时 <span class="stop"><span class="math">Y_1=X_1</span>，</span><span class="math">Y_{3/2}=X_{1/2}</span>，方差分别为 <span class="math">2</span> 和 <span class="stop"><span class="math">3/2</span>．</span>因增量 <span class="math">X_1-X_{1/2}</span> 与 <span class="math">X_{1/2}</span> 独立，<span class="math">\Cov(X_1,X_{1/2})=\Var(X_{1/2})=3/2</span>．由<a href="#page-144">高斯条件分布公式</a>得</p>
<div class="math display" data-narrow="\begin{gathered}\E[Y_{3/2}\mid Y_1=x]=\frac{3/2}{2}x,\\[4pt] \Var(Y_{3/2}\mid Y_1=x)=\frac32-\frac{(3/2)^2}{2}=\frac38 .\end{gathered}">\E[Y_{3/2}\mid Y_1=x]=\frac{3/2}{2}x,\qquad \Var(Y_{3/2}\mid Y_1=x)=\frac32-\frac{(3/2)^2}{2}=\frac38 .</div>
<p>在图中将当前位置 <span class="math">x</span> 增加 <span class="stop"><span class="math">1</span>，</span>条件密度曲线右移 <span class="stop"><span class="math">3/4</span>，</span>方差仍为 <span class="stop"><span class="math">3/8</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-196">概率实验</a>
<a class="next" href="#page-200">参考资料</a>
</div></section>
<section id="chapter-200" data-title="参考资料" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-200" class="banner" data-folio="200" style="background-image:url(banners/n.webp)"><p>课后研习　·　第 200 页</p><h2>参考资料</h2></div>
<div class="bodytext">
<h3 id="section-n-193-1">原著、教材与课程</h3>
<h3 id="section-n-193-2">柯尔莫哥洛夫的公理体系</h3>
<p>A. N. Kolmogorov，<a href="https://www.york.ac.uk/depts/maths/histstat/kolmogorov_foundations.pdf"><i>Foundations of the Theory of Probability</i></a>，英文第二版，Nathan Morrison 编订，Chelsea Publishing Company，1956 年．</p>
<div class="scroll-table"><table><tr><td>原著位置</td><td>英文版页码</td><td>本讲义的相关主题</td></tr><tr><td>第一章与第二章</td><td>1 至 20</td><td>事件、公理、条件概率与连续性</td></tr><tr><td>第三章</td><td>21 至 36</td><td>随机变量、无穷维分布与收敛</td></tr><tr><td>第四章</td><td>37 至 46</td><td>抽象积分、数学期望与不等式</td></tr><tr><td>第五章</td><td>47 至 56</td><td>条件期望与零概率条件</td></tr><tr><td>第六章与附录</td><td>57 至 72</td><td>独立性、大数定律与零一律</td></tr></table></div>
<p>原著第 14 至 16 页陈述连续性公理，讨论它与可列可加性的关系．第 27 至 33 页讨论无穷维分布．第 50 至 51 页用球面上的经线说明博雷尔悖论．</p>
<h3 id="section-n-193-3">线性代数的教学参考</h3>
<p>Gilbert Strang，<i>Introduction to Linear Algebra</i>，第 5 版，参阅<a href="https://math.mit.edu/~gs/linearalgebra/ila5/linearalgebra5_1-3.pdf">第 1.3 节</a>和<a href="https://math.mit.edu/~gs/linearalgebra/ila5/linearalgebra5_12-1.pdf">第 12.1 节</a>．</p>
<p>MIT 18.06 <a href="https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"><i>Linear Algebra</i></a>，2010 年春季．可对照<a href="https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-1-the-geometry-of-linear-equations/">线性方程的几何解释</a>和<a href="https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-16-projection-matrices-and-least-squares/">投影矩阵与最小二乘法</a>．</p>
<h3 id="section-n-193-4">现代定理与补充证明</h3>
<p>Rick Durrett，<a href="https://www.cambridge.org/core/books/probability/DD9A1907F810BB14CCFF022CDFC5677A"><i>Probability: Theory and Examples</i></a>，第 5 版，Cambridge University Press，2019 年．另见<a href="https://sites.math.duke.edu/~rtd/PTE/PTE5_011119.pdf">作者公开的书稿</a>．</p>
<p>第 1 章给出测度与积分基础，附录 A.1 讨论测度扩张．强大数定律和零一律见第 2 章，莱维连续性定理与中心极限定理见第 3.3、3.4 节．第 4.1、4.2 节讨论条件期望与鞅，附录 A.3 证明扩张定理的一般实值序列形式．</p>
<p>Yury Polyanskiy，MIT 6.436J <a href="https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/pages/lecture-notes/"><i>Fundamentals of Probability</i></a>，2018 年秋季．第 7、8 讲介绍抽象积分，第 16 至 18 讲讨论收敛与大数定律．二项分布的连续性修正可参阅宾夕法尼亚州立大学 STAT 414 的<a href="https://online.stat.psu.edu/stat414/Lesson28">正态近似</a>讲义．</p>
</div><div class="turn">
<a class="prev" href="#page-198">随机过程实验</a>
<a class="next" href="#page-201">随机过程篇参考资料</a>
</div></section>
<section id="chapter-201" data-title="随机过程篇参考资料" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-201" class="banner" data-folio="201" style="background-image:url(banners/n.webp)"><p>课后研习　·　201 至 202 页</p><h2>随机过程篇参考资料</h2></div>
<div class="bodytext">
<h3 id="section-n-194-1">离散时间马尔可夫链与停时</h3>
<p>David A. Levin、Yuval Peres，<a href="https://pages.uoregon.edu/dlevin/MARKOV/markovmixing.pdf"><i>Markov Chains and Mixing Times</i></a>，第 2 版，第 1.1 节．式（1.10）及其后的注释解释转移矩阵对概率分布和状态函数的两种作用．有限链的分布收敛见<a href="https://www.stat.berkeley.edu/~aldous/260-FMIE/Levin-Peres-Wilmer.pdf">第 1 版定理 4.9</a>．</p>
<p>Richard Weber，剑桥大学<a href="https://www.statslab.cam.ac.uk/~rrw1/markov/M.pdf"><i>Markov Chains</i></a>．首达时间见第 3.2 节，周期性与收敛见第 9.2、9.3 节，时间平均见定理 10.2，细致平衡见第 11.2 节．吸收链的基本矩阵见 Charles M. Grinstead、J. Laurie Snell，<a href="https://math.dartmouth.edu/~prob/prob/prob.pdf"><i>Introduction to Probability</i></a>，第 11.2 节．</p>
<p>Rick Durrett，<a href="https://services.math.duke.edu/~rtd/PTE/PTE5_011119.pdf"><i>Probability: Theory and Examples</i></a>，第 5 版，第 4.2、4.4、4.8 节．定理 4.8.7 给出简单对称随机游走的吸收概率和平均吸收时间．</p>
<p>A. A. Markov，<a href="https://www.mathnet.ru/eng/im6612">《叶甫盖尼·奥涅金》的字母统计研究</a>，1913 年，第 153 至 162 页．另见 <a href="https://doi.org/10.1017/S0269889706001074">2006 年英译本</a>．</p>
<h3 id="section-n-194-2">隐状态与序列决策</h3>
<p>L. E. Baum、T. Petrie，<a href="https://doi.org/10.1214/aoms/1177699147">有限状态马尔可夫链的概率函数与统计推断</a>，1966 年．L. R. Rabiner 的<a href="https://doi.org/10.1109/5.18626">隐马尔可夫模型及其在语音识别中的应用</a>（1989 年）第 262 页式（18）至（21）给出前向算法．</p>
<p>R. S. Sutton、A. G. Barto，<a href="https://mitpress.ublish.com/book/reinforcement-learning-an-introduction-2"><i>Reinforcement Learning: An Introduction</i></a>，第 2 版，第 3 章讨论有限马尔可夫决策过程和贝尔曼方程．围棋中的策略与价值函数见 D. Silver 等的 <a href="https://doi.org/10.1038/nature16961">AlphaGo 论文</a>（2016 年）．</p>
<p>自回归语言模型见 T. B. Brown 等的 <a href="https://proceedings.neurips.cc/paper/2020/file/1457c0d6bfcb4967418bfb8ac142f64a-Paper.pdf">GPT-3 论文</a>，NeurIPS 2020．L. Ouyang 等，<a href="https://proceedings.neurips.cc/paper_files/paper/2022/hash/b1efde53be364a73914f58805a001731-Abstract.html"><i>Training Language Models to Follow Instructions with Human Feedback</i></a>，NeurIPS 2022，第 3 节介绍奖励模型与单步决策．</p>
<h3 id="section-n-194-3">平稳分布与采样</h3>
<p>S. Brin、L. Page，<a href="https://doi.org/10.1016/S0169-7552(98)00110-X"><i>The Anatomy of a Large-Scale Hypertextual Web Search Engine</i></a>，1998 年．悬挂节点的处理参见 A. N. Langville、C. D. Meyer，<a href="https://www.internetmathematicsjournal.com/article/1388-deeper-inside-pagerank.pdf"><i>Deeper Inside PageRank</i></a>，第 338 至 346 页．</p>
<p>N. Metropolis 等，<a href="https://doi.org/10.1063/1.1699114"><i>Equation of State Calculations by Fast Computing Machines</i></a>，1953 年，第 1088 页式（4）附近说明拒绝提议后的计数方法．非对称提议见 W. K. Hastings，<a href="https://doi.org/10.1093/biomet/57.1.97"><i>Monte Carlo Sampling Methods Using Markov Chains and Their Applications</i></a>，1970 年，第 2.2 节．</p>
<div class="folio" id="page-202" data-folio="202"><a href="#page-202">第 202 页</a></div>
<h3 id="section-n-194-4">连续时间马尔可夫链与扩散过程</h3>
<h3 id="section-n-194-5">柯尔莫哥洛夫方程</h3>
<p>A. Kolmogoroff，<a href="https://doi.org/10.1007/BF01457949"><i>Über die analytischen Methoden in der Wahrscheinlichkeitsrechnung</i></a>，<i>Mathematische Annalen</i>，第 104 卷，1931 年，第 415 至 458 页．另见<a href="https://gdz.sub.uni-goettingen.de/id/PPN235181684_0104">哥廷根数字化中心馆藏原刊</a>．</p>
<p>Robert G. Gallager，MIT 6.262 <i>Discrete Stochastic Processes</i>，2011 年春季．<a href="https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3a19ce0e02d0008877351bfa24f3716a_MIT6_262S11_chap02.pdf">第 2 章</a>介绍泊松过程．<a href="https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3558b08622765d26c2b0a7d2eeeac885_MIT6_262S11_chap03.pdf">第 3 章</a>讨论有限状态链和多步转移概率．<a href="https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/39a87732501aeba518cb3cc47e7e3541_MIT6_262S11_chap06.pdf">第 6 章</a>第 6.2 至 6.4 节讨论嵌入链、前向与后向方程及匀化法．</p>
<p>K. Sigman，<a href="https://www.columbia.edu/~ks20/stochastic-I/stochastic-I-CTMC.pdf"><i>Continuous-Time Markov Chains</i></a>，第 1.2 节及定理 1.1、1.2，讨论嵌入链、长期停留比例与平稳方程．</p>
<p>马尔可夫桥的条件转移概率参见 Marc Corstanje 等，<a href="https://doi.org/10.1080/17442508.2022.2150081"><i>Conditioning continuous-time Markov processes by guiding</i></a>，<i>Stochastics</i>，第 95 卷，2023 年，第 963 至 996 页．</p>
<h3 id="section-n-194-6">扩散方程与时间反演</h3>
<p>Grigorios A. Pavliotis，<a href="https://doi.org/10.1007/978-1-4939-1323-7"><i>Stochastic Processes and Applications</i></a>，Springer，2014 年．<a href="https://wwwf.imperial.ac.uk/~pavl/PavliotisBook.pdf">作者公开讲义</a>第 3 章介绍随机微分方程，第 4 章讨论扩散方程、概率流与边界条件．伊藤公式的一维证明另见上海交通大学课程讲义<a href="https://ins.sjtu.edu.cn/people/leili/teaching/sjtu/advancedcomp19/lectures/lec3.pdf"><i>Advanced Computational Methods</i></a> 第 3 讲定理 1．</p>
<p>U. G. Haussmann、É. Pardoux，<a href="https://www.i2m.univ-amu.fr/perso/etienne.pardoux/_media/trd.pdf"><i>Time Reversal of Diffusions</i></a>，<i>The Annals of Probability</i>，第 14 卷，1986 年，第 1188 至 1205 页．第 2 节给出时间反演的假设和证明，见式（2.3）与定理 2.1．</p>
<p>Yang Song 等，<a href="https://iclr.cc/virtual/2021/poster/3177"><i>Score-Based Generative Modeling through Stochastic Differential Equations</i></a>，ICLR 2021．反向扩散见第 3 节，概率流常微分方程见第 4.3 节及附录 D.1．本讲义采用递增的反向时间，原论文采用递减的正向时间．</p>
<p>J. Ho、A. Jain、P. Abbeel，<a href="https://proceedings.neurips.cc/paper_files/paper/2020/file/4c5bcfec8584af0d967f1ab10179ca4b-Paper.pdf"><i>Denoising Diffusion Probabilistic Models</i></a>，NeurIPS 2020．前向分布见式（2）、（4），给定初值的反向分布见式（6）、（7），预测噪声的训练目标见式（14）．</p>
</div><div class="turn">
<a class="prev" href="#page-200">参考资料</a>
<a class="next" href="#page-2">总目录</a>
</div></section>
</div>
</div>
<dialog id="magnify" aria-label="插图放大预览"><div><button id="zout" aria-label="缩小">−</button><button id="zin" aria-label="放大">＋</button><button id="zclose">关闭</button></div><div class="zoom-box"><img alt="讲义插图"></div></dialog>
</div>
