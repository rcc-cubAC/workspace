(() => {
  'use strict';
  const {PI, cos, sin, sqrt, abs, atan2, asin} = Math;
  const labs = window.pdeLabs, deg = PI / 180;
  const ink = '#edf5ff', muted = '#bfd1e6', grid = '#3a526e', dark = '#101e34';
  const mint = '#61e6cf', rose = '#ffa3bc', gold = '#ffd276', zero = '#273b59';
  const number = (x, n) => (abs(x) < 1e-10 ? 0 : x).toFixed(n).replace('-', '−');
  const samples = (n, f) => Array.from({length:n + 1}, (_, i) => f(i / n));
  const cx = 139, cy = 151, R = 112;
  function legend(g) {
    g.line(37, 20, 63, 20, mint, 5);
    g.text(70, 27, '正值', mint, 'start', 20);
    g.line(159, 20, 185, 20, rose, 5);
    g.text(192, 27, '负值', rose, 'start', 20);
  }
  // 两幅图的零值取同一蓝灰色．亮度修正只用于球面漫反射．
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
  // 各行列出 J_m 的首个正零点和区间内振幅最大的自变量．m = 0 时最大值在圆心．
  const besselData = [
    [2.4048255576957724, 0], [3.8317059702075125, 1.8411837813406593],
    [5.135622301840683, 3.0542369282271404], [6.380161895923983, 4.201188941210528],
    [7.588342434503804, 5.317553126083994]
  ];
  function bessel(m, z) {
    let term = 1;
    for (let j = 1; j <= m; j++) term *= z / (2 * j);
    let sum = term;
    for (let k = 1; k < 40; k++) {
      term *= -z * z / (4 * k * (m + k));
      sum += term;
      if (abs(term) < 1e-16) break;
    }
    return sum;
  }
  const modeCache = [];
  function membrane(m) {
    if (modeCache[m]) return modeCache[m];
    const [alpha, maximum] = besselData[m], scale = bessel(m, maximum);
    const radial = r => bessel(m, alpha * r) / scale;
    // 振型的空间分布固定，时间因子只改变颜色的幅度与正负．
    const map = sign => raster(384, 384, (pixels, w, h) => {
      for (let j = 0; j < h; j++) {
        const y = 1 - (2 * j + 1) / h;
        for (let i = 0; i < w; i++) {
          const x = (2 * i + 1) / w - 1, r = sqrt(x * x + y * y);
          if (r <= 1) paint(pixels, 4 * (j * w + i), sign * radial(r) * cos(m * atan2(y, x)));
        }
      }
    });
    return modeCache[m] = {alpha, radius:maximum / alpha, radial, up:map(1), down:map(-1)};
  }
  labs.lobes = ({m, t}, g) => {
    const {alpha, radius, radial, up, down} = membrane(m);
    const phase = cos(2 * PI * t), color = abs(phase) < 1e-9 ? ink : phase > 0 ? mint : rose;
    legend(g);
    g.circle(cx, cy, R, zero);
    disc(g, phase >= 0 ? up : down, abs(phase));
    for (let k = 0; k < m; k++) {
      const theta = PI * (k + .5) / m, x = R * cos(theta), y = R * sin(theta);
      g.line(cx - x, cy + y, cx + x, cy - y, gold, 1.9);
    }
    g.circle(cx, cy, R, 'none', ink, 1.8);
    g.line(cx, cy, cx + R, cy, ink, 1.7, '6 5');
    g.circle(cx + R * radius, cy, 5.3, gold, dark, 1.6);
    g.text(cx, 304, m ? '节径共 ' + m + ' 条' : '圆膜内部没有节径', gold, 'middle', 20);

    const X = r => 333 + 247 * r, Y = u => cy - 103 * u;
    g.text(458, 27, '沿 θ = 0 的竖直位移', ink, 'middle', 20);
    for (const u of [-1, 0, 1]) {
      g.line(X(0), Y(u), X(1), Y(u), u ? grid : muted, 1.4, u ? '4 4' : '');
      g.text(X(0) - 12, Y(u) + 7, number(u, 0), muted, 'end');
    }
    for (const x of [0, .5, 1]) {
      g.line(X(x), Y(-1), X(x), Y(1), grid, 1.4, x === .5 ? '4 4' : '');
      g.text(X(x), 281, x);
    }
    g.text(603, 281, 'r');
    const curve = a => samples(144, r => [X(r), Y(a * radial(r))]);
    for (const sign of [1, -1]) g.path(curve(sign), '#89a1be', 1.7, 'none', '5 5');
    g.line(X(radius), Y(1), X(radius), Y(-1), gold, 1.3, '2 5');
    g.path(curve(phase), color, 4);
    g.circle(X(radius), Y(phase), 5.5, gold, dark, 1.6);
    g.text(458, 310, '金点位移 ' + number(phase, 3), ink, 'middle', 20);
    return '贝塞尔函数 J' + '₀₁₂₃₄'[m] + ' 的第一个正零点约为 ' + number(alpha, 4) +
      (m ? '．沿 θ = 0 的半径，在 r ≈ ' + number(radius, 3) + ' 处振幅最大．' : '．圆心处的振幅最大．');
  };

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
  const mx = 326, my = 64, mw = 268, mh = 167;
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
    const map = raster(mw * 2, mh * 2, (pixels, w, h) => {
      for (let j = 0; j < h; j++) {
        const f = mode(cos(PI * (j + .5) / h));
        for (let i = 0; i < w; i++) {
          const lon = PI * ((2 * i + 1) / w - 1);
          paint(pixels, 4 * (j * w + i), f * cos(m * lon));
        }
      }
    });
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
    return current = {l, m, nodes, map, view};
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
  labs.globe = ({l, m, angle}, g) => {
    m = Math.min(l, m);
    const {nodes, map, view} = harmonic(l, m), angleRad = deg * angle;
    const X = p => mx + mw * (.5 + p / (2 * PI)), Y = z => my + mh * (.5 - asin(z) / PI);
    legend(g);
    disc(g, view(angleRad));
    g.text(mx + mw / 2, 27, '球面的经纬展开图', ink, 'middle', 20);
    g.add('<image x="' + mx + '" y="' + my + '" width="' + mw + '" height="' + mh + '" href="' + map + '"/>');
    for (let k = -2; k <= 2; k++) {
      const x = X(k * PI / 2);
      g.line(x, my, x, my + mh, '#c8e0f053', 1.1, '3 5');
    }
    for (let k = -1; k <= 1; k++) {
      const y = Y(sin(k * PI / 4));
      g.line(mx, y, mx + mw, y, '#c8e0f053', 1.1, '3 5');
    }
    for (const z of nodes) {
      visibleArc(g, t => [z, 2 * PI * t], gold);
      g.line(mx, Y(z), mx + mw, Y(z), gold, 1.7);
    }
    for (let j = 0; j < 2 * m; j++) {
      const lon = PI * ((j + .5) / m - 1);
      visibleArc(g, t => [cos(PI * t), lon - angleRad], gold);
      g.line(X(lon), my, X(lon), my + mh, gold, 1.7);
    }
    g.circle(cx, cy, R, 'none', '#bed4ec', 1.7);
    g.add('<rect x="' + mx + '" y="' + my + '" width="' + mw + '" height="' + mh + '" fill="none" stroke="#bed4ec" stroke-width="1.4"/>');
    visibleArc(g, t => [cos(PI * t), 0], ink, '5 5');
    g.line(X(angleRad), my, X(angleRad), my + mh, ink, 2.5, '5 5');
    g.circle(cx, cy - R * lift, 3.4, ink, dark, 1);
    for (const lat of [-90, 0, 90]) g.text(mx - 8, Y(sin(lat * deg)) + 6, number(lat, 0) + '°', muted, 'end', 17);
    for (const lon of [-180, 0, 180]) g.text(X(lon * deg), my + mh + 24, number(lon, 0) + '°', muted, 'middle', 17);
    g.text(cx, 303, '观察经度 ' + number(angle, 0) + '°', ink, 'middle', 19);
    g.text(mx + mw / 2, 303, '横轴为经度，纵轴为纬度', muted, 'middle', 18);
    return '函数值为零的纬圈有 ' + nodes.length + ' 条，经过两极且函数值为零的大圆有 ' + m + ' 条．';
  };
})();
