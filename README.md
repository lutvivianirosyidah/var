🌍 Earth Explorer AR

Earth Explorer AR merupakan media pembelajaran interaktif berbasis Augmented Reality (AR) yang membantu pengguna mempelajari struktur lapisan Bumi dan mengenal berbagai pemandangan alam melalui objek 3D.

Project ini menggunakan teknologi Web AR sehingga dapat dijalankan melalui browser tanpa perlu menginstal aplikasi AR khusus.

✨ Fitur

- Visualisasi struktur Bumi dalam bentuk 3D.
- Eksplorasi kerak, mantel, inti luar, dan inti dalam Bumi.
- Eksplorasi pemandangan alam: pantai, pegunungan, hutan, dan air terjun.
- Informasi edukatif pada setiap objek.
- Augmented Reality menggunakan kamera dan marker Hiro.
- Tampilan interaktif dan responsif.

🛠️ Teknologi yang Digunakan

- HTML5
- CSS3
- JavaScript
- A-Frame 1.6.0
- AR.js 3.4.7
- Model 3D GLB / glTF

💻 Persyaratan

Sebelum menjalankan project, siapkan:

- Laptop atau komputer.
- Browser Google Chrome atau browser modern lainnya.
- Visual Studio Code.
- Koneksi internet.
- Webcam atau kamera.
- Marker Hiro.
- Seluruh file model 3D yang diperlukan di folder `assets/models`.

🚀 Cara Menjalankan Project

 1. Download Project

Buka repository GitHub:

https://github.com/lutvivianirosyidah/var

Klik tombol Code, kemudian pilih Download ZIP.

Ekstrak file ZIP ke folder di laptop kamu.

Alternatif menggunakan Git:

```bash
git clone https://github.com/lutvivianirosyidah/var.git
```

2. Buka Project di Visual Studio Code

1. Buka Visual Studio Code.
2. Pilih File → Open Folder.
3. Pilih folder `var` yang sudah diekstrak.
4. Pastikan file `index.html`, `script.js`, dan `style.css` tersedia.

3. Jalankan Project

1. Buka menu Extensions di VS Code.
2. Cari ekstensi Live Server.
3. Instal ekstensi tersebut.
4. Klik kanan file index.html.
5. Pilih Open with Live Server.
6. Project akan terbuka melalui browser.

4. Aktifkan Kamera

1. Izinkan browser mengakses kamera ketika muncul permintaan izin.
2. Pastikan kamera laptop sudah aktif.
3. Arahkan kamera ke marker Hiro.
4. Tunggu sampai objek 3D muncul.

Catatan: Kamera membutuhkan izin akses dan halaman harus dijalankan melalui localhost atau HTTPS. Membuka file HTML secara langsung melalui `file://` tidak disarankan.

📁 Struktur Folder


var/
├── assets/
│   └── models/
│       ├── bumi_utuh.glb
│       ├── kerak_bumi.glb
│       ├── mantel_bumi.glb
│       ├── inti_luar.glb
│       ├── inti_dalam.glb
│       ├── pantai.glb
│       ├── pegunungan.glb
│       ├── hutan.glb
│       └── air_terjun.glb
├── index.html
├── script.js
├── style.css
└── README.md
```

Pastikan semua file model 3D tersedia dengan nama dan lokasi yang sesuai agar objek dapat ditampilkan.

📷 Marker AR

Project menggunakan marker Hiro dari AR.js.

Marker perlu dicetak atau ditampilkan pada perangkat lain, kemudian arahkan kamera ke marker tersebut.

🎓 Tujuan Project

Project ini dikembangkan sebagai media pembelajaran digital interaktif untuk membantu pengguna memahami struktur Bumi dan keanekaragaman pemandangan alam dengan pengalaman belajar berbasis Augmented Reality.

👩‍💻 Developer

Lutviviani Rosyidah

Project: Earth Explorer AR
