/* ==========================================================================
   Konten Materi - Sub-Bab 1.6 Tugas Bab 1 (Kelompok & Individu)
   Tipe: Fulltext (Dilengkapi Contoh Pengerjaan Soal Individu No. 1)
   ========================================================================== */

const materiConfig = {
  tipe: "compiler",
  compiler: {
    judul: "Praktik: Tugas Algoritma Bab 1 dalam C",
    bahasaDefault: "c",
    instruksi: "Pilih salah satu latihan di materi. Susun program C di editor, jalankan, lalu bandingkan output dengan hasil yang diharapkan."
  }
};

const daftarSlide = [
  {
    html: `
      <div class="text-center py-4">
        <div class="display-6 text-primary mb-3"><i class="bi bi-journal-check"></i></div>
        <p class="fs-5 text-dark mx-auto mb-3" style="max-width: 600px;">
          Saatnya menguji pemahaman Bab 1! Pada bagian ini terdapat <strong>Tugas Kelompok</strong> dan <strong>Tugas Individu</strong> yang keduanya berfokus pada perancangan <strong>Algoritma Deskriptif, Pseudocode, dan Flowchart</strong>.
        </p>
        <div class="mt-3">
          <span class="badge bg-primary-subtle text-primary px-3 py-2">
            Klik tombol <strong>Selanjutnya</strong> untuk melihat detail tugas →
          </span>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-people-fill me-2"></i>Tugas Kelompok: Perancangan Algoritma Lengkap
        </h5>
        <div class="alert alert-info border-0 small mb-3">
          <strong>Ketentuan Umum:</strong>
          <ul class="mb-0 mt-1 ps-3">
            <li>1 kelompok terdiri dari <strong>3–4 mahasiswa</strong>.</li>
            <li>Pilih <strong>3 studi kasus</strong>: 1 <em>Berurutan (Sequence)</em>, 1 <em>Percabangan (Selection)</em>, dan 1 <em>Perulangan (Looping)</em> dari tabel pilihan di bawah.</li>
            <li>Setiap kasus wajib disajikan dalam <strong>3 bentuk lengkap</strong>: <strong>Algoritma Deskriptif</strong>, <strong>Pseudocode</strong> (<code>PROGRAM</code>, <code>DEKLARASI</code>, <code>ALGORITMA</code>), dan <strong>Flowchart</strong> (bisa dibuat menggunakan fitur <em>Live Flow Chart</em> di portal ini).</li>
            <li>Kumpulkan dalam bentuk <strong>PDF rapi</strong> (atau slide presentasi) dengan mencantumkan nama &amp; NIM seluruh anggota kelompok.</li>
          </ul>
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-sm align-middle small mb-0">
            <thead class="table-light">
              <tr>
                <th style="width: 22%;">Kategori</th>
                <th style="width: 8%;" class="text-center">Kode</th>
                <th style="width: 42%;">Pilihan Studi Kasus</th>
                <th style="width: 28%;">Variabel Disarankan</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td rowspan="4" class="fw-bold text-primary bg-light">1. Berurutan<br><span class="fw-normal text-muted">(Sequence)</span></td>
                <td class="text-center fw-bold">S1</td>
                <td>Menghitung volume dan luas permukaan balok</td>
                <td class="font-monospace">panjang, lebar, tinggi, volume, luasPermukaan</td>
              </tr>
              <tr>
                <td class="text-center fw-bold">S2</td>
                <td>Konversi suhu dari Celcius ke Fahrenheit, Reamur, dan Kelvin</td>
                <td class="font-monospace">celcius, fahrenheit, reamur, kelvin</td>
              </tr>
              <tr>
                <td class="text-center fw-bold">S3</td>
                <td>Menghitung total gaji bersih karyawan (Gaji Pokok + Tunjangan - Pajak)</td>
                <td class="font-monospace">gajiPokok, tunjangan, pajak, gajiBersih</td>
              </tr>
              <tr>
                <td class="text-center fw-bold">S4</td>
                <td>Menghitung kecepatan rata-rata kendaraan berdasarkan jarak dan waktu</td>
                <td class="font-monospace">jarak, waktu, kecepatan</td>
              </tr>
              <tr>
                <td rowspan="4" class="fw-bold text-warning-emphasis bg-light">2. Percabangan<br><span class="fw-normal text-muted">(Selection)</span></td>
                <td class="text-center fw-bold">P1</td>
                <td>Menentukan kelulusan mahasiswa &amp; predikat nilai (A/B/C/D/E)</td>
                <td class="font-monospace">nilaiTugas, nilaiUTS, nilaiUAS, nilaiAkhir, grade</td>
              </tr>
              <tr>
                <td class="text-center fw-bold">P2</td>
                <td>Menghitung diskon belanja minimarket (≥ Rp100.000 diskon 10%, ≥ Rp250.000 diskon 20%)</td>
                <td class="font-monospace">totalBelanja, diskon, totalBayar</td>
              </tr>
              <tr>
                <td class="text-center fw-bold">P3</td>
                <td>Menentukan apakah suatu tahun adalah <strong>Tahun Kabisat</strong> atau bukan</td>
                <td class="font-monospace">tahun, status</td>
              </tr>
              <tr>
                <td class="text-center fw-bold">P4</td>
                <td>Menentukan kategori tarif parkir berdasarkan jenis kendaraan (Motor/Mobil) &amp; lama parkir</td>
                <td class="font-monospace">jenisKendaraan, lamaParkir, tarifPerJam, totalTarif</td>
              </tr>
              <tr>
                <td rowspan="4" class="fw-bold text-success bg-light">3. Perulangan<br><span class="fw-normal text-muted">(Looping)</span></td>
                <td class="text-center fw-bold">L1</td>
                <td>Menampilkan deret bilangan genap dari 1 sampai <em>N</em> dan menghitung jumlah totalnya</td>
                <td class="font-monospace">n, i, total</td>
              </tr>
              <tr>
                <td class="text-center fw-bold">L2</td>
                <td>Menghitung faktorial dari suatu bilangan bulat positif <em>N</em> (<em>N!</em>)</td>
                <td class="font-monospace">n, i, faktorial</td>
              </tr>
              <tr>
                <td class="text-center fw-bold">L3</td>
                <td>Simulasi login dengan batas maksimal <strong>3 kali percobaan</strong> (ulangi jika password salah)</td>
                <td class="font-monospace">passwordBenar, passwordInput, percobaan, status</td>
              </tr>
              <tr>
                <td class="text-center fw-bold">L4</td>
                <td>Menghitung rata-rata dan nilai tertinggi dari <em>N</em> data nilai mahasiswa</td>
                <td class="font-monospace">n, i, nilai, total, rata, nilaiMax</td>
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
          <i class="bi bi-pencil-square me-2"></i>Tugas Individu: Perancangan Algoritma &amp; Pseudocode (5 Soal)
        </h5>
        <div class="alert alert-warning border-0 small mb-3">
          <strong>Petunjuk Pengerjaan:</strong> Kerjakan <strong>tulis tangan secara rapi</strong> pada kertas folio bergaris (cantumkan Nama, NIM, dan Kelas). Untuk <strong>setiap soal</strong>, wajib menuliskan:
          <strong>(a) Algoritma Deskriptif</strong> yang rinci, <strong>(b) Pseudocode</strong> lengkap (<code>PROGRAM</code>, <code>DEKLARASI</code>, <code>ALGORITMA</code>), dan <strong>(c) Flowchart</strong> menggunakan penggaris &amp; simbol ANSI yang benar.
        </div>

        <div class="p-3 bg-light rounded border small mb-3">
          <ol class="mb-0 ps-3">
            <li class="mb-3">
              <strong>Sistem Kasir Minimarket dengan Diskon Bertingkat &amp; Pajak</strong> <span class="badge bg-success ms-1">Ada Contoh di Slide Berikutnya</span><br>
              Buatlah algoritma untuk menghitung total pembayaran pelanggan yang membeli <em>N</em> buah barang (menggunakan <strong>perulangan</strong> untuk input harga &amp; jumlah tiap barang). Setelah subtotal didapat, terapkan <strong>percabangan</strong>: jika subtotal ≥ Rp500.000 diskon 20%, jika ≥ Rp250.000 diskon 10%, selain itu tidak dapat diskon. Tambahkan PPN 11% dari harga setelah diskon, lalu input uang bayar dari pelanggan. Jika uang bayar kurang, tampilkan pesan kekurangan dan minta input ulang; jika cukup, tampilkan uang kembalian.
            </li>

            <li class="mb-3">
              <strong>Pengolahan Nilai Akhir Mahasiswa &amp; Rekapitulasi Kelas</strong><br>
              Buatlah algoritma untuk menginput data nilai <em>N</em> orang mahasiswa (masing-masing terdiri dari Nilai Tugas 20%, UTS 30%, dan UAS 50%). Hitung Nilai Akhir tiap mahasiswa lalu tentukan predikatnya (A: ≥85, B: 75–84, C: 65–74, D: 50–64, E: &lt;50) serta status Lulus/Tidak Lulus. Di akhir perulangan, tampilkan juga <strong>rata-rata nilai kelas</strong>, <strong>jumlah mahasiswa yang lulus</strong>, dan <strong>jumlah mahasiswa yang tidak lulus</strong>.
            </li>

            <li class="mb-3">
              <strong>Sistem Penggajian Karyawan &amp; Lembur</strong><br>
              Buatlah algoritma untuk menghitung gaji bersih bulanan seorang karyawan. Input golongan (1, 2, atau 3) untuk menentukan gaji pokok, status menikah (ya/tidak) untuk tunjangan keluarga 10% dari gaji pokok, serta jumlah jam lembur dalam sebulan. Jika jam lembur ≤ 10 jam, dibayar Rp25.000/jam; jika &gt; 10 jam, kelebihannya dibayar Rp40.000/jam. Hitung total gaji kotor, potong pajak penghasilan 5% jika gaji kotor ≥ Rp5.000.000, lalu tampilkan rincian slip gaji lengkapnya.
            </li>

            <li class="mb-3">
              <strong>Simulasi Mesin ATM dengan Validasi PIN &amp; Transaksi Berulang</strong><br>
              Buatlah algoritma simulasi ATM dengan PIN awal <code>123456</code> dan saldo awal <code>Rp2.000.000</code>. Pengguna diberi maksimal <strong>3 kali kesempatan</strong> memasukkan PIN (jika salah 3 kali, kartu terblokir dan program berhenti). Jika PIN benar, tampilkan menu berulang: <em>(1) Cek Saldo, (2) Tarik Tunai, (3) Setor Tunai, (4) Keluar</em>. Pada menu Tarik Tunai, validasi bahwa nominal harus kelipatan Rp50.000 dan saldo mencukupi. Program terus mengulang menu sampai pengguna memilih <em>Keluar</em>.
            </li>

            <li>
              <strong>Perhitungan Tagihan Listrik Pascabayar &amp; Denda Keterlambatan</strong><br>
              Buatlah algoritma untuk menghitung tagihan listrik berdasarkan pemakaian kWh (<em>meteran bulan ini − meteran bulan lalu</em>). Validasi agar meteran bulan ini tidak lebih kecil dari bulan lalu. Gunakan tarif progresif: 100 kWh pertama Rp1.000/kWh, 100 kWh berikutnya (101–200) Rp1.500/kWh, dan selebihnya (&gt;200 kWh) Rp2.000/kWh. Tambahkan biaya admin Rp5.000. Jika tanggal bayar melewati tanggal 20, kenakan denda keterlambatan 5% dari subtotal tagihan. Tampilkan rincian pemakaian, biaya per blok, denda, dan total yang harus dibayar.
            </li>
          </ol>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-lightbulb-fill me-2"></i>Contoh Pengerjaan Soal No. 1 (a) Algoritma Deskriptif
        </h5>
        <p class="small text-muted mb-3">
          <strong>Studi Kasus:</strong> Sistem Kasir Minimarket dengan Diskon Bertingkat &amp; Pajak. Gunakan format ini sebagai acuan saat mengerjakan soal nomor 2–5:
        </p>
        <div class="p-3 bg-light rounded border small mb-0">
          <ol class="mb-0 ps-3">
            <li class="mb-1"><strong>Mulai.</strong></li>
            <li class="mb-1">Siapkan variabel <code>subtotal = 0</code>.</li>
            <li class="mb-1">Minta pengguna memasukkan jumlah jenis barang (<code>N</code>).</li>
            <li class="mb-1">Lakukan <strong>perulangan</strong> sebanyak <code>N</code> kali (mulai dari <code>i = 1</code> hingga <code>i = N</code>):
              <ul class="mb-1">
                <li>Minta input <code>harga</code> satuan barang ke-<code>i</code> dan <code>jumlah</code> beli barang ke-<code>i</code>.</li>
                <li>Hitung <code>totalItem = harga * jumlah</code>.</li>
                <li>Tambahkan ke dalam subtotal: <code>subtotal = subtotal + totalItem</code>.</li>
              </ul>
            </li>
            <li class="mb-1">Setelah perulangan selesai, tentukan besar <strong><code>diskon</code></strong> dengan <strong>percabangan</strong>:
              <ul class="mb-1">
                <li>Jika <code>subtotal &gt;= 500000</code>, maka <code>diskon = 0.20 * subtotal</code> (diskon 20%).</li>
                <li>Jika tidak, cek apakah <code>subtotal &gt;= 250000</code>. Jika ya, <code>diskon = 0.10 * subtotal</code> (diskon 10%).</li>
                <li>Selain itu, <code>diskon = 0</code>.</li>
              </ul>
            </li>
            <li class="mb-1">Hitung <code>hargaSetelahDiskon = subtotal - diskon</code>.</li>
            <li class="mb-1">Hitung pajak PPN 11%: <code>ppn = 0.11 * hargaSetelahDiskon</code>.</li>
            <li class="mb-1">Hitung total akhir: <code>totalAkhir = hargaSetelahDiskon + ppn</code>.</li>
            <li class="mb-1">Tampilkan rincian <code>subtotal</code>, <code>diskon</code>, <code>ppn</code>, dan <code>totalAkhir</code> ke layar.</li>
            <li class="mb-1">Lakukan <strong>perulangan validasi pembayaran</strong>:
              <ul class="mb-1">
                <li>Minta input <code>uangBayar</code> dari pelanggan.</li>
                <li>Selama <code>uangBayar &lt; totalAkhir</code>: hitung <code>kurang = totalAkhir - uangBayar</code>, tampilkan pesan kekurangan, dan minta input ulang <code>uangBayar</code>.</li>
              </ul>
            </li>
            <li class="mb-1">Hitung <code>kembalian = uangBayar - totalAkhir</code>, lalu tampilkan ke layar beserta pesan terima kasih.</li>
            <li><strong>Selesai.</strong></li>
          </ol>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-code-slash me-2"></i>Contoh Pengerjaan Soal No. 1 (b) Pseudocode
        </h5>
        <div class="border rounded overflow-hidden">
          <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
            <i class="bi bi-file-earmark-code text-primary me-1"></i> Pseudocode: Kasir_Minimarket
          </div>
          <pre class="bg-dark text-light p-3 small mb-0" style="max-height: 390px; overflow-y: auto;"><code>PROGRAM Kasir_Minimarket

DEKLARASI
  N, i, jumlah                         : integer
  harga, totalItem, subtotal           : real
  diskon, hargaSetelahDiskon, ppn      : real
  totalAkhir, uangBayar, kurang, kembalian : real

ALGORITMA
  subtotal &lt;- 0
  WRITE("Masukkan jumlah jenis barang (N): ")
  READ(N)

  // Perulangan input barang
  FOR i &lt;- 1 TO N DO
      WRITE("Masukkan harga barang ke-", i, ": ")
      READ(harga)
      WRITE("Masukkan jumlah barang ke-", i, ": ")
      READ(jumlah)
      totalItem &lt;- harga * jumlah
      subtotal &lt;- subtotal + totalItem
  ENDFOR

  // Percabangan diskon bertingkat
  IF subtotal &gt;= 500000 THEN
      diskon &lt;- 0.20 * subtotal
  ELSE IF subtotal &gt;= 250000 THEN
      diskon &lt;- 0.10 * subtotal
  ELSE
      diskon &lt;- 0
  ENDIF

  // Perhitungan PPN dan total akhir
  hargaSetelahDiskon &lt;- subtotal - diskon
  ppn &lt;- 0.11 * hargaSetelahDiskon
  totalAkhir &lt;- hargaSetelahDiskon + ppn

  WRITE("Subtotal      : Rp", subtotal)
  WRITE("Diskon        : Rp", diskon)
  WRITE("PPN (11%)     : Rp", ppn)
  WRITE("Total Akhir   : Rp", totalAkhir)

  // Validasi pembayaran (perulangan)
  WRITE("Masukkan uang bayar: Rp")
  READ(uangBayar)

  WHILE uangBayar &lt; totalAkhir DO
      kurang &lt;- totalAkhir - uangBayar
      WRITE("Uang bayar kurang sebesar Rp", kurang, ". Silakan input ulang!")
      WRITE("Masukkan uang bayar: Rp")
      READ(uangBayar)
  ENDWHILE

  // Perhitungan kembalian
  kembalian &lt;- uangBayar - totalAkhir
  WRITE("Kembalian     : Rp", kembalian)
  WRITE("Terima kasih telah berbelanja!")
END</code></pre>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-diagram-3-fill me-2"></i>Contoh Pengerjaan Soal No. 1 (c) Panduan Simbol Flowchart
        </h5>
        <p class="small text-muted mb-3">
          Saat menggambar dengan penggaris di kertas folio, susun urutan simbol ANSI berikut dari atas ke bawah:
        </p>
        <div class="p-3 bg-light rounded border small mb-3">
          <ol class="mb-0 ps-3">
            <li class="mb-1"><strong>Oval (Terminator):</strong> <code>MULAI</code></li>
            <li class="mb-1"><strong>Persegi Panjang (Process):</strong> <code>subtotal = 0, i = 1</code></li>
            <li class="mb-1"><strong>Jajar Genjang (Input):</strong> <code>Input N</code></li>
            <li class="mb-1"><strong>Belah Ketupat (Decision — Loop):</strong> <code>i &lt;= N ?</code>
              <ul class="mb-1">
                <li><strong>Ya:</strong> <em>Jajar Genjang</em> (<code>Input harga, jumlah</code>) → <em>Persegi Panjang</em> (<code>totalItem = harga * jumlah; subtotal = subtotal + totalItem; i = i + 1</code>) → panah kembali ke atas <code>i &lt;= N ?</code></li>
                <li><strong>Tidak:</strong> lanjut ke bawah.</li>
              </ul>
            </li>
            <li class="mb-1"><strong>Belah Ketupat (Decision — Diskon 1):</strong> <code>subtotal &gt;= 500000 ?</code>
              <ul class="mb-1">
                <li><strong>Ya:</strong> <em>Persegi Panjang</em> (<code>diskon = 0.20 * subtotal</code>)</li>
                <li><strong>Tidak:</strong> masuk ke <em>Belah Ketupat</em> <code>subtotal &gt;= 250000 ?</code> → <strong>Ya:</strong> <code>diskon = 0.10 * subtotal</code> | <strong>Tidak:</strong> <code>diskon = 0</code></li>
              </ul>
            </li>
            <li class="mb-1"><strong>Persegi Panjang (Process):</strong> <code>hargaSetelahDiskon = subtotal - diskon; ppn = 0.11 * hargaSetelahDiskon; totalAkhir = hargaSetelahDiskon + ppn</code></li>
            <li class="mb-1"><strong>Jajar Genjang (Output &amp; Input):</strong> <code>Tampilkan rincian</code> → <code>Input uangBayar</code></li>
            <li class="mb-1"><strong>Belah Ketupat (Decision — Validasi Bayar):</strong> <code>uangBayar &lt; totalAkhir ?</code>
              <ul class="mb-1">
                <li><strong>Ya:</strong> <em>Persegi Panjang</em> (<code>kurang = totalAkhir - uangBayar</code>) → <em>Jajar Genjang</em> (<code>Tampilkan pesan kurang</code>) → panah kembali ke <code>Input uangBayar</code>.</li>
                <li><strong>Tidak:</strong> lanjut ke bawah.</li>
              </ul>
            </li>
            <li class="mb-1"><strong>Persegi Panjang (Process):</strong> <code>kembalian = uangBayar - totalAkhir</code></li>
            <li class="mb-1"><strong>Jajar Genjang (Output):</strong> <code>Tampilkan kembalian &amp; pesan terima kasih</code></li>
            <li><strong>Oval (Terminator):</strong> <code>SELESAI</code></li>
          </ol>
        </div>
        <div class="alert alert-success border-0 small mb-0">
          <i class="bi bi-check-circle-fill me-1"></i>
          <strong>Selamat Mengerjakan!</strong> Pastikan tulisan tangan rapi, alur logika runtut, dan semua simbol flowchart digambar dengan benar.
        </div>
      </div>
    `
  }
];
