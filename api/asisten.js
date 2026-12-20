/* Asisten Kalkulator Rumah: meneruskan pertanyaan ke Gemini.
   Kunci API dibaca dari variabel lingkungan GEMINI_API_KEY di Vercel, tidak pernah ada di kode atau di browser.
   Kalau kuncinya belum diatur, endpoint menjawab ready:false dan prototipe memakai jawaban lokal. */
const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const FIELDS = ["tahap", "umur", "gaji", "pengeluaran_rutin", "cicilan_lain", "harga_rumah", "dp_persen", "tenor_tahun", "bunga_asumsi_persen", "jenis",
  "cicilan_per_bulan", "rasio_cicilan_persen", "harga_rumah_aman", "dana_awal", "dana_sudah_ada", "saran_setoran", "perkiraan_siap",
  "pendapatan_rata2_riwayat", "pengeluaran_rata2_riwayat"];
const SYSTEM = `Kamu asisten Kalkulator Rumah di prototipe konsep RUMAH balé (bukan aplikasi resmi BTN), dibuat tim lomba MIST.
Jawab dalam bahasa Indonesia santai dan sopan untuk anak muda, paling banyak 90 kata, tanpa format markdown.
Pakai angka di KONTEKS sebagai dasar. Semua angka adalah simulasi dan asumsi tim, jadi jangan menyebutnya sebagai penawaran atau janji persetujuan KPR.
Hanya bahas rumah pertama, KPR, menabung DP, cicilan, dan anggaran. Kalau ditanya hal lain, arahkan kembali dengan sopan.
Jangan pernah meminta data pribadi, nomor rekening, PIN, atau dokumen. Jangan mengarang aturan resmi; kalau soal syarat resmi, sarankan cek saat pengajuan.`;
const hits = new Map();

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const key = process.env.GEMINI_API_KEY;
  if (req.method === "GET") return res.status(200).json({ready: !!key});
  if (req.method !== "POST") return res.status(405).json({error: "method"});
  if (!key) return res.status(503).json({error: "not_configured"});

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0] || "x";
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (list.length >= 8) return res.status(429).json({error: "slow_down"});
  list.push(now); hits.set(ip, list);

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const question = String((body && body.question) || "").replace(/\s+/g, " ").trim().slice(0, 300);
  if (!question) return res.status(400).json({error: "empty"});
  const ctxIn = (body && body.context) || {}, ctx = {};
  for (const f of FIELDS) {
    const v = ctxIn[f];
    if (typeof v === "number" && isFinite(v)) ctx[f] = Math.round(v);
    else if (typeof v === "string") ctx[f] = v.slice(0, 40);
  }

  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`, {
      method: "POST",
      headers: {"Content-Type": "application/json", "x-goog-api-key": key},
      body: JSON.stringify({
        system_instruction: {parts: [{text: SYSTEM}]},
        contents: [{role: "user", parts: [{text: `KONTEKS (angka simulasi, rupiah): ${JSON.stringify(ctx)}\n\nPERTANYAAN: ${question}`}]}],
        generationConfig: {maxOutputTokens: 400, temperature: 0.5}
      })
    });
    if (!r.ok) return res.status(502).json({error: "upstream", status: r.status});
    const j = await r.json();
    const answer = (((j.candidates || [])[0] || {}).content || {}).parts?.map(p => p.text || "").join("").trim();
    if (!answer) return res.status(502).json({error: "empty_answer"});
    return res.status(200).json({answer: answer.slice(0, 1200)});
  } catch (e) {
    return res.status(502).json({error: "fetch_failed"});
  }
};
