# 🎵 JUDAS - Battle of Legends

Sebuah website music player dengan tema pertarungan epik **Sukuna vs Gojo** dari anime Jujutsu Kaisen. Website ini memutar lagu "Judas" oleh Lady Gaga dengan fitur synchronized lyrics yang mengikuti waktu lagu.

![Battle Theme](assets/battle-bg.png)

---

## ✨ Fitur Utama

### 🎧 Music Player
- Play/Pause dengan animasi vinyl spinning
- Progress bar yang dapat diklik untuk skip ke bagian tertentu
- Volume control
- Tombol shuffle dan repeat
- Keyboard shortcuts untuk kontrol:
  - `Space` - Play/Pause
  - `Arrow Right` - Skip 5 detik ke depan
  - `Arrow Left` - Skip 5 detik ke belakang
  - `Arrow Up` - Volume naik
  - `Arrow Down` - Volume turun

### 📝 Synchronized Lyrics
- Lirik yang tersinkronisasi dengan timing lagu
- Auto-scroll ke baris lirik yang sedang aktif
- Highlight efek pada lirik yang sedang diputar

### ⚔️ Battle Arena Visual
- Tampilan dua fighter: **King of Curses (Sukuna)** vs **The Strongest (Gojo)**
- Aura effect yang dinamis untuk setiap fighter
- Power bar yang bergerak mengikuti intensitas musik
- Particle effects dengan warna berbeda untuk setiap sisi

### 🎨 Visual Effects
- Background dengan energy lines effect
- Floating particles (curse & infinity themed)
- Glassmorphism design pada komponen
- Shake animation saat power level tinggi

---

## 📁 Struktur File

```
judas-music-player/
├── index.html       # Halaman utama website
├── style.css        # Styling dan animasi
├── app.js           # Logic music player dan interaksi
├── README.md        # Dokumentasi
└── assets/
    ├── sukuna.png   # Gambar fighter kiri
    ├── gojo.png     # Gambar fighter kanan
    ├── battle-bg.png# Album art / background
    └── *.mp3        # File audio lagu
```

---

## 🚀 Cara Menjalankan

1. **Clone atau download** project ini
2. Pastikan file audio (`.mp3`) sudah ada di folder `assets/`
3. Buka file `index.html` di browser
4. Klik tombol **Play** untuk memulai!

> **Catatan**: Jika menggunakan Live Server atau web server lokal, pastikan path ke file audio sudah benar.

---

## 🛠️ Teknologi yang Digunakan

- **HTML5** - Struktur halaman dan audio element
- **CSS3** - Styling, animasi, dan efek visual
  - CSS Custom Properties (Variables)
  - CSS Animations & Keyframes
  - Glassmorphism effects
  - Gradient backgrounds
- **Vanilla JavaScript** - Logic dan interaktivitas
  - Audio API
  - Event handling
  - DOM manipulation

---

## 🎮 Battle Stats

Website ini menampilkan statistik pertarungan yang dinamis:

| Stat | Deskripsi |
|------|-----------|
| 👹 Curse Power | Power level Sukuna (berubah sesuai musik) |
| ♾️ Infinity Power | Power level Gojo (berubah sesuai musik) |
| ⚔️ Battle Intensity | Status pertarungan (READY/FIGHTING/PAUSED/FINISHED) |

---

## 🎨 Design Inspiration

Website ini terinspirasi dari:
- Pertarungan ikonik **Gojo Satoru vs Ryomen Sukuna** di Jujutsu Kaisen
- Aesthetic dark mode dengan warna kontras (merah/curse vs biru/infinity)
- Modern music player UI dengan sentuhan anime battle theme

---

## 📜 Credits

- **Lagu**: "Judas" - Lady Gaga
- **Anime Reference**: Jujutsu Kaisen by Gege Akutami
- **Font**: Orbitron & Rajdhani (Google Fonts)

---

## 📝 License

Project ini dibuat untuk tujuan pembelajaran dan portfolio pribadi.

---

<p align="center">
  <strong>⚔️ Who will win? Curse or Infinity? ⚔️</strong>
</p>
