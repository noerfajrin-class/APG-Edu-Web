/* ========================================================================
   Konten Materi - Sub-Bab 2.2 Tipe Data Dasar C + Live Code Compiler
   ======================================================================== */

const materiConfig = {
  tipe: "compiler",
  compiler: {
    judul: "Praktik C: Variabel, Tipe Data, printf(), dan scanf()",
    bahasaDefault: "c",
    instruksi: "Pilih Bahasa C, salin contoh program dari materi ke editor, lalu tekan RUN. Ubah tipe, nilai, format printf(), atau input scanf() dan amati hasilnya."
  }
};

const daftarSlide = [
  {
    html: `
      <div class="text-center py-4">
        <div class="display-6 text-primary mb-3"><i class="bi bi-braces-asterisk"></i></div>
        <h4 class="fw-bold text-dark">Tipe Data Dasar Bahasa C</h4>
        <p class="fs-5 text-muted mx-auto" style="max-width: 760px;">Tipe data menentukan jenis nilai yang dapat disimpan dalam variabel, cara nilai itu diproses, dan cara program membaca atau menampilkannya.</p>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-diagram-2 me-2"></i>Bagian deklarasi variabel</h5>
        <pre class="bg-dark text-light p-3 rounded"><code>int jumlahSiswa = 32;</code></pre>
        <ul>
          <li><code>int</code> adalah <strong>tipe data</strong>: bilangan bulat.</li>
          <li><code>jumlahSiswa</code> adalah <strong>nama variabel</strong>.</li>
          <li><code>= 32</code> memberi <strong>nilai awal</strong> (inisialisasi).</li>
          <li><code>;</code> mengakhiri pernyataan C.</li>
        </ul>
        <p>Setelah deklarasi, nilai variabel dapat digunakan dan diperbarui. Nilai yang diberikan sebaiknya sesuai dengan tipe variabel.</p>
        <pre class="bg-dark text-light p-3 rounded small mb-0"><code>jumlahSiswa = jumlahSiswa + 1;  // sekarang nilainya 33
printf("Jumlah: %d\\n", jumlahSiswa);</code></pre>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-list-ol me-2"></i>Tipe bilangan bulat</h5>
        <p>Tipe integer digunakan untuk bilangan tanpa bagian pecahan. Pilih keluarga tipe dan modifier berdasarkan rentang nilai yang diperlukan.</p>
        <div class="table-responsive"><table class="table table-bordered table-sm align-middle"><thead class="table-light"><tr><th>Tipe</th><th>Peruntukan</th><th>Contoh</th></tr></thead><tbody>
          <tr><td><code>short int</code> / <code>short</code></td><td>Bilangan bulat dengan rentang minimum lebih kecil dari atau sama dengan <code>int</code>.</td><td><code>short umur = 18;</code></td></tr>
          <tr><td><code>int</code></td><td>Bilangan bulat umum, dapat menyimpan nilai negatif dan positif.</td><td><code>int suhu = -2;</code></td></tr>
          <tr><td><code>long int</code> / <code>long</code></td><td>Bilangan bulat dengan rentang minimal setidaknya sebesar <code>int</code>.</td><td><code>long populasi = 1000000L;</code></td></tr>
          <tr><td><code>long long int</code></td><td>Integer lebar, tersedia sejak C99; cocok untuk rentang lebih besar.</td><td><code>long long jarak = 9000000000LL;</code></td></tr>
          <tr><td><code>unsigned</code></td><td>Modifier integer tanpa nilai negatif; memberi lebih banyak rentang untuk nilai nonnegatif.</td><td><code>unsigned int jumlah = 400;</code></td></tr>
        </tbody></table></div>
        <p class="small text-muted mb-0">Kombinasi yang sah mencakup <code>unsigned short</code>, <code>unsigned int</code>, <code>unsigned long</code>, dan <code>unsigned long long</code>. <code>signed int</code> setara dengan <code>int</code>. Ukuran byte dan rentang tepat bergantung implementasi C; cek dengan <code>sizeof</code> dan konstanta di <code>&lt;limits.h&gt;</code>.</p>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-percent me-2"></i>Tipe pecahan dan karakter</h5>
        <div class="table-responsive mb-3"><table class="table table-bordered table-sm align-middle"><thead class="table-light"><tr><th>Tipe</th><th>Fungsi umum</th><th>Contoh deklarasi</th></tr></thead><tbody>
          <tr><td><code>float</code></td><td>Pecahan presisi tunggal; berguna jika rentang dan ketelitiannya cukup.</td><td><code>float suhu = 36.5f;</code></td></tr>
          <tr><td><code>double</code></td><td>Pecahan yang umum dipakai untuk perhitungan dengan presisi lebih tinggi dari float.</td><td><code>double rataRata = 82.75;</code></td></tr>
          <tr><td><code>long double</code></td><td>Pecahan dengan presisi minimal setara double; presisi aktual bergantung compiler.</td><td><code>long double hasil = 1.0L / 3.0L;</code></td></tr>
          <tr><td><code>char</code></td><td>Satu unit karakter; juga dapat menyimpan nilai karakter seperti kode huruf.</td><td><code>char nilaiHuruf = 'A';</code></td></tr>
          <tr><td><code>signed char</code> / <code>unsigned char</code></td><td>Karakter atau nilai kecil dengan tanda yang ditentukan secara eksplisit; unsigned char juga dipakai untuk byte.</td><td><code>unsigned char byte = 255;</code></td></tr>
        </tbody></table></div>
        <div class="alert alert-warning small mb-0"><strong>Literal:</strong> gunakan <code>f</code> untuk literal float, misalnya <code>2.5f</code>; tanpa akhiran, literal pecahan seperti <code>2.5</code> bertipe double. Huruf karakter memakai petik tunggal (<code>'A'</code>), sedangkan teks memakai petik ganda (<code>"Halo"</code>). Tipe <code>char</code> tidak selalu signed pada setiap implementasi.</div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-toggle-on me-2"></i>Boolean dan tipe khusus</h5>
        <ul>
          <li><code>_Bool</code> adalah tipe boolean dasar C. Nilainya menjadi <code>0</code> (false) atau <code>1</code> (true).</li>
          <li>Pada C99 sampai C17, sertakan <code>&lt;stdbool.h&gt;</code> agar dapat menulis <code>bool</code>, <code>true</code>, dan <code>false</code>. C23 menyediakan nama-nama itu sebagai kata kunci.</li>
          <li><code>void</code> menyatakan tidak ada nilai, misalnya fungsi yang tidak mengembalikan hasil. <code>void</code> bukan tipe untuk variabel biasa.</li>
        </ul>
        <pre class="bg-dark text-light p-3 rounded small mb-3"><code>#include &lt;stdbool.h&gt;

bool lampuMenyala = true;
_Bool tersedia = 0;

if (lampuMenyala) {
    printf("Lampu menyala\\n");
}</code></pre>
        <div class="alert alert-info small mb-0">Selain tipe dasar tersebut, C memiliki tipe turunan seperti array, pointer, fungsi, <code>struct</code>, <code>union</code>, dan <code>enum</code>. Materi ini berfokus pada tipe dasar yang paling sering dipakai saat mulai membuat variabel.</div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-display me-2"></i>Menampilkan variabel dengan <code>printf</code></h5>
        <p>Placeholder di dalam format <code>printf</code> harus cocok dengan tipe nilai yang diberikan sesudah string format.</p>
        <div class="table-responsive mb-3"><table class="table table-bordered table-sm align-middle"><thead class="table-light"><tr><th>Tipe argumen</th><th>Specifier printf</th><th>Contoh</th></tr></thead><tbody>
          <tr><td><code>int</code>, <code>short</code></td><td><code>%d</code> atau <code>%i</code></td><td><code>printf("%d", skor);</code></td></tr>
          <tr><td><code>unsigned int</code></td><td><code>%u</code></td><td><code>printf("%u", jumlah);</code></td></tr>
          <tr><td><code>long</code> / <code>unsigned long</code></td><td><code>%ld</code> / <code>%lu</code></td><td><code>printf("%ld", populasi);</code></td></tr>
          <tr><td><code>long long</code> / unsigned</td><td><code>%lld</code> / <code>%llu</code></td><td><code>printf("%lld", jarak);</code></td></tr>
          <tr><td><code>float</code> atau <code>double</code></td><td><code>%f</code>, <code>%.2f</code></td><td><code>printf("%.2f", nilai);</code></td></tr>
          <tr><td><code>long double</code></td><td><code>%Lf</code></td><td><code>printf("%Lf", hasil);</code></td></tr>
          <tr><td><code>char</code> / karakter</td><td><code>%c</code></td><td><code>printf("%c", kode);</code></td></tr>
          <tr><td>String gaya C (<code>char</code> array)</td><td><code>%s</code></td><td><code>printf("%s", nama);</code></td></tr>
        </tbody></table></div>
        <p class="small mb-0">Untuk <code>printf</code>, nilai <code>float</code> otomatis dipromosikan menjadi double, jadi gunakan <code>%f</code>. Menulis <code>%.2f</code> membatasi tampilan menjadi dua angka desimal. Untuk ukuran <code>size_t</code> yang dikembalikan <code>sizeof</code>, gunakan <code>%zu</code> (C99+).</p>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-keyboard me-2"></i>Membaca nilai dengan <code>scanf</code></h5>
        <p><code>scanf</code> membaca masukan sesuai specifier. Untuk kebanyakan variabel, berikan alamat variabel dengan operator <code>&amp;</code> agar fungsi dapat menaruh hasil ke tempat penyimpanan yang benar.</p>
        <div class="table-responsive mb-3"><table class="table table-bordered table-sm align-middle"><thead class="table-light"><tr><th>Tipe tujuan</th><th>Specifier scanf</th><th>Contoh</th></tr></thead><tbody>
          <tr><td><code>int</code></td><td><code>%d</code></td><td><code>scanf("%d", &amp;umur);</code></td></tr>
          <tr><td><code>unsigned int</code></td><td><code>%u</code></td><td><code>scanf("%u", &amp;jumlah);</code></td></tr>
          <tr><td><code>short</code> / <code>long</code></td><td><code>%hd</code> / <code>%ld</code></td><td><code>scanf("%hd", &amp;usia);</code></td></tr>
          <tr><td><code>long long</code></td><td><code>%lld</code></td><td><code>scanf("%lld", &amp;jarak);</code></td></tr>
          <tr><td><code>float</code> / <code>double</code></td><td><code>%f</code> / <code>%lf</code></td><td><code>scanf("%f", &amp;suhu);</code></td></tr>
          <tr><td><code>long double</code></td><td><code>%Lf</code></td><td><code>scanf("%Lf", &amp;hasil);</code></td></tr>
          <tr><td><code>char</code></td><td><code> %c</code></td><td><code>scanf(" %c", &amp;huruf);</code></td></tr>
        </tbody></table></div>
        <div class="alert alert-warning small mb-0">Spasi sebelum <code>%c</code> menyuruh <code>scanf</code> melewati whitespace/newline sebelumnya. Periksa nilai kembalian <code>scanf</code> pada program sungguhan untuk memastikan input berhasil. String karakter dibaca dengan array dan tidak memakai <code>&amp;</code> di depan nama array.</div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-code-square me-2"></i>Contoh lengkap: input beberapa tipe</h5>
        <pre class="bg-dark text-light p-3 rounded small"><code>#include &lt;stdio.h&gt;
#include &lt;stdbool.h&gt;

int main(void) {
    int umur;
    float tinggi;
    double nilai;
    char kelas;

    printf("Masukkan umur (bilangan bulat): ");
    scanf("%d", &amp;umur);
    printf("Masukkan tinggi (contoh 160.5): ");
    scanf("%f", &amp;tinggi);
    printf("Masukkan nilai (contoh 87.25): ");
    scanf("%lf", &amp;nilai);
    printf("Masukkan huruf kelas: ");
    scanf(" %c", &amp;kelas);

    bool cukupUmur = umur &gt;= 17;
    printf("\\nUmur: %d\\n", umur);
    printf("Tinggi: %.1f cm\\n", tinggi);
    printf("Nilai: %.2f\\n", nilai);
    printf("Kelas: %c\\n", kelas);
    printf("Cukup umur: %d\\n", cukupUmur);
    return 0;
}</code></pre>
        <p class="small mb-0">Di <code>scanf</code>, <code>double</code> memakai <code>%lf</code>, tetapi di <code>printf</code> memakai <code>%f</code>. Untuk kesederhanaan, contoh mencetak boolean sebagai angka <code>0</code>/<code>1</code>.</p>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-arrow-left-right me-2"></i>Konversi tipe dan kesalahan umum</h5>
        <pre class="bg-dark text-light p-3 rounded small"><code>int a = 7, b = 2;
float hasilBulat = a / b;          // 3.0: pembagian int terjadi lebih dulu
float hasilPecahan = (float)a / b; // 3.5: a dikonversi sebelum dibagi

double nilai = 8.75;
int nilaiBulat = (int)nilai;       // 8: bagian pecahan dibuang
char huruf = 'A';
int kode = huruf;                  // nilai karakter dikonversi ke int</code></pre>
        <ul class="small">
          <li>Jika dua operand pembagian adalah integer, hasilnya integer; bagian pecahan dibuang.</li>
          <li><strong>Implicit conversion</strong> terjadi otomatis, tetapi bisa menghilangkan pecahan atau data.</li>
          <li><strong>Cast</strong> seperti <code>(float)a</code> meminta konversi eksplisit; cast tidak otomatis membuat hasil selalu aman.</li>
          <li>Jangan mencampur specifier format dengan tipe variabel karena perilakunya dapat salah dan tidak terdefinisi.</li>
        </ul>
        <div class="alert alert-info small mb-0">Ukuran integer berbeda antar sistem. Tipe <code>int</code>, <code>long</code>, dan lainnya memiliki rentang minimum dari standar C, tetapi ukuran persisnya dapat berbeda. Gunakan tipe bertipe lebar tetap dari <code>&lt;stdint.h&gt;</code> seperti <code>int32_t</code> bila program memang memerlukan lebar yang ditentukan dan tipe itu tersedia.</div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-lightning-charge me-2"></i>Giliran praktik di Live Code Compiler</h5>
        <ol>
          <li>Buka panel <strong>Live Lab Compiler</strong> di bawah materi dan pilih Bahasa C.</li>
          <li>Salin contoh program lengkap dari bagian sebelumnya, lalu tekan <strong>RUN</strong>.</li>
          <li>Ubah <code>umur</code> dari <code>int</code> menjadi tipe lain dan sesuaikan format <code>scanf</code>/<code>printf</code>.</li>
          <li>Ubah variabel <code>float</code> menjadi <code>double</code>. Apa yang perlu berubah pada format input?</li>
          <li>Tambahkan <code>long int populasi</code>, baca dengan <code>%ld</code>, lalu tampilkan dengan <code>%ld</code>.</li>
          <li>Coba hilangkan spasi di <code>" %c"</code>. Amati apakah karakter yang dibaca ikut newline dari input sebelumnya.</li>
          <li>Ganti <code>int a = 7, b = 2</code> menjadi <code>float a = 7, b = 2</code>. Bandingkan hasil pembagian.</li>
        </ol>
        <div class="alert alert-primary small mb-0"><strong>Target belajar:</strong> siswa dapat memilih tipe data sesuai kebutuhan, mendeklarasikan variabel, membaca input, menampilkan nilai dengan format yang cocok, serta mengenali konversi tipe sederhana.</div>
      </div>
    `
  }
];
