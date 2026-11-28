[![Household Budget Site](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/capptainjack/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/capptainjack/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# Rumah Tangga Wijaya — Situs Anggaran Keluarga

Situs anggaran rumah tangga statis untuk Keluarga Wijaya (Budi, Sari, dan dua
anak), bulan November 2026. Tanpa build step, tanpa network request: buka
`app/index.html` di browser desktop atau HP dan semua fiturnya jalan.

## Yang bisa dilakukan

- **Dasbor** — pemasukan Rp12.500.000, pengeluaran Rp7.334.000, sisa
  Rp5.166.000, diagram donat per kategori, 3 anggaran paling mendesak, dan
  5 transaksi terbaru.
- **Transaksi** — 35 transaksi tercatat; tambah, ubah, hapus, cari, dan filter
  per kategori/jenis. Total di dasbor ikut berubah.
- **Anggaran** — 8 kategori dengan progress bar, lencana "Hampir habis" /
  "Melebihi anggaran", dan angkanya bisa diubah langsung.
- **Laporan** — November vs Oktober 2026 per kategori, 5 pengeluaran terbesar,
  dan catatan untuk keluarga.
- **Target Tabungan** — Dana Darurat, Liburan ke Bali, Laptop Anak; tambah
  Rp100.000 per tekan, atau buat target baru.
- **Kalkulator Harian** — sisa anggaran dibagi hari tersisa, plus pembagian
  sehat 50 / 30 / 20 dari pemasukan.

Data tersimpan di `localStorage` perangkat; tanpa itu pun situs tetap berjalan
dari data awal. Tidak ada data yang dikirim ke mana pun.

## Struktur

- `app/index.html` — satu halaman, 6 tampilan lewat hash route
- `app/style.css` — palet sendiri: krem hangat, hijau daun, terakota
- `app/data.js` — data awal keluarga (angka konsisten, tanpa placeholder)
- `app/state.js` — simpan/muat dan semua perhitungan
- `app/charts.js` — donat SVG dan bar
- `app/app.js` — router dan tampilan
- `main.ts` — program entri: menyalin `app/` + `screenshots/` ke output dan
  menulis `dossier.json` lewat `vendor/makefun-frontend.ts`
- `screenshots/` — 4 tangkapan asli dari browser (dasbor, transaksi, laporan,
  dasbor HP)

## Entri make.fun

Bounty: [Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457)
(`best-household-budget-site-20261126-1457`, hadiah $50 untuk 10 besar).
Lisensi: MIT.
