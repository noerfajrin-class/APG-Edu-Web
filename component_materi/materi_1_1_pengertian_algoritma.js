/* ==========================================================================
   Konten Materi & Simulasi 3D - Sub-Bab 1.1 Pengertian Algoritma
   ========================================================================== */

const materiConfig = {
  tipe: "animasi",
  modeAnimasi: "3d",
  animasi: {
    mode: "3d",
    judul: "Simulasi 3D: Gelas A, Gelas B, dan Gelas C (Sementara)",
    infoAwal: "Kondisi Awal: Gelas A berisi Air Biru, Gelas B berisi Air Oranye, dan Gelas C Kosong.",
    kontrol: [
      { label: "Putar Otomatis", icon: "bi-play-fill", variant: "btn-primary", onClick: "jalankanSimulasiOtomatis()" },
      { label: "Langkah Demi Langkah", icon: "bi-skip-forward-fill", variant: "btn-outline-primary", onClick: "jalankanSatuLangkah()" },
      { label: "Reset", icon: "bi-arrow-counterclockwise", variant: "btn-secondary", onClick: "resetGelas()" }
    ],
    init: initSimulasi1_1
  }
};

const daftarSlide = [
  {
    html: `
      <div class="text-center py-4">
        <div class="display-6 text-primary mb-3"><i class="bi bi-question-circle-fill"></i></div>
        <h4 class="fw-bold text-dark">Apa yang dimaksud dengan Algoritma?</h4>
        <p class="text-muted mb-0 mx-auto" style="max-width: 620px;">
          Sebelum melihat definisinya, coba bayangkan: ketika Anda ingin membuat secangkir kopi atau mencari rute tercepat ke kampus, langkah-langkah berurutan apa yang Anda lakukan?
        </p>
        <div class="mt-3">
          <span class="badge bg-primary-subtle text-primary px-3 py-2">Klik tombol <strong>Selanjutnya</strong> untuk melihat pengertiannya →</span>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-lightbulb-fill me-2"></i>Pengertian Algoritma</h5>
        <p class="fs-6"><strong>Algoritma</strong> adalah urutan langkah-langkah logis dan sistematis yang disusun untuk menyelesaikan suatu masalah tertentu, dimulai dari kondisi awal (<strong>Input</strong>) hingga menghasilkan solusi akhir yang diharapkan (<strong>Output</strong>).</p>
        <div class="row g-2 mt-2">
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border text-center h-100">
              <strong class="text-primary d-block">1. Input (Masukan)</strong>
              <span class="small text-muted">Data atau bahan awal yang tersedia.</span>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border text-center h-100">
              <strong class="text-warning d-block">2. Proses (Langkah Logis)</strong>
              <span class="small text-muted">Urutan instruksi sistematis yang dikerjakan.</span>
            </div>
          </div>
          <div class="col-md-4">
            <div class="p-3 bg-light rounded border text-center h-100">
              <strong class="text-success d-block">3. Output (Keluaran)</strong>
              <span class="small text-muted">Hasil akhir atau solusi yang diperoleh.</span>
            </div>
          </div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="py-2">
        <h5 class="fw-bold text-primary mb-3"><i class="bi bi-book-half me-2"></i>Dari Mana Kata "Algoritma" Berasal?</h5>
        <p>Kata <strong>algoritma</strong> berasal dari nama seorang ilmuwan matematika dan astronomi terkenal asal Persia pada abad ke-9, yaitu <strong>Abu Ja'far Muhammad ibnu Musa Al-Khwarizmi</strong> (lahir sekitar tahun 780 M).</p>
        <div class="alert alert-info border-0 small mb-0">
          <strong>Jejak Perubahan Nama:</strong><br>
          Nama belakang beliau, <em>Al-Khwarizmi</em>, dibaca oleh orang-orang Eropa Barat menjadi <strong>Algorismi</strong>, lalu berubah menjadi <strong>Algorithm</strong> dalam bahasa Inggris, dan diserap ke dalam bahasa Indonesia menjadi <strong>Algoritma</strong>.
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="alert alert-light border mb-0">
        <h6 class="fw-bold text-primary"><i class="bi bi-cup-straw me-1"></i>Studi Kasus Logika: Memindahkan & Menukar Isi Gelas A dan Gelas B</h6>
        <p class="small mb-2">Diketahui <strong>Gelas A</strong> berisi air biru dan <strong>Gelas B</strong> berisi air oranye. Bagaimana cara memindahkan air dari Gelas A ke Gelas B tanpa tercampur? Solusinya adalah menambahkan <strong>Gelas C</strong> kosong sebagai penampung sementara.</p>
        <ol class="small mb-0">
          <li>Siapkan <strong>Gelas C</strong> dalam keadaan kosong sebagai penampung sementara.</li>
          <li>Tuangkan air dari <strong>Gelas A</strong> ke <strong>Gelas C</strong> (sekarang Gelas A menjadi kosong).</li>
          <li>Tuangkan air dari <strong>Gelas B</strong> ke <strong>Gelas A</strong> (sekarang Gelas B menjadi kosong).</li>
          <li>Tuangkan air dari <strong>Gelas C</strong> ke <strong>Gelas B</strong> (penukaran selesai — klik tombol <strong>Tampilkan Simulasi 3D</strong> di bawah untuk melihat animasinya!).</li>
        </ol>
      </div>
    `
  }
];

// =========================================================================
// SIMULASI 3D: MEMINDAHKAN / MENUKAR AIR GELAS A & B DENGAN GELAS C
// (Diinisialisasi secara lazy saat panel Simulasi 3D pertama kali dibuka)
// =========================================================================
const WARNA_BIRU = 0x0ea5e9;
const WARNA_ORANYE = 0xf97316;

let container, scene, camera, renderer;
let gelasA, gelasB, gelasC, streamMesh;
let simulasiSiap = false;
let langkahSaatIni = 0;
let sedangAnimasi = false;

function sesuaikanUkuranCanvas3D() {
  if (!simulasiSiap || !container || !camera || !renderer) return;
  if (container.clientWidth > 0 && container.clientHeight > 0) {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  }
}

function buatLabelGelas(judul, subjudul) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 34px Arial";
  ctx.textAlign = "center";
  ctx.fillText(judul, 128, 50);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "24px Arial";
  ctx.fillText(subjudul, 128, 88);

  const texture = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture }));
  sprite.scale.set(2.6, 1.3, 1);
  return sprite;
}

function buatGelas3D(posX, judul, subjudul, warnaAir) {
  const group = new THREE.Group();
  group.position.set(posX, -0.3, 0);

  const glassGeo = new THREE.CylinderGeometry(0.95, 0.8, 2.5, 32, 1, true);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0, transparent: true, opacity: 0.35, roughness: 0.1, side: THREE.DoubleSide
  });
  group.add(new THREE.Mesh(glassGeo, glassMat));

  const baseMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.8, 0.8, 0.1, 32),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8 })
  );
  baseMesh.position.y = -1.25;
  group.add(baseMesh);

  const liquidGeo = new THREE.CylinderGeometry(0.86, 0.76, 1.9, 32);
  const liquidMat = new THREE.MeshStandardMaterial({
    color: warnaAir || 0x38bdf8, transparent: true, opacity: 0.88, roughness: 0.2
  });
  const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
  liquidMesh.position.y = -0.25;
  liquidMesh.visible = warnaAir !== null;
  group.add(liquidMesh);

  const label = buatLabelGelas(judul, subjudul);
  label.position.set(0, 2.0, 0);
  group.add(label);

  scene.add(group);
  return { group, liquidMesh, posAwalX: posX };
}

function initSimulasi1_1() {
  if (simulasiSiap) return;
  container = document.getElementById("canvas-3d");
  if (!container || typeof THREE === "undefined") return;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(45, 800 / 380, 0.1, 1000);
  renderer = new THREE.WebGLRenderer({ antialias: true });
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 0.75));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
  dirLight.position.set(5, 12, 8);
  scene.add(dirLight);

  const gridHelper = new THREE.GridHelper(16, 16, 0x334155, 0x1e293b);
  gridHelper.position.y = -1.6;
  scene.add(gridHelper);

  camera.position.set(0, 2.6, 10.5);
  camera.lookAt(0, 0.2, 0);

  gelasA = buatGelas3D(-3.6, "GELAS A", "(Air Biru)", WARNA_BIRU);
  gelasB = buatGelas3D(0, "GELAS B", "(Air Oranye)", WARNA_ORANYE);
  gelasC = buatGelas3D(3.6, "GELAS C", "(Sementara)", null);

  streamMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 2.2, 16),
    new THREE.MeshStandardMaterial({ color: WARNA_BIRU })
  );
  streamMesh.visible = false;
  scene.add(streamMesh);

  simulasiSiap = true;
  sesuaikanUkuranCanvas3D();
  window.addEventListener("resize", sesuaikanUkuranCanvas3D);

  function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
  }
  animate();
}

function tidur(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function animasiTuang(sumber, tujuan, warnaCairan, pesanLangkah) {
  sedangAnimasi = true;
  const infoEl = document.getElementById("info3d");
  if (infoEl) infoEl.innerHTML = pesanLangkah;

  const arah = sumber.posAwalX < tujuan.posAwalX ? -1 : 1;
  const targetX = tujuan.posAwalX + (arah * 1.15);
  const targetY = 1.9;
  const targetRotZ = arah * (Math.PI / 3.2);

  const frames = 28;
  for (let f = 1; f <= frames; f++) {
    const t = f / frames;
    sumber.group.position.x = sumber.posAwalX + (targetX - sumber.posAwalX) * t;
    sumber.group.position.y = -0.3 + (targetY - (-0.3)) * t;
    sumber.group.rotation.z = targetRotZ * t;
    await tidur(16);
  }

  streamMesh.material.color.setHex(warnaCairan);
  streamMesh.position.set(tujuan.posAwalX, 0.7, 0);
  streamMesh.visible = true;

  tujuan.liquidMesh.material.color.setHex(warnaCairan);
  tujuan.liquidMesh.visible = true;

  for (let f = 1; f <= 32; f++) {
    const t = f / 32;
    sumber.liquidMesh.scale.y = Math.max(0.01, 1 - t);
    sumber.liquidMesh.position.y = -1.2 + (0.95 * (1 - t));
    tujuan.liquidMesh.scale.y = Math.max(0.05, t);
    tujuan.liquidMesh.position.y = -1.2 + (0.95 * t);
    await tidur(20);
  }

  sumber.liquidMesh.visible = false;
  sumber.liquidMesh.scale.y = 1;
  sumber.liquidMesh.position.y = -0.25;
  streamMesh.visible = false;

  for (let f = 1; f <= frames; f++) {
    const t = f / frames;
    sumber.group.position.x = targetX + (sumber.posAwalX - targetX) * t;
    sumber.group.position.y = targetY + (-0.3 - targetY) * t;
    sumber.group.rotation.z = targetRotZ * (1 - t);
    await tidur(16);
  }

  sedangAnimasi = false;
}

async function jalankanSatuLangkah() {
  if (!simulasiSiap || sedangAnimasi) return;

  if (langkahSaatIni === 0) {
    await animasiTuang(
      gelasA, gelasC, WARNA_BIRU,
      "<strong>Langkah 1:</strong> Tuangkan air biru dari <strong>Gelas A</strong> ke <strong>Gelas C</strong> (penampung sementara). Sekarang Gelas A kosong."
    );
    langkahSaatIni = 1;
  } else if (langkahSaatIni === 1) {
    await animasiTuang(
      gelasB, gelasA, WARNA_ORANYE,
      "<strong>Langkah 2:</strong> Tuangkan air oranye dari <strong>Gelas B</strong> ke <strong>Gelas A</strong> yang sudah kosong. Sekarang Gelas B kosong."
    );
    langkahSaatIni = 2;
  } else if (langkahSaatIni === 2) {
    await animasiTuang(
      gelasC, gelasB, WARNA_BIRU,
      "<span class='text-success'><strong>Langkah 3 (Selesai!):</strong></span> Tuangkan air biru dari <strong>Gelas C</strong> ke <strong>Gelas B</strong>. Isi Gelas A dan B berhasil ditukar!"
    );
    langkahSaatIni = 3;
  } else {
    const infoEl = document.getElementById("info3d");
    if (infoEl) infoEl.innerHTML = "Simulasi selesai. Klik <strong>Reset</strong> untuk mengulang dari awal.";
  }
}

async function jalankanSimulasiOtomatis() {
  if (!simulasiSiap || sedangAnimasi) return;
  if (langkahSaatIni >= 3) resetGelas();
  while (langkahSaatIni < 3) {
    await jalankanSatuLangkah();
    await tidur(400);
  }
}

function resetGelas() {
  if (!simulasiSiap || sedangAnimasi) return;
  langkahSaatIni = 0;
  streamMesh.visible = false;

  [gelasA, gelasB, gelasC].forEach(g => {
    g.group.position.set(g.posAwalX, -0.3, 0);
    g.group.rotation.z = 0;
    g.liquidMesh.scale.y = 1;
    g.liquidMesh.position.y = -0.25;
  });

  gelasA.liquidMesh.material.color.setHex(WARNA_BIRU);
  gelasA.liquidMesh.visible = true;

  gelasB.liquidMesh.material.color.setHex(WARNA_ORANYE);
  gelasB.liquidMesh.visible = true;

  gelasC.liquidMesh.visible = false;

  const infoEl = document.getElementById("info3d");
  if (infoEl) infoEl.innerHTML = "Kondisi Awal: Gelas A berisi Air Biru, Gelas B berisi Air Oranye, dan Gelas C Kosong.";
}
