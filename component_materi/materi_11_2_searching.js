/* Materi: Sequential dan binary search */
const materiConfig = {
  "tipe": "compiler",
  "compiler": {
    "judul": "Praktik C: Sequential dan binary search",
    "bahasaDefault": "c",
    "instruksi": "Salin contoh kode dari materi ke editor Bahasa C, tekan RUN, lalu ubah nilai dan amati hasilnya."
  }
};

const daftarSlide = [
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Tujuan pencarian</h5><p>Pencarian menentukan apakah sebuah nilai ada di kumpulan data dan, jika ada, menemukan indeksnya. Dua metode dasar adalah sequential/linear search dan binary search.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Sequential search</h5><p>Sequential search memeriksa elemen dari awal satu per satu sampai target ditemukan atau data habis. Tidak memerlukan array terurut.</p><pre><code>int cari(int A[], int n, int target) {\n    for (int i = 0; i &lt; n; i++)\n        if (A[i] == target) return i;\n    return -1;\n}</code></pre><p>Waktu terburuk sebanding dengan jumlah elemen, O(n). Hasil -1 menandakan tidak ditemukan.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Binary search</h5><p>Binary search hanya benar jika array sudah terurut. Setiap langkah membandingkan target dengan elemen tengah dan membuang setengah rentang.</p><pre><code>int kiri = 0, kanan = n - 1;\nwhile (kiri &lt;= kanan) {\n    int tengah = kiri + (kanan - kiri) / 2;\n    if (A[tengah] == target) return tengah;\n    if (A[tengah] &lt; target) kiri = tengah + 1;\n    else kanan = tengah - 1;\n}</code></pre><p>Jumlah langkah sekitar O(log n). Cara hitung tengah di atas menghindari overflow dari <code>(kiri + kanan)</code>.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Bandingkan dan latihan</h5><div class=\"table-responsive\"><table class=\"table table-bordered table-sm\"><thead><tr><th>Aspek</th><th>Sequential</th><th>Binary</th></tr></thead><tbody><tr><td>Data harus terurut?</td><td>Tidak</td><td>Ya</td></tr><tr><td>Strategi</td><td>Periksa satu per satu</td><td>Belah rentang menjadi dua</td></tr><tr><td>Waktu terburuk</td><td>O(n)</td><td>O(log n)</td></tr></tbody></table></div><p>Latihan: uji target di awal, tengah, akhir, dan target yang tidak ada. Untuk binary search, pastikan array urut naik dan jelaskan perubahan batas kiri/kanan setiap putaran.</p></div>"
  }
];

