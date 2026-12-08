/* Pengaturan tampilan. Kunci = nilai kolom "kategori" di data.js. */
window.GRUP = {
  "Makanan berkuah":              { label: "Berkuah",       warna: "#e9a23b" },
  "Olahan ikan asin / oleh-oleh": { label: "Olahan ikan",   warna: "#2a9d8f" },
  "Olahan ikan / oleh-oleh":      { label: "Olahan ikan",   warna: "#2a9d8f" },
  "Makanan bakar / sate":         { label: "Bakar dan sate", warna: "#c8475a" },
  "Makanan olahan kerang":        { label: "Olahan kerang", warna: "#7a5ea8" },
  "Makanan nasi":                 { label: "Nasi",          warna: "#d9732b" },
  "Jajanan tradisional":          { label: "Jajanan",       warna: "#6b8f3a" }
};

window.PROYEK = {
  judul: "Tentang Proyek",
  isi: "Proyek akhir mata kuliah Sistem Informasi Gastronomi, Program Studi Manajemen Industri Katering, FPIPS, Universitas Pendidikan Indonesia. Peta ini mendokumentasikan gastronomi tradisional Kabupaten Pangandaran, Jawa Barat. Data berasal dari studi dokumentasi dan akan dilengkapi hasil survei lapangan serta wawancara narasumber.",
  tim: ["Kelompok 16", "Nama anggota 1", "Nama anggota 2", "Nama anggota 3"]
};

/* Sumber data dari Google Sheets (tab Gastronomi dan tab Lokasi, diterbitkan sebagai CSV).
   Isi kedua tautan di bawah satu kali. Jika dikosongkan, website memakai js/data.js. */
window.SUMBER_DATA = { gastronomi: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTqtOc5dWhfowucGc7VYgYXrr-juHNhY3RYzRRzHi-l2P2tO463YfB8E6lGvDt_N5sJDiM0euGh3Wal/pub?gid=1916621822&single=true&output=csv", lokasi: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTqtOc5dWhfowucGc7VYgYXrr-juHNhY3RYzRRzHi-l2P2tO463YfB8E6lGvDt_N5sJDiM0euGh3Wal/pub?gid=1945884848&single=true&output=csv" };
