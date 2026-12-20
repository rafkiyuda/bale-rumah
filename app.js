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
    percent: sv('<circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/><path d="M18 6L6 18"/>', 2.2),
    building: sv('<path d="M5 20V6l7-3v17M12 9h7v11M8 8h1M8 12h1M8 16h1M15 13h1M15 17h1M3 20h18"/>', 2),
    shield: sv('<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>', 2.1),
    users: sv('<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.5-3 2.7-5 5.5-5s5 2 5.5 5"/><circle cx="17" cy="9" r="2.3"/><path d="M16 14.2c2.4.2 4 1.9 4.5 4.8"/>', 2),
    wrench: sv('<path d="M15 4a4.5 4.5 0 0 0-4.3 5.8L4 16.5 7.5 20l6.7-6.7A4.5 4.5 0 0 0 20 9l-2.8 2.8-3-.5-.5-3L16.5 5.5A4.5 4.5 0 0 0 15 4z"/>', 2),
    phone: sv('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>', 2.2),
    signal: sv('<path d="M5 19v-3M9.5 19v-6M14 19V9M18.5 19V5"/>', 2.6),
    star: sv('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9z"/>', 2),
    flow: sv('<path d="M3.5 17l5-5 4 3.5 7.5-8"/><path d="M15 7.5h5v5"/>', 2.4),
    inbox: sv('<path d="M4 13.5l2-8h12l2 8v5H4z"/><path d="M4 13.5h4.5l1 2h5l1-2H20M12 3.5v7M9.5 8l2.5 2.5L14.5 8"/>', 2),
    receipt: sv('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>', 2),
    event: sv('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14.5h3"/>', 2),
    sprout: sv('<path d="M12 21v-8"/><path d="M12 13c0-4 3-6 7-6 0 4-3 6-7 6z"/><path d="M12 15c0-3-2.5-5-6-5 0 3 2.5 5 6 5z"/>', 2.1),
    cap: sv('<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5V16c3 2 8 2 11 0v-4.5M21.5 9.5v5"/>', 2),
    coins: sv('<ellipse cx="12" cy="6" rx="6" ry="2.5"/><path d="M6 6v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6M6 10v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4M6 14v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4"/>', 1.9),
    sign: sv('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M9.5 16.5c1-1.5 2-1.5 2.5 0s1.5 1.5 2.5-.5"/>', 2),
    door: sv('<path d="M6 21V4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21M3.5 21h17"/><circle cx="14.5" cy="12.5" r=".9"/>', 2.1),
    lock: sv('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>', 2.2),
    layers: sv('<path d="M12 4l9 4.5-9 4.5-9-4.5z"/><path d="M3 13l9 4.5 9-4.5"/>', 2),
    brick: sv('<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 9.7h18M3 14.3h18M9 5v4.7M15 9.7v4.6M9 14.3V19"/>', 1.9),
    roof: sv('<path d="M2.5 12.5L12 4l9.5 8.5"/><path d="M5.5 10v2.5M18.5 10v2.5"/>', 2.3),
    wallet: sv('<rect x="3.5" y="6.5" width="17" height="13" rx="2.5"/><path d="M16 13h2M3.5 10h17M7 6.5l8-3"/>', 2.2),
    coin: sv('<circle cx="12" cy="12" r="8"/><path d="M14.5 9.2c-.6-.8-1.5-1.2-2.6-1.2-1.5 0-2.6.8-2.6 2s1.1 1.6 2.6 2c1.6.4 2.8.9 2.8 2.2s-1.2 2.1-2.8 2.1c-1.2 0-2.2-.5-2.8-1.3M12 6.5v11"/>', 2),
    send: sv('<path d="M4 12l16-8-6 16-2.5-6.5z"/>', 2.2),
    calc: sv('<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>', 2.2),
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
    R: {first: "Raka", full: "RAKA PRATAMA PUTRA", ini: "RP", age: 16, desc: "16 tahun, kelas 11 SMK", acct: "0000-2026-0001-1", balance: 186500, lr: 9, points: 140, feature: "misi26", income: 600000},
    U: {first: "Alya", full: "ALYA SALSABILA RAHMA", ini: "AS", age: 20, desc: "20 tahun, mahasiswa, menyewa", acct: "0000-2026-0002-2", balance: 1240000, lr: 24, points: 620, feature: "sewa", income: 1500000},
    M: {first: "Nadia", full: "NADIA PUTRI LESTARI", ini: "NP", age: 24, desc: "24 tahun, karyawan baru", acct: "0000-2026-0003-3", balance: 4250000, lr: 47, points: 1380, feature: "siapkpr", income: 5800000},
    A: {first: "Bima", full: "BIMA ADITYA NUGRAHA", ini: "BA", age: 27, desc: "27 tahun, siap ajukan KPR", acct: "0000-2026-0004-4", balance: 6730000, lr: 78, points: 2410, feature: "ceksiap", income: 8200000},
    H: {first: "Dimas", full: "DIMAS ARYA WIBOWO", ini: "DA", age: 31, desc: "31 tahun, baru terima kunci", acct: "0000-2026-0005-5", balance: 3115000, lr: 100, points: 3050, feature: "rumahsaya", income: 9500000}
  };
  const fun = (n, cls = "fi") => `<img class="${cls}" src="assets/fun/${n}.webp" alt="">`;
  const banner = n => `<div class="pad" style="margin-top:12px"><img class="fhero" src="assets/fun/${n}.webp" alt=""></div>`;
  const AV = {R: "av-raka", U: "av-alya", M: "av-nadia", A: "av-bima", H: "av-dimas"};
  /* Ikon fun hanya untuk segmen Gen Z (tahap R, U, M). Segmen milenial (A, H) memakai ikon balé biasa. */
  const GEN = {R: "z", U: "z", M: "z", A: "m", H: "m"};
  const isZ = (k = S.persona) => GEN[k] === "z";
  const ico = (funName, normal, cls) => isZ() ? fun(funName, cls) : normal;
  const avatar = (k, size = 40) => isZ(k)
    ? `<img class="avimg" src="assets/fun/${AV[k]}.webp" alt="" style="width:${size}px;height:${size}px">`
    : `<span class="av" style="width:${size}px;height:${size}px">${PERSONAS[k].ini}</span>`;
  /* ikon tahap: gambar fun untuk persona Gen Z dan di layar pilih profil; gaya balé biasa di dalam aplikasi untuk persona milenial */
  const STAGE_GLYPH = {R: ["teal", "sprout"], U: ["blue", "cap"], M: ["purple", "coins"], A: ["pink", "sign"], H: ["amber", "door"]};
  const stageIcon = (k, forceFun = false) => forceFun || isZ()
    ? `<span class="gico gfun" title="Tahap ${k}"><img src="assets/fun/tahap-${k.toLowerCase()}.webp" alt="${k}"></span>`
    : `<span class="gico gnorm" title="Tahap ${k}"><img src="assets/normal/tahap-${k.toLowerCase()}.webp" alt="${k}"></span>`;
  const nimg = n => `<img class="ai fic" src="assets/normal/${n}.webp" alt="">`;
  const fic = (funName, normal) => ico(funName, normal, "ai fic");

  /* ---------- state (memori tab saja) ---------- */
  const S = {
    route: "splash", hist: [], persona: "M", pick: "M", onb: 0, hide: true, card: 0,
    balance: 0, points: 0, lr: 0,
    stamps: 11, stampDay: 14, stampToday: false, decor: {surat: 1}, rmView: null, rmPan: null, rmAnim: null, rmPanned: false,
    dana: 7420000, danaTarget: 12000000, kunci: 7,
    auto: {gajian: true, dana: true, tagihan: false},
    episodes: 3, sewa: 1100000, gaji: 5800000,
    cek: [true, true, true, true, "half", false],
    tagihan: {listrik: true, air: true, ipl: false, internet: false},
    bantalan: 1350000, rs90: 2,
    ak: {mode: "tahun", filter: "semua", sisih: false, m: 11},
    tx: [],
    tf: {to: 0, amt: 100000}, beliTab: "pulsa",
    extra: {}, friends: [["Tia", 9]], kelas: [false, false, false], quiz: null, kpr: null,
    calc: null, chat: [], aiReady: null
  };
  function loadPersona(k) {
    const p = PERSONAS[k];
    S.persona = k; S.balance = p.balance; S.points = p.points; S.lr = p.lr; S.hide = true; S.card = 0;
    S.gaji = k === "A" ? 8200000 : 5800000;
    S.ak = {mode: "tahun", filter: "semua", sisih: false, m: 11};
    S.tx = baseTx(k);
    S.dana = k === "A" ? 28500000 : 7420000; S.danaTarget = k === "A" ? 27000000 : 12000000;
    S.calc = calcDefaults(k); S.chat = []; S.kpr = null; S.extra = {};
  }
  function baseTx(k) {
    const common = [
      {t: "QRIS · Kopi Teman Pagi", d: "Hari ini, 07.42", a: -18000, p: 18},
      {t: "Top-up e-wallet", d: "Kemarin, 19.10", a: -100000, p: 10}
    ];
    const by = {
      R: [{t: "Nabung Misi 26 Hari", d: "Kemarin, 15.05", a: -1000, p: 5}, {t: "QRIS · Kantin sekolah", d: "Kemarin, 10.12", a: -12000, p: 12}, {t: "Uang saku masuk", d: "Senin, 06.30", a: 150000, p: 0}],
      U: [{t: "Bayar sewa hunian", d: "1 Des, 09.00", a: -1100000, p: 110}, {t: "QRIS · Fotokopi kampus", d: "Kemarin, 13.20", a: -7500, p: 8}, {t: "Kiriman masuk", d: "28 Nov, 08.00", a: 1500000, p: 0}],
      M: [{t: "Gaji masuk", d: "25 Nov, 07.00", a: 5800000, p: 0}, {t: "Autodebet ke Dana Siap Akad", d: "26 Nov, 07.01", a: -600000, p: 60}, {t: "Tagihan listrik", d: "26 Nov, 20.15", a: -215000, p: 22}],
      A: [{t: "Gaji masuk", d: "25 Nov, 07.00", a: 8200000, p: 0}, {t: "Autodebet ke Dana Siap Akad", d: "26 Nov, 07.01", a: -1000000, p: 100}, {t: "Tagihan internet", d: "26 Nov, 21.00", a: -330000, p: 33}],
      H: [{t: "Cicilan KPR", d: "10 Des, 06.00", a: -1120000, p: 0}, {t: "Iuran lingkungan", d: "10 Des, 06.01", a: -75000, p: 8}, {t: "QRIS · Warung komplek", d: "Kemarin, 18.40", a: -42000, p: 42}]
    };
    return [...common, ...by[k]];
  }
  /* ---------- kalkulator rumah: baca riwayat transaksi contoh ---------- */
  function riwayat(k) {
    const yr = akYear(k), n = yr.length;
    const masuk = yr.reduce((a, d) => a + d.in, 0) / n;
    const keluar = yr.reduce((a, d) => a + d.out, 0) / n;
    const tabungRumah = {R: 28000, U: 0, M: 600000, A: 1000000, H: 0}[k];
    const biayaRumah = {R: 0, U: S.sewa, M: 0, A: 0, H: 1120000}[k];
    const rutin = Math.max(0, keluar - tabungRumah - biayaRumah);
    const punya = {R: S.stamps * 1000, U: S.points * 1.2, M: S.dana, A: S.dana, H: S.bantalan}[k];
    return {masuk, keluar, rutin, tabungRumah, biayaRumah, punya};
  }
  const r5 = (v, step = 50000) => Math.round(v / step) * step;
  function calcDefaults(k) {
    const h = riwayat(k), p = PERSONAS[k];
    return {
      age: p.age, gaji: k === "R" || k === "U" ? 4500000 : r5(h.masuk, 100000), biaya: r5(h.rutin), lain: {R: 0, U: 0, M: 0, A: 450000, H: 1120000}[k],
      harga: {R: 175000000, U: 175000000, M: 185000000, A: 270000000, H: 300000000}[k], dp: {R: 1, U: 1, M: 5, A: 5, H: 10}[k], tenor: 20
    };
  }
  const BULAN_SKRG = 11, TAHUN_SKRG = 2026;
  function hitung(c, k = S.persona) {
    const h = riwayat(k);
    const subsidi = c.harga <= 185000000 && c.gaji <= 8000000;
    const dp = subsidi ? c.dp : Math.max(5, c.dp);
    const bunga = subsidi ? 0.05 : 0.08;
    const usiaMulai = Math.max(c.age, 21);
    const maxTenor = clamp(Math.floor((65 - usiaMulai) / 5) * 5, 5, 30);
    const tenor = Math.min(c.tenor, maxTenor);
    const pokok = c.harga * (1 - dp / 100);
    const cicilan = annuity(pokok, bunga, tenor);
    const rasio = (cicilan + c.lain) / Math.max(c.gaji, 1);
    const status = rasio <= 0.3 ? ["Aman", "ok"] : rasio <= 0.4 ? ["Mepet", "warn"] : ["Berat", "bad"];
    const cicilanMax = Math.max(0, c.gaji * 0.3 - c.lain);
    const hargaMax = pvFromPayment(cicilanMax, bunga, tenor) / (1 - dp / 100);
    const danaAwal = c.harga * dp / 100 + c.harga * (subsidi ? 0.02 : 0.04);
    const sisa = k === "R" || k === "U" ? h.masuk - c.biaya - (k === "U" ? S.sewa : 0) : c.gaji - c.biaya - c.lain;
    const nabung = Math.max(0, r5(sisa * 0.6));
    const kurang = Math.max(0, danaAwal - h.punya);
    const bulanDana = kurang === 0 ? 0 : nabung > 0 ? Math.ceil(kurang / nabung) : Infinity;
    const bulanUsia = Math.max(0, Math.ceil((21 - c.age) * 12));
    const bulan = Math.max(bulanDana, bulanUsia);
    const t = BULAN_SKRG + (isFinite(bulan) ? bulan : 0);
    const siap = isFinite(bulan) ? `${MONTHS[t % 12]} ${TAHUN_SKRG + Math.floor(t / 12)}` : "belum terhitung";
    const usiaAkad = isFinite(bulan) ? Math.floor(c.age + bulan / 12) : null;
    return {h, subsidi, dp, bunga, maxTenor, tenor, cicilan, rasio, status, cicilanMax, hargaMax, danaAwal, sisa, nabung, kurang, bulan, bulanUsia, siap, usiaAkad, usiaLunas: usiaAkad === null ? null : usiaAkad + tenor};
  }
  function jawabLokal(q, r, c) {
    const t = q.toLowerCase();
    if (/cepat|kapan|lama/.test(t)) return `Sekarang perkiraan siapmu ${r.siap}. Biar lebih cepat: naikkan setoran ke ${rpShort(r.nabung + 300000)} per bulan, tukar Poin Rumah ke Dana Siap Akad, atau turunkan target rumah ke sekitar ${rpShort(Math.min(c.harga, r.hargaMax))}.`;
    if (/subsidi|komersial|flpp/.test(t)) return r.subsidi ? `Dengan harga ${rpShort(c.harga)} dan gaji ${rpShort(c.gaji)}, simulasi ini masuk kisaran rumah subsidi (asumsi demo: bunga tetap 5%, DP mulai 1%). Syarat resminya tetap perlu dicek saat pengajuan.` : `Simulasi ini masuk KPR komersial, karena harga di atas Rp185 jt atau gaji di atas Rp8 jt (asumsi demo). Bunganya diasumsikan 8% dan DP minimal 5%.`;
    if (/cicilan|bulan|rasio|berat|aman/.test(t)) return `Cicilanmu sekitar ${rp(r5(r.cicilan, 1000))} per bulan. Ditambah cicilan lain, totalnya ${Math.round(r.rasio * 100)}% dari gaji. Batas aman yang dipakai di sini 30%, jadi statusnya ${r.status[0].toLowerCase()}.`;
    if (/rumah apa|harga|maksimal|mampu/.test(t)) return `Dengan cicilan paling banyak 30% gaji, rumah yang aman untukmu sekitar ${rpShort(r.hargaMax)} dengan DP ${r.dp}% dan tenor ${r.tenor} tahun.`;
    return `Ringkasnya: rumah ${rpShort(c.harga)}, cicilan ${rp(r5(r.cicilan, 1000))} per bulan (${r.status[0].toLowerCase()}), dana awal ${rpShort(r.danaAwal)}, perkiraan siap ${r.siap}. Tanya soal cicilan, subsidi, atau cara biar lebih cepat.`;
  }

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
    if (r === "misi26" && S.route !== r) S.rmView = null;
    S.route = r; closeSheet(); render(back);
  }
  function goBack() { S.route = S.hist.pop() || "home"; render(true); }
  function render(back = false, keepScroll = false) {
    const prev = app.querySelector(".scroll"), y = prev ? prev.scrollTop : 0;
    const fn = SCREENS[S.route] || SCREENS.home;
    app.innerHTML = `<section class="screen${back ? " back" : ""}${keepScroll ? " still" : ""}" data-route="${S.route}">${fn()}</section>`;
    const sc = app.querySelector(".scroll"); if (sc) sc.scrollTop = keepScroll ? y : 0;
    if (keepScroll) app.querySelector(".screen").style.animation = "none";
    if (S.route === "misi26") initRm();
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
  const onbArt = i => `<img class="hero onb-img" src="assets/fun/${["onb-1-harian", "onb-2-harian-jadi-rumah", "onb-3"][i]}.webp" alt="">`;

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
        <button class="atur" data-act="atur">${I.pen} Atur</button>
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
      R: [[gi("teal", "26"), "Nabung Misi 26 Hari", "Rp1.000 tiap hari", true, "misi26"]],
      U: [[gi("red", "house"), "Bayar sewa hunian", rp(S.sewa) + " · tiap tanggal 1", true, "sewa"]],
      M: [[fic("ic-gajian", gi("blue", "inbox")), "Gajian Mampir", "Gaji dari bank lain · tanggal 25", S.auto.gajian, "siapkpr"],
          [gi("purple", "key"), "Setoran Dana Siap Akad", rp(600000) + " · tanggal 26", S.auto.dana, "siapkpr"],
          [asset("m-pembayaran"), "Tagihan listrik", "Sekitar Rp215.000 · tanggal 20", S.auto.tagihan, "siapkpr"]],
      A: [[gi("purple", "key"), "Setoran Dana Siap Akad", rp(1000000) + " · tanggal 26", true, "ceksiap"]],
      H: [[gi("amber", "house"), "Cicilan KPR", rp(1120000) + " · tanggal 10", true, "rumahsaya"],
          [asset("m-pembayaran"), "Tagihan rumah", `${Object.values(S.tagihan).filter(Boolean).length} dari 4 otomatis`, true, "rumahsaya"]]
    }[k];
    Object.entries(S.extra).forEach(([key, on]) => { const x = EXTRA_AUTO[key]; if (x && on) rows.push([x[2](), x[0], x[1], true, x[3]]); });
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
          <button class="pts-pill" data-go="poin" data-tour="poin-pill">${ptsHex()} ${S.points.toLocaleString("id-ID")} <small>Poin</small> ${I.chev}</button>
          ${homeCards(k)}
        </div>
        <div class="hsheet">
          <div class="wcard">
            <div class="wc-head"><img src="assets/kit/n-home.png" alt=""><b>Transaksi BulananKu</b><button class="lihat" data-go="${p.feature}">Lihat Semua <span class="cbtn">${I.right}</span></button></div>
            <div style="margin-top:6px">${autoList(k)}</div>
            <div class="empty" style="margin-top:4px"><button data-act="addauto">Tambah Transaksi Otomatis</button></div>
          </div>
          <div class="wcard"><div class="menu">
            <button data-go="transfer">${ico("ic-transfer", asset("m-transfer"))}Transfer</button>
            <button data-go="tagihan">${ico("ic-pembayaran", asset("m-pembayaran"))}Pembayaran</button>
            <button data-go="beli" data-tab="pulsa">${ico("ic-pembelian", asset("m-pembelian"))}Pembelian</button>
            <button data-go="beli" data-tab="ewallet">${ico("ic-topup", nimg("topup"))}Top-up</button>
            <button data-go="poin">${ico("ic-poin", asset("m-poin"))}Bale Poin</button>
            <button data-go="pinjaman">${ico("ic-pinjaman", nimg("pinjaman"))}Pinjaman</button>
            <button data-go="journey" data-tour="menu-rumah"><span class="new">BARU</span>${ico("ic-rumah", nimg("rumah"))}RUMAH</button>
            <button data-act="semua">${ico("ic-lainnya", asset("m-semua"))}Semua Menu</button>
          </div></div>
          <button class="bn bn-rumah" data-go="journey"><span class="bn-copy"><span class="tag">FITUR BARU</span><b>RUMAH balé</b><p>Transaksi harianmu, ujungnya rumah pertama.</p></span><img class="hero" src="assets/img/rumah-hero.webp" alt=""></button>
          <button class="bn" data-go="pinjaman"><span class="bn-copy"><img src="assets/kit/logo-pinjam-putih.png" alt="balé pinjam"><p>Solusi finansial untuk wujudkan rencana besarmu</p></span><span class="cw">${I.right}</span></button>

          <div class="stitle"><h3>Langkah Rumah</h3><button data-go="journey">Lihat tahap <span class="cbtn">${I.right}</span></button></div>
          <button class="wcard" data-go="journey" data-tour="langkah">
            <div class="lr">${house(S.lr)}<div>${stageChip(k)}<h4>${st.tag}</h4><p>${st.next}</p></div></div>
            <div class="lr-stages">${ORDER.map(x => `<span class="${x === k ? "now" : ORDER.indexOf(x) < ORDER.indexOf(k) ? "done" : ""}">${x}</span>`).join("")}</div>
          </button>
          ${FEATURE_CARD[k]()}
          <div class="stitle"><h3>Harian Jadi Rumah</h3><button data-go="poin">${S.points.toLocaleString("id-ID")} poin <span class="cbtn">${I.right}</span></button></div>
          <div class="wcard" data-tour="misi" style="padding-top:6px;padding-bottom:6px">${missionsFor(k)}</div>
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
          <div class="pad" style="margin-top:22px"><div class="card rumah-tip" data-tour="ke-rumah">${ico("arus-kas-rumah", gi("navy", "flow"), "fi big")}<div><b>Ke rumah tahun ini: ${rpShort(toRumah * 12)}</b><p>Bagian dari pengeluaranmu yang mengalir ke ${k === "H" ? "cicilan dan tagihan rumah" : k === "U" ? "sewa hunian" : k === "R" ? "tabungan Misi 26 Hari" : "Dana Siap Akad"}. Fitur ini usulan RUMAH balé.</p></div></div></div>
          <div class="pad"><p style="font-size:14px;font-weight:600;color:#A9B9D4;margin:20px 0 14px">Arus Kas</p>
          ${yr.slice().reverse().slice(0, 3).map((d, i) => `<div class="mcard"><div class="h">${I.calFill} ${MONTHS_FULL[11 - i]} - 2026</div>
            <div class="v"><span><i class="arr in">↓</i>${rpk(d.in)}</span><span><i class="arr out">↑</i>${rpk(d.out)}</span></div></div>`).join("")}
          <button class="btn btn-line" style="margin-top:16px" data-go="riwayat">Lihat riwayat transaksi</button></div>`;
      } else {
        const d = yr[a.m], f = a.mode === "tanggal" ? .24 : 1;
        const vin = Math.round(d.in * f / 1000) * 1000, vout = Math.round(d.out * f / 1000) * 1000;
        const cats = akCats(k, vout, f), src = akSrc(k).map(([n, x], i) => [n, Math.round(vin * x / 1000) * 1000, ["#2E9E57", "#7CC48A", "#BFE8C9"][i]]);
        const parts = a.filter === "pendapatan" ? src : a.filter === "pengeluaran" ? cats.map((c, i) => [c[0], c[1], CAT_COLORS[i], c[2]]) : [["Pendapatan", vin, "#2E9E57"], ["Pengeluaran", vout, "#D9433C"]];
        const tot = parts.reduce((s, x) => s + x[1], 0) || 1;
        const range = a.mode === "tanggal" ? `14 ${MONTHS_FULL[a.m]} 2026 - 20 ${MONTHS_FULL[a.m]} 2026` : `${MONTHS_FULL[a.m]} 2026`;
        const sisih = Math.round(vout * .05 / 50000) * 50000 || 50000;
        body = `<div class="ak-panel" style="padding-top:0"><p class="lbl2" style="margin-top:0">${a.mode === "tanggal" ? "Pilih Tanggal" : "Pilih Bulan"}</p>
            <button class="datef" data-act="pickmonth">${range}${I.cal}</button></div>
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
          <button class="acct" data-act="pickacct">${avatar(k, 42)}<span style="min-width:0"><b>${p.full}</b><small>Tabungan contoh - ${p.acct.replace(/-/g, " ")}</small></span>${I.down}</button>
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
        A: "Kamu Bisa · Kalkulator Rumah · Cek Siap KPR · Voucher Akad",
        H: "Rumah Saya · Sekalian di sini · Bantalan Cicilan"
      };
      return `${topbar("RUMAH balé")}
      <div class="scroll">
        ${banner("hero-rumah")}
        <div class="lead" style="display:flex;gap:10px;align-items:center;padding-right:8px">
          <div style="flex:1"><div class="eyebrow">Langkah Rumah</div><h1>${Math.round(S.lr)}% menuju rumah pertama</h1>
          <p>Riwayat transaksi harianmu ikut dibawa sampai pengajuan KPR.</p>
          <div class="bar" style="margin-top:12px"><i style="width:${S.lr}%"></i></div></div>
          <img src="assets/img/rumah-hero.webp" alt="" style="width:120px;height:auto;flex:none">
        </div>
        ${sec("Lima tahap", `<span>Ketuk untuk melihat</span>`)}
        <div class="journey" data-tour="tahap">${ORDER.map((x, i) => `<div class="jstep${x === k ? " now" : ""}${i > ki ? " locked" : ""}">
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
      const left = 30 - S.stampDay, lv = levelOf(S.stamps);
      return `${topbar("Misi 26 Hari")}
      <div class="scroll">
        ${lead("Sekolah Juara", "Bangun rumahmu, satu stempel sehari", "Nabung mulai Rp1.000 sehari dapat satu stempel. Tiap stempel menambah satu bagian rumah. Ada 30 hari, jadi boleh bolong 4 hari.", stageChip("R"))}
        <div class="pad" style="margin-top:16px"><div class="card rm-card" data-tour="stempel">
          <div class="rm-wrap">${rumahScene(S.stamps, {live: true, anim: true})}
            <div class="rm-hud"><span class="rm-count"><i>${S.stamps}</i>/26 stempel</span><span class="rm-day">Hari ${S.stampDay} dari 30 · sisa ${left} hari</span></div>
          </div>
          <div class="rm-now">${S.rmView != null && S.rmView !== rmIdx(S.stamps) ? `<b>Pratinjau tahap ${RM_NAMES[S.rmView]}</b><small>${S.rmView < rmIdx(S.stamps) ? "Tahap ini sudah kamu lewati." : "Kumpulkan stempel untuk membuka tahap ini."} <button class="linkbtn" data-act="rm-home">Lihat rumahku</button></small></div><div hidden>` : ""}<b>${S.stamps >= 26 ? "Rumahmu sudah jadi!" : `Sedang membangun: ${lv[0]}`}</b><small>${S.stamps >= 26 ? "Hadiah utama siap diambil." : `${lv[2] - S.stamps + 1} stempel lagi sampai ${lv[0].toLowerCase()} selesai. Hiasan rumah terbuka tiap beberapa stempel, ketuk untuk memasangnya.`}</small></div>
          <div class="rm-levels">${LEVELS.map(([t, a, b, g], i) => {
            const got = clamp(S.stamps - a + 1, 0, b - a + 1), tot = b - a + 1, done = got === tot, locked = S.stamps < a - 1 && !done, now = !done && !locked;
            const gift = [1, 13, 26].filter(x => x >= a && x <= b)[0];
            const viewing = S.rmView === i + 1;
            return `<button class="rm-lv${done ? " done" : ""}${locked ? " locked" : ""}${now ? " now" : ""}${viewing ? " view" : ""}" data-act="rm-view" data-i="${i + 1}" aria-label="Lihat tahap ${t}">
              <div class="rm-ic">${locked ? G.lock : done ? G.check : G[g]}</div>
              <b>${i + 1}. ${t}</b>
              <div class="rm-dots">${Array.from({length: tot}, (_, j) => `<i class="${j < got ? "on" : ""}${gift === a + j ? " g" : ""}"></i>`).join("")}</div>
              <small>${locked ? "Terkunci" : `${got}/${tot}`}</small></button>`;
          }).join("")}</div>
          <div style="margin-top:16px">${S.stampToday ? `<button class="btn btn-line" disabled style="opacity:.7">Stempel hari ini sudah dapat</button>`
              : `<button class="btn btn-primary" data-act="nabung-pilih">Nabung hari ini, dapat stempel</button>`}</div>
          <div class="how">${[["n-qris", "Bayar jajan pakai QRIS"], ["coins", "Sisihkan mulai Rp1.000"], ["check", "Stempel masuk otomatis"]].map(([g, t], i) => `<div><span class="how-n">${i + 1}</span>${g === "n-qris" ? '<img src="assets/kit/n-qris.png" alt="">' : G[g]}<small>${t}</small></div>`).join("")}</div>
        </div></div>
        ${sec("Hadiah stempel 1, 13, 26")}
        <div class="pad"><div class="card" data-tour="hadiah" style="padding-top:4px;padding-bottom:4px">
          ${[["Kuota internet 5 GB", "Stempel ke-1", "Diambil", "teal"], ["Voucher makan dan minum", "Stempel ke-13", S.stamps >= 13 ? "Siap" : "2 lagi", "pink"], ["Saldo tabungan, diskon konser, bioskop, atau top-up game", "Stempel ke-26", "Utama", "purple"]]
            .map(([t, s, r, c], i) => `<div class="mission">${fun(["hadiah-kuota", "hadiah-makan", "hadiah-utama"][i], "fi rw")}<span><b>${t}</b><small>${s}</small></span><span class="pts">${r}</span></div>`).join("")}
        </div></div>
        ${sec("Misi Bareng")}
        <div class="pad"><div class="card">
          <b style="font-size:13.5px;color:var(--navy)">Ajak 2 teman sekelas</b>
          <p style="font-size:12px;color:var(--ink-soft);line-height:1.5;margin-top:4px">Kalau kalian bertiga tembus 13 stempel, semua dapat bonus kuota.</p>
          <div style="display:flex;gap:8px;margin-top:12px;align-items:center"><span class="chip st-R">${PERSONAS[S.persona].first} ${S.stamps}</span>${S.friends.map(([n, v]) => `<span class="chip st-U">${n} ${v}</span>`).join("")}<button class="pill" data-act="invite">+ Undang</button></div>
        </div></div>
        ${sec("Kelas Rumah 30 Detik", `<button data-act="kuis">Kuis +30 poin</button>`)}
        <div class="pad"><div class="card" data-tour="kelas" style="padding-top:4px;padding-bottom:4px">
          ${["Kenapa nabung di bank, bukan celengan?", "QRIS di kantin: aman nggak?", "Rumah pertama itu harganya berapa?"].map((t, i) =>
            `<button class="ep" data-act="kelas" data-i="${i}">${S.kelas[i] ? gi("teal", "check") : gi(["teal", "blue", "pink"][i], "play")}<span><small>Video 30 detik${S.kelas[i] ? " · ditonton" : " · +10 poin"}</small><b>${t}</b></span>${I.chev}</button>`).join("")}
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
        ${banner("hero-sewa")}
        ${lead("Seri edukasi", "Uang sewamu bisa jadi cicilan rumah?", "Masukkan sewa bulananmu. Kami bandingkan dengan cicilan rumah subsidi contoh.", stageChip("U"))}
        <div class="pad" style="margin-top:16px"><div class="card" data-tour="sewa-sim">
          <div class="sw-q">Berapa sewa kos atau kontrakanmu per bulan?</div>
          <div class="sw-amt">${rp(S.sewa)}<small>/bulan</small></div>
          <input class="range" type="range" min="500000" max="3000000" step="50000" value="${S.sewa}" data-input="sewa" aria-label="Sewa per bulan">
          <div class="chips">${[800000, 1200000, 1500000, 2000000].map(v => `<button class="chipbtn${S.sewa === v ? " on" : ""}" data-act="sewa-set" data-v="${v}">${rpShort(v)}</button>`).join("")}</div>
        </div></div>
        <div class="pad" style="margin-top:12px"><div class="sw-cmp">
          <div class="sw-tile rent"><span class="sw-tag">Tetap sewa</span><b>${rp(S.sewa)}<small>/bln</small></b>
            <p>20 tahun bayar <strong>${rpShort(S.sewa * 240)}</strong></p><em>Rumahnya tetap milik orang lain</em></div>
          <div class="sw-tile own"><span class="sw-tag">Nyicil rumah subsidi</span><b>${rp(r5(c.cicilan, 1000))}<small>/bln</small></b>
            <p>20 tahun bayar <strong>${rpShort(r5(c.cicilan, 1000) * 240)}</strong></p><em>Rumah ${rpShort(c.harga)} jadi milikmu</em></div>
        </div>
        ${S.sewa >= c.cicilan
          ? `<div class="sw-verdict ok">${G.check}<span><b>Sewamu sudah cukup untuk cicilan.</b> Bahkan lebih ${rp(r5(S.sewa - c.cicilan, 1000))} per bulan. Yang kurang tinggal dana awal di bawah ini.</span></div>`
          : `<div class="sw-verdict warn">${G.coins}<span><b>Cicilan lebih besar ${rp(r5(c.cicilan - S.sewa, 1000))} per bulan.</b> Selisihnya bisa kamu latih dari sekarang dengan menabung tiap bulan.</span></div>`}
        </div>
        <div class="pad" style="margin-top:12px"><div class="card">
          <div class="sw-q">Biar bisa pindah ke rumah sendiri, siapkan dana awal</div>
          <div class="kv"><span>DP 1% dari ${rpShort(c.harga)}</span><b>${rpShort(c.harga * .01)}</b></div>
          <div class="kv"><span>Biaya akad dan lainnya (sekitar 2%)</span><b>${rpShort(c.harga * .02)}</b></div>
          <div class="kv sw-total"><span>Total dana awal</span><b>${rpShort(c.harga * .03)}</b></div>
          <div style="display:flex;gap:10px;margin-top:14px"><button class="btn btn-line" data-go="gajisegini">Hitung detail</button><button class="btn btn-primary" data-act="paysewa">Bayar sewa, dapat poin</button></div>
          <p class="muted-s" style="margin-top:10px">Asumsi demo: rumah subsidi ${rpShort(c.harga)}, DP 1%, bunga tetap 5%, tenor 20 tahun, sewa tidak naik. Bukan penawaran KPR.</p>
        </div></div>
        ${sec("Episode", `<span>${S.episodes} dari 6 selesai</span>`)}
        <div class="pad"><div class="card" data-tour="episode" style="padding-top:4px;padding-bottom:4px">
          ${["Biaya hunian itu apa saja", "Sewa atau beli: hitung jujur", "DP itu sebenarnya berapa", "Cicilan dan tenor", "Syarat KPR subsidi", "Simulasi: sewamu jadi cicilan"].map((t, i) => {
            const done = i < S.episodes;
            return `<button class="ep" data-act="ep" data-i="${i}">${done ? gi("teal", "check") : gi("blue", "play")}<span><small>Episode ${i + 1} · 45 detik</small><b>${t}</b></span>${I.chev}</button>`;
          }).join("")}
        </div></div>
        ${sec("Kampus Pass", `<span class="chip st-R">Aktif bulan ini</span>`)}
        <div class="pad"><div class="card card-blue" data-tour="kampus">
          <img src="assets/fun/kampus-pass.webp" alt="" style="float:right;width:84px;height:84px;margin:-6px -4px 0 8px;object-fit:contain">
          <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">Kampus Pass</b><span class="chip" style="background:#fff;color:var(--blue)">Kuartal 1</span></div>
          <p style="font-size:12px;opacity:.9;margin-top:6px;line-height:1.5">Benefit mitra bergilir tiap kuartal, hanya untuk yang aktif bertransaksi bulan ini. Contoh: diskon kopi dekat kampus, potongan langganan musik.</p>
          <div class="kv" style="margin-top:8px"><span style="color:rgba(255,255,255,.75)">Transaksi bulan ini</span><b>6 dari 6</b></div>
        </div></div>
        <div class="pad" style="margin-top:12px"><div class="card" style="padding-top:2px;padding-bottom:2px">
          <button class="row-btn" data-act="paysewa">${gi("red", "house")}<span><b>Bayar sewa hunian</b><small>Ke pemilik atau lewat platform sewa. Dapat Poin Rumah.</small></span>${I.chev}</button>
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
        ${banner("hero-siapkpr")}
        <div class="pad" style="margin-top:16px"><div class="card card-blue" data-tour="dana" style="padding:16px 18px">
          <div style="display:flex;align-items:center;gap:10px"><span class="gico g-purple" style="width:40px;height:40px;box-shadow:0 0 0 3px rgba(255,255,255,.9)">${G.key}</span>
            <div><small style="font-size:12px;opacity:.9">Dana Siap Akad</small><div class="big-num" style="font-size:24px">${rp(S.dana)}</div></div></div>
          <div class="bar" style="margin-top:14px"><i style="width:${clamp(pct, 0, 100)}%"></i></div>
          <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-top:8px;opacity:.95"><span>${Math.round(pct)}% dari ${rpShort(S.danaTarget)}</span><span>Perkiraan siap: ${hitung(S.calc).siap}</span></div>
        </div></div>
        <div class="pills" style="margin-top:12px"><button class="pill" data-go="gajisegini">Kalkulator Rumah ${I.right}</button><button class="pill" data-go="poin">Tukar Poin ${I.right}</button><button class="pill" data-go="aruskas">Arus Kas ${I.right}</button></div>
        <div data-tour="kunci">${sec("Kunci Akad", `<span class="chip st-M">${S.kunci} dari 12 setoran</span>`)}
        <div class="pad" style="margin-bottom:10px"><img class="fhero" src="assets/fun/hero-kunci.webp" alt="" style="height:120px"></div>
        <div class="pad"><div class="card">
          <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:5px">${Array.from({length: 12}, (_, i) => `<span style="aspect-ratio:1;border-radius:50%;display:grid;place-items:center;font-size:10px;font-weight:600;${i < S.kunci ? "background:linear-gradient(150deg,#B271FF,#7A3CF0);color:#fff" : "border:1.5px dashed #CFDBEA;color:var(--muted)"}">${i + 1}</span>`).join("")}</div>
          <p style="font-size:12.5px;margin-top:12px;line-height:1.55;color:#2B3245">Setelah 12 setoran bulanan, kamu memegang <b style="color:var(--blue)">bebas biaya provisi, administrasi, dan appraisal</b> saat akad KPR.</p>
          <p style="font-size:11px;color:var(--muted);margin-top:6px;line-height:1.45">Bulan bolong hanya menunda hitungan. Hak hangus kalau 3 bulan berturut-turut tanpa setoran. Usulan tim, perlu dikalibrasi.</p>
        </div></div></div>
        ${sec("Atur sekali, jalan sendiri")}
        <div class="pad"><div class="card" data-tour="otomatis" style="padding-top:2px;padding-bottom:2px">
          ${[["gajian", "Gajian Mampir", "Gaji dari bank lain mampir ke sini tiap tanggal 25", fic("ic-gajian", gi("blue", "inbox"))],
             ["dana", "Setoran ke Dana Siap Akad", rp(600000) + " sehari setelah gajian", gi("purple", "key")],
             ["tagihan", "Tagihan bulanan", "Listrik, air, dan pulsa dari sini, dapat Poin Rumah", asset("m-pembayaran")]]
            .map(([key, t, s, ic]) => `<div class="row-btn">${ic}<span><b>${t}</b><small>${s}</small></span>
              <button class="toggle${S.auto[key] ? " on" : ""}" data-act="auto" data-k="${key}" aria-label="${t}" aria-pressed="${S.auto[key]}"></button></div>`).join("")}
        </div></div>
        <div class="spacer"></div>
      </div>`;
    },

    /* ----- Kalkulator Rumah (hitungan lokal, asisten Gemini bila aktif) ----- */
    gajisegini: () => {
      const k = S.persona, c = S.calc, r = hitung(c), h = r.h, p = PERSONAS[k];
      if (S.aiReady === null) cekAI();
      const slider = (f, label, val, min, max, step, l1, l2) => `<div class="calc-in"><div class="kv"><span>${label}</span><b>${val}</b></div>
          <input class="range" type="range" min="${min}" max="${max}" step="${step}" value="${c[f]}" data-input="calc.${f}" aria-label="${label}">
          <div class="range-labels"><span>${l1}</span><span>${l2}</span></div></div>`;
      const chips = (f, opts, fmt) => `<div class="chips">${opts.map(([v, dis]) => `<button class="chipbtn${c[f] === v ? " on" : ""}" data-act="cset" data-f="${f}" data-v="${v}"${dis ? " disabled" : ""}>${fmt(v)}</button>`).join("")}</div>`;
      const st = r.status[1];
      return `${topbar("Kalkulator Rumah")}
      <div class="scroll">
        <div class="pad" style="padding-top:16px">
        <div class="ai-row">${ico("asisten", gi("purple", "calc"), "asisten")}<div class="ai-bubble">Halo ${p.first}! Angka di bawah aku isi dari riwayat transaksimu 12 bulan terakhir. Geser kalau mau coba skenario lain.</div></div>

        <div class="card calc-src" data-tour="kalk-riwayat" style="margin-top:14px">
          <div class="calc-h">${fic("ic-riwayat", gi("navy", "receipt"))}<b>Dibaca dari riwayat transaksi</b></div>
          <div class="kv"><span>Pendapatan rata-rata</span><b>${rp(r5(h.masuk, 1000))}</b></div>
          <div class="kv"><span>Pengeluaran rutin</span><b>${rp(r5(h.rutin, 1000))}</b></div>
          ${h.tabungRumah ? `<div class="kv"><span>Sudah disisihkan untuk rumah</span><b>${rp(h.tabungRumah)}</b></div>` : ""}
          ${h.biayaRumah ? `<div class="kv"><span>${k === "U" ? "Sewa hunian" : "Cicilan KPR berjalan"}</span><b>${rp(h.biayaRumah)}</b></div>` : ""}
          <div class="kv"><span>${k === "H" ? "Bantalan Cicilan" : k === "R" ? "Tabungan Misi 26 Hari" : k === "U" ? "Nilai Poin Rumah" : "Dana Siap Akad"}</span><b>${rp(h.punya)}</b></div>
          <button class="linkbtn" data-act="calc-reset">Isi ulang dari riwayat</button>
        </div>

        ${sec("Profil dan target")}
        <div class="card">
          ${slider("age", "Umur", `${c.age} tahun`, 16, 55, 1, "16", "55")}
          ${slider("gaji", k === "R" || k === "U" ? "Perkiraan gaji saat KPR nanti" : "Gaji bersih per bulan", rp(c.gaji), 1000000, 25000000, 100000, "Rp1 jt", "Rp25 jt")}
          ${slider("biaya", k === "R" || k === "U" ? "Pengeluaran rutin sekarang" : "Pengeluaran rutin per bulan", rp(c.biaya), 0, 15000000, 50000, "Rp0", "Rp15 jt")}
          ${slider("lain", k === "H" ? "Cicilan berjalan (termasuk KPR)" : "Cicilan lain per bulan", rp(c.lain), 0, 6000000, 50000, "Rp0", "Rp6 jt")}
          ${slider("harga", "Harga rumah target", rpShort(c.harga), 120000000, 1500000000, 5000000, "Rp120 jt", "Rp1,5 M")}
          <div class="chips" style="margin-top:-2px">${[["Subsidi", 175000000], ["300 jt", 300000000], ["500 jt", 500000000], ["800 jt", 800000000]].map(([t, v]) => `<button class="chipbtn${c.harga === v ? " on" : ""}" data-act="cset" data-f="harga" data-v="${v}">${t}</button>`).join("")}</div>
          <div class="calc-lbl">DP</div>
          ${chips("dp", [[1, !r.subsidi], [5], [10], [20], [30]], v => v + "%")}
          <div class="calc-lbl">Tenor <small>maks ${r.maxTenor} tahun di umurmu</small></div>
          ${chips("tenor", [[10, 10 > r.maxTenor], [15, 15 > r.maxTenor], [20, 20 > r.maxTenor], [25, 25 > r.maxTenor], [30, 30 > r.maxTenor]], v => v + " th")}
        </div>

        ${sec("Hasil hitungan")}
        <div class="card calc-res" data-tour="kalk-hasil">
          ${k === "H" ? `<div class="calc-note">Kamu sudah punya KPR berjalan, jadi simulasi ini untuk rumah berikutnya dan cicilan KPR sekarang ikut dihitung.</div>` : ""}
          ${k === "R" || k === "U" ? `<div class="calc-note">Saran setoran dihitung dari ${k === "R" ? "uang saku" : "kiriman dan sewa"} sekarang. Gaji di atas dipakai untuk menghitung cicilan nanti.</div>` : ""}
          ${c.age < 21 ? `<div class="calc-note">KPR baru bisa diajukan mulai umur 21. Hitungan ini untuk persiapan nanti, ${Math.ceil(r.bulanUsia / 12)} tahun lagi.</div>` : ""}
          <div class="calc-big"><div><small>Cicilan per bulan</small><b>${rp(r5(r.cicilan, 1000))}</b></div><span class="calc-st ${st}">${r.status[0]}</span></div>
          <div class="calc-meter"><i class="${st}" style="width:${clamp(r.rasio * 100 / 0.5, 3, 100)}%"></i><em style="left:60%"></em></div>
          <div class="calc-mlbl"><span>${Math.round(r.rasio * 100)}% dari gaji untuk cicilan</span><span>batas aman 30%</span></div>
          <div class="kv"><span>Jenis</span><b>${r.subsidi ? "KPR subsidi (asumsi)" : "KPR komersial (asumsi)"}</b></div>
          <div class="kv"><span>Bunga asumsi</span><b>${r.bunga * 100}% tetap · ${r.tenor} tahun</b></div>
          <div class="kv"><span>Rumah yang aman untukmu</span><b>sampai ${rpShort(r.hargaMax)}</b></div>
          <div class="kv"><span>Dana awal (DP ${r.dp}% + biaya akad)</span><b>${rpShort(r.danaAwal)}</b></div>
          <div class="kv"><span>Masih kurang</span><b>${rpShort(r.kurang)}</b></div>
          <div class="kv"><span>Saran setoran per bulan</span><b>${r.nabung ? rp(r.nabung) : "sisa gaji belum cukup"}</b></div>
          <div class="calc-when">${I.calFill}<div><small>Perkiraan siap akad</small><b>${r.siap}</b>${r.usiaAkad !== null ? `<span>Umur ${r.usiaAkad} saat akad, lunas umur ${r.usiaLunas}</span>` : ""}</div></div>
          <div style="display:flex;gap:10px;margin-top:14px"><button class="btn btn-line" data-go="ceksiap">Cek Siap KPR</button><button class="btn btn-primary" data-act="settarget">Jadikan target</button></div>
        </div>

        ${sec("Tanya asisten", S.aiReady ? `<span class="chip st-U">Gemini</span>` : "")}
        <div class="card asisten-box" data-tour="asisten">
          <div class="chat">${S.chat.length ? S.chat.map(m => m.me ? `<div class="ai-row me"><div class="ai-bubble me">${esc(m.me)}</div></div>`
            : `<div class="ai-row">${isZ() ? '<img class="ai-av" src="assets/fun/ic-asisten-ai.webp" alt="">' : gi("blue", "AI")}<div class="ai-bubble${m.pending ? " typing" : ""}">${m.pending ? "<i></i><i></i><i></i>" : esc(m.ai)}${m.src ? `<small class="src">${m.src}</small>` : ""}</div></div>`).join("")
            : `<p class="muted-s">Pilih pertanyaan di bawah. Jawaban memakai angka hitunganmu di atas.</p>`}</div>
          <div class="chips">${["Gimana biar lebih cepat siap?", "Cicilanku aman nggak?", "Subsidi atau komersial?", "Rumah apa yang cocok buatku?"].map(q => `<button class="chipbtn" data-act="ask" data-q="${q}">${q}</button>`).join("")}</div>
          ${S.aiReady ? `<div class="ask-row"><input id="askq" class="ask-in" maxlength="300" placeholder="Tulis pertanyaan soal rumah..." aria-label="Pertanyaan untuk asisten"><button class="ask-send" data-act="ask-free" aria-label="Kirim">${G.send}</button></div>
            <p class="muted-s" style="margin-top:8px">Pertanyaan dan angka simulasi di atas dikirim ke Gemini (Google) untuk dijawab. Jangan tulis data pribadi.</p>`
            : `<p class="muted-s" style="margin-top:8px">${S.aiReady === false ? "Gemini belum aktif di situs ini, jadi jawaban dibuat otomatis dari hitungan di atas." : "Menyambungkan asisten..."}</p>`}
        </div>
        <p class="small-print" style="padding:14px 0 0">Hitungan kasar untuk demo. Batas subsidi, bunga, dan biaya akad adalah asumsi tim. Bukan penawaran KPR.</p>
        <div class="spacer"></div>
      </div></div>`;
    },

    /* ----- Transfer (simulasi) ----- */
    transfer: () => {
      const to = TF_TO[S.tf.to];
      return `${topbar("Transfer")}
      <div class="scroll"><div class="pad" style="padding-top:16px">
        <div class="card" style="display:flex;gap:12px;align-items:center">${fic("ic-transfer-koin", asset("m-transfer"))}<div style="flex:1"><div class="kv"><span>Dari</span><b>Rekening utama contoh</b></div><div class="kv"><span>Saldo</span><b>${rp(S.balance)}</b></div></div></div>
        ${sec("Penerima tersimpan")}
        <div class="card" style="padding-top:2px;padding-bottom:2px">${TF_TO.map((t, i) => `<button class="row-btn pick${S.tf.to === i ? " on" : ""}" data-act="tf-to" data-i="${i}"><span class="av">${t[0].slice(0, 2).toUpperCase()}</span><span><b>${t[0]}</b><small>${t[1]}</small></span><span class="radio"></span></button>`).join("")}</div>
        ${sec("Nominal")}
        <div class="card">
          <div class="big-num" style="color:var(--navy);font-size:26px">${rp(S.tf.amt)}</div>
          <input class="range" type="range" min="10000" max="2000000" step="10000" value="${S.tf.amt}" data-input="tf.amt" aria-label="Nominal transfer">
          <div class="chips">${[50000, 100000, 250000, 500000, 1000000].map(v => `<button class="chipbtn${S.tf.amt === v ? " on" : ""}" data-act="tf-amt" data-v="${v}">${rpShort(v)}</button>`).join("")}</div>
        </div>
        <button class="btn btn-primary" style="margin-top:16px" data-act="tf-confirm">Lanjut ke ${to[0]}</button>
        <p class="small-print" style="padding:12px 0 0">Simulasi. Penerima dan nomor rekening adalah contoh, tidak ada uang yang berpindah.</p>
      </div></div>`;
    },

    /* ----- Pembelian dan Top-up (simulasi) ----- */
    beli: () => {
      const tabs = [["pulsa", "Pulsa"], ["data", "Paket data"], ["ewallet", "Top-up"], ["token", "Token listrik"]];
      const items = BELI[S.beliTab];
      return `${topbar(S.beliTab === "ewallet" ? "Top-up" : "Pembelian")}
      <div class="scroll"><div class="pad" style="padding-top:14px">
        <div class="seg" style="margin:0">${tabs.map(([v, t]) => `<button class="${S.beliTab === v ? "on" : ""}" data-act="beli-tab" data-v="${v}">${t}</button>`).join("")}</div>
        <div class="card" style="margin-top:14px"><div class="kv"><span>${S.beliTab === "token" ? "ID pelanggan" : S.beliTab === "ewallet" ? "Dompet digital" : "Nomor HP"}</span><b>${S.beliTab === "token" ? "5300 0000 0001 (contoh)" : S.beliTab === "ewallet" ? "Akun contoh · 0812 0000 0000" : "0812 0000 0000 (contoh)"}</b></div></div>
        <div class="prod">${items.map(([t, a], i) => `<button data-act="beli-pick" data-i="${i}">${fic({pulsa: "ic-pulsa", data: "ic-data", ewallet: "ic-topup-dompet", token: "ic-token"}[S.beliTab], gi({pulsa: "blue", data: "purple", ewallet: "teal", token: "amber"}[S.beliTab], {pulsa: "phone", data: "signal", ewallet: "wallet", token: "bolt"}[S.beliTab]))}<b>${t}</b><small>${rp(a)}</small><em>+${Math.round(a / 10000)} poin</em></button>`).join("")}</div>
        <div class="card card-blue" style="margin-top:16px"><b style="font-size:13.5px">Belanja harian ikut ke rumah</b><p style="font-size:12px;opacity:.9;margin-top:4px;line-height:1.5">Tiap Rp10.000 pembelian dapat 1 Poin Rumah. Usulan RUMAH balé.</p></div>
        <div class="spacer"></div>
      </div></div>`;
    },

    /* ----- Pinjaman dan KPR ----- */
    pinjaman: () => {
      const r = hitung(S.calc);
      return `${topbar("Pinjaman")}
      <div class="scroll"><div class="pad" style="padding-top:16px">
        <button class="card card-blue" data-go="gajisegini" style="display:flex;gap:12px;align-items:center;text-align:left">${fic("ic-kalkulator", gi("purple", "calc"))}<span style="flex:1"><b style="font-size:15px">Kalkulator Rumah</b><small style="display:block;font-size:12px;opacity:.9;margin-top:2px">Cicilan ${rp(r5(r.cicilan, 1000))} untuk rumah ${rpShort(S.calc.harga)} · siap ${r.siap}</small></span>${I.chev}</button>
        ${S.kpr ? `<div class="card" style="margin-top:12px">${kprTimeline()}</div>` : ""}
        ${sec("Produk")}
        <div class="card" style="padding-top:2px;padding-bottom:2px">
          <button class="row-btn" data-go="ceksiap">${gi("pink", "check")}<span><b>Cek Siap KPR</b><small>Enam hal yang dicek sebelum mengajukan</small></span>${I.chev}</button>
          <button class="row-btn" data-act="info" data-k="subsidi">${fic("ic-kpr-subsidi", gi("red", "percent"))}<span><b>KPR subsidi</b><small>Untuk rumah pertama dengan harga terjangkau</small></span>${I.chev}</button>
          <button class="row-btn" data-act="info" data-k="komersial">${fic("ic-kpr-komersial", gi("navy", "building"))}<span><b>KPR komersial</b><small>Pilihan rumah lebih luas, DP mulai 5% (asumsi)</small></span>${I.chev}</button>
          <button class="row-btn" data-act="info" data-k="pinjam"><img class="ai" src="assets/kit/logo-pinjam-putih.png" alt="" style="background:#1E5BB4;object-fit:contain;padding:8px"><span><b>balé pinjam</b><small>Pinjaman multiguna di aplikasi balé</small></span>${I.chev}</button>
        </div>
        <p class="small-print" style="padding:14px 0 0">Produk dan angka di prototipe adalah contoh dan asumsi tim.</p>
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
        ${banner("hero-ceksiap")}
        ${lead("Kampanye Kamu Bisa", "Nggak perlu nunggu mapan, cukup tahu kapan siap.", "", stageChip("A"))}
        <div class="pad" style="margin-top:14px"><div class="card" data-tour="cek-status" style="display:flex;align-items:center;gap:14px">
          <div style="width:74px;height:74px;border-radius:50%;background:conic-gradient(${status[1]} ${ok / 6 * 360}deg,#E2EAF4 0);display:grid;place-items:center;flex:none">
            <span style="width:56px;height:56px;border-radius:50%;background:#fff;display:grid;place-items:center;font-weight:600;color:var(--navy)">${ok}/6</span></div>
          <div><small style="color:var(--muted);font-size:12px">Status kamu</small><div style="font-size:20px;font-weight:600;color:var(--navy)">${status[0]}</div>
          <small style="font-size:12px;color:var(--ink-soft)">${ok === 6 ? "Kamu bisa ajukan KPR sekarang." : `${6 - ok} hal lagi, perkiraan siap 3 bulan.`}</small></div>
        </div></div>
        ${sec("Enam hal yang dicek")}
        <div class="pad"><div class="card" data-tour="cek-list" style="padding-top:4px;padding-bottom:4px">
          ${items.map(([t, s], i) => { const v = S.cek[i];
            return `<div class="check"><span class="ck ${v === true ? "ok" : v === "half" ? "half" : "no"}">${v === true ? "✓" : v === "half" ? "!" : i + 1}</span><span><b>${t}</b><small>${s}</small></span></div>`; }).join("")}
        </div></div>
        <div class="pad" style="margin-top:12px"><div class="card card-blue" style="display:flex;gap:12px;align-items:center">
          ${ico("voucher-akad", gi("pink", "key"), "fi rw")}<div><b style="font-size:13.5px">Voucher Akad</b><div style="font-size:12px;opacity:.9;line-height:1.45;margin-top:2px">Hadiah dari tahap sebelumnya. Dipakai saat akad untuk potongan biaya.</div></div>
        </div></div>
        ${S.kpr ? `<div class="pad" style="margin-top:12px"><div class="card">${kprTimeline()}</div></div>` : ""}
        <div class="pad" data-tour="ajukan" style="margin-top:14px;display:flex;gap:10px">
          <button class="btn btn-line" data-go="gajisegini">Kalkulator</button>
          <button class="btn btn-primary" data-act="ajukan">Ajukan KPR</button>
        </div>
        <p class="small-print">Batas tiap hal adalah usulan tim. Riwayat transaksi harian dipakai sebagai bahan pertimbangan, bukan jaminan persetujuan.</p>
      </div>`;
    },

    /* ----- H: Rumah Saya ----- */
    rumahsaya: () => {
      const tg = [["listrik", "Listrik", 312000, gi("amber", "bolt")], ["air", "Air", 94000, gi("blue", "drop")], ["ipl", "Iuran lingkungan", 75000, gi("teal", "users")], ["internet", "Internet rumah", 330000, gi("purple", "wifi")]];
      const on = Object.values(S.tagihan).filter(Boolean).length;
      return `${topbar("Rumah Saya")}
      <div class="scroll">
        ${banner("hero-rumahsaya")}
        <div class="pad" style="margin-top:16px"><div class="card card-blue" data-tour="cicilan" style="padding:16px 18px">
          <small style="font-size:11.5px;opacity:.9">Perumahan contoh · Blok C2 No. 7</small>
          <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:8px">
            <div><small style="font-size:12px;opacity:.9">Cicilan berikutnya</small><div class="big-num" style="font-size:24px">${rp(1120000)}</div><small style="font-size:11.5px;opacity:.9">10 Januari 2027 · autodebet</small></div>
            <div style="text-align:right"><small style="font-size:12px;opacity:.9">Tenor</small><div style="font-weight:600">5 / 240</div></div>
          </div>
        </div></div>
        <div class="pills" style="margin-top:12px"><button class="pill" data-act="layanan">Layanan rumah ${I.right}</button><button class="pill" data-act="siklus">Tabungan anak ${I.right}</button></div>
        ${sec("Rumah Saya 90 Hari", `<span class="chip st-H">Bulan ${S.rs90} dari 3</span>`)}
        <div class="pad"><div class="card">
          <div class="bar"><i style="width:${S.rs90 / 3 * 100}%;background:var(--amber)"></i></div>
          <p style="font-size:12px;color:var(--ink-soft);margin-top:10px;line-height:1.5">Bayar dua tagihan rumah dari sini tiga bulan berturut-turut, dapat hadiah sekali di bulan ketiga.</p>
        </div></div>
        ${sec("Sekalian di sini", `<span>${on} dari 4 otomatis</span>`)}
        <div class="pad"><div class="card" data-tour="tagihan-rumah" style="padding-top:2px;padding-bottom:2px">
          ${tg.map(([k, t, a, ic]) => `<div class="row-btn">${ic}<span><b>${t}</b><small>${rp(a)} · ${S.tagihan[k] ? "otomatis tiap bulan" : "belum diatur"}</small></span>
            <button class="toggle${S.tagihan[k] ? " on" : ""}" data-act="tg" data-k="${k}" aria-label="${t}" aria-pressed="${S.tagihan[k]}"></button></div>`).join("")}
        </div></div>
        ${sec("Bantalan Cicilan")}
        <div class="pad"><div class="card" data-tour="bantalan" style="display:flex;gap:14px;align-items:center">
          ${ico("bantalan", gi("teal", "shield"), "fi big")}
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
        <div style="padding:16px 18px 0;display:flex;align-items:center;gap:10px">${avatar(k, 40)}<b style="font-size:20px;color:var(--blue);font-weight:600">Hi, ${PERSONAS[k].first.toUpperCase()}</b></div>
        <div class="pad" style="margin-top:14px"><div class="card card-blue" style="display:flex;gap:14px;align-items:center;padding:16px">
          ${asset("m-poin")}
          <div style="flex:1"><small style="font-size:13px">Poin Rumah</small><div class="big-num" style="font-size:24px">${S.points.toLocaleString("id-ID")} Poin</div>
          <div class="bar" style="margin-top:8px"><i style="width:${clamp(S.points / 3000 * 100, 3, 100)}%"></i></div></div>
        </div>
        <p style="font-size:12px;color:var(--ink-soft);margin-top:8px">Setara ${rp(val)} kalau ditukar ke Dana Siap Akad (nilai tukar usulan 1,2x).</p></div>
        <div class="pills" style="margin-top:14px"><button class="pill on" data-act="tukar" data-tour="tukar">Tukar ke Dana Siap Akad ${I.right}</button><button class="pill" data-go="journey">Langkah Rumah ${I.right}</button></div>
        ${sec("Cara dapat poin")}
        <div class="pad"><div class="card" style="padding-top:2px;padding-bottom:2px">
          ${[["Bayar QRIS", "1 poin tiap Rp1.000", `<img class="ai" src="assets/kit/n-qris.png" alt="">`], ["Tagihan bulanan", "1 poin tiap Rp10.000", asset("m-pembayaran")], ["Gajian Mampir", "50 poin tiap gajian", fic("ic-gajian", gi("blue", "inbox"))], ["Setoran Dana Siap Akad", "1 poin tiap Rp10.000", gi("purple", "key")], ["Misi mingguan", "20 sampai 100 poin", fic("ic-misi", gi("amber", "star"))]]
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
        <img class="succ-hero" src="assets/fun/hero-qris-sukses.webp" alt="">
        <h1>${last.title || "Pembayaran berhasil"}</h1>
        ${last.stamp ? `<div class="succ-stamp"><span>${last.stamp}</span>Stempel Misi 26 Hari masuk</div>` : ""}
        <div class="amt">${rp(last.amount)} ke ${esc(last.merchant)}</div>
        <div class="gain">
          <div class="row"><span>Poin Rumah</span><b>${last.pts ? `+${last.pts} poin` : "Transfer tidak menambah poin"}</b></div>
          <div class="row"><span>Langkah Rumah</span><b>${Math.round(S.lr)}%${last.lrUp ? " ▲" : ""}</b></div>
          ${last.mission ? `<div class="row"><span>Misi hari ini</span><b>${last.mission}</b></div>` : ""}
        </div>
        <p style="font-size:12.5px;opacity:.85;margin:18px 30px 0;line-height:1.5">Transaksi harian yang sama, tapi ujungnya rumah pertama.</p>
        <div style="margin-top:auto;padding:20px;width:100%;display:flex;gap:10px">
          ${last.stamp ? `<button class="btn" style="background:rgba(255,255,255,.14);color:#fff" data-go="misi26">Lihat rumahku</button>` : `<button class="btn" style="background:rgba(255,255,255,.14);color:#fff" data-go="poin">Lihat poin</button>`}
          <button class="btn btn-white" style="border-radius:12px" data-act="home">Selesai</button>
        </div>
      </div>`;
    },

    tagihan: () => `${topbar("Pembayaran")}
      <div class="scroll">
        <div class="pad" style="margin-top:16px"><button class="card" data-go="riwayat" style="display:flex;align-items:center;gap:12px">
          <span style="flex:1"><b style="font-size:15px;color:var(--blue-2);font-weight:500">Lihat Riwayat Pembayaran</b><small style="display:block;font-size:12.5px;color:var(--blue-2);margin-top:2px">Cek status pembayaran kamu di sini</small></span>${fic("ic-riwayat", gi("navy", "receipt"))}</button></div>
        ${sec("Tagihan rumah tangga")}
        <div class="pad"><div class="menu" style="row-gap:18px">
          ${Object.entries(BILLS).map(([key, b]) => `<button data-act="bill" data-k="${key}">${b[2]()}${b[0]}</button>`).join("")}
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
          <div class="acct" style="margin-top:0">${avatar(k, 42)}<span style="min-width:0"><b>${p.full}</b><small>${p.desc}</small></span></div>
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
    R: () => featureCard("misi26", "R", "Misi 26 Hari", `${S.stamps} dari 26 stempel · hari ke-${S.stampDay}`, (S.stamps / 26) * 100, S.stampToday ? "Stempel hari ini sudah dapat" : "Nabung mulai Rp1.000 untuk stempel hari ini"),
    U: () => featureCard("sewa", "U", "Dari Sewa ke Rumah", `Episode ${S.episodes} dari 6 selesai`, S.episodes / 6 * 100, "Lanjut: DP itu sebenarnya berapa"),
    M: () => featureCard("siapkpr", "M", "Setahun Siap KPR", `${rp(S.dana)} dari ${rpShort(S.danaTarget)}`, S.dana / S.danaTarget * 100, `Kunci Akad ${S.kunci} dari 12 setoran`),
    A: () => featureCard("ceksiap", "A", "Cek Siap KPR", `${S.cek.filter(x => x === true).length} dari 6 hal siap`, S.cek.filter(x => x === true).length / 6 * 100, "Status: hampir siap"),
    H: () => featureCard("rumahsaya", "H", "Rumah Saya", "Cicilan berikutnya 10 Jan · Rp1.120.000", S.rs90 / 3 * 100, `Rumah Saya 90 Hari: bulan ${S.rs90} dari 3`)
  };
  function featureCard(route, k, title, line, pct, sub) {
    return `<div class="stitle"><h3>Program tahapmu</h3></div>
      <button class="wcard" data-go="${route}" data-tour="program">
        <div style="display:flex;align-items:center;gap:12px">${stageIcon(k)}<span style="flex:1;min-width:0"><b style="display:block;font-size:14px;font-weight:600;color:var(--navy)">${title}</b><small style="font-size:12px;color:var(--ink-soft)">${line}</small></span>${I.chev}</div>
        <div class="bar" style="margin-top:12px"><i style="width:${clamp(pct, 0, 100)}%"></i></div>
        <small style="display:block;margin-top:8px;color:var(--muted);font-size:11.5px">${sub}</small>
      </button>`;
  }

  function missionsFor(k) {
    const Q = `<img class="ai" src="assets/kit/n-qris.png" alt="">`;
    const m = {
      R: [["Jajan pakai QRIS di kantin", "1 dari 1 hari ini", "+5", true, Q], ["Nabung Rp1.000 untuk stempel", "Misi 26 Hari", "+5", S.stampToday, gi("teal", "26")], ["Tonton Kelas 30 Detik", "Episode baru", "+10", false, gi("pink", "play")]],
      U: [["Bayar sewa lewat aplikasi", "Sudah 1 Des", "+110", true, gi("red", "house")], ["Top-up e-wallet", "Kampus Pass butuh 6 transaksi", "+10", true, ico("ic-topup", nimg("topup"), "ai fic")], ["Tonton episode 4", "Dari Sewa ke Rumah", "+20", false, gi("blue", "play")]],
      M: [["Bayar QRIS 3 kali minggu ini", "2 dari 3", "+30", false, Q], ["Setoran Dana Siap Akad", "Otomatis 26 Des", "+60", true, gi("purple", "key")], ["Bayar tagihan listrik", "Jatuh tempo 20 Des", "+22", false, asset("m-pembayaran")]],
      A: [["Lengkapi Cek Siap KPR", "5 dari 6", "+100", false, gi("pink", "check")], ["Bayar QRIS 3 kali minggu ini", "3 dari 3", "+30", true, Q], ["Ikut kelas Rumah Bareng Komunitas", "Sabtu, 10.00", "+50", false, gi("blue", "event")]],
      H: [["Bayar dua tagihan rumah", "Rumah Saya 90 Hari", "+40", true, asset("m-pembayaran")], ["Belanja di warung komplek pakai QRIS", "2 dari 4 minggu ini", "+20", false, Q], ["Isi Bantalan Cicilan", "Target 3x cicilan", "+30", false, gi("teal", "shield")]]
    }[k];
    const goFor = t => /QRIS/.test(t) ? "qris" : /tagihan/i.test(t) ? (k === "H" ? "rumahsaya" : "tagihan") : /stempel/.test(t) ? "misi26" : /Kelas|episode/.test(t) ? (k === "R" ? "misi26" : "sewa") : /sewa/.test(t) ? "sewa" : /Top-up/.test(t) ? "beli" : /Dana Siap Akad/.test(t) ? "siapkpr" : /Cek Siap/.test(t) ? "ceksiap" : /Bantalan/.test(t) ? "rumahsaya" : "";
    return m.map(([t, s, p, d, ic]) => { const g = goFor(t);
      return `<${g ? `button data-go="${g}"${g === "beli" ? ' data-tab="ewallet"' : ""}` : "div"} class="mission${d ? " done" : ""}">${ic}<span><b>${t}</b><small>${s}</small></span><span class="pts">${d ? "Selesai" : p}</span></${g ? "button" : "div"}>`; }).join("");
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

  /* ---------- data simulasi ---------- */
  const TF_TO = [["Ibu", "Bank lain · 0000 1111 2222 (contoh)"], ["Dinda Maharani", "balé · 0000 3333 4444 (contoh)"], ["Pak Harun, pemilik kos", "Bank lain · 0000 5555 6666 (contoh)"]];
  const BELI = {
    pulsa: [["Pulsa 25 rb", 26500], ["Pulsa 50 rb", 51000], ["Pulsa 100 rb", 100500]],
    data: [["Paket 10 GB · 30 hari", 55000], ["Paket 25 GB · 30 hari", 99000], ["Paket 50 GB · 30 hari", 149000]],
    ewallet: [["Top-up Rp50.000", 51000], ["Top-up Rp100.000", 101000], ["Top-up Rp250.000", 251000]],
    token: [["Token Rp50.000", 52500], ["Token Rp100.000", 102500], ["Token Rp200.000", 202500]]
  };
  const BILLS = {
    listrik: ["Listrik", 215000, () => gi("amber", "bolt")],
    air: ["Air", 94000, () => gi("blue", "drop")],
    pulsa: ["Pulsa pascabayar", 120000, () => fic("ic-pulsa", gi("blue", "phone"))],
    internet: ["Internet dan TV", 330000, () => gi("purple", "wifi")],
    ipl: ["Iuran lingkungan", 75000, () => fic("ic-iuran", gi("teal", "users"))]
  };
  const EXTRA_AUTO = {
    nabung: ["Nabung harian", "Rp2.000 tiap hari ke Dana Siap Akad", () => gi("teal", "26"), "siapkpr"],
    air: ["Tagihan air", "Sekitar Rp94.000 · tanggal 20", () => gi("blue", "drop"), "tagihan"],
    internet: ["Tagihan internet", "Sekitar Rp330.000 · tanggal 22", () => gi("purple", "wifi"), "tagihan"],
    bantalan: ["Isi Bantalan Cicilan", "Rp200.000 · tanggal 11", () => fic("ic-bantalan-tidur", gi("teal", "shield")), "rumahsaya"]
  };
  const KUIS = [
    ["DP rumah subsidi bisa mulai berapa persen?", ["1%", "20%", "50%"], 0],
    ["Batas aman cicilan biasanya berapa dari gaji?", ["Sekitar 30%", "70%", "Semua gaji"], 0],
    ["Riwayat transaksi harian di bank bisa membantu apa?", ["Menunjukkan penghasilan rutin", "Tidak ada gunanya", "Menurunkan harga rumah"], 0]
  ];
  function kprTimeline() {
    const steps = ["Draf tersimpan", "Verifikasi dokumen", "Appraisal rumah", "Persetujuan", "Akad"];
    return `<b style="font-size:13.5px;color:var(--navy)">Status pengajuan KPR (simulasi)</b>
      <div class="tl">${steps.map((t, i) => `<div class="${i === 0 ? "done" : ""}"><i></i><span>${t}</span></div>`).join("")}</div>
      <small style="font-size:11.5px;color:var(--muted)">Rumah ${rpShort(S.kpr.harga)} · cicilan ${rp(r5(S.kpr.cicilan, 1000))} · ${S.kpr.tenor} tahun. Tidak ada data yang dikirim.</small>`;
  }
  function payDone({title, amount, merchant, pts = 0, mission = "", tx}) {
    const before = S.lr;
    S.balance -= amount; S.points += pts; if (pts) S.lr = Math.min(100, +(S.lr + 0.5).toFixed(1));
    S.tx.unshift({t: tx || merchant, d: "Baru saja", a: -amount, p: pts});
    S.lastPay = {title, amount, merchant, pts, lrUp: S.lr > before, mission};
    closeSheet(); S.hist = ["home"]; go("success", {replace: true});
  }
  /* asisten: Gemini lewat fungsi server di situs ini; kalau belum aktif, jawaban lokal */
  const AI_OK = /^https?:/.test(location.protocol);
  function cekAI() {
    S.aiReady = false;
    if (!AI_OK) return;
    S.aiReady = "cek";
    fetch("api/asisten", {method: "GET"}).then(r => r.ok ? r.json() : {ready: false}).catch(() => ({ready: false}))
      .then(j => { S.aiReady = !!(j && j.ready); if (S.route === "gajisegini") render(false, true); });
  }
  function ask(q) {
    q = String(q || "").trim().slice(0, 300); if (!q) return;
    const c = S.calc, r = hitung(c), k = S.persona;
    S.chat.push({me: q}); const msg = {pending: true}; S.chat.push(msg);
    render(false, true); scrollChat();
    const lokal = () => { msg.pending = false; msg.ai = jawabLokal(q, r, c); msg.src = "Jawaban otomatis dari hitungan"; render(false, true); scrollChat(); };
    if (S.aiReady !== true) return setTimeout(lokal, 500);
    const context = {tahap: STAGES[k].name, umur: c.age, gaji: c.gaji, pengeluaran_rutin: c.biaya, cicilan_lain: c.lain, harga_rumah: c.harga, dp_persen: r.dp, tenor_tahun: r.tenor,
      bunga_asumsi_persen: r.bunga * 100, jenis: r.subsidi ? "subsidi" : "komersial", cicilan_per_bulan: Math.round(r.cicilan), rasio_cicilan_persen: Math.round(r.rasio * 100),
      harga_rumah_aman: Math.round(r.hargaMax), dana_awal: Math.round(r.danaAwal), dana_sudah_ada: Math.round(r.h.punya), saran_setoran: r.nabung, perkiraan_siap: r.siap,
      pendapatan_rata2_riwayat: Math.round(r.h.masuk), pengeluaran_rata2_riwayat: Math.round(r.h.keluar)};
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    if (ctl) setTimeout(() => ctl.abort(), 20000);
    fetch("api/asisten", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({question: q, context}), signal: ctl ? ctl.signal : undefined})
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(j => { if (!j || !j.answer) return Promise.reject(); msg.pending = false; msg.ai = j.answer; msg.src = "Dijawab Gemini · cek ulang angkanya"; render(false, true); scrollChat(); })
      .catch(lokal);
  }
  function scrollChat() { const b = app.querySelector(".asisten-box"), sc = app.querySelector(".scroll");
    if (b && sc) sc.scrollTop += b.getBoundingClientRect().top - sc.getBoundingClientRect().top - 90; }

  const LEVELS = [["Fondasi", 1, 5, "layers"], ["Dinding", 6, 10, "brick"], ["Atap", 11, 15, "roof"], ["Pintu dan jendela", 16, 20, "door"], ["Taman", 21, 26, "sprout"]];
  const levelOf = n => LEVELS.find(l => n + 1 <= l[2]) || LEVELS[LEVELS.length - 1];
  /* rumah misi: digambar bertahap sesuai jumlah stempel (0 sampai 26) */
  const RM_NAMES = ["tanah kosong", "fondasi", "dinding", "atap", "pintu dan jendela", "rumah jadi dengan taman"];
  const rmIdx = n => n <= 0 ? 0 : Math.min(5, Math.ceil(n / 5));
  /* hiasan rumah: terbuka di stempel tertentu, lalu bisa dipasang */
  const DECOR = [
    {k: "surat", t: "Kotak surat", need: 3, x: 27, y: 80, svg: '<rect x="27" y="30" width="6" height="34" rx="2" fill="#8B5A2B"/><rect x="12" y="12" width="36" height="24" rx="10" fill="#E5484D"/><rect x="12" y="24" width="36" height="12" fill="#C9363B"/><rect x="44" y="8" width="4" height="16" fill="#4F5D73"/><rect x="44" y="8" width="12" height="7" rx="1.5" fill="#FFD45E"/>'},
    {k: "bunga", t: "Pot bunga", need: 8, x: 38, y: 76, svg: '<g fill="#3FAE5C"><ellipse cx="22" cy="26" rx="5" ry="11" transform="rotate(-25 22 26)"/><ellipse cx="38" cy="26" rx="5" ry="11" transform="rotate(25 38 26)"/></g><circle cx="18" cy="16" r="7" fill="#FF6FA3"/><circle cx="42" cy="16" r="7" fill="#FFD45E"/><circle cx="30" cy="10" r="8" fill="#FF8FB8"/><circle cx="30" cy="10" r="3" fill="#FFD45E"/><path d="M14 34h32l-5 26H19z" fill="#D9774B"/><rect x="12" y="32" width="36" height="7" rx="3" fill="#E98A5E"/>'},
    {k: "lampu", t: "Lampu taman", need: 12, x: 63, y: 78, svg: '<circle cx="30" cy="14" r="14" fill="#FFE58A" opacity=".55"/><rect x="22" y="6" width="16" height="16" rx="4" fill="#FFF3B0" stroke="#3A4556" stroke-width="3"/><rect x="27" y="22" width="6" height="36" fill="#3A4556"/><rect x="20" y="56" width="20" height="6" rx="2" fill="#3A4556"/>'},
    {k: "kucing", t: "Kucing peliharaan", need: 16, x: 71, y: 84, svg: '<path d="M44 52c10-2 12-14 6-18" stroke="#F0913A" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="46" rx="15" ry="14" fill="#F5A04A"/><circle cx="30" cy="26" r="12" fill="#F5A04A"/><path d="M19 20l2-11 8 7zM41 20l-2-11-8 7z" fill="#F5A04A"/><circle cx="25.5" cy="26" r="2" fill="#2B2B2B"/><circle cx="34.5" cy="26" r="2" fill="#2B2B2B"/><path d="M28 31q2 2 4 0" stroke="#2B2B2B" stroke-width="1.5" fill="none"/><ellipse cx="30" cy="50" rx="8" ry="8" fill="#FFE1C0"/>'},
    {k: "sepeda", t: "Sepeda", need: 20, x: 85, y: 76, svg: '<g fill="none" stroke="#2B2B2B" stroke-width="4"><circle cx="14" cy="44" r="11"/><circle cx="46" cy="44" r="11"/></g><g fill="none" stroke="#2E7BFF" stroke-width="4" stroke-linecap="round"><path d="M14 44l10-18h18l4 18M24 26l8 18 10-18M32 44h-18"/><path d="M38 18h8M22 22h8"/></g>'},
    {k: "ayunan", t: "Ayunan", need: 24, x: 13, y: 70, svg: '<g stroke="#8B5A2B" stroke-width="5" stroke-linecap="round"><path d="M8 62L18 8M52 62L42 8M14 10h32"/></g><g stroke="#4F5D73" stroke-width="2"><path d="M24 10v34M36 10v34"/></g><rect x="20" y="42" width="20" height="6" rx="2" fill="#E5484D"/>'}
  ];
  const decorSvg = d => `<svg viewBox="0 0 60 64" aria-hidden="true">${d.svg}</svg>`;
  /* rumah misi: n stempel. opt.live = kartu utama yang bisa digeser dan diketuk; opt.anim = mainkan animasi bangun */
  function rumahScene(n, opt = {}) {
    const cur = rmIdx(n), view = opt.live && S.rmView != null ? S.rmView : cur, locked = view > cur;
    const an = opt.anim && S.rmAnim, from = an ? S.rmAnim.from : view;
    const img = (i, cls = "") => `<img class="rm-img${cls}" src="assets/fun/misi-rumah-${i}.webp" alt="${cls ? "" : `Rumah misi tahap ${RM_NAMES[i]}, ${n} dari 26 stempel`}" width="1000" height="600"${cls ? ' aria-hidden="true"' : ""}>`;
    const fx = an ? `<div class="rm-fx" aria-hidden="true">${Array.from({length: 6}, (_, i) => `<i class="dust" style="left:${30 + i * 8}%;animation-delay:${i * 60}ms"></i>`).join("")}${Array.from({length: 16}, (_, i) => `<i class="conf" style="left:${6 + i * 6}%;background:${["#FF6FA3", "#FFD45E", "#2E7BFF", "#0BBF9C"][i % 4]};animation-delay:${(i % 5) * 90}ms"></i>`).join("")}<b class="plus">+1 stempel</b></div>` : "";
    if (!opt.live) return `<div class="rm-pic${an ? " build" : ""}">${img(view)}${an && from !== view ? img(from, " rm-old") : ""}${fx}</div>`;
    const deco = locked || view !== cur ? "" : DECOR.map((d, i) => {
      const placed = S.decor[d.k], open = n >= d.need;
      return `<button class="rm-deco${placed ? " placed" : open ? " ready" : " lock"}" style="left:${d.x}%;top:${d.y}%" data-act="rm-deco" data-i="${i}" aria-label="${d.t}${placed ? "" : open ? ", siap dipasang" : `, terkunci sampai stempel ke-${d.need}`}">
        ${placed ? decorSvg(d) : open ? `<span class="rm-box">${G.sprout || ""}<em>Pasang</em></span>` : `<span class="rm-lockp">${G.lock}<em>${d.need}</em></span>`}</button>`;
    }).join("");
    const coin = !locked && view === cur && !S.stampToday && n < 26 ? `<button class="rm-coin" data-act="nabung-pilih" aria-label="Nabung hari ini"><span>+1</span><small>Ketuk buat nabung</small></button>` : "";
    return `<div class="rm-scene">
      <div class="rm-world${an ? " build" : ""}">${img(view)}${an && from !== view ? img(from, " rm-old") : ""}
        <i class="rm-cloud" aria-hidden="true"></i><i class="rm-cloud b" aria-hidden="true"></i>
        ${deco}${coin}${fx}
        ${locked ? `<div class="rm-lockov"><span>${G.lock}</span><b>${RM_NAMES[view][0].toUpperCase() + RM_NAMES[view].slice(1)}</b><small>Terbuka di stempel ke-${(view - 1) * 5 + 1}. ${(view - 1) * 5 + 1 - n} stempel lagi.</small></div>` : ""}
      </div>
      <button class="rm-arr l" data-act="rm-step" data-d="-1" aria-label="Tahap sebelumnya"${view <= 0 ? " disabled" : ""}>${I.back}</button>
      <button class="rm-arr r" data-act="rm-step" data-d="1" aria-label="Tahap berikutnya"${view >= 5 ? " disabled" : ""}>${I.back}</button>
      ${S.rmPanned ? "" : `<span class="rm-hint">Geser gambarnya ke kiri dan kanan</span>`}
    </div>`;
  }
  function initRm() {
    const sc = app.querySelector(".rm-scene"); if (!sc) return;
    const max = () => sc.scrollWidth - sc.clientWidth;
    sc.scrollLeft = S.rmPan != null ? S.rmPan : max() / 2;
    let down = null, moved = false;
    sc.addEventListener("scroll", () => {
      S.rmPan = sc.scrollLeft;
      if (!S.rmPanned && Math.abs(sc.scrollLeft - max() / 2) > 12) { S.rmPanned = true; const h = sc.querySelector(".rm-hint"); if (h) h.classList.add("gone"); }
    }, {passive: true});
    sc.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = {x: e.clientX, l: sc.scrollLeft}; moved = false; });
    sc.addEventListener("pointermove", e => {
      if (!down) return; const dx = e.clientX - down.x;
      if (Math.abs(dx) > 4) { moved = true; sc.classList.add("drag"); sc.scrollLeft = down.l - dx; }
    });
    const up = () => { down = null; sc.classList.remove("drag"); };
    sc.addEventListener("pointerup", up); sc.addEventListener("pointerleave", up);
    sc.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    if (S.rmAnim) setTimeout(() => { S.rmAnim = null; }, 50);
  }
  function giveStamp(v, label) {
    S.rmAnim = {from: rmIdx(S.stamps)}; S.rmView = null;
    S.stamps = Math.min(26, S.stamps + 1); S.stampToday = true; S.balance -= v; S.points += 5; S.lr = Math.min(100, S.lr + 1);
    S.tx.unshift({t: label, d: "Baru saja", a: -v, p: 5});
  }
  function stampSheet(v, how) {
    const gift = {1: "Kuota internet 5 GB", 13: "Voucher makan dan minum", 26: "Hadiah utama"}[S.stamps];
    const lvDone = LEVELS.find(l => l[2] === S.stamps), lvNow = levelOf(S.stamps - 1);
    sheet(`<div class="stamp-won"><div class="rm-mini">${rumahScene(S.stamps, {anim: true})}<div class="stamp-big">${S.stamps}</div></div>
      <h3>${lvDone ? `${lvDone[0]} selesai!` : `Stempel ke-${S.stamps}, ${lvNow[0].toLowerCase()} bertambah`}</h3>
      <p>Stempel ke-${S.stamps} dari 26. ${rp(v)} ${how} masuk ke tabungan Misi 26 Hari, +5 Poin Rumah.</p>
      ${gift ? `<div class="sw-verdict ok">${G.check}<span><b>Hadiah terbuka:</b> ${gift}</span></div>` : `<p class="muted-s">${26 - S.stamps} stempel lagi menuju hadiah utama. Besok bisa nabung lagi.</p>`}
      ${okBtn("Lihat stempel")}</div>`);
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
        ${stageIcon(k, true)}<span><b>${PERSONAS[k].first} · ${STAGES[k].name}</b><small>${PERSONAS[k].desc}</small></span><span class="radio"></span></button>`).join("")}</div>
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
        <button data-go="transfer">${asset("m-transfer")}Transfer</button>
        <button data-go="tagihan">${asset("m-pembayaran")}Pembayaran</button>
        <button data-go="beli" data-tab="pulsa">${asset("m-pembelian")}Pembelian</button>
        <button data-go="beli" data-tab="ewallet">${ico("ic-topup", nimg("topup"))}Top-up</button>
        <button data-act="cardless">${fic("ic-cardless", asset("m-cardless"))}Cardless</button>
        <button data-go="beli" data-tab="data">${asset("m-lifestyle")}Lifestyle</button>
        <button data-go="poin">${asset("m-poin")}Bale Poin</button>
        <button data-go="aruskas">${fic("ic-aruskas", gi("navy", "flow"))}Arus Kas</button>
      </div>
      <div class="stitle"><h3>RUMAH balé</h3><span class="chip st-A">Usulan tim</span></div>
      <div class="menu">
        <button data-go="journey">${ico("ic-rumah", nimg("rumah"))}Langkah Rumah</button>
        <button data-go="misi26" data-switch="R">${stageIcon("R")}Misi 26 Hari</button>
        <button data-go="sewa" data-switch="U">${stageIcon("U")}Sewa ke Rumah</button>
        <button data-go="siapkpr" data-switch="M">${stageIcon("M")}Siap KPR</button>
        <button data-go="ceksiap" data-switch="A">${stageIcon("A")}Cek Siap KPR</button>
        <button data-go="rumahsaya" data-switch="H">${stageIcon("H")}Rumah Saya</button>
        <button data-go="gajisegini">${fic("ic-kalkulator", gi("purple", "calc"))}Kalkulator</button>
        <button data-go="pinjaman">${ico("ic-pinjaman", nimg("pinjaman"))}Pinjaman</button>
      </div>`),
    demo: el => sheet(`<h3>${esc(el.dataset.t || "Fitur")}</h3><p>Menu ini ada di aplikasi sungguhan dan tidak dibuat ulang di prototipe. Fokus prototipe ada di Langkah Rumah, Poin Rumah, Arus Kas, dan program tiap tahap.</p>${okBtn()}`),
    notif: () => sheet(`<h3>Notifikasi</h3>
      <div class="mission">${gi("purple", "key")}<span><b>Gaji masuk, DP ikut nambah</b><small>Setoran otomatis ke Dana Siap Akad berhasil.</small></span></div>
      <div class="mission">${asset("m-poin")}<span><b>+30 Poin Rumah</b><small>Misi QRIS minggu ini hampir selesai.</small></span></div>
      <div class="mission">${gi("amber", "!")}<span><b>Ini prototipe</b><small>Notifikasi di sini contoh, tidak ada yang dikirim.</small></span></div>`),
    "close-sheet": () => closeSheet(),
    "rm-view": el => { const i = +el.dataset.i; S.rmView = S.rmView === i || i === rmIdx(S.stamps) ? null : i; render(false, true); },
    "rm-step": el => { const i = clamp((S.rmView != null ? S.rmView : rmIdx(S.stamps)) + +el.dataset.d, 0, 5); S.rmView = i === rmIdx(S.stamps) ? null : i; render(false, true); },
    "rm-home": () => { S.rmView = null; render(false, true); },
    "rm-deco": el => {
      const d = DECOR[+el.dataset.i];
      if (S.decor[d.k]) return toast(`${d.t} sudah terpasang di rumahmu`);
      if (S.stamps < d.need) return sheet(`<div class="rm-need"><span class="rm-need-ic">${G.lock}</span><h3>Stempelnya belum cukup</h3>
        <div class="rm-need-it">${decorSvg(d)}</div>
        <p><b>${d.t}</b> terbuka di stempel ke-${d.need}. Kamu butuh ${d.need - S.stamps} stempel lagi.</p>
        <p class="muted-s">Nabung mulai Rp1.000 sehari buat dapat stempel.</p>
        ${S.stampToday ? `<button class="btn btn-line" data-act="close-sheet">Oke, besok nabung lagi</button>` : `<button class="btn btn-primary" data-act="nabung-pilih">Nabung sekarang</button>`}</div>`);
      S.decor[d.k] = true; S.points += 2; render(false, true);
      const b = app.querySelectorAll(".rm-deco")[+el.dataset.i]; if (b) b.classList.add("pop");
      toast(`${d.t} terpasang · +2 Poin Rumah`);
    },
    stamp: el => {
      const v = +(el && el.dataset.v) || 1000;
      giveStamp(v, "Nabung Misi 26 Hari");
      stampSheet(v, "dari saldo"); S.rmAnim = null; render(false, true);
    },
    "nabung-pilih": () => sheet(`<h3>Nabung hari ini</h3><p>Pilih cara nabung. Minimal Rp1.000 sudah dapat satu stempel.</p>
      <button class="row-btn" data-act="nabung-qris"><img class="ai" src="assets/kit/n-qris.png" alt=""><span><b>Jajan pakai QRIS + sisihkan Rp1.000</b><small>Bayar di kantin, sekalian nabung. Paling sering dipakai.</small></span>${I.chev}</button>
      <button class="row-btn" data-act="nabung-saldo">${gi("teal", "coins")}<span><b>Setor dari saldo</b><small>Pilih nominal, langsung masuk ke tabungan misi.</small></span>${I.chev}</button>`),
    "nabung-qris": () => { S.qrisNabung = 1000; closeSheet(); go("qris"); },
    "nabung-saldo": () => sheet(`<h3>Setor dari saldo</h3><p>Uangnya pindah ke tabungan Misi 26 Hari milikmu sendiri.</p>
      <div class="chips">${[1000, 2000, 5000, 10000].map(v => `<button class="chipbtn" data-act="stamp" data-v="${v}">${rp(v)}</button>`).join("")}</div>
      <p class="muted-s" style="margin-top:12px">Simulasi. Tidak ada uang yang berpindah.</p>`),
    "qris-nabung": () => { S.qrisNabung = S.qrisNabung ? 0 : 1000; ACTS.scan(); },
    ep: el => {
      const i = +el.dataset.i;
      if (i < S.episodes) return toast("Episode ini sudah kamu tonton");
      if (i > S.episodes) return toast("Tonton episode sebelumnya dulu");
      S.episodes++; S.points += 20; render(false, true); toast(`Episode ${i + 1} selesai · +20 Poin Rumah`);
    },
    auto: el => { const k = el.dataset.k; S.auto[k] = !S.auto[k]; render(false, true); toast(S.auto[k] ? "Diatur otomatis (demo)" : "Dimatikan (demo)"); },
    tg: el => { const k = el.dataset.k; S.tagihan[k] = !S.tagihan[k]; render(false, true); toast(S.tagihan[k] ? "Tagihan diatur otomatis · dapat Poin Rumah" : "Tagihan dimatikan"); },
    settarget: () => { const r = hitung(S.calc); S.danaTarget = Math.max(1000000, r5(r.danaAwal, 100000)); toast(`Target Dana Siap Akad jadi ${rpShort(S.danaTarget)}`); go(S.persona === "H" ? "rumahsaya" : "siapkpr"); },
    ajukan: () => { const c = S.calc, r = hitung(c);
      sheet(`<h3>Ajukan KPR · 1 dari 2</h3><p>Data ini diambil dari Kalkulator Rumah dan Cek Siap KPR.</p>
        <div class="card flat"><div class="kv"><span>Harga rumah</span><b>${rpShort(c.harga)}</b></div><div class="kv"><span>DP</span><b>${r.dp}% · ${rpShort(c.harga * r.dp / 100)}</b></div>
        <div class="kv"><span>Tenor</span><b>${r.tenor} tahun</b></div><div class="kv"><span>Cicilan</span><b>${rp(r5(r.cicilan, 1000))}</b></div><div class="kv"><span>Status kalkulator</span><b>${r.status[0]}</b></div></div>
        <div style="display:flex;gap:10px;margin-top:14px"><button class="btn btn-line" data-go="gajisegini">Ubah</button><button class="btn btn-primary" data-act="ajukan2">Lanjut</button></div>`); },
    ajukan2: () => sheet(`<h3>Ajukan KPR · 2 dari 2</h3><p>Dokumen yang di aplikasi sungguhan bisa terisi dari data balé:</p>
      ${["Riwayat gaji masuk 12 bulan", "Riwayat transaksi harian", "Saldo Dana Siap Akad", "Hasil Cek Siap KPR"].map(t => `<div class="check"><span class="ck ok">✓</span><span><b>${t}</b><small>Terisi otomatis (contoh)</small></span></div>`).join("")}
      <div class="check"><span class="ck half">!</span><span><b>KTP dan NPWP</b><small>Diunggah nasabah di aplikasi sungguhan. Prototipe tidak meminta dokumen.</small></span></div>
      <button class="btn btn-primary" style="margin-top:14px" data-act="ajukan3">Simpan draf pengajuan</button>`),
    ajukan3: () => { const r = hitung(S.calc); S.kpr = {harga: S.calc.harga, cicilan: r.cicilan, tenor: r.tenor}; closeSheet(); render(false, true); toast("Draf pengajuan tersimpan di prototipe (simulasi)"); },
    cset: el => { const f = el.dataset.f; S.calc[f] = +el.dataset.v; if (f === "harga" && S.calc.harga > 185000000 && S.calc.dp < 5) S.calc.dp = 5; render(false, true); },
    "calc-reset": () => { S.calc = calcDefaults(S.persona); render(false, true); toast("Diisi ulang dari riwayat transaksi"); },
    ask: el => ask(el.dataset.q),
    "ask-free": () => { const i = document.getElementById("askq"); if (i) ask(i.value); },
    "tf-to": el => { S.tf.to = +el.dataset.i; render(false, true); },
    "tf-amt": el => { S.tf.amt = +el.dataset.v; render(false, true); },
    "tf-confirm": () => { const t = TF_TO[S.tf.to];
      if (S.tf.amt > S.balance) return toast("Saldo contoh tidak cukup");
      sheet(`<h3>Konfirmasi transfer</h3><div class="card flat"><div class="kv"><span>Ke</span><b>${t[0]}</b></div><div class="kv"><span>Rekening</span><b>${t[1]}</b></div><div class="kv"><span>Jumlah</span><b>${rp(S.tf.amt)}</b></div><div class="kv"><span>Biaya</span><b>Rp0 (contoh)</b></div></div>
        <p style="font-size:12px">Simulasi. Tidak ada PIN dan tidak ada uang yang berpindah.</p><button class="btn btn-primary" style="margin-top:14px" data-act="tf-send">Kirim ${rp(S.tf.amt)}</button>`); },
    "tf-send": () => { const t = TF_TO[S.tf.to]; payDone({title: "Transfer berhasil", amount: S.tf.amt, merchant: t[0], tx: "Transfer ke " + t[0]}); },
    "beli-tab": el => { S.beliTab = el.dataset.v; render(false, true); },
    "beli-pick": el => { const [t, a] = BELI[S.beliTab][+el.dataset.i];
      sheet(`<h3>Konfirmasi pembelian</h3><div class="card flat"><div class="kv"><span>Produk</span><b>${t}</b></div><div class="kv"><span>Harga</span><b>${rp(a)}</b></div><div class="kv"><span>Poin Rumah</span><b style="color:var(--green)">+${Math.round(a / 10000)} poin</b></div></div>
        <p style="font-size:12px">Simulasi. Tidak ada PIN dan tidak ada uang yang berpindah.</p><button class="btn btn-primary" style="margin-top:14px" data-act="beli-pay" data-i="${el.dataset.i}">Bayar ${rp(a)}</button>`); },
    "beli-pay": el => { const [t, a] = BELI[S.beliTab][+el.dataset.i]; payDone({title: "Pembelian berhasil", amount: a, merchant: t, pts: Math.round(a / 10000), mission: S.beliTab === "ewallet" && S.persona === "U" ? "Kampus Pass +1 transaksi" : ""}); },
    bill: el => { const key = el.dataset.k, b = BILLS[key], a = S.persona === "H" && key === "listrik" ? 312000 : b[1];
      sheet(`<h3>Bayar ${b[0]}</h3><div class="card flat"><div class="kv"><span>ID pelanggan</span><b>0000 1234 5678 (contoh)</b></div><div class="kv"><span>Tagihan Desember</span><b>${rp(a)}</b></div><div class="kv"><span>Poin Rumah</span><b style="color:var(--green)">+${Math.round(a / 10000)} poin</b></div></div>
        <p style="font-size:12px">Simulasi. Tidak ada PIN dan tidak ada uang yang berpindah.</p><button class="btn btn-primary" style="margin-top:14px" data-act="bill-pay" data-k="${key}" data-a="${a}">Bayar ${rp(a)}</button>`); },
    "bill-pay": el => { const b = BILLS[el.dataset.k], a = +el.dataset.a; payDone({title: "Tagihan terbayar", amount: a, merchant: b[0], pts: Math.round(a / 10000), mission: S.persona === "H" ? "Rumah Saya 90 Hari +1" : "Tagihan bulan ini beres", tx: "Tagihan " + b[0].toLowerCase()}); },
    paysewa: () => sheet(`<h3>Bayar sewa hunian</h3><div class="card flat"><div class="kv"><span>Ke</span><b>Pak Harun, pemilik kos</b></div><div class="kv"><span>Sewa Januari</span><b>${rp(S.sewa)}</b></div><div class="kv"><span>Poin Rumah</span><b style="color:var(--green)">+${Math.round(S.sewa / 10000)} poin</b></div></div>
      <p style="font-size:12px">Riwayat bayar sewa ikut jadi bukti kemampuan bayar saat nanti mengajukan KPR. Simulasi, tidak ada uang yang berpindah.</p><button class="btn btn-primary" style="margin-top:14px" data-act="sewa-pay">Bayar ${rp(S.sewa)}</button>`),
    "sewa-set": el => { S.sewa = +el.dataset.v; render(false, true); },
    "sewa-pay": () => payDone({title: "Sewa terbayar", amount: S.sewa, merchant: "Pak Harun, pemilik kos", pts: Math.round(S.sewa / 10000), mission: "Riwayat sewa +1 bulan", tx: "Bayar sewa hunian"}),
    atur: () => sheet(`<h3>Kartu pertama di beranda</h3><p>Pilih kartu yang tampil paling depan.</p>
      ${["Saldo Rekening Utama", "Program tahapmu", "Langkah Rumah"].map((t, i) => `<button class="row-btn pick${S.card === i ? " on" : ""}" data-act="atur-set" data-i="${i}"><span><b>${t}</b></span><span class="radio"></span></button>`).join("")}`),
    "atur-set": el => { S.card = +el.dataset.i; closeSheet(); render(false, true); },
    addauto: () => sheet(`<h3>Tambah Transaksi Otomatis</h3><p>Atur sekali, jalan sendiri tiap bulan. Tiap transaksi otomatis menambah Poin Rumah.</p>
      ${Object.entries(EXTRA_AUTO).map(([key, x]) => `<div class="row-btn">${x[2]()}<span><b>${x[0]}</b><small>${x[1]}</small></span><button class="toggle${S.extra[key] ? " on" : ""}" data-act="extra" data-k="${key}" aria-label="${x[0]}" aria-pressed="${!!S.extra[key]}"></button></div>`).join("")}${okBtn("Selesai")}`),
    extra: el => { const key = el.dataset.k; S.extra[key] = !S.extra[key]; ACTS.addauto(); render(false, true); toast(S.extra[key] ? "Ditambahkan ke Transaksi BulananKu" : "Dihapus dari Transaksi BulananKu"); },
    pickmonth: () => sheet(`<h3>Pilih ${S.ak.mode === "tanggal" ? "minggu di bulan" : "bulan"}</h3><div class="chips" style="margin-top:12px">${MONTHS.map((m, i) => `<button class="chipbtn${S.ak.m === i ? " on" : ""}" data-act="akmon" data-v="${i}">${m} 2026</button>`).join("")}</div>`),
    akmon: el => { S.ak.m = +el.dataset.v; S.ak.sisih = false; closeSheet(); render(false, true); },
    pickacct: () => { const k = S.persona;
      sheet(`<h3>Pilih rekening</h3>
        <div class="row-btn pick on">${avatar(k, 36)}<span><b>Tabungan utama</b><small>${PERSONAS[k].acct} · ${rp(S.balance)}</small></span><span class="radio"></span></div>
        ${k === "M" || k === "A" ? `<div class="row-btn">${gi("purple", "key")}<span><b>Dana Siap Akad</b><small>Rekening terpisah · ${rp(S.dana)}</small></span></div>` : ""}
        ${k === "H" ? `<div class="row-btn">${gi("teal", "shield")}<span><b>Bantalan Cicilan</b><small>Rekening terpisah · ${rp(S.bantalan)}</small></span></div>` : ""}
        <p class="muted-s" style="margin-top:10px">Arus Kas di prototipe membaca rekening utama. Semua nomor adalah contoh.</p>${okBtn()}`); },
    invite: () => sheet(`<h3>Ajak teman Misi Bareng</h3><p>Salin pesan ini dan kirim sendiri lewat chat. Prototipe tidak mengirim apa pun.</p>
      <div class="card flat" style="font-size:13px;line-height:1.5">Yuk ikut Misi 26 Hari di balé! Nabung mulai Rp1.000 sehari, kalau kita bertiga tembus 13 stempel semua dapat bonus kuota. (pesan contoh)</div>
      <button class="btn btn-primary" style="margin-top:14px" data-act="invite-copy">Salin pesan</button>`),
    "invite-copy": () => { try { navigator.clipboard.writeText("Yuk ikut Misi 26 Hari di balé! Nabung mulai Rp1.000 sehari, kalau kita bertiga tembus 13 stempel semua dapat bonus kuota."); } catch (e) {}
      if (!S.friends.some(f => f[0] === "Dinda")) S.friends.push(["Dinda", 0]); closeSheet(); render(false, true); toast("Pesan disalin · Dinda masuk tim Misi Bareng (contoh)"); },
    kuis: () => { S.quiz = {i: 0, score: 0}; ACTS.kuisq(); },
    kuisq: () => { const q = KUIS[S.quiz.i];
      sheet(`${isZ() ? '<img class="sheet-ic" src="assets/fun/ic-kuis.webp" alt="">' : ""}<h3>Kuis Rumah · ${S.quiz.i + 1} dari ${KUIS.length}</h3><p style="font-size:14px;color:var(--navy);font-weight:600">${q[0]}</p>
        ${q[1].map((o, j) => `<button class="row-btn pick" data-act="kuisa" data-j="${j}"><span><b>${o}</b></span><span class="radio"></span></button>`).join("")}`); },
    kuisa: el => { const q = KUIS[S.quiz.i], ok = +el.dataset.j === q[2];
      if (ok) { S.quiz.score++; S.points += 10; }
      toast(ok ? "Benar · +10 Poin Rumah" : `Kurang tepat. Jawabannya: ${q[1][q[2]]}`);
      S.quiz.i++;
      if (S.quiz.i < KUIS.length) return ACTS.kuisq();
      sheet(`<h3>Kuis selesai</h3><p>Benar ${S.quiz.score} dari ${KUIS.length}. Kamu dapat ${S.quiz.score * 10} Poin Rumah.</p>${okBtn("Mantap")}`); render(false, true); },
    kelas: el => { const i = +el.dataset.i;
      if (S.kelas[i]) return toast("Video ini sudah kamu tonton");
      sheet(`<h3>Kelas Rumah 30 Detik</h3><div class="vid"><div class="vid-bar"><i></i></div><span>${G.play}</span></div><p>Memutar video contoh...</p>`);
      setTimeout(() => { if (!sheetRoot.querySelector(".vid")) return; S.kelas[i] = true; S.points += 10; closeSheet(); render(false, true); toast("Video selesai · +10 Poin Rumah"); }, 2600); },
    layanan: () => sheet(`<h3>Layanan rumah</h3><p>Mitra contoh untuk urusan rumah baru.</p>
      ${[["Perbaikan ringan", "Tukang mitra · mulai Rp150.000", "wrench"], ["Kebersihan rumah", "Jasa mitra · mulai Rp120.000", "star"], ["Asuransi rumah", "Perlindungan kebakaran · info produk", "shield"]].map(([t, d, g], i) => `<button class="row-btn" data-act="layanan-set" data-t="${t}">${gi(["blue", "pink", "navy"][i], g)}<span><b>${t}</b><small>${d}</small></span>${I.chev}</button>`).join("")}`),
    "layanan-set": el => { closeSheet(); toast(`${el.dataset.t}: jadwal contoh Sabtu 10.00 (simulasi)`); },
    cardless: () => sheet(`<h3>Tarik tunai tanpa kartu</h3><p>Pilih nominal, lalu kode dibuat untuk dipakai di ATM.</p>
      <div class="chips">${[100000, 300000, 500000].map(v => `<button class="chipbtn" data-act="cardless-go" data-v="${v}">${rpShort(v)}</button>`).join("")}</div>`),
    "cardless-go": el => sheet(`<h3>Kode tarik tunai</h3><div class="card flat" style="text-align:center"><small>Nominal ${rp(+el.dataset.v)}</small><div class="big-num" style="color:var(--navy);letter-spacing:.2em;margin-top:6px">0000 00</div><small>Kode contoh, tidak bisa dipakai di ATM</small></div>${okBtn()}`),
    info: el => { const t = {
        subsidi: ["KPR subsidi", "Untuk rumah pertama dengan harga dan penghasilan di bawah batas pemerintah. Di prototipe, batasnya diasumsikan rumah sampai Rp185 jt dan gaji sampai Rp8 jt, bunga tetap 5%, DP mulai 1%. Syarat resminya dicek saat pengajuan."],
        komersial: ["KPR komersial", "Untuk rumah di atas batas subsidi. Di prototipe diasumsikan bunga 8% dan DP minimal 5%. Angka resmi mengikuti penawaran saat pengajuan."],
        pinjam: ["balé pinjam", "Pinjaman multiguna yang ada di aplikasi balé sungguhan. Alurnya tidak dibuat ulang di prototipe ini."]
      }[el.dataset.k];
      sheet(`<h3>${t[0]}</h3><p>${t[1]}</p><div style="display:flex;gap:10px;margin-top:14px"><button class="btn btn-line" data-act="close-sheet">Tutup</button><button class="btn btn-primary" data-go="gajisegini">Hitung di kalkulator</button></div>`); },
    tukar: () => {
      if (S.points < 100) return toast("Minimal 100 poin untuk ditukar");
      const v = S.points * 1.2; S.dana += v; S.tx.unshift({t: "Tukar Poin Rumah ke Dana Siap Akad", d: "Baru saja", a: v, p: 0});
      S.points = 0; render(false, true); toast(`${rp(v)} masuk ke Dana Siap Akad (demo)`);
    },
    siklus: () => sheet(`<h3>Tabungan anak</h3><p>Saat anak masuk usia sekolah, orang tua bisa membukakan tabungan pelajar dengan persetujuan orang tua. Anak lalu memulai tahap Rintis, dan siklus RUMAH berulang.</p>${okBtn()}`),
    about: () => sheet(`<h3>Tentang prototipe ini</h3>
      <p>Prototipe yang bisa diklik untuk RUMAH balé, konsep fitur di dalam aplikasi balé by BTN, dengan program Rintis, Upgrade, Menabung, Akad, Huni, dan Harian Jadi Rumah. Dibuat tim peserta 23rd MIST IMCC FEB UI sebagai bahan paper.</p>
      <p>Tata letak dan warna mengikuti aplikasi balé, memakai aset ikon yang dibagikan ke peserta. Ini tetap prototipe konsep, bukan aplikasi resmi BTN. Semua nama, saldo, rekening, dan angka adalah contoh. Program dan angka berstatus usulan tim.</p>
      <p>Prototipe tidak meminta data pribadi, tidak memakai kamera, dan tidak terhubung ke rekening mana pun. Satu-satunya yang dikirim keluar adalah pertanyaan dan angka simulasi di asisten Kalkulator Rumah, ke Gemini (Google), bila asisten aktif.</p>${okBtn("Tutup")}`),
    scan: () => {
      const merchants = {R: ["Kantin Bu Tini", 12000], U: ["Fotokopi Pojok Kampus", 9500], M: ["Nasi Uduk Mas Ari", 23000], A: ["Kopi Teman Siang", 28000], H: ["Warung komplek Bu Sri", 46000]};
      const [m, a] = merchants[S.persona], nb = S.persona === "R" && !S.stampToday ? (S.qrisNabung || 0) : 0;
      sheet(`<h3>Konfirmasi pembayaran</h3>
        <div class="card" style="margin-top:12px;box-shadow:none;background:var(--panel);border:0">
          <div class="kv"><span>Ke</span><b>${m}</b></div><div class="kv"><span>Jajan</span><b>${rp(a)}</b></div>
          ${S.persona === "R" && !S.stampToday ? `<div class="row-btn nb-row">${gi("teal", "coins")}<span><b>Sisihkan Rp1.000 ke Misi 26 Hari</b><small>Dapat stempel ke-${S.stamps + 1}</small></span>
            <button class="toggle${nb ? " on" : ""}" data-act="qris-nabung" aria-label="Sisihkan ke Misi 26 Hari" aria-pressed="${!!nb}"></button></div>` : ""}
          <div class="kv"><span>Total dari rekening contoh</span><b>${rp(a + nb)}</b></div>
          <div class="kv"><span>Poin Rumah</span><b style="color:var(--green)">+${Math.round(a / 1000) + (nb ? 5 : 0)} poin</b></div></div>
        <p style="font-size:12px">Simulasi. Tidak ada PIN dan tidak ada uang yang berpindah.</p>
        <button class="btn btn-primary" style="margin-top:14px" data-act="pay" data-m="${esc(m)}" data-a="${a}" data-nb="${nb}">Bayar ${rp(a + nb)}</button>`);
    },
    pay: el => {
      const a = +el.dataset.a, m = el.dataset.m, pts = Math.round(a / 1000), before = S.lr;
      S.balance -= a; S.points += pts; S.lr = Math.min(100, +(S.lr + 0.5).toFixed(1));
      S.tx.unshift({t: "QRIS · " + m, d: "Baru saja", a: -a, p: pts});
      const nb = +el.dataset.nb || 0;
      if (nb) giveStamp(nb, "Sisihkan jajan ke Misi 26 Hari");
      S.qrisNabung = 0;
      S.lastPay = {amount: a, merchant: m, pts: pts + (nb ? 5 : 0), lrUp: S.lr > before, mission: nb ? `Stempel ke-${S.stamps} Misi 26 Hari` : S.persona === "R" ? "Jajan QRIS selesai" : "Misi QRIS +1", stamp: nb ? S.stamps : 0};
      closeSheet(); S.hist = nb ? ["home", "misi26"] : ["home"]; go("success", {replace: true});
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
    if (t.dataset.tab) S.beliTab = t.dataset.tab;
    if (t.dataset.go) return go(t.dataset.go);
    const fn = ACTS[t.dataset.act]; if (fn) fn(t);
  });
  document.addEventListener("input", e => {
    const t = e.target; if (!t.dataset || !t.dataset.input) return;
    const path = t.dataset.input.split(".");
    if (path.length === 2) S[path[0]][path[1]] = +t.value; else S[path[0]] = +t.value;
    if (path[0] === "calc" && path[1] === "harga" && S.calc.harga > 185000000 && S.calc.dp < 5) S.calc.dp = 5;
    render(false, true);
    const again = app.querySelector(`[data-input="${t.dataset.input}"]`); if (again) again.focus();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeSheet();
    if (e.key === "Enter" && e.target.id === "askq") ask(e.target.value);
  });
  window.RUMAH = {go: r => go(r), route: () => S.route, persona: () => S.persona, loggedIn: () => !["splash", "onb", "landing"].includes(S.route)};

  loadPersona("M");
  render();
})();
