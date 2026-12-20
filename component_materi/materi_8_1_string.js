/* Materi: String dan fungsi teks dalam C */
const materiConfig = {
  "tipe": "compiler",
  "compiler": {
    "judul": "Praktik C: String dan fungsi teks dalam C",
    "bahasaDefault": "c",
    "instruksi": "Salin contoh kode dari materi ke editor Bahasa C, tekan RUN, lalu ubah nilai dan amati hasilnya."
  }
};

const daftarSlide = [
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">String adalah larik karakter</h5><p>C tidak memiliki tipe string bawaan. String gaya C adalah array <code>char</code> yang diakhiri karakter null <code>'\\\\0'</code>.</p><pre><code>char nama[] = \"Budi\";\n// tersimpan sebagai B u d i \\\\0</code></pre><p>Karakter null menandai akhir string. Karena itu array memerlukan ruang untuk semua huruf ditambah satu elemen terminator.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Membaca dan menampilkan</h5><pre><code>#include &lt;stdio.h&gt;\nchar nama[50];\nprintf(\"Nama: \");\nfgets(nama, sizeof nama, stdin);\nprintf(\"Halo, %s\", nama);</code></pre><p><code>fgets</code> membatasi jumlah karakter yang dibaca dan dapat menangani spasi. Ia dapat menyimpan newline jika masih muat. Hindari <code>gets</code>; fungsi itu tidak membatasi panjang input.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">string.h</h5><div class=\"table-responsive\"><table class=\"table table-bordered table-sm\"><thead><tr><th>Fungsi</th><th>Kegunaan</th><th>Catatan</th></tr></thead><tbody><tr><td><code>strlen(s)</code></td><td>Panjang string</td><td>Tidak menghitung <code>'\\\\0'</code></td></tr><tr><td><code>strcmp(a,b)</code></td><td>Membandingkan teks</td><td>0 berarti sama</td></tr><tr><td><code>strcpy(tujuan,sumber)</code></td><td>Menyalin string</td><td>Tujuan harus cukup besar</td></tr><tr><td><code>strcat(tujuan,sumber)</code></td><td>Menyambung string</td><td>Tujuan harus cukup besar</td></tr></tbody></table></div><p>Sertakan <code>&lt;string.h&gt;</code>. Jangan membandingkan isi string dengan <code>==</code>; gunakan <code>strcmp</code>.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Keselamatan dan latihan</h5><p>Pastikan buffer memiliki ruang cukup termasuk null terminator. Saat memakai format input, lebar perlu dibatasi; untuk pemula, <code>fgets</code> sering menjadi pilihan lebih aman.</p><ol><li>Baca nama lengkap menggunakan <code>fgets</code>.</li><li>Tampilkan jumlah karakter dengan <code>strlen</code>.</li><li>Bandingkan dua kata memakai hasil <code>strcmp</code>.</li><li>Gabungkan dua string hanya setelah memastikan ruang tujuan cukup.</li></ol></div>"
  }
];

