// Caco Caco em 3D: poucos polígonos, baixa resolução e cor de 15 bits, como num console dos anos 90.
const G3 = (() => {
  const W = 160, H = 144, K = .94, zb = new Float32Array(W * H), idb = new Int16Array(W * H), img = new ImageData(W, H), px = img.data;
  const fur = [124, 70, 40], dark = [84, 45, 27], skin = [222, 160, 108], skin2 = [196, 128, 82], ink = [26, 14, 10], or = [232, 122, 58], iron = [92, 88, 92], steel = [190, 186, 182], wh = [255, 246, 232];
  const AN = [-22, 22, 52, 100, 180, 260, 308].map(a => a * Math.PI / 180), BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  let F = [], n = 0;
  const f = (c, ...p) => F.push([p, c]), sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nm = a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); }, mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
  const ring = (y, rx, rz, cz = 0) => AN.map(a => [rx * Math.sin(a), y, cz + rz * Math.cos(a)]);
  const loft = (r, c, tf = x => x) => { r = r.map(a => a.map(tf)); for (let j = 0; j < r.length - 1; j++) for (let i = 0, m = r[j].length; i < m; i++) { const k = (i + 1) % m; f(typeof c === 'function' ? c(j, i) : c, r[j][i], r[j][k], r[j + 1][k], r[j + 1][i]); } return r; };
  const tube = (ps, c, m = 6) => { const r = ps.map(([p, rad], i) => { const d = nm(sub(ps[Math.min(i + 1, ps.length - 1)][0], ps[Math.max(i - 1, 0)][0])), u = nm(cr(d, [0, .15, 1])), v = cr(d, u); return Array.from({ length: m }, (_, q) => { const a = (q + .5) / m * Math.PI * 2; return p.map((x, k) => x + rad * (u[k] * Math.cos(a) + v[k] * Math.sin(a))); }); }); loft(r, c); f(typeof c === 'function' ? c(ps.length - 2, 0) : c, ...r.at(-1)); f(typeof c === 'function' ? c(0, 0) : c, ...r[0]); };
  function build(mood, t) {
    F = []; const s = Math.sin, br = s(t * 2.2), up = mood === 'forte', joy = mood === 'feliz', talk = mood === 'fala', zz = mood === 'sono', th = mood === 'pensa', rc = mood === 'rosca', ba = mood === 'barra', mm = mood === 'pose', pc = mood === 'peitoral', lift = (1 - Math.cos(t * 3.4)) / 2, bob = up || mm ? s(t * 5) * 1.2 : br * .8;
    const front = i => i === 0 || i === 1 || i === 6;
    // tronco enorme, quadril pequeno
    loft([ring(20, 19, 15, 1), ring(27, 24, 20, 2), ring(44 + bob * .3, 33, 27, 5), ring(66 + bob, 37 + br * .6, 25, 3), ring(82 + bob, 22, 15, -1)], (j, i) => j === 0 ? ink : front(i) && j < 3 ? (j === 2 ? skin : skin2) : j === 3 ? dark : fur);
    f(or, [-6, 19, 18.5], [6, 19, 18.5], [6, 28, 22.6], [-6, 28, 22.6]); f(ink, [-3, 21, 20], [3, 21, 20], [3, 26, 22.8], [-3, 26, 22.8]);
    for (const x of [-1, 1]) {
      tube([[[x * 11, 23, 1], 11], [[x * 17, 6, 2], 9]], dark, 5); tube([[[x * 17, 4, -4], 6], [[x * 20, 4, 8], 9], [[x * 21, 2.5, 18], 5]], skin2, 5);
      const beat = Math.max(0, s(t * 9 + (x > 0 ? 0 : Math.PI)));
      let S = [x * 33, 70 + bob, 0], E = [x * 52, 46 + bob * .6, -2], h = [x * 50, 17 + br, 11];
      if (up) { E = [x * 60, 82 + bob, 2]; h = [x * 47, 113 + bob, 6]; } if (joy) { E = [x * 56, 50 + bob, 14]; h = mix([x * 34, 60, 42], [x * 15, 60 + bob, 34], beat); }
      if (talk && x > 0) { E = [54, 48, 10]; h = [50 + s(t * 5) * 4, 66 + s(t * 6.3) * 5, 30]; } if (th && x > 0) { E = [48, 44, 20]; h = [17, 68 + bob, 38]; }
      if (rc) { const k = (1 - Math.cos(t * 3.4 + (x > 0 ? 0 : Math.PI))) / 2; E = [x * 50, 45, 8]; h = mix([x * 51, 20, 24], [x * 40, 74, 34], k); }
      if (ba) { E = mix([x * 54, 52, 8], [x * 58, 92, 4], lift); h = mix([x * 42, 82, 30], [x * 46, 124, 10], lift); }
      if (mm) { E = [x * 57, 54 + bob, 16]; h = [x * 21, 42 + bob + s(t * 22) * .7, 36]; }
      if (pc) { E = [x * 55, 48, 0]; h = [x * 36, 26, 16]; }
      const d = nm(sub(h, E)), q = k => mix(E, h, k);
      tube([[[x * 24, 78 + bob, -1], 13], [S, 18.5], [mix(S, E, .5), 16], [E, 12], [q(.42), 15.5], [q(.72), 12.5]], j => j === 0 ? dark : fur);
      tube([[q(.68), 14], [q(.9), 13]], or); tube([[q(.88), 11], [q(1.12), 14.5], [q(1.12).map((v, i) => v + d[i] * 11), 10]], (j) => j ? skin : skin2);
    }
    // peitoral em duas placas, gomos e ferro
    const pk = x => (pc ? Math.max(0, s(t * 11 + (x > 0 ? 0 : Math.PI))) * 5 : 0) + (mm ? 3 : 0), y0 = bob;
    for (const x of [-1, 1]) { const u = pk(x); f(skin, [x * 1.4, 76 + y0, 21], [x * 25, 74 + y0 + u * .5, 19], [x * 30, 60 + y0 + u, 27 + u * .4], [x * 14, 51 + y0 + u, 36 + u], [x * 1.4, 54 + y0, 34]);
      f(skin2, [x * 14, 51 + y0 + u, 36 + u], [x * 1.4, 54 + y0, 34], [x * 1.4, 50 + y0, 32], [x * 30, 56 + y0, 26], [x * 30, 60 + y0 + u, 27 + u * .4]);
      for (const y of [32, 40]) f(skin, [x * 1.4, y, 31], [x * 12, y + .5, 29.5], [x * 12, y + 6, 31], [x * 1.4, y + 6, 33]); }
    const disc = (p, r, w) => { const a = [0, 1, 2, 3, 4, 5].map(i => i * Math.PI / 3), k = e => a.map(b => [p[0] + e, p[1] + r * Math.sin(b), p[2] + r * Math.cos(b)]); loft([k(-w), k(w)], iron); f(steel, ...k(w)); f(steel, ...k(-w)); };
    if (rc) for (const x of [-1, 1]) { const k = (1 - Math.cos(t * 3.4 + (x > 0 ? 0 : Math.PI))) / 2, c = mix([x * 51, 14, 28], [x * 38, 84, 38], k); f(steel, [c[0] - 14, c[1] - 2, c[2] + 13], [c[0] + 14, c[1] - 2, c[2] + 13], [c[0] + 14, c[1] + 2, c[2] + 13], [c[0] - 14, c[1] + 2, c[2] + 13]); disc([c[0] - 15, c[1], c[2] + 9], 9, 4); disc([c[0] + 15, c[1], c[2] + 9], 9, 4); }
    if (ba) { const c = mix([0, 91, 40], [0, 133, 12], lift), w = 66; f(steel, [-w - 8, c[1] - 1.8, c[2]], [w + 8, c[1] - 1.8, c[2]], [w + 8, c[1] + 1.8, c[2]], [-w - 8, c[1] + 1.8, c[2]]); for (const x of [-1, 1]) { disc([x * w, c[1], c[2]], 17, 4); disc([x * (w + 7), c[1], c[2]], 12, 3); } }
    // cabeça pequena, afundada nos ombros
    const hy = th ? -.25 : s(t * .7) * .16, hp = zz ? .28 : up ? -.12 : talk ? s(t * 6) * .04 : 0, T = p => { let [x, y, z] = p; x *= 1.22; y = (y - 78) * 1.2; z = (z - 6) * 1.15; [y, z] = [y * Math.cos(hp) - z * Math.sin(hp), y * Math.sin(hp) + z * Math.cos(hp)]; [x, z] = [x * Math.cos(hy) + z * Math.sin(hy), z * Math.cos(hy) - x * Math.sin(hy)]; return [x, y + 80 + bob, z + 6]; }, g = (c, ...p) => f(c, ...p.map(T));
    loft([ring(76, 14, 13, 9), ring(88, 20, 17, 9), ring(101, 18, 15, 8), ring(112, 10, 9, 4), ring(119, 2, 2, 0)], (j, i) => j === 1 && front(i) ? skin : fur, T);
    const mz = [[-9, 9], [9, 9], [16, 0], [10, -9], [-10, -9], [-16, 0]], M = [[21, 1.05], [33, .8]].map(([z, k]) => mz.map(([x, y]) => [x * k, 82 + y * k, z])); loft(M, skin, T); g(skin, ...M[1]);
    for (const x of [-1, 1]) {
      g(skin2, [x * 18, 89, 7], [x * 26, 92, 4], [x * 26, 99, 3], [x * 19, 100, 6]);
      if (zz) g(ink, [x * 3, 93, 26], [x * 11, 93, 24.5], [x * 11, 95, 24.5], [x * 3, 95, 26]);
      else { const bl = t % 4 < .12 ? .25 : 1; g(wh, [x * 1.5, 91, 26.2], [x * 11, 92, 23.8], [x * 11.5, 92 + 6.2 * bl, 23.4], [x * 1.5, 91 + 4 * bl, 26]); const e = s(t * .7) * 1.2 + (th ? -1.5 : 0); g(ink, [x * 4.8 - 1.7 + e, 91.6, 27], [x * 4.8 + 1.7 + e, 91.6, 27], [x * 4.8 + 1.7 + e, 91.6 + 4.4 * bl, 27], [x * 4.8 - 1.7 + e, 91.6 + 4.4 * bl, 27]); }
      const b = th && x > 0 ? 3 : 0;
      g(ink, [0, 94 + b, 30.5], [x * 17, 99 + b, 24], [x * 17, 105.5 + b, 22], [0, 101 + b, 28.5]); g(ink, [0, 94 + b, 30.5], [x * 17, 99 + b, 24], [x * 15, 99 + b, 18], [0, 94 + b, 22]);
      g(ink, [x * 2, 85, 33.6], [x * 6, 85.6, 33.6], [x * 5.4, 88.4, 33.6], [x * 2.4, 87.6, 33.6]);
    }
    if (up || mm || ba || rc) { g(ink, [-10, 78, 33.7], [10, 78, 33.7], [9, 83.5, 33.7], [-9, 83.5, 33.7]); for (const k of [-2, -1, 0, 1]) g(wh, [k * 4.4 + .4, 78.8, 34], [k * 4.4 + 4, 78.8, 34], [k * 4.4 + 4, 82.7, 34], [k * 4.4 + .4, 82.7, 34]); return; }
    const o = joy ? 6 : talk ? 2 + Math.abs(s(t * 11)) * 4 : 0;
    if (o) { g(ink, [-9, 81.5, 33.7], [9, 81.5, 33.7], [7, 81.5 - o, 33.7], [-7, 81.5 - o, 33.7]); g(wh, [-8, 81.5, 34], [8, 81.5, 34], [7.4, 79.6, 34], [-7.4, 79.6, 34]); }
    else { g(ink, [-10, 77.4, 33.7], [0, 79.4, 33.7], [0, 81.2, 33.7], [-10, 79.2, 33.7]); g(ink, [10, 77.4, 33.7], [0, 79.4, 33.7], [0, 81.2, 33.7], [10, 79.2, 33.7]); for (const x of [-1, 1]) g(wh, [x * 7.4, 79.6, 34], [x * 4.4, 78.8, 34], [x * 6, 83.4, 34]); }
  }
  function draw(cx, mood, t, yaw) {
    const sq = 1 + Math.sin(t * 2.2) * .008, ln = 0;
    build(mood, t); zb.fill(-1e9); idb.fill(-1); px.fill(0); const c = Math.cos(yaw), s = Math.sin(yaw), L = nm([-.5, .75, .65]), L2 = nm([.95, .1, -.15]);
    F.forEach(([p, col], id) => {
      const v = p.map(([x, y, z]) => [(x * c + z * s) / sq + ln * y, y * sq, z * c - x * s]); let N = nm(cr(sub(v[2], v[0]), sub(v[v.length > 3 ? 3 : 1], v[v.length > 3 ? 1 : 0]))); if (N[2] < 0) N = N.map(x => -x);
      const a = .46 + .72 * Math.max(0, N[0] * L[0] + N[1] * L[1] + N[2] * L[2]), r = Math.max(0, N[0] * L2[0] + N[1] * L2[1] + N[2] * L2[2]) ** 2 * .36, C = [col[0] * a + 255 * r, col[1] * a + 96 * r, col[2] * a];
      const q = v.map(([x, y, z]) => { const k = 320 / (320 - z) * K; return [W / 2 + x * k, H - 5 - y * k, z]; });
      for (let i = 1; i < q.length - 1; i++) {
        const [A, B, D] = [q[0], q[i], q[i + 1]], ar = (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]); if (Math.abs(ar) < .01) continue;
        const x0 = Math.max(0, Math.ceil(Math.min(A[0], B[0], D[0]) - .5)), x1 = Math.min(W - 1, Math.floor(Math.max(A[0], B[0], D[0]) - .5)), y0 = Math.max(0, Math.ceil(Math.min(A[1], B[1], D[1]) - .5)), y1 = Math.min(H - 1, Math.floor(Math.max(A[1], B[1], D[1]) - .5));
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          const X = x + .5, Y = y + .5, w1 = ((X - A[0]) * (D[1] - A[1]) - (Y - A[1]) * (D[0] - A[0])) / ar, w2 = ((B[0] - A[0]) * (Y - A[1]) - (B[1] - A[1]) * (X - A[0])) / ar; if (w1 < 0 || w2 < 0 || w1 + w2 > 1) continue;
          const z = A[2] + w1 * (B[2] - A[2]) + w2 * (D[2] - A[2]), o = y * W + x; if (z <= zb[o]) continue; zb[o] = z; idb[o] = id; const di = BAY[(y & 3) * 4 + (x & 3)] / 2 - 4; for (let k = 0; k < 3; k++) px[o * 4 + k] = Math.min(255, Math.max(0, C[k] + di)) & 248; px[o * 4 + 3] = 255;
        }
      }
    });
    cx.putImageData(img, 0, 0); n = new Set(idb).size - 1;
  }
  return { W, H, draw, get n() { return n; } };
})();
// Um só relógio anima todos os gorilas da tela; o do menu fica parado
const g3cv = document.getElementsByClassName('milo'), g3calm = matchMedia('(prefers-reduced-motion:reduce)');
let g3last = 0, g3yaw = 0, g3hit = 0, g3gag = 'feliz', g3mood = '', g3next = 7000, g3n = 0;
const G3GAGS = ['pose', 'rosca', 'feliz', 'peitoral', 'barra', 'forte'];
function g3tick(ts) {
  requestAnimationFrame(g3tick); if (document.hidden || ts - g3last < 40) return; g3last = ts;
  // De tempos em tempos ele faz graça sozinho
  if (ts > g3next) { if (ts > g3hit && !g3mood) { g3gag = ['rosca', 'pose', 'peitoral', 'forte'][Math.floor(Math.random() * 4)]; g3hit = ts + 3700; } g3next = ts + 9000 + Math.random() * 7000; }
  for (const c of g3cv) {
    const still = g3calm.matches || c.classList.contains('nm'); if (still && c._ok === g3yaw) continue;
    const b = c.getBoundingClientRect(); if (!b.width || b.bottom < 0 || b.top > innerHeight) continue;
    const t = still ? 1 : ts / 1000, go = c.classList.contains('go'); c._x ||= c.getContext('2d');
    G3.draw(c._x, !still && !go && g3hit > ts ? g3gag : !still && !go && g3mood || c.dataset.m, t, c.classList.contains('nm') ? 0 : (still ? .3 : go ? Math.max(0, 1.1 - (c._t0 ||= ts, ts - c._t0) / 1000) * 6 : .14 + Math.sin(t * .8) * .2) + g3yaw); c._ok = g3yaw;
  }
}
requestAnimationFrame(g3tick);
let g3d = null;
addEventListener('pointerdown', ev => { if (ev.target.matches?.('.scene .milo,#face .milo')) g3d = { c: ev.target, x: ev.clientX, y0: g3yaw, m: 0 }; });
addEventListener('pointermove', ev => { if (g3d) { g3d.m = Math.max(g3d.m, Math.abs(ev.clientX - g3d.x)); g3yaw = g3d.y0 + (ev.clientX - g3d.x) / 60; } });
addEventListener('pointerup', () => { if (g3d && g3d.m < 6) { g3gag = G3GAGS[g3n++ % G3GAGS.length]; g3hit = performance.now() + 2800; g3next = g3hit + 9000; dispatchEvent(new CustomEvent('bruto', { detail: { m: g3gag, c: g3d.c } })); } g3d = null; }); addEventListener('pointercancel', () => { g3d = null; });
const milo = (mood = 'oi', cls = '') => `<canvas class="milo ${mood} ${cls}" width="${G3.W}" height="${G3.H}" data-m="${mood}" aria-hidden="true"></canvas>`;
