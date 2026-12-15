# BUILD_NOTES — DUA CETAKAN

- Konsep: spot-the-difference sebagai pekerjaan arsiparis studio foto
  Yogyakarta; adegan kampung prosedural, bukan dua gambar statis.
- Adegan = objek parameter kecil (scene.js). Cetakan kedua klon yang
  dimutasi tepat satu perubahan per elemen terpilih (mutate.js):
  elemen unik, pusat saling berjarak ≥74, mutasi yang tidak mengubah
  keadaan dibuang, kelas loud/subtle dengan peluang halus naik per
  pesanan (0,15 → 0,75).
- 26 elemen bermutasi (matahari sampai batu setapak), latar tak
  bermutasi: langit, bukit, dinding, pagar bambu. Warna dasar dipilih
  RNG per seed supaya tiap cetakan terasa baru.
- Deterministik: mulberry32 per pesanan (seed*100003 + indeks*7919
  + 17); sapuan 300 seed × 5 pesanan: jumlah perbedaan persis,
  elemen unik, jarak ≥74, keadaan benar berubah.
- Skor: temuan +100, kombo +25 beruntun, salah klik −50/−5 detik,
  petunjuk −150 (maks 3), bonus +2/detik sisa.
- main.ts authored sesi rebuild: preflight modul + shots.json cocok
  dua arah, staging, dossier via vendor dengan cap lomba.
- Screenshot dossier dari render asli mode ?shot= (temuan sungguhan
  lewat jalur logika yang sama), 1280×720 JPEG.
