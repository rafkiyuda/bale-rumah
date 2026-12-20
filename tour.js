/* Tur panduan RUMAH balé: berjalan dari beranda ke layar-layar fitur baru.
   Hanya membaca DOM dan berpindah layar lewat window.RUMAH; tidak mengubah data. */
(() => {
  "use strict";
  const device = document.querySelector(".device");
  const app = document.getElementById("app");
  if (!device || !app || !window.RUMAH) return;
  const R = window.RUMAH;
  const T = n => `[data-tour="${n}"]`;

  /* langkah umum; langkah per tahap disisipkan sesuai profil demo */
  const HOME = [
    {route: "home", sel: T("poin-pill"), title: "Poin Rumah", text: "Tiap bayar QRIS, tagihan, pembelian, dan setoran menambah poin. Poinnya bisa ditukar jadi tabungan DP."},
    {route: "home", sel: T("menu-rumah"), title: "Menu RUMAH", text: "Fitur baru di menu utama. Dari sini nasabah masuk ke lima tahap RUMAH."},
    {route: "home", sel: T("langkah"), title: "Langkah Rumah", text: "Progres menuju rumah pertama yang ikut naik tahap: Rintis, Upgrade, Menabung, Akad, Huni."},
    {route: "home", sel: T("program"), title: "Program tahapmu", text: "Program berganti sesuai tahap profil. Kita buka programnya sebentar lagi."},
    {route: "home", sel: T("misi"), title: "Harian Jadi Rumah", text: "Misi transaksi harian. Ketuk misinya untuk langsung mengerjakan."},
    {route: "journey", sel: T("tahap"), title: "Lima tahap RUMAH", text: "Tahap yang sudah lewat, tahap sekarang, dan pratinjau tahap berikutnya. Ketuk tahap mana pun untuk mencobanya."}
  ];
  const STAGE = {
    R: [
      {route: "misi26", sel: T("stempel"), title: "Misi 26 Hari", text: "Nabung mulai Rp1.000 sehari dapat satu stempel. Ada 30 hari, jadi boleh bolong 4 hari."},
      {route: "misi26", sel: T("hadiah"), title: "Hadiah stempel", text: "Hadiah di stempel ke-1, 13, dan 26 supaya semangat sampai akhir."},
      {route: "misi26", sel: T("kelas"), title: "Kelas Rumah 30 Detik", text: "Video pendek dan kuis. Tiap selesai menambah Poin Rumah."}
    ],
    U: [
      {route: "sewa", sel: T("sewa-sim"), title: "Dari Sewa ke Rumah", text: "Geser angka sewa, lalu bandingkan dengan cicilan rumah subsidi."},
      {route: "sewa", sel: T("episode"), title: "Seri edukasi", text: "Enam episode singkat soal biaya hunian, DP, dan KPR. Tiap episode +20 poin."},
      {route: "sewa", sel: T("kampus"), title: "Kampus Pass", text: "Benefit mitra bergilir untuk mahasiswa yang aktif bertransaksi."}
    ],
    M: [
      {route: "siapkpr", sel: T("dana"), title: "Dana Siap Akad", text: "Tabungan terpisah untuk DP dan biaya akad, terisi otomatis tiap gajian."},
      {route: "siapkpr", sel: T("kunci"), title: "Kunci Akad", text: "12 setoran bulanan membuka bebas biaya provisi, administrasi, dan appraisal saat akad."},
      {route: "siapkpr", sel: T("otomatis"), title: "Atur sekali, jalan sendiri", text: "Gajian Mampir, setoran, dan tagihan berjalan otomatis. Coba nyalakan atau matikan."}
    ],
    A: [
      {route: "ceksiap", sel: T("cek-status"), title: "Cek Siap KPR", text: "Status kesiapan dari enam hal, termasuk riwayat transaksi harian."},
      {route: "ceksiap", sel: T("cek-list"), title: "Enam hal yang dicek", text: "Yang belum siap terlihat jelas, lengkap dengan perkiraan kapan siap."},
      {route: "ceksiap", sel: T("ajukan"), title: "Ajukan KPR", text: "Data dari kalkulator dan Cek Siap KPR langsung terisi di draf pengajuan."}
    ],
    H: [
      {route: "rumahsaya", sel: T("cicilan"), title: "Rumah Saya", text: "Cicilan, tenor, dan rumah dalam satu kartu setelah serah terima kunci."},
      {route: "rumahsaya", sel: T("tagihan-rumah"), title: "Sekalian di sini", text: "Listrik, air, iuran, dan internet rumah bisa otomatis dan tetap dapat poin."},
      {route: "rumahsaya", sel: T("bantalan"), title: "Bantalan Cicilan", text: "Tabungan cadangan untuk tiga kali cicilan, bisa ditarik kapan saja."}
    ]
  };
  const TAIL = [
    {route: "gajisegini", sel: T("kalk-riwayat"), title: "Kalkulator Rumah", text: "Gaji dan pengeluaran dibaca dari riwayat transaksi 12 bulan, lalu digabung dengan umur dan target rumah."},
    {route: "gajisegini", sel: T("kalk-hasil"), title: "Hasil hitungan", text: "Cicilan, batas aman, dana awal, saran setoran, dan perkiraan kapan siap akad."},
    {route: "gajisegini", sel: T("asisten"), title: "Tanya asisten", text: "Tanya soal cicilan, subsidi, atau cara biar lebih cepat. Jawabannya memakai angka hitunganmu."},
    {route: "poin", sel: T("tukar"), title: "Tukar poin", text: "Poin Rumah bisa ditukar ke Dana Siap Akad. Transaksi harian berubah jadi DP."},
    {route: "aruskas", sel: T("ke-rumah"), title: "Arus Kas", text: "Lihat berapa bagian pengeluaran yang sudah mengalir ke rumah tahun ini."},
    {route: "home", sel: ".nav .scan", title: "Coba bayar QRIS", text: "Bayar di warung contoh, lalu lihat Poin Rumah dan Langkah Rumah ikut naik. Tur selesai!", pad: 2}
  ];
  const steps = () => [...HOME, ...(STAGE[R.persona()] || []), ...TAIL];

  let list = [], i = 0, active = false, moving = false, layer, spot, card, fab;
  const KEY = "rumahTourDone";
  const el = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; };

  function build() {
    layer = el("div", "tour-layer"); layer.setAttribute("role", "dialog"); layer.setAttribute("aria-modal", "true"); layer.setAttribute("aria-label", "Tur panduan");
    spot = el("div", "tour-spot");
    card = el("div", "tour-card");
    layer.append(spot, card);
    layer.addEventListener("click", e => {
      const b = e.target.closest("[data-tb]"); if (!b) return;
      e.stopPropagation();
      const a = b.dataset.tb;
      if (a === "next") step(i + 1); else if (a === "prev") step(i - 1); else end();
    });
    device.append(layer);
  }

  function place(s) {
    const target = document.querySelector(s.sel);
    if (!target) return false;
    const sc = target.closest(".scroll");
    if (sc) {
      const tr = target.getBoundingClientRect(), sr = sc.getBoundingClientRect();
      if (tr.top < sr.top + 70 || tr.bottom > sr.bottom - 30) sc.scrollTop += tr.top - sr.top - 80;
    }
    reposition(s);
    return true;
  }

  function reposition(s) {
    const target = document.querySelector(s.sel);
    if (!target) return;
    requestAnimationFrame(() => {
      const d = device.getBoundingClientRect(), r = target.getBoundingClientRect(), p = s.pad ?? 6;
      const top = r.top - d.top - p, left = r.left - d.left - p, w = r.width + 2 * p, h = Math.min(r.height + 2 * p, d.height * .5);
      Object.assign(spot.style, {top: top + "px", left: left + "px", width: w + "px", height: h + "px",
        borderRadius: getComputedStyle(target).borderRadius === "50%" ? "50%" : "16px"});
      const below = top + h + 12, cardH = card.offsetHeight || 170;
      const fitsBelow = below + cardH < d.height - 8;
      card.style.top = (fitsBelow ? below : Math.max(40, top - cardH - 12)) + "px";
      card.classList.toggle("up", !fitsBelow);
    });
  }

  const focusNext = () => { const b = card.querySelector(".tour-next"); if (b) b.focus({preventScroll: true}); };
  function step(n) {
    if (n < 0) n = 0;
    if (n >= list.length) return end(true);
    i = n;
    const s = list[i];
    card.innerHTML = `<div class="tour-count">${i + 1} dari ${list.length}</div>
      <b>${s.title}</b><p>${s.text}</p>
      <div class="tour-actions"><button data-tb="end" class="tour-skip">Lewati</button>
        <span>${i > 0 ? '<button data-tb="prev" class="tour-prev">Kembali</button>' : ""}
        <button data-tb="next" class="tour-next">${i === list.length - 1 ? "Selesai" : "Lanjut"}</button></span></div>`;
    if (R.route() !== s.route) {
      moving = true; layer.classList.add("moving");
      R.go(s.route);
      setTimeout(() => {
        moving = false; layer.classList.remove("moving");
        if (!place(s)) return step(i + 1);
        focusNext();
      }, 420);
    } else {
      if (!place(s)) return step(i + 1);
      focusNext();
    }
  }

  function start(fromRoute) {
    if (active || !R.loggedIn()) return;
    list = steps();
    let n = 0;
    if (fromRoute && fromRoute !== "home") { const j = list.findIndex(s => s.route === fromRoute); if (j > 0) n = j; }
    active = true;
    if (!layer) build();
    layer.hidden = false;
    if (fab) fab.hidden = true;
    const sc = app.querySelector(".scroll"); if (sc && n === 0) sc.scrollTop = 0;
    setTimeout(() => step(n), 60);
  }

  function end(done) {
    active = false;
    if (layer) layer.hidden = true;
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    syncFab();
    if (done) toast("Tur selesai. Tombol Tur di kanan bawah bisa memutar ulang.");
  }

  function toast(msg) {
    const t = document.getElementById("toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2600);
  }

  const NO_FAB = ["splash", "onb", "landing", "qris", "success"];
  function syncFab() {
    const route = R.route(), show = R.loggedIn() && !NO_FAB.includes(route);
    if (!fab) {
      fab = el("button", "tour-fab", '<span aria-hidden="true">?</span> Tur');
      fab.setAttribute("aria-label", "Mulai tur panduan");
      fab.addEventListener("click", e => { e.stopPropagation(); start(R.route()); });
      device.append(fab);
    }
    fab.hidden = !show || active;
    if (route === "home" && !active) {
      let done = false; try { done = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
      if (!done) setTimeout(() => { if (R.route() === "home") start("home"); }, 700);
    }
  }

  new MutationObserver(() => {
    if (active && !moving && list[i] && R.route() !== list[i].route) end();
    if (!active) syncFab();
  }).observe(app, {childList: true});
  window.addEventListener("resize", () => { if (active) step(i); });
  document.addEventListener("scroll", () => { if (active && !moving && list[i]) reposition(list[i]); }, true);
  document.addEventListener("keydown", e => {
    if (!active) return;
    if (e.key === "Escape") end(); else if (e.key === "ArrowRight") step(i + 1); else if (e.key === "ArrowLeft") step(i - 1);
  });
  syncFab();
})();
