/* ==========================================================================
   Konten Materi - Sub-Bab 1.3 Pseudocode & Struktur Alur
   Tipe: Fulltext (Pengertian, Perbedaan dengan Algoritma, Struktur & Contoh)
   Catatan: Semua contoh membandingkan Algoritma (Deskriptif) vs Pseudocode
   ========================================================================== */

const materiConfig = {
  tipe: "fulltext"
};

const daftarSlide = [
  {
    html: `
      <div class="text-center py-4">
        <div class="display-6 text-primary mb-3"><i class="bi bi-file-earmark-code-fill"></i></div>
        <p class="text-muted mx-auto mb-3" style="max-width: 580px;">
          Pada bagian ini, kita akan memahami <strong>pengertian pseudocode</strong>, <strong>perbedaannya dengan algoritma</strong>, <strong>3 struktur alur dasar</strong>, serta berbagai contoh perbandingan langsung antara <strong>Algoritma Deskriptif</strong> dan <strong>Pseudocode</strong>.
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
          <i class="bi bi-journal-text me-2"></i>Pengertian Pseudocode
        </h5>
        <p class="fs-6">
          <strong>Pseudocode</strong> berasal dari kata <em>pseudo</em> (semu / tiruan) dan <em>code</em> (kode). Artinya, <strong>pseudocode adalah cara penulisan algoritma menggunakan bahasa yang menyerupai kode pemrograman</strong> (gabungan bahasa manusia dan istilah terstruktur seperti <code>IF</code>, <code>ELSE</code>, <code>FOR</code>, <code>INPUT</code>, <code>OUTPUT</code>), tetapi <strong>tidak terikat pada aturan sintaks ketat</strong> bahasa pemrograman tertentu.
        </p>
        <div class="alert alert-info border-0 small mb-3">
          <i class="bi bi-lightbulb-fill me-1"></i>
          <strong>Intinya:</strong> Pseudocode dibuat untuk <strong>dibaca oleh manusia</strong> (bukan dijalankan langsung oleh komputer), agar logika penyelesaian masalah terlihat rapi dan terstruktur sebelum diterjemahkan ke bahasa pemrograman.
        </div>
        <div class="row g-2">
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-primary d-block mb-1"><i class="bi bi-lightning-fill me-1"></i>Bebas Sintaks Rumit</strong>
              <span class="small text-muted">Tidak wajib memakai titik koma (<code>;</code>) atau aturan penulisan kaku seperti bahasa pemrograman.</span>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-success d-block mb-1"><i class="bi bi-translate me-1"></i>Universal</strong>
              <span class="small text-muted">Satu pseudocode bisa dipahami siapa saja dan diterjemahkan ke bahasa pemrograman mana pun.</span>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-warning d-block mb-1"><i class="bi bi-layout-text-sidebar-reverse me-1"></i>Terstruktur</strong>
              <span class="small text-muted">Biasanya terdiri dari 3 bagian: <strong>Judul</strong>, <strong>Deklarasi</strong>, dan <strong>Isi Algoritma</strong>.</span>
            </div>
          </div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3">
          <i class="bi bi-arrow-left-right me-2"></i>Perbedaan Algoritma vs Pseudocode
        </h5>
        <p class="small text-muted mb-3">
          Keduanya sangat erat kaitannya: <strong>algoritma adalah konsep/idenya</strong>, sedangkan <strong>pseudocode adalah salah satu cara menuliskannya</strong>.
        </p>
        <div class="table-responsive">
          <table class="table table-bordered align-middle small mb-3">
            <thead class="table-light">
              <tr>
                <th style="width: 24%;">Aspek</th>
                <th style="width: 38%;" class="text-primary">Algoritma (Deskriptif)</th>
                <th style="width: 38%;" class="text-success">Pseudocode</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Pengertian</strong></td>
                <td>Konsep atau urutan langkah-langkah logis untuk menyelesaikan suatu masalah.</td>
                <td>Notasi/bentuk penulisan algoritma yang menyerupai kode pemrograman.</td>
              </tr>
              <tr>
                <td><strong>Bentuk Penyajian</strong></td>
                <td>Ditulis dengan kalimat biasa yang mengalir seperti instruksi sehari-hari.</td>
                <td>Ditulis dalam baris-baris terstruktur mirip kode (<code>IF</code>, <code>WHILE</code>, <code>INPUT</code>).</td>
              </tr>
              <tr>
                <td><strong>Bahasa yang Dipakai</strong></td>
                <td>Bebas, menggunakan bahasa sehari-hari yang mudah dipahami.</td>
                <td>Semi-formal, memadukan bahasa manusia dan kata kunci pemrograman.</td>
              </tr>
              <tr>
                <td><strong>Kelebihan</strong></td>
                <td>Sangat mudah dipahami orang awam sekalipun.</td>
                <td>Lebih ringkas, tidak ambigu, dan siap diterjemahkan menjadi program.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="alert alert-light border small mb-0">
          <strong>Analogi Singkat:</strong> Algoritma itu seperti <em>langkah memasak di dalam buku resep</em>, sedangkan Pseudocode adalah <em>ringkasan instruksi teknis</em> yang sudah dirapikan per baris.
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3">
          <i class="bi bi-diagram-3-fill me-2"></i>3 Struktur Alur Dasar Algoritma
        </h5>
        <p class="small text-muted mb-3">
          Seluruh algoritma dibangun dari kombinasi 3 struktur alur kontrol berikut:
        </p>
        <div class="row g-3">
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <span class="badge bg-primary mb-2">1. Berurutan (Sequence)</span>
              <p class="small text-muted mb-2">Instruksi dikerjakan <strong>satu per satu dari atas ke bawah</strong> tanpa loncatan.</p>
              <pre class="bg-dark text-light rounded p-2 small mb-0"><code>MULAI
  INPUT a, b
  hasil ← a + b
  OUTPUT hasil
SELESAI</code></pre>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <span class="badge bg-warning text-dark mb-2">2. Percabangan (Selection)</span>
              <p class="small text-muted mb-2">Memilih langkah tertentu berdasarkan <strong>syarat/kondisi</strong> (Benar/Salah).</p>
              <pre class="bg-dark text-light rounded p-2 small mb-0"><code>IF nilai >= 60 THEN
  OUTPUT "Lulus"
ELSE
  OUTPUT "Mengulang"
END IF</code></pre>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <span class="badge bg-success mb-2">3. Perulangan (Looping)</span>
              <p class="small text-muted mb-2">Menjalankan blok instruksi secara <strong>berulang</strong> selama kondisi terpenuhi.</p>
              <pre class="bg-dark text-light rounded p-2 small mb-0"><code>FOR i ← 1 TO 5 DO
  OUTPUT i
END FOR</code></pre>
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
          <i class="bi bi-1-square-fill me-2"></i>Contoh 1 (Berurutan): Menghitung Luas Persegi Panjang
        </h5>
        <p class="small text-muted mb-3">
          Perbandingan penulisan langkah berurutan antara <strong>Algoritma Deskriptif</strong> dan <strong>Pseudocode</strong>.
        </p>
        <div class="row g-3">
          <div class="col-md-6">
            <div class="border rounded overflow-hidden h-100">
              <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
                <i class="bi bi-card-text text-primary me-1"></i> Algoritma (Deskriptif)
              </div>
              <div class="p-3 small">
                <ol class="mb-0 ps-3">
                  <li class="mb-1">Mulai.</li>
                  <li class="mb-1">Siapkan variabel panjang, lebar, dan luas.</li>
                  <li class="mb-1">Masukkan nilai panjang.</li>
                  <li class="mb-1">Masukkan nilai lebar.</li>
                  <li class="mb-1">Hitung luas dengan rumus: panjang dikali lebar.</li>
                  <li class="mb-1">Tampilkan hasil luas.</li>
                  <li>Selesai.</li>
                </ol>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="border rounded overflow-hidden h-100">
              <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
                <i class="bi bi-file-code text-success me-1"></i> Pseudocode
              </div>
              <pre class="bg-dark text-light p-3 small mb-0 h-100"><code>PROGRAM LuasPersegiPanjang

DEKLARASI:
  panjang, lebar, luas : bilangan

ALGORITMA:
  MULAI
    INPUT panjang
    INPUT lebar
    luas ← panjang * lebar
    OUTPUT "Luas = ", luas
  SELESAI</code></pre>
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
          <i class="bi bi-2-square-fill me-2"></i>Contoh 2 (Percabangan): Menentukan Ganjil atau Genap
        </h5>
        <p class="small text-muted mb-3">
          Menggunakan logika sisa bagi (<code>MOD</code>) untuk memilih satu dari dua kemungkinan keluaran.
        </p>
        <div class="row g-3">
          <div class="col-md-6">
            <div class="border rounded overflow-hidden h-100">
              <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
                <i class="bi bi-card-text text-primary me-1"></i> Algoritma (Deskriptif)
              </div>
              <div class="p-3 small">
                <ol class="mb-0 ps-3">
                  <li class="mb-1">Mulai.</li>
                  <li class="mb-1">Masukkan sebuah bilangan bulat (misal: angka).</li>
                  <li class="mb-1">Bagi angka tersebut dengan 2, lalu cek sisa baginya.</li>
                  <li class="mb-1">Jika sisa bagi sama dengan 0, tampilkan pesan "Bilangan Genap".</li>
                  <li class="mb-1">Selain itu, tampilkan pesan "Bilangan Ganjil".</li>
                  <li>Selesai.</li>
                </ol>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="border rounded overflow-hidden h-100">
              <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
                <i class="bi bi-file-code text-success me-1"></i> Pseudocode
              </div>
              <pre class="bg-dark text-light p-3 small mb-0 h-100"><code>PROGRAM CekGanjilGenap

DEKLARASI:
  angka : bilangan bulat

ALGORITMA:
  MULAI
    INPUT angka
    IF (angka MOD 2 = 0) THEN
      OUTPUT "Bilangan Genap"
    ELSE
      OUTPUT "Bilangan Ganjil"
    END IF
  SELESAI</code></pre>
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
          <i class="bi bi-3-square-fill me-2"></i>Contoh 3 (Percabangan Majemuk): Konversi Nilai ke Grade
        </h5>
        <p class="small text-muted mb-3">
          Jika pilihannya lebih dari dua kondisi, kita gunakan percabangan bertingkat (<code>ELSE IF</code>).
        </p>
        <div class="row g-3">
          <div class="col-md-6">
            <div class="border rounded overflow-hidden h-100">
              <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
                <i class="bi bi-card-text text-primary me-1"></i> Algoritma (Deskriptif)
              </div>
              <div class="p-3 small">
                <ol class="mb-0 ps-3">
                  <li class="mb-1">Mulai.</li>
                  <li class="mb-1">Masukkan nilai ujian mahasiswa.</li>
                  <li class="mb-1">Jika nilai ≥ 85, tampilkan "Grade A".</li>
                  <li class="mb-1">Jika tidak, dan nilai ≥ 70, tampilkan "Grade B".</li>
                  <li class="mb-1">Jika tidak, dan nilai ≥ 55, tampilkan "Grade C".</li>
                  <li class="mb-1">Selain semua kondisi di atas, tampilkan "Grade D".</li>
                  <li>Selesai.</li>
                </ol>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="border rounded overflow-hidden h-100">
              <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
                <i class="bi bi-file-code text-success me-1"></i> Pseudocode
              </div>
              <pre class="bg-dark text-light p-3 small mb-0 h-100"><code>PROGRAM GradeNilai

DEKLARASI:
  nilai : bilangan bulat

ALGORITMA:
  MULAI
    INPUT nilai
    IF (nilai >= 85) THEN
      OUTPUT "Grade A"
    ELSE IF (nilai >= 70) THEN
      OUTPUT "Grade B"
    ELSE IF (nilai >= 55) THEN
      OUTPUT "Grade C"
    ELSE
      OUTPUT "Grade D"
    END IF
  SELESAI</code></pre>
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
          <i class="bi bi-4-square-fill me-2"></i>Contoh 4 (Perulangan): Menghitung Rata-Rata N Nilai
        </h5>
        <p class="small text-muted mb-3">
          Menggunakan perulangan (<code>FOR</code>) untuk menjumlahkan sejumlah nilai sebelum menghitung rata-ratanya.
        </p>
        <div class="row g-3 mb-3">
          <div class="col-md-6">
            <div class="border rounded overflow-hidden h-100">
              <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
                <i class="bi bi-card-text text-primary me-1"></i> Algoritma (Deskriptif)
              </div>
              <div class="p-3 small">
                <ol class="mb-0 ps-3">
                  <li class="mb-1">Mulai.</li>
                  <li class="mb-1">Masukkan jumlah data (<em>n</em>).</li>
                  <li class="mb-1">Atur nilai awal <em>total</em> menjadi 0.</li>
                  <li class="mb-1">Ulangi langkah berikut sebanyak <em>n</em> kali:
                    <ul class="mt-1 mb-0">
                      <li>Masukkan sebuah nilai.</li>
                      <li>Tambahkan nilai tersebut ke dalam <em>total</em>.</li>
                    </ul>
                  </li>
                  <li class="mb-1">Hitung rata-rata = <em>total</em> dibagi <em>n</em>.</li>
                  <li class="mb-1">Tampilkan hasil rata-rata.</li>
                  <li>Selesai.</li>
                </ol>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="border rounded overflow-hidden h-100">
              <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
                <i class="bi bi-file-code text-success me-1"></i> Pseudocode
              </div>
              <pre class="bg-dark text-light p-3 small mb-0 h-100"><code>PROGRAM HitungRataRata

DEKLARASI:
  n, i : bilangan bulat
  nilai, total, rata : bilangan desimal

ALGORITMA:
  MULAI
    INPUT n
    total ← 0
    FOR i ← 1 TO n DO
      INPUT nilai
      total ← total + nilai
    END FOR
    rata ← total / n
    OUTPUT "Rata-rata = ", rata
  SELESAI</code></pre>
            </div>
          </div>
        </div>
        <div class="alert alert-info border-0 small mb-0">
          <i class="bi bi-arrow-right-circle-fill me-1"></i>
          <strong>Berikutnya (Sub-Bab 1.4):</strong> Kita akan belajar menggambarkan alur logika di atas secara visual menggunakan <strong>Flowchart (Diagram Alir)</strong>.
        </div>
      </div>
    `
  }
];