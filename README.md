# 🌺 NusanTari (Pusaka Gerak Nusantara)

> *"Merawat gerak tradisi, menjaga peradaban Nusantara."*

🌐 **Live Demo (GitHub Pages):** [https://fadhilahaprilisa.github.io/nusantari/](https://fadhilahaprilisa.github.io/nusantari/)

---

**NusanTari** adalah platform web interaktif dan ensiklopedia seni tari tradisional Indonesia dari 7 gugus kepulauan Nusantara (Sumatera, Jawa, Bali & Nusa Tenggara, Kalimantan, Sulawesi, Maluku, dan Papua). Dirancang dengan pendekatan *editorial design* yang elegan berbalut palet warna tradisi (*Heritage Dark Maroon & Antique Gold*), tipografi Playfair Display & Inter, serta detail kebudayaan autentik.

---

## ✨ Fitur Utama

- 🗺️ **Peta Interaktif Nusantara:** Eksplorasi persebaran tari berdasarkan gugus pulau dan provinsi di seluruh Indonesia.
- 💃 **Katalog & Ensiklopedia 35+ Tarian:** Dokumentasi mendalam mencakup gambaran umum, latar belakang sejarah, dan fakta tradisi.
- 👑 **Anatomi Busana Tradisional:** Uraian filosofi tata busana tari yang terbagi menjadi tiga bagian (Kepala & Mahkota, Busana & Atasan, Bawahan & Kain).
- 🎬 **Integrasi Media & Audiovisual:** Dilengkapi pemutar video arsip budaya berdefinisi tinggi dan tautan resmi YouTube.
- 📜 **Kurasi & Sumber Terverifikasi:** Rujukan berbasis arsip resmi Kemendikbudristek dan Warisan Budaya Takbenda (WBTb).
- 🧭 **Navigasi Sticky & Scrollspy:** Daftar isi dinamis dengan indikator aktif berbasis `IntersectionObserver` serta *smooth scrolling*.
- 🎯 **Kuis Budaya Interaktif:** Menguji wawasan seni tari tradisional secara edukatif dan interaktif.
- 🌐 **Dukungan Bilingual:** Pengalihan bahasa fleksibel antara Bahasa Indonesia (ID) dan Bahasa Inggris (EN).
- 📱 **Desain Responsif:** Tampilan adaptif untuk desktop, tablet, dan ponsel, serta menghormati aksesibilitas `prefers-reduced-motion`.

---

## 🛠️ Teknologi yang Digunakan

- **HTML5:** Struktur semantik modern.
- **CSS3:** Custom Properties (`:root`), Flexbox, CSS Grid, radial glow, dan ornamen tumpal Nusantara.
- **Vanilla JavaScript (ES6+):** Render dinamis berbasis data, Scrollspy dengan `IntersectionObserver`, dan filter katalog interaktif tanpa framework luar.

---

## 🚀 Cara Menjalankan

1. *Clone* repositori ini:
   ```bash
   git clone https://github.com/fadhilahaprilisa/nusantari.git
   ```
2. Buka folder proyek dan jalankan `index.html` langsung di browser Anda (atau gunakan ekstensi *Live Server* di VS Code).

---

## 📂 Struktur Proyek

```
NusanTari/
├── css/             # Lembar gaya (style.css & peta-style.css)
├── images/          # Aset foto tarian, tekstur, dan ikon
├── js/              # Data tarian (data.js) & logika aplikasi (main.js)
├── videos/          # Dokumentasi video arsip lokal
├── index.html       # Halaman beranda
├── dances.html      # Katalog semua tarian
├── detail.html      # Halaman detail tarian
├── culture.html     # Panggung budaya interaktif
├── quiz.html        # Kuis wawasan tari Nusantara
├── blog.html        # Artikel & ulasan budaya
├── about.html       # Tentang platform NusanTari
└── README.md        # Dokumentasi proyek
```
