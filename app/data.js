// DanaRumah — data anggaran keluarga November 2026.
//
// Keluarga: Andi & Sari, dua anak, Jakarta. Semua angka dalam rupiah dan
// saling konsisten: total per kategori dihitung dari daftar transaksi di
// bawah (bukan angka yang ditulis tangan dua kali), jadi dasbor, halaman
// anggaran dan halaman transaksi tidak mungkin berbeda satu sama lain.

export const MONTH = 'November 2026';

export const income = [
  { date: '1 Nov', label: 'Gaji Andi (ayah)', amount: 8500000 },
  { date: '1 Nov', label: 'Gaji Sari (ibu)', amount: 4000000 },
];

export const categories = [
  { id: 'pokok', name: 'Kebutuhan pokok', limit: 3600000 },
  { id: 'hunian', name: 'Hunian & utilitas', limit: 1500000 },
  { id: 'transport', name: 'Transport', limit: 1400000 },
  { id: 'pendidikan', name: 'Pendidikan', limit: 1700000 },
  { id: 'kesehatan', name: 'Kesehatan', limit: 600000 },
  { id: 'hiburan', name: 'Hiburan & makan luar', limit: 900000 },
  { id: 'lainnya', name: 'Lainnya', limit: 500000 },
];

export const expenses = [
  // Kebutuhan pokok
  { date: '2 Nov', label: 'Belanja pasar minggu 1', category: 'pokok', amount: 685000 },
  { date: '5 Nov', label: 'Beras 25 kg', category: 'pokok', amount: 325000 },
  { date: '9 Nov', label: 'Belanja supermarket', category: 'pokok', amount: 912000 },
  { date: '16 Nov', label: 'Belanja pasar minggu 3', category: 'pokok', amount: 640000 },
  { date: '23 Nov', label: 'Belanja supermarket', category: 'pokok', amount: 845000 },
  // Hunian & utilitas
  { date: '3 Nov', label: 'Internet & TV kabel', category: 'hunian', amount: 389000 },
  { date: '5 Nov', label: 'Iuran RT & kebersihan', category: 'hunian', amount: 150000 },
  { date: '8 Nov', label: 'Gas LPG, 2 tabung', category: 'hunian', amount: 96000 },
  { date: '10 Nov', label: 'Listrik PLN', category: 'hunian', amount: 512000 },
  { date: '12 Nov', label: 'Air PAM', category: 'hunian', amount: 185000 },
  // Transport
  { date: '4 Nov', label: 'Bensin motor', category: 'transport', amount: 120000 },
  { date: '7 Nov', label: 'Bensin mobil', category: 'transport', amount: 350000 },
  { date: '11 Nov', label: 'Ojek online', category: 'transport', amount: 95000 },
  { date: '15 Nov', label: 'Tol & parkir', category: 'transport', amount: 180000 },
  { date: '18 Nov', label: 'Bensin motor', category: 'transport', amount: 120000 },
  { date: '21 Nov', label: 'Bensin mobil', category: 'transport', amount: 350000 },
  // Pendidikan
  { date: '2 Nov', label: 'SPP anak pertama', category: 'pendidikan', amount: 650000 },
  { date: '2 Nov', label: 'SPP anak kedua', category: 'pendidikan', amount: 550000 },
  { date: '6 Nov', label: 'Les bahasa Inggris', category: 'pendidikan', amount: 300000 },
  { date: '14 Nov', label: 'Buku & alat tulis', category: 'pendidikan', amount: 145000 },
  // Kesehatan
  { date: '1 Nov', label: 'BPJS Kesehatan', category: 'kesehatan', amount: 350000 },
  { date: '19 Nov', label: 'Obat & vitamin', category: 'kesehatan', amount: 120000 },
  // Hiburan & makan luar
  { date: '4 Nov', label: 'Langganan streaming', category: 'hiburan', amount: 149000 },
  { date: '8 Nov', label: 'Makan keluarga di luar', category: 'hiburan', amount: 320000 },
  { date: '15 Nov', label: 'Nonton bioskop', category: 'hiburan', amount: 180000 },
  { date: '20 Nov', label: 'Kopi & jajan', category: 'hiburan', amount: 210000 },
  // Lainnya
  { date: '13 Nov', label: 'Pakaian anak', category: 'lainnya', amount: 275000 },
  { date: '22 Nov', label: 'Perawatan rumah', category: 'lainnya', amount: 190000 },
];

export const goals = [
  { name: 'Dana darurat', target: 30000000, saved: 18450000, monthly: 1200000, note: '6 bulan pengeluaran pokok' },
  { name: 'DP rumah', target: 75000000, saved: 22300000, monthly: 1000000, note: 'Target akhir 2028' },
  { name: 'Pendidikan anak', target: 50000000, saved: 12750000, monthly: 750000, note: 'Untuk masuk SMP 2029' },
  { name: 'Liburan keluarga', target: 8000000, saved: 5200000, monthly: 200000, note: 'Bromo, libur sekolah Juni' },
];

export const bills = [
  { name: 'BPJS Kesehatan', amount: 350000, due: '1 Des' },
  { name: 'SPP dua anak', amount: 1200000, due: '2 Des' },
  { name: 'Internet & TV kabel', amount: 389000, due: '3 Des' },
  { name: 'Listrik PLN', amount: 512000, due: '10 Des' },
];

export const tips = [
  {
    title: 'Belanja pasar seminggu sekali',
    body: 'Satu kali belanja besar tiap minggu memotong jajan harian. Keluarga ini menghabiskan Rp 3.407.000 untuk kebutuhan pokok — Rp 193.000 di bawah anggaran Rp 3.600.000.',
  },
  {
    title: 'Sisihkan tabungan di tanggal gajian',
    body: 'Rp 3.107.000 (24,9% pemasukan) disisihkan pada 1 November, sebelum uang sempat terpakai. Tabungan yang menunggu sisa jarang terkumpul.',
  },
  {
    title: 'Pendidikan hampir menyentuh batas',
    body: 'Rp 1.645.000 dari anggaran Rp 1.700.000 sudah terpakai (96,8%). Les tambahan bulan depan sebaiknya menunggu Januari.',
  },
];

// ---- Angka turunan: selalu dihitung, tidak pernah ditulis tangan. ----
export const sum = (rows) => rows.reduce((a, r) => a + r.amount, 0);

export const totalIncome = sum(income);
export const totalSpent = sum(expenses);
export const savedThisMonth = totalIncome - totalSpent;

export function spentByCategory(id) {
  return sum(expenses.filter((e) => e.category === id));
}

export function categoryName(id) {
  const c = categories.find((x) => x.id === id);
  return c ? c.name : id;
}
