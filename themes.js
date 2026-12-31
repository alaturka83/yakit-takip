/* ============================================================
   Yakıt Takip — Temalar
   Yalnızca görünümü değiştirir. Kayıtlara, hesaplamalara, yedeğe ve
   Firebase eşitlemesine dokunmaz. Seçim bu cihazda saklanır (yt_theme).
   Bu dosya yüklenmezse uygulama klasik görünümle çalışmaya devam eder.
   ============================================================ */
(function(){
  'use strict';
  const KEY = 'yt_theme', root = document.documentElement;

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
    phone: '<rect x="7" y="2.500" width="10" height="19" rx="2"/><path d="M11 18.500h2"/>'
  };
  const ic = (n, c = '') => `<svg class="ti ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

  /* ---------- Tema tanımları ---------- */
  const T = {
    klasik:   {n: 'Klasik', d: 'Alıştığın görünüm', bar: '#e8590c'},
    pist:     {n: 'Pist', d: 'Spor otomobil kokpiti', bar: '#17191d', nav: ['steer', 'flag', 'tacho', 'sport', 'rim'], car: 'sport', fab: 'pump'},
    garaj:    {n: 'Garaj', d: '60’lar klasiği, krom kadran', bar: '#f7f3e6', nav: ['tacho', 'odo', 'piston', 'classic', 'wrench'], car: 'classic', fab: 'can'},
    gece:     {n: 'Gece Sürüşü', d: 'Dijital gösterge, loş ışık', bar: '#0d1130', nav: ['light', 'road', 'tacho', 'front', 'key'], car: 'front', fab: 'drop'},
    istasyon: {n: 'İstasyon', d: 'Fiyat totemi, LED rakamlar', bar: '#ffc81f', nav: ['pump', 'receipt', 'drop', 'hatch', 'wrench'], car: 'hatch', fab: 'pump'},
    otoyol:   {n: 'Otoyol', d: 'Yol tabelaları ve asfalt', bar: '#34383c', nav: ['sign', 'road', 'slope', 'front', 'cone'], car: 'front', fab: 'pump'}
  };

  /* ---------- Menü ön izlemeleri ---------- */
  const mini = (cx, cy, r, face, tick, ndl) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${face}" stroke="${tick}" stroke-width="2"/><path d="M${cx} ${cy}L${cx + r * .5} ${cy - r * .55}" stroke="${ndl}" stroke-width="2.500" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="2.200" fill="${ndl}"/>`;
  const bars = (x, y, w, c, n = 2) => Array.from({length: n}, (_, i) => `<rect x="${x}" y="${y + i * 8}" width="${i ? w * .6 : w}" height="4" rx="1.500" fill="${c}"/>`).join('');
  const navDots = (c, on, y = 81) => [0, 1, 2, 3, 4].map(i => `<circle cx="${18 + i * 26}" cy="${y}" r="3" fill="${i ? c : on}"/>`).join('');
  const PREV = {
    klasik: `<rect width="140" height="90" fill="#f4f5f7"/><rect width="140" height="15" fill="#fff"/><rect x="6" y="4" width="8" height="8" rx="2" fill="#e8590c"/><rect x="8" y="21" width="59" height="22" rx="5" fill="#fff1e8"/><rect x="73" y="21" width="59" height="22" rx="5" fill="#fff"/><rect x="8" y="48" width="124" height="22" rx="5" fill="#fff"/>${bars(14, 28, 28, '#e8590c')}${bars(79, 28, 28, '#9aa1ad')}${bars(14, 54, 60, '#c9cdd4')}<rect y="73" width="140" height="17" fill="#fff"/>${navDots('#c0c5cd', '#e8590c')}`,
    pist: `<rect width="140" height="90" fill="#17191d"/><rect width="140" height="13" fill="#0f1114"/><rect y="13" width="140" height="2" fill="#d3122a"/>${mini(42, 44, 25, '#f4f4f1', '#8d929b', '#d3122a')}${bars(78, 33, 44, '#fff', 1)}${bars(78, 43, 34, '#8d929b')}<rect y="73" width="140" height="17" fill="#0f1114"/>${navDots('#6d727b', '#ff5560')}<circle cx="122" cy="64" r="9" fill="#d3122a" stroke="#c9ccd1" stroke-width="2"/>`,
    garaj: `<rect width="140" height="90" fill="#c3d7dc"/><rect width="140" height="15" fill="#f7f3e6"/><rect y="15" width="140" height="2" fill="#8a1c2b"/>${mini(42, 43, 20, '#fdfbf2', '#7d868a', '#8a1c2b')}${mini(98, 43, 20, '#fdfbf2', '#7d868a', '#8a1c2b')}<rect y="73" width="140" height="17" fill="#f7f3e6"/>${navDots('#a9a899', '#8a1c2b')}`,
    gece: `<rect width="140" height="90" fill="#0d1130"/><rect x="10" y="20" width="40" height="13" rx="3" fill="#ffb454"/>${Array.from({length: 20}, (_, i) => `<rect x="${10 + i * 6}" y="42" width="4" height="13" rx="1" fill="${i < 12 ? '#ffb454' : '#2f3773'}"/>`).join('')}<rect x="8" y="73" width="124" height="14" rx="7" fill="#1a2050"/>${navDots('#6b74b5', '#ffb454', 80)}`,
    istasyon: `<rect width="140" height="90" fill="#eceeed"/><rect width="140" height="15" fill="#ffc81f"/><rect x="24" y="21" width="92" height="46" rx="3" fill="#07181d"/>${[0, 1, 2].map(i => `<rect x="30" y="${28 + i * 13}" width="26" height="4" rx="1" fill="#8fa5ac"/><rect x="82" y="${25 + i * 13}" width="28" height="9" rx="1" fill="#6dff93"/>`).join('')}<rect y="73" width="140" height="17" fill="#fff"/><rect x="4" y="74" width="28" height="15" fill="#ffc81f"/>${navDots('#9aabb0', '#00505f')}`,
    otoyol: `<rect width="140" height="90" fill="#e3e8ea"/><rect width="140" height="13" fill="#34383c"/><rect x="8" y="19" width="124" height="25" rx="5" fill="#00703c"/><rect x="10.500" y="21.500" width="119" height="20" rx="3" fill="none" stroke="#fff" stroke-width="1.500"/>${bars(18, 27, 46, '#fff')}${[0, 1, 2].map(i => `<rect x="${8 + i * 42.500}" y="49" width="39" height="19" rx="4" fill="#0a4fa3"/><rect x="${14 + i * 42.500}" y="56" width="20" height="4" fill="#fff"/>`).join('')}<rect y="73" width="140" height="17" fill="#34383c"/>${navDots('#9aa1a6', '#3ddc8c')}`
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

  /* ---------- Ekrana çizilen parçaları temaya göre giydir ---------- */
  const EMO = [['🚗', 'car'], ['✏️', 'wrench'], ['🗑', 'trash'], ['⚠️', 'engine'], ['⏰', 'timer'], ['📝', 'receipt'], ['📱', 'phone']];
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
    if (!k.length || document.querySelector('#p-home .dial, #p-home .segbar')) return;
    if (id !== 'pist' && id !== 'garaj' && id !== 'gece') return;
    const {segs} = compute(), avg = segTotals(segs).l100, last = segs.length ? segs[segs.length - 1].l100 : NaN, max = scaleMax(last, avg);
    if (id === 'gece') k[0].insertAdjacentHTML('beforeend', segBar(last, avg, max));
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
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = th.bar;
  }

  /* ---------- Dışarıya açılanlar ---------- */
  window.themeMenuHTML = () => `<div class="card thm"><h3 id="thmT">Tema</h3>
    <div class="thm-g" role="radiogroup" aria-labelledby="thmT">${Object.entries(T).map(([id, t]) =>
      `<button type="button" role="radio" aria-checked="${id === cur()}" class="thm-b" data-t="${id}" onclick="setTheme('${id}')"><svg class="thm-p" viewBox="0 0 140 90" aria-hidden="true">${PREV[id]}</svg><b>${t.n}</b><small>${t.d}</small></button>`).join('')}</div></div>`;
  window.setTheme = id => {
    if (!T[id]) return;
    if (id === 'klasik') delete root.dataset.theme; else root.dataset.theme = id;
    LS.set(KEY, id); sweep = true; chrome(); renderAll();
    const b = document.querySelector(`.thm-b[data-t="${id}"]`); if (b) b.focus({preventScroll: true});
  };

  chrome(); watch();
})();
