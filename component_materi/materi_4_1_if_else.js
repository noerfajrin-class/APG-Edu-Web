/* Materi: Percabangan if dan else */
const materiConfig = {
  "tipe": "compiler",
  "compiler": {
    "judul": "Praktik C: Percabangan if dan else",
    "bahasaDefault": "c",
    "instruksi": "Salin contoh kode dari materi ke editor Bahasa C, tekan RUN, lalu ubah nilai dan amati hasilnya."
  }
};

const daftarSlide = [
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Kondisi memilih alur</h5><p>Percabangan menjalankan instruksi yang berbeda berdasarkan kondisi benar/salah. Kondisi biasanya dibangun dari operator relasional dan logika.</p><pre><code>if (kondisi) {\n    // dijalankan ketika kondisi benar\n} else {\n    // dijalankan ketika kondisi salah\n}</code></pre></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">if, else if, dan else</h5><pre><code>if (nilai &gt;= 80) {\n    printf(\"A\");\n} else if (nilai &gt;= 70) {\n    printf(\"B\");\n} else if (nilai &gt;= 60) {\n    printf(\"C\");\n} else {\n    printf(\"Perlu perbaikan\");\n}</code></pre><p>Kondisi diperiksa dari atas ke bawah. Blok pertama yang benar dijalankan; sisanya dilewati. Urutkan batas dengan cermat agar rentang tidak tumpang tindih.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Contoh batas dan kurung kurawal</h5><pre><code>int nilai = 70;\nif (nilai &gt; 70) {\n    printf(\"Lebih dari 70\");\n} else if (nilai &gt;= 70) {\n    printf(\"Minimal 70\");\n} else {\n    printf(\"Di bawah 70\");\n}</code></pre><p>Perhatikan beda <code>&gt;</code> dan <code>&gt;=</code>. Gunakan kurung kurawal walaupun isi blok hanya satu baris supaya struktur jelas dan aman saat dikembangkan.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Latihan</h5><ol><li>Baca nilai ujian dan tampilkan “Lulus” jika nilai minimal 60.</li><li>Tambahkan syarat kehadiran minimal 75 menggunakan <code>&amp;&amp;</code>.</li><li>Buat klasifikasi bilangan positif, negatif, atau nol dengan <code>if / else if / else</code>.</li></ol><p>Selalu uji nilai batas: 59, 60, 74, 75, dan nilai di luar rentang yang diharapkan.</p></div>"
  }
];

