/* ==========================================================================
   Konten Materi - Sub-Bab 1.4 Flowchart (Diagram Alir)
   Tipe: Fulltext (Pengertian, Simbol Lengkap, Detail Input/Output, Aturan & Contoh)
   ========================================================================== */

const materiConfig = {
  tipe: "fulltext"
};

const daftarSlide = [
  {
    html: `
      <div class="text-center py-4">
        <div class="display-6 text-primary mb-3"><i class="bi bi-diagram-3-fill"></i></div>
        <p class="fs-5 text-dark mx-auto mb-3" style="max-width: 600px;">
          Bagaimana cara menggambarkan urutan langkah algoritma secara <strong>visual</strong> menggunakan simbol-simbol standar agar alur logikanya langsung terlihat jelas dalam sekali lihat?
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
          <i class="bi bi-info-circle-fill me-2"></i>Pengertian & Fungsi Flowchart
        </h5>
        <p class="fs-6">
          <strong>Flowchart (Diagram Alir)</strong> adalah representasi grafis atau visual dari sebuah algoritma yang menggunakan <strong>simbol-simbol geometri standar</strong> yang dihubungkan oleh <strong>garis berpanah (flowline)</strong> untuk menunjukkan urutan eksekusi langkah-langkah penyelesaian masalah.
        </p>
        <div class="row g-2 mt-2">
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-primary d-block mb-1"><i class="bi bi-eye-fill me-1"></i>Mudah Dipahami</strong>
              <span class="small text-muted">Alur logika, percabangan, dan perulangan jauh lebih cepat dipahami secara visual dibanding paragraf panjang.</span>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-success d-block mb-1"><i class="bi bi-bug-fill me-1"></i>Deteksi Kesalahan Dini</strong>
              <span class="small text-muted">Membantu menemukan jalur logika yang terputus, buntu, atau berulang tanpa henti sebelum masuk ke kode program.</span>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-warning d-block mb-1"><i class="bi bi-file-earmark-richtext-fill me-1"></i>Dokumentasi Proyek</strong>
              <span class="small text-muted">Menjadi panduan komunikasi universal antar programmer, analis sistem, dan dosen/mahasiswa.</span>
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
          <i class="bi bi-shapes me-2"></i>Daftar Lengkap Simbol Standar Flowchart (ANSI/ISO)
        </h5>
        <p class="small text-muted mb-3">
          Setiap bentuk pada flowchart memiliki makna khusus dan tidak boleh ditukar-tukar penggunaannya:
        </p>
        <div class="table-responsive">
          <table class="table table-bordered align-middle small mb-0">
            <thead class="table-light">
              <tr>
                <th style="width: 16%;" class="text-center">Simbol</th>
                <th style="width: 24%;">Nama Simbol</th>
                <th style="width: 60%;">Fungsi & Contoh Isi Teks</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="text-center">
                  <svg width="76" height="34" viewBox="0 0 76 34"><rect x="4" y="4" width="68" height="26" rx="13" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/></svg>
                </td>
                <td><strong>Terminator</strong><br><span class="text-muted">(Oval / Kapsul)</span></td>
                <td>Menandai <strong>awal (Mulai / Start)</strong> dan <strong>akhir (Selesai / End)</strong> dari suatu flowchart. Setiap program wajib diawali dan diakhiri simbol ini.</td>
              </tr>
              <tr>
                <td class="text-center">
                  <svg width="76" height="34" viewBox="0 0 76 34"><polygon points="16,4 72,4 60,30 4,30" fill="#fef3c7" stroke="#d97706" stroke-width="2"/></svg>
                </td>
                <td><strong>Input / Output</strong><br><span class="text-muted">(Jajar Genjang)</span></td>
                <td>Menyatakan proses <strong>memasukkan data (Input / Baca)</strong> dari pengguna atau <strong>menampilkan hasil (Output / Cetak)</strong> ke layar.</td>
              </tr>
              <tr>
                <td class="text-center">
                  <svg width="76" height="34" viewBox="0 0 76 34"><rect x="4" y="4" width="68" height="26" rx="2" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/></svg>
                </td>
                <td><strong>Process</strong><br><span class="text-muted">(Persegi Panjang)</span></td>
                <td>Menyatakan <strong>pengolahan data, perhitungan rumus, atau pemberian nilai</strong> ke variabel (contoh: <code>luas = p * l</code>, <code>total = total + x</code>).</td>
              </tr>
              <tr>
                <td class="text-center">
                  <svg width="76" height="34" viewBox="0 0 76 34"><polygon points="38,2 72,17 38,32 4,17" fill="#fce7f3" stroke="#db2777" stroke-width="2"/></svg>
                </td>
                <td><strong>Decision</strong><br><span class="text-muted">(Belah Ketupat)</span></td>
                <td>Menyatakan <strong>pengambilan keputusan / syarat</strong> yang menghasilkan 2 jalur keluaran: <strong>Ya (True)</strong> dan <strong>Tidak (False)</strong> (contoh: <code>nilai &gt;= 60?</code>).</td>
              </tr>
              <tr>
                <td class="text-center">
                  <svg width="76" height="34" viewBox="0 0 76 34"><polygon points="18,4 58,4 72,17 58,30 18,30 4,17" fill="#cffafe" stroke="#0891b2" stroke-width="2"/></svg>
                </td>
                <td><strong>Preparation</strong><br><span class="text-muted">(Segi Enam)</span></td>
                <td>Menyatakan <strong>persiapan atau nilai awal (inisialisasi)</strong> variabel sebelum proses utama dimulai (contoh: <code>int i = 0; total = 0</code>).</td>
              </tr>
              <tr>
                <td class="text-center">
                  <svg width="76" height="34" viewBox="0 0 76 34">
                    <rect x="4" y="4" width="68" height="26" rx="2" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
                    <line x1="12" y1="4" x2="12" y2="30" stroke="#4f46e5" stroke-width="1.8"/>
                    <line x1="64" y1="4" x2="64" y2="30" stroke="#4f46e5" stroke-width="1.8"/>
                  </svg>
                </td>
                <td><strong>Subroutine / Predefined Process</strong></td>
                <td>Memanggil <strong>subprogram atau fungsi</strong> yang sudah dibuat terpisah (contoh: <code>HitungRataRata()</code>).</td>
              </tr>
              <tr>
                <td class="text-center">
                  <svg width="76" height="34" viewBox="0 0 76 34"><circle cx="38" cy="17" r="12" fill="#f1f5f9" stroke="#475569" stroke-width="2"/></svg>
                </td>
                <td><strong>On-Page Connector</strong><br><span class="text-muted">(Lingkaran Kecil)</span></td>
                <td>Penghubung bagian flowchart yang terpisah tetapi masih berada pada <strong>halaman yang sama</strong> (diisi huruf/angka seperti <code>A</code>, <code>1</code>).</td>
              </tr>
              <tr>
                <td class="text-center">
                  <svg width="76" height="34" viewBox="0 0 76 34">
                    <line x1="10" y1="17" x2="58" y2="17" stroke="#334155" stroke-width="2.5"/>
                    <polygon points="56,11 68,17 56,23" fill="#334155"/>
                  </svg>
                </td>
                <td><strong>Flowline</strong><br><span class="text-muted">(Garis Berpanah)</span></td>
                <td>Menunjukkan <strong>arah aliran proses</strong> dari satu simbol ke simbol berikutnya.</td>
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
        <h5 class="fw-bold text-primary mb-3">
          <i class="bi bi-box-arrow-in-right me-2"></i>Pendalaman Simbol Input / Output (Jajar Genjang)
        </h5>
        <div class="row g-3 align-items-center mb-3">
          <div class="col-md-4 text-center">
            <div class="p-3 bg-light rounded border">
              <svg width="160" height="72" viewBox="0 0 160 72" class="mb-2">
                <polygon points="32,8 152,8 128,64 8,64" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
                <text x="80" y="41" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400e">Input / Output</text>
              </svg>
              <div class="small text-muted">Digunakan untuk <strong>keduanya</strong>: mengambil masukan (Input) maupun menampilkan keluaran (Output).</div>
            </div>
          </div>
          <div class="col-md-8">
            <p class="small mb-2">
              Banyak pemula bingung kapan harus memakai simbol <strong>Jajar Genjang (Input/Output)</strong> dan kapan harus memakai <strong>Persegi Panjang (Process)</strong>. Aturan emasnya sangat sederhana:
            </p>
            <ul class="small mb-0">
              <li class="mb-1"><strong>Pakai Jajar Genjang (Input/Output)</strong> jika ada <em>interaksi dengan dunia luar</em> (menerima data dari keyboard/sensor, atau menampilkan/mencetak hasil ke layar/printer).</li>
              <li><strong>Pakai Persegi Panjang (Process)</strong> jika komputer hanya <em>bekerja di dalam memori</em> (menghitung rumus, mengubah nilai variabel, menyalin data).</li>
            </ul>
          </div>
        </div>
        <div class="table-responsive">
          <table class="table table-bordered align-middle small mb-0">
            <thead class="table-light">
              <tr>
                <th style="width: 22%;">Kategori</th>
                <th style="width: 40%;">Contoh Penggunaan Nyata</th>
                <th style="width: 38%;">Contoh Teks di Dalam Simbol</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="badge bg-warning text-dark">INPUT</span><br><span class="text-muted">1 Data Tunggal</span></td>
                <td>Meminta pengguna memasukkan umur, panjang sisi, atau sebuah angka.</td>
                <td><code>Input angka</code><br><code>Baca panjang</code></td>
              </tr>
              <tr>
                <td><span class="badge bg-warning text-dark">INPUT</span><br><span class="text-muted">Banyak Data</span></td>
                <td>Meminta beberapa variabel sekaligus dalam satu langkah masukan.</td>
                <td><code>Input nama, NIM, nilai</code><br><code>Baca alas, tinggi</code></td>
              </tr>
              <tr>
                <td><span class="badge bg-warning text-dark">INPUT</span><br><span class="text-muted">Dari Sensor / Alat</span></td>
                <td>Pada sistem industri/otomasi, data masuk dari pembacaan sensor atau tombol.</td>
                <td><code>Baca suhu sensor</code><br><code>Input status tombol</code></td>
              </tr>
              <tr>
                <td><span class="badge bg-success">OUTPUT</span><br><span class="text-muted">Hasil Perhitungan</span></td>
                <td>Menampilkan nilai variabel yang sudah selesai dihitung pada tahap proses.</td>
                <td><code>Output luas</code><br><code>Tampilkan "Rata-rata: ", rata</code></td>
              </tr>
              <tr>
                <td><span class="badge bg-success">OUTPUT</span><br><span class="text-muted">Pesan / Keputusan</span></td>
                <td>Menampilkan teks status hasil percabangan kepada pengguna.</td>
                <td><code>Output "Lulus"</code><br><code>Cetak "Bilangan Ganjil"</code></td>
              </tr>
              <tr>
                <td><span class="badge bg-success">OUTPUT</span><br><span class="text-muted">Pesan Peringatan</span></td>
                <td>Memberi informasi kesalahan jika data yang dimasukkan tidak sesuai syarat.</td>
                <td><code>Output "Input tidak valid!"</code><br><code>Tampilkan "Password Salah"</code></td>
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
        <h5 class="fw-bold text-primary mb-3">
          <i class="bi bi-check2-circle me-2"></i>Aturan & Kesalahan Umum Saat Membuat Flowchart
        </h5>
        <div class="row g-3">
          <div class="col-md-6">
            <div class="p-3 bg-light rounded border border-success h-100">
              <strong class="text-success d-block mb-2"><i class="bi bi-check-circle-fill me-1"></i>Aturan yang Benar (Wajib Diikuti)</strong>
              <ul class="small mb-0 ps-3">
                <li class="mb-2">Arah alur standar bergerak dari <strong>atas ke bawah</strong> atau dari <strong>kiri ke kanan</strong>.</li>
                <li class="mb-2">Seluruh garis harus memiliki <strong>ujung panah</strong> yang jelas arahnya.</li>
                <li class="mb-2">Setiap simbol <strong>Terminator Mulai</strong> hanya memiliki 1 panah keluar; <strong>Selesai</strong> hanya menerima panah masuk.</li>
                <li class="mb-2">Simbol <strong>Decision (Belah Ketupat)</strong> wajib memiliki label cabang yang tegas (<strong>Ya / Tidak</strong> atau <strong>True / False</strong>).</li>
                <li>Gunakan kalimat singkat, padat, dan langsung ke inti perintah.</li>
              </ul>
            </div>
          </div>
          <div class="col-md-6">
            <div class="p-3 bg-light rounded border border-danger h-100">
              <strong class="text-danger d-block mb-2"><i class="bi bi-x-circle-fill me-1"></i>Kesalahan yang Sering Terjadi</strong>
              <ul class="small mb-0 ps-3">
                <li class="mb-2">Menulis rumus perhitungan (<code>luas = p * l</code>) di dalam simbol <strong>Jajar Genjang</strong> — seharusnya di <strong>Persegi Panjang</strong>.</li>
                <li class="mb-2">Menulis perintah <code>Input x</code> atau <code>Tampilkan hasil</code> di dalam <strong>Persegi Panjang</strong> — seharusnya di <strong>Jajar Genjang</strong>.</li>
                <li class="mb-2">Lupa memberi label <strong>Ya / Tidak</strong> pada panah keluar dari simbol <strong>Decision</strong>.</li>
                <li class="mb-2">Membiarkan ada simbol yang <strong>menggantung</strong> tanpa panah lanjutan menuju <strong>Selesai</strong>.</li>
                <li>Membuat garis panah saling bersilangan ruwet tanpa memanfaatkan <strong>Konektor</strong>.</li>
              </ul>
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
          Perhatikan bagaimana langkah <strong>Input</strong> dan <strong>Output</strong> memakai <em>jajar genjang</em>, sedangkan rumus perkalian memakai <em>persegi panjang</em>:
        </p>
        <div class="row g-3 align-items-center">
          <div class="col-md-6 text-center">
            <div class="p-3 bg-light rounded border">
              <svg width="260" height="310" viewBox="0 0 260 310">
                <defs>
                  <marker id="arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/>
                  </marker>
                </defs>
                <!-- Mulai -->
                <rect x="70" y="8" width="120" height="36" rx="18" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
                <text x="130" y="31" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f766e">Mulai</text>
                <line x1="130" y1="44" x2="130" y2="68" stroke="#334155" stroke-width="2" marker-end="url(#arr1)"/>
                <!-- Input -->
                <polygon points="48,70 228,70 212,112 32,112" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="130" y="95" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">Input panjang, lebar</text>
                <line x1="130" y1="112" x2="130" y2="136" stroke="#334155" stroke-width="2" marker-end="url(#arr1)"/>
                <!-- Process -->
                <rect x="42" y="138" width="176" height="42" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                <text x="130" y="164" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">luas = panjang * lebar</text>
                <line x1="130" y1="180" x2="130" y2="204" stroke="#334155" stroke-width="2" marker-end="url(#arr1)"/>
                <!-- Output -->
                <polygon points="56,206 220,206 204,248 40,248" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="130" y="231" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">Output luas</text>
                <line x1="130" y1="248" x2="130" y2="268" stroke="#334155" stroke-width="2" marker-end="url(#arr1)"/>
                <!-- Selesai -->
                <rect x="70" y="270" width="120" height="36" rx="18" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
                <text x="130" y="293" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f766e">Selesai</text>
              </svg>
            </div>
          </div>
          <div class="col-md-6">
            <div class="border rounded p-3 bg-white small mb-3">
              <strong class="text-primary d-block mb-2">Alur Penjelasan:</strong>
              <ol class="ps-3 mb-0">
                <li class="mb-2"><strong>Mulai (Terminator):</strong> Titik awal berjalannya algoritma.</li>
                <li class="mb-2"><strong>Input panjang, lebar (Jajar Genjang):</strong> Menerima dua data angka dari pengguna.</li>
                <li class="mb-2"><strong>luas = panjang * lebar (Persegi Panjang):</strong> Proses hitung di dalam memori komputer.</li>
                <li class="mb-2"><strong>Output luas (Jajar Genjang):</strong> Menampilkan hasil perkalian ke layar.</li>
                <li><strong>Selesai (Terminator):</strong> Program berakhir dengan tuntas.</li>
              </ol>
            </div>
            <div class="alert alert-info border-0 small mb-0">
              <i class="bi bi-lightbulb-fill me-1"></i>
              Struktur ini disebut <strong>Berurutan (Sequence)</strong> karena setiap langkah mengalir lurus dari atas ke bawah.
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
          Ketika ada pengecekan syarat, simbol <strong>Decision (Belah Ketupat)</strong> memecah alur menjadi jalur <strong>Ya</strong> dan <strong>Tidak</strong> sebelum menyatu kembali ke <strong>Selesai</strong>:
        </p>
        <div class="row g-3 align-items-center">
          <div class="col-md-7 text-center">
            <div class="p-3 bg-light rounded border">
              <svg width="360" height="330" viewBox="0 0 360 330">
                <defs>
                  <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/>
                  </marker>
                </defs>
                <!-- Mulai -->
                <rect x="125" y="6" width="110" height="34" rx="17" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
                <text x="180" y="28" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f766e">Mulai</text>
                <line x1="180" y1="40" x2="180" y2="62" stroke="#334155" stroke-width="2" marker-end="url(#arr2)"/>
                <!-- Input -->
                <polygon points="118,64 256,64 242,102 104,102" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="180" y="87" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">Input angka</text>
                <line x1="180" y1="102" x2="180" y2="124" stroke="#334155" stroke-width="2" marker-end="url(#arr2)"/>
                <!-- Decision -->
                <polygon points="180,126 266,162 180,198 94,162" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                <text x="180" y="160" text-anchor="middle" font-size="11" font-weight="bold" fill="#9d174d">angka mod 2</text>
                <text x="180" y="174" text-anchor="middle" font-size="11" font-weight="bold" fill="#9d174d">== 0 ?</text>
                <!-- Cabang Ya (Kiri) -->
                <polyline points="94,162 66,162 66,216" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#arr2)"/>
                <text x="72" y="154" font-size="11" font-weight="bold" fill="#059669">Ya</text>
                <polygon points="18,218 128,218 114,256 4,256" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="66" y="241" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Output "Genap"</text>
                <!-- Cabang Tidak (Kanan) -->
                <polyline points="266,162 294,162 294,216" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#arr2)"/>
                <text x="268" y="154" font-size="11" font-weight="bold" fill="#dc2626">Tidak</text>
                <polygon points="246,218 356,218 342,256 232,256" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="294" y="241" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Output "Ganjil"</text>
                <!-- Gabung ke Selesai -->
                <polyline points="66,256 66,303 122,303" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#arr2)"/>
                <polyline points="294,256 294,303 238,303" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#arr2)"/>
                <!-- Selesai -->
                <rect x="125" y="286" width="110" height="34" rx="17" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
                <text x="180" y="308" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f766e">Selesai</text>
              </svg>
            </div>
          </div>
          <div class="col-md-5">
            <div class="border rounded p-3 bg-white small mb-3">
              <strong class="text-primary d-block mb-2">Cara Membaca Alur:</strong>
              <ul class="ps-3 mb-0">
                <li class="mb-2">Program menerima satu angka dari pengguna (<strong>Input</strong>).</li>
                <li class="mb-2">Di dalam <strong>Decision</strong>, dicek apakah sisa bagi 2 sama dengan 0.</li>
                <li class="mb-2">Jika <strong>Ya</strong> (misal angka = 8), ikuti panah kiri → cetak <em>"Genap"</em>.</li>
                <li class="mb-2">Jika <strong>Tidak</strong> (misal angka = 7), ikuti panah kanan → cetak <em>"Ganjil"</em>.</li>
                <li>Keduanya bertemu kembali di <strong>Selesai</strong>.</li>
              </ul>
            </div>
            <div class="alert alert-success border-0 small mb-0">
              <i class="bi bi-compass-fill me-1"></i>
              <strong>Tips Praktik:</strong> Coba buat ulang flowchart ini di menu <strong>Live Flow Chart</strong> lalu unduh hasilnya dalam bentuk PDF!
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
          <i class="bi bi-3-square-fill me-2"></i>Contoh 3 (Perulangan): Mencetak Angka 1 sampai 5
        </h5>
        <p class="small text-muted mb-3">
          Pada perulangan, panah dari proses penambahan akan <strong>berbalik naik kembali</strong> menuju simbol <strong>Decision</strong> selama syarat masih bernilai <strong>Ya</strong>:
        </p>
        <div class="row g-3 align-items-center mb-3">
          <div class="col-md-6 text-center">
            <div class="p-3 bg-light rounded border">
              <svg width="310" height="335" viewBox="0 0 310 335">
                <defs>
                  <marker id="arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/>
                  </marker>
                </defs>
                <!-- Mulai -->
                <rect x="85" y="6" width="110" height="32" rx="16" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
                <text x="140" y="27" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f766e">Mulai</text>
                <line x1="140" y1="38" x2="140" y2="58" stroke="#334155" stroke-width="2" marker-end="url(#arr3)"/>
                <!-- Preparation i = 1 -->
                <polygon points="95,60 185,60 202,78 185,96 95,96 78,78" fill="#cffafe" stroke="#0891b2" stroke-width="2"/>
                <text x="140" y="82" text-anchor="middle" font-size="12" font-weight="bold" fill="#155e75">i = 1</text>
                <line x1="140" y1="96" x2="140" y2="116" stroke="#334155" stroke-width="2" marker-end="url(#arr3)"/>
                <!-- Decision i <= 5 -->
                <polygon points="140,118 206,150 140,182 74,150" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                <text x="140" y="154" text-anchor="middle" font-size="12" font-weight="bold" fill="#9d174d">i &lt;= 5 ?</text>
                <!-- Ya ke bawah -->
                <line x1="140" y1="182" x2="140" y2="206" stroke="#334155" stroke-width="2" marker-end="url(#arr3)"/>
                <text x="148" y="198" font-size="11" font-weight="bold" fill="#059669">Ya</text>
                <!-- Output i -->
                <polygon points="92,208 202,208 188,242 78,242" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="140" y="229" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">Output i</text>
                <line x1="140" y1="242" x2="140" y2="264" stroke="#334155" stroke-width="2" marker-end="url(#arr3)"/>
                <!-- Process i = i + 1 -->
                <rect x="85" y="266" width="110" height="34" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                <text x="140" y="287" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">i = i + 1</text>
                <!-- Panah Loop Kembali Naik -->
                <polyline points="85,283 34,283 34,150 72,150" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#arr3)"/>
                <!-- Cabang Tidak (Kanan) ke Selesai -->
                <polyline points="206,150 258,150 258,284" fill="none" stroke="#334155" stroke-width="2" marker-end="url(#arr3)"/>
                <text x="215" y="142" font-size="11" font-weight="bold" fill="#dc2626">Tidak</text>
                <!-- Selesai -->
                <rect x="212" y="286" width="90" height="34" rx="17" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
                <text x="257" y="307" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f766e">Selesai</text>
              </svg>
            </div>
          </div>
          <div class="col-md-6">
            <div class="border rounded p-3 bg-white small mb-3">
              <strong class="text-primary d-block mb-2">Urutan Eksekusi (Tracing):</strong>
              <ol class="ps-3 mb-0">
                <li class="mb-1"><strong>Preparation (<code>i = 1</code>):</strong> Menyiapkan nilai awal pencacah.</li>
                <li class="mb-1"><strong>Cek kondisi <code>i &lt;= 5?</code></strong>: Selama bernilai <strong>Ya</strong>, cetak <code>i</code> lalu tambah <code>i = i + 1</code>.</li>
                <li class="mb-1">Panah kiri membawa alur kembali ke atas untuk mengecek ulang kondisi.</li>
                <li>Saat <code>i</code> menjadi <strong>6</strong>, kondisi <code>6 &lt;= 5?</code> bernilai <strong>Tidak</strong> → alur keluar menuju <strong>Selesai</strong>.</li>
              </ol>
            </div>
            <div class="alert alert-info border-0 small mb-0">
              <i class="bi bi-arrow-right-circle-fill me-1"></i>
              <strong>Berikutnya (Sub-Bab 1.5):</strong> Kita akan mulai menerjemahkan logika algoritma, pseudocode, dan flowchart menjadi <strong>Struktur Dasar Program C</strong>.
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
          <i class="bi bi-4-square-fill me-2"></i>Contoh 4 (Kompleks): Menarik Uang di ATM
        </h5>
        <p class="small text-muted mb-2">
          Melibatkan <strong>banyak variabel</strong> (<code>pin</code>, <code>pinBenar</code>, <code>percobaan</code>, <code>saldo</code>, <code>jumlahTarik</code>, <code>sisaSaldo</code>), validasi perulangan PIN (maksimal 3 kali), dan pengecekan saldo.
        </p>
        <div class="row g-3 align-items-start">
          <div class="col-md-7 text-center">
            <div class="p-2 bg-light rounded border overflow-auto">
              <svg width="490" height="535" viewBox="0 0 490 535">
                <defs>
                  <marker id="arrAtm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/>
                  </marker>
                  <marker id="arrAtmGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#059669"/>
                  </marker>
                </defs>

                <!-- Mulai -->
                <rect x="130" y="6" width="110" height="30" rx="15" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
                <text x="185" y="25" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f766e">Mulai</text>
                <line x1="185" y1="36" x2="185" y2="54" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>

                <!-- Preparation -->
                <polygon points="88,56 282,56 296,78 282,100 88,100 74,78" fill="#cffafe" stroke="#0891b2" stroke-width="2"/>
                <text x="185" y="75" text-anchor="middle" font-size="10" font-weight="bold" fill="#155e75">percobaan = 0, pinBenar = 1234</text>
                <text x="185" y="90" text-anchor="middle" font-size="10" font-weight="bold" fill="#155e75">saldo = 500000</text>
                <line x1="185" y1="100" x2="185" y2="118" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>

                <!-- Input PIN -->
                <polygon points="118,120 264,120 250,152 104,152" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="185" y="140" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Input pin</text>
                <line x1="185" y1="152" x2="185" y2="170" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>

                <!-- Decision Cek PIN -->
                <polygon points="185,172 262,202 185,232 108,202" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                <text x="185" y="206" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#9d174d">pin == pinBenar ?</text>

                <!-- Tidak -> percobaan++ -->
                <polyline points="262,202 315,202" fill="none" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>
                <text x="275" y="195" font-size="10" font-weight="bold" fill="#dc2626">Tidak</text>
                <rect x="317" y="184" width="102" height="36" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                <text x="368" y="200" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e40af">percobaan =</text>
                <text x="368" y="213" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e40af">percobaan + 1</text>
                <line x1="368" y1="220" x2="368" y2="246" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>

                <!-- Decision percobaan < 3 -->
                <polygon points="368,248 426,276 368,304 310,276" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                <text x="368" y="279" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#9d174d">percobaan &lt; 3?</text>

                <!-- Ya -> Loop lewat SISI KANAN LUAR (x=462) agar tidak menabrak kotak -->
                <polyline points="426,276 462,276 462,136 260,136" fill="none" stroke="#059669" stroke-width="1.8" marker-end="url(#arrAtmGreen)"/>
                <text x="434" y="268" font-size="9.5" font-weight="bold" fill="#059669">Ya</text>

                <!-- Tidak -> Kartu Terblokir -->
                <line x1="368" y1="304" x2="368" y2="338" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>
                <text x="374" y="324" font-size="9.5" font-weight="bold" fill="#dc2626">Tidak</text>
                <polygon points="318,340 424,340 412,374 306,374" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="365" y="355" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">Output "Kartu</text>
                <text x="365" y="367" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">Diblokir!"</text>
                <polyline points="365,374 365,505 242,505" fill="none" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>

                <!-- PIN Ya -> Input jumlahTarik -->
                <line x1="185" y1="232" x2="185" y2="254" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>
                <text x="192" y="246" font-size="10" font-weight="bold" fill="#059669">Ya</text>
                <polygon points="108,256 274,256 260,288 94,288" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="185" y="276" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#92400e">Input jumlahTarik</text>
                <line x1="185" y1="288" x2="185" y2="306" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>

                <!-- Decision Cek Saldo -->
                <polygon points="185,308 268,338 185,368 102,338" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                <text x="185" y="335" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#9d174d">jumlahTarik</text>
                <text x="185" y="348" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#9d174d">&lt;= saldo ?</text>

                <!-- Tidak -> Saldo Tidak Cukup -->
                <polyline points="102,338 56,338 56,386" fill="none" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>
                <text x="64" y="331" font-size="9.5" font-weight="bold" fill="#dc2626">Tidak</text>
                <polygon points="14,388 106,388 96,422 4,422" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="55" y="403" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">Output "Saldo</text>
                <text x="55" y="415" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">Tidak Cukup"</text>
                <polyline points="55,422 55,505 128,505" fill="none" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>

                <!-- Ya -> Hitung sisaSaldo -->
                <line x1="185" y1="368" x2="185" y2="386" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>
                <text x="192" y="381" font-size="10" font-weight="bold" fill="#059669">Ya</text>
                <rect x="114" y="388" width="142" height="36" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                <text x="185" y="404" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e40af">sisaSaldo = saldo -</text>
                <text x="185" y="417" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e40af">jumlahTarik</text>
                <line x1="185" y1="424" x2="185" y2="440" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>

                <!-- Output Uang & Struk -->
                <polygon points="108,442 272,442 258,474 94,474" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="185" y="456" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">Output Uang, Struk</text>
                <text x="185" y="468" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">&amp; sisaSaldo</text>
                <line x1="185" y1="474" x2="185" y2="488" stroke="#334155" stroke-width="1.8" marker-end="url(#arrAtm)"/>

                <!-- Selesai -->
                <rect x="130" y="490" width="110" height="30" rx="15" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
                <text x="185" y="509" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f766e">Selesai</text>
              </svg>
            </div>
          </div>
          <div class="col-md-5">
            <div class="border rounded p-3 bg-white small mb-3">
              <strong class="text-primary d-block mb-2">Variabel yang Digunakan:</strong>
              <ul class="ps-3 mb-0">
                <li class="mb-1"><code>percobaan</code>: menghitung berapa kali salah PIN (batas 3x).</li>
                <li class="mb-1"><code>pinBenar</code>: PIN asli di sistem (contoh: <code>1234</code>).</li>
                <li class="mb-1"><code>pin</code>: PIN yang diketik pengguna.</li>
                <li class="mb-1"><code>saldo</code>: total uang di rekening (<code>500000</code>).</li>
                <li class="mb-1"><code>jumlahTarik</code>: nominal yang ingin diambil.</li>
                <li><code>sisaSaldo</code>: hasil pengurangan saldo setelah penarikan.</li>
              </ul>
            </div>
            <div class="alert alert-info border-0 small mb-0">
              <i class="bi bi-lightbulb-fill me-1"></i>
              <strong>Poin Penting untuk Dijelaskan:</strong> Pada flowchart ini ada <strong>3 konsep sekaligus</strong>: <em>Preparation</em> (nilai awal), <em>Looping</em> (ulangi input PIN jika salah &lt; 3x), dan <em>Nested Decision</em> (cek saldo setelah PIN benar).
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
          <i class="bi bi-5-square-fill me-2"></i>Contoh 5 (Kompleks): Membuat Kopi pada Mesin Kopi
        </h5>
        <p class="small text-muted mb-2">
          Melibatkan <strong>banyak variabel</strong> (<code>jenisKopi</code>, <code>harga</code>, <code>uangMasuk</code>, <code>kembalian</code>, <code>levelGula</code>, <code>stokAir</code>, <code>suhuAir</code>), pengecekan pembayaran, dan pemanasan air otomatis.
        </p>
        <div class="row g-3 align-items-start">
          <div class="col-md-7 text-center">
            <div class="p-2 bg-light rounded border overflow-auto">
              <svg width="430" height="560" viewBox="0 0 430 560">
                <defs>
                  <marker id="arrKopi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/>
                  </marker>
                </defs>
                <!-- Mulai -->
                <rect x="130" y="6" width="110" height="30" rx="15" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
                <text x="185" y="25" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f766e">Mulai</text>
                <line x1="185" y1="36" x2="185" y2="52" stroke="#334155" stroke-width="1.8" marker-end="url(#arrKopi)"/>

                <!-- Preparation -->
                <polygon points="82,54 288,54 302,76 288,98 82,98 68,76" fill="#cffafe" stroke="#0891b2" stroke-width="2"/>
                <text x="185" y="73" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#155e75">stokAir = 1000ml, suhuAir = 25°C</text>
                <text x="185" y="88" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#155e75">harga = 15000</text>
                <line x1="185" y1="98" x2="185" y2="114" stroke="#334155" stroke-width="1.8" marker-end="url(#arrKopi)"/>

                <!-- Input Pilihan & Gula -->
                <polygon points="94,116 286,116 272,148 80,148" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="185" y="136" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">Input jenisKopi, levelGula</text>
                <line x1="185" y1="148" x2="185" y2="164" stroke="#334155" stroke-width="1.8" marker-end="url(#arrKopi)"/>

                <!-- Input uangMasuk -->
                <polygon points="104,166 276,166 262,198 90,198" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="185" y="186" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#92400e">Input uangMasuk</text>
                <line x1="185" y1="198" x2="185" y2="214" stroke="#334155" stroke-width="1.8" marker-end="url(#arrKopi)"/>

                <!-- Decision Cek Uang -->
                <polygon points="185,216 268,246 185,276 102,246" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                <text x="185" y="250" text-anchor="middle" font-size="10" font-weight="bold" fill="#9d174d">uangMasuk &gt;= harga?</text>

                <!-- Tidak -> Uang Kurang -->
                <polyline points="268,246 318,246" fill="none" stroke="#334155" stroke-width="1.8" marker-end="url(#arrKopi)"/>
                <text x="278" y="239" font-size="9.5" font-weight="bold" fill="#dc2626">Tidak</text>
                <polygon points="326,228 424,228 414,264 316,264" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="370" y="244" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">Output "Uang</text>
                <text x="370" y="256" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">Kurang!" + Kembali</text>
                <polyline points="370,264 370,536 242,536" fill="none" stroke="#334155" stroke-width="1.8" marker-end="url(#arrKopi)"/>

                <!-- Ya -> Hitung Kembalian -->
                <line x1="185" y1="276" x2="185" y2="294" stroke="#334155" stroke-width="1.8" marker-end="url(#arrKopi)"/>
                <text x="192" y="289" font-size="9.5" font-weight="bold" fill="#059669">Ya</text>
                <rect x="98" y="296" width="174" height="32" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                <text x="185" y="316" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e40af">kembalian = uangMasuk - harga</text>
                <line x1="185" y1="328" x2="185" y2="344" stroke="#334155" stroke-width="1.8" marker-end="url(#arrKopi)"/>

                <!-- Decision Cek Suhu Air (Looping Panaskan) -->
                <polygon points="185,346 266,376 185,406 104,376" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                <text x="185" y="380" text-anchor="middle" font-size="10" font-weight="bold" fill="#9d174d">suhuAir &lt; 90°C ?</text>

                <!-- Ya -> Panaskan Air (Loop) -->
                <polyline points="104,376 58,376" fill="none" stroke="#334155" stroke-width="1.8" marker-end="url(#arrKopi)"/>
                <text x="78" y="369" font-size="9.5" font-weight="bold" fill="#059669">Ya</text>
                <rect x="8" y="358" width="90" height="36" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                <text x="53" y="373" text-anchor="middle" font-size="8.8" font-weight="bold" fill="#1e40af">Panaskan air</text>
                <text x="53" y="385" text-anchor="middle" font-size="8.8" font-weight="bold" fill="#1e40af">suhuAir += 10</text>
                <polyline points="53,358 53,338 148,338 148,346" fill="none" stroke="#334155" stroke-width="1.6" marker-end="url(#arrKopi)"/>

                <!-- Tidak (Sudah Panas) -> Seduh Kopi -->
                <line x1="185" y1="406" x2="185" y2="424" stroke="#334155" stroke-width="1.8" marker-end="url(#arrKopi)"/>
                <text x="192" y="419" font-size="9.5" font-weight="bold" fill="#dc2626">Tidak</text>
                <rect x="92" y="426" width="186" height="36" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                <text x="185" y="441" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e40af">Seduh jenisKopi + levelGula</text>
                <text x="185" y="454" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e40af">stokAir = stokAir - 200ml</text>
                <line x1="185" y1="462" x2="185" y2="478" stroke="#334155" stroke-width="1.8" marker-end="url(#arrKopi)"/>

                <!-- Output Kopi & Kembalian -->
                <polygon points="94,480 286,480 272,510 80,510" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="185" y="493" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">Output Gelas Kopi</text>
                <text x="185" y="505" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">&amp; kembalian</text>
                <line x1="185" y1="510" x2="185" y2="522" stroke="#334155" stroke-width="1.8" marker-end="url(#arrKopi)"/>

                <!-- Selesai -->
                <rect x="130" y="524" width="110" height="28" rx="14" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
                <text x="185" y="542" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f766e">Selesai</text>
              </svg>
            </div>
          </div>
          <div class="col-md-5">
            <div class="border rounded p-3 bg-white small mb-3">
              <strong class="text-primary d-block mb-2">Variabel yang Digunakan:</strong>
              <ul class="ps-3 mb-0">
                <li class="mb-1"><code>stokAir</code>: sisa air di tangki mesin (awal <code>1000ml</code>).</li>
                <li class="mb-1"><code>suhuAir</code>: suhu air saat ini (awal <code>25°C</code>, target <code>90°C</code>).</li>
                <li class="mb-1"><code>harga</code>: harga kopi (<code>15000</code>).</li>
                <li class="mb-1"><code>jenisKopi</code> &amp; <code>levelGula</code>: pilihan dari pengguna.</li>
                <li class="mb-1"><code>uangMasuk</code>: uang yang dibayarkan.</li>
                <li><code>kembalian</code>: selisih <code>uangMasuk - harga</code>.</li>
              </ul>
            </div>
            <div class="alert alert-success border-0 small mb-0">
              <i class="bi bi-compass-fill me-1"></i>
              <strong>Cocok untuk Diskusi Kelas:</strong> Ajak mahasiswa memikirkan pengembangan lanjutannya, misalnya: <em>"Bagaimana jika kita tambahkan pengecekan apakah <code>stokAir &gt;= 200ml</code> sebelum mesin mulai menyeduh?"</em>
            </div>
          </div>
        </div>
      </div>
    `
  }
];