/* Materi: Array dua dimensi (matriks) */
const materiConfig = {
  "tipe": "compiler",
  "compiler": {
    "judul": "Praktik C: Array dua dimensi (matriks)",
    "bahasaDefault": "c",
    "instruksi": "Salin contoh kode dari materi ke editor Bahasa C, tekan RUN, lalu ubah nilai dan amati hasilnya."
  }
};

const daftarSlide = [
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Baris dan kolom</h5><p>Array dua dimensi menyusun data sejenis dalam baris dan kolom. Dalam C, setiap indeks dimulai dari nol.</p><pre><code>int nilai[2][3] = {\n    {80, 75, 90},\n    {65, 88, 70}\n};\n// nilai[baris][kolom]</code></pre><p>Contoh <code>nilai[1][2]</code> adalah 70: baris kedua, kolom ketiga.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Traversal dengan nested loop</h5><pre><code>for (int baris = 0; baris &lt; 2; baris++) {\n    for (int kolom = 0; kolom &lt; 3; kolom++) {\n        printf(\"%d \", nilai[baris][kolom]);\n    }\n    printf(\"\\n\");\n}</code></pre><p>Loop luar memilih baris; loop dalam mengunjungi kolom pada baris tersebut. Setelah kolom selesai, pindah baris.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Menghitung total per baris</h5><pre><code>for (int i = 0; i &lt; 2; i++) {\n    int total = 0;\n    for (int j = 0; j &lt; 3; j++) {\n        total += nilai[i][j];\n    }\n    printf(\"Total baris %d = %d\\n\", i, total);\n}</code></pre><p>Tempatkan variabel <code>total</code> di awal setiap putaran baris agar jumlahnya kembali nol.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Ukuran dan latihan</h5><p>Deklarasi <code>int A[baris][kolom]</code> menyediakan ruang untuk semua kombinasi indeks valid. Untuk baris <code>0..baris-1</code> dan kolom <code>0..kolom-1</code>, jangan melebihi batas.</p><ol><li>Buat matriks 3×4 untuk menyimpan nilai.</li><li>Baca seluruh elemen dengan nested loop.</li><li>Hitung jumlah setiap kolom atau diagonal utama matriks persegi.</li></ol></div>"
  }
];

