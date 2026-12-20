/* Materi: Input dan Output dalam C */
const materiConfig = {
  "tipe": "compiler",
  "compiler": {
    "judul": "Praktik C: Input dan Output dalam C",
    "bahasaDefault": "c",
    "instruksi": "Salin contoh kode dari materi ke editor Bahasa C, tekan RUN, lalu ubah nilai dan amati hasilnya."
  }
};

const daftarSlide = [
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Peran input dan output</h5><p>Program menerima <strong>input</strong>, memproses data, lalu menyajikan <strong>output</strong>. Dalam C dasar, <code>printf()</code> menampilkan teks/nilai dan <code>scanf()</code> membaca data terformat.</p><div class=\"alert alert-info\">Keduanya dideklarasikan di <code>&lt;stdio.h&gt;</code>. Sertakan header sebelum <code>main</code>.</div></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">printf(): menampilkan hasil</h5><pre><code>#include &lt;stdio.h&gt;\nint main(void) {\n    int jumlah = 4;\n    float harga = 12500.5f;\n    printf(\"Jumlah = %d\\n\", jumlah);\n    printf(\"Harga = %.2f\\n\", harga);\n    return 0;\n}</code></pre><p><code>%d</code> adalah penanda integer, <code>%.2f</code> menampilkan dua angka desimal, dan <code>\\n</code> pindah baris. Jumlah dan urutan argumen setelah format harus cocok dengan placeholder.</p></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">scanf(): membaca masukan</h5><pre><code>int umur;\nfloat tinggi;\nprintf(\"Umur dan tinggi: \");\nscanf(\"%d %f\", &amp;umur, &amp;tinggi);</code></pre><p>Untuk variabel biasa, <code>&amp;</code> memberikan alamat tempat hasil input disimpan. Formatnya harus sesuai tipe: <code>%d</code> untuk int, <code>%f</code> untuk float, <code>%lf</code> untuk double, <code>%c</code> untuk char.</p><div class=\"alert alert-warning small\">Saat membaca karakter setelah angka, tulis <code>scanf(\" %c\", &amp;huruf)</code> agar whitespace/newline sebelumnya dilewati.</div></div>"
  },
  {
    "html": "<div class=\"py-2\"><h5 class=\"fw-bold text-primary mb-3\">Format dan latihan</h5><ul><li>Integer: <code>%d</code>/<code>%i</code>; unsigned: <code>%u</code>; long: <code>%ld</code>; long long: <code>%lld</code>.</li><li>Pecahan printf: <code>%f</code>, <code>%.2f</code>, atau <code>%e</code>; long double: <code>%Lf</code>.</li><li>Karakter: <code>%c</code>; string C: <code>%s</code>.</li></ul><p>Latihan: baca panjang dan lebar dari keyboard, hitung luas persegi panjang, lalu tampilkan keduanya dan hasilnya.</p></div>"
  }
];

