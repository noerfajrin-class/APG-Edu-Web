# APG-Edu-Web

Media belajar interaktif untuk mata kuliah **Logika & Pemrograman Komputer (Bahasa C)** menggunakan HTML, CSS, Bootstrap 5, dan JavaScript statis (tanpa build step).

## Struktur Proyek

```text
APG-Edu-Web/
├── index.html                  # Dashboard utama (Bab 1–12)
├── materi.html                 # Template dinamis materi (?id=...)
├── flowchart.html              # Live Flow Chart editor + export PDF (Nama, NIM, Kelas)
├── compiler.html               # Halaman Live Lab Compiler (C / Python)
├── css/
│   └── style.css               # Tema hijau tosca & styling komponen
├── js/
│   ├── layout.js               # Data kurikulum, navbar, sidebar, dashboard, footer
│   ├── materi-engine.js        # Mesin slide & panel kondisional (animasi 2D/3D, compiler, fulltext)
│   └── flowchart-editor.js     # Editor flowchart SVG interaktif & ekspor PDF (jsPDF)
└── component_materi/
    └── materi_1_1_pengertian_algoritma.js
```

## Menambah Materi Baru (Pola Kondisional)

Cukup buat **1 file JS** di `component_materi/<id>.js` yang sesuai dengan `id` pada `kurikulum` di `js/layout.js`, lalu definisikan `materiConfig` dan `daftarSlide`.

### 1. Materi + Simulasi 2D / 3D (`tipe: "animasi"`)

```js
const materiConfig = {
  tipe: "animasi",
  modeAnimasi: "3d", // "2d" atau "3d"
  animasi: {
    mode: "3d",
    judul: "Simulasi ...",
    infoAwal: "Deskripsi kondisi awal...",
    kontrol: [
      { label: "Putar", icon: "bi-play-fill", variant: "btn-primary", onClick: "jalankan()" }
    ],
    init: initSimulasi
  }
};
```

Untuk mode `"3d"`, library Three.js dimuat otomatis saat panel simulasi pertama kali dibuka.

### 2. Materi + Live Lab Compiler (`tipe: "compiler"`)

```js
const materiConfig = {
  tipe: "compiler",
  compiler: {
    judul: "Praktik: printf() & scanf()",
    bahasaDefault: "c", // "c" atau "python"
    instruksi: "Coba ubah nilai variabel lalu tekan RUN."
  }
};
```

### 3. Materi Full Text / Teori & Rumus (`tipe: "fulltext"`)

```js
const materiConfig = {
  tipe: "fulltext"
};
```

### 4. Kombinasi (`tipe: ["animasi", "compiler"]`)

Menampilkan kedua tombol toggle (Simulasi dan Live Lab Compiler) di bawah kartu materi.

Jangan lupa tambahkan `tipe` (dan `modeAnimasi` jika 2D/3D) pada entri sub-bab di `js/layout.js` agar badge (`3D`, `2D`, `Lab`, `Teori`) muncul di sidebar dan dashboard.
