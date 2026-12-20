/* Materi: Perulangan while dan do-while */
const materiConfig = {
  "tipe": "compiler",
  "compiler": {
    "judul": "Praktik C: Perulangan while dan do-while",
    "bahasaDefault": "c",
    "instruksi": "Salin contoh kode dari materi ke editor Bahasa C, tekan RUN, lalu ubah nilai dan amati hasilnya."
  }
};

const daftarSlide = [
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">while: periksa sebelum badan</h5><p><code>while</code> mengulang selama kondisi benar. Kondisi diperiksa di awal, jadi badan dapat tidak dijalankan sama sekali.</p><pre><code>int angka = 1;\nwhile (angka &lt;= 5) {\n    printf(\"%d \", angka);\n    angka++;\n}</code></pre><p>Variabel kondisi perlu diperbarui di dalam loop supaya suatu saat kondisi menjadi salah.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">do-while: badan minimal sekali</h5><pre><code>int pilihan;\ndo {\n    printf(\"Masukkan 1 untuk ulang, 0 untuk berhenti: \");\n    scanf(\"%d\", &amp;pilihan);\n} while (pilihan != 0);</code></pre><p>Kondisi diperiksa setelah badan, sehingga badan loop pasti berjalan minimal satu kali. Titik koma setelah <code>while (kondisi)</code> adalah bagian sintaks do-while.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Pilih bentuk loop</h5><ul><li><code>for</code>: jumlah putaran/pencacah jelas.</li><li><code>while</code>: pengulangan bergantung kondisi yang dicek sebelum aksi, misalnya membaca sampai sentinel.</li><li><code>do-while</code>: aksi harus tampil minimal sekali, misalnya menu yang kemudian menanyakan lanjut atau tidak.</li></ul><p>Ketiganya dapat melakukan tugas serupa, tetapi bentuk yang tepat membuat maksud algoritma lebih mudah dibaca.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Sentinel dan kesalahan umum</h5><pre><code>int nilai;\nprintf(\"Masukkan nilai (-1 untuk selesai): \");\nscanf(\"%d\", &amp;nilai);\nwhile (nilai != -1) {\n    printf(\"Diproses: %d\\n\", nilai);\n    scanf(\"%d\", &amp;nilai);\n}</code></pre><p>Nilai sentinel menandai akhir input dan bukan data yang diproses. Kesalahan yang sering terjadi adalah lupa membaca nilai baru di dalam loop atau lupa mengubah variabel kondisi.</p></div>"
  }
];

