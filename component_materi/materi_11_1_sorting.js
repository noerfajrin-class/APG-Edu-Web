/* ==========================================================================
   Konten Materi & Simulasi 3D - Sub-Bab 11.1 Bubble Sort & Selection Sort
   (Struktur sesuai materi-engine.js: canvas-3d & info3d)
   ========================================================================== */

const materiConfig = {
  tipe: "animasi",
  modeAnimasi: "3d",
  animasi: {
    mode: "3d",
    judul: "Simulasi 3D: Visualisasi Bubble Sort & Selection Sort",
    infoAwal: "Data awal acak: [ 64, 25, 12, 48, 30, 18 ]. Pilih algoritma sorting di bawah untuk melihat animasi pertukaran balok 3D!",
    kontrol: [
      { label: "Putar Otomatis", icon: "bi-play-fill", variant: "btn-primary", onClick: "mulaiBubbleSort3D()" },
      { label: "Langkah Demi Langkah", icon: "bi-skip-forward-fill", variant: "btn-outline-primary", onClick: "mulaiSelectionSort3D()" },
      { label: "Reset", icon: "bi-arrow-counterclockwise", variant: "btn-secondary", onClick: "resetSort11_1()" }
    ],
    init: initSimulasi11_1
  }
};

const daftarSlide = [
  {
    html: `
      <div class="text-center py-4">
        <div class="display-6 text-primary mb-3"><i class="bi bi-bar-chart-steps"></i></div>
        <p class="fs-5 text-dark mx-auto mb-3" style="max-width: 620px;">
          <strong>Sorting (Pengurutan)</strong> adalah proses menyusun sekumpulan data menjadi berurutan dari kecil ke besar (<em>Ascending</em>) atau besar ke kecil (<em>Descending</em>). Mari pelajari dua algoritma klasik: <strong>Bubble Sort</strong> dan <strong>Selection Sort</strong>.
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
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-arrow-left-right me-2"></i>Bubble Sort (Pengurutan Gelembung)
        </h5>
        <p class="small text-muted mb-3">
          <strong>Bubble Sort</strong> bekerja dengan cara <strong>membandingkan dua elemen yang bersebelahan</strong>. Jika urutannya salah (elemen kiri &gt; elemen kanan untuk <em>ascending</em>), keduanya langsung <strong>ditukar (swap)</strong>. Proses ini diulang terus hingga elemen terbesar "mengapung" ke posisi paling kanan.
        </p>
        <div class="border rounded overflow-hidden">
          <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
            <i class="bi bi-code-slash text-primary me-1"></i> Implementasi Bubble Sort (Bahasa C)
          </div>
          <pre class="bg-dark text-light p-3 small mb-0"><code><span class="text-warning">for</span> (<span class="text-warning">int</span> i = 0; i &lt; n - 1; i++) {
    <span class="text-warning">for</span> (<span class="text-warning">int</span> j = 0; j &lt; n - i - 1; j++) {
        <span class="text-warning">if</span> (data[j] &gt; data[j + 1]) {
            <span class="text-info">// Tukar posisi (swap)</span>
            <span class="text-warning">int</span> temp = data[j];
            data[j] = data[j + 1];
            data[j + 1] = temp;
        }
    }
}</code></pre>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-check2-square me-2"></i>Selection Sort (Pengurutan Seleksi)
        </h5>
        <p class="small text-muted mb-3">
          <strong>Selection Sort</strong> bekerja dengan cara <strong>mencari nilai terkecil (minimum)</strong> dari sisa data yang belum terurut, lalu <strong>menukarnya sekali saja</strong> dengan elemen paling depan pada bagian tersebut. Jumlah pertukaran (<em>swap</em>) lebih sedikit dibanding Bubble Sort.
        </p>
        <div class="border rounded overflow-hidden">
          <div class="bg-light px-3 py-2 border-bottom small fw-bold text-dark">
            <i class="bi bi-code-slash text-primary me-1"></i> Implementasi Selection Sort (Bahasa C)
          </div>
          <pre class="bg-dark text-light p-3 small mb-0"><code><span class="text-warning">for</span> (<span class="text-warning">int</span> i = 0; i &lt; n - 1; i++) {
    <span class="text-warning">int</span> idxMin = i;
    <span class="text-warning">for</span> (<span class="text-warning">int</span> j = i + 1; j &lt; n; j++) {
        <span class="text-warning">if</span> (data[j] &lt; data[idxMin]) {
            idxMin = j;
        }
    }
    <span class="text-info">// Tukar data[i] dengan data terkecil (idxMin)</span>
    <span class="text-warning">int</span> temp = data[i];
    data[i] = data[idxMin];
    data[idxMin] = temp;
}</code></pre>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-2">
          <i class="bi bi-table me-2"></i>Perbandingan Singkat: Bubble Sort vs Selection Sort
        </h5>
        <div class="table-responsive mb-3">
          <table class="table table-bordered table-sm align-middle small mb-0">
            <thead class="table-light">
              <tr>
                <th style="width: 24%;">Aspek</th>
                <th style="width: 38%;">Bubble Sort</th>
                <th style="width: 38%;">Selection Sort</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Cara Kerja</strong></td>
                <td>Menukar dua elemen bersebelahan setiap kali urutannya salah.</td>
                <td>Mencari nilai terkecil dulu, lalu menukarnya sekali di akhir iterasi.</td>
              </tr>
              <tr>
                <td><strong>Jumlah Swap</strong></td>
                <td>Bisa sangat banyak (tergantung kondisi data).</td>
                <td>Sedikit / efisien (maksimal <code>n - 1</code> kali swap).</td>
              </tr>
              <tr>
                <td><strong>Kompleksitas Waktu</strong></td>
                <td><code>O(n²)</code></td>
                <td><code>O(n²)</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="alert alert-light border small mb-0">
          Klik tombol <strong>Tampilkan Simulasi 3D</strong> di bawah untuk melihat perbedaan animasi pertukaran balok antara <strong>Bubble Sort</strong> dan <strong>Selection Sort</strong>!
        </div>
      </div>
    `
  }
];

// =========================================================================
// SIMULASI 3D: BUBBLE SORT & SELECTION SORT
// =========================================================================
let container11_1, scene11_1, camera11_1, renderer11_1;
let balokSort = [];
let nilaiSort = [64, 25, 12, 48, 30, 18];
let simulasiSiap11_1 = false;
let sedangSorting11_1 = false;
const posX11_1 = [-4.2, -2.52, -0.84, 0.84, 2.52, 4.2];

const WARNA_NORMAL = 0x0d9488;
const WARNA_BANDING = 0xf59e0b;
const WARNA_SWAP = 0xef4444;
const WARNA_URUT = 0x10b981;

function sesuaikanUkuran11_1() {
  if (!simulasiSiap11_1 || !container11_1 || !camera11_1 || !renderer11_1) return;
  if (container11_1.clientWidth > 0 && container11_1.clientHeight > 0) {
    camera11_1.aspect = container11_1.clientWidth / container11_1.clientHeight;
    camera11_1.updateProjectionMatrix();
    renderer11_1.setSize(container11_1.clientWidth, container11_1.clientHeight);
  }
}

function buatLabelAngka(angka) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 56px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(angka), 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture }));
  sprite.scale.set(1.1, 1.1, 1);
  return sprite;
}

function bangunBalok11_1() {
  balokSort.forEach((b) => scene11_1.remove(b.group));
  balokSort = [];

  nilaiSort.forEach((val, idx) => {
    const tinggi = 0.5 + (val / 64) * 2.8;
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: WARNA_NORMAL, roughness: 0.35 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1.05, tinggi, 1.05), mat);
    mesh.position.y = tinggi / 2;
    group.add(mesh);

    const label = buatLabelAngka(val);
    label.position.set(0, tinggi + 0.65, 0);
    group.add(label);

    group.position.set(posX11_1[idx], -1.4, 0);
    scene11_1.add(group);
    balokSort.push({ group, mesh, val, targetX: posX11_1[idx] });
  });
}

function initSimulasi11_1() {
  if (simulasiSiap11_1) return;
  container11_1 = document.getElementById("canvas-3d");
  if (!container11_1 || typeof THREE === "undefined") return;

  scene11_1 = new THREE.Scene();
  camera11_1 = new THREE.PerspectiveCamera(45, 800 / 380, 0.1, 1000);
  renderer11_1 = new THREE.WebGLRenderer({ antialias: true });
  container11_1.innerHTML = "";
  container11_1.appendChild(renderer11_1.domElement);

  scene11_1.add(new THREE.AmbientLight(0xffffff, 0.8));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
  dirLight.position.set(5, 10, 8);
  scene11_1.add(dirLight);

  const grid = new THREE.GridHelper(14, 14, 0x0d9488, 0x334155);
  grid.position.y = -1.4;
  scene11_1.add(grid);

  camera11_1.position.set(0, 2.3, 10.2);
  camera11_1.lookAt(0, 0.3, 0);

  bangunBalok11_1();
  simulasiSiap11_1 = true;
  sesuaikanUkuran11_1();
  window.addEventListener("resize", sesuaikanUkuran11_1);

  function animate() {
    requestAnimationFrame(animate);
    balokSort.forEach((b) => {
      b.group.position.x += (b.targetX - b.group.position.x) * 0.12;
    });
    renderer11_1.render(scene11_1, camera11_1);
  }
  animate();
}

function tidur11(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function setInfo11(teks) {
  const el = document.getElementById("info3d");
  if (el) el.innerHTML = teks;
}

async function tukarBalok(i, j) {
  const temp = balokSort[i];
  balokSort[i] = balokSort[j];
  balokSort[j] = temp;

  balokSort[i].targetX = posX11_1[i];
  balokSort[j].targetX = posX11_1[j];
  await tidur11(450);
}

async function mulaiBubbleSort3D() {
  if (!simulasiSiap11_1 || sedangSorting11_1) return;
  sedangSorting11_1 = true;
  const n = balokSort.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      balokSort[j].mesh.material.color.setHex(WARNA_BANDING);
      balokSort[j + 1].mesh.material.color.setHex(WARNA_BANDING);
      setInfo11(`<strong>Bubble Sort:</strong> Bandingkan <strong>${balokSort[j].val}</strong> dan <strong>${balokSort[j + 1].val}</strong>`);
      await tidur11(500);

      if (balokSort[j].val > balokSort[j + 1].val) {
        balokSort[j].mesh.material.color.setHex(WARNA_SWAP);
        balokSort[j + 1].mesh.material.color.setHex(WARNA_SWAP);
        setInfo11(`<strong>Swap!</strong> ${balokSort[j].val} &gt; ${balokSort[j + 1].val}, tukar posisi.`);
        await tukarBalok(j, j + 1);
      }

      balokSort[j].mesh.material.color.setHex(WARNA_NORMAL);
      balokSort[j + 1].mesh.material.color.setHex(WARNA_NORMAL);
    }
    balokSort[n - 1 - i].mesh.material.color.setHex(WARNA_URUT);
  }
  balokSort[0].mesh.material.color.setHex(WARNA_URUT);
  setInfo11("<span class='text-success'><strong>Bubble Sort Selesai!</strong></span> Seluruh data sudah terurut dari kecil ke besar.");
  sedangSorting11_1 = false;
}

async function mulaiSelectionSort3D() {
  if (!simulasiSiap11_1 || sedangSorting11_1) return;
  sedangSorting11_1 = true;
  const n = balokSort.length;

  for (let i = 0; i < n - 1; i++) {
    let idxMin = i;
    balokSort[idxMin].mesh.material.color.setHex(WARNA_SWAP);
    setInfo11(`<strong>Selection Sort:</strong> Cari nilai terkecil mulai indeks ${i}...`);
    await tidur11(400);

    for (let j = i + 1; j < n; j++) {
      balokSort[j].mesh.material.color.setHex(WARNA_BANDING);
      await tidur11(380);
      if (balokSort[j].val < balokSort[idxMin].val) {
        if (idxMin !== i) balokSort[idxMin].mesh.material.color.setHex(WARNA_NORMAL);
        idxMin = j;
        balokSort[idxMin].mesh.material.color.setHex(WARNA_SWAP);
      } else {
        balokSort[j].mesh.material.color.setHex(WARNA_NORMAL);
      }
    }

    if (idxMin !== i) {
      setInfo11(`<strong>Swap!</strong> Tukar <strong>${balokSort[i].val}</strong> dengan nilai terkecil <strong>${balokSort[idxMin].val}</strong>.`);
      await tukarBalok(i, idxMin);
    }
    balokSort[i].mesh.material.color.setHex(WARNA_URUT);
  }
  balokSort[n - 1].mesh.material.color.setHex(WARNA_URUT);
  setInfo11("<span class='text-success'><strong>Selection Sort Selesai!</strong></span> Seluruh data sudah terurut dari kecil ke besar.");
  sedangSorting11_1 = false;
}

function resetSort11_1() {
  if (!simulasiSiap11_1 || sedangSorting11_1) return;
  nilaiSort = [64, 25, 12, 48, 30, 18].sort(() => Math.random() - 0.5);
  bangunBalok11_1();
  setInfo11(`Data baru acak: [ ${nilaiSort.join(", ")} ]. Klik <strong>Bubble Sort</strong> atau <strong>Selection Sort</strong>!`);
}
