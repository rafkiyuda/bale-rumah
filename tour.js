/* Tur panduan RUMAH balé: menyorot bagian beranda satu per satu.
   Berdiri sendiri, hanya membaca DOM dan memicu klik; tidak mengubah data. */
(() => {
  "use strict";
  const device = document.querySelector(".device");
  const app = document.getElementById("app");
  if (!device || !app) return;

  const STEPS = [
    {sel: ".hhead .pts-pill", title: "Poin Rumah", text: "Tiap bayar QRIS, tagihan, dan setoran menambah poin. Poinnya bisa ditukar jadi tabungan DP."},
    {sel: ".hsheet > .wcard:first-child", title: "Atur sekali, jalan sendiri", text: "Gaji mampir, setoran ke Dana Siap Akad, dan tagihan bulanan berjalan otomatis setiap bulan."},
    {sel: '.menu [data-go="journey"]', title: "Menu RUMAH", text: "Fitur baru di menu utama. Dari sini nasabah masuk ke lima tahap RUMAH."},
    {sel: ".hsheet .bn-rumah", title: "Pintu masuk RUMAH balé", text: "Banner ini mengajak nasabah memulai perjalanan dari rekening pertama sampai rumah pertama."},
    {sel: '.hsheet > button.wcard[data-go="journey"]', title: "Langkah Rumah", text: "Kartu progres yang ikut naik tahap: Rintis, Upgrade, Menabung, Akad, Huni."},
    {sel: ".hsheet .stitle + button.wcard:not([data-go=\"journey\"])", title: "Program tahapmu", text: "Program berganti sesuai tahap profil. Coba ganti profil demo untuk melihat tahap lain."},
    {sel: ".hsheet > div.wcard:last-of-type", title: "Harian Jadi Rumah", text: "Misi transaksi harian. Transaksi yang sama, ujungnya rumah pertama."},
    {sel: ".nav .scan", title: "Coba bayar QRIS", text: "Bayar di warung contoh, lalu lihat Poin Rumah dan Langkah Rumah ikut naik.", pad: 2},
    {sel: '.nav [data-go="aruskas"]', title: "Arus Kas", text: "Lihat berapa bagian pengeluaran yang sudah mengalir ke rumah bulan ini."},
    {sel: '.nav [data-go="profil"]', title: "Ganti profil demo", text: "Dari Profil, kamu bisa masuk sebagai Raka, Alya, Nadia, Bima, atau Dimas untuk melihat tahap R sampai H."}
  ];

  let i = 0, active = false, layer, spot, card, fab;
  const KEY = "rumahTourDone";

  function el(tag, cls, html) { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; }

  function build() {
    layer = el("div", "tour-layer"); layer.setAttribute("role", "dialog"); layer.setAttribute("aria-modal", "true"); layer.setAttribute("aria-label", "Tur panduan");
    spot = el("div", "tour-spot");
    card = el("div", "tour-card");
    layer.append(spot, card);
    layer.addEventListener("click", e => {
      const b = e.target.closest("[data-tour]"); if (!b) return;
      e.stopPropagation();
      const a = b.dataset.tour;
      if (a === "next") step(i + 1); else if (a === "prev") step(i - 1); else end();
    });
    device.append(layer);
  }

  function visibleSteps() { return STEPS.filter(s => document.querySelector(s.sel)); }

  function place(s) {
    const target = document.querySelector(s.sel);
    if (!target) return false;
    const sc = target.closest(".scroll");
    if (sc) {
      const tr = target.getBoundingClientRect(), sr = sc.getBoundingClientRect();
      if (tr.top < sr.top + 70 || tr.bottom > sr.bottom - 30) sc.scrollTop += tr.top - sr.top - Math.max(80, (sr.height - tr.height) / 3);
    }
    reposition(s);
    return true;
  }

  function reposition(s) {
    const target = document.querySelector(s.sel);
    if (!target) return;
    requestAnimationFrame(() => {
      const d = device.getBoundingClientRect(), r = target.getBoundingClientRect(), p = s.pad ?? 6;
      const top = r.top - d.top - p, left = r.left - d.left - p, w = r.width + 2 * p, h = r.height + 2 * p;
      Object.assign(spot.style, {top: top + "px", left: left + "px", width: w + "px", height: h + "px",
        borderRadius: getComputedStyle(target).borderRadius === "50%" ? "50%" : "16px"});
      const below = top + h + 12, cardH = card.offsetHeight || 170;
      const fitsBelow = below + cardH < d.height - 8;
      card.style.top = (fitsBelow ? below : Math.max(40, top - cardH - 12)) + "px";
      card.classList.toggle("up", !fitsBelow);
    });
  }

  function step(n) {
    const list = visibleSteps();
    if (n < 0) n = 0;
    if (n >= list.length) return end(true);
    i = n;
    const s = list[i];
    card.innerHTML = `<div class="tour-count">${i + 1} dari ${list.length}</div>
      <b>${s.title}</b><p>${s.text}</p>
      <div class="tour-actions"><button data-tour="end" class="tour-skip">Lewati</button>
        <span>${i > 0 ? '<button data-tour="prev" class="tour-prev">Kembali</button>' : ""}
        <button data-tour="next" class="tour-next">${i === list.length - 1 ? "Selesai" : "Lanjut"}</button></span></div>`;
    place(s);
    card.querySelector(".tour-next").focus({preventScroll: true});
  }

  function start() {
    if (active) return;
    const scr = app.querySelector('.screen[data-route="home"]');
    if (!scr) return;
    active = true;
    if (!layer) build();
    layer.hidden = false;
    const sc = scr.querySelector(".scroll"); if (sc) sc.scrollTop = 0;
    setTimeout(() => step(0), 60);
  }

  function end(done) {
    active = false;
    if (layer) layer.hidden = true;
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    if (done) toast("Tur selesai. Tombol Tur di kanan bawah bisa memutar ulang.");
  }

  function toast(msg) {
    const t = document.getElementById("toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2600);
  }

  function syncFab() {
    const onHome = !!app.querySelector('.screen[data-route="home"]');
    if (!fab) {
      fab = el("button", "tour-fab", '<span aria-hidden="true">?</span> Tur');
      fab.setAttribute("aria-label", "Mulai tur panduan");
      fab.addEventListener("click", e => { e.stopPropagation(); start(); });
      device.append(fab);
    }
    fab.hidden = !onHome || active;
    if (onHome && !active) {
      let done = false; try { done = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
      if (!done) setTimeout(start, 700);
    }
    if (!onHome && active) end();
  }

  new MutationObserver(() => {
    if (active && !app.querySelector('.screen[data-route="home"]')) end();
    syncFab();
  }).observe(app, {childList: true});
  window.addEventListener("resize", () => { if (active) step(i); });
  document.addEventListener("scroll", () => { if (active) { const s = visibleSteps()[i]; if (s) reposition(s); } }, true);
  document.addEventListener("keydown", e => {
    if (!active) return;
    if (e.key === "Escape") end(); else if (e.key === "ArrowRight") step(i + 1); else if (e.key === "ArrowLeft") step(i - 1);
  });
  syncFab();
})();
