/* Data awal Keluarga Wijaya — November 2026.
   Semua angka nyata dan konsisten: total pemasukan Rp12.500.000,
   total pengeluaran Rp7.334.000, sisa Rp5.166.000. */
var SEED = {
  month: "November 2026",
  daysInMonth: 30,
  today: 28,
  household: "Keluarga Wijaya — Budi, Sari, dan dua anak",
  categories: [
    { id: "belanja",    name: "Belanja Harian",      color: "#1e5c43", budget: 2400000 },
    { id: "makan",      name: "Makan & Jajan",       color: "#d96c3a", budget: 1200000 },
    { id: "transport",  name: "Transport & Bensin",  color: "#c9a227", budget: 900000 },
    { id: "tagihan",    name: "Tagihan & Utilitas",  color: "#3a6ea5", budget: 1100000 },
    { id: "pendidikan", name: "Pendidikan Anak",    color: "#7a4fa3", budget: 1500000 },
    { id: "kesehatan",  name: "Kesehatan",           color: "#2e8b8b", budget: 600000 },
    { id: "hiburan",    name: "Hiburan & Langganan", color: "#b3375e", budget: 500000 },
    { id: "rumah",      name: "Pakaian & Rumah",     color: "#6b7263", budget: 700000 }
  ],
  /* Oktober 2026, untuk perbandingan di halaman Laporan. */
  lastMonth: {
    belanja: 2310000, makan: 890000, transport: 820000, tagihan: 960000,
    pendidikan: 1180000, kesehatan: 350000, hiburan: 460000, rumah: 540000
  },
  transactions: [
    { id: "t01", date: "2026-11-01", desc: "Gaji Budi — November", category: null, amount: 9200000, type: "income" },
    { id: "t02", date: "2026-11-01", desc: "Belanja pasar pagi", category: "belanja", amount: 320000, type: "expense" },
    { id: "t03", date: "2026-11-02", desc: "Listrik PLN", category: "tagihan", amount: 385000, type: "expense" },
    { id: "t04", date: "2026-11-03", desc: "Bensin motor & mobil", category: "transport", amount: 200000, type: "expense" },
    { id: "t05", date: "2026-11-04", desc: "Belanja mingguan supermarket", category: "belanja", amount: 285000, type: "expense" },
    { id: "t06", date: "2026-11-05", desc: "SPP sekolah anak", category: "pendidikan", amount: 750000, type: "expense" },
    { id: "t07", date: "2026-11-06", desc: "Makan siang keluarga di luar", category: "makan", amount: 120000, type: "expense" },
    { id: "t08", date: "2026-11-07", desc: "Internet rumah", category: "tagihan", amount: 350000, type: "expense" },
    { id: "t09", date: "2026-11-08", desc: "Belanja pasar pagi", category: "belanja", amount: 410000, type: "expense" },
    { id: "t10", date: "2026-11-09", desc: "Baju seragam anak", category: "rumah", amount: 420000, type: "expense" },
    { id: "t11", date: "2026-11-10", desc: "Usaha katering Sari — pesanan 1", category: null, amount: 1800000, type: "income" },
    { id: "t12", date: "2026-11-11", desc: "Langganan streaming keluarga", category: "hiburan", amount: 149000, type: "expense" },
    { id: "t13", date: "2026-11-12", desc: "Belanja mingguan supermarket", category: "belanja", amount: 295000, type: "expense" },
    { id: "t14", date: "2026-11-13", desc: "Dokter gigi anak", category: "kesehatan", amount: 185000, type: "expense" },
    { id: "t15", date: "2026-11-14", desc: "Buku & alat tulis", category: "pendidikan", amount: 320000, type: "expense" },
    { id: "t16", date: "2026-11-15", desc: "Belanja pasar pagi", category: "belanja", amount: 350000, type: "expense" },
    { id: "t17", date: "2026-11-16", desc: "Ojek online antar anak", category: "transport", amount: 120000, type: "expense" },
    { id: "t18", date: "2026-11-17", desc: "Air PDAM", category: "tagihan", amount: 145000, type: "expense" },
    { id: "t19", date: "2026-11-18", desc: "Jajan sore & kopi", category: "makan", amount: 85000, type: "expense" },
    { id: "t20", date: "2026-11-19", desc: "Belanja mingguan supermarket", category: "belanja", amount: 275000, type: "expense" },
    { id: "t21", date: "2026-11-20", desc: "Bensin motor & mobil", category: "transport", amount: 150000, type: "expense" },
    { id: "t22", date: "2026-11-21", desc: "Nonton bioskop keluarga", category: "hiburan", amount: 180000, type: "expense" },
    { id: "t23", date: "2026-11-22", desc: "Les renang anak", category: "pendidikan", amount: 180000, type: "expense" },
    { id: "t24", date: "2026-11-23", desc: "Belanja pasar pagi", category: "belanja", amount: 310000, type: "expense" },
    { id: "t25", date: "2026-11-24", desc: "Usaha katering Sari — pesanan 2", category: null, amount: 1500000, type: "income" },
    { id: "t26", date: "2026-11-24", desc: "Obat flu & vitamin", category: "kesehatan", amount: 95000, type: "expense" },
    { id: "t27", date: "2026-11-25", desc: "Iuran RT & sampah", category: "tagihan", amount: 95000, type: "expense" },
    { id: "t28", date: "2026-11-26", desc: "Makan malam resto keluarga", category: "makan", amount: 210000, type: "expense" },
    { id: "t29", date: "2026-11-26", desc: "Bensin motor & mobil", category: "transport", amount: 180000, type: "expense" },
    { id: "t30", date: "2026-11-27", desc: "Peralatan dapur", category: "rumah", amount: 260000, type: "expense" },
    { id: "t31", date: "2026-11-27", desc: "Jajan sore & kopi", category: "makan", amount: 75000, type: "expense" },
    { id: "t32", date: "2026-11-28", desc: "Vitamin keluarga", category: "kesehatan", amount: 120000, type: "expense" },
    { id: "t33", date: "2026-11-28", desc: "Ojek online antar anak", category: "transport", amount: 90000, type: "expense" },
    { id: "t34", date: "2026-11-28", desc: "Langganan game anak", category: "hiburan", amount: 85000, type: "expense" },
    { id: "t35", date: "2026-11-28", desc: "Jajan sore & kopi", category: "makan", amount: 140000, type: "expense" }
  ],
  goals: [
    { id: "g1", name: "Dana Darurat", note: "Enam bulan biaya hidup, disimpan di rekening terpisah.", target: 15000000, saved: 9750000 },
    { id: "g2", name: "Liburan Keluarga ke Bali", note: "Berangkat libur sekolah Juni 2027 — tiket, hotel, dan jajan.", target: 6000000, saved: 2400000 },
    { id: "g3", name: "Laptop untuk Anak", note: "Untuk belajar dan tugas sekolah tahun ajaran baru.", target: 8500000, saved: 5950000 }
  ],
  /* Disisihkan ke target tabungan bulan ini: 1.500.000 + 600.000 + 400.000. */
  savedThisMonth: 2500000
};
