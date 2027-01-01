// ─── TETAPAN: tukar nombor WhatsApp DAN di sini (format 60XXXXXXXXX) ───
const WHATSAPP = '60182889932';

{
  const $ = id => document.getElementById(id);
  const wa = teks => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(teks)}`;
  const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const kanvas = c => {
    const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight, x = c.getContext('2d');
    c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
    return [x, w, h];
  };

  // Menu telefon
  const menu = $('menu'), butang = $('buka-menu');
  const tutup = b => { menu.classList.toggle('buka', b); butang.setAttribute('aria-expanded', b); };
  butang.onclick = () => tutup(!menu.classList.contains('buka'));
  menu.onclick = () => tutup(false);
  addEventListener('keydown', e => { if (e.key === 'Escape') tutup(false); });

  // Pautan WhatsApp umum
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

  // Hero: 1,000 titik berkumpul menjadi kepala DAN
  const warna = ['#5c400f', '#704e12', '#875f16', '#9f711a', '#b6831f', '#cc9526', '#dea632', '#edb947', '#fbd06c', '#ffe7a6'];
  const c = $('titik'), titik = [];
  for (let i = 0; i < TITIK.length; i += 3) {
    // kecerahan diregangkan supaya lekuk muka kelihatan
    const v = TITIK[i + 2], lorek = Math.max(0, Math.min(9, Math.round(v * 1.35 - 3.2 - TITIK[i + 1] / 400)));
    titik.push({ x: TITIK[i], y: TITIK[i + 1], v: lorek, sx: Math.random(), sy: Math.random(), t: Math.random() * .9, dx: 0, dy: 0 });
  }
  let x, W, H, kotak, mula = 0, nampak = true, jalan = 0, tx = -999, ty = -999;
  const ukur = () => {
    [x, W, H] = kanvas(c);
    const a = c.getBoundingClientRect(), b = $('sasaran').getBoundingClientRect();
    kotak = [b.left - a.left, b.top - a.top, b.width / 695];
  };
  const lukis = t => {
    const [ox, oy, s] = kotak, sapu = (t / 5200 % 1) * 1700 - 400;
    x.clearRect(0, 0, W, H);
    for (const p of titik) {
      const k = Math.max(0, Math.min(1, (t / 1000 - p.t) / 1.7)), e = 1 - (1 - k) ** 4;
      let px = p.sx * W + (ox + p.x * s - p.sx * W) * e, py = p.sy * H + (oy + p.y * s - p.sy * H) * e;
      const ax = px - tx, ay = py - ty, j = Math.hypot(ax, ay), tolak = j < 70 ? (70 - j) * .5 : 0;
      p.dx += ((tolak ? ax / (j || 1) * tolak : 0) - p.dx) * .14; p.dy += ((tolak ? ay / (j || 1) * tolak : 0) - p.dy) * .14;
      const kilau = k === 1 && !tenang && Math.abs(p.x + p.y * .5 - sapu) < 45 ? 2 : 0;
      x.globalAlpha = .25 + .75 * e;
      x.fillStyle = warna[Math.min(9, p.v + kilau)];
      x.beginPath(); x.arc(px + p.dx, py + p.dy, Math.max(1.1, (4.4 + p.v * .3) * s), 0, 7); x.fill();
    }
  };
  const gelung = t => { jalan = 0; mula ||= t; lukis(t - mula); if (nampak) jalan = requestAnimationFrame(gelung); };
  const segar = () => { ukur(); if (tenang) lukis(1e5); else jalan ||= requestAnimationFrame(gelung); };
  const roHero = new ResizeObserver(segar); roHero.observe(c);
  const ioHero = new IntersectionObserver(([e]) => { nampak = e.isIntersecting; if (nampak && kotak) segar(); }); ioHero.observe(c);
  if (!tenang) {
    c.parentElement.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; });
    for (const n of ['pointerleave', 'pointerup', 'pointercancel']) c.parentElement.addEventListener(n, () => { tx = ty = -999; });
  }

  // Simulasi jejak digital
  const m = $('medan');
  const kira = () => {
    const bulan = +$('bulan').value, kadar = +document.querySelector('[name=kadar]:checked').value, n = bulan * kadar;
    const th = Math.floor(bulan / 12), bl = bulan % 12;
    const tempoh = [th && `${th} tahun`, bl && `${bl} bulan`].filter(Boolean).join(' ');
    $('tempoh').textContent = tempoh; $('bulan').setAttribute('aria-valuetext', tempoh);
    $('jumlah').textContent = n.toLocaleString('en-MY');
    const [g, w, h] = kanvas(m), jum = 3000, lajur = Math.ceil(Math.sqrt(jum * w / h)), baris = Math.ceil(jum / lajur), q = Math.min(w / lajur, h / baris);
    for (let i = 0; i < jum; i++) {
      // isi lajur demi lajur, dari kiri ke kanan
      const a = Math.floor(i / baris), b = i % baris, isi = i < n / 10;
      g.fillStyle = isi ? warna[6 + (i * 7 + a) % 4] : '#3a2f1b';
      g.beginPath(); g.arc((a + .5) * q, (b + .5) * q, q * (isi ? .38 : .2), 0, 7); g.fill();
    }
  };
  $('kira').addEventListener('input', kira); $('kira').onsubmit = e => e.preventDefault();
  const roMedan = new ResizeObserver(kira); roMedan.observe(m);

  // Perancang kempen
  // Harga bagi satu platform, ikut saiz kempen
  const HARGA = { 100: 700, 300: 2000, 500: 3300 }, HARGA_TIKTOK = { 100: 1000, 300: 3000, 500: 5000 };
  const rm = n => `RM${n.toLocaleString('en-MY')}`;
  const platform = [...document.querySelectorAll('[name=platform]')];
  const BANDAR = { kw1: 'zon-kb', kw2: 'zon-lk' }, zon = () => document.querySelector('[name=kawasan]:checked');
  const isiBandar = () => {
    const senarai = BANDAR[zon().id] ? $(BANDAR[zon().id]).textContent.split(', ') : [];
    $('bandar').replaceChildren(new Option('Seluruh zon', ''), ...senarai.map(b => new Option(b, b)));
    document.querySelector('.bandar').hidden = !senarai.length;
  };
  const brief = () => {
    const pilih = platform.filter(p => p.checked).map(p => p.value), saiz = document.querySelector('[name=saiz]:checked').value;
    const baris = pilih.map(p => p === 'TikTok' ? [p, 'video', HARGA_TIKTOK[saiz]] : [p, 'posting', HARGA[saiz]]);
    const jumlah = rm(baris.reduce((a, b) => a + b[2], 0));
    $('ringkas').textContent = pilih.length ? `${jumlah} untuk ${baris.map(([p, u]) => `${saiz} ${u} ${p}`).join(' + ')}` : 'Pilih sekurang-kurangnya satu platform.';
    const teks = ['Salam DAN, saya mahu rancang kempen.', '',
      `Bisnes: ${$('bisnes').value.trim() || '-'}`, `Produk/mesej: ${$('produk').value.trim() || '-'}`,
      `Kawasan: ${$('bandar').value ? `${$('bandar').value}, ` : ''}${zon().value}`, '',
      ...(pilih.length ? [...baris.map(([p, u, h]) => `${p}: ${saiz} ${u}, ${rm(h)}`), `Jumlah: ${jumlah}`] : ['Platform: -'])].join('\n');
    $('teks').textContent = teks; $('hantar').href = wa(teks);
  };
  $('brief').addEventListener('input', e => { if (e.target.name === 'kawasan') isiBandar(); brief(); }); $('brief').onsubmit = e => e.preventDefault();
  document.querySelectorAll('[data-pakej]').forEach(a => a.onclick = () => { 
    $(`sz${a.dataset.pakej}`).checked = true;
    const tt = 'tiktok' in a.dataset;
    // kekalkan pilihan platform sedia ada jika sepadan dengan jenis pakej
    const sepadan = platform.filter(p => p.checked && (p.value === 'TikTok') === tt);
    platform.forEach(p => { p.checked = sepadan.length ? sepadan.includes(p) : p.value === (tt ? 'TikTok' : 'Facebook'); });
    brief();
  });
  document.querySelectorAll('[data-zon]').forEach(a => a.onclick = () => { $(a.dataset.zon).checked = true; isiBandar(); brief(); });
  $('salin').onclick = async () => {
    let ok = true;
    try { await navigator.clipboard.writeText($('teks').textContent); } catch { ok = false; getSelection().selectAllChildren($('teks')); }
    $('salin').textContent = ok ? 'Mesej disalin' : 'Mesej dipilih, sila salin';
    setTimeout(() => { $('salin').textContent = 'Salin mesej'; }, 2500);
  };
  isiBandar(); brief();
}
