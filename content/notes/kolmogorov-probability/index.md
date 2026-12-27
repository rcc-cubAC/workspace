---
title: 柯尔莫哥洛夫概率论讲义
date: 2026-12-27T18:10:00+08:00
draft: false
tags: [概率论, 随机过程, 数学]
description: 概率论与随机过程讲义，附习题解答、交互实验和排版源文件．
summary: 从概率公理、条件期望与极限定理，到马尔可夫链、鞅、柯尔莫哥洛夫前向与后向方程及扩散过程的时间反演．全书 17 讲，附 51 道习题的解答与 7 个交互实验．
ShowToc: false
ShowReadingTime: false
math: false
---

<style>
#kp-book{--kp-accent:#22539a;--kp-mint:#08735e;--kp-violet:#714299;--kp-paper:#f7f2e8;--kp-ink:#1c234f;font-size:1rem}
:root[data-theme=dark] #kp-book,.dark #kp-book{--kp-accent:#9fc8ff;--kp-mint:#63dbc9;--kp-violet:#d6b4fc;--kp-paper:#242643;--kp-ink:#eeeaff}
#kp-book a{box-shadow:none;text-decoration:none}
#kp-book a:hover,#kp-book a:focus-visible{text-decoration:underline;text-underline-offset:.23em}
#kp-book .kp-cover{background:var(--kp-paper);color:var(--kp-ink);display:grid;grid-template-columns:35% 1fr;gap:5%;align-items:center;padding:4%;border-radius:15px}
#kp-book .kp-cover img{width:100%;height:auto;margin:0;box-shadow:0 6px 15px #12123433;border-radius:5px}
#kp-book .kp-cover p{margin:0 0 13px;line-height:1.65}
#kp-book .kp-count{color:var(--kp-violet);font-weight:600;letter-spacing:.06em;font-size:.91em}
#kp-book .kp-downloads{display:flex;flex-wrap:wrap;gap:8px}
#kp-book .kp-downloads a{display:inline-block;background:#efe0bd;color:#413418;border-radius:9px;padding:7px 15px;font-weight:600;font-size:.95em}
#kp-book .kp-downloads a:last-child{background:#1b1c48;color:#91f4de}
#kp-book .kp-source{display:inline-block;margin-top:13px;color:var(--kp-accent);font-size:.88em}
#kp-book h2{margin:1.6em 0 .7em;font-size:1.4em}
#kp-book .kp-labs{display:grid;grid-template-columns:1fr 1fr;gap:13px}
#kp-book .kp-labs a{color:var(--kp-accent);border-radius:9px;border:1px solid var(--border);border-top:4px solid currentColor;padding:15px 17px}
#kp-book .kp-labs a+a{color:var(--kp-mint)}
#kp-book .kp-labs strong{display:block;font-size:1.09em;margin-bottom:5px}
#kp-book small{color:var(--secondary);display:block;font-size:.86em;line-height:1.5}
#kp-book .kp-title{display:flex;justify-content:space-between;align-items:center;margin:2.3em 0 1.2em;gap:12px;flex-wrap:wrap}
#kp-book .kp-title h2{margin:0}
#kp-book .kp-title button{border:1px solid var(--border);color:var(--secondary);font-size:.88em;border-radius:7px;padding:6px 12px}
#kp-book .kp-title button[aria-pressed=true]{background:var(--kp-accent);color:var(--theme);border-color:transparent}
#kp-book .kp-sec{color:var(--kp-accent)}
#kp-book .kp-sec.process{color:var(--kp-mint)}
#kp-book .kp-sec.end{color:var(--kp-violet)}
#kp-book .kp-row{display:grid;grid-template-columns:minmax(0,1fr) 3.4em 3.4em;align-items:center;padding:10px 0;border-bottom:1px solid var(--border);font-variant-numeric:tabular-nums}
#kp-book .kp-row>a:not(:first-child),#kp-book .kp-row>span{text-align:center;font-size:.9em}
#kp-book .kp-row>a{color:inherit;padding:4px 0}
#kp-book .kp-row>a:first-child{color:var(--primary)}
#kp-book .kp-row.head{font-weight:600;border-top:2px solid currentColor}
#kp-book .kp-row.head>a:first-child{color:inherit}
#kp-book .kp-row.head>span:first-child{text-align:left;font-size:1em}
#kp-book .end .kp-row{grid-template-columns:1fr 3.4em}
@media(max-width:590px){#kp-book .kp-cover{grid-template-columns:1fr;gap:16px;padding:18px}#kp-book .kp-cover img{width:55%;margin:auto}#kp-book .kp-labs{grid-template-columns:1fr}#kp-book .kp-row{grid-template-columns:minmax(0,1fr) 2.7em 2.7em}#kp-book .kp-row small{font-size:.81em}#kp-book .kp-title button{padding:6px 9px}}
</style>

<div id="kp-book">
<section class="kp-cover">
<a href="probability.pdf" data-page="1"><img src="probability.webp" width="702" height="866" alt="柯尔莫哥洛夫概率论讲义封面"></a>
<div><p class="kp-count">100 页　17 讲　51 道习题</p>
<p>上篇从抛掷硬币的试验引入事件和概率，讨论条件期望、随机变量的收敛与极限定理．下篇研究随机过程，以随机游走和布朗运动为例，讨论首达时间、概率分布的演化与时间反演．</p>
<div class="kp-downloads"><a href="probability.pdf">浅米色版 PDF</a><a href="probability-night.pdf">夜间版 PDF</a></div>
<a class="kp-source" download href="source.zip">下载讲义源文件与离线实验（ZIP）</a></div>
</section>
<h2>交互实验</h2>
<div class="kp-labs">
<a href="../../labs/probability/"><strong>概率实验室</strong><small>抛币路径、条件期望、样本频率与正态近似</small></a>
<a href="../../labs/stochastic-processes/"><strong>随机过程实验室</strong><small>两状态链的前向与后向方程、吸收随机游走与布朗扩散的时间反演</small></a>
</div>
<div class="kp-title"><h2>总目录</h2><div role="group" aria-label="目录链接对应的 PDF 版本" hidden><button type="button" aria-pressed="true">浅米色版</button> <button type="button" aria-pressed="false">夜间版</button></div></div>
<section class="kp-sec base"><div class="kp-row head"><span>概率论篇</span><span>正文</span><span>解答</span></div>
<div class="kp-row"><a data-page="3" href="probability.pdf#page=3" aria-label="观察与事件，第 3 页">观察与事件<small>样本空间、示性向量、信息与 σ 代数</small></a><a data-page="3" href="probability.pdf#page=3" aria-label="观察与事件，第 3 页">3</a><a data-page="80" href="probability.pdf#page=80" aria-label="观察与事件习题解答，第 80 页">80</a></div>
<div class="kp-row"><a data-page="6" href="probability.pdf#page=6" aria-label="概率公理与连续性，第 6 页">概率公理与连续性<small>可列可加性、无限次抛币、零概率事件</small></a><a data-page="6" href="probability.pdf#page=6" aria-label="概率公理与连续性，第 6 页">6</a><a data-page="81" href="probability.pdf#page=81" aria-label="概率公理与连续性习题解答，第 81 页">81</a></div>
<div class="kp-row"><a data-page="10" href="probability.pdf#page=10" aria-label="随机变量与分布，第 10 页">随机变量与分布<small>原像、分布函数、离散与连续部分</small></a><a data-page="10" href="probability.pdf#page=10" aria-label="随机变量与分布，第 10 页">10</a><a data-page="82" href="probability.pdf#page=82" aria-label="随机变量与分布习题解答，第 82 页">82</a></div>
<div class="kp-row"><a data-page="14" href="probability.pdf#page=14" aria-label="期望与勒贝格积分，第 14 页">期望与勒贝格积分<small>加权和、简单函数、积分与极限</small></a><a data-page="14" href="probability.pdf#page=14" aria-label="期望与勒贝格积分，第 14 页">14</a><a data-page="83" href="probability.pdf#page=83" aria-label="期望与勒贝格积分习题解答，第 83 页">83</a></div>
<div class="kp-row"><a data-page="18" href="probability.pdf#page=18" aria-label="独立性与贝叶斯公式，第 18 页">独立性与贝叶斯公式<small>条件概率、两两独立、后验概率</small></a><a data-page="18" href="probability.pdf#page=18" aria-label="独立性与贝叶斯公式，第 18 页">18</a><a data-page="84" href="probability.pdf#page=84" aria-label="独立性与贝叶斯公式习题解答，第 84 页">84</a></div>
<div class="kp-row"><a data-page="22" href="probability.pdf#page=22" aria-label="条件期望与正交投影，第 22 页">条件期望与正交投影<small>最小二乘法、正交分解、塔式性质</small></a><a data-page="22" href="probability.pdf#page=22" aria-label="条件期望与正交投影，第 22 页">22</a><a data-page="85" href="probability.pdf#page=85" aria-label="条件期望与正交投影习题解答，第 85 页">85</a></div>
<div class="kp-row"><a data-page="26" href="probability.pdf#page=26" aria-label="随机变量的收敛方式，第 26 页">随机变量的收敛方式<small>几乎处处收敛、依概率收敛与依分布收敛</small></a><a data-page="26" href="probability.pdf#page=26" aria-label="随机变量的收敛方式，第 26 页">26</a><a data-page="86" href="probability.pdf#page=86" aria-label="随机变量的收敛方式习题解答，第 86 页">86</a></div>
<div class="kp-row"><a data-page="30" href="probability.pdf#page=30" aria-label="大数定律，第 30 页">大数定律<small>方差估计、平方数子序列、强大数定律</small></a><a data-page="30" href="probability.pdf#page=30" aria-label="大数定律，第 30 页">30</a><a data-page="87" href="probability.pdf#page=87" aria-label="大数定律习题解答，第 87 页">87</a></div>
<div class="kp-row"><a data-page="34" href="probability.pdf#page=34" aria-label="中心极限定理，第 34 页">中心极限定理<small>标准化、正态近似、特征函数</small></a><a data-page="34" href="probability.pdf#page=34" aria-label="中心极限定理，第 34 页">34</a><a data-page="88" href="probability.pdf#page=88" aria-label="中心极限定理习题解答，第 88 页">88</a></div>
<div class="kp-row"><a data-page="38" href="probability.pdf#page=38" aria-label="扩张定理与零一律，第 38 页">扩张定理与零一律<small>有限维分布、柱集、尾事件</small></a><a data-page="38" href="probability.pdf#page=38" aria-label="扩张定理与零一律，第 38 页">38</a><a data-page="89" href="probability.pdf#page=89" aria-label="扩张定理与零一律习题解答，第 89 页">89</a></div>
</section>
<section class="kp-sec process"><div class="kp-row head"><a data-page="42" href="probability.pdf#page=42" aria-label="随机过程篇，第 42 页">随机过程篇</a><span>正文</span><span>解答</span></div>
<div class="kp-row"><a data-page="43" href="probability.pdf#page=43" aria-label="马尔可夫链与转移矩阵，第 43 页">马尔可夫链与转移矩阵<small>路径概率、转移矩阵的幂与条件期望</small></a><a data-page="43" href="probability.pdf#page=43" aria-label="马尔可夫链与转移矩阵，第 43 页">43</a><a data-page="90" href="probability.pdf#page=90" aria-label="马尔可夫链与转移矩阵习题解答，第 90 页">90</a></div>
<div class="kp-row"><a data-page="47" href="probability.pdf#page=47" aria-label="首达时间与平稳分布，第 47 页">首达时间与平稳分布<small>吸收概率、平均首达时间与细致平衡</small></a><a data-page="47" href="probability.pdf#page=47" aria-label="首达时间与平稳分布，第 47 页">47</a><a data-page="91" href="probability.pdf#page=91" aria-label="首达时间与平稳分布习题解答，第 91 页">91</a></div>
<div class="kp-row"><a data-page="52" href="probability.pdf#page=52" aria-label="鞅与停时，第 52 页">鞅与停时<small>滤过、可选停止定理与随机游走</small></a><a data-page="52" href="probability.pdf#page=52" aria-label="鞅与停时，第 52 页">52</a><a data-page="92" href="probability.pdf#page=92" aria-label="鞅与停时习题解答，第 92 页">92</a></div>
<div class="kp-row"><a data-page="57" href="probability.pdf#page=57" aria-label="连续时间马尔可夫链，第 57 页">连续时间马尔可夫链<small>指数分布、泊松过程、跳链与生成元</small></a><a data-page="57" href="probability.pdf#page=57" aria-label="连续时间马尔可夫链，第 57 页">57</a><a data-page="93" href="probability.pdf#page=93" aria-label="连续时间马尔可夫链习题解答，第 93 页">93</a></div>
<div class="kp-row"><a data-page="61" href="probability.pdf#page=61" aria-label="柯尔莫哥洛夫前向与后向方程，第 61 页">柯尔莫哥洛夫前向与后向方程<small>概率守恒、转移半群、初值与终值</small></a><a data-page="61" href="probability.pdf#page=61" aria-label="柯尔莫哥洛夫前向与后向方程，第 61 页">61</a><a data-page="94" href="probability.pdf#page=94" aria-label="柯尔莫哥洛夫前向与后向方程习题解答，第 94 页">94</a></div>
<div class="kp-row"><a data-page="66" href="probability.pdf#page=66" aria-label="扩散过程与概率密度，第 66 页">扩散过程与概率密度<small>布朗运动、扩散方程与边界条件</small></a><a data-page="66" href="probability.pdf#page=66" aria-label="扩散过程与概率密度，第 66 页">66</a><a data-page="95" href="probability.pdf#page=95" aria-label="扩散过程与概率密度习题解答，第 95 页">95</a></div>
<div class="kp-row"><a data-page="72" href="probability.pdf#page=72" aria-label="扩散过程的时间反演，第 72 页">扩散过程的时间反演<small>反向转移概率、反向漂移与概率流</small></a><a data-page="72" href="probability.pdf#page=72" aria-label="扩散过程的时间反演，第 72 页">72</a><a data-page="96" href="probability.pdf#page=96" aria-label="扩散过程的时间反演习题解答，第 96 页">96</a></div>
</section>
<section class="kp-sec end"><div class="kp-row head"><span>专题、实验与参考资料</span><span>页码</span></div>
<div class="kp-row"><a data-page="77" href="probability.pdf#page=77" aria-label="零概率条件，第 77 页">零概率条件</a><a data-page="77" href="probability.pdf#page=77" aria-label="零概率条件，第 77 页">77</a></div>
<div class="kp-row"><a data-page="78" href="probability.pdf#page=78" aria-label="逐步观测，第 78 页">逐步观测</a><a data-page="78" href="probability.pdf#page=78" aria-label="逐步观测，第 78 页">78</a></div>
<div class="kp-row"><a data-page="79" href="probability.pdf#page=79" aria-label="马尔可夫桥，第 79 页">马尔可夫桥</a><a data-page="79" href="probability.pdf#page=79" aria-label="马尔可夫桥，第 79 页">79</a></div>
<div class="kp-row"><a data-page="97" href="probability.pdf#page=97" aria-label="概率实验，第 97 页">概率实验</a><a data-page="97" href="probability.pdf#page=97" aria-label="概率实验，第 97 页">97</a></div>
<div class="kp-row"><a data-page="98" href="probability.pdf#page=98" aria-label="随机过程实验，第 98 页">随机过程实验</a><a data-page="98" href="probability.pdf#page=98" aria-label="随机过程实验，第 98 页">98</a></div>
<div class="kp-row"><a data-page="99" href="probability.pdf#page=99" aria-label="参考资料，第 99 页">参考资料</a><a data-page="99" href="probability.pdf#page=99" aria-label="参考资料，第 99 页">99</a></div>
<div class="kp-row"><a data-page="100" href="probability.pdf#page=100" aria-label="随机过程篇参考资料，第 100 页">随机过程篇参考资料</a><a data-page="100" href="probability.pdf#page=100" aria-label="随机过程篇参考资料，第 100 页">100</a></div>
</section>
</div>

<script>
(() => {
  const root = document.getElementById('kp-book');
  const modes = root.querySelector('[role=group]');
  function setVersion(dark) {
    const file = dark ? 'probability-night' : 'probability';
    root.querySelectorAll('[data-page]').forEach(a => { a.href = file + '.pdf#page=' + a.dataset.page; });
    root.querySelector('img').src = file + '.webp';
    modes.querySelectorAll('button').forEach((b,i) => { b.setAttribute('aria-pressed', String(i === Number(dark))); });
  }
  modes.hidden = false;
  modes.querySelectorAll('button').forEach((b,i) => { b.onclick = () => setVersion(i === 1); });
  setVersion(document.documentElement.dataset.theme === 'dark' || document.body.classList.contains('dark'));
})();
</script>
