/* ==========================================================================
   Halaman Belajar - Mesin Navigasi Slide Materi & Komponen Pendukung
   ========================================================================== */

let slideAktif = 0;

function renderSlide() {
  if (typeof daftarSlide === "undefined" || !Array.isArray(daftarSlide)) return;

  const kontenEl = document.getElementById("kontenSlide");
  const indikatorEl = document.getElementById("indikatorSlide");
  const btnPrev = document.getElementById("btnPrevSlide");
  const btnNext = document.getElementById("btnNextSlide");
  const dotsEl = document.getElementById("dotsContainer");

  if (kontenEl) kontenEl.innerHTML = daftarSlide[slideAktif].html;
  if (indikatorEl) indikatorEl.innerText = `Bagian ${slideAktif + 1} dari ${daftarSlide.length}`;
  if (btnPrev) btnPrev.disabled = (slideAktif === 0);

  if (btnNext) {
    if (slideAktif === daftarSlide.length - 1) {
      btnNext.innerHTML = `<i class="bi bi-check-circle me-1"></i> Selesai`;
      btnNext.className = "btn btn-success btn-sm px-3";
    } else {
      btnNext.innerHTML = `Selanjutnya <i class="bi bi-chevron-right ms-1"></i>`;
      btnNext.className = "btn btn-primary btn-sm px-3";
    }
  }

  if (dotsEl) {
    let dotsHTML = "";
    for (let i = 0; i < daftarSlide.length; i++) {
      dotsHTML += `<span class="step-dot ${i === slideAktif ? "active" : ""}" onclick="lompatSlide(${i})" title="Bagian ${i + 1}"></span>`;
    }
    dotsEl.innerHTML = dotsHTML;
  }
}

function gantiSlide(arah) {
  if (typeof daftarSlide === "undefined") return;
  const baru = slideAktif + arah;
  if (baru >= 0 && baru < daftarSlide.length) {
    slideAktif = baru;
    renderSlide();
  }
}

function lompatSlide(idx) {
  slideAktif = idx;
  renderSlide();
}

// Toggle Tampilkan / Sembunyikan Panel Simulasi 3D (Khusus Layout Tipe 1)
function toggleSimulasi3D() {
  const panel = document.getElementById("panelSimulasi3D");
  const btn = document.getElementById("btnToggleSimulasi");
  if (!panel || !btn) return;

  const sedangTersembunyi = panel.classList.contains("d-none");

  if (sedangTersembunyi) {
    panel.classList.remove("d-none");
    btn.innerHTML = `<i class="bi bi-eye-slash me-1"></i> Sembunyikan Simulasi 3D`;
    btn.className = "btn btn-outline-primary px-4";
    if (typeof sesuaikanUkuranCanvas3D === "function") {
      sesuaikanUkuranCanvas3D();
    }
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else {
    panel.classList.add("d-none");
    btn.innerHTML = `<i class="bi bi-box-seam me-1"></i> Tampilkan Simulasi 3D`;
    btn.className = "btn btn-primary px-4 shadow-sm";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  renderSlide();
});