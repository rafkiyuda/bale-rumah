# RUMAH · prototipe konsep tim MIST

Prototipe yang bisa diklik untuk program RUMAH (Rintis, Upgrade, Menabung, Akad, Huni) dan Harian Jadi Rumah, dibuat tim peserta 23rd MIST IMCC FEB UI sebagai bahan paper.

**Bukan aplikasi resmi BTN.** Tata letak dan warna mengikuti aplikasi balé by BTN, memakai aset ikon dan logo yang dibagikan ke peserta. Label prototipe tampil di semua layar. Semua nama, saldo, rekening, dan angka adalah contoh, dan program serta angka berstatus usulan tim.

- Tidak ada isian PIN, password, atau data pribadi. Masuk lewat tombol "Masuk sebagai demo".
- Tidak ada form yang mengirim data, tidak ada analytics, tidak memakai kamera, tidak memanggil server. State hanya di memori tab.
- Font Poppins (SIL Open Font License), disimpan lokal di `assets/fonts`.

## Alur
Splash → onboarding 3 layar → layar depan → Masuk, pilih profil demo (R, U, M, A, H) → beranda (kartu saldo, Transaksi BulananKu, menu, RUMAH balé) → Arus Kas (Tahunan, Bulanan, Tanggal), Langkah Rumah, program tiap tahap, Poin Rumah, simulasi bayar QRIS, profil.

## Jalankan lokal
Buka `index.html` langsung, atau `python3 -m http.server` lalu buka `http://localhost:8000`.
