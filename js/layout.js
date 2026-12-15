/* ==========================================================================
   APG-Edu 3D - Layout Dinamis (Navbar, Sidebar Desktop & Mobile Drawer)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const isSubPage = window.location.pathname.includes("/materi/");
  const prefix = isSubPage ? "../" : "";
  const materiPrefix = isSubPage ? "" : "materi/";
  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  // Struktur Kurikulum Lengkap (Bab 1 - Bab 12)
  const kurikulum = [
    {
      id: "bab1",
      judul: "Bab 1: Pengantar Algoritma",
      sub: [
        { nama: "1.1 Pengertian Algoritma", file: "materi_1_1_pengertian_algoritma.html" },
        { nama: "1.2 Ciri & Fungsi Algoritma", file: "materi_1_2_ciri_dan_fungsi_algoritma.html" },
        { nama: "1.3 Pseudocode & Struktur Alur", file: "materi_1_3_pseudocode_dan_alur.html" },
        { nama: "1.4 Flowchart (Diagram Alir)", file: "materi_1_4_flowchart.html" },
        { nama: "1.5 Struktur Dasar Program C", file: "materi_1_5_struktur_dasar_c.html" }
      ]
    },
    {
      id: "bab2",
      judul: "Bab 2: Tipe Data, Variabel & Operator",
      sub: [
        { nama: "2.1 Variabel & Konstanta", file: "materi_2_1_variabel_konstanta.html" },
        { nama: "2.2 Tipe Data Dasar C", file: "materi_2_2_tipe_data.html" },
        { nama: "2.3 Operator Aritmatika & Logika", file: "materi_2_3_operator.html" }
      ]
    },
    {
      id: "bab3",
      judul: "Bab 3: Input & Output Dasar",
      sub: [
        { nama: "3.1 Fungsi printf() & scanf()", file: "materi_3_1_input_output.html" }
      ]
    },
    {
      id: "bab4",
      judul: "Bab 4: Percabangan (Seleksi)",
      sub: [
        { nama: "4.1 Struktur if - else", file: "materi_4_1_if_else.html" },
        { nama: "4.2 Struktur switch - case", file: "materi_4_2_switch_case.html" }
      ]
    },
    {
      id: "bab5",
      judul: "Bab 5: Perulangan (Looping)",
      sub: [
        { nama: "5.1 Perulangan for", file: "materi_5_1_loop_for.html" },
        { nama: "5.2 Perulangan while & do-while", file: "materi_5_2_loop_while.html" }
      ]
    },
    {
      id: "bab6",
      judul: "Bab 6: Array (Larik)",
      sub: [
        { nama: "6.1 Array 1 Dimensi", file: "materi_6_1_array_1d.html" },
        { nama: "6.2 Array 2 Dimensi (Matriks)", file: "materi_6_2_array_2d.html" }
      ]
    },
    {
      id: "bab7",
      judul: "Bab 7: Fungsi & Prosedur",
      sub: [
        { nama: "7.1 Fungsi & Parameter", file: "materi_7_1_fungsi.html" }
      ]
    },
    {
      id: "bab8",
      judul: "Bab 8: String (Teks)",
      sub: [
        { nama: "8.1 Manipulasi String", file: "materi_8_1_string.html" }
      ]
    },
    {
      id: "bab9",
      judul: "Bab 9: Pointer & Memori",
      sub: [
        { nama: "9.1 Konsep Dasar Pointer", file: "materi_9_1_pointer.html" }
      ]
    },
    {
      id: "bab10",
      judul: "Bab 10: Struct (Rekaman)",
      sub: [
        { nama: "10.1 Tipe Data Bentukan Struct", file: "materi_10_1_struct.html" }
      ]
    },
    {
      id: "bab11",
      judul: "Bab 11: Sorting & Searching",
      sub: [
        { nama: "11.1 Bubble Sort & Selection Sort", file: "materi_11_1_sorting.html" },
        { nama: "11.2 Sequential & Binary Search", file: "materi_11_2_searching.html" }
      ]
    },
    {
      id: "bab12",
      judul: "Bab 12: Stack & Queue",
      sub: [
        { nama: "12.1 Struktur Data Stack (LIFO)", file: "materi_12_1_stack.html" },
        { nama: "12.2 Struktur Data Queue (FIFO)", file: "materi_12_2_queue.html" }
      ]
    }
  ];

  // Bangun HTML Menu Accordion
  function buatMenuHTML(suffixId) {
    let accordionItems = kurikulum.map((bab, idx) => {
      // Cek apakah salah satu sub-bab di bab ini sedang dibuka
      const isBabAktif = bab.sub.some(s => s.file === currentFile) || (!isSubPage && idx === 0);
      const collapseId = `collapse-${bab.id}-${suffixId}`;

      const subLinks = bab.sub.map(s => {
        const activeClass = (s.file === currentFile) ? "active" : "";
        return `<a href="${materiPrefix}${s.file}" class="sidebar-link ${activeClass}">${s.nama}</a>`;
      }).join("");

      return `
        <div class="accordion-item">
          <h2 class="accordion-header">
            <button class="accordion-button ${isBabAktif ? "" : "collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#${collapseId}">
              ${bab.judul}
            </button>
          </h2>
          <div id="${collapseId}" class="accordion-collapse collapse ${isBabAktif ? "show" : ""}">
            <div class="accordion-body">
              ${subLinks}
            </div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="p-3 border-bottom bg-light">
        <a href="${prefix}index.html" class="btn btn-sm ${currentFile === "index.html" ? "btn-primary" : "btn-outline-secondary"} w-100 text-start mb-1">
          <i class="bi bi-grid-1x2-fill me-2"></i> Dashboard Kurikulum
        </a>
        <a href="${prefix}compiler.html" class="btn btn-sm ${currentFile === "compiler.html" ? "btn-primary" : "btn-outline-dark"} w-100 text-start">
          <i class="bi bi-terminal-fill me-2"></i> Live Lab Bahasa C
        </a>
      </div>
      <div class="accordion accordion-flush sidebar-accordion">
        ${accordionItems}
      </div>
    `;
  }

  // 1. Suntikkan Navbar & Offcanvas Drawer untuk Tablet/HP
  const navbarEl = document.getElementById("app-navbar");
  if (navbarEl) {
    navbarEl.innerHTML = `
      <nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
        <div class="container-fluid px-3">
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-outline-light btn-sm d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileSidebar" aria-label="Buka Daftar Materi">
              <i class="bi bi-list fs-5"></i>
            </button>
            <a class="navbar-brand fw-bold mb-0 d-flex align-items-center" href="${prefix}index.html">
              <i class="bi bi-cpu-fill text-primary me-2"></i> APG-Edu 3D
            </a>
          </div>
          <span class="navbar-text text-light small d-none d-md-inline">
            Logika & Pemrograman Komputer (Bahasa C)
          </span>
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
});