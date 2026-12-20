/* Materi: Percabangan switch-case */
const materiConfig = {
  "tipe": "compiler",
  "compiler": {
    "judul": "Praktik C: Percabangan switch-case",
    "bahasaDefault": "c",
    "instruksi": "Salin contoh kode dari materi ke editor Bahasa C, tekan RUN, lalu ubah nilai dan amati hasilnya."
  }
};

const daftarSlide = [
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Kapan switch digunakan</h5><p><code>switch</code> memilih satu aksi dari beberapa nilai tetap pada satu ekspresi integer atau karakter. Cocok untuk menu, kode hari, atau pilihan sederhana.</p><pre><code>switch (pilihan) {\n    case 1: /* aksi */ break;\n    case 2: /* aksi */ break;\n    default: /* nilai lain */\n}</code></pre></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Peran case, break, default</h5><ul><li><code>case</code> menyatakan nilai yang dicocokkan.</li><li><code>break</code> keluar dari switch setelah aksi. Tanpanya, eksekusi dapat berlanjut ke case berikutnya (fall-through).</li><li><code>default</code> menangani nilai yang tidak cocok dan boleh dihilangkan.</li></ul><pre><code>char menu = 'A';\nswitch (menu) {\n    case 'A': printf(\"Tambah\"); break;\n    case 'B': printf(\"Kurang\"); break;\n    default: printf(\"Pilihan tidak dikenal\");\n}</code></pre></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Menu dengan switch</h5><pre><code>int pilihan;\nprintf(\"1. Luas persegi\\n2. Keluar\\nPilih: \");\nscanf(\"%d\", &amp;pilihan);\nswitch (pilihan) {\n    case 1:\n        printf(\"Masukkan sisi...\");\n        break;\n    case 2:\n        printf(\"Selesai\");\n        break;\n    default:\n        printf(\"Menu tidak tersedia\");\n}</code></pre><p>Jika beberapa case harus menjalankan aksi yang sama, case dapat ditulis berurutan tanpa aksi di antaranya, lalu satu blok aksi bersama.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Pilih if atau switch</h5><p>Gunakan <code>if</code> untuk rentang dan kondisi gabungan seperti <code>nilai &gt;= 60 &amp;&amp; hadir</code>. Gunakan <code>switch</code> saat membandingkan satu ekspresi terhadap banyak nilai konstan yang terpisah.</p><p>Latihan: buat menu 1-3 untuk tambah, kurang, dan keluar. Uji juga input 0 dan angka lain agar cabang <code>default</code> terlihat.</p></div>"
  }
];

