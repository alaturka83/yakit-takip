/* ============================================================
   Yakıt Takip — Temalar
   Yalnızca görünümü değiştirir. Kayıtlara, hesaplamalara, yedeğe ve
   Firebase eşitlemesine dokunmaz. Seçim bu cihazda saklanır (yt_theme, yt_mode).
   Bu dosya yüklenmezse uygulama klasik görünümle çalışmaya devam eder.
   ============================================================ */
(function(){
  'use strict';
  const KEY = 'yt_theme', MKEY = 'yt_mode', root = document.documentElement;

  /* ---------- Simgeler (24x24, çizgi) ---------- */
  const spokes = [0, 1, 2, 3, 4].map(i => { const a = (-90 + i * 72) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return `M${(12 + c * 1.8).toFixed(2)} ${(12 + s * 1.8).toFixed(2)}L${(12 + c * 6.2).toFixed(2)} ${(12 + s * 6.2).toFixed(2)}`; }).join('');
  const I = {
    steer: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="13" r="2.5"/><path d="M3.2 11c5-1.6 12.6-1.6 17.6 0M10.9 15.3 9 20.4M13.1 15.3l1.9 5.1"/>',
    flag: '<path d="M5 22V3M5 4h15v10H5"/><path fill="currentColor" stroke="none" d="M5 4h5v5H5zM15 4h5v5h-5zM10 9h5v5h-5z"/>',
    tacho: '<path d="M5.2 19.5a9.5 9.5 0 1 1 13.6 0"/><path d="m13 12 3.8-4.2M5.8 13h1.4M8 8l1 1M12 6v1.4"/><circle cx="12" cy="13" r="1.5"/>',
    sport: '<path d="M4 16.5H2.5v-3.1c2-.9 4.1-1.4 6.2-1.6 1.9-2.2 3.8-3.3 6.4-3.3 2.3 0 3.9.9 5.1 2.6l1.3 1v4.4H20M15.6 16.5H8.4M11 11.8h7.5M19 8h3"/><circle cx="6.2" cy="16.6" r="2.1"/><circle cx="17.8" cy="16.6" r="2.1"/>',
    rim: `<circle cx="12" cy="12" r="9.2"/><circle cx="12" cy="12" r="6.2"/><circle cx="12" cy="12" r="1.7"/><path d="${spokes}"/>`,
    classic: '<path d="M3.6 16.7H2.6c-.5-2.2.3-3.8 2.6-4.3C6.1 8.8 8.3 7 11.5 7c3.4 0 5.4 2 6.3 5.2 2.6.2 4 1.7 3.6 4.5h-1.5M15.2 16.7H8.4M7.6 12.2h10M12 7v5.2"/><circle cx="6" cy="16.8" r="2.3"/><circle cx="17.6" cy="16.8" r="2.3"/>',
    odo: '<rect x="2.5" y="7" width="19" height="10" rx="2"/><path d="M8.8 7v10M15.2 7v10M5.2 10.3h.9v3.6M11 10.3h2v1.8h-2v1.8h2M17.3 10.3h2l-1.2 3.6"/>',
    piston: '<rect x="6.5" y="3" width="11" height="7" rx="1"/><path d="M6.5 6h11M10.6 10l-.9 5.8M13.4 10l.9 5.8"/><circle cx="12" cy="18" r="3"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    light: '<path d="M12 5h-.5c-4.5 0-8 3-8 7s3.500 7 8 7h.5c1.500-4 1.500-10 0-14z"/><path d="M16 7.500 21 6M16.500 12H22M16 16.500l5 1.500"/>',
    road: '<path d="M8 3 3 21M16 3l5 18M12 4v3M12 10.500v3M12 17v3.500"/>',
    front: '<path d="m5 11 1.600-4.600A2 2 0 0 1 8.500 5h7a2 2 0 0 1 1.900 1.400L19 11M3.500 17v-3.500A2.500 2.500 0 0 1 6 11h12a2.500 2.500 0 0 1 2.500 2.500V17zM5 17v2.500M19 17v2.500M7 14h1.500M15.500 14H17"/>',
    hatch: '<path d="M5 17H3v-5l2-5h14l2 5v5h-2M9.500 17h5M3 12h18"/><circle cx="7.500" cy="17" r="2"/><circle cx="16.500" cy="17" r="2"/>',
    key: '<circle cx="8" cy="12" r="4.500"/><path d="M12.500 12H21v3M17.500 12v2.500M7 12h.01"/>',
    pump: '<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M2.500 21h13M6.500 6.500h5v4h-5zM14 11h1.500a1.500 1.500 0 0 1 1.500 1.500V17a1.750 1.750 0 0 0 3.500 0V9L17 5.500"/>',
    receipt: '<path d="M5 3v18l2.300-1.500L9.700 21l2.300-1.500 2.300 1.500 2.400-1.500L19 21V3zM9 8h6M9 12h6"/>',
    drop: '<path d="M12 3s6.500 6.800 6.500 11.200a6.500 6.500 0 0 1-13 0C5.500 9.800 12 3 12 3zM9 14.500a3 3 0 0 0 3 3"/>',
    can: '<path d="M6 8h9l4 4v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM8 8V4h6v4M9 12.500l6 5M15 12.500l-6 5"/>',
    sign: '<rect x="3" y="4" width="18" height="10" rx="2"/><path d="M8 14v7M16 14v7M8 9h7M12.500 6.500 15 9l-2.500 2.500"/>',
    slope: '<path d="M12 3 2.500 20h19z"/><path d="M8.500 17h7v-5z" fill="currentColor"/>',
    cone: '<path d="M3 21h18M6 21l4.500-18h3L18 21M8.800 10h6.400M7.300 16h9.400"/>',
    engine: '<path d="M7 8h7l2.500 2.500H19V9h2v8h-2v-1.500h-2L15 18H8l-2-2.500H5V10h2zM3 10v5.500M10.500 8V5.500M8 5.500h5"/>',
    timer: '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 2M9.500 2.500h5"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13"/>',
    helmet: '<path d="M4 15a8 8 0 1 1 16 0v3a2 2 0 0 1-2 2h-6l-2-4H4zM20 10h-8a3 3 0 0 0 0 6h8"/>',
    tulip: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 15.5V11l6.5-3.8M12.5 6.4l3.6.5-1.300 3.400M9 11V6.500"/><circle cx="9" cy="17" r="1.4" fill="currentColor"/>',
    rally: '<path d="M5 17H2.500v-4l3.500-1 2.500-4.500H17l2.500 4.500 2 1v4H19M15 17H9M6 12h13.500M12 7.500V12M17 7.500 21 6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    cross: '<path d="M6 6l12 12M18 6 6 18"/><circle cx="4.500" cy="4.500" r="2"/><circle cx="19.500" cy="4.500" r="2"/><circle cx="4.500" cy="19.500" r="2"/><circle cx="19.500" cy="19.500" r="2"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.800 8.200-2.300 5.300-5.300 2.300 2.300-5.300z"/>',
    peak: '<path d="M2.500 19 9 7l4 7 2.500-4 6 9z"/><circle cx="17.500" cy="5" r="1.500"/>',
    incl: '<path d="M3 17a9 9 0 0 1 18 0zM12 17l3.500-6M6.300 13.500l.9.500M12 8v1.500M17.700 13.500l-.4.200"/>',
    jeep: '<path d="M5 10V5h14v5M3 10h18v7H3zM5 17v3M19 17v3M10.500 12v3M13.500 12v3"/><circle cx="6.800" cy="13.500" r="1.200"/><circle cx="17.200" cy="13.500" r="1.200"/>',
    hook: '<circle cx="12" cy="4.500" r="2"/><path d="M12 6.500V11a5 5 0 1 1-5 5M7 16l-2 2M7 16l2.200 1.600"/>',
    screen: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4M6 12l3-4 3 3 2-3 4 2"/>',
    laps: '<path d="M3 6h3M3 12h3M3 18h3M10 6h11M10 12h7M10 18h9"/>',
    trace: '<path d="M3 3v18h18M6 9h2.500l2 7 3-9 2 6H20"/>',
    formula: '<path d="M8.500 16h7M4 16H2.500v-4M2 9h3v3h4.500l1-2.500h3l2 2.500 6.500 1.500V16h-2M21 10v3.500"/><circle cx="6.200" cy="16" r="2.300"/><circle cx="17.800" cy="16" r="2.300"/>',
    headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1zM20 14h-3v5h2a1 1 0 0 0 1-1zM18 19c0 1.500-2 2.500-5 2.500"/>',
    caliper: '<path d="M3 4h18v4H10v8l-3 3V8H3zM14 8v5l3 3V8M7 4v1.500M11 4v1.500M15 4v1.500M18.500 4v1.500"/>',
    square: '<path d="M4 3v17h17zM8 12.500V16h3.500zM4 7h1.500M4 11h1.500M4 15h1.500"/>',
    graph: '<path d="M3 3h18v18H3zM3 15h18M9 3v18M5.500 17.500l5.500-6 3.500 3L19 6.500"/>',
    draft: '<path d="M4 3v3M20 3v3M4 4.500h16M5 18H3v-4l3-3.500h9l4 3.500 2 .5V18h-2M15 18H9"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    divider: '<circle cx="12" cy="5" r="2"/><path d="M11.200 7 6 20M12.800 7 18 20M7.900 15.200a9 9 0 0 0 8.200 0"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>',
    spray: '<path d="M7 11a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v10H7zM9.5 8V5h4v3M7 14.500h9M17 5h.01M20 3.500h.01M20 6.500h.01"/>',
    phone: '<rect x="7" y="2.500" width="10" height="19" rx="2"/><path d="M11 18.500h2"/>'
  };
  const ic = (n, c = '') => `<svg class="ti ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

  /* ---------- Tema tanımları ---------- */
  const T = {
    klasik:   {n: 'Klasik', d: 'Alıştığın görünüm', bar: ['#e8590c', '#e8590c']},
    pist:     {n: 'Pist', d: 'Spor otomobil kokpiti', bar: ['#ffffff', '#17191d'], nav: ['steer', 'flag', 'tacho', 'sport', 'rim'], car: 'sport', fab: 'pump'},
    garaj:    {n: 'Garaj', d: '60’lar klasiği, krom kadran', bar: ['#f7f3e6', '#101a1e'], nav: ['tacho', 'odo', 'piston', 'classic', 'wrench'], car: 'classic', fab: 'can'},
    gece:     {n: 'Gece Sürüşü', d: 'Dijital gösterge, loş ışık', bar: ['#e8ebf8', '#0d1130'], nav: ['light', 'road', 'tacho', 'front', 'key'], car: 'front', fab: 'drop'},
    istasyon: {n: 'İstasyon', d: 'Fiyat totemi, LED rakamlar', bar: ['#ffc81f', '#0a1315'], nav: ['pump', 'receipt', 'drop', 'hatch', 'wrench'], car: 'hatch', fab: 'pump'},
    otoyol:   {n: 'Otoyol', d: 'Yol tabelaları ve asfalt', bar: ['#34383c', '#24292c'], nav: ['sign', 'road', 'slope', 'front', 'cone'], car: 'front', fab: 'pump'},
    ralli:    {n: 'Ralli', d: 'Yol notu kartları, kapı plakası', bar: ['#1c3fae', '#1c3fae'], nav: ['helmet', 'tulip', 'timer', 'rally', 'cross'], car: 'rally', fab: 'can'},
    arazi:    {n: 'Arazi', d: '4x4 eğim ölçer, harita çizgileri', bar: ['#f5f1dd', '#272b1c'], nav: ['compass', 'peak', 'incl', 'jeep', 'hook'], car: 'jeep', fab: 'can'},
    telemetri: {n: 'Telemetri', d: 'Pit duvarı, sektör renkleri', bar: ['#ffffff', '#141825'], nav: ['screen', 'laps', 'trace', 'formula', 'headset'], car: 'formula', fab: 'pump'},
    cizim:    {n: 'Teknik Çizim', d: 'Mühendis paftası, ölçü okları', bar: ['#f6f8fb', '#123c7c'], nav: ['caliper', 'square', 'graph', 'draft', 'divider'], car: 'draft', fab: 'pump'}
  };

  /* ---------- Menü ön izlemeleri (açık / koyu) ---------- */
  const mini = (cx, cy, r, face, tick, ndl) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${face}" stroke="${tick}" stroke-width="2"/><path d="M${cx} ${cy}L${cx + r * .5} ${cy - r * .55}" stroke="${ndl}" stroke-width="2.5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="2.2" fill="${ndl}"/>`;
  const box = (x, y, w, h, c, r = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${e}/>`;
  const bars = (x, y, w, c, n = 2) => Array.from({length: n}, (_, i) => box(x, y + i * 8, i ? w * .6 : w, 4, c, 1.5)).join('');
  const navDots = (c, on, y = 81) => [0, 1, 2, 3, 4].map(i => `<circle cx="${18 + i * 26}" cy="${y}" r="3" fill="${i ? c : on}"/>`).join('');
  const PREV = {
    klasik: d => { const [bg, cd, ac, sf, mu] = d ? ['#111318', '#1b1e25', '#ff7a33', '#2b1c13', '#5b626e'] : ['#f4f5f7', '#fff', '#e8590c', '#fff1e8', '#b4bac3'];
      return box(0, 0, 140, 90, bg) + box(0, 0, 140, 15, cd) + box(6, 4, 8, 8, ac, 2) + box(8, 21, 59, 22, sf, 5) + box(73, 21, 59, 22, cd, 5) + box(8, 48, 124, 22, cd, 5) + bars(14, 28, 28, ac) + bars(79, 28, 28, mu) + bars(14, 54, 60, mu) + box(0, 73, 140, 17, cd) + navDots(mu, ac); },
    pist: d => { const [bg, hd, tx, mu, fc] = d ? ['#17191d', '#0f1114', '#fff', '#8d929b', '#f4f4f1'] : ['#e4e6e9', '#fff', '#15171a', '#9096a0', '#17191d'];
      return box(0, 0, 140, 90, bg) + box(0, 0, 140, 13, hd) + box(0, 13, 140, 2, '#d3122a') + mini(42, 44, 25, fc, '#9ba0a8', d ? '#d3122a' : '#ff4152') + bars(78, 33, 44, tx, 1) + bars(78, 43, 34, mu) + box(0, 73, 140, 17, hd) + navDots(mu, d ? '#ff5560' : '#c20f26') + '<circle cx="122" cy="64" r="9" fill="#d3122a" stroke="#b9bdc3" stroke-width="2"/>'; },
    garaj: d => { const [bg, hd, fc, mu, ac] = d ? ['#18252a', '#101a1e', '#f5ebca', '#6f8084', '#f0a5a2'] : ['#c3d7dc', '#f7f3e6', '#fdfbf2', '#a9a899', '#8a1c2b'];
      return box(0, 0, 140, 90, bg) + box(0, 0, 140, 15, hd) + box(0, 15, 140, 2, '#8a1c2b') + mini(42, 43, 20, fc, '#7d868a', '#8a1c2b') + mini(98, 43, 20, fc, '#7d868a', '#8a1c2b') + box(0, 73, 140, 17, hd) + navDots(mu, ac); },
    gece: d => { const [bg, on, off, nv, mu] = d ? ['#0d1130', '#ffb454', '#2f3773', '#1a2050', '#6b74b5'] : ['#e8ebf8', '#e98614', '#cbd1ec', '#fff', '#9aa1c8'];
      return box(0, 0, 140, 90, bg) + box(10, 20, 40, 13, on, 3) + Array.from({length: 20}, (_, i) => box(10 + i * 6, 42, 4, 13, i < 12 ? on : off, 1)).join('') + box(8, 73, 124, 14, nv, 7) + navDots(mu, on, 80); },
    istasyon: d => { const [bg, hd, fr, nv] = d ? ['#10191b', '#0a1315', '#3a4d52', '#0a1315'] : ['#eceeed', '#ffc81f', '#fff', '#fff'];
      return box(0, 0, 140, 90, bg) + box(0, 0, 140, 15, hd) + box(0, 14, 140, 2, d ? '#ffc81f' : '#00505f') + box(24, 21, 92, 46, '#07181d', 3, `stroke="${fr}" stroke-width="2"`) + [0, 1, 2].map(i => box(30, 28 + i * 13, 26, 4, '#8fa5ac', 1) + box(82, 25 + i * 13, 28, 9, '#6dff93', 1)).join('') + box(0, 73, 140, 17, nv) + box(4, 74, 28, 15, '#ffc81f') + navDots('#8a9ca1', '#00505f'); },
    otoyol: d => { const as = d ? '#24292c' : '#34383c';
      return box(0, 0, 140, 90, d ? '#121618' : '#e3e8ea') + box(0, 0, 140, 13, as) + box(8, 19, 124, 25, '#00703c', 5) + box(10.5, 21.5, 119, 20, 'none', 3, 'stroke="#fff" stroke-width="1.5"') + bars(18, 27, 46, '#fff') + [0, 1, 2].map(i => box(8 + i * 42.5, 49, 39, 19, '#0a4fa3', 4) + box(14 + i * 42.5, 56, 20, 4, '#fff')).join('') + box(0, 73, 140, 17, as) + navDots('#9aa1a6', '#3ddc8c'); },
    ralli: d => { const [bg, cd, tx, mu] = d ? ['#141619', '#212429', '#f4f3ef', '#6c717a'] : ['#dcdad5', '#fff', '#17181a', '#a9abb0'];
      return box(0, 0, 140, 90, bg) + box(0, 0, 140, 15, '#1c3fae') + '<path d="M88 15 95 0h8l-7 15z" fill="#ff5a26"/>' + box(10, 20, 120, 48, cd, 0, `stroke="${tx}" stroke-width="1.5"`) + `<path d="M10 36h120M10 52h120M34 20v48" stroke="${tx}" stroke-width="1.5"/>` +
        [0, 1, 2].map(i => `<path d="M${22} ${33 + i * 16}v-6l${i % 2 ? -5 : 5}-4" stroke="${tx}" stroke-width="2" fill="none"/><circle cx="22" cy="${33 + i * 16}" r="1.8" fill="${tx}"/>` + box(40, 26 + i * 16, 34, 4, mu, 1) + box(104, 24 + i * 16, 20, 8, tx, 1)).join('') + box(0, 73, 140, 17, cd) + box(4, 73, 28, 17, '#1c3fae') + navDots(mu, '#fff'); },
    arazi: d => { const [bg, cd, fl, tx, mu] = d ? ['#191c12', '#272b1c', '#5c6d25', '#f0ecd6', '#7f8264'] : ['#d3cca9', '#f5f1dd', '#46561c', '#24281a', '#a39f7c'];
      return box(0, 0, 140, 90, bg) + `<path d="M0 24c30-10 50 12 80 2s40-6 60 0M0 64c30-10 50 12 80 2s40-6 60 0" stroke="${mu}" fill="none" opacity=".6"/>` + box(0, 0, 140, 13, cd) + box(0, 13, 140, 2, fl) + box(8, 21, 124, 46, cd, 4) + '<path d="M18 60a27 27 0 0 1 54 0z" fill="#24281a"/><path d="M24 60a21 21 0 0 1 42 0z" fill="#7fa3a6"/><path d="M24 60a21 21 0 0 1 2-9l38 5a21 21 0 0 1 2 4z" fill="#8a6a3c"/><path d="M45 60 50 38" stroke="#fffbea" stroke-width="2"/>' + bars(82, 38, 40, tx, 1) + bars(82, 48, 30, mu, 1) + box(0, 73, 140, 17, cd) + box(0, 72, 140, 2, fl) + navDots(mu, d ? '#c8d67c' : fl, 82); },
    telemetri: d => { const [bg, cd, tx, mu, b, g, y] = d ? ['#0a0c14', '#141825', '#f0f2f8', '#59617a', '#cf9bff', '#46e08a', '#ffd93d'] : ['#e9ebf0', '#fff', '#10131c', '#a3aabb', '#7422cc', '#0d7a40', '#c99700'];
      return box(0, 0, 140, 90, bg) + box(0, 0, 140, 13, cd) + box(6, 18, 128, 32, cd) + box(6, 18, 128, 2.5, g) + `<path d="M14 40 32 30 50 43 68 34 86 40 104 27 124 33" stroke="${tx}" stroke-width="1.8" fill="none"/><circle cx="32" cy="30" r="3" fill="${y}"/><circle cx="50" cy="43" r="3" fill="${b}"/><circle cx="86" cy="40" r="3" fill="${g}"/><circle cx="104" cy="27" r="3" fill="${y}"/><circle cx="124" cy="33" r="3" fill="${g}"/>` +
        [0, 1, 2].map(i => box(6 + i * 43.3, 53, 41.5, 15, cd) + box(11 + i * 43.3, 58, 20, 5, tx, 1)).join('') + box(0, 73, 140, 17, cd) + navDots(mu, b); },
    cizim: d => { const [bg, tx, mu] = d ? ['#123c7c', '#fff', '#7fa2da'] : ['#f6f8fb', '#16459e', '#9fb1d4'];
      return box(0, 0, 140, 90, bg) + `<path d="${[1, 2, 3, 4, 5, 6].map(i => `M${i * 20} 0v90`).join('')}M0 20h140M0 40h140M0 60h140" stroke="${mu}" opacity=".35"/><path d="M0 14h140M0 73h140" stroke="${tx}" stroke-width="1.5"/><path d="M28 55h-6v-9l12-3 12-9h28l16 10 22 4v7h-7M94 55H46" stroke="${tx}" stroke-width="2" fill="none"/><circle cx="37" cy="56" r="7" stroke="${tx}" stroke-width="2" fill="none"/><circle cx="103" cy="56" r="7" stroke="${tx}" stroke-width="2" fill="none"/><path d="M22 24h90M22 20v8M112 20v8" stroke="${mu}" stroke-width="1.5"/>` + box(4, 74, 28, 16, tx) + navDots(mu, bg); }
  };

  /* ---------- Göstergeler ---------- */
  const f1 = n => n.toLocaleString('tr-TR', {maximumFractionDigits: 1});
  const scaleMax = (...v) => { const m = Math.max(0, ...v.filter(isFinite)); return m <= 14 ? 16 : Math.ceil((m + 2) / 4) * 4; };
  const pol = (r, a) => { const t = a * Math.PI / 180; return [(100 + r * Math.cos(t)).toFixed(1), (100 + r * Math.sin(t)).toFixed(1)]; };
  let sweep = true;   // ibre yalnızca açılışta ve tema seçilince bir kez süpürür
  function dial(val, avg, max){
    const A = v => 135 + 270 * Math.min(Math.max(v, 0), max) / max, big = max / 8;
    let t = '';
    for (let i = 0; i <= 32; i++){ const major = i % 4 === 0, a = 135 + 270 * i / 32, p = pol(86, a), q = pol(major ? 73 : 80, a);
      t += `<path class="d-tk${major ? ' m' : ''}" d="M${p}L${q}"/>`;
      if (major){ const n = pol(59, a); t += `<text class="d-n" x="${n[0]}" y="${+n[1] + 5}" text-anchor="middle">${f1(i / 4 * big)}</text>`; } }
    let zone = '';
    if (isFinite(avg)){ const s = pol(86, A(avg)), e = pol(86, 405);
      zone = `<path class="d-z" d="M${s}A86 86 0 ${405 - A(avg) > 180 ? 1 : 0} 1 ${e}"/>`; }
    const ang = isFinite(val) ? A(val) : 135;
    return `<svg class="dial" viewBox="0 0 200 200" aria-hidden="true"><circle class="d-b" cx="100" cy="100" r="97"/><circle class="d-f" cx="100" cy="100" r="92"/>${zone}${t}
      <g class="d-g${sweep ? ' sweep' : ''}" style="--a:${ang.toFixed(1)}deg"><path class="d-i" d="M78 97.500 172 99.200v1.600L78 102.500z"/></g><circle class="d-h" cx="100" cy="100" r="11"/></svg>`;
  }
  function segBar(val, avg, max){
    const N = 40, on = isFinite(val) ? Math.round(val / max * N) : 0, w = 400 / N; let s = '';
    for (let i = 0; i < N; i++) s += `<rect class="${i < on ? 'on' : ''}" x="${i * w}" y="14" width="${w - 3}" height="26" rx="1.500"/>`;
    const x = isFinite(avg) ? Math.min(avg / max, 1) * 400 : 0;
    return `<svg class="segbar" viewBox="0 0 400 56" aria-hidden="true">${s}${isFinite(avg) ? `<path class="mk" d="M${x - 5} 2h10l-5 8z"/>` : ''}<text x="0" y="54">0</text><text x="200" y="54" text-anchor="middle">${f1(max / 2)}</text><text x="400" y="54" text-anchor="end">${f1(max)}</text></svg>`;
  }

  /* Ralli: yol notu (lale) şemaları */
  const TUL = ['<path class="s" d="M30 30h20"/><path d="M30 46V12M22 20l8-9 8 9"/>', '<path class="s" d="M30 30V8"/><path d="M30 46V30h20M42 22l9 8-9 8"/>',
    '<path class="s" d="M30 30 48 14"/><path d="M30 46V30L14 14M13 26V13h13"/>', '<path class="s" d="M30 30H10"/><path d="M30 46V30l16-16M34 13h13v13"/>'];
  const tulip = i => `<svg class="gz tul" viewBox="0 0 60 60" aria-hidden="true">${TUL[i % 4]}<circle cx="30" cy="50" r="5"/></svg>`;
  /* Arazi: eğim = son tüketimin ortalamadan yüzde sapması */
  function incl(pct){
    const p = isFinite(pct) ? Math.max(-30, Math.min(30, pct)) : 0, X = (r, a) => (120 + r * Math.sin(a * Math.PI / 180)).toFixed(1), Y = (r, a) => (122 - r * Math.cos(a * Math.PI / 180)).toFixed(1);
    let t = '';
    for (let v = -30; v <= 30; v += 5){ const m = v % 10 === 0, a = v * 2.1; t += `<path class="tk" d="M${X(98, a)} ${Y(98, a)}L${X(m ? 88 : 93, a)} ${Y(m ? 88 : 93, a)}"/>`;
      if (m && v % 20 !== 0 || v === 0) t += `<text x="${X(108, a * (Math.abs(v) === 30 ? 1.12 : 1))}" y="${+Y(108, a * (Math.abs(v) === 30 ? 1.12 : 1)) + 4}" text-anchor="middle">${v ? '%' + Math.abs(v) : 0}</text>`; }
    return `<svg class="gz incl" viewBox="0 0 240 134" aria-hidden="true"><path class="bz" d="M0 134V122a120 120 0 0 1 240 0v12z"/><clipPath id="inC"><path d="M36 134v-12a84 84 0 0 1 168 0v12z"/></clipPath>
      <g clip-path="url(#inC)"><path class="sky" d="M0 0h240v134H0z"/><g transform="rotate(${p.toFixed(1)} 120 122)"><path class="gnd" d="M-40 118h320v120H-40z"/>
      <path class="cr" d="M88 104V92h6l6-24h40l6 24h6v12zM88 104h13v14H88zM139 104h13v14h-13z"/><path class="sky" d="M100 90l5-17h30l5 17z"/><circle class="lt" cx="97" cy="98" r="4"/><circle class="lt" cx="143" cy="98" r="4"/></g></g>
      <path class="lo" d="M${X(98, -63)} ${Y(98, -63)}A98 98 0 0 1 ${X(98, 0)} ${Y(98, 0)}"/><path class="hi" d="M${X(98, 0)} ${Y(98, 0)}A98 98 0 0 1 ${X(98, 63)} ${Y(98, 63)}"/>${t}<path class="nd" transform="rotate(${(p * 2.1).toFixed(1)} 120 122)" d="M120 28l-7 15h14z"/></svg>`;
  }
  /* Telemetri: son ölçümler, sektör renkleriyle */
  const sector = (v, all, avg) => all.length < 2 ? '' : v <= Math.min(...all) ? 'best' : v <= avg ? 'good' : 'slow';
  function tele(segs, avg){
    const all = segs.map(s => s.l100), P = segs.slice(-12); if (P.length < 2) return '';
    const ys = P.map(s => s.l100), mn = Math.min(...ys, avg), mx = Math.max(...ys, avg), d = (mx - mn) || 1, X = i => 8 + i * 342 / (P.length - 1), Y = v => 12 + 86 * (mx - v) / d;
    return `<div class="gz tele" aria-hidden="true"><svg viewBox="0 0 400 112"><path class="g" d="M0 12h400M0 55h400M0 98h400"/><path class="av2" d="M0 ${Y(avg).toFixed(1)}h400"/><text x="400" y="${(Y(avg) - 5).toFixed(1)}" text-anchor="end">ort. ${f1(avg)}</text>
      <path class="ln" d="${P.map((s, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(s.l100).toFixed(1)).join('')}"/>${P.map((s, i) => `<circle class="${sector(s.l100, all, avg)}" cx="${X(i).toFixed(1)}" cy="${Y(s.l100).toFixed(1)}" r="6"/>`).join('')}</svg>
      <p><span><i class="best"></i>En iyi</span><span><i class="good"></i>Ortalamadan iyi</span><span><i class="slow"></i>Ortalamanın üstü</span></p></div>`;
  }
  /* Teknik çizim: ölçülü araç şeması */
  function drawing(avg, km){
    const arrow = (x, y, s) => `<path class="ar" d="M${x} ${y}l${9 * s}-3.500v7z"/>`;
    return `<svg class="gz dwg" viewBox="0 0 400 196" aria-hidden="true"><path class="t" d="M52 100V22M350 104V22M52 30H126M276 30h74M112 128v52M290 128v52M112 172h30M260 172h30"/>${arrow(52, 30, 1)}${arrow(350, 30, -1)}${arrow(112, 172, 1)}${arrow(290, 172, -1)}
      <path class="ax" d="M112 94v60M78 128h68M290 94v60M256 128h68"/><path d="M84 128H52v-18c0-10 6-16 22-18l52-7c22-21 42-29 80-29 40 0 58 10 80 30l44 6c14 2 20 9 20 20v16h-32M138 128h124M84 128a28 28 0 0 1 56 0M262 128a28 28 0 0 1 56 0"/>
      <path d="M142 85c16-14 32-20 58-20v20zM210 65c28 0 42 7 56 20h-56zM205 90v36M216 97h12"/><circle class="c" cx="112" cy="128" r="22"/><circle class="c" cx="112" cy="128" r="11"/><circle class="c" cx="290" cy="128" r="22"/><circle class="c" cx="290" cy="128" r="11"/><circle class="c" cx="308" cy="97" r="4"/><path d="M52 108h10M350 106h-10"/>
      <text x="201" y="35" text-anchor="middle">${isFinite(avg) ? 'ort. ' + f1(avg) + ' L/100 km' : 'ölçüm bekleniyor'}</text><text x="201" y="177" text-anchor="middle">${km != null ? '+' + fmtInt(km) + ' km' : '— km'}</text></svg>`;
  }

  /* ---------- Ekrana çizilen parçaları temaya göre giydir ---------- */
  const EMO = [['🚗', 'car'], ['✏️', 'wrench'], ['🗑', 'trash'], ['⚠️', 'engine'], ['⏰', 'timer'], ['📝', 'receipt'], ['📱', 'phone'], ['🎨', 'spray']];
  const ROWS = {'Hesap': 'key', 'Yedek al': 'can', 'Yedekten yükle': 'rim', 'Excel raporu': 'odo'};
  const cur = () => T[root.dataset.theme] ? root.dataset.theme : 'klasik';

  function dress(){
    const id = cur(); if (id === 'klasik') return;
    const th = T[id];
    [document.querySelector('main'), document.querySelector('#efVeh')].forEach(box => {
      if (!box) return;
      const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), hits = [];
      while (w.nextNode()){ const s = w.currentNode.data.trimStart(), m = EMO.find(e => s.startsWith(e[0])); if (m) hits.push([w.currentNode, s, m]); }
      hits.forEach(([node, s, [em, name]]) => {
        node.data = s.slice(em.length).trimStart();
        const h = document.createElement('template'); h.innerHTML = ic(name === 'car' ? th.car : name, 'in-t'); node.before(h.content);
      });
      box.querySelectorAll('.vth > svg:not(.ti)').forEach(s => { s.outerHTML = ic(th.car); });
    });
    document.querySelectorAll('#p-settings .srow b').forEach(b => { const k = ROWS[b.textContent]; if (k) b.insertAdjacentHTML('afterbegin', ic(k, 'in-t')); });
    gauges(id);
  }
  function gauges(id){
    const k = document.querySelectorAll('#p-home .kpis > .kpi');
    if (!k.length || document.querySelector('#p-home .dial, #p-home .segbar, #p-home .gz')) return;
    if (id === 'istasyon' || id === 'otoyol') return;
    const {L, res, segs} = compute(), avg = segTotals(segs).l100, last = segs.length ? segs[segs.length - 1].l100 : NaN, max = scaleMax(last, avg);
    if (id === 'ralli') k.forEach((el, i) => el.insertAdjacentHTML('afterbegin', tulip(i)));
    else if (id === 'arazi') k[0].insertAdjacentHTML('afterbegin', incl((last - avg) / avg * 100));
    else if (id === 'telemetri'){ if (segs.length){ k[0].dataset.sec = sector(last, segs.map(s => s.l100), avg); k[0].insertAdjacentHTML('beforeend', tele(segs, avg)); } }
    else if (id === 'cizim') k[0].insertAdjacentHTML('afterbegin', drawing(avg, L.length ? res[L[L.length - 1].id].diffKm : null));
    else if (id === 'gece') k[0].insertAdjacentHTML('beforeend', segBar(last, avg, max));
    else {
      k[0].insertAdjacentHTML('afterbegin', dial(last, avg, max));
      if (id === 'garaj') k[1].insertAdjacentHTML('afterbegin', dial(avg, NaN, max));
      sweep = false;
    }
  }

  const obs = new MutationObserver(run);
  function run(){
    obs.disconnect();
    try { dress(); } catch(e){ console.warn('Tema uygulanamadı', e); }
    obs.takeRecords(); watch();
  }
  function watch(){ ['main', '#efVeh'].forEach(s => { const el = document.querySelector(s); if (el) obs.observe(el, {childList: true, subtree: true}); }); }

  /* ---------- Sabit parçalar: alt menü, yakıt ekle, kaydet ---------- */
  const navB = [...document.querySelectorAll('#nav button')], navO = navB.map(b => b.querySelector('svg').outerHTML);
  const fab = document.querySelector('#fab'), fabO = fab.innerHTML, save = document.querySelector('#ef [type=submit]'), saveO = save.innerHTML;
  function chrome(){
    const id = cur(), th = T[id], plain = id === 'klasik';
    navB.forEach((b, i) => { b.querySelector('svg').outerHTML = plain ? navO[i] : ic(th.nav[i]); });
    fab.innerHTML = plain ? fabO : ic(th.fab) + '<span>Yakıt Ekle</span>';
    save.innerHTML = plain ? saveO : ic(th.fab, 'in-t') + saveO;
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = document.documentElement.style.getPropertyValue('--bclr') || '#0e1829';   // üst şerit fotoğrafıyla aynı lacivert
  }

  /* ---------- Açık / koyu ---------- */
  const sysDark = matchMedia('(prefers-color-scheme: dark)');
  function mode(){ try { const m = JSON.parse(localStorage.getItem(MKEY)); return m === 'light' || m === 'dark' ? m : 'system'; } catch(e){ return 'system'; } }
  function isDark(){ const m = mode(); return m === 'system' ? sysDark.matches : m === 'dark'; }
  function applyMode(){ root.dataset.mode = isDark() ? 'dark' : 'light'; chrome(); }

  /* ---------- Dışarıya açılanlar ---------- */
  const MODES = [['system', 'Sistem', 'phone'], ['light', 'Açık', 'sun'], ['dark', 'Koyu', 'light']];
  let open = false;   // bölüm açık mı? (ekran yeniden çizilince korunur)
  window.themeOpen = o => { open = o; };
  window.themeMenuHTML = () => { const id = cur(), md = mode();
    return `<details class="card tight thm" ${open ? 'open' : ''} ontoggle="themeOpen(this.open)">
    <summary><span>🎨 Tema</span><small>${T[id].n}, ${MODES.find(m => m[0] === md)[1].toLocaleLowerCase('tr-TR')}</small></summary>
    <div class="thm-m" role="radiogroup" aria-label="Açık veya koyu görünüm">${MODES.map(([k, n, i]) =>
      `<button type="button" role="radio" aria-checked="${k === md}" data-m="${k}" onclick="setMode('${k}')">${ic(i)}${n}</button>`).join('')}</div>
    <div class="thm-g" role="radiogroup" aria-label="Tema">${Object.entries(T).map(([k, t]) =>
      `<button type="button" role="radio" aria-checked="${k === id}" class="thm-b" data-t="${k}" onclick="setTheme('${k}')"><svg class="thm-p" viewBox="0 0 140 90" aria-hidden="true">${PREV[k](isDark())}</svg><b>${t.n}</b><small>${t.d}</small></button>`).join('')}</div></details>`; };
  const refocus = q => { const b = document.querySelector(q); if (b) b.focus({preventScroll: true}); };
  window.setTheme = id => {
    if (!T[id]) return;
    if (id === 'klasik') delete root.dataset.theme; else root.dataset.theme = id;
    LS.set(KEY, id); sweep = true; chrome(); renderAll(); refocus(`.thm-b[data-t="${id}"]`);
  };
  window.setMode = m => {
    if (!MODES.some(x => x[0] === m)) return;
    LS.set(MKEY, m); applyMode(); renderSettings(); refocus(`.thm-m [data-m="${m}"]`);
  };
  /* Telefon açık/koyu görünüme geçince "Sistem" seçiliyse hemen uy */
  sysDark.addEventListener('change', () => { if (mode() === 'system'){ applyMode(); renderSettings(); } });

  applyMode(); watch();
})();
