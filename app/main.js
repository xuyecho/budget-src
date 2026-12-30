// DanaRumah: router hash dan kontrol yang bekerja. Halaman:
//   #/            beranda
//   #/anggaran    anggaran per kategori
//   #/transaksi   semua transaksi, bisa disaring per kategori
//   #/tabungan    tujuan tabungan
//
// window.__shotReady bernilai false selama halaman dirender dan true
// sesudahnya, supaya skrip screenshot tahu kapan menangkap layar.

import { dashboard, budget, transactions, savings, missing } from './views.js';

const app = document.getElementById('app');
let filter = 'semua';

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  if (hash.startsWith('#/anggaran')) {
    document.title = 'Anggaran November 2026 | DanaRumah';
    app.innerHTML = budget();
  } else if (hash.startsWith('#/transaksi')) {
    document.title = 'Transaksi November 2026 | DanaRumah';
    app.innerHTML = transactions(filter);
    const select = document.getElementById('cat-filter');
    if (select) {
      select.addEventListener('change', () => {
        filter = select.value;
        render();
      });
    }
  } else if (hash.startsWith('#/tabungan')) {
    document.title = 'Tabungan & tujuan | DanaRumah';
    app.innerHTML = savings();
  } else if (hash === '#/' || hash === '') {
    document.title = 'DanaRumah — Anggaran Keluarga November 2026';
    app.innerHTML = dashboard();
  } else {
    document.title = 'Tidak ditemukan | DanaRumah';
    app.innerHTML = missing();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
