/* Materi: Array satu dimensi */
const materiConfig = {
  "tipe": "compiler",
  "compiler": {
    "judul": "Praktik C: Array satu dimensi",
    "bahasaDefault": "c",
    "instruksi": "Salin contoh kode dari materi ke editor Bahasa C, tekan RUN, lalu ubah nilai dan amati hasilnya."
  }
};

const daftarSlide = [
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Banyak nilai, satu nama</h5><p>Array menyimpan sejumlah elemen dengan tipe sama di bawah satu nama. Tiap elemen diakses menggunakan indeks. Di C, indeks dimulai dari <strong>0</strong>.</p><pre><code>int nilai[5] = {80, 75, 90, 65, 88};\n// indeks:       0   1   2   3   4</code></pre><p><code>nilai[0]</code> adalah elemen pertama; <code>nilai[4]</code> elemen terakhir. Mengakses di luar batas adalah kesalahan yang dapat menghasilkan perilaku tak terduga.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Deklarasi, isi, dan traversal</h5><pre><code>int data[4];\nfor (int i = 0; i &lt; 4; i++) {\n    printf(\"Data ke-%d: \", i);\n    scanf(\"%d\", &amp;data[i]);\n}\nfor (int i = 0; i &lt; 4; i++) {\n    printf(\"%d \", data[i]);\n}</code></pre><p>Pola <strong>traversal</strong> adalah mengunjungi elemen satu per satu. Batas loop lazimnya <code>i &lt; jumlahElemen</code>, bukan <code>i &lt;= jumlahElemen</code>.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Jumlah dan nilai maksimum</h5><pre><code>int nilai[] = {80, 75, 90, 65};\nint jumlah = 0;\nint maks = nilai[0];\nfor (int i = 0; i &lt; 4; i++) {\n    jumlah += nilai[i];\n    if (nilai[i] &gt; maks) maks = nilai[i];\n}\nprintf(\"Jumlah=%d, maksimum=%d\", jumlah, maks);</code></pre><p>Mulai maksimum dari elemen pertama, bukan angka 0, agar algoritma tetap benar saat semua data bernilai negatif.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Latihan dan perhatian</h5><ol><li>Baca 5 nilai ke array dan tampilkan rata-ratanya.</li><li>Hitung banyak nilai yang lulus (nilai minimal 60).</li><li>Cari indeks nilai tertinggi; jika ada nilai sama, tentukan apakah ingin indeks pertama atau terakhir.</li></ol><p>Ukuran array lokal tetap ditentukan saat deklarasi pada pola dasar. Pastikan jumlah data yang diinput tidak melebihi kapasitas.</p></div>"
  }
];

