/* ==========================================================================
   Halaman Belajar - Mesin Materi Dinamis & Panel Kondisional
   Mendukung pola:
   - "animasi"  (2D Canvas/SVG atau 3D Three.js)
   - "compiler" (Live Lab OneCompiler C / Python)
   - "fulltext" (Materi teori/rumus penuh tanpa panel bawah)
   - kombinasi  (contoh: tipe: ["animasi", "compiler"])
   ========================================================================== */

const THREE_CDN_URL = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";

let slideAktif = 0;
let activeConfig = {};
let activeSlides = [];
let animasiSudahDiinisialisasi = false;
let compilerSudahDimuat = false;
let threeLoadPromise = null;

function normalisasiTipe(config, subMeta) {
  const sumber = config?.tipe || config?.panel || subMeta?.tipe || "fulltext";
  const mentah = Array.isArray(sumber)
    ? sumber
    : String(sumber).split("+").map(t => t.trim().toLowerCase()).filter(Boolean);

  const hasil = mentah.filter(t => t === "animasi" || t === "compiler");
  if (hasil.length === 0) return ["fulltext"];
  return [...new Set(hasil)];
}

function getSlidesAktif() {
  if (Array.isArray(activeSlides) && activeSlides.length > 0) return activeSlides;
  if (typeof daftarSlide !== "undefined" && Array.isArray(daftarSlide)) return daftarSlide;
  if (Array.isArray(window.daftarSlide)) return window.daftarSlide;
  return [];
}

function getMateriConfigAktif() {
  if (typeof materiConfig !== "undefined" && materiConfig && typeof materiConfig === "object") {
    return materiConfig;
  }
  if (window.materiConfig && typeof window.materiConfig === "object") {
    return window.materiConfig;
  }
  return {};
}

function renderSlide() {
  const slides = getSlidesAktif();
  if (!slides.length) return;

  const kontenEl = document.getElementById("kontenSlide");
  const indikatorEl = document.getElementById("indikatorSlide");
  const btnPrev = document.getElementById("btnPrevSlide");
  const btnNext = document.getElementById("btnNextSlide");
  const dotsEl = document.getElementById("dotsContainer");

  if (kontenEl) kontenEl.innerHTML = slides[slideAktif].html;
  if (indikatorEl) indikatorEl.innerText = `Bagian ${slideAktif + 1} dari ${slides.length}`;
  if (btnPrev) btnPrev.disabled = (slideAktif === 0);

  if (btnNext) {
    if (slideAktif === slides.length - 1) {
      btnNext.innerHTML = `<i class="bi bi-check-circle me-1"></i> Selesai`;
      btnNext.className = "btn btn-success btn-sm px-3";
    } else {
      btnNext.innerHTML = `Selanjutnya <i class="bi bi-chevron-right ms-1"></i>`;
      btnNext.className = "btn btn-primary btn-sm px-3";
    }
  }

  if (dotsEl) {
    let dotsHTML = "";
    for (let i = 0; i < slides.length; i++) {
      dotsHTML += `<button class="step-dot ${i === slideAktif ? "active" : ""}" onclick="lompatSlide(${i})" title="Bagian ${i + 1}" aria-current="${i === slideAktif ? 'step' : 'false'}"></button>`;
    }
    dotsEl.innerHTML = dotsHTML;
  }
}

function gantiSlide(arah) {
  const slides = getSlidesAktif();
  if (!slides.length) return;
  const baru = slideAktif + arah;
  if (baru === slides.length) window.location.assign("index.html");
  else if (baru >= 0 && baru < slides.length) lompatSlide(baru);
}

function lompatSlide(idx) {
  slideAktif = idx;
  renderSlide();
  const card = document.getElementById("materiCard");
  if (card && window.innerWidth < 768 && card.getBoundingClientRect().top < 0) {
    card.scrollIntoView({ block: "start" });
  }
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Gagal memuat script: ${src}`));
    document.body.appendChild(s);
  });
}

function ensureThreeLoaded() {
  if (typeof THREE !== "undefined") return Promise.resolve();
  if (!threeLoadPromise) {
    threeLoadPromise = loadScript(THREE_CDN_URL);
  }
  return threeLoadPromise;
}

function getCompilerEmbedUrl(lang) {
  const target = lang === "python" ? "python" : "c";
  return `https://onecompiler.com/embed/${target}?hideNew=true&hideTitle=true&theme=dark`;
}

function setCompilerPanelLang(lang) {
  const frame = document.getElementById("materiCompilerFrame");
  const btnC = document.getElementById("btnCompilerC");
  const btnPy = document.getElementById("btnCompilerPy");
  if (!frame) return;

  frame.src = getCompilerEmbedUrl(lang);
  compilerSudahDimuat = true;

  if (btnC && btnPy) {
    if (lang === "python") {
      btnPy.className = "btn btn-primary btn-sm active";
      btnC.className = "btn btn-outline-primary btn-sm";
    } else {
      btnC.className = "btn btn-primary btn-sm active";
      btnPy.className = "btn btn-outline-primary btn-sm";
    }
  }
}

function bangunHTMLTombolKontrol(kontrolList) {
  if (!Array.isArray(kontrolList) || kontrolList.length === 0) return "";
  return kontrolList.map(k => {
    const variant = k.variant || "btn-primary";
    const icon = k.icon ? `<i class="bi ${k.icon} me-1"></i>` : "";
    const handler = k.onClick ? `onclick="${k.onClick}"` : "";
    return `<button type="button" class="btn ${variant} btn-sm" ${handler}>${icon}${k.label}</button>`;
  }).join("");
}

function renderPanelEkstra(tipeList, config, subMeta) {
  const kontenEl = document.getElementById("kontenSlide");
  const container = document.getElementById("panelEkstraContainer");
  if (!container) return;

  const isFullText = tipeList.length === 1 && tipeList[0] === "fulltext";

  if (kontenEl) {
    kontenEl.classList.toggle("slide-box-full", isFullText);
    kontenEl.classList.toggle("slide-box", !isFullText);
  }

  if (isFullText) {
    container.innerHTML = "";
    container.classList.add("d-none");
    return;
  }

  const hasAnimasi = tipeList.includes("animasi");
  const hasCompiler = tipeList.includes("compiler");
  const modeAnimasi = config.animasi?.mode || config.modeAnimasi || subMeta?.modeAnimasi || "3d";
  const labelMode = modeAnimasi === "2d" ? "2D" : "3D";

  const tombolHTML = [];
  const panelHTML = [];

  if (hasAnimasi) {
    const animCfg = config.animasi || {};
    const judulAnim = animCfg.judul || config.judulPanel || `Simulasi Interaktif ${labelMode}`;
    const infoAwal = animCfg.infoAwal || config.infoAwal || "";
    const ikonAnim = modeAnimasi === "2d" ? "bi-easel-fill" : "bi-box-seam";
    const kontrolHTML = bangunHTMLTombolKontrol(animCfg.kontrol || config.kontrol);
    const infoId = modeAnimasi === "2d" ? "infoAnimasi" : "info3d";

    const stageHTML = animCfg.stageHtml
      ? animCfg.stageHtml
      : (modeAnimasi === "2d"
        ? `<div id="canvas-2d"></div>`
        : `<div id="canvas-3d"></div>`);

    tombolHTML.push(`
      <button id="btnToggleSimulasi" type="button" class="btn btn-primary px-4 shadow-sm" onclick="toggleSimulasi3D()">
        <i class="bi ${ikonAnim} me-1"></i> Tampilkan Simulasi ${labelMode}
      </button>
    `);

    panelHTML.push(`
      <div id="panelSimulasi3D" class="card border-0 shadow-sm mt-3 d-none">
        <div class="card-header bg-white py-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span class="fw-bold"><i class="bi ${ikonAnim} text-primary me-2"></i>${judulAnim}</span>
          <div class="d-flex flex-wrap gap-2">${kontrolHTML}</div>
        </div>
        <div class="card-body">
          ${stageHTML}
          ${infoAwal ? `<div id="${infoId}" class="alert alert-primary mt-3 mb-0 py-2 small text-center fw-semibold">${infoAwal}</div>` : ""}
        </div>
      </div>
    `);
  }

  if (hasCompiler) {
    const compCfg = config.compiler || {};
    const bahasaDefault = compCfg.bahasaDefault || config.bahasaDefault || "c";
    const judulComp = compCfg.judul || "Live Lab Compiler (Bahasa C / Python)";
    const instruksi = compCfg.instruksi || "";
    const tinggi = compCfg.height || "480px";

    tombolHTML.push(`
      <button id="btnToggleCompiler" type="button" class="btn btn-success px-4 shadow-sm" onclick="toggleCompilerPanel()">
        <i class="bi bi-terminal-fill me-1"></i> Tampilkan Live Lab Compiler
      </button>
    `);

    panelHTML.push(`
      <div id="panelCompiler" class="card border-0 shadow-sm mt-3 d-none">
        <div class="card-header bg-white py-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div>
            <span class="fw-bold"><i class="bi bi-terminal-fill text-success me-2"></i>${judulComp}</span>
            <div class="small text-muted">Kode panjang otomatis bisa di-scroll di dalam editor. Tekan <strong>RUN</strong> untuk menjalankan.</div>
          </div>
          <div class="d-flex flex-wrap align-items-center gap-2">
            <div class="btn-group">
              <button id="btnCompilerC" type="button" class="btn ${bahasaDefault === "python" ? "btn-outline-primary" : "btn-primary active"} btn-sm" onclick="setCompilerPanelLang('c')">Bahasa C</button>
              <button id="btnCompilerPy" type="button" class="btn ${bahasaDefault === "python" ? "btn-primary active" : "btn-outline-primary"} btn-sm" onclick="setCompilerPanelLang('python')">Python</button>
            </div>
            <button id="btnResizePanelCompiler" type="button" class="btn btn-outline-secondary btn-sm" onclick="toggleTinggiCompilerPanel()" title="Perpanjang atau kembalikan tinggi editor">
              <i class="bi bi-arrows-expand me-1"></i>Perpanjang
            </button>
          </div>
        </div>
        <div class="card-body p-3">
          ${instruksi ? `<div class="alert alert-primary py-2 small mb-3">${instruksi}</div>` : ""}
          <div id="materiCompilerWrapper" class="compiler-wrapper compiler-wrapper-panel" data-default-height="${tinggi}" style="height: ${tinggi};">
            <iframe id="materiCompilerFrame" data-lang="${bahasaDefault}" scrolling="yes"></iframe>
          </div>
        </div>
      </div>
    `);
  }

  container.innerHTML = `
    <div class="d-flex justify-content-center flex-wrap align-items-center gap-2 my-3">
      ${tombolHTML.join("")}
    </div>
    ${panelHTML.join("")}
  `;
  container.classList.remove("d-none");
}

async function toggleSimulasi3D() {
  const panel = document.getElementById("panelSimulasi3D");
  const btn = document.getElementById("btnToggleSimulasi");
  if (!panel || !btn) return;

  const modeAnimasi = activeConfig.animasi?.mode || activeConfig.modeAnimasi || "3d";
  const labelMode = modeAnimasi === "2d" ? "2D" : "3D";
  const ikonAnim = modeAnimasi === "2d" ? "bi-easel-fill" : "bi-box-seam";
  const sedangTersembunyi = panel.classList.contains("d-none");

  if (sedangTersembunyi) {
    panel.classList.remove("d-none");
    btn.innerHTML = `<i class="bi bi-eye-slash me-1"></i> Sembunyikan Simulasi ${labelMode}`;
    btn.className = "btn btn-outline-primary px-4";

    if (!animasiSudahDiinisialisasi) {
      try {
        if (modeAnimasi === "3d") {
          await ensureThreeLoaded();
        }
        const initFn = activeConfig.animasi?.init
          || activeConfig.init
          || (typeof initSimulasi === "function" ? initSimulasi : null);
        if (typeof initFn === "function") {
          await initFn();
        }
        animasiSudahDiinisialisasi = true;
      } catch (err) {
        console.error(err);
        const infoEl = document.getElementById("info3d") || document.getElementById("infoAnimasi");
        if (infoEl) {
          infoEl.className = "alert alert-danger mt-3 mb-0 py-2 small text-center";
          infoEl.innerText = "Gagal memuat library simulasi. Periksa koneksi internet Anda.";
        }
      }
    }

    if (typeof sesuaikanUkuranCanvas3D === "function") {
      sesuaikanUkuranCanvas3D();
    }
    if (typeof sesuaikanUkuranCanvas2D === "function") {
      sesuaikanUkuranCanvas2D();
    }
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else {
    panel.classList.add("d-none");
    btn.innerHTML = `<i class="bi ${ikonAnim} me-1"></i> Tampilkan Simulasi ${labelMode}`;
    btn.className = "btn btn-primary px-4 shadow-sm";
  }
}

function toggleTinggiCompilerPanel() {
  const wrap = document.getElementById("materiCompilerWrapper");
  const btn = document.getElementById("btnResizePanelCompiler");
  if (!wrap || !btn) return;
  const isTall = wrap.classList.toggle("compiler-tall");
  wrap.style.height = isTall ? "" : (wrap.getAttribute("data-default-height") || "");
  btn.innerHTML = isTall
    ? `<i class="bi bi-arrows-collapse me-1"></i>Normal`
    : `<i class="bi bi-arrows-expand me-1"></i>Perpanjang`;
}

function toggleCompilerPanel() {
  const panel = document.getElementById("panelCompiler");
  const btn = document.getElementById("btnToggleCompiler");
  const frame = document.getElementById("materiCompilerFrame");
  if (!panel || !btn) return;

  const sedangTersembunyi = panel.classList.contains("d-none");

  if (sedangTersembunyi) {
    panel.classList.remove("d-none");
    btn.innerHTML = `<i class="bi bi-eye-slash me-1"></i> Sembunyikan Live Lab Compiler`;
    btn.className = "btn btn-outline-success px-4";

    if (frame && !compilerSudahDimuat) {
      const lang = frame.getAttribute("data-lang") || "c";
      setCompilerPanelLang(lang);
    }
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else {
    panel.classList.add("d-none");
    btn.innerHTML = `<i class="bi bi-terminal-fill me-1"></i> Tampilkan Live Lab Compiler`;
    btn.className = "btn btn-success px-4 shadow-sm";
  }
}

function tampilkanMateriKosong(judul, pesan) {
  const card = document.getElementById("materiCard");
  const panel = document.getElementById("panelEkstraContainer");
  const kosong = document.getElementById("materiKosong");
  const kosongJudul = document.getElementById("materiKosongJudul");
  const kosongPesan = document.getElementById("materiKosongPesan");

  if (card) card.classList.add("d-none");
  if (panel) panel.classList.add("d-none");
  if (kosong) kosong.classList.remove("d-none");
  if (kosongJudul && judul) kosongJudul.innerText = judul;
  if (kosongPesan && pesan) kosongPesan.innerText = pesan;
}

function updateHeaderMateri(meta, config) {
  const badgeBab = document.getElementById("badgeBab");
  const badgeTipe = document.getElementById("badgeTipeMateri");
  const judulEl = document.getElementById("judulMateri");

  const babLabel = meta?.bab
    ? `${meta.bab.judul.split(":")[0]} • Sub-Bab ${meta.sub.nama.split(" ")[0]}`
    : (config.badgeBab || "Materi");
  const judul = meta?.sub?.nama || config.judul || "Materi Belajar";

  if (badgeBab) badgeBab.innerText = babLabel;
  if (judulEl) judulEl.innerText = judul;
  document.title = `${judul} | Halaman Belajar`;

  if (badgeTipe && typeof getBadgeTipeMateri === "function") {
    const tipeGabung = {
      tipe: normalisasiTipe(config, meta?.sub),
      modeAnimasi: config.animasi?.mode || config.modeAnimasi || meta?.sub?.modeAnimasi
    };
    badgeTipe.innerHTML = getBadgeTipeMateri(tipeGabung);
  }
}

async function initHalamanMateriDinamis() {
  const materiCard = document.getElementById("materiCard");
  if (!materiCard) return; // Bukan halaman template materi.html

  const urlParams = new URLSearchParams(window.location.search);
  const rawId = urlParams.get("id") || (typeof kurikulum !== "undefined" ? kurikulum[0].sub[0].id : "");
  const isValidId = /^[a-zA-Z0-9_]+$/.test(rawId);

  if (!isValidId) {
    tampilkanMateriKosong("ID Materi Tidak Valid", "Silakan pilih salah satu materi melalui menu di sidebar atau dashboard.");
    return;
  }

  const meta = typeof cariSubBab === "function" ? cariSubBab(rawId) : null;
  if (meta) {
    updateHeaderMateri(meta, {});
  }

  try {
    await loadScript(`component_materi/${rawId}.js`);
  } catch (err) {
    const namaSub = meta?.sub?.nama || rawId;
    tampilkanMateriKosong(
      `${namaSub} — Segera Hadir`,
      `File konten component_materi/${rawId}.js belum tersedia. Silakan kembali ke dashboard atau coba Live Lab Compiler.`
    );
    return;
  }

  activeConfig = getMateriConfigAktif();
  activeSlides = getSlidesAktif();

  if (!activeSlides.length) {
    tampilkanMateriKosong("Konten Materi Kosong", "Tambahkan array daftarSlide pada file component materi untuk menampilkan slide.");
    return;
  }

  const tipeList = normalisasiTipe(activeConfig, meta?.sub);
  updateHeaderMateri(meta, activeConfig);
  renderPanelEkstra(tipeList, activeConfig, meta?.sub);
  slideAktif = 0;
  renderSlide();
}

document.addEventListener("DOMContentLoaded", function () {
  const isTemplateDinamis = Boolean(document.getElementById("panelEkstraContainer"));
  if (isTemplateDinamis) {
    initHalamanMateriDinamis();
  } else {
    // Fallback untuk halaman statis lama jika masih ada
    renderSlide();
  }
});
