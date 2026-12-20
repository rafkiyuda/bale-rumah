/* RUMAH balé: prototipe konsep tim MIST. Semua data contoh, disimpan hanya di memori tab ini.
   Tidak ada fetch, form, analytics, atau penyimpanan ke server. Tidak ada isian PIN atau password. */
(() => {
  "use strict";

  /* ---------- glyph sederhana (digambar sendiri, dipakai seperlunya) ---------- */
  const sv = (d, w = 2.2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const I = {
    back: sv('<path d="M15 5l-7 7 7 7"/>', 2.4),
    close: sv('<path d="M6 6l12 12M18 6L6 18"/>', 2.4),
    chev: sv('<path d="M9 5l7 7-7 7"/>', 2.4).replace("<svg", '<svg class="chev"'),
    right: sv('<path d="M9 5l7 7-7 7"/>', 2.8),
    down: sv('<path d="M6 9l6 6 6-6"/>', 2.4),
    eye: sv('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 1.9),
    eyeOff: sv('<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 4M6.2 6.2C3.6 8 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 4.3-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>', 1.9),
    copy: sv('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>', 1.9),
    pen: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 17.5V20h2.5L17 9.5 14.5 7zM19.7 6.8a1 1 0 0 0 0-1.4l-1.1-1.1a1 1 0 0 0-1.4 0l-1.2 1.2 2.5 2.5z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    calFill: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 2.5a1 1 0 0 1 1 1V5h8V3.5a1 1 0 1 1 2 0V5h.5A2.5 2.5 0 0 1 21 7.5V9H3V7.5A2.5 2.5 0 0 1 5.5 5H6V3.5a1 1 0 0 1 1-1zM3 10.5h18v8A2.5 2.5 0 0 1 18.5 21h-13A2.5 2.5 0 0 1 3 18.5z"/></svg>',
    bell: sv('<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>', 2),
    up: sv('<path d="M12 19V5M6 11l6-6 6 6"/>', 2.6),
    dn: sv('<path d="M12 5v14M6 13l6 6 6-6"/>', 2.6)
  };
  const G = {
    house: sv('<path d="M4 11.5L12 5l8 6.5"/><path d="M6.5 10v8.5h11V10"/><path d="M10.5 18.5v-4h3v4"/>', 2.4),
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 5.8v12.4a1 1 0 0 0 1.5.9l9.6-6.2a1 1 0 0 0 0-1.7L10 4.9a1 1 0 0 0-1.5.9z"/></svg>',
    key: sv('<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.5 2.5"/>', 2.4),
    bolt: sv('<path d="M13 3L5.5 13.5H11L10 21l7.5-10.5H12z"/>', 2.2),
    drop: sv('<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>', 2.2),
    check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 3),
    wifi: sv('<path d="M3.5 9.5a12 12 0 0 1 17 0M6.5 12.8a7.5 7.5 0 0 1 11 0M9.5 16a3 3 0 0 1 5 0"/><circle cx="12" cy="19" r=".6"/>', 2.4)
  };
  const asset = (n, cls = "ai") => `<img class="${cls}" src="assets/kit/${n}.png" alt="">`;
  const gi = (color, inner) => `<span class="gico g-${color}">${G[inner] || inner}</span>`;

  /* ---------- helpers ---------- */
  const rp = n => "Rp" + Math.round(n).toLocaleString("id-ID");
  const rpk = n => "Rp " + Math.round(n).toLocaleString("id-ID") + ",00";
  const rpShort = n => n >= 1e9 ? "Rp" + (n / 1e9).toLocaleString("id-ID", {maximumFractionDigits: 1}) + " M"
    : n >= 1e6 ? "Rp" + (n / 1e6).toLocaleString("id-ID", {maximumFractionDigits: 1}) + " jt" : rp(n);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let uid = 0;
  const nid = p => p + (++uid);

  /* progres berbentuk rumah */
  function house(pct, {size = 84, fill = "#1E5BB4", stroke = "#133A6B", bg = "#E8F0FB"} = {}) {
    const p = clamp(pct, 0, 100), id = nid("h"), y = 92 - (p / 100) * 62;
    return `<svg class="house" viewBox="0 0 100 100" width="${size}" height="${size}" aria-label="Progres ${Math.round(p)} persen">
      <defs><clipPath id="${id}"><path d="M14 46 L50 14 L86 46 V88 a4 4 0 0 1-4 4 H18 a4 4 0 0 1-4-4 Z"/></clipPath></defs>
      <path d="M14 46 L50 14 L86 46 V88 a4 4 0 0 1-4 4 H18 a4 4 0 0 1-4-4 Z" fill="${bg}"/>
      <rect x="0" y="${y}" width="100" height="100" fill="${fill}" clip-path="url(#${id})"/>
      <path d="M14 46 L50 14 L86 46 V88 a4 4 0 0 1-4 4 H18 a4 4 0 0 1-4-4 Z" fill="none" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/>
      <text x="50" y="74" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="700" font-size="17" fill="${p > 45 ? "#fff" : stroke}">${Math.round(p)}%</text>
    </svg>`;
  }

  /* ombak biru (splash, onboarding) */
  const waves = (cls = "waves") => `<svg class="${cls}" viewBox="0 0 900 850" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 270 C70 390 170 425 280 405 C400 383 480 330 620 312 C760 296 840 330 900 372 V850 H0Z" fill="#4E7FC4"/>
      <path d="M900 0 C790 70 700 180 610 290 C500 420 270 555 0 590 V850 H900Z" fill="#0B3E77"/>
      <path d="M900 150 C810 205 730 290 655 375 C585 455 505 515 430 545 L900 600Z" fill="#0A56D6"/>
      <path d="M0 590 C260 560 520 480 700 425 C800 395 860 398 900 412 V850 H0Z" fill="#1C5CB4"/>
    </svg>`;
  /* lengkung samar di latar biru */
  const blueBg = () => `<svg class="bgw" viewBox="0 0 390 420" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path d="M-60 120 C60 40 200 210 450 70 V-10 H-60Z" fill="rgba(255,255,255,.05)"/>
      <path d="M-60 250 C90 150 250 330 450 190" stroke="rgba(255,255,255,.07)" stroke-width="46" fill="none"/>
      <path d="M-60 340 C120 260 260 420 450 300" stroke="rgba(255,255,255,.05)" stroke-width="30" fill="none"/>
    </svg>`;

  /* heksagon ungu di kartu saldo */
  function hexPts(cx, cy, r) {
    return Array.from({length: 6}, (_, i) => {
      const a = Math.PI / 180 * (60 * i - 90);
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
  }
  function hexes(tone = "purple") {
    const id = nid("x");
    const c = {
      purple: [["#B9AEF7", "#8C78EC"], ["#6A4BDF", "#3E1D9E"], ["#7C5CF0", "#4A26B8"]],
      blue: [["#A9C8FF", "#6E9CF5"], ["#2D6AD8", "#0B3E86"], ["#4F86F0", "#1A4FB8"]],
      teal: [["#A6F0E2", "#5ED7C0"], ["#12A98E", "#07705E"], ["#2BC7A8", "#0C8C74"]]
    }[tone];
    const grad = (i, [a, b]) => `<linearGradient id="${id}${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
    const poly = (i, cx, cy, r, op = 1) => `<polygon points="${hexPts(cx, cy, r)}" fill="url(#${id}${i})" stroke="url(#${id}${i})" stroke-width="16" stroke-linejoin="round" opacity="${op}"/>`;
    return `<svg class="hexes" viewBox="0 0 180 150" aria-hidden="true"><defs>${c.map((x, i) => grad(i, x)).join("")}</defs>
      ${poly(0, 128, 62, 50, .9)}${poly(1, 64, 118, 46)}${poly(2, 140, 128, 40)}</svg>`;
  }
  const swirl = () => `<svg class="swirl" viewBox="0 0 340 186" preserveAspectRatio="none" aria-hidden="true">
      ${[70, 84, 98, 112, 126].map(r => `<circle cx="-6" cy="196" r="${r}" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>`).join("")}
      ${[44, 56, 68, 80].map(r => `<circle cx="352" cy="-8" r="${r}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".55"/>`).join("")}
    </svg>`;
  const ptsHex = () => {
    const id = nid("p");
    return `<svg class="hx" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC266"/><stop offset="1" stop-color="#F0861A"/></linearGradient></defs>
      <polygon points="${hexPts(12, 12, 9)}" fill="url(#${id})" stroke="url(#${id})" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="${hexPts(12, 12, 5.2)}" fill="#fff" opacity=".35"/></svg>`;
  };
  /* pola rumah samar di panel Arus Kas */
  const housePattern = () => `<svg class="pat" viewBox="0 0 210 260" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
      ${[[60, 20], [140, 20], [100, 90], [180, 90], [60, 160], [140, 160], [100, 230]].map(([x, y]) =>
        `<polygon points="${hexPts(x, y + 30, 40)}" fill="none" stroke="#DCE8F6" stroke-width="5"/><path d="M${x - 16} ${y + 36} L${x} ${y + 22} L${x + 16} ${y + 36} V${y + 50} H${x - 16}Z" fill="none" stroke="#DCE8F6" stroke-width="4" stroke-linejoin="round"/>`).join("")}
    </svg>`;

  /* ---------- profil demo (semua fiktif) ---------- */
  const STAGES = {
    R: {name: "Rintis", who: "Pelajar SMA, SMK, MA", tag: "Belajar nabung jadi seru sejak putih abu-abu.", next: "Naik ke Upgrade saat lulus sekolah.", color: "teal"},
    U: {name: "Upgrade", who: "Lulusan 18 sampai 22 tahun", tag: "Naik level: dari penyewa jadi calon pemilik.", next: "Naik ke Menabung saat gaji rutin masuk dan usia 20.", color: "blue"},
    M: {name: "Menabung", who: "First jobber 20 sampai 25 tahun", tag: "Tiap gajian, DP rumah nambah sendiri.", next: "Naik ke Akad saat syarat KPR terpenuhi dan Dana Siap Akad mencapai target.", color: "purple"},
    A: {name: "Akad", who: "Usia 25 sampai 30, siap KPR", tag: "Nggak perlu nunggu mapan, cukup tahu kapan siap.", next: "Naik ke Huni saat akad dan serah terima kunci.", color: "pink"},
    H: {name: "Huni", who: "Debitur KPR", tag: "Kunci di tangan, urusan rumah beres di sini.", next: "Bonus: saat anak masuk usia sekolah, siklus mulai lagi dari Rintis.", color: "amber"}
  };
  const ORDER = ["R", "U", "M", "A", "H"];
  const PERSONAS = {
    R: {first: "Raka", full: "RAKA PRATAMA PUTRA", ini: "RP", desc: "16 tahun, kelas 11 SMK", acct: "0000-2026-0001-1", balance: 186500, lr: 9, points: 140, feature: "misi26", income: 600000},
    U: {first: "Alya", full: "ALYA SALSABILA RAHMA", ini: "AS", desc: "20 tahun, mahasiswa, menyewa", acct: "0000-2026-0002-2", balance: 1240000, lr: 24, points: 620, feature: "sewa", income: 1500000},
    M: {first: "Nadia", full: "NADIA PUTRI LESTARI", ini: "NP", desc: "24 tahun, karyawan baru", acct: "0000-2026-0003-3", balance: 4250000, lr: 47, points: 1380, feature: "siapkpr", income: 5800000},
    A: {first: "Bima", full: "BIMA ADITYA NUGRAHA", ini: "BA", desc: "27 tahun, siap ajukan KPR", acct: "0000-2026-0004-4", balance: 6730000, lr: 78, points: 2410, feature: "ceksiap", income: 8200000},
    H: {first: "Dimas", full: "DIMAS ARYA WIBOWO", ini: "DA", desc: "31 tahun, baru terima kunci", acct: "0000-2026-0005-5", balance: 3115000, lr: 100, points: 3050, feature: "rumahsaya", income: 9500000}
  };
  const stageIcon = k => `<span class="gico g-${STAGES[k].color}">${k}</span>`;

  /* ---------- state (memori tab saja) ---------- */
  const S = {
    route: "splash", hist: [], persona: "M", pick: "M", onb: 0, hide: true, card: 0,
    balance: 0, points: 0, lr: 0,
    stamps: 11, stampDay: 14, stampToday: false,
    dana: 7420000, danaTarget: 12000000, kunci: 7,
    auto: {gajian: true, dana: true, tagihan: false},
    episodes: 3, sewa: 1100000, gaji: 5800000,
    cek: [true, true, true, true, "half", false],
    tagihan: {listrik: true, air: true, ipl: false, internet: false},
    bantalan: 1350000, rs90: 2,
    ak: {mode: "tahun", filter: "semua", sisih: false},
    tx: []
  };
  function loadPersona(k) {
    const p = PERSONAS[k];
    S.persona = k; S.balance = p.balance; S.points = p.points; S.lr = p.lr; S.hide = true; S.card = 0;
    S.gaji = k === "A" ? 8200000 : 5800000;
    S.ak = {mode: "tahun", filter: "semua", sisih: false};
    S.tx = baseTx(k);
  }
  function baseTx(k) {
    const common = [
      {t: "QRIS · Kopi Teman Pagi", d: "Hari ini, 07.42", a: -18000, p: 18},
      {t: "Top-up e-wallet", d: "Kemarin, 19.10", a: -100000, p: 10}
    ];
    const by = {
      R: [{t: "Nabung Misi 26 Hari", d: "Kemarin, 15.05", a: -2000, p: 5}, {t: "QRIS · Kantin sekolah", d: "Kemarin, 10.12", a: -12000, p: 12}, {t: "Uang saku masuk", d: "Senin, 06.30", a: 150000, p: 0}],
      U: [{t: "Bayar sewa hunian", d: "1 Des, 09.00", a: -1100000, p: 110}, {t: "QRIS · Fotokopi kampus", d: "Kemarin, 13.20", a: -7500, p: 8}, {t: "Kiriman masuk", d: "28 Nov, 08.00", a: 1500000, p: 0}],
      M: [{t: "Gaji masuk", d: "25 Nov, 07.00", a: 5800000, p: 0}, {t: "Autodebet ke Dana Siap Akad", d: "26 Nov, 07.01", a: -600000, p: 60}, {t: "Tagihan listrik", d: "26 Nov, 20.15", a: -215000, p: 22}],
      A: [{t: "Gaji masuk", d: "25 Nov, 07.00", a: 8200000, p: 0}, {t: "Autodebet ke Dana Siap Akad", d: "26 Nov, 07.01", a: -1000000, p: 100}, {t: "Tagihan internet", d: "26 Nov, 21.00", a: -330000, p: 33}],
      H: [{t: "Cicilan KPR", d: "10 Des, 06.00", a: -1120000, p: 0}, {t: "Iuran lingkungan", d: "10 Des, 06.01", a: -75000, p: 8}, {t: "QRIS · Warung komplek", d: "Kemarin, 18.40", a: -42000, p: 42}]
    };
    return [...common, ...by[k]];
  }
  loadPersona("M");

  /* ---------- router ---------- */
  const app = document.getElementById("app");
  const sheetRoot = document.getElementById("sheet-root");
  const toastEl = document.getElementById("toast");
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 2300);
  }
  function go(r, {replace = false, back = false} = {}) {
    if (!back && !replace && S.route !== r) S.hist.push(S.route);
    S.route = r; closeSheet(); render(back);
  }
  function goBack() { S.route = S.hist.pop() || "home"; render(true); }
  function render(back = false, keepScroll = false) {
    const prev = app.querySelector(".scroll"), y = prev ? prev.scrollTop : 0;
    const fn = SCREENS[S.route] || SCREENS.home;
    app.innerHTML = `<section class="screen${back ? " back" : ""}${keepScroll ? " still" : ""}" data-route="${S.route}">${fn()}</section>`;
    const sc = app.querySelector(".scroll"); if (sc) sc.scrollTop = keepScroll ? y : 0;
    if (keepScroll) app.querySelector(".screen").style.animation = "none";
    if (S.route === "splash") setTimeout(() => S.route === "splash" && go("onb", {replace: true}), 2300);
    const cards = app.querySelector(".cards");
    if (cards) {
      cards.scrollLeft = S.card * cards.clientWidth;
      cards.addEventListener("scroll", () => {
        const i = Math.round(cards.scrollLeft / (cards.firstElementChild.offsetWidth + 12));
        if (i !== S.card) { S.card = i; app.querySelectorAll(".cdots span").forEach((d, j) => d.classList.toggle("on", j === i)); }
      }, {passive: true});
    }
  }

  /* ---------- bagian bersama ---------- */
  const topbar = (title, right = "") => `<header class="topbar"><button class="ib" data-back aria-label="Kembali">${I.back}</button><h2>${title}</h2>${right ? `<span class="right">${right}</span>` : ""}</header>`;
  const nav = active => `<nav class="nav" aria-label="Menu utama"><div class="bar5">
      <button data-go="home" class="${active === "home" ? "on" : ""}"><img class="nimg" src="assets/kit/n-home.png" alt=""><span>Beranda</span></button>
      <button data-go="aruskas" class="${active === "aruskas" ? "on" : ""}"><img class="nimg" src="assets/kit/n-chart.png" alt=""><span>Arus Kas</span></button>
      <span></span>
      <button data-go="profil" class="${active === "profil" ? "on" : ""}"><img class="nimg" src="assets/kit/n-user.png" alt=""><span>Profil</span></button>
      <button data-act="keluar"><img class="nimg" src="assets/kit/n-logout.png" alt=""><span>Keluar</span></button>
    </div><button class="scan" data-go="qris" aria-label="Bayar QRIS"><img src="assets/kit/n-qris.png" alt=""></button></nav>`;
  const stageChip = k => `<span class="chip st-${k}">Tahap ${k} · ${STAGES[k].name}</span>`;
  const lead = (eyebrow, title, text = "", chip = "") => `<div class="lead">${chip}<div class="eyebrow">${eyebrow}</div><h1>${title}</h1>${text ? `<p>${text}</p>` : ""}</div>`;
  const sec = (t, right = "") => `<div class="sec"><h3>${t}</h3>${right}</div>`;

  /* ---------- onboarding ---------- */
  const ONB = [
    {e: "Harian dulu", h: "Satu aplikasi buat semua urusan harian.", p: "Transfer, QRIS, pembayaran, dan pembelian di balé. Semuanya tetap seperti biasa."},
    {e: "Harian Jadi Rumah", h: "Transaksi yang sama, ujungnya rumah pertama.", p: "Tiap bayar QRIS dan tagihan menambah Poin Rumah. Poinnya bisa ditukar jadi tabungan untuk DP."},
    {e: "Fitur baru · RUMAH balé", h: "Dari rekening pertama, sampai rumah pertama.", p: "Lima tahap R, U, M, A, H yang ikut naik bersama hidupmu, dari jajan di kantin sampai serah terima kunci."}
  ];
  const onbArt = i => {
    if (i === 2) return `<img class="hero" src="assets/img/rumah-hero.webp" alt="">`;
    if (i === 0) {
      const ring = [["m-transfer", 0], ["m-pembayaran", 60], ["m-pembelian", 120], ["m-poin", 180], ["m-cardless", 240], ["m-lifestyle", 300]];
      return `<div style="position:relative;width:250px;height:250px">
        <div style="position:absolute;inset:36px;border-radius:50%;background:#EAF1FB"></div>
        <div style="position:absolute;inset:66px;border-radius:50%;background:#fff;box-shadow:0 10px 30px -14px rgba(19,58,107,.4);display:grid;place-items:center"><img src="assets/kit/logo-bale.png" alt="" style="width:84px"></div>
        ${ring.map(([n, a]) => { const r = a * Math.PI / 180; return `<img src="assets/kit/${n}.png" alt="" style="position:absolute;width:54px;height:54px;border-radius:50%;left:${98 + 98 * Math.cos(r)}px;top:${98 + 98 * Math.sin(r)}px;box-shadow:0 6px 14px -8px rgba(19,58,107,.5)">`; }).join("")}
      </div>`;
    }
    return `<div style="position:relative;width:260px;height:250px">
        <div style="position:absolute;left:20px;top:30px;width:200px;height:200px;border-radius:50%;background:#EAF1FB"></div>
        <img src="assets/kit/n-qris.png" alt="" style="position:absolute;left:6px;top:120px;width:78px;height:78px;border-radius:50%;box-shadow:0 10px 20px -10px rgba(11,62,134,.6)">
        <img src="assets/kit/m-pembayaran.png" alt="" style="position:absolute;left:36px;top:40px;width:56px;height:56px;border-radius:50%">
        <svg viewBox="0 0 120 60" style="position:absolute;left:70px;top:96px;width:80px" aria-hidden="true"><path d="M4 40 C40 10 80 10 112 30" fill="none" stroke="#1E5BB4" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/></svg>
        <div style="position:absolute;right:6px;top:52px">${house(62, {size: 150})}</div>
        <span class="chip st-M" style="position:absolute;right:30px;top:20px;font-size:12px">+30 Poin Rumah</span>
      </div>`;
  };

  /* ---------- kartu di beranda ---------- */
  function homeCards(k) {
    const p = PERSONAS[k];
    const second = {
      R: ["Tabungan Misi 26 Hari", `${S.stamps} dari 26 stempel`, `Hari ke-${S.stampDay} dari 30. Nabung Rp1.000 sehari dapat satu stempel.`, S.stamps / 26 * 100, "misi26", "teal"],
      U: ["Poin Rumah", `${S.points.toLocaleString("id-ID")} poin`, "Dari bayar sewa dan QRIS. Bekal ke tahap Menabung.", S.points / 2000 * 100, "poin", "blue"],
      M: ["Dana Siap Akad", rp(S.dana), `Target ${rpShort(S.danaTarget)} untuk DP dan biaya akad.`, S.dana / S.danaTarget * 100, "siapkpr", "blue"],
      A: ["Dana Siap Akad", rp(S.dana), "Cukup untuk DP dan biaya akad. Cek kesiapan KPR-mu.", 100, "ceksiap", "blue"],
      H: ["Bantalan Cicilan", rp(S.bantalan), "Target tiga kali cicilan. Bisa ditarik kapan saja.", S.bantalan / 3360000 * 100, "rumahsaya", "teal"]
    }[k];
    return `<div class="cards">
      <div class="bcard">${swirl()}${hexes("purple")}
        <span class="lbl">Saldo Rekening Utama</span>
        <button class="atur" data-act="demo" data-t="Atur kartu">${I.pen} Atur</button>
        <div class="amt"><span>Rp</span><span class="${S.hide ? "mask" : ""}">${S.hide ? "**********" : Math.round(S.balance).toLocaleString("id-ID")}</span>
          <button class="eye" data-act="hide" aria-label="${S.hide ? "Tampilkan saldo" : "Sembunyikan saldo"}">${S.hide ? I.eyeOff : I.eye}</button></div>
        <div class="no">${p.acct}<button data-act="copy" aria-label="Salin nomor rekening contoh" style="display:grid">${I.copy}</button></div>
      </div>
      <button class="bcard" data-go="${second[4]}">${swirl()}${hexes(second[5])}
        <span class="lbl">${second[0]} <span class="chip st-${k}" style="margin-left:4px;vertical-align:2px">RUMAH</span></span>
        <div class="amt small">${second[1]}</div>
        <div class="mini-bar"><i style="width:${clamp(second[3], 3, 100)}%"></i></div>
        <span class="sub">${second[2]}</span>
      </button>
      <button class="bcard" data-go="journey">${swirl()}
        <span class="lbl">Langkah Rumah</span>
        <div style="position:absolute;right:18px;bottom:16px">${house(S.lr, {size: 110})}</div>
        <div class="amt small">${Math.round(S.lr)}% menuju rumah</div>
        <span class="sub">${stageChip(k)}<br><span style="display:block;margin-top:6px">${STAGES[k].tag}</span></span>
      </button>
    </div>
    <div class="cdots">${[0, 1, 2].map(i => `<span class="${i === S.card ? "on" : ""}"></span>`).join("")}</div>`;
  }

  function autoList(k) {
    const rows = {
      R: [[gi("teal", "26"), "Nabung Misi 26 Hari", "Rp2.000 tiap hari", true, "misi26"]],
      U: [[gi("red", "house"), "Bayar sewa hunian", rp(S.sewa) + " · tiap tanggal 1", true, "sewa"]],
      M: [[asset("m-transfer"), "Gajian Mampir", "Gaji dari bank lain · tanggal 25", S.auto.gajian, "siapkpr"],
          [gi("purple", "key"), "Setoran Dana Siap Akad", rp(600000) + " · tanggal 26", S.auto.dana, "siapkpr"],
          [asset("m-pembayaran"), "Tagihan listrik", "Sekitar Rp215.000 · tanggal 20", S.auto.tagihan, "siapkpr"]],
      A: [[gi("purple", "key"), "Setoran Dana Siap Akad", rp(1000000) + " · tanggal 26", true, "ceksiap"]],
      H: [[gi("amber", "house"), "Cicilan KPR", rp(1120000) + " · tanggal 10", true, "rumahsaya"],
          [asset("m-pembayaran"), "Tagihan rumah", `${Object.values(S.tagihan).filter(Boolean).length} dari 4 otomatis`, true, "rumahsaya"]]
    }[k];
    return rows.map(([ic, t, s, on, r]) => `<button class="auto-row" data-go="${r}">${ic}<span><b>${t}</b><small>${s}</small></span><span class="${on ? "on" : "off"}">${on ? "Aktif" : "Mati"}</span></button>`).join("");
  }

  /* ---------- arus kas: angka contoh ---------- */
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const MONTHS_FULL = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  function akYear(k) {
    const I0 = PERSONAS[k].income;
    const inF = [1, 1, 1.18, 1, 1, 1, 1, 1.04, 1, 1, 1, 1];
    const outF = [.86, .79, .97, .81, .88, .9, .83, .9, .84, .8, .87, .64];
    return MONTHS.map((m, i) => ({m, in: Math.round(I0 * inF[i] / 1000) * 1000, out: Math.round(I0 * outF[i] / 1000) * 1000}));
  }
  function akCats(k, out, f = 1) {
    const fixed = {
      R: [["Nabung Misi 26 Hari", 28000, true]],
      U: [["Sewa hunian", S.sewa, true]],
      M: [["Dana Siap Akad", 600000, true]],
      A: [["Dana Siap Akad", 1000000, true]],
      H: [["Cicilan KPR", 1120000, true], ["Tagihan rumah", 811000, true]]
    }[k].map(([n, v, r]) => [n, Math.round(v * f / 1000) * 1000, r]);
    const rest = Math.max(0, out - fixed.reduce((a, x) => a + x[1], 0));
    const other = {
      R: [["Jajan dan QRIS kantin", .55], ["Pulsa dan kuota", .25], ["Transportasi", .2]],
      U: [["Makan dan QRIS", .6], ["Kampus dan buku", .22], ["Lainnya", .18]],
      M: [["Makan dan QRIS", .46], ["Tagihan bulanan", .22], ["Transportasi", .18], ["Lainnya", .14]],
      A: [["Makan dan QRIS", .42], ["Cicilan lain", .2], ["Tagihan bulanan", .2], ["Lainnya", .18]],
      H: [["Makan dan QRIS", .5], ["Transportasi", .25], ["Lainnya", .25]]
    }[k].map(([n, f]) => [n, Math.round(rest * f / 1000) * 1000, false]);
    return [...fixed, ...other];
  }
  const akSrc = k => ({R: [["Uang saku", 1]], U: [["Kiriman keluarga", .8], ["Honor asisten lab", .2]], M: [["Gaji", 1]], A: [["Gaji", .93], ["Bonus proyek", .07]], H: [["Gaji", .9], ["Usaha sampingan", .1]]}[k]);
  const CAT_COLORS = ["#EE1C25", "#1E5BB4", "#8DB6FA", "#F59A12", "#2BC7A8", "#B271FF"];

  function lineChart(data) {
    const W = 340, H = 230, L = 30, R = 10, T = 14, B = 44;
    const max = Math.max(...data.flatMap(d => [d.in, d.out]));
    const step = max > 4e6 ? 2e6 : max > 2e6 ? 1e6 : max > 8e5 ? 5e5 : 2e5;
    const top = Math.ceil(max / step) * step, ticks = Math.round(top / step);
    const x = i => L + i * (W - L - R) / 11, y = v => T + (H - T - B) * (1 - v / top);
    const line = key => data.map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(d[key]).toFixed(1)}`).join(" ");
    const lab = v => v >= 1e6 ? (v / 1e6).toLocaleString("id-ID") + "jt" : (v / 1e3) + "rb";
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" aria-label="Grafik pendapatan dan pengeluaran 2026">
      ${data.map((d, i) => `<line x1="${x(i)}" y1="${T}" x2="${x(i)}" y2="${H - B}" stroke="#E3E8EF" stroke-width="1"/>`).join("")}
      ${Array.from({length: ticks + 1}, (_, j) => `<text x="${L - 8}" y="${y(j * step) + 4}" text-anchor="end" font-size="10" font-weight="600" fill="#4F5D73">${j ? lab(j * step) : 0}</text>`).join("")}
      <line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" stroke="#E3E8EF"/>
      <path d="${line("in")}" fill="none" stroke="#2E9E57" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="${line("out")}" fill="none" stroke="#D9433C" stroke-width="2.4" stroke-linejoin="round"/>
      ${data.map((d, i) => `<circle cx="${x(i)}" cy="${y(d.in)}" r="2.6" fill="#2E9E57"/><circle cx="${x(i)}" cy="${y(d.out)}" r="2.6" fill="#D9433C"/>`).join("")}
      ${data.map((d, i) => `<text x="${x(i)}" y="${H - B + 16}" text-anchor="middle" font-size="8.5" font-weight="600" fill="#4F5D73">${d.m}</text>`).join("")}
      <text x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle" font-size="10" font-weight="600" fill="#4F5D73">2026</text>
    </svg>`;
  }
  function donut(parts) {
    const tot = parts.reduce((a, p) => a + p[1], 0) || 1, r = 70, c = 2 * Math.PI * r;
    let off = 0;
    return `<svg class="donut" viewBox="0 0 190 190" aria-hidden="true"><circle cx="95" cy="95" r="${r}" fill="none" stroke="#E3EDF8" stroke-width="22"/>
      ${parts.map((p, i) => { const len = p[1] / tot * c; const s = `<circle cx="95" cy="95" r="${r}" fill="none" stroke="${p[2]}" stroke-width="22" stroke-dasharray="${Math.max(0, len - 2)} ${c}" stroke-dashoffset="${-off}" transform="rotate(-90 95 95)"/>`; off += len; return s; }).join("")}
    </svg>`;
  }

  /* ---------- layar ---------- */
  const SCREENS = {
    splash: () => `<div class="screen splash">
        <img class="logo" src="assets/kit/logo-bale.png" alt="balé by BTN">
        ${waves().replace('class="waves"', 'class="waves" style="height:46%"')}
        <div class="foot"><b>Prototipe konsep RUMAH balé</b><small>Dibuat tim peserta MIST, bukan aplikasi resmi BTN.<br>Semua nama dan angka adalah contoh.</small></div>
      </div>`,

    onb: () => {
      const o = ONB[S.onb];
      return `<div class="screen onb">
        <div class="onb-top"><img src="assets/kit/logo-bale.png" alt="balé by BTN"><button data-go="landing">Lewati</button></div>
        <div class="onb-art">${onbArt(S.onb)}</div>
        <div class="onb-copy"><div class="eyebrow">${o.e}</div><h1>${o.h}</h1><p>${o.p}</p></div>
        <div class="dots">${ONB.map((_, i) => `<span class="${i === S.onb ? "on" : ""}"></span>`).join("")}</div>
        ${waves()}
        <div class="onb-foot">${S.onb < 2
          ? `<button class="btn btn-white" data-act="onb-next">Lanjut</button>`
          : `<button class="btn btn-white" data-go="landing">Mulai</button>`}</div>
      </div>`;
    },

    landing: () => `<div class="screen landing">${blueBg()}
        <div class="inner">
          <img class="logo" src="assets/kit/logo-bale-putih.png" alt="balé by BTN">
          <button class="btn btn-white masuk" data-act="login-sheet">Masuk</button>
          <div class="demo-tag">Mode demo · tanpa PIN, password, atau data pribadi</div>
          <div class="land-menu">
            <button data-act="login-sheet"><img class="ai" src="assets/kit/n-qris.png" alt="">QRIS</button>
            <button data-act="login-sheet">${asset("m-cardless")}Cardless</button>
            <button data-act="login-sheet">${asset("m-pembelian")}Beli</button>
            <button data-act="login-sheet">${asset("m-transfer")}Transfer</button>
            <button data-act="login-sheet">${asset("m-semua")}Menu</button>
          </div>
          <button class="bn bn-rumah land-banner" data-act="login-sheet"><span class="bn-copy"><span class="tag">FITUR BARU</span><b>RUMAH balé</b><p>Transaksi harianmu, ujungnya rumah pertama.</p></span><img class="hero" src="assets/img/rumah-hero.webp" alt=""></button>
          <div class="land-sheet"><i></i><b>Jelajahi fitur RUMAH balé</b><small>Pilih profil demo R, U, M, A, atau H setelah menekan Masuk</small></div>
        </div>
      </div>`,

    home: () => {
      const k = S.persona, p = PERSONAS[k], st = STAGES[k];
      return `<div class="scroll">
        <div class="hhead">${blueBg()}
          <div class="top"><img src="assets/kit/logo-bale-putih.png" alt="balé by BTN"><button class="bell" data-act="notif" aria-label="Notifikasi">${I.bell}<i></i></button></div>
          <div class="greet">Selamat ${greet()}, <b>${p.full}</b></div>
          <button class="pts-pill" data-go="poin">${ptsHex()} ${S.points.toLocaleString("id-ID")} <small>Poin</small> ${I.chev}</button>
          ${homeCards(k)}
        </div>
        <div class="hsheet">
          <div class="wcard">
            <div class="wc-head"><img src="assets/kit/n-home.png" alt=""><b>Transaksi BulananKu</b><button class="lihat" data-go="${p.feature}">Lihat Semua <span class="cbtn">${I.right}</span></button></div>
            <div style="margin-top:6px">${autoList(k)}</div>
            <div class="empty" style="margin-top:4px"><button data-act="demo" data-t="Tambah Transaksi Otomatis">Tambah Transaksi Otomatis</button></div>
          </div>
          <div class="wcard"><div class="menu">
            <button data-act="demo" data-t="Transfer">${asset("m-transfer")}Transfer</button>
            <button data-go="tagihan">${asset("m-pembayaran")}Pembayaran</button>
            <button data-act="demo" data-t="Pembelian">${asset("m-pembelian")}Pembelian</button>
            <button data-go="poin">${asset("m-poin")}Bale Poin</button>
            <button data-act="demo" data-t="Cardless">${asset("m-cardless")}Cardless</button>
            <button data-act="demo" data-t="Lifestyle">${asset("m-lifestyle")}Lifestyle</button>
            <button data-go="journey"><span class="new">BARU</span>${gi("red", "house")}RUMAH</button>
            <button data-act="semua">${asset("m-semua")}Semua Menu</button>
          </div></div>
          <button class="bn bn-rumah" data-go="journey"><span class="bn-copy"><span class="tag">FITUR BARU</span><b>RUMAH balé</b><p>Transaksi harianmu, ujungnya rumah pertama.</p></span><img class="hero" src="assets/img/rumah-hero.webp" alt=""></button>
          <button class="bn" data-act="demo" data-t="balé pinjam"><span class="bn-copy"><img src="assets/kit/logo-pinjam-putih.png" alt="balé pinjam"><p>Solusi finansial untuk wujudkan rencana besarmu</p></span><span class="cw">${I.right}</span></button>

          <div class="stitle"><h3>Langkah Rumah</h3><button data-go="journey">Lihat tahap <span class="cbtn">${I.right}</span></button></div>
          <button class="wcard" data-go="journey">
            <div class="lr">${house(S.lr)}<div>${stageChip(k)}<h4>${st.tag}</h4><p>${st.next}</p></div></div>
            <div class="lr-stages">${ORDER.map(x => `<span class="${x === k ? "now" : ORDER.indexOf(x) < ORDER.indexOf(k) ? "done" : ""}">${x}</span>`).join("")}</div>
          </button>
          ${FEATURE_CARD[k]()}
          <div class="stitle"><h3>Harian Jadi Rumah</h3><button data-go="poin">${S.points.toLocaleString("id-ID")} poin <span class="cbtn">${I.right}</span></button></div>
          <div class="wcard" style="padding-top:6px;padding-bottom:6px">${missionsFor(k)}</div>
          <p class="small-print" style="padding:16px 6px 10px">Prototipe konsep tim MIST. Nama, saldo, dan nomor rekening adalah contoh. Program dan angka berstatus usulan tim.</p>
        </div>
      </div>${nav("home")}`;
    },

    aruskas: () => {
      const k = S.persona, p = PERSONAS[k], a = S.ak, yr = akYear(k);
      const tabs = [["tahun", "Tahunan"], ["bulan", "Bulanan"], ["tanggal", "Tanggal"]];
      let body;
      if (a.mode === "tahun") {
        const tin = yr.reduce((s, d) => s + d.in, 0), tout = yr.reduce((s, d) => s + d.out, 0);
        const toRumah = akCats(k, yr[11].out).filter(c => c[2]).reduce((s, c) => s + c[1], 0);
        body = `<p class="updated">Terakhir diperbarui 20 Desember 2026 | data contoh</p>
          <div style="padding:0 14px">${lineChart(yr)}</div>
          <div class="totals"><div><b>${rpk(tin)}</b><span class="tpill in">${I.dn.replace("<svg", '<svg width="15" height="15"')} Pendapatan</span></div>
            <div><b>${rpk(tout)}</b><span class="tpill out">${I.up.replace("<svg", '<svg width="15" height="15"')} Pengeluaran</span></div></div>
          <div class="pad" style="margin-top:22px"><div class="card rumah-tip">${gi("red", "house")}<div><b>Ke rumah tahun ini: ${rpShort(toRumah * 12)}</b><p>Bagian dari pengeluaranmu yang mengalir ke ${k === "H" ? "cicilan dan tagihan rumah" : k === "U" ? "sewa hunian" : k === "R" ? "tabungan Misi 26 Hari" : "Dana Siap Akad"}. Fitur ini usulan RUMAH balé.</p></div></div></div>
          <div class="pad"><p style="font-size:14px;font-weight:600;color:#A9B9D4;margin:20px 0 14px">Arus Kas</p>
          ${yr.slice().reverse().slice(0, 3).map((d, i) => `<div class="mcard"><div class="h">${I.calFill} ${MONTHS_FULL[11 - i]} - 2026</div>
            <div class="v"><span><i class="arr in">↓</i>${rpk(d.in)}</span><span><i class="arr out">↑</i>${rpk(d.out)}</span></div></div>`).join("")}
          <button class="btn btn-line" style="margin-top:16px" data-go="riwayat">Lihat riwayat transaksi</button></div>`;
      } else {
        const d = yr[11], f = a.mode === "tanggal" ? .24 : 1;
        const vin = Math.round(d.in * f / 1000) * 1000, vout = Math.round(d.out * f / 1000) * 1000;
        const cats = akCats(k, vout, f), src = akSrc(k).map(([n, x], i) => [n, Math.round(vin * x / 1000) * 1000, ["#2E9E57", "#7CC48A", "#BFE8C9"][i]]);
        const parts = a.filter === "pendapatan" ? src : a.filter === "pengeluaran" ? cats.map((c, i) => [c[0], c[1], CAT_COLORS[i], c[2]]) : [["Pendapatan", vin, "#2E9E57"], ["Pengeluaran", vout, "#D9433C"]];
        const tot = parts.reduce((s, x) => s + x[1], 0) || 1;
        const range = a.mode === "tanggal" ? "14 Desember 2026 - 20 Desember 2026" : "Desember 2026";
        const sisih = Math.round(vout * .05 / 50000) * 50000 || 50000;
        body = `<div class="ak-panel" style="padding-top:0"><p class="lbl2" style="margin-top:0">${a.mode === "tanggal" ? "Pilih Tanggal" : "Pilih Bulan"}</p>
            <button class="datef" data-act="demo" data-t="Pilih ${a.mode === "tanggal" ? "tanggal" : "bulan"}">${range}${I.cal}</button></div>
          <div class="seg2">${[["semua", "Semua"], ["pendapatan", "Pendapatan"], ["pengeluaran", "Pengeluaran"]].map(([v, t]) => `<button class="${a.filter === v ? "on" : ""}" data-act="akf" data-v="${v}">${t}</button>`).join("")}</div>
          <div class="pad" style="margin-top:22px"><div class="selisih">
            <small>${a.filter === "semua" ? "Selisih Arus Kas :" : a.filter === "pendapatan" ? "Total Pendapatan :" : "Total Pengeluaran :"}</small>
            <div class="val">${rpk(a.filter === "semua" ? vin - vout : tot)}</div>
            ${donut(parts)}
            <div class="legend">${parts.map(x => `<div><i style="background:${x[2]}"></i>${x[0]}${x[3] ? ' <span class="chip st-A" style="padding:2px 7px">RUMAH</span>' : ""}<b>${rp(x[1])}</b><em>${Math.round(x[1] / tot * 100)}%</em></div>`).join("")}</div>
            <p class="from">Dari ${range}</p>
          </div>
          <div class="card rumah-tip" style="margin-top:14px">${gi("purple", "key")}<div><b>Sisa bulan ini bisa mampir ke rumah</b>
            <p>Pengeluaran makan turun dari November. Sisihkan ${rp(sisih)} ke ${k === "H" ? "Bantalan Cicilan" : k === "R" ? "Misi 26 Hari" : "Dana Siap Akad"}? Fitur usulan RUMAH balé.</p>
            ${a.sisih ? `<button class="btn btn-line btn-sm" style="margin-top:10px" disabled>Sudah disisihkan</button>` : `<button class="btn btn-primary btn-sm" data-act="sisih" data-v="${sisih}">Sisihkan ${rp(sisih)}</button>`}</div></div>
          </div>`;
      }
      return `<div class="ptitle"><h2>Arus Kas</h2><i></i></div>
      <div class="scroll">
        <div class="ak-panel">${housePattern()}
          <p class="lbl">Pilih Rekening :</p>
          <button class="acct" data-act="demo" data-t="Pilih rekening"><span class="av">${p.ini}</span><span style="min-width:0"><b>${p.full}</b><small>Tabungan contoh - ${p.acct.replace(/-/g, " ")}</small></span>${I.down}</button>
          <div class="seg">${tabs.map(([v, t]) => `<button class="${a.mode === v ? "on" : ""}" data-act="akm" data-v="${v}">${t}</button>`).join("")}</div>
        </div>
        ${body}
        <div class="spacer"></div>
      </div>${nav("aruskas")}`;
    },

    journey: () => {
      const k = S.persona, ki = ORDER.indexOf(k);
      const progs = {
        R: "Sekolah Juara · Misi 26 Hari · Misi Bareng · Kelas 30 Detik",
        U: "Dari Sewa ke Rumah · Kampus Pass · Bayar sewa · Poin Rumah",
        M: "Setahun Siap KPR · Dana Siap Akad · Kunci Akad · Gajian Mampir",
        A: "Kamu Bisa · Gaji Segini Bisa Rumah Apa? · Cek Siap KPR · Voucher Akad",
        H: "Rumah Saya · Sekalian di sini · Bantalan Cicilan"
      };
      return `${topbar("RUMAH balé")}
      <div class="scroll">
        <div class="lead" style="display:flex;gap:10px;align-items:center;padding-right:8px">
          <div style="flex:1"><div class="eyebrow">Langkah Rumah</div><h1>${Math.round(S.lr)}% menuju rumah pertama</h1>
          <p>Riwayat transaksi harianmu ikut dibawa sampai pengajuan KPR.</p>
          <div class="bar" style="margin-top:12px"><i style="width:${S.lr}%"></i></div></div>
          <img src="assets/img/rumah-hero.webp" alt="" style="width:120px;height:auto;flex:none">
        </div>
        ${sec("Lima tahap", `<span>Ketuk untuk melihat</span>`)}
        <div class="journey">${ORDER.map((x, i) => `<div class="jstep${x === k ? " now" : ""}${i > ki ? " locked" : ""}">
            ${stageIcon(x)}
            <button class="jc" data-go="${PERSONAS[x].feature}" data-switch="${x}">
              <b>${STAGES[x].name}</b> ${i < ki ? '<span class="chip st-R" style="margin-left:4px">Selesai</span>' : x === k ? '<span class="chip st-U" style="margin-left:4px">Sekarang</span>' : ""}
              <small>${STAGES[x].who}. ${STAGES[x].tag}</small>
              <em>${progs[x]}</em>
            </button></div>`).join("")}</div>
        <p class="small-print">Tahap selanjutnya ditampilkan sebagai pratinjau.</p>
      </div>`;
    },

    /* ----- R: Misi 26 Hari ----- */
    misi26: () => {
      const gifts = [1, 13, 26], left = 30 - S.stampDay;
      return `${topbar("Misi 26 Hari")}
      <div class="scroll">
        ${lead("Sekolah Juara", `${S.stamps} dari 26 stempel`, "Nabung mulai Rp1.000 sehari dapat satu stempel. Kamu punya 30 hari, jadi boleh bolong 4 hari.", stageChip("R"))}
        <div class="pad" style="margin-top:16px"><div class="card">
          <div class="kv"><span>Hari ke</span><b>${S.stampDay} dari 30</b></div>
          <div class="kv"><span>Sisa waktu</span><b>${left} hari</b></div>
          <div class="stamps">${Array.from({length: 26}, (_, i) => {
            const n = i + 1, got = n <= S.stamps, g = gifts.includes(n), today = n === S.stamps + 1 && !S.stampToday;
            return `<span class="stamp${got ? " got" : ""}${g ? " gift" : ""}${today ? " today" : ""}">${g && !got ? "Hadiah" : n}</span>`;
          }).join("")}</div>
          <div style="margin-top:16px">${S.stampToday ? `<button class="btn btn-line" disabled style="opacity:.7">Stempel hari ini sudah dapat</button>`
              : `<button class="btn btn-primary" data-act="stamp">Nabung Rp2.000 hari ini</button>`}</div>
        </div></div>
        ${sec("Hadiah stempel 1, 13, 26")}
        <div class="pad"><div class="card" style="padding-top:4px;padding-bottom:4px">
          ${[["Kuota internet 5 GB", "Stempel ke-1", "Diambil", "teal"], ["Voucher makan dan minum", "Stempel ke-13", S.stamps >= 13 ? "Siap" : "2 lagi", "pink"], ["Saldo tabungan, diskon konser, bioskop, atau top-up game", "Stempel ke-26", "Utama", "purple"]]
            .map(([t, s, r, c], i) => `<div class="mission">${gi(c, ["1", "13", "26"][i])}<span><b>${t}</b><small>${s}</small></span><span class="pts">${r}</span></div>`).join("")}
        </div></div>
        ${sec("Misi Bareng")}
        <div class="pad"><div class="card">
          <b style="font-size:13.5px;color:var(--navy)">Ajak 2 teman sekelas</b>
          <p style="font-size:12px;color:var(--ink-soft);line-height:1.5;margin-top:4px">Kalau kalian bertiga tembus 13 stempel, semua dapat bonus kuota.</p>
          <div style="display:flex;gap:8px;margin-top:12px;align-items:center"><span class="chip st-R">Raka 11</span><span class="chip st-U">Tia 9</span><button class="pill" data-act="demo" data-t="Undang teman">+ Undang</button></div>
        </div></div>
        ${sec("Kelas Rumah 30 Detik", `<button data-act="demo" data-t="Kuis">Kuis</button>`)}
        <div class="pad"><div class="card" style="padding-top:4px;padding-bottom:4px">
          ${["Kenapa nabung di bank, bukan celengan?", "QRIS di kantin: aman nggak?", "Rumah pertama itu harganya berapa?"].map((t, i) =>
            `<button class="ep" data-act="demo" data-t="Video 30 detik">${gi(["teal", "blue", "pink"][i], "play")}<span><small>Video 30 detik</small><b>${t}</b></span>${I.chev}</button>`).join("")}
        </div></div>
        <div class="pad" style="margin-top:14px"><div class="card card-blue" style="padding:14px 16px">
          <b style="font-size:13.5px">Izin orang tua sekali saja</b>
          <p style="font-size:12px;line-height:1.5;margin-top:4px;opacity:.9">Orang tua menyetujui pembukaan rekening sekali. Setelah itu tabunganmu tetap privat.</p>
        </div></div>
        <div class="spacer"></div>
      </div>`;
    },

    /* ----- U: Dari Sewa ke Rumah ----- */
    sewa: () => {
      const c = simCicilan(), max = Math.max(S.sewa, c.cicilan);
      return `${topbar("Dari Sewa ke Rumah")}
      <div class="scroll">
        ${lead("Seri edukasi", "Sewa segini, cicilan rumah segitu.", "Geser angka sewa bulananmu. Kami bandingkan dengan cicilan rumah subsidi dengan asumsi demo.", stageChip("U"))}
        <div class="pad" style="margin-top:16px"><div class="card">
          <div class="kv"><span>Sewa per bulan</span><b>${rp(S.sewa)}</b></div>
          <input class="range" type="range" min="500000" max="3000000" step="50000" value="${S.sewa}" data-input="sewa" aria-label="Sewa per bulan">
          <div class="range-labels"><span>Rp500 rb</span><span>Rp3 jt</span></div>
          <div class="cmp">
            <div><b>${rpShort(S.sewa)}</b><i style="height:${(S.sewa / max) * 100}%;background:#C9D6E6"></i><small>Sewa<br>uangnya habis</small></div>
            <div><b>${rpShort(c.cicilan)}</b><i style="height:${(c.cicilan / max) * 100}%;background:var(--blue)"></i><small>Cicilan<br>jadi milik sendiri</small></div>
          </div>
          <p style="font-size:12px;color:var(--ink-soft);margin-top:14px;line-height:1.55">${S.sewa >= c.cicilan
            ? `Sewamu sudah <b>${rpShort(S.sewa - c.cicilan)} lebih besar</b> dari cicilan contoh. Yang perlu disiapkan tinggal DP dan biaya akad.`
            : `Cicilan contoh lebih besar ${rpShort(c.cicilan - S.sewa)} dari sewamu. Selisihnya bisa disiapkan pelan-pelan di tahap Menabung.`}</p>
          <p style="font-size:11px;color:var(--muted);margin-top:8px">Asumsi demo: rumah ${rpShort(c.harga)}, DP 1%, bunga tetap 5%, tenor 20 tahun.</p>
        </div></div>
        ${sec("Episode", `<span>${S.episodes} dari 6 selesai</span>`)}
        <div class="pad"><div class="card" style="padding-top:4px;padding-bottom:4px">
          ${["Biaya hunian itu apa saja", "Sewa atau beli: hitung jujur", "DP itu sebenarnya berapa", "Cicilan dan tenor", "Syarat KPR subsidi", "Simulasi: sewamu jadi cicilan"].map((t, i) => {
            const done = i < S.episodes;
            return `<button class="ep" data-act="ep" data-i="${i}">${done ? gi("teal", "check") : gi("blue", "play")}<span><small>Episode ${i + 1} · 45 detik</small><b>${t}</b></span>${I.chev}</button>`;
          }).join("")}
        </div></div>
        ${sec("Kampus Pass", `<span class="chip st-R">Aktif bulan ini</span>`)}
        <div class="pad"><div class="card card-blue">
          <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">Kampus Pass</b><span class="chip" style="background:#fff;color:var(--blue)">Kuartal 1</span></div>
          <p style="font-size:12px;opacity:.9;margin-top:6px;line-height:1.5">Benefit mitra bergilir tiap kuartal, hanya untuk yang aktif bertransaksi bulan ini. Contoh: diskon kopi dekat kampus, potongan langganan musik.</p>
          <div class="kv" style="margin-top:8px"><span style="color:rgba(255,255,255,.75)">Transaksi bulan ini</span><b>6 dari 6</b></div>
        </div></div>
        <div class="pad" style="margin-top:12px"><div class="card" style="padding-top:2px;padding-bottom:2px">
          <button class="row-btn" data-act="demo" data-t="Bayar sewa hunian">${gi("red", "house")}<span><b>Bayar sewa hunian</b><small>Ke pemilik atau lewat platform sewa. Dapat Poin Rumah.</small></span>${I.chev}</button>
          <button class="row-btn" data-go="poin">${asset("m-poin")}<span><b>Poin Rumah</b><small>${S.points.toLocaleString("id-ID")} poin, jembatanmu ke tahap Menabung</small></span>${I.chev}</button>
        </div></div>
        <div class="spacer"></div>
      </div>`;
    },

    /* ----- M: Setahun Siap KPR ----- */
    siapkpr: () => {
      const pct = (S.dana / S.danaTarget) * 100;
      return `${topbar("Setahun Siap KPR")}
      <div class="scroll">
        <div class="pad" style="margin-top:16px"><div class="card card-blue" style="padding:16px 18px">
          <div style="display:flex;align-items:center;gap:10px"><span class="gico g-purple" style="width:40px;height:40px;box-shadow:0 0 0 3px rgba(255,255,255,.9)">${G.key}</span>
            <div><small style="font-size:12px;opacity:.9">Dana Siap Akad</small><div class="big-num" style="font-size:24px">${rp(S.dana)}</div></div></div>
          <div class="bar" style="margin-top:14px"><i style="width:${clamp(pct, 0, 100)}%"></i></div>
          <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-top:8px;opacity:.95"><span>${Math.round(pct)}% dari ${rpShort(S.danaTarget)}</span><span>Perkiraan siap: Jul 2027</span></div>
        </div></div>
        <div class="pills" style="margin-top:12px"><button class="pill" data-go="gajisegini">Gaji Segini ${I.right}</button><button class="pill" data-go="poin">Tukar Poin ${I.right}</button><button class="pill" data-go="aruskas">Arus Kas ${I.right}</button></div>
        ${sec("Kunci Akad", `<span class="chip st-M">${S.kunci} dari 12 setoran</span>`)}
        <div class="pad"><div class="card">
          <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:5px">${Array.from({length: 12}, (_, i) => `<span style="aspect-ratio:1;border-radius:50%;display:grid;place-items:center;font-size:10px;font-weight:600;${i < S.kunci ? "background:linear-gradient(150deg,#B271FF,#7A3CF0);color:#fff" : "border:1.5px dashed #CFDBEA;color:var(--muted)"}">${i + 1}</span>`).join("")}</div>
          <p style="font-size:12.5px;margin-top:12px;line-height:1.55;color:#2B3245">Setelah 12 setoran bulanan, kamu memegang <b style="color:var(--blue)">bebas biaya provisi, administrasi, dan appraisal</b> saat akad KPR.</p>
          <p style="font-size:11px;color:var(--muted);margin-top:6px;line-height:1.45">Bulan bolong hanya menunda hitungan. Hak hangus kalau 3 bulan berturut-turut tanpa setoran. Usulan tim, perlu dikalibrasi.</p>
        </div></div>
        ${sec("Atur sekali, jalan sendiri")}
        <div class="pad"><div class="card" style="padding-top:2px;padding-bottom:2px">
          ${[["gajian", "Gajian Mampir", "Gaji dari bank lain mampir ke sini tiap tanggal 25", asset("m-transfer")],
             ["dana", "Setoran ke Dana Siap Akad", rp(600000) + " sehari setelah gajian", gi("purple", "key")],
             ["tagihan", "Tagihan bulanan", "Listrik, air, dan pulsa dari sini, dapat Poin Rumah", asset("m-pembayaran")]]
            .map(([key, t, s, ic]) => `<div class="row-btn">${ic}<span><b>${t}</b><small>${s}</small></span>
              <button class="toggle${S.auto[key] ? " on" : ""}" data-act="auto" data-k="${key}" aria-label="${t}" aria-pressed="${S.auto[key]}"></button></div>`).join("")}
        </div></div>
        <div class="spacer"></div>
      </div>`;
    },

    /* ----- A: Gaji Segini (hitungan lokal) ----- */
    gajisegini: () => {
      const r = gajiCalc(S.gaji);
      return `${topbar("Gaji Segini Bisa Rumah Apa?")}
      <div class="scroll"><div class="pad" style="padding-top:16px">
        <div class="ai-row"><span class="gico g-blue">AI</span><div class="ai-bubble">Halo ${PERSONAS[S.persona].first}! Berapa gaji bersihmu per bulan? Geser saja, angkanya cuma dihitung di layar ini.</div></div>
        <div class="card" style="margin:14px 0">
          <div class="kv"><span>Gaji bersih per bulan</span><b>${rp(S.gaji)}</b></div>
          <input class="range" type="range" min="3000000" max="15000000" step="100000" value="${S.gaji}" data-input="gaji" aria-label="Gaji bersih per bulan">
          <div class="range-labels"><span>Rp3 jt</span><span>Rp15 jt</span></div>
        </div>
        <div class="ai-row"><div class="ai-bubble me">Gajiku ${rpShort(S.gaji)}, bisa rumah apa?</div></div>
        <div class="ai-row" style="margin-top:10px"><span class="gico g-blue">AI</span><div class="ai-bubble">
          Dengan cicilan paling banyak sepertiga gaji (<b>${rp(r.cicilan)}</b>), kisaran rumahmu sekitar <b>${rpShort(r.lo)} sampai ${rpShort(r.hi)}</b>.<br><br>
          ${r.subsidi ? "Masuk kisaran rumah subsidi. Cek dulu syarat usia dan penghasilannya di Cek Siap KPR." : "Kisaran ini di atas rumah subsidi, jadi pilihanmu KPR non-subsidi."}<br><br>
          Untuk DP dan biaya akad, siapkan sekitar <b>${rpShort(r.dana)}</b>. Kalau disisihkan ${rpShort(r.dana / 12)} per bulan, setahun selesai.
        </div></div>
        <div style="display:flex;gap:10px;margin-top:16px"><button class="btn btn-line" data-go="ceksiap">Cek Siap KPR</button><button class="btn btn-primary" data-act="settarget">Jadikan target</button></div>
        <p class="small-print" style="padding:14px 0 0">Hitungan kasar untuk demo: bunga 5%, tenor 20 tahun, kisaran harga plus minus 10%. Bukan penawaran KPR.</p>
        <div class="spacer"></div>
      </div></div>`;
    },

    ceksiap: () => {
      const items = [
        ["Usia dan status", "27 tahun, memenuhi syarat"],
        ["Penghasilan rutin", "Gaji masuk 14 bulan berturut-turut"],
        ["Riwayat transaksi harian", "Rata-rata 11 transaksi per bulan"],
        ["Dana Siap Akad", "Cukup untuk DP dan biaya akad"],
        ["Cicilan lain", "Masih ada cicilan HP, selesai Maret"],
        ["Dana darurat setelah akad", "Belum ada sisa minimal satu kali cicilan"]
      ];
      const ok = S.cek.filter(x => x === true).length;
      const status = ok === 6 ? ["Siap", "#2E9E57"] : ok >= 4 ? ["Hampir siap", "#F59A12"] : ["Belum siap", "#D9433C"];
      return `${topbar("Cek Siap KPR")}
      <div class="scroll">
        ${lead("Kampanye Kamu Bisa", "Nggak perlu nunggu mapan, cukup tahu kapan siap.", "", stageChip("A"))}
        <div class="pad" style="margin-top:14px"><div class="card" style="display:flex;align-items:center;gap:14px">
          <div style="width:74px;height:74px;border-radius:50%;background:conic-gradient(${status[1]} ${ok / 6 * 360}deg,#E2EAF4 0);display:grid;place-items:center;flex:none">
            <span style="width:56px;height:56px;border-radius:50%;background:#fff;display:grid;place-items:center;font-weight:600;color:var(--navy)">${ok}/6</span></div>
          <div><small style="color:var(--muted);font-size:12px">Status kamu</small><div style="font-size:20px;font-weight:600;color:var(--navy)">${status[0]}</div>
          <small style="font-size:12px;color:var(--ink-soft)">${ok === 6 ? "Kamu bisa ajukan KPR sekarang." : `${6 - ok} hal lagi, perkiraan siap 3 bulan.`}</small></div>
        </div></div>
        ${sec("Enam hal yang dicek")}
        <div class="pad"><div class="card" style="padding-top:4px;padding-bottom:4px">
          ${items.map(([t, s], i) => { const v = S.cek[i];
            return `<div class="check"><span class="ck ${v === true ? "ok" : v === "half" ? "half" : "no"}">${v === true ? "✓" : v === "half" ? "!" : i + 1}</span><span><b>${t}</b><small>${s}</small></span></div>`; }).join("")}
        </div></div>
        <div class="pad" style="margin-top:12px"><div class="card card-blue" style="display:flex;gap:12px;align-items:center">
          ${asset("m-poin")}<div><b style="font-size:13.5px">Voucher Akad</b><div style="font-size:12px;opacity:.9;line-height:1.45;margin-top:2px">Hadiah dari tahap sebelumnya. Dipakai saat akad untuk potongan biaya.</div></div>
        </div></div>
        <div class="pad" style="margin-top:14px;display:flex;gap:10px">
          <button class="btn btn-line" data-go="gajisegini">Gaji Segini</button>
          <button class="btn btn-primary" data-act="ajukan">Ajukan KPR</button>
        </div>
        <p class="small-print">Batas tiap hal adalah usulan tim. Riwayat transaksi harian dipakai sebagai bahan pertimbangan, bukan jaminan persetujuan.</p>
      </div>`;
    },

    /* ----- H: Rumah Saya ----- */
    rumahsaya: () => {
      const tg = [["listrik", "Listrik", 312000, gi("amber", "bolt")], ["air", "Air", 94000, gi("blue", "drop")], ["ipl", "Iuran lingkungan", 75000, gi("teal", "house")], ["internet", "Internet rumah", 330000, gi("purple", "wifi")]];
      const on = Object.values(S.tagihan).filter(Boolean).length;
      return `${topbar("Rumah Saya")}
      <div class="scroll">
        <div class="pad" style="margin-top:16px"><div class="card card-blue" style="padding:16px 18px">
          <small style="font-size:11.5px;opacity:.9">Perumahan contoh · Blok C2 No. 7</small>
          <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:8px">
            <div><small style="font-size:12px;opacity:.9">Cicilan berikutnya</small><div class="big-num" style="font-size:24px">${rp(1120000)}</div><small style="font-size:11.5px;opacity:.9">10 Januari 2027 · autodebet</small></div>
            <div style="text-align:right"><small style="font-size:12px;opacity:.9">Tenor</small><div style="font-weight:600">5 / 240</div></div>
          </div>
        </div></div>
        <div class="pills" style="margin-top:12px"><button class="pill" data-act="demo" data-t="Layanan rumah">Layanan rumah ${I.right}</button><button class="pill" data-act="siklus">Tabungan anak ${I.right}</button></div>
        ${sec("Rumah Saya 90 Hari", `<span class="chip st-H">Bulan ${S.rs90} dari 3</span>`)}
        <div class="pad"><div class="card">
          <div class="bar"><i style="width:${S.rs90 / 3 * 100}%;background:var(--amber)"></i></div>
          <p style="font-size:12px;color:var(--ink-soft);margin-top:10px;line-height:1.5">Bayar dua tagihan rumah dari sini tiga bulan berturut-turut, dapat hadiah sekali di bulan ketiga.</p>
        </div></div>
        ${sec("Sekalian di sini", `<span>${on} dari 4 otomatis</span>`)}
        <div class="pad"><div class="card" style="padding-top:2px;padding-bottom:2px">
          ${tg.map(([k, t, a, ic]) => `<div class="row-btn">${ic}<span><b>${t}</b><small>${rp(a)} · ${S.tagihan[k] ? "otomatis tiap bulan" : "belum diatur"}</small></span>
            <button class="toggle${S.tagihan[k] ? " on" : ""}" data-act="tg" data-k="${k}" aria-label="${t}" aria-pressed="${S.tagihan[k]}"></button></div>`).join("")}
        </div></div>
        ${sec("Bantalan Cicilan")}
        <div class="pad"><div class="card" style="display:flex;gap:14px;align-items:center">
          ${house(S.bantalan / 1120000 / 3 * 100, {size: 70, fill: "#F59A12"})}
          <div><div style="font-weight:600;font-size:17px;color:var(--navy)">${rp(S.bantalan)}</div>
          <small style="font-size:12px;color:var(--ink-soft);line-height:1.45;display:block">Tabungan biasa dari sisa Dana Siap Akad. Bisa ditarik kapan saja. Target tiga kali cicilan.</small></div>
        </div></div>
        <div class="spacer"></div>
      </div>`;
    },

    /* ----- Poin Rumah ----- */
    poin: () => {
      const val = S.points * 1.2, k = S.persona;
      return `${topbar("Poin Rumah")}
      <div class="scroll" style="background:#fff">
        <div style="padding:16px 18px 0;display:flex;align-items:center;gap:10px"><span class="gico g-navy" style="width:40px;height:40px;font-size:14px">${PERSONAS[k].ini}</span><b style="font-size:20px;color:var(--blue);font-weight:600">Hi, ${PERSONAS[k].first.toUpperCase()}</b></div>
        <div class="pad" style="margin-top:14px"><div class="card card-blue" style="display:flex;gap:14px;align-items:center;padding:16px">
          ${asset("m-poin")}
          <div style="flex:1"><small style="font-size:13px">Poin Rumah</small><div class="big-num" style="font-size:24px">${S.points.toLocaleString("id-ID")} Poin</div>
          <div class="bar" style="margin-top:8px"><i style="width:${clamp(S.points / 3000 * 100, 3, 100)}%"></i></div></div>
        </div>
        <p style="font-size:12px;color:var(--ink-soft);margin-top:8px">Setara ${rp(val)} kalau ditukar ke Dana Siap Akad (nilai tukar usulan 1,2x).</p></div>
        <div class="pills" style="margin-top:14px"><button class="pill on" data-act="tukar">Tukar ke Dana Siap Akad ${I.right}</button><button class="pill" data-go="journey">Langkah Rumah ${I.right}</button></div>
        ${sec("Cara dapat poin")}
        <div class="pad"><div class="card" style="padding-top:2px;padding-bottom:2px">
          ${[["Bayar QRIS", "1 poin tiap Rp1.000", `<img class="ai" src="assets/kit/n-qris.png" alt="">`], ["Tagihan bulanan", "1 poin tiap Rp10.000", asset("m-pembayaran")], ["Gajian Mampir", "50 poin tiap gajian", asset("m-transfer")], ["Setoran Dana Siap Akad", "1 poin tiap Rp10.000", gi("purple", "key")], ["Misi mingguan", "20 sampai 100 poin", gi("pink", "check")]]
            .map(([t, s, ic]) => `<div class="mission">${ic}<span><b>${t}</b><small>${s}</small></span></div>`).join("")}
        </div></div>
        <p class="small-print">Aturan poin dan nilai tukar adalah usulan tim MIST dan perlu dikalibrasi dengan data BTN.</p>
      </div>`;
    },

    /* ----- simulasi QRIS ----- */
    qris: () => {
      const cells = "111011111100101001101011101000110100111101011100001110110101011011100100011110111".split("");
      return `<div class="screen scanner">
        ${topbar("Bayar QRIS")}
        <div class="viewfinder">
          <div class="fake-qr">${cells.map(c => `<i class="${c === "0" ? "o" : ""}"></i>`).join("")}</div>
          <span class="vf-corner a"></span><span class="vf-corner b"></span><span class="vf-corner c"></span><span class="vf-corner d"></span><span class="vf-line"></span>
        </div>
        <p>Ini simulasi. Kamera tidak dipakai. Ketuk tombol di bawah untuk pura-pura memindai kode di warung contoh.</p>
        <div style="margin-top:auto;padding:20px"><button class="btn btn-white" data-act="scan">Pindai kode contoh</button></div>
      </div>`;
    },

    success: () => {
      const last = S.lastPay;
      return `<div class="screen success">
        <div class="burst">${G.check}</div>
        <h1>Pembayaran berhasil</h1>
        <div class="amt">${rp(last.amount)} ke ${esc(last.merchant)}</div>
        <div class="gain">
          <div class="row"><span>Poin Rumah</span><b>+${last.pts} poin</b></div>
          <div class="row"><span>Langkah Rumah</span><b>${Math.round(S.lr)}%${last.lrUp ? " ▲" : ""}</b></div>
          <div class="row"><span>Misi hari ini</span><b>${last.mission}</b></div>
        </div>
        <p style="font-size:12.5px;opacity:.85;margin:18px 30px 0;line-height:1.5">Transaksi harian yang sama, tapi ujungnya rumah pertama.</p>
        <div style="margin-top:auto;padding:20px;width:100%;display:flex;gap:10px">
          <button class="btn" style="background:rgba(255,255,255,.14);color:#fff" data-go="poin">Lihat poin</button>
          <button class="btn btn-white" style="border-radius:12px" data-act="home">Selesai</button>
        </div>
      </div>`;
    },

    tagihan: () => `${topbar("Pembayaran")}
      <div class="scroll">
        <div class="pad" style="margin-top:16px"><button class="card" data-go="riwayat" style="display:flex;align-items:center;gap:12px">
          <span style="flex:1"><b style="font-size:15px;color:var(--blue-2);font-weight:500">Lihat Riwayat Pembayaran</b><small style="display:block;font-size:12.5px;color:var(--blue-2);margin-top:2px">Cek status pembayaran kamu di sini</small></span>${asset("m-pembayaran")}</button></div>
        ${sec("Tagihan rumah tangga")}
        <div class="pad"><div class="menu" style="row-gap:18px">
          ${[["Listrik", gi("amber", "bolt")], ["Air", gi("blue", "drop")], ["Pulsa dan kuota", asset("m-lifestyle")], ["Internet dan TV", gi("purple", "wifi")], ["Iuran lingkungan", gi("teal", "house")]]
            .map(([t, ic]) => `<button data-act="demo" data-t="Bayar ${t}">${ic}${t}</button>`).join("")}
        </div></div>
        <div class="pad" style="margin-top:22px"><div class="card card-blue"><b style="font-size:13.5px">Tiap tagihan dapat Poin Rumah</b><p style="font-size:12px;opacity:.9;margin-top:4px;line-height:1.5">Atur sekali sebagai otomatis, lalu lupakan. Poinnya jalan terus. Usulan RUMAH balé.</p></div></div>
        <div class="spacer"></div>
      </div>`,

    riwayat: () => `${topbar("Riwayat Transaksi")}
      <div class="scroll"><div class="pad" style="margin-top:16px"><div class="card" style="padding-top:2px;padding-bottom:2px">
        ${S.tx.map(t => `<div class="tx"><i class="arr ${t.a > 0 ? "in" : "out"}">${t.a > 0 ? "↓" : "↑"}</i><span style="min-width:0"><b>${esc(t.t)}</b><small>${t.d}</small></span>
          <span class="r"><b class="${t.a > 0 ? "pos" : "neg"}">${t.a > 0 ? "+" : "-"}${rp(Math.abs(t.a))}</b>${t.p ? `<small>+${t.p} poin</small>` : ""}</span></div>`).join("")}
      </div><p class="small-print" style="padding:14px 4px">Semua transaksi adalah contoh.</p></div></div>`,

    profil: () => {
      const k = S.persona, p = PERSONAS[k];
      return `<div class="ptitle"><h2>Profil</h2><i></i></div>
      <div class="scroll">
        <div class="ak-panel">${housePattern()}
          <div class="acct" style="margin-top:0"><span class="av">${p.ini}</span><span style="min-width:0"><b>${p.full}</b><small>${p.desc}</small></span></div>
          <div style="margin-top:12px">${stageChip(k)}</div>
        </div>
        <div class="pad" style="margin-top:16px"><div class="card" style="padding-top:2px;padding-bottom:2px">
          <button class="row-btn" data-act="logout"><span><b>Ganti profil demo</b><small>Lihat tahap R, U, M, A, atau H</small></span>${I.chev}</button>
          <button class="row-btn" data-go="journey"><span><b>Langkah Rumah</b><small>${Math.round(S.lr)}% menuju rumah pertama</small></span>${I.chev}</button>
          <button class="row-btn" data-go="riwayat"><span><b>Riwayat transaksi</b><small>Semua transaksi contoh</small></span>${I.chev}</button>
          <button class="row-btn" data-act="restart"><span><b>Ulang dari awal</b><small>Splash dan onboarding</small></span>${I.chev}</button>
          <button class="row-btn" data-act="about"><span><b>Tentang prototipe ini</b><small>Tim MIST · konsep program</small></span>${I.chev}</button>
        </div></div>
        <p class="small-print">Konsep program RUMAH untuk balé by BTN, dibuat tim peserta 23rd MIST IMCC FEB UI. Bukan aplikasi resmi BTN. Nama dan nomor rekening fiktif.</p>
      </div>${nav("profil")}`;
    }
  };

  /* kartu program per tahap di beranda */
  const FEATURE_CARD = {
    R: () => featureCard("misi26", "R", "Misi 26 Hari", `${S.stamps} dari 26 stempel · hari ke-${S.stampDay}`, (S.stamps / 26) * 100, S.stampToday ? "Stempel hari ini sudah dapat" : "Nabung Rp2.000 untuk stempel hari ini"),
    U: () => featureCard("sewa", "U", "Dari Sewa ke Rumah", `Episode ${S.episodes} dari 6 selesai`, S.episodes / 6 * 100, "Lanjut: DP itu sebenarnya berapa"),
    M: () => featureCard("siapkpr", "M", "Setahun Siap KPR", `${rp(S.dana)} dari ${rpShort(S.danaTarget)}`, S.dana / S.danaTarget * 100, `Kunci Akad ${S.kunci} dari 12 setoran`),
    A: () => featureCard("ceksiap", "A", "Cek Siap KPR", `${S.cek.filter(x => x === true).length} dari 6 hal siap`, S.cek.filter(x => x === true).length / 6 * 100, "Status: hampir siap"),
    H: () => featureCard("rumahsaya", "H", "Rumah Saya", "Cicilan berikutnya 10 Jan · Rp1.120.000", S.rs90 / 3 * 100, `Rumah Saya 90 Hari: bulan ${S.rs90} dari 3`)
  };
  function featureCard(route, k, title, line, pct, sub) {
    return `<div class="stitle"><h3>Program tahapmu</h3></div>
      <button class="wcard" data-go="${route}">
        <div style="display:flex;align-items:center;gap:12px">${stageIcon(k)}<span style="flex:1;min-width:0"><b style="display:block;font-size:14px;font-weight:600;color:var(--navy)">${title}</b><small style="font-size:12px;color:var(--ink-soft)">${line}</small></span>${I.chev}</div>
        <div class="bar" style="margin-top:12px"><i style="width:${clamp(pct, 0, 100)}%"></i></div>
        <small style="display:block;margin-top:8px;color:var(--muted);font-size:11.5px">${sub}</small>
      </button>`;
  }

  function missionsFor(k) {
    const Q = `<img class="ai" src="assets/kit/n-qris.png" alt="">`;
    const m = {
      R: [["Jajan pakai QRIS di kantin", "1 dari 1 hari ini", "+5", true, Q], ["Nabung Rp1.000 untuk stempel", "Misi 26 Hari", "+5", S.stampToday, gi("teal", "26")], ["Tonton Kelas 30 Detik", "Episode baru", "+10", false, gi("pink", "play")]],
      U: [["Bayar sewa lewat aplikasi", "Sudah 1 Des", "+110", true, gi("red", "house")], ["Top-up e-wallet", "Kampus Pass butuh 6 transaksi", "+10", true, asset("m-lifestyle")], ["Tonton episode 4", "Dari Sewa ke Rumah", "+20", false, gi("blue", "play")]],
      M: [["Bayar QRIS 3 kali minggu ini", "2 dari 3", "+30", false, Q], ["Setoran Dana Siap Akad", "Otomatis 26 Des", "+60", true, gi("purple", "key")], ["Bayar tagihan listrik", "Jatuh tempo 20 Des", "+22", false, asset("m-pembayaran")]],
      A: [["Lengkapi Cek Siap KPR", "5 dari 6", "+100", false, gi("pink", "check")], ["Bayar QRIS 3 kali minggu ini", "3 dari 3", "+30", true, Q], ["Ikut kelas Rumah Bareng Komunitas", "Sabtu, 10.00", "+50", false, gi("blue", "play")]],
      H: [["Bayar dua tagihan rumah", "Rumah Saya 90 Hari", "+40", true, asset("m-pembayaran")], ["Belanja di warung komplek pakai QRIS", "2 dari 4 minggu ini", "+20", false, Q], ["Isi Bantalan Cicilan", "Target 3x cicilan", "+30", false, gi("amber", "house")]]
    }[k];
    return m.map(([t, s, p, d, ic]) => `<div class="mission${d ? " done" : ""}">${ic}<span><b>${t}</b><small>${s}</small></span><span class="pts">${d ? "Selesai" : p}</span></div>`).join("");
  }

  function greet() {
    const h = new Date().getHours();
    return h < 11 ? "Pagi" : h < 15 ? "Siang" : h < 18 ? "Sore" : "Malam";
  }

  /* ---------- hitungan sederhana (asumsi demo) ---------- */
  function annuity(principal, ratePa = 0.05, years = 20) { const r = ratePa / 12, n = years * 12; return principal * r / (1 - Math.pow(1 + r, -n)); }
  function pvFromPayment(pmt, ratePa = 0.05, years = 20) { const r = ratePa / 12, n = years * 12; return pmt * (1 - Math.pow(1 + r, -n)) / r; }
  function simCicilan() { const harga = 175000000; return {harga, cicilan: annuity(harga * 0.99)}; }
  function gajiCalc(g) {
    const cicilan = g / 3, plafon = pvFromPayment(cicilan), subsidi = plafon <= 185000000;
    const harga = subsidi ? plafon / 0.99 : plafon / 0.9;
    const dana = subsidi ? harga * 0.05 : harga * 0.14;
    return {cicilan, lo: harga * 0.9, hi: harga * 1.1, subsidi, dana};
  }

  /* ---------- sheet ---------- */
  function sheet(html) {
    sheetRoot.innerHTML = `<div class="sheet-bg" data-act="close-sheet"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  }
  function closeSheet() { sheetRoot.innerHTML = ""; }
  const okBtn = (t = "Oke") => `<button class="btn btn-primary" style="margin-top:16px" data-act="close-sheet">${t}</button>`;
  function loginSheet() {
    sheet(`<h3>Masuk ke mode demo</h3><p>Pilih satu profil contoh. Tiap profil ada di tahap RUMAH yang berbeda.</p>
      <div style="margin-top:14px">${ORDER.map(k => `<button class="persona${S.pick === k ? " on" : ""}" data-act="pick" data-k="${k}">
        ${stageIcon(k)}<span><b>${PERSONAS[k].first} · ${STAGES[k].name}</b><small>${PERSONAS[k].desc}</small></span><span class="radio"></span></button>`).join("")}</div>
      <p class="safe">Mode demo tidak meminta PIN, password, atau data pribadi, dan tidak terhubung ke rekening mana pun.</p>
      <button class="btn btn-primary" data-act="login">Masuk sebagai demo</button>`);
  }

  /* ---------- aksi ---------- */
  const ACTS = {
    "onb-next": () => { S.onb = Math.min(2, S.onb + 1); render(); },
    "login-sheet": () => loginSheet(),
    pick: el => { S.pick = el.dataset.k; loginSheet(); },
    login: () => { loadPersona(S.pick); S.hist = []; go("home", {replace: true}); toast(`Masuk sebagai ${PERSONAS[S.pick].first} (demo)`); },
    logout: () => { S.hist = []; S.pick = S.persona; go("landing", {replace: true}); loginSheet(); },
    keluar: () => sheet(`<h3>Keluar dari mode demo?</h3><p>Kamu kembali ke layar depan dan bisa memilih profil demo lain.</p>
      <div style="display:flex;gap:10px;margin-top:16px"><button class="btn btn-line" data-act="close-sheet">Batal</button><button class="btn btn-primary" data-act="do-keluar">Keluar</button></div>`),
    "do-keluar": () => { S.hist = []; S.pick = S.persona; go("landing", {replace: true}); },
    restart: () => { S.hist = []; S.onb = 0; go("splash", {replace: true}); },
    home: () => { S.hist = []; go("home", {replace: true}); },
    hide: () => { S.hide = !S.hide; render(false, true); },
    copy: () => toast("Nomor rekening contoh, bukan rekening sungguhan"),
    akm: el => { S.ak.mode = el.dataset.v; render(false, true); },
    akf: el => { S.ak.filter = el.dataset.v; render(false, true); },
    sisih: el => {
      const v = +el.dataset.v; S.ak.sisih = true; S.balance -= v; S.points += Math.round(v / 10000);
      if (S.persona === "H") S.bantalan += v; else S.dana += v;
      S.tx.unshift({t: S.persona === "H" ? "Sisihkan ke Bantalan Cicilan" : "Sisihkan ke Dana Siap Akad", d: "Baru saja", a: -v, p: Math.round(v / 10000)});
      render(false, true); toast(`${rp(v)} disisihkan (demo) · +${Math.round(v / 10000)} Poin Rumah`);
    },
    semua: () => sheet(`<h3>Semua Menu</h3>
      <div class="stitle"><h3>Transaksi</h3></div>
      <div class="menu">
        <button data-act="demo" data-t="Transfer">${asset("m-transfer")}Transfer</button>
        <button data-go="tagihan">${asset("m-pembayaran")}Pembayaran</button>
        <button data-act="demo" data-t="Pembelian">${asset("m-pembelian")}Pembelian</button>
        <button data-act="demo" data-t="Cardless">${asset("m-cardless")}Cardless</button>
        <button data-act="demo" data-t="Lifestyle">${asset("m-lifestyle")}Lifestyle</button>
        <button data-go="poin">${asset("m-poin")}Bale Poin</button>
        <button data-go="aruskas">${gi("navy", "<b style='font-size:15px'>Rp</b>")}Arus Kas</button>
      </div>
      <div class="stitle"><h3>RUMAH balé</h3><span class="chip st-A">Usulan tim</span></div>
      <div class="menu">
        <button data-go="journey">${gi("red", "house")}Langkah Rumah</button>
        <button data-go="misi26" data-switch="R">${stageIcon("R")}Misi 26 Hari</button>
        <button data-go="sewa" data-switch="U">${stageIcon("U")}Sewa ke Rumah</button>
        <button data-go="siapkpr" data-switch="M">${stageIcon("M")}Siap KPR</button>
        <button data-go="gajisegini" data-switch="A">${stageIcon("A")}Gaji Segini</button>
        <button data-go="ceksiap" data-switch="A">${stageIcon("A")}Cek Siap KPR</button>
        <button data-go="rumahsaya" data-switch="H">${stageIcon("H")}Rumah Saya</button>
        <button data-go="poin">${gi("purple", "key")}Poin Rumah</button>
      </div>`),
    demo: el => sheet(`<h3>${esc(el.dataset.t || "Fitur")}</h3><p>Menu ini ada di aplikasi sungguhan dan tidak dibuat ulang di prototipe. Fokus prototipe ada di Langkah Rumah, Poin Rumah, Arus Kas, dan program tiap tahap.</p>${okBtn()}`),
    notif: () => sheet(`<h3>Notifikasi</h3>
      <div class="mission">${gi("purple", "key")}<span><b>Gaji masuk, DP ikut nambah</b><small>Setoran otomatis ke Dana Siap Akad berhasil.</small></span></div>
      <div class="mission">${asset("m-poin")}<span><b>+30 Poin Rumah</b><small>Misi QRIS minggu ini hampir selesai.</small></span></div>
      <div class="mission">${gi("amber", "!")}<span><b>Ini prototipe</b><small>Notifikasi di sini contoh, tidak ada yang dikirim.</small></span></div>`),
    "close-sheet": () => closeSheet(),
    stamp: () => {
      S.stamps = Math.min(26, S.stamps + 1); S.stampToday = true; S.balance -= 2000; S.points += 5; S.lr = Math.min(100, S.lr + 1);
      S.tx.unshift({t: "Nabung Misi 26 Hari", d: "Baru saja", a: -2000, p: 5});
      render(false, true); toast(S.stamps === 13 ? "Stempel ke-13! Voucher makan siap diambil" : `Stempel ke-${S.stamps} didapat · +5 Poin Rumah`);
    },
    ep: el => {
      const i = +el.dataset.i;
      if (i < S.episodes) return toast("Episode ini sudah kamu tonton");
      if (i > S.episodes) return toast("Tonton episode sebelumnya dulu");
      S.episodes++; S.points += 20; render(false, true); toast(`Episode ${i + 1} selesai · +20 Poin Rumah`);
    },
    auto: el => { const k = el.dataset.k; S.auto[k] = !S.auto[k]; render(false, true); toast(S.auto[k] ? "Diatur otomatis (demo)" : "Dimatikan (demo)"); },
    tg: el => { const k = el.dataset.k; S.tagihan[k] = !S.tagihan[k]; render(false, true); toast(S.tagihan[k] ? "Tagihan diatur otomatis · dapat Poin Rumah" : "Tagihan dimatikan"); },
    settarget: () => { const r = gajiCalc(S.gaji); S.danaTarget = Math.round(r.dana / 100000) * 100000; toast(`Target Dana Siap Akad jadi ${rpShort(S.danaTarget)}`); go("siapkpr"); },
    ajukan: () => sheet(`<h3>Ajukan KPR</h3><p>Di aplikasi sungguhan, langkah ini membuka pengajuan KPR dengan data Cek Siap KPR terisi. Di prototipe berhenti di sini, dan tidak ada data yang dikirim.</p>${okBtn("Mengerti")}`),
    tukar: () => {
      if (S.points < 100) return toast("Minimal 100 poin untuk ditukar");
      const v = S.points * 1.2; S.dana += v; S.tx.unshift({t: "Tukar Poin Rumah ke Dana Siap Akad", d: "Baru saja", a: v, p: 0});
      S.points = 0; render(false, true); toast(`${rp(v)} masuk ke Dana Siap Akad (demo)`);
    },
    siklus: () => sheet(`<h3>Tabungan anak</h3><p>Saat anak masuk usia sekolah, orang tua bisa membukakan tabungan pelajar dengan persetujuan orang tua. Anak lalu memulai tahap Rintis, dan siklus RUMAH berulang.</p>${okBtn()}`),
    about: () => sheet(`<h3>Tentang prototipe ini</h3>
      <p>Prototipe yang bisa diklik untuk RUMAH balé, konsep fitur di dalam aplikasi balé by BTN, dengan program Rintis, Upgrade, Menabung, Akad, Huni, dan Harian Jadi Rumah. Dibuat tim peserta 23rd MIST IMCC FEB UI sebagai bahan paper.</p>
      <p>Tata letak dan warna mengikuti aplikasi balé, memakai aset ikon yang dibagikan ke peserta. Ini tetap prototipe konsep, bukan aplikasi resmi BTN. Semua nama, saldo, rekening, dan angka adalah contoh. Program dan angka berstatus usulan tim.</p>
      <p>Prototipe tidak meminta atau menyimpan data apa pun, tidak memakai kamera, dan tidak terhubung ke server.</p>${okBtn("Tutup")}`),
    scan: () => {
      const merchants = {R: ["Kantin Bu Tini", 12000], U: ["Fotokopi Pojok Kampus", 9500], M: ["Nasi Uduk Mas Ari", 23000], A: ["Kopi Teman Siang", 28000], H: ["Warung komplek Bu Sri", 46000]};
      const [m, a] = merchants[S.persona];
      sheet(`<h3>Konfirmasi pembayaran</h3>
        <div class="card" style="margin-top:12px;box-shadow:none;background:var(--panel);border:0">
          <div class="kv"><span>Ke</span><b>${m}</b></div><div class="kv"><span>Jumlah</span><b>${rp(a)}</b></div>
          <div class="kv"><span>Dari</span><b>Rekening contoh</b></div><div class="kv"><span>Poin Rumah</span><b style="color:var(--green)">+${Math.round(a / 1000)} poin</b></div></div>
        <p style="font-size:12px">Simulasi. Tidak ada PIN dan tidak ada uang yang berpindah.</p>
        <button class="btn btn-primary" style="margin-top:14px" data-act="pay" data-m="${esc(m)}" data-a="${a}">Bayar ${rp(a)}</button>`);
    },
    pay: el => {
      const a = +el.dataset.a, m = el.dataset.m, pts = Math.round(a / 1000), before = S.lr;
      S.balance -= a; S.points += pts; S.lr = Math.min(100, +(S.lr + 0.5).toFixed(1));
      S.tx.unshift({t: "QRIS · " + m, d: "Baru saja", a: -a, p: pts});
      S.lastPay = {amount: a, merchant: m, pts, lrUp: S.lr > before, mission: S.persona === "R" ? "Jajan QRIS selesai" : "Misi QRIS +1"};
      closeSheet(); S.hist = ["home"]; go("success", {replace: true});
    }
  };

  /* ---------- event ---------- */
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-go],[data-act],[data-back]");
    if (!t || !t.closest(".device")) return;
    if (t.hasAttribute("data-back")) return goBack();
    if (t.dataset.switch && t.dataset.switch !== S.persona) {
      loadPersona(t.dataset.switch); S.pick = t.dataset.switch;
      toast(`Pratinjau tahap ${STAGES[t.dataset.switch].name} sebagai ${PERSONAS[t.dataset.switch].first}`);
    }
    if (t.dataset.go) return go(t.dataset.go);
    const fn = ACTS[t.dataset.act]; if (fn) fn(t);
  });
  document.addEventListener("input", e => {
    const t = e.target; if (!t.dataset || !t.dataset.input) return;
    S[t.dataset.input] = +t.value;
    render(false, true);
    const again = app.querySelector(`[data-input="${t.dataset.input}"]`); if (again) again.focus();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });

  render();
})();
