/* ==========================================================================
   Konten Materi - Sub-Bab 1.5 Struktur Dasar Program C (Sesuai Modul 1 POLMAN)
   Tipe: Fulltext (Struktur Fungsi, Keyword, dan Penjelasan Detail 6 Library)
   ========================================================================== */

const materiConfig = {
  tipe: "compiler",
  compiler: {
    judul: "Praktik: Struktur Program C",
    bahasaDefault: "c",
    instruksi: "Coba tulis contoh program C dari materi, lalu tekan RUN untuk melihat hasil compile dan outputnya."
  }
};

const daftarSlide = [
  {
    html: `
      <div class="text-center py-4">
        <div class="display-6 text-primary mb-3"><i class="bi bi-filetype-c"></i></div>
        <p class="fs-5 text-dark mx-auto mb-3" style="max-width: 600px;">
          Instruksi di dalam Bahasa C ditulis berkelompok dalam <strong>function (fungsi)</strong>. Mari pelajari struktur fungsi utama <code>main()</code>, daftar <strong>Keyword ANSI C</strong>, serta penjelasan lengkap setiap fungsi pada <strong>6 Library (.h)</strong>.
        </p>
        <div class="mt-3">
          <span class="badge bg-primary-subtle text-primary px-3 py-2">
            Klik tombol <strong>Selanjutnya</strong> untuk mulai belajar →
          </span>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3">
          <i class="bi bi-code-square me-2"></i>Pengertian &amp; Struktur Dasar Bahasa C
        </h5>
        <p class="fs-6">
          Instruksi yang ditulis di dalam bahasa C dijabarkan dalam berkelompok. Setiap kelompok disebut dengan <strong>function (fungsi)</strong> karena disiapkan untuk melakukan pekerjaan tertentu.
        </p>
        <p class="small text-muted mb-3">
          Di dalam bahasa C minimal harus ada satu fungsi yang memiliki kegunaan sebagai fungsi utama atau fungsi induk, yaitu <code>main()</code>:
        </p>
        <div class="row g-3 align-items-center mb-3">
          <div class="col-md-5">
            <div class="border rounded overflow-hidden">
              <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
                <i class="bi bi-braces text-primary me-1"></i> Kerangka Fungsi Utama
              </div>
              <pre class="bg-dark text-light p-3 small mb-0"><code><span class="text-warning">void</span> <span class="text-success">main</span>(){
    statement;
    statement;
    statement;
    statement;
}</code></pre>
            </div>
          </div>
          <div class="col-md-7">
            <div class="p-3 bg-light rounded border h-100 small">
              <strong class="text-primary d-block mb-2">Contoh Program Penjumlahan (Modul 1):</strong>
              <pre class="bg-dark text-light p-2 rounded mb-2"><code><span class="text-info">#include &lt;stdio.h&gt;</span>

<span class="text-warning">void</span> <span class="text-success">main</span>(){
    <span class="text-warning">int</span> A, B, T;
    printf(<span class="text-danger-subtle">"Masukkan nilai A = "</span>);
    scanf(<span class="text-danger-subtle">"%i"</span>, &amp;A);
    printf(<span class="text-danger-subtle">"Masukkan nilai B = "</span>);
    scanf(<span class="text-danger-subtle">"%i"</span>, &amp;B);
    T = A + B;
    printf(<span class="text-danger-subtle">"\\n"</span>);
    printf(<span class="text-danger-subtle">"%i"</span>, T);
}</code></pre>
              <div class="text-muted">
                <strong>Word yang muncul:</strong> <code>include</code>, <code>stdio.h</code>, <code>void</code>, <code>int</code>, <code>main()</code>, <code>scanf()</code>, dan <code>printf()</code> — sebagian berupa <strong>keyword</strong> dan sebagian berupa <strong>function</strong>.
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-key-fill me-2"></i>1.5.1 Keyword Bahasa C (ANSI C)
        </h5>
        <p class="small text-muted mb-3">
          <strong>Keyword (kata kunci)</strong> adalah kata-kata khusus yang sudah memiliki arti tetap menurut standar <strong>ANSI</strong> (<em>American National Standards Institute</em>). Keyword <strong>tidak boleh digunakan sebagai nama variabel atau fungsi buatan sendiri</strong>.
        </p>
        <div class="table-responsive">
          <table class="table table-bordered table-sm align-middle small mb-0">
            <thead class="table-light">
              <tr>
                <th style="width: 28%;">Kelompok</th>
                <th style="width: 34%;">Keyword</th>
                <th style="width: 38%;">Penjelasan Singkat</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Tipe Data &amp; Modifier</strong></td>
                <td class="font-monospace">int, float, double, char, void, short, long, signed, unsigned</td>
                <td>Menentukan jenis dan rentang nilai data yang disimpan (bilangan bulat, desimal, karakter, atau kosong).</td>
              </tr>
              <tr>
                <td><strong>Percabangan (Selection)</strong></td>
                <td class="font-monospace">if, else, switch, case, default</td>
                <td>Mengatur alur program untuk memilih perintah tertentu berdasarkan syarat/kondisi.</td>
              </tr>
              <tr>
                <td><strong>Perulangan (Looping)</strong></td>
                <td class="font-monospace">for, while, do, break, continue</td>
                <td>Mengulang blok perintah berkali-kali atau menghentikan/melewati putaran perulangan.</td>
              </tr>
              <tr>
                <td><strong>Penyimpanan &amp; Konstanta</strong></td>
                <td class="font-monospace">auto, register, static, extern, const, volatile</td>
                <td>Mengatur sifat, masa hidup, dan lokasi penyimpanan variabel di memori (misal <code>const</code> untuk nilai tetap).</td>
              </tr>
              <tr>
                <td><strong>Struktur &amp; Tipe Buatan</strong></td>
                <td class="font-monospace">struct, union, enum, typedef</td>
                <td>Membuat tipe data gabungan atau nama alias untuk tipe data sesuai kebutuhan program.</td>
              </tr>
              <tr>
                <td><strong>Kontrol &amp; Operator</strong></td>
                <td class="font-monospace">return, sizeof, goto</td>
                <td>Mengembalikan nilai dari fungsi, menghitung ukuran memori (byte), atau melompat ke label tertentu.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-terminal me-2"></i>1.5.2.1 Library <code>stdio.h</code> (Input/Output Standar) — Bag. 1
        </h5>
        <p class="small text-muted mb-3">
          Fungsi untuk <strong>membaca masukan (input)</strong>, <strong>menampilkan keluaran (output)</strong> ke layar/keyboard, serta dasar interaksi data:
        </p>
        <div class="table-responsive">
          <table class="table table-bordered table-sm align-middle small mb-0">
            <thead class="table-light">
              <tr>
                <th style="width: 24%;">Fungsi</th>
                <th style="width: 76%;">Penjelasan &amp; Kegunaan</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="font-monospace">printf()</td><td>Menampilkan teks atau nilai variabel dengan format tertentu ke layar.</td></tr>
              <tr><td class="font-monospace">scanf()</td><td>Membaca input data dari keyboard dengan format tertentu (misal <code>%i</code>, <code>%d</code>, <code>%f</code>).</td></tr>
              <tr><td class="font-monospace">puts()</td><td>Menampilkan satu baris teks (string) ke layar lalu otomatis membuat baris baru.</td></tr>
              <tr><td class="font-monospace">gets()</td><td>Membaca satu baris teks (termasuk spasi) dari keyboard <em>(usang/tidak aman, diganti <code>fgets()</code>)</em>.</td></tr>
              <tr><td class="font-monospace">fgets()</td><td>Membaca satu baris teks dari keyboard atau file dengan batas panjang aman.</td></tr>
              <tr><td class="font-monospace">fgetc() / fgetchar()</td><td>Membaca satu karakter tunggal dari file atau dari keyboard (<code>stdin</code>).</td></tr>
              <tr><td class="font-monospace">fputc() / fputchar()</td><td>Menulis satu karakter tunggal ke dalam file atau ke layar (<code>stdout</code>).</td></tr>
              <tr><td class="font-monospace">fputs()</td><td>Menulis satu baris string ke dalam file tertentu.</td></tr>
              <tr><td class="font-monospace">fprintf()</td><td>Menulis output terformat ke dalam file (mirip <code>printf()</code>, tetapi tujuannya file).</td></tr>
              <tr><td class="font-monospace">fscanf()</td><td>Membaca input terformat dari dalam file (mirip <code>scanf()</code>, tetapi sumbernya file).</td></tr>
              <tr><td class="font-monospace">getw() / putw()</td><td>Membaca atau menulis satu nilai bilangan bulat (<code>int</code>) dari/ke file biner.</td></tr>
              <tr><td class="font-monospace">perror()</td><td>Menampilkan pesan kesalahan sistem terakhir ke layar beserta keterangan buatan sendiri.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-folder2-open me-2"></i>1.5.2.1 Library <code>stdio.h</code> (Manajemen File &amp; Buffer) — Bag. 2
        </h5>
        <p class="small text-muted mb-3">
          Lanjutan fungsi <code>stdio.h</code> yang digunakan untuk <strong>membuka, membaca, mengatur posisi kursor, dan menutup file</strong> di penyimpanan:
        </p>
        <div class="table-responsive">
          <table class="table table-bordered table-sm align-middle small mb-0">
            <thead class="table-light">
              <tr>
                <th style="width: 24%;">Fungsi</th>
                <th style="width: 76%;">Penjelasan &amp; Kegunaan</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="font-monospace">fopen()</td><td>Membuka file (untuk dibaca, ditulis, atau ditambah isinya).</td></tr>
              <tr><td class="font-monospace">freopen()</td><td>Membuka ulang aliran (stream) file yang sudah ada dan mengarahkannya ke file lain.</td></tr>
              <tr><td class="font-monospace">fdopen()</td><td>Menghubungkan file descriptor sistem operasi dengan pointer file standar C (<code>FILE*</code>).</td></tr>
              <tr><td class="font-monospace">fclose() / fcloseall()</td><td>Menutup satu file yang sedang terbuka / menutup seluruh file yang terbuka sekaligus.</td></tr>
              <tr><td class="font-monospace">fread() / fwrite()</td><td>Membaca atau menulis blok data berukuran tertentu dari/ke file (umumnya file biner).</td></tr>
              <tr><td class="font-monospace">fseek()</td><td>Memindahkan posisi pointer/kursor pembacaan atau penulisan di dalam file.</td></tr>
              <tr><td class="font-monospace">ftell()</td><td>Mengetahui posisi kursor saat ini (dalam satuan byte) dari awal file.</td></tr>
              <tr><td class="font-monospace">rewind()</td><td>Mengembalikan posisi kursor file langsung ke awal file (posisi byte 0).</td></tr>
              <tr><td class="font-monospace">fgetpos() / fsetpos()</td><td>Menyimpan atau mengatur ulang posisi kursor file dengan aman (mendukung file besar).</td></tr>
              <tr><td class="font-monospace">fflush() / flushall()</td><td>Mengosongkan/memaksa isi buffer output segera ditulis ke file atau layar.</td></tr>
              <tr><td class="font-monospace">clearerr()</td><td>Menghapus status bendera error dan EOF (<em>End of File</em>) pada suatu stream file.</td></tr>
              <tr><td class="font-monospace">rename() / unlink()</td><td>Mengubah nama file / menghapus file dari direktori penyimpanan.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-calculator-fill me-2"></i>1.5.2.2 Library <code>math.h</code> (Fungsi Matematika)
        </h5>
        <p class="small text-muted mb-3">
          Berisi fungsi-fungsi siap pakai untuk <strong>perhitungan matematika, pangkat, akar, logaritma, pembulatan, dan trigonometri</strong>:
        </p>
        <div class="table-responsive">
          <table class="table table-bordered table-sm align-middle small mb-0">
            <thead class="table-light">
              <tr>
                <th style="width: 24%;">Fungsi</th>
                <th style="width: 76%;">Penjelasan &amp; Kegunaan</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="font-monospace">sqrt(x)</td><td>Menghitung <strong>akar kuadrat</strong> dari nilai <code>x</code> (contoh: <code>sqrt(25)</code> = <code>5.0</code>).</td></tr>
              <tr><td class="font-monospace">pow(x, y)</td><td>Menghitung <strong>pangkat</strong> <code>x</code> dipangkatkan <code>y</code> (contoh: <code>pow(2, 3)</code> = <code>8.0</code>).</td></tr>
              <tr><td class="font-monospace">abs() / labs() / fabs()</td><td>Menghasilkan <strong>nilai mutlak (selalu positif)</strong> untuk <code>int</code>, <code>long</code>, dan bilangan desimal (<code>double</code>).</td></tr>
              <tr><td class="font-monospace">ceil(x) / floor(x)</td><td><strong>Pembulatan ke atas</strong> (<code>ceil(4.2)</code> = <code>5</code>) / <strong>pembulatan ke bawah</strong> (<code>floor(4.8)</code> = <code>4</code>).</td></tr>
              <tr><td class="font-monospace">fmod(x, y)</td><td>Menghitung <strong>sisa bagi (modulo)</strong> untuk bilangan desimal (<code>double</code>).</td></tr>
              <tr><td class="font-monospace">sin() / cos() / tan()</td><td>Fungsi trigonometri dasar (sudut dinyatakan dalam satuan <strong>radian</strong>).</td></tr>
              <tr><td class="font-monospace">asin() / atan() / atan2()</td><td>Kebalikan (invers) fungsi trigonometri: arc sinus dan arc tangen.</td></tr>
              <tr><td class="font-monospace">sinh() / cosh() / tanh()</td><td>Fungsi trigonometri hiperbolik; <code>acosh()</code> adalah invers cosinus hiperbolik.</td></tr>
              <tr><td class="font-monospace">exp(x)</td><td>Menghitung nilai eksponensial natural ($e^x$).</td></tr>
              <tr><td class="font-monospace">log(x) / log10(x)</td><td>Menghitung logaritma natural (basis $e$) dan logaritma basis 10.</td></tr>
              <tr><td class="font-monospace">ldexp(x, exp)</td><td>Mengalikan bilangan <code>x</code> dengan $2^{exp}$.</td></tr>
              <tr><td class="font-monospace">atof(s)</td><td>Mengubah teks string angka desimal menjadi tipe <code>double</code> <em>(juga tersedia di <code>stdlib.h</code>)</em>.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-gear-fill me-2"></i>1.5.2.3 Library <code>stdlib.h</code> (Utilitas Umum)
        </h5>
        <p class="small text-muted mb-3">
          Berisi fungsi utilitas umum untuk <strong>konversi tipe data, pembangkitan angka acak, alokasi memori dinamis, dan kontrol sistem</strong>:
        </p>
        <div class="table-responsive">
          <table class="table table-bordered table-sm align-middle small mb-0">
            <thead class="table-light">
              <tr>
                <th style="width: 24%;">Fungsi</th>
                <th style="width: 76%;">Penjelasan &amp; Kegunaan</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="font-monospace">atoi() / atol() / atof()</td><td>Mengubah teks string menjadi angka: <code>int</code> (<code>atoi</code>), <code>long</code> (<code>atol</code>), atau <code>double</code> (<code>atof</code>).</td></tr>
              <tr><td class="font-monospace">abs()</td><td>Mengembalikan nilai mutlak (positif) dari sebuah bilangan bulat (<code>int</code>).</td></tr>
              <tr><td class="font-monospace">div() / ldiv()</td><td>Melakukan pembagian dan langsung mengembalikan <strong>hasil bagi</strong> sekaligus <strong>sisa bagi</strong> dalam satu struktur.</td></tr>
              <tr><td class="font-monospace">malloc()</td><td>Memesan/mengalokasikan blok memori dinamis secara manual saat program berjalan.</td></tr>
              <tr><td class="font-monospace">free()</td><td>Membebaskan kembali memori yang sebelumnya dialokasikan dengan <code>malloc()</code> agar tidak bocor.</td></tr>
              <tr><td class="font-monospace">rand()</td><td>Menghasilkan bilangan bulat acak semu (<em>pseudo-random number</em>).</td></tr>
              <tr><td class="font-monospace">srand()</td><td>Mengatur nilai bibit (<em>seed</em>) awal agar urutan angka acak dari <code>rand()</code> selalu berbeda tiap dijalankan.</td></tr>
              <tr><td class="font-monospace">exit()</td><td>Menghentikan eksekusi program secara langsung dari fungsi mana pun dan mengembalikan kode status ke OS.</td></tr>
              <tr><td class="font-monospace">system()</td><td>Menjalankan perintah terminal/sistem operasi langsung dari program C (contoh: <code>system("cls")</code>).</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-fonts me-2"></i>1.5.2.4 Library <code>string.h</code> (Pengolahan Teks/String)
        </h5>
        <p class="small text-muted mb-3">
          Karena Bahasa C tidak memiliki operator langsung untuk menggabung atau membandingkan string, kita menggunakan fungsi-fungsi di <code>string.h</code>:
        </p>
        <div class="table-responsive">
          <table class="table table-bordered table-sm align-middle small mb-0">
            <thead class="table-light">
              <tr>
                <th style="width: 24%;">Fungsi</th>
                <th style="width: 76%;">Penjelasan &amp; Contoh Singkat</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="font-monospace">strcpy(tujuan, asal)</td>
                <td><strong>Menyalin (copy)</strong> isi teks dari string <code>asal</code> ke variabel string <code>tujuan</code>.<br><span class="text-muted">Contoh: <code>strcpy(nama, "Budi");</code></span></td>
              </tr>
              <tr>
                <td class="font-monospace">strcat(s1, s2)</td>
                <td><strong>Menggabungkan (concatenate)</strong> isi string <code>s2</code> ke bagian belakang string <code>s1</code>.<br><span class="text-muted">Contoh: <code>"Halo "</code> + <code>"POLMAN"</code> → <code>"Halo POLMAN"</code></span></td>
              </tr>
              <tr>
                <td class="font-monospace">strchr(s, ch)</td>
                <td><strong>Mencari kemunculan pertama</strong> sebuah karakter <code>ch</code> di dalam string <code>s</code>. Mengembalikan alamat (pointer) posisinya, atau <code>NULL</code> jika tidak ditemukan.</td>
              </tr>
              <tr>
                <td class="font-monospace">strcmp(s1, s2)</td>
                <td><strong>Membandingkan</strong> dua buah string secara alfabetis (membedakan huruf besar/kecil).<br><span class="text-muted">Hasil <code>0</code> berarti kedua string <strong>sama persis</strong>.</span></td>
              </tr>
              <tr>
                <td class="font-monospace">strlen(s)</td>
                <td><strong>Menghitung panjang</strong> jumlah karakter di dalam sebuah string (tidak menghitung karakter penutup <code>\\0</code>).<br><span class="text-muted">Contoh: <code>strlen("POLMAN")</code> → <code>6</code></span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-keyboard-fill me-2"></i>1.5.2.5 <code>conio.h</code> &amp; 1.5.2.6 <code>ctype.h</code>
        </h5>
        <p class="small text-muted mb-2">
          <strong><code>conio.h</code> (Console Input Output)</strong> — fungsi klasik untuk mengendalikan layar dan tombol pada konsol (umumnya di compiler Windows seperti Dev-C++/Turbo C):
        </p>
        <div class="table-responsive mb-3">
          <table class="table table-bordered table-sm align-middle small mb-0">
            <thead class="table-light">
              <tr>
                <th style="width: 24%;">Fungsi</th>
                <th style="width: 76%;">Penjelasan &amp; Kegunaan</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="font-monospace">clrscr()</td><td>Membersihkan seluruh teks yang ada di layar konsol.</td></tr>
              <tr><td class="font-monospace">getch()</td><td>Membaca 1 tombol keyboard <strong>tanpa perlu menekan Enter</strong> dan <strong>tanpa menampilkan</strong> karakternya di layar.</td></tr>
              <tr><td class="font-monospace">getche()</td><td>Sama seperti <code>getch()</code>, tetapi karakter tombol yang ditekan <strong>ikut tampil (echo)</strong> di layar.</td></tr>
              <tr><td class="font-monospace">gotoxy(x, y)</td><td>Memindahkan posisi kursor teks ke koordinat kolom <code>x</code> dan baris <code>y</code> pada layar konsol.</td></tr>
              <tr><td class="font-monospace">kbhit()</td><td>Mengecek apakah pengguna sedang menekan suatu tombol keyboard atau tidak.</td></tr>
              <tr><td class="font-monospace">putch(ch)</td><td>Menampilkan satu karakter tunggal langsung ke layar konsol.</td></tr>
            </tbody>
          </table>
        </div>

        <p class="small text-muted mb-2">
          <strong><code>ctype.h</code> (Character Type)</strong> — fungsi untuk mengonversi huruf pada tipe data karakter (<code>char</code>):
        </p>
        <div class="table-responsive mb-3">
          <table class="table table-bordered table-sm align-middle small mb-0">
            <thead class="table-light">
              <tr>
                <th style="width: 24%;">Fungsi</th>
                <th style="width: 76%;">Penjelasan &amp; Contoh Singkat</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="font-monospace">tolower(ch)</td><td>Mengubah karakter huruf besar (kapital) menjadi <strong>huruf kecil</strong>. Contoh: <code>tolower('A')</code> → <code>'a'</code>.</td></tr>
              <tr><td class="font-monospace">toupper(ch)</td><td>Mengubah karakter huruf kecil menjadi <strong>huruf besar (kapital)</strong>. Contoh: <code>toupper('a')</code> → <code>'A'</code>.</td></tr>
            </tbody>
          </table>
        </div>

        <div class="alert alert-info border-0 small mb-0">
          <i class="bi bi-arrow-right-circle-fill me-1"></i>
          <strong>Selesai Bab 1!</strong> Dengan memahami struktur <code>main()</code>, daftar keyword, dan penjelasan lengkap 6 library di atas, mahasiswa sudah siap masuk ke materi berikutnya (<strong>Bab 2: Variabel, Tipe Data &amp; Operator</strong>).
        </div>
      </div>
    `
  }
];
