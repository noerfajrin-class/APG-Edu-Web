/* ==========================================================================
   Halaman Belajar - Layout Dinamis (Header & Footer Fixed, Sidebar Auto-Close)
   ========================================================================== */

const kurikulum = [
  {
    id: "bab1",
    judul: "Bab 1: Pengantar Algoritma",
    deskripsi: "Konsep dasar algoritma, ciri-ciri, pseudocode, flowchart, dan struktur program C.",
    ikon: "bi-diagram-3-fill",
    sub: [
      { nama: "1.1 Pengertian Algoritma", id: "materi_1_1_pengertian_algoritma", tipe: "animasi", modeAnimasi: "3d" },
      { nama: "1.2 Ciri & Fungsi Algoritma", id: "materi_1_2_ciri_dan_fungsi_algoritma" },
      { nama: "1.3 Pseudocode & Struktur Alur", id: "materi_1_3_pseudocode_dan_alur" },
      { nama: "1.4 Flowchart (Diagram Alir)", id: "materi_1_4_flowchart" },
      { nama: "1.5 Struktur Dasar Program C", id: "materi_1_5_struktur_dasar_c", tipe: "compiler" },
      { nama: "1.6 Tugas Bab 1", id: "materi_1_6_tugas_bab1", tipe: "compiler" }
    ]
  },
  {
    id: "bab2",
    judul: "Bab 2: Tipe Data, Variabel & Operator",
    deskripsi: "Penyimpanan memori variabel, konstanta, tipe data dasar C, dan operasi aritmatika/logika.",
    ikon: "bi-box-seam-fill",
    sub: [
      { nama: "2.1 Variabel & Konstanta", id: "materi_2_1_variabel_konstanta", tipe: "animasi", modeAnimasi: "3d" },
      { nama: "2.2 Tipe Data Dasar C", id: "materi_2_2_tipe_data", tipe: "compiler" },
      { nama: "2.3 Operator Aritmatika & Logika", id: "materi_2_3_operator", tipe: "compiler" }
    ]
  },
  {
    id: "bab3",
    judul: "Bab 3: Input & Output Dasar",
    deskripsi: "Interaksi pengguna dengan program melalui fungsi standar printf() dan scanf().",
    ikon: "bi-arrow-left-right",
    sub: [
      { nama: "3.1 Fungsi printf() & scanf()", id: "materi_3_1_input_output", tipe: "compiler" }
    ]
  },
  {
    id: "bab4",
    judul: "Bab 4: Percabangan (Seleksi)",
    deskripsi: "Pengambilan keputusan logis menggunakan struktur kondisi if-else dan switch-case.",
    ikon: "bi-signpost-split-fill",
    sub: [
      { nama: "4.1 Struktur if - else", id: "materi_4_1_if_else", tipe: "compiler" },
      { nama: "4.2 Struktur switch - case", id: "materi_4_2_switch_case", tipe: "compiler" }
    ]
  },
  {
    id: "bab5",
    judul: "Bab 5: Perulangan (Looping)",
    deskripsi: "Eksekusi instruksi berulang secara efisien dengan for, while, dan do-while.",
    ikon: "bi-arrow-repeat",
    sub: [
      { nama: "5.1 Perulangan for", id: "materi_5_1_loop_for", tipe: "compiler" },
      { nama: "5.2 Perulangan while & do-while", id: "materi_5_2_loop_while", tipe: "compiler" }
    ]
  },
  {
    id: "bab6",
    judul: "Bab 6: Array (Larik)",
    deskripsi: "Struktur penyimpanan kumpulan data bertipe sama dalam indeks 1 dimensi dan matriks 2 dimensi.",
    ikon: "bi-grid-3x3-gap-fill",
    sub: [
      { nama: "6.1 Array 1 Dimensi", id: "materi_6_1_array_1d", tipe: "compiler" },
      { nama: "6.2 Array 2 Dimensi (Matriks)", id: "materi_6_2_array_2d", tipe: "compiler" }
    ]
  },
  {
    id: "bab7",
    judul: "Bab 7: Fungsi & Prosedur",
    deskripsi: "Pemrograman modular dengan membagi program menjadi fungsi dan pengiriman parameter.",
    ikon: "bi-puzzle-fill",
    sub: [
      { nama: "7.1 Fungsi & Parameter", id: "materi_7_1_fungsi", tipe: "compiler" }
    ]
  },
  {
    id: "bab8",
    judul: "Bab 8: String (Teks)",
    deskripsi: "Pengolahan rangkaian karakter (char array) dan fungsi manipulasi teks standar.",
    ikon: "bi-fonts",
    sub: [
      { nama: "8.1 Manipulasi String", id: "materi_8_1_string", tipe: "compiler" }
    ]
  },
  {
    id: "bab9",
    judul: "Bab 9: Pointer & Memori",
    deskripsi: "Visualisasi alamat memori RAM dan penggunaan variabel penunjuk (pointer).",
    ikon: "bi-cursor-fill",
    sub: [
      { nama: "9.1 Konsep Dasar Pointer", id: "materi_9_1_pointer", tipe: "animasi", modeAnimasi: "3d" }
    ]
  },
  {
    id: "bab10",
    judul: "Bab 10: Struct (Rekaman)",
    deskripsi: "Mengelompokkan berbagai tipe data yang berbeda ke dalam satu tipe data bentukan.",
    ikon: "bi-card-list",
    sub: [
      { nama: "10.1 Tipe Data Bentukan Struct", id: "materi_10_1_struct", tipe: "compiler" }
    ]
  },
  {
    id: "bab11",
    judul: "Bab 11: Sorting & Searching",
    deskripsi: "Algoritma pengurutan data (Bubble & Selection Sort) serta pencarian (Sequential & Binary).",
    ikon: "bi-sort-numeric-down",
    sub: [
      { nama: "11.1 Bubble Sort & Selection Sort", id: "materi_11_1_sorting" },
      { nama: "11.2 Sequential & Binary Search", id: "materi_11_2_searching", tipe: "compiler" }
    ]
  },
  {
    id: "bab12",
    judul: "Bab 12: Stack & Queue",
    deskripsi: "Simulasi struktur data tumpukan (LIFO) dan antrean (FIFO) secara visual.",
    ikon: "bi-layers-fill",
    sub: [
      { nama: "12.1 Struktur Data Stack (LIFO)", id: "materi_12_1_stack", tipe: "animasi", modeAnimasi: "3d" },
      { nama: "12.2 Struktur Data Queue (FIFO)", id: "materi_12_2_queue", tipe: "animasi", modeAnimasi: "3d" }
    ]
  },
  {
    id: "bab13",
    judul: "Bab 13: Linked List",
    deskripsi: "Struktur data dinamis yang menghubungkan node menggunakan pointer.",
    ikon: "bi-link-45deg",
    sub: [
      { nama: "13.1 Single Linked List", id: "materi_13_1_singly_linked_list", tipe: ["animasi", "compiler"], modeAnimasi: "3d" },
      { nama: "13.2 Double Linked List", id: "materi_13_2_doubly_linked_list", tipe: ["animasi", "compiler"], modeAnimasi: "3d" }
    ]
  }
];

function cariSubBab(materiId) {
  for (let i = 0; i < kurikulum.length; i++) {
    const bab = kurikulum[i];
    const subIdx = bab.sub.findIndex(s => s.id === materiId);
    if (subIdx !== -1) {
      return {
        bab,
        babIndex: i,
        sub: bab.sub[subIdx],
        subIndex: subIdx
      };
    }
  }
  return null;
}

function getBadgeTipeMateri(sub) {
  if (!sub || !sub.tipe) return "";
  const tipeList = Array.isArray(sub.tipe) ? sub.tipe : [sub.tipe];
  const badges = [];

  if (tipeList.includes("animasi")) {
    const label = sub.modeAnimasi === "2d" ? "2D" : "3D";
    badges.push(`<span class="badge bg-primary-subtle text-primary tipe-badge">${label}</span>`);
  }
  if (tipeList.includes("compiler")) {
    badges.push(`<span class="badge bg-success-subtle text-success tipe-badge">Lab</span>`);
  }
  if (tipeList.includes("fulltext")) {
    badges.push(`<span class="badge bg-secondary-subtle text-secondary tipe-badge">Teori</span>`);
  }
  return badges.length ? `<span class="ms-auto d-inline-flex gap-1 flex-shrink-0">${badges.join("")}</span>` : "";
}

function getMateriUrl(materiId, prefix = "") {
  return `${prefix}materi.html?id=${encodeURIComponent(materiId)}`;
}

document.addEventListener("DOMContentLoaded", function () {
  const isLegacySubPage = window.location.pathname.includes("/materi/");
  const prefix = isLegacySubPage ? "../" : "";
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const urlParams = new URLSearchParams(window.location.search);
  const currentMateriId = currentFile === "materi.html"
    ? (urlParams.get("id") || kurikulum[0].sub[0].id)
    : (isLegacySubPage ? currentFile.replace(/\.html$/i, "") : "");

  function buatMenuHTML(suffixId) {
    const parentId = `accordion-${suffixId}`;

    let accordionItems = kurikulum.map((bab, idx) => {
      const isBabAktif = bab.sub.some(s => s.id === currentMateriId) || (!currentMateriId && idx === 0);
      const collapseId = `collapse-${bab.id}-${suffixId}`;

      const subLinks = bab.sub.map(s => {
        const activeClass = (s.id === currentMateriId) ? "active" : "";
        return `
          <a href="${getMateriUrl(s.id, prefix)}" class="sidebar-link d-flex align-items-center gap-1 ${activeClass}">
            <span class="text-truncate">${s.nama}</span>
            ${activeClass ? "" : getBadgeTipeMateri(s)}
          </a>
        `;
      }).join("");

      return `
        <div class="accordion-item">
          <h2 class="accordion-header">
            <button class="accordion-button ${isBabAktif ? "" : "collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#${collapseId}">
              ${bab.judul}
            </button>
          </h2>
          <div id="${collapseId}" class="accordion-collapse collapse ${isBabAktif ? "show" : ""}" data-bs-parent="#${parentId}">
            <div class="accordion-body">
              ${subLinks}
            </div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="p-3 border-bottom bg-light">
        <a href="${prefix}index.html" class="btn btn-sm ${currentFile === "index.html" ? "btn-primary" : "btn-outline-secondary"} w-100 text-start">
          <i class="bi bi-grid-1x2-fill me-2"></i> Materi
        </a>
      </div>
      <div class="accordion accordion-flush sidebar-accordion" id="${parentId}">
        ${accordionItems}
      </div>
    `;
  }

  // 1. Suntikkan Navbar Fixed-Top & Offcanvas Drawer
  const navbarEl = document.getElementById("app-navbar");
  if (navbarEl) {
    const isCompilerActive = currentFile === "compiler.html";
    const isFlowchartActive = currentFile === "flowchart.html";
    navbarEl.innerHTML = `
      <nav class="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-sm">
        <div class="container-fluid px-3">
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-outline-light btn-sm d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileSidebar" aria-label="Buka Daftar Materi">
              <i class="bi bi-list fs-5"></i>
            </button>
            <a class="navbar-brand fw-bold mb-0 d-flex align-items-center" href="${prefix}index.html">
              <i class="bi bi-cpu-fill text-primary me-2"></i><span class="d-sm-none">APG</span><span class="d-none d-sm-inline">Halaman Belajar</span>
            </a>
          </div>
          <div class="d-flex align-items-center gap-2">
            <a href="${prefix}flowchart.html" class="btn btn-sm ${isFlowchartActive ? "btn-primary" : "btn-outline-light"} d-flex align-items-center" title="Live Flow Chart">
              <i class="bi bi-diagram-3-fill me-sm-1"></i>
              <span class="d-sm-none">Flowchart</span><span class="d-none d-sm-inline">Live Flow Chart</span>
            </a>
            <a href="${prefix}compiler.html" class="btn btn-sm ${isCompilerActive ? "btn-primary" : "btn-outline-light"} d-flex align-items-center" title="Live Code Compiler">
              <i class="bi bi-terminal-fill me-sm-1"></i>
              <span class="d-sm-none">Compiler</span><span class="d-none d-sm-inline">Live Code Compiler</span>
            </a>
            <span class="navbar-text text-light small d-none d-md-inline border-start border-secondary ps-3 ms-1">
              Noer Fajrin
            </span>
          </div>
        </div>
      </nav>

      <!-- Drawer Sidebar untuk Layar Kecil (< 992px) -->
      <div class="offcanvas offcanvas-start" tabindex="-1" id="mobileSidebar" style="width: 290px;">
        <div class="offcanvas-header bg-dark text-white">
          <h6 class="offcanvas-title fw-bold mb-0">
            <i class="bi bi-journal-code text-primary me-2"></i> Daftar Materi Kuliah
          </h6>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Tutup"></button>
        </div>
        <div class="offcanvas-body p-0">
          ${buatMenuHTML("mobile")}
        </div>
      </div>
    `;
  }

  // 2. Suntikkan Sidebar Desktop (>= 992px)
  const sidebarEl = document.getElementById("app-sidebar");
  if (sidebarEl) {
    sidebarEl.innerHTML = buatMenuHTML("desktop");
  }

  // 3. Render Otomatis Grid Card Bab di Dashboard (jika sedang membuka index.html)
  const dashboardGridEl = document.getElementById("dashboard-grid");
  if (dashboardGridEl) {
    dashboardGridEl.innerHTML = kurikulum.map((bab) => {
      const linkPertama = getMateriUrl(bab.sub[0].id);
      const daftarSubHTML = bab.sub.map(s => `
        <li>
          <a href="${getMateriUrl(s.id)}" class="text-decoration-none text-secondary d-flex align-items-center gap-1 py-1 small">
            <i class="bi bi-play-circle text-primary me-1 flex-shrink-0"></i>
            <span class="text-truncate">${s.nama}</span>
            ${getBadgeTipeMateri(s)}
          </a>
        </li>
      `).join("");

      return `
        <div class="col-12 col-md-6 col-xl-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body d-flex flex-column p-4">
              <div class="d-flex align-items-center gap-2 mb-2">
                <span class="badge bg-primary-subtle text-primary p-2 rounded-3">
                  <i class="bi ${bab.ikon || 'bi-journal-text'} fs-5"></i>
                </span>
                <h6 class="fw-bold mb-0 text-dark">${bab.judul}</h6>
              </div>
              <p class="small text-muted mb-3">${bab.deskripsi || ''}</p>
              <ul class="list-unstyled mb-3 border-top pt-2">
                ${daftarSubHTML}
              </ul>
              <div class="mt-auto">
                <a href="${linkPertama}" class="btn btn-outline-primary btn-sm w-100 fw-semibold">
                  Mulai Belajar <i class="bi bi-arrow-right ms-1"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // 4. Suntikkan Footer Fixed-Bottom ("made by Noer Fajrin")
  const footerHTML = `
    <footer class="app-footer fixed-bottom py-2 px-4 text-center shadow-sm">
      <div class="container-fluid">
        <span class="fw-semibold text-dark">made by <span class="text-primary">Noer Fajrin</span></span>
      </div>
    </footer>
  `;

  const footerEl = document.getElementById("app-footer");
  if (footerEl) {
    footerEl.innerHTML = footerHTML;
  } else {
    document.body.insertAdjacentHTML("beforeend", footerHTML);
  }
});
