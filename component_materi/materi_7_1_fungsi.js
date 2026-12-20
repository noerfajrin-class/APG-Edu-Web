/* Materi: Fungsi, prosedur, dan parameter */
const materiConfig = {
  "tipe": "compiler",
  "compiler": {
    "judul": "Praktik C: Fungsi, prosedur, dan parameter",
    "bahasaDefault": "c",
    "instruksi": "Salin contoh kode dari materi ke editor Bahasa C, tekan RUN, lalu ubah nilai dan amati hasilnya."
  }
};

const daftarSlide = [
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Modularisasi program</h5><p>Fungsi/prosedur memecah program menjadi bagian bernama yang mengerjakan tugas tertentu. Pemecahan ini mengurangi pengulangan kode, memudahkan pengujian, dan membuat alur utama lebih ringkas.</p><ul><li><strong>Fungsi</strong> mengembalikan satu nilai dengan <code>return</code>.</li><li><strong>Prosedur</strong> pada C biasanya diwujudkan sebagai fungsi bertipe <code>void</code> yang tidak mengembalikan nilai.</li></ul></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Parameter dan nilai balik</h5><pre><code>int luasPersegi(int sisi) {\n    return sisi * sisi;\n}\nint main(void) {\n    int hasil = luasPersegi(5);\n    printf(\"%d\", hasil); // 25\n    return 0;\n}</code></pre><p><code>sisi</code> adalah parameter formal; angka 5 saat pemanggilan adalah argumen. Parameter C biasa menerima salinan nilai (pass by value), sehingga perubahan lokal tidak mengubah variabel pemanggil.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Prototype dan fungsi void</h5><pre><code>#include &lt;stdio.h&gt;\nvoid tampilkanGaris(void); // prototype\nint tambah(int a, int b);\n\nint main(void) {\n    tampilkanGaris();\n    printf(\"%d\", tambah(3, 4));\n    return 0;\n}</code></pre><p>Prototype memberi tahu compiler nama, tipe hasil, dan parameter sebelum fungsi dipakai. Definisi fungsi diletakkan setelah atau sebelum <code>main</code>; jika setelah, prototype diperlukan.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Variabel lokal dan latihan</h5><p>Variabel lokal hanya dapat dipakai di blok/fungsi tempat ia dideklarasikan. Hindari global bila parameter dapat menyampaikan data dengan jelas.</p><ol><li>Tulis fungsi <code>maksimum(a,b)</code> yang mengembalikan nilai lebih besar.</li><li>Tulis fungsi untuk menghitung faktorial N.</li><li>Buat prosedur <code>tampilkanHasil</code> bertipe <code>void</code>.</li></ol><p>Nama parameter, tipe argumen, dan tipe nilai balik harus konsisten.</p></div>"
  }
];

