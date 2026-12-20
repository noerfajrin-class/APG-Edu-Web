/* Materi: Perulangan for */
const materiConfig = {
  "tipe": "compiler",
  "compiler": {
    "judul": "Praktik C: Perulangan for",
    "bahasaDefault": "c",
    "instruksi": "Salin contoh kode dari materi ke editor Bahasa C, tekan RUN, lalu ubah nilai dan amati hasilnya."
  }
};

const daftarSlide = [
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Mengulang sejumlah kali</h5><p><code>for</code> sesuai ketika jumlah iterasi diketahui atau ada pencacah yang jelas. Terdiri dari inisialisasi, kondisi, dan perubahan pencacah.</p><pre><code>for (inisialisasi; kondisi; perubahan) {\n    pernyataan;\n}</code></pre><p>Alur: inisialisasi sekali → periksa kondisi → jalankan badan → perubahan → periksa lagi.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Menelusuri angka</h5><pre><code>for (int i = 1; i &lt;= 5; i++) {\n    printf(\"%d\\n\", i);\n}</code></pre><p>Nilai <code>i</code> mulai 1. Selama <code>i &lt;= 5</code> benar, badan berjalan; setelah tiap putaran, <code>i++</code> menaikkan pencacah satu.</p><div class=\"alert alert-warning small\">Jika perubahan pencacah tertinggal atau kondisi tidak pernah menjadi salah, loop dapat berjalan tanpa akhir.</div></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Akumulasi dan nested loop</h5><pre><code>int total = 0;\nfor (int i = 1; i &lt;= 5; i++) {\n    total += i;\n}\nprintf(\"Jumlah = %d\", total); // 15</code></pre><p>Nested loop adalah loop di dalam loop. Loop dalam dapat mengulang penuh pada setiap satu putaran loop luar; ini berguna untuk tabel atau pola baris-kolom.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Latihan berbasis praktikum</h5><ol><li>Tampilkan bilangan 1 sampai N.</li><li>Hitung jumlah 1 + 2 + ... + N.</li><li>Hitung faktorial N dengan variabel hasil yang diawali 1.</li><li>Tampilkan tabel perkalian menggunakan dua loop bersarang.</li></ol><p>Tentukan nilai awal, batas berhenti, dan perubahan pencacah sebelum menulis badan loop.</p></div>"
  }
];

