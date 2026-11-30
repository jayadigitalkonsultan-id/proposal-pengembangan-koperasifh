export const heroVisual = (icon) => `<figure class="hero-art"><div class="art-topline"><span>CONNECTED COOPERATIVE</span><span>Konsep solusi digital</span></div><img src="assets/koperasi-digital-hero.png" alt="Ilustrasi layanan koperasi digital yang menghubungkan anggota, transaksi keuangan, dan keamanan data" width="1536" height="1024" fetchpriority="high"><figcaption><span class="art-caption-icon">${icon('shield')}</span><div><strong>Seluruh proses, saling terhubung.</strong><span>Keanggotaan · Simpanan · Pinjaman · Pelaporan</span></div></figcaption><p class="art-disclaimer">Ilustrasi konseptual pengembangan sistem</p></figure>`;

const graphicPaths = {
 members:'<circle cx="26" cy="22" r="7"/><path d="M13 47v-5a13 13 0 0 1 26 0v5M42 17a6 6 0 0 1 0 12M47 45v-6a10 10 0 0 0-5-9"/>',
 wallet:'<rect x="10" y="20" width="44" height="31" rx="5"/><path d="M13 20v-5a4 4 0 0 1 4-4h30v9M54 30H40v12h14"/><circle cx="45" cy="36" r="1"/>',
 loan:'<path d="M11 11v42h43M19 39l10-11 10 5 14-19M44 14h9v9"/>',
 layers:'<path d="m32 9 25 12-25 12L7 21Zm-25 23 25 12 25-12M7 43l25 12 25-12"/>',
 shield:'<path d="M32 8 12 16v14c0 15 20 25 20 25s20-10 20-25V16Z"/><path d="m23 31 6 6 13-14"/>',
 clock:'<circle cx="32" cy="32" r="23"/><path d="M32 18v15l11 7"/>',
 file:'<path d="M38 8H17a4 4 0 0 0-4 4v40a4 4 0 0 0 4 4h30a4 4 0 0 0 4-4V21L38 8Zm0 0v14h13M23 34h18M23 43h14"/>',
 check:'<circle cx="32" cy="32" r="23"/><path d="m20 32 8 8 17-19"/>'
};
const artwork = name => `<svg class="module-artwork" viewBox="0 0 80 80" fill="none" aria-hidden="true"><rect x="8" y="8" width="64" height="64" rx="18" fill="currentColor" opacity=".07"/><g transform="translate(8 8)" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${graphicPaths[name] || graphicPaths.layers}</g><circle cx="68" cy="16" r="6" fill="currentColor" opacity=".18"/></svg>`;
const rows = table => [...table.matchAll(/<tr>(.*?)<\/tr>/gs)].slice(1).map(r => [...r[1].matchAll(/<td>(.*?)<\/td>/gs)].map(c=>c[1]));
const methodBars = (mode) => Array.from({length:6},(_,i)=>{
 const principal=mode==='flat'?39:mode==='efektif'?48:30+i*7;
 const interest=mode==='flat'?25:mode==='efektif'?35-i*5:44-i*7;
 return `<span class="payment-bar"><i class="principal" style="height:${principal}%"></i><i class="interest" style="height:${interest}%"></i></span>`;
}).join('');

export function sectionVisual(id,icon) {
 if(id==='gambaran') return `<figure class="ecosystem visual-block"><figcaption><span class="visual-kicker">EKOSISTEM SISTEM</span><strong>Data terpusat. Operasional terhubung.</strong></figcaption><div class="ecosystem-map"><div class="ecosystem-node">${artwork('members')}<strong>Anggota</strong><span>Identitas & riwayat</span></div><span class="map-connector" aria-hidden="true"></span><div class="ecosystem-core">${icon('layers')}<strong>Koperasi FHUP</strong><span>Satu sistem terintegrasi</span></div><span class="map-connector" aria-hidden="true"></span><div class="ecosystem-node">${artwork('file')}<strong>Pengurus</strong><span>Monitoring & laporan</span></div></div><div class="ecosystem-transactions"><span>${icon('wallet')} Simpanan</span><span>${icon('loan')} Pinjaman</span><span>${icon('clock')} Angsuran</span><span>${icon('shield')} Audit trail</span></div></figure>`;
 if(id==='keunggulan-bunga') return `<figure class="interest-visual visual-block"><figcaption><span class="visual-kicker">PILIHAN METODE PERHITUNGAN</span><strong>Fleksibel mengikuti kebijakan koperasi.</strong></figcaption><div class="interest-methods">${[['flat','Flat','Komponen pokok dan bunga tetap.'],['efektif','Efektif','Bunga mengikuti sisa pokok pinjaman.'],['anuitas','Anuitas','Total angsuran tetap; komposisi berubah.']].map(([key,title,desc])=>`<div class="interest-method"><h3>${title}</h3><div class="payment-chart" aria-hidden="true">${methodBars(key)}</div><p>${desc}</p></div>`).join('')}</div><div class="chart-legend"><span><i></i>Pokok</span><span><i></i>Bunga</span></div><p class="visual-footnote">Ilustrasi pola angsuran berkala, tanpa nilai kontrak. Perhitungan aktual mengikuti parameter dan kesepakatan koperasi.</p></figure>`;
 if(id==='migrasi') return `<figure class="migration-visual visual-block"><figcaption><span class="visual-kicker">RENCANA TRANSISI DATA</span><strong>Setiap saldo punya jejak yang jelas.</strong></figcaption><div class="migration-track">${[['file','Sumber data','Anggota, saldo & kontrak'],['layers','Pemetaan','Pembersihan & impor uji'],['check','Rekonsiliasi','Validasi saldo & selisih'],['shield','Operasional','Persetujuan & migrasi final']].map(([name,title,desc])=>`<div class="migration-stop"><span>${icon(name)}</span><strong>${title}</strong><small>${desc}</small></div>`).join('')}</div><div class="migration-assurance">${icon('shield')} <p><strong>Perjanjian lama tetap menjadi acuan.</strong> Sisa pokok, tenor, dan jadwal berikutnya disesuaikan dengan data yang telah direkonsiliasi.</p></div></figure>`;
 if(id==='roadmap') return `<div class="delivery-roadmap visual-block"><span class="visual-kicker">ROADMAP PENGERJAAN</span><div class="delivery-stages">${[['file','Analisis & desain','Kebutuhan dan rancangan disetujui'],['layers','Pengembangan','Frontend dan backend dikerjakan'],['check','Validasi','Migrasi, pengujian, dan UAT'],['shield','Penerapan','Go-live, pelatihan, dan dukungan']].map(([name,title,desc])=>`<div>${icon(name)}<strong>${title}</strong><span>${desc}</span></div>`).join('')}</div><p class="visual-footnote">Alur pengerjaan dari penyelarasan kebutuhan hingga sistem siap dioperasikan.</p></div>`;
 return '';
}

export function visualBody(page,icon){
 let body=page.body;
 if(['modul-administrasi','modul-pinjaman','laporan-keamanan'].includes(page.id)){
  let index=0;
  const names=page.id==='modul-administrasi'?['layers','members','wallet']:page.id==='modul-pinjaman'?['loan','clock']:['file','members','shield','layers'];
  body=body.replace(/<table\b[^>]*>.*?<\/table>/s,t=>`<div class="module-cards">${rows(t).map(r=>`<article class="module-card"><div class="module-card-top">${artwork(names[index++])}<span>FITUR USULAN</span></div><h3>${r[0]}</h3><p>${r[1]}</p>${r[2]?`<div class="module-benefit">${icon('check')}<span>${r[2]}</span></div>`:''}</article>`).join('')}</div>`);
 }
 if(page.id==='tahapan'){
  body=body.replace(/<table\b[^>]*>.*?<\/table>/s,t=>`<ol class="development-steps">${rows(t).map((r,i)=>`<li><span class="step-number">${String(i+1).padStart(2,'0')}</span><div><h3>${r[0].replace(/^\d+\.\s*/,'')}</h3><p>${r[1]}</p></div></li>`).join('')}</ol>`);
 }
 if(page.id==='biaya'){
  body=body.replace(/<table class="cost-table staffing-table">.*?<\/table>/s,t=>`<div class="team-cards">${rows(t).map((r,i)=>`<article><div class="team-role-art">${artwork(i?'layers':'file')}<span>${i?'BE':'FE'}</span></div><span class="visual-kicker">${r[1]} · TENAGA AHLI</span><h3>${r[0]}</h3><p><strong>${r[2]}</strong><span>per orang / bulan</span></p></article>`).join('')}</div>`);
 }
 if(page.id==='arsitektur'){
  body=body.replace(/<div class="architecture">.*?<\/div><\/div>/s,`<figure class="architecture-blueprint visual-block"><figcaption><span class="visual-kicker">ARSITEKTUR YANG DIUSULKAN</span><strong>Sistem terpusat, akses sesuai peran.</strong></figcaption><div class="blueprint-users"><span>${icon('members')}Petugas</span><span>${icon('members')}Pengurus</span><span>${icon('shield')}Administrator</span></div><span class="blueprint-link" aria-hidden="true"></span><div class="blueprint-layer"><span>${icon('layers')}</span><div><strong>Aplikasi web Koperasi FHUP</strong><p>Modul operasional · Validasi · Hak akses · Audit trail</p></div></div><span class="blueprint-link" aria-hidden="true"></span><div class="blueprint-layer database-layer"><span>${icon('file')}</span><div><strong>Basis data terintegrasi</strong><p>Anggota · Simpanan · Kontrak · Angsuran</p></div></div><div class="blueprint-support"><span>${icon('file')}Ekspor laporan</span><span>${icon('shield')}Backup & recovery</span></div></figure>`);
 }
 return sectionVisual(page.id,icon)+body;
}
