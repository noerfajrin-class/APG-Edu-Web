/* ==========================================================================
   Konten Materi - Sub-Bab 1.2 Ciri & Fungsi Algoritma
   Tipe: Fulltext (Teori & Konsep Lengkap)
   ========================================================================== */

const materiConfig = {
  tipe: "fulltext"
};

const daftarSlide = [
  {
    html: `
      <div class="text-center py-4">
        <div class="display-6 text-primary mb-3"><i class="bi bi-check2-square"></i></div>
        <h4 class="fw-bold text-dark">1.2 Ciri & Fungsi Algoritma</h4>
        <p class="text-muted mx-auto mb-3" style="max-width: 560px;">
          Tidak semua urutan langkah bisa disebut algoritma. Pada bagian ini, kita akan mempelajari <strong>5 ciri utama</strong> menurut Donald Knuth serta <strong>fungsi penting</strong> algoritma dalam pemrograman.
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
          <i class="bi bi-list-check me-2"></i>5 Ciri Utama Algoritma (Donald Knuth)
        </h5>
        <p class="small text-muted mb-3">
          Menurut ilmuwan komputer <strong>Donald E. Knuth</strong>, sebuah algoritma yang baik dan valid wajib memenuhi 5 karakteristik berikut:
        </p>
        <div class="row g-2">
          <div class="col-md-6">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-primary d-block mb-1">1. Finiteness (Keterbatasan)</strong>
              <span class="small text-muted">Algoritma harus <strong>berhenti (berakhir)</strong> setelah mengerjakan sejumlah langkah tertentu. Tidak boleh berulang tanpa ujung (<em>infinite loop</em>).</span>
            </div>
          </div>
          <div class="col-md-6">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-primary d-block mb-1">2. Definiteness (Kepastian)</strong>
              <span class="small text-muted">Setiap langkah harus didefinisikan secara <strong>jelas, tegas, dan tidak ambigu</strong> (tidak bermakna ganda) agar bisa dijalankan oleh komputer.</span>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-success d-block mb-1">3. Input (Masukan)</strong>
              <span class="small text-muted">Memiliki <strong>nol atau lebih</strong> data masukan yang diberikan sebelum algoritma dijalankan.</span>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-warning d-block mb-1">4. Output (Keluaran)</strong>
              <span class="small text-muted">Wajib menghasilkan <strong>minimal satu keluaran</strong> (solusi) yang berhubungan dengan masukan.</span>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-info d-block mb-1">5. Effectiveness (Efektivitas)</strong>
              <span class="small text-muted">Setiap langkah harus <strong>sederhana dan dapat dikerjakan</strong> dalam waktu yang wajar.</span>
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
          <i class="bi bi-gear-wide-connected me-2"></i>Fungsi Algoritma dalam Pemrograman
        </h5>
        <div class="list-group list-group-flush border rounded overflow-hidden">
          <div class="list-group-item d-flex gap-3 py-3">
            <i class="bi bi-1-circle-fill text-primary fs-5"></i>
            <div>
              <strong class="d-block">Menyelesaikan Masalah Kompleks Secara Terstruktur</strong>
              <span class="small text-muted">Masalah besar dipecah menjadi langkah-langkah kecil (<em>step-by-step</em>) yang lebih mudah dianalisis dan dipecahkan.</span>
            </div>
          </div>
          <div class="list-group-item d-flex gap-3 py-3">
            <i class="bi bi-2-circle-fill text-primary fs-5"></i>
            <div>
              <strong class="d-block">Memudahkan Pembuatan & Pemeliharaan Program</strong>
              <span class="small text-muted">Programmer memiliki cetak biru (<em>blueprint</em>) yang jelas sebelum menulis kode Bahasa C, serta lebih mudah memperbaiki <em>bug</em>.</span>
            </div>
          </div>
          <div class="list-group-item d-flex gap-3 py-3">
            <i class="bi bi-3-circle-fill text-primary fs-5"></i>
            <div>
              <strong class="d-block">Independen dari Bahasa Pemrograman</strong>
              <span class="small text-muted">Satu algoritma yang sama dapat diterjemahkan ke berbagai bahasa (C, Python, Java, dll.) tanpa mengubah logika dasarnya.</span>
            </div>
          </div>
          <div class="list-group-item d-flex gap-3 py-3">
            <i class="bi bi-4-circle-fill text-primary fs-5"></i>
            <div>
              <strong class="d-block">Mengoptimalkan Penggunaan Memori & Waktu</strong>
              <span class="small text-muted">Algoritma yang efisien membuat program berjalan lebih cepat dan hemat sumber daya komputer.</span>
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
          <i class="bi bi-signpost-2-fill me-2"></i>Contoh: Langkah Ambigu vs Langkah Definit (Jelas)
        </h5>
        <p class="small text-muted mb-3">
          Komputer tidak bisa menebak maksud kata yang sifatnya relatif. Perhatikan perbandingan berikut:
        </p>
        <div class="table-responsive">
          <table class="table table-bordered align-middle small mb-3">
            <thead class="table-light">
              <tr>
                <th style="width: 50%;" class="text-danger"><i class="bi bi-x-circle me-1"></i> Kurang Tepat (Ambigu)</th>
                <th style="width: 50%;" class="text-success"><i class="bi bi-check-circle me-1"></i> Tepat (Definit & Terukur)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>"Tambahkan garam <em>secukupnya</em> ke dalam panci."</td>
                <td>"Tambahkan <strong>1 sendok teh (5 gram)</strong> garam ke dalam panci."</td>
              </tr>
              <tr>
                <td>"Jika nilai mahasiswa <em>bagus</em>, tampilkan Lulus."</td>
                <td>"Jika <strong>nilai &gt;= 60</strong>, tampilkan teks <code>\"Lulus\"</code>."</td>
              </tr>
              <tr>
                <td>"Ulangi perhitungan sampai hasilnya <em>lumayan tepat</em>."</td>
                <td>"Ulangi perhitungan maksimal <strong>10 kali</strong> atau hingga <strong>selisih &lt; 0.01</strong>."</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="alert alert-info border-0 small mb-0">
          <i class="bi bi-arrow-right-circle-fill me-1"></i>
          <strong>Berikutnya (Sub-Bab 1.3):</strong> Kita akan belajar cara menuliskan algoritma yang jelas dan terstruktur menggunakan <strong>Pseudocode & Struktur Alur</strong>.
        </div>
      </div>
    `
  }
];