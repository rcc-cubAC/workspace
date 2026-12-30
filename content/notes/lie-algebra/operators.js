(() => {
  'use strict';
  const {PI, cos, sin, sqrt, abs, atan2} = Math;
  const labs = window.lieLabs, deg = PI / 180;
  const ink = '#edf5ff', muted = '#bfd1e6', grid = '#3a526e', dark = '#101e34';
  const mint = '#61e6cf', rose = '#ffa3bc', gold = '#fed074', violet = '#b8b1ff';
  const number = (x, n) => (abs(x) < 1e-10 ? 0 : x).toFixed(n).replace('-', '−');
  window.lieMeta.casimir = [
    '总角动量平方在各个权空间上的取值',
    '横轴给出基向量的下标 k，纵轴给出三个算符在该向量上的特征值之和．每段的高度表示一项的贡献，柱顶的虚线表示 j(j + 1)．',
    [['n', '最高权 n', 1, 8, 1, 4]]
  ];
  labs.casimir = ({n}, g) => {
    const j = n / 2, total = j * (j + 1), colors = [mint, rose, violet];
    const x = k => 70 + (k + .5) * 514 / (n + 1), y = t => 264 - 200 * t / total;
    const rect = (X, Y, w, h, fill) => g.add('<rect x="' + X + '" y="' + Y +
      '" width="' + w + '" height="' + h + '" fill="' + fill + '"/>');
    ['H²/4','EF/2','FE/2'].forEach((label, k) => {
      rect(65 + 102 * k, 15, 16, 16, colors[k]);
      g.text(90 + 102 * k, 30, label, ink, 'start', 19);
    });
    g.text(581, 30, 'j ( j + 1 ) = ' + total, gold, 'end', 19);
    for (const f of [0, .5, 1]) {
      g.line(69, y(total * f), 584, y(total * f), f === 0 ? muted : grid, 1.4, f ? '4 6' : '');
      g.text(59, y(total * f) + 6, total * f, muted, 'end', 17);
    }
    g.line(69, 63, 69, 264, muted, 1.4);
    const width = Math.min(96, 395 / (n + 1));
    for (let k = 0; k <= n; k++) {
      const terms = [(j-k)**2, (k+1)*(n-k)/2, k*(n-k+1)/2];
      let sum = 0;
      terms.forEach((value, i) => {
        const bottom = y(sum);
        sum += value;
        const top = y(sum), h = bottom - top;
        if (h <= 0) return;
        rect(x(k)-width/2, top, width, h, colors[i]);
        if (h >= 23 && String(value).length * 10 < width - 2)
          g.text(x(k), top + h/2 + 6, value, dark, 'middle', 17);
      });
      g.text(x(k), 294, k, ink);
    }
    g.line(69, 64, 584, 64, gold, 2.3, '7 5');
    g.text(599, 294, 'k', muted);
    return '自旋 j = ' + j + '，共有 ' + (n + 1) + ' 个权．' +
      (n === 1 ? '两个基向量上 H²/4 的特征值都是 0.25，另两项的和都是 0.5．' :
      '当 k = ' + Math.floor(j) + (n%2 ? ' 或 ' + Math.ceil(j) : '') + ' 时，H²/4 的特征值最小，等于 ' + (j % 1)**2 +
      '．此时另两项的和为 ' + (total - (j % 1)**2) + '．');
  };

  const cx = 139, cy = 151, R = 112;
  function legend(g) {
    g.line(37, 20, 63, 20, mint, 5);
    g.text(70, 27, '正值', mint, 'start', 20);
    g.line(159, 20, 185, 20, rose, 5);
    g.text(192, 27, '负值', rose, 'start', 20);
  }
  // 零值取蓝灰色．亮度修正只用于球面漫反射．
  function paint(pixels, i, u, light = 1) {
    const t = Math.min(1, abs(u));
    pixels[i] = light * (39 + t * (u < 0 ? 216 : 58));
    pixels[i + 1] = light * (59 + t * (u < 0 ? 104 : 171));
    pixels[i + 2] = light * (89 + t * (u < 0 ? 99 : 118));
    pixels[i + 3] = 255;
  }
  function raster(width, height, fill) {
    const canvas = document.createElement('canvas');
    canvas.width = width; canvas.height = height;
    const context = canvas.getContext('2d'), image = context.createImageData(width, height);
    fill(image.data, width, height);
    context.putImageData(image, 0, 0);
    return canvas.toDataURL();
  }
  function disc(g, url, opacity = 1) {
    g.add('<image x="' + (cx - R) + '" y="' + (cy - R) + '" width="' + (2 * R) +
      '" height="' + (2 * R) + '" opacity="' + opacity + '" href="' + url + '"/>');
  }
  // 先算 P_m^m，再对次数递推．初始项中包含相位因子 (−1)^m．
  function associated(l, m, z) {
    const s = sqrt(Math.max(0, 1 - z * z));
    let p = 1, prev = 0;
    for (let k = 1; k <= m; k++) p *= -(2 * k - 1) * s;
    for (let k = m + 1; k <= l; k++) {
      const next = ((2 * k - 1) * z * p - (k + m - 1) * prev) / (k - m);
      prev = p; p = next;
    }
    return p;
  }
  // 在 −1 < cosθ < 1 内求零点，避免把南北极误计为纬圈．
  function latitudes(f) {
    const roots = [];
    let left = -1 + 1e-7;
    for (let i = 1; i <= 201; i++) {
      const right = (2 * i / 201 - 1) * (1 - 1e-7);
      if (f(left) * f(right) < 0) {
        let a = left, b = right;
        for (let k = 0; k < 48; k++) {
          const mid = (a + b) / 2;
          if (f(a) * f(mid) <= 0) b = mid;
          else a = mid;
        }
        roots.push((a + b) / 2);
      }
      left = right;
    }
    return roots;
  }
  const elevation = 18 * deg, tilt = sin(elevation), lift = cos(elevation), size = 400;
  let current;
  function harmonic(l, m) {
    if (current && current.l === l && current.m === m) return current;
    const raw = z => associated(l, m, z);
    const nodes = latitudes(raw), boundaries = [-1, ...nodes, 1];
    // 在相邻零点之间寻找 |P_l^m| 的极大值，另比较两极的取值．
    let peak = Math.max(abs(raw(-1)), abs(raw(1)));
    for (let i = 1; i < boundaries.length; i++) {
      let a = boundaries[i - 1], b = boundaries[i];
      for (let k = 0; k < 72; k++) {
        const h = (b - a) / 3;
        if (abs(raw(a + h)) < abs(raw(b - h))) a += h;
        else b -= h;
      }
      peak = Math.max(peak, abs(raw((a + b) / 2)));
    }
    const mode = z => raw(z) / peak;
    // 从屏幕像素反求球面可见半球上的点．改变观察经度时只改经向相位．
    const A = new Float32Array(size ** 2), B = new Float32Array(size ** 2);
    const light = new Float32Array(size ** 2);
    for (let j = 0; j < size; j++) {
      const y = 1 - (2 * j + 1) / size;
      for (let i = 0; i < size; i++) {
        const x = (2 * i + 1) / size - 1, d2 = 1 - x * x - y * y;
        if (d2 < 0) continue;
        const d = sqrt(d2), z = y * lift + d * tilt, lon = atan2(x, d * lift - y * tilt);
        const k = j * size + i, p = mode(z);
        A[k] = p * cos(m * lon); B[k] = p * sin(m * lon);
        light[k] = .68 + .36 * Math.max(0, -.3 * x + .39 * y + .87 * d);
      }
    }
    function view(angle) {
      const c = cos(m * angle), s = sin(m * angle);
      return raster(size, size, pixels => {
        for (let k = 0; k < A.length; k++) {
          if (light[k]) paint(pixels, 4 * k, A[k] * c - B[k] * s, light[k]);
        }
      });
    }
    return current = {l, m, nodes, view};
  }
  function visibleArc(g, arc, color, dash = '') {
    let points = [];
    for (let j = 0; j <= 256; j++) {
      const [z, lon] = arc(j / 256), r = sqrt(Math.max(0, 1 - z * z));
      const front = r * cos(lon), depth = front * lift + z * tilt;
      if (depth >= 0) points.push([cx + R * r * sin(lon), cy - R * (z * lift - front * tilt)]);
      if (depth < 0 || j === 256) {
        if (points.length > 1) g.path(points, color, 1.6, 'none', dash);
        points = [];
      }
    }
  }
  window.lieMeta.harmonics = [
    '球谐图案与角动量的竖直分量',
    '左图从北纬 18° 观察实球谐函数，金线标出函数值为零的圆，白点为北极．右图每行对应同一次数 ℓ，横坐标是角动量沿 z 轴的分量除以 ℏ 所得的值．紫色圆点表示该行的其余基向量，金色圆点表示组成左图的基向量．最右列标明卡西米尔算符 C 的特征值．',
    [['l','次数 ℓ',0,5,1,2], ['m','阶数 m',0,5,1,1], ['angle','观察经度（度）',-180,180,1,25]]
  ];
  labs.harmonics = ({l, m, angle}, g) => {
    m = Math.min(l, m);
    const {nodes, view} = harmonic(l, m), angleRad = deg * angle;
    legend(g);
    disc(g, view(angleRad));
    for (const z of nodes) visibleArc(g, t => [z, 2 * PI * t], gold);
    for (let j = 0; j < 2 * m; j++) {
      const lon = PI * ((j + .5) / m - 1);
      visibleArc(g, t => [cos(PI * t), lon - angleRad], gold);
    }
    g.circle(cx, cy, R, 'none', '#bed4ec', 1.5);
    g.circle(cx, cy - R * lift, 3.7, ink, dark, 1);
    g.text(cx, 302, '观察经度 ' + number(angle, 0) + '°', ink);
    const X = i => 437 + i * 27, Y = q => 58 + 38.5 * q;
    g.text(275, 27, 'ℓ', ink, 'middle', 20);
    g.text(X(0), 27, '沿 z 轴的分量', ink, 'middle', 19);
    g.text(600, 27, 'C', ink, 'middle', 20);
    for (let i = -5; i <= 5; i++) {
      g.line(X(i), Y(abs(i)), X(i), 268, grid, 1.3, '3 4');
      g.text(X(i), 298, number(i, 0), abs(i) === m ? gold : muted, 'middle', 17);
    }
    for (let q = 0; q <= 5; q++) {
      const y = Y(q), selected = q === l, color = selected ? gold : muted;
      g.text(275, y + 6, q, color, 'middle', 18);
      g.text(600, y + 6, q * (q + 1), color, 'middle', 18);
      g.line(291, y, 583, y, selected ? violet : grid, selected ? 2.4 : 1.3);
      for (let i = -q; i <= q; i++) {
        const active = selected && abs(i) === m;
        g.circle(X(i), y, active ? 8.8 : selected ? 6.4 : 4.3,
          active ? gold : selected ? violet : '#6e86ab', dark, 1.4);
      }
    }
    return '次数 ℓ = ' + l + ' 时，球谐函数空间的维数为 ' + (2*l+1) + '，C 的特征值为 ' + (l*(l+1)) +
      '．' + (m === 0 ? '左图对应 z 分量为零的基向量，绕 z 轴旋转后图案不变．' :
      '左图由 z 分量为 ±' + (m === 1 ? '' : m) + 'ℏ 的两个基向量叠加而成．绕 z 轴旋转 ' + +(360/m).toFixed(1) + '° 后，图案恢复原状．');
  };
})();
