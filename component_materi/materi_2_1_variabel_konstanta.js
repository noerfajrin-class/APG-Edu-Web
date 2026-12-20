/* ========================================================================
   Konten Materi & Simulasi 3D - Sub-Bab 2.1 Variabel dan Konstanta (C)
   ======================================================================== */

const materiConfig = {
  tipe: "animasi",
  modeAnimasi: "3d",
  animasi: {
    mode: "3d",
    judul: "Simulasi 3D: Variabel dan Konstanta di Memori",
    infoAwal: "Warna hijau lembut menandai variabel yang nilainya dapat berubah. Biru lembut menandai konstanta yang nilainya tetap.",
    kontrol: [
      { label: "Putar Otomatis", icon: "bi-play-fill", variant: "btn-primary", onClick: "jalankanDemoMemori21()" },
      { label: "Langkah Demi Langkah", icon: "bi-skip-forward-fill", variant: "btn-outline-primary", onClick: "langkahDemoMemori21()" },
      { label: "Reset", icon: "bi-arrow-counterclockwise", variant: "btn-secondary", onClick: "resetDemoMemori21()" }
    ],
    init: initSimulasi21
  }
};

const daftarSlide = [
  {
    html: `
      <div class="text-center py-4">
        <div class="display-6 text-primary mb-3"><i class="bi bi-boxes"></i></div>
        <h4 class="fw-bold text-dark">Variabel dan Konstanta dalam Bahasa C</h4>
        <p class="fs-5 text-muted mx-auto" style="max-width: 720px;">
          Program menggunakan <strong>variabel</strong> untuk menyimpan data yang dapat berubah dan <strong>konstanta</strong> untuk menyimpan nilai yang dipertahankan tetap selama program berjalan.
        </p>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-database me-2"></i>Apa itu variabel?</h5>
        <p><strong>Variabel</strong> adalah nama yang diberikan pada sebuah tempat penyimpanan data. Saat program berjalan, variabel memiliki tipe, nama, dan nilai. Nilainya dapat diperbarui selama tipe data yang diberikan sesuai.</p>
        <div class="border rounded overflow-hidden mb-3">
          <div class="bg-light px-3 py-2 border-bottom small fw-bold">Contoh deklarasi dan pemberian nilai</div>
          <pre class="bg-dark text-light p-3 small mb-0"><code>int umur = 18;       // deklarasi sekaligus inisialisasi
umur = 19;           // nilai variabel diperbarui

float suhu;
suhu = 27.5f;</code></pre>
        </div>
        <ul class="small mb-0">
          <li><code>int</code> dan <code>float</code> adalah tipe data.</li>
          <li><code>umur</code> dan <code>suhu</code> adalah nama variabel.</li>
          <li><code>=</code> adalah operator penugasan: nilai di sebelah kanan disimpan ke variabel di sebelah kiri.</li>
          <li><code>int umur = 18;</code> merupakan deklarasi sekaligus inisialisasi. Hindari membaca variabel lokal sebelum diberi nilai.</li>
        </ul>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-rulers me-2"></i>Tipe data, ukuran, dan nilai</h5>
        <p>Tipe data memberi tahu compiler jenis nilai yang akan disimpan dan operasi yang dapat dilakukan. Tipe ini dipakai saat mendeklarasikan variabel maupun konstanta. Ukuran tepat suatu tipe dapat bergantung pada implementasi/compiler; gunakan <code>sizeof</code> bila program perlu mengetahuinya.</p>
        <div class="table-responsive mb-3">
          <table class="table table-bordered table-sm align-middle">
            <thead class="table-light"><tr><th>Tipe</th><th>Contoh nilai</th><th>Kegunaan umum</th></tr></thead>
            <tbody>
              <tr><td><code>char</code></td><td><code>'A'</code></td><td>Karakter; juga dapat menyimpan nilai karakter dalam bentuk bilangan</td></tr>
              <tr><td><code>int</code></td><td><code>25</code>, <code>-4</code></td><td>Bilangan bulat umum</td></tr>
              <tr><td><code>float</code></td><td><code>3.14f</code></td><td>Bilangan pecahan</td></tr>
              <tr><td><code>double</code></td><td><code>3.141592</code></td><td>Bilangan pecahan dengan presisi setidaknya setara float</td></tr>
              <tr><td><code>_Bool</code> / <code>bool</code></td><td><code>0</code>, <code>1</code></td><td>Nilai logika salah atau benar</td></tr>
            </tbody>
          </table>
        </div>
        <div class="alert alert-info small mb-0"><strong>Perhatikan:</strong> teks seperti <code>"Halo"</code> memakai tanda petik ganda dan merupakan string, bukan satu nilai <code>char</code>.</div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-123 me-2"></i>Variasi tipe bilangan bulat</h5>
        <p>Bahasa C menyediakan beberapa keluarga tipe bilangan bulat. Kata <code>signed</code> dan <code>unsigned</code> mengatur apakah nilai negatif boleh disimpan. Kata <code>short</code>, <code>long</code>, dan <code>long long</code> memilih rentang minimum yang berbeda menurut standar C.</p>
        <div class="table-responsive mb-3"><table class="table table-bordered table-sm align-middle"><thead class="table-light"><tr><th>Tipe</th><th>Contoh deklarasi</th><th>Makna</th></tr></thead><tbody>
          <tr><td><code>short int</code></td><td><code>short int usia = 20;</code></td><td>Bilangan bulat pendek; <code>short</code> adalah bentuk singkat yang sah.</td></tr>
          <tr><td><code>unsigned short int</code></td><td><code>unsigned short int kode = 500;</code></td><td>Bilangan bulat pendek tanpa nilai negatif.</td></tr>
          <tr><td><code>signed char</code> / <code>unsigned char</code></td><td><code>unsigned char byte = 255;</code></td><td>Varian char dengan tanda yang ditentukan secara eksplisit; unsigned char umum untuk menyimpan byte.</td></tr>
          <tr><td><code>int</code></td><td><code>int skor = -5;</code></td><td>Tipe bilangan bulat umum; <code>signed int</code> setara.</td></tr>
          <tr><td><code>unsigned int</code></td><td><code>unsigned int jumlah = 300;</code></td><td>Bilangan bulat tidak negatif; sering dipakai untuk jumlah atau ukuran.</td></tr>
          <tr><td><code>long int</code></td><td><code>long int populasi = 1000000L;</code></td><td>Bilangan bulat dengan rentang minimal setidaknya sebesar <code>int</code>; <code>long</code> adalah bentuk singkat.</td></tr>
          <tr><td><code>unsigned long int</code></td><td><code>unsigned long batas = 4000000UL;</code></td><td>Varian unsigned dari long.</td></tr>
          <tr><td><code>long long int</code></td><td><code>long long int jarak = 9000000000LL;</code></td><td>Bilangan bulat dengan rentang minimal setidaknya sebesar <code>long</code> (tersedia sejak C99).</td></tr>
          <tr><td><code>unsigned long long int</code></td><td><code>unsigned long long total = 9000000000ULL;</code></td><td>Varian unsigned dari long long.</td></tr>
        </tbody></table></div>
        <div class="alert alert-info small mb-0">Rentang dan ukuran byte pastinya tidak sama pada semua komputer/compiler. Jangan menganggap <code>long</code> selalu 8 byte. Untuk ukuran gunakan <code>sizeof(tipe)</code>; untuk format input/output, sesuaikan specifier dengan tipe.</div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-toggles me-2"></i>Karakter, pecahan, dan boolean</h5>
        <div class="table-responsive mb-3"><table class="table table-bordered table-sm align-middle"><thead class="table-light"><tr><th>Tipe</th><th>Contoh deklarasi</th><th>Catatan</th></tr></thead><tbody>
          <tr><td><code>char</code></td><td><code>char huruf = 'A';</code></td><td>Menyimpan satu unit karakter. Apakah <code>char</code> bertanda atau tidak bergantung implementasi; gunakan <code>signed char</code> atau <code>unsigned char</code> bila tandanya perlu dipastikan.</td></tr>
          <tr><td><code>float</code></td><td><code>float suhu = 27.5f;</code></td><td>Bilangan pecahan; akhiran <code>f</code> menandai literal float.</td></tr>
          <tr><td><code>double</code></td><td><code>double rataRata = 82.75;</code></td><td>Tipe pecahan yang umum dipakai untuk perhitungan lebih teliti dari float.</td></tr>
          <tr><td><code>long double</code></td><td><code>long double hasil = 1.0L / 3.0L;</code></td><td>Presisinya minimal setara double; presisi sebenarnya bergantung implementasi.</td></tr>
          <tr><td><code>_Bool</code> / <code>bool</code></td><td><code>bool lulus = true;</code></td><td>Tipe boolean C. Pada C99–C17, sertakan <code>&lt;stdbool.h&gt;</code> untuk nama <code>bool</code>, <code>true</code>, dan <code>false</code>; sejak C23 nama tersebut menjadi kata kunci.</td></tr>
        </tbody></table></div>
        <pre class="bg-dark text-light p-3 rounded small mb-2"><code>#include &lt;stdbool.h&gt;

int main(void) {
    bool sudahLulus = true;
    _Bool masihAktif = 1;
    return 0;
}</code></pre>
        <p class="small mb-0">Nilai boolean bernilai salah jika <code>0</code> dan benar jika bukan nol. Tipe pecahan tidak selalu dapat menyimpan semua desimal secara persis. <code>void</code> tidak dipakai untuk membuat variabel nilai biasa; tipe ini menandakan fungsi tidak mengembalikan nilai, atau dipakai pada pointer umum seperti <code>void *</code>.</p>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-sliders me-2"></i>Memilih tipe untuk variabel atau konstanta</h5>
        <p>Awali dengan menentukan jenis data yang dibutuhkan. Setelah itu pilih tipe yang sesuai, lalu tambahkan <code>const</code> bila nilainya tidak boleh ditulis ulang.</p>
        <pre class="bg-dark text-light p-3 rounded small"><code>int jumlahSiswa = 32;
const int BATAS_KELAS = 40;
long int jumlahPenduduk = 1000000L;
unsigned int jumlahPercobaan = 0;
float suhu = 27.5f;
double nilaiPi = 3.1415926535;
char kodeKelas = 'A';
bool kelasDibuka = true;</code></pre>
        <ul class="small mb-0">
          <li>Gunakan tipe bulat untuk hitungan diskret, seperti jumlah orang.</li>
          <li>Gunakan tipe pecahan untuk besaran yang memiliki nilai desimal.</li>
          <li>Gunakan <code>unsigned</code> hanya jika nilai negatif memang tidak masuk akal dan rentangnya sesuai.</li>
          <li>Gunakan <code>const</code> untuk nilai yang tidak berubah, misalnya batas kelas.</li>
          <li>Jangan memilih tipe hanya dari perkiraan ukuran komputer lain; rentang tipe ditentukan implementasi.</li>
        </ul>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-pencil-square me-2"></i>Aturan penamaan identifier</h5>
        <p>Nama variabel dan konstanta disebut <strong>identifier</strong>. Pilih nama yang menjelaskan arti data dan mengikuti aturan C.</p>
        <div class="row g-3">
          <div class="col-md-6"><div class="p-3 border rounded bg-light h-100"><strong class="text-success">Boleh</strong><ul class="small mt-2 mb-0"><li>Dimulai dengan huruf atau garis bawah: <code>jumlah</code>, <code>_kode</code></li><li>Berikutnya boleh memakai huruf, angka, atau garis bawah: <code>nilai2</code></li><li>Huruf besar dan kecil dibedakan: <code>nilai</code> berbeda dari <code>Nilai</code></li><li>Gunakan nama bermakna, misalnya <code>jumlahSiswa</code>.</li></ul></div></div>
          <div class="col-md-6"><div class="p-3 border rounded bg-light h-100"><strong class="text-danger">Tidak boleh</strong><ul class="small mt-2 mb-0"><li>Diawali angka: <code>2nilai</code></li><li>Mengandung spasi atau tanda baca seperti <code>-</code>: <code>jumlah siswa</code></li><li>Menggunakan keyword C: <code>int</code>, <code>return</code>, <code>while</code></li></ul></div></div>
        </div>
        <p class="small text-muted mt-3 mb-0">Konvensi yang umum: variabel memakai huruf kecil, konstanta bernama memakai huruf kapital dengan garis bawah sebagai pemisah, misalnya <code>BATAS_MAKS</code>. Konvensi ini membantu keterbacaan, bukan syarat compiler.</p>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-lock me-2"></i>Konstanta dengan <code>const</code></h5>
        <p>Konstanta bernama dapat dideklarasikan memakai kata kunci <code>const</code>. Nilainya harus diberikan saat deklarasi dan tidak boleh diubah melalui nama tersebut setelahnya.</p>
        <pre class="bg-dark text-light p-3 rounded small"><code>const float PAJAK = 0.11f;
const int BATAS_PESERTA = 40;

float harga = 100000.0f;
float total = harga + (harga * PAJAK);
// PAJAK = 0.12f;  // tidak diperbolehkan: PAJAK const</code></pre>
        <p class="small">Tulis <code>const</code> pada deklarasi agar maksud kode jelas dan compiler dapat membantu mendeteksi perubahan yang tidak sengaja. Konstanta cocok untuk nilai seperti tarif, batas, ukuran tetap, atau faktor perhitungan.</p>
        <div class="alert alert-warning small mb-0"><strong>Catatan C:</strong> <code>const</code> membuat objek tidak dapat diubah melalui identifier tersebut. Dalam C, objek <code>const</code> tidak selalu menjadi integer constant expression untuk semua kebutuhan sintaks; untuk makro praprosesor dapat digunakan <code>#define</code>, dengan kehati-hatian karena makro tidak memiliki pemeriksaan tipe.</div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-code-slash me-2"></i>Contoh program C lengkap</h5>
        <pre class="bg-dark text-light p-3 rounded small"><code>#include &lt;stdio.h&gt;

int main(void) {
    const float PAJAK = 0.11f;
    int jumlahBarang = 2;
    float hargaSatuan = 15000.0f;
    float total = jumlahBarang * hargaSatuan;

    printf("Jumlah barang : %d\\n", jumlahBarang);
    printf("Harga satuan  : %.2f\\n", hargaSatuan);
    printf("Total + pajak : %.2f\\n", total * (1.0f + PAJAK));

    jumlahBarang = 3;  // diperbolehkan: variabel dapat berubah
    // PAJAK = 0.12f;  // salah: konstanta tidak dapat diubah
    return 0;
}</code></pre>
        <p class="small mb-0">Format <code>%d</code> digunakan untuk <code>int</code>, sedangkan <code>%.2f</code> menampilkan angka pecahan dengan dua angka di belakang koma. <code>return 0;</code> menandakan program selesai dengan sukses.</p>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-eye me-2"></i>Ringkasan dan latihan membaca kode</h5>
        <div class="table-responsive mb-3"><table class="table table-bordered table-sm align-middle"><thead class="table-light"><tr><th>Aspek</th><th>Variabel</th><th>Konstanta <code>const</code></th></tr></thead><tbody><tr><td>Contoh</td><td><code>int skor = 80;</code></td><td><code>const int LULUS = 60;</code></td></tr><tr><td>Nilai setelah deklarasi</td><td>Dapat diberi nilai baru</td><td>Tidak dapat diubah melalui identifier</td></tr><tr><td>Tujuan</td><td>Menyimpan data yang berubah</td><td>Menamai nilai tetap agar jelas dan konsisten</td></tr></tbody></table></div>
        <div class="alert alert-light border small mb-0"><strong>Coba jawab:</strong> Pada deklarasi <code>float diskon = 0.15f;</code>, mana tipe, nama, dan nilai awalnya? Jika diskon harus selalu 15%, bagaimana deklarasinya diubah agar nilainya tidak dapat ditulis ulang?</div>
      </div>
    `
  }
];

// ========================================================================
// Simulasi 3D: slot memori variabel dan konstanta
// ========================================================================
let scene21, camera21, renderer21, container21;
let memoryCells21 = [];
let ready21 = false;
let running21 = false;
let step21 = 0;

function labelTexture21(lines, color = "#102a32") {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  lines.forEach((line, i) => {
    ctx.font = i === 0 ? "bold 38px Arial" : "bold 46px Arial";
    ctx.fillText(line, canvas.width / 2, 54 + i * 70);
  });
  return new THREE.CanvasTexture(canvas);
}

function sprite21(lines, y, color = "#ffffff") {
  const material = new THREE.SpriteMaterial({ map: labelTexture21(lines, color), transparent: true });
  const label = new THREE.Sprite(material);
  label.position.set(0, y, 0.62);
  label.scale.set(1.75, 0.82, 1);
  return label;
}

function makeCell21(x, title, value, color, constant) {
  const group = new THREE.Group();
  const geometry = new THREE.BoxGeometry(1.85, 2.4, 1.05);
  const material = new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.01 });
  const box = new THREE.Mesh(geometry, material);
  group.add(box);
  group.add(sprite21([title, value], 0.3));
  const marker = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.28, 0.28),
    new THREE.MeshStandardMaterial({ color: constant ? 0x8eb6dd : 0x8dc6ad, roughness: 0.8 })
  );
  marker.position.set(0, -1.42, 0.05);
  group.add(marker);
  group.position.set(x, 0, 0);
  scene21.add(group);
  return { group, box, title, value, constant };
}

function setValueLabel21(cell, value) {
  cell.value = value;
  const oldLabel = cell.group.children.find((child) => child.isSprite);
  if (oldLabel) {
    oldLabel.material.map.dispose();
    oldLabel.material.map = labelTexture21([cell.title, value]);
    oldLabel.material.needsUpdate = true;
  }
}

function setInfo21(message) {
  const info = document.getElementById("info3d");
  if (info) info.innerHTML = message;
}

function resizeSimulasi21() {
  if (!ready21 || !container21 || !renderer21 || !camera21 || !container21.clientWidth || !container21.clientHeight) return;
  camera21.aspect = container21.clientWidth / container21.clientHeight;
  camera21.updateProjectionMatrix();
  renderer21.setSize(container21.clientWidth, container21.clientHeight);
}

function initSimulasi21() {
  if (ready21) return;
  container21 = document.getElementById("canvas-3d");
  if (!container21 || typeof THREE === "undefined") return;
  scene21 = new THREE.Scene();
  scene21.background = new THREE.Color(0xf5f3ee);
  camera21 = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera21.position.set(0, 3.5, 16.2);
  camera21.lookAt(0, 0, 0);
  renderer21 = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer21.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  container21.innerHTML = "";
  container21.appendChild(renderer21.domElement);
  scene21.add(new THREE.HemisphereLight(0xffffff, 0x8b918f, 1.35));
  const light = new THREE.DirectionalLight(0xffffff, 1.15);
  light.position.set(-4, 8, 7);
  scene21.add(light);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(15, 7), new THREE.MeshStandardMaterial({ color: 0xe8e5de, roughness: 0.95 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.55;
  scene21.add(floor);
  const grid = new THREE.GridHelper(14, 14, 0xb5b9b4, 0xd5d7d2);
  grid.position.y = -1.53;
  scene21.add(grid);
  memoryCells21 = [
    makeCell21(-5.35, "int umur", "18", 0x9bcdb8, false),
    makeCell21(-3.2, "float suhu", "27.5", 0x9bcdb8, false),
    makeCell21(-1.05, "char kode", "'A'", 0x9bcdb8, false),
    makeCell21(1.05, "long int", "125000", 0x9bcdb8, false),
    makeCell21(3.2, "bool aktif", "true", 0x9bcdb8, false),
    makeCell21(5.35, "const float PI", "3.14", 0xa7c0de, true)
  ];
  ready21 = true;
  resizeSimulasi21();
  window.addEventListener("resize", resizeSimulasi21);
  const animate = () => {
    requestAnimationFrame(animate);
    renderer21.render(scene21, camera21);
  };
  animate();
}

function resetDemoMemori21() {
  if (!ready21 || running21) return;
  step21 = 0;
  setValueLabel21(memoryCells21[0], "18");
  setValueLabel21(memoryCells21[1], "27.5");
  setValueLabel21(memoryCells21[2], "'A'");
  setValueLabel21(memoryCells21[3], "125000");
  setValueLabel21(memoryCells21[4], "true");
  setValueLabel21(memoryCells21[5], "3.14");
  memoryCells21.forEach((cell) => cell.box.material.color.setHex(cell.constant ? 0xa7c0de : 0x9bcdb8));
  setInfo21("Warna hijau lembut menandai variabel yang nilainya dapat berubah. Biru lembut menandai konstanta yang nilainya tetap.");
}

async function langkahDemoMemori21() {
  if (!ready21 || running21) return;
  running21 = true;
  const umur = memoryCells21[0];
  const suhu = memoryCells21[1];
  const aktif = memoryCells21[4];
  const batas = memoryCells21[5];
  if (step21 === 0) {
    umur.box.material.color.setHex(0xd8b978);
    setValueLabel21(umur, "19");
    setInfo21("<strong>Langkah 1:</strong> <code>umur = 19;</code> berhasil. Variabel boleh menerima nilai baru dengan tipe yang sesuai.");
  } else if (step21 === 1) {
    suhu.box.material.color.setHex(0xd8b978);
    setValueLabel21(suhu, "28.0");
    setInfo21("<strong>Langkah 2:</strong> <code>suhu = 28.0f;</code> memperbarui nilai variabel <code>float</code>.");
  } else if (step21 === 2) {
    aktif.box.material.color.setHex(0xd8b978);
    setValueLabel21(aktif, "false");
    setInfo21("<strong>Langkah 3:</strong> <code>aktif = false;</code> mengubah variabel boolean. Nilai boolean hanya menunjukkan kondisi benar atau salah.");
  } else if (step21 === 3) {
    batas.box.material.color.setHex(0xc698a5);
    setInfo21("<strong>Langkah 4:</strong> Percobaan <code>PI = 3.5f;</code> ditolak oleh compiler karena <code>PI</code> dideklarasikan <code>const</code>. Nilainya tetap <strong>3.14</strong>.");
  } else {
    step21 = -1;
    running21 = false;
    resetDemoMemori21();
    return;
  }
  step21++;
  await new Promise((resolve) => setTimeout(resolve, 450));
  umur.box.material.color.setHex(0x9bcdb8);
  suhu.box.material.color.setHex(0x9bcdb8);
  aktif.box.material.color.setHex(0x9bcdb8);
  batas.box.material.color.setHex(0xa7c0de);
  running21 = false;
}

async function jalankanDemoMemori21() {
  if (!ready21 || running21) return;
  if (step21 >= 4) resetDemoMemori21();
  while (step21 < 4) {
    await langkahDemoMemori21();
    await new Promise((resolve) => setTimeout(resolve, 350));
  }
}
