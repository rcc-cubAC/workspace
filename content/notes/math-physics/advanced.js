(() => {
  'use strict';
  const labs = window.pdeLabs;
  const bg = '#101e34', ink = '#ecf4ff', muted = '#bdcde4', grid = '#344c68';
  const mint = '#61e6cf', rose = '#ffa3bc', gold = '#fed074';
  const points = (count, f) => Array.from({length: count + 1}, (_, i) => f(i / count));
  const num = (x, digits = 2) => (Math.abs(x) < 1e-10 ? 0 : x).toFixed(digits).replace('-', '−');
  const label = (g, x, y, text, color = muted, anchor = 'middle', size = 20) =>
    g.text(x, y, text, color, anchor, size);

  labs.green = (v, g) => {
    const a = +v.a, peak = a * (1 - a);
    const left = 72, right = 571, x = left + (right - left) * a;
    const y = 148 - 400 * peak, l = 245 - 44 * (1 - a), r = 245 + 44 * a;
    label(g, left, 27, '格林函数 G(x, a)', ink, 'start', 21);
    label(g, right, 27, 'G(a, a) = ' + num(peak, 4), gold, 'end');
    for (const [h, text] of [[48, '0.25'], [148, '0'], [201, '1'], [245, '0'], [289, '−1']]) {
      label(g, left - 13, h + 7, text, muted, 'end', 19);
      g.line(left, h, right, h, text === '0' ? muted : grid, 1.3, text === '0' ? '' : '4 5');
    }
    g.line(left, 44, left, 148, grid, 1.5);
    g.line(left, 201, left, 289, grid, 1.5);
    g.path([[left, 148], [x, y], [x, 148]], 'none', 0, '#193e4b');
    g.path([[x, 148], [x, y], [right, 148]], 'none', 0, '#412f4b');
    g.line(x, y, x, 148, gold, 1.8, '4 5');
    g.line(left, 148, x, y, mint, 4);
    g.line(x, y, right, 148, rose, 4);
    for (const u of [left, right]) g.circle(u, 148, 4.5, ink);
    g.circle(x, y, 6.5, gold, bg, 2);
    label(g, left, 181, '斜率', ink, 'start', 21);
    label(g, 217, 181, '左侧 ' + num(1 - a), mint);
    label(g, 388, 181, '右侧 ' + num(-a), rose);
    label(g, right, 181, 'a = ' + num(a), gold, 'end');
    g.line(x, 200, x, 290, gold, 1.6, '4 5');
    g.line(left, l, x, l, mint, 4);
    g.line(x, r, right, r, rose, 4);
    g.circle(x, l, 5.5, bg, mint, 3);
    g.circle(x, r, 5.5, bg, rose, 3);
    for (const [u, t] of [[left, '0'], [x, 'a'], [right, '1'], [600, 'x']]) {
      label(g, u, 313, t, u === x ? gold : muted);
    }
    return '点源处的函数值为 ' + num(peak, 4) + '，右斜率减去左斜率为 ' + num(-a) + ' − ' + num(1 - a) + ' = −1．';
  };

  labs.fem = (v, g) => {
    const n = +v.n, left = 105, right = 572, X = x => left + (right - left) * x;
    const exact = x => [X(x), 148 - 100 * 4 * x * (1 - x)];
    // 均匀网格上，各节点的精确值恰好满足有限元方程．
    const nodes = points(n, exact), maxError = 1 / (8 * n * n);
    g.line(left, 20, left + 36, 20, mint, 4);
    label(g, left + 44, 27, '精确解', mint, 'start');
    g.line(259, 20, 295, 20, gold, 3, '7 4');
    g.circle(277, 20, 4, gold);
    label(g, 303, 27, '有限元解', gold, 'start');
    label(g, right, 27, 'h = 1/' + n, ink, 'end');
    label(g, left, 177, '单元内的误差', rose, 'start');
    label(g, right, 177, '纵向放大 ' + n * n + ' 倍', ink, 'end');
    for (const [base, max] of [[148, '0.125'], [291, num(maxError, 6)]]) {
      g.line(left, base, right, base, muted, 1.4);
      g.line(left, base - 100, right, base - 100, grid, 1.4, '4 4');
      label(g, left - 8, base + 6, '0', muted, 'end', 19);
      label(g, left - 8, base - 94, max, muted, 'end', 19);
      for (const [x] of nodes) g.line(x, base - 100, x, base, grid, 1.2);
    }
    g.path([...nodes, ...points(24 * n, t => exact(1 - t))], 'none', 0, '#49535e');
    g.path(points(24 * n, exact), mint, 4.5);
    g.path(nodes, gold, 3, 'none', '7 5');
    for (const [x, y] of nodes) g.circle(x, y, 4.7, gold, bg, 1.5);
    // 在一个单元内，令 s 为距左端的距离与单元长度之比．误差为 h²s(1−s)/2．
    for (let j = 0; j < n; j++) {
      const arc = points(36, s => [X((j + s) / n), 291 - 400 * s * (1 - s)]);
      g.path(arc, rose, 3.2, '#462f4a');
      g.circle(X((j + .5) / n), 191, 3.8, rose);
    }
    for (const [x] of nodes) g.circle(x, 291, 3.5, gold);
    for (const x of [0, .5, 1]) label(g, X(x), 314, String(x));
    label(g, 600, 298, 'x');
    return '各节点处的误差为零，误差在各单元的中点取最大值 1/' + (8 * n * n) + '．';
  };

  // J₀ 的幂级数在这里仅需计算到第三个正零点．
  const roots = [2.404825557695773, 5.520078110286311, 8.653727912911013];
  function j0(x) {
    let sum = 1, term = 1;
    for (let k = 1; k <= 32; k++) {
      term *= -x * x / (4 * k * k);
      sum += term;
      if (Math.abs(term) < 1e-15) break;
    }
    return sum;
  }
  function mix(a, b, t) {
    const rgb = [1, 3, 5].map(i => {
      const x = parseInt(a.slice(i, i + 2), 16), y = parseInt(b.slice(i, i + 2), 16);
      return Math.round(x + (y - x) * t);
    });
    return 'rgb(' + rgb.join(',') + ')';
  }
  const cx = 139, cy = 151, radius = 112, X = x => 459 + 121 * x;
  function sectionAxes(g, Y, ticks) {
    for (const u of ticks) {
      g.line(X(-1), Y(u), X(1), Y(u), u === 0 ? muted : grid, 1.4, u === 0 ? '' : '5 5');
      label(g, X(-1) - 10, Y(u) + 6, u === 1 / 3 ? '1/3' : num(u, 0), muted, 'end', 19);
    }
    for (const x of [-1, 0, 1]) {
      g.line(X(x), 47, X(x), 255, grid, 1.4, x === 0 ? '5 5' : '');
      label(g, X(x), 282, num(x, 0));
    }
    label(g, 604, 282, 'x');
  }

  labs.drum = (v, g) => {
    const n = +v.n, root = roots[n - 1], phase = Math.cos(2 * Math.PI * v.t);
    const rings = roots.slice(0, n - 1).map(z => z / root);
    const mode = x => j0(root * x), Y = u => cy - 104 * u;
    const color = u => mix('#273b59', u > 0 ? mint : rose, Math.min(1, Math.abs(u)));
    const id = g.id + '-vibration';
    const stops = points(96, r => '<stop offset="' + r + '" stop-color="' + color(phase * mode(r)) + '"/>');
    g.add('<defs><radialGradient id="' + id + '">' + stops.join('') + '</radialGradient></defs>');
    label(g, 78, 25, '正位移', mint);
    label(g, 200, 25, '负位移', rose);
    label(g, X(0), 25, '沿直径的位移', ink, 'middle', 21);
    g.circle(cx, cy, radius, 'url(#' + id + ')', ink, 2);
    g.line(cx - radius, cy, cx + radius, cy, ink, 1.5, '5 5');
    sectionAxes(g, Y, [-1, 0, 1]);
    for (const r of rings) {
      g.circle(cx, cy, radius * r, 'none', gold, 2.4);
      for (const x of [-r, r]) {
        g.line(X(x), 47, X(x), 255, gold, 1.2, '3 6');
        g.circle(cx + radius * x, cy, 3.5, gold);
      }
    }
    for (const sign of [-1, 1]) {
      g.path(points(144, t => [X(2 * t - 1), Y(sign * mode(2 * t - 1))]), '#8195bb', 1.6, 'none', '4 5');
    }
    const edges = [-1, ...rings.map(r => -r).reverse(), ...rings, 1];
    for (let i = 1; i < edges.length; i++) {
      const a = edges[i - 1], b = edges[i];
      const u = phase * mode((a + b) / 2);
      const curve = points(84, t => {
        const x = a + (b - a) * t;
        return [X(x), Y(phase * mode(x))];
      });
      g.path(curve, Math.abs(phase) < 1e-10 ? ink : u > 0 ? mint : rose, 3.6);
    }
    for (const x of edges) g.circle(X(x), cy, 4, Math.abs(x) === 1 ? ink : gold, bg, 1);
    label(g, cx, 303, rings.length ? '节圆半径 ' + rings.map(r => num(r, 3)).join('、') : '内部无节圆', gold, 'middle', 19);
    label(g, X(0), 311, '中心位移 ' + num(phase, 3), ink);
    return '零阶贝塞尔函数的第 ' + n + ' 个正零点约为 ' + num(root, 4) + '，当前中心位移为 ' + num(phase, 3) + '．';
  };

  // 在 y = 0 的截面上，u = (1 + 2z² − x²)/3．等温线与单位圆交于 z² = u 处．
  const heat = u => u < 1 / 3 ? mix('#4261bc', mint, 3 * u)
    : u < 2 / 3 ? mix(mint, gold, 3 * u - 1) : mix(gold, '#ff809e', 3 * u - 2);
  let temperatureMap;
  function buildMap() {
    let shapes = '';
    for (let i = 1; i < 72; i++) {
      const u = i / 72, w = Math.sqrt(1 - u), d = num(w * radius, 2);
      const arc = points(64, s => {
        const x = w * (2 * s - 1);
        const z = Math.sqrt(Math.max(0, (3 * u - 1 + x * x) / 2));
        return (radius * x).toFixed(2) + ',' + (-radius * z).toFixed(2);
      });
      const path = 'M' + arc.join(' ') + ' A' + radius + ' ' + radius + ' 0 0 0 -' + d + ',' + (-Math.sqrt(u) * radius).toFixed(2) + 'Z';
      shapes += '<path fill="' + heat(u) + '" d="' + path + '"/>';
    }
    return shapes;
  }
  labs.sphere = (v, g) => {
    const z = +v.z, edge = z * z, w = Math.sqrt(Math.max(0, 1 - edge));
    const axis = (1 + 2 * edge) / 3, y = cy - radius * z, Y = u => 255 - 208 * u;
    const id = g.id + '-heat';
    if (!temperatureMap) temperatureMap = buildMap();
    const stops = points(3, t => '<stop offset="' + t + '" stop-color="' + heat(t) + '"/>');
    g.add('<defs><linearGradient id="' + id + '">' + stops.join('') + '</linearGradient>' +
      '<g id="' + id + '-half">' + temperatureMap + '</g></defs>');
    label(g, cx, 25, '球内温度', ink, 'middle', 21);
    label(g, X(0), 25, 'z = ' + num(z) + ' 处的温度', ink);
    g.circle(cx, cy, radius, heat(0));
    g.add('<g transform="translate(' + cx + ' ' + cy + ')"><use href="#' + id + '-half"/>' +
      '<use href="#' + id + '-half" transform="scale(1 -1)"/></g>');
    g.circle(cx, cy, radius, 'none', ink, 2);
    g.line(cx, cy - radius, cx, cy + radius, bg, 1.4, '5 5');
    g.line(cx - radius * w, y, cx + radius * w, y, bg, 3);
    for (const x of [-w, w]) g.circle(cx + radius * x, y, 5, gold, bg, 2);
    if (w > 0) g.circle(cx, y, 4.5, ink, bg, 2);
    g.add('<rect x="34" y="278" width="210" height="8" rx="4" fill="url(#' + id + ')"/>');
    for (const u of [0, 1 / 3, 1]) label(g, 34 + 210 * u, 309, u === 1 / 3 ? '1/3' : String(u), muted, 'middle', 19);
    sectionAxes(g, Y, [0, 1 / 3, 1]);
    if (w > 0) {
      const curve = points(100, t => {
        const x = w * (2 * t - 1);
        return [X(x), Y(axis - x * x / 3)];
      });
      g.path(curve, heat(axis), 4);
      for (const x of [-w, w]) g.line(X(x), Y(edge), X(x), Y(0), gold, 1.5, '4 5');
      g.circle(X(0), Y(axis), 5, ink, bg, 1.5);
    }
    for (const x of [-w, w]) g.circle(X(x), Y(edge), 5, gold, bg, 1.5);
    label(g, X(0), 311, '轴上温度 ' + num(axis, 3), ink);
    return w === 0 ? '截面缩为球面上的一个极点，温度为 1．' :
      '轴上温度为 1/3 + 2z²/3，约为 ' + num(axis, 4) + '．截线两端的温度均为 ' + num(edge, 4) + '．';
  };
})();
