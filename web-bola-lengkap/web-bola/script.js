
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('sukses').classList.remove('d-none');
  e.target.reset();
});
const cari = document.getElementById('cari');
let kategori = 'Semua';
function saring() {
  let ada = 0;
  document.querySelectorAll('.item').forEach(el => {
    const cocok = (kategori === 'Semua' || el.dataset.k === kategori) && el.querySelector('h3').textContent.toLowerCase().includes(cari.value.toLowerCase());
    el.classList.toggle('d-none', !cocok);
    if (cocok) ada++;
  });
  document.getElementById('kosong').classList.toggle('d-none', ada > 0);
}
cari.addEventListener('input', saring);
document.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => {
  document.querySelector('.filter.active').classList.remove('active');
  b.classList.add('active');
  kategori = b.textContent;
  saring();
}));

// Muncul saat digulir
const pengamat = new IntersectionObserver(daftar => daftar.forEach(d => {
  if (!d.isIntersecting) return;
  d.target.classList.add('tampil');
  d.target.querySelectorAll('tbody b').forEach(hitung);
  pengamat.unobserve(d.target);
}), { threshold: 0.1 });
document.querySelectorAll('main section, .skor').forEach(el => { el.classList.add('muncul'); pengamat.observe(el); });
// Poin klasemen menghitung naik
function hitung(el) {
  const akhir = Number(el.textContent);
  let n = 0;
  const jeda = setInterval(() => { el.textContent = ++n; if (n >= akhir) clearInterval(jeda); }, 30);
}
// Garis progres dan tombol ke atas
const atas = document.getElementById('atas');
addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - innerHeight;
  document.getElementById('progres').style.width = (scrollY / total * 100) + '%';
  atas.style.display = scrollY > 400 ? 'block' : 'none';
});
atas.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

// Tombol geser panel pertandingan
document.querySelectorAll('.geser').forEach(b => b.addEventListener('click', () => {
  b.parentElement.querySelector('.rel').scrollBy({ left: 270 * Number(b.dataset.arah) });
}));
