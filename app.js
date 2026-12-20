/* RUMAH: prototipe konsep tim MIST. Semua data contoh, disimpan hanya di memori tab ini.
   Tidak ada fetch, form, analytics, atau penyimpanan ke server. */
(() => {
  "use strict";

  /* ---------- icons ---------- */
  const I = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M10 21v-5h4v5"/></svg>',
    steps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4v-5h4v-5h4V5h4"/></svg>',
    scan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 21h4"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 4M6.2 6.2C3.6 8 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 4.3-1"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h14M13 6l6 6-6 6"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6" width="18" height="14" rx="3"/><path d="M16 13h2M3 10h18"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="6" height="6" rx="2"/><rect x="14" y="4" width="6" height="6" rx="2"/><rect x="4" y="14" width="6" height="6" rx="2"/><rect x="14" y="14" width="6" height="6" rx="2"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .7 3.2 2.3 3.5 5"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></svg>',
    receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M3 13h18M12 9C10 4 6 5 7.5 8S12 9 12 9zm0 0c2-5 6-4 4.5-1S12 9 12 9z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M19 19v2H6"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M9 16l-4-4 4-4M5 12h11"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg>',
    coin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4" stroke-linecap="round"/></svg>'
  };

  /* ---------- helpers ---------- */
  const rp = n => "Rp" + Math.round(n).toLocaleString("id-ID");
  const rpShort = n => n >= 1e9 ? "Rp" + (n / 1e9).toLocaleString("id-ID", {maximumFractionDigits: 1}) + " M"
    : n >= 1e6 ? "Rp" + (n / 1e6).toLocaleString("id-ID", {maximumFractionDigits: 1}) + " jt" : rp(n);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* House-shaped progress: the signature element of the prototype */
  function house(pct, {size = 88, fill = "#E8131B", stroke = "#1B2333", bg = "#E4E8F0"} = {}) {
    const p = clamp(pct, 0, 100);
    const id = "h" + Math.random().toString(36).slice(2, 8);
    const y = 92 - (p / 100) * 62;
    return `<svg class="house" viewBox="0 0 100 100" width="${size}" height="${size}" aria-label="Progres ${Math.round(p)} persen">
      <defs><clipPath id="${id}"><path d="M14 46 L50 14 L86 46 V88 a4 4 0 0 1-4 4 H18 a4 4 0 0 1-4-4 Z"/></clipPath></defs>
      <path d="M14 46 L50 14 L86 46 V88 a4 4 0 0 1-4 4 H18 a4 4 0 0 1-4-4 Z" fill="${bg}"/>
      <rect x="0" y="${y}" width="100" height="100" fill="${fill}" clip-path="url(#${id})"/>
      <path d="M14 46 L50 14 L86 46 V88 a4 4 0 0 1-4 4 H18 a4 4 0 0 1-4-4 Z" fill="none" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/>
      <text x="50" y="74" text-anchor="middle" font-family="Jakarta,sans-serif" font-weight="800" font-size="17" fill="${stroke}">${Math.round(p)}%</text>
    </svg>`;
  }

  /* ---------- personas (semua fiktif) ---------- */
  const STAGES = {
    R: {name: "Rintis", who: "Pelajar SMA, SMK, MA", tag: "Belajar nabung jadi seru sejak putih abu-abu.", next: "Naik ke Upgrade saat lulus sekolah."},
    U: {name: "Upgrade", who: "Lulusan 18 sampai 22 tahun", tag: "Naik level: dari penyewa jadi calon pemilik.", next: "Naik ke Menabung saat gaji rutin masuk dan usia 20."},
    M: {name: "Menabung", who: "First jobber 20 sampai 25 tahun", tag: "Tiap gajian, DP rumah nambah sendiri.", next: "Naik ke Akad saat syarat KPR terpenuhi dan Dana Siap Akad mencapai target."},
    A: {name: "Akad", who: "Usia 25 sampai 30, siap KPR", tag: "Nggak perlu nunggu mapan, cukup tahu kapan siap.", next: "Naik ke Huni saat akad dan serah terima kunci."},
    H: {name: "Huni", who: "Debitur KPR", tag: "Kunci di tangan, urusan rumah beres di sini.", next: "Bonus: saat anak masuk usia sekolah, siklus mulai lagi dari Rintis."}
  };
  const ORDER = ["R", "U", "M", "A", "H"];

  const PERSONAS = {
    R: {first: "Raka", desc: "16 tahun, kelas 11 SMK", balance: 186500, lr: 9, points: 140, feature: "misi26"},
    U: {first: "Alya", desc: "20 tahun, mahasiswa, menyewa", balance: 1240000, lr: 24, points: 620, feature: "sewa"},
    M: {first: "Nadia", desc: "24 tahun, karyawan baru", balance: 4250000, lr: 47, points: 1380, feature: "siapkpr"},
    A: {first: "Bima", desc: "27 tahun, siap ajukan KPR", balance: 6730000, lr: 78, points: 2410, feature: "ceksiap"},
    H: {first: "Dimas", desc: "31 tahun, baru terima kunci", balance: 3115000, lr: 100, points: 3050, feature: "rumahsaya"}
  };

  /* ---------- state (memori tab saja) ---------- */
  const S = {
    route: "splash", hist: [], persona: "M", pick: "M", onb: 0, hide: false,
    balance: 0, points: 0, lr: 0,
    stamps: 11, stampDay: 14, stampToday: false,
    dana: 7420000, danaTarget: 12000000, kunci: 7,
    auto: {gajian: true, dana: true, tagihan: false},
    episodes: 3, sewa: 1100000,
    gaji: 5800000,
    cek: [true, true, true, true, "half", false],
    tagihan: {listrik: true, air: true, ipl: false, internet: false},
    bantalan: 1350000, rs90: 2,
    tx: []
  };

  function loadPersona(k) {
    const p = PERSONAS[k];
    S.persona = k; S.balance = p.balance; S.points = p.points; S.lr = p.lr; S.hide = false;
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
      M: [{t: "Gaji masuk", d: "25 Nov, 07.00", a: 5800000, p: 0}, {t: "Autodebet ke Dana Siap Akad", d: "25 Nov, 07.01", a: -600000, p: 60}, {t: "Tagihan listrik", d: "26 Nov, 20.15", a: -215000, p: 22}],
      A: [{t: "Gaji masuk", d: "25 Nov, 07.00", a: 8200000, p: 0}, {t: "Autodebet ke Dana Siap Akad", d: "25 Nov, 07.01", a: -1000000, p: 100}, {t: "Tagihan internet", d: "26 Nov, 21.00", a: -330000, p: 33}],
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
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }
  function go(r, {replace = false, back = false} = {}) {
    if (!back && !replace && S.route !== r) S.hist.push(S.route);
    S.route = r; closeSheet(); render(back);
  }
  function goBack() {
    const r = S.hist.pop() || "home";
    S.route = r; render(true);
  }
  function render(back = false) {
    const fn = SCREENS[S.route] || SCREENS.home;
    app.innerHTML = `<section class="screen${back ? " back" : ""}" data-route="${S.route}">${fn()}</section>`;
    const sc = app.querySelector(".scroll"); if (sc) sc.scrollTop = 0;
    if (S.route === "splash") setTimeout(() => S.route === "splash" && go("onb", {replace: true}), 2300);
  }

  /* ---------- shared pieces ---------- */
  const topbar = (title, right = "") => `<header class="topbar"><button class="icon-btn" data-back aria-label="Kembali">${I.back}</button><h2>${title}</h2>${right}</header>`;
  const nav = active => `<nav class="nav" aria-label="Menu utama">
      <button data-go="home" class="${active === "home" ? "on" : ""}"><img class="nimg" src="assets/kit/n-home.png" alt=""><span>Beranda</span></button>
      <button data-go="journey" class="${active === "journey" ? "on" : ""}">${I.home}<span>RUMAH</span></button>
      <button data-go="qris" class="scan" aria-label="Bayar QRIS"><img class="qris-img" src="assets/kit/n-qris.png" alt=""></button>
      <button data-go="riwayat" class="${active === "riwayat" ? "on" : ""}"><img class="nimg" src="assets/kit/n-chart.png" alt=""><span>Riwayat</span></button>
      <button data-go="akun" class="${active === "akun" ? "on" : ""}"><img class="nimg" src="assets/kit/n-user.png" alt=""><span>Akun</span></button>
    </nav>`;
  const stageChip = k => `<span class="chip st-${k}">Tahap ${k} · ${STAGES[k].name}</span>`;
  const av = k => `<span class="av st-${k}">${PERSONAS[k].first[0]}</span>`;

  /* ---------- illustrations (orisinal, SVG) ---------- */
  const ART = [
    `<svg viewBox="0 0 280 280"><circle cx="140" cy="140" r="122" fill="#F3F5F9"/>
      <rect x="86" y="56" width="108" height="176" rx="22" fill="#1B2333"/><rect x="96" y="74" width="88" height="140" rx="12" fill="#FFFFFF"/>
      <rect x="106" y="86" width="68" height="34" rx="9" fill="#FFC83D"/><rect x="106" y="128" width="30" height="30" rx="8" fill="#DDF4EA"/><rect x="144" y="128" width="30" height="30" rx="8" fill="#FDE3E4"/>
      <rect x="106" y="166" width="68" height="8" rx="4" fill="#E4E8F0"/><rect x="106" y="180" width="46" height="8" rx="4" fill="#E4E8F0"/>
      <circle cx="210" cy="92" r="24" fill="#E8131B"/><path d="M200 92h20M210 82v20" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <circle cx="66" cy="182" r="18" fill="#12A36B"/><path d="M58 182l6 6 11-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    `<svg viewBox="0 0 280 280"><circle cx="140" cy="140" r="122" fill="#FFF4D6"/>
      <path d="M70 150 L140 92 L210 150 V214 a8 8 0 0 1-8 8 H78 a8 8 0 0 1-8-8 Z" fill="#FFFFFF" stroke="#1B2333" stroke-width="7" stroke-linejoin="round"/>
      <clipPath id="oc"><path d="M70 150 L140 92 L210 150 V214 a8 8 0 0 1-8 8 H78 a8 8 0 0 1-8-8 Z"/></clipPath>
      <rect x="60" y="168" width="160" height="70" fill="#E8131B" clip-path="url(#oc)"/>
      <circle cx="88" cy="70" r="15" fill="#12A36B"/><text x="88" y="75" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="Jakarta">+12</text>
      <circle cx="198" cy="58" r="18" fill="#1B2333"/><text x="198" y="64" text-anchor="middle" font-size="15" font-weight="800" fill="#FFC83D" font-family="Jakarta">+30</text>
      <circle cx="226" cy="112" r="12" fill="#E8131B"/><text x="226" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Jakarta">+5</text></svg>`,
    `<svg viewBox="0 0 280 280"><circle cx="140" cy="140" r="122" fill="#DDF4EA"/>
      <path d="M40 210 C 90 210, 80 150, 130 150 S 170 90, 240 80" fill="none" stroke="#1B2333" stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round"/>
      ${["R", "U", "M", "A", "H"].map((l, i) => {
        const pts = [[40, 210], [96, 186], [138, 148], [186, 104], [240, 80]][i];
        const col = ["#12A36B", "#0057FF", "#FFC83D", "#E8131B", "#6B4BD6"][i];
        return `<circle cx="${pts[0]}" cy="${pts[1]}" r="20" fill="${col}" stroke="#FFFFFF" stroke-width="4"/><text x="${pts[0]}" y="${pts[1] + 6}" text-anchor="middle" font-family="Jakarta" font-weight="700" font-size="18" fill="#fff">${l}</text>`;
      }).join("")}</svg>`
  ];
  const ONB = [
    {e: "Harian dulu", h: "Satu aplikasi buat semua urusan harian.", p: "Transfer, QRIS, top-up, dan tagihan di satu tempat, tanpa biaya yang bikin mikir dua kali."},
    {e: "Harian Jadi Rumah", h: "Transaksi yang sama, ujungnya rumah pertama.", p: "Tiap bayar QRIS dan tagihan menambah Poin Rumah. Poinnya bisa ditukar jadi tabungan untuk DP."},
    {e: "Langkah Rumah", h: "Dari rekening pertama, sampai rumah pertama.", p: "Lima tahap R, U, M, A, H yang ikut naik bersama hidupmu, dari jajan di kantin sampai serah terima kunci."}
  ];

  /* ---------- screens ---------- */
  const SCREENS = {
    splash: () => `<div class="screen splash" style="position:static;flex:1">
        <img class="splash-logo" src="assets/bale-logo-konsep.png" alt="logo balé by BTN">
        <div class="tag">Konsep fitur RUMAH balé<br>di dalam aplikasi balé by BTN</div>
        <div class="credit"><span>Konsep tim peserta MIST, <b>bukan aplikasi resmi</b></span></div>
      </div>`,

    onb: () => {
      const o = ONB[S.onb];
      return `<div class="screen onb" style="position:static;flex:1">
        <div style="display:flex;justify-content:flex-end;padding:12px 16px 0"><button class="btn btn-ghost btn-sm" data-go="login">Lewati</button></div>
        <div class="onb-art">${S.onb === 2 ? '<img src="assets/img/rumah-hero.webp" alt="" style="width:300px;height:auto">' : ART[S.onb]}</div>
        <div class="onb-copy"><div class="eyebrow">${o.e}</div><h1>${o.h}</h1><p>${o.p}</p></div>
        <div class="dots">${ONB.map((_, i) => `<span class="${i === S.onb ? "on" : ""}"></span>`).join("")}</div>
        <div class="onb-foot">${S.onb < 2
          ? `<button class="btn btn-primary" data-act="onb-next">Lanjut</button>`
          : `<button class="btn btn-clay" data-go="login">Mulai</button>`}</div>
      </div>`;
    },

    login: () => `<div class="screen login" style="position:static;flex:1">
        <div class="login-head">
          <img class="lg" src="assets/bale-logo-konsep.png" alt="logo balé by BTN">
          <h1>Masuk ke mode demo</h1>
          <p>RUMAH balé adalah konsep fitur di dalam aplikasi balé by BTN. Pilih satu profil contoh, tiap profil ada di tahap RUMAH yang berbeda.</p>
        </div>
        <div class="login-body">
          <div class="scroll" style="margin:0 -2px;padding:0 2px">
            ${ORDER.map(k => `<button class="persona${S.pick === k ? " on" : ""}" data-act="pick" data-k="${k}">
              ${av(k)}<span><b>${PERSONAS[k].first} · ${STAGES[k].name}</b><small>${PERSONAS[k].desc}</small></span><span class="radio"></span></button>`).join("")}
          </div>
          <p class="login-safe">${I.shield.replace("<svg", '<svg width="13" height="13" style="vertical-align:-2px"')} Mode demo tidak meminta PIN, password, atau data pribadi, dan tidak terhubung ke rekening mana pun.</p>
          <button class="btn btn-clay" style="flex:none" data-act="login">Masuk sebagai demo</button>
          <div class="login-foot"><span>Prototipe konsep tim MIST · bukan aplikasi resmi BTN</span></div>
        </div>
      </div>`,

    home: () => {
      const k = S.persona, p = PERSONAS[k], st = STAGES[k];
      const feat = FEATURE_CARD[k]();
      return `<div class="scroll">
        <div class="home-head">
          <div class="brand"><img src="assets/bale-logo-konsep.png" alt="logo balé by BTN"><span>Mode demo</span></div>
          <div class="hello">${av(k)}<span><small>Selamat ${greet()},</small><b>${p.first}</b></span>
            <button class="bell" data-act="notif" aria-label="Notifikasi">${I.bell}<i></i></button></div>
        </div>
        <div class="balance">
          <div class="row"><small>Saldo tabungan (demo)</small><button class="eye" data-act="hide" aria-label="Sembunyikan saldo">${S.hide ? I.eyeOff : I.eye}</button></div>
          <div class="amt">${S.hide ? "Rp •••••••" : rp(S.balance)}</div>
          <div class="acct">Rekening contoh · 0000 0000 ${k}26</div>
          <div class="quick">
            <button data-act="demo" data-t="Transfer"><img class="qimg" src="assets/kit/m-transfer.png" alt="">Transfer</button>
            <button data-go="tagihan"><img class="qimg" src="assets/kit/m-pembayaran.png" alt="">Pembayaran</button>
            <button data-act="demo" data-t="Pembelian"><img class="qimg" src="assets/kit/m-pembelian.png" alt="">Pembelian</button>
            <button data-go="poin"><img class="qimg" src="assets/kit/m-poin.png" alt="">Bale Poin</button>
            <button data-act="demo" data-t="Cardless"><img class="qimg" src="assets/kit/m-cardless.png" alt="">Cardless</button>
            <button data-act="demo" data-t="Lifestyle"><img class="qimg" src="assets/kit/m-lifestyle.png" alt="">Lifestyle</button>
            <button data-go="${p.feature}"><span class="qimg qrumah">${I.home}</span>RUMAH</button>
            <button data-act="demo" data-t="Semua menu"><img class="qimg" src="assets/kit/m-semua.png" alt="">Semua Menu</button>
          </div>
        </div>

        <div class="pad" style="margin-top:16px"><button class="rumah-entry rumah-hero" data-go="journey">
          <span class="rh-copy"><span class="tag">FITUR BARU</span><b>RUMAH balé</b><small>Transaksi harianmu, ujungnya rumah pertama.</small><span class="rh-cta">Lihat Langkah Rumah ${I.chev}</span></span>
          <img src="assets/img/rumah-hero.webp" alt="" class="rh-img"></button></div>

        <div class="sec-title"><h3>Langkah Rumah</h3><button data-go="journey">Lihat tahap</button></div>
        <div class="pad"><button class="card" style="width:100%;text-align:left" data-go="journey">
          <div class="lr">${house(S.lr)}<div>${stageChip(k)}<h4>${st.tag}</h4><p>${st.next}</p></div></div>
          <div class="lr-stages">${ORDER.map(x => `<span class="${x === k ? "now" : ORDER.indexOf(x) < ORDER.indexOf(k) ? "done" : ""}">${x}</span>`).join("")}</div>
        </button></div>

        ${feat}

        <div class="sec-title"><h3>Harian Jadi Rumah</h3><button data-go="poin">${S.points.toLocaleString("id-ID")} Poin Rumah</button></div>
        <div class="pad"><div class="card">${missionsFor(k)}</div></div>

        <div class="sec-title"><h3>Buat kamu</h3></div>
        <div class="pad" style="margin-bottom:12px"><button class="kit-banner" data-act="demo" data-t="balé pinjam"><img src="assets/kit/banner-pinjam.webp" alt="balé pinjam"></button></div>
        <div class="hscroll">${promosFor(k)}</div>
        <p class="small-print">Prototipe konsep tim MIST. Nama, saldo, dan nomor rekening adalah contoh. Program dan angka berstatus usulan tim.</p>
      </div>${nav("home")}`;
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
        <div class="hero"><div class="eyebrow" style="color:var(--clay)">Kartu progres kamu</div><h1>${Math.round(S.lr)}% menuju rumah pertama</h1>
          <p>Langkah Rumah ikut naik tahap. Riwayat transaksi harianmu ikut dibawa sampai pengajuan KPR.</p></div>
        <div class="pad" style="margin:16px 0 18px"><div class="bar"><i style="width:${S.lr}%"></i></div></div>
        <div class="journey">${ORDER.map((x, i) => `<div class="jstep${x === k ? " now" : ""}${i > ki ? " locked" : ""}">
            <span class="jl st-${x}">${x}</span>
            <button class="jc" data-go="${PERSONAS[x].feature}" data-switch="${x}">
              <b>${STAGES[x].name}</b> ${i < ki ? '<span class="chip st-R" style="margin-left:4px">Selesai</span>' : x === k ? '<span class="chip st-A" style="margin-left:4px">Sekarang</span>' : ""}
              <small>${STAGES[x].who}. ${STAGES[x].tag}</small>
              <em>${progs[x]}</em>
            </button></div>`).join("")}</div>
        <p class="small-print">Ketuk tahap mana pun untuk melihat fiturnya. Tahap selanjutnya ditampilkan sebagai pratinjau.</p>
      </div>${nav("journey")}`;
    },

    /* ----- R: Misi 26 Hari ----- */
    misi26: () => {
      const gifts = [1, 13, 26];
      const left = 30 - S.stampDay;
      return `${topbar("Misi 26 Hari", stageChip("R"))}
      <div class="scroll">
        <div class="hero"><div class="eyebrow" style="color:#3F6B2A">Sekolah Juara</div>
          <h1>${S.stamps} dari 26 stempel</h1>
          <p>Nabung mulai Rp1.000 sehari dapat satu stempel. Kamu punya 30 hari, jadi boleh bolong 4 hari.</p></div>
        <div class="pad" style="margin-top:16px"><div class="card">
          <div class="kv"><span>Hari ke</span><b>${S.stampDay} dari 30</b></div>
          <div class="kv"><span>Sisa waktu</span><b>${left} hari</b></div>
          <div class="stamps">${Array.from({length: 26}, (_, i) => {
            const n = i + 1, got = n <= S.stamps, g = gifts.includes(n), today = n === S.stamps + 1 && !S.stampToday;
            return `<span class="stamp${got ? " got" : ""}${g ? " gift" : ""}${today ? " today" : ""}">${g && !got ? "🎁" : n}</span>`;
          }).join("")}</div>
          <div style="margin-top:16px;display:flex;gap:8px">
            ${S.stampToday ? `<button class="btn btn-line" disabled style="opacity:.6">Stempel hari ini sudah dapat</button>`
              : `<button class="btn btn-clay" data-act="stamp">Nabung Rp2.000 hari ini</button>`}
          </div>
        </div></div>

        <div class="sec-title"><h3>Hadiah di stempel 1, 13, dan 26</h3></div>
        <div class="pad"><div class="card">
          ${[["Kuota internet 5 GB", "Stempel ke-1", "Sudah diambil"], ["Voucher makan dan minum", "Stempel ke-13", S.stamps >= 13 ? "Siap diambil" : "Dua langkah lagi"], ["Pilih: saldo tabungan, diskon konser, bioskop, atau top-up game", "Stempel ke-26", "Hadiah utama"]]
            .map(([t, s, r]) => `<div class="mission"><span class="mi st-R">${I.gift}</span><span><b>${t}</b><small>${s}</small></span><span class="pts">${r}</span></div>`).join("")}
        </div></div>

        <div class="sec-title"><h3>Misi Bareng</h3></div>
        <div class="pad"><div class="card">
          <div class="mission"><span class="mi st-U">${I.users}</span><span><b>Ajak 2 teman sekelas</b><small>Kalau kalian bertiga tembus 13 stempel, semua dapat bonus kuota.</small></span></div>
          <div style="display:flex;gap:-6px;margin-top:6px;align-items:center;gap:8px">
            <span class="chip st-R">Raka 11</span><span class="chip st-U">Tia 9</span><span class="chip st-M">+ Undang</span></div>
        </div></div>

        <div class="sec-title"><h3>Kelas Rumah 30 Detik</h3><button data-act="demo" data-t="Kuis">Kuis</button></div>
        <div class="hscroll">${[["Kenapa nabung di bank, bukan celengan?", "#12A36B"], ["QRIS di kantin: aman nggak?", "#0057FF"], ["Rumah pertama itu harganya berapa?", "#E8131B"]]
          .map(([t, c]) => `<button class="promo" style="background:${c};color:#fff;flex-basis:170px;min-height:200px" data-act="demo" data-t="Video 30 detik">
            <span style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.25);display:grid;place-items:center">${I.play.replace("<svg", '<svg width="16" height="16"')}</span>
            <small style="font-size:14px;font-weight:700;opacity:1;margin-top:auto">${t}</small></button>`).join("")}</div>

        <div class="pad" style="margin-top:18px"><div class="card" style="display:flex;gap:12px;align-items:center">
          <span class="mi st-H" style="width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none">${I.shield}</span>
          <div style="font-size:12.5px;line-height:1.45"><b style="font-size:13.5px">Izin orang tua sekali saja</b><br>Orang tua menyetujui pembukaan rekening sekali. Setelah itu tabunganmu tetap privat.</div>
        </div></div>
        <div class="spacer"></div>
      </div>`;
    },

    /* ----- U: Dari Sewa ke Rumah ----- */
    sewa: () => {
      const c = simCicilan();
      const max = Math.max(S.sewa, c.cicilan);
      return `${topbar("Dari Sewa ke Rumah", stageChip("U"))}
      <div class="scroll">
        <div class="hero"><div class="eyebrow" style="color:#245A6B">Seri edukasi</div>
          <h1>Sewa segini, cicilan rumah segitu.</h1>
          <p>Geser angka sewa bulananmu. Kami bandingkan dengan cicilan rumah subsidi dengan asumsi demo.</p></div>
        <div class="pad" style="margin-top:16px"><div class="card">
          <div class="kv"><span>Sewa per bulan</span><b id="sewa-val">${rp(S.sewa)}</b></div>
          <input class="range" type="range" min="500000" max="3000000" step="50000" value="${S.sewa}" data-input="sewa" aria-label="Sewa per bulan">
          <div class="range-labels"><span>Rp500 rb</span><span>Rp3 jt</span></div>
          <div class="cmp">
            <div><b>${rpShort(S.sewa)}</b><i style="height:${(S.sewa / max) * 100}%;background:var(--sand-2)"></i><small>Sewa<br>uangnya habis</small></div>
            <div><b>${rpShort(c.cicilan)}</b><i style="height:${(c.cicilan / max) * 100}%;background:var(--clay)"></i><small>Cicilan<br>jadi milik sendiri</small></div>
          </div>
          <p style="font-size:12.5px;color:var(--ink-soft);margin-top:14px;line-height:1.5">${S.sewa >= c.cicilan
            ? `Sewamu sudah <b>${rpShort(S.sewa - c.cicilan)} lebih besar</b> dari cicilan contoh. Yang perlu disiapkan tinggal DP dan biaya akad.`
            : `Cicilan contoh lebih besar ${rpShort(c.cicilan - S.sewa)} dari sewamu. Selisihnya bisa disiapkan pelan-pelan di tahap Menabung.`}</p>
          <p style="font-size:11px;color:var(--muted);margin-top:8px">Asumsi demo: rumah ${rpShort(c.harga)}, DP 1%, bunga tetap 5%, tenor 20 tahun.</p>
        </div></div>

        <div class="sec-title"><h3>Episode</h3><span style="font-size:12px;color:var(--muted)">${S.episodes} dari 6 selesai</span></div>
        <div class="pad"><div class="card">
          ${["Biaya hunian itu apa saja", "Sewa atau beli: hitung jujur", "DP itu sebenarnya berapa", "Cicilan dan tenor", "Syarat KPR subsidi", "Simulasi: sewamu jadi cicilan"].map((t, i) => {
            const done = i < S.episodes;
            return `<button class="ep" style="width:100%;text-align:left" data-act="ep" data-i="${i}">
              <span class="thumb" style="background:${done ? "var(--sage-soft)" : "#DDEBF0"};color:${done ? "var(--sage)" : "#245A6B"}">${done ? I.check : I.play}</span>
              <span><small>Episode ${i + 1} · 45 detik</small><b>${t}</b></span>${I.chev}</button>`;
          }).join("")}
        </div></div>

        <div class="sec-title"><h3>Kampus Pass</h3><span class="chip st-R">Aktif bulan ini</span></div>
        <div class="pad"><div class="card card-ink">
          <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-family:var(--serif);font-size:22px">Kampus Pass</b><span class="chip" style="background:var(--butter);color:#4a3606">Kuartal 1</span></div>
          <p style="font-size:12.5px;opacity:.8;margin-top:6px;line-height:1.45">Benefit mitra bergilir tiap kuartal, hanya untuk yang aktif bertransaksi bulan ini. Contoh: diskon kopi dekat kampus, potongan langganan musik.</p>
          <div class="kv" style="margin-top:10px"><span style="color:rgba(245,238,228,.7)">Transaksi bulan ini</span><b>6 dari 6</b></div>
        </div></div>

        <div class="pad" style="margin-top:12px"><div class="card">
          <button class="row-btn" data-act="demo" data-t="Bayar sewa hunian"><span class="ri">${I.home}</span><span><b>Bayar sewa hunian</b><small>Ke pemilik atau lewat platform sewa. Dapat Poin Rumah.</small></span>${I.chev}</button>
          <button class="row-btn" data-go="poin"><span class="ri">${I.star}</span><span><b>Poin Rumah</b><small>${S.points.toLocaleString("id-ID")} poin, jembatanmu ke tahap Menabung</small></span>${I.chev}</button>
        </div></div>
        <div class="spacer"></div>
      </div>`;
    },

    /* ----- M: Setahun Siap KPR ----- */
    siapkpr: () => {
      const pct = (S.dana / S.danaTarget) * 100;
      return `${topbar("Setahun Siap KPR", stageChip("M"))}
      <div class="scroll">
        <div class="hero"><div class="eyebrow" style="color:#7A5508">Dana Siap Akad</div>
          <div class="big-num" style="margin-top:6px">${rp(S.dana)}</div>
          <p>dari target ${rp(S.danaTarget)} untuk DP dan biaya akad. Target dihitung dari gajimu di Gaji Segini.</p></div>
        <div class="pad" style="margin:14px 0 0"><div class="bar"><i style="width:${pct}%"></i></div>
          <div class="range-labels" style="margin-top:6px"><span>${Math.round(pct)}% terkumpul</span><span>Perkiraan siap: Jul 2027</span></div></div>

        <div class="sec-title"><h3>Kunci Akad</h3><span class="chip st-M">${S.kunci} dari 12 setoran</span></div>
        <div class="pad"><div class="card card-ink">
          <div style="display:flex;gap:6px;flex-wrap:wrap">${Array.from({length: 12}, (_, i) => `<span style="width:calc((100% - 66px)/12);aspect-ratio:1;border-radius:7px;display:grid;place-items:center;background:${i < S.kunci ? "var(--butter)" : "rgba(255,255,255,.1)"};color:#4a3606">${i < S.kunci ? I.key.replace("<svg", '<svg width="11" height="11"') : ""}</span>`).join("")}</div>
          <p style="font-size:13px;margin-top:12px;line-height:1.5">Setelah 12 setoran bulanan, kamu memegang <b style="color:var(--butter)">bebas biaya provisi, administrasi, dan appraisal</b> saat akad KPR.</p>
          <p style="font-size:11.5px;opacity:.65;margin-top:6px;line-height:1.45">Bulan bolong hanya menunda hitungan. Hak hangus kalau 3 bulan berturut-turut tanpa setoran. Usulan tim, perlu dikalibrasi.</p>
        </div></div>

        <div class="sec-title"><h3>Atur sekali, jalan sendiri</h3></div>
        <div class="pad"><div class="card">
          ${[["gajian", "Gajian Mampir", "Gaji dari bank lain otomatis mampir ke sini tiap tanggal 25", I.coin],
             ["dana", "Setoran ke Dana Siap Akad", rp(600000) + " sehari setelah gajian", I.lock],
             ["tagihan", "Tagihan bulanan", "Listrik, air, dan pulsa dibayar dari sini, dapat Poin Rumah", I.bolt]]
            .map(([key, t, s, ic]) => `<div class="row-btn" style="padding:12px 0"><span class="ri">${ic}</span><span><b>${t}</b><small>${s}</small></span>
              <button class="toggle${S.auto[key] ? " on" : ""}" style="margin-left:auto" data-act="auto" data-k="${key}" aria-label="${t}" aria-pressed="${S.auto[key]}"></button></div>`).join("")}
        </div></div>

        <div class="pad" style="margin-top:12px"><div class="card">
          <button class="row-btn" data-go="gajisegini"><span class="ri" style="background:var(--clay-soft);color:var(--clay)">${I.spark}</span><span><b>Gaji Segini Bisa Rumah Apa?</b><small>Hitung ulang target dari gajimu</small></span>${I.chev}</button>
          <button class="row-btn" data-go="poin"><span class="ri">${I.star}</span><span><b>Tukar Poin Rumah</b><small>${S.points.toLocaleString("id-ID")} poin bisa masuk ke Dana Siap Akad</small></span>${I.chev}</button>
        </div></div>
        <div class="spacer"></div>
      </div>`;
    },

    /* ----- A: Gaji Segini (AI, hitungan lokal) ----- */
    gajisegini: () => {
      const r = gajiCalc(S.gaji);
      return `${topbar("Gaji Segini Bisa Rumah Apa?", stageChip("A"))}
      <div class="scroll"><div class="pad" style="padding-top:8px">
        <div class="ai-row"><span class="ai-av">AI</span><div class="ai-bubble">Halo ${PERSONAS[S.persona].first}! Berapa gaji bersihmu per bulan? Geser saja, angkanya cuma dihitung di layar ini.</div></div>
        <div class="card" style="margin:14px 0">
          <div class="kv"><span>Gaji bersih per bulan</span><b>${rp(S.gaji)}</b></div>
          <input class="range" type="range" min="3000000" max="15000000" step="100000" value="${S.gaji}" data-input="gaji" aria-label="Gaji bersih per bulan">
          <div class="range-labels"><span>Rp3 jt</span><span>Rp15 jt</span></div>
        </div>
        <div class="ai-row"><div class="ai-bubble me">Gajiku ${rpShort(S.gaji)}, bisa rumah apa?</div></div>
        <div class="ai-row" style="margin-top:10px"><span class="ai-av">AI</span><div class="ai-bubble">
          Dengan cicilan paling banyak sepertiga gaji (<b>${rp(r.cicilan)}</b>), kisaran rumahmu sekitar <b>${rpShort(r.lo)} sampai ${rpShort(r.hi)}</b>.<br><br>
          ${r.subsidi ? "Masuk kisaran rumah subsidi. Cek dulu syarat usia dan penghasilannya di Cek Siap KPR." : "Kisaran ini di atas rumah subsidi, jadi pilihanmu KPR non-subsidi."}<br><br>
          Untuk DP dan biaya akad, siapkan sekitar <b>${rpShort(r.dana)}</b>. Kalau disisihkan ${rpShort(r.dana / 12)} per bulan, setahun selesai.
        </div></div>
        <div style="display:flex;gap:8px;margin-top:16px">
          <button class="btn btn-primary" data-act="settarget">Jadikan target Dana Siap Akad</button>
        </div>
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
      const status = ok === 6 ? ["Siap", "var(--sage)"] : ok >= 4 ? ["Hampir siap", "var(--butter)"] : ["Belum siap", "var(--clay)"];
      return `${topbar("Cek Siap KPR", stageChip("A"))}
      <div class="scroll">
        <div class="hero"><div class="eyebrow" style="color:#8E3818">Kampanye Kamu Bisa</div>
          <h1>Nggak perlu nunggu mapan, cukup tahu kapan siap.</h1></div>
        <div class="pad" style="margin-top:14px"><div class="card" style="display:flex;align-items:center;gap:14px">
          <div style="width:74px;height:74px;border-radius:50%;background:conic-gradient(${status[1]} ${ok / 6 * 360}deg,var(--sand-2) 0);display:grid;place-items:center;flex:none">
            <span style="width:56px;height:56px;border-radius:50%;background:var(--paper);display:grid;place-items:center;font-weight:800">${ok}/6</span></div>
          <div><small style="color:var(--muted);font-size:12px">Status kamu</small><div style="font-family:var(--serif);font-size:24px;font-weight:600">${status[0]}</div>
          <small style="font-size:12px;color:var(--ink-soft)">${ok === 6 ? "Kamu bisa ajukan KPR sekarang." : `${6 - ok} hal lagi, perkiraan siap 3 bulan.`}</small></div>
        </div></div>
        <div class="sec-title"><h3>Enam hal yang dicek</h3></div>
        <div class="pad"><div class="card">
          ${items.map(([t, s], i) => {
            const v = S.cek[i];
            return `<div class="check"><span class="ck ${v === true ? "ok" : v === "half" ? "half" : "no"}">${v === true ? "✓" : v === "half" ? "!" : i + 1}</span><span><b>${t}</b><small>${s}</small></span></div>`;
          }).join("")}
        </div></div>
        <div class="pad" style="margin-top:12px"><div class="card card-ink" style="display:flex;gap:12px;align-items:center">
          <span style="width:44px;height:44px;border-radius:14px;background:var(--butter);color:#4a3606;display:grid;place-items:center;flex:none">${I.gift}</span>
          <div><b>Voucher Akad</b><div style="font-size:12.5px;opacity:.8;line-height:1.45;margin-top:2px">Hadiah dari tahap sebelumnya. Dipakai saat akad untuk potongan biaya.</div></div>
        </div></div>
        <div class="pad" style="margin-top:12px;display:flex;gap:10px">
          <button class="btn btn-line" data-go="gajisegini">Gaji Segini</button>
          <button class="btn btn-clay" data-act="ajukan">Ajukan KPR</button>
        </div>
        <p class="small-print">Batas tiap hal adalah usulan tim. Riwayat transaksi harian dipakai sebagai bahan pertimbangan, bukan jaminan persetujuan.</p>
      </div>`;
    },

    /* ----- H: Rumah Saya ----- */
    rumahsaya: () => {
      const tg = [["listrik", "Listrik", 312000], ["air", "Air", 94000], ["ipl", "Iuran lingkungan", 75000], ["internet", "Internet rumah", 330000]];
      const on = Object.values(S.tagihan).filter(Boolean).length;
      return `${topbar("Rumah Saya", stageChip("H"))}
      <div class="scroll">
        <div class="hero"><div class="eyebrow" style="color:#5B3D78">Sekalian di sini</div>
          <h1>Kunci di tangan, urusan rumah beres di sini.</h1></div>
        <div class="pad" style="margin-top:14px"><div class="card card-ink">
          <small style="opacity:.7;font-size:12px">Perumahan contoh · Blok C2 No. 7</small>
          <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:8px">
            <div><small style="opacity:.7;font-size:12px">Cicilan berikutnya</small><div class="big-num">${rp(1120000)}</div><small style="font-size:12px;opacity:.8">10 Januari 2027 · autodebet</small></div>
            <div style="text-align:right"><small style="opacity:.7;font-size:12px">Tenor</small><div style="font-weight:800">5 / 240</div></div>
          </div>
        </div></div>

        <div class="sec-title"><h3>Rumah Saya 90 Hari</h3><span class="chip st-H">Bulan ${S.rs90} dari 3</span></div>
        <div class="pad"><div class="card">
          <div class="bar"><i style="width:${S.rs90 / 3 * 100}%;background:#6B4BD6"></i></div>
          <p style="font-size:12.5px;color:var(--ink-soft);margin-top:10px;line-height:1.45">Bayar dua tagihan rumah dari sini tiga bulan berturut-turut, dapat hadiah sekali di bulan ketiga.</p>
        </div></div>

        <div class="sec-title"><h3>Tagihan rumah</h3><span style="font-size:12px;color:var(--muted)">${on} dari 4 aktif</span></div>
        <div class="pad"><div class="card">
          ${tg.map(([k, t, a]) => `<div class="row-btn" style="padding:12px 0"><span class="ri">${I.receipt}</span><span><b>${t}</b><small>${rp(a)} · ${S.tagihan[k] ? "otomatis tiap bulan" : "belum diatur"}</small></span>
            <button class="toggle${S.tagihan[k] ? " on" : ""}" style="margin-left:auto" data-act="tg" data-k="${k}" aria-label="${t}" aria-pressed="${S.tagihan[k]}"></button></div>`).join("")}
        </div></div>

        <div class="sec-title"><h3>Bantalan Cicilan</h3></div>
        <div class="pad"><div class="card" style="display:flex;gap:14px;align-items:center">
          ${house(S.bantalan / 1120000 / 3 * 100, {size: 70, fill: "#6B4BD6"})}
          <div><div style="font-weight:800;font-size:18px">${rp(S.bantalan)}</div>
          <small style="font-size:12px;color:var(--ink-soft);line-height:1.45;display:block">Tabungan biasa dari sisa Dana Siap Akad. Bisa ditarik kapan saja. Target tiga kali cicilan.</small></div>
        </div></div>

        <div class="pad" style="margin-top:12px"><div class="card">
          <button class="row-btn" data-act="demo" data-t="Layanan rumah"><span class="ri">${I.home}</span><span><b>Layanan rumah pertama</b><small>Perbaikan, tambah daya listrik, keamanan rumah</small></span>${I.chev}</button>
          <button class="row-btn" data-act="siklus"><span class="ri">${I.users}</span><span><b>Tabungan untuk anak</b><small>Bonus siklus: mulai lagi dari tahap Rintis</small></span>${I.chev}</button>
        </div></div>
        <div class="spacer"></div>
      </div>`;
    },

    /* ----- Poin Rumah ----- */
    poin: () => {
      const val = S.points * 1.2;
      return `${topbar("Poin Rumah")}
      <div class="scroll">
        <div class="hero"><div class="eyebrow" style="color:var(--clay)">Harian Jadi Rumah</div>
          <div class="big-num" style="margin-top:6px">${S.points.toLocaleString("id-ID")} poin</div>
          <p>Setara ${rp(val)} kalau ditukar ke Dana Siap Akad (nilai tukar usulan 1,2x).</p></div>
        <div class="pad" style="margin-top:16px"><button class="btn btn-clay" style="width:100%" data-act="tukar">Tukar ke Dana Siap Akad</button></div>
        <div class="sec-title"><h3>Cara dapat poin</h3></div>
        <div class="pad"><div class="card">
          ${[["Bayar QRIS", "1 poin tiap Rp1.000", I.scan], ["Tagihan bulanan", "1 poin tiap Rp10.000", I.bolt], ["Gajian Mampir", "50 poin tiap gajian", I.coin], ["Setoran Dana Siap Akad", "1 poin tiap Rp10.000", I.lock], ["Misi mingguan", "20 sampai 100 poin", I.star]]
            .map(([t, s, ic]) => `<div class="mission"><span class="mi" style="background:var(--sand)">${ic}</span><span><b>${t}</b><small>${s}</small></span></div>`).join("")}
        </div></div>
        <p class="small-print">Aturan poin dan nilai tukar adalah usulan tim MIST dan perlu dikalibrasi dengan data BTN.</p>
      </div>`;
    },

    /* ----- QRIS simulation ----- */
    qris: () => {
      const cells = "111011111100101001101011101000110100111101011100001110110101011011100100011110111".split("");
      return `<div class="screen scanner" style="position:static;flex:1">
        <header class="topbar"><button class="icon-btn" style="background:rgba(255,255,255,.1);color:#fff;box-shadow:none" data-back aria-label="Kembali">${I.back}</button><h2>Bayar QRIS</h2></header>
        <div class="viewfinder">
          <div class="fake-qr">${cells.map(c => `<i class="${c === "0" ? "o" : ""}"></i>`).join("")}</div>
          <span class="vf-corner a"></span><span class="vf-corner b"></span><span class="vf-corner c"></span><span class="vf-corner d"></span><span class="vf-line"></span>
        </div>
        <p>Ini simulasi. Kamera tidak dipakai. Ketuk tombol di bawah untuk pura-pura memindai kode di warung contoh.</p>
        <div style="margin-top:auto;padding:20px"><button class="btn btn-clay" style="width:100%" data-act="scan">Pindai kode contoh</button></div>
      </div>`;
    },

    success: () => {
      const last = S.lastPay;
      return `<div class="screen success" style="position:static;flex:1">
        <div class="burst">${I.check}</div>
        <h1>Pembayaran berhasil</h1>
        <div class="amt">${rp(last.amount)} ke ${esc(last.merchant)}</div>
        <div class="gain">
          <div class="row"><span>Poin Rumah</span><b>+${last.pts} poin</b></div>
          <div class="row"><span>Langkah Rumah</span><b>${Math.round(S.lr)}%${last.lrUp ? " ▲" : ""}</b></div>
          <div class="row"><span>Misi hari ini</span><b>${last.mission}</b></div>
        </div>
        <p style="font-size:13px;opacity:.75;margin:18px 30px 0;line-height:1.5">Transaksi harian yang sama, tapi ujungnya rumah pertama.</p>
        <div style="margin-top:auto;padding:20px;width:100%;display:flex;gap:10px">
          <button class="btn" style="background:rgba(255,255,255,.1);color:var(--sand)" data-go="poin">Lihat poin</button>
          <button class="btn btn-clay" data-act="home">Selesai</button>
        </div>
      </div>`;
    },

    tagihan: () => `${topbar("Tagihan")}
      <div class="scroll"><div class="pad">
        <div class="card">${[["Listrik", "Token dan pascabayar"], ["Air", "PDAM"], ["Pulsa dan kuota", "Semua operator"], ["Internet dan TV", "Langganan rumah"], ["Iuran lingkungan", "Untuk penghuni perumahan"]]
          .map(([t, s]) => `<button class="row-btn" data-act="demo" data-t="Bayar ${t}"><span class="ri">${I.receipt}</span><span><b>${t}</b><small>${s}</small></span>${I.chev}</button>`).join("")}</div>
        <div class="card card-ink" style="margin-top:12px"><b>Tiap tagihan dapat Poin Rumah</b><p style="font-size:12.5px;opacity:.8;margin-top:4px;line-height:1.45">Atur sekali sebagai otomatis, lalu lupakan. Poinnya jalan terus.</p></div>
      </div></div>`,

    riwayat: () => `<header class="topbar"><h2 style="padding-left:6px">Riwayat</h2></header>
      <div class="scroll"><div class="pad"><div class="card">
        ${S.tx.map(t => `<div class="tx"><span class="ri">${t.a > 0 ? I.coin : t.t.startsWith("QRIS") ? I.scan : I.send}</span><span><b>${esc(t.t)}</b><small>${t.d}</small></span>
          <span class="r"><b class="${t.a > 0 ? "pos" : "neg"}">${t.a > 0 ? "+" : "-"}${rp(Math.abs(t.a))}</b>${t.p ? `<small>+${t.p} poin</small>` : ""}</span></div>`).join("")}
      </div><p class="small-print" style="padding:14px 4px">Semua transaksi adalah contoh.</p></div></div>${nav("riwayat")}`,

    akun: () => `<header class="topbar"><h2 style="padding-left:6px">Akun</h2></header>
      <div class="scroll"><div class="pad">
        <div class="card" style="display:flex;gap:12px;align-items:center">${av(S.persona).replace('class="av', 'style="width:52px;height:52px;border-radius:16px;display:grid;place-items:center;font-family:var(--serif);font-weight:700;font-size:22px" class="av')}
          <div><b style="font-size:16px">${PERSONAS[S.persona].first}</b><div style="font-size:12.5px;color:var(--muted)">${PERSONAS[S.persona].desc}</div><div style="margin-top:6px">${stageChip(S.persona)}</div></div></div>
        <div class="card" style="margin-top:12px;padding:4px 14px">
          <button class="row-btn" style="padding:14px 0" data-act="logout"><span class="ri">${I.users}</span><span><b>Ganti profil demo</b><small>Lihat tahap R, U, M, A, atau H</small></span>${I.chev}</button>
          <button class="row-btn" style="padding:14px 0" data-act="restart"><span class="ri">${I.play}</span><span><b>Ulang dari awal</b><small>Splash dan onboarding</small></span>${I.chev}</button>
          <button class="row-btn" style="padding:14px 0" data-act="about"><span class="ri">${I.info}</span><span><b>Tentang prototipe ini</b><small>Tim MIST · konsep program</small></span>${I.chev}</button>
        </div>
        <div class="card" style="margin-top:12px;display:flex;align-items:center;gap:12px">
          <img src="assets/bale-logo-konsep.png" alt="logo balé by BTN" style="width:44px;height:44px;border-radius:10px;border:1px solid var(--line)">
          <p style="font-size:12px;color:var(--ink-soft);line-height:1.5">Konsep program RUMAH untuk balé by BTN, dibuat tim peserta 23rd MIST IMCC FEB UI. Bukan aplikasi resmi BTN.</p>
        </div>
        <button class="btn btn-line" style="width:100%;margin-top:16px" data-act="logout"><img src="assets/kit/n-logout.png" alt="" style="width:22px;height:22px"> Keluar dari demo</button>
        <div class="spacer"></div>
      </div></div>${nav("akun")}`
  };

  /* feature card on home, per stage */
  const FEATURE_CARD = {
    R: () => featureCard("misi26", "st-R", "Misi 26 Hari", `${S.stamps} dari 26 stempel · hari ke-${S.stampDay}`, (S.stamps / 26) * 100, S.stampToday ? "Stempel hari ini sudah dapat" : "Nabung Rp2.000 untuk stempel hari ini"),
    U: () => featureCard("sewa", "st-U", "Dari Sewa ke Rumah", `Episode ${S.episodes} dari 6 selesai`, S.episodes / 6 * 100, "Lanjut: DP itu sebenarnya berapa"),
    M: () => featureCard("siapkpr", "st-M", "Setahun Siap KPR", `${rp(S.dana)} dari ${rpShort(S.danaTarget)}`, S.dana / S.danaTarget * 100, `Kunci Akad ${S.kunci} dari 12 setoran`),
    A: () => featureCard("ceksiap", "st-A", "Cek Siap KPR", `${S.cek.filter(x => x === true).length} dari 6 hal siap`, S.cek.filter(x => x === true).length / 6 * 100, "Status: hampir siap"),
    H: () => featureCard("rumahsaya", "st-H", "Rumah Saya", "Cicilan berikutnya 10 Jan · Rp1.120.000", S.rs90 / 3 * 100, `Rumah Saya 90 Hari: bulan ${S.rs90} dari 3`)
  };
  function featureCard(route, cls, title, line, pct, sub) {
    return `<div class="sec-title"><h3>Program tahapmu</h3></div>
      <div class="pad"><button class="card" style="width:100%;text-align:left" data-go="${route}">
        <div style="display:flex;justify-content:space-between;align-items:center"><span class="chip ${cls}">${title}</span>${I.chev}</div>
        <div style="font-weight:800;font-size:17px;margin:10px 0 8px">${line}</div>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <small style="display:block;margin-top:8px;color:var(--muted);font-size:12px">${sub}</small>
      </button></div>`;
  }

  function missionsFor(k) {
    const m = {
      R: [["Jajan pakai QRIS di kantin", "1 dari 1 hari ini", "+5", true, I.scan], ["Nabung Rp1.000 untuk stempel", "Misi 26 Hari", "+5", S.stampToday, I.coin], ["Tonton Kelas 30 Detik", "Episode baru", "+10", false, I.play]],
      U: [["Bayar sewa lewat aplikasi", "Sudah 1 Des", "+110", true, I.home], ["Top-up e-wallet", "Kampus Pass butuh 6 transaksi", "+10", true, I.wallet], ["Tonton episode 4", "Dari Sewa ke Rumah", "+20", false, I.play]],
      M: [["Bayar QRIS 3 kali minggu ini", "2 dari 3", "+30", false, I.scan], ["Setoran Dana Siap Akad", "Otomatis 26 Des", "+60", true, I.lock], ["Bayar tagihan listrik", "Jatuh tempo 20 Des", "+22", false, I.bolt]],
      A: [["Lengkapi Cek Siap KPR", "5 dari 6", "+100", false, I.check], ["Bayar QRIS 3 kali minggu ini", "3 dari 3", "+30", true, I.scan], ["Ikut kelas Rumah Bareng Komunitas", "Sabtu, 10.00", "+50", false, I.users]],
      H: [["Bayar dua tagihan rumah", "Rumah Saya 90 Hari", "+40", true, I.receipt], ["Belanja di warung komplek pakai QRIS", "2 dari 4 minggu ini", "+20", false, I.scan], ["Isi Bantalan Cicilan", "Target 3x cicilan", "+30", false, I.shield]]
    }[k];
    return m.map(([t, s, p, d, ic]) => `<div class="mission${d ? " done" : ""}"><span class="mi" style="background:${d ? "var(--sage-soft)" : "var(--sand)"};color:${d ? "var(--sage)" : "var(--ink)"}">${d ? I.check : ic}</span><span><b>${t}</b><small>${s}</small></span><span class="pts">${p}</span></div>`).join("");
  }

  function promosFor(k) {
    const all = {
      R: [["Kuota buat yang rajin nabung", "Hadiah stempel ke-13 dan ke-26", "#12A36B"], ["Kantin sekolahmu sudah bisa QRIS", "Cek daftar Sekolah Juara", "#1B2333"]],
      U: [["Sewa segini, cicilan segitu", "Simulasi 30 detik", "#0057FF"], ["Kampus Pass kuartal ini", "Benefit mitra bergilir", "#1B2333"]],
      M: [["Gajian? DP-mu nambah sendiri", "Atur sekali, jalan sendiri", "#E8131B"], ["Undian DP dibayarin", "Untuk penabung Dana Siap Akad aktif", "#1B2333"]],
      A: [["Kamu Bisa", "Nggak perlu nunggu mapan", "#E8131B"], ["Rumah Bareng Komunitas", "Kelas KPR bareng teman kantor", "#1B2333"]],
      H: [["Sekalian di sini", "Semua tagihan rumah di satu tempat", "#6B4BD6"], ["Tabungan anak", "Mulai siklus baru dari Rintis", "#1B2333"]]
    }[k];
    return all.map(([b, s, c]) => `<button class="promo" style="background:${c};color:#fff" data-act="demo" data-t="${esc(b)}"><b>${b}</b><small>${s}</small><span class="blob" style="background:#fff"></span></button>`).join("");
  }

  function greet() {
    const h = new Date().getHours();
    return h < 11 ? "pagi" : h < 15 ? "siang" : h < 18 ? "sore" : "malam";
  }

  /* ---------- simple finance (asumsi demo) ---------- */
  function annuity(principal, ratePa = 0.05, years = 20) {
    const r = ratePa / 12, n = years * 12;
    return principal * r / (1 - Math.pow(1 + r, -n));
  }
  function pvFromPayment(pmt, ratePa = 0.05, years = 20) {
    const r = ratePa / 12, n = years * 12;
    return pmt * (1 - Math.pow(1 + r, -n)) / r;
  }
  function simCicilan() {
    const harga = 175000000;
    return {harga, cicilan: annuity(harga * 0.99)};
  }
  function gajiCalc(g) {
    const cicilan = g / 3;
    const plafon = pvFromPayment(cicilan);
    const subsidi = plafon <= 185000000;
    const harga = subsidi ? plafon / 0.99 : plafon / 0.9;
    const dana = subsidi ? harga * 0.01 + harga * 0.04 : harga * 0.1 + harga * 0.04;
    return {cicilan, lo: harga * 0.9, hi: harga * 1.1, subsidi, dana};
  }

  /* ---------- sheet ---------- */
  function sheet(html) {
    sheetRoot.innerHTML = `<div class="sheet-bg" data-act="close-sheet"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  }
  function closeSheet() { sheetRoot.innerHTML = ""; }

  /* ---------- actions ---------- */
  const ACTS = {
    "onb-next": () => { S.onb = Math.min(2, S.onb + 1); render(); },
    pick: el => { S.pick = el.dataset.k; render(); },
    login: () => { loadPersona(S.pick); S.hist = []; go("home", {replace: true}); toast(`Masuk sebagai ${PERSONAS[S.pick].first} (demo)`); },
    logout: () => { S.hist = []; S.pick = S.persona; go("login", {replace: true}); },
    restart: () => { S.hist = []; S.onb = 0; go("splash", {replace: true}); },
    home: () => { S.hist = []; go("home", {replace: true}); },
    hide: () => { S.hide = !S.hide; render(); },
    demo: el => sheet(`<h3>${esc(el.dataset.t || "Fitur")}</h3><p>Menu ini ada di aplikasi sungguhan dan tidak dibuat ulang di prototipe. Fokus prototipe ada di Langkah Rumah, Poin Rumah, dan program tiap tahap.</p><button class="btn btn-primary" style="width:100%;margin-top:16px" data-act="close-sheet">Oke</button>`),
    notif: () => sheet(`<h3>Notifikasi</h3>
      <div class="mission"><span class="mi st-M">${I.coin}</span><span><b>Gaji masuk, DP ikut nambah</b><small>Setoran otomatis ke Dana Siap Akad berhasil.</small></span></div>
      <div class="mission"><span class="mi st-A">${I.star}</span><span><b>+30 Poin Rumah</b><small>Misi QRIS minggu ini hampir selesai.</small></span></div>
      <div class="mission"><span class="mi st-U">${I.info}</span><span><b>Ini prototipe</b><small>Notifikasi di sini contoh, tidak ada yang dikirim.</small></span></div>`),
    "close-sheet": () => closeSheet(),
    stamp: () => {
      S.stamps = Math.min(26, S.stamps + 1); S.stampToday = true; S.balance -= 2000; S.points += 5; S.lr = Math.min(100, S.lr + 1);
      S.tx.unshift({t: "Nabung Misi 26 Hari", d: "Baru saja", a: -2000, p: 5});
      render(); toast(S.stamps === 13 ? "Stempel ke-13! Voucher makan siap diambil" : `Stempel ke-${S.stamps} didapat · +5 Poin Rumah`);
    },
    ep: el => {
      const i = +el.dataset.i;
      if (i < S.episodes) return toast("Episode ini sudah kamu tonton");
      if (i > S.episodes) return toast("Tonton episode sebelumnya dulu");
      S.episodes++; S.points += 20; render(); toast(`Episode ${i + 1} selesai · +20 Poin Rumah`);
    },
    auto: el => { const k = el.dataset.k; S.auto[k] = !S.auto[k]; render(); toast(S.auto[k] ? "Diatur otomatis (demo)" : "Dimatikan (demo)"); },
    tg: el => {
      const k = el.dataset.k; S.tagihan[k] = !S.tagihan[k];
      render(); toast(S.tagihan[k] ? "Tagihan diatur otomatis · dapat Poin Rumah" : "Tagihan dimatikan");
    },
    settarget: () => {
      const r = gajiCalc(S.gaji); S.danaTarget = Math.round(r.dana / 100000) * 100000;
      toast(`Target Dana Siap Akad jadi ${rpShort(S.danaTarget)}`); go("siapkpr");
    },
    ajukan: () => sheet(`<h3>Ajukan KPR</h3><p>Di aplikasi sungguhan, langkah ini membuka pengajuan KPR dengan data Cek Siap KPR terisi. Di prototipe berhenti di sini, dan tidak ada data yang dikirim.</p><button class="btn btn-primary" style="width:100%;margin-top:16px" data-act="close-sheet">Mengerti</button>`),
    tukar: () => {
      if (S.points < 100) return toast("Minimal 100 poin untuk ditukar");
      const v = S.points * 1.2; S.dana += v; S.tx.unshift({t: "Tukar Poin Rumah ke Dana Siap Akad", d: "Baru saja", a: v, p: 0});
      S.points = 0; render(); toast(`${rp(v)} masuk ke Dana Siap Akad (demo)`);
    },
    siklus: () => sheet(`<h3>Bonus siklus</h3><p>Saat anak masuk usia sekolah, orang tua bisa membukakan tabungan pelajar dengan persetujuan orang tua. Anak lalu memulai tahap Rintis, dan siklus RUMAH berulang.</p><button class="btn btn-primary" style="width:100%;margin-top:16px" data-act="close-sheet">Oke</button>`),
    about: () => sheet(`<h3>Tentang prototipe ini</h3>
      <p>Prototipe yang bisa diklik untuk RUMAH balé, konsep fitur di dalam aplikasi balé by BTN, dengan program Rintis, Upgrade, Menabung, Akad, Huni, dan Harian Jadi Rumah. Dibuat tim peserta 23rd MIST IMCC FEB UI sebagai bahan paper.</p>
      <p>Tampilan dibuat sendiri oleh tim dan bukan tampilan aplikasi resmi. Semua nama, saldo, rekening, dan angka adalah contoh. Program dan angka berstatus usulan tim dan perlu dikalibrasi.</p>
      <p>Prototipe tidak meminta atau menyimpan data apa pun, tidak memakai kamera, dan tidak terhubung ke server.</p>
      <button class="btn btn-primary" style="width:100%;margin-top:16px" data-act="close-sheet">Tutup</button>`),
    scan: () => {
      const merchants = {R: ["Kantin Bu Tini", 12000], U: ["Fotokopi Pojok Kampus", 9500], M: ["Nasi Uduk Mas Ari", 23000], A: ["Kopi Teman Siang", 28000], H: ["Warung komplek Bu Sri", 46000]};
      const [m, a] = merchants[S.persona];
      sheet(`<h3>Konfirmasi pembayaran</h3>
        <div class="card" style="margin-top:12px;box-shadow:none;background:var(--sand)">
          <div class="kv"><span>Ke</span><b>${m}</b></div><div class="kv"><span>Jumlah</span><b>${rp(a)}</b></div>
          <div class="kv"><span>Dari</span><b>Rekening contoh</b></div><div class="kv"><span>Poin Rumah</span><b style="color:var(--sage)">+${Math.round(a / 1000)} poin</b></div></div>
        <p style="font-size:12px">Simulasi. Tidak ada PIN dan tidak ada uang yang berpindah.</p>
        <button class="btn btn-clay" style="width:100%;margin-top:14px" data-act="pay" data-m="${esc(m)}" data-a="${a}">Bayar ${rp(a)}</button>`);
    },
    pay: el => {
      const a = +el.dataset.a, m = el.dataset.m, pts = Math.round(a / 1000);
      const before = S.lr;
      S.balance -= a; S.points += pts; S.lr = Math.min(100, +(S.lr + 0.5).toFixed(1));
      S.tx.unshift({t: "QRIS · " + m, d: "Baru saja", a: -a, p: pts});
      S.lastPay = {amount: a, merchant: m, pts, lrUp: S.lr > before, mission: S.persona === "R" ? "Jajan QRIS selesai" : "Misi QRIS +1"};
      closeSheet(); S.hist = ["home"]; go("success", {replace: true});
    }
  };

  /* ---------- events ---------- */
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
    const y = app.querySelector(".scroll") ? app.querySelector(".scroll").scrollTop : 0;
    render(); const sc = app.querySelector(".scroll"); if (sc) sc.scrollTop = y;
    const again = app.querySelector(`[data-input="${t.dataset.input}"]`); if (again) again.focus();
    app.querySelector(".screen").style.animation = "none";
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });

  render();
})();
