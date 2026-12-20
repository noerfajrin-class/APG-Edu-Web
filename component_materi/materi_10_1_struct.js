/* Materi: Struct: tipe data bentukan */
const materiConfig = {
  "tipe": "compiler",
  "compiler": {
    "judul": "Praktik C: Struct: tipe data bentukan",
    "bahasaDefault": "c",
    "instruksi": "Salin contoh kode dari materi ke editor Bahasa C, tekan RUN, lalu ubah nilai dan amati hasilnya."
  }
};

const daftarSlide = [
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Mengelompokkan data terkait</h5><p><code>struct</code> menggabungkan beberapa anggota yang dapat memiliki tipe berbeda menjadi satu tipe rekaman. Contoh: satu mahasiswa mempunyai NIM (teks), nama, dan nilai.</p><pre><code>struct Mahasiswa {\n    char nim[16];\n    char nama[50];\n    float nilai;\n};</code></pre></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Membuat dan mengakses objek</h5><pre><code>struct Mahasiswa mhs1 = {\"24001\", \"Ayu\", 88.5f};\nprintf(\"%s: %.1f\\n\", mhs1.nama, mhs1.nilai);\nmhs1.nilai = 90.0f;</code></pre><p>Operator titik (<code>.</code>) memilih anggota dari variabel struct. Nama anggota ditulis setelah objek.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Array struct dan typedef</h5><pre><code>typedef struct {\n    int kode;\n    char nama[30];\n    float harga;\n} Barang;\nBarang daftar[10];\ndaftar[0].kode = 101;</code></pre><p><code>typedef</code> membuat nama tipe lebih ringkas. Array struct cocok untuk menyimpan banyak rekaman sejenis, misalnya daftar barang atau pegawai.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Input dan latihan</h5><p>Untuk membaca string anggota, gunakan <code>fgets</code> dengan buffer yang sesuai. Untuk angka, <code>scanf</code> menerima alamat anggota seperti <code>&amp;mhs1.nilai</code>.</p><ol><li>Definisikan struct Pegawai: NIP, nama, dan golongan.</li><li>Buat array berisi 3 pegawai.</li><li>Input dan tampilkan data tiap pegawai.</li><li>Hitung nilai rata-rata atau cari record dengan nilai terbesar.</li></ol></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Struct bersarang</h5><p>Anggota sebuah struct boleh berupa struct lain. Ini membantu mengelompokkan bagian data yang memiliki makna sendiri, misalnya tanggal lahir di dalam data mahasiswa.</p><pre><code>struct Tanggal { int hari, bulan, tahun; };\nstruct Mahasiswa {\n    char nama[40];\n    struct Tanggal lahir;\n};\nstruct Mahasiswa m = {\"Rani\", {12, 4, 2005}};\nprintf(\"%d/%d/%d\", m.lahir.hari,\n       m.lahir.bulan, m.lahir.tahun);</code></pre><p>Akses anggota bertingkat memakai titik berulang, seperti <code>m.lahir.tahun</code>.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Array struct dan pencarian record</h5><pre><code>struct Barang { int kode; char nama[30]; float harga; };\nstruct Barang stok[3] = {\n    {101, \"Buku\", 12000},\n    {102, \"Pensil\", 3000},\n    {103, \"Map\", 5000}\n};\nfor (int i = 0; i &lt; 3; i++)\n    printf(\"%d %s %.0f\\n\", stok[i].kode,\n           stok[i].nama, stok[i].harga);</code></pre><p>Setiap indeks menyimpan satu record lengkap. Latihan: cari barang berdasarkan kode, lalu tampilkan nama dan harga; jika kode tidak ada, berikan pesan yang sesuai.</p></div>"
  }
];

