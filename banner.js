/* Üst şerit fotoğrafı: kullanıcı kendi resmini koyar, sol karartma ve renk geçişi otomatik hazırlanır.
   Hazır resim photos içinde 'app_banner' anahtarıyla durur; böylece yedeğe girer ve hesapla eşitlenir. */
(function(){
  const KEY = 'app_banner', W = 1350, H = 500, DEF = '#0e1829', root = document.documentElement;
  const cur = () => { const p = photos[KEY]; return p && p.data && !p.deleted ? p : null; };

  /* ---------- Şeride uygula ---------- */
  let shown;
  window.applyBanner = () => {
    const p = cur(), k = p ? p.updatedAt : 0;
    if (k === shown) return; shown = k;
    const color = p && /^#[0-9a-f]{6}$/i.test(p.color || '') ? p.color : DEF;
    const ok = p && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.data);
    if (ok){ root.style.setProperty('--bimg', `url("${p.data}")`); root.style.setProperty('--bclr', color); LS.set('yt_banner', color); }
    else { root.style.removeProperty('--bimg'); root.style.removeProperty('--bclr'); try { localStorage.removeItem('yt_banner'); } catch(e){} }
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = ok ? color : DEF;
  };

  /* ---------- Ayarlar bölümü ---------- */
  window.bannerMenuHTML = () => `<div class="card tight"><div class="srow"><div><b>Üst şerit fotoğrafı</b><small>${cur() ? 'Kendi fotoğrafın' : 'Hazır fotoğraf'} · önerilen ${W} × ${H} piksel</small></div>
    <div class="bn-b">${cur() ? '<button class="btn sm" onclick="bannerReset()">Sıfırla</button>' : ''}<button class="btn sm" onclick="bannerPick()">${cur() ? 'Değiştir' : 'Seç'}</button></div></div></div>`;

  const store = async v => { photos[KEY] = {...v, updatedAt: Date.now()}; await idb.put(KEY, photos[KEY]); pushPhoto(KEY); applyBanner(); renderSettings(); };
  window.bannerReset = async () => { if (!confirm('Fotoğrafın kaldırılsın ve hazır fotoğrafa dönülsün mü?')) return; await store({deleted: true}); toast('Hazır fotoğrafa dönüldü'); };

  /* ---------- Düzenleme penceresi ---------- */
  const box = document.createElement('div');
  box.innerHTML = `<input type="file" id="bannerInput" accept="image/*" hidden>
  <div id="bannerSheet" class="sheet hidden"><div class="sheet-box">
    <div class="sheet-head"><h3>Üst şerit fotoğrafı</h3><button class="x" type="button" aria-label="Kapat" onclick="closeBanner()">×</button></div>
    <div class="bn-p"><canvas id="bnC" width="${W}" height="${H}"></canvas>
      <div class="bn-t"><img src="icon-192.png?v=3" alt=""><b>Yakıt Takip</b><small id="bnS"></small></div><span class="bn-x">Çıkış</span></div>
    <p class="hint" style="margin:8px 0 12px">Fotoğrafı parmağınla sürükle. Araba sağda dursun, sol taraf yazılar için otomatik kararır.</p>
    <label class="fl" for="bnZ">Yakınlık</label><input class="bn-r" id="bnZ" type="range" min="100" max="350">
    <label class="fl" for="bnD">Soldaki karartma</label><input class="bn-r" id="bnD" type="range" min="0" max="100">
    <div class="row" style="margin-top:14px"><button type="button" class="btn" onclick="closeBanner()">Vazgeç</button><button type="button" class="btn pri" id="bnOk" style="flex:1">Kaydet</button></div>
  </div></div>`;
  while (box.firstChild) document.body.appendChild(box.firstChild);

  const q = id => document.getElementById(id), cv = q('bnC'), ctx = cv.getContext('2d');
  let img = null, min = 1, s = 1, x = 0, y = 0, color = DEF, raf = 0;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  /* Fotoğraf sağ, üst ve alt kenarı hep doldurur; solda şeridin en çok %45'i boş kalabilir (orayı geçiş kapatır) */
  function fix(){ const w = img.width * s, h = img.height * s; x = clamp(x, W - w, Math.max(0, Math.min(W * .45, W - w))); if (w < W) x = W - w; y = clamp(y, H - h, 0); }

  /* Geçiş rengi: fotoğrafın sol tarafındaki ortalama rengin çok koyu tonu */
  const tiny = document.createElement('canvas'); tiny.width = tiny.height = 8;
  function pickColor(){
    const t = tiny.getContext('2d', {willReadFrequently: true}), L = Math.max(0, x);
    t.imageSmoothingQuality = 'high'; t.drawImage(img, (L - x) / s, -y / s, W * .4 / s, H / s, 0, 0, 8, 8);
    const d = t.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, b = 0;
    for (let i = 0; i < 256; i += 4){ r += d[i]; g += d[i + 1]; b += d[i + 2]; }
    r /= 64; g /= 64; b /= 64;
    const avg = (r + g + b) / 3 || 1, k = 1.6, c = [r, g, b].map(v => clamp(avg + (v - avg) * k, 0, 255));   // rengi biraz belirginleştir
    const lum = .2126 * c[0] + .7152 * c[1] + .0722 * c[2] || 1, f = 23 / lum;
    return '#' + c.map(v => Math.round(clamp(v * f, 6, 58)).toString(16).padStart(2, '0')).join('');
  }
  function draw(){
    raf = 0; if (!img) return;
    color = pickColor();
    const [r, g, b] = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16)), rgba = a => `rgba(${r},${g},${b},${a})`;
    ctx.fillStyle = color; ctx.fillRect(0, 0, W, H);
    ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, x, y, img.width * s, img.height * s);
    const d = q('bnD').value / 100, a = Math.max(x > 0 ? x + 6 : 0, W * .3 * d), e = Math.max(a + W * .2, W * (.33 + .42 * d));
    let gr = ctx.createLinearGradient(a, 0, e, 0);
    for (let i = 0; i <= 12; i++){ const t = i / 12; gr.addColorStop(t, rgba(1 - t * t * (3 - 2 * t))); }
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
    gr = ctx.createLinearGradient(0, 0, 0, H * .28);
    for (let i = 0; i <= 8; i++){ const t = i / 8; gr.addColorStop(t, rgba(Math.pow(1 - t, 1.3))); }
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H * .28);
    gr = ctx.createLinearGradient(0, H * .84, 0, H); gr.addColorStop(0, rgba(0)); gr.addColorStop(1, rgba(.45));
    ctx.fillStyle = gr; ctx.fillRect(0, H * .84, W, H * .16);
    gr = ctx.createLinearGradient(0, 0, W * .2, 0); gr.addColorStop(0, rgba(1)); gr.addColorStop(1, rgba(0));   // geniş ekranda sol kenar izi kalmasın
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W * .2, H);
  }
  const redraw = () => { if (!raf) raf = requestAnimationFrame(draw); };

  window.bannerPick = () => { const i = q('bannerInput'); i.value = ''; i.click(); };
  q('bannerInput').onchange = async ev => {
    const f = ev.target.files[0]; if (!f) return;
    try {
      const data = await compressImage(f, 2400, .92);
      img = await new Promise((res, rej) => { const m = new Image(); m.onload = () => res(m); m.onerror = rej; m.src = data; });
      if (!img.width || !img.height) throw 0;
    } catch(e){ img = null; return toast('Fotoğraf okunamadı'); }
    min = Math.max(H / img.height, W * .55 / img.width);
    s = img.width / img.height >= 2.4 ? Math.max(H / img.height, W / img.width) : Math.max(min, W * .72 / img.width);
    x = W - img.width * s; y = (H - img.height * s) / 2; fix();
    q('bnZ').value = Math.round(s / min * 100); q('bnD').value = 65; q('bnS').textContent = q('hdrSub').textContent;
    draw(); q('bannerSheet').classList.remove('hidden');
  };
  q('bnZ').oninput = e => { const n = min * e.target.value / 100, cx = W * .7, cy = H / 2; x = cx - (cx - x) / s * n; y = cy - (cy - y) / s * n; s = n; fix(); redraw(); };
  q('bnD').oninput = redraw;
  let drag = null;
  cv.addEventListener('pointerdown', e => { drag = {px: e.clientX, py: e.clientY, x, y}; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!drag || !img) return; const k = W / cv.getBoundingClientRect().width;
    x = drag.x + (e.clientX - drag.px) * k; y = drag.y + (e.clientY - drag.py) * k; fix(); redraw(); });
  ['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, () => { drag = null; }));

  window.closeBanner = () => { q('bannerSheet').classList.add('hidden'); img = null; };
  q('bannerSheet').addEventListener('click', e => { if (e.target === q('bannerSheet')) closeBanner(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBanner(); });
  q('bnOk').onclick = async () => { if (!img) return; draw();
    const data = cv.toDataURL('image/jpeg', .86), c = color; closeBanner();
    await store({data, color: c}); window.scrollTo(0, 0); toast('Üst şerit güncellendi'); };

  if (ready) renderAll();   // dosya geç yüklendiyse
})();
