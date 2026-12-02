# 📚 Simple Citation Generator (Generator Format Kutipan Bibliografi)

Aplikasi generator daftar pustaka gaya APA Style sederhana (*Simple Citation Generator*) berbasis JavaScript murni untuk menyusun data penulis, tahun, judul buku, kota, dan penerbit ke dalam format sitasi akademik secara instan.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **String Template Literal Interpolation:**
   Menggabungkan berbagai variabel input form ke dalam format string standar akademik APA (`Author. (Year). Title. City: Publisher.`) menggunakan template literals.
2. **Real-time Input Event Binding:**
   Memperbarui hasil format sitasi secara langsung setiap kali pengguna mengetik atau mengubah nilai pada elemen formulir.
3. **Clipboard API Integration:**
   Menyediakan tombol salin teks instan dengan umpan balik visual berupa pemberitahuan *toast*.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Form input penulis, tahun, kota, judul, penerbit, & textarea hasil
├── style.css        # Desain Neobrutalism kuning-pop, grid input, & bayangan keras
└── script.js        # Logika perakit format APA, event listener input, & Clipboard API
