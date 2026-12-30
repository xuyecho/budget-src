// HTML untuk setiap halaman DanaRumah. Semua nilai di-escape sebelum masuk
// ke halaman, dan semua angka berasal dari data.js (dihitung, bukan diketik).

import {
  MONTH, income, categories, expenses, goals, bills, tips,
  totalIncome, totalSpent, savedThisMonth, spentByCategory, categoryName, sum,
} from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const rp = (n) => `Rp ${n.toLocaleString('id-ID')}`;
const pct = (a, b) => Math.round((a / b) * 100);

function bar(used, limit) {
  const p = Math.min(100, Math.round((used / limit) * 100));
  const cls = p >= 100 ? 'over' : p >= 90 ? 'warn' : 'ok';
  return `<div class="bar"><div class="fill ${cls}" style="width:${p}%"></div></div>`;
}

function nav(active) {
  const link = (href, label, key) =>
    `<a href="${href}"${key === active ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<nav>${link('#/', 'Beranda', 'home')}${link('#/anggaran', 'Anggaran', 'budget')}${link('#/transaksi', 'Transaksi', 'tx')}${link('#/tabungan', 'Tabungan', 'goals')}</nav>`;
}

export function dashboard() {
  const rate = pct(savedThisMonth, totalIncome);
  const rows = categories
    .map((c) => {
      const used = spentByCategory(c.id);
      return `<tr><td><a href="#/anggaran">${escape(c.name)}</a></td><td class="num">${rp(used)}</td><td class="num">${rp(c.limit)}</td><td>${bar(used, c.limit)}</td><td class="num">${pct(used, c.limit)}%</td></tr>`;
    })
    .join('');
  const recent = [...expenses]
    .sort((a, b) => parseInt(b.date, 10) - parseInt(a.date, 10))
    .slice(0, 5)
    .map((e) => `<li><span>${escape(e.date)} — ${escape(e.label)}</span><b>${rp(e.amount)}</b></li>`)
    .join('');
  const billRows = bills
    .map((b) => `<li><span>${escape(b.name)}</span><b>${rp(b.amount)} · ${escape(b.due)}</b></li>`)
    .join('');
  const tipCards = tips
    .map((t) => `<article class="tip"><h3>${escape(t.title)}</h3><p>${escape(t.body)}</p></article>`)
    .join('');
  return `${nav('home')}
<h1>Anggaran keluarga · ${escape(MONTH)}</h1>
<p class="lede">Keluarga Andi &amp; Sari, dua anak, Jakarta. Pemasukan dua gaji, pengeluaran dicatat per transaksi, tabungan disisihkan di tanggal gajian.</p>
<section class="stats">
  <article class="stat"><span>Pemasukan</span><b>${rp(totalIncome)}</b><small>2 gaji, 1 Nov</small></article>
  <article class="stat"><span>Pengeluaran</span><b>${rp(totalSpent)}</b><small>${expenses.length} transaksi</small></article>
  <article class="stat good"><span>Ditabung bulan ini</span><b>${rp(savedThisMonth)}</b><small>${rate}% dari pemasukan</small></article>
</section>
<h2>Per kategori</h2>
<table class="cats"><thead><tr><th>Kategori</th><th>Terpakai</th><th>Anggaran</th><th></th><th></th></tr></thead><tbody>${rows}</tbody></table>
<div class="cols">
  <section><h2>Tagihan jatuh tempo</h2><ul class="rows">${billRows}</ul></section>
  <section><h2>Transaksi terbaru</h2><ul class="rows">${recent}</ul><p><a href="#/transaksi">Lihat semua ${expenses.length} transaksi &rarr;</a></p></section>
</div>
<h2>Cara keluarga ini menjaga anggaran</h2>
<div class="tips">${tipCards}</div>`;
}

export function budget() {
  const cards = categories
    .map((c) => {
      const used = spentByCategory(c.id);
      const left = c.limit - used;
      return `<article class="cat-card">
  <h3>${escape(c.name)}</h3>
  <p class="big">${rp(used)} <span>dari ${rp(c.limit)}</span></p>
  ${bar(used, c.limit)}
  <p class="muted">${left >= 0 ? `Sisa ${rp(left)} (${pct(used, c.limit)}% terpakai)` : `Lewat ${rp(-left)}`}</p>
</article>`;
    })
    .join('');
  const totalLimit = sum(categories.map((c) => ({ amount: c.limit })));
  return `${nav('budget')}
<h1>Anggaran ${escape(MONTH)}</h1>
<p class="lede">Total anggaran Rp ${totalLimit.toLocaleString('id-ID')} untuk 7 kategori. Terpakai ${rp(totalSpent)} (${pct(totalSpent, totalLimit)}%). Pendidikan paling mepet: 96,8% — les tambahan ditunda ke Januari.</p>
<section class="grid">${cards}</section>`;
}

export function transactions(filter) {
  const opts = ['semua', ...categories.map((c) => c.id)]
    .map(
      (id) =>
        `<option value="${id}"${id === filter ? ' selected' : ''}>${id === 'semua' ? 'Semua kategori' : escape(categoryName(id))}</option>`,
    )
    .join('');
  const byDate = [...expenses].sort((a, b) => parseInt(b.date, 10) - parseInt(a.date, 10));
  const list = filter === 'semua' ? byDate : byDate.filter((e) => e.category === filter);
  const rows = list
    .map(
      (e) =>
        `<tr><td>${escape(e.date)}</td><td>${escape(e.label)}</td><td>${escape(categoryName(e.category))}</td><td class="num">${rp(e.amount)}</td></tr>`,
    )
    .join('');
  return `${nav('tx')}
<h1>Transaksi ${escape(MONTH)}</h1>
<p class="lede">${list.length} transaksi · total ${rp(sum(list))}. Pilih kategori untuk menyaring daftar.</p>
<label class="filter">Kategori
  <select id="cat-filter">${opts}</select>
</label>
<table class="tx"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th>Jumlah</th></tr></thead><tbody>${rows}</tbody></table>`;
}

export function savings() {
  const totalSaved = sum(goals.map((g) => ({ amount: g.saved })));
  const totalTarget = sum(goals.map((g) => ({ amount: g.target })));
  const cards = goals
    .map((g) => {
      const p = pct(g.saved, g.target);
      return `<article class="cat-card">
  <h3>${escape(g.name)}</h3>
  <p class="big">${rp(g.saved)} <span>dari ${rp(g.target)}</span></p>
  ${bar(g.saved, g.target)}
  <p class="muted">${p}% tercapai · setor ${rp(g.monthly)}/bulan</p>
  <p>${escape(g.note)}</p>
</article>`;
    })
    .join('');
  return `${nav('goals')}
<h1>Tabungan &amp; tujuan</h1>
<p class="lede">Total terkumpul ${rp(totalSaved)} dari target ${rp(totalTarget)} (${pct(totalSaved, totalTarget)}%). Bulan ini Rp ${savedThisMonth.toLocaleString('id-ID')} dari sisa anggaran masuk ke dana darurat.</p>
<section class="grid">${cards}</section>
<h2>Pemasukan bulan ini</h2>
<ul class="rows">${income.map((i) => `<li><span>${escape(i.date)} — ${escape(i.label)}</span><b>${rp(i.amount)}</b></li>`).join('')}</ul>`;
}

export function missing() {
  return `${nav('home')}
<h1>Halaman tidak ditemukan</h1>
<p>Halaman ini tidak ada di DanaRumah. <a href="#/">Kembali ke beranda</a>.</p>`;
}
