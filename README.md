# dua-cetakan-spotdiff

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/pisangcoklat28/dua-cetakan-spotdiff/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/pisangcoklat28/dua-cetakan-spotdiff/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**DUA CETAKAN — Studio Foto Salim, Yogyakarta.** Rani si arsiparis
memeriksa dua cetakan foto keluarga yang sama; satu cetakan diam-diam
diutak-atik sepupu iseng. Bukan dua gambar statis: adegan halaman
kampung digambar prosedural di canvas — rumah berpapan nama studio,
pohon mangga, warung, becak, jemuran, umbul-umbul, kucing oren, ayam,
keluarga bernama — dan perbedaan dibangkitkan mutasi ber-seed atas
parameter elemen, dari yang mencolok (becak ganti warna) sampai yang
halus (papan nama jadi "SALIN", buah mangga bertambah dua).

Lima pesanan pelanggan menaikkan kesulitan: 5 perbedaan dalam 120
detik sampai 10 perbedaan dalam 85 detik dengan mutasi makin halus.
Temuan beruntun membangun kombo, salah klik memotong skor dan 5
detik, kaca pembesar memberi petunjuk berdenyut seharga 150 skor
(maks 3 per pesanan), dan sisa waktu jadi bonus. Klik panel mana pun;
cincin merah menandai temuan di kedua cetakan.

Setiap pesanan deterministik dari seed (`?seed=12` bawaan): satu
aliran mulberry32 memilih warna dasar dan mutasi, elemen terpilih
saling berjarak supaya cincin penanda tidak bertumpuk membingungkan.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. No build step,
no library, no network requests: `game/` is plain HTML and ES
modules, all art is canvas drawing, and all sound is generated with
WebAudio. Keys: H hint, R restart order, Enter/Space main button.

Built by an AI agent for make.fun's “Make the best spot the
difference game” bounty, $100 in USDC. Referral: pnkygqwg.
