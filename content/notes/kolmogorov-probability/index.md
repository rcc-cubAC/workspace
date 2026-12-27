---
title: 柯尔莫哥洛夫概率论讲义
date: 2026-12-27T18:10:00+08:00
lastmod: 2026-12-27T20:05:00+08:00
layout: probability
draft: false
tags: [概率论, 随机过程, 数学]
description: 在线阅读概率论、随机过程与马尔可夫过程专题讲义，含 21 讲正文、63 道习题及解答、视频导读和 10 项交互实验．
summary: 从概率公理、条件期望与极限定理，到马尔可夫链、鞅、柯尔莫哥洛夫前向与后向方程及扩散过程的时间反演．马尔可夫过程专题讨论诗中字母的相依性、网页排名与扩散模型．全书 21 讲，附 63 道习题及解答和 10 项交互实验．
ShowToc: false
ShowReadingTime: false
math: false
---

<div id="reader">
<div class="rhead">
<h1>柯尔莫哥洛夫概率论讲义</h1>
<nav class="featured" aria-label="马尔可夫过程专题快捷入口">
<a href="#page-101"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M9 4Q6 2 1.5 3v11Q6 13 9 15Q12 13 16.5 14V3Q12 2 9 4v11"/></svg>马尔可夫过程专题</a>
<a href="#page-121"><svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7.5"/><path d="M7 5.6L12.7 9 7 12.4Z" stroke="none" fill="currentColor"/></svg>视频导读</a>
<a href="../../labs/markov/" aria-label="马尔可夫链实验室"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M6 2h6M7 2v5l-5 8q0 1 1 1h12q1 0 1-1l-5-8V2M5 10h8"/></svg>配套实验</a>
</nav>
<div class="files"><a href="probability.pdf" download>浅米色版 PDF</a><a href="probability-night.pdf" download>夜间版 PDF</a><a href="source.zip" download>源文件</a></div>
</div>
<div class="rtools">
<button type="button" id="open-toc" aria-expanded="false" aria-controls="rnav"><svg width="19" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M0 2h3m3 0h14M0 8h3m3 0h14M0 14h3m3 0h14"/></svg>目录</button>
<div class="pagebar">
<button id="rprev" title="上一页" aria-label="上一页"><svg width="12" height="16" viewBox="0 0 12 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 2 3 8l6 6"/></svg></button>
<form id="jumpto"><input id="page-number" aria-label="页码" type="number" inputmode="numeric" min="1" max="122" required value="3"> / 122</form>
<button id="rnext" title="下一页" aria-label="下一页"><svg width="12" height="16" viewBox="0 0 12 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 2l6 6-6 6"/></svg></button>
</div>
<div class="rstyles"><button id="smaller" aria-label="减小字号">A−</button><button id="bigger" aria-label="增大字号">A+</button><button id="rtheme" aria-label="切换阅读配色">夜间</button></div>
<div class="meter" aria-hidden="true"></div>
</div>
<div class="rspreads">
<nav id="rnav" aria-label="讲义目录">
<div class="rindex"><a href="#page-2">总目录</a><a href="#page-1">封面</a><a href="#page-101">马尔可夫专题</a><button type="button" class="rclose" aria-label="关闭目录">关闭</button></div>
<input type="search" id="filter" placeholder="搜索讲义" aria-label="搜索讲义全文">
<div id="matches" hidden></div>
<div id="rmenu">
<h2>概率论篇</h2>
<a href="#page-3" data-start="3"><span>观察与事件</span><small>3</small></a>
<a href="#page-6" data-start="6"><span>概率公理与连续性</span><small>6</small></a>
<a href="#page-10" data-start="10"><span>随机变量与分布</span><small>10</small></a>
<a href="#page-14" data-start="14"><span>期望与勒贝格积分</span><small>14</small></a>
<a href="#page-18" data-start="18"><span>独立性与贝叶斯公式</span><small>18</small></a>
<a href="#page-22" data-start="22"><span>条件期望与正交投影</span><small>22</small></a>
<a href="#page-26" data-start="26"><span>随机变量的收敛方式</span><small>26</small></a>
<a href="#page-30" data-start="30"><span>大数定律</span><small>30</small></a>
<a href="#page-34" data-start="34"><span>中心极限定理</span><small>34</small></a>
<a href="#page-38" data-start="38"><span>扩张定理与零一律</span><small>38</small></a>
<h2>随机过程篇</h2>
<a href="#page-42" data-start="42"><span>分布与函数</span><small>42</small></a>
<a href="#page-43" data-start="43"><span>马尔可夫链与转移矩阵</span><small>43</small></a>
<a href="#page-47" data-start="47"><span>首达时间与平稳分布</span><small>47</small></a>
<a href="#page-52" data-start="52"><span>鞅与停时</span><small>52</small></a>
<a href="#page-57" data-start="57"><span>连续时间马尔可夫链</span><small>57</small></a>
<a href="#page-61" data-start="61"><span>柯尔莫哥洛夫前向与后向方程</span><small>61</small></a>
<a href="#page-66" data-start="66"><span>扩散过程与概率密度</span><small>66</small></a>
<a href="#page-72" data-start="72"><span>扩散过程的时间反演</span><small>72</small></a>
<h2>马尔可夫过程专题</h2>
<a href="#page-101" data-start="101"><span>诗中字母的相依性</span><small>101</small></a>
<a href="#page-105" data-start="105"><span>平稳分布与长期行为</span><small>105</small></a>
<a href="#page-109" data-start="109"><span>网页排名、隐状态与采样</span><small>109</small></a>
<a href="#page-113" data-start="113"><span>决策过程与扩散模型</span><small>113</small></a>
<h2>专题</h2>
<a href="#page-77" data-start="77"><span>零概率条件</span><small>77</small></a>
<a href="#page-78" data-start="78"><span>逐步观测</span><small>78</small></a>
<a href="#page-79" data-start="79"><span>马尔可夫桥</span><small>79</small></a>
<details><summary>习题解答</summary>
<a href="#page-80" data-start="80"><span>观察与事件</span><small>80</small></a>
<a href="#page-81" data-start="81"><span>概率公理与连续性</span><small>81</small></a>
<a href="#page-82" data-start="82"><span>随机变量与分布</span><small>82</small></a>
<a href="#page-83" data-start="83"><span>期望与勒贝格积分</span><small>83</small></a>
<a href="#page-84" data-start="84"><span>独立性与贝叶斯公式</span><small>84</small></a>
<a href="#page-85" data-start="85"><span>条件期望与正交投影</span><small>85</small></a>
<a href="#page-86" data-start="86"><span>随机变量的收敛方式</span><small>86</small></a>
<a href="#page-87" data-start="87"><span>大数定律</span><small>87</small></a>
<a href="#page-88" data-start="88"><span>中心极限定理</span><small>88</small></a>
<a href="#page-89" data-start="89"><span>扩张定理与零一律</span><small>89</small></a>
<a href="#page-90" data-start="90"><span>马尔可夫链与转移矩阵</span><small>90</small></a>
<a href="#page-91" data-start="91"><span>首达时间与平稳分布</span><small>91</small></a>
<a href="#page-92" data-start="92"><span>鞅与停时</span><small>92</small></a>
<a href="#page-93" data-start="93"><span>连续时间马尔可夫链</span><small>93</small></a>
<a href="#page-94" data-start="94"><span>柯尔莫哥洛夫前向与后向方程</span><small>94</small></a>
<a href="#page-95" data-start="95"><span>扩散过程与概率密度</span><small>95</small></a>
<a href="#page-96" data-start="96"><span>扩散过程的时间反演</span><small>96</small></a>
<a href="#page-117" data-start="117"><span>诗中字母的相依性</span><small>117</small></a>
<a href="#page-118" data-start="118"><span>平稳分布与长期行为</span><small>118</small></a>
<a href="#page-119" data-start="119"><span>网页排名、隐状态与采样</span><small>119</small></a>
<a href="#page-120" data-start="120"><span>决策过程与扩散模型</span><small>120</small></a>
</details>
<h2>实验与参考资料</h2>
<a href="#page-97" data-start="97"><span>概率实验</span><small>97</small></a>
<a href="#page-98" data-start="98"><span>随机过程实验</span><small>98</small></a>
<a href="#page-99" data-start="99"><span>参考资料</span><small>99</small></a>
<a href="#page-100" data-start="100"><span>随机过程篇参考资料</span><small>100</small></a>
<a href="#page-121" data-start="121"><span>视频选段与配套实验</span><small>121</small></a>
<a href="#page-122" data-start="122"><span>马尔可夫过程专题参考资料</span><small>122</small></a>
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
<div id="page-2" class="banner" data-folio="2" style="background-image:url(banners/a.webp)"><p>21 讲　63 道习题　10 项实验　·　第 2 页</p><h2>总目录</h2></div>
<div class="bodytext">
<section class="kp-sec base"><div class="kp-row head"><span>概率论篇</span><span>正文</span><span>解答</span></div>
<div class="kp-row"><a href="#page-3" aria-label="观察与事件，第 3 页">观察与事件<small>样本空间、示性向量、信息与 σ 代数</small></a><a href="#page-3" aria-label="观察与事件，第 3 页">3</a><a href="#page-80" aria-label="观察与事件习题解答，第 80 页">80</a></div>
<div class="kp-row"><a href="#page-6" aria-label="概率公理与连续性，第 6 页">概率公理与连续性<small>可列可加性、无限次抛币、零概率事件</small></a><a href="#page-6" aria-label="概率公理与连续性，第 6 页">6</a><a href="#page-81" aria-label="概率公理与连续性习题解答，第 81 页">81</a></div>
<div class="kp-row"><a href="#page-10" aria-label="随机变量与分布，第 10 页">随机变量与分布<small>原像、分布函数、离散与连续部分</small></a><a href="#page-10" aria-label="随机变量与分布，第 10 页">10</a><a href="#page-82" aria-label="随机变量与分布习题解答，第 82 页">82</a></div>
<div class="kp-row"><a href="#page-14" aria-label="期望与勒贝格积分，第 14 页">期望与勒贝格积分<small>加权和、简单函数、积分与极限</small></a><a href="#page-14" aria-label="期望与勒贝格积分，第 14 页">14</a><a href="#page-83" aria-label="期望与勒贝格积分习题解答，第 83 页">83</a></div>
<div class="kp-row"><a href="#page-18" aria-label="独立性与贝叶斯公式，第 18 页">独立性与贝叶斯公式<small>条件概率、两两独立、后验概率</small></a><a href="#page-18" aria-label="独立性与贝叶斯公式，第 18 页">18</a><a href="#page-84" aria-label="独立性与贝叶斯公式习题解答，第 84 页">84</a></div>
<div class="kp-row"><a href="#page-22" aria-label="条件期望与正交投影，第 22 页">条件期望与正交投影<small>最小二乘法、正交分解、塔式性质</small></a><a href="#page-22" aria-label="条件期望与正交投影，第 22 页">22</a><a href="#page-85" aria-label="条件期望与正交投影习题解答，第 85 页">85</a></div>
<div class="kp-row"><a href="#page-26" aria-label="随机变量的收敛方式，第 26 页">随机变量的收敛方式<small>几乎处处收敛、依概率收敛与依分布收敛</small></a><a href="#page-26" aria-label="随机变量的收敛方式，第 26 页">26</a><a href="#page-86" aria-label="随机变量的收敛方式习题解答，第 86 页">86</a></div>
<div class="kp-row"><a href="#page-30" aria-label="大数定律，第 30 页">大数定律<small>方差估计、平方数子序列、强大数定律</small></a><a href="#page-30" aria-label="大数定律，第 30 页">30</a><a href="#page-87" aria-label="大数定律习题解答，第 87 页">87</a></div>
<div class="kp-row"><a href="#page-34" aria-label="中心极限定理，第 34 页">中心极限定理<small>标准化、正态近似、特征函数</small></a><a href="#page-34" aria-label="中心极限定理，第 34 页">34</a><a href="#page-88" aria-label="中心极限定理习题解答，第 88 页">88</a></div>
<div class="kp-row"><a href="#page-38" aria-label="扩张定理与零一律，第 38 页">扩张定理与零一律<small>有限维分布、柱集、尾事件</small></a><a href="#page-38" aria-label="扩张定理与零一律，第 38 页">38</a><a href="#page-89" aria-label="扩张定理与零一律习题解答，第 89 页">89</a></div>
</section>
<section class="kp-sec process"><div class="kp-row head"><a href="#page-42" aria-label="随机过程篇，第 42 页">随机过程篇</a><span>正文</span><span>解答</span></div>
<div class="kp-row"><a href="#page-43" aria-label="马尔可夫链与转移矩阵，第 43 页">马尔可夫链与转移矩阵<small>路径概率、转移矩阵的幂与条件期望</small></a><a href="#page-43" aria-label="马尔可夫链与转移矩阵，第 43 页">43</a><a href="#page-90" aria-label="马尔可夫链与转移矩阵习题解答，第 90 页">90</a></div>
<div class="kp-row"><a href="#page-47" aria-label="首达时间与平稳分布，第 47 页">首达时间与平稳分布<small>吸收概率、平均首达时间与细致平衡</small></a><a href="#page-47" aria-label="首达时间与平稳分布，第 47 页">47</a><a href="#page-91" aria-label="首达时间与平稳分布习题解答，第 91 页">91</a></div>
<div class="kp-row"><a href="#page-52" aria-label="鞅与停时，第 52 页">鞅与停时<small>滤过、可选停止定理与随机游走</small></a><a href="#page-52" aria-label="鞅与停时，第 52 页">52</a><a href="#page-92" aria-label="鞅与停时习题解答，第 92 页">92</a></div>
<div class="kp-row"><a href="#page-57" aria-label="连续时间马尔可夫链，第 57 页">连续时间马尔可夫链<small>指数分布、泊松过程、跳链与生成元</small></a><a href="#page-57" aria-label="连续时间马尔可夫链，第 57 页">57</a><a href="#page-93" aria-label="连续时间马尔可夫链习题解答，第 93 页">93</a></div>
<div class="kp-row"><a href="#page-61" aria-label="柯尔莫哥洛夫前向与后向方程，第 61 页">柯尔莫哥洛夫前向与后向方程<small>概率守恒、转移半群、初值与终值</small></a><a href="#page-61" aria-label="柯尔莫哥洛夫前向与后向方程，第 61 页">61</a><a href="#page-94" aria-label="柯尔莫哥洛夫前向与后向方程习题解答，第 94 页">94</a></div>
<div class="kp-row"><a href="#page-66" aria-label="扩散过程与概率密度，第 66 页">扩散过程与概率密度<small>布朗运动、扩散方程与边界条件</small></a><a href="#page-66" aria-label="扩散过程与概率密度，第 66 页">66</a><a href="#page-95" aria-label="扩散过程与概率密度习题解答，第 95 页">95</a></div>
<div class="kp-row"><a href="#page-72" aria-label="扩散过程的时间反演，第 72 页">扩散过程的时间反演<small>反向转移概率、反向漂移与概率流</small></a><a href="#page-72" aria-label="扩散过程的时间反演，第 72 页">72</a><a href="#page-96" aria-label="扩散过程的时间反演习题解答，第 96 页">96</a></div>
</section>
<section class="kp-sec markov"><div class="kp-row head"><a href="#page-101" aria-label="马尔可夫过程专题，第 101 页">马尔可夫过程专题</a><span>正文</span><span>解答</span></div>
<div class="kp-row"><a href="#page-101" aria-label="诗中字母的相依性，第 101 页">诗中字母的相依性<small>元音与辅音的频数、相关系数、相依变量的大数定律</small></a><a href="#page-101" aria-label="诗中字母的相依性，第 101 页">101</a><a href="#page-117" aria-label="诗中字母的相依性习题解答，第 117 页">117</a></div>
<div class="kp-row"><a href="#page-105" aria-label="平稳分布与长期行为，第 105 页">平稳分布与长期行为<small>不可约性、周期、时间平均与可逆性</small></a><a href="#page-105" aria-label="平稳分布与长期行为，第 105 页">105</a><a href="#page-118" aria-label="平稳分布与长期行为习题解答，第 118 页">118</a></div>
<div class="kp-row"><a href="#page-109" aria-label="网页排名、隐状态与采样，第 109 页">网页排名、隐状态与采样<small>PageRank、隐马尔可夫模型与蒙特卡洛采样</small></a><a href="#page-109" aria-label="网页排名、隐状态与采样，第 109 页">109</a><a href="#page-119" aria-label="网页排名、隐状态与采样习题解答，第 119 页">119</a></div>
<div class="kp-row"><a href="#page-113" aria-label="决策过程与扩散模型，第 113 页">决策过程与扩散模型<small>贝尔曼方程、自回归模型、去噪扩散概率模型</small></a><a href="#page-113" aria-label="决策过程与扩散模型，第 113 页">113</a><a href="#page-120" aria-label="决策过程与扩散模型习题解答，第 120 页">120</a></div>
</section>
<section class="kp-sec end"><div class="kp-row head"><span>专题、实验与参考资料</span><span>页码</span></div>
<div class="kp-row"><a href="#page-77" aria-label="零概率条件，第 77 页">零概率条件</a><a href="#page-77" aria-label="零概率条件，第 77 页">77</a></div>
<div class="kp-row"><a href="#page-78" aria-label="逐步观测，第 78 页">逐步观测</a><a href="#page-78" aria-label="逐步观测，第 78 页">78</a></div>
<div class="kp-row"><a href="#page-79" aria-label="马尔可夫桥，第 79 页">马尔可夫桥</a><a href="#page-79" aria-label="马尔可夫桥，第 79 页">79</a></div>
<div class="kp-row"><a href="#page-97" aria-label="概率实验，第 97 页">概率实验</a><a href="#page-97" aria-label="概率实验，第 97 页">97</a></div>
<div class="kp-row"><a href="#page-98" aria-label="随机过程实验，第 98 页">随机过程实验</a><a href="#page-98" aria-label="随机过程实验，第 98 页">98</a></div>
<div class="kp-row"><a href="#page-99" aria-label="参考资料，第 99 页">参考资料</a><a href="#page-99" aria-label="参考资料，第 99 页">99</a></div>
<div class="kp-row"><a href="#page-100" aria-label="随机过程篇参考资料，第 100 页">随机过程篇参考资料</a><a href="#page-100" aria-label="随机过程篇参考资料，第 100 页">100</a></div>
<div class="kp-row"><a href="#page-121" aria-label="视频选段与配套实验，第 121 页">视频选段与配套实验</a><a href="#page-121" aria-label="视频选段与配套实验，第 121 页">121</a></div>
<div class="kp-row"><a href="#page-122" aria-label="马尔可夫过程专题参考资料，第 122 页">马尔可夫过程专题参考资料</a><a href="#page-122" aria-label="马尔可夫过程专题参考资料，第 122 页">122</a></div>
</section>
</div><div class="turn">
<a class="prev" href="#page-1">柯尔莫哥洛夫概率论讲义</a>
<a class="next" href="#page-3">观察与事件</a>
</div></section>
<section id="chapter-3" data-title="观察与事件" class="chapter lecture" style="--day:#343CDF;--night:#9AB1FF">
<div id="page-3" class="banner" data-folio="3" style="background-image:url(banners/a.webp)"><p>概率论篇　·　3 至 5 页</p><h2>观察与事件</h2></div>
<div class="bodytext">
<p>将一枚公平硬币独立抛掷两次，用 <span class="math">1</span> 表示正面，<span class="math">0</span> 表示反面．例如，<span class="math">10</span> 表示第一次为正面，第二次为反面．</p>
<p>每一种可能的试验结果称为一个<strong>样本点</strong>．全体样本点组成的集合称为样本空间，记作 <span class="stop"><span class="math">\Omega</span>．</span>本例中，四个样本点的概率均为 <span class="stop"><span class="math">1/4</span>．</span></p>
<div class="named mainformula"><span class="ename">样本空间</span><div class="math display">\Omega=\{00,01,10,11\}</div><span class="number">(1)</span></div>
<p>记第一次和第二次抛掷的结果为 <span class="math">B_1</span> 和 <span class="stop"><span class="math">B_2</span>，</span>正面出现的总次数为 <span class="stop"><span class="math">X=B_1+B_2</span>．</span>按 <span class="math">B_1</span> 的取值可将 <span class="math">\Omega</span> 分成两组，按 <span class="math">X</span> 的取值则分成三组．</p>
<figure><button type="button" class="drawing" aria-label="放大观察与事件插图"><img width="1068" height="411" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/a-1.svg" data-day="fig/a-1.svg" data-night="fig/a-1-night.svg" alt="观察与事件插图"></button><figcaption><b>图 1</b> 同一色块内的样本点对应相同的观测值．正面总数 <span class="math">X</span> 取 <span class="math">0,1,2</span> 的概率依次为 <span class="stop"><span class="math">1/4,1/2,1/4</span>．</span></figcaption></figure>
<p>本例中，<span class="math">\Omega</span> 的任一子集 <span class="math">A</span> 都是一个<strong>事件</strong>．设一次试验的结果为 <span class="stop"><span class="math">\omega</span>．</span>若 <span class="stop"><span class="math">\omega\in A</span>，</span>则称事件 <span class="math">A</span> 发生．例如，</p>
<div class="math display">\begin{aligned} \text{第一次为正面}\qquad &amp; A=\{B_1=1\}=\{\textcolor{cobalt}{10},\textcolor{cobalt}{11}\},\\[2pt] \text{恰有一次正面}\qquad &amp; C=\{X=1\}=\{\textcolor{rust}{01},\textcolor{rust}{10}\}. \end{aligned}</div>
<p>已知第一次为正面，第二次仍有两种可能，因而无法断定 <span class="math">C</span> 是否发生．同样，已知两次中恰有一次正面，也无法断定哪一次为正面．</p>
<p>若 <span class="math">A</span> 和 <span class="math">C</span> 同时发生，则 <span class="math">\omega</span> 属于交集 <span class="math">A\cap C=\{10\}</span>．此时第二次必为反面．由 <span class="math">X=B_1+B_2</span> 也可得</p>
<div class="named lineeq"><span class="ename">第二次的结果</span><div class="math display">B_2=X-B_1=1-1=0.</div><span class="number">(2)</span></div>
<p>一般地，若 <span class="math">B_1=b</span> 且 <span class="stop"><span class="math">X=x</span>，</span>则两次抛掷的结果依次为 <span class="math">b</span> 和 <span class="stop"><span class="math">x-b</span>．</span>因此，从图中两个划分各取一组，交集至多含一个样本点．</p>
<div class="folio" id="page-4" data-folio="4"><a href="#page-4">第 4 页</a></div>
<p>对任一事件 <span class="stop"><span class="math">A</span>，</span>定义它的<strong>示性函数</strong></p>
<div class="math display">\ind{A}(\omega)= \begin{cases}1,&amp;\omega\in A,\\0,&amp;\omega\notin A.\end{cases}</div>
<p>按 <span class="math">00,01,10,11</span> 的次序排列四个函数值，所得的列向量称为 <span class="math">A</span> 的示性向量．</p>
<figure><button type="button" class="drawing" aria-label="放大观察与事件插图"><img width="1050" height="351" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/a-2.svg" data-day="fig/a-2.svg" data-night="fig/a-2-night.svg" alt="观察与事件插图"></button><figcaption><b>图 2</b> 第三行对应样本点 <span class="stop"><span class="math">10</span>，</span>它是 <span class="math">A</span> 和 <span class="math">C</span> 唯一的公共元素．</figcaption></figure>
<p>事件 <span class="math">A</span> 与它的补集 <span class="math">A^c</span> 恰有一个发生，所以 <span class="math">\ind{A}+\ind{A^c}=1</span>．事件 <span class="math">A</span> 与 <span class="math">C</span> 同时发生的充要条件是两个示性函数的值都等于 <span class="stop"><span class="math">1</span>．</span>因此，集合的交对应于函数的乘积．</p>
<div class="named lineeq"><span class="ename">交集</span><div class="math display">\ind{A\cap C}(\omega)=\ind{A}(\omega)\,\ind{C}(\omega).</div><span class="number">(3)</span></div>
<p>在和 <span class="math">\ind{A}+\ind{C}</span> 中，样本点 <span class="math">10</span> 被计算了两次．因此，求并集 <span class="math">A\cup C</span> 的示性函数时，须减去交集的示性函数 <span class="math">\ind{A\cap C}</span>．</p>
<h3>由第一次抛掷的结果预测正面总数</h3>
<p>现用第一次抛掷的结果 <span class="math">B_1</span> 预测正面总数 <span class="stop"><span class="math">X</span>．</span>由于 <span class="math">00</span> 和 <span class="math">01</span> 的第一位都是 <span class="stop"><span class="math">0</span>，</span>这两个样本点对应的预测值相同，记为 <span class="stop"><span class="math">a</span>．</span>同理，<span class="math">10</span> 和 <span class="math">11</span> 对应的预测值也相同，记为 <span class="stop"><span class="math">b</span>．</span>按上述次序排列四个预测值，得到</p>
<div class="named mainformula"><span class="ename">预测向量</span><div class="math display">z=\begin{pmatrix}a\\a\\b\\b\end{pmatrix} =a\begin{pmatrix}1\\1\\0\\0\end{pmatrix} +b\begin{pmatrix}0\\0\\1\\1\end{pmatrix}.</div><span class="number">(4)</span></div>
<p>所有这样的预测向量组成由 <span class="math">\ind{A^c}</span> 和 <span class="math">\ind{A}</span> 张成的平面．正面总数对应的向量 <span class="math">x=(0,1,1,2)^{\mathsf T}</span> 的前两个分量不同，故 <span class="math">x</span> 不在此平面内．求均方误差最小的预测，等价于求这个平面上离 <span class="math">x</span> 最近的点，见第 <a href="#page-22">22</a> 页．</p>
<div class="folio" id="page-5" data-folio="5"><a href="#page-5">第 5 页</a></div>
<p>若限定 <span class="math">a,b\in\{0,1\}</span>，则 <span class="math">z</span> 本身也是一个示性向量．四种取法对应四个事件．图中上排的两个样本点为 <span class="stop"><span class="math">00,01</span>，</span>下排为 <span class="stop"><span class="math">10,11</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大观察与事件插图"><img width="918" height="219" style="max-width:88.7%" loading="lazy" decoding="async" src="fig/a-3.svg" data-day="fig/a-3.svg" data-night="fig/a-3-night.svg" alt="观察与事件插图"></button><figcaption><b>图 3</b> 有色方格表示属于该事件的样本点．同一行的两个样本点或者都属于该事件，或者都不属于该事件．</figcaption></figure>
<p>由 <span class="math">B_1</span> 确定的全部事件组成集合族 <span class="math">\G=\{\varnothing,A^c,A,\Omega\}</span>．同理，由 <span class="math">X</span> 确定的事件是 <span class="math">\{00\},\{01,10\},\{11\}</span> 这三组中任意若干组的并，共有 <span class="math">2^3=8</span> 个，记其全体为 <span class="stop"><span class="math">\mathcal H</span>．</span></p>
<p>事件 <span class="math">A</span> 属于 <span class="stop"><span class="math">\G</span>，</span>不属于 <span class="stop"><span class="math">\mathcal H</span>，</span>因为它包含 <span class="math">10</span> 而不包含 <span class="stop"><span class="math">01</span>．</span>事件 <span class="math">C</span> 属于 <span class="stop"><span class="math">\mathcal H</span>，</span>不属于 <span class="stop"><span class="math">\G</span>．</span>可见，两个集合族互不包含．</p>
<h3>事件与 <span class="math">\sigma</span> 代数</h3>
<p>上述两个集合族都包含 <span class="stop"><span class="math">\Omega</span>，</span>且对取补集和取并集这两种运算封闭．在无限次抛掷的试验中，还要考虑可列个事件的并．例如，设 <span class="math">D_n</span> 表示第 <span class="math">n</span> 次抛掷出现正面，则至少出现一次正面的事件为 <span class="math">\bigcup_{n=1}^{\infty}D_n</span>．</p>
<div class="key">设 <span class="math">\F</span> 为 <span class="math">\Omega</span> 的子集族．若 <span class="stop"><span class="math">\Omega\in\F</span>，</span>对每个 <span class="math">D\in\F</span> 都有 <span class="stop"><span class="math">D^c\in\F</span>，</span>且对任意 <span class="math">D_1,D_2,\ldots\in\F</span> 都有 <span class="math">\bigcup_{n=1}^{\infty}D_n\in\F</span>，则称 <span class="math">\F</span> 为 <span class="math">\Omega</span> 上的 <span class="math">\sigma</span> 代数．<span class="math">\F</span> 的元素称为事件．</div>
<p>由于 <span class="math">\varnothing=\Omega^c\in\F</span>，在有限个事件后补上无穷多个空集可知，有限并也属于 <span class="stop"><span class="math">\F</span>．</span>再由德摩根公式 <span class="math">\bigcap_n D_n=(\bigcup_n D_n^c)^c</span>，可知 <span class="math">\F</span> 对可列交封闭．</p>
<p>包含给定集合族的所有 <span class="math">\sigma</span> 代数的交仍是 <span class="math">\sigma</span> 代数，称为该集合族生成的 <span class="math">\sigma</span> 代数．例如，由单个事件 <span class="math">A</span> 生成的 <span class="math">\sigma(A)</span> 就是上面的 <span class="stop"><span class="math">\G</span>．</span></p>
<h3 class="tasks" id="tasks-a">习题<a href="#page-80">查看解答</a></h3>
<div class="question" id="task-a-1"><a href="#answer-a-1" aria-label="第 1 题解答">1</a><div>只记录两次结果是否相同．写出相应的四个事件，并判断第一次为正面这一事件能否由记录确定．</div></div>
<div class="question" id="task-a-2"><a href="#answer-a-2" aria-label="第 2 题解答">2</a><div>写出 <span class="math">A,C</span> 两列的和．证明 <span class="math">\ind{A\cup C}=\ind{A}+\ind{C}-\ind{A\cap C}</span>．</div></div>
<div class="question" id="task-a-3"><a href="#answer-a-3" aria-label="第 3 题解答">3</a><div>按 <span class="math">00,01,10,11</span> 的次序，设 <span class="math">Y</span> 的取值为 <span class="stop"><span class="math">r,s,t,u</span>．</span>求 <span class="math">Y</span> 仅由正面总数确定的充要条件，并写出所有这类向量的一组基．</div></div>
<div class="try"><a href="../../labs/probability/">概率实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-2">总目录</a>
<a class="next" href="#page-6">概率公理与连续性</a>
</div></section>
<section id="chapter-6" data-title="概率公理与连续性" class="chapter lecture" style="--day:#6D31D6;--night:#C6A6FF">
<div id="page-6" class="banner" data-folio="6" style="background-image:url(banners/b.webp)"><p>概率论篇　·　6 至 9 页</p><h2>概率公理与连续性</h2></div>
<div class="bodytext">
<p>将一枚公平硬币独立抛掷三次．下图列出了八种等可能的结果．每一行都有四个 <span class="stop"><span class="math">1</span>，</span>所以三次抛掷中正面出现的平均次数为 <span class="math">(4+4+4)/8=3/2</span>．</p>
<p>计算至少出现一次正面的概率时，<span class="math">111</span> 和 <span class="math">001</span> 对这个概率的贡献相同，都是 <span class="stop"><span class="math">1/8</span>．</span>为避免重复计数，在每一列中只标出首次出现的正面．</p>
<figure><button type="button" class="drawing" aria-label="放大概率公理与连续性插图"><img width="1020" height="279" style="max-width:98.6%" loading="lazy" decoding="async" src="fig/b-1.svg" data-day="fig/b-1.svg" data-night="fig/b-1-night.svg" alt="概率公理与连续性插图"></button><figcaption><b>图 4</b> 同一列中，首次正面以后的各次正面均已划去．例如，<span class="math">011</span> 和 <span class="math">010</span> 都计入第二行．</figcaption></figure>
<p>除去 <span class="stop"><span class="math">000</span>，</span>其余七列各有一个圆点．若按行计数，前三行分别有四个、两个和一个圆点．再抛一次，只有 <span class="math">0001</span> 在第四行增加一个圆点，所求概率随之增加 <span class="stop"><span class="math">1/16</span>．</span></p>
<div class="math display">\begin{aligned} \text{三次}\qquad 1-\tfrac18&amp;=\textcolor{cobalt}{\tfrac12}+\textcolor{teal}{\tfrac14}+\textcolor{violet}{\tfrac18}=\tfrac78,\\ \text{四次}\qquad 1-\tfrac1{16}&amp;=\textcolor{cobalt}{\tfrac12}+\textcolor{teal}{\tfrac14}+\textcolor{violet}{\tfrac18}+\textcolor{rust}{\tfrac1{16}}=\tfrac{15}{16}. \end{aligned}</div>
<p>设 <span class="math">D_k</span> 表示第 <span class="math">k</span> 次抛掷时首次出现正面．各 <span class="math">D_k</span> 两两不交，故 <span class="math">n</span> 次抛掷中至少有一次正面的概率为 <span class="math">\sum_{k=1}^n 2^{-k}</span>．无限次抛掷时，相应的事件为 <span class="math">\bigcup_{k=1}^\infty D_k</span>．</p>
<h3>概率空间</h3>
<p>设 <span class="math">\Omega</span> 为样本空间，<span class="math">\F</span> 为其上的 <span class="math">\sigma</span> 代数．给每个事件 <span class="math">A\in\F</span> 赋一个实数 <span class="stop"><span class="math">\P(A)</span>，</span>要求满足非负性 <span class="stop"><span class="math">\P(A)\ge0</span>、</span>归一性 <span class="stop"><span class="math">\P(\Omega)=1</span>，</span>以及下述可列可加性．对任意两两不交的事件 <span class="math">D_1,D_2,\ldots</span>，有</p>
<div class="named mainformula"><span class="ename">可列可加性</span><div class="math display">\P\left(\bigcup_{k=1}^{\infty}D_k\right)=\sum_{k=1}^{\infty}\P(D_k).</div><span class="number">(5)</span></div>
<p>满足这三条公理的函数 <span class="math">\P</span> 称为概率测度，三元组 <span class="math">(\Omega,\F,\P)</span> 称为<strong>概率空间</strong>．</p>
<div class="folio" id="page-7" data-folio="7"><a href="#page-7">第 7 页</a></div>
<p>在可列可加性公式中取 <span class="math">D_k=\varnothing</span>．左边为有限值，右边是各项均为 <span class="math">\P(\varnothing)</span> 的级数，故 <span class="math">\P(\varnothing)=0</span>．令前 <span class="math">n</span> 项以后的各项均为空集，就得到有限可加性．</p>
<p>若 <span class="stop"><span class="math">A\subseteq B</span>，</span>则 <span class="math">B</span> 是 <span class="math">A</span> 与 <span class="math">B\setminus A</span> 的不交并．由非负性和有限可加性，<span class="math">\P(B)=\P(A)+\P(B\setminus A)\ge\P(A)</span>．取 <span class="stop"><span class="math">B=\Omega</span>，</span>可得 <span class="math">\P(A^c)=1-\P(A)</span> 和 <span class="stop"><span class="math">\P(A)\le1</span>．</span></p>
<p>对任意两个事件 <span class="stop"><span class="math">A,B</span>，</span>将 <span class="math">A\cup B</span> 分成 <span class="math">A</span> 与 <span class="math">B\setminus A</span> 两个不交的部分，可得</p>
<div class="named lineeq"><span class="ename">容斥公式</span><div class="math display">\P(A\cup B)=\P(A)+\P(B)-\P(A\cap B).</div><span class="number">(6)</span></div>
<p>例如，<span class="math">A,B</span> 分别表示第一、第二次出现正面．两次中至少一次为正面的概率为 <span class="math">\tfrac12+\tfrac12-\tfrac14=\tfrac34</span>，等于前页图中前两行的圆点总数除以 <span class="stop"><span class="math">8</span>．</span></p>
<h3>概率测度的连续性</h3>
<p>设 <span class="math">E_1,E_2,\ldots</span> 为任意一列事件．将并集中的每个样本点归入最早包含它的事件，便可避免重复计数．令 <span class="math">A_0=\varnothing</span>，<span class="math">A_n=E_1\cup\cdots\cup E_n</span>，第 <span class="math">k</span> 项新增的部分为</p>
<div class="math display">D_k=E_k\setminus A_{k-1}=A_k\setminus A_{k-1}.</div>
<p>各 <span class="math">D_k</span> 两两不交，故 <span class="math">\P(\bigcup_k E_k)=\sum_k\P(D_k)\le\sum_k\P(E_k)</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大概率公理与连续性插图"><img width="1014" height="234" style="max-width:98.0%" loading="lazy" decoding="async" src="fig/b-2.svg" data-day="fig/b-2.svg" data-night="fig/b-2-night.svg" alt="概率公理与连续性插图"></button><figcaption><b>图 5</b> 若 <span class="math">E_k</span> 表示第 <span class="math">k</span> 次出现正面，则 <span class="math">A_n</span> 表示前 <span class="math">n</span> 次至少有一次正面．每增加一次抛掷，灰色部分的长度就减半．</figcaption></figure>
<p>一般地，设 <span class="math">A_1\subseteq A_2\subseteq\cdots</span>，<span class="math">A=\bigcup_n A_n</span>．令 <span class="math">D_k=A_k\setminus A_{k-1}</span>，则 <span class="math">A_n</span> 是前 <span class="math">n</span> 个 <span class="math">D_k</span> 的不交并，<span class="math">A</span> 是全部 <span class="math">D_k</span> 的不交并．由级数的定义，</p>
<div class="math display">\lim_n\P(A_n)=\lim_n\sum_{k=1}^n\P(D_k) =\sum_{k=1}^\infty\P(D_k)=\P(A).</div>
<p>这称为<strong>下连续性</strong>．对递减事件列 <span class="stop"><span class="math">H_n</span>，</span>补集 <span class="math">H_n^c</span> 递增，并集为 <span class="math">(\bigcap_n H_n)^c</span>．对补集应用下连续性，便得到上连续性．</p>
<div class="named mainformula"><span class="ename">上连续性</span><div class="math display">H_1\supseteq H_2\supseteq\cdots,\qquad \lim_n\P(H_n)=\P\left(\bigcap_n H_n\right).</div><span class="number">(7)</span></div>
<div class="folio" id="page-8" data-folio="8"><a href="#page-8">第 8 页</a></div>
<h3>二进制展开与独立抛币</h3>
<p>在 <span class="math">[0,1)</span> 上均匀选取一个数 <span class="stop"><span class="math">u</span>，</span>它的二进制小数位给出一列独立的公平抛币结果．具体地，将区间平分，左半段记 <span class="stop"><span class="math">0</span>，</span>右半段记 <span class="stop"><span class="math">1</span>．</span>逐次平分 <span class="math">u</span> 所在的区间，每次记下一位．各段均左闭右开，分界点归入右半段．</p>
<figure><button type="button" class="drawing" aria-label="放大概率公理与连续性插图"><img width="951" height="396" style="max-width:91.9%" loading="lazy" decoding="async" src="fig/b-3.svg" data-day="fig/b-3.svg" data-night="fig/b-3-night.svg" alt="概率公理与连续性插图"></button><figcaption><b>图 6</b> 当 <span class="math">u=0.3</span> 时，金色区间依次给出 <span class="stop"><span class="math">0,01,010</span>．</span>再将 <span class="math">[1/4,3/8)</span> 平分，因 <span class="stop"><span class="math">0.3&lt;5/16</span>，</span>第四位为 <span class="stop"><span class="math">0</span>．</span></figcaption></figure>
<p>这里使用了区间上长度测度的存在性．在 <span class="math">[0,1)</span> 上，由区间生成的 <span class="math">\sigma</span> 代数称为博雷尔 <span class="math">\sigma</span> 代数．长度测度赋予每个区间 <span class="math">[a,b)</span> 概率 <span class="stop"><span class="math">b-a</span>．</span></p>
<p>例如，指定第二位为 <span class="stop"><span class="math">1</span>，</span>第四位为 <span class="stop"><span class="math">0</span>，</span>则前四位有 <span class="math">0100,0110,1100,1110</span> 四种取法．每种占一个长为 <span class="math">1/16</span> 的区间，合计概率为 <span class="stop"><span class="math">4/16=1/4</span>．</span></p>
<p>一般地，指定前 <span class="math">n</span> 位，每种记录恰好对应一个长为 <span class="math">2^{-n}</span> 的区间．若只指定这 <span class="math">n</span> 位中的 <span class="math">k</span> 位，其余 <span class="math">n-k</span> 位可以自由取值，符合要求的区间共有 <span class="math">2^{n-k}</span> 个，因此</p>
<div class="named lineeq"><span class="ename">指定任意 <span class="math">k</span> 位</span><div class="math display">2^{n-k}\cdot2^{-n}=2^{-k}=\underbrace{\tfrac12\cdots\tfrac12}_{k\text{ 个因子}}.</div><span class="number">(8)</span></div>
<p>每一位取 <span class="math">0</span> 和 <span class="math">1</span> 的概率各为 <span class="stop"><span class="math">1/2</span>．</span>任意有限多个位置的联合概率等于各自概率的乘积，这就证明了各位相互独立．</p>
<p>前 <span class="math">n</span> 次全为反面的事件是 <span class="math">H_n=[0,2^{-n})</span>．任取 <span class="stop"><span class="math">u&gt;0</span>，</span>当 <span class="math">n</span> 足够大时，<span class="stop"><span class="math">2^{-n}\le u</span>，</span>所以 <span class="stop"><span class="math">u\notin H_n</span>．</span>只有 <span class="math">u=0</span> 属于每个 <span class="stop"><span class="math">H_n</span>．</span>由上连续性，</p>
<div class="named mainformula"><span class="ename">始终为反面</span><div class="math display">\P\left(\bigcap_n H_n\right)=\P(\{0\})=\lim_n2^{-n}=0.</div><span class="number">(9)</span></div>
<p>同理，<span class="math">[0,1)</span> 内任意一点都包含在长度为 <span class="math">2^{-n}</span> 的第 <span class="math">n</span> 层区间中，故每个单点的概率均为零．整个区间的概率是 <span class="stop"><span class="math">1</span>．</span>它是不可数个单点的并，超出了可列可加性的适用范围．</p>
<div class="folio" id="page-9" data-folio="9"><a href="#page-9">第 9 页</a></div>
<p>前 <span class="math">n</span> 次全为正面的事件是 <span class="stop"><span class="math">[1-2^{-n},1)</span>．</span>它与前 <span class="math">n</span> 次全为反面的事件概率相等，两列事件的交集则有区别．</p>
<figure><button type="button" class="drawing" aria-label="放大概率公理与连续性插图"><img width="954" height="264" style="max-width:92.2%" loading="lazy" decoding="async" src="fig/b-4.svg" data-day="fig/b-4.svg" data-night="fig/b-4-night.svg" alt="概率公理与连续性插图"></button><figcaption><b>图 7</b> 每一行的两段等长．左段含 <span class="stop"><span class="math">0</span>，</span>右段不含 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<p>左列区间的交集为 <span class="stop"><span class="math">\{0\}</span>，</span>右列区间的交集为空集，两者的概率都是零．这一区别源于分界点的约定．例如 <span class="math">1/2</span> 的二进制展开取 <span class="stop"><span class="math">0.1000\ldots</span>，</span>舍去 <span class="stop"><span class="math">0.0111\ldots</span>．</span>所有从某位起全为 <span class="math">1</span> 的记录都被排除在外．在<a href="#page-38">扩张定理</a>一讲中，将以全部无穷 <span class="math">0,1</span> 序列为样本空间．</p>
<h3>柯尔莫哥洛夫的连续性公理</h3>
<p>柯尔莫哥洛夫先在集合代数上规定有限可加性，再引入连续性公理，即递减事件列的交集若为空集，各项的概率就趋于零．这正是上连续性的特例．在 <span class="math">\sigma</span> 代数上，有限可加性与这一特例足以推出可列可加性．</p>
<p>设 <span class="math">D_k</span> 两两不交，<span class="math">A=\bigcup_k D_k</span>．把前 <span class="math">n</span> 项以外的部分记为 <span class="math">R_n=A\setminus\bigcup_{k=1}^n D_k</span>．由有限可加性，</p>
<div class="math display">\P(A)=\sum_{k=1}^n\P(D_k)+\textcolor{rust}{\P(R_n)}.</div>
<p>每个 <span class="math">\omega\in A</span> 都属于某个 <span class="stop"><span class="math">D_k</span>．</span>当 <span class="math">n\ge k</span> 时，<span class="math">\omega\notin R_n</span>．因此 <span class="math">R_n</span> 递减且交集为空．由连续性公理，余项 <span class="math">\P(R_n)</span> 趋于零．两边取极限即得可列可加性．</p>
<h3 class="tasks" id="tasks-b">习题<a href="#page-81">查看解答</a></h3>
<div class="question" id="task-b-1"><a href="#answer-b-1" aria-label="第 1 题解答">1</a><div>在正整数集上给有限集赋值 <span class="stop"><span class="math">0</span>，</span>给补集有限的集合赋值 <span class="stop"><span class="math">1</span>．</span>验证这个集合代数上的有限可加性，找出违反连续性公理的递减事件列．</div></div>
<div class="question" id="task-b-2"><a href="#answer-b-2" aria-label="第 2 题解答">2</a><div>将一枚公平硬币独立抛掷无穷次．令 <span class="math">T</span> 为首次出现正面的抛掷序号，始终为反面时取 <span class="stop"><span class="math">T=+\infty</span>．</span>求 <span class="stop"><span class="math">\P(T=k)</span>、</span><span class="math">\P(T&gt;n)</span> 和 <span class="math">\P(T&lt;\infty)</span>．</div></div>
<div class="question" id="task-b-3"><a href="#answer-b-3" aria-label="第 3 题解答">3</a><div>在 <span class="math">[0,1)</span> 上取均匀概率，求 <span class="math">Q=[0,1)\cap\mathbb Q</span> 的概率．从 <span class="math">(a,b)\subset[0,1)</span> 删去有理数，求余下部分的长度，说明结果与 <span class="math">Q</span> 的稠密性相容．</div></div>
</div><div class="turn">
<a class="prev" href="#page-3">观察与事件</a>
<a class="next" href="#page-10">随机变量与分布</a>
</div></section>
<section id="chapter-10" data-title="随机变量与分布" class="chapter lecture" style="--day:#006C6C;--night:#62DCD3">
<div id="page-10" class="banner" data-folio="10" style="background-image:url(banners/c.webp)"><p>概率论篇　·　10 至 13 页</p><h2>随机变量与分布</h2></div>
<div class="bodytext">
<p>独立抛掷两次公平硬币，正面总数 <span class="math">X</span> 可以取 <span class="stop"><span class="math">0,1,2</span>．</span>从分别写有 <span class="math">0,1,2</span> 的三张纸片中等可能地抽取一张，所得的数也只有这三个取值．</p>
<p>两种试验得到 <span class="math">1</span> 的概率不同．抽取纸片时，三个数各占 <span class="stop"><span class="math">1/3</span>．</span>抛币时，四种等可能的结果中有两种恰好出现一次正面，故 <span class="stop"><span class="math">\P(X=1)=2/4</span>．</span>增加一张写有 <span class="math">1</span> 的纸片，两种试验中各个数出现的概率便完全相同．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量与分布插图"><img width="918" height="225" style="max-width:88.7%" loading="lazy" decoding="async" src="fig/c-1.svg" data-day="fig/c-1.svg" data-night="fig/c-1-night.svg" alt="随机变量与分布插图"></button><figcaption><b>图 8</b> 四张纸片与四种抛币结果一一对应．中间两张都写着 <span class="stop"><span class="math">1</span>，</span>合计概率为 <span class="stop"><span class="math">1/2</span>．</span></figcaption></figure>
<p>按 <span class="math">00,01,10,11</span> 的顺序将样本点的概率排成列向量 <span class="stop"><span class="math">q</span>．</span>矩阵 <span class="math">M</span> 的四列对应这四个样本点，三行依次对应 <span class="math">X</span> 的三个取值．</p>
<div class="math display">\underbrace{\begin{pmatrix} \textcolor{cobalt}{1}&amp;0&amp;0&amp;0\\0&amp;\textcolor{rust}{1}&amp;\textcolor{rust}{1}&amp;0\\0&amp;0&amp;0&amp;\textcolor{violet}{1} \end{pmatrix}}_{M} \underbrace{\begin{pmatrix}1/4\\1/4\\1/4\\1/4\end{pmatrix}}_{q} = \underbrace{\begin{pmatrix}\textcolor{cobalt}{1/4}\\\textcolor{rust}{1/2}\\\textcolor{violet}{1/4}\end{pmatrix}}_{Mq} \qquad \begin{matrix} \P(X=0)\\ \P(X=1)\\ \P(X=2) \end{matrix}</div>
<p>每个样本点只对应一个取值，所以每列恰有一个 <span class="stop"><span class="math">1</span>．</span>例如，第二行与 <span class="math">q</span> 的内积等于 <span class="math">01</span> 和 <span class="math">10</span> 的概率之和．乘积 <span class="math">Mq</span> 的三个分量给出 <span class="math">X</span> 的<strong>分布</strong>．</p>
<p>由 <span class="math">Mq</span> 无法唯一确定 <span class="stop"><span class="math">q</span>，</span>因为 <span class="math">M</span> 的第二列与第三列相同．在 <span class="math">01</span> 的概率上加 <span class="stop"><span class="math">1/8</span>，</span>在 <span class="math">10</span> 的概率上减 <span class="stop"><span class="math">1/8</span>，</span>两者之和不变．</p>
<div class="named lineeq"><span class="ename">相同的分布</span><div class="math display">M\begin{pmatrix}2\\3\\1\\2\end{pmatrix}\frac18 =M\begin{pmatrix}2\\2\\2\\2\end{pmatrix}\frac18 =\begin{pmatrix}1/4\\1/2\\1/4\end{pmatrix}</div><span class="number">(10)</span></div>
<p>两个概率向量之差为 <span class="math">(0,1,-1,0)^{\mathsf T}/8</span>，属于 <span class="math">M</span> 的零空间．在这两个模型中，第一次抛掷得到正面的概率分别为 <span class="math">(1+2)/8=3/8</span> 和 <span class="stop"><span class="math">1/2</span>．</span>可见正面总数的分布不能唯一确定第一次抛币结果的分布．</p>
<div class="folio" id="page-11" data-folio="11"><a href="#page-11">第 11 页</a></div>
<p>矩阵 <span class="math">M</span> 的第二行 <span class="math">(0,1,1,0)</span> 是事件 <span class="math">\{X=1\}</span> 的示性函数在四个样本点上的取值．将条件 <span class="math">X=1</span> 改为 <span class="stop"><span class="math">X\in(0,2]</span>，</span>相应的一行就成了 <span class="stop"><span class="math">(0,1,1,1)</span>．</span>一般地，数轴上的集合 <span class="math">D</span> 在样本空间中对应一个集合，称为 <span class="math">D</span> 在 <span class="math">X</span> 下的<strong>原像</strong>．</p>
<div class="named lineeq"><span class="ename">原像</span><div class="math display">X^{-1}(D)=\{\omega\in\Omega\mid X(\omega)\in D\}</div><span class="number">(11)</span></div>
<p>例如 <span class="math">X^{-1}(\{1\})=\{01,10\}</span>．求原像无须 <span class="math">X</span> 存在反函数．</p>
<h3>样本空间的划分与可测性</h3>
<p>按第一次抛币的结果 <span class="math">B_1</span> 划分样本空间时，<span class="math">00</span> 与 <span class="math">01</span> 同属一组．在这两个样本点上，<span class="math">X</span> 分别取 <span class="math">0</span> 和 <span class="stop"><span class="math">1</span>．</span>事件 <span class="math">\{X=1\}</span> 只包含这一组中的一个样本点，故 <span class="math">\{X=1\}\notin\sigma(B_1)</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量与分布插图"><img width="888" height="120" style="max-width:85.8%" loading="lazy" decoding="async" src="fig/c-2.svg" data-day="fig/c-2.svg" data-night="fig/c-2-night.svg" alt="随机变量与分布插图"></button><figcaption><b>图 9</b> 每一行中，同一颜色的样本点属于同一组．<span class="math">\sigma(B_1)</span> 与 <span class="math">\sigma(X)</span> 互不包含．</figcaption></figure>
<p>在概率空间 <span class="math">(\Omega,\F,\P)</span> 上，只有原像属于 <span class="stop"><span class="math">\F</span>，</span>事件 <span class="math">\{X\in D\}</span> 才有相应的概率．记 <span class="math">\mathcal B(\R)</span> 为数轴上由开区间生成的 <span class="math">\sigma</span> 代数，其成员称为博雷尔集．</p>
<div class="key">若对每个博雷尔集 <span class="math">D</span> 都有 <span class="math">X^{-1}(D)\in\F</span>，就称实值函数 <span class="math">X</span> 对 <span class="math">\F</span> 可测．这样的函数称为实随机变量．</div>
<p>只需对每个实数 <span class="math">t</span> 验证 <span class="math">\{X\le t\}\in\F</span>．这是因为求原像与取补集、取可列并这两种运算都可以交换次序．</p>
<div class="math display">X^{-1}(D^c)=\bigl(X^{-1}(D)\bigr)^c,\qquad X^{-1}\Bigl(\bigcup_n D_n\Bigr)=\bigcup_n X^{-1}(D_n).</div>
<p>于是，原像属于 <span class="math">\F</span> 的所有集合 <span class="math">D</span> 构成一个 <span class="math">\sigma</span> 代数．它包含全部左半直线 <span class="stop"><span class="math">(-\infty,t]</span>，</span>作差便得到 <span class="stop"><span class="math">(a,b]</span>，</span>再对 <span class="math">(a,b-1/n]</span> 取并便得到 <span class="stop"><span class="math">(a,b)</span>．</span>因此它包含所有博雷尔集．</p>
<p>这两个等式还说明，所有博雷尔集的原像在样本空间上构成一个 <span class="math">\sigma</span> 代数，记作 <span class="stop"><span class="math">\sigma(X)</span>．</span>在抛币的例子中，<span class="math">\sigma(X)</span> 由 <span class="stop"><span class="math">\{00\}</span>、</span><span class="math">\{01,10\}</span> 和 <span class="math">\{11\}</span> 三组的各种并集组成，共含 <span class="math">2^3=8</span> 个事件．</p>
<div class="named mainformula"><span class="ename">分布</span><div class="math display">\mu_X(D)=\P(X\in D)=\P\bigl(X^{-1}(D)\bigr)</div><span class="number">(12)</span></div>
<p><span class="math">\mu_X</span> 是数轴上的概率测度．它非负，且 <span class="stop"><span class="math">\mu_X(\R)=1</span>．</span>两两不交的集合有两两不交的原像，对可列并的原像公式取概率，就得到可列可加性．</p>
<div class="folio" id="page-12" data-folio="12"><a href="#page-12">第 12 页</a></div>
<p>正面总数取 <span class="math">0,1,2</span> 的概率依次为 <span class="stop"><span class="math">1/4,1/2,1/4</span>．</span>按取值从小到大的顺序累加，得到 <span class="stop"><span class="math">1/4,3/4,1</span>．</span>把截至 <span class="math">t</span> 的累计概率记为 <span class="stop"><span class="math">F_X(t)</span>．</span></p>
<div class="named mainformula"><span class="ename">分布函数</span><div class="math display">F_X(t)=\P(X\le t)=\mu_X((-\infty,t])</div><span class="number">(13)</span></div>
<figure><button type="button" class="drawing" aria-label="放大随机变量与分布插图"><img width="999" height="279" style="max-width:96.5%" loading="lazy" decoding="async" src="fig/c-3.svg" data-day="fig/c-3.svg" data-night="fig/c-3-night.svg" alt="随机变量与分布插图"></button><figcaption><b>图 10</b> 左图各点的高度等于右图相应位置的跳跃高度．在 <span class="math">t=1</span> 处，空心点表示 <span class="math">\P(X&lt;1)=1/4</span>，实心点表示 <span class="math">\P(X\le1)=3/4</span>．</figcaption></figure>
<p>由分布函数也可以反求各点的概率．例如在 <span class="math">t=1</span> 处，两点的高度之差为 <span class="stop"><span class="math">3/4-1/4=1/2</span>，</span>即 <span class="stop"><span class="math">\P(X=1)</span>．</span>求区间 <span class="math">(a,b]</span> 的概率时，左端点 <span class="math">a</span> 处的概率也应扣除．</p>
<div class="named lineeq"><span class="ename">区间概率</span><div class="math display">\P(a&lt;X\le b)=F_X(b)-F_X(a)\qquad(a&lt;b)</div><span class="number">(14)</span></div>
<p>根据测度的唯一性定理，这些区间的概率唯一确定数轴上的分布．</p>
<h3>分布函数的左右极限</h3>
<p>对任意实随机变量 <span class="stop"><span class="math">X</span>，</span>随着 <span class="math">t</span> 增大，事件 <span class="math">\{X\le t\}</span> 按包含关系递增，因而 <span class="math">F_X</span> 单调不减．在负无穷和正无穷两端，<span class="math">F_X</span> 的极限分别为 <span class="math">0</span> 和 <span class="stop"><span class="math">1</span>．</span>这是因为 <span class="math">\{X\le -n\}</span> 递减到空集，<span class="math">\{X\le n\}</span> 递增到全集．</p>
<p>固定 <span class="stop"><span class="math">t</span>．</span>当 <span class="math">n</span> 增大时，<span class="math">t+1/n</span> 与 <span class="math">t-1/n</span> 分别从右侧和左侧趋于 <span class="stop"><span class="math">t</span>．</span>相应的两个极限事件恰好相差 <span class="stop"><span class="math">\{X=t\}</span>．</span></p>
<div class="math display">\begin{aligned} \bigcap_{n\ge1}\{X\le t+1/n\}&amp;=\{X\le t\},&amp; \lim_n F_X(t+1/n)&amp;=F_X(t),\\ \bigcup_{n\ge1}\{X\le t-1/n\}&amp;=\{X&lt;t\},&amp; \lim_n F_X(t-1/n)&amp;=F_X(t-). \end{aligned}</div>
<p>由概率的连续性，第一行给出 <span class="math">F_X</span> 的右连续性，第二行给出左极限 <span class="math">F_X(t-)=\P(X&lt;t)</span>．两者之差就是 <span class="math">X</span> 恰好取 <span class="math">t</span> 的概率．</p>
<div class="named mainformula"><span class="ename">跳跃的高度</span><div class="math display">F_X(t)-F_X(t-)=\P(X=t)</div><span class="number">(15)</span></div>
<div class="folio" id="page-13" data-folio="13"><a href="#page-13">第 13 页</a></div>
<p>设 <span class="math">U</span> 在 <span class="math">(0,1)</span> 上均匀分布，区间内每一段的概率都等于该段的长度．某仪器测量 <span class="stop"><span class="math">2U-1</span>，</span>将所有负值记为零．由于 <span class="math">U\le1/2</span> 时读数均为零，零点便集中了总概率的一半．</p>
<div class="named lineeq"><span class="ename">仪器读数</span><div class="math display">Y=\max\{0,2U-1\}</div><span class="number">(16)</span></div>
<p>在左图中，水平线 <span class="math">y=1/2</span> 与斜线相交于 <span class="math">u=3/4</span> 处．因此 <span class="math">Y\le1/2</span> 等价于 <span class="stop"><span class="math">U\le3/4</span>．</span>右图的分布函数便经过点 <span class="stop"><span class="math">(1/2,3/4)</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大随机变量与分布插图"><img width="1059" height="321" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/c-4.svg" data-day="fig/c-4.svg" data-night="fig/c-4-night.svg" alt="随机变量与分布插图"></button><figcaption><b>图 11</b> 左图水平段的长度等于右图零点处的跳跃高度，均为 <span class="stop"><span class="math">1/2</span>．</span>两图中斜线的斜率分别为 <span class="math">2</span> 和 <span class="stop"><span class="math">1/2</span>．</span></figcaption></figure>
<p>当 <span class="math">0\le t&lt;1</span> 时，由 <span class="math">2U-1\le t</span> 得 <span class="math">F_Y(t)=(1+t)/2</span>．当 <span class="math">t&lt;0</span> 时，<span class="stop"><span class="math">F_Y(t)=0</span>．</span>当 <span class="math">t\ge1</span> 时，<span class="stop"><span class="math">F_Y(t)=1</span>．</span>区间是否包含零点直接影响其概率．</p>
<div class="math display">\P(0\le Y\le1/2)=\tfrac34,\qquad \P(0&lt;Y\le1/2)=\tfrac34-\tfrac12=\tfrac14.</div>
<p>如果 <span class="math">Y</span> 有概率密度 <span class="stop"><span class="math">f</span>，</span>就应有 <span class="math">\P(Y\in D)=\int_D f(y)\,dy</span>，因而任何单点的概率都是零．本例中，分布函数的导数在 <span class="math">(0,1)</span> 上等于 <span class="stop"><span class="math">1/2</span>，</span>积分只能得到一半的概率．加上零点处的概率，才得到完整的分布．</p>
<div class="named lineeq"><span class="ename">混合分布</span><div class="math display">\mu_Y(D)=\tfrac12\,\mathbf1_D(0)+\tfrac12\int_{D\cap(0,1)}dy</div><span class="number">(17)</span></div>
<h3 class="tasks" id="tasks-c">习题<a href="#page-82">查看解答</a></h3>
<div class="question" id="task-c-1"><a href="#answer-c-1" aria-label="第 1 题解答">1</a><div>列出由正面总数 <span class="math">X</span> 的奇偶性生成的 <span class="math">\sigma</span> 代数中的全部事件．判断 <span class="math">(X-1)^2</span> 是否对这个 <span class="math">\sigma</span> 代数可测．</div></div>
<div class="question" id="task-c-2"><a href="#answer-c-2" aria-label="第 2 题解答">2</a><div>设仪器的读数上限为 <span class="stop"><span class="math">1/2</span>，</span>即 <span class="math">Z=\min\{Y,1/2\}</span>．求 <span class="stop"><span class="math">F_Z</span>、</span><span class="math">\P(Z=0)</span> 和 <span class="stop"><span class="math">\P(Z=1/2)</span>．</span></div></div>
<div class="question" id="task-c-3"><a href="#answer-c-3" aria-label="第 3 题解答">3</a><div>比较 <span class="math">U</span> 和 <span class="math">1-U</span> 的分布，求 <span class="stop"><span class="math">\P(U=1-U)</span>．</span></div></div>
</div><div class="turn">
<a class="prev" href="#page-6">概率公理与连续性</a>
<a class="next" href="#page-14">期望与勒贝格积分</a>
</div></section>
<section id="chapter-14" data-title="期望与勒贝格积分" class="chapter lecture" style="--day:#134EAA;--night:#87C7FF">
<div id="page-14" class="banner" data-folio="14" style="background-image:url(banners/d.webp)"><p>概率论篇　·　14 至 17 页</p><h2>期望与勒贝格积分</h2></div>
<div class="bodytext">
<p>上节抽取纸片的两个试验中，三个数 <span class="math">0,1,2</span> 和四个数 <span class="math">0,1,1,2</span> 的平均值相同．</p>
<div class="math display">\frac{0+1+2}{3}=1,\qquad \frac{0+1+1+2}{4}=1.</div>
<p>各数平方后的平均值则分别为</p>
<div class="math display">\frac{0+1+4}{3}=\textcolor{violet}{\frac53},\qquad \frac{0+1+1+4}{4}=\textcolor{teal}{\frac32}.</div>
<p>独立抛掷两次公平硬币，正面总数 <span class="math">X</span> 与从四张纸片中等可能地抽取一张所得的数同分布．所以 <span class="math">X^2</span> 的<strong>期望</strong>是 <span class="stop"><span class="math">3/2</span>．</span>直接平均 <span class="math">0,1,4</span> 得到的 <span class="math">5/3</span> 适用于三个取值等可能的情形．</p>
<figure><button type="button" class="drawing" aria-label="放大期望与勒贝格积分插图"><img width="1014" height="219" style="max-width:98.0%" loading="lazy" decoding="async" src="fig/d-1.svg" data-day="fig/d-1.svg" data-night="fig/d-1-night.svg" alt="期望与勒贝格积分插图"></button><figcaption><b>图 12</b> 横坐标表示平方后的取值 <span class="stop"><span class="math">0,1,4</span>，</span>纵坐标表示相应的概率．从三张纸片增加到四张，<span class="math">1</span> 的权重由 <span class="math">1/3</span> 增至 <span class="stop"><span class="math">1/2</span>，</span>平均值由 <span class="math">5/3</span> 降至 <span class="stop"><span class="math">3/2</span>．</span></figcaption></figure>
<p>更一般地，当正面总数为 <span class="math">j</span> 时，记得分为 <span class="stop"><span class="math">v_j</span>．</span>得分向量 <span class="math">v=(v_0,v_1,v_2)^{\mathsf T}</span> 与概率向量 <span class="math">Mq</span> 的内积就是平均得分．</p>
<div class="named mainformula"><span class="ename">得分的期望</span><div class="math display">\E[v_X]=v^{\mathsf T}(Mq)=(M^{\mathsf T}v)^{\mathsf T}q</div><span class="number">(18)</span></div>
<p>左式按 <span class="math">X</span> 的三个取值求平均，右式按四个样本点求平均．以 <span class="math">v=(0,1,4)^{\mathsf T}</span> 为例，</p>
<div class="math display">0\cdot\tfrac14+1\cdot\tfrac12+4\cdot\tfrac14 =\tfrac14(0+1+1+4).</div>
<p><span class="math">M</span> 把四个样本点的概率合并为三个取值的概率，转置矩阵 <span class="math">M^{\mathsf T}</span> 则按样本点展开三个得分．对任意概率向量 <span class="stop"><span class="math">q</span>，</span>这两种算法都给出相同的结果．</p>
<h4>不等概率的样本点</h4>
<p>取上一讲的 <span class="math">q=(2,3,1,2)^{\mathsf T}/8</span>．仅当 <span class="math">X=1</span> 时得 <span class="math">10</span> 分，其余情形得零分．四个样本点的得分依次为 <span class="stop"><span class="math">0,10,10,0</span>，</span>平均得分为</p>
<div class="math display">0\cdot\tfrac28+10\cdot\tfrac38+10\cdot\tfrac18+0\cdot\tfrac28 =10\cdot\tfrac48=5.</div>
<p>只要中间两项的概率之和保持为 <span class="stop"><span class="math">1/2</span>，</span>平均得分就保持为 <span class="stop"><span class="math">5</span>．</span></p>
<div class="folio" id="page-15" data-folio="15"><a href="#page-15">第 15 页</a></div>
<p>若事件 <span class="math">A</span> 发生时得一分，否则得零分，得分就是示性函数 <span class="stop"><span class="math">\ind A</span>．</span>示性函数的期望等于相应事件的概率，即 <span class="math">\E\ind A=1\cdot\P(A)+0\cdot\P(A^c)=\P(A)</span>．</p>
<p>将样本空间划分为 <span class="math">m</span> 个互不相交的事件 <span class="stop"><span class="math">A_j</span>，</span>在 <span class="math">A_j</span> 上得 <span class="math">a_j</span> 分．这种只取有限个值的可测函数称为<strong>简单函数</strong>．</p>
<div class="named lineeq"><span class="ename">有限加权和</span><div class="math display">T=\sum_{j=1}^m a_j\ind{A_j},\qquad \E T=\sum_{j=1}^m a_j\P(A_j)</div><span class="number">(19)</span></div>
<p>由概率的可加性，将得分相同的各组并为一组不改变期望．</p>
<h3>用简单函数逼近非负函数</h3>
<p>考虑上一讲的仪器读数 <span class="math">Y=\max\{0,2U-1\}</span>，其中 <span class="math">U</span> 在 <span class="math">(0,1)</span> 上均匀分布．将 <span class="math">[0,1)</span> 等分为 <span class="math">m</span> 个左闭右开的区间，把每个读数替换为所在区间的左端点．这样得到的简单函数处处不超过 <span class="stop"><span class="math">Y</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大期望与勒贝格积分插图"><img width="1020" height="273" style="max-width:98.6%" loading="lazy" decoding="async" src="fig/d-2.svg" data-day="fig/d-2.svg" data-night="fig/d-2-night.svg" alt="期望与勒贝格积分插图"></button><figcaption><b>图 13</b> 每个非零矩形的宽度在左图为 <span class="stop"><span class="math">1/8</span>，</span>在右图为 <span class="stop"><span class="math">1/16</span>．</span>步长减半后，矩形的总面积增加，逐渐接近斜线下方三角形的面积 <span class="stop"><span class="math">1/4</span>．</span></figcaption></figure>
<p>读数 <span class="math">0.63</span> 对应 <span class="math">u=(1+0.63)/2=0.815</span>．近似读数从左图的 <span class="math">2/4=0.50</span> 增至右图的 <span class="stop"><span class="math">5/8=0.625</span>．</span></p>
<p>当 <span class="math">m=4</span> 时，近似读数为零的概率是 <span class="stop"><span class="math">5/8</span>，</span>其余三种读数各占 <span class="stop"><span class="math">1/8</span>．</span>于是期望为 <span class="math">(1/4+2/4+3/4)/8=3/16</span>．一般地，非零矩形的宽度为 <span class="stop"><span class="math">1/(2m)</span>，</span>高度由 <span class="math">1/m</span> 逐级增至 <span class="stop"><span class="math">(m-1)/m</span>，</span>总面积为</p>
<div class="math display">\sum_{k=1}^{m-1}\frac{k}{m}\frac{1}{2m} =\frac{m(m-1)}{4m^2}=\frac14-\frac{1}{4m}.</div>
<p>每当 <span class="math">m</span> 加倍，面积误差就减半，矩形总面积趋于 <span class="stop"><span class="math">1/4</span>．</span>一般地，对任意非负随机变量 <span class="stop"><span class="math">Y</span>，</span>以下述上确界定义关于概率测度的勒贝格积分．</p>
<div class="named mainformula"><span class="ename">非负函数的积分</span><div class="math display">\E Y=\int_\Omega Y\,d\P=\sup_{\substack{0\le T\le Y\\ T\ \text{为简单函数}}}\E T</div><span class="number">(20)</span></div>
<div class="folio" id="page-16" data-folio="16"><a href="#page-16">第 16 页</a></div>
<p>定义中的上确界取遍所有不超过 <span class="math">Y</span> 的非负简单函数．实际计算时，只需取一列单调递增到 <span class="math">Y</span> 的非负简单函数．</p>
<h3>单调收敛定理</h3>
<div class="key">设非负随机变量满足 <span class="math">Y_1\le Y_2\le\cdots</span>，逐点极限为 <span class="stop"><span class="math">Y</span>．</span>则 <span class="math">\lim_n\E Y_n=\E Y</span>，等式两侧允许同时为 <span class="stop"><span class="math">+\infty</span>．</span></div>
<h4>证明</h4>
<p>由期望的单调性，<span class="math">\E Y_n</span> 单调递增，极限 <span class="math">L</span> 存在．因 <span class="stop"><span class="math">Y_n\le Y</span>，</span>有 <span class="stop"><span class="math">L\le\E Y</span>．</span>反向不等式只需对每个简单函数 <span class="math">0\le T\le Y</span> 证明 <span class="stop"><span class="math">L\ge\E T</span>．</span></p>
<p>这里 <span class="math">Y_n</span> 未必能达到 <span class="stop"><span class="math">T</span>．</span>例如 <span class="stop"><span class="math">T=Y=1</span>，</span><span class="stop"><span class="math">Y_n=1-1/n</span>，</span>对所有 <span class="math">n</span> 都有 <span class="stop"><span class="math">Y_n&lt;1</span>．</span>若将比较的标准降至 <span class="stop"><span class="math">0.99</span>，</span>则从 <span class="math">n=100</span> 起就有 <span class="stop"><span class="math">Y_n\ge0.99</span>．</span></p>
<p>一般地，固定 <span class="stop"><span class="math">0&lt;c&lt;1</span>．</span>若 <span class="math">T(\omega)&gt;0</span>，则 <span class="math">cT(\omega)&lt;Y(\omega)</span>，从某个 <span class="math">n</span> 起必有 <span class="math">Y_n(\omega)\ge cT(\omega)</span>．在 <span class="math">T=0</span> 的地方，该不等式始终成立．这个起始下标可以随 <span class="math">\omega</span> 而变．记不等式在第 <span class="math">n</span> 项成立的事件为 <span class="stop"><span class="math">C_n</span>．</span></p>
<div class="named lineeq"><span class="ename">递增事件列</span><div class="math display">C_n=\{Y_n\ge cT\},\qquad \bigcup_{n\ge1} C_n=\Omega</div><span class="number">(21)</span></div>
<p>在 <span class="math">C_n</span> 上取 <span class="stop"><span class="math">cT</span>，</span>其余地方取零，就得到不超过 <span class="math">Y_n</span> 的简单函数．将 <span class="math">T</span> 写成上页的有限和，便有</p>
<div class="math display">\E Y_n\ \ge\ c\,\E[T\ind{C_n}] =c\sum_{j=1}^m a_j\P(A_j\cap C_n).</div>
<p>固定 <span class="math">c</span> 和 <span class="stop"><span class="math">T</span>，</span>令 <span class="math">n</span> 趋于无穷．由于 <span class="math">C_n</span> 递增到全集，每一项中的概率都趋于 <span class="stop"><span class="math">\P(A_j)</span>，</span>故 <span class="stop"><span class="math">L\ge c\,\E T</span>．</span>再令 <span class="math">c</span> 趋于 <span class="stop"><span class="math">1</span>，</span>得到 <span class="stop"><span class="math">L\ge\E T</span>．</span>最后对 <span class="math">T</span> 取上确界，即得 <span class="stop"><span class="math">L\ge\E Y</span>．</span></p>
<h4>截断与分组</h4>
<p>先将超过 <span class="math">n</span> 的值截为 <span class="stop"><span class="math">n</span>，</span>再以 <span class="math">2^{-n}</span> 为步长向下取整．</p>
<div class="math display">T_n=2^{-n}\bigl\lfloor 2^n\min(Y,n)\bigr\rfloor.</div>
<p>每一步上限增加 <span class="stop"><span class="math">1</span>，</span>步长减半．这些简单函数单调递增到 <span class="stop"><span class="math">Y</span>，</span>由单调收敛定理，<span class="math">\lim_n\E T_n=\E Y</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大期望与勒贝格积分插图"><img width="1002" height="198" style="max-width:96.8%" loading="lazy" decoding="async" src="fig/d-3.svg" data-day="fig/d-3.svg" data-night="fig/d-3-night.svg" alt="期望与勒贝格积分插图"></button><figcaption><b>图 14</b> 取 <span class="stop"><span class="math">Y=1.70</span>．</span><span class="math">T_1</span> 等于上限，<span class="math">T_2</span> 和 <span class="math">T_3</span> 分别取所在区间的左端点．</figcaption></figure>
<div class="folio" id="page-17" data-folio="17"><a href="#page-17">第 17 页</a></div>
<p>一般的实随机变量可分解为 <span class="stop"><span class="math">X=X^+-X^-</span>，</span>其中 <span class="math">X^+=\max(X,0)</span>，<span class="math">X^-=\max(-X,0)</span>．只要两部分的期望至少有一个有限，就定义 <span class="math">\E X=\E X^+-\E X^-</span>．两者均有限时称 <span class="math">X</span> 可积，等价于 <span class="math">\E|X|&lt;\infty</span>．</p>
<p>对可积的 <span class="math">X,Z</span> 有 <span class="math">\E(aX+bZ)=a\E X+b\E Z</span>．对简单函数，取共同划分后逐项相加即可．对非负函数应用单调收敛定理，再分解正负部分，即得一般情形．</p>
<h3>按分布积分</h3>
<p>给定博雷尔可测函数 <span class="stop"><span class="math">g</span>，</span>若 <span class="math">g</span> 非负或 <span class="math">g(Y)</span> 可积，则 <span class="math">g(Y)</span> 的期望可以在样本空间上计算，也可以在数轴上按 <span class="math">Y</span> 的分布计算．</p>
<div class="named mainformula"><span class="ename">换元公式</span><div class="math display">\E[g(Y)]=\int_\Omega g(Y(\omega))\,d\P(\omega) =\int_\R g(y)\,\mu_Y(dy)</div><span class="number">(22)</span></div>
<p>取 <span class="stop"><span class="math">g=\ind D</span>，</span>上式即 <span class="math">\P(Y\in D)=\mu_Y(D)</span>．由线性性得到简单函数的公式．对非负 <span class="stop"><span class="math">g</span>，</span>用简单函数从下方逼近，两边应用单调收敛定理．可积情形再取正负两部分的差．</p>
<p>对仪器读数，取 <span class="stop"><span class="math">g(y)=y</span>，</span>得 <span class="math">\E Y=0\cdot\tfrac12+\int_0^1 y\,dy/2=1/4</span>．改取 <span class="stop"><span class="math">g(y)=1+y</span>，</span>零点的贡献为 <span class="stop"><span class="math">1/2</span>，</span>区间 <span class="math">(0,1)</span> 的贡献为 <span class="stop"><span class="math">3/4</span>，</span>合计为 <span class="stop"><span class="math">5/4</span>．</span></p>
<h4>极限与期望不能任意交换</h4>
<p>令 <span class="math">W_n=n\ind{\{0&lt;U&lt;1/n\}}</span>．每个固定的 <span class="math">U&gt;0</span> 最终都落在区间外，故 <span class="math">W_n</span> 逐点趋于零．期望恒为 <span class="math">n\cdot(1/n)=1</span>．</p>
<div class="key">支配收敛定理　若 <span class="math">W_n</span> 几乎处处收敛于 <span class="stop"><span class="math">W</span>，</span>且有同一个可积随机变量 <span class="math">H</span> 使每个 <span class="math">|W_n|\le H</span> 几乎处处成立，则 <span class="math">\lim_n\E W_n=\E W</span>．</div>
<p>“几乎处处”指除去概率为零的例外集合后处处成立．除去这些集合，令 <span class="math">D_n=\sup_{k\ge n}|W_k-W|</span>．因 <span class="stop"><span class="math">|W|\le H</span>，</span>有 <span class="stop"><span class="math">D_n\le 2H</span>，</span>且 <span class="math">D_n</span> 单调递减到零．对 <span class="math">2H-D_n</span> 应用单调收敛定理，得 <span class="math">\lim_n\E D_n=0</span>．再由 <span class="math">|\E W_n-\E W|\le\E D_n</span> 即得结论．</p>
<p>例如 <span class="math">U^n</span> 逐点趋于零，且有共同的上界 <span class="stop"><span class="math">H=1</span>．</span>支配收敛定理给出 <span class="math">\lim_n\E[U^n]=0</span>，与积分结果 <span class="math">\int_0^1 u^n\,du=1/(n+1)</span> 一致．</p>
<h3 class="tasks" id="tasks-d">习题<a href="#page-83">查看解答</a></h3>
<div class="question" id="task-d-1"><a href="#answer-d-1" aria-label="第 1 题解答">1</a><div>求仪器读数 <span class="math">Y</span> 的二阶矩 <span class="math">\E[Y^2]</span> 和方差 <span class="math">\Var(Y)=\E[(Y-\E Y)^2]</span>．</div></div>
<div class="question" id="task-d-2"><a href="#answer-d-2" aria-label="第 2 题解答">2</a><div>对 <span class="stop"><span class="math">k=1,2,\ldots</span>，</span><span class="math">V</span> 取 <span class="math">\pm 2^k</span> 的概率各为 <span class="stop"><span class="math">2^{-k-1}</span>．</span>判断 <span class="math">\E V</span> 是否存在．</div></div>
<div class="question" id="task-d-3"><a href="#answer-d-3" aria-label="第 3 题解答">3</a><div>证明对非负整数值随机变量 <span class="stop"><span class="math">N</span>，</span>有 <span class="math">\E N=\sum_{k=1}^\infty \P(N\ge k)</span>．</div></div>
</div><div class="turn">
<a class="prev" href="#page-10">随机变量与分布</a>
<a class="next" href="#page-18">独立性与贝叶斯公式</a>
</div></section>
<section id="chapter-18" data-title="独立性与贝叶斯公式" class="chapter lecture" style="--day:#AA2459;--night:#FF97BD">
<div id="page-18" class="banner" data-folio="18" style="background-image:url(banners/e.webp)"><p>概率论篇　·　18 至 21 页</p><h2>独立性与贝叶斯公式</h2></div>
<div class="bodytext">
<p>独立抛掷一枚公平硬币两次，两次都出现正面的概率为 <span class="stop"><span class="math">1/4</span>．</span>已知第一次为正面，这个概率增至 <span class="stop"><span class="math">1/2</span>．</span>若只知道至少有一次为正面，所得的条件概率是 <span class="stop"><span class="math">1/3</span>．</span></p>
<p>两个条件的差别在于结果 <span class="stop"><span class="math">01</span>．</span>“第一次为正面”只允许 <span class="math">10</span> 和 <span class="stop"><span class="math">11</span>．</span>“至少一次为正面”还允许 <span class="stop"><span class="math">01</span>，</span>使等可能的结果由两个增至三个．</p>
<figure><button type="button" class="drawing" aria-label="放大独立性与贝叶斯公式插图"><img width="885" height="267" style="max-width:85.5%" loading="lazy" decoding="async" src="fig/e-1.svg" data-day="fig/e-1.svg" data-night="fig/e-1-night.svg" alt="独立性与贝叶斯公式插图"></button><figcaption><b>图 15</b> 彩色边框内的各格代表符合条件的结果．黄格 <span class="math">11</span> 在三幅图中所占的比例分别为 <span class="stop"><span class="math">1/4</span>、</span><span class="math">1/2</span> 和 <span class="stop"><span class="math">1/3</span>．</span></figcaption></figure>
<p>记 <span class="math">A</span> 为第一次出现正面，<span class="math">D</span> 为第二次出现正面．中图的边框围出 <span class="stop"><span class="math">A</span>，</span>右图的边框围出 <span class="stop"><span class="math">A\cup D</span>．</span>用黄格的概率除以框内各格的概率之和，得到</p>
<div class="math display">\P(A\cap D\mid A)=\frac{1/4}{1/2}=\frac12,\qquad \P(A\cap D\mid A\cup D)=\frac{1/4}{3/4}=\frac13.</div>
<p>一般地，设事件 <span class="math">C</span> 的概率为正．在 <span class="math">C</span> 发生的条件下，事件 <span class="math">H</span> 发生的概率定义为 <span class="math">H\cap C</span> 的概率与 <span class="math">C</span> 的概率之比，即</p>
<div class="named mainformula"><span class="ename">条件概率</span><div class="math display">\P(H\mid C)=\frac{\P(H\cap C)}{\P(C)}\qquad \P(C)&gt;0.</div><span class="number">(23)</span></div>
<p>固定 <span class="stop"><span class="math">C</span>，</span><span class="math">\P(\,\cdot\mid C)</span> 是一个概率测度．分子非负，互不相交的事件与 <span class="math">C</span> 取交后仍互不相交，故原概率的可列可加性得以保留．取 <span class="math">H=\Omega</span> 时，分子等于分母．</p>
<h3>事件的独立性</h3>
<p>左图中，底行占整个正方形的一半，与右列的交集占右列的一半．这两个比例相等，表示 <span class="math">\P(A)=\P(A\mid D)</span>．两边乘以 <span class="stop"><span class="math">\P(D)</span>，</span>得到独立性的乘法定义</p>
<div class="named lineeq"><span class="ename">两个事件独立</span><div class="math display">\P(A\cap D)=\P(A)\P(D).</div><span class="number">(24)</span></div>
<p>该定义对零概率事件也适用．在右图中，底行与右列各占 <span class="stop"><span class="math">2/3</span>，</span>交集只占 <span class="stop"><span class="math">1/3</span>．</span>由于 <span class="math">1/3\ne(2/3)^2</span>，在给定 <span class="math">A\cup D</span> 的条件下，<span class="math">A</span> 与 <span class="math">D</span> 相互依赖．</p>
<div class="folio" id="page-19" data-folio="19"><a href="#page-19">第 19 页</a></div>
<p>四个等可能的样本点足以构造三个概率均为 <span class="stop"><span class="math">1/2</span>、</span>两两独立的事件．这三个事件不可能相互独立．相互独立要求它们同时发生的概率为 <span class="stop"><span class="math">(1/2)^3=1/8</span>，</span>而这里任何事件的概率都是 <span class="math">1/4</span> 的整数倍．</p>
<p>取 <span class="stop"><span class="math">K=\{00,11\}</span>，</span>表示两次结果相同．在上页左图中，<span class="math">K</span> 与底行、右列各有一格相交．将四个样本点按 <span class="math">00,01,10,11</span> 排列，以事件 <span class="math">A,D,K</span> 的示性函数为列构成矩阵 <span class="stop"><span class="math">M</span>，</span>得到</p>
<div class="math display">M=\begin{pmatrix} 0&amp;0&amp;1\\0&amp;1&amp;0\\1&amp;0&amp;0\\1&amp;1&amp;1 \end{pmatrix}, \qquad M^{\mathsf T}M=\begin{pmatrix}\textcolor{cobalt}{2}&amp;1&amp;1\\1&amp;\textcolor{cobalt}{2}&amp;1\\1&amp;1&amp;\textcolor{cobalt}{2}\end{pmatrix}.</div>
<p>两个示性向量的点积等于相应事件交集中的样本点数．因此，<span class="math">\tfrac14 M^{\mathsf T}M</span> 的对角元是各事件的概率 <span class="stop"><span class="math">1/2</span>，</span>非对角元是两两交集的概率 <span class="stop"><span class="math">1/4</span>．</span>每对事件都满足独立性的乘法公式．三个事件的交集仍包含 <span class="stop"><span class="math">11</span>，</span>概率也是 <span class="stop"><span class="math">1/4</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大独立性与贝叶斯公式插图"><img width="924" height="294" style="max-width:89.3%" loading="lazy" decoding="async" src="fig/e-2.svg" data-day="fig/e-2.svg" data-night="fig/e-2-night.svg" alt="独立性与贝叶斯公式插图"></button><figcaption><b>图 16</b> 矩阵 <span class="math">M</span> 的四行对应立方体的四个彩色顶点．向任一坐标面投影，四个点恰好落在四个不同的顶点上．右图保留前两个坐标．</figcaption></figure>
<h3>两两独立与相互独立</h3>
<p>两两独立只限制上图中各个二维投影的分布．本例中，已知前两个坐标便可确定第三个坐标的值．相互独立则要求立方体的八个顶点各有概率 <span class="stop"><span class="math">1/8</span>．</span></p>
<p>一般地，称事件族 <span class="math">(A_i)_{i\in I}</span> 相互独立，是指对每一个非空有限下标集 <span class="stop"><span class="math">J\subseteq I</span>，</span>都有</p>
<div class="named mainformula"><span class="ename">相互独立</span><div class="math display">\P\left(\bigcap_{i\in J}A_i\right)=\prod_{i\in J}\P(A_i).</div><span class="number">(25)</span></div>
<p>对于实随机变量 <span class="stop"><span class="math">U_i</span>，</span>取 <span class="math">A_i=\{U_i\in E_i\}</span>，其中 <span class="math">E_i</span> 为任意博雷尔集．若每一种选取方式都使上式成立，就称这些变量相互独立．这等价于分别从各个 <span class="math">\sigma(U_i)</span> 中任取一个事件，所得的事件相互独立．</p>
<div class="folio" id="page-20" data-folio="20"><a href="#page-20">第 20 页</a></div>
<p>盒中有三枚公平硬币和一枚正面概率为 <span class="math">3/4</span> 的偏币．从中等可能地取出一枚，连续抛掷两次．给定硬币的种类，两次抛掷相互独立．若硬币种类未知，第一次的结果就可以用来推断第二次出现正面的概率．</p>
<p>记 <span class="math">H</span> 为取到偏币，<span class="math">A</span> 为第一次出现正面．下图将选币和首次抛掷的联合分布画成十六个等面积的小格．</p>
<figure><button type="button" class="drawing" aria-label="放大独立性与贝叶斯公式插图"><img width="954" height="288" style="max-width:92.2%" loading="lazy" decoding="async" src="fig/e-3.svg" data-day="fig/e-3.svg" data-night="fig/e-3-night.svg" alt="独立性与贝叶斯公式插图"></button><figcaption><b>图 17</b> 左图中每行对应一枚硬币，每格的概率为 <span class="stop"><span class="math">1/16</span>，</span>实心圆代表正面．右图保留全部九个实心圆，其中三个来自偏币．</figcaption></figure>
<p>给定 <span class="math">H</span> 时，计算正面在第一行四格中所占的比例．给定 <span class="math">A</span> 时，计算偏币在九个实心圆中所占的比例．交换条件和待求事件，分母随之改变．</p>
<div class="math display">\text{已知偏币}\quad \P(A\mid H)=\frac{3}{4}, \qquad \text{已知正面}\quad \P(H\mid A)=\frac{3}{9}.</div>
<p>分子对应同样的三个红点．将两个条件概率分别乘以各自条件的概率，所得的联合概率都是 <span class="stop"><span class="math">3/16</span>．</span></p>
<div class="named lineeq"><span class="ename">乘法公式</span><div class="math display">\P(H)\P(A\mid H)=\P(H\cap A)=\P(A)\P(H\mid A).</div><span class="number">(26)</span></div>
<h3>全概率公式与贝叶斯公式</h3>
<p>第一次出现正面的概率为 <span class="math">\P(A)=3/16+6/16=9/16</span>．第一项来自偏币，第二项来自三枚公平币．一般地，设事件 <span class="math">H_i</span> 构成样本空间的有限或可数划分，且每个 <span class="stop"><span class="math">\P(H_i)&gt;0</span>．</span>将 <span class="math">A</span> 分成互不相交的 <span class="stop"><span class="math">H_i\cap A</span>，</span>可得</p>
<div class="named lineeq"><span class="ename">全概率公式</span><div class="math display">\P(A)=\sum_i\P(H_i)\P(A\mid H_i).</div><span class="number">(27)</span></div>
<p>当 <span class="math">\P(A)&gt;0</span> 时，将第 <span class="math">j</span> 项除以各项之和，得到</p>
<div class="named mainformula"><span class="ename">贝叶斯公式</span><div class="math display">\P(H_j\mid A)=\frac{\P(H_j)\P(A\mid H_j)}{\sum_i\P(H_i)\P(A\mid H_i)}.</div><span class="number">(28)</span></div>
<p>本例中，取到偏币的<strong>先验概率</strong>为 <span class="stop"><span class="math">1/4</span>．</span>第一次出现正面后，取到偏币的后验概率为 <span class="math">(3/16)/(9/16)=1/3</span>．</p>
<div class="folio" id="page-21" data-folio="21"><a href="#page-21">第 21 页</a></div>
<p>记 <span class="math">D</span> 为第二次出现正面．已知第一次为正面时，按两种硬币的后验概率加权，可得第二次为正面的条件概率．</p>
<div class="math display">\begin{aligned} \text{观察前}\quad \P(D)&amp;= \textcolor{rust}{\tfrac14}\cdot\tfrac34+\textcolor{cobalt}{\tfrac34}\cdot\tfrac12=\tfrac9{16},\\ \text{已知第一次为正面}\quad \P(D\mid A)&amp;= \textcolor{rust}{\tfrac13}\cdot\tfrac34+\textcolor{cobalt}{\tfrac23}\cdot\tfrac12=\tfrac7{12}. \end{aligned}</div>
<p>偏币的权重增加了 <span class="stop"><span class="math">1/12</span>，</span>其正面概率比公平币高 <span class="stop"><span class="math">1/4</span>．</span>因此，第二次出现正面的概率增加了 <span class="math">(1/12)(1/4)=1/48</span>．若每次都放回硬币再独立抽取，权重保持不变，增量为零．</p>
<h4>由联合概率求条件概率</h4>
<p>给定硬币种类，两次都出现正面的概率等于单次正面概率的平方．按两种硬币的先验概率加权，得到</p>
<div class="math display">\P(A\cap D)=\tfrac14(\tfrac34)^2+\tfrac34(\tfrac12)^2=\tfrac{21}{64}, \qquad \P(D\mid A)=\frac{21/64}{9/16}=\frac7{12}.</div>
<p>设 <span class="math">T</span> 为选中硬币的正面概率．于是 <span class="math">\P(A)=\P(D)=\E T</span>，而 <span class="math">\P(A\cap D)=\E[T^2]</span>．联合概率与边际概率乘积的差恰好是 <span class="math">T</span> 的方差．</p>
<div class="named lineeq"><span class="ename">共用同一枚硬币</span><div class="math display">\P(A\cap D)-\P(A)\P(D)=\E[T^2]-(\E T)^2=\Var(T).</div><span class="number">(29)</span></div>
<p>本例中，<span class="math">\Var(T)=21/64-81/256=3/256</span>．除以 <span class="stop"><span class="math">\P(A)=9/16</span>，</span>就得到上面算出的增量 <span class="stop"><span class="math">1/48</span>．</span></p>
<h3>独立随机变量的乘积</h3>
<p>若 <span class="math">U,V</span> 独立且可积，则 <span class="math">\E[UV]=\E[U]\E[V]</span>．先取博雷尔集 <span class="stop"><span class="math">S,R</span>，</span>令 <span class="math">I=\ind{\{U\in S\}}</span>，<span class="math">J=\ind{\{V\in R\}}</span>．乘积 <span class="math">IJ</span> 是交集的示性函数，故独立性的定义给出 <span class="math">\E[IJ]=\E[I]\E[J]</span>．</p>
<p>将 <span class="math">I,J</span> 分别换成这两类示性函数的有限线性组合，逐项展开后等式仍成立．用非负简单函数从下方逼近非负变量，由单调收敛定理得到同一结论．特别地，<span class="math">\E|UV|=\E|U|\E|V|&lt;\infty</span>．再将 <span class="math">U,V</span> 分解为正负部分，展开四项即可．</p>
<h3 class="tasks" id="tasks-e">习题<a href="#page-84">查看解答</a></h3>
<div class="question" id="task-e-1"><a href="#answer-e-1" aria-label="第 1 题解答">1</a><div>独立抛掷公平硬币两次．等概率选取一次观察，选择与结果独立．已知所选的一次为正面，求两次均为正面的概率，并与已知至少一次为正面的情形比较．</div></div>
<div class="question" id="task-e-2"><a href="#answer-e-2" aria-label="第 2 题解答">2</a><div>设 <span class="math">B_1,B_2</span> 为两次独立公平抛币的结果，<span class="stop"><span class="math">U=B_1+B_2-1</span>，</span><span class="stop"><span class="math">V=U^2</span>．</span>验证 <span class="math">\E[UV]=\E[U]\E[V]</span>，并判断 <span class="math">U,V</span> 是否独立．</div></div>
<div class="question" id="task-e-3"><a href="#answer-e-3" aria-label="第 3 题解答">3</a><div>在上述选币试验中，两次抛掷均为正面．先用两次结果一并求出选中偏币的后验概率，再用逐次更新的方法验证．</div></div>
</div><div class="turn">
<a class="prev" href="#page-14">期望与勒贝格积分</a>
<a class="next" href="#page-22">条件期望与正交投影</a>
</div></section>
<section id="chapter-22" data-title="条件期望与正交投影" class="chapter lecture" style="--day:#5A25B9;--night:#C5A8FF">
<div id="page-22" class="banner" data-folio="22" style="background-image:url(banners/f.webp)"><p>概率论篇　·　22 至 25 页</p><h2>条件期望与正交投影</h2></div>
<div class="bodytext">
<p>设 <span class="math">X</span> 为独立抛掷一枚公平硬币两次所得的正面总数．若用一个常数 <span class="math">c</span> 预测 <span class="stop"><span class="math">X</span>，</span>则在四个等可能的样本点 <span class="math">00,01,10,11</span> 上，均方误差为</p>
<div class="math display">\E[(X-c)^2]=\frac{c^2+2(1-c)^2+(2-c)^2}{4}=\frac12+(c-1)^2 .</div>
<p>因此，最佳的常数预测是 <span class="stop"><span class="math">c=1</span>，</span>最小均方误差为 <span class="stop"><span class="math">1/2</span>．</span></p>
<p>若已知第一次抛掷的结果，则在 <span class="math">B_1=0</span> 时，<span class="math">X</span> 等可能地取 <span class="stop"><span class="math">0,1</span>，</span>在 <span class="math">B_1=1</span> 时，<span class="math">X</span> 等可能地取 <span class="stop"><span class="math">1,2</span>．</span>两组的平均值分别为</p>
<div class="math display">\textcolor{cobalt}{B_1=0}\quad\frac{0+1}{2}=\frac12,\qquad \textcolor{violet}{B_1=1}\quad\frac{1+2}{2}=\frac32 .</div>
<figure><button type="button" class="drawing" aria-label="放大条件期望与正交投影插图"><img width="1044" height="366" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/f-1.svg" data-day="fig/f-1.svg" data-night="fig/f-1-night.svg" alt="条件期望与正交投影插图"></button><figcaption><b>图 18</b> 红点是实际值，空心圆是预测值．分别用两组的平均值预测，四个误差的绝对值都等于 <span class="stop"><span class="math">1/2</span>．</span>误差平方的平均值从 <span class="math">1/2</span> 减至 <span class="stop"><span class="math">1/4</span>．</span></figcaption></figure>
<p>以第一组为例，设预测值为 <span class="stop"><span class="math">1/2+t</span>．</span>这一组的均方误差为</p>
<div class="named lineeq"><span class="ename">第一组</span><div class="math display">\frac{(\frac12+t)^2+(\frac12-t)^2}2=\frac14+t^2.</div><span class="number">(30)</span></div>
<p>当且仅当 <span class="math">t=0</span> 时，均方误差取最小值 <span class="stop"><span class="math">1/4</span>．</span>第二组的两个取值各增加了 <span class="stop"><span class="math">1</span>，</span>所以最佳预测值为 <span class="stop"><span class="math">3/2</span>，</span>最小均方误差仍为 <span class="stop"><span class="math">1/4</span>．</span></p>
<h3>两个未知数的最小二乘问题</h3>
<p>记实际值向量为 <span class="math">x=(0,1,1,2)^{\mathsf T}</span>，预测向量为 <span class="math">z=(a,a,b,b)^{\mathsf T}</span>．两组各占一半，故</p>
<div class="named mainformula"><span class="ename">均方误差</span><div class="math display">\frac14\|x-z\|^2=\frac14+\frac12(a-\tfrac12)^2+\frac12(b-\tfrac32)^2 .</div><span class="number">(31)</span></div>
<p>右端两个平方项同时为零时，<span class="math">z</span> 是平面上离 <span class="math">x</span> 最近的点．从这个点到 <span class="math">x</span> 的向量与整个平面正交．</p>
<div class="folio" id="page-23" data-folio="23"><a href="#page-23">第 23 页</a></div>
<p>以第一讲中的两个示性向量 <span class="math">\ind{A^c}</span> 和 <span class="math">\ind{A}</span> 为列，组成矩阵 <span class="stop"><span class="math">R</span>．</span>仅由 <span class="math">B_1</span> 确定的预测向量恰好构成 <span class="math">R</span> 的列空间．</p>
<div class="math display">R=\begin{pmatrix}\textcolor{cobalt}{1}&amp;0\\\textcolor{cobalt}{1}&amp;0\\0&amp;\textcolor{violet}{1}\\0&amp;\textcolor{violet}{1}\end{pmatrix}, \qquad z=R\binom ab,\qquad R^{\mathsf T}R=\begin{pmatrix}2&amp;0\\0&amp;2\end{pmatrix}.</div>
<p>矩阵 <span class="math">R</span> 的两列正交，长度均为 <span class="stop"><span class="math">\sqrt2</span>，</span>故 <span class="math">R^{\mathsf T}R=2I</span>．到 <span class="math">R</span> 的列空间的正交投影矩阵为</p>
<div class="named mainformula"><span class="ename">投影矩阵</span><div class="math display">Q=R(R^{\mathsf T}R)^{-1}R^{\mathsf T}=\frac12 RR^{\mathsf T}.</div><span class="number">(32)</span></div>
<p>由于 <span class="math">R^{\mathsf T}x=(0+1,1+2)^{\mathsf T}</span>，向量 <span class="math">\tfrac12 R^{\mathsf T}x</span> 的两个分量就是两组的平均值．左乘 <span class="math">R</span> 后，每个平均值在所属组内各出现两次．</p>
<figure><button type="button" class="drawing" aria-label="放大条件期望与正交投影插图"><img width="948" height="330" style="max-width:91.6%" loading="lazy" decoding="async" src="fig/f-2.svg" data-day="fig/f-2.svg" data-night="fig/f-2-night.svg" alt="条件期望与正交投影插图"></button><figcaption><b>图 19</b> 矩阵左上和右下的两个方块分别计算两组的平均数．每组内的两个残差之和为零，这就给出了两个正规方程．</figcaption></figure>
<p>记 <span class="stop"><span class="math">e=x-Qx</span>．</span>投影矩阵满足 <span class="stop"><span class="math">Q^2=Q</span>，</span>因为把两个已经相同的数再平均一次，结果不变．残差则满足 <span class="stop"><span class="math">Qe=0</span>．</span></p>
<div class="named lineeq"><span class="ename">正规方程</span><div class="math display">R^{\mathsf T}e=\binom{e_1+e_2}{e_3+e_4}=\binom00.</div><span class="number">(33)</span></div>
<p>若各样本点的概率不全相等，就需要按概率加权．例如，每次抛出正面的概率为 <span class="math">3/4</span> 时，第一组内 <span class="math">0</span> 和 <span class="math">1</span> 的权重就是 <span class="math">1/4</span> 和 <span class="stop"><span class="math">3/4</span>．</span>最佳预测由 <span class="math">1/2</span> 改为 <span class="stop"><span class="math">3/4</span>．</span>组内残差的<strong>加权和</strong>等于零．记各样本点的概率为 <span class="stop"><span class="math">p_i</span>，</span>令 <span class="math">D=\operatorname{diag}(p_1,p_2,p_3,p_4)</span>．此时正规方程为</p>
<div class="math display">R^{\mathsf T}De=\binom{p_1e_1+p_2e_2}{p_3e_3+p_4e_4}=\binom00 .</div>
<div class="folio" id="page-24" data-folio="24"><a href="#page-24">第 24 页</a></div>
<p>设 <span class="math">X</span> 可积，<span class="math">\G\subseteq\F</span> 是观察所给出的子 <span class="math">\sigma</span> 代数．在两次抛掷公平硬币的例子中，<span class="math">\G=\sigma(B_1)</span>．最佳预测 <span class="math">Y</span> 在 <span class="math">A_0=\{B_1=0\}</span> 上取 <span class="stop"><span class="math">1/2</span>，</span>在 <span class="math">A_1=\{B_1=1\}</span> 上取 <span class="stop"><span class="math">3/2</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大条件期望与正交投影插图"><img width="948" height="327" style="max-width:91.6%" loading="lazy" decoding="async" src="fig/f-3.svg" data-day="fig/f-3.svg" data-night="fig/f-3-night.svg" alt="条件期望与正交投影插图"></button><figcaption><b>图 20</b> 四个样本点的概率各为 <span class="stop"><span class="math">1/4</span>．</span>左半部积分为 <span class="stop"><span class="math">(0+1)/4</span>，</span>右半部为 <span class="stop"><span class="math">(1+2)/4</span>．</span>把每一半的高度调成常数，两部分的面积各自保持不变．</figcaption></figure>
<div class="key">条件期望 <span class="math">Y=\E[X\mid\G]</span> 是可积的、<span class="math">\G</span> 可测的随机变量，且对于每个 <span class="stop"><span class="math">A\in\G</span>，</span>都有 <span class="math">\int_A Y\,d\P=\int_A X\,d\P</span>．</div>
<p>由有限划分生成 <span class="math">\G</span> 时，可测性要求 <span class="math">Y</span> 在每组取常值 <span class="stop"><span class="math">y_A</span>．</span>定义给出 <span class="math">y_A\P(A)=\E[X\ind{A}]</span>．当 <span class="math">\P(A)&gt;0</span> 时，将等式两边同除以 <span class="stop"><span class="math">\P(A)</span>，</span>得到</p>
<div class="math display">y_A=\frac{\E[X\ind{A}]}{\P(A)}.</div>
<p>对图中的两组，<span class="math">y_{A_0}=(1/4)/(1/2)=1/2</span>，<span class="math">y_{A_1}=(3/4)/(1/2)=3/2</span>．取 <span class="stop"><span class="math">X=\ind{D}</span>，</span>同一个等式给出条件概率 <span class="math">\P(D\mid\G)=\E[\ind{D}\mid\G]</span>．</p>
<h4>存在性与唯一性</h4>
<p>当 <span class="math">X\ge0</span> 时，令 <span class="math">\nu(A)=\int_A X\,d\P</span>，<span class="stop"><span class="math">A\in\G</span>．</span>这是有限测度，且 <span class="math">\P(A)=0</span> 时 <span class="stop"><span class="math">\nu(A)=0</span>．</span>由拉东与尼科迪姆定理，<span class="math">\nu</span> 相对于限制在 <span class="math">\G</span> 上的 <span class="math">\P</span> 有密度 <span class="stop"><span class="math">Y</span>．</span>对一般可积的 <span class="stop"><span class="math">X</span>，</span>取 <span class="math">X^+</span> 和 <span class="math">X^-</span> 的条件期望之差即可．</p>
<p>若 <span class="math">Y,Y'</span> 都满足定义，取 <span class="math">A=\{Y&gt;Y'\}\in\G</span>．在 <span class="math">A</span> 上，<span class="math">Y-Y'</span> 严格为正且积分为零，故 <span class="stop"><span class="math">\P(A)=0</span>．</span>交换二者便知 <span class="math">Y=Y'</span> 几乎处处成立．</p>
<h4>塔式性质</h4>
<p>设 <span class="math">\mathcal H\subseteq\G</span>．对 <span class="math">A\in\mathcal H</span>，也有 <span class="stop"><span class="math">A\in\G</span>，</span>故</p>
<div class="math display">\int_A\E[Y\mid\mathcal H]\,d\P=\int_A Y\,d\P=\int_A X\,d\P .</div>
<p>由唯一性可得</p>
<div class="named lineeq"><span class="ename">逐次取平均</span><div class="math display">\E[\E[X\mid\G]\mid\mathcal H]=\E[X\mid\mathcal H]\quad\text{几乎处处成立．}</div><span class="number">(34)</span></div>
<p>取 <span class="math">\mathcal H=\{\varnothing,\Omega\}</span>，即得 <span class="stop"><span class="math">\E Y=\E X</span>．</span></p>
<div class="folio" id="page-25" data-folio="25"><a href="#page-25">第 25 页</a></div>
<p>设 <span class="math">\E[X^2]&lt;\infty</span>．把几乎处处相等的随机变量视为同一个元素．在平方可积随机变量组成的空间 <span class="math">L^2</span> 中，内积是 <span class="math">\langle U,V\rangle=\E[UV]</span>，长度平方是 <span class="math">\|U\|_2^2=\E[U^2]</span>．其中 <span class="math">\G</span> 可测的元素组成子空间 <span class="stop"><span class="math">L^2(\G)</span>．</span></p>
<h3>从积分相等到正交</h3>
<p>令 <span class="math">Y=\E[X\mid\G]</span>．定义给出 <span class="math">\E[(X-Y)\ind{A}]=0</span>，其中 <span class="stop"><span class="math">A\in\G</span>．</span>取线性组合，示性函数就能换成任意 <span class="math">\G</span> 可测的简单函数．有界可测函数又能用简单函数一致逼近．由于 <span class="math">X-Y</span> 可积，等式对有界的 <span class="math">\G</span> 可测函数也成立．</p>
<p>先用这个等式证明 <span class="math">Y</span> 平方可积．取 <span class="math">T_n=Y\ind{\{|Y|\le n\}}</span>，由柯西不等式，</p>
<div class="math display">\|T_n\|_2^2=\E[YT_n]=\E[XT_n]\le\|X\|_2\,\|T_n\|_2 .</div>
<p>因此 <span class="math">\|T_n\|_2\le\|X\|_2</span>．对 <span class="math">T_n^2</span> 用单调收敛定理，得到 <span class="stop"><span class="math">Y\in L^2(\G)</span>．</span>再把任意 <span class="math">Z\in L^2(\G)</span> 同样截断．因 <span class="math">\E|(X-Y)Z|&lt;\infty</span>，由支配收敛定理得到 <span class="math">\langle X-Y,Z\rangle=0</span>．于是残差与整个子空间正交．</p>
<figure><button type="button" class="drawing" aria-label="放大条件期望与正交投影插图"><img width="984" height="270" style="max-width:95.1%" loading="lazy" decoding="async" src="fig/f-4.svg" data-day="fig/f-4.svg" data-night="fig/f-4-night.svg" alt="条件期望与正交投影插图"></button><figcaption><b>图 21</b> 条件期望 <span class="math">Y</span> 是 <span class="math">X</span> 在 <span class="math">L^2(\G)</span> 上的正交投影．令 <span class="stop"><span class="math">Z=Y</span>，</span>蓝色直角边的长度为零，均方误差达到最小值．</figcaption></figure>
<p>取 <span class="stop"><span class="math">Z=1</span>，</span>两次抛币的误差分解恰好是 <span class="stop"><span class="math">1/2=1/4+1/4</span>．</span>红色一项来自尚未观察的第二次抛币，蓝色一项来自忽略了第一次的结果．</p>
<h3 class="tasks" id="tasks-f">习题<a href="#page-85">查看解答</a></h3>
<div class="question" id="task-f-1"><a href="#answer-f-1" aria-label="第 1 题解答">1</a><div>将正面概率改为 <span class="stop"><span class="math">p</span>，</span>独立抛掷两次．求给定第一次结果时，正面总数的最佳均方预测和最小均方误差．</div></div>
<div class="question" id="task-f-2"><a href="#answer-f-2" aria-label="第 2 题解答">2</a><div>两次独立公平抛币中，取 <span class="math">\G=\sigma(B_1)</span>，<span class="math">\mathcal H=\sigma(B_2)</span>．比较 <span class="math">\E[\E[B_2\mid\G]\mid\mathcal H]</span> 和 <span class="math">\E[B_2\mid\mathcal H]</span>，指出塔式性质所需的条件．</div></div>
<div class="question" id="task-f-3"><a href="#answer-f-3" aria-label="第 3 题解答">3</a><div>在单位正方形内均匀取点 <span class="stop"><span class="math">(U,V)</span>．</span>求 <span class="math">\P(V\le U\mid\sigma(U))</span> 及 <span class="stop"><span class="math">\P(V\le U)</span>．</span></div></div>
<div class="try"><a href="../../labs/probability/">概率实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-18">独立性与贝叶斯公式</a>
<a class="next" href="#page-26">随机变量的收敛方式</a>
</div></section>
<section id="chapter-26" data-title="随机变量的收敛方式" class="chapter lecture" style="--day:#2244BF;--night:#99B7FF">
<div id="page-26" class="banner" data-folio="26" style="background-image:url(banners/g.webp)"><p>概率论篇　·　26 至 29 页</p><h2>随机变量的收敛方式</h2></div>
<div class="bodytext">
<p>设 <span class="math">X_n</span> 和 <span class="math">Y_n</span> 都只取 <span class="math">0</span> 和 <span class="stop"><span class="math">1</span>．</span>即使对每个 <span class="stop"><span class="math">n</span>，</span><span class="math">X_n</span> 和 <span class="math">Y_n</span> 都有相同的分布，两列随机变量在同一样本点上的收敛性仍可能不同．</p>
<div class="math display">\begin{array}{rccccccccc} n&amp;1&amp;2&amp;3&amp;4&amp;5&amp;6&amp;7&amp;8&amp;\cdots\\[2pt] \P(X_n=1)&amp;1&amp;1/2&amp;1/2&amp;1/4&amp;1/4&amp;1/4&amp;1/4&amp;1/8&amp;\cdots\\ \P(Y_n=1)&amp;1&amp;1/2&amp;1/2&amp;1/4&amp;1/4&amp;1/4&amp;1/4&amp;1/8&amp;\cdots \end{array}</div>
<p>两列中取 <span class="math">1</span> 的概率都趋于零．改变各项取 <span class="math">1</span> 的区间的位置，就能改变同一个样本点上 <span class="math">1</span> 出现的次数．</p>
<p>在 <span class="math">[0,1)</span> 上均匀地取一点 <span class="stop"><span class="math">\omega</span>，</span>用同一点确定两列的所有取值．图中每行表示一个示性函数，有色区间内函数值为 <span class="stop"><span class="math">1</span>，</span>其余为 <span class="stop"><span class="math">0</span>．</span>各区间均左闭右开．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量的收敛方式插图"><img width="1041" height="537" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/g-1.svg" data-day="fig/g-1.svg" data-night="fig/g-1-night.svg" alt="随机变量的收敛方式插图"></button><figcaption><b>图 22</b> 两图对应行的有色区间等长．沿 <span class="math">\omega=1/3</span> 的竖线，左图中 <span class="math">X_1,X_2,X_5,X_{10}</span> 都取 <span class="stop"><span class="math">1</span>，</span>右图中只有 <span class="math">Y_1,Y_2</span> 取 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<p>左图每组区间恰好覆盖 <span class="math">[0,1)</span> 一次．例如，在八等分的一组里，<span class="math">1/3</span> 属于第三段 <span class="stop"><span class="math">[2/8,3/8)</span>，</span>对应第 <span class="math">10</span> 行．对任意 <span class="stop"><span class="math">\omega</span>，</span>每组都恰有一项为 <span class="stop"><span class="math">1</span>，</span>其余各项为 <span class="stop"><span class="math">0</span>．</span>因此 <span class="math">X_n(\omega)</span> 中有无穷多个 <span class="math">1</span> 和无穷多个 <span class="stop"><span class="math">0</span>，</span>极限处处不存在．</p>
<p>右图中所有区间的左端点都是零，右端点逐渐趋于零．固定 <span class="stop"><span class="math">\omega&gt;0</span>，</span>一旦区间长度小于 <span class="stop"><span class="math">\omega</span>，</span>以后每一项都取 <span class="stop"><span class="math">0</span>．</span>唯一的例外是 <span class="stop"><span class="math">\omega=0</span>，</span>此时各项恒为 <span class="stop"><span class="math">1</span>．</span>由于这个点的概率为零，称 <span class="math">Y_n</span> <strong>几乎处处收敛</strong>到零，也称几乎必然收敛到零．</p>
<div class="folio" id="page-27" data-folio="27"><a href="#page-27">第 27 页</a></div>
<p>逐行计算取 <span class="math">1</span> 的概率，所得结果只与区间长度有关．从第 <span class="math">0</span> 组开始，各组依次有 <span class="math">1,2,4,8,\ldots</span> 个区间．</p>
<div class="named lineeq"><span class="ename">第 <span class="math">k</span> 组</span><div class="math display">\P(X_n=1)=\P(Y_n=1)=2^{-k},\quad 2^k\le n&lt;2^{k+1}.</div><span class="number">(35)</span></div>
<p>随着 <span class="math">n</span> 增大，<span class="math">k</span> 也趋于无穷．因此 <span class="math">X_n</span> 和 <span class="math">Y_n</span> 都<strong>依概率收敛</strong>到零．</p>
<h3>依概率收敛与几乎处处收敛</h3>
<p>设实随机变量 <span class="math">X_n</span> 和 <span class="math">X</span> 定义在同一概率空间上，记 <span class="stop"><span class="math">D_n=|X_n-X|</span>．</span>两种收敛方式的区别在于取极限与计算概率的次序．</p>
<div class="named mainformula"><span class="ename">依概率收敛</span><div class="math display">\text{每个 }\varepsilon&gt;0\text{ 都有 }\lim_n\P(D_n&gt;\varepsilon)=0.</div><span class="number">(36)</span></div>
<div class="named mainformula"><span class="ename">几乎处处收敛</span><div class="math display">\P\bigl(\{\omega\mid\lim_n D_n(\omega)=0\}\bigr)=1.</div><span class="number">(37)</span></div>
<p>第一式考察第 <span class="math">n</span> 项的误差，第二式考察整列误差的极限．对于给定的 <span class="math">\varepsilon&gt;0</span>，相应地考察两个事件</p>
<div class="math display">A_N=\{D_N&gt;\varepsilon\},\qquad H_N=A_N\cup A_{N+1}\cup A_{N+2}\cup\cdots.</div>
<p><span class="math">A_N</span> 表示第 <span class="math">N</span> 项误差超过 <span class="stop"><span class="math">\varepsilon</span>，</span><span class="math">H_N</span> 表示从第 <span class="math">N</span> 项起至少有一项误差超过 <span class="stop"><span class="math">\varepsilon</span>．</span>在前例中取 <span class="stop"><span class="math">X=0</span>，</span><span class="math">\varepsilon=1/2</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量的收敛方式插图"><img width="1020" height="159" style="max-width:98.6%" loading="lazy" decoding="async" src="fig/g-2.svg" data-day="fig/g-2.svg" data-night="fig/g-2-night.svg" alt="随机变量的收敛方式插图"></button><figcaption><b>图 23</b> 左图第 <span class="math">4</span> 至 <span class="math">7</span> 行的区间合起来是 <span class="stop"><span class="math">[0,1)</span>．</span>右图第 <span class="math">4</span> 行的区间已包含此后所有区间．两者的 <span class="math">\P(H_4)</span> 分别为 <span class="math">1</span> 和 <span class="stop"><span class="math">1/4</span>．</span></figcaption></figure>
<h4>几乎处处收敛推出依概率收敛</h4>
<p>若 <span class="math">D_n</span> 几乎处处趋于零，误差无穷多次超过 <span class="math">\varepsilon</span> 的概率为零．这个事件是所有 <span class="math">H_N</span> 的交．由 <span class="math">H_{N+1}\subseteq H_N</span> 及概率的上连续性，</p>
<div class="math display">\lim_N\P(H_N)=\P\Bigl(\bigcap_{N=1}^\infty H_N\Bigr)=0.</div>
<p>由于 <span class="math">A_N\subseteq H_N</span>，故 <span class="math">\lim_N\P(A_N)=0</span>，即 <span class="math">X_n</span> 依概率收敛到 <span class="stop"><span class="math">X</span>．</span></p>
<p>还可用 <span class="math">H_N</span> 的概率刻画几乎处处收敛．若对每个 <span class="math">\varepsilon=1/m</span> 都有 <span class="math">\lim_N\P(H_N)=0</span>，则对每个 <span class="stop"><span class="math">m</span>，</span>误差无穷多次超过 <span class="math">1/m</span> 的事件概率为零．这些事件的可列并正是 <span class="math">D_n</span> 不趋于零的事件，故它可测且概率为零．</p>
<div class="folio" id="page-28" data-folio="28"><a href="#page-28">第 28 页</a></div>
<h3>均方收敛</h3>
<p>在移动区间的例子中，<span class="math">X_n</span> 为示性函数，故 <span class="stop"><span class="math">X_n^2=X_n</span>．</span>于是</p>
<div class="math display">\E[X_5^2]=1/4,\qquad \E[X_{10}^2]=1/8,\qquad \E[X_n^2]=\P(X_n=1).</div>
<p>同样的等式对 <span class="math">Y_n</span> 也成立．因此两列在 <span class="math">L^2</span> 中到零的距离都趋于零．一般地，设 <span class="math">X_n</span> 和 <span class="math">X</span> 的二阶矩有限．</p>
<div class="named mainformula"><span class="ename">均方收敛</span><div class="math display">\lim_n\|X_n-X\|_2^2=\lim_n\E[(X_n-X)^2]=0.</div><span class="number">(38)</span></div>
<p>均方误差给出了大偏差概率的上界．例如，若 <span class="math">\E[D_n^2]=0.0001</span>，则在 <span class="math">D_n&gt;0.1</span> 的集合上，平方误差至少为 <span class="stop"><span class="math">0.01</span>，</span>故该集合的概率至多为 <span class="math">0.0001/0.01=0.01</span>．</p>
<div class="named lineeq"><span class="ename">误差估计</span><div class="math display">\varepsilon^2\ind{\{D_n&gt;\varepsilon\}}\le D_n^2,\qquad \P(D_n&gt;\varepsilon)\le\frac{\E[D_n^2]}{\varepsilon^2}.</div><span class="number">(39)</span></div>
<p>第一个不等式逐点成立，取期望再除以 <span class="math">\varepsilon^2</span> 即得第二个．固定 <span class="math">\varepsilon&gt;0</span>，均方收敛就推出依概率收敛．移动区间的例子说明，均方收敛不能保证几乎处处收敛．</p>
<h3>依分布收敛</h3>
<p>抛一次公平硬币．按反面、正面的次序，以两个分量表示随机变量的取值．对每个 <span class="stop"><span class="math">n</span>，</span>令</p>
<div class="math display">X=\begin{bmatrix}0\\1\end{bmatrix},\qquad X_n=\begin{bmatrix}1\\0\end{bmatrix},\qquad X_n-X=\begin{bmatrix}1\\-1\end{bmatrix}.</div>
<p>两个分量的差的绝对值都为 <span class="stop"><span class="math">1</span>，</span>所以 <span class="math">\P(|X_n-X|&gt;1/2)=1</span>．交换两个等概率样本点上的取值，分布保持不变．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量的收敛方式插图"><img width="969" height="111" style="max-width:93.6%" loading="lazy" decoding="async" src="fig/g-3.svg" data-day="fig/g-3.svg" data-night="fig/g-3-night.svg" alt="随机变量的收敛方式插图"></button><figcaption><b>图 24</b> 蓝色表示取 <span class="stop"><span class="math">0</span>，</span>红色表示取 <span class="stop"><span class="math">1</span>．</span>两幅图中两种颜色都各占一半．</figcaption></figure>
<p>记 <span class="math">F_n(t)=\P(X_n\le t)</span>，<span class="math">F(t)=\P(X\le t)</span>．</p>
<div class="named mainformula"><span class="ename">依分布收敛</span><div class="math display">\lim_nF_n(t)=F(t)\quad\text{在 }F\text{ 的每个连续点 }t\text{ 成立．}</div><span class="number">(40)</span></div>
<p>本例中 <span class="stop"><span class="math">F_n=F</span>，</span>故 <span class="math">X_n</span> 依分布收敛到 <span class="stop"><span class="math">X</span>．</span>定义只涉及各自的分布函数，所以两者可以定义在不同的概率空间上．</p>
<div class="folio" id="page-29" data-folio="29"><a href="#page-29">第 29 页</a></div>
<p>在极限分布函数的跳跃点，函数值未必收敛．例如，令 <span class="math">X_n</span> 恒等于 <span class="stop"><span class="math">1/n</span>，</span><span class="math">X</span> 恒等于零．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量的收敛方式插图"><img width="1020" height="285" style="max-width:98.6%" loading="lazy" decoding="async" src="fig/g-4.svg" data-day="fig/g-4.svg" data-night="fig/g-4-night.svg" alt="随机变量的收敛方式插图"></button><figcaption><b>图 25</b> 黄色圆点表示 <span class="math">t=0</span> 处的函数值．<span class="math">F_n</span> 的跳跃点 <span class="math">1/n</span> 从右侧趋于零，每个 <span class="math">F_n(0)</span> 都是零，而 <span class="stop"><span class="math">F(0)=1</span>．</span></figcaption></figure>
<p>若 <span class="stop"><span class="math">t&gt;0</span>，</span>则当 <span class="math">n&gt;1/t</span> 时，<span class="math">F_n(t)=F(t)=1</span>．若 <span class="stop"><span class="math">t&lt;0</span>，</span>则 <span class="math">F_n(t)=F(t)=0</span> 对所有 <span class="math">n</span> 成立．因此 <span class="math">F_n</span> 在 <span class="math">F</span> 的每个连续点都收敛到 <span class="stop"><span class="math">F</span>，</span>唯一的例外恰好是跳跃点 <span class="stop"><span class="math">0</span>．</span></p>
<h4>依概率收敛推出依分布收敛</h4>
<p>设 <span class="math">X_n</span> 依概率收敛到 <span class="stop"><span class="math">X</span>．</span>先估计 <span class="stop"><span class="math">F_n(5)</span>．</span>在 <span class="math">|X_n-X|\le 0.1</span> 的范围内，若 <span class="stop"><span class="math">X\le 4.9</span>，</span>则 <span class="stop"><span class="math">X_n\le 5</span>．</span>同样，若 <span class="stop"><span class="math">X_n\le 5</span>，</span>则 <span class="stop"><span class="math">X\le 5.1</span>．</span>计入误差超过 <span class="math">0.1</span> 的概率 <span class="stop"><span class="math">q_n</span>，</span>得到</p>
<div class="math display">F(4.9)-q_n\le F_n(5)\le F(5.1)+q_n.</div>
<p>一般地，取 <span class="math">t\in\R</span> 和 <span class="stop"><span class="math">\delta&gt;0</span>，</span>记 <span class="math">q_n=\P(|X_n-X|&gt;\delta)</span>．同理有</p>
<div class="math display">F(t-\delta)-q_n\le F_n(t)\le F(t+\delta)+q_n.</div>
<p>固定 <span class="stop"><span class="math">\delta</span>，</span>由依概率收敛知 <span class="math">q_n</span> 趋于零．再令 <span class="math">\delta</span> 从正侧趋于零．在 <span class="math">F</span> 的连续点 <span class="stop"><span class="math">t</span>，</span>上下界趋于同一个数 <span class="stop"><span class="math">F(t)</span>．</span>在上图的跳跃点 <span class="stop"><span class="math">0</span>，</span>下界趋于 <span class="stop"><span class="math">0</span>，</span>上界趋于 <span class="stop"><span class="math">1</span>，</span>这个估计不足以确定极限．</p>
<h3 class="tasks" id="tasks-g">习题<a href="#page-86">查看解答</a></h3>
<div class="question" id="task-g-1"><a href="#answer-g-1" aria-label="第 1 题解答">1</a><div>在移动区间的例子中，只保留每组的第一项．写出 <span class="math">X_{2^k}(\omega)</span>，求极限为零的点集，并判断这个子序列的几乎处处收敛性．</div></div>
<div class="question" id="task-g-2"><a href="#answer-g-2" aria-label="第 2 题解答">2</a><div>在 <span class="math">[0,1)</span> 上取均匀概率，令 <span class="math">Z_n=n^\alpha\ind{[0,1/n)}</span>．分别求使 <span class="math">Z_n</span> 几乎处处收敛到零、均方收敛到零的实数 <span class="math">\alpha</span> 的取值范围．</div></div>
<div class="question" id="task-g-3"><a href="#answer-g-3" aria-label="第 3 题解答">3</a><div>设 <span class="math">X_n</span> 依分布收敛到常数 <span class="stop"><span class="math">c</span>．</span>利用 <span class="math">c</span> 两侧的连续点，证明 <span class="math">X_n</span> 依概率收敛到 <span class="stop"><span class="math">c</span>．</span></div></div>
</div><div class="turn">
<a class="prev" href="#page-22">条件期望与正交投影</a>
<a class="next" href="#page-30">大数定律</a>
</div></section>
<section id="chapter-30" data-title="大数定律" class="chapter lecture" style="--day:#006B6B;--night:#60DBBD">
<div id="page-30" class="banner" data-folio="30" style="background-image:url(banners/h.webp)"><p>概率论篇　·　30 至 33 页</p><h2>大数定律</h2></div>
<div class="bodytext">
<p>独立重复抛掷一枚公平硬币．设前 <span class="math">100</span> 次出现 <span class="math">55</span> 次正面，前 <span class="math">400</span> 次共出现 <span class="math">210</span> 次正面．正面总数与正面频率相对于各自期望的偏差为</p>
<div class="math display">\begin{array}{rcc} \text{总数的偏差}&amp;55-50=\textcolor{rust}{5}&amp;210-200=\textcolor{rust}{10}\\[3pt] \text{频率的偏差}&amp;\dfrac{55}{100}-\dfrac12=\textcolor{teal}{0.05}&amp; \dfrac{210}{400}-\dfrac12=\textcolor{teal}{0.025} \end{array}</div>
<p>总数的偏差加倍，频率的偏差减半．在这组数据中，四个偏差都恰好等于各自的一个标准差．</p>
<p>设每次出现正面的概率为 <span class="stop"><span class="math">p</span>，</span>第 <span class="math">i</span> 次正面的示性变量为 <span class="stop"><span class="math">B_i</span>．</span>由 <span class="math">\E[B_i]=p</span> 和 <span class="math">B_i^2=B_i</span> 得 <span class="math">\Var(B_i)=p-p^2</span>．正面总数 <span class="math">S_n</span> 与期望的差是 <span class="math">n</span> 个中心化变量的和，</p>
<div class="math display">S_n-np=(B_1-p)+(B_2-p)+\cdots+(B_n-p).</div>
<p>当 <span class="math">i\ne j</span> 时，由独立性有 <span class="math">\E[(B_i-p)(B_j-p)]=0</span>．换言之，右端各项在 <span class="math">L^2</span> 中两两正交．由勾股定理，和的方差等于各项方差之和，故</p>
<div class="named lineeq"><span class="ename">总数</span><div class="math display">\E[S_n]=np,\qquad \Var(S_n)=np(1-p).</div><span class="number">(41)</span></div>
<p>正面频率为 <span class="stop"><span class="math">M_n=S_n/n</span>．</span>总数除以 <span class="stop"><span class="math">n</span>，</span>相应的方差要除以 <span class="stop"><span class="math">n^2</span>．</span></p>
<div class="named mainformula"><span class="ename">频率</span><div class="math display">\E[M_n]=p,\qquad \Var(M_n)=\frac{p(1-p)}{n}.</div><span class="number">(42)</span></div>
<p>标准差是方差的非负平方根．取 <span class="stop"><span class="math">p=1/2</span>，</span><span class="stop"><span class="math">n=400</span>，</span>总数的标准差为 <span class="math">\sqrt{400/4}=10</span>，频率的标准差为 <span class="stop"><span class="math">10/400=0.025</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大大数定律插图"><img width="1002" height="204" style="max-width:96.8%" loading="lazy" decoding="async" src="fig/h-1.svg" data-day="fig/h-1.svg" data-night="fig/h-1-night.svg" alt="大数定律插图"></button><figcaption><b>图 26</b> 公平抛币时，总数的标准差为 <span class="stop"><span class="math">\sqrt n/2</span>，</span>频率的标准差为 <span class="stop"><span class="math">1/(2\sqrt n)</span>．</span>当 <span class="math">n</span> 增至四倍，前者加倍，后者减半．</figcaption></figure>
<p>标准差衡量的是分布的离散程度．在一组具体的 <span class="math">400</span> 次抛币中，正面也可能恰好出现 <span class="math">200</span> 次，此时两个偏差都为零．</p>
<div class="folio" id="page-31" data-folio="31"><a href="#page-31">第 31 页</a></div>
<p>独立抛一枚公平硬币 <span class="math">4</span> 次．频率与 <span class="math">1/2</span> 相差至少 <span class="math">1/4</span> 的概率可以直接从 <span class="math">16</span> 种等可能的结果中算出．</p>
<figure><button type="button" class="drawing" aria-label="放大大数定律插图"><img width="906" height="285" style="max-width:87.5%" loading="lazy" decoding="async" src="fig/h-2.svg" data-day="fig/h-2.svg" data-night="fig/h-2-night.svg" alt="大数定律插图"></button><figcaption><b>图 27</b> 每格代表一种结果．恰有一个或三个正面时，频率与 <span class="math">1/2</span> 相差恰好 <span class="stop"><span class="math">1/4</span>，</span>这两列也计入红色区域．</figcaption></figure>
<p>图中红色的四列共有 <span class="math">10</span> 格，所求概率为 <span class="stop"><span class="math">10/16</span>．</span>也可用补事件计算，得 <span class="math">1-\binom42/16=10/16</span>．利用频率的方差可估计这一概率的上界．</p>
<h3>切比雪夫不等式</h3>
<p>设随机变量 <span class="math">Y</span> 的均值为 <span class="stop"><span class="math">\mu</span>，</span>方差有限．对于任意 <span class="math">\varepsilon&gt;0</span>，在 <span class="math">|Y-\mu|\ge\varepsilon</span> 的集合上，平方偏差至少为 <span class="math">\varepsilon^2</span>，在其余样本点上非负．因此</p>
<div class="math display">\Var(Y)=\E[(Y-\mu)^2]\ge \varepsilon^2\,\P(|Y-\mu|\ge\varepsilon).</div>
<p>两边除以 <span class="math">\varepsilon^2</span> 即得切比雪夫不等式．取 <span class="stop"><span class="math">Y=M_n</span>，</span>得到</p>
<div class="named mainformula"><span class="ename">频率的偏差</span><div class="math display">\P(|M_n-p|\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2},\qquad\varepsilon&gt;0.</div><span class="number">(43)</span></div>
<p>取 <span class="math">p=1/2</span> 和 <span class="math">\varepsilon=1/4</span>，上界为 <span class="stop"><span class="math">4/n</span>．</span>当 <span class="math">n=4</span> 时，上界是 <span class="stop"><span class="math">1</span>，</span>高于精确值 <span class="stop"><span class="math">10/16</span>．</span>当 <span class="math">n=400</span> 时，上界降至 <span class="stop"><span class="math">1/100</span>．</span>若要求更高的精度，取 <span class="math">\varepsilon=0.1</span>，则 <span class="math">400</span> 次试验给出的上界为 <span class="stop"><span class="math">1/16</span>．</span></p>
<p>对任意固定的 <span class="math">\varepsilon&gt;0</span>，上界随 <span class="math">n</span> 增大而趋于零．这就证明了伯努利试验的<strong>弱大数定律</strong>，即 <span class="math">M_n</span> 依概率收敛到 <span class="stop"><span class="math">p</span>．</span></p>
<h4>有限方差情形</h4>
<p>设 <span class="math">Y_i</span> 独立同分布，均值为 <span class="stop"><span class="math">\mu</span>，</span>方差为 <span class="math">\sigma^2&lt;\infty</span>．记样本均值为 <span class="math">\overline Y_n</span>．由中心化变量的正交性及切比雪夫不等式，</p>
<div class="math display">\Var(\overline Y_n)=\frac{\sigma^2}{n},\qquad \P(|\overline Y_n-\mu|\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}.</div>
<p>因此 <span class="math">\overline Y_n</span> 依概率收敛到 <span class="stop"><span class="math">\mu</span>．</span>在这个证明中，独立性只用于保证各个 <span class="math">Y_i-\mu</span> 两两正交．</p>
<div class="folio" id="page-32" data-folio="32"><a href="#page-32">第 32 页</a></div>
<h3>强大数定律</h3>
<p>弱大数定律控制给定时刻的偏差．强大数定律还要控制从某个时刻起的所有偏差．例如，记 <span class="math">A_n=\{|M_n-1/2|\ge1/4\}</span>，则 <span class="math">\P(A_{400})\le1/100</span>．从第 <span class="math">400</span> 次起至少出现一次同样大的偏差，所对应的事件为 <span class="math">H_{400}=\bigcup_{n\ge400}A_n</span>．</p>
<p>若直接把各项的概率上界相加，得到</p>
<div class="math display">\P(A_{400}\cup A_{401}\cup\cdots) \le\frac4{400}+\frac4{401}+\frac4{402}+\cdots=\infty.</div>
<p>调和级数发散，逐项相加得不到有效的上界．取子序列 <span class="stop"><span class="math">n=k^2</span>，</span>概率上界为 <span class="stop"><span class="math">4/k^2</span>，</span>其和有限．先在这些时刻证明收敛，再估计相邻两个时刻之间的偏差．</p>
<figure><button type="button" class="drawing" aria-label="放大大数定律插图"><img width="933" height="303" style="max-width:90.1%" loading="lazy" decoding="async" src="fig/h-3.svg" data-day="fig/h-3.svg" data-night="fig/h-3-night.svg" alt="大数定律插图"></button><figcaption><b>图 28</b> 第 <span class="math">n</span> 根柱的高度为 <span class="stop"><span class="math">1/n</span>．</span>相邻两根蓝柱的间隔依次为 <span class="math">3,5,7,9,\ldots</span>，蓝柱的高度之和有限．</figcaption></figure>
<h4>博雷尔和坎泰利的第一引理</h4>
<p>对任意一列事件 <span class="stop"><span class="math">A_n</span>，</span>若 <span class="math">\sum_n\P(A_n)&lt;\infty</span>，则几乎必然只有有限多个事件发生．事实上，对任意 <span class="math">N</span> 都有</p>
<div class="math display">\P\Bigl(\bigcap_{j=1}^{\infty}\bigcup_{n\ge j} A_n\Bigr) \le \P\Bigl(\bigcup_{n\ge N}A_n\Bigr)\le\sum_{n\ge N}\P(A_n).</div>
<p>左边是无穷多个事件发生的概率，右边是收敛级数的余项．令 <span class="math">N</span> 趋于无穷，余项趋于零．证明中无需假设各事件独立．</p>
<p>对一般的正面概率 <span class="math">p</span> 和任意 <span class="math">\varepsilon&gt;0</span>，由切比雪夫不等式有</p>
<div class="math display">\sum_{k\ge1}\P(|M_{k^2}-p|\ge\varepsilon) \le\frac{p(1-p)}{\varepsilon^2}\sum_{k\ge1}\frac1{k^2}&lt;\infty.</div>
<p>由引理，几乎必然只有有限多个 <span class="math">k</span> 满足 <span class="math">|M_{k^2}-p|\ge\varepsilon</span>．依次取 <span class="math">\varepsilon=1,1/2,1/3,\ldots</span>，再对这些概率为 <span class="math">1</span> 的事件取可数交，所得事件的概率仍为 <span class="stop"><span class="math">1</span>．</span>在此事件上，<span class="math">M_{k^2}</span> 收敛到 <span class="stop"><span class="math">p</span>．</span></p>
<div class="folio" id="page-33" data-folio="33"><a href="#page-33">第 33 页</a></div>
<p>要从平方数处的收敛推出整列收敛，可以利用正面总数的单调性．例如，设 <span class="stop"><span class="math">S_{100}=51</span>，</span><span class="stop"><span class="math">S_{121}=62</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大大数定律插图"><img width="882" height="306" style="max-width:85.2%" loading="lazy" decoding="async" src="fig/h-4.svg" data-day="fig/h-4.svg" data-night="fig/h-4-night.svg" alt="大数定律插图"></button><figcaption><b>图 29</b> 红线表示由单调性得到的 <span class="math">S_{110}</span> 的范围．再由 <span class="math">S_{121}-S_{110}\le11</span> 和 <span class="math">S_{110}-S_{100}\le10</span>，得 <span class="math">51\le S_{110}\le61</span>．</figcaption></figure>
<p>由单调性，<span class="math">51/110\le M_{110}\le62/110</span>．下界改用最大的分母 <span class="stop"><span class="math">121</span>，</span>上界改用最小的分母 <span class="stop"><span class="math">100</span>，</span>便得到整个区间上的统一估计</p>
<div class="math display">\frac{51}{121}\le\frac{S_n}{n}\le\frac{62}{100} \qquad(100\le n\le121).</div>
<p>一般地，取 <span class="math">k^2\le n&lt;(k+1)^2</span>，由 <span class="math">S_{k^2}\le S_n\le S_{(k+1)^2}</span> 得</p>
<div class="named lineeq"><span class="ename">频率的上下界</span><div class="math display">\frac{k^2}{(k+1)^2}\,M_{k^2} \le M_n\le \frac{(k+1)^2}{k^2}\,M_{(k+1)^2}.</div><span class="number">(44)</span></div>
<p>采用平方数子序列时，<span class="math">\sum_k 1/k^2</span> 收敛，且相邻两项之比趋于 <span class="stop"><span class="math">1</span>．</span>若改用 <span class="stop"><span class="math">2^k</span>，</span>虽然 <span class="math">\sum_k 2^{-k}</span> 收敛，上下界的系数却恒为 <span class="math">2</span> 和 <span class="stop"><span class="math">1/2</span>．</span></p>
<p>当 <span class="math">n</span> 趋于无穷时，<span class="math">k</span> 也趋于无穷．在平方数处频率收敛到 <span class="math">p</span> 的事件上，两端都趋于 <span class="stop"><span class="math">p</span>．</span>由夹逼定理，<span class="math">M_n</span> 几乎处处收敛到 <span class="stop"><span class="math">p</span>．</span></p>
<div class="key">柯尔莫哥洛夫强大数定律指出，若实随机变量 <span class="math">Y_i</span> 独立同分布且 <span class="math">\E|Y_1|&lt;\infty</span>，则样本均值几乎处处收敛到 <span class="stop"><span class="math">\E Y_1</span>．</span>一般可积情形的证明从略，有限方差情形见习题．</div>
<h3 class="tasks" id="tasks-h">习题<a href="#page-87">查看解答</a></h3>
<div class="question" id="task-h-1"><a href="#answer-h-1" aria-label="第 1 题解答">1</a><div>用切比雪夫不等式求一个对所有 <span class="math">p</span> 都适用的试验次数 <span class="stop"><span class="math">n</span>，</span>使得 <span class="math">\P(|M_n-p|\ge0.05)\le 0.05</span>．</div></div>
<div class="question" id="task-h-2"><a href="#answer-h-2" aria-label="第 2 题解答">2</a><div>把一次公平抛币的结果重复记录 <span class="math">n</span> 次．求记录均值的方差，并证明记录均值不依概率收敛到 <span class="stop"><span class="math">1/2</span>．</span></div></div>
<div class="question" id="task-h-3"><a href="#answer-h-3" aria-label="第 3 题解答">3</a><div>设 <span class="math">Y_i</span> 独立同分布，方差有限．先证明 <span class="math">Y_i\ge0</span> 时的强大数定律，再用正部、负部处理一般情形．</div></div>
<div class="try"><a href="../../labs/probability/">概率实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-26">随机变量的收敛方式</a>
<a class="next" href="#page-34">中心极限定理</a>
</div></section>
<section id="chapter-34" data-title="中心极限定理" class="chapter lecture" style="--day:#942961;--night:#FFA0B4">
<div id="page-34" class="banner" data-folio="34" style="background-image:url(banners/i.webp)"><p>概率论篇　·　34 至 37 页</p><h2>中心极限定理</h2></div>
<div class="bodytext">
<p>由强大数定律，独立重复抛掷一枚公平硬币时，正面频率 <span class="math">S_n/n</span> 几乎必然收敛于 <span class="stop"><span class="math">1/2</span>．</span></p>
<p>若只考虑偶数次抛币，正反面次数<strong>恰好相等</strong>的概率随抛币次数的增加而减小．抛 <span class="math">2</span> 次时，这个概率是 <span class="stop"><span class="math">1/2</span>，</span>抛 <span class="math">12</span> 次时约为 <span class="stop"><span class="math">0.2256</span>，</span>抛 <span class="math">48</span> 次时约为 <span class="stop"><span class="math">0.1146</span>．</span></p>
<p>记 <span class="math">q_{2m}=\P(S_{2m}=m)</span>．由二项分布可得</p>
<div class="named lineeq"><span class="ename">次数相等</span><div class="math display">q_{2m}=\frac{\binom{2m}{m}}{2^{2m}},\qquad \frac{q_{2m+2}}{q_{2m}}=\frac{(2m+2)(2m+1)}{4(m+1)^2} =\frac{2m+1}{2m+2}.</div><span class="number">(45)</span></div>
<p>比值小于 <span class="stop"><span class="math">1</span>．</span>频率落在 <span class="math">1/2</span> 的任一固定邻域内的概率则趋于 <span class="stop"><span class="math">1</span>．</span></p>
<h3>总数与频率的标准化</h3>
<p>各次抛币的正面示性变量相互独立，方差均为 <span class="stop"><span class="math">1/4</span>，</span>故 <span class="math">\Var(S_n)=n/4</span>．总数除以 <span class="math">n</span> 得到频率，方差相应地除以 <span class="stop"><span class="math">n^2</span>．</span>两者的标准差分别为</p>
<div class="math display">\text{总数}\quad\sqrt{\Var(S_n)}=\frac{\sqrt n}{2} \qquad \text{频率}\quad\sqrt{\Var(S_n/n)}=\frac{1}{2\sqrt n}\,.</div>
<p>各自减去均值，再除以相应的标准差，得到同一个随机变量．</p>
<div class="named mainformula"><span class="ename">标准化</span><div class="math display">Z_n=\frac{S_n-n/2}{\sqrt n/2} =\frac{S_n/n-1/2}{1/(2\sqrt n)}.</div><span class="number">(46)</span></div>
<figure><button type="button" class="drawing" aria-label="放大中心极限定理插图"><img width="1053" height="339" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/i-1.svg" data-day="fig/i-1.svg" data-night="fig/i-1-night.svg" alt="中心极限定理插图"></button><figcaption><b>图 30</b> 横轴为 <span class="stop"><span class="math">Z_n</span>．</span>抛币次数增至四倍，矩形宽度减半，正态曲线不变．</figcaption></figure>
<p>每个矩形的面积等于相应的二项概率．正面多出现一次，<span class="math">Z_n</span> 增加 <span class="stop"><span class="math">2/\sqrt n</span>．</span>用面积除以这一宽度，可得中央矩形的高度．</p>
<div class="math display">n=12\quad 0.225586\sqrt3\approx0.3907 \qquad n=48\quad 0.114567\sqrt{12}\approx0.3969\,.</div>
<p>中央矩形的面积约减半，高度更接近正态密度的峰值 <span class="math">1/\sqrt{2\pi}\approx0.3989</span>．</p>
<div class="folio" id="page-35" data-folio="35"><a href="#page-35">第 35 页</a></div>
<p>抛币 <span class="math">12</span> 次，正面出现 <span class="math">5</span> 至 <span class="math">7</span> 次的概率等于前页左图中央三个矩形的面积之和．三个矩形的中心分别为 <span class="stop"><span class="math">5,6,7</span>，</span>合起来占据区间 <span class="stop"><span class="math">[4.5,7.5]</span>．</span></p>
<h4>二项概率</h4>
<p>正面出现 <span class="math">5</span> 次的情形有 <span class="math">\binom{12}{5}=792</span> 种．交换正反面可知，出现 <span class="math">7</span> 次的情形同样有 <span class="math">792</span> 种．再加上正好出现 <span class="math">6</span> 次的 <span class="math">924</span> 种情形，得到</p>
<div class="named lineeq"><span class="ename">精确值</span><div class="math display">\P(5\le S_{12}\le7)=\frac{792+924+792}{4096}\approx0.6123.</div><span class="number">(47)</span></div>
<h4>正态近似</h4>
<p>设 <span class="math">G</span> 服从标准正态分布，密度和分布函数分别为</p>
<div class="math display">g(z)=\frac{1}{\sqrt{2\pi}}e^{-z^2/2}, \qquad \Phi(x)=\P(G\le x)=\int_{-\infty}^{x} g(z)\,dz .</div>
<p>将 <span class="math">5</span> 和 <span class="math">7</span> 减去均值 <span class="stop"><span class="math">6</span>，</span>除以标准差 <span class="stop"><span class="math">\sqrt3</span>，</span>得 <span class="math">\Phi(1/\sqrt3)-\Phi(-1/\sqrt3)\approx0.4363</span>．这个估计偏低，原因是 <span class="math">5</span> 和 <span class="math">7</span> 位于两端矩形的中心．</p>
<figure><button type="button" class="drawing" aria-label="放大中心极限定理插图"><img width="960" height="219" style="max-width:92.8%" loading="lazy" decoding="async" src="fig/i-2.svg" data-day="fig/i-2.svg" data-night="fig/i-2-night.svg" alt="中心极限定理插图"></button><figcaption><b>图 31</b> 横轴表示正面次数．左图两端的黄色区域各占半格．右图的积分区间覆盖三个完整的矩形．</figcaption></figure>
<p>将两个端点各向外移半个单位，积分区间就从 <span class="math">[5,7]</span> 扩展到 <span class="stop"><span class="math">[4.5,7.5]</span>．</span>这种调整称为<strong>连续性修正</strong>．修正后的近似值为</p>
<div class="named lineeq"><span class="ename">正态近似</span><div class="math display">\Phi(1.5/\sqrt3)-\Phi(-1.5/\sqrt3)\approx0.6135.</div><span class="number">(48)</span></div>
<p>这里的绝对误差约为 <span class="stop"><span class="math">0.0012</span>．</span>这一数值由二项概率直接算出．中心极限定理给出的是标准化后固定区间上概率的极限．</p>
<h3>独立同分布随机变量的中心极限定理</h3>
<div class="key">设 <span class="math">X_1,X_2,\ldots</span> 独立同分布，均值为 <span class="stop"><span class="math">\mu</span>，</span>方差为 <span class="stop"><span class="math">\sigma^2</span>，</span>其中 <span class="math">0&lt;\sigma^2&lt;\infty</span>．令 <span class="math">T_n=X_1+\cdots+X_n</span>，<span class="math">Z_n=(T_n-n\mu)/(\sigma\sqrt n)</span>．对每个固定的实数 <span class="stop"><span class="math">x</span>，</span>当 <span class="math">n</span> 趋于无穷时，<span class="math">\P(Z_n\le x)</span> 趋于 <span class="stop"><span class="math">\Phi(x)</span>．</span></div>
<p>例如，将 <span class="math">x=1</span> 和 <span class="math">x=-1</span> 处的分布函数值相减，便知 <span class="math">\P(-1&lt;Z_n\le1)</span> 趋于 <span class="math">\Phi(1)-\Phi(-1)\approx0.6827</span>．在 <span class="math">Z_n</span> 的坐标下，区间的端点固定．在 <span class="math">T_n</span> 的坐标下，两端为 <span class="math">n\mu\pm\sigma\sqrt n</span>，随 <span class="math">n</span> 改变．</p>
<div class="folio" id="page-36" data-folio="36"><a href="#page-36">第 36 页</a></div>
<p>恒等式 <span class="math">e^{it(x+y)}=e^{itx}e^{ity}</span> 将求和化为乘积．以公平抛币为例，记 <span class="stop"><span class="math">Y=2B-1</span>，</span>则 <span class="math">Y</span> 等可能地取 <span class="math">-1</span> 和 <span class="stop"><span class="math">1</span>．</span>对任意实数 <span class="stop"><span class="math">t</span>，</span>由欧拉公式得</p>
<div class="named lineeq"><span class="ename">一次抛币</span><div class="math display">\E e^{itY}=\tfrac12 e^{-it}+\tfrac12 e^{it}=\cos t .</div><span class="number">(49)</span></div>
<p>独立抛两次，和 <span class="math">Y_1+Y_2</span> 取 <span class="math">-2,0,2</span> 的概率分别为 <span class="stop"><span class="math">1/4,1/2,1/4</span>．</span></p>
<div class="named lineeq"><span class="ename">两次抛币</span><div class="math display">\E e^{it(Y_1+Y_2)} =\frac{e^{-2it}+2+e^{2it}}{4}=\cos^2t .</div><span class="number">(50)</span></div>
<p>第二式恰为第一式的平方．展开平方所得的两个交叉项分别对应 <span class="math">01</span> 和 <span class="stop"><span class="math">10</span>．</span>抛 <span class="math">100</span> 次时，同样的计算把含 <span class="math">101</span> 项的二项展开式写成 <span class="stop"><span class="math">\cos^{100}t</span>．</span></p>
<h3>独立随机变量之和的特征函数</h3>
<p>对实随机变量 <span class="stop"><span class="math">Y</span>，</span>函数 <span class="math">\varphi_Y(t)=\E e^{itY}</span> 称为 <span class="math">Y</span> 的<strong>特征函数</strong>．其中 <span class="stop"><span class="math">i^2=-1</span>，</span>复随机变量的期望按实部和虚部分别计算，</p>
<div class="math display">\varphi_Y(t)=\E e^{itY}=\E\cos(tY)+i\,\E\sin(tY).</div>
<p>因为 <span class="stop"><span class="math">|e^{itY}|=1</span>，</span>这个期望总存在，且 <span class="math">|\varphi_Y(t)|\le1</span>．</p>
<h4>证明</h4>
<p>令 <span class="math">Y_j=(X_j-\mu)/\sigma</span>．各 <span class="math">Y_j</span> 相互独立，具有相同的分布，均值为零，方差为一．记其共同的特征函数为 <span class="stop"><span class="math">\varphi</span>．</span>由 <span class="math">Z_n=(Y_1+\cdots+Y_n)/\sqrt n</span> 得</p>
<div class="named mainformula"><span class="ename">独立求和</span><div class="math display">\varphi_{Z_n}(t)=\E\!\prod_{j=1}^n e^{itY_j/\sqrt n} =\prod_{j=1}^n\E e^{itY_j/\sqrt n} =\varphi({\color{teal}t/\sqrt n})^{\color{violet}n}.</div><span class="number">(51)</span></div>
<p>独立性使乘积的期望等于期望的乘积，同分布使每个因子相同．固定 <span class="stop"><span class="math">t</span>，</span>随着指数 <span class="math">n</span> 增大，自变量 <span class="math">t/\sqrt n</span> 趋于零．因此，极限取决于 <span class="math">\varphi</span> 在原点附近的性质．</p>
<h4>标准正态分布</h4>
<p>记 <span class="math">G</span> 的特征函数为 <span class="stop"><span class="math">\psi</span>．</span>因 <span class="math">|x|g(x)</span> 可积，可在积分号内对 <span class="math">t</span> 求导．再利用 <span class="math">g'(x)=-xg(x)</span> 作分部积分，得到</p>
<div class="math display">\psi'(t)=i\int_{\R}xe^{itx}g(x)\,dx =-i\int_{\R}e^{itx}g'(x)\,dx=-t\psi(t).</div>
<p>其中边界项为零．由初值 <span class="math">\psi(0)=1</span> 解得 <span class="math">\psi(t)=e^{-t^2/2}</span>．代入独立求和公式，得到</p>
<div class="named lineeq"><span class="ename">正态分布</span><div class="math display">\psi({\color{teal}t/\sqrt n})^{\color{violet}n}=\left(e^{-t^2/(2{\color{teal}n})}\right)^{\color{violet}n}=e^{-t^2/2}.</div><span class="number">(52)</span></div>
<p>因此，独立标准正态随机变量之和经标准化后，特征函数保持不变．</p>
<div class="folio" id="page-37" data-folio="37"><a href="#page-37">第 37 页</a></div>
<p>固定 <span class="stop"><span class="math">t=1</span>．</span>图中蓝点是抛币时的 <span class="math">\varphi_{Z_n}(1)</span>，红线是 <span class="stop"><span class="math">\psi(1)</span>．</span>取 <span class="math">n</span> 次幂前，两个因子 <span class="math">\cos(1/\sqrt n)</span> 与 <span class="math">e^{-1/(2n)}</span> 的展开式有相同的前两项 <span class="stop"><span class="math">1-1/(2n)</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大中心极限定理插图"><img width="465" height="192" style="max-width:50.0%" loading="lazy" decoding="async" src="fig/i-3.svg" data-day="fig/i-3.svg" data-night="fig/i-3-night.svg" alt="中心极限定理插图"></button></figure>
<p>这个二次近似对一切均值为零、方差为一的随机变量都成立．取 <span class="stop"><span class="math">Y=Y_1</span>．</span>由 <span class="math">|e^{iv}-1|\le |v|</span>，当 <span class="math">h\ne0</span> 时有</p>
<div class="math display">\left|\frac{e^{i(u+h)Y}-e^{iuY}}{h}\right|\le |Y| .</div>
<p>再求一次导数时，差商多出因子 <span class="stop"><span class="math">iY</span>，</span>相应的上界为 <span class="stop"><span class="math">Y^2</span>．</span>两个上界都可积．由支配收敛定理，<span class="math">\varphi'(u)=\E[iYe^{iuY}]</span>，<span class="math">\varphi''(u)=-\E[Y^2e^{iuY}]</span>，且二阶导数连续．在原点，<span class="math">\varphi'(0)=i\E Y=0</span>，<span class="math">\varphi''(0)=-\E Y^2=-1</span>．</p>
<div class="named mainformula"><span class="ename">泰勒展开</span><div class="math display">\varphi(u)=1-\tfrac12 u^2+o(u^2), \qquad \psi(u)=1-\tfrac12 u^2+o(u^2).</div><span class="number">(53)</span></div>
<p>当 <span class="math">u</span> 趋于零时，余项与 <span class="math">u^2</span> 的比值趋于零．固定 <span class="stop"><span class="math">t</span>，</span>取 <span class="stop"><span class="math">u=t/\sqrt n</span>，</span>记 <span class="stop"><span class="math">a=\varphi(u)</span>，</span><span class="stop"><span class="math">b=\psi(u)</span>．</span>由于 <span class="math">nu^2=t^2</span> 保持不变，故 <span class="math">n|a-b|</span> 趋于零．</p>
<p>将幂差分解为 <span class="math">a^n-b^n=(a-b)(a^{n-1}+a^{n-2}b+\cdots+b^{n-1})</span>．由 <span class="stop"><span class="math">|a|,|b|\le1</span>，</span>第二个因子中每一项的模都不超过 <span class="stop"><span class="math">1</span>，</span>故</p>
<div class="named lineeq"><span class="ename">幂差估计</span><div class="math display">|\varphi_{Z_n}(t)-e^{-t^2/2}|=|a^n-b^n|\le n|a-b|.</div><span class="number">(54)</span></div>
<p>右端趋于零，即 <span class="math">\varphi_{Z_n}</span> 逐点收敛于标准正态分布的特征函数 <span class="stop"><span class="math">\psi</span>．</span>由<strong>莱维连续性定理</strong>，这就证明了 <span class="math">Z_n</span> 依分布收敛于 <span class="stop"><span class="math">G</span>．</span></p>
<h4>中央矩形的面积</h4>
<p>对任意 <span class="stop"><span class="math">\delta&gt;0</span>，</span>有 <span class="math">q_{2m}=\P(Z_{2m}=0)\le\P(-\delta&lt;Z_{2m}\le\delta)</span>．固定 <span class="stop"><span class="math">\delta</span>，</span>右端趋于 <span class="math">\Phi(\delta)-\Phi(-\delta)</span>．再令 <span class="math">\delta</span> 趋于零，由 <span class="math">\Phi</span> 的连续性可知 <span class="math">q_{2m}</span> 趋于零．这一论证没有给出单个矩形面积的相对误差．</p>
<h3 class="tasks" id="tasks-i">习题<a href="#page-88">查看解答</a></h3>
<div class="question" id="task-i-1"><a href="#answer-i-1" aria-label="第 1 题解答">1</a><div>独立抛一枚公平硬币 <span class="math">48</span> 次．求事件 <span class="math">21\le S_{48}\le27</span> 对应的矩形个数，写出其概率的精确求和式，并用连续性修正作正态近似．</div></div>
<div class="question" id="task-i-2"><a href="#answer-i-2" aria-label="第 2 题解答">2</a><div>设 <span class="math">B_j</span> 为独立公平抛币的正面示性变量．求 <span class="math">Y_j=2B_j-1</span> 和 <span class="math">W_n=(Y_1+\cdots+Y_n)/\sqrt n</span> 的特征函数，利用对数求后者的极限．</div></div>
<div class="question" id="task-i-3"><a href="#answer-i-3" aria-label="第 3 题解答">3</a><div>将一次公平抛币的结果重复记录 <span class="math">n</span> 次，仍按独立情形的公式标准化总和．求所得结果落在 <span class="math">[-1,1]</span> 内的概率，并指出上述证明中失效的步骤．</div></div>
<div class="try"><a href="../../labs/probability/">概率实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-30">大数定律</a>
<a class="next" href="#page-38">扩张定理与零一律</a>
</div></section>
<section id="chapter-38" data-title="扩张定理与零一律" class="chapter lecture" style="--day:#4134CA;--night:#ADA9FF">
<div id="page-38" class="banner" data-folio="38" style="background-image:url(banners/j.webp)"><p>概率论篇　·　38 至 41 页</p><h2>扩张定理与零一律</h2></div>
<div class="bodytext">
<p>两次抛币的联合分布确定了第一次抛币的分布．下列两张表分别给出 <span class="math">B_1</span> 的分布和 <span class="math">(B_1,B_2)</span> 的联合分布，<span class="math">0</span> 表示反面，<span class="math">1</span> 表示正面．</p>
<div class="math display">\begin{array}{c|cc} B_1 &amp; 0&amp;1\\ \hline \P &amp;\color{teal}1/3&amp;\color{cobalt}2/3 \end{array} \qquad\qquad \begin{array}{c|cccc} (B_1,B_2)&amp;00&amp;01&amp;10&amp;11\\ \hline \P &amp;\color{teal}1/6&amp;\color{teal}1/6&amp;\color{cobalt}1/6&amp;\color{cobalt}1/2 \end{array}</div>
<p>将右表中首位相同的两列概率相加，得到 <span class="math">2/6</span> 和 <span class="stop"><span class="math">4/6</span>，</span>恰好是左表的两个数．这一步从联合分布求出了 <span class="math">B_1</span> 的<strong>边缘分布</strong>，可以写成矩阵乘法．</p>
<div class="named lineeq"><span class="ename">对第二位求和</span><div class="math display">\begin{pmatrix}1&amp;1&amp;0&amp;0\\0&amp;0&amp;1&amp;1\end{pmatrix} \frac16\begin{pmatrix}1\\1\\1\\3\end{pmatrix} =\frac16\begin{pmatrix}2\\4\end{pmatrix} =\begin{pmatrix}1/3\\2/3\end{pmatrix}.</div><span class="number">(55)</span></div>
<p>若将左表改为 <span class="stop"><span class="math">(1/2,1/2)</span>，</span>每张表仍然给出一个概率分布．两表无法同时描述同一试验，因为事件 <span class="math">\{B_1=0\}</span> 在左表中的概率为 <span class="stop"><span class="math">1/2</span>，</span>由右表算出的概率是 <span class="stop"><span class="math">1/3</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大扩张定理与零一律插图"><img width="1023" height="276" style="max-width:98.8%" loading="lazy" decoding="async" src="fig/j-1.svg" data-day="fig/j-1.svg" data-night="fig/j-1-night.svg" alt="扩张定理与零一律插图"></button><figcaption><b>图 32</b> 各段长度表示相应记录的概率．前两行中，<span class="math">00</span> 与 <span class="math">01</span> 两段合起来正好覆盖首位为 <span class="math">0</span> 的区间．末行把分界点移到 <span class="stop"><span class="math">1/2</span>，</span>多出的长度为 <span class="stop"><span class="math">1/6</span>．</span></figcaption></figure>
<p>前三位的联合分布可以有多种选择．例如，<span class="math">110</span> 和 <span class="math">111</span> 的概率之和等于 <span class="math">11</span> 的概率 <span class="stop"><span class="math">1/2</span>．</span>两项可以各为 <span class="stop"><span class="math">1/4</span>，</span>也可以分别为 <span class="math">1/8</span> 和 <span class="stop"><span class="math">3/8</span>．</span></p>
<p>设 <span class="math">s</span> 为有限的二元序列，<span class="math">q(s)</span> 为记录以 <span class="math">s</span> 开头的概率．在 <span class="math">s</span> 末尾添上 <span class="math">0</span> 或 <span class="stop"><span class="math">1</span>，</span>得到 <span class="math">s0</span> 和 <span class="stop"><span class="math">s1</span>．</span>相邻两张表必须满足</p>
<div class="named mainformula"><span class="ename">相容条件</span><div class="math display">q(s0)+q(s1)=q(s).</div><span class="number">(56)</span></div>
<p>相容性也是存在联合分布的充分条件．若 <span class="math">q(\text{空串})=1</span>，每个 <span class="math">q(s)</span> 非负且满足上式，就存在一列随机变量，其前 <span class="math">n</span> 项的联合分布由第 <span class="math">n</span> 张表给出．</p>
<div class="folio" id="page-39" data-folio="39"><a href="#page-39">第 39 页</a></div>
<p>在 <span class="math">[0,1)</span> 上均匀取一点 <span class="stop"><span class="math">u</span>，</span>按联合分布中给出的概率划分区间．前两位为 <span class="math">10</span> 的区间是 <span class="stop"><span class="math">[1/3,1/2)</span>，</span>长度为 <span class="stop"><span class="math">1/6</span>．</span>将这段区间平分，所得两段分别对应 <span class="math">100</span> 和 <span class="stop"><span class="math">101</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大扩张定理与零一律插图"><img width="924" height="285" style="max-width:89.3%" loading="lazy" decoding="async" src="fig/j-2.svg" data-day="fig/j-2.svg" data-night="fig/j-2-night.svg" alt="扩张定理与零一律插图"></button><figcaption><b>图 33</b> 下图放大了上图中标为 <span class="math">10</span> 的区间．分界点是 <span class="math">1/3+1/12=5/12</span>．由于 <span class="math">1/3&lt;0.39&lt;5/12</span>，点 <span class="math">u=0.39</span> 对应的前三位为 <span class="stop"><span class="math">100</span>．</span></figcaption></figure>
<p>若改取 <span class="math">q(100)=1/24</span> 和 <span class="stop"><span class="math">q(101)=1/8</span>，</span>分界点就移到 <span class="stop"><span class="math">1/3+1/24=3/8</span>．</span>这时 <span class="math">0.39</span> 对应的前三位变为 <span class="stop"><span class="math">101</span>，</span>前两位的联合分布保持不变．</p>
<h3>柱集及其概率</h3>
<p>一般地，空串对应整个区间 <span class="stop"><span class="math">[0,1)</span>．</span>设 <span class="math">s</span> 已对应于区间 <span class="stop"><span class="math">I_s=[a,b)</span>，</span>其长度为 <span class="stop"><span class="math">q(s)</span>．</span>以 <span class="math">a+q(s0)</span> 为分界点，左段记为 <span class="stop"><span class="math">I_{s0}</span>，</span>右段记为 <span class="stop"><span class="math">I_{s1}</span>．</span>由相容条件，右段的长度是 <span class="stop"><span class="math">q(s1)</span>．</span>各段左闭右开，长度为零的区间为空集．每个 <span class="math">u</span> 在每一层恰好属于一段．逐层读出相应的数字，便得到一条无穷序列 <span class="stop"><span class="math">W(u)</span>．</span></p>
<p>取 <span class="math">\Omega=\{0,1\}^{\N}</span>，令 <span class="math">B_n(\omega)=\omega_n</span>．所有以 <span class="math">s</span> 开头的序列组成<strong>柱集</strong> <span class="stop"><span class="math">[s]</span>．</span>这些柱集生成 <span class="math">\F=\sigma(B_1,B_2,\ldots)</span>．记 <span class="math">|I|</span> 为集合 <span class="math">I</span> 的长度测度．</p>
<div class="named lineeq"><span class="ename">柱集的原像</span><div class="math display">W^{-1}([s])=I_s,\qquad |W^{-1}([s])|=q(s).</div><span class="number">(57)</span></div>
<p>柱集的原像可测，取原像又保持补集和可列并，因此 <span class="math">W</span> 可测．对任意 <span class="math">A\in\F</span> 定义 <span class="math">\P(A)=|W^{-1}(A)|</span>，就得到 <span class="math">W</span> 的分布．它给每个柱集 <span class="math">[s]</span> 指定了所需的概率 <span class="stop"><span class="math">q(s)</span>．</span>这一构造允许某些无穷序列的原像为空集．</p>
<div class="key">柯尔莫哥洛夫扩张定理　设 <span class="math">\mu_n</span> 是 <span class="math">\R^n</span> 上的博雷尔概率测度．若对每个 <span class="math">n</span> 和每个博雷尔集 <span class="math">D\subseteq\R^n</span> 都有 <span class="math">\mu_{n+1}(D\times\R)=\mu_n(D)</span>，则在 <span class="math">\R^\N</span> 的乘积 <span class="math">\sigma</span> 代数上存在唯一的概率测度，使前 <span class="math">n</span> 个坐标的联合分布为 <span class="stop"><span class="math">\mu_n</span>．</span></div>
<p>区间划分证明了二元情形的存在性．这里引用一般实值情形的存在性，证明见 Durrett 的教材附录 A.3．两种情形的唯一性都可以用有限次观察所确定的事件来证明．</p>
<div class="folio" id="page-40" data-folio="40"><a href="#page-40">第 40 页</a></div>
<p>独立抛掷公平硬币无穷多次．记 <span class="math">A</span> 为至少出现一次正面，<span class="math">C_n</span> 为前 <span class="math">n</span> 次中至少出现一次正面．由于 <span class="math">C_n\subseteq A</span>，两者的差别只可能出现在前 <span class="math">n</span> 次全是反面的记录中．因此 <span class="math">\P(A\setminus C_n)\le 2^{-n}</span>．取 <span class="stop"><span class="math">n=20</span>，</span>误差已小于百万分之一．</p>
<p>一般地，以事件 <span class="math">C</span> 逼近 <span class="stop"><span class="math">A</span>，</span>误差可以用两者的<strong>对称差</strong> <span class="math">A\triangle C=(A\setminus C)\cup(C\setminus A)</span> 的概率来度量．</p>
<figure><button type="button" class="drawing" aria-label="放大扩张定理与零一律插图"><img width="1014" height="204" style="max-width:98.0%" loading="lazy" decoding="async" src="fig/j-3.svg" data-day="fig/j-3.svg" data-night="fig/j-3-night.svg" alt="扩张定理与零一律插图"></button><figcaption><b>图 34</b> 实线框内是 <span class="stop"><span class="math">A</span>，</span>虚线框内是 <span class="stop"><span class="math">C</span>．</span>粉色区域是 <span class="math">A\setminus C=C^c\setminus A^c</span>，黄色区域是 <span class="math">C\setminus A=A^c\setminus C^c</span>．所以 <span class="math">A^c\triangle C^c=A\triangle C</span>．</figcaption></figure>
<p>对实值序列，将形如 <span class="math">\{B_i\in D_i\}</span> 的事件作有限次交、并、补运算，其中 <span class="math">D_i</span> 是博雷尔集．所得的集合代数 <span class="math">\mathcal A</span> 生成 <span class="math">\F=\sigma(B_1,B_2,\ldots)</span>．二元情形下，<span class="math">\mathcal A</span> 恰由所有能通过前若干位确定的事件组成．</p>
<div class="named mainformula"><span class="ename">有限逼近</span><div class="math display">A\in\F,\quad\varepsilon&gt;0\quad\text{时，存在 } C\in\mathcal A,\quad \P(A\triangle C)&lt;\varepsilon.</div><span class="number">(58)</span></div>
<h4>证明</h4>
<p>记 <span class="math">\mathcal D</span> 为 <span class="math">\F</span> 中能这样逼近的事件所成的集合族．取 <span class="math">C=A</span> 可知 <span class="math">\mathcal A\subseteq\mathcal D</span>．由图中的等式，<span class="math">\mathcal D</span> 对补集封闭．只需再证明它对可列并封闭．</p>
<p>设 <span class="math">A_i\in\mathcal D</span>，<span class="math">A=\bigcup_{i\ge1} A_i</span>．先以有限并逼近 <span class="stop"><span class="math">A</span>，</span>再分别逼近有限并中的每一项．由概率的下连续性，可选取 <span class="stop"><span class="math">m</span>，</span>使</p>
<div class="math display">U_m=A_1\cup\cdots\cup A_m,\qquad \P(A\setminus U_m)&lt;\varepsilon/2.</div>
<p>对 <span class="stop"><span class="math">i\le m</span>，</span>取 <span class="math">C_i\in\mathcal A</span> 使 <span class="math">\P(A_i\triangle C_i)&lt;\varepsilon/(2m)</span>．令 <span class="math">C=\bigcup_{i=1}^m C_i\in\mathcal A</span>．在 <span class="math">A\setminus U_m</span> 以外，若 <span class="math">A</span> 与 <span class="math">C</span> 的示性函数值不同，则至少有一对 <span class="math">A_i,C_i</span> 的示性函数值不同．所以</p>
<div class="math display">\P(A\triangle C)\le \P(A\setminus U_m)+\sum_{i=1}^m\P(A_i\triangle C_i)&lt;\varepsilon.</div>
<p>于是 <span class="math">\mathcal D</span> 是包含 <span class="math">\mathcal A</span> 的 <span class="math">\sigma</span> 代数，故 <span class="math">\mathcal D=\F</span>．</p>
<h4>唯一性</h4>
<p>若 <span class="math">\P,\mathrm Q</span> 给出相同的有限维分布，则它们在 <span class="math">\mathcal A</span> 上相等．对平均测度 <span class="math">(\P+\mathrm Q)/2</span> 应用有限逼近，便能为两个测度选取同一事件 <span class="stop"><span class="math">C</span>．</span>由 <span class="math">\P(C)=\mathrm Q(C)</span>，</p>
<div class="math display">|\P(A)-\mathrm Q(A)|\le\P(A\triangle C)+\mathrm Q(A\triangle C)&lt;2\varepsilon.</div>
<p>由 <span class="math">\varepsilon</span> 的任意性，<span class="math">\P(A)=\mathrm Q(A)</span>．</p>
<div class="folio" id="page-41" data-folio="41"><a href="#page-41">第 41 页</a></div>
<p>记 <span class="math">A</span> 为正面出现无穷多次的事件．对任意正整数 <span class="stop"><span class="math">m</span>，</span>都有</p>
<div class="math display">A=\bigcap_{r\ge m}\bigcup_{k\ge r}\{B_k=1\}.</div>
<p>因此 <span class="math">A</span> 可由第 <span class="math">m</span> 项及以后的记录表示．称 <span class="math">\mathcal T=\bigcap_{m\ge1}\sigma(B_m,B_{m+1},\ldots)</span> 为尾 <span class="math">\sigma</span> 代数，其中的事件称为<strong>尾事件</strong>．</p>
<div class="key">柯尔莫哥洛夫零一律　若 <span class="math">B_1,B_2,\ldots</span> 是相互独立的实随机变量，每个尾事件的概率都等于 <span class="math">0</span> 或 <span class="stop"><span class="math">1</span>．</span>各变量可以有不同的分布．</div>
<p>尾事件 <span class="math">A</span> 可由足够长的前段逼近．前段选定后，还可以在剩余部分另取有限段来逼近 <span class="stop"><span class="math">A</span>．</span>两段所用的变量相互独立．</p>
<figure><button type="button" class="drawing" aria-label="放大扩张定理与零一律插图"><img width="915" height="117" style="max-width:88.4%" loading="lazy" decoding="async" src="fig/j-4.svg" data-day="fig/j-4.svg" data-night="fig/j-4-night.svg" alt="扩张定理与零一律插图"></button><figcaption><b>图 35</b> 前段长度固定后，可在后段选取 <span class="stop"><span class="math">D</span>，</span>使 <span class="math">\P(A\triangle D)</span> 任意小．</figcaption></figure>
<p>固定只涉及前 <span class="math">n</span> 项的 <span class="math">C\in\mathcal A</span>．在后段取 <span class="math">A</span> 的有限逼近 <span class="stop"><span class="math">D</span>．</span>按各坐标的有限个条件划分取值范围，对不交的各组分别用独立性再求和，得 <span class="math">\P(C\cap D)=\P(C)\P(D)</span>．将 <span class="math">D</span> 换成 <span class="stop"><span class="math">A</span>，</span>两边各改变至多 <span class="math">\P(A\triangle D)</span>，故</p>
<div class="math display">|\P(C\cap A)-\P(C)\P(A)|\le 2\P(A\triangle D).</div>
<p>右端可任意小，故左端为零，即 <span class="math">C</span> 与 <span class="math">A</span> 独立．例如，若 <span class="stop"><span class="math">\P(A)=1/2</span>，</span>则 <span class="math">\P(A\triangle C)=\P(C)/2+\P(C^c)/2=1/2</span>，这与有限逼近矛盾．</p>
<p>一般地，取 <span class="math">C</span> 逼近 <span class="stop"><span class="math">A</span>，</span>同理得 <span class="math">|\P(A\cap A)-\P(A)^2|\le 2\P(A\triangle C)</span>．右端可任意小，因此 <span class="math">A</span> 与自身独立．</p>
<div class="named mainformula"><span class="ename">零一律</span><div class="math display">\P(A)=\P(A\cap A)=\P(A)^2.</div><span class="number">(59)</span></div>
<h3 class="tasks" id="tasks-j">习题<a href="#page-89">查看解答</a></h3>
<div class="question" id="task-j-1"><a href="#answer-j-1" aria-label="第 1 题解答">1</a><div>利用本讲开头的联合分布，求前两位各自为 <span class="math">1</span> 的概率，判断两次抛币的独立性．</div></div>
<div class="question" id="task-j-2"><a href="#answer-j-2" aria-label="第 2 题解答">2</a><div>独立抛币，第 <span class="math">k</span> 次正面的概率分别取 <span class="math">2^{-k}</span> 和 <span class="stop"><span class="math">1/(k+1)</span>．</span>求两种情形下正面出现无穷多次的概率．可先计算连续若干次全为反面的概率．</div></div>
<div class="question" id="task-j-3"><a href="#answer-j-3" aria-label="第 3 题解答">3</a><div>反复记录同一次公平抛币的结果．证明“正面出现无穷多次”是尾事件，求其概率，并指出零一律证明中失效的等式．</div></div>
</div><div class="turn">
<a class="prev" href="#page-34">中心极限定理</a>
<a class="next" href="#page-42">随机过程篇</a>
</div></section>
<section id="chapter-42" data-title="随机过程篇" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-42" class="banner" data-folio="42" style="background-image:url(banners/process.webp)"><p>马尔可夫过程与扩散方程　·　第 42 页</p><h2>随机过程篇</h2></div>
<div class="bodytext">
<a class="back" href="#page-2">总目录</a>
<p>设 <span class="math">X_t</span> 表示时刻 <span class="math">t</span> 的状态．在同一概率空间上，随时间 <span class="math">t</span> 变化的一族随机变量 <span class="math">(X_t)</span> 构成一个随机过程．固定样本点 <span class="stop"><span class="math">\omega</span>，</span><span class="math">X_t(\omega)</span> 随 <span class="math">t</span> 的变化给出一条样本路径．</p>
<h3>分布与函数</h3>
<p>设有限状态马尔可夫链的转移矩阵为 <span class="stop"><span class="math">P</span>，</span>第 <span class="math">i</span> 行第 <span class="math">j</span> 列的元素是从 <span class="math">i</span> 出发，经一步到达 <span class="math">j</span> 的概率．本篇把概率分布 <span class="math">p</span> 写成行向量，把状态函数 <span class="math">f</span> 写成列向量．经过一步后，分布为 <span class="stop"><span class="math">pP</span>．</span>若从状态 <span class="math">i</span> 出发，下一步函数值的条件期望为 <span class="stop"><span class="math">(Pf)_i</span>．</span></p>
<div class="key"><span class="math">\displaystyle \textcolor{cobalt}{(pP)}f = \sum_{i,j}p_iP_{ij}f_j =p\textcolor{violet}{(Pf)}</span></div>
<p>左边先计算终点分布，右边先对每个起点求条件期望．在连续时间下，分别对转移区间的终点和起点求导，就得到前向方程和后向方程．</p>
<div class="mini-list"><a href="#page-43" data-start="43"><span>马尔可夫链与转移矩阵</span><small>43</small></a><a href="#page-47" data-start="47"><span>首达时间与平稳分布</span><small>47</small></a><a href="#page-52" data-start="52"><span>鞅与停时</span><small>52</small></a><a href="#page-57" data-start="57"><span>连续时间马尔可夫链</span><small>57</small></a><a href="#page-61" data-start="61"><span>柯尔莫哥洛夫前向与后向方程</span><small>61</small></a><a href="#page-66" data-start="66"><span>扩散过程与概率密度</span><small>66</small></a><a href="#page-72" data-start="72"><span>扩散过程的时间反演</span><small>72</small></a></div>
</div><div class="turn">
<a class="prev" href="#page-38">扩张定理与零一律</a>
<a class="next" href="#page-43">马尔可夫链与转移矩阵</a>
</div></section>
<section id="chapter-43" data-title="马尔可夫链与转移矩阵" class="chapter lecture" style="--day:#0A6982;--night:#65D9E7">
<div id="page-43" class="banner" data-folio="43" style="background-image:url(banners/k.webp)"><p>随机过程篇　·　43 至 46 页</p><h2>马尔可夫链与转移矩阵</h2></div>
<div class="bodytext">
<p>将一枚公平硬币反复独立抛掷，每两次为一轮．正面记为 <span class="stop"><span class="math">1</span>，</span>反面记为 <span class="stop"><span class="math">0</span>．</span>初始状态为 <span class="stop"><span class="math">X_0=0</span>，</span>第 <span class="math">n</span> 轮结束时的状态记为 <span class="stop"><span class="math">X_n</span>．</span></p>
<p>若 <span class="stop"><span class="math">X_n=0</span>，</span>下一轮两次均为正面时取 <span class="stop"><span class="math">X_{n+1}=1</span>，</span>否则取 <span class="stop"><span class="math">0</span>．</span>若 <span class="stop"><span class="math">X_n=1</span>，</span>则 <span class="math">X_{n+1}</span> 等于下一轮第二次抛掷的结果．</p>
<figure><button type="button" class="drawing" aria-label="放大马尔可夫链与转移矩阵插图"><img width="1068" height="339" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/k-1.svg" data-day="fig/k-1.svg" data-night="fig/k-1-night.svg" alt="马尔可夫链与转移矩阵插图"></button><figcaption><b>图 36</b> 左图方格内的数是 <span class="stop"><span class="math">X_{n+1}</span>．</span>右图蓝段和黄段的长度分别表示转入 <span class="math">0</span> 和 <span class="math">1</span> 的概率．</figcaption></figure>
<p>第二轮的四种结果等可能，且与第一轮独立．由图中每行的黄色方格数可得</p>
<div class="named lineeq"><span class="ename">第二轮</span><div class="math display">\P(X_2=1\mid X_1=0)=\tfrac14,\quad \P(X_2=1\mid X_1=1)=\tfrac12.</div><span class="number">(60)</span></div>
<p>两个条件概率不同，故 <span class="math">X_1</span> 与 <span class="math">X_2</span> 不独立．若已知 <span class="stop"><span class="math">X_2=1</span>，</span>则 <span class="math">X_3</span> 由第三轮第二次抛掷确定．无论 <span class="math">X_1=0</span> 还是 <span class="stop"><span class="math">X_1=1</span>，</span>此时 <span class="math">X_3=1</span> 的条件概率均为 <span class="stop"><span class="math">1/2</span>．</span></p>
<h3>马尔可夫性与时间齐次性</h3>
<p>同一概率空间上的随机变量序列 <span class="math">X_0,X_1,\ldots</span> 称为离散时间随机过程．设各 <span class="math">X_n</span> 都取值于有限的状态空间 <span class="stop"><span class="math">S</span>．</span>若对每个 <span class="stop"><span class="math">n</span>、</span>每段概率为正的历史 <span class="math">X_0=i_0,\ldots,X_n=i</span> 及每个 <span class="math">j\in S</span> 有</p>
<div class="named mainformula"><span class="ename">马尔可夫性</span><div class="math display">\P(X_{n+1}=j\mid X_0=i_0,\ldots,X_n=i) =\P(X_{n+1}=j\mid X_n=i),</div><span class="number">(61)</span></div>
<p>则称此过程为<strong>马尔可夫链</strong>．这条等式允许下一步的分布随当前状态 <span class="math">i</span> 而变．给定 <span class="math">i</span> 后，再给出更早的状态不会改变这一步的分布．</p>
<p>若各时刻的转移概率相同，记为 <span class="stop"><span class="math">P_{ij}</span>，</span>就称这条链是时间齐次的．矩阵 <span class="math">P</span> 的第 <span class="math">i</span> 行是从 <span class="math">i</span> 出发的一步分布，元素非负，和为 <span class="stop"><span class="math">1</span>．</span>上例按 <span class="math">0,1</span> 的次序排列行、列，得到</p>
<div class="named lineeq"><span class="ename">转移矩阵</span><div class="math display">P=\begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix}.</div><span class="number">(62)</span></div>
<div class="folio" id="page-44" data-folio="44"><a href="#page-44">第 44 页</a></div>
<p>用三个数字依次表示 <span class="math">X_0,X_1,X_2</span> 的取值．从 <span class="math">0</span> 出发，两步后处于 <span class="math">1</span> 的路径有 <span class="math">001</span> 和 <span class="math">011</span> 两条，中间状态分别为 <span class="math">0</span> 和 <span class="stop"><span class="math">1</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大马尔可夫链与转移矩阵插图"><img width="1014" height="354" style="max-width:98.0%" loading="lazy" decoding="async" src="fig/k-2.svg" data-day="fig/k-2.svg" data-night="fig/k-2-night.svg" alt="马尔可夫链与转移矩阵插图"></button><figcaption><b>图 37</b> 沿路径将两步转移概率相乘，得到路径概率．右侧每个彩色小格代表 <span class="stop"><span class="math">1/16</span>．</span></figcaption></figure>
<p>路径 <span class="math">001</span> 与 <span class="math">011</span> 对应的两个事件互不相交，并集为 <span class="stop"><span class="math">\{X_2=1\}</span>，</span>故</p>
<div class="named lineeq"><span class="ename">两步转移</span><div class="math display">\P(X_2=1)=\textcolor{rust}{\tfrac34\cdot\tfrac14} +\textcolor{violet}{\tfrac14\cdot\tfrac12}=\tfrac5{16}.</div><span class="number">(63)</span></div>
<p>若指定从时刻 <span class="math">0</span> 至 <span class="math">n</span> 的全部状态，按条件概率的乘法公式，每一步都要以此前的整段路径为条件．由马尔可夫性，计算这一步时只需保留前一个状态．记初始分布为 <span class="stop"><span class="math">p(0)</span>，</span>其中 <span class="math">p_i(0)=\P(X_0=i)</span>．对齐次链有</p>
<div class="named mainformula"><span class="ename">路径概率</span><div class="math display">\P(X_0=i_0,\ldots,X_n=i_n)=p_{i_0}(0)\prod_{r=1}^{n}P_{i_{r-1}i_r}.</div><span class="number">(64)</span></div>
<p>若起点的概率或某一步的转移概率为零，整条路径的概率就为零．</p>
<h3>多步转移概率</h3>
<p>记 <span class="math">P_{ij}(n)</span> 为从 <span class="math">i</span> 出发，经过 <span class="math">n</span> 步处于 <span class="math">j</span> 的概率．有 <span class="stop"><span class="math">P(0)=I</span>，</span><span class="stop"><span class="math">P(1)=P</span>．</span>把长度为 <span class="math">m+n</span> 的路径按时刻 <span class="math">m</span> 所处的状态 <span class="math">k</span> 分组．对每个 <span class="stop"><span class="math">k</span>，</span>前 <span class="math">m</span> 步的路径概率之和为 <span class="stop"><span class="math">P_{ik}(m)</span>．</span>由路径概率公式，后 <span class="math">n</span> 步的概率因子只依赖起点 <span class="math">k</span> 和这 <span class="math">n</span> 步的路径．将后段的乘积求和，得到 <span class="stop"><span class="math">P_{kj}(n)</span>．</span>因此</p>
<div class="named lineeq"><span class="ename">查普曼与柯尔莫哥洛夫等式</span><div class="math display">P_{ij}(m+n)=\sum_{k\in S}P_{ik}(m)P_{kj}(n).</div><span class="number">(65)</span></div>
<p>即 <span class="math">P(m+n)=P(m)P(n)</span>．取 <span class="math">n=1</span> 递推得 <span class="stop"><span class="math">P(m)=P^m</span>．</span>例如，</p>
<div class="named lineeq"><span class="ename">两步转移矩阵</span><div class="math display">P^2=\frac1{16}\begin{pmatrix}11&amp;5\\10&amp;6\end{pmatrix}.</div><span class="number">(66)</span></div>
<div class="folio" id="page-45" data-folio="45"><a href="#page-45">第 45 页</a></div>
<h3>状态分布与状态函数</h3>
<p>将 <span class="math">X_n</span> 的分布写成行向量 <span class="stop"><span class="math">p(n)</span>，</span>第 <span class="math">i</span> 个分量为 <span class="math">p_i(n)=\P(X_n=i)</span>．按 <span class="math">X_n</span> 的取值分解事件 <span class="math">\{X_{n+1}=j\}</span>，由全概率公式，</p>
<div class="named lineeq"><span class="ename">分布的递推</span><div class="math display">p_j(n+1)=\sum_{i\in S}p_i(n)P_{ij},\qquad p(n+1)=p(n)P.</div><span class="number">(67)</span></div>
<p>反复应用递推式，可得 <span class="stop"><span class="math">p(n)=p(0)P^n</span>．</span>从 <span class="math">0</span> 出发时，<span class="stop"><span class="math">p(0)=(1,0)</span>，</span>故 <span class="math">p(n)</span> 是 <span class="math">P^n</span> 中对应状态 <span class="math">0</span> 的一行．例如，<span class="math">p(1)=(3/4,1/4)</span>，<span class="math">p(2)=(11/16,5/16)</span>．</p>
<p>设 <span class="stop"><span class="math">f(0)=16</span>，</span><span class="stop"><span class="math">f(1)=32</span>．</span>按 <span class="math">X_2</span> 的分布求平均，得到</p>
<div class="named lineeq"><span class="ename">按终点分组</span><div class="math display">\E[f(X_2)]=\tfrac{11}{16}\cdot16+\tfrac5{16}\cdot32=11+10=21.</div><span class="number">(68)</span></div>
<p>若先按 <span class="math">X_1</span> 分组，当 <span class="math">X_1=0</span> 时，条件平均值为 <span class="math">\tfrac34\cdot16+\tfrac14\cdot32=20</span>．当 <span class="math">X_1=1</span> 时，两个状态等可能，条件平均值为 <span class="stop"><span class="math">(16+32)/2=24</span>．</span>再按 <span class="math">X_1</span> 的分布加权，得到</p>
<div class="named lineeq"><span class="ename">按中间状态分组</span><div class="math display">\E[f(X_2)]=\tfrac34\cdot20+\tfrac14\cdot24=15+6=21.</div><span class="number">(69)</span></div>
<figure><button type="button" class="drawing" aria-label="放大马尔可夫链与转移矩阵插图"><img width="1008" height="246" style="max-width:97.4%" loading="lazy" decoding="async" src="fig/k-3.svg" data-day="fig/k-3.svg" data-night="fig/k-3-night.svg" alt="马尔可夫链与转移矩阵插图"></button><figcaption><b>图 38</b> 每个色块对应一条路径，宽为路径概率，高为终点处的函数值，块内数字为面积．将红色和青色两块互换位置，分组改变，总面积不变．</figcaption></figure>
<p>将状态函数 <span class="math">f</span> 写成列向量，第 <span class="math">i</span> 个分量为 <span class="stop"><span class="math">f(i)</span>．</span>记从 <span class="math">i</span> 出发的期望为 <span class="stop"><span class="math">\E_i</span>．</span>以 <span class="math">P</span> 的第 <span class="math">i</span> 行为权重，对下一步的函数值取平均，得到</p>
<div class="named mainformula"><span class="ename">条件平均</span><div class="math display">(Pf)(i)=\sum_{j\in S}P_{ij}f(j)=\E_i[f(X_1)].</div><span class="number">(70)</span></div>
<p>在上例中，取 <span class="stop"><span class="math">p=p(1)</span>，</span>以 <span class="math">P</span> 右乘行向量 <span class="stop"><span class="math">p</span>、</span>左乘列向量 <span class="stop"><span class="math">f</span>，</span>得</p>
<div class="named lineeq"><span class="ename">分布与函数</span><div class="math display">pP=\left(\tfrac{11}{16},\tfrac5{16}\right),\qquad Pf=\begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix}\binom{16}{32}=\binom{20}{24}.</div><span class="number">(71)</span></div>
<p>两种分组所得的期望相等，正是矩阵乘法的结合律 <span class="stop"><span class="math">(pP)f=p(Pf)</span>．</span></p>
<p>对 <span class="math">m</span> 步的转移，同理有 <span class="math">(P^m f)(i)=\E_i[f(X_m)]</span>．取 <span class="math">f</span> 为状态 <span class="math">j</span> 的示性函数，所得列向量 <span class="math">P^m f</span> 就是 <span class="math">P^m</span> 的第 <span class="math">j</span> 列．</p>
<div class="folio" id="page-46" data-folio="46"><a href="#page-46">第 46 页</a></div>
<h3>状态的选取</h3>
<p>仍从 <span class="math">X_0=0</span> 出发．每轮只记录状态是否改变，记 <span class="math">Y_n=\ind{\{X_n\ne X_{n-1}\}}</span>，其中 <span class="stop"><span class="math">n\ge1</span>．</span>若 <span class="stop"><span class="math">Y_2=0</span>，</span>则 <span class="stop"><span class="math">X_2=X_1</span>．</span>此时仅凭 <span class="math">Y_2</span> 无法确定 <span class="stop"><span class="math">X_2</span>，</span>再给出 <span class="math">Y_1</span> 就能确定．</p>
<p>当 <span class="math">(Y_1,Y_2)=(0,0)</span> 时，原链的路径为 <span class="stop"><span class="math">000</span>，</span>下一轮改变状态的概率为 <span class="stop"><span class="math">P_{01}=1/4</span>．</span>当 <span class="math">(Y_1,Y_2)=(1,0)</span> 时，原链的路径为 <span class="stop"><span class="math">011</span>，</span>相应的概率为 <span class="stop"><span class="math">P_{10}=1/2</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大马尔可夫链与转移矩阵插图"><img width="1062" height="306" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/k-4.svg" data-day="fig/k-4.svg" data-night="fig/k-4-night.svg" alt="马尔可夫链与转移矩阵插图"></button><figcaption><b>图 39</b> 两条路径的末段都没有改变状态，终点却分别为 <span class="math">0</span> 和 <span class="stop"><span class="math">1</span>．</span>粉色小格的个数表示下一轮中能使状态改变的抛掷结果数．</figcaption></figure>
<p>这两段记录的概率分别为 <span class="math">9/16</span> 和 <span class="stop"><span class="math">2/16</span>，</span>均为正．两段记录有相同的末项 <span class="stop"><span class="math">Y_2=0</span>，</span>给出的条件概率分别为</p>
<div class="named lineeq"><span class="ename">给定两次记录</span><div class="math display">\begin{aligned} \P(Y_3=1\mid Y_1=0,Y_2=0)&amp;=\tfrac14,\\ \P(Y_3=1\mid Y_1=1,Y_2=0)&amp;=\tfrac12. \end{aligned}</div><span class="number">(72)</span></div>
<p>马尔可夫性要求这两个条件概率都等于 <span class="math">\P(Y_3=1\mid Y_2=0)</span>．这与计算结果矛盾，故序列 <span class="math">(Y_n)</span> 不具有马尔可夫性．</p>
<p>将当前的 <span class="math">X_n</span> 一并记入状态，令 <span class="math">Z_n=(X_n,Y_n)</span>．若 <span class="stop"><span class="math">Z_n=(i,b)</span>，</span>下一步 <span class="math">X_{n+1}</span> 按矩阵 <span class="math">P</span> 的第 <span class="math">i</span> 行取值．一旦 <span class="math">X_{n+1}=j</span> 确定，下一步的状态便是 <span class="math">(j,\ind{\{i\ne j\}})</span>．给出更早的记录不改变这一分布，故 <span class="math">Z_n</span> 是齐次马尔可夫链．</p>
<h3 class="tasks" id="tasks-k">习题<a href="#page-90">查看解答</a></h3>
<div class="question" id="task-k-1"><a href="#answer-k-1" aria-label="第 1 题解答">1</a><div>对从 <span class="math">0</span> 出发的原链，求 <span class="math">\P(X_3=1)</span> 及 <span class="math">\P(X_1=1\mid X_3=1)</span>．</div></div>
<div class="question" id="task-k-2"><a href="#answer-k-2" aria-label="第 2 题解答">2</a><div>交换 <span class="math">P</span> 的两行得到矩阵 <span class="stop"><span class="math">R</span>．</span>从 <span class="math">0</span> 出发，奇数步按 <span class="stop"><span class="math">P</span>、</span>偶数步按 <span class="math">R</span> 中当前状态对应的行转移．判断此过程的马尔可夫性和时间齐次性．求两步后的分布，并与先用 <span class="math">R</span> 后用 <span class="math">P</span> 的结果比较．</div></div>
<div class="question" id="task-k-3"><a href="#answer-k-3" aria-label="第 3 题解答">3</a><div>按 <span class="math">(0,0),(0,1),(1,0),(1,1)</span> 的次序排列状态，写出 <span class="math">Z_1</span> 的分布和 <span class="math">Z_n</span> 的转移矩阵．求 <span class="math">\P(Y_3=1\mid Y_2=0)</span>．</div></div>
</div><div class="turn">
<a class="prev" href="#page-42">随机过程篇</a>
<a class="next" href="#page-47">首达时间与平稳分布</a>
</div></section>
<section id="chapter-47" data-title="首达时间与平稳分布" class="chapter lecture" style="--day:#9A2B60;--night:#FFA0C7">
<div id="page-47" class="banner" data-folio="47" style="background-image:url(banners/l.webp)"><p>随机过程篇　·　47 至 51 页</p><h2>首达时间与平稳分布</h2></div>
<div class="bodytext">
<p>在整数 <span class="math">0,1,\ldots,6</span> 上作对称随机游走．从 <span class="math">2</span> 出发，每步以相等概率向左或向右移动一格．到达 <span class="math">0</span> 或 <span class="math">6</span> 后一直停留在该端点，称为吸收．</p>
<p>记 <span class="math">X_n</span> 为第 <span class="math">n</span> 步后的位置．最初两步连续向左的概率为 <span class="stop"><span class="math">1/4</span>，</span>故 <span class="math">\P(X_2=0)=1/4</span>．第一步向右、随后三步向左也能到达 <span class="stop"><span class="math">0</span>，</span>故最终停在 <span class="math">0</span> 的概率大于 <span class="stop"><span class="math">1/4</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="1032" height="414" style="max-width:99.7%" loading="lazy" decoding="async" src="fig/l-1.svg" data-day="fig/l-1.svg" data-night="fig/l-1-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 40</b> 两条路径在第 <span class="math">3</span> 步都经过位置 <span class="stop"><span class="math">3</span>．</span>粉色路径在第 <span class="math">6</span> 步首次到达边界，青色路径在第 <span class="math">8</span> 步首次到达边界．白圈标出吸收时刻的位置．</figcaption></figure>
<p>对一般的离散时间马尔可夫链，首次进入集合 <span class="math">B</span> 的时刻称为 <span class="math">B</span> 的<strong>首达时间</strong>．若起点属于 <span class="stop"><span class="math">B</span>，</span>首达时间为零．若始终没有进入 <span class="stop"><span class="math">B</span>，</span>约定首达时间为无穷大．</p>
<div class="named mainformula"><span class="ename">首达时间</span><div class="math display">\tau_B=\inf\{n\ge 0\mid X_n\in B\},\qquad\inf\varnothing=\infty.</div><span class="number">(73)</span></div>
<p>事件 <span class="math">\{\tau_B\le n\}</span> 是事件 <span class="math">\{X_k\in B\}</span> 对 <span class="math">0\le k\le n</span> 的并，由截至时刻 <span class="math">n</span> 的记录就能确定．具有这一性质的随机时刻称为<strong>停时</strong>．</p>
<h3>平均吸收时间的上界</h3>
<p>将右端点改为任意整数 <span class="stop"><span class="math">N\ge 2</span>，</span>记 <span class="math">\tau=\tau_{\{0,N\}}</span>．以 <span class="math">\P_i,\E_i</span> 表示从 <span class="math">i</span> 出发时的概率和期望．从任一内点出发，连续向右直至吸收的概率为 <span class="math">2^{-(N-i)}\ge 2^{-N}</span>．若在第 <span class="math">kN</span> 步尚未吸收，由马尔可夫性，随后 <span class="math">N</span> 步内吸收的条件概率至少为 <span class="stop"><span class="math">2^{-N}</span>．</span>逐段估计得</p>
<div class="named lineeq"><span class="ename">尾概率</span><div class="math display">\P_i(\tau&gt;kN)\le (1-2^{-N})^k,\qquad k=0,1,\ldots</div><span class="number">(74)</span></div>
<p>因此 <span class="math">\tau</span> 几乎处处有限．将尾概率按每 <span class="math">N</span> 项分组求和，得到 <span class="math">\E_i\tau=\sum_{n\ge0}\P_i(\tau&gt;n)\le N\sum_{k\ge0}(1-2^{-N})^k=N2^N</span>．</p>
<div class="folio" id="page-48" data-folio="48"><a href="#page-48">第 48 页</a></div>
<p>从内点 <span class="math">i</span> 出发，记 <span class="math">h_i=\P_i(X_\tau=N)</span> 为先到达右端点的概率，<span class="math">m_i=\E_i\tau</span> 为到达任一端点所需的平均步数．若第一步到达 <span class="stop"><span class="math">i+1</span>，</span>由马尔可夫性，此后先到达右端点的概率为 <span class="stop"><span class="math">h_{i+1}</span>，</span>还需的平均步数为 <span class="stop"><span class="math">m_{i+1}</span>．</span>第一步到达 <span class="math">i-1</span> 时同理．</p>
<h3>首步分析与边值问题</h3>
<p>两种走法的概率均为 <span class="stop"><span class="math">1/2</span>．</span>计算总步数时，还须计入已经走过的第一步．在端点处，吸收已经发生，所需步数为零．于是对 <span class="math">1\le i\le N-1</span> 有</p>
<div class="named mainformula"><span class="ename">首步方程</span><div class="math display">\begin{aligned} h_i&amp;=\tfrac12(h_{i-1}+h_{i+1}),&amp; h_0&amp;=0,\quad h_N=1,\\ m_i&amp;=1+\tfrac12(m_{i-1}+m_{i+1}),&amp;m_0&amp;=0,\quad m_N=0. \end{aligned}</div><span class="number">(75)</span></div>
<p>第一式给出 <span class="math">h_{i+1}-h_i=h_i-h_{i-1}</span>，所以 <span class="math">N</span> 个相邻差相等．它们的和为 <span class="stop"><span class="math">h_N-h_0=1</span>，</span>故每个差为 <span class="stop"><span class="math">1/N</span>．</span></p>
<p>在第二式中，令 <span class="math">d_i=m_i-m_{i-1}</span>，则 <span class="math">d_{i+1}=d_i-2</span>．将前 <span class="math">i</span> 个差 <span class="math">d_1,d_1-2,\ldots,d_1-2(i-1)</span> 相加，得到 <span class="math">m_i=i d_1-i(i-1)</span>．代入 <span class="stop"><span class="math">m_N=0</span>，</span>可得 <span class="stop"><span class="math">d_1=N-1</span>．</span>两组相邻差的首项均由边值唯一确定，故两个边值问题各有唯一解</p>
<div class="named lineeq"><span class="ename">对称随机游走</span><div class="math display">h_i=\frac{i}{N},\qquad m_i=i(N-i).</div><span class="number">(76)</span></div>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="996" height="315" style="max-width:96.2%" loading="lazy" decoding="async" src="fig/l-2.svg" data-day="fig/l-2.svg" data-night="fig/l-2-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 41</b> 右端点为 <span class="math">6</span> 时，红点对应起点 <span class="stop"><span class="math">2</span>．</span>先到达右端点的概率是 <span class="stop"><span class="math">1/3</span>，</span>到达任一端点所需的平均步数为 <span class="stop"><span class="math">8</span>．</span>两图的横坐标都是起点的位置．</figcaption></figure>
<p>从 <span class="math">2</span> 和 <span class="math">4</span> 出发，先到达右端点的概率分别为 <span class="math">1/3</span> 和 <span class="stop"><span class="math">2/3</span>，</span>平均吸收时间相同．这是因为关于中点的反射交换了左右两个端点，保留了每条路径的步数和概率．</p>
<p>若将区间长度和起点坐标同时增大到原来的两倍，先到达右端点的概率不变，平均吸收时间变为原来的四倍．例如，从 <span class="math">4</span> 出发直至到达 <span class="math">0</span> 或 <span class="stop"><span class="math">12</span>，</span>平均需要 <span class="math">32</span> 步．</p>
<div class="folio" id="page-49" data-folio="49"><a href="#page-49">第 49 页</a></div>
<p>首步方程中，未知数只对应内点．以 <span class="math">N=6</span> 为例，从转移矩阵中取出行、列下标均为 <span class="math">1,\ldots,5</span> 的子矩阵 <span class="stop"><span class="math">K</span>．</span>记 <span class="stop"><span class="math">r_i=P_{i6}</span>，</span>以 <span class="math">\mathbf 1</span> 表示全为 <span class="math">1</span> 的列向量．把 <span class="math">h,m</span> 限制在五个内点上，得到</p>
<div class="named lineeq"><span class="ename"></span><div class="math display">K=\tfrac12\begin{pmatrix}0&amp;1&amp;0&amp;0&amp;0\\1&amp;0&amp;1&amp;0&amp;0\\0&amp;1&amp;0&amp;1&amp;0\\0&amp;0&amp;1&amp;0&amp;1\\0&amp;0&amp;0&amp;1&amp;0\end{pmatrix}, \qquad r=\tfrac12\begin{pmatrix}0\\0\\0\\0\\1\end{pmatrix}, \qquad \begin{aligned}(I-K)h&amp;=r,\\(I-K)m&amp;=\mathbf1.\end{aligned}</div><span class="number">(77)</span></div>
<p>从位置 <span class="math">5</span> 直接到达右端点的概率为 <span class="stop"><span class="math">1/2</span>，</span>因而 <span class="stop"><span class="math">r_5=1/2</span>．</span>从位置 <span class="math">1</span> 直接到达左端点的概率也是 <span class="stop"><span class="math">1/2</span>，</span>由于 <span class="stop"><span class="math">h_0=0</span>，</span>第一式右端的 <span class="math">r_1</span> 为零．</p>
<h3>吸收前的访问次数</h3>
<p>一旦离开内点就不能返回，故 <span class="math">(K^n)_{ij}=\P_i(X_n=j)</span>，其中 <span class="math">i,j</span> 均为内点．第 <span class="math">i</span> 行之和为 <span class="math">\P_i(\tau&gt;n)</span>．由前面的尾概率估计，各项对 <span class="math">n</span> 求和均收敛．</p>
<div class="named mainformula"><span class="ename">基本矩阵</span><div class="math display">F=I+K+K^2+\cdots=(I-K)^{-1}.</div><span class="number">(78)</span></div>
<p>事实上，将前 <span class="math">n+1</span> 项的和乘以 <span class="stop"><span class="math">I-K</span>，</span>得到 <span class="stop"><span class="math">I-K^{n+1}</span>，</span>极限为 <span class="stop"><span class="math">I</span>．</span>由于 <span class="math">\sum_{n\ge0}\ind{\{X_n=j\}}</span> 记录对内点 <span class="math">j</span> 的访问次数，由单调收敛定理，<span class="math">F_{ij}</span> 是从 <span class="math">i</span> 出发时访问 <span class="math">j</span> 的期望次数，其中包括时刻 <span class="math">0</span> 的访问．</p>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="1074" height="339" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/l-3.svg" data-day="fig/l-3.svg" data-night="fig/l-3-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 42</b> 左图将 <span class="math">F</span> 的各项乘以 <span class="stop"><span class="math">3</span>，</span>以便用整数表示．右图给出 <span class="math">F</span> 的第二行．五项之和为 <span class="stop"><span class="math">8</span>，</span>等于从位置 <span class="math">2</span> 出发的平均吸收时间．</figcaption></figure>
<p>图中的第二行可直接验证．将 <span class="math">(4,8,6,4,2)/3</span> 右乘 <span class="stop"><span class="math">I-K</span>，</span>所得行向量为 <span class="stop"><span class="math">(0,1,0,0,0)</span>．</span>吸收前的每一时刻恰好对应一次内点访问，故 <span class="stop"><span class="math">m=F\mathbf 1</span>．</span>又由 <span class="math">h=Fr</span> 得 <span class="math">h_2=F_{25}/2=(2/3)/2=1/3</span>．</p>
<div class="folio" id="page-50" data-folio="50"><a href="#page-50">第 50 页</a></div>
<p>对两端吸收的对称随机游走，事件 <span class="math">\{X_n=N\}</span> 等于 <span class="math">\{\tau\le n,\,X_\tau=N\}</span>．随着 <span class="math">n</span> 增大，这些事件的并是最终被右端点吸收的事件．因此，从 <span class="math">i</span> 出发，链在右端点的概率趋于 <span class="stop"><span class="math">i/N</span>，</span>在左端点的概率趋于 <span class="stop"><span class="math">1-i/N</span>．</span>这个极限分布取决于起点．</p>
<h3>平稳分布</h3>
<p>设 <span class="math">P</span> 是有限状态马尔可夫链的转移矩阵．若概率行向量 <span class="math">\pi</span> 经一步转移后保持不变，就称 <span class="math">\pi</span> 为这条链的<strong>平稳分布</strong>．</p>
<div class="named mainformula"><span class="ename">平稳方程</span><div class="math display">\pi P=\pi,\qquad \pi_i\ge0,\qquad \sum_i\pi_i=1.</div><span class="number">(79)</span></div>
<p>若 <span class="math">p(0)P^n</span> 有极限 <span class="stop"><span class="math">\pi</span>，</span>则在 <span class="math">p(n+1)=p(n)P</span> 中取极限即得 <span class="stop"><span class="math">\pi P=\pi</span>．</span>上述随机游走的所有平稳分布都集中在两个端点，因为无论从哪一状态出发，仍在内点的概率都趋于零．反过来，任意分配在两端点上的概率都保持不变．</p>
<p>上一讲的两状态链有转移矩阵 <span class="math">P=\left(\begin{smallmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{smallmatrix}\right)</span>，平稳方程给出 <span class="math">\pi_0/4=\pi_1/2</span>．结合 <span class="math">\pi_0+\pi_1=1</span> 得唯一的平稳分布 <span class="math">\pi=(2/3,1/3)</span>．在此分布下，两个方向的概率流相等，即 <span class="math">\P(X_n=0,X_{n+1}=1)=\P(X_n=1,X_{n+1}=0)=1/6</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="906" height="390" style="max-width:87.5%" loading="lazy" decoding="async" src="fig/l-4.svg" data-day="fig/l-4.svg" data-night="fig/l-4-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 43</b> 每条色带的竖直宽度表示相邻两时刻的联合概率 <span class="stop"><span class="math">\pi_iP_{ij}</span>．</span>两条交叉色带等宽，两个方向的转移概率分别为 <span class="math">1/4</span> 和 <span class="stop"><span class="math">1/2</span>．</span></figcaption></figure>
<h3>细致平衡</h3>
<p>分布为 <span class="math">\pi</span> 时，从 <span class="math">i</span> 到 <span class="math">j</span> 的概率流为 <span class="stop"><span class="math">\pi_iP_{ij}</span>．</span>平稳方程要求各状态的流入总量与流出总量相等．若对每一对状态都有</p>
<div class="named lineeq"><span class="ename">细致平衡方程</span><div class="math display">\pi_iP_{ij}=\pi_jP_{ji},</div><span class="number">(80)</span></div>
<p>则对 <span class="math">i</span> 求和得到 <span class="math">(\pi P)_j=\pi_j\sum_iP_{ji}=\pi_j</span>．因此细致平衡是平稳性的充分条件．有三个或更多状态时，平稳分布可以不满足细致平衡．</p>
<div class="folio" id="page-51" data-folio="51"><a href="#page-51">第 51 页</a></div>
<p>两状态链的初始分布 <span class="math">p(0)</span> 与平稳分布 <span class="math">\pi</span> 的分量和均为 <span class="stop"><span class="math">1</span>，</span>故 <span class="math">p(0)-\pi</span> 是 <span class="math">v=(1,-1)</span> 的倍数．比较两个矩阵在这个方向上的作用，</p>
<div class="named lineeq"><span class="ename"></span><div class="math display">P=\begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix},\quad vP=\tfrac14v, \qquad S=\begin{pmatrix}0&amp;1\\1&amp;0\end{pmatrix},\quad vS=-v .</div><span class="number">(81)</span></div>
<p>对 <span class="stop"><span class="math">P</span>，</span>每步后分布与 <span class="math">\pi=(2/3,1/3)</span> 的差都缩小为原来的 <span class="stop"><span class="math">1/4</span>．</span>对 <span class="stop"><span class="math">S</span>，</span>唯一的平稳分布为 <span class="stop"><span class="math">(1/2,1/2)</span>．</span>方向 <span class="math">v</span> 对应特征值 <span class="stop"><span class="math">-1</span>，</span>偏差每步改变符号，绝对值不变．</p>
<figure><button type="button" class="drawing" aria-label="放大首达时间与平稳分布插图"><img width="1074" height="297" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/l-5.svg" data-day="fig/l-5.svg" data-night="fig/l-5-night.svg" alt="首达时间与平稳分布插图"></button><figcaption><b>图 44</b> 两条链都从状态 <span class="math">0</span> 出发．虚线的高度为平稳概率 <span class="stop"><span class="math">\pi_0</span>．</span>左图前三个值为 <span class="stop"><span class="math">1,3/4,11/16</span>，</span>右图中偶数步取 <span class="stop"><span class="math">1</span>，</span>奇数步取 <span class="stop"><span class="math">0</span>．</span></figcaption></figure>
<h3>周期与收敛</h3>
<p>若状态 <span class="math">i</span> 可以返回，则使 <span class="math">(P^n)_{ii}&gt;0</span> 的正整数 <span class="math">n</span> 的最大公约数称为其<strong>周期</strong>．对 <span class="stop"><span class="math">S</span>，</span>返回步数恰为所有正偶数，周期是 <span class="stop"><span class="math">2</span>．</span>对 <span class="stop"><span class="math">P</span>，</span>两状态都有一步返回的可能，周期为 <span class="stop"><span class="math">1</span>．</span></p>
<p>任意两个状态经有限步均能以正概率互达的链称为不可约链．以下引用有限链的收敛定理．</p>
<div class="key">有限不可约链有唯一的平稳分布 <span class="stop"><span class="math">\pi</span>．</span>若各状态的周期均为 <span class="stop"><span class="math">1</span>，</span>则对任何初始分布 <span class="stop"><span class="math">p(0)</span>，</span>都有 <span class="math">\lim_n p(0)P^n=\pi</span>．</div>
<h3 class="tasks" id="tasks-l">习题<a href="#page-91">查看解答</a></h3>
<div class="question" id="task-l-1"><a href="#answer-l-1" aria-label="第 1 题解答">1</a><div>在 <span class="math">0,\ldots,4</span> 上，两端吸收．从内点向右、向左的概率分别为 <span class="math">2/3</span> 和 <span class="stop"><span class="math">1/3</span>．</span>求从 <span class="math">1</span> 出发先到达 <span class="math">4</span> 的概率及到达任一端点的平均步数．</div></div>
<div class="question" id="task-l-2"><a href="#answer-l-2" aria-label="第 2 题解答">2</a><div>在 <span class="math">0,\ldots,6</span> 上，两端吸收．每步以 <span class="math">1/2</span> 的概率停在原内点，向左、向右的概率各为 <span class="stop"><span class="math">1/4</span>．</span>求从 <span class="math">2</span> 出发的右端吸收概率和平均吸收时间．</div></div>
<div class="question" id="task-l-3"><a href="#answer-l-3" aria-label="第 3 题解答">3</a><div>在 <span class="math">0,1,2</span> 上，每步以相等概率停留或沿 <span class="math">0,1,2,0</span> 的次序前进一步．求平稳分布，检验细致平衡，并判断分布的收敛性．</div></div>
<div class="try"><a href="../../labs/stochastic-processes/">随机过程实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-43">马尔可夫链与转移矩阵</a>
<a class="next" href="#page-52">鞅与停时</a>
</div></section>
<section id="chapter-52" data-title="鞅与停时" class="chapter lecture" style="--day:#4729B9;--night:#BAA9FF">
<div id="page-52" class="banner" data-folio="52" style="background-image:url(banners/q.webp)"><p>随机过程篇　·　52 至 56 页</p><h2>鞅与停时</h2></div>
<div class="bodytext">
<p>简单对称随机游走从 <span class="math">2</span> 出发，两步后回到 <span class="math">2</span> 的路径有两条．</p>
<p>一条先向右走到 <span class="stop"><span class="math">3</span>，</span>另一条先向左走到 <span class="stop"><span class="math">1</span>．</span>只记录第二步后的位置，无法区分这两条路径．记录前两步的增量，就能确定这两步经过的全部位置．</p>
<p>设 <span class="math">\xi_1,\xi_2,\ldots</span> 相互独立，各以概率 <span class="math">1/2</span> 取 <span class="math">1</span> 和 <span class="stop"><span class="math">-1</span>．</span>令 <span class="stop"><span class="math">X_0=2</span>，</span><span class="math">X_n=2+\xi_1+\cdots+\xi_n</span>．在时刻 <span class="stop"><span class="math">n</span>，</span>由前 <span class="math">n</span> 步的增量所能确定的事件组成 <span class="math">\sigma</span> 代数</p>
<div class="named lineeq"><span class="ename">自然滤过</span><div class="math display">\F_0=\{\varnothing,\Omega\},\qquad \F_n=\sigma(\xi_1,\ldots,\xi_n)\quad(n\ge1).</div><span class="number">(82)</span></div>
<figure><button type="button" class="drawing" aria-label="放大鞅与停时插图"><img width="1068" height="366" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/q-1.svg" data-day="fig/q-1.svg" data-night="fig/q-1-night.svg" alt="鞅与停时插图"></button><figcaption><b>图 45</b> 圆内的数为位置．两条经过黄色圆点的路径都满足 <span class="stop"><span class="math">X_2=2</span>，</span>其中只有一条满足 <span class="stop"><span class="math">X_1=3</span>．</span>因此 <span class="math">\{X_1=3\}\in\F_2</span>，而 <span class="math">\{X_1=3\}\notin\sigma(X_2)</span>．</figcaption></figure>
<p>在概率空间 <span class="math">(\Omega,\F,\P)</span> 上，若一列子 <span class="math">\sigma</span> 代数满足 <span class="math">\F_0\subseteq\F_1\subseteq\cdots\subseteq\F</span>，则称 <span class="math">(\F_n)_{n\ge0}</span> 为一个<strong>滤过</strong>．若每个 <span class="math">M_n</span> 都是 <span class="math">\F_n</span> 可测的，则称过程 <span class="math">(M_n)</span> 适应于这个滤过．</p>
<div class="key">设 <span class="math">(M_n)</span> 适应于 <span class="stop"><span class="math">(\F_n)</span>，</span>且对每个 <span class="math">n\ge0</span> 都有 <span class="math">\E|M_n|&lt;\infty</span>．若 <span class="math">\E[M_{n+1}\mid\F_n]=M_n</span> 几乎处处成立，则称 <span class="math">(M_n)</span> 为关于 <span class="math">(\F_n)</span> 的鞅．</div>
<p>上例中，<span class="math">X_n</span> 是 <span class="math">\F_n</span> 可测的，且 <span class="stop"><span class="math">|X_n|\le 2+n</span>．</span>下一步增量 <span class="math">\xi_{n+1}</span> 与 <span class="math">\F_n</span> 独立，均值为零，故</p>
<div class="math display">\E[X_{n+1}\mid\F_n]=X_n+\E[\xi_{n+1}\mid\F_n]=X_n .</div>
<p>因此 <span class="math">(X_n)</span> 是鞅．一般地，若 <span class="stop"><span class="math">m&lt;n</span>，</span>则反复应用条件期望的塔式性质可得 <span class="math">\E[M_n\mid\F_m]=M_m</span>．特别地，<span class="math">\E M_n=\E M_0</span>．</p>
<p>各时刻的期望相等，尚不足以断定过程是鞅．例如，令 <span class="stop"><span class="math">Y_0=0</span>，</span><span class="math">Y_n=(-1)^n\xi_1</span>，<span class="stop"><span class="math">n\ge1</span>．</span>每一项的期望都为零，而 <span class="math">\E[Y_2\mid\F_1]=\xi_1=-Y_1</span>．</p>
<div class="folio" id="page-53" data-folio="53"><a href="#page-53">第 53 页</a></div>
<p>设随机游走仍从 <span class="math">2</span> 出发．首次返回 <span class="math">2</span> 的时刻 <span class="math">R</span> 和截至第 <span class="math">4</span> 步最后一次位于 <span class="math">2</span> 的时刻 <span class="math">L</span> 分别为</p>
<div class="math display">R=\inf\{n\ge1\mid X_n=2\},\qquad L=\max\{0\le n\le4\mid X_n=2\}.</div>
<p>约定空集的下确界为 <span class="stop"><span class="math">\infty</span>．</span>在时刻 <span class="stop"><span class="math">2</span>，</span>事件 <span class="math">\{R\le2\}</span> 已由前两步确定．对于事件 <span class="stop"><span class="math">\{L\le2\}</span>，</span>还须考虑随后两步是否又回到 <span class="stop"><span class="math">2</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大鞅与停时插图"><img width="1032" height="306" style="max-width:99.7%" loading="lazy" decoding="async" src="fig/q-2.svg" data-day="fig/q-2.svg" data-night="fig/q-2-night.svg" alt="鞅与停时插图"></button><figcaption><b>图 46</b> 两条路径在黄色区域内完全相同．红圈标出最后一次位于 <span class="math">2</span> 的时刻．左图有 <span class="stop"><span class="math">L\le2</span>，</span>右图有 <span class="stop"><span class="math">L&gt;2</span>，</span>故 <span class="math">\{L\le2\}\notin\F_2</span>．</figcaption></figure>
<p>设随机变量 <span class="math">\tau</span> 取值于 <span class="math">\{0,1,\ldots\}\cup\{\infty\}</span>．若对每个 <span class="stop"><span class="math">n\ge0</span>，</span>都有 <span class="math">\{\tau\le n\}\in\F_n</span>，则称 <span class="math">\tau</span> 为关于 <span class="math">(\F_n)</span> 的<strong>停时</strong>．由于 <span class="math">\{R\le n\}=\bigcup_{j=1}^n\{X_j=2\}</span>，<span class="math">R</span> 是停时．上图说明 <span class="math">L</span> 不是停时．</p>
<h3>有界停时的可选停止定理</h3>
<p>令 <span class="math">n\wedge\tau=\min(n,\tau)</span>．若 <span class="math">\tau(\omega)=k&lt;\infty</span>，则在这条路径上，<span class="math">M_{n\wedge\tau}</span> 从时刻 <span class="math">k</span> 起保持在 <span class="stop"><span class="math">M_k(\omega)</span>．</span>若 <span class="stop"><span class="math">\tau=\infty</span>，</span>则始终有 <span class="math">M_{n\wedge\tau}=M_n</span>．</p>
<div class="key">若 <span class="math">(M_n)</span> 是鞅，<span class="math">\tau</span> 是关于同一滤过的停时，则 <span class="math">(M_{n\wedge\tau})</span> 也是鞅．若存在常数 <span class="math">N</span> 使 <span class="math">\tau\le N</span> 几乎处处成立，则 <span class="math">\E M_\tau=\E M_0</span>．</div>
<h4>证明</h4>
<p>由 <span class="math">\{\tau=k\}=\{\tau\le k\}\setminus\{\tau&lt;k\}\in\F_k</span>，可得</p>
<div class="math display">M_{n\wedge\tau}=\sum_{k=0}^{n-1}M_k\ind{\{\tau=k\}}+M_n\ind{\{\tau\ge n\}}.</div>
<p>右端每一项都可积且 <span class="math">\F_n</span> 可测．停止过程相邻两项之差为</p>
<div class="named mainformula"><span class="ename">停止后的增量</span><div class="math display">M_{(n+1)\wedge\tau}-M_{n\wedge\tau} =\ind{\{\tau&gt;n\}}(M_{n+1}-M_n).</div><span class="number">(83)</span></div>
<p>由于 <span class="math">\{\tau&gt;n\}\in\F_n</span>，右端关于 <span class="math">\F_n</span> 的条件期望等于 <span class="math">\ind{\{\tau&gt;n\}}\E[M_{n+1}-M_n\mid\F_n]=0</span>．故停止后的过程是鞅．若 <span class="math">\tau\le N</span> 几乎处处成立，则 <span class="math">\E M_\tau=\E M_{N\wedge\tau}=\E M_0</span>．</p>
<div class="folio" id="page-54" data-folio="54"><a href="#page-54">第 54 页</a></div>
<p>设 <span class="math">i,N</span> 为整数，<span class="stop"><span class="math">0&lt;i&lt;N</span>．</span>简单对称随机游走从 <span class="math">i</span> 出发，令 <span class="math">\tau</span> 为首次到达 <span class="math">0</span> 或 <span class="math">N</span> 的时刻．若 <span class="stop"><span class="math">N\ge3</span>，</span>在相邻两个内点之间往返任意给定次数的概率都大于零，故 <span class="math">\tau</span> 没有确定的上界．取有界停时 <span class="math">\tau_n=\tau\wedge n</span>．</p>
<h3>两个鞅与吸收时间</h3>
<p>位置 <span class="math">X_n</span> 是鞅．位置的平方满足</p>
<div class="math display">\E[X_{n+1}^2\mid\F_n] =\tfrac12(X_n+1)^2+\tfrac12(X_n-1)^2=X_n^2+1 .</div>
<p>因 <span class="stop"><span class="math">|X_n|\le i+n</span>，</span>每项平方均可积，故 <span class="math">X_n^2-n</span> 也是鞅．对这两个鞅分别在 <span class="math">\tau_n</span> 处应用可选停止定理，得</p>
<div class="named mainformula"><span class="ename">截断后的等式</span><div class="math display">\E_i X_{\tau_n}=i,\qquad \E_i X_{\tau_n}^2-\E_i\tau_n=i^2.</div><span class="number">(84)</span></div>
<figure><button type="button" class="drawing" aria-label="放大鞅与停时插图"><img width="954" height="366" style="max-width:92.2%" loading="lazy" decoding="async" src="fig/q-3.svg" data-day="fig/q-3.svg" data-night="fig/q-3-night.svg" alt="鞅与停时插图"></button><figcaption><b>图 47</b> 从 <span class="math">2</span> 出发，边界为 <span class="math">0</span> 与 <span class="stop"><span class="math">6</span>．</span>色带各段的长度表示相应事件的概率，虚线标出 <span class="stop"><span class="math">2/3</span>．</span>右列给出截至第 <span class="math">n</span> 步实际行走的平均步数．</figcaption></figure>
<p>例如，前两步都向左时 <span class="stop"><span class="math">\tau_4=2</span>，</span>其余情形下 <span class="stop"><span class="math">\tau_4=4</span>．</span>故 <span class="math">\E_2\tau_4=2/4+4\times3/4=3.5</span>．这正是第二条色带右侧的数值．</p>
<p>因为 <span class="math">0\le X_{\tau_n}\le N</span>，所以 <span class="math">X_{\tau_n}^2\le N X_{\tau_n}</span>．代入截断后的等式得 <span class="math">\E_i\tau_n\le Ni-i^2</span>．由单调收敛定理，<span class="math">\E_i\tau\le i(N-i)&lt;\infty</span>．特别地，<span class="math">\tau</span> 几乎处处有限．</p>
<p>位置及其平方分别受 <span class="math">N</span> 和 <span class="math">N^2</span> 控制，由支配收敛定理，可以在上面两个等式中取极限．由于 <span class="math">X_\tau</span> 只取 <span class="stop"><span class="math">0,N</span>，</span>有 <span class="math">X_\tau^2=NX_\tau</span>．于是</p>
<div class="math display">N\P_i(X_\tau=N)=\E_iX_\tau=i,\qquad \E_i\tau=\E_iX_\tau^2-i^2=Ni-i^2.</div>
<div class="named mainformula"><span class="ename">先达概率与平均步数</span><div class="math display">\P_i(X_\tau=N)=\frac{i}{N},\qquad \E_i\tau=i(N-i).</div><span class="number">(85)</span></div>
<p>取 <span class="stop"><span class="math">i=2,N=6</span>，</span>先到达 <span class="math">6</span> 的概率为 <span class="stop"><span class="math">1/3</span>，</span>平均吸收时间为 <span class="math">8</span> 步．</p>
<div class="folio" id="page-55" data-folio="55"><a href="#page-55">第 55 页</a></div>
<p>若每步以概率 <span class="math">p</span> 向右，以概率 <span class="math">q=1-p</span> 向左，其中 <span class="math">0&lt;p&lt;1</span> 且 <span class="stop"><span class="math">p\ne q</span>，</span>则增量均值为 <span class="stop"><span class="math">p-q</span>．</span>仍设各步相互独立．此时 <span class="math">\E[X_{n+1}\mid\F_n]=X_n+p-q</span>，故 <span class="math">X_n-n(p-q)</span> 是鞅．</p>
<h3>非对称随机游走的指数鞅</h3>
<p>为求右端吸收概率，取一个只依赖于位置的函数 <span class="stop"><span class="math">f(x)=r^x</span>，</span>其中 <span class="stop"><span class="math">r&gt;0</span>．</span>由独立性，</p>
<div class="named lineeq"><span class="ename">一步条件期望</span><div class="math display">\E[r^{X_{n+1}}\mid\F_n]=r^{X_n}(pr+q/r).</div><span class="number">(86)</span></div>
<p>要求 <span class="math">r^{X_n}</span> 为鞅，须有 <span class="math">pr^2-r+q=(r-1)(pr-q)=0</span>．根 <span class="math">1</span> 对应常数函数，另一根 <span class="math">r=q/p</span> 使 <span class="math">f(0)</span> 与 <span class="math">f(N)</span> 不同．</p>
<p>设 <span class="math">h_i=\P_i(X_\tau=N)</span>．从任一内点出发，随后连续 <span class="math">N</span> 步向右的概率为 <span class="stop"><span class="math">p^N</span>，</span>因而在 <span class="math">N</span> 步内吸收的概率至少为 <span class="stop"><span class="math">p^N</span>．</span>按每 <span class="math">N</span> 步分组可得 <span class="math">\P_i(\tau&gt;kN)\le(1-p^N)^k</span>，故 <span class="math">\E_i\tau&lt;\infty</span>．</p>
<p>对两个鞅先在 <span class="math">\tau_n</span> 处取期望，再令 <span class="math">n</span> 趋于无穷．由于 <span class="math">X_{\tau_n}</span> 在 <span class="math">0</span> 与 <span class="math">N</span> 之间，<span class="math">r^{X_{\tau_n}}</span> 有界，且 <span class="math">\tau_n\le\tau</span>，由支配收敛定理得</p>
<div class="math display">(1-h_i)+r^Nh_i=r^i,\qquad Nh_i-(p-q)\E_i\tau=i .</div>
<div class="named mainformula"><span class="ename">非对称情形</span><div class="math display">h_i=\frac{1-r^i}{1-r^N},\qquad \E_i\tau=\frac{Nh_i-i}{p-q}.</div><span class="number">(87)</span></div>
<figure><button type="button" class="drawing" aria-label="放大鞅与停时插图"><img width="1047" height="342" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/q-4.svg" data-day="fig/q-4.svg" data-night="fig/q-4-night.svg" alt="鞅与停时插图"></button><figcaption><b>图 48</b> 两端为 <span class="math">0</span> 和 <span class="stop"><span class="math">6</span>．</span>蓝色实点对应 <span class="stop"><span class="math">p=1/2</span>，</span>红色空心圆对应 <span class="stop"><span class="math">p=2/3</span>．</span>从 <span class="math">1</span> 出发时，向右的概率增大，使先到达近端 <span class="math">0</span> 的概率下降，平均吸收时间从 <span class="math">5</span> 步增至 <span class="math">43/7</span> 步．</figcaption></figure>
<p>以 <span class="math">i=2</span> 为例，取 <span class="stop"><span class="math">p=2/3</span>，</span>则 <span class="stop"><span class="math">r=1/2</span>．</span>直接代入得</p>
<div class="math display">h_2=\frac{1-1/4}{1-1/64}=\frac{16}{21},\qquad \E_2\tau=3\left(6\cdot\frac{16}{21}-2\right)=\frac{54}{7}.</div>
<div class="folio" id="page-56" data-folio="56"><a href="#page-56">第 56 页</a></div>
<p>只保留一个吸收端点时，首达时间可以几乎处处有限而期望无穷．考虑从 <span class="math">1</span> 出发的简单对称随机游走，记 <span class="math">H</span> 为首次到达 <span class="math">0</span> 的时刻．</p>
<h3>单侧首达时间</h3>
<p>增设整数右端点 <span class="stop"><span class="math">b\ge2</span>，</span>记 <span class="math">\tau_b</span> 为首次到达 <span class="math">0</span> 或 <span class="math">b</span> 的时刻．由两端吸收的公式，</p>
<div class="named lineeq"><span class="ename">两端吸收</span><div class="math display">\P_1(X_{\tau_b}=0)=1-\frac1b,\qquad \E_1\tau_b=b-1.</div><span class="number">(88)</span></div>
<p>若先到达 <span class="stop"><span class="math">0</span>，</span>则 <span class="stop"><span class="math">H&lt;\infty</span>，</span>故 <span class="math">\P_1(H&lt;\infty)\ge1-1/b</span>．又因 <span class="stop"><span class="math">H\ge\tau_b</span>，</span>有 <span class="stop"><span class="math">\E_1H\ge b-1</span>．</span>令 <span class="math">b</span> 趋于无穷，得到</p>
<div class="named mainformula"><span class="ename">单侧吸收</span><div class="math display">\P_1(H&lt;\infty)=1,\qquad \E_1H=\infty.</div><span class="number">(89)</span></div>
<figure><button type="button" class="drawing" aria-label="放大鞅与停时插图"><img width="1032" height="249" style="max-width:99.7%" loading="lazy" decoding="async" src="fig/q-5.svg" data-day="fig/q-5.svg" data-night="fig/q-5-night.svg" alt="鞅与停时插图"></button><figcaption><b>图 49</b> 宽度为先到达 <span class="math">b</span> 的概率 <span class="stop"><span class="math">1/b</span>，</span>高度为 <span class="stop"><span class="math">b</span>，</span>矩形面积恒为 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<p>由于仅在先到达 <span class="math">b</span> 时位置非零，<span class="math">\E_1X_{\tau_b}=b\times(1/b)=1</span>．在 <span class="math">H</span> 有限的路径上，只要 <span class="math">b</span> 大于前 <span class="math">H</span> 步达到的最大位置，就有 <span class="stop"><span class="math">\tau_b=H</span>．</span>故 <span class="math">X_{\tau_b}</span> 几乎处处收敛于 <span class="stop"><span class="math">X_H=0</span>．</span></p>
<p>按时间截断也有 <span class="math">\E_1X_{H\wedge n}=1</span>．若存在可积随机变量同时控制所有 <span class="math">X_{H\wedge n}</span> 的绝对值，由支配收敛定理便有 <span class="stop"><span class="math">\E_1X_H=1</span>，</span>与 <span class="math">X_H=0</span> 矛盾．可见仅凭停时几乎处处有限，不能直接撤去截断．</p>
<h3 class="tasks" id="tasks-q">习题<a href="#page-92">查看解答</a></h3>
<div class="question" id="task-q-1"><a href="#answer-q-1" aria-label="第 1 题解答">1</a><div>从 <span class="math">0</span> 出发作简单对称随机游走．若第二步向右，令 <span class="stop"><span class="math">L=2</span>，</span>否则令 <span class="stop"><span class="math">L=1</span>．</span>判断 <span class="math">L</span> 是否为自然滤过的停时，并计算 <span class="stop"><span class="math">\E X_L</span>．</span></div></div>
<div class="question" id="task-q-2"><a href="#answer-q-2" aria-label="第 2 题解答">2</a><div>设鞅 <span class="math">(M_n)</span> 满足 <span class="math">|M_{n+1}-M_n|\le C</span>，其中 <span class="math">C</span> 为常数．若同一滤过下的停时 <span class="math">\tau</span> 满足 <span class="math">\E\tau&lt;\infty</span>，证明 <span class="math">\E M_\tau=\E M_0</span>．</div></div>
<div class="question" id="task-q-3"><a href="#answer-q-3" aria-label="第 3 题解答">3</a><div>设简单对称随机游走从 <span class="math">2</span> 出发，<span class="math">\tau</span> 为首次到达 <span class="math">0</span> 或 <span class="math">6</span> 的时刻．证明 <span class="math">X_n^3-3nX_n</span> 是鞅，并求 <span class="math">\E_2[\tau\mid X_\tau=6]</span>．</div></div>
</div><div class="turn">
<a class="prev" href="#page-47">首达时间与平稳分布</a>
<a class="next" href="#page-57">连续时间马尔可夫链</a>
</div></section>
<section id="chapter-57" data-title="连续时间马尔可夫链" class="chapter lecture" style="--day:#126A5B;--night:#77DEBA">
<div id="page-57" class="banner" data-folio="57" style="background-image:url(banners/m.webp)"><p>随机过程篇　·　57 至 60 页</p><h2>连续时间马尔可夫链</h2></div>
<div class="bodytext">
<p>设一个系统在状态 <span class="math">0</span> 和 <span class="math">1</span> 之间交替变化，初始状态为 <span class="stop"><span class="math">0</span>．</span>在下图所示的一条样本路径上，前四次跳跃的时刻依次为 <span class="math">0.4,1.6,1.9,3</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大连续时间马尔可夫链插图"><img width="1068" height="345" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/m-1.svg" data-day="fig/m-1.svg" data-night="fig/m-1-night.svg" alt="连续时间马尔可夫链插图"></button><figcaption><b>图 50</b> 实心点表示跳跃时刻所取的新状态．在 <span class="math">[0,3)</span> 内，系统在每个状态各停留两次，在状态 <span class="math">0</span> 停留的总时间为 <span class="stop"><span class="math">0.7</span>，</span>在状态 <span class="math">1</span> 为 <span class="stop"><span class="math">2.3</span>．</span></figcaption></figure>
<p>仅记录跳跃后的状态，得到交替出现的 <span class="math">1,0,1,0,\ldots</span>．要确定任一时刻 <span class="math">t</span> 的状态 <span class="stop"><span class="math">X_t</span>，</span>还须知道各次跳跃之间的时间间隔．从进入某个状态到下一次离开该状态所经历的时间称为<strong>停留时间</strong>．</p>
<h3>指数分布与无记忆性</h3>
<p>设在状态 <span class="math">i</span> 的停留时间 <span class="math">T</span> 服从参数为 <span class="math">q_i&gt;0</span> 的指数分布，记作 <span class="math">T\sim\operatorname{Exp}(q_i)</span>．其尾概率和均值分别为</p>
<div class="named lineeq"><span class="ename">停留时间</span><div class="math display">\P(T&gt;t)=e^{-q_i t},\qquad \E T=\int_0^\infty e^{-q_i t}\,dt=\frac{1}{q_i}.</div><span class="number">(90)</span></div>
<p>例如，若 <span class="stop"><span class="math">q_0=2</span>，</span><span class="stop"><span class="math">q_1=1</span>，</span>则在状态 <span class="math">0</span> 和 <span class="math">1</span> 的平均停留时间分别为 <span class="math">1/2</span> 和 <span class="stop"><span class="math">1</span>．</span>本例假定各次停留时间相互独立．</p>
<p>若已在状态 <span class="math">i</span> 连续停留了 <span class="math">s</span> 个时间单位，剩余停留时间超过 <span class="math">t</span> 的条件概率为</p>
<div class="named mainformula"><span class="ename">无记忆性</span><div class="math display">\P(T&gt;s+t\mid T&gt;s)=\frac{e^{-q_i(s+t)}}{e^{-q_i s}}=e^{-q_i t}.</div><span class="number">(91)</span></div>
<p>因此，给定当前状态，剩余停留时间的分布与已经停留的时间无关．以后各次停留又独立于过去，因而未来状态的条件分布只依赖于当前状态．</p>
<p>设 <span class="math">X_t</span> 取有限个状态，<span class="stop"><span class="math">t\ge0</span>．</span>若给定截至 <span class="math">s</span> 的历史，<span class="math">X_{s+t}=j</span> 的条件概率仅依赖于 <span class="stop"><span class="math">X_s=i</span>、</span><span class="math">j</span> 和 <span class="stop"><span class="math">t</span>，</span>则称此过程为<strong>时间齐次的连续时间马尔可夫链</strong>．记该概率为 <span class="stop"><span class="math">P_{ij}(t)</span>，</span>转移矩阵为 <span class="stop"><span class="math">P(t)</span>，</span>且 <span class="stop"><span class="math">P(0)=I</span>．</span></p>
<div class="folio" id="page-58" data-folio="58"><a href="#page-58">第 58 页</a></div>
<h3>指数等待时间与泊松计数</h3>
<p>设一系列事件相继发生，相邻两次事件的时间间隔以及从时刻零到首次事件的等待时间相互独立，都服从 <span class="math">\operatorname{Exp}(\lambda)</span>，其中 <span class="stop"><span class="math">\lambda&gt;0</span>．</span>记这些等待时间为 <span class="math">T_1,T_2,\ldots</span>，第 <span class="math">k</span> 次事件的发生时刻为 <span class="math">S_k=T_1+\cdots+T_k</span>．</p>
<p>记 <span class="math">N(t)</span> 为区间 <span class="math">(0,t]</span> 中事件发生的次数．由于 <span class="math">S_k/k</span> 几乎处处趋于 <span class="math">1/\lambda&gt;0</span>，在任意有限时间内几乎必然只发生有限次事件．计数过程 <span class="math">\{N(t)\}</span> 称为速率为 <span class="math">\lambda</span> 的<strong>泊松过程</strong>．</p>
<figure><button type="button" class="drawing" aria-label="放大连续时间马尔可夫链插图"><img width="834" height="306" style="max-width:80.6%" loading="lazy" decoding="async" src="fig/m-2.svg" data-day="fig/m-2.svg" data-night="fig/m-2-night.svg" alt="连续时间马尔可夫链插图"></button><figcaption><b>图 51</b> 第 <span class="math">k</span> 次事件发生时，计数从 <span class="math">k-1</span> 增至 <span class="stop"><span class="math">k</span>．</span>浅黄色区间的长度为 <span class="stop"><span class="math">T_3</span>，</span>区间内的计数恒为 <span class="stop"><span class="math">2</span>．</span></figcaption></figure>
<p>设 <span class="math">u_k(t)=\P(N(t)=k)</span>．没有事件发生的概率为 <span class="math">u_0(t)=e^{-\lambda t}</span>．当 <span class="math">k\ge1</span> 时，若第一次事件在 <span class="math">s</span> 时刻发生，剩下的 <span class="math">t-s</span> 时间内还需发生 <span class="math">k-1</span> 次．按首次等待时间的密度积分，得</p>
<div class="named lineeq"><span class="ename">按首次事件分解</span><div class="math display">u_k(t)=\int_0^t\lambda e^{-\lambda s}u_{k-1}(t-s)\,ds.</div><span class="number">(92)</span></div>
<p>例如，<span class="math">u_1(t)</span> 的被积函数是常数 <span class="math">\lambda e^{-\lambda t}</span>，故 <span class="math">u_1(t)=\lambda t e^{-\lambda t}</span>．再代入一次，得 <span class="math">u_2(t)=\lambda^2e^{-\lambda t}\int_0^t(t-s)\,ds</span>．一般地，利用 <span class="math">\int_0^t(t-s)^{k-1}\,ds=t^k/k</span>，归纳可得</p>
<div class="named mainformula"><span class="ename">泊松分布</span><div class="math display">\P(N(t)=k)=e^{-\lambda t}\frac{(\lambda t)^k}{k!},\qquad k=0,1,2,\ldots</div><span class="number">(93)</span></div>
<p>将等式 <span class="math">k u_k(t)=\lambda t\,u_{k-1}(t)</span> 对 <span class="math">k\ge1</span> 求和，得 <span class="math">\E N(t)=\lambda t</span>．例如，取 <span class="math">\lambda=2</span> 和 <span class="stop"><span class="math">t=1/2</span>，</span>平均发生一次事件．恰好一次和一次也没有的概率相同，均为 <span class="stop"><span class="math">e^{-1}</span>．</span></p>
<p>对于任意固定时刻 <span class="stop"><span class="math">s</span>，</span>给定此前的全部事件时刻，至下一次事件的剩余等待时间由无记忆性仍服从 <span class="math">\operatorname{Exp}(\lambda)</span>．其后的间隔又与过去独立．因此 <span class="math">N(s+t)-N(s)</span> 与时刻 <span class="math">s</span> 以前的历史独立，且与 <span class="math">N(t)</span> 同分布．</p>
<div class="folio" id="page-59" data-folio="59"><a href="#page-59">第 59 页</a></div>
<h3>嵌入链与速率矩阵</h3>
<p>在有限状态空间中，先设各状态的离开速率 <span class="stop"><span class="math">q_i&gt;0</span>．</span>每次进入状态 <span class="math">i</span> 后，停留时间服从 <span class="math">\operatorname{Exp}(q_i)</span>，离开时以概率 <span class="math">R_{ij}</span> 跳到 <span class="stop"><span class="math">j\ne i</span>．</span>给定 <span class="stop"><span class="math">i</span>，</span>停留时间与去向独立，二者的联合分布与此前的历史无关．只记录初始状态和每次跳跃后的状态，所得离散时间马尔可夫链称为<strong>嵌入链</strong>，转移矩阵为 <span class="stop"><span class="math">R</span>，</span>其中 <span class="stop"><span class="math">R_{ii}=0</span>．</span></p>
<p>从 <span class="math">i</span> 跳到 <span class="math">j</span> 的速率是总离开速率 <span class="math">q_i</span> 乘以跳到 <span class="math">j</span> 的条件概率．</p>
<div class="named mainformula"><span class="ename">速率矩阵</span><div class="math display">Q_{ij}=q_iR_{ij}\ (j\ne i),\qquad Q_{ii}=-q_i.</div><span class="number">(94)</span></div>
<p>每行的和为零．若 <span class="stop"><span class="math">q_i=0</span>，</span>则 <span class="math">i</span> 为吸收状态，过程停留在 <span class="stop"><span class="math">i</span>，</span><span class="math">Q</span> 的第 <span class="math">i</span> 行全为零．此时约定 <span class="stop"><span class="math">R_{ii}=1</span>．</span>两状态的例子中，</p>
<div class="named lineeq"><span class="ename">交替跳跃</span><div class="math display">R=\begin{pmatrix}0&amp;1\\1&amp;0\end{pmatrix},\qquad Q=\begin{pmatrix}-2&amp;2\\1&amp;-1\end{pmatrix}.</div><span class="number">(95)</span></div>
<h3>用同一速率的泊松过程构造跳跃</h3>
<p>两状态的例子中，相邻的停留时间分布不同，故跳跃计数过程不是齐次泊松过程．另取速率为 <span class="math">2</span> 的泊松过程．每次事件发生时，若当前状态为 <span class="stop"><span class="math">0</span>，</span>则跳到 <span class="stop"><span class="math">1</span>．</span>若为 <span class="stop"><span class="math">1</span>，</span>则以相等的概率跳到 <span class="math">0</span> 或保持在 <span class="stop"><span class="math">1</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大连续时间马尔可夫链插图"><img width="1008" height="162" style="max-width:97.4%" loading="lazy" decoding="async" src="fig/m-3.svg" data-day="fig/m-3.svg" data-night="fig/m-3-night.svg" alt="连续时间马尔可夫链插图"></button><figcaption><b>图 52</b> 六次泊松事件中，红点对应四次实际跳跃．黄点处状态保持为 <span class="stop"><span class="math">1</span>．</span>删去黄点，便得到本讲开头的跳跃记录．</figcaption></figure>
<p>一般地，取 <span class="math">\lambda&gt;0</span> 且 <span class="math">\lambda\ge\max_i q_i</span>．设 <span class="math">Z_k</span> 是转移矩阵为 <span class="math">U=I+Q/\lambda</span> 的离散链，独立于速率为 <span class="math">\lambda</span> 的泊松过程 <span class="stop"><span class="math">N(t)</span>．</span>矩阵 <span class="math">U</span> 的各项非负，行和为 <span class="stop"><span class="math">1</span>．</span>令 <span class="stop"><span class="math">X_t=Z_{N(t)}</span>，</span>即每发生一次泊松事件，离散链就转移一步．</p>
<p>从 <span class="math">i</span> 出发，给定 <span class="stop"><span class="math">N(t)=k</span>，</span>始终留在 <span class="math">i</span> 的概率为 <span class="stop"><span class="math">U_{ii}^k</span>．</span>按次数求和得</p>
<div class="math display">\sum_{k=0}^{\infty}e^{-\lambda t}\frac{(\lambda t)^k}{k!} \left(1-\frac{q_i}{\lambda}\right)^k=e^{-q_i t}.</div>
<p>若 <span class="stop"><span class="math">q_i&gt;0</span>，</span>给定本次更新离开 <span class="stop"><span class="math">i</span>，</span>跳到 <span class="math">j\ne i</span> 的概率为 <span class="math">U_{ij}/(1-U_{ii})=R_{ij}</span>，与离开时刻无关．这种构造称为<strong>匀化法</strong>．实际跳跃次数不超过泊松事件次数，故有限时间内几乎必然只有有限次跳跃，即过程不爆炸．</p>
<div class="folio" id="page-60" data-folio="60"><a href="#page-60">第 60 页</a></div>
<h3>短时间内的转移概率</h3>
<p>设 <span class="stop"><span class="math">h&gt;0</span>．</span>在长度为 <span class="math">h</span> 的时间内，泊松事件发生零次、一次和至少两次的概率依次为</p>
<div class="math display">e^{-\lambda h}=1-\lambda h+O(h^2),\qquad \lambda h e^{-\lambda h}=\lambda h+O(h^2),\qquad O(h^2).</div>
<p>第三个估计由 <span class="math">1-e^{-\lambda h}(1+\lambda h)</span> 展开得到．没有事件时状态不变，恰有一次时按 <span class="math">U</span> 转移．其余情形对每个矩阵元的贡献至多为发生至少两次事件的概率．于是</p>
<div class="named mainformula"><span class="ename">短时展开</span><div class="math display">P(h)=(1-\lambda h)I+\lambda hU+O(h^2)=I+hQ+o(h).</div><span class="number">(96)</span></div>
<p>这里 <span class="math">O(h^2)</span> 表示余项除以 <span class="math">h^2</span> 后有界，<span class="math">o(h)</span> 表示余项除以 <span class="math">h</span> 后趋于零．因此，当 <span class="math">i\ne j</span> 时，<span class="math">Q_{ij}</span> 是 <span class="math">P_{ij}(h)/h</span> 在 <span class="math">h</span> 从右侧趋于零时的极限．例如，<span class="math">P_{01}(h)=2h+o(h)</span>，<span class="math">P_{10}(h)=h+o(h)</span>．</p>
<h3>两种平稳分布</h3>
<p>在两状态的例子中，嵌入链每一步都交换两个状态，只有 <span class="math">(1/2,1/2)</span> 在交换后保持不变．按时间计算，状态 <span class="math">1</span> 的平均停留时间是状态 <span class="math">0</span> 的两倍．</p>
<figure><button type="button" class="drawing" aria-label="放大连续时间马尔可夫链插图"><img width="837" height="150" style="max-width:80.9%" loading="lazy" decoding="async" src="fig/m-4.svg" data-day="fig/m-4.svg" data-night="fig/m-4-night.svg" alt="连续时间马尔可夫链插图"></button><figcaption><b>图 53</b> 每个往返周期内，两个状态各出现一次，平均停留时间分别为 <span class="math">1/2</span> 和 <span class="stop"><span class="math">1</span>．</span>按时间计，状态 <span class="math">1</span> 的长期占比为 <span class="math">1/(1/2+1)=2/3</span>，见习题．</figcaption></figure>
<p>取 <span class="stop"><span class="math">\lambda=2</span>，</span>则 <span class="math">U=\bigl(\begin{smallmatrix}0&amp;1\\1/2&amp;1/2\end{smallmatrix}\bigr)</span>．直接计算可知，<span class="math">\pi=(1/3,2/3)</span> 满足 <span class="stop"><span class="math">\pi U=\pi</span>，</span>故对每个 <span class="math">k</span> 都有 <span class="stop"><span class="math">\pi U^k=\pi</span>．</span>以 <span class="math">\pi</span> 为初始分布，给定 <span class="math">N(t)=k</span> 时，状态分布仍为 <span class="stop"><span class="math">\pi</span>．</span>对 <span class="math">k</span> 求平均得 <span class="stop"><span class="math">\pi P(t)=\pi</span>，</span>因此 <span class="math">\pi</span> 是连续时间链的平稳分布．</p>
<h3 class="tasks" id="tasks-m">习题<a href="#page-93">查看解答</a></h3>
<div class="question" id="task-m-1"><a href="#answer-m-1" aria-label="第 1 题解答">1</a><div>在两状态的例子中，设初始状态为 <span class="stop"><span class="math">0</span>．</span>求 <span class="math">(0,t]</span> 内恰有一次实际跳跃的概率，并计算 <span class="math">t=\ln 2</span> 时的值．</div></div>
<div class="question" id="task-m-2"><a href="#answer-m-2" aria-label="第 2 题解答">2</a><div>设 <span class="math">N</span> 是速率为 <span class="math">\lambda</span> 的泊松过程，<span class="stop"><span class="math">t&gt;0</span>．</span>给定 <span class="stop"><span class="math">N(t)=1</span>，</span>求唯一一次事件的发生时刻在 <span class="math">(0,t]</span> 上的条件分布．</div></div>
<div class="question" id="task-m-3"><a href="#answer-m-3" aria-label="第 3 题解答">3</a><div>将两状态的离开速率分别改为 <span class="stop"><span class="math">a,b&gt;0</span>．</span>求连续时间链的平稳分布，并用强大数定律求前 <span class="math">n</span> 个完整周期中状态 <span class="math">1</span> 的时间比例的极限．</div></div>
</div><div class="turn">
<a class="prev" href="#page-52">鞅与停时</a>
<a class="next" href="#page-61">柯尔莫哥洛夫前向与后向方程</a>
</div></section>
<section id="chapter-61" data-title="柯尔莫哥洛夫前向与后向方程" class="chapter lecture" style="--day:#253DC3;--night:#93B8FF">
<div id="page-61" class="banner" data-folio="61" style="background-image:url(banners/n.webp)"><p>随机过程篇　·　61 至 65 页</p><h2>柯尔莫哥洛夫前向与后向方程</h2></div>
<div class="bodytext">
<p>设链从状态 <span class="math">0</span> 出发，由 <span class="math">0</span> 跳至 <span class="math">1</span> 的速率为 <span class="stop"><span class="math">2</span>，</span>由 <span class="math">1</span> 返回 <span class="math">0</span> 的速率为 <span class="stop"><span class="math">1</span>．</span>以 <span class="math">\tau</span> 表示首次到达 <span class="math">1</span> 的时刻．到时刻 <span class="math">T=\ln 2</span> 为止，至少到达过一次状态 <span class="math">1</span> 的概率为</p>
<div class="math display">\P(\tau\le T)=1-e^{-2T}=\tfrac34 .</div>
<p>时刻 <span class="math">T</span> 处于状态 <span class="math">1</span> 的概率小于 <span class="stop"><span class="math">3/4</span>，</span>因为到达 <span class="math">1</span> 以后还可能返回 <span class="stop"><span class="math">0</span>．</span>例如，若链在 <span class="math">(0,T]</span> 内恰好跳跃两次，则 <span class="math">\tau\le T</span> 且 <span class="stop"><span class="math">X_T=0</span>．</span></p>
<h3>状态概率的变化率</h3>
<p>记 <span class="math">p_i(t)=\P(X_t=i)</span>．在时刻 <span class="math">t+h</span> 处于 <span class="math">1</span> 的路径，按它们在时刻 <span class="math">t</span> 的状态分成两类．由全概率公式和上一讲的短时展开，</p>
<div class="math display">\begin{aligned} p_1(t+h)&amp;=p_0(t)P_{01}(h)+p_1(t)P_{11}(h)\\ &amp;=p_0(t)\,(2h)+p_1(t)(1-h)+o(h). \end{aligned}</div>
<p>减去 <span class="stop"><span class="math">p_1(t)</span>，</span>除以 <span class="stop"><span class="math">h</span>，</span>令 <span class="math">h</span> 从右侧趋于零．由 <span class="math">p_0(t)+p_1(t)=1</span> 得</p>
<div class="named mainformula"><span class="ename">前向方程</span><div class="math display">p_1'(t)=\textcolor{teal}{2p_0(t)}-\textcolor{rust}{p_1(t)} =2-3p_1(t),\qquad p_1(0)=0.</div><span class="number">(97)</span></div>
<p>状态 <span class="math">1</span> 的流入率为 <span class="stop"><span class="math">2p_0(t)</span>，</span>流出率为 <span class="stop"><span class="math">p_1(t)</span>．</span>两者相等时，<span class="stop"><span class="math">p_1=2/3</span>．</span>令 <span class="math">v(t)=p_1(t)-2/3</span>，则 <span class="stop"><span class="math">v'=-3v</span>，</span><span class="stop"><span class="math">v(0)=-2/3</span>．</span>因此</p>
<div class="named lineeq"><span class="ename">状态概率</span><div class="math display">p_1(t)=\tfrac23(1-e^{-3t}),\qquad p_1(\ln 2)=\tfrac{7}{12}.</div><span class="number">(98)</span></div>
<figure><button type="button" class="drawing" aria-label="放大柯尔莫哥洛夫前向与后向方程插图"><img width="924" height="357" style="max-width:89.3%" loading="lazy" decoding="async" src="fig/n-1.svg" data-day="fig/n-1.svg" data-night="fig/n-1-night.svg" alt="柯尔莫哥洛夫前向与后向方程插图"></button><figcaption><b>图 54</b> 两条曲线在原点的斜率都等于 <span class="stop"><span class="math">2</span>．</span>到时刻 <span class="stop"><span class="math">\ln 2</span>，</span>纵坐标之差为 <span class="stop"><span class="math">3/4-7/12=1/6</span>．</span>这正是事件 <span class="math">\{\tau\le T,X_T=0\}</span> 的概率．</figcaption></figure>
<div class="folio" id="page-62" data-folio="62"><a href="#page-62">第 62 页</a></div>
<p>设状态空间为有限集 <span class="stop"><span class="math">S</span>．</span>记 <span class="math">P_{ij}(s,t)</span> 为链在时刻 <span class="math">s</span> 从 <span class="math">i</span> 出发，在时刻 <span class="math">t</span> 处于 <span class="math">j</span> 的概率．将 <span class="math">s</span> 与 <span class="math">t</span> 分开书写，可以分别考察两个端点的变化．由马尔可夫性，在中间时刻 <span class="math">r</span> 按状态分类可得</p>
<div class="named lineeq"><span class="ename">转移矩阵的乘法</span><div class="math display">P(s,t)=P(s,r)P(r,t),\quad s\le r\le t.</div><span class="number">(99)</span></div>
<p>设速率矩阵 <span class="math">Q(t)</span> 连续，短时展开 <span class="math">P(t,t+h)=I+hQ(t)+o(h)</span> 在有界时间区间上一致成立．矩阵 <span class="math">Q(t)</span> 称为<strong>生成元</strong>，每行元素之和均为零．</p>
<figure><button type="button" class="drawing" aria-label="放大柯尔莫哥洛夫前向与后向方程插图"><img width="846" height="354" style="max-width:81.7%" loading="lazy" decoding="async" src="fig/n-2.svg" data-day="fig/n-2.svg" data-night="fig/n-2-night.svg" alt="柯尔莫哥洛夫前向与后向方程插图"></button><figcaption><b>图 55</b> 红色短区间内的转移矩阵只写到 <span class="math">h</span> 的一次项．末段的矩阵乘在右侧，首段的矩阵乘在左侧．</figcaption></figure>
<h4>终点随时间变化</h4>
<p>固定 <span class="stop"><span class="math">s</span>，</span>由 <span class="math">P(s,t+h)=P(s,t)P(t,t+h)</span> 得</p>
<div class="math display">\frac{P(s,t+h)-P(s,t)}h=P(s,t)\frac{P(t,t+h)-I}h .</div>
<div class="named mainformula"><span class="ename">前向方程</span><div class="math display">\partial_tP(s,t)=P(s,t)Q(t),\qquad P(s,s)=I.</div><span class="number">(100)</span></div>
<h4>起点随时间变化</h4>
<p>固定 <span class="stop"><span class="math">t</span>，</span>由 <span class="math">P(s,t)=P(s,s+h)P(s+h,t)</span> 得</p>
<div class="math display">\frac{P(s+h,t)-P(s,t)}h=-\frac{P(s,s+h)-I}hP(s+h,t).</div>
<div class="named mainformula"><span class="ename">后向方程</span><div class="math display">\partial_s P(s,t)=-Q(s)P(s,t),\qquad P(t,t)=I.</div><span class="number">(101)</span></div>
<p>短时展开和矩阵乘法保证 <span class="math">P</span> 对两个端点连续．在内点把同样的分解用于左侧长为 <span class="math">h</span> 的区间，所得左导数与右导数相同．后向方程中的负号来自起点后移时转移区间的缩短．</p>
<div class="folio" id="page-63" data-folio="63"><a href="#page-63">第 63 页</a></div>
<h3>时间齐次情形与矩阵指数</h3>
<p>若转移概率只依赖于间隔 <span class="stop"><span class="math">r=t-s</span>，</span>可记 <span class="stop"><span class="math">P(s,t)=P(r)</span>，</span>此时 <span class="math">Q</span> 为常矩阵．由于 <span class="math">\partial_t r=1</span>，<span class="math">\partial_s r=-1</span>，前页的两个方程分别化为</p>
<div class="math display">\textcolor{cobalt}{P'(r)=P(r)Q},\qquad \textcolor{violet}{P'(r)=QP(r)},\qquad P(0)=I .</div>
<p>因此，对时间间隔 <span class="math">r</span> 求导时，两式的符号相同．由 <span class="math">P(r+h)=P(r)P(h)</span> 及 <span class="stop"><span class="math">P(0)=I</span>，</span>称 <span class="math">(P(r))_{r\ge0}</span> 为转移半群．</p>
<div class="named mainformula"><span class="ename">矩阵指数</span><div class="math display">P(r)=e^{rQ}=\sum_{k=0}^\infty\frac{r^k Q^k}{k!}.</div><span class="number">(102)</span></div>
<p>该级数在任一有界区间上绝对一致收敛，导数级数也一样．逐项求导即得上述两个方程．若 <span class="stop"><span class="math">F'=FQ</span>，</span><span class="stop"><span class="math">F(0)=I</span>，</span>则 <span class="math">F(r)e^{-rQ}</span> 的导数为零，故 <span class="stop"><span class="math">F(r)=e^{rQ}</span>．</span>这也证明了解的唯一性．</p>
<p>由匀化法，取 <span class="math">\lambda&gt;0</span> 且 <span class="math">\lambda\ge\max_i(-Q_{ii})</span>，令 <span class="math">U=I+Q/\lambda</span>．矩阵 <span class="math">I</span> 与 <span class="math">U</span> 可交换，因此</p>
<div class="math display">e^{rQ}=e^{-\lambda r}e^{\lambda rU} =\sum_{k=0}^\infty e^{-\lambda r}\frac{(\lambda r)^k}{k!}U^k .</div>
<p>右端为随机矩阵 <span class="math">U^k</span> 按泊松概率加权的平均，故各元素非负，每行之和为 <span class="stop"><span class="math">1</span>．</span></p>
<h3>两个特征值</h3>
<p>在本讲的例子中，<span class="math">Q</span> 的特征值为 <span class="stop"><span class="math">0,-3</span>．</span>平稳分布 <span class="math">\pi=(1/3,2/3)</span> 满足 <span class="stop"><span class="math">\pi Q=0</span>．</span>令矩阵 <span class="math">\Pi</span> 的两行都等于 <span class="stop"><span class="math">\pi</span>，</span>则</p>
<div class="math display">Q=\begin{pmatrix}-2&amp;2\\1&amp;-1\end{pmatrix}=-3(I-\Pi),\quad \Pi^2=\Pi,\quad (I-\Pi)^2=I-\Pi .</div>
<p>将 <span class="math">Q^k=(-3)^k(I-\Pi)</span>（<span class="stop"><span class="math">k\ge1</span>）</span>代入指数级数，得到</p>
<div class="named lineeq"><span class="ename">转移矩阵</span><div class="math display">P(r)=\Pi+e^{-3r}(I-\Pi).</div><span class="number">(103)</span></div>
<figure><button type="button" class="drawing" aria-label="放大柯尔莫哥洛夫前向与后向方程插图"><img width="1020" height="198" style="max-width:98.6%" loading="lazy" decoding="async" src="fig/n-3.svg" data-day="fig/n-3.svg" data-night="fig/n-3-night.svg" alt="柯尔莫哥洛夫前向与后向方程插图"></button><figcaption><b>图 56</b> 取 <span class="stop"><span class="math">T=\ln 2</span>．</span>每幅图的两条色带分别表示从 <span class="math">0</span> 和 <span class="math">1</span> 出发的分布．两行中蓝色部分的长度之差依次为 <span class="stop"><span class="math">1,1/2,1/8,0</span>，</span>最后一幅表示极限．</figcaption></figure>
<div class="folio" id="page-64" data-folio="64"><a href="#page-64">第 64 页</a></div>
<h3>给定初始分布与给定终值</h3>
<p>设 <span class="math">p(0)</span> 是初始分布，<span class="math">f</span> 是定义在状态空间上的实函数．用行向量表示分布，列向量表示函数．固定时刻 <span class="stop"><span class="math">T</span>，</span>记</p>
<div class="math display">p_j(t)=\P(X_t=j),\qquad u_i(t)=\E[f(X_T)\mid X_t=i].</div>
<p>在到达概率为零的状态上，约定 <span class="math">u_i(t)</span> 为从该时刻该状态出发的期望．对 <span class="math">p(t)=p(0)P(0,t)</span> 和 <span class="math">u(t)=P(t,T)f</span> 分别求导，得到</p>
<div class="named mainformula"><span class="ename">初值问题</span><div class="math display">p'(t)=p(t)Q(t),\qquad p(0)\ \text{给定}.</div><span class="number">(104)</span></div>
<div class="named mainformula"><span class="ename">终值问题</span><div class="math display">u'(t)=-Q(t)u(t),\qquad u(T)=f.</div><span class="number">(105)</span></div>
<p>前向方程按到达状态 <span class="math">j</span> 汇总概率的流入与流出．后向方程固定当前状态 <span class="stop"><span class="math">i</span>，</span>考察改从其他状态出发时，终值的期望相差多少．以 <span class="math">q_{ij}</span> 表示 <span class="math">Q(t)</span> 的元素，则</p>
<div class="math display">\begin{aligned} p'_j(t)&amp;=\sum_{i\ne j}p_i(t)q_{ij}-p_j(t)\sum_{k\ne j}q_{jk},\\ -u'_i(t)&amp;=\sum_{j\ne i}q_{ij}\bigl(u_j(t)-u_i(t)\bigr). \end{aligned}</div>
<p>由于 <span class="math">Q(t)</span> 的每行之和为零，<span class="math">\sum_j p'_j(t)=0</span>，常数函数也满足 <span class="math">Q(t)\mathbf 1=0</span>．</p>
<h3>中间时刻的条件期望</h3>
<p>取 <span class="math">f=(0,1)^{\mathsf T}</span>，则 <span class="math">u_i(t)</span> 是从 <span class="math">i</span> 出发到时刻 <span class="math">T</span> 处于 <span class="math">1</span> 的概率．在两状态齐次链中取 <span class="math">T=\ln 2</span> 和 <span class="stop"><span class="math">t=T/3</span>，</span>有 <span class="stop"><span class="math">e^{-3t}=1/2</span>，</span><span class="math">e^{-3(T-t)}=1/4</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大柯尔莫哥洛夫前向与后向方程插图"><img width="975" height="240" style="max-width:94.2%" loading="lazy" decoding="async" src="fig/n-4.svg" data-day="fig/n-4.svg" data-night="fig/n-4-night.svg" alt="柯尔莫哥洛夫前向与后向方程插图"></button><figcaption><b>图 57</b> 按中间状态分组，终点为 <span class="math">1</span> 的概率等于 <span class="stop"><span class="math">1/3+1/4=7/12</span>．</span>两项分别是 <span class="math">\P(X_t=i,X_T=1)</span> 在 <span class="math">i=0,1</span> 时的值．</figcaption></figure>
<p>对任意中间时刻 <span class="stop"><span class="math">t</span>，</span>由乘法求导法则，</p>
<div class="math display">\frac{d}{dt}\{p(t)u(t)\}=p(t)Q(t)u(t)-p(t)Q(t)u(t)=0.</div>
<p>因此 <span class="math">p(0)u(0)=p(t)u(t)=p(T)f</span>，这是全期望公式的矩阵形式．</p>
<div class="folio" id="page-65" data-folio="65"><a href="#page-65">第 65 页</a></div>
<h3>随时间改变的跃迁速率</h3>
<p>设两个时间段的长度均为 <span class="stop"><span class="math">L=\ln 2</span>．</span>第一段只允许从 <span class="math">0</span> 跳到 <span class="stop"><span class="math">1</span>，</span>第二段只允许从 <span class="math">1</span> 跳到 <span class="stop"><span class="math">0</span>，</span>两段的跳跃速率均为 <span class="stop"><span class="math">1</span>．</span>相应的生成元为</p>
<div class="math display">Q_A=\begin{pmatrix}-1&amp;1\\0&amp;0\end{pmatrix},\qquad Q_B=\begin{pmatrix}0&amp;0\\1&amp;-1\end{pmatrix}.</div>
<p>每段内一个状态为吸收态，从另一个状态出发不跳跃的概率为 <span class="stop"><span class="math">e^{-L}=1/2</span>．</span>故</p>
<div class="math display">A=e^{LQ_A}=\begin{pmatrix}1/2&amp;1/2\\0&amp;1\end{pmatrix}, \qquad B=e^{LQ_B}=\begin{pmatrix}1&amp;0\\1/2&amp;1/2\end{pmatrix}.</div>
<figure><button type="button" class="drawing" aria-label="放大柯尔莫哥洛夫前向与后向方程插图"><img width="990" height="306" style="max-width:95.7%" loading="lazy" decoding="async" src="fig/n-5.svg" data-day="fig/n-5.svg" data-night="fig/n-5-night.svg" alt="柯尔莫哥洛夫前向与后向方程插图"></button><figcaption><b>图 58</b> 初始状态是 <span class="stop"><span class="math">0</span>．</span>色带下方的数值为处于状态 <span class="math">1</span> 的概率，即绿色所占比例．</figcaption></figure>
<p>先按 <span class="math">A</span> 再按 <span class="math">B</span> 转移，进入 <span class="math">1</span> 的概率为 <span class="stop"><span class="math">1/2</span>，</span>其中一半留在 <span class="stop"><span class="math">1</span>．</span>若顺序相反，第一段链始终停在 <span class="stop"><span class="math">0</span>，</span>第二段结束时处于 <span class="math">1</span> 的概率为 <span class="stop"><span class="math">1/2</span>．</span></p>
<div class="named lineeq"><span class="ename">两种次序</span><div class="math display">AB=\begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix} \quad BA=\begin{pmatrix}1/2&amp;1/2\\1/4&amp;3/4\end{pmatrix}.</div><span class="number">(106)</span></div>
<p>两种次序的生成元积分均为 <span class="stop"><span class="math">L(Q_A+Q_B)</span>，</span>所得转移矩阵不同．当生成元分段为常数时，可在各段内求解，再按时间次序将转移矩阵相乘．</p>
<h3 class="tasks" id="tasks-n">习题<a href="#page-94">查看解答</a></h3>
<div class="question" id="task-n-1"><a href="#answer-n-1" aria-label="第 1 题解答">1</a><div>在本讲最初的两状态链中，求 <span class="math">u_0(t)</span> 和 <span class="stop"><span class="math">u_1(t)</span>，</span>终值为 <span class="math">f=(0,1)^{\mathsf T}</span>．计算两者之差并验证后向方程．</div></div>
<div class="question" id="task-n-2"><a href="#answer-n-2" aria-label="第 2 题解答">2</a><div>仍从 <span class="math">0</span> 出发，取 <span class="stop"><span class="math">T=\ln 2</span>，</span><span class="stop"><span class="math">t=T/3</span>．</span>求给定 <span class="math">X_T=1</span> 时 <span class="math">X_t=0</span> 的条件概率，并与 <span class="math">u_0(t)</span> 比较．</div></div>
<div class="question" id="task-n-3"><a href="#answer-n-3" aria-label="第 3 题解答">3</a><div>设状态 <span class="math">1</span> 的累计停留时间为 <span class="math">H_T=\int_0^T\ind{\{X_s=1\}}\,ds</span>．从 <span class="math">0</span> 出发，求 <span class="math">\E H_T</span> 及 <span class="math">\E H_T/T</span> 在 <span class="math">T</span> 趋于无穷时的极限．</div></div>
<div class="try"><a href="../../labs/stochastic-processes/">随机过程实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-57">连续时间马尔可夫链</a>
<a class="next" href="#page-66">扩散过程与概率密度</a>
</div></section>
<section id="chapter-66" data-title="扩散过程与概率密度" class="chapter lecture" style="--day:#93287D;--night:#F5A8E7">
<div id="page-66" class="banner" data-folio="66" style="background-image:url(banners/o.webp)"><p>随机过程篇　·　66 至 71 页</p><h2>扩散过程与概率密度</h2></div>
<div class="bodytext">
<p>在直线上作对称随机游走，每步长为 <span class="stop"><span class="math">h</span>，</span>每次向左或向右的概率各为 <span class="stop"><span class="math">1/2</span>，</span>各步独立．走 <span class="math">n</span> 步以后的位移方差为 <span class="stop"><span class="math">nh^2</span>．</span>步长减半，要使位移方差不变，步数须增加到原来的四倍．</p>
<p>设 <span class="math">N_+(t)</span> 和 <span class="math">N_-(t)</span> 分别为截至时刻 <span class="math">t</span> 向右和向左的跳跃次数．令二者为相互独立的泊松过程，速率均为 <span class="stop"><span class="math">1/(2h^2)</span>．</span>每个过程在长度为 <span class="math">t</span> 的时间段内的增量服从均值为 <span class="math">t/(2h^2)</span> 的泊松分布，不相交时间段上的增量相互独立．从原点出发，位置为</p>
<div class="named lineeq"><span class="ename">格点上的位置</span><div class="math display">X_t^{(h)}=h\bigl(N_+(t)-N_-(t)\bigr).</div><span class="number">(107)</span></div>
<p>泊松分布的方差等于均值．由独立性，<span class="math">\E X_t^{(h)}=0</span>，而 <span class="math">\Var(X_t^{(h)})=h^2\cdot t/h^2=t</span>．取 <span class="stop"><span class="math">t=1</span>，</span>步长从 <span class="math">1/2</span> 减到 <span class="stop"><span class="math">1/4</span>，</span>平均跳跃次数从 <span class="math">4</span> 增至 <span class="stop"><span class="math">16</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大扩散过程与概率密度插图"><img width="1062" height="285" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/o-1.svg" data-day="fig/o-1.svg" data-night="fig/o-1-night.svg" alt="扩散过程与概率密度插图"></button><figcaption><b>图 59</b> 每个矩形的宽度为 <span class="stop"><span class="math">h</span>，</span>高度为 <span class="math">\P(X_1^{(h)}=kh)/h</span>，面积为该格点的概率．红线是标准正态密度．两图只画出 <span class="math">|kh|\le3</span> 的格点．</figcaption></figure>
<p>位置为零的充要条件是向左和向右的跳跃次数相等．记 <span class="math">\lambda=t/(2h^2)</span>，对所有可能的相同次数求和，得</p>
<div class="named lineeq"><span class="ename">原点的概率</span><div class="math display">\P(X_t^{(h)}=0)=e^{-2\lambda}\sum_{j=0}^\infty\frac{\lambda^{2j}}{(j!)^2}.</div><span class="number">(108)</span></div>
<p>设 <span class="math">N</span> 服从均值为 <span class="math">\lambda</span> 的泊松分布．由指数函数的幂级数，<span class="math">\E z^N=e^{\lambda(z-1)}</span>．分别取 <span class="math">z=e^{i\xi h}</span> 和 <span class="math">z=e^{-i\xi h}</span>，两式相乘，得到位移的特征函数．</p>
<div class="named mainformula"><span class="ename">特征函数</span><div class="math display">\E e^{i\xi X_t^{(h)}}=\exp\!\left[\frac{t}{h^2}(\cos(\xi h)-1)\right].</div><span class="number">(109)</span></div>
<p>对固定的 <span class="stop"><span class="math">\xi</span>，</span><span class="math">\cos(\xi h)-1=-\xi^2h^2/2+O(h^4)</span>．故当 <span class="math">h</span> 趋于零时，特征函数趋于 <span class="math">e^{-t\xi^2/2}</span>．由莱维连续性定理，<span class="math">X_t^{(h)}</span> 的分布趋于 <span class="stop"><span class="math">N(0,t)</span>．</span></p>
<p>在任意有限个不相交的时间段上，各增量独立，联合特征函数等于各自特征函数的乘积．逐项取极限，再将增量相加，便得到任意有限个时刻位置的联合分布极限．</p>
<div class="folio" id="page-67" data-folio="67"><a href="#page-67">第 67 页</a></div>
<p>一维<strong>标准布朗运动</strong> <span class="math">W_t</span> 从 <span class="math">W_0=0</span> 出发，样本路径以概率 <span class="math">1</span> 连续．不相交时间段上的增量相互独立，且 <span class="math">W_t-W_s</span> 服从 <span class="stop"><span class="math">N(0,t-s)</span>，</span>其中 <span class="stop"><span class="math">0\le s&lt;t</span>．</span>上一页证明了格点过程的有限维分布收敛到布朗运动的有限维分布．要证明路径空间上的弱收敛，还需控制短时间内路径的振荡，例如证明相应的紧性．</p>
<h3>从格点方程到热方程</h3>
<p>记 <span class="math">p_k(t)=\P(X_t^{(h)}=kh)</span>．在格点 <span class="math">kh</span> 处，概率从左右两个相邻点流入，又向两个相邻点流出．由两个方向的跳跃速率，前向方程为</p>
<div class="named lineeq"><span class="ename">相邻格点</span><div class="math display">p_k'(t)=\frac{p_{k-1}(t)-2p_k(t)+p_{k+1}(t)}{2h^2}.</div><span class="number">(110)</span></div>
<p>两边同除以 <span class="stop"><span class="math">h</span>，</span>得到矩形高度 <span class="math">p_k(t)/h</span> 的演化方程．将右端的三个高度换成光滑函数 <span class="math">\rho(t,x)</span> 在 <span class="math">x-h,x,x+h</span> 处的值，泰勒展开后得到 <span class="math">\tfrac12\partial_{xx}\rho+O(h^2)</span>．这是差分算子的形式极限，假定四阶空间导数局部有界．差分算子的计算本身并未证明矩形高度收敛．</p>
<p>布朗运动的密度可由增量分布直接写出．从 <span class="math">x_0</span> 出发，<span class="math">x_0+W_t</span> 在 <span class="math">t&gt;0</span> 时的密度是热方程的基本解，称为<strong>热核</strong>．</p>
<div class="named mainformula"><span class="ename">热核</span><div class="math display">G_t(x-x_0)=\frac{1}{\sqrt{2\pi t}}\exp\!\left[-\frac{(x-x_0)^2}{2t}\right].</div><span class="number">(111)</span></div>
<figure><button type="button" class="drawing" aria-label="放大扩散过程与概率密度插图"><img width="894" height="282" style="max-width:86.4%" loading="lazy" decoding="async" src="fig/o-2.svg" data-day="fig/o-2.svg" data-night="fig/o-2-night.svg" alt="扩散过程与概率密度插图"></button><figcaption><b>图 60</b> 初始位置为零．时间扩大为四倍，标准差增至两倍，峰值减半．每条曲线下的总面积均为 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<p>令 <span class="stop"><span class="math">z=x-x_0</span>．</span>直接求导可得 <span class="math">\partial_tG_t(z)=(z^2/t^2-1/t)G_t(z)/2=\tfrac12\partial_{zz}G_t(z)</span>．初始分布是集中在 <span class="math">x_0</span> 的单位点质量．对任意有界连续函数 <span class="stop"><span class="math">f</span>，</span>由路径连续性和支配收敛定理，当 <span class="math">t</span> 从右侧趋于零时，<span class="math">\E f(x_0+W_t)</span> 趋于 <span class="stop"><span class="math">f(x_0)</span>．</span></p>
<h4>布朗运动的二次变差</h4>
<p>将 <span class="math">[0,t]</span> 等分为 <span class="math">n</span> 段，记各段增量为 <span class="stop"><span class="math">\Delta W_j</span>．</span>每个增量服从 <span class="stop"><span class="math">N(0,t/n)</span>，</span>故平方的均值为 <span class="stop"><span class="math">t/n</span>，</span>方差为 <span class="stop"><span class="math">2(t/n)^2</span>．</span>由独立性，<span class="math">\sum_j(\Delta W_j)^2</span> 的均值为 <span class="stop"><span class="math">t</span>，</span>方差为 <span class="stop"><span class="math">2t^2/n</span>．</span>因此平方和在均方意义下趋于 <span class="stop"><span class="math">t</span>．</span>这正是随机微分中须保留二阶项的原因．</p>
<div class="folio" id="page-68" data-folio="68"><a href="#page-68">第 68 页</a></div>
<p>在时间长度为 <span class="math">h</span> 的区间内，过程 <span class="math">X_t=x_0+bt+\sigma W_t</span> 的位移均值为 <span class="stop"><span class="math">bh</span>，</span>标准差为 <span class="math">|\sigma|\sqrt h</span>．若 <span class="stop"><span class="math">b=1</span>，</span><span class="stop"><span class="math">\sigma=2</span>，</span>将 <span class="math">h</span> 从 <span class="math">1</span> 减为 <span class="stop"><span class="math">1/4</span>，</span>均值从 <span class="math">1</span> 减为 <span class="stop"><span class="math">1/4</span>，</span>标准差仅减半．</p>
<h3>漂移与局部方差</h3>
<p>允许漂移系数 <span class="math">b</span> 和扩散系数 <span class="math">\sigma</span> 随时间和位置变化，记 <span class="stop"><span class="math">a=\sigma^2</span>．</span>在实轴上考虑一维伊藤扩散</p>
<div class="named mainformula"><span class="ename">随机微分方程</span><div class="math display">dX_t=b(t,X_t)\,dt+\sigma(t,X_t)\,dW_t.</div><span class="number">(112)</span></div>
<p>这里 <span class="math">X_0</span> 平方可积且与布朗运动独立．设系数连续，在各有限时段内对空间变量一致满足全局利普希茨条件，且至多线性增长．由存在唯一性定理，方程有唯一强解．微分式的含义是</p>
<div class="named lineeq"><span class="ename">积分形式</span><div class="math display">X_t=X_0+\int_0^t b(r,X_r)\,dr+\int_0^t\sigma(r,X_r)\,dW_r.</div><span class="number">(113)</span></div>
<p>右端最后一项是伊藤积分．对这里的均方连续被积过程 <span class="math">H_r=\sigma(r,X_r)</span>，它是左端点和 <span class="math">\sum_j H_{t_j}(W_{t_{j+1}}-W_{t_j})</span> 在分割的最大步长趋于零时的均方极限．每个系数只依赖初值与截至 <span class="math">t_j</span> 的布朗运动，和未来增量独立．因此各项均值为零，不同项的乘积均值也为零．取极限得到</p>
<div class="named lineeq"><span class="ename">伊藤等距公式</span><div class="math display">\E\left(\int_0^t H_r\,dW_r\right)^2=\int_0^t\E[H_r^2]\,dr.</div><span class="number">(114)</span></div>
<h3>扩散过程的生成元</h3>
<p>记 <span class="math">\E_{t,x}</span> 为从时刻 <span class="stop"><span class="math">t</span>、</span>位置 <span class="math">x</span> 出发的期望．对光滑且在某个有界区间外恒为零的函数 <span class="stop"><span class="math">f</span>，</span>生成元表示 <span class="math">\E_{t,x}f(X_{t+h})</span> 在 <span class="math">h=0</span> 处的右导数．</p>
<div class="named mainformula"><span class="ename">生成元</span><div class="math display">L_tf(x)=b(t,x)f'(x)+\tfrac12 a(t,x)f''(x).</div><span class="number">(115)</span></div>
<p>这里引用伊藤公式．沿着解的路径，<span class="math">df(X_r)</span> 的时间项为 <span class="math">(L_rf)(X_r)\,dr</span>，随机项为 <span class="math">f'(X_r)\sigma(r,X_r)\,dW_r</span>．后者的积分期望为零，故</p>
<div class="named lineeq"><span class="ename">期望增量</span><div class="math display">\E_{t,x}f(X_{t+h})-f(x)=\int_t^{t+h}\E_{t,x}[(L_rf)(X_r)]\,dr.</div><span class="number">(116)</span></div>
<p>除以 <span class="math">h</span> 再取极限即得 <span class="stop"><span class="math">L_tf(x)</span>．</span>从固定点 <span class="math">x</span> 出发，线性增长条件保证解在有限时段内四阶矩有界，故对 <span class="math">f(y)=y-x</span> 和 <span class="stop"><span class="math">(y-x)^2</span>，</span>伊藤积分也平方可积．由此得位移的均值和二阶矩分别为 <span class="math">bh+o(h)</span> 和 <span class="stop"><span class="math">ah+o(h)</span>．</span>均值的平方为 <span class="stop"><span class="math">O(h^2)</span>，</span>故方差也是 <span class="stop"><span class="math">ah+o(h)</span>．</span></p>
<div class="folio" id="page-69" data-folio="69"><a href="#page-69">第 69 页</a></div>
<p>在有限状态空间中，<span class="math">pQf</span> 可以先算 <span class="stop"><span class="math">Qf</span>，</span>也可以先算 <span class="stop"><span class="math">pQ</span>．</span>对扩散过程，期望由积分给出，生成元是微分算子．设 <span class="math">X_t</span> 在 <span class="math">t&gt;0</span> 时有密度 <span class="stop"><span class="math">\rho(t,x)</span>．</span>对光滑且具有紧支集的 <span class="stop"><span class="math">f</span>，</span>即在有界区间外恒为零的光滑函数，期望增量公式给出</p>
<div class="named lineeq"><span class="ename">弱形式</span><div class="math display">\frac{d}{dt}\int_{\R}f\rho\,dx =\int_{\R}\bigl(bf'+\tfrac12af''\bigr)\rho\,dx.</div><span class="number">(117)</span></div>
<p>式中 <span class="math">b,a,\rho</span> 均在 <span class="math">(t,x)</span> 处取值．以下假定 <span class="math">\partial_t\rho</span>、<span class="math">\partial_x(b\rho)</span> 与 <span class="math">\partial_{xx}(a\rho)</span> 等所需导数连续．一阶项作一次分部积分，二阶项作两次分部积分．由于 <span class="math">f</span> 在充分远处恒为零，边界项消失．</p>
<div class="named lineeq"><span class="ename">分部积分</span><div class="math display">\begin{aligned} \int_{\R} f'b\rho\,dx&amp;=-\int_{\R} f\,\partial_x(b\rho)\,dx,\\ \int_{\R} f''a\rho\,dx&amp;=-\int_{\R} f'\,\partial_x(a\rho)\,dx =\int_{\R}f\,\partial_{xx}(a\rho)\,dx. \end{aligned}</div><span class="number">(118)</span></div>
<p>将两式代入弱形式，可知 <span class="math">\partial_t\rho</span> 与下式右端分别乘以任意测试函数 <span class="math">f</span> 后的积分相同．由连续性，二者逐点相等，得福克与普朗克方程（Fokker–Planck equation）．</p>
<div class="named mainformula"><span class="ename">前向方程</span><div class="math display">\partial_t\rho=L_t^*\rho=-\partial_x(b\rho)+\tfrac12\partial_{xx}(a\rho).</div><span class="number">(119)</span></div>
<p>这里 <span class="math">L_t^*</span> 是关于 <span class="math">dx</span> 的形式伴随算子．若 <span class="math">a</span> 随位置变化，二阶导数要作用于乘积 <span class="stop"><span class="math">a\rho</span>．</span>仅由随机微分方程有解不能保证存在光滑密度，例如 <span class="math">b=\sigma=0</span> 且初值固定时，分布始终是点质量．</p>
<h3>给定终值的后向方程</h3>
<p>固定终止时刻 <span class="math">T</span> 和终值函数 <span class="stop"><span class="math">g</span>，</span>令 <span class="math">u(s,x)=\E_{s,x}g(X_T)</span>．由马尔可夫性，<span class="math">u(s,x)=\E_{s,x}u(s+h,X_{s+h})</span>，其中 <span class="math">0&lt;h&lt;T-s</span>．设 <span class="math">u</span> 的一阶时间导数和一、二阶空间导数连续，且至多呈多项式增长．对 <span class="math">u(r,X_r)</span> 用含时间变量的伊藤公式，再取期望，得</p>
<div class="named lineeq"><span class="ename">期望不变</span><div class="math display">0=\int_s^{s+h}\E_{s,x}[(\partial_r u+L_r u)(r,X_r)]\,dr.</div><span class="number">(120)</span></div>
<p>除以 <span class="math">h</span> 后令 <span class="math">h</span> 趋于零，就得到</p>
<div class="named mainformula"><span class="ename">后向方程</span><div class="math display">\partial_su+L_su=0,\qquad u(T,x)=g(x).</div><span class="number">(121)</span></div>
<p>若各项可积，允许在积分号下求导，且边界项消失，则<span class="math">\int_\R u(s,x)\rho(s,x)\,dx</span> 的导数为 <span class="math">\int_\R(-\rho L_su+u L_s^*\rho)\,dx=0</span>．因此在任意中间时刻对 <span class="math">u</span> 求平均，均得到终值期望 <span class="stop"><span class="math">\E g(X_T)</span>．</span></p>
<div class="folio" id="page-70" data-folio="70"><a href="#page-70">第 70 页</a></div>
<p>将前向方程写成守恒形式 <span class="math">\partial_t\rho=-\partial_x J</span>，其中 <span class="math">J</span> 称为<strong>概率流</strong>，向右为正．在区间 <span class="math">[\ell,r]</span> 上积分，得到</p>
<div class="named mainformula"><span class="ename">区间内的概率</span><div class="math display">\frac{d}{dt}\int_\ell^r \rho(t,x)\,dx =J(t,\ell)-J(t,r).</div><span class="number">(122)</span></div>
<div class="named lineeq"><span class="ename">概率流</span><div class="math display">J=b\rho-\tfrac12\partial_x(a\rho).</div><span class="number">(123)</span></div>
<p>对从零出发的标准布朗运动，<span class="math">J(t,x)=-\tfrac12\partial_xG_t(x)=xG_t(x)/(2t)</span>．在 <span class="math">[-1,1]</span> 两端，概率均向外流出．区间内概率的变化率为 <span class="stop"><span class="math">-G_t(1)/t</span>，</span>当 <span class="math">t=1</span> 时约为 <span class="stop"><span class="math">-0.242</span>．</span></p>
<h3>反射边界与吸收边界</h3>
<p>若过程限制在有限区间内，还须指定到达端点后的行为．以下考虑端点附近系数光滑且 <span class="math">a&gt;0</span> 的情形．反射边界禁止概率穿过端点，故 <span class="stop"><span class="math">J=0</span>．</span>若两端均反射，区间内的总概率不变．</p>
<p>若到达端点就终止过程，则吸收边界处取 <span class="stop"><span class="math">\rho=0</span>．</span>此时内部密度的积分是尚未被吸收的概率．若将已被吸收的路径记在端点，则还须计入端点处的概率质量．</p>
<h4>变系数扩散</h4>
<p>设区间为 <span class="stop"><span class="math">[0,1]</span>，</span>两端反射，内部系数为 <span class="stop"><span class="math">b=0</span>、</span><span class="stop"><span class="math">a(x)=(1+x)^2</span>．</span>平稳密度 <span class="math">\pi</span> 与时间无关，故 <span class="math">J</span> 为空间常数．由边界条件，这个常数为零．于是 <span class="stop"><span class="math">(a\pi)'=0</span>，</span>即 <span class="math">\pi(x)=C/(1+x)^2</span>．由于 <span class="math">\int_0^1(1+x)^{-2}dx=1/2</span>，得 <span class="stop"><span class="math">C=2</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大扩散过程与概率密度插图"><img width="990" height="288" style="max-width:95.7%" loading="lazy" decoding="async" src="fig/o-3.svg" data-day="fig/o-3.svg" data-night="fig/o-3-night.svg" alt="扩散过程与概率密度插图"></button><figcaption><b>图 61</b> 左图为单位时间的局部方差，右图为平稳密度．两者的乘积恒为 <span class="stop"><span class="math">2</span>．</span>平稳时，左半区间的概率为 <span class="stop"><span class="math">2/3</span>，</span>右半区间的概率为 <span class="stop"><span class="math">1/3</span>．</span></figcaption></figure>
<p>若误将概率流的第二项写成 <span class="stop"><span class="math">-a\pi'/2</span>，</span>就会得到均匀密度．将 <span class="math">\pi=1</span> 代入原式，得 <span class="stop"><span class="math">J(x)=-(1+x)</span>，</span>不满足反射边界条件．</p>
<p>对后向方程，反射端点要求 <span class="math">\partial_xu=0</span>．事实上，分部积分留下的边界项是 <span class="math">[uJ+\tfrac12 a\rho\,\partial_xu]_\ell^r</span>．反射时两项分别为零．若在端点终止且终止后收益为零，则取 <span class="stop"><span class="math">u=\rho=0</span>，</span>两项也都为零．</p>
<div class="folio" id="page-71" data-folio="71"><a href="#page-71">第 71 页</a></div>
<p>在整条实轴上，指向原点的线性漂移也能产生平稳分布．考虑奥恩斯坦与乌伦贝克过程，简称 OU 过程，初始位置为 <span class="stop"><span class="math">x_0</span>．</span></p>
<div class="named mainformula"><span class="ename">OU 过程</span><div class="math display">dX_t=-X_t\,dt+\sqrt2\,dW_t,\qquad X_0=x_0.</div><span class="number">(124)</span></div>
<p>乘以积分因子 <span class="stop"><span class="math">e^t</span>，</span>利用乘积公式得 <span class="math">d(e^t X_t)=\sqrt2\,e^t\,dW_t</span>．因此</p>
<div class="named lineeq"><span class="ename">显式解</span><div class="math display">X_t=e^{-t}x_0+\sqrt2\int_0^t e^{-(t-r)}\,dW_r.</div><span class="number">(125)</span></div>
<p>被积函数是确定的，积分的近似和是独立正态增量的线性组合．由均方收敛和伊藤等距公式，随机项为均值为零的正态变量，其方差为 <span class="math">2\int_0^t e^{-2(t-r)}\,dr=1-e^{-2t}</span>．</p>
<div class="named lineeq"><span class="ename">转移分布</span><div class="math display">X_t\mid X_0=x_0\ \sim\ N(e^{-t}x_0,\,1-e^{-2t}).</div><span class="number">(126)</span></div>
<figure><button type="button" class="drawing" aria-label="放大扩散过程与概率密度插图"><img width="1014" height="294" style="max-width:98.0%" loading="lazy" decoding="async" src="fig/o-4.svg" data-day="fig/o-4.svg" data-night="fig/o-4-night.svg" alt="扩散过程与概率密度插图"></button><figcaption><b>图 62</b> 从 <span class="math">2</span> 出发，时刻 <span class="math">\log 2</span> 和 <span class="math">\log 4</span> 的均值分别为 <span class="math">1</span> 和 <span class="stop"><span class="math">1/2</span>，</span>方差分别为 <span class="math">3/4</span> 和 <span class="stop"><span class="math">15/16</span>．</span>虚线标出各分布的均值．</figcaption></figure>
<p>当 <span class="math">t</span> 趋于无穷时，转移分布趋于 <span class="stop"><span class="math">N(0,1)</span>．</span>若初值本身服从 <span class="math">N(0,1)</span> 且与布朗运动独立，显式解中两项独立，方差之和为 <span class="math">e^{-2t}+1-e^{-2t}=1</span>．因此标准正态分布是不变分布．其密度满足 <span class="stop"><span class="math">\pi'=-x\pi</span>，</span>概率流 <span class="math">J=-x\pi-\pi'</span> 恒为零．</p>
<p>若 <span class="stop"><span class="math">x_0=2</span>，</span>在任意有限时刻 <span class="stop"><span class="math">t&gt;0</span>，</span>转移密度在 <span class="math">x=2e^{-t}</span> 处达到最大值．该处密度的空间导数为零，概率流为 <span class="math">-2e^{-t}\rho(t,2e^{-t})&lt;0</span>．</p>
<h3 class="tasks" id="tasks-o">习题<a href="#page-95">查看解答</a></h3>
<div class="question" id="task-o-1"><a href="#answer-o-1" aria-label="第 1 题解答">1</a><div>设向右、向左的跳跃速率分别为 <span class="math">(1+h)/(2h^2)</span> 和 <span class="stop"><span class="math">(1-h)/(2h^2)</span>，</span><span class="stop"><span class="math">0&lt;h&lt;1</span>．</span>求从零出发时 <span class="math">X_t^{(h)}</span> 的均值、方差及 <span class="math">h</span> 趋于零时的分布极限．</div></div>
<div class="question" id="task-o-2"><a href="#answer-o-2" aria-label="第 2 题解答">2</a><div>设 <span class="math">dX_t=dt+2\,dW_t</span>．求 <span class="math">u(s,x)=\E_{s,x}[X_T^2]</span>，验证后向方程和终值条件．</div></div>
<div class="question" id="task-o-3"><a href="#answer-o-3" aria-label="第 3 题解答">3</a><div>将反射区间 <span class="math">[0,1]</span> 上的局部方差改为 <span class="stop"><span class="math">a(x)=1+x</span>，</span>仍取 <span class="stop"><span class="math">b=0</span>．</span>求平稳密度与平稳时落在左半区间的概率．</div></div>
</div><div class="turn">
<a class="prev" href="#page-61">柯尔莫哥洛夫前向与后向方程</a>
<a class="next" href="#page-72">扩散过程的时间反演</a>
</div></section>
<section id="chapter-72" data-title="扩散过程的时间反演" class="chapter lecture" style="--day:#075A94;--night:#7BCEFF">
<div id="page-72" class="banner" data-folio="72" style="background-image:url(banners/p.webp)"><p>随机过程篇　·　72 至 76 页</p><h2>扩散过程的时间反演</h2></div>
<div class="bodytext">
<p>一条马尔可夫链有两个状态 <span class="stop"><span class="math">0,1</span>．</span>从任一状态出发，下一步改变状态的概率都是 <span class="stop"><span class="math">1/4</span>．</span>若初始时处在状态 <span class="math">0</span> 的概率为 <span class="stop"><span class="math">3/4</span>，</span>则</p>
<div class="math display">p(0)=\bigl(\tfrac34,\tfrac14\bigr),\qquad P=\begin{pmatrix}3/4&amp;1/4\\1/4&amp;3/4\end{pmatrix},\qquad p(1)=\bigl(\tfrac{10}{16},\tfrac6{16}\bigr).</div>
<p>已知 <span class="stop"><span class="math">X_0=1</span>，</span>下一步处在状态 <span class="math">0</span> 的概率为 <span class="stop"><span class="math">1/4</span>．</span>已知 <span class="stop"><span class="math">X_1=1</span>，</span>上一步处在状态 <span class="math">0</span> 的概率为 <span class="stop"><span class="math">1/2</span>．</span>这两个条件概率分别由联合分布的一行和一列算出．</p>
<figure><button type="button" class="drawing" aria-label="放大扩散过程的时间反演插图"><img width="1092" height="318" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/p-1.svg" data-day="fig/p-1.svg" data-night="fig/p-1-night.svg" alt="扩散过程的时间反演插图"></button><figcaption><b>图 63</b> 每格代表 <span class="math">1/16</span> 的概率．已知 <span class="math">X_0=1</span> 时，四格中有一格表示 <span class="stop"><span class="math">10</span>．</span>已知 <span class="math">X_1=1</span> 时，六格中有三格表示 <span class="stop"><span class="math">01</span>．</span></figcaption></figure>
<p>将联合概率矩阵的每列除以该列的和，再转置，就得到反向转移矩阵．</p>
<div class="named lineeq"><span class="ename">联合分布与反向转移</span><div class="math display">\frac1{16}\begin{pmatrix}9&amp;3\\1&amp;3\end{pmatrix},\qquad \bar P=\begin{pmatrix}9/10&amp;1/10\\1/2&amp;1/2\end{pmatrix}.</div><span class="number">(127)</span></div>
<p>保持 <span class="math">P</span> 不变，将初始分布改为 <span class="stop"><span class="math">(1/2,1/2)</span>．</span>此时联合分布的每列之和都是 <span class="stop"><span class="math">1/2</span>，</span>反向转移矩阵等于 <span class="stop"><span class="math">P</span>．</span></p>
<h3>反向转移密度</h3>
<p>设马尔可夫过程 <span class="math">X_t</span> 在时刻 <span class="math">t</span> 的密度为 <span class="stop"><span class="math">\rho(t,x)</span>，</span>从 <span class="math">(r,y)</span> 到 <span class="math">(t,x)</span> 的转移密度为 <span class="stop"><span class="math">k_{r,t}(y,x)</span>．</span>固定 <span class="stop"><span class="math">T</span>，</span>令 <span class="stop"><span class="math">Y_s=X_{T-s}</span>．</span>当 <span class="math">s</span> 增加 <span class="math">h&gt;0</span> 时，原时刻 <span class="math">t=T-s</span> 减少 <span class="stop"><span class="math">h</span>．</span>当 <span class="math">h\le t</span> 时，对满足 <span class="math">\rho(t,x)&gt;0</span> 的几乎所有 <span class="stop"><span class="math">x</span>，</span>由贝叶斯公式得</p>
<div class="named mainformula"><span class="ename">时间反演</span><div class="math display">\bar k_{s,s+h}(x,y) =\frac{\rho(t-h,y)\,k_{t-h,t}(y,x)}{\rho(t,x)}.</div><span class="number">(128)</span></div>
<p>在任意时间划分上，把末时刻的密度 <span class="math">\rho(T,x)</span> 与各步反向转移密度相乘．相邻两步在中间时刻的密度相消，余下的是初始密度与各步正向转移密度的乘积．这正是各时刻的联合密度，因而 <span class="math">Y</span> 也是马尔可夫过程．</p>
<div class="folio" id="page-73" data-folio="73"><a href="#page-73">第 73 页</a></div>
<h3>布朗运动的反向漂移</h3>
<p>设 <span class="stop"><span class="math">X_t=X_0+W_t</span>，</span>其中 <span class="math">W</span> 是标准布朗运动，<span class="math">X_0\sim N(0,1)</span> 与 <span class="math">W</span> 独立．于是 <span class="math">X_1\sim N(0,2)</span>，<span class="math">X_2\sim N(0,3)</span>．给定 <span class="stop"><span class="math">X_1=y</span>，</span>则 <span class="math">X_2</span> 的条件分布是 <span class="stop"><span class="math">N(y,1)</span>．</span>反过来，给定 <span class="stop"><span class="math">X_2=3</span>，</span>则 <span class="math">X_1</span> 的条件密度与</p>
<div class="math display">\underbrace{\textcolor{cobalt}{e^{-y^2/4}}}_{\text{先验因子}}\; \underbrace{\textcolor{teal}{e^{-(3-y)^2/2}}}_{\text{似然因子}} =e^{-3/2}\,\textcolor{rust}{e^{-3(y-2)^2/4}}</div>
<p>成正比．配方后与 <span class="math">y</span> 无关的因子在归一化时消去，得到 <span class="stop"><span class="math">N(2,2/3)</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大扩散过程的时间反演插图"><img width="1056" height="330" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/p-2.svg" data-day="fig/p-2.svg" data-night="fig/p-2-night.svg" alt="扩散过程的时间反演插图"></button><figcaption><b>图 64</b> 蓝线以 <span class="math">0</span> 为中心，绿线以 <span class="math">3</span> 为中心．两者相乘再归一化得到红线．绿线对应的方差较小，条件均值 <span class="math">2</span> 离 <span class="math">3</span> 较近．</figcaption></figure>
<p>记 <span class="stop"><span class="math">q=1+t</span>．</span><span class="math">X_{t-h}</span> 的方差为 <span class="stop"><span class="math">q-h</span>，</span>随后增量的方差为 <span class="stop"><span class="math">h</span>．</span>配方得</p>
<div class="math display">\frac{y^2}{q-h}+\frac{(x-y)^2}{h} =\frac{x^2}q+\frac{q}{h(q-h)}\left(y-\frac{q-h}{q}x\right)^2 .</div>
<p>取 <span class="stop"><span class="math">T=2</span>，</span>则 <span class="stop"><span class="math">q=3-s</span>．</span>由上式读出 <span class="math">Y_{s+h}</span> 的条件均值和方差，得到</p>
<div class="named lineeq"><span class="ename">反向增量</span><div class="math display">\frac{\E[Y_{s+h}-Y_s\mid Y_s=x]}h=-\frac{x}{q},\quad \frac{\Var(Y_{s+h}\mid Y_s=x)}h=1-\frac h q.</div><span class="number">(129)</span></div>
<p>正向漂移为零，反向漂移为 <span class="stop"><span class="math">-x/(3-s)</span>，</span>两个方向的方差率均为 <span class="stop"><span class="math">1</span>．</span></p>
<div class="named mainformula"><span class="ename">反向扩散</span><div class="math display">dY_s=-\frac{Y_s}{3-s}\,ds+d\bar W_s,\qquad Y_0\sim N(0,3).</div><span class="number">(130)</span></div>
<p>这里 <span class="math">\bar W</span> 是与初值独立的标准布朗运动．为核对转移分布，由乘积求导法则得 <span class="math">d(Y_s/(3-s))=d\bar W_s/(3-s)</span>，所以</p>
<div class="math display">\frac{Y_{s+h}}{q-h}=\frac{Y_s}{q}+\int_s^{s+h}\frac{d\bar W_r}{3-r}.</div>
<p>积分与 <span class="math">Y_s</span> 独立，服从均值为零、方差为 <span class="math">1/(q-h)-1/q</span> 的正态分布．两边乘以 <span class="stop"><span class="math">q-h</span>，</span>就得到上面的条件均值和方差．</p>
<div class="folio" id="page-74" data-folio="74"><a href="#page-74">第 74 页</a></div>
<h3>从贝叶斯公式求反向生成元</h3>
<p>设实轴上的扩散过程满足 <span class="math">dX_t=b(t,X_t)\,dt+\sigma(t,X_t)\,dW_t</span>，记 <span class="stop"><span class="math">a=\sigma^2</span>．</span>假设在 <span class="math">[0,T]\times\R</span> 上，<span class="math">b,\sigma</span> 光滑有界，对 <span class="math">x</span> 一致满足利普希茨条件，<span class="math">a</span> 有正下界，密度 <span class="stop"><span class="math">\rho&gt;0</span>，</span>且 <span class="math">\partial_t\rho,\partial_x\rho,\partial_{xx}\rho</span> 连续．生成元及其伴随算子为</p>
<div class="math display">L_t g=bg'+\tfrac12 ag'',\qquad L_t^*u=-(bu)'+\tfrac12(au)''.</div>
<p>撇号表示对空间求导．记 <span class="math">\rho_t=\rho(t,\cdot)</span>，则 <span class="math">\partial_t\rho_t=L_t^*\rho_t</span>．</p>
<p>取光滑紧支集函数 <span class="stop"><span class="math">f,g</span>，</span>固定 <span class="stop"><span class="math">s</span>，</span>令 <span class="stop"><span class="math">t=T-s</span>．</span>记 <span class="math">P_{r,t}g(y)=\E[g(X_t)\mid X_r=y]</span>，<span class="math">R_hf(x)=\E[f(Y_{s+h})\mid Y_s=x]</span>．对 <span class="math">\E[f(X_{t-h})g(X_t)]</span> 分别取条件期望，得</p>
<div class="named lineeq"><span class="ename">两次条件期望</span><div class="math display">\int g\,\rho_t R_h f\,dx=\int f\,\rho_{t-h} P_{t-h,t}g\,dx.</div><span class="number">(131)</span></div>
<p>由伊藤公式，<span class="math">P_{t-h,t}g-g=\int_{t-h}^t P_{t-h,r}L_rg\,dr</span>．在 <span class="math">f</span> 的支集上，由系数的有界性和连续性，被积函数一致趋于 <span class="stop"><span class="math">L_tg</span>．</span>结合前向方程，有</p>
<div class="math display">P_{t-h,t}g=g+hL_tg+o(h),\qquad \rho_{t-h}=\rho_t-hL_t^*\rho_t+o(h).</div>
<p>在两次条件期望的等式两端减去 <span class="math">\int fg\rho_t\,dx</span>，除以 <span class="math">h</span> 并取极限．右端为</p>
<div class="math display">\int f(\rho_t L_tg-g L_t^*\rho_t)\,dx =\int g\bigl[L_t^*(\rho_t f)-fL_t^*\rho_t\bigr]\,dx .</div>
<p>记 <span class="math">(R_h f-f)/h</span> 的弱极限为 <span class="stop"><span class="math">\bar L_s f</span>，</span>即先乘以 <span class="math">g\rho_t</span> 再积分求极限．由 <span class="math">g</span> 的任意性，</p>
<div class="named lineeq"><span class="ename">反向生成元</span><div class="math display">\rho_t\bar L_s f=L_t^*(\rho_t f)-fL_t^*\rho_t.</div><span class="number">(132)</span></div>
<p>展开乘积的导数，含 <span class="math">f</span> 的项相消．由 <span class="math">f'</span> 和 <span class="math">f''</span> 的系数得</p>
<div class="named mainformula"><span class="ename">反向系数</span><div class="math display">\bar b(s,x)=-b+\partial_xa+a\,\partial_x\log\rho,\qquad \bar a(s,x)=a.</div><span class="number">(133)</span></div>
<p>右端各量都在 <span class="math">(T-s,x)</span> 处计算．以上计算给出了生成元的弱形式．在所列条件下，Haussmann 与 Pardoux 的时间反演定理保证 <span class="math">Y</span> 是具有该生成元的扩散过程．相对于反向过程的历史，存在标准布朗运动 <span class="stop"><span class="math">\bar W</span>，</span>使得</p>
<div class="math display">dY_s=\bar b(s,Y_s)\,ds+\sigma(T-s,Y_s)\,d\bar W_s,\qquad Y_0\sim\rho_T .</div>
<p>在布朗运动的例子中，<span class="math">\Cov(W_2-W_1,Y_0)=1</span>，所以 <span class="math">W_2-W_1</span> 与反向初值相关，不能直接用作 <span class="math">\bar W</span> 的增量．</p>
<div class="folio" id="page-75" data-folio="75"><a href="#page-75">第 75 页</a></div>
<h3>后向方程与时间反演</h3>
<p>沿用布朗运动的例子，取 <span class="math">X_0\sim N(0,1)</span>，<span class="stop"><span class="math">T=2</span>．</span>柯尔莫哥洛夫后向方程给出从当前状态预测终值的函数 <span class="math">u(t,x)=\E[g(X_2)\mid X_t=x]</span>．</p>
<div class="named lineeq"><span class="ename">后向方程</span><div class="math display">\partial_t u+\tfrac12\partial_{xx}u=0,\qquad u(2,x)=g(x).</div><span class="number">(134)</span></div>
<p>取 <span class="stop"><span class="math">g(x)=x</span>，</span>解为 <span class="stop"><span class="math">u(t,x)=x</span>．</span>在 <span class="math">t=1</span> 时，比较两个方向的条件期望，</p>
<div class="math display">\textcolor{cobalt}{\E[X_2\mid X_1=x]=x},\qquad \textcolor{rust}{\E[X_1\mid X_2=x]=\tfrac23 x}.</div>
<p>后向方程从终值函数 <span class="math">g</span> 逐步求出较早时刻的预测函数．时间反演则从末时刻的分布出发，求较早状态的条件分布，计算中要用到 <span class="math">X_1</span> 的密度．</p>
<h3>由加噪样本估计反向漂移</h3>
<p>仍设 <span class="math">X_0</span> 与 <span class="math">W</span> 独立，设 <span class="math">X_0</span> 的密度为 <span class="stop"><span class="math">\rho_0</span>，</span>且 <span class="math">\E[X_0^2]&lt;\infty</span>．令 <span class="math">G_t</span> 为 <span class="math">N(0,t)</span> 的密度．在 <span class="math">t&gt;0</span> 时，<span class="math">\rho(t,x)=\int \rho_0(y)G_t(x-y)\,dy</span>．利用 <span class="math">\partial_xG_t(x-y)=(y-x)G_t(x-y)/t</span>，再用贝叶斯公式，得</p>
<div class="math display">\partial_x\log\rho(t,x)=\int\frac{y-x}t\, \frac{\rho_0(y)G_t(x-y)}{\rho(t,x)}\,dy =\E\!\left[\frac{X_0-X_t}t\,\middle|\, X_t=x\right].</div>
<p>对数密度关于位置的导数称为<strong>得分函数</strong>．高斯卷积在 <span class="math">t&gt;0</span> 时光滑且严格为正．在任意区间 <span class="math">[\varepsilon,T]</span>（<span class="math">\varepsilon&gt;0</span>）应用时间反演公式，得 <span class="math">s&lt;T</span> 时反向漂移为 <span class="math">\partial_x\log\rho(T-s,x)</span>．图中混合密度正比于 <span class="math">e^{-x^2/2}\cosh(2x)</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大扩散过程的时间反演插图"><img width="1011" height="372" style="max-width:97.7%" loading="lazy" decoding="async" src="fig/p-3.svg" data-day="fig/p-3.svg" data-night="fig/p-3-night.svg" alt="扩散过程的时间反演插图"></button><figcaption><b>图 65</b> 设初始分布为 <span class="math">N(-2,1/2)</span> 和 <span class="math">N(2,1/2)</span> 的等权混合．经过半个时间单位，两个分量的方差均为 <span class="stop"><span class="math">1</span>．</span>下图给出得分函数 <span class="math">2\tanh(2x)-x</span> 的值，紫色为正，红色为负．</figcaption></figure>
<p>在固定时刻 <span class="stop"><span class="math">t</span>，</span>用平方损失从 <span class="math">X_t</span> 预测 <span class="stop"><span class="math">(X_0-X_t)/t</span>，</span>最优预测正是得分函数．扩散模型可以用加噪样本拟合这个函数，再从终端分布抽样，数值求解反向方程．这时得分函数的估计和数值积分都会影响逆向采样的精度．若用原时钟书写反向方程，因 <span class="stop"><span class="math">dt=-ds</span>，</span>乘在 <span class="math">dt</span> 上的漂移系数应为 <span class="stop"><span class="math">-\bar b</span>．</span></p>
<div class="folio" id="page-76" data-folio="76"><a href="#page-76">第 76 页</a></div>
<h3>相同的边缘分布与不同的路径分布</h3>
<p>记概率流为 <span class="stop"><span class="math">J</span>．</span>将前向方程写成 <span class="math">\partial_t\rho+\partial_x(v\rho)=0</span>，其中</p>
<div class="named lineeq"><span class="ename">概率流速度</span><div class="math display">v=\frac J\rho=b-\frac{\partial_x(a\rho)}{2\rho}.</div><span class="number">(135)</span></div>
<p>设 <span class="math">v</span> 光滑且对空间变量一致满足利普希茨条件．令 <span class="math">Z_0</span> 的密度为 <span class="stop"><span class="math">\rho_T</span>，</span>沿反向时钟解常微分方程 <span class="math">dZ_s/ds=-v(T-s,Z_s)</span>．其密度满足速度为 <span class="math">-v(T-s,\cdot)</span> 的连续性方程．<span class="math">\rho(T-s,x)</span> 也满足此方程和同一初值，由解的唯一性，<span class="math">Z_s</span> 与 <span class="math">Y_s</span> 在每个时刻都有相同的分布．</p>
<p>取 <span class="stop"><span class="math">T=2</span>．</span>在前面的高斯例子中，<span class="math">v(t,x)=x/[2(1+t)]</span>．反向概率流的速度为反向扩散漂移的一半．分离变量积分得到</p>
<div class="named mainformula"><span class="ename">反向概率流</span><div class="math display">Z_s=Z_0\sqrt{\frac{3-s}{3}},\qquad Z_s\sim N(0,3-s).</div><span class="number">(136)</span></div>
<figure><button type="button" class="drawing" aria-label="放大扩散过程的时间反演插图"><img width="870" height="348" style="max-width:84.1%" loading="lazy" decoding="async" src="fig/p-4.svg" data-day="fig/p-4.svg" data-night="fig/p-4-night.svg" alt="扩散过程的时间反演插图"></button><figcaption><b>图 66</b> 固定起点 <span class="stop"><span class="math">3</span>．</span>红线给出常微分方程的解，蓝线给出反向扩散的条件均值，阴影表示均值上下各一个条件标准差的范围．</figcaption></figure>
<p>给定起点 <span class="math">3</span> 时，<span class="stop"><span class="math">Z_1=\sqrt6</span>，</span><span class="math">Y_1</span> 服从 <span class="stop"><span class="math">N(2,2/3)</span>．</span>对任一起点，这两个条件方差分别为 <span class="math">0</span> 和 <span class="stop"><span class="math">2/3</span>，</span>因此 <span class="math">(Z_0,Z_1)</span> 与 <span class="math">(Y_0,Y_1)</span> 的分布不同．</p>
<h3 class="tasks" id="tasks-p">习题<a href="#page-96">查看解答</a></h3>
<div class="question" id="task-p-1"><a href="#answer-p-1" aria-label="第 1 题解答">1</a><div>在上述高斯例子中，给定 <span class="stop"><span class="math">Y_0=3</span>，</span>先求 <span class="math">Y_1</span> 的条件分布，再由 <span class="math">Y_1</span> 求 <span class="math">Y_2</span> 的分布．与直接从 <span class="math">Y_0</span> 计算的结果比较．</div></div>
<div class="question" id="task-p-2"><a href="#answer-p-2" aria-label="第 2 题解答">2</a><div>设平稳扩散的密度为 <span class="math">\rho(x)=1/[\pi(1+x^2)]</span>，方差率为 <span class="math">a(x)=2+\sin x</span>，概率流速度为零．求正、反向漂移，并说明漏掉 <span class="math">\partial_xa</span> 会使 <span class="math">x=0</span> 处的结果有何变化．</div></div>
<div class="question" id="task-p-3"><a href="#answer-p-3" aria-label="第 3 题解答">3</a><div>取 <span class="math">Y_0,Z_0</span> 的分布均为 <span class="stop"><span class="math">N(0,3)</span>．</span>计算并比较 <span class="math">\Cov(Y_0,Y_2)</span> 与 <span class="math">\Cov(Z_0,Z_2)</span>，再由此求两个过程在这段时间内增量的方差．</div></div>
<div class="try"><a href="../../labs/stochastic-processes/">随机过程实验室</a></div>
</div><div class="turn">
<a class="prev" href="#page-66">扩散过程与概率密度</a>
<a class="next" href="#page-77">零概率条件</a>
</div></section>
<section id="chapter-77" data-title="零概率条件" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-77" class="banner" data-folio="77" style="background-image:url(banners/n.webp)"><p>专题讨论　·　第 77 页</p><h2>零概率条件</h2></div>
<div class="bodytext">
<h3>同一条底边，两个条件概率</h3>
<p>在单位正方形 <span class="math">[0,1)^2</span> 内均匀取点 <span class="stop"><span class="math">(U,V)</span>．</span>令 <span class="stop"><span class="math">W=V/(1+U)</span>．</span>事件 <span class="math">\{V=0\}</span> 与 <span class="math">\{W=0\}</span> 都对应于正方形的底边，概率为零，因而不能直接应用条件概率的比值公式．</p>
<p>取 <span class="math">0&lt;\varepsilon&lt;1/2</span>，分别考察 <span class="math">V&lt;\varepsilon</span> 和 <span class="math">W&lt;\varepsilon</span> 所确定的区域．当 <span class="math">\varepsilon</span> 逐渐减小时，两个区域都缩向同一条底边．两个区域中落在正方形左半部的面积比例分别为 <span class="math">1/2</span> 和 <span class="stop"><span class="math">5/12</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大零概率条件插图"><img width="900" height="417" style="max-width:87.0%" loading="lazy" decoding="async" src="fig/seminar-1.svg" data-day="fig/seminar-1.svg" data-night="fig/seminar-1-night.svg" alt="零概率条件插图"></button><figcaption><b>图 67</b> 读数小于 <span class="math">\varepsilon</span> 的点涂上颜色，<span class="math">0&lt;\varepsilon&lt;1/2</span>．图中取 <span class="math">\varepsilon=1/3</span>．以 <span class="math">\varepsilon/8</span> 为一份面积，右侧两块梯形的面积分别为五份和七份．</figcaption></figure>
<p>右图左端高 <span class="stop"><span class="math">\varepsilon</span>，</span>中间高 <span class="math">3\varepsilon/2</span>，右端高 <span class="stop"><span class="math">2\varepsilon</span>．</span>两个梯形都宽 <span class="stop"><span class="math">1/2</span>．</span>把两端的高度取平均，再乘以宽，得到</p>
<div class="math display">\textcolor{ochre}{\text{左半面积}}=\frac12\frac{\varepsilon+3\varepsilon/2}{2}=\frac{5\varepsilon}{8},\qquad \textcolor{cobalt}{\text{右半面积}}=\frac12\frac{3\varepsilon/2+2\varepsilon}{2}=\frac{7\varepsilon}{8}.</div>
<p>两个梯形的面积都与 <span class="math">\varepsilon</span> 成正比，面积之比恒为 <span class="stop"><span class="math">5:7</span>．</span>因此，对任意 <span class="math">0&lt;\varepsilon&lt;1/2</span>，有</p>
<figure><button type="button" class="drawing" aria-label="放大零概率条件插图"><img width="951" height="126" style="max-width:91.9%" loading="lazy" decoding="async" src="fig/seminar-2.svg" data-day="fig/seminar-2.svg" data-night="fig/seminar-2-night.svg" alt="零概率条件插图"></button></figure>
<p>比值中约去了 <span class="stop"><span class="math">\varepsilon</span>．</span>右图在 <span class="math">u</span> 处的高度为 <span class="math">\varepsilon(1+u)</span>，所以因子 <span class="math">1+u</span> 仍然影响面积的分配．最右端的高度始终是最左端的两倍．</p>
<h4>条件概率的版本</h4>
<p>两个条件事件缩至同一个零概率集合，条件概率的极限仍取决于逼近方式．以 <span class="math">V</span> 为观测量时，由独立性，条件概率函数 <span class="math">\P(U\le 1/2\mid V=v)</span> 可取为 <span class="stop"><span class="math">f(v)=1/2</span>．</span>单独改变 <span class="math">f(0)</span> 的值，定义中的积分保持不变．若再要求 <span class="math">f</span> 连续，则常数函数 <span class="math">1/2</span> 是唯一的连续版本．</p>
</div><div class="turn">
<a class="prev" href="#page-72">扩散过程的时间反演</a>
<a class="next" href="#page-78">逐步观测</a>
</div></section>
<section id="chapter-78" data-title="逐步观测" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-78" class="banner" data-folio="78" style="background-image:url(banners/n.webp)"><p>专题讨论　·　第 78 页</p><h2>逐步观测</h2></div>
<div class="bodytext">
<h3>二进制观测与预测误差</h3>
<p>在同一个正方形内，用横坐标 <span class="math">U</span> 预测 <span class="math">Y=\ind{\{V\le U\}}</span>．在 <span class="math">u</span> 处画一条竖线，对角线以下那段长 <span class="stop"><span class="math">u</span>．</span>所以 <span class="math">\E[Y\mid U]=U</span>，见<a href="#page-85">条件期望习题解答</a>．</p>
<p>以 <span class="math">U=2/3=(0.1010\ldots)_2</span> 为例．只读第一位时，<span class="math">U</span> 在右半区间．再读一位，<span class="math">U</span> 的范围缩小到 <span class="stop"><span class="math">[1/2,3/4)</span>．</span>两次预测各取相应区间的中点．</p>
<figure><button type="button" class="drawing" aria-label="放大逐步观测插图"><img width="996" height="330" style="max-width:96.2%" loading="lazy" decoding="async" src="fig/seminar-3.svg" data-day="fig/seminar-3.svg" data-night="fig/seminar-3-night.svg" alt="逐步观测插图"></button><figcaption><b>图 68</b> 横轴是 <span class="stop"><span class="math">u</span>，</span>纵轴是预测值，两轴都从 <span class="math">0</span> 到 <span class="stop"><span class="math">1</span>．</span>深色虚线固定在 <span class="stop"><span class="math">u=2/3</span>．</span>黄色区域每次缩窄一半，蓝色阶梯在这段中点与绿色对角线相交．</figcaption></figure>
<p>前 <span class="math">n</span> 位确定了 <span class="math">U</span> 所在的区间 <span class="stop"><span class="math">[a,a+h)</span>，</span>其中 <span class="stop"><span class="math">h=2^{-n}</span>．</span>记这 <span class="math">n</span> 位生成的 <span class="math">\sigma</span> 代数为 <span class="stop"><span class="math">\G_n</span>．</span>用竖条中对角线下方的面积除以整条面积 <span class="stop"><span class="math">h</span>，</span></p>
<div class="named mainformula"><span class="ename">最佳预测</span><div class="math display">L_n=\E[Y\mid\G_n]=\frac1h\int_a^{a+h}u\,du=a+\frac h2.</div><span class="number">(137)</span></div>
<p>下一位给出两个等可能的新中点 <span class="math">a+h/4</span> 和 <span class="stop"><span class="math">a+3h/4</span>．</span>它们的平均值恰是原中点，故 <span class="math">\E[L_{n+1}\mid\G_n]=L_n</span>．又因 <span class="math">L_n</span> 可积且 <span class="math">\G_n</span> 可测，这列预测构成一个<strong>鞅</strong>．</p>
<h3>均方误差的正交分解</h3>
<p>残差 <span class="math">Y-U</span> 与 <span class="math">U</span> 的任何平方可积函数都正交．特别是，它与 <span class="math">U-L_n</span> 正交．所以</p>
<div class="math display">\E[(Y-L_n)^2]=\textcolor{violet}{\E[(Y-U)^2]}+\textcolor{rust}{\E[(U-L_n)^2]} =\textcolor{violet}{\frac16}+\textcolor{rust}{\frac{1}{12\cdot4^n}}.</div>
<p>给定 <span class="math">U=u</span> 后，<span class="math">Y</span> 的方差是 <span class="stop"><span class="math">u(1-u)</span>，</span>平均得 <span class="math">\int_0^1u(1-u)\,du=1/6</span>．在每段上，<span class="math">U</span> 到中点距离的平方平均为 <span class="math">\frac1h\int_{-h/2}^{h/2}t^2\,dt=h^2/12</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大逐步观测插图"><img width="804" height="216" style="max-width:77.7%" loading="lazy" decoding="async" src="fig/seminar-4.svg" data-day="fig/seminar-4.svg" data-night="fig/seminar-4-night.svg" alt="逐步观测插图"></button></figure>
<p>多读一位，红色部分减至原来的四分之一．紫色的 <span class="math">1/6</span> 来自未知的 <span class="stop"><span class="math">V</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-77">零概率条件</a>
<a class="next" href="#page-79">马尔可夫桥</a>
</div></section>
<section id="chapter-79" data-title="马尔可夫桥" class="chapter extra" style="--day:#0A6982;--night:#65D9E7">
<div id="page-79" class="banner" data-folio="79" style="background-image:url(banners/k.webp)"><p>专题讨论　·　第 79 页</p><h2>马尔可夫桥</h2></div>
<div class="bodytext">
<h3>给定终点的马尔可夫链</h3>
<p>仍取第 <a href="#page-61">61</a> 页的两状态链，初始状态为 <span class="stop"><span class="math">0</span>．</span>现只考虑在 <span class="math">T=\ln 2</span> 时处于 <span class="math">1</span> 的路径．在起点和终点均已指定的条件下，所得的过程称为<strong>马尔可夫桥</strong>．</p>
<p>记 <span class="math">p_i(t)=\P(X_t=i)</span>，<span class="math">u_i(t)=\P(X_T=1\mid X_t=i)</span>．按中间状态分类，<span class="math">p_i(t)u_i(t)</span> 是 <span class="math">X_t=i</span> 与 <span class="math">X_T=1</span> 同时发生的概率．由贝叶斯公式，</p>
<div class="named mainformula"><span class="ename">中间分布</span><div class="math display">\P(X_t=i\mid X_T=1)= \frac{p_i(t)u_i(t)}{\sum_j p_j(t)u_j(t)}.</div><span class="number">(138)</span></div>
<p>分母为 <span class="stop"><span class="math">7/12</span>，</span>与 <span class="math">t</span> 无关．取 <span class="math">t=T/3</span> 时，<span class="stop"><span class="math">p_1(t)=1/3</span>，</span><span class="stop"><span class="math">u_1(t)=3/4</span>，</span>故给定终点后，时刻 <span class="math">t</span> 处于 <span class="math">1</span> 的概率为 <span class="math">(1/3)(3/4)/(7/12)=3/7</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大马尔可夫桥插图"><img width="930" height="396" style="max-width:89.9%" loading="lazy" decoding="async" src="fig/bridge-1.svg" data-day="fig/bridge-1.svg" data-night="fig/bridge-1-night.svg" alt="马尔可夫桥插图"></button><figcaption><b>图 69</b> 两条曲线表示时刻 <span class="math">t</span> 处于状态 <span class="math">1</span> 的概率．在终点，蓝线的高度为 <span class="stop"><span class="math">7/12</span>，</span>绿线的高度为 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<h3>条件转移概率</h3>
<p>设 <span class="stop"><span class="math">s&lt;t&lt;T</span>，</span>且 <span class="stop"><span class="math">u_i(s)&gt;0</span>．</span>已知 <span class="stop"><span class="math">X_s=i</span>，</span>由马尔可夫性，<span class="math">X_t=j</span> 与 <span class="math">X_T=1</span> 同时成立的条件概率为 <span class="math">P_{ij}(s,t)u_j(t)</span>．因此</p>
<div class="named lineeq"><span class="ename">桥的转移矩阵</span><div class="math display">P^{*}_{ij}(s,t)=\frac{P_{ij}(s,t)u_j(t)}{u_i(s)}.</div><span class="number">(139)</span></div>
<p>由 <span class="math">P(s,t)u(t)=u(s)</span>，每一行之和为 <span class="stop"><span class="math">1</span>．</span>对 <span class="stop"><span class="math">j\ne i</span>，</span>取 <span class="stop"><span class="math">t=s+h</span>，</span>除以 <span class="math">h</span> 后令 <span class="math">h</span> 趋于零，得 <span class="math">q^{*}_{ij}(s)=q_{ij}u_j(s)/u_i(s)</span>．</p>
<p>当 <span class="math">s=T/3</span> 时，<span class="stop"><span class="math">u_0=1/2</span>，</span><span class="stop"><span class="math">u_1=3/4</span>，</span><span class="stop"><span class="math">q^*_{01}=3</span>，</span><span class="stop"><span class="math">q^*_{10}=2/3</span>．</span>当 <span class="math">s</span> 趋近 <span class="math">T</span> 时，<span class="math">u_0(s)</span> 趋于零，<span class="math">u_1(s)</span> 趋于 <span class="stop"><span class="math">1</span>．</span>此时从 <span class="math">0</span> 转入 <span class="math">1</span> 的速率趋于无穷，从 <span class="math">1</span> 离开的速率趋于零．</p>
</div><div class="turn">
<a class="prev" href="#page-78">逐步观测</a>
<a class="next" href="#page-80">观察与事件</a>
</div></section>
<section id="chapter-80" data-title="观察与事件" class="chapter answer" style="--day:#343CDF;--night:#9AB1FF">
<div id="page-80" class="banner" data-folio="80" style="background-image:url(banners/a.webp)"><p>习题解答　·　第 80 页</p><h2>观察与事件</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-a">返回习题</a>
<h3 id="answer-a-1"><a href="#task-a-1" aria-label="返回第 1 题">1</a> 两次抛掷结果相同的事件</h3>
<p>设 <span class="math">D</span> 为两次抛掷结果相同的事件．则 <span class="stop"><span class="math">D=\{00,11\}</span>，</span><span class="math">D^c=\{01,10\}</span>．由 <span class="math">D</span> 生成的 <span class="math">\sigma</span> 代数为</p>
<div class="math display">\sigma(D)=\bigl\{\varnothing,\{00,11\},\{01,10\},\Omega\bigr\}.</div>
<figure><button type="button" class="drawing" aria-label="放大观察与事件插图"><img width="870" height="171" style="max-width:84.1%" loading="lazy" decoding="async" src="fig/a-sol-1.svg" data-day="fig/a-sol-1.svg" data-night="fig/a-sol-1-night.svg" alt="观察与事件插图"></button></figure>
<p>第一次为正面的事件 <span class="math">A=\{10,11\}</span> 在 <span class="math">D</span> 和 <span class="math">D^c</span> 中各含一个样本点．因此 <span class="math">A\notin\sigma(D)</span>．仅凭两次结果是否相同，无法确定第一次的结果．</p>
<h3 id="answer-a-2"><a href="#task-a-2" aria-label="返回第 2 题">2</a> 消除重复计数</h3>
<p>若 <span class="math">\omega\notin A\cup C</span>，右端三项皆为零．若恰属于其中之一，则前两项之和是 <span class="stop"><span class="math">1</span>，</span>交集项是 <span class="stop"><span class="math">0</span>．</span>若同时属于二者，右端等于 <span class="stop"><span class="math">1+1-1=1</span>．</span>三种情况都和左端一致．</p>
<p>按 <span class="math">00,01,10,11</span> 排列，两列之和为 <span class="math">(0,1,2,1)^{\mathsf T}</span>．由 <span class="math">A\cap C=\{10\}</span>，<span class="math">A\cup C=\{01,10,11\}</span>，得</p>
<div class="math display">\begin{pmatrix}0\\1\\1\\1\end{pmatrix} = \begin{pmatrix}0\\0\\1\\1\end{pmatrix} +\begin{pmatrix}0\\1\\1\\0\end{pmatrix} -\begin{pmatrix}0\\0\\1\\0\end{pmatrix}.</div>
<p>给各行分别乘上相应样本点的概率再相加，便得到两个事件的容斥公式．</p>
<h3 id="answer-a-3"><a href="#task-a-3" aria-label="返回第 3 题">3</a> 同组样本点上的函数值相等</h3>
<p>由于 <span class="math">X(01)=X(10)=1</span>，若 <span class="math">Y</span> 是 <span class="math">X</span> 的函数，则 <span class="stop"><span class="math">s=t</span>．</span>反之，若 <span class="stop"><span class="math">s=t</span>，</span>取 <span class="stop"><span class="math">f(0)=r</span>，</span><span class="stop"><span class="math">f(1)=s</span>，</span><span class="stop"><span class="math">f(2)=u</span>，</span>就有 <span class="stop"><span class="math">Y=f(X)</span>．</span></p>
<p>三个组的示性向量给出一组基．分解写成</p>
<div class="math display">\begin{pmatrix}r\\s\\s\\u\end{pmatrix} =r\begin{pmatrix}1\\0\\0\\0\end{pmatrix} +s\begin{pmatrix}0\\1\\1\\0\end{pmatrix} +u\begin{pmatrix}0\\0\\0\\1\end{pmatrix}.</div>
<p>这三个向量非零且两两正交，所以线性无关．同理，<span class="math">m</span> 个非空组对应一个 <span class="math">m</span> 维子空间．</p>
</div><div class="turn">
<a class="prev" href="#page-79">马尔可夫桥</a>
<a class="next" href="#page-81">概率公理与连续性</a>
</div></section>
<section id="chapter-81" data-title="概率公理与连续性" class="chapter answer" style="--day:#6D31D6;--night:#C6A6FF">
<div id="page-81" class="banner" data-folio="81" style="background-image:url(banners/b.webp)"><p>习题解答　·　第 81 页</p><h2>概率公理与连续性</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-b">返回习题</a>
<h3 id="answer-b-1"><a href="#task-b-1" aria-label="返回第 1 题">1</a> 有限可加性与连续性</h3>
<p>设 <span class="math">\mathcal A</span> 由 <span class="math">\N</span> 的所有有限子集及其补集组成，记题设的赋值为 <span class="stop"><span class="math">p</span>．</span>取补集将这两类集合互换．两个有限集的并有限．若 <span class="math">A^c</span> 有限，则 <span class="math">(A\cup B)^c\subseteq A^c</span> 也有限．故 <span class="math">\mathcal A</span> 对取补集和有限并封闭，是集合代数．</p>
<p>设 <span class="math">A,B\in\mathcal A</span> 且 <span class="math">A\cap B=\varnothing</span>．若两者均有限，<span class="math">p(A\cup B)=0=0+0</span>．若其中之一的补集有限，不妨设 <span class="math">A^c</span> 有限，则 <span class="math">B\subseteq A^c</span> 有限，<span class="math">p(A\cup B)=1=1+0</span>．反复应用这两个等式即得有限可加性．</p>
<p>取 <span class="math">H_n=\{k\in\N:k\ge n\}</span>．每个 <span class="math">H_n</span> 的补集只有 <span class="math">n-1</span> 个元素，故</p>
<div class="math display">\begin{array}{rcll} H_1&amp;=&amp;\{1,2,3,4,5,\ldots\} &amp; \textcolor{cobalt}{p(H_1)=1}\\ H_2&amp;=&amp;\{\phantom{1,}2,3,4,5,\ldots\} &amp; \textcolor{cobalt}{p(H_2)=1}\\ H_3&amp;=&amp;\{\phantom{1,2,}3,4,5,\ldots\} &amp; \textcolor{cobalt}{p(H_3)=1}\\ H_4&amp;=&amp;\{\phantom{1,2,3,}4,5,\ldots\} &amp; \textcolor{cobalt}{p(H_4)=1} \end{array}</div>
<p>对每个正整数 <span class="stop"><span class="math">k</span>，</span>都有 <span class="math">k\notin H_{k+1}</span>，所以这列递减集合的交集为空集．由此可见，<span class="math">p</span> 不满足连续性公理．它也不满足可列可加性，因为 <span class="stop"><span class="math">p(\N)=1</span>，</span>而 <span class="math">\sum_{k=1}^{\infty}p(\{k\})=0</span>．此外，所有偶数单点集的并不属于 <span class="stop"><span class="math">\mathcal A</span>，</span>故 <span class="math">\mathcal A</span> 对可列并不封闭．</p>
<h3 id="answer-b-2"><a href="#task-b-2" aria-label="返回第 2 题">2</a> 首次出现正面的时刻</h3>
<p>事件 <span class="math">T=4</span> 和 <span class="math">T&gt;4</span> 分别规定前四次的结果为 <span class="math">0001</span> 和 <span class="stop"><span class="math">0000</span>，</span>概率同为 <span class="stop"><span class="math">1/16</span>．</span>一般地，<span class="math">T=k</span> 要求前 <span class="math">k-1</span> 次为反面，第 <span class="math">k</span> 次为正面．<span class="math">T&gt;n</span> 要求前 <span class="math">n</span> 次均为反面．由独立性，</p>
<div class="math display">\P(T=k)=2^{-k},\qquad \P(T&gt;n)=2^{-n}.</div>
<p>事件 <span class="math">\{T&lt;\infty\}</span> 是各事件 <span class="math">\{T=k\}</span> 的不交并．它的补集是所有 <span class="math">\{T&gt;n\}</span> 的交集．分别应用可列可加性和上连续性，得到</p>
<div class="math display">\P(T&lt;\infty)=\sum_{k=1}^\infty 2^{-k}=1,\qquad \P(T=\infty)=\lim_n 2^{-n}=0.</div>
<h3 id="answer-b-3"><a href="#task-b-3" aria-label="返回第 3 题">3</a> 有理数集的概率</h3>
<p>将 <span class="math">[0,1)</span> 中的有理数写成最简分数，先按分母、再按分子从小到大排列，得到 <span class="math">0,1/2,1/3,2/3,1/4,3/4,\ldots</span>．记第 <span class="math">k</span> 个数为 <span class="stop"><span class="math">q_k</span>．</span>每个单点的概率为零，故 <span class="math">\P(Q)=\sum_{k=1}^\infty\P(\{q_k\})=0</span>．</p>
<p>有理数集在 <span class="math">[0,1)</span> 中稠密，因而每个非空开区间 <span class="math">(a,b)\subset[0,1)</span> 都含有有理数．由单调性，<span class="math">\P((a,b)\cap Q)\le\P(Q)=0</span>．从区间中删去所有有理数，余下部分的长度仍为 <span class="stop"><span class="math">b-a</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-80">观察与事件</a>
<a class="next" href="#page-82">随机变量与分布</a>
</div></section>
<section id="chapter-82" data-title="随机变量与分布" class="chapter answer" style="--day:#006C6C;--night:#62DCD3">
<div id="page-82" class="banner" data-folio="82" style="background-image:url(banners/c.webp)"><p>习题解答　·　第 82 页</p><h2>随机变量与分布</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-c">返回习题</a>
<h3 id="answer-c-1"><a href="#task-c-1" aria-label="返回第 1 题">1</a> 奇偶性生成的事件</h3>
<p>正面总数为奇数的事件是 <span class="stop"><span class="math">A=\{X=1\}</span>，</span>为偶数的事件是 <span class="math">A^c=\{X=0\}\cup\{X=2\}</span>．由这两个集合生成的 <span class="math">\sigma</span> 代数含有四个事件．</p>
<div class="math display">A=\{01,10\},\qquad A^c=\{00,11\},\qquad\varnothing,\qquad\Omega.</div>
<p>按 <span class="math">00,01,10,11</span> 的顺序列出各样本点上的函数值．</p>
<div class="math display">\begin{array}{rcccc} X &amp;0&amp;1&amp;1&amp;2\\ X-1&amp;-1&amp;0&amp;0&amp;1\\ (X-1)^2&amp;\textcolor{cobalt}{1}&amp;\textcolor{rust}{0}&amp;\textcolor{rust}{0}&amp;\textcolor{cobalt}{1} \end{array}</div>
<p><span class="math">X-1</span> 在 <span class="math">A^c</span> 上有两个不同的取值，平方后两者都变成 <span class="stop"><span class="math">1</span>．</span>因此 <span class="math">(X-1)^2=\ind{A^c}</span> 对该 <span class="math">\sigma</span> 代数可测，<span class="math">X-1</span> 对它不可测．</p>
<h3 id="answer-c-2"><a href="#task-c-2" aria-label="返回第 2 题">2</a> 上限处的跳跃</h3>
<p>读数达到上限 <span class="math">1/2</span> 的条件是 <span class="stop"><span class="math">Y\ge1/2</span>，</span>等价于 <span class="stop"><span class="math">2U-1\ge1/2</span>，</span>即 <span class="stop"><span class="math">U\ge3/4</span>．</span>所以 <span class="math">\P(Z=1/2)=1-3/4=1/4</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量与分布插图"><img width="882" height="111" style="max-width:85.2%" loading="lazy" decoding="async" src="fig/c-sol-1.svg" data-day="fig/c-sol-1.svg" data-night="fig/c-sol-1-night.svg" alt="随机变量与分布插图"></button></figure>
<p>下限处仍有 <span class="math">\P(Z=0)=\P(U\le1/2)=1/2</span>．当 <span class="math">t&lt;1/2</span> 时，<span class="math">Z\le t</span> 与 <span class="math">Y\le t</span> 是同一个事件．当 <span class="math">t\ge1/2</span> 时，所有读数都不超过 <span class="stop"><span class="math">t</span>．</span>因此</p>
<div class="math display">F_Z(t)=\begin{cases} 0 &amp; t&lt;0,\\ (1+t)/2 &amp; 0\le t&lt;1/2,\\ 1 &amp; t\ge1/2. \end{cases}</div>
<p>上限处的跳跃高度为 <span class="stop"><span class="math">1-3/4=1/4</span>，</span>与直接计算的结果一致．</p>
<h3 id="answer-c-3"><a href="#task-c-3" aria-label="返回第 3 题">3</a> 同分布与相等</h3>
<p>当 <span class="math">0\le t\le1</span> 时，区间 <span class="math">(0,t]</span> 和 <span class="math">[1-t,1)</span> 长度相同，所以</p>
<div class="math display">\P(U\le t)=t=\P(U\ge1-t)=\P(1-U\le t).</div>
<p>区间外的分布函数也相同，故 <span class="math">U</span> 与 <span class="math">1-U</span> 同分布．两者相等当且仅当 <span class="stop"><span class="math">U=1/2</span>，</span>所以 <span class="stop"><span class="math">\P(U=1-U)=0</span>．</span></p>
<p>再比较 <span class="math">U+(1-U)</span> 和 <span class="stop"><span class="math">U+U</span>．</span>前者恒为 <span class="stop"><span class="math">1</span>，</span>后者在 <span class="math">(0,2)</span> 上均匀分布．这说明各个加数的分布不足以确定和的分布．</p>
</div><div class="turn">
<a class="prev" href="#page-81">概率公理与连续性</a>
<a class="next" href="#page-83">期望与勒贝格积分</a>
</div></section>
<section id="chapter-83" data-title="期望与勒贝格积分" class="chapter answer" style="--day:#134EAA;--night:#87C7FF">
<div id="page-83" class="banner" data-folio="83" style="background-image:url(banners/d.webp)"><p>习题解答　·　第 83 页</p><h2>期望与勒贝格积分</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-d">返回习题</a>
<h3 id="answer-d-1"><a href="#task-d-1" aria-label="返回第 1 题">1</a> 二阶矩与方差</h3>
<p>按 <span class="math">Y</span> 的分布积分，零点对二阶矩的贡献为零．若按 <span class="math">U</span> 的分布积分，则在 <span class="math">u\le1/2</span> 的区间内被积函数恒为零．</p>
<div class="math display">\E[Y^2]=\tfrac12\cdot 0^2+\tfrac12\int_0^1y^2\,dy =\int_{1/2}^1(2u-1)^2\,du=\frac16.</div>
<p>在右侧积分中作代换 <span class="stop"><span class="math">y=2u-1</span>，</span>则 <span class="stop"><span class="math">du=dy/2</span>，</span>得到左侧的积分．由 <span class="stop"><span class="math">\E Y=1/4</span>，</span>展开 <span class="math">(Y-1/4)^2</span> 并取期望，得</p>
<div class="math display">\Var(Y)=\E[Y^2]-\tfrac12\E Y+\tfrac1{16} =\tfrac16-\tfrac18+\tfrac1{16}=\tfrac5{48}.</div>
<p>若按分布直接计算 <span class="math">\E[(Y-1/4)^2]</span>，则零点对方差的贡献为 <span class="math">\tfrac12(0-1/4)^2=1/32</span>．</p>
<h3 id="answer-d-2"><a href="#task-d-2" aria-label="返回第 2 题">2</a> 两种截断</h3>
<p>每对取值的概率之和为 <span class="stop"><span class="math">2^{-k}</span>，</span>从 <span class="math">k=1</span> 开始求和恰得 <span class="stop"><span class="math">1</span>．</span>每一对取值对正部和负部期望的贡献各为 <span class="math">2^k 2^{-k-1}=1/2</span>，所以</p>
<div class="math display">\E V^+=\tfrac12+\tfrac12+\cdots=+\infty,\qquad \E V^-=+\infty.</div>
<p>因此 <span class="math">\E V</span> 没有定义．将正负两项配对相加相当于对称截断．若保留指定范围内的取值，其余置零，则两种截断方式给出不同的期望．</p>
<div class="math display">\begin{array}{rcl} -2^m\le V\le 2^m &amp;\quad&amp; \text{期望}=m/2-m/2=0,\\ -2^m\le V\le 2^{m+1} &amp;&amp; \text{期望}=(m+1)/2-m/2=1/2. \end{array}</div>
<p>两列截断变量都逐点趋于 <span class="stop"><span class="math">V</span>．</span>任何支配其中一列的函数也必定支配 <span class="stop"><span class="math">|V|</span>，</span>因而不可积．这里不能应用支配收敛定理．</p>
<h3 id="answer-d-3"><a href="#task-d-3" aria-label="返回第 3 题">3</a> 尾概率求和公式</h3>
<p>当 <span class="math">N=3</span> 时，满足 <span class="math">N\ge k</span> 的正整数恰有 <span class="math">1,2,3</span> 三个．一般地，前 <span class="math">m</span> 个正整数中，满足 <span class="math">N\ge k</span> 的共有 <span class="math">\min(N,m)</span> 个．</p>
<div class="math display">\min(N,m)=\sum_{k=1}^m\ind{\{N\ge k\}},\qquad \E[\min(N,m)]=\sum_{k=1}^m\P(N\ge k).</div>
<p>随着 <span class="math">m</span> 增大，非负随机变量 <span class="math">\min(N,m)</span> 单调递增到 <span class="stop"><span class="math">N</span>．</span>两边取极限，由单调收敛定理即得所求等式，允许两边同时为正无穷．</p>
<p>例如独立地掷公平硬币，令 <span class="math">N</span> 是首次出现正面时的抛掷次数．永不出现正面的概率为零，此时约定 <span class="stop"><span class="math">N=0</span>．</span>除去这个事件，<span class="math">N\ge k</span> 等价于前 <span class="math">k-1</span> 次都是反面．于是 <span class="math">\E N=1+1/2+1/4+\cdots=2</span>．</p>
</div><div class="turn">
<a class="prev" href="#page-82">随机变量与分布</a>
<a class="next" href="#page-84">独立性与贝叶斯公式</a>
</div></section>
<section id="chapter-84" data-title="独立性与贝叶斯公式" class="chapter answer" style="--day:#AA2459;--night:#FF97BD">
<div id="page-84" class="banner" data-folio="84" style="background-image:url(banners/e.webp)"><p>习题解答　·　第 84 页</p><h2>独立性与贝叶斯公式</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-e">返回习题</a>
<h3 id="answer-e-1"><a href="#task-e-1" aria-label="返回第 1 题">1</a> 观察方式与条件概率</h3>
<p>完整的试验结果由两次抛掷的结果及所选的观察位置组成，共有 <span class="math">4\times 2=8</span> 种等可能的情形．其中四种符合“所选的一次为正面”．图中的圆圈标出选中的位置．</p>
<figure><button type="button" class="drawing" aria-label="放大独立性与贝叶斯公式插图"><img width="600" height="120" style="max-width:58.0%" loading="lazy" decoding="async" src="fig/e-sol-1.svg" data-day="fig/e-sol-1.svg" data-night="fig/e-sol-1-night.svg" alt="独立性与贝叶斯公式插图"></button></figure>
<p>结果 <span class="math">11</span> 配上任一观察位置都符合条件，<span class="math">10</span> 与 <span class="math">01</span> 各只有一个位置符合条件．因此，<span class="math">11</span> 的条件概率为 <span class="stop"><span class="math">2/4=1/2</span>．</span>若给定的条件是至少有一次正面，<span class="math">01,10,11</span> 三种结果仍然等可能，<span class="math">11</span> 的条件概率为 <span class="stop"><span class="math">1/3</span>．</span></p>
<h3 id="answer-e-2"><a href="#task-e-2" aria-label="返回第 2 题">2</a> 不相关与独立</h3>
<p>按 <span class="math">00,01,10,11</span> 的顺序列出各变量的取值．</p>
<div class="math display">\begin{array}{rrrrrl} U &amp;-1&amp;0&amp;0&amp;1 &amp; \E U=0\\ V &amp; 1&amp;0&amp;0&amp;1 &amp; \E V=1/2\\ UV&amp;-1&amp;0&amp;0&amp;1 &amp; \E[UV]=0 \end{array}</div>
<p>由于 <span class="math">U</span> 只取 <span class="math">-1,0,1</span> 三个值，<span class="stop"><span class="math">UV=U^3=U</span>．</span>所以 <span class="math">\E[UV]=0=\E[U]\E[V]</span>，即 <span class="math">U,V</span> 不相关．另一方面，<span class="math">\{U=0\}</span> 与 <span class="math">\{V=0\}</span> 是同一个事件，故</p>
<div class="math display">\P(V=0\mid U=0)=1\ne\tfrac12=\P(V=0).</div>
<p>这说明 <span class="math">U,V</span> 不独立．也可以直接考察 <span class="math">U^2</span> 与 <span class="stop"><span class="math">V</span>．</span>若 <span class="math">U,V</span> 独立，则 <span class="math">U^2,V</span> 也独立，因为 <span class="math">\sigma(U^2)\subseteq\sigma(U)</span>．本例中 <span class="math">\E[U^2V]=\E[V^2]=1/2</span>，而 <span class="math">\E[U^2]\E[V]=1/4</span>．</p>
<h3 id="answer-e-3"><a href="#task-e-3" aria-label="返回第 3 题">3</a> 一次更新与逐次更新</h3>
<p>选中偏币和公平币的先验概率分别为 <span class="math">1/4</span> 和 <span class="stop"><span class="math">3/4</span>．</span>给定币种，两次均为正面的概率分别为 <span class="math">(3/4)^2</span> 和 <span class="stop"><span class="math">(1/2)^2</span>．</span>由贝叶斯公式，</p>
<div class="math display">\P(H\mid A\cap D)= \frac{(1/4)(3/4)^2}{(1/4)(3/4)^2+(3/4)(1/2)^2} =\frac{9}{9+12}=\frac37.</div>
<p>逐次更新时，第一次出现正面后所得的概率 <span class="math">1/3</span> 和 <span class="math">2/3</span> 作为第二次计算的先验概率．此时只需计入第二次出现正面的概率，故</p>
<div class="math display">\P(H\mid A\cap D)=\frac{(1/3)(3/4)}{(1/3)(3/4)+(2/3)(1/2)} =\frac{1/4}{7/12}=\frac37.</div>
<p>两种算法还可统一写成比值的形式．每观察到一次正面，选中偏币与选中公平币的概率之比就乘以 <span class="math">(3/4)/(1/2)=3/2</span>．连乘两次，原来的比值 <span class="math">1/3</span> 增至 <span class="stop"><span class="math">3/4</span>，</span>因而偏币的后验概率为 <span class="stop"><span class="math">3/(3+4)=3/7</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-83">期望与勒贝格积分</a>
<a class="next" href="#page-85">条件期望与正交投影</a>
</div></section>
<section id="chapter-85" data-title="条件期望与正交投影" class="chapter answer" style="--day:#5A25B9;--night:#C5A8FF">
<div id="page-85" class="banner" data-folio="85" style="background-image:url(banners/f.webp)"><p>习题解答　·　第 85 页</p><h2>条件期望与正交投影</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-f">返回习题</a>
<h3 id="answer-f-1"><a href="#task-f-1" aria-label="返回第 1 题">1</a> 由组内概率计算加权平均</h3>
<p>第一次结果为 <span class="math">i</span> 时，<span class="math">X</span> 的可能值是 <span class="math">i</span> 和 <span class="stop"><span class="math">i+1</span>．</span>由独立性，在有正概率的组内，这两个值的条件概率依次为 <span class="math">1-p</span> 和 <span class="stop"><span class="math">p</span>．</span>加权平均为</p>
<div class="math display">i(1-p)+(i+1)p=i+p .</div>
<p>故最佳预测为 <span class="stop"><span class="math">Y=B_1+p</span>．</span>残差为 <span class="stop"><span class="math">X-Y=B_2-p</span>，</span>最小均方误差为</p>
<div class="math display">\E[(B_2-p)^2]=(1-p)p^2+p(1-p)^2=p(1-p).</div>
<p>若 <span class="math">p=0</span> 或 <span class="stop"><span class="math">1</span>，</span>预测在实际出现的那组完全准确，另一组上的取值可以任意指定．此时最小均方误差确为零．</p>
<p>例如，取 <span class="stop"><span class="math">p=3/4</span>．</span>在每一组内，第二次为反面和正面的条件概率分别为 <span class="math">1/4</span> 和 <span class="stop"><span class="math">3/4</span>．</span>将这两个权重代入投影矩阵，得到</p>
<div class="math display">\frac14\begin{pmatrix} \textcolor{cobalt}{1}&amp;\textcolor{cobalt}{3}&amp;0&amp;0\\ \textcolor{cobalt}{1}&amp;\textcolor{cobalt}{3}&amp;0&amp;0\\ 0&amp;0&amp;\textcolor{violet}{1}&amp;\textcolor{violet}{3}\\ 0&amp;0&amp;\textcolor{violet}{1}&amp;\textcolor{violet}{3} \end{pmatrix} \begin{pmatrix}0\\1\\1\\2\end{pmatrix} =\begin{pmatrix}\textcolor{cobalt}{3/4}\\\textcolor{cobalt}{3/4}\\\textcolor{violet}{7/4}\\\textcolor{violet}{7/4}\end{pmatrix}.</div>
<p>每组残差的加权和均为 <span class="math">(1/4)(-3/4)+(3/4)(1/4)=0</span>．</p>
<h3 id="answer-f-2"><a href="#task-f-2" aria-label="返回第 2 题">2</a> 两个子 <span class="math">\sigma</span> 代数的包含关系</h3>
<p>知道第一次的结果时，两组中第二次为正面的概率都等于 <span class="stop"><span class="math">1/2</span>．</span>故 <span class="math">\E[B_2\mid\G]=1/2</span>．常数对任何信息取条件期望仍是原来的常数．另一方面，<span class="math">B_2</span> 本身已经是 <span class="math">\mathcal H</span> 可测的，于是</p>
<div class="math display">\E\big[\E[B_2\mid\G]\mid\mathcal H\big]=\tfrac12,\qquad \E[B_2\mid\mathcal H]=B_2 .</div>
<p>事件 <span class="math">\{B_2=1\}</span> 属于 <span class="stop"><span class="math">\mathcal H</span>，</span>仅凭第一次的结果无法判断这个事件，所以 <span class="math">\mathcal H\not\subseteq\G</span>．塔式性质要求的信息包含关系在这里不成立．</p>
<h3 id="answer-f-3"><a href="#task-f-3" aria-label="返回第 3 题">3</a> 利用竖直截线计算条件概率</h3>
<p>横坐标为 <span class="math">u</span> 时，竖直截线上满足 <span class="math">v\le u</span> 的长度是 <span class="stop"><span class="math">u</span>．</span>取 <span class="stop"><span class="math">Y=U</span>，</span>则 <span class="math">Y</span> 是 <span class="math">\sigma(U)</span> 可测的．对每个博雷尔集 <span class="math">D\subseteq[0,1]</span>，按竖直切片计算面积，</p>
<div class="math display">\int_{\{U\in D\}}\ind{\{V\le U\}}\,d\P =\int_D\left(\int_0^u 1\,dv\right)du =\int_D u\,du=\int_{\{U\in D\}} U\,d\P .</div>
<p>故 <span class="math">\P(V\le U\mid\sigma(U))=U</span> 几乎处处成立．取 <span class="stop"><span class="math">D=[0,1]</span>，</span>得 <span class="math">\P(V\le U)=1/2</span>．</p>
</div><div class="turn">
<a class="prev" href="#page-84">独立性与贝叶斯公式</a>
<a class="next" href="#page-86">随机变量的收敛方式</a>
</div></section>
<section id="chapter-86" data-title="随机变量的收敛方式" class="chapter answer" style="--day:#2244BF;--night:#99B7FF">
<div id="page-86" class="banner" data-folio="86" style="background-image:url(banners/g.webp)"><p>习题解答　·　第 86 页</p><h2>随机变量的收敛方式</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-g">返回习题</a>
<h3 id="answer-g-1"><a href="#task-g-1" aria-label="返回第 1 题">1</a> 每组的首项</h3>
<p>移动区间的每组第一段都从零开始．例如，固定 <span class="stop"><span class="math">\omega=1/3</span>，</span>前四组的首项分别为</p>
<div class="math display">X_1(1/3)=1,\quad X_2(1/3)=1,\quad X_4(1/3)=0,\quad X_8(1/3)=0.</div>
<p>一般地，<span class="math">X_{2^k}=\ind{[0,2^{-k})}</span>．对每个 <span class="stop"><span class="math">\omega&gt;0</span>，</span>取 <span class="math">K</span> 使 <span class="math">2^{-K}\le\omega</span>，则对所有 <span class="math">k\ge K</span> 都有 <span class="math">X_{2^k}(\omega)=0</span>．在 <span class="math">\omega=0</span> 处，各项恒为 <span class="stop"><span class="math">1</span>．</span>极限为零的集合是 <span class="stop"><span class="math">(0,1)</span>，</span>其概率为 <span class="stop"><span class="math">1</span>．</span></p>
<p>这里的 <span class="math">K</span> 可以随样本点而变．对 <span class="stop"><span class="math">\omega=1/3</span>，</span>可取 <span class="stop"><span class="math">K=2</span>．</span>对 <span class="stop"><span class="math">\omega=1/300</span>，</span>最小的 <span class="math">K</span> 为 <span class="stop"><span class="math">9</span>．</span>任何固定的 <span class="math">K</span> 都不适用于区间 <span class="math">(0,2^{-K})</span> 内的点．</p>
<h3 id="answer-g-2"><a href="#task-g-2" aria-label="返回第 2 题">2</a> 区间长度与函数高度</h3>
<p>固定 <span class="stop"><span class="math">\omega&gt;0</span>．</span>当 <span class="math">n&gt;1/\omega</span> 时，<span class="math">\omega</span> 落在区间外，故 <span class="math">Z_n(\omega)=0</span>．因此对每个实数 <span class="stop"><span class="math">\alpha</span>，</span><span class="math">Z_n</span> 都几乎处处收敛到零．</p>
<p>均方误差等于 <span class="math">Z_n^2</span> 图像下的面积．矩形的底长为 <span class="stop"><span class="math">1/n</span>，</span>高为 <span class="stop"><span class="math">n^{2\alpha}</span>，</span>故</p>
<div class="math display">\E[Z_n^2]=\frac{n^{2\alpha}}{n}=n^{2\alpha-1}.</div>
<p>因此 <span class="math">Z_n</span> 均方收敛到零当且仅当 <span class="math">\alpha&lt;1/2</span>．若 <span class="math">\alpha&gt;1/2</span>，则面积趋于无穷．</p>
<figure><button type="button" class="drawing" aria-label="放大随机变量的收敛方式插图"><img width="873" height="276" style="max-width:84.3%" loading="lazy" decoding="async" src="fig/g-sol-1.svg" data-day="fig/g-sol-1.svg" data-night="fig/g-sol-1-night.svg" alt="随机变量的收敛方式插图"></button><figcaption><b>图 70</b> 当 <span class="stop"><span class="math">\alpha=1/2</span>，</span><span class="math">Z_n^2</span> 的高度变为四倍，底长缩至四分之一，面积仍为 <span class="stop"><span class="math">1</span>．</span></figcaption></figure>
<p>平均绝对误差为 <span class="math">\E|Z_n|=n^{\alpha-1}</span>，其临界值为 <span class="stop"><span class="math">\alpha=1</span>．</span>例如，取 <span class="stop"><span class="math">\alpha=3/4</span>，</span>平均绝对误差趋于零，均方误差趋于无穷．</p>
<h3 id="answer-g-3"><a href="#task-g-3" aria-label="返回第 3 题">3</a> 常数的分布函数</h3>
<p>常数 <span class="math">c</span> 的分布函数在 <span class="math">c</span> 处从 <span class="math">0</span> 跳到 <span class="stop"><span class="math">1</span>．</span>对任意 <span class="math">\varepsilon&gt;0</span>，<span class="math">c-\varepsilon</span> 和 <span class="math">c+\varepsilon</span> 都是连续点．由区间概率公式，</p>
<div class="math display">\P(c-\varepsilon&lt;X_n\le c+\varepsilon)=F_n(c+\varepsilon)-F_n(c-\varepsilon).</div>
<p>由依分布收敛，右边趋于 <span class="stop"><span class="math">1-0=1</span>．</span>左边的事件包含于 <span class="math">\{|X_n-c|\le\varepsilon\}</span>，故 <span class="math">\P(|X_n-c|&gt;\varepsilon)</span> 趋于零．</p>
</div><div class="turn">
<a class="prev" href="#page-85">条件期望与正交投影</a>
<a class="next" href="#page-87">大数定律</a>
</div></section>
<section id="chapter-87" data-title="大数定律" class="chapter answer" style="--day:#006B6B;--night:#60DBBD">
<div id="page-87" class="banner" data-folio="87" style="background-image:url(banners/h.webp)"><p>习题解答　·　第 87 页</p><h2>大数定律</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-h">返回习题</a>
<h3 id="answer-h-1"><a href="#task-h-1" aria-label="返回第 1 题">1</a> 与正面概率无关的上界</h3>
<p>切比雪夫不等式给出的上界中，只有因子 <span class="math">p(1-p)</span> 与 <span class="math">p</span> 有关．令 <span class="stop"><span class="math">p=1/2+x</span>，</span>则</p>
<div class="math display">p(1-p)=(1/2+x)(1/2-x)=1/4-x^2.</div>
<p>因此 <span class="math">p(1-p)</span> 在 <span class="math">p=1/2</span> 处取得最大值 <span class="stop"><span class="math">1/4</span>，</span>从而</p>
<div class="math display">\P(|M_n-p|\ge0.05)\le\frac{1}{4n(0.05)^2}=\frac{100}{n}.</div>
<p>令 <span class="stop"><span class="math">100/n\le0.05</span>，</span>得 <span class="stop"><span class="math">n\ge2000</span>．</span>这是充分条件，实际所需的最少次数可能更小．</p>
<p>这个估计对每个给定的 <span class="math">n\ge 2000</span> 成立．从第 <span class="math">2000</span> 次起至少一次偏差达到 <span class="stop"><span class="math">0.05</span>，</span>对应的是各事件的并，不能直接沿用单次上界．</p>
<h3 id="answer-h-2"><a href="#task-h-2" aria-label="返回第 2 题">2</a> 重复记录的方差</h3>
<p>记抛币结果为 <span class="stop"><span class="math">B</span>．</span>以 <span class="math">n=4</span> 为例，比较两种总数的方差．</p>
<div class="math display">\begin{aligned} \text{独立抛四次}\quad &amp;\Var(B_1+B_2+B_3+B_4)=4\times\tfrac14=1,\\ \text{重复记录四次}\quad &amp;\Var(B+B+B+B)=4^2\times\tfrac14=4. \end{aligned}</div>
<p>各项减去均值 <span class="math">1/2</span> 后再展开平方，第一行只有 <span class="math">4</span> 个平方项的期望非零，第二行全部 <span class="math">16</span> 项的期望均为 <span class="stop"><span class="math">1/4</span>．</span>对应的均值方差分别为 <span class="math">1/16</span> 和 <span class="stop"><span class="math">1/4</span>．</span></p>
<p>一般地，<span class="math">(B+\cdots+B)/n=B</span>，方差仍是 <span class="stop"><span class="math">1/4</span>．</span>由于 <span class="math">|B-1/2|</span> 恒等于 <span class="stop"><span class="math">1/2</span>，</span>平均值不会依概率收敛到 <span class="stop"><span class="math">1/2</span>．</span></p>
<h3 id="answer-h-3"><a href="#task-h-3" aria-label="返回第 3 题">3</a> 正部与负部的分解</h3>
<p>先设 <span class="stop"><span class="math">Y_i\ge0</span>，</span>记 <span class="math">T_n=Y_1+\cdots+Y_n</span>，<span class="stop"><span class="math">\mu=\E Y_1</span>，</span><span class="math">\sigma^2=\Var(Y_1)</span>．由切比雪夫不等式，</p>
<div class="math display">\sum_{k\ge1}\P(|T_{k^2}/k^2-\mu|\ge\varepsilon) \le\frac{\sigma^2}{\varepsilon^2}\sum_{k\ge1}\frac1{k^2}&lt;\infty.</div>
<p>由博雷尔和坎泰利的第一引理，对 <span class="math">\varepsilon=1/m</span> 分别应用上述估计，再取可数交，可知 <span class="math">T_{k^2}/k^2</span> 几乎处处趋于 <span class="stop"><span class="math">\mu</span>．</span>对 <span class="math">k^2\le n&lt;(k+1)^2</span>，</p>
<div class="math display">\frac{T_{k^2}}{(k+1)^2}\le\frac{T_n}{n}\le\frac{T_{(k+1)^2}}{k^2}.</div>
<p>这里用到 <span class="math">T_n</span> 非负且单调不减．两端几乎处处趋于 <span class="stop"><span class="math">\mu</span>，</span>故中间一项亦然．</p>
<p>对一般情形，写 <span class="math">Y_i=Y_i^+-Y_i^-</span>，其中 <span class="math">Y_i^\pm=\max(\pm Y_i,0)</span>．两列各自独立同分布，二阶矩均不超过 <span class="stop"><span class="math">\E Y_1^2</span>．</span>在两列均值都收敛的概率为 <span class="math">1</span> 的事件上，极限之差为 <span class="math">\E Y_1^+-\E Y_1^-=\mu</span>．</p>
</div><div class="turn">
<a class="prev" href="#page-86">随机变量的收敛方式</a>
<a class="next" href="#page-88">中心极限定理</a>
</div></section>
<section id="chapter-88" data-title="中心极限定理" class="chapter answer" style="--day:#942961;--night:#FFA0B4">
<div id="page-88" class="banner" data-folio="88" style="background-image:url(banners/i.webp)"><p>习题解答　·　第 88 页</p><h2>中心极限定理</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-i">返回习题</a>
<h3 id="answer-i-1"><a href="#task-i-1" aria-label="返回第 1 题">1</a> 二项概率的连续性修正</h3>
<p>区间 <span class="math">[21,27]</span> 含 <span class="math">27-21+1=7</span> 个整数，对应七个宽为 <span class="math">1</span> 的矩形．首尾两个矩形的中心相距 <span class="math">6</span> 个单位，外侧边界分别为 <span class="math">20.5</span> 和 <span class="stop"><span class="math">27.5</span>，</span>距均值 <span class="math">24</span> 各有 <span class="math">3.5</span> 个单位．</p>
<p>标准差为 <span class="math">\sqrt{48/4}=\sqrt{12}</span>．利用标准正态分布的对称性，<span class="math">\Phi(-x)=1-\Phi(x)</span>，可得以下两个数值．</p>
<div class="math display">\begin{aligned} \text{正态近似}\quad &amp;2\Phi(3.5/\sqrt{12})-1 &amp;&amp;\approx 0.68767858,\\ \text{二项概率}\quad &amp;2^{-48}\sum_{k=21}^{27}\binom{48}{k}&amp;&amp;\approx 0.68767319. \end{aligned}</div>
<p>绝对误差约为 <span class="stop"><span class="math">0.0000054</span>．</span>若省去连续性修正，则近似值为 <span class="math">2\Phi(3/\sqrt{12})-1\approx0.6135</span>．由于 <span class="math">3/\sqrt{12}=1.5/\sqrt3</span>，这一数值等于抛币 <span class="math">12</span> 次时中央三个矩形的面积经连续性修正后的近似值．</p>
<h3 id="answer-i-2"><a href="#task-i-2" aria-label="返回第 2 题">2</a> 标准化总和的特征函数</h3>
<p><span class="math">Y_j</span> 等可能地取 <span class="stop"><span class="math">\pm1</span>，</span>其特征函数为 <span class="math">(e^{it}+e^{-it})/2=\cos t</span>．每个 <span class="math">Y_j/\sqrt n</span> 的特征函数为 <span class="math">\cos(t/\sqrt n)</span>，各项相互独立，故</p>
<div class="math display">\varphi_{W_n}(t)=\cos^n(t/\sqrt n).</div>
<p>固定 <span class="stop"><span class="math">t</span>．</span>当 <span class="math">n</span> 充分大时，<span class="math">|t|/\sqrt n&lt;\pi/2</span>，此时余弦为正，可以取实对数．由 <span class="math">\cos u=1-u^2/2+o(u^2)</span> 及 <span class="math">\log(1+v)=v+o(v)</span> 得</p>
<div class="math display">\log\varphi_{W_n}(t)=n\log\big(\cos(t/\sqrt n)\big) =n\left(-\frac{t^2}{2n}+o(1/n)\right) =-\frac{t^2}{2}+o(1).</div>
<p>取指数，得到特征函数的极限 <span class="stop"><span class="math">e^{-t^2/2}</span>．</span>例如，当 <span class="math">t=1</span> 时，<span class="math">\varphi_{W_{12}}(1)\approx0.6022</span>，<span class="math">\varphi_{W_{48}}(1)\approx0.6055</span>，极限为 <span class="math">e^{-1/2}\approx0.6065</span>．</p>
<h3 id="answer-i-3"><a href="#task-i-3" aria-label="返回第 3 题">3</a> 重复记录与独立试验</h3>
<p>记一次抛币的结果为 <span class="stop"><span class="math">B</span>．</span>重复记录 <span class="math">n</span> 次所得的总和为 <span class="stop"><span class="math">nB</span>．</span>按独立情形的公式计算，得到</p>
<div class="math display">\frac{nB-n/2}{\sqrt n/2}=\sqrt n\,(2B-1).</div>
<p>其绝对值为 <span class="stop"><span class="math">\sqrt n</span>，</span>落在 <span class="math">[-1,1]</span> 内的概率在 <span class="math">n=1</span> 时为 <span class="stop"><span class="math">1</span>，</span>在 <span class="math">n\ge2</span> 时为 <span class="stop"><span class="math">0</span>．</span>各项完全相同，证明中将乘积的期望写成期望之积的步骤不再成立．</p>
<p>例如，<span class="math">n=4</span> 时，重复记录与独立试验所得的特征函数分别为 <span class="math">\cos(2t)</span> 和 <span class="stop"><span class="math">\cos^4(t/2)</span>．</span>在 <span class="math">t=\pi/2</span> 处，两者分别为 <span class="math">-1</span> 与 <span class="stop"><span class="math">1/4</span>．</span>总和 <span class="math">nB</span> 的实际标准差为 <span class="stop"><span class="math">n/2</span>，</span>用它标准化后，结果只取 <span class="math">-1</span> 和 <span class="stop"><span class="math">1</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-87">大数定律</a>
<a class="next" href="#page-89">扩张定理与零一律</a>
</div></section>
<section id="chapter-89" data-title="扩张定理与零一律" class="chapter answer" style="--day:#4134CA;--night:#ADA9FF">
<div id="page-89" class="banner" data-folio="89" style="background-image:url(banners/j.webp)"><p>习题解答　·　第 89 页</p><h2>扩张定理与零一律</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-j">返回习题</a>
<h3 id="answer-j-1"><a href="#task-j-1" aria-label="返回第 1 题">1</a> 边缘分布与独立性</h3>
<p>以第一位的取值为行标，第二位的取值为列标．左表是题给的联合分布，右表是具有相同边缘分布的独立情形．</p>
<div class="math display">\begin{array}{c|cc|c} &amp;0&amp;1&amp;\text{行和}\\ \hline 0&amp;1/6&amp;1/6&amp;\color{teal}1/3\\ 1&amp;1/6&amp;\color{rust}1/2&amp;\color{teal}2/3\\ \hline \text{列和}&amp;\color{cobalt}1/3&amp;\color{cobalt}2/3&amp;1 \end{array} \qquad \begin{array}{c|cc|c} &amp;0&amp;1&amp;\text{行和}\\ \hline 0&amp;1/9&amp;2/9&amp;\color{teal}1/3\\ 1&amp;2/9&amp;\color{rust}4/9&amp;\color{teal}2/3\\ \hline \text{列和}&amp;\color{cobalt}1/3&amp;\color{cobalt}2/3&amp;1 \end{array}</div>
<p>对左表第二行和第二列分别求和，得 <span class="math">\P(B_1=1)=\P(B_2=1)=2/3</span>．同时为 <span class="math">1</span> 的概率是 <span class="stop"><span class="math">1/2</span>，</span>大于 <span class="stop"><span class="math">(2/3)^2=4/9</span>，</span>所以两次结果相互依赖．</p>
<p>右表的每个联合概率都等于对应的行和与列和之积．将两个边缘分布分别写成列向量和行向量，它们的乘积就是秩为 <span class="math">1</span> 的联合概率矩阵．</p>
<div class="named lineeq"><span class="ename">独立时的联合分布</span><div class="math display">\begin{pmatrix}1/3\\2/3\end{pmatrix} \begin{pmatrix}1/3&amp;2/3\end{pmatrix} =\frac19\begin{pmatrix}1&amp;2\\2&amp;4\end{pmatrix}.</div><span class="number">(140)</span></div>
<p>可见各项的边缘分布不足以确定扩张定理所需的联合分布．</p>
<h3 id="answer-j-2"><a href="#task-j-2" aria-label="返回第 2 题">2</a> 正面出现无穷多次的概率</h3>
<p>设 <span class="math">H_m</span> 表示从第 <span class="math">m</span> 次起至少出现一次正面．所求事件为 <span class="math">A=\bigcap_{m\ge1}H_m</span>．若第 <span class="math">k</span> 次正面的概率为 <span class="stop"><span class="math">2^{-k}</span>，</span>则</p>
<div class="math display">0\le \P(A)\le \P(H_m)\le 2^{-m}+2^{-m-1}+\cdots=2^{1-m}.</div>
<p>令 <span class="math">m</span> 趋于无穷，得 <span class="stop"><span class="math">\P(A)=0</span>．</span>并集的概率上界不要求各次抛币独立．</p>
<p>若第 <span class="math">k</span> 次正面的概率为 <span class="stop"><span class="math">1/(k+1)</span>，</span>由独立性，第 <span class="math">m</span> 至第 <span class="math">n</span> 次全为反面的概率是</p>
<div class="math display">\prod_{k=m}^n\left(1-\frac1{k+1}\right) =\frac{m}{m+1}\,\frac{m+1}{m+2}\cdots\frac{n}{n+1} =\frac{m}{n+1}.</div>
<p>固定 <span class="stop"><span class="math">m</span>，</span>令 <span class="math">n</span> 趋于无穷．这些事件递减到 <span class="stop"><span class="math">H_m^c</span>，</span>由上连续性得 <span class="stop"><span class="math">\P(H_m^c)=0</span>．</span>因此 <span class="math">\P(H_m)=1</span> 对每个 <span class="math">m</span> 成立，其可数交的概率也是 <span class="stop"><span class="math">1</span>，</span>即 <span class="stop"><span class="math">\P(A)=1</span>．</span></p>
<h3 id="answer-j-3"><a href="#task-j-3" aria-label="返回第 3 题">3</a> 独立性的作用</h3>
<p>设 <span class="math">B</span> 为唯一一次抛币的结果，每次记录都满足 <span class="stop"><span class="math">B_m=B</span>．</span>对每个 <span class="stop"><span class="math">m</span>，</span>都有 <span class="stop"><span class="math">A=\{B_m=1\}</span>．</span>于是 <span class="math">A</span> 属于尾 <span class="math">\sigma</span> 代数，且 <span class="stop"><span class="math">\P(A)=1/2</span>．</span></p>
<p>取 <span class="stop"><span class="math">C=\{B_1=1\}</span>，</span><span class="stop"><span class="math">D=\{B_2=1\}</span>．</span>由于 <span class="stop"><span class="math">C=D</span>，</span>有 <span class="math">\P(C\cap D)=1/2</span>，而 <span class="math">\P(C)\P(D)=1/4</span>．前段和后段不独立，证明中的乘积等式不成立．</p>
</div><div class="turn">
<a class="prev" href="#page-88">中心极限定理</a>
<a class="next" href="#page-90">马尔可夫链与转移矩阵</a>
</div></section>
<section id="chapter-90" data-title="马尔可夫链与转移矩阵" class="chapter answer" style="--day:#0A6982;--night:#65D9E7">
<div id="page-90" class="banner" data-folio="90" style="background-image:url(banners/k.webp)"><p>习题解答　·　第 90 页</p><h2>马尔可夫链与转移矩阵</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-k">返回习题</a>
<h3 id="answer-k-1"><a href="#task-k-1" aria-label="返回第 1 题">1</a> 给定终点的中间状态</h3>
<p>由 <span class="math">X_0=0</span> 知，时刻 <span class="math">1</span> 的分布为 <span class="stop"><span class="math">(3/4,1/4)</span>．</span>从时刻 <span class="math">1</span> 至时刻 <span class="math">3</span> 还要经过两步．根据 <span class="math">P^2</span> 中对应终点 <span class="math">1</span> 的一列，若 <span class="stop"><span class="math">X_1=0</span>，</span>则 <span class="math">X_3=1</span> 的条件概率为 <span class="stop"><span class="math">5/16</span>，</span>若 <span class="stop"><span class="math">X_1=1</span>，</span>相应的概率为 <span class="stop"><span class="math">6/16</span>．</span>因此</p>
<div class="math display">\P(X_3=1)=\tfrac34\cdot\tfrac5{16}+\tfrac14\cdot\tfrac6{16} =\tfrac{15}{64}+\textcolor{rust}{\tfrac6{64}}=\tfrac{21}{64}.</div>
<p>和式的第二项是 <span class="math">X_1=1</span> 与 <span class="math">X_3=1</span> 同时发生的概率．除以终点为 <span class="math">1</span> 的概率，得到</p>
<div class="math display">\P(X_1=1\mid X_3=1)= \frac{\P(X_1=1,X_3=1)}{\P(X_3=1)}=\frac{6/64}{21/64}=\frac27 .</div>
<p>给定 <span class="math">X_3=1</span> 后，<span class="math">X_1=1</span> 的概率由 <span class="math">1/4</span> 增至 <span class="stop"><span class="math">2/7</span>．</span></p>
<h3 id="answer-k-2"><a href="#task-k-2" aria-label="返回第 2 题">2</a> 转移矩阵的次序</h3>
<p>各步的转移概率只取决于步数和当前状态，故过程具有马尔可夫性．从状态 <span class="math">0</span> 转入 <span class="math">1</span> 的概率在第一步为 <span class="stop"><span class="math">P_{01}=1/4</span>，</span>在第二步为 <span class="stop"><span class="math">R_{01}=1/2</span>．</span>故此链不具有时间齐次性．</p>
<p>第一步的分布分别为 <span class="math">(3/4,1/4)</span> 和 <span class="stop"><span class="math">(1/2,1/2)</span>．</span>右乘第二步的矩阵，得到</p>
<div class="math display">\begin{aligned} (1,0)PR&amp;=(\tfrac34,\tfrac14) \begin{pmatrix}1/2&amp;1/2\\3/4&amp;1/4\end{pmatrix} =(\tfrac9{16},\tfrac7{16}),\\ (1,0)RP&amp;=(\tfrac12,\tfrac12) \begin{pmatrix}3/4&amp;1/4\\1/2&amp;1/2\end{pmatrix} =(\tfrac{10}{16},\tfrac6{16}). \end{aligned}</div>
<p>两步分布不同，故 <span class="stop"><span class="math">PR\ne RP</span>．</span></p>
<h3 id="answer-k-3"><a href="#task-k-3" aria-label="返回第 3 题">3</a> 增广状态</h3>
<p>第一轮从 <span class="math">0</span> 出发，结束时 <span class="math">Z_1</span> 只能取 <span class="math">(0,0)</span> 或 <span class="stop"><span class="math">(1,1)</span>．</span>当 <span class="math">X_n=0</span> 时，下一步的状态也只有这两种．当 <span class="math">X_n=1</span> 时，下一步的状态为 <span class="math">(0,1)</span> 或 <span class="stop"><span class="math">(1,0)</span>，</span>概率各为 <span class="stop"><span class="math">1/2</span>．</span>按题设次序，初始分布和转移矩阵分别为</p>
<div class="math display">(\tfrac34,0,0,\tfrac14),\qquad \begin{pmatrix} 3/4&amp;0&amp;0&amp;1/4\\ 3/4&amp;0&amp;0&amp;1/4\\ 0&amp;1/2&amp;1/2&amp;0\\ 0&amp;1/2&amp;1/2&amp;0 \end{pmatrix}.</div>
<p>相乘得 <span class="math">Z_2</span> 的分布为 <span class="stop"><span class="math">(9,2,2,3)/16</span>．</span>给定 <span class="stop"><span class="math">Y_2=0</span>，</span>只有第一、第三个分量对应的状态符合条件，条件概率分别为 <span class="math">9/11</span> 和 <span class="stop"><span class="math">2/11</span>．</span>于是</p>
<div class="math display">\P(Y_3=1\mid Y_2=0)=\tfrac9{11}\cdot\tfrac14+\tfrac2{11}\cdot\tfrac12=\tfrac{13}{44}.</div>
</div><div class="turn">
<a class="prev" href="#page-89">扩张定理与零一律</a>
<a class="next" href="#page-91">首达时间与平稳分布</a>
</div></section>
<section id="chapter-91" data-title="首达时间与平稳分布" class="chapter answer" style="--day:#9A2B60;--night:#FFA0C7">
<div id="page-91" class="banner" data-folio="91" style="background-image:url(banners/l.webp)"><p>习题解答　·　第 91 页</p><h2>首达时间与平稳分布</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-l">返回习题</a>
<h3 id="answer-l-1"><a href="#task-l-1" aria-label="返回第 1 题">1</a> 非对称游走的首步方程</h3>
<p>从任一内点出发，在四步内到达端点的概率至少为 <span class="stop"><span class="math">(2/3)^4</span>，</span>故平均吸收时间有限．记右端吸收概率为 <span class="stop"><span class="math">h_i</span>，</span>则 <span class="math">3h_i=h_{i-1}+2h_{i+1}</span>，边值为 <span class="stop"><span class="math">h_0=0,h_4=1</span>．</span>移项得</p>
<div class="named lineeq"><span class="ename"></span><div class="math display">h_{i+1}-h_i=\tfrac12(h_i-h_{i-1}).</div><span class="number">(141)</span></div>
<p>各相邻差构成等比数列．四个差之和为 <span class="stop"><span class="math">1</span>，</span>所以 <span class="math">h_1(1+1/2+1/4+1/8)=1</span>，即 <span class="stop"><span class="math">h_1=8/15</span>．</span></p>
<p>平均吸收时间满足 <span class="math">3m_i=3+m_{i-1}+2m_{i+1}</span>，且 <span class="stop"><span class="math">m_0=m_4=0</span>．</span>为消去常数项，令 <span class="stop"><span class="math">u_i=m_i+ci</span>．</span>代入后右端的常数项为 <span class="stop"><span class="math">3-c</span>，</span>故取 <span class="stop"><span class="math">c=3</span>，</span>得到 <span class="math">3u_i=u_{i-1}+2u_{i+1}</span>，边值为 <span class="stop"><span class="math">u_0=0,u_4=12</span>．</span>因此 <span class="math">u_i</span> 的相邻差也是公比为 <span class="math">1/2</span> 的等比数列，总和为原来的 <span class="math">12</span> 倍．故</p>
<div class="named lineeq"><span class="ename"></span><div class="math display">m_1=12h_1-3=12\cdot\frac8{15}-3=\frac{17}{5}.</div><span class="number">(142)</span></div>
<h3 id="answer-l-2"><a href="#task-l-2" aria-label="返回第 2 题">2</a> 停留对平均时间的影响</h3>
<p>记新游走的右端吸收概率和平均吸收时间为 <span class="math">\tilde h_i,\tilde m_i</span>．连续向右直至吸收的概率至少为 <span class="stop"><span class="math">(1/4)^6</span>，</span>所以 <span class="math">\tilde m_i</span> 有限．在各内点处，</p>
<div class="named lineeq"><span class="ename"></span><div class="math display">\begin{aligned} \tilde h_i&amp;=\tfrac14\tilde h_{i-1}+\tfrac12\tilde h_i+\tfrac14\tilde h_{i+1},\\ \tilde m_i&amp;=1+\tfrac14\tilde m_{i-1}+\tfrac12\tilde m_i+\tfrac14\tilde m_{i+1}. \end{aligned}</div><span class="number">(143)</span></div>
<p>将停留项移至左边，再将等式两边乘以 <span class="stop"><span class="math">2</span>．</span>第一式恢复为对称游走的吸收概率方程，第二式的常数项变为 <span class="stop"><span class="math">2</span>．</span>由边值问题解的唯一性，<span class="math">\tilde h_i=i/6</span>，<span class="math">\tilde m_i=2i(6-i)</span>．从 <span class="math">2</span> 出发，右端吸收概率为 <span class="stop"><span class="math">1/3</span>，</span>平均步数为 <span class="stop"><span class="math">16</span>．</span></p>
<h3 id="answer-l-3"><a href="#task-l-3" aria-label="返回第 3 题">3</a> 平稳状态下的单向概率流</h3>
<p>按 <span class="math">0,1,2</span> 的顺序排列状态，转移矩阵为</p>
<div class="named lineeq"><span class="ename"></span><div class="math display">P=\tfrac12\begin{pmatrix}1&amp;1&amp;0\\0&amp;1&amp;1\\1&amp;0&amp;1\end{pmatrix}.</div><span class="number">(144)</span></div>
<p>每列之和为 <span class="stop"><span class="math">1</span>，</span>故 <span class="math">\pi=(1/3,1/3,1/3)</span> 满足 <span class="stop"><span class="math">\pi P=\pi</span>．</span>由 <span class="math">0</span> 到 <span class="math">1</span> 的概率流为 <span class="stop"><span class="math">1/6</span>，</span>反向的概率流为零，细致平衡不成立．任意两状态间至多两步可达，每个状态都能一步返回．链不可约且各状态的周期为 <span class="stop"><span class="math">1</span>，</span>故平稳分布唯一，从任何初始分布出发都收敛到 <span class="stop"><span class="math">\pi</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-90">马尔可夫链与转移矩阵</a>
<a class="next" href="#page-92">鞅与停时</a>
</div></section>
<section id="chapter-92" data-title="鞅与停时" class="chapter answer" style="--day:#4729B9;--night:#BAA9FF">
<div id="page-92" class="banner" data-folio="92" style="background-image:url(banners/q.webp)"><p>习题解答　·　第 92 页</p><h2>鞅与停时</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-q">返回习题</a>
<h3 id="answer-q-1"><a href="#task-q-1" aria-label="返回第 1 题">1</a> 依赖下一步增量的随机时刻</h3>
<p>事件 <span class="math">\{L\le1\}=\{\xi_2=-1\}</span> 与 <span class="math">\F_1=\sigma(\xi_1)</span> 独立，概率为 <span class="stop"><span class="math">1/2</span>．</span>若这个事件属于 <span class="stop"><span class="math">\F_1</span>，</span>则它与自身独立，概率只能为 <span class="math">0</span> 或 <span class="stop"><span class="math">1</span>．</span>因此 <span class="math">L</span> 不是停时．</p>
<p>当 <span class="math">L=2</span> 时，第二步增量为 <span class="stop"><span class="math">1</span>．</span>当 <span class="math">L=1</span> 时，总和中只有第一步增量．因而</p>
<div class="math display">X_L=\xi_1+\xi_2\ind{\{\xi_2=1\}}=\xi_1+\ind{\{\xi_2=1\}}, \qquad \E X_L=0+\tfrac12=\tfrac12 .</div>
<p>这与 <span class="math">\E X_0=0</span> 不同．在停止过程的增量公式中，<span class="math">\ind{\{L&gt;1\}}</span> 不具有 <span class="math">\F_1</span> 可测性，因而不能移到条件期望符号之外．</p>
<h3 id="answer-q-2"><a href="#task-q-2" aria-label="返回第 2 题">2</a> 有界增量与可积停时</h3>
<p>因为 <span class="math">\E\tau&lt;\infty</span>，所以 <span class="math">\tau</span> 几乎处处有限．记 <span class="math">\tau_n=n\wedge\tau</span>．每条满足 <span class="math">\tau&lt;\infty</span> 的路径上，从 <span class="math">n=\tau</span> 起就有 <span class="math">M_{\tau_n}=M_\tau</span>．利用增量的上界，</p>
<div class="math display">|M_{\tau_n}|\le |M_0|+\sum_{j=1}^{\tau_n}|M_j-M_{j-1}| \le |M_0|+C\tau .</div>
<p>右端可积且与 <span class="math">n</span> 无关．对每个有界停时 <span class="stop"><span class="math">\tau_n</span>，</span>有 <span class="math">\E M_{\tau_n}=\E M_0</span>．由支配收敛定理得 <span class="math">\E M_\tau=\E M_0</span>．</p>
<p>从 <span class="math">1</span> 出发首次到达 <span class="math">0</span> 的例子中，增量的绝对值恒为 <span class="stop"><span class="math">1</span>，</span>首达时间 <span class="math">H</span> 的期望无穷，所以上面的 <span class="math">1+H</span> 不能用作可积上界．</p>
<h3 id="answer-q-3"><a href="#task-q-3" aria-label="返回第 3 题">3</a> 给定吸收端点的平均步数</h3>
<p>设 <span class="math">Y_n=X_n^3-3nX_n</span>．因 <span class="math">|X_n|\le |X_0|+n</span> 且起点固定，<span class="math">Y_n</span> 可积并适应于自然滤过．利用对称性，</p>
<div class="math display">\E[X_{n+1}^3\mid\F_n]=\tfrac12(X_n+1)^3+\tfrac12(X_n-1)^3=X_n^3+3X_n.</div>
<p>减去 <span class="math">3(n+1)\E[X_{n+1}\mid\F_n]=3(n+1)X_n</span>，即得 <span class="math">\E[Y_{n+1}\mid\F_n]=Y_n</span>．</p>
<p>令 <span class="math">\tau</span> 为首次到达 <span class="math">0</span> 或 <span class="math">6</span> 的时刻，<span class="math">A=\{X_\tau=6\}</span>．因为 <span class="stop"><span class="math">\E_2\tau=8</span>，</span>且 <span class="math">|Y_{n\wedge\tau}|\le216+18\tau</span>，由有界停时的可选停止定理和支配收敛定理，</p>
<div class="math display">8=\E_2Y_\tau=216\,\P_2(A)-18\,\E_2[\tau\ind A] =72-6\,\E_2[\tau\mid A].</div>
<p>在 <span class="math">A^c</span> 上，<span class="stop"><span class="math">X_\tau=0</span>，</span>所以 <span class="stop"><span class="math">Y_\tau=0</span>．</span>在 <span class="math">A</span> 上，<span class="math">Y_\tau=216-18\tau</span>．代入 <span class="math">\P_2(A)=1/3</span> 得 <span class="math">\E_2[\tau\mid A]=32/3</span>．由全期望公式，先到达 <span class="math">0</span> 的条件下，平均吸收步数为 <span class="math">(8-32/9)/(2/3)=20/3</span>．</p>
</div><div class="turn">
<a class="prev" href="#page-91">首达时间与平稳分布</a>
<a class="next" href="#page-93">连续时间马尔可夫链</a>
</div></section>
<section id="chapter-93" data-title="连续时间马尔可夫链" class="chapter answer" style="--day:#126A5B;--night:#77DEBA">
<div id="page-93" class="banner" data-folio="93" style="background-image:url(banners/m.webp)"><p>习题解答　·　第 93 页</p><h2>连续时间马尔可夫链</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-m">返回习题</a>
<h3 id="answer-m-1"><a href="#task-m-1" aria-label="返回第 1 题">1</a> 一次实际跳跃</h3>
<p>首次跳跃在时刻 <span class="math">s</span> 发生的概率密度为 <span class="stop"><span class="math">2e^{-2s}</span>．</span>跳到状态 <span class="math">1</span> 后，下一次停留时间独立于首次停留时间，超过 <span class="math">t-s</span> 的概率为 <span class="stop"><span class="math">e^{-(t-s)}</span>．</span>两项相乘后对 <span class="math">s</span> 积分，得到</p>
<div class="math display">\int_0^t 2e^{-2s}e^{-(t-s)}\,ds =2e^{-t}\int_0^t e^{-s}\,ds=2(e^{-t}-e^{-2t}).</div>
<p>取 <span class="stop"><span class="math">t=\ln 2</span>，</span>恰有一次跳跃的概率为 <span class="math">2(1/2-1/4)=1/2</span>．此时无跳跃的概率为 <span class="stop"><span class="math">e^{-2t}=1/4</span>，</span>至少两次跳跃的概率为 <span class="math">1-1/4-1/2=1/4</span>．</p>
<p>若只要求 <span class="stop"><span class="math">X_t=1</span>，</span>还需计入跳跃三次、五次等所有奇数次的情形．因此，恰有一次跳跃的概率只是 <span class="math">P_{01}(t)</span> 的一部分．</p>
<h3 id="answer-m-2"><a href="#task-m-2" aria-label="返回第 2 题">2</a> 一次泊松事件的条件分布</h3>
<p>设 <span class="math">T_1</span> 为首次等待时间．对 <span class="stop"><span class="math">0&lt;s\le t</span>，</span>事件 <span class="math">\{T_1\le s,N(t)=1\}</span> 等于在 <span class="math">(0,s]</span> 中恰有一次事件且在 <span class="math">(s,t]</span> 中没有事件．这两个区间不相交，由增量的独立性，</p>
<div class="math display">\P(T_1\le s,N(t)=1) =\lambda s e^{-\lambda s} e^{-\lambda(t-s)} =\lambda s e^{-\lambda t}.</div>
<p>取 <span class="math">s=t</span> 得 <span class="math">\P(N(t)=1)=\lambda t e^{-\lambda t}</span>．因此</p>
<div class="math display">\P(T_1\le s\mid N(t)=1) =\frac{\lambda s e^{-\lambda t}}{\lambda t e^{-\lambda t}}=\frac{s}{t}.</div>
<p>条件分布是 <span class="math">(0,t]</span> 上的均匀分布，与速率 <span class="math">\lambda</span> 无关．</p>
<h3 id="answer-m-3"><a href="#task-m-3" aria-label="返回第 3 题">3</a> 平稳分布与时间比例</h3>
<p>取 <span class="stop"><span class="math">\lambda=a+b</span>，</span>则</p>
<div class="math display">U=I+\frac1{a+b}\begin{pmatrix}-a&amp;a\\ b&amp;-b\end{pmatrix} =\frac1{a+b}\begin{pmatrix}b&amp;a\\ b&amp;a\end{pmatrix}.</div>
<p>两行相同，任意初始分布经一次更新都得到 <span class="math">\pi=(b,a)/(a+b)</span>．因此 <span class="stop"><span class="math">\pi U=\pi</span>，</span>匀化法给出 <span class="stop"><span class="math">\pi P(t)=\pi</span>．</span>反之，若 <span class="math">\nu P(h)=\nu</span> 对所有 <span class="math">h&gt;0</span> 成立，代入短时展开并除以 <span class="stop"><span class="math">h</span>，</span>令 <span class="math">h</span> 趋于零得 <span class="stop"><span class="math">\nu Q=0</span>，</span>故 <span class="stop"><span class="math">\nu U=\nu</span>，</span>从而 <span class="stop"><span class="math">\nu=\pi</span>．</span></p>
<p>从状态 <span class="math">0</span> 出发，第 <span class="math">k</span> 个往返周期在状态 <span class="math">0,1</span> 的停留时间分别记为 <span class="stop"><span class="math">A_k,B_k</span>．</span>两列各自独立同分布，均值为 <span class="stop"><span class="math">1/a,1/b</span>．</span>由强大数定律，几乎处处有</p>
<div class="math display">\lim_n \frac{\sum_{k=1}^n B_k}{\sum_{k=1}^n(A_k+B_k)} =\frac{1/b}{1/a+1/b}=\frac{a}{a+b}.</div>
</div><div class="turn">
<a class="prev" href="#page-92">鞅与停时</a>
<a class="next" href="#page-94">柯尔莫哥洛夫前向与后向方程</a>
</div></section>
<section id="chapter-94" data-title="柯尔莫哥洛夫前向与后向方程" class="chapter answer" style="--day:#253DC3;--night:#93B8FF">
<div id="page-94" class="banner" data-folio="94" style="background-image:url(banners/n.webp)"><p>习题解答　·　第 94 页</p><h2>柯尔莫哥洛夫前向与后向方程</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-n">返回习题</a>
<h3 id="answer-n-1"><a href="#task-n-1" aria-label="返回第 1 题">1</a> 终值与两个起点的差别</h3>
<p>令 <span class="stop"><span class="math">r=T-t</span>．</span>由于 <span class="math">f=(0,1)^{\mathsf T}</span>，所求向量是 <span class="math">P(r)</span> 的第二列．由 <span class="math">P(r)=\Pi+e^{-3r}(I-\Pi)</span> 得</p>
<div class="math display">u_0(t)=\tfrac23(1-e^{-3r}),\qquad u_1(t)=\tfrac23+\tfrac13 e^{-3r}.</div>
<p>两者之差为 <span class="math">u_1(t)-u_0(t)=e^{-3r}</span>．从 <span class="math">t</span> 到 <span class="math">T</span> 的时间间隔越长，两个条件概率的差越小．由于 <span class="stop"><span class="math">dr/dt=-1</span>，</span>对原时刻 <span class="math">t</span> 求导得</p>
<div class="math display">\binom{u_0'(t)}{u_1'(t)} =\binom{-2e^{-3r}}{e^{-3r}} =\binom{2u_0(t)-2u_1(t)}{-u_0(t)+u_1(t)}=-Qu(t).</div>
<p>代入 <span class="stop"><span class="math">r=0</span>，</span>得 <span class="stop"><span class="math">u_0(T)=0</span>，</span><span class="stop"><span class="math">u_1(T)=1</span>，</span>与终值相符．</p>
<h3 id="answer-n-2"><a href="#task-n-2" aria-label="返回第 2 题">2</a> 给定终点的条件分布</h3>
<p>中间状态为 <span class="math">0</span> 且终点为 <span class="math">1</span> 的概率为</p>
<div class="math display">\P(X_t=0,X_T=1)=p_0(t)u_0(t)=\frac23\cdot\frac12=\frac13 .</div>
<p>由 <span class="math">\P(X_T=1)=7/12</span>，得</p>
<div class="math display">\P(X_t=0\mid X_T=1)=\frac{1/3}{7/12}=\frac47.</div>
<figure><button type="button" class="drawing" aria-label="放大柯尔莫哥洛夫前向与后向方程插图"><img width="882" height="165" style="max-width:85.2%" loading="lazy" decoding="async" src="fig/n-sol-1.svg" data-day="fig/n-sol-1.svg" data-night="fig/n-sol-1-night.svg" alt="柯尔莫哥洛夫前向与后向方程插图"></button></figure>
<p>每格概率为 <span class="stop"><span class="math">1/12</span>．</span>在终点为 <span class="math">1</span> 的七格中，四格的中间状态为 <span class="stop"><span class="math">0</span>．</span>后向方程所求的 <span class="math">u_0(t)=\P(X_T=1\mid X_t=0)=1/2</span> 则以中间状态为条件．</p>
<h3 id="answer-n-3"><a href="#task-n-3" aria-label="返回第 3 题">3</a> 累计停留时间</h3>
<p>被积函数非负，由托内利定理可交换积分与期望的次序．从 <span class="math">0</span> 出发，<span class="math">\E[\ind{\{X_s=1\}}]=p_1(s)</span>，故</p>
<div class="math display">\E H_T=\int_0^T\P(X_s=1)\,ds =\frac23\int_0^T(1-e^{-3s})\,ds =\frac{2T}3-\frac29(1-e^{-3T}).</div>
<p>故 <span class="math">\E H_T/T</span> 趋于 <span class="stop"><span class="math">2/3</span>，</span>与状态 <span class="math">1</span> 的平稳概率相同．若初始分布即为平稳分布，各时刻处于 <span class="math">1</span> 的概率均为 <span class="stop"><span class="math">2/3</span>，</span>故每个 <span class="math">T&gt;0</span> 都有 <span class="stop"><span class="math">\E H_T/T=2/3</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-93">连续时间马尔可夫链</a>
<a class="next" href="#page-95">扩散过程与概率密度</a>
</div></section>
<section id="chapter-95" data-title="扩散过程与概率密度" class="chapter answer" style="--day:#93287D;--night:#F5A8E7">
<div id="page-95" class="banner" data-folio="95" style="background-image:url(banners/o.webp)"><p>习题解答　·　第 95 页</p><h2>扩散过程与概率密度</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-o">返回习题</a>
<h3 id="answer-o-1"><a href="#task-o-1" aria-label="返回第 1 题">1</a> 非对称跳跃的漂移</h3>
<p>记向右、向左的跳跃速率分别为 <span class="stop"><span class="math">\lambda_+</span>、</span><span class="stop"><span class="math">\lambda_-</span>．</span>两方向跳跃次数相互独立，均值和方差都分别等于 <span class="math">\lambda_+ t</span> 和 <span class="stop"><span class="math">\lambda_-t</span>．</span>由位移是两次计数之差乘以 <span class="stop"><span class="math">h</span>，</span>得</p>
<div class="named lineeq"><span class="ename">位移的矩</span><div class="math display">\begin{aligned} \E X_t^{(h)}&amp;=ht(\lambda_+-\lambda_-)=t,\\ \Var(X_t^{(h)})&amp;=h^2t(\lambda_++\lambda_-)=t. \end{aligned}</div><span class="number">(145)</span></div>
<p>均值和方差不足以确定极限分布．由两个泊松变量的独立性，得</p>
<div class="named lineeq"><span class="ename">特征函数</span><div class="math display">\E e^{i\xi X_t^{(h)}}=\exp\!\left\{t\left[\frac{\cos(\xi h)-1}{h^2} +i\,\frac{\sin(\xi h)}h\right]\right\}.</div><span class="number">(146)</span></div>
<p>其中余弦项来自速率之和，正弦项来自速率之差．当 <span class="math">h</span> 趋于零时，上式趋于 <span class="math">\exp(it\xi-t\xi^2/2)</span>．因此，对任意固定的 <span class="stop"><span class="math">t&gt;0</span>，</span>位移依分布收敛于 <span class="stop"><span class="math">N(t,t)</span>．</span></p>
<h3 id="answer-o-2"><a href="#task-o-2" aria-label="返回第 2 题">2</a> 终值的条件二阶矩</h3>
<p>从 <span class="math">(s,x)</span> 出发，终值为 <span class="math">x+T-s+2(W_T-W_s)</span>．布朗运动增量的均值为零，方差为 <span class="stop"><span class="math">T-s</span>．</span>由二阶矩等于方差加均值的平方，得</p>
<div class="named lineeq"><span class="ename">条件期望</span><div class="math display">u(s,x)=(x+T-s)^2+4(T-s).</div><span class="number">(147)</span></div>
<p>令 <span class="stop"><span class="math">m=x+T-s</span>，</span>则 <span class="math">\partial_su=-2m-4</span>，<span class="math">\partial_xu=2m</span>，<span class="math">\partial_{xx}u=2</span>．由 <span class="stop"><span class="math">b=1</span>，</span><span class="stop"><span class="math">a=4</span>，</span>得</p>
<div class="named lineeq"><span class="ename">后向方程</span><div class="math display">\partial_su+L_su=(-2m-4)+2m+\tfrac12\cdot4\cdot2=0.</div><span class="number">(148)</span></div>
<p>当 <span class="math">s=T</span> 时，<span class="stop"><span class="math">u(T,x)=x^2</span>．</span>条件期望同时满足后向方程和终值条件．</p>
<h3 id="answer-o-3"><a href="#task-o-3" aria-label="返回第 3 题">3</a> 反射边界下的平稳密度</h3>
<p>平稳时 <span class="math">J</span> 为空间常数，反射边界要求 <span class="stop"><span class="math">J(0)=J(1)=0</span>．</span>因此 <span class="math">\partial_x[(1+x)\pi(x)]=0</span>，从而 <span class="math">\pi(x)=C/(1+x)</span>．利用密度归一化条件，得</p>
<div class="named lineeq"><span class="ename">归一化</span><div class="math display">1=C\int_0^1\frac{dx}{1+x}=C\log 2,\qquad \pi(x)=\frac{1}{(1+x)\log 2}.</div><span class="number">(149)</span></div>
<p>左半区间的概率等于</p>
<div class="named lineeq"><span class="ename">区间概率</span><div class="math display">\int_0^{1/2}\pi(x)\,dx=\frac{\log(3/2)}{\log 2}\approx0.585.</div><span class="number">(150)</span></div>
<p>这一概率介于均匀分布的 <span class="math">1/2</span> 和 <span class="math">a(x)=(1+x)^2</span> 时的 <span class="math">2/3</span> 之间．三种情形都满足 <span class="math">a\pi</span> 为常数，区别在于局部方差随位置增大的速度不同．</p>
</div><div class="turn">
<a class="prev" href="#page-94">柯尔莫哥洛夫前向与后向方程</a>
<a class="next" href="#page-96">扩散过程的时间反演</a>
</div></section>
<section id="chapter-96" data-title="扩散过程的时间反演" class="chapter answer" style="--day:#075A94;--night:#7BCEFF">
<div id="page-96" class="banner" data-folio="96" style="background-image:url(banners/p.webp)"><p>习题解答　·　第 96 页</p><h2>扩散过程的时间反演</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-p">返回习题</a>
<h3 id="answer-p-1"><a href="#task-p-1" aria-label="返回第 1 题">1</a> 两步反向转移</h3>
<p>在 <span class="math">s=0</span> 时，<span class="stop"><span class="math">q=3</span>．</span>取 <span class="stop"><span class="math">h=1</span>，</span>条件均值的系数为 <span class="stop"><span class="math">2/3</span>，</span>条件方差为 <span class="stop"><span class="math">2/3</span>．</span>在 <span class="math">s=1</span> 时，<span class="stop"><span class="math">q=2</span>，</span>这两个数均为 <span class="stop"><span class="math">1/2</span>．</span>因而给定 <span class="stop"><span class="math">Y_0=3</span>，</span>可以用两个相互独立的标准正态变量 <span class="math">\xi_1,\xi_2</span> 表示两次抽样，</p>
<div class="math display">Y_1=2+\sqrt{\tfrac23}\,\xi_1,\qquad Y_2=\tfrac12 Y_1+\sqrt{\tfrac12}\,\xi_2 =1+\sqrt{\tfrac16}\,\xi_1+\sqrt{\tfrac12}\,\xi_2 .</div>
<p>两项独立，故 <span class="math">Y_2</span> 的条件分布为 <span class="math">N(1,1/6+1/2)=N(1,2/3)</span>．若取 <span class="stop"><span class="math">q=3</span>，</span><span class="stop"><span class="math">h=2</span>，</span>直接转移的均值为 <span class="stop"><span class="math">3/3=1</span>，</span>方差为 <span class="stop"><span class="math">2/3</span>，</span>结果相同．</p>
<h3 id="answer-p-2"><a href="#task-p-2" aria-label="返回第 2 题">2</a> 变方差率下的反向漂移</h3>
<p>由 <span class="math">v=0</span> 得 <span class="math">b\rho=(a\rho)'/2</span>．将密度和方差率分别求导，</p>
<div class="math display">\frac{\rho'(x)}{\rho(x)}=-\frac{2x}{1+x^2},\qquad a'(x)=\cos x .</div>
<p>因此正向漂移为</p>
<div class="math display">b(x)=\frac12\left[a'(x)+a(x)\frac{\rho'(x)}{\rho(x)}\right] =\frac{\cos x}2-\frac{x(2+\sin x)}{1+x^2}.</div>
<p>由于 <span class="math">(a\rho)'/\rho=2b</span>，反向漂移 <span class="math">\bar b=-b+2b=b</span>．在 <span class="math">x=0</span> 处，密度的导数为零，方差率的导数为 <span class="stop"><span class="math">1</span>．</span>正确的反向漂移是 <span class="stop"><span class="math">1/2</span>，</span>漏掉 <span class="math">a'(0)</span> 后得到 <span class="stop"><span class="math">-1/2</span>，</span>比正确值小 <span class="stop"><span class="math">1</span>．</span></p>
<h3 id="answer-p-3"><a href="#task-p-3" aria-label="返回第 3 题">3</a> 两时刻的协方差</h3>
<p>反向扩散满足 <span class="math">\E[Y_2\mid Y_0]=Y_0/3</span>，概率流方程给出 <span class="math">Z_2=Z_0/\sqrt3</span>．各变量的均值均为零，因而</p>
<div class="math display">\begin{aligned} \Cov(Y_0,Y_2)&amp;=\E[Y_0\,\E[Y_2\mid Y_0]]=\tfrac13\E[Y_0^2]=1,\\ \Cov(Z_0,Z_2)&amp;=\tfrac1{\sqrt3}\E[Z_0^2]=\sqrt3 . \end{aligned}</div>
<p>两者的起点方差均为 <span class="stop"><span class="math">3</span>，</span>终点方差均为 <span class="stop"><span class="math">1</span>．</span>增量方差的差别完全来自协方差项．</p>
<div class="math display">\Var(Y_2-Y_0)=4-2=2,\qquad \Var(Z_2-Z_0)=4-2\sqrt3 .</div>
<figure><button type="button" class="drawing" aria-label="放大扩散过程的时间反演插图"><img width="984" height="282" style="max-width:95.1%" loading="lazy" decoding="async" src="fig/p-sol-1.svg" data-day="fig/p-sol-1.svg" data-night="fig/p-sol-1-night.svg" alt="扩散过程的时间反演插图"></button><figcaption><b>图 71</b> 左图的椭圆为联合密度的等高线，蓝线为条件均值 <span class="stop"><span class="math">Y_0/3</span>．</span>右图的联合分布集中在直线 <span class="math">Z_2=Z_0/\sqrt3</span> 上．</figcaption></figure>
</div><div class="turn">
<a class="prev" href="#page-95">扩散过程与概率密度</a>
<a class="next" href="#page-97">概率实验</a>
</div></section>
<section id="chapter-97" data-title="概率实验" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-97" class="banner" data-folio="97" style="background-image:url(banners/n.webp)"><p>课后研习　·　第 97 页</p><h2>概率实验</h2></div>
<div class="bodytext">
<div class="try"><a href="../../labs/probability/">打开概率实验室</a></div>
<h3>抛币实验中的四个计算</h3>
<h3>路径与正面总数</h3>
<p>封面画出了独立抛掷一枚公平硬币八次的全部 <span class="math">2^8=256</span> 条路径．记录 <span class="math">10110100</span> 只是其中的一条．从八个位置中选出四个放置 <span class="stop"><span class="math">1</span>，</span>共有 <span class="math">\binom84=70</span> 种选法．因此，指定这条路径的概率是 <span class="stop"><span class="math">1/256</span>，</span>恰有四次正面的概率是 <span class="stop"><span class="math">70/256</span>．</span></p>
<p>在《概率实验室》的“抛币路径”中，改变正面概率 <span class="stop"><span class="math">p</span>，</span>到达各终点的路径数保持不变．中间一根柱的高度变为 <span class="stop"><span class="math">70p^4(1-p)^4</span>．</span></p>
<h3>预测的均方误差</h3>
<p>独立抛掷一枚公平硬币两次．在“条件期望”中，取 <span class="stop"><span class="math">a=b=1</span>，</span>均方误差为 <span class="stop"><span class="math">1/2</span>．</span>改用两组的平均值 <span class="math">1/2</span> 和 <span class="stop"><span class="math">3/2</span>，</span>均方误差降至 <span class="stop"><span class="math">1/4</span>．</span></p>
<p>取 <span class="math">a=0.7</span> 和 <span class="stop"><span class="math">b=1.3</span>，</span>两组的偏差相互抵消．由<a href="#page-22">正交投影的误差分解</a>，</p>
<div class="math display">\E[(X-Z)^2]=\tfrac14+\tfrac12(0.2)^2+\tfrac12(-0.2)^2=0.29 .</div>
<p>平均偏差仍为零，均方误差增加了 <span class="stop"><span class="math">0.04</span>．</span></p>
<h3>正面频率的波动</h3>
<p>在“大数定律”中取 <span class="stop"><span class="math">p=0.50</span>．</span>每行的两次计算使用同一个随机数种子，前 <span class="math">400</span> 次抛币的结果完全相同．</p>
<div class="scroll-table"><table><tr><td></td><td colspan="2"><span class="math">n=400</span></td><td colspan="2"><span class="math">n=1600</span></td></tr><tr><td>种子</td><td>频率</td><td>绝对误差</td><td>频率</td><td>绝对误差</td></tr><tr><td><span class="math">1933</span></td><td><span class="math">181/400</span></td><td><span class="math">0.0475</span></td><td><span class="math">786/1600</span></td><td><span class="math">0.00875</span></td></tr><tr><td><span class="math">1935</span></td><td><span class="math">203/400</span></td><td><span class="math">0.0075</span></td><td><span class="math">777/1600</span></td><td><span class="math">0.014375</span></td></tr></table></div>
<p>样本量从 <span class="math">400</span> 增至 <span class="math">1600</span> 时，<a href="#page-30">频率的标准差</a>由 <span class="math">0.025</span> 减至 <span class="stop"><span class="math">0.0125</span>．</span>表中第一组试验的绝对误差减小了，第二组的绝对误差从 <span class="math">0.0075</span> 增至 <span class="stop"><span class="math">0.014375</span>．</span></p>
<h3>距均值一个标准差以内的概率</h3>
<p>在“中心极限定理”中取 <span class="stop"><span class="math">p=0.50</span>．</span>当 <span class="math">n=12</span> 时，正面总数落在这个范围内的取值为 <span class="stop"><span class="math">5,6,7</span>，</span>概率约为 <span class="stop"><span class="math">0.6123</span>．</span>当 <span class="math">n=48</span> 时，取值为 <span class="math">21</span> 至 <span class="math">27</span> 的整数，概率约为 <span class="stop"><span class="math">0.6877</span>．</span></p>
<p>保持 <span class="stop"><span class="math">n=48</span>，</span>改取 <span class="stop"><span class="math">p=0.05</span>．</span>均值变为 <span class="stop"><span class="math">2.4</span>，</span>标准差约为 <span class="stop"><span class="math">1.51</span>，</span>范围内只有 <span class="math">1,2,3</span> 三个整数．作<a href="#page-34">正态近似</a>时，连续性修正给出的积分区间为 <span class="stop"><span class="math">[0.5,3.5]</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-96">扩散过程的时间反演</a>
<a class="next" href="#page-98">随机过程实验</a>
</div></section>
<section id="chapter-98" data-title="随机过程实验" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-98" class="banner" data-folio="98" style="background-image:url(banners/n.webp)"><p>课后研习　·　第 98 页</p><h2>随机过程实验</h2></div>
<div class="bodytext">
<div class="try"><a href="../../labs/stochastic-processes/">打开随机过程实验室</a></div>
<p>《随机过程实验室》中的三个实验分别计算终点概率、首次到达时间和反向转移密度．下列各式采用实验的初始参数．</p>
<h3>随时间变化的两个条件概率</h3>
<p>在<a href="#page-61">两状态链</a>中，取 <span class="stop"><span class="math">T=\ln 2</span>．</span>记 <span class="math">u_i(t)=\P(X_T=1\mid X_t=i)</span>．以中间状态 <span class="math">X_t</span> 分组，总概率为 <span class="math">p_0(t)u_0(t)+p_1(t)u_1(t)</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大随机过程实验插图"><img width="849" height="285" style="max-width:82.0%" loading="lazy" decoding="async" src="fig/experiments-1.svg" data-day="fig/experiments-1.svg" data-night="fig/experiments-1-night.svg" alt="随机过程实验插图"></button><figcaption><b>图 72</b> 蓝色与绿色部分的高度分别表示两项联合概率．当 <span class="math">t</span> 从 <span class="math">T/3</span> 增至 <span class="stop"><span class="math">2T/3</span>，</span>两项从 <span class="math">1/3,1/4</span> 变为 <span class="stop"><span class="math">1/6,5/12</span>．</span>黄色水平线表示它们的和．</figcaption></figure>
<p>保持 <span class="math">T</span> 不变，改变两种跃迁速率，水平线的位置一般也会改变．例如，若两种速率均为 <span class="stop"><span class="math">1</span>，</span>则 <span class="math">p_1(T)=(1-e^{-2T})/2=3/8</span>．</p>
<h3>随机游走的两种平均时间</h3>
<p>对称随机游走从 <span class="math">2</span> 出发，到达 <span class="math">0</span> 或 <span class="math">6</span> 时停止．记停止时刻为 <span class="stop"><span class="math">\tau</span>．</span>由<a href="#page-47">首步分析</a>或<a href="#page-52">可选停止定理</a>，先到达 <span class="math">6</span> 的概率为 <span class="stop"><span class="math">1/3</span>，</span>平均吸收步数为 <span class="stop"><span class="math">8</span>．</span>若只对到达 <span class="math">6</span> 的路径取平均，相应的条件期望为 <span class="stop"><span class="math">32/3</span>，</span>见<a href="#page-92">鞅与停时习题解答</a>．</p>
<p>按最终到达的端点分类，记 <span class="math">m_j=\E[\tau\mid X_\tau=j]</span>．由全期望公式 <span class="math">8=(2/3)m_0+(1/3)(32/3)</span>，得 <span class="stop"><span class="math">m_0=20/3</span>．</span></p>
<h3>边缘分布与反向转移密度</h3>
<p>令 <span class="stop"><span class="math">X_t=X_0+W_t</span>，</span>其中 <span class="math">X_0</span> 服从标准正态分布且独立于布朗运动．以 <span class="math">r</span> 表示<a href="#page-72">反向时间</a>，取 <span class="stop"><span class="math">Y_r=X_{2-r}</span>．</span>在 <span class="math">r=1</span> 时，<span class="math">Y_1</span> 的方差为 <span class="stop"><span class="math">2</span>．</span>再经过 <span class="stop"><span class="math">h=1/2</span>，</span>边缘方差减至 <span class="stop"><span class="math">3/2</span>．</span>已知 <span class="math">Y_1=2</span> 时，由高斯条件分布公式，</p>
<div class="math display">Y_{3/2}\mid Y_1=2\ \sim\ N\!\left(\tfrac{3}{2},\tfrac{3}{8}\right).</div>
<p>改变当前位置 <span class="stop"><span class="math">x</span>，</span>条件均值变为 <span class="stop"><span class="math">3x/4</span>，</span>条件方差仍为 <span class="stop"><span class="math">3/8</span>．</span>边缘分布则是对所有当前位置按其概率分布取平均的结果．</p>
</div><div class="turn">
<a class="prev" href="#page-97">概率实验</a>
<a class="next" href="#page-99">参考资料</a>
</div></section>
<section id="chapter-99" data-title="参考资料" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-99" class="banner" data-folio="99" style="background-image:url(banners/n.webp)"><p>课后研习　·　第 99 页</p><h2>参考资料</h2></div>
<div class="bodytext">
<h3>原著、教材与课程</h3>
<p>书名与课程名称附有链接．下表采用英文第二版的印刷页码．</p>
<h3>柯尔莫哥洛夫的公理体系</h3>
<p>A. N. Kolmogorov，<a href="https://www.york.ac.uk/depts/maths/histstat/kolmogorov_foundations.pdf"><i>Foundations of the Theory of Probability</i></a>，英文第二版，Nathan Morrison 编订，Chelsea Publishing Company，1956 年．</p>
<div class="scroll-table"><table><tr><td>原著位置</td><td>印刷页码</td><td>本讲义的相关主题</td></tr><tr><td>第一章与第二章</td><td>1 至 20</td><td>事件、公理、条件概率与连续性</td></tr><tr><td>第三章</td><td>21 至 36</td><td>随机变量、无穷维分布与收敛</td></tr><tr><td>第四章</td><td>37 至 46</td><td>抽象积分、数学期望与不等式</td></tr><tr><td>第五章</td><td>47 至 56</td><td>条件期望与零概率条件</td></tr><tr><td>第六章与附录</td><td>57 至 72</td><td>独立性、大数定律与零一律</td></tr></table></div>
<p>原著第 14 至 16 页陈述连续性公理，讨论它与可列可加性的关系．第 27 至 33 页讨论无穷维分布．第 50 至 51 页用球面上的经线说明博雷尔悖论，专题讨论改用单位正方形，便于直接计算面积．</p>
<h3>线性代数的教学参考</h3>
<p>Gilbert Strang，<i>Introduction to Linear Algebra</i>，第 5 版，参阅<a href="https://math.mit.edu/~gs/linearalgebra/ila5/linearalgebra5_1-3.pdf">第 1.3 节</a>的矩阵乘法和<a href="https://math.mit.edu/~gs/linearalgebra/ila5/linearalgebra5_12-1.pdf">第 12.1 节</a>的均值、方差与概率．</p>
<p>MIT 18.06 <a href="https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"><i>Linear Algebra</i></a>，2010 年春季．可对照<a href="https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-1-the-geometry-of-linear-equations/">线性方程的几何解释</a>和<a href="https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-16-projection-matrices-and-least-squares/">投影矩阵与最小二乘法</a>．</p>
<h3>现代定理与补充证明</h3>
<p>Rick Durrett，<a href="https://www.cambridge.org/core/books/probability/DD9A1907F810BB14CCFF022CDFC5677A"><i>Probability: Theory and Examples</i></a>，第 5 版，Cambridge University Press，2019 年．另见<a href="https://sites.math.duke.edu/~rtd/PTE/PTE5_011119.pdf">作者公开的书稿</a>．</p>
<p>第 1 章给出测度与积分基础，附录 A.1 讨论测度扩张．强大数定律和零一律见第 2 章，莱维连续性定理与中心极限定理见第 3.3、3.4 节．第 4.1、4.2 节讨论条件期望与鞅，附录 A.3 证明扩张定理的一般实值序列形式．</p>
<p>Yury Polyanskiy，MIT 6.436J <a href="https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/pages/lecture-notes/"><i>Fundamentals of Probability</i></a>，2018 年秋季．第 7、8 讲介绍抽象积分，第 16 至 18 讲讨论收敛与大数定律．二项分布的连续性修正可参阅宾夕法尼亚州立大学 STAT 414 的<a href="https://online.stat.psu.edu/stat414/Lesson28">正态近似</a>讲义．</p>
</div><div class="turn">
<a class="prev" href="#page-98">随机过程实验</a>
<a class="next" href="#page-100">随机过程篇参考资料</a>
</div></section>
<section id="chapter-100" data-title="随机过程篇参考资料" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-100" class="banner" data-folio="100" style="background-image:url(banners/n.webp)"><p>课后研习　·　第 100 页</p><h2>随机过程篇参考资料</h2></div>
<div class="bodytext">
<h3>马尔可夫过程与扩散理论</h3>
<p>本篇采用从 <span class="math">i</span> 到 <span class="math">j</span> 的转移概率作为转移矩阵的第 <span class="math">i</span> 行第 <span class="math">j</span> 列元素．若将概率分布改写为列向量 <span class="math">\rho=p^{\mathsf T}</span>，则前向方程相应地写为 <span class="math">\rho'=Q^{\mathsf T}\rho</span>．</p>
<h3>柯尔莫哥洛夫方程</h3>
<p>A. Kolmogoroff，<a href="https://doi.org/10.1007/BF01457949"><i>Über die analytischen Methoden in der Wahrscheinlichkeitsrechnung</i></a>，<i>Mathematische Annalen</i>，第 104 卷，1931 年，第 415 至 458 页．另见<a href="https://gdz.sub.uni-goettingen.de/id/PPN235181684_0104">哥廷根数字化中心馆藏原刊</a>．</p>
<p>Robert G. Gallager，MIT 6.262 <i>Discrete Stochastic Processes</i>，2011 年春季．<a href="https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3a19ce0e02d0008877351bfa24f3716a_MIT6_262S11_chap02.pdf">第 2 章</a>介绍泊松过程．<a href="https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3558b08622765d26c2b0a7d2eeeac885_MIT6_262S11_chap03.pdf">第 3 章</a>讨论有限状态链和多步转移概率．<a href="https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/39a87732501aeba518cb3cc47e7e3541_MIT6_262S11_chap06.pdf">第 6 章</a>第 6.2 至 6.4 节讨论嵌入链、前向与后向方程及匀化法．本篇在有限状态空间内推导矩阵方程，避免无穷求和与求导交换次序所需的附加条件．</p>
<p>马尔可夫桥的条件转移概率参见 Marc Corstanje 等，<a href="https://doi.org/10.1080/17442508.2022.2150081"><i>Conditioning continuous-time Markov processes by guiding</i></a>，<i>Stochastics</i>，第 95 卷，2023 年，第 963 至 996 页．</p>
<h3>离散时间链与停时</h3>
<p>David A. Levin、Yuval Peres，<a href="https://pages.uoregon.edu/dlevin/MARKOV/markovmixing.pdf"><i>Markov Chains and Mixing Times</i></a>，第 2 版，第 1.1 节．式（1.10）及其后的注释解释转移矩阵对概率分布和状态函数的两种作用．</p>
<p>Richard Weber，剑桥大学<a href="https://www.statslab.cam.ac.uk/~rrw1/markov/M.pdf"><i>Markov Chains</i></a>．首达时间见第 3.2 节，周期性与收敛见第 9.2、9.3 节，细致平衡见第 11.2 节．吸收链的基本矩阵见 Charles M. Grinstead、J. Laurie Snell，<a href="https://math.dartmouth.edu/~prob/prob/prob.pdf"><i>Introduction to Probability</i></a>，第 11.2 节．</p>
<p>Rick Durrett，<a href="https://services.math.duke.edu/~rtd/PTE/PTE5_011119.pdf"><i>Probability: Theory and Examples</i></a>，第 5 版，第 4.2、4.4、4.8 节．定理 4.8.7 给出简单对称随机游走的吸收概率和平均吸收时间．</p>
<h3>扩散方程与时间反演</h3>
<p>Grigorios A. Pavliotis，<a href="https://doi.org/10.1007/978-1-4939-1323-7"><i>Stochastic Processes and Applications</i></a>，Springer，2014 年．<a href="https://wwwf.imperial.ac.uk/~pavl/PavliotisBook.pdf">作者公开讲义</a>第 3 章介绍随机微分方程，第 4 章讨论扩散方程、概率流与边界条件．</p>
<p>U. G. Haussmann、É. Pardoux，<a href="https://www.i2m.univ-amu.fr/perso/etienne.pardoux/_media/trd.pdf"><i>Time Reversal of Diffusions</i></a>，<i>The Annals of Probability</i>，第 14 卷，1986 年，第 1188 至 1205 页．第 2 节给出时间反演的假设和证明，见式（2.3）与定理 2.1．</p>
<p>Yang Song 等，<a href="https://iclr.cc/virtual/2021/poster/3177"><i>Score-Based Generative Modeling through Stochastic Differential Equations</i></a>，ICLR 2021．反向扩散见第 3 节，概率流常微分方程见第 4.3 节及附录 D.1．本讲义采用递增的反向时间，原论文采用递减的正向时间．</p>
</div><div class="turn">
<a class="prev" href="#page-99">参考资料</a>
<a class="next" href="#page-101">诗中字母的相依性</a>
</div></section>
<section id="chapter-101" data-title="诗中字母的相依性" class="chapter lecture" style="--day:#A12F58;--night:#FF9EBD">
<div id="page-101" class="banner" data-folio="101" style="background-image:url(banners/r.webp)"><p>马尔可夫过程专题　·　101 至 104 页</p><h2>诗中字母的相依性</h2></div>
<div class="bodytext">
<p>普希金的长篇诗体小说《叶甫盖尼·奥涅金》中，有一段文字的元音字母占 <span class="stop"><span class="math">43.19\%</span>．</span>在辅音之后，这个比例约为 <span class="stop"><span class="math">66.3\%</span>．</span>在元音之后，比例降至 <span class="stop"><span class="math">12.8\%</span>．</span></p>
<p>这些数字来自马尔可夫于 <span class="math">1913</span> 年在圣彼得堡帝国科学院报告的统计结果．他从第一章开头依次取了 <span class="math">20\,000</span> 个俄文字母，范围包括第一章和第二章开头十六节．硬音号、软音号、空格和标点均不计入．</p>
<p>以 <span class="math">0</span> 表示辅音字母，<span class="math">1</span> 表示元音字母．按马尔可夫的计数，<span class="math">20\,000</span> 个字母中有 <span class="math">11\,362</span> 个辅音，<span class="math">8\,638</span> 个元音．每相邻两个字母组成一对．除首尾两个字母外，每个字母分属相邻的两对．换行时仍连续计数，整段首尾不相接，故共有 <span class="math">19\,999</span> 对．</p>
<figure><button type="button" class="drawing" aria-label="放大诗中字母的相依性插图"><img width="1068" height="336" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/r-1.svg" data-day="fig/r-1.svg" data-night="fig/r-1-night.svg" alt="诗中字母的相依性插图"></button><figcaption><b>图 73</b> 色段的长度与字母对的个数成正比．辅音后接元音和元音后接辅音各有 <span class="math">7534</span> 对，两类合计 <span class="math">15\,068</span> 对，占全部相邻对的比例约为 <span class="stop"><span class="math">75.34\%</span>．</span></figcaption></figure>
<p>马尔可夫数得连续两个元音共 <span class="math">1104</span> 对．按原文的计数，首尾字母均为辅音，每个元音都有前一个字母和后一个字母．所以 <span class="math">01</span> 和 <span class="math">10</span> 各有 <span class="math">8638-1104=7534</span> 对．末尾的辅音没有后继，故 <span class="math">00</span> 的对数为 <span class="math">11\,361-7534=3827</span>．</p>
<h3>由条件频率估计转移概率</h3>
<p>设一阶齐次马尔可夫链的转移概率为 <span class="stop"><span class="math">a=P_{01}</span>，</span><span class="stop"><span class="math">b=P_{11}</span>．</span>把前一字母相同的各对分为一组，组内后一个字母为元音的比例给出相应的估计．</p>
<div class="named mainformula"><span class="ename">条件频率</span><div class="math display">\widehat a=\frac{7534}{11361}\approx0.6631,\qquad \widehat b=\frac{1104}{8638}\approx0.1278.</div><span class="number">(151)</span></div>
<p>相邻字母若独立同分布，两种条件下的元音概率应当相等．这里两组频率相差约 <span class="stop"><span class="math">0.5353</span>．</span>若按整段的元音频率 <span class="math">0.4319</span> 拟合独立模型，相邻两字母分属两类的概率为 <span class="math">2\times0.4319\times0.5681\approx0.4907</span>，低于实际频率 <span class="stop"><span class="math">0.7534</span>．</span></p>
<div class="try"><a href="../../labs/markov/#letters">实验　相邻字母与元音比例</a></div>
<div class="folio" id="page-102" data-folio="102"><a href="#page-102">第 102 页</a></div>
<h3>相隔若干步的条件概率</h3>
<p>用 <span class="math">X_t</span> 表示模型中第 <span class="math">t</span> 个字母的类别．设 <span class="math">0&lt;a,b&lt;1</span>，记 <span class="stop"><span class="math">\rho=b-a</span>．</span>当 <span class="math">X_t=0</span> 时，<span class="math">X_{t+1}</span> 的条件均值是 <span class="stop"><span class="math">a</span>．</span>当 <span class="math">X_t=1</span> 时，条件均值是 <span class="stop"><span class="math">b</span>．</span>这两个值可以写成一个式子．</p>
<div class="named lineeq"><span class="ename">一步预测</span><div class="math display">\E[X_{t+1}\mid X_t]=a+\rho X_t.</div><span class="number">(152)</span></div>
<p>若 <span class="stop"><span class="math">\P(X_t=1)=p</span>，</span>则下一步的元音概率为 <span class="stop"><span class="math">a+\rho p</span>．</span>要使分布保持不变，须有 <span class="stop"><span class="math">p=a+\rho p</span>．</span>以下令链从这个平稳分布出发．</p>
<div class="named lineeq"><span class="ename">平稳分布</span><div class="math display">p=\frac{a}{1-b+a},\qquad \P(X_t=0)=1-p.</div><span class="number">(153)</span></div>
<p>代入诗中的两个条件频率，得到 <span class="stop"><span class="math">p=8638/19999</span>．</span>这个分母是相邻对的总数．统计整段文字时，末尾的辅音也计入总数，所得的元音频率为 <span class="stop"><span class="math">8638/20000</span>．</span></p>
<p>将一步预测式两端减去 <span class="stop"><span class="math">p</span>，</span>常数项因 <span class="math">a+\rho p=p</span> 而消去，得到</p>
<div class="math display">\E[X_{t+1}-p\mid X_t]=\rho(X_t-p).</div>
<p>由马尔可夫性，已知从时刻 <span class="math">t</span> 到 <span class="math">t+h</span> 的全部状态时，下一步的条件均值只取决于 <span class="stop"><span class="math">X_{t+h}</span>．</span>再对 <span class="math">X_t</span> 取条件期望，由塔式性质，</p>
<div class="math display">\E[X_{t+h+1}-p\mid X_t]=\rho\,\E[X_{t+h}-p\mid X_t].</div>
<p>从 <span class="math">h=0</span> 开始递推，得</p>
<div class="named mainformula"><span class="ename">多步预测</span><div class="math display">\E[X_{t+h}-p\mid X_t]=\rho^h(X_t-p).</div><span class="number">(154)</span></div>
<figure><button type="button" class="drawing" aria-label="放大诗中字母的相依性插图"><img width="924" height="276" style="max-width:89.3%" loading="lazy" decoding="async" src="fig/r-2.svg" data-day="fig/r-2.svg" data-night="fig/r-2-night.svg" alt="诗中字母的相依性插图"></button><figcaption><b>图 74</b> 在拟合的模型中，两列点分别表示从辅音和元音出发，经过 <span class="math">h</span> 步后出现元音的概率．因 <span class="stop"><span class="math">\rho&lt;0</span>，</span>两者的大小关系每隔一步交换一次，差的绝对值为 <span class="stop"><span class="math">|\rho|^h</span>．</span></figcaption></figure>
<p>将多步预测式两端乘以 <span class="math">X_t-p</span> 再取期望，利用 <span class="math">\E[(X_t-p)^2]=p(1-p)</span>，得到</p>
<div class="named lineeq"><span class="ename">滞后协方差</span><div class="math display">\Cov(X_t,X_{t+h})=p(1-p)\rho^h.</div><span class="number">(155)</span></div>
<div class="folio" id="page-103" data-folio="103"><a href="#page-103">第 103 页</a></div>
<h3>元音频率的均方收敛</h3>
<p>记前 <span class="math">n</span> 个字母中的元音数为 <span class="math">S_n=X_1+\cdots+X_n</span>，元音频率为 <span class="math">\overline X_n=S_n/n</span>．平稳性给出 <span class="math">\E[\overline X_n]=p</span>．展开和的方差，得到</p>
<div class="math display">\Var(S_n)=\sum_{i=1}^n\sum_{j=1}^n\Cov(X_i,X_j).</div>
<p>对角线上有 <span class="math">n</span> 个方差项．若 <span class="stop"><span class="math">j-i=h&gt;0</span>，</span>则 <span class="math">i</span> 可以从 <span class="math">1</span> 取到 <span class="stop"><span class="math">n-h</span>，</span>共有 <span class="math">n-h</span> 项．交换 <span class="math">i,j</span> 又得同样多的项．</p>
<figure><button type="button" class="drawing" aria-label="放大诗中字母的相依性插图"><img width="951" height="378" style="max-width:91.9%" loading="lazy" decoding="async" src="fig/r-3.svg" data-day="fig/r-3.svg" data-night="fig/r-3-night.svg" alt="诗中字母的相依性插图"></button><figcaption><b>图 75</b> 六个相邻位置的相关系数矩阵．蓝色表示正相关，红色表示负相关．右图将间隔相同的项合并，六行的项数之和为 <span class="stop"><span class="math">36</span>．</span></figcaption></figure>
<p>每个协方差等于相应的相关系数乘以 <span class="stop"><span class="math">p(1-p)</span>．</span>将 <span class="math">\Var(S_n)</span> 除以 <span class="stop"><span class="math">n^2</span>，</span>得到</p>
<div class="named mainformula"><span class="ename">频率的方差</span><div class="math display">\Var(\overline X_n)=\frac{p(1-p)}{n} \left[1+2\sum_{h=1}^{n-1}\left(1-\frac hn\right)\rho^h\right].</div><span class="number">(156)</span></div>
<p>当 <span class="math">\rho=0</span> 时，括号内只剩 <span class="stop"><span class="math">1</span>．</span>对任意 <span class="stop"><span class="math">|\rho|&lt;1</span>，</span>用绝对值估计各项，括号内的数不超过 <span class="math">1+2\sum_{h=1}^\infty|\rho|^h=(1+|\rho|)/(1-|\rho|)</span>．所以</p>
<div class="named lineeq"><span class="ename">均方大数定律</span><div class="math display">\lim_{n\to\infty}\E[(\overline X_n-p)^2]=\lim_{n\to\infty}\Var(\overline X_n)=0.</div><span class="number">(157)</span></div>
<p>再求方差比的极限．对固定的 <span class="stop"><span class="math">h</span>，</span><span class="math">1-h/n</span> 趋于 <span class="stop"><span class="math">1</span>．</span>求和号内从第 <span class="math">H</span> 项起的尾和的绝对值不超过 <span class="math">\sum_{h=H}^\infty|\rho|^h</span>．这个上界与 <span class="math">n</span> 无关，且随 <span class="math">H</span> 增大趋于零．于是</p>
<div class="math display">\lim_{n\to\infty}\frac{\Var(S_n)}{np(1-p)} =1+2\sum_{h=1}^\infty\rho^h=\frac{1+\rho}{1-\rho}.</div>
<p>代入 <span class="math">\rho\approx-0.53534</span>，极限约为 <span class="stop"><span class="math">0.303</span>．</span>负相关使长段中的元音数比独立模型所预测的更集中．</p>
<div class="folio" id="page-104" data-folio="104"><a href="#page-104">第 104 页</a></div>
<h3>连续一百个字母中的元音数</h3>
<p>马尔可夫将原文依次分为 <span class="math">200</span> 组，每组 <span class="math">100</span> 个字母．记各组元音数为 <span class="math">K_1,\ldots,K_{200}</span>．原论文第 <span class="math">156</span> 页列出的前五个数为 <span class="math">42,46,40,44,43</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大诗中字母的相依性插图"><img width="966" height="273" style="max-width:93.3%" loading="lazy" decoding="async" src="fig/r-4.svg" data-day="fig/r-4.svg" data-night="fig/r-4-night.svg" alt="诗中字母的相依性插图"></button><figcaption><b>图 76</b> 横轴为每组的元音数，柱顶为组数．紫色三柱共 <span class="math">31+43+29=103</span> 组，占全部组数的一半以上．</figcaption></figure>
<p>由频数表得到 <span class="math">\sum_i K_i=8638</span>，<span class="math">\sum_i K_i^2=374098</span>，平均数为 <span class="stop"><span class="math">43.19</span>．</span></p>
<div class="named lineeq"><span class="ename">经验方差</span><div class="math display">\frac1{200}\sum_{i=1}^{200}(K_i-43.19)^2=\frac{374098}{200}-43.19^2=5.1139.</div><span class="number">(158)</span></div>
<p>原文以舍入后的 <span class="math">43.2</span> 为中心，得到 <span class="stop"><span class="math">5.114</span>．</span>若各字母独立，元音概率取 <span class="stop"><span class="math">0.4319</span>，</span>则每组元音数的方差为 <span class="math">100\times0.4319\times0.5681\approx24.54</span>．</p>
<p>对拟合的一阶平稳链，在频率方差公式中取 <span class="stop"><span class="math">n=100</span>，</span>再乘以 <span class="stop"><span class="math">100^2</span>，</span>得到 <span class="math">\Var(S_{100})\approx7.54</span>．经验方差与独立模型的方差之比约为 <span class="stop"><span class="math">0.208</span>，</span>一阶链预测的方差比约为 <span class="stop"><span class="math">0.307</span>．</span>一阶模型解释了方差减小的趋势，预测值仍偏大．</p>
<h3>前两个字母的影响</h3>
<p>原论文第 <span class="math">159</span> 页还记载了 <span class="math">115</span> 次连续三个元音和 <span class="math">505</span> 次连续三个辅音．在 <span class="math">11</span> 后，元音频率为 <span class="math">115/1104\approx0.104</span>，在 <span class="math">01</span> 后约为 <span class="stop"><span class="math">0.131</span>．</span>两者末位相同，一阶链为它们指定相同的转移概率 <span class="stop"><span class="math">b</span>．</span>若要分别拟合这两个频率，可用最近两个字母组成状态，得到二阶模型．</p>
<h3 class="tasks" id="tasks-r">习题<a href="#page-117">查看解答</a></h3>
<div class="question" id="task-r-1"><a href="#answer-r-1" aria-label="第 1 题解答">1</a><div>从原文的 <span class="math">19\,999</span> 个相邻对中等概率抽取一对．求两个位置上元音示性变量的相关系数，并与 <span class="math">\widehat b-\widehat a</span> 比较．</div></div>
<div class="question" id="task-r-2"><a href="#answer-r-2" aria-label="第 2 题解答">2</a><div>若一阶链的初始分布任意，证明 <span class="math">\overline X_n</span> 仍均方收敛于 <span class="stop"><span class="math">p</span>．</span></div></div>
<div class="question" id="task-r-3"><a href="#answer-r-3" aria-label="第 3 题解答">3</a><div>求 <span class="math">01</span> 后接元音的比例，写出以字母对为状态的转移矩阵的一般形式．</div></div>
</div><div class="turn">
<a class="prev" href="#page-100">随机过程篇参考资料</a>
<a class="next" href="#page-105">平稳分布与长期行为</a>
</div></section>
<section id="chapter-105" data-title="平稳分布与长期行为" class="chapter lecture" style="--day:#176A65;--night:#69E2D3">
<div id="page-105" class="banner" data-folio="105" style="background-image:url(banners/s.webp)"><p>马尔可夫过程专题　·　105 至 108 页</p><h2>平稳分布与长期行为</h2></div>
<div class="bodytext">
<p>交替链从 <span class="math">0</span> 出发，偶数步必在 <span class="stop"><span class="math">0</span>，</span>奇数步必在 <span class="stop"><span class="math">1</span>．</span>在前 <span class="math">100</span> 个时刻中等概率抽取一个时刻，两个状态各有一半的机会被选中．</p>
<p>设 <span class="math">P</span> 是有限状态齐次链的转移矩阵，<span class="stop"><span class="math">p(k)=p(0)P^k</span>．</span>独立于链，从 <span class="math">0,\ldots,n-1</span> 中等概率抽取一个时刻．按抽中的时刻取平均，得到该时刻的状态分布</p>
<div class="named lineeq"><span class="ename">切萨罗平均</span><div class="math display">a_n=\frac1n\sum_{k=0}^{n-1}p(k).</div><span class="number">(159)</span></div>
<figure><button type="button" class="drawing" aria-label="放大平稳分布与长期行为插图"><img width="1068" height="258" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/s-1.svg" data-day="fig/s-1.svg" data-night="fig/s-1-night.svg" alt="平稳分布与长期行为插图"></button><figcaption><b>图 77</b> 方格中的数字为交替链当时所在的状态．两行各取七项平均，六项相同．右乘 <span class="math">P</span> 后删去首项 <span class="stop"><span class="math">p(0)</span>，</span>添入末项 <span class="stop"><span class="math">p(7)</span>．</span></figcaption></figure>
<p>对任意有限链，中间各项也都相消．于是</p>
<div class="named mainformula"><span class="ename">首末两项之差</span><div class="math display">a_nP-a_n=\frac{p(n)-p(0)}{n}.</div><span class="number">(160)</span></div>
<p>右边各分量的绝对值至多为 <span class="stop"><span class="math">1/n</span>．</span>概率向量组成有限维空间中的有界闭集，故可取子列 <span class="math">a_{n_k}</span> 收敛到概率向量 <span class="stop"><span class="math">\pi</span>．</span>沿此子列取极限，得到 <span class="stop"><span class="math">\pi P=\pi</span>．</span>这就证明了平稳分布的存在性，无须假定 <span class="math">p(n)</span> 收敛．</p>
<h3>非负性与唯一性</h3>
<p><span class="math">P</span> 的每行和为 <span class="stop"><span class="math">1</span>，</span>故全为 <span class="math">1</span> 的列向量是右特征向量．平稳分布是特征值 <span class="math">1</span> 对应的左特征向量，还须非负且分量和为 <span class="stop"><span class="math">1</span>．</span>例如 <span class="math">P=I_2</span> 时，<span class="math">(2,-1)</span> 的分量和为 <span class="stop"><span class="math">1</span>，</span>却含负分量．此时任一概率向量都平稳．即使将 <span class="math">(1,-1)</span> 乘上任意常数，分量和仍为零，无法归一化为概率向量．</p>
<p>若链不可约，任意两状态间都有正概率的路径．非零的非负行向量 <span class="math">v</span> 若满足 <span class="stop"><span class="math">vP=v</span>，</span>必处处为正．事实上，取 <span class="stop"><span class="math">v_i&gt;0</span>，</span>对每个 <span class="math">j</span> 选 <span class="math">m</span> 使 <span class="math">(P^m)_{ij}&gt;0</span>，则 <span class="math">v_j\ge v_i(P^m)_{ij}&gt;0</span>．</p>
<p>设 <span class="math">\rho,\pi</span> 都平稳．取 <span class="math">c=\min_i\rho_i/\pi_i</span>，则 <span class="math">\rho-c\pi</span> 非负，右乘 <span class="math">P</span> 不变，且至少有一个零分量，故只能为零．分量求和得 <span class="stop"><span class="math">c=1</span>，</span>从而 <span class="stop"><span class="math">\rho=\pi</span>．</span></p>
<div class="folio" id="page-106" data-folio="106"><a href="#page-106">第 106 页</a></div>
<h3>一个时刻的分布与一条路径上的频率</h3>
<p>设 <span class="math">N_j(n)</span> 是 <span class="math">X_0,\ldots,X_{n-1}</span> 中状态 <span class="math">j</span> 出现的次数．在一条路径上，<span class="math">N_j(n)/n</span> 是指示函数的时间平均．对所有路径取期望，得到</p>
<div class="named lineeq"><span class="ename">平均访问频率</span><div class="math display">\E\left[\frac{N_j(n)}n\right]=\frac1n\sum_{k=0}^{n-1}\P(X_k=j)=(a_n)_j.</div><span class="number">(161)</span></div>
<figure><button type="button" class="drawing" aria-label="放大平稳分布与长期行为插图"><img width="1050" height="330" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/s-2.svg" data-day="fig/s-2.svg" data-night="fig/s-2-night.svg" alt="平稳分布与长期行为插图"></button><figcaption><b>图 78</b> 交替链从 <span class="math">0</span> 出发，横坐标均为 <span class="stop"><span class="math">n</span>．</span>左图的概率在 <span class="math">0</span> 与 <span class="math">1</span> 之间交替．右图计入初始时刻，频率与 <span class="math">1/2</span> 的差至多为 <span class="stop"><span class="math">1/(2n)</span>．</span></figcaption></figure>
<p>有限不可约链的 <span class="math">a_n</span> 的每个收敛子列都以唯一的平稳分布 <span class="math">\pi</span> 为极限，故 <span class="math">a_n</span> 收敛到 <span class="stop"><span class="math">\pi</span>．</span>对任意初始分布，沿单条路径还有下列更强的结论．</p>
<div class="named mainformula"><span class="ename">时间平均</span><div class="math display">\P\left(\lim_{n\to\infty}\frac{N_j(n)}n=\pi_j\ \text{对所有 }j\right)=1.</div><span class="number">(162)</span></div>
<p>为证明此式，对每个状态 <span class="math">i</span> 预先按 <span class="math">P</span> 的第 <span class="math">i</span> 行独立抽样无穷次．各行的样本及初始状态相互独立．第 <span class="math">r</span> 次从 <span class="math">i</span> 出发时，取该行第 <span class="math">r</span> 个样本作为下一状态．给定已有的路径，下一次所用的样本仍服从指定的行分布，故这条链的转移矩阵为 <span class="stop"><span class="math">P</span>．</span></p>
<p>记前 <span class="math">n</span> 步中从 <span class="math">i</span> 到 <span class="math">j</span> 的次数为 <span class="stop"><span class="math">C_{ij}(n)</span>．</span>由强大数定律，第 <span class="math">i</span> 行前 <span class="math">r</span> 个样本中 <span class="math">j</span> 的频率几乎处处趋于 <span class="stop"><span class="math">P_{ij}</span>．</span>若 <span class="math">N_i(n)</span> 趋于无穷，在上述极限中取 <span class="math">r=N_i(n)</span> 即得 <span class="math">C_{ij}(n)/N_i(n)</span> 趋于 <span class="stop"><span class="math">P_{ij}</span>．</span>若访问次数有界，两项 <span class="math">C_{ij}(n)</span> 与 <span class="math">N_i(n)P_{ij}</span> 都有界．因此几乎处处有</p>
<div class="named lineeq"><span class="ename">转移次数</span><div class="math display">C_{ij}(n)=N_i(n)P_{ij}+o(n).</div><span class="number">(163)</span></div>
<p>将各个起点的次数相加，得到 <span class="math">X_1,\ldots,X_n</span> 中 <span class="math">j</span> 的出现次数，与 <span class="math">N_j(n)</span> 至多相差 <span class="stop"><span class="math">1</span>．</span>除以 <span class="stop"><span class="math">n</span>，</span>可知频率向量的每个子列极限都满足平稳方程．由唯一性和有界性，频率向量几乎处处收敛到 <span class="stop"><span class="math">\pi</span>．</span>对任意状态函数 <span class="stop"><span class="math">f</span>，</span>按状态分组即得</p>
<div class="named lineeq"><span class="ename">遍历定理</span><div class="math display">\lim_{n\to\infty}\frac1n\sum_{k=0}^{n-1}f(X_k)=\sum_j\pi_j f(j)\quad\text{几乎处处}.</div><span class="number">(164)</span></div>
<div class="folio" id="page-107" data-folio="107"><a href="#page-107">第 107 页</a></div>
<h3>非周期性与分布收敛</h3>
<p>设有限链不可约．从状态 <span class="math">i</span> 出发，以正概率返回 <span class="math">i</span> 的所有正步数的最大公约数称为周期．交替链的周期是 <span class="stop"><span class="math">2</span>．</span>若各状态的周期均为 <span class="stop"><span class="math">1</span>，</span>则称链非周期．这时存在 <span class="math">m</span> 使 <span class="math">P^m</span> 的每一项都为正．</p>
<p>固定状态 <span class="math">i</span> 和一个返回步数 <span class="stop"><span class="math">b</span>．</span>返回路径可以拼接，故返回步数模 <span class="math">b</span> 的余数对加法封闭．每个余数的 <span class="math">b-1</span> 倍是它的相反数，故这些余数构成子群．由贝祖等式，最大公约数 <span class="math">1</span> 可写成有限个返回步数的整数线性组合，故所有余数都出现．每类选一个返回步数，再加任意多个 <span class="stop"><span class="math">b</span>，</span>便得到一切充分大的步数．在两端接上从任一起点到 <span class="math">i</span> 及从 <span class="math">i</span> 到任一终点的路径，有限多个起终点对可共用一个充分大的 <span class="stop"><span class="math">m</span>．</span></p>
<p>设状态数为 <span class="stop"><span class="math">d</span>，</span>取 <span class="math">0&lt;\varepsilon&lt;1</span> 使 <span class="math">(P^m)_{ij}\ge\varepsilon/d</span>．令 <span class="math">J</span> 的每项为 <span class="stop"><span class="math">1/d</span>，</span>则 <span class="math">P^m=\varepsilon J+(1-\varepsilon)B</span>，其中 <span class="math">B</span> 也是转移矩阵．任意分布 <span class="math">p</span> 满足 <span class="stop"><span class="math">pJ=\pi J</span>．</span>记 <span class="math">\|v\|_1=\sum_j|v_j|</span>，由三角不等式和 <span class="math">B</span> 的行和为 <span class="math">1</span> 得</p>
<div class="named mainformula"><span class="ename">距离收缩</span><div class="math display">\|pP^m-\pi\|_1=(1-\varepsilon)\|(p-\pi)B\|_1\le(1-\varepsilon)\|p-\pi\|_1.</div><span class="number">(165)</span></div>
<p>写成 <span class="stop"><span class="math">n=km+r</span>，</span>其中 <span class="stop"><span class="math">0\le r&lt;m</span>．</span>从 <span class="math">pP^r</span> 出发，连续使用 <span class="math">k</span> 次不等式，距离至多为 <span class="math">2(1-\varepsilon)^k</span>．故对任意初始分布 <span class="stop"><span class="math">p</span>，</span>都有 <span class="math">\lim_n pP^n=\pi</span>．</p>
<h3>平稳状态下的净概率流</h3>
<figure><button type="button" class="drawing" aria-label="放大平稳分布与长期行为插图"><img width="1002" height="393" style="max-width:96.8%" loading="lazy" decoding="async" src="fig/s-3.svg" data-day="fig/s-3.svg" data-night="fig/s-3-night.svg" alt="平稳分布与长期行为插图"></button><figcaption><b>图 79</b> 两条链的平稳分布都是均匀分布．标注为平稳流量 <span class="stop"><span class="math">\pi_iP_{ij}</span>．</span>右图每条边的顺时针净流量为 <span class="stop"><span class="math">(6-2)/24=1/6</span>，</span>各顶点的净流入量仍为零．</figcaption></figure>
<p>在平稳分布下，按时间倒序观察时的一步转移概率可由相邻两时刻的联合概率求得．</p>
<div class="named lineeq"><span class="ename">反向转移</span><div class="math display">\bar P_{ij}=\P(X_n=j\mid X_{n+1}=i)=\frac{\pi_jP_{ji}}{\pi_i}.</div><span class="number">(166)</span></div>
<p>若满足细致平衡 <span class="math">\pi_iP_{ij}=\pi_jP_{ji}</span>，对 <span class="math">i</span> 求和即得平稳性，且 <span class="stop"><span class="math">\bar P=P</span>，</span>称链可逆．右图中顺时针转移概率为 <span class="stop"><span class="math">3/4</span>，</span>反向为 <span class="stop"><span class="math">1/4</span>，</span>故链不可逆．</p>
<div class="folio" id="page-108" data-folio="108"><a href="#page-108">第 108 页</a></div>
<h3>访问次数与停留时间</h3>
<p>设有限状态不可约齐次连续时间链的离开速率为 <span class="stop"><span class="math">q_i&gt;0</span>，</span>嵌入链的转移矩阵为 <span class="stop"><span class="math">R</span>，</span>平稳分布为 <span class="stop"><span class="math">\alpha</span>．</span>在前 <span class="math">n</span> 次停留中，状态 <span class="math">i</span> 约占 <span class="math">\alpha_i n</span> 次．由<a href="#page-57">第 57 页</a>的指数等待时间公式，每次在 <span class="math">i</span> 平均停留 <span class="stop"><span class="math">1/q_i</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大平稳分布与长期行为插图"><img width="1068" height="249" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/s-4.svg" data-day="fig/s-4.svg" data-night="fig/s-4-night.svg" alt="平稳分布与长期行为插图"></button><figcaption><b>图 80</b> 依次访问 <span class="math">0,1,2</span> 再回到 <span class="stop"><span class="math">0</span>，</span>离开速率分别为 <span class="stop"><span class="math">2,3,6</span>．</span>蓝、黄、绿分别表示状态 <span class="stop"><span class="math">0,1,2</span>，</span>每次平均停留时间为 <span class="stop"><span class="math">1/2,1/3,1/6</span>．</span></figcaption></figure>
<p>每次访问 <span class="math">i</span> 时的停留时间相互独立，同服从 <span class="math">\operatorname{Exp}(q_i)</span>．前 <span class="math">n</span> 次停留中访问 <span class="math">i</span> 的次数 <span class="math">N_i(n)</span> 满足 <span class="math">N_i(n)/n</span> 几乎处处趋于 <span class="math">\alpha_i&gt;0</span>．按强大数定律，将这 <span class="math">N_i(n)</span> 次停留的平均时长乘以 <span class="stop"><span class="math">N_i(n)/n</span>，</span>所得几乎处处趋于 <span class="stop"><span class="math">\alpha_i/q_i</span>．</span>设第 <span class="math">n</span> 次跳跃时刻为 <span class="stop"><span class="math">T_n</span>，</span>则 <span class="math">T_n/n</span> 趋于正常数 <span class="math">\sum_j\alpha_j/q_j</span>，故 <span class="math">T_{n+1}/T_n</span> 趋于 <span class="stop"><span class="math">1</span>．</span>用相邻跳跃时刻的累计停留时间夹住任意时刻的累计值，得到几乎处处成立的极限</p>
<div class="named mainformula"><span class="ename">时间比例</span><div class="math display">\lim_{t\to\infty}\frac1t\int_0^t\ind{\{X_s=i\}}\,ds =\pi_i=\frac{\alpha_i/q_i}{\sum_j\alpha_j/q_j}.</div><span class="number">(167)</span></div>
<p>令 <span class="math">D</span> 为对角元是 <span class="math">q_i</span> 的对角矩阵．因 <span class="math">\pi D</span> 与 <span class="math">\alpha</span> 成比例，<span class="math">Q=D(R-I)</span> 满足 <span class="stop"><span class="math">\pi Q=0</span>．</span>由<a href="#page-61">第 61 页</a>起讨论的前向与后向方程，<span class="math">p'=pQ</span> 与 <span class="math">u'=-Qu</span> 分别描述分布和终值的条件期望．以 <span class="math">\pi</span> 为初始分布，常函数 <span class="math">p(t)=\pi</span> 解前向方程．反过来，若分布保持不变，则其导数为零，故必有 <span class="stop"><span class="math">\pi Q=0</span>．</span></p>
<p>若概率向量 <span class="math">\rho</span> 满足 <span class="stop"><span class="math">\rho Q=0</span>，</span>则 <span class="math">\rho D</span> 右乘 <span class="math">R</span> 后保持不变，归一化后必等于 <span class="stop"><span class="math">\alpha</span>．</span>这也证明了连续时间链的平稳分布唯一，即使嵌入链有周期也如此．</p>
<h3 class="tasks" id="tasks-s">习题<a href="#page-118">查看解答</a></h3>
<div class="question" id="task-s-1"><a href="#answer-s-1" aria-label="第 1 题解答">1</a><div>设 <span class="stop"><span class="math">P=I_2</span>，</span>初始分布为 <span class="stop"><span class="math">(1/2,1/2)</span>．</span>求状态 <span class="math">0</span> 的时间平均的分布和期望，并与同一初始分布下的交替链比较．</div></div>
<div class="question" id="task-s-2"><a href="#answer-s-2" aria-label="第 2 题解答">2</a><div>对上页右图的三状态链，计算 <span class="stop"><span class="math">P^2</span>，</span>求使 <span class="math">P^2</span> 各项至少为 <span class="math">\varepsilon/3</span> 的最大 <span class="stop"><span class="math">\varepsilon</span>，</span>并给出 <span class="math">2k</span> 步后分布与平稳分布的距离上界．</div></div>
<div class="question" id="task-s-3"><a href="#answer-s-3" aria-label="第 3 题解答">3</a><div>写出本页图中的 <span class="stop"><span class="math">Q</span>，</span>核对 <span class="stop"><span class="math">\pi Q=0</span>．</span>设 <span class="stop"><span class="math">u(T)=f</span>，</span>利用后向方程证明 <span class="math">\pi u(t)=\pi f</span>，并解释其概率意义．</div></div>
</div><div class="turn">
<a class="prev" href="#page-101">诗中字母的相依性</a>
<a class="next" href="#page-109">网页排名、隐状态与采样</a>
</div></section>
<section id="chapter-109" data-title="网页排名、隐状态与采样" class="chapter lecture" style="--day:#3444CD;--night:#95B3FF">
<div id="page-109" class="banner" data-folio="109" style="background-image:url(banners/t.webp)"><p>马尔可夫过程专题　·　109 至 112 页</p><h2>网页排名、隐状态与采样</h2></div>
<div class="bodytext">
<p>网页 <span class="math">A</span> 有两个链接，分别指向 <span class="math">B</span> 和 <span class="stop"><span class="math">C</span>．</span>网页 <span class="math">B</span> 只链接到 <span class="stop"><span class="math">C</span>．</span>若每步等可能地选取当前页的一个链接，从 <span class="math">A</span> 出发至多两步就会到达 <span class="stop"><span class="math">C</span>．</span>网页 <span class="math">C</span> 没有出链，称为<strong>悬挂节点</strong>．</p>
<p>在 <span class="math">C</span> 处，规定下一页从全部三页中等可能地选取，包括 <span class="math">C</span> 本身．按 <span class="math">A,B,C</span> 的次序，记均匀分布为 <span class="stop"><span class="math">u=(1,1,1)/3</span>．</span>补上第三行后，转移矩阵为</p>
<div class="named lineeq"><span class="ename">链接矩阵</span><div class="math display">S=\begin{pmatrix}0&amp;1/2&amp;1/2\\0&amp;0&amp;1\\1/3&amp;1/3&amp;1/3\end{pmatrix}.</div><span class="number">(168)</span></div>
<p>PageRank 还允许从任一页随机跳转．每步以概率 <span class="math">d=0.85</span> 按 <span class="math">S</span> 转移，以概率 <span class="math">1-d=0.15</span> 按 <span class="math">u</span> 选页．记 <span class="math">\mathbf 1</span> 为全 <span class="math">1</span> 的列向量，得到</p>
<div class="named mainformula"><span class="ename">转移矩阵</span><div class="math display">G=dS+(1-d)\mathbf 1u=\frac1{120} \begin{pmatrix}6&amp;57&amp;57\\6&amp;6&amp;108\\40&amp;40&amp;40\end{pmatrix}.</div><span class="number">(169)</span></div>
<p>例如，从 <span class="math">A</span> 到 <span class="math">B</span> 的概率为 <span class="math">0.85/2+0.15/3=57/120</span>．从 <span class="math">C</span> 出发，两种选法给出的分布都是 <span class="stop"><span class="math">u</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大网页排名、隐状态与采样插图"><img width="1074" height="288" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/t-1.svg" data-day="fig/t-1.svg" data-night="fig/t-1-night.svg" alt="网页排名、隐状态与采样插图"></button><figcaption><b>图 81</b> 左图仅画出网页原有的链接．右图按转移矩阵 <span class="math">G</span> 计算，三段的长度依次表示访问 <span class="math">A,B,C</span> 的概率．最下一行是平稳分布．</figcaption></figure>
<p>从 <span class="math">p(0)=u</span> 开始，每步右乘 <span class="stop"><span class="math">G</span>．</span>前两步的结果为</p>
<div class="named lineeq"><span class="ename">两次迭代</span><div class="math display">p(1)=\frac{(52,103,205)}{360},\qquad p(2)=\frac{(4565,5891,11144)}{21600}.</div><span class="number">(170)</span></div>
<p>矩阵 <span class="math">G</span> 的每个元素都至少为 <span class="stop"><span class="math">0.05</span>，</span>故这条链不可约且非周期．从任意初始分布出发，<span class="math">p(n)</span> 都收敛到唯一的平稳分布 <span class="stop"><span class="math">\pi</span>．</span>各页的 PageRank 就是 <span class="math">\pi</span> 的各个分量．</p>
<p>解 <span class="math">\pi G=\pi</span> 及 <span class="math">\pi\mathbf 1=1</span>，得 <span class="math">\pi=(800,1140,2109)/4049</span>．没有出链的 <span class="math">C</span> 的长期访问频率约为 <span class="stop"><span class="math">0.521</span>，</span>在三页中排名第一．</p>
<div class="try"><a href="../../labs/markov/#rank">实验　网页排名</a></div>
<div class="folio" id="page-110" data-folio="110"><a href="#page-110">第 110 页</a></div>
<h3>隐马尔可夫模型</h3>
<p>设 <span class="math">(X_n)</span> 是取值于 <span class="math">\{0,1\}</span> 的齐次马尔可夫链，每一步以概率 <span class="math">3/4</span> 保持原状态．仪器给出的读数 <span class="math">Y_n</span> 也只有 <span class="math">0,1</span> 两种，每次以概率 <span class="math">3/4</span> 正确报告状态．给定整段状态序列，各次读数相互独立，每次读数的分布只依赖当时的状态．</p>
<p>这是一个<strong>隐马尔可夫模型</strong>（HMM）．记转移概率为 <span class="stop"><span class="math">P_{ij}</span>，</span>发射概率为 <span class="math">B_{jy}=\P(Y_n=y\mid X_n=j)</span>．本例中两个矩阵的数值恰好相同．</p>
<div class="named lineeq"><span class="ename">转移与发射</span><div class="math display">P=\begin{pmatrix}3/4&amp;1/4\\1/4&amp;3/4\end{pmatrix},\qquad B=\begin{pmatrix}3/4&amp;1/4\\1/4&amp;3/4\end{pmatrix}.</div><span class="number">(171)</span></div>
<p>在语音识别中，隐状态可表示发音所处的阶段，观测是声学特征．在词性标注中，隐状态是词性，观测是句中各个词．</p>
<h3>根据读数逐步更新状态分布</h3>
<p>设已读到 <span class="math">y_0,\ldots,y_n</span>，记给定这些读数后 <span class="math">X_n</span> 的条件分布为 <span class="stop"><span class="math">r_n</span>．</span>下一步先用全概率公式求预测分布 <span class="stop"><span class="math">s=r_nP</span>．</span>再读到 <span class="math">Y_{n+1}=y</span> 时，由贝叶斯公式，</p>
<div class="named mainformula"><span class="ename">前向滤波</span><div class="math display">r_{n+1}(j)=\frac{s_j B_{jy}}{\sum_i s_i B_{iy}}.</div><span class="number">(172)</span></div>
<p>分母是给定已有读数，下一次读到 <span class="math">y</span> 的概率．设 <span class="math">X_0</span> 取 <span class="math">0,1</span> 等可能．第一次读到 <span class="math">1</span> 时，<span class="stop"><span class="math">r_0(1)=3/4</span>．</span>若读到 <span class="stop"><span class="math">0</span>，</span>则 <span class="stop"><span class="math">r_0(1)=1/4</span>．</span></p>
<figure><button type="button" class="drawing" aria-label="放大网页排名、隐状态与采样插图"><img width="1014" height="261" style="max-width:98.0%" loading="lazy" decoding="async" src="fig/t-2.svg" data-day="fig/t-2.svg" data-night="fig/t-2-night.svg" alt="网页排名、隐状态与采样插图"></button><figcaption><b>图 82</b> 前两次读数分别为 <span class="math">11</span> 和 <span class="stop"><span class="math">01</span>．</span>前三列色条表示 <span class="stop"><span class="math">X_0</span>、</span>预测的 <span class="math">X_1</span> 和更新后的 <span class="math">X_1</span> 取 <span class="math">1</span> 的概率，末列表示下一次读数 <span class="math">Y_2</span> 为 <span class="math">1</span> 的概率．</figcaption></figure>
<p>例如，首次读到 <span class="math">1</span> 后，预测 <span class="math">X_1=1</span> 的概率为 <span class="math">(3/4)^2+(1/4)^2=5/8</span>．再次读到 <span class="math">1</span> 后，状态 <span class="math">0,1</span> 的权重分别为 <span class="math">(3/8)(1/4)=3/32</span> 和 <span class="math">(5/8)(3/4)=15/32</span>，故 <span class="stop"><span class="math">r_1(1)=5/6</span>．</span></p>
<p>若 <span class="stop"><span class="math">r_1(1)=z</span>，</span>则 <span class="math">X_2=1</span> 的预测概率为 <span class="stop"><span class="math">1/4+z/2</span>，</span>再按发射概率求平均，得 <span class="math">Y_2=1</span> 的预测概率为 <span class="stop"><span class="math">3/8+z/4</span>．</span>两行最后一次读数相同，预测结果分别为 <span class="math">7/12</span> 和 <span class="stop"><span class="math">15/28</span>．</span>因此观测序列 <span class="math">(Y_n)</span> 不具有一阶马尔可夫性．</p>
<div class="folio" id="page-111" data-folio="111"><a href="#page-111">第 111 页</a></div>
<h3>以给定分布为平稳分布的马尔可夫链</h3>
<p>在网页排名中，给定转移矩阵 <span class="stop"><span class="math">G</span>，</span>求平稳分布 <span class="stop"><span class="math">\pi</span>．</span>在马尔可夫链蒙特卡罗方法（MCMC）中，给定目标分布 <span class="stop"><span class="math">\pi</span>，</span>要构造以它为平稳分布的链，再沿样本路径计算平均值．</p>
<p>设状态为 <span class="stop"><span class="math">0,1,2,3,4</span>，</span>相应的权重为 <span class="stop"><span class="math">1,2,4,2,1</span>．</span>记权重为 <span class="stop"><span class="math">w_i</span>，</span>则 <span class="stop"><span class="math">\pi_i=w_i/Z</span>，</span>其中 <span class="math">Z=\sum_i w_i=10</span>．若状态很多，逐项求和计算 <span class="math">Z</span> 可能很困难．以下转移规则只用两个权重的比值，<span class="math">\pi_j/\pi_i=w_j/w_i</span>．</p>
<h3>Metropolis 算法</h3>
<p>在状态 <span class="math">i</span> 处，以相同概率提议向左或向右走一步．若越界，则留在原处．记提议矩阵为 <span class="stop"><span class="math">Q</span>，</span>把越界提议计入 <span class="stop"><span class="math">Q_{ii}</span>．</span>相邻两点之间有 <span class="math">Q_{ij}=Q_{ji}=1/2</span>．对于提议到达的相邻状态 <span class="stop"><span class="math">j</span>，</span>接受概率为</p>
<div class="named mainformula"><span class="ename">接受概率</span><div class="math display">A_{ij}=\min\left\{1,\frac{w_j}{w_i}\right\}.</div><span class="number">(173)</span></div>
<p>具体地，每步独立抽取一个在 <span class="math">[0,1]</span> 上均匀分布且与提议独立的数 <span class="stop"><span class="math">U</span>．</span>若 <span class="stop"><span class="math">U\le A_{ij}</span>，</span>则转入 <span class="stop"><span class="math">j</span>，</span>否则留在 <span class="stop"><span class="math">i</span>．</span>所以当 <span class="math">j\ne i</span> 时，实际转移概率为 <span class="math">P_{ij}=Q_{ij}A_{ij}</span>，而 <span class="math">P_{ii}=1-\sum_{j\ne i}P_{ij}</span>．</p>
<figure><button type="button" class="drawing" aria-label="放大网页排名、隐状态与采样插图"><img width="978" height="312" style="max-width:94.5%" loading="lazy" decoding="async" src="fig/t-3.svg" data-day="fig/t-3.svg" data-night="fig/t-3-night.svg" alt="网页排名、隐状态与采样插图"></button><figcaption><b>图 83</b> 各点上方为权重，下方为留在原处的概率．横线上标出的数是实际转移概率．从 <span class="math">1</span> 到 <span class="math">2</span> 的概率为 <span class="stop"><span class="math">1/2</span>，</span>从 <span class="math">2</span> 到 <span class="math">1</span> 的概率为 <span class="stop"><span class="math">1/4</span>．</span></figcaption></figure>
<p>平稳时，两个方向的概率流相等，<span class="math">\P(X_n=1,X_{n+1}=2)=(2/10)(1/2)=1/10</span>，<span class="math">\P(X_n=2,X_{n+1}=1)=(4/10)(1/4)=1/10</span>．由 <span class="math">Q</span> 的对称性，对 <span class="math">i\ne j</span> 有</p>
<div class="named lineeq"><span class="ename">细致平衡</span><div class="math display">\pi_iP_{ij}=\frac{Q_{ij}}Z\min\{w_i,w_j\}=\pi_jP_{ji}.</div><span class="number">(174)</span></div>
<p>当 <span class="math">i=j</span> 时等式自然成立．对 <span class="math">i</span> 求和，得 <span class="math">\sum_i\pi_iP_{ij}=\pi_j\sum_iP_{ji}=\pi_j</span>，故 <span class="stop"><span class="math">\pi P=\pi</span>．</span>细致平衡是平稳性的充分条件．</p>
<div class="folio" id="page-112" data-folio="112"><a href="#page-112">第 112 页</a></div>
<h3>时间平均与停留次数</h3>
<p>从 <span class="math">X_0=0</span> 出发，第一步到达 <span class="math">2</span> 的概率为零．沿一条路径长期观察，状态 <span class="math">2</span> 出现的频率趋于 <span class="stop"><span class="math">0.4</span>．</span></p>
<p>相邻两点可以相互到达，故链不可约．由有限不可约链的遍历定理，对任意状态函数 <span class="math">f</span> 和任意初态，以概率 <span class="math">1</span> 有</p>
<div class="named mainformula"><span class="ename">时间平均</span><div class="math display">\lim_{N\to\infty}\frac1N\sum_{n=0}^{N-1}f(X_n) =\sum_{i=0}^4\pi_i f(i).</div><span class="number">(175)</span></div>
<p>取 <span class="math">f(i)=\ind{\{i=2\}}</span>，右端为 <span class="stop"><span class="math">0.4</span>．</span>取 <span class="stop"><span class="math">f(i)=i</span>，</span>利用权重关于 <span class="math">2</span> 的对称性，得右端为 <span class="stop"><span class="math">2</span>．</span>同一路径上相邻两次取值一般相关．</p>
<figure><button type="button" class="drawing" aria-label="放大网页排名、隐状态与采样插图"><img width="1068" height="312" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/t-4.svg" data-day="fig/t-4.svg" data-night="fig/t-4-night.svg" alt="网页排名、隐状态与采样插图"></button><figcaption><b>图 84</b> 左图从左到右依次为 <span class="math">X_0</span> 至 <span class="stop"><span class="math">X_{11}</span>．</span>右图按状态计数，黄色的五个点分属两段连续停留的时间，状态 <span class="math">2</span> 的频率为 <span class="stop"><span class="math">5/12</span>．</span></figcaption></figure>
<p>在 <span class="math">2</span> 处拒绝提议后，状态仍为 <span class="stop"><span class="math">2</span>，</span>应再计一次．若只保留起点与状态改变后的记录，序列变成 <span class="math">0,1,2,3,4,3,2,1</span>，其中 <span class="math">2</span> 的频率变为 <span class="stop"><span class="math">2/8</span>．</span></p>
<h4>非对称提议</h4>
<p>若 <span class="math">Q_{ij}&gt;0</span> 而两个方向的提议概率不同，Metropolis 与 Hastings 的接受规则取 <span class="math">A_{ij}=\min\{1,w_jQ_{ji}/(w_iQ_{ij})\}</span>．此时 <span class="math">\pi_iP_{ij}</span> 等于 <span class="math">w_iQ_{ij}</span> 与 <span class="math">w_jQ_{ji}</span> 中较小者除以 <span class="stop"><span class="math">Z</span>，</span>细致平衡仍然成立．</p>
<div class="try"><a href="../../labs/markov/#metro">实验　Metropolis 采样</a></div>
<h3 class="tasks" id="tasks-t">习题<a href="#page-119">查看解答</a></h3>
<div class="question" id="task-t-1"><a href="#answer-t-1" aria-label="第 1 题解答">1</a><div>取 <span class="stop"><span class="math">d=1/2</span>，</span>求三个网页的平稳分布，并给出排名．</div></div>
<div class="question" id="task-t-2"><a href="#answer-t-2" aria-label="第 2 题解答">2</a><div>设前两次读数依次为 <span class="stop"><span class="math">0,1</span>．</span>求给定这两次读数后 <span class="math">X_1=1</span> 和 <span class="math">X_0=1</span> 各自的条件概率．</div></div>
<div class="question" id="task-t-3"><a href="#answer-t-3" aria-label="第 3 题解答">3</a><div>五状态链只在状态改变时记录新状态．求这条新链的转移概率与平稳分布，并求状态 <span class="math">2</span> 的长期频率．</div></div>
</div><div class="turn">
<a class="prev" href="#page-105">平稳分布与长期行为</a>
<a class="next" href="#page-113">决策过程与扩散模型</a>
</div></section>
<section id="chapter-113" data-title="决策过程与扩散模型" class="chapter lecture" style="--day:#7631AD;--night:#D2ABFF">
<div id="page-113" class="banner" data-folio="113" style="background-image:url(banners/u.webp)"><p>马尔可夫过程专题　·　113 至 116 页</p><h2>决策过程与扩散模型</h2></div>
<div class="bodytext">
<p>设一次试验有两种方案．采用方案 <span class="math">A</span> 可得 <span class="math">2</span> 分，试验随即结束．采用方案 <span class="stop"><span class="math">B</span>，</span>成功与失败的概率各为 <span class="stop"><span class="math">1/2</span>．</span>成功得 <span class="math">3</span> 分，试验结束．失败得 <span class="math">0</span> 分，若还有试验机会，可重新选择方案．各次采用方案 <span class="math">B</span> 时，成功与否相互独立．</p>
<h3>剩余次数与最优选择</h3>
<p>只剩一次机会时，方案 <span class="math">B</span> 的期望得分为 <span class="stop"><span class="math">3/2</span>，</span>应选 <span class="stop"><span class="math">A</span>．</span>还有两次机会时，若第一次选 <span class="stop"><span class="math">B</span>，</span>失败后仍可选 <span class="stop"><span class="math">A</span>．</span>这种策略的期望得分为</p>
<div class="math display">\tfrac12\cdot3+\tfrac12\cdot2=\tfrac52 .</div>
<figure><button type="button" class="drawing" aria-label="放大决策过程与扩散模型插图"><img width="990" height="333" style="max-width:95.7%" loading="lazy" decoding="async" src="fig/u-1.svg" data-day="fig/u-1.svg" data-night="fig/u-1-night.svg" alt="决策过程与扩散模型插图"></button><figcaption><b>图 85</b> 还有两次机会时的最优策略．绿色斜线表示第一次试验成功，红色横线表示失败．只有失败后才需作第二次选择．</figcaption></figure>
<p>记还有 <span class="math">h</span> 次机会时的最大期望得分为 <span class="stop"><span class="math">v_h</span>，</span>规定 <span class="stop"><span class="math">v_0=0</span>．</span>若先选 <span class="stop"><span class="math">B</span>，</span>失败后的最大期望得分为 <span class="stop"><span class="math">v_{h-1}</span>．</span>比较两个方案得</p>
<div class="named mainformula"><span class="ename">最优值递推式</span><div class="math display">v_h=\max\left\{2,\ \tfrac32+\tfrac12v_{h-1}\right\}.</div><span class="number">(176)</span></div>
<p>由此算得 <span class="stop"><span class="math">v_1=2</span>，</span><span class="stop"><span class="math">v_2=5/2</span>，</span><span class="stop"><span class="math">v_3=11/4</span>．</span>对 <span class="stop"><span class="math">h\ge2</span>，</span>有 <span class="stop"><span class="math">v_{h-1}\ge2</span>，</span>故先选 <span class="math">B</span> 总比立即取得 <span class="math">2</span> 分有利．由 <span class="math">3-v_h=(3-v_{h-1})/2</span> 可得</p>
<div class="math display">v_h=3-2^{1-h},\qquad h\ge1 .</div>
<p>每增加一次机会，最大期望得分与 <span class="math">3</span> 分之差就减半．</p>
<h4>状态的选取</h4>
<p>若只记录试验是否已经结束，第一次选 <span class="math">B</span> 失败后，状态与试验开始时相同．当初始机会共有两次时，在这两个时刻应当分别选 <span class="math">B</span> 和 <span class="stop"><span class="math">A</span>．</span>将剩余次数 <span class="math">h</span> 也记入状态，就可以用同一条规则决定每一步的选择．</p>
<div class="folio" id="page-114" data-folio="114"><a href="#page-114">第 114 页</a></div>
<h3>马尔可夫决策过程</h3>
<p>在有限状态空间中，设处于状态 <span class="math">s</span> 时可从有限集 <span class="math">A(s)</span> 中选择动作．给定当前状态 <span class="math">s</span> 和所选动作 <span class="stop"><span class="math">a</span>，</span>下一状态 <span class="math">j</span> 与本步报酬的联合分布与此前的历史无关．记转移概率为 <span class="stop"><span class="math">P_{sj}(a)</span>，</span>本步报酬的期望为 <span class="stop"><span class="math">r(s,a)</span>．</span></p>
<p>策略 <span class="math">\mu(a\mid s)</span> 指定在 <span class="math">s</span> 选择 <span class="math">a</span> 的概率．固定这一策略后，按所选动作分类，状态序列的转移矩阵为</p>
<div class="named lineeq"><span class="ename">固定策略</span><div class="math display">P^\mu_{sj}=\sum_{a\in A(s)}\mu(a\mid s)P_{sj}(a).</div><span class="number">(177)</span></div>
<p>有限步决策中，策略可以随剩余步数 <span class="math">h</span> 改变．设从 <span class="math">s</span> 出发，余下 <span class="math">h</span> 步的最大期望总报酬为 <span class="stop"><span class="math">V_h(s)</span>，</span>且 <span class="stop"><span class="math">V_0(s)=0</span>．</span>第一步选定 <span class="math">a</span> 后，若到达 <span class="stop"><span class="math">j</span>，</span>余下各步的最大期望总报酬为 <span class="stop"><span class="math">V_{h-1}(j)</span>．</span>先对 <span class="math">j</span> 求期望，再在各动作中取最大值，得到贝尔曼方程</p>
<div class="math display">V_h(s)=\max_{a\in A(s)} \left\{r(s,a)+\sum_j P_{sj}(a)V_{h-1}(j)\right\}.</div>
<p>围棋中，确定合法着法所需的状态包括棋子的位置、轮到哪一方落子，以及依照规则判断局面重复所需的记录．AlphaGo 用策略网络估计各着法的概率，用价值网络估计胜率，再结合树搜索选取着法．</p>
<h3>自回归模型的状态</h3>
<p>设 <span class="math">X_t</span> 为第 <span class="math">t</span> 个词元，<span class="math">S_t=(X_1,\ldots,X_t)</span> 为已经生成的前缀．自回归模型按条件分布 <span class="math">\P(X_{t+1}\in\cdot\mid S_t)</span> 抽取下一个词元，将它添在前缀末尾得到 <span class="stop"><span class="math">S_{t+1}</span>．</span>因此前缀序列具有马尔可夫性．</p>
<figure><button type="button" class="drawing" aria-label="放大决策过程与扩散模型插图"><img width="882" height="252" style="max-width:85.2%" loading="lazy" decoding="async" src="fig/u-2.svg" data-day="fig/u-2.svg" data-night="fig/u-2-night.svg" alt="决策过程与扩散模型插图"></button><figcaption><b>图 86</b> 设两个前缀均有正概率．末两项同为 <span class="stop"><span class="math">10</span>，</span>下一项为 <span class="math">1</span> 的条件概率分别为 <span class="math">0.8</span> 和 <span class="stop"><span class="math">0.3</span>．</span>仅记录末两项就无法区分这两种情形．</figcaption></figure>
<p>在利用人类反馈进行强化学习时，动作也可取为整段回答．例如，InstructGPT 的训练将提示作为给定条件，由语言模型生成回答，再由奖励模型给回答评分．奖励模型的训练数据来自人对不同回答的偏好排序．一次问答构成一个单步决策问题．</p>
<div class="folio" id="page-115" data-folio="115"><a href="#page-115">第 115 页</a></div>
<h3>逐步加入高斯噪声</h3>
<p>设 <span class="math">X_0</span> 服从给定的数据分布，<span class="math">Z_1,\ldots,Z_T</span> 为相互独立的标准正态向量，且与 <span class="math">X_0</span> 独立．给定 <span class="math">0&lt;\beta_t&lt;1</span>，记 <span class="math">\alpha_t=1-\beta_t</span>．去噪扩散概率模型（DDPM）的前向过程为</p>
<div class="named mainformula"><span class="ename">一步转移</span><div class="math display">X_t=\sqrt{\alpha_t}\,X_{t-1}+\sqrt{\beta_t}\,Z_t .</div><span class="number">(178)</span></div>
<p>每一步所用的 <span class="math">Z_t</span> 与此前各项独立，因而给定 <span class="math">X_{t-1}</span> 后，<span class="math">X_t</span> 的条件分布与更早各项无关．若 <span class="math">\beta_t</span> 随 <span class="math">t</span> 改变，转移规律也随时间改变．</p>
<p>将第一步的表达式代入第二步，得</p>
<div class="math display">X_2=\sqrt{\alpha_1\alpha_2}\,X_0 +\sqrt{\alpha_2\beta_1}\,Z_1+\sqrt{\beta_2}\,Z_2 .</div>
<p>后两项之和的协方差矩阵为 <span class="math">(\alpha_2\beta_1+\beta_2)I=(1-\alpha_1\alpha_2)I</span>．记 <span class="math">\bar\alpha_t=\prod_{k=1}^t\alpha_k</span>，归纳可得</p>
<div class="named lineeq"><span class="ename">给定初值的分布</span><div class="math display">X_t\mid X_0=x_0\ \sim\ \mathcal N(\sqrt{\bar\alpha_t}\,x_0,(1-\bar\alpha_t)I).</div><span class="number">(179)</span></div>
<figure><button type="button" class="drawing" aria-label="放大决策过程与扩散模型插图"><img width="1050" height="357" style="max-width:100.0%" loading="lazy" decoding="async" src="fig/u-3.svg" data-day="fig/u-3.svg" data-night="fig/u-3-night.svg" alt="决策过程与扩散模型插图"></button><figcaption><b>图 87</b> 一维情形下的两条条件密度曲线．紫色对应 <span class="stop"><span class="math">X_0=-1</span>，</span>绿色对应 <span class="stop"><span class="math">X_0=1</span>．</span>三幅图的坐标尺度相同．随 <span class="math">\bar\alpha_t</span> 减小，两个均值的距离缩短，方差增大．</figcaption></figure>
<p>当 <span class="math">\bar\alpha_T</span> 趋于零时，给定任一固定初值，末态分布趋于标准正态分布．有限步后仍有 <span class="math">\bar\alpha_T&gt;0</span>，均值中还含有初值的贡献．</p>
<p>上式可用于直接抽取指定时刻的样本．要模拟整条路径，还须保留各时刻之间的相依性．例如，给定 <span class="math">X_0</span> 时，<span class="math">X_1</span> 与 <span class="math">X_2</span> 都含有 <span class="stop"><span class="math">Z_1</span>，</span>两者的条件协方差矩阵为 <span class="math">\sqrt{\alpha_2}\,\beta_1 I</span>．</p>
<h4>噪声预测</h4>
<p>训练时随机选取时刻 <span class="stop"><span class="math">t</span>，</span>从数据中抽取 <span class="stop"><span class="math">X_0</span>，</span>独立生成标准正态向量 <span class="stop"><span class="math">Z</span>，</span>令 <span class="math">X_t=\sqrt{\bar\alpha_t}X_0+\sqrt{1-\bar\alpha_t}\,Z</span>．给定 <span class="math">X_t</span> 和 <span class="stop"><span class="math">t</span>，</span>用 <span class="math">\epsilon_\theta(X_t,t)</span> 预测 <span class="stop"><span class="math">Z</span>．</span>训练目标可取为</p>
<div class="math display">\min_\theta \E\bigl[\|Z-\epsilon_\theta(X_t,t)\|^2\bigr].</div>
<p>若允许用任意平方可积函数预测，最优预测就是条件期望 <span class="math">\E[Z\mid X_t,t]</span>．</p>
<div class="folio" id="page-116" data-folio="116"><a href="#page-116">第 116 页</a></div>
<h3>由带噪观测推断初值</h3>
<p>设 <span class="math">\P(X_0=1)=\P(X_0=-1)=1/2</span>．给定 <span class="stop"><span class="math">X_t=x</span>，</span>两个初值的后验概率之比等于上一页两条条件密度在 <span class="math">x</span> 处的比值．令 <span class="math">m=\sqrt{\bar\alpha_t}</span>，<span class="math">\sigma^2=1-\bar\alpha_t</span>，则</p>
<div class="math display">\frac{\P(X_0=1\mid X_t=x)}{\P(X_0=-1\mid X_t=x)} =\exp\left(\frac{(x+m)^2-(x-m)^2}{2\sigma^2}\right) =e^{2mx/\sigma^2}.</div>
<p>两项后验概率之和为 <span class="stop"><span class="math">1</span>，</span>由此求得</p>
<div class="named lineeq"><span class="ename">后验概率</span><div class="math display">\P(X_0=1\mid X_t=x)=\frac{1}{1+e^{-2mx/\sigma^2}}.</div><span class="number">(180)</span></div>
<figure><button type="button" class="drawing" aria-label="放大决策过程与扩散模型插图"><img width="921" height="282" style="max-width:89.0%" loading="lazy" decoding="async" src="fig/u-4.svg" data-day="fig/u-4.svg" data-night="fig/u-4-night.svg" alt="决策过程与扩散模型插图"></button><figcaption><b>图 88</b> 纵坐标为初值等于 <span class="math">1</span> 的后验概率．当观测值为 <span class="math">0</span> 时，两个初值的条件密度相等，三条曲线都经过 <span class="stop"><span class="math">(0,1/2)</span>．</span></figcaption></figure>
<div id="posterior" class="posterior" role="group" aria-labelledby="post-title">
<div class="post-row"><strong id="post-title">两种初值的后验概率</strong><button type="button" id="post-reset">恢复例题参数</button></div>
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
<p>反向生成时，每一步需要的是上一个状态 <span class="math">X_{t-1}</span> 的条件分布．对于 <span class="stop"><span class="math">t\ge2</span>，</span>给定 <span class="math">X_t</span> 和 <span class="math">X_0</span> 后，<span class="math">X_{t-1}</span> 服从正态分布．只给定 <span class="math">X_t</span> 时，须按上式所得的两个后验概率对这两个正态分布加权，所得混合分布一般不再是正态分布．</p>
<p>DDPM 用带参数的正态分布 <span class="math">p_\theta(x_{t-1}\mid x_t,t)</span> 近似反向转移分布．生成时从标准正态分布抽取末态，再按时间倒序逐步抽样．连续时间情形的反向转移密度见<a href="#page-72">第 72 页</a>．</p>
<h3 class="tasks" id="tasks-u">习题<a href="#page-120">查看解答</a></h3>
<div class="question" id="task-u-1"><a href="#answer-u-1" aria-label="第 1 题解答">1</a><div>将方案 <span class="math">B</span> 的成功概率改为 <span class="stop"><span class="math">p</span>．</span>求只剩一次机会时选 <span class="math">A</span> 最优、还有两次机会时先选 <span class="math">B</span> 最优的 <span class="math">p</span> 的范围，允许两种方案的期望得分相等．</div></div>
<div class="question" id="task-u-2"><a href="#answer-u-2" aria-label="第 2 题解答">2</a><div>设词元只取 <span class="math">0</span> 或 <span class="stop"><span class="math">1</span>，</span>第 114 页图中的两个前缀在给定末两项为 <span class="math">10</span> 时等可能．求只知末两项时 <span class="math">X_4=1</span> 的条件概率．比较两种信息下预测 <span class="math">X_4</span> 的最小均方误差．</div></div>
<div class="question" id="task-u-3"><a href="#answer-u-3" aria-label="第 3 题解答">3</a><div>取 <span class="math">\alpha_1=\alpha_2=0.8</span>，观测到 <span class="stop"><span class="math">X_2=0.45</span>．</span>求 <span class="math">X_0=1</span> 的后验概率，并求给定 <span class="math">X_2=0.45</span> 和 <span class="math">X_0</span> 时 <span class="math">X_1</span> 的条件均值与条件方差．</div></div>
</div><div class="turn">
<a class="prev" href="#page-109">网页排名、隐状态与采样</a>
<a class="next" href="#page-117">诗中字母的相依性</a>
</div></section>
<section id="chapter-117" data-title="诗中字母的相依性" class="chapter answer" style="--day:#A12F58;--night:#FF9EBD">
<div id="page-117" class="banner" data-folio="117" style="background-image:url(banners/r.webp)"><p>习题解答　·　第 117 页</p><h2>诗中字母的相依性</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-r">返回习题</a>
<h3 id="answer-r-1"><a href="#task-r-1" aria-label="返回第 1 题">1</a> 相邻字母的相关系数</h3>
<p>记抽到的两个字母的元音示性变量分别为 <span class="stop"><span class="math">U,V</span>．</span>按原文计数，首尾均为辅音．因此每个元音在相邻对的前、后两个位置各出现一次．两个变量的均值和方差相同．</p>
<div class="math display">\E[U]=\E[V]=u=\frac{8638}{19999},\qquad \Var(U)=\Var(V)=u(1-u).</div>
<p>乘积 <span class="math">UV</span> 只在两个字母均为元音时等于 <span class="stop"><span class="math">1</span>，</span>所以 <span class="math">\E[UV]=1104/19999</span>．由此得到</p>
<div class="math display">\frac{\Cov(U,V)}{\sqrt{\Var(U)\Var(V)}} =\frac{1104/19999-u^2}{u(1-u)} =\frac{1104}{8638}-\frac{7534}{11361}\approx-0.53534.</div>
<p>这个等式也可以由 <span class="math">\E[V\mid U]=\widehat a+(\widehat b-\widehat a)U</span> 直接推出．两端与 <span class="math">U</span> 取协方差，得到 <span class="math">\Cov(U,V)=(\widehat b-\widehat a)\Var(U)</span>．计算只用到相邻对的频数，无须假设原文满足马尔可夫性．</p>
<h3 id="answer-r-2"><a href="#task-r-2" aria-label="返回第 2 题">2</a> 任意初始分布</h3>
<p>令 <span class="stop"><span class="math">Y_i=X_i-p</span>，</span>其中 <span class="stop"><span class="math">p=a/(1-b+a)</span>．</span>多步预测式只用到了转移概率和恒等式 <span class="stop"><span class="math">p=a+\rho p</span>，</span>故在任意初始分布下都有</p>
<div class="math display">\E[Y_iY_{i+h}]=\E\big[Y_i\E[Y_{i+h}\mid X_i]\big]=\rho^h\E[Y_i^2].</div>
<p>这里 <span class="math">\E[Y_i]</span> 未必为零，故直接展开均方误差．由 <span class="math">|Y_i|\le1</span> 得</p>
<div class="math display">\begin{aligned} \E[(\overline X_n-p)^2] &amp;=\frac1{n^2}\left(\sum_{i=1}^n\E[Y_i^2]+ 2\sum_{h=1}^{n-1}\rho^h\sum_{i=1}^{n-h}\E[Y_i^2]\right)\\ &amp;\le\frac1n\left(1+2\sum_{h=1}^{\infty}|\rho|^h\right) =\frac{1+|\rho|}{n(1-|\rho|)}. \end{aligned}</div>
<p>由于 <span class="stop"><span class="math">|\rho|&lt;1</span>，</span>右端随 <span class="math">n</span> 增大趋于零．这个上界与初始分布无关．</p>
<h3 id="answer-r-3"><a href="#task-r-3" aria-label="返回第 3 题">3</a> 字母对的转移</h3>
<p>原文首字母是辅音，故每个 <span class="math">11</span> 之前都有一个字母．在 <span class="math">1104</span> 个 <span class="math">11</span> 中，前一字母为 <span class="math">1</span> 的有 <span class="math">115</span> 个，其余 <span class="math">989</span> 个的前一字母为 <span class="stop"><span class="math">0</span>．</span>因此 <span class="math">011</span> 共出现 <span class="math">989</span> 次．原文末字母是辅音，所有 <span class="math">7534</span> 个 <span class="math">01</span> 都有后继，所求比例为 <span class="math">989/7534\approx0.1313</span>．</p>
<p>设 <span class="math">c_{ij}</span> 为已知最近两个字母依次为 <span class="math">i,j</span> 时下一个字母为元音的概率．从 <span class="math">ij</span> 出发，下一状态只能是 <span class="math">j0</span> 或 <span class="stop"><span class="math">j1</span>．</span>按 <span class="math">00,01,10,11</span> 排列，转移矩阵为</p>
<div class="math display">\begin{pmatrix} 1-c_{00}&amp;c_{00}&amp;0&amp;0\\ 0&amp;0&amp;1-c_{01}&amp;c_{01}\\ 1-c_{10}&amp;c_{10}&amp;0&amp;0\\ 0&amp;0&amp;1-c_{11}&amp;c_{11} \end{pmatrix}.</div>
</div><div class="turn">
<a class="prev" href="#page-113">决策过程与扩散模型</a>
<a class="next" href="#page-118">平稳分布与长期行为</a>
</div></section>
<section id="chapter-118" data-title="平稳分布与长期行为" class="chapter answer" style="--day:#176A65;--night:#69E2D3">
<div id="page-118" class="banner" data-folio="118" style="background-image:url(banners/s.webp)"><p>习题解答　·　第 118 页</p><h2>平稳分布与长期行为</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-s">返回习题</a>
<h3 id="answer-s-1"><a href="#task-s-1" aria-label="返回第 1 题">1</a> 时间平均的分布</h3>
<p>记 <span class="stop"><span class="math">A_n=N_0(n)/n</span>．</span>对单位矩阵，每一步都保持原状态，所以 <span class="math">A_n=\ind{\{X_0=0\}}</span>．对每个 <span class="math">n\ge1</span> 都有</p>
<div class="math display">\P(A_n=0)=\P(A_n=1)=\tfrac12,\qquad \E A_n=\tfrac12.</div>
<p>极限与 <span class="math">A_n</span> 同分布．</p>
<p>对交替链，每两个相邻时刻各有一次处于状态 <span class="stop"><span class="math">0</span>．</span>当 <span class="math">n=2k</span> 时，<span class="stop"><span class="math">A_n=1/2</span>．</span>当 <span class="math">n=2k+1</span> 时，最后一个时刻的状态与初始状态相同，因此</p>
<div class="math display">A_{2k+1}=\frac{k+\ind{\{X_0=0\}}}{2k+1}.</div>
<p>上式两个可能值各以概率 <span class="math">1/2</span> 出现，期望仍为 <span class="stop"><span class="math">1/2</span>．</span>沿每条路径取极限均得 <span class="stop"><span class="math">1/2</span>．</span>两条链各时刻的分布相同，时间平均的极限分布不同．</p>
<h3 id="answer-s-2"><a href="#task-s-2" aria-label="返回第 2 题">2</a> 两步转移的收缩系数</h3>
<p>按 <span class="math">0,1,2</span> 的顺序排列状态．连续两步沿同一方向的概率分别为 <span class="math">9/16</span> 与 <span class="stop"><span class="math">1/16</span>．</span>两步方向不同就回到原点，概率为 <span class="stop"><span class="math">6/16</span>．</span>故</p>
<div class="math display">P=\frac14\begin{pmatrix}0&amp;3&amp;1\\1&amp;0&amp;3\\3&amp;1&amp;0\end{pmatrix}, \qquad P^2=\frac1{16}\begin{pmatrix}6&amp;1&amp;9\\9&amp;6&amp;1\\1&amp;9&amp;6\end{pmatrix}.</div>
<p>最小元素为 <span class="stop"><span class="math">1/16</span>，</span>所以最大的 <span class="math">\varepsilon</span> 为 <span class="stop"><span class="math">3/16</span>．</span>每列元素之和也为 <span class="stop"><span class="math">1</span>，</span>故均匀分布 <span class="math">\pi</span> 平稳．连续使用 <span class="math">k</span> 次距离收缩不等式得</p>
<div class="math display">\|pP^{2k}-\pi\|_1\le(13/16)^k\|p-\pi\|_1 \le\tfrac43(13/16)^k.</div>
<p>最后一步用到任意 <span class="math">p</span> 是三个单点分布的凸组合，每个单点分布与 <span class="math">\pi</span> 的距离均为 <span class="stop"><span class="math">4/3</span>．</span></p>
<h3 id="answer-s-3"><a href="#task-s-3" aria-label="返回第 3 题">3</a> 平稳分布下的终值期望</h3>
<p>每个状态的全部离开速率都集中在下一个状态，故</p>
<div class="math display">Q=\begin{pmatrix}-2&amp;2&amp;0\\0&amp;-3&amp;3\\6&amp;0&amp;-6\end{pmatrix},\qquad \pi Q=(\tfrac12,\tfrac13,\tfrac16)Q=(0,0,0).</div>
<p>平稳时，每个状态流入与流出的概率流均为 <span class="stop"><span class="math">1</span>．</span>由后向方程，</p>
<div class="math display">\frac{d}{dt}\bigl(\pi u(t)\bigr)=-\pi Q u(t)=0.</div>
<p>代入终值得 <span class="math">\pi u(t)=\pi f</span>．在时刻 <span class="math">t</span> 按 <span class="math">\pi</span> 选取初始状态，对各起点的终值条件期望加权，所得即为 <span class="math">\E_\pi f(X_T)</span>．它与剩余时间 <span class="math">T-t</span> 无关．</p>
</div><div class="turn">
<a class="prev" href="#page-117">诗中字母的相依性</a>
<a class="next" href="#page-119">网页排名、隐状态与采样</a>
</div></section>
<section id="chapter-119" data-title="网页排名、隐状态与采样" class="chapter answer" style="--day:#3444CD;--night:#95B3FF">
<div id="page-119" class="banner" data-folio="119" style="background-image:url(banners/t.webp)"><p>习题解答　·　第 119 页</p><h2>网页排名、隐状态与采样</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-t">返回习题</a>
<h3 id="answer-t-1"><a href="#task-t-1" aria-label="返回第 1 题">1</a> 阻尼系数与平稳分布</h3>
<p>记三个分量依次为 <span class="stop"><span class="math">a,b,c</span>．</span>从任意页均匀跳到一个指定页的概率贡献为 <span class="stop"><span class="math">(1-d)/3</span>．</span>从 <span class="math">C</span> 按链接矩阵选页，还给每个分量增加 <span class="stop"><span class="math">dc/3</span>．</span>此外，只有 <span class="math">A</span> 链向 <span class="stop"><span class="math">B</span>，</span>而 <span class="math">A</span> 和 <span class="math">B</span> 都链向 <span class="stop"><span class="math">C</span>．</span>因此平稳方程可写成</p>
<div class="named lineeq"><span class="ename">平稳方程</span><div class="math display">a=\frac{1-d+dc}3,\qquad b=a+\frac{da}2,\qquad c=b+db.</div><span class="number">(181)</span></div>
<p>取 <span class="stop"><span class="math">d=1/2</span>，</span>则 <span class="stop"><span class="math">b=5a/4</span>，</span><span class="stop"><span class="math">c=3b/2=15a/8</span>．</span>由 <span class="stop"><span class="math">a+b+c=1</span>，</span>得</p>
<div class="named lineeq"><span class="ename">平稳分布</span><div class="math display">(a,b,c)=\tfrac1{33}(8,10,15).</div><span class="number">(182)</span></div>
<p>代入首式，得 <span class="math">(1+c)/6=8/33=a</span>．排名仍为 <span class="stop"><span class="math">C</span>、</span><span class="stop"><span class="math">B</span>、</span><span class="stop"><span class="math">A</span>．</span>实际上，若 <span class="stop"><span class="math">0&lt;d&lt;1</span>，</span>首式给出 <span class="stop"><span class="math">a&gt;0</span>，</span>后两式给出 <span class="math">b&gt;a</span> 和 <span class="stop"><span class="math">c&gt;b</span>．</span></p>
<h3 id="answer-t-2"><a href="#task-t-2" aria-label="返回第 2 题">2</a> 给定两次读数的条件分布</h3>
<p>第一次读到 <span class="math">0</span> 后，<span class="math">X_0</span> 的条件分布为 <span class="stop"><span class="math">(3/4,1/4)</span>．</span>右乘 <span class="math">P</span> 得 <span class="math">X_1</span> 的预测分布为 <span class="stop"><span class="math">(5/8,3/8)</span>．</span>乘以相应的发射概率后，两项分别为 <span class="math">(5/8)(1/4)=5/32</span> 和 <span class="math">(3/8)(3/4)=9/32</span>．所以</p>
<div class="named lineeq"><span class="ename">第二个状态</span><div class="math display">\P(X_1=1\mid Y_0=0,Y_1=1)=\frac9{5+9}=\frac9{14}.</div><span class="number">(183)</span></div>
<p>两项之和 <span class="math">14/32</span> 是给定 <span class="math">Y_0=0</span> 后读到 <span class="math">Y_1=1</span> 的概率．若已知 <span class="stop"><span class="math">X_0=1</span>，</span>则 <span class="math">Y_1=1</span> 的概率为 <span class="math">(3/4)^2+(1/4)^2=5/8</span>．再用贝叶斯公式，得</p>
<div class="named lineeq"><span class="ename">第一个状态</span><div class="math display">\P(X_0=1\mid Y_0=0,Y_1=1)=\frac{(1/4)(5/8)}{14/32}=\frac5{14}.</div><span class="number">(184)</span></div>
<p>新增的读数把第一个状态为 <span class="math">1</span> 的条件概率从 <span class="math">1/4</span> 提高到 <span class="stop"><span class="math">5/14</span>．</span></p>
<h3 id="answer-t-3"><a href="#task-t-3" aria-label="返回第 3 题">3</a> 仅记录状态变化的链</h3>
<p>从 <span class="math">i</span> 出发，恰好连续停留 <span class="math">m</span> 步后转入 <span class="math">j\ne i</span> 的概率为 <span class="math">P_{ii}^mP_{ij}</span>．对 <span class="math">m\ge0</span> 求和，新链的转移概率为 <span class="math">R_{ij}=P_{ij}/(1-P_{ii})</span>，且 <span class="stop"><span class="math">R_{ii}=0</span>．</span>在两端只能向内走．在 <span class="math">1,2,3</span> 处向右走的概率依次为 <span class="stop"><span class="math">2/3,1/2,1/3</span>，</span>其余概率用于向左走．</p>
<p>记 <span class="math">v_i=\pi_i(1-P_{ii})</span>．由细致平衡，<span class="math">v_iR_{ij}=\pi_iP_{ij}=\pi_jP_{ji}=v_jR_{ji}</span>，其中 <span class="stop"><span class="math">i\ne j</span>．</span>归一化后得到新链的平稳分布</p>
<div class="named lineeq"><span class="ename">仅计变化</span><div class="math display">\frac{v}{\sum_i v_i}=\frac1{12}(1,3,4,3,1).</div><span class="number">(185)</span></div>
<p>新链不可约，故状态 <span class="math">2</span> 的长期频率为 <span class="stop"><span class="math">4/12=1/3</span>，</span>低于按全部时刻计数所得的 <span class="stop"><span class="math">2/5</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-118">平稳分布与长期行为</a>
<a class="next" href="#page-120">决策过程与扩散模型</a>
</div></section>
<section id="chapter-120" data-title="决策过程与扩散模型" class="chapter answer" style="--day:#7631AD;--night:#D2ABFF">
<div id="page-120" class="banner" data-folio="120" style="background-image:url(banners/u.webp)"><p>习题解答　·　第 120 页</p><h2>决策过程与扩散模型</h2></div>
<div class="bodytext">
<a class="back" href="#tasks-u">返回习题</a>
<h3 id="answer-u-1"><a href="#task-u-1" aria-label="返回第 1 题">1</a> 两种方案的比较</h3>
<p>只剩一次机会时，选 <span class="math">A</span> 的得分为 <span class="stop"><span class="math">2</span>，</span>选 <span class="math">B</span> 的期望得分为 <span class="stop"><span class="math">3p</span>．</span>因此 <span class="math">A</span> 最优的条件为 <span class="stop"><span class="math">p\le2/3</span>．</span>在这个条件下，还有两次机会时，若先选 <span class="stop"><span class="math">B</span>，</span>失败后选 <span class="stop"><span class="math">A</span>，</span>期望得分为</p>
<div class="math display">3p+2(1-p)=2+p .</div>
<p>对一切 <span class="stop"><span class="math">p\ge0</span>，</span>上式都不小于 <span class="stop"><span class="math">2</span>．</span>故所求范围为 <span class="stop"><span class="math">0\le p\le2/3</span>．</span>当 <span class="math">p=0</span> 时，第一步的两种选择等价．当 <span class="math">p=2/3</span> 时，最后一步的两种选择等价．对于 <span class="math">0&lt;p&lt;2/3</span>，两步的最优选择都是唯一的．</p>
<h3 id="answer-u-2"><a href="#task-u-2" aria-label="返回第 2 题">2</a> 前缀与预测误差</h3>
<p>以下计算均以末两项为 <span class="math">10</span> 为条件．设词元只取 <span class="math">0</span> 或 <span class="stop"><span class="math">1</span>，</span>两个可能的前缀为 <span class="math">010</span> 和 <span class="stop"><span class="math">110</span>．</span>由全概率公式，</p>
<div class="math display">\P(X_4=1\mid X_2=1,X_3=0)=\tfrac12(0.8+0.3)=0.55 .</div>
<p>对成功概率为 <span class="math">q</span> 的伯努利变量，最小均方误差为方差 <span class="stop"><span class="math">q(1-q)</span>．</span>只知末两项时，最小均方误差为 <span class="math">0.55\cdot0.45=0.2475</span>．知道整个前缀时，分别采用 <span class="math">0.8</span> 和 <span class="math">0.3</span> 作为预测值，按两种前缀的概率取平均，所得误差为</p>
<div class="math display">\tfrac12(0.8\cdot0.2+0.3\cdot0.7)=0.185 .</div>
<p>两者之差为 <span class="stop"><span class="math">0.0625</span>，</span>正好是两个条件均值 <span class="stop"><span class="math">0.8</span>、</span><span class="math">0.3</span> 在等概率分布下的方差．</p>
<h3 id="answer-u-3"><a href="#task-u-3" aria-label="返回第 3 题">3</a> 反向转移分布</h3>
<p>有 <span class="math">\bar\alpha_2=0.64</span>，<span class="stop"><span class="math">m=0.8</span>，</span><span class="math">\sigma^2=0.36</span>．代入后验概率公式可得</p>
<div class="math display">\P(X_0=1\mid X_2=0.45)=\frac1{1+\exp(-2)}\approx0.881 .</div>
<p>令 <span class="stop"><span class="math">c=\sqrt{0.8}</span>，</span>固定 <span class="math">X_0=z</span> 和 <span class="stop"><span class="math">X_2=x</span>．</span>由马尔可夫性，<span class="math">X_1</span> 的条件密度正比于两个一步转移密度的乘积．指数中的平方和为</p>
<div class="math display">(y-cz)^2+(x-cy)^2=(1+c^2) \left(y-\frac{c(z+x)}{1+c^2}\right)^2+C ,</div>
<p>其中 <span class="math">C</span> 与 <span class="math">y</span> 无关．两项的方差均为 <span class="stop"><span class="math">0.2</span>，</span>所以条件均值为 <span class="math">\sqrt{0.8}\,(z+0.45)/1.8</span>，条件方差为 <span class="stop"><span class="math">0.2/1.8=1/9</span>．</span>只给定末态时，分别取 <span class="math">z=1</span> 和 <span class="stop"><span class="math">z=-1</span>，</span>按两个初值的后验概率对所得密度加权．</p>
</div><div class="turn">
<a class="prev" href="#page-119">网页排名、隐状态与采样</a>
<a class="next" href="#page-121">视频选段与配套实验</a>
</div></section>
<section id="chapter-121" data-title="视频选段与配套实验" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-121" class="banner" data-folio="121" style="background-image:url(banners/n.webp)"><p>马尔可夫过程专题　·　第 121 页</p><h2>视频选段与配套实验</h2></div>
<div class="bodytext">
<p>北游知，<a href="https://www.bilibili.com/video/BV1HJmDzEEEu/">《马尔可夫过程：从普希金的诗，到现代 AI 的基石》</a>．点击时间可在哔哩哔哩观看相应片段，点击讲名可阅读推导．</p>
<h3>从字母统计到连续时间链</h3>
<h4><a href="https://www.bilibili.com/video/BV1HJmDzEEEu/?t=0">00:00</a>　相邻字母</h4>
<p><a href="#page-101">诗中字母的相依性</a>（第 101 至 104 页）．用相邻字母的频数估计转移概率，再检验模型对百字组中元音数方差的预测．</p>
<h4><a href="https://www.bilibili.com/video/BV1HJmDzEEEu/?t=210">03:30</a>　马尔可夫性与时间齐次性</h4>
<p><a href="#page-43">马尔可夫链与转移矩阵</a>（第 43 至 46 页）．按中间时刻的状态分类，得到查普曼与柯尔莫哥洛夫等式．</p>
<h4><a href="https://www.bilibili.com/video/BV1HJmDzEEEu/?t=440">07:20</a>　平稳性与收敛</h4>
<p><a href="#page-47">首达时间与平稳分布</a>（第 47 至 51 页）和<a href="#page-105">平稳分布与长期行为</a>（第 105 至 108 页）．交替链有唯一的平稳分布．从状态 <span class="math">0</span> 出发，单个时刻的分布不收敛，两个状态的访问频率却都趋于 <span class="stop"><span class="math">1/2</span>．</span><a href="https://www.bilibili.com/video/BV1HJmDzEEEu/?t=636">10:36</a> 起讨论细致平衡．</p>
<h4><a href="https://www.bilibili.com/video/BV1HJmDzEEEu/?t=700">11:40</a>　指数等待时间与生成元</h4>
<p><a href="#page-57">连续时间马尔可夫链</a>和<a href="#page-61">柯尔莫哥洛夫前向与后向方程</a>（第 57 至 65 页）．访问次数与停留时间的关系见第 108 页．</p>
<h3>马尔可夫模型的应用</h3>
<h4><a href="https://www.bilibili.com/video/BV1HJmDzEEEu/?t=858">14:18</a>　网页排名</h4>
<p><a href="#page-109">网页排名、隐状态与采样</a>（第 109 至 112 页）．网页的排名取决于平稳概率．<a href="https://www.bilibili.com/video/BV1HJmDzEEEu/?t=894">14:54</a> 起介绍隐马尔可夫模型，<a href="https://www.bilibili.com/video/BV1HJmDzEEEu/?t=906">15:06</a> 起介绍马尔可夫链蒙特卡洛方法．</p>
<h4><a href="https://www.bilibili.com/video/BV1HJmDzEEEu/?t=930">15:30</a>　动作与报酬</h4>
<p><a href="#page-113">决策过程与扩散模型</a>（第 113 至 116 页）．<a href="https://www.bilibili.com/video/BV1HJmDzEEEu/?t=954">15:54</a> 起介绍扩散模型，连续时间的推导见<a href="#page-72">扩散过程的时间反演</a>（第 72 至 76 页）．<a href="https://www.bilibili.com/video/BV1HJmDzEEEu/?t=995">16:35</a> 附近提到的自回归模型见<a href="#page-114">第 114 页</a>．<a href="#posterior">交互图　两种初值的后验概率</a></p>
<h3>马尔可夫链实验室</h3>
<h4><a href="../../labs/markov/#letters">元音比例</a></h4>
<p>取种子 <span class="stop"><span class="math">1913</span>，</span>两组序列各含 <span class="math">1000</span> 个字母．马尔可夫链和独立样本中的元音数分别为 <span class="math">432</span> 和 <span class="stop"><span class="math">435</span>．</span>改变种子，比较两组频率的波动．</p>
<h4><a href="../../labs/markov/#rank">网页排名</a></h4>
<p>取 <span class="stop"><span class="math">d=0.85</span>，</span>从均匀分布出发，核对第 109 页的前两步计算结果．取 <span class="stop"><span class="math">d=1/2</span>，</span>与第 119 页的解答比较．</p>
<h4><a href="../../labs/markov/#metro">随机采样</a></h4>
<p>从状态 <span class="math">2</span> 出发，取种子 <span class="stop"><span class="math">8</span>．</span>含起点在内，前六项为 <span class="stop"><span class="math">2,2,2,3,4,4</span>．</span>若只记录起点和发生变化后的状态，<span class="math">2</span> 的频率便由 <span class="math">3/6</span> 变为 <span class="stop"><span class="math">1/3</span>．</span></p>
</div><div class="turn">
<a class="prev" href="#page-120">决策过程与扩散模型</a>
<a class="next" href="#page-122">马尔可夫过程专题参考资料</a>
</div></section>
<section id="chapter-122" data-title="马尔可夫过程专题参考资料" class="chapter extra" style="--day:#253DC3;--night:#93B8FF">
<div id="page-122" class="banner" data-folio="122" style="background-image:url(banners/n.webp)"><p>马尔可夫过程专题　·　第 122 页</p><h2>马尔可夫过程专题参考资料</h2></div>
<div class="bodytext">
<h3>原始数据与收敛理论</h3>
<p>A. A. Markov，<a href="https://www.mathnet.ru/eng/im6612">《叶甫盖尼·奥涅金》的字母统计研究</a>，1913 年，第 153 至 162 页．另见 <a href="https://doi.org/10.1017/S0269889706001074">2006 年英译本</a>．第 101 页的计数按相邻位置配对，两个端点各作一次单独处理．第 104 页的分组统计和三字母计数均取自原文．</p>
<p>R. Weber，<a href="https://www.statslab.cam.ac.uk/~rrw1/markov/M.pdf"><i>Markov Chains</i></a>，定理 10.2 给出时间平均的极限．D. A. Levin、Y. Peres、E. L. Wilmer，<a href="https://www.stat.berkeley.edu/~aldous/260-FMIE/Levin-Peres-Wilmer.pdf"><i>Markov Chains and Mixing Times</i></a>，第 1 版，定理 4.9 证明有限不可约非周期链的分布收敛．</p>
<p>K. Sigman，<a href="https://www.columbia.edu/~ks20/stochastic-I/stochastic-I-CTMC.pdf"><i>Continuous-Time Markov Chains</i></a>，第 1.2 节及定理 1.1、1.2，讨论嵌入链、长期停留比例与平稳方程．</p>
<h3>网页排名、滤波与采样</h3>
<p>S. Brin、L. Page，<a href="https://doi.org/10.1016/S0169-7552(98)00110-X"><i>The Anatomy of a Large-Scale Hypertextual Web Search Engine</i></a>，1998 年．第 109 页采用归一化的概率向量．悬挂节点的处理参见 A. N. Langville、C. D. Meyer，<a href="https://www.internetmathematicsjournal.com/article/1388-deeper-inside-pagerank.pdf"><i>Deeper Inside PageRank</i></a>，第 338 至 346 页．</p>
<p>L. E. Baum、T. Petrie，<a href="https://doi.org/10.1214/aoms/1177699147">有限状态马尔可夫链的概率函数与统计推断</a>，1966 年．L. R. Rabiner 的<a href="https://doi.org/10.1109/5.18626">隐马尔可夫模型及其在语音识别中的应用</a>（1989 年）第 262 页式（18）至（21）给出前向算法．第 110 页对前向概率作了归一化．</p>
<p>N. Metropolis 等，<a href="https://doi.org/10.1063/1.1699114"><i>Equation of State Calculations by Fast Computing Machines</i></a>，1953 年，第 1088 页式（4）附近说明拒绝提议后的计数方法．非对称提议见 W. K. Hastings，<a href="https://doi.org/10.1093/biomet/57.1.97"><i>Monte Carlo Sampling Methods Using Markov Chains and Their Applications</i></a>，1970 年，第 2.2 节．</p>
<h3>序列决策与生成模型</h3>
<p>R. S. Sutton、A. G. Barto，<a href="https://mitpress.ublish.com/book/reinforcement-learning-an-introduction-2"><i>Reinforcement Learning: An Introduction</i></a>，第 2 版，第 3 章讨论有限马尔可夫决策过程和贝尔曼方程．围棋的策略网络与价值网络见 D. Silver 等的 <a href="https://doi.org/10.1038/nature16961">AlphaGo 论文</a>，<i>Nature</i>，2016 年．</p>
<p>自回归语言模型见 T. B. Brown 等的 <a href="https://proceedings.neurips.cc/paper/2020/file/1457c0d6bfcb4967418bfb8ac142f64a-Paper.pdf">GPT-3 论文</a>，NeurIPS 2020．L. Ouyang 等，<a href="https://proceedings.neurips.cc/paper_files/paper/2022/hash/b1efde53be364a73914f58805a001731-Abstract.html"><i>Training Language Models to Follow Instructions with Human Feedback</i></a>，NeurIPS 2022，第 3 节介绍奖励模型与单步决策．</p>
<p>J. Ho、A. Jain、P. Abbeel，<a href="https://proceedings.neurips.cc/paper_files/paper/2020/file/4c5bcfec8584af0d967f1ab10179ca4b-Paper.pdf"><i>Denoising Diffusion Probabilistic Models</i></a>，NeurIPS 2020．前向分布见式（2）、（4），给定初值的反向分布见式（6）、（7），预测噪声的训练目标见式（14）．</p>
</div><div class="turn">
<a class="prev" href="#page-121">视频选段与配套实验</a>
<a class="next" href="#page-2">总目录</a>
</div></section>
</div>
</div>
<dialog id="magnify" aria-label="插图放大预览"><div><button id="zout" aria-label="缩小">−</button><button id="zin" aria-label="放大">＋</button><button id="zclose">关闭</button></div><div class="zoom-box"><img alt="讲义插图"></div></dialog>
</div>
