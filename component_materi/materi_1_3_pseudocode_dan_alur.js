/* ==========================================================================
   Konten Materi - Sub-Bab 1.3 Pseudocode & Struktur Alur
   Tipe: Fulltext (Teori, Notasi & Contoh Pseudocode)
   ========================================================================== */

const materiConfig = {
  tipe: "fulltext"
};

const daftarSlide = [
  {
    html: `
      <div class="text-center py-4">
        <div class="display-6 text-primary mb-3"><i class="bi bi-file-earmark-code-fill"></i></div>
        <h4 class="fw-bold text-dark">1.3 Pseudocode & Struktur Alur</h4>
        <p class="text-muted mx-auto mb-3" style="max-width: 560px;">
          Sebelum menulis kode Bahasa C yang sesungguhnya, programmer biasanya menuangkan logika algoritma ke dalam bentuk <strong>pseudocode</strong> (kode semu) agar lebih mudah dibaca dan diuji.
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
          <i class="bi bi-journal-text me-2"></i>Apa Itu Pseudocode?
        </h5>
        <p class="fs-6">
          <strong>Pseudocode</strong> berasal dari kata <em>pseudo</em> (semu/tiruan) dan <em>code</em> (kode). Artinya, cara menuliskan algoritma menggunakan <strong>gabungan bahasa manusia sehari-hari dan struktur sintaks pemrograman</strong> tanpa terikat aturan ketat bahasa tertentu.
        </p>
        <div class="row g-2 mt-2">
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-primary d-block mb-1"><i class="bi bi-lightning-fill me-1"></i>Mudah Dibaca</strong>
              <span class="small text-muted">Tidak pusing dengan titik koma (<code>;</code>) atau tipe data rumit saat merancang logika.</span>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-success d-block mb-1"><i class="bi bi-translate me-1"></i>Universal</strong>
              <span class="small text-muted">Satu pseudocode bisa langsung diterjemahkan ke Bahasa C, Python, Java, atau lainnya.</span>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <strong class="text-warning d-block mb-1"><i class="bi bi-layout-text-sidebar-reverse me-1"></i>Terstruktur</strong>
              <span class="small text-muted">Menggunakan blok jelas seperti <code>DEKLARASI</code>, <code>MULAI</code>, <code>INPUT</code>, <code>OUTPUT</code>, dan <code>SELESAI</code>.</span>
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
          <i class="bi bi-diagram-3-fill me-2"></i>3 Struktur Alur Dasar Algoritma
        </h5>
        <p class="small text-muted mb-3">
          Seluruh program komputer di dunia pada dasarnya dibangun dari kombinasi 3 struktur alur kontrol berikut:
        </p>
        <div class="row g-3">
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <span class="badge bg-primary mb-2">1. Berurutan (Sequence)</span>
              <p class="small text-muted mb-2">Setiap instruksi dikerjakan <strong>satu per satu secara urut</strong> dari atas ke bawah.</p>
              <pre class="bg-dark text-light rounded p-2 small mb-0"><code>MULAI
  INPUT panjang, lebar
  luas ← panjang * lebar
  OUTPUT luas
SELESAI</code></pre>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border h-100">
              <span class="badge bg-warning text-dark mb-2">2. Percabangan (Selection)</span>
              <p class="small text-muted mb-2">Memilih langkah tertentu berdasarkan <strong>syarat/kondisi</strong> (Benar atau Salah).</p>
              <pre class="bg-dark text-light rounded p-2 small mb-0"><code>IF nilai >= 60 THEN
  OUTPUT "Lulus"
ELSE
  OUTPUT "Tidak Lulus"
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
        <h5 class="fw-bold text-primary mb-3">
          <i class="bi bi-code-slash me-2"></i>Contoh: Pseudocode ke Bahasa C
        </h5>
        <p class="small text-muted mb-3">
          Perhatikan betapa mudahnya menerjemahkan pseudocode <strong>Menghitung Luas Persegi Panjang</strong> ke dalam kode Bahasa C:
        </p>
        <div class="row g-3 mb-3">
          <div class="col-md-6">
            <div class="border rounded overflow-hidden h-100">
              <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
                <i class="bi bi-file-text text-primary me-1"></i> Pseudocode
              </div>
              <pre class="bg-dark text-light p-3 small mb-0 h-100"><code>PROGRAM HitungLuasPersegiPanjang

DEKLARASI:
  panjang, lebar, luas : bilangan

ALGORITMA:
  MULAI
    INPUT panjang
    INPUT lebar
    luas ← panjang * lebar
    OUTPUT luas
  SELESAI</code></pre>
            </div>
          </div>
          <div class="col-md-6">
            <div class="border rounded overflow-hidden h-100">
              <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
                <i class="bi bi-filetype-c text-success me-1"></i> Terjemahan Bahasa C
              </div>
              <pre class="bg-dark text-light p-3 small mb-0 h-100"><code>#include &lt;stdio.h&gt;

int main() {
  int panjang, lebar, luas;

  scanf("%d", &amp;panjang);
  scanf("%d", &amp;lebar);
  luas = panjang * lebar;
  printf("%d", luas);

  return 0;
}</code></pre>
            </div>
          </div>
        </div>
        <div class="alert alert-info border-0 small mb-0">
          <i class="bi bi-arrow-right-circle-fill me-1"></i>
          <strong>Berikutnya (Sub-Bab 1.4):</strong> Kita akan mengubah struktur alur dan pseudocode tersebut menjadi gambar diagram menggunakan <strong>Flowchart (Diagram Alir)</strong>.
        </div>
      </div>
    `
  }
];