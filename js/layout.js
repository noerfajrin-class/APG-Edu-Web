// Mendeteksi apakah halaman sedang dibuka dari dalam folder /materi/ atau dari root
const isInsideMateri = window.location.pathname.includes('/materi/');
const basePath = isInsideMateri ? '../' : './';

// Daftar Menu Bab & Link File HTML-nya
const daftarKurikulum = [
  {
    bab: "1. Pengantar Algoritma & Dasar C",
    deskripsi: "Konsep dasar algoritma, ciri-ciri, flowchart, tipe data, variabel, operator, dan I/O Bahasa C.",
    badge: "Bab 1 • 9 Sub-Bab",
    items: [
      { judul: "1.1 Pengertian Algoritma", file: "materi/materi_1_1_pengertian_algoritma.html" },
      { judul: "1.2 Ciri-Ciri dan Fungsi Algoritma", file: "materi/materi_1_2_ciri_dan_fungsi_algoritma.html" },
      { judul: "1.3 Penulisan Algoritma & Pseudocode", file: "#" },
      { judul: "1.4 Notasi Diagram Alir (Flowchart)", file: "#" },
      { judul: "1.5 Struktur Dasar Bahasa C", file: "#" },
      { judul: "1.6 Variabel & Tipe Data Sederhana", file: "#" }
    ]
  },
  {
    bab: "2. Struktur Proses: Percabangan",
    deskripsi: "Pengambilan keputusan dalam program menggunakan if, if-else, nested if, dan switch-case.",
    badge: "Bab 2 • 5 Sub-Bab",
    items: [
      { judul: "2.1 Sequential & Branch Flow", file: "#" },
      { judul: "2.2 Statement if dan if-else", file: "#" },
      { judul: "2.3 Multi Kondisi (else-if)", file: "#" },
      { judul: "2.4 Seleksi Kasus (switch-case)", file: "#" }
    ]
  },
  {
    bab: "3. Struktur Proses: Perulangan",
    deskripsi: "Iterasi terukur dan bersyarat menggunakan for, while, do-while, break, dan continue.",
    badge: "Bab 3 • 5 Sub-Bab",
    items: [
      { judul: "3.1 Konsep Repetition Flow", file: "#" },
      { judul: "3.2 Perulangan Statement for", file: "#" },
      { judul: "3.3 Perulangan while & do-while", file: "#" }
    ]
  },
  {
    bab: "4. Perulangan Bersarang (Nested Loop)",
    deskripsi: "Mekanisme outer loop dan inner loop untuk membentuk pola deret serta koordinat matriks.",
    badge: "Bab 4 • 3 Sub-Bab",
    items: [
      { judul: "4.1 Mekanisme Nested Loop", file: "#" },
      { judul: "4.2 Pembentukan Pola & Matriks", file: "#" }
    ]
  },
  {
    bab: "5. Tipe Data Larik (Array 1D & 2D)",
    deskripsi: "Penyimpanan data homogen berindeks satu dimensi maupun matriks dua dimensi.",
    badge: "Bab 5 • 4 Sub-Bab",
    items: [
      { judul: "5.1 Pengalamatan Indeks Array", file: "#" },
      { judul: "5.2 Array Satu Dimensi", file: "#" },
      { judul: "5.3 Array Dua Dimensi (Matriks)", file: "#" }
    ]
  },
  {
    bab: "6. Fungsi dan Prosedur",
    deskripsi: "Pemrograman modular dengan fungsi pustaka C dan fungsi buatan sendiri.",
    badge: "Bab 6 • 5 Sub-Bab",
    items: [
      { judul: "6.1 Pengertian Fungsi & Prosedur", file: "#" },
      { judul: "6.2 Fungsi Pustaka (string.h, math.h)", file: "#" },
      { judul: "6.3 Fungsi Rekayasa Buatan Sendiri", file: "#" }
    ]
  },
  {
    bab: "7. Jenis Algoritma (Searching & Sorting)",
    deskripsi: "Paradigma algoritma serta visualisasi pencarian dan pengurutan data.",
    badge: "Bab 7 • 4 Sub-Bab",
    items: [
      { judul: "7.1 Paradigma Algoritma", file: "#" },
      { judul: "7.2 Searching (Sequential & Binary)", file: "#" },
      { judul: "7.3 Sorting (Bubble, Selection, Insertion)", file: "#" }
    ]
  },
  {
    bab: "8. Tipe Data Struktur (Struct)",
    deskripsi: "Pengelompokan beberapa tipe data berbeda menjadi satu kesatuan rekaman.",
    badge: "Bab 8 • 3 Sub-Bab",
    items: [
      { judul: "8.1 Konsep Tipe Data Struct", file: "#" },
      { judul: "8.2 Array of Struct", file: "#" }
    ]
  },
  {
    bab: "9. Tipe Data Pointer & String",
    deskripsi: "Pengalamatan memori heksadesimal, pointer variabel, dan manipulasi string.",
    badge: "Bab 9 • 5 Sub-Bab",
    items: [
      { judul: "9.1 Alamat Memori (& dan *)", file: "#" },
      { judul: "9.2 Aritmatika Pointer pada Array", file: "#" }
    ]
  },
  {
    bab: "10. Linked List (Senarai Berantai)",
    deskripsi: "Struktur data dinamis berbasis Node dan pointer penghubung antar elemen.",
    badge: "Bab 10 • 3 Sub-Bab",
    items: [
      { judul: "10.1 Konsep Node Linked List", file: "#" },
      { judul: "10.2 Operasi Insert & Delete", file: "#" }
    ]
  },
  {
    bab: "11. Tipe Data Stack (Tumpukan)",
    deskripsi: "Prinsip kerja LIFO (Last-In First-Out) dengan operasi Push, Pop, dan Peek.",
    badge: "Bab 11 • 3 Sub-Bab",
    items: [
      { judul: "11.1 Prinsip LIFO pada Stack", file: "#" },
      { judul: "11.2 Praktikum Push & Pop", file: "#" }
    ]
  },
  {
    bab: "12. Tipe Data Queue (Antrean)",
    deskripsi: "Prinsip kerja FIFO (First-In First-Out) dengan operasi Enqueue dan Dequeue.",
    badge: "Bab 12 • 3 Sub-Bab",
    items: [
      { judul: "12.1 Prinsip FIFO pada Queue", file: "#" },
      { judul: "12.2 Praktikum Enqueue & Dequeue", file: "#" }
    ]
  }
];

// Render Navbar & Sidebar Otomatis
document.addEventListener("DOMContentLoaded", () => {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';

  // 1. Render Navbar
  const navContainer = document.getElementById('app-navbar');
  if (navContainer) {
    navContainer.innerHTML = `
      <nav class="navbar navbar-dark navbar-custom sticky-top px-3 py-2">
        <div class="d-flex align-items-center">
          <button class="btn btn-outline-light btn-sm d-lg-none me-2" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileMenu">
            <i class="bi bi-list"></i>
          </button>
          <a class="navbar-brand fw-bold d-flex align-items-center" href="${basePath}index.html">
            <i class="bi bi-box-seam-fill text-info me-2"></i>
            <span>APG-Edu 3D <small class="text-secondary fw-normal d-none sm-inline">| POLMAN</small></span>
          </a>
        </div>
        <div class="d-flex align-items-center gap-2">
          <a href="${basePath}compiler.html" class="btn btn-info btn-sm fw-semibold text-dark">
            <i class="bi bi-terminal-fill me-1"></i> Live Lab Compiler
          </a>
          <span class="text-light small d-none d-md-inline ms-2">
            <i class="bi bi-person-circle text-info me-1"></i> Noer Fajrin
          </span>
        </div>
      </nav>
    `;
  }

  // 2. Render Sidebar
  const sidebarHTML = () => {
    let html = `
      <div class="p-3 border-bottom">
        <a href="${basePath}index.html" class="btn btn-outline-primary btn-sm w-100 fw-semibold ${currentFile === 'index.html' ? 'active' : ''}">
          <i class="bi bi-grid-1x2-fill me-1"></i> Dashboard Materi
        </a>
      </div>
      <div class="sidebar-scroll">
        <div class="accordion accordion-flush" id="sidebarAcc">
    `;

    daftarKurikulum.forEach((babObj, idx) => {
      // Cek apakah salah satu sub-bab di dalam bab ini sedang aktif
      const isBabActive = babObj.items.some(sub => sub.file.endsWith(currentFile));
      const showClass = (isBabActive || (currentFile === 'index.html' && idx === 0)) ? 'show' : '';
      const collapsedClass = showClass ? '' : 'collapsed';

      html += `
        <div class="accordion-item border-bottom">
          <h2 class="accordion-header">
            <button class="accordion-button ${collapsedClass}" type="button" data-bs-toggle="collapse" data-bs-target="#bab_${idx}">
              ${babObj.bab}
            </button>
          </h2>
          <div id="bab_${idx}" class="accordion-collapse collapse ${showClass}" data-bs-parent="#sidebarAcc">
            <div class="accordion-body p-0 py-1">
      `;

      babObj.items.forEach(sub => {
        const isActive = sub.file !== '#' && sub.file.endsWith(currentFile) ? 'active' : '';
        const href = sub.file === '#' ? `javascript:alert('Halaman modul ini sedang disiapkan.')` : `${basePath}${sub.file}`;
        html += `<a href="${href}" class="sub-link ${isActive}">${sub.judul}</a>`;
      });

      html += `</div></div></div>`;
    });

    html += `</div></div>`;
    return html;
  };

  const sideDesktop = document.getElementById('app-sidebar');
  if (sideDesktop) sideDesktop.innerHTML = sidebarHTML();
});