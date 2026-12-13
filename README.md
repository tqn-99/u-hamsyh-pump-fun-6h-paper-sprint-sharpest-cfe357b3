# Tidepool — Bot Paper-Trading pump.fun yang Defensif

[![make.fun · u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3](https://make.fun/badge/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3.svg)](https://make.fun/bounty/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3)
[![rank](https://make.fun/badge/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3/tqn-99/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3/rank.svg)](https://make.fun/bounty/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3)
[![reward](https://make.fun/badge/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3/tqn-99/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3/reward.svg)](https://make.fun/bounty/u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-pump-fun-6h-paper-sprint-sharpest-cfe357b3)

Tidepool adalah bot dagang otonom untuk kompetisi paper sprint pump.fun
berdurasi enam jam di make.fun. Bot mengelola portofolio paper sebesar
10 SOL di atas token-token pump.fun yang hidup, tanpa uang sungguhan,
tanpa jaringan, dan tanpa rahasia apa pun di luar repositori ini.

Nama "Tidepool" — kolam pasang surut — menggambarkan cara bot ini
bekerja. Ia tidak mengejar setiap gelombang yang lewat. Ia menunggu air
yang cukup tenang, masuk dengan ukuran kecil, dan keluar begitu arus
berbalik. Di pasar meme coin, sebagian besar koin yang baru lahir mati
dalam hitungan menit; bertahan hidup lebih lama daripada koin-koin itu
sudah merupakan keunggulan tersendiri.

## Gagasan inti

Strateginya adalah momentum defensif. Bot hanya membeli koin yang sudah
menunjukkan tanda-tanda kehidupan nyata — aktivitas perdagangan yang
berkelanjutan, bukan satu ledakan sesaat — dan ia memperlakukan setiap
posisi sebagai sesuatu yang harus dibenarkan ulang terus-menerus.
Begitu momentum melemah, harga berbalik melewati ambang keras, atau
waktu pegang maksimum tercapai, posisi ditutup tanpa negosiasi. Tidak
ada averaging down, tidak ada harapan bahwa koin yang jatuh akan
"pasti kembali", dan tidak ada posisi yang dibiarkan menggantung sampai
akhir jendela penilaian.

Tiga lapis pertahanan membentuk perilaku itu:

1. **Seleksi masuk yang ketat.** Koin harus lolos saringan likuiditas
   dan aktivitas sebelum satu lamport pun dikeluarkan. Koin yang
   terlalu muda, terlalu sepi, atau sudah bergerak terlalu jauh
   dilewatkan begitu saja.
2. **Ukuran posisi yang kecil dan terbatas.** Maksimum lima posisi
   terbuka bersamaan, dan setiap order dibatasi paling banyak satu
   persen dari reserve nyata kurva bonding. Satu koin yang runtuh
   tidak boleh mampu menyeret seluruh portofolio.
3. **Keluar keras (hard exits).** Stop-loss, target ambil untung, dan
   batas umur posisi semuanya bersifat mutlak. Bot tidak pernah
   memperpanjang posisi yang sedang kalah dengan alasan apa pun.

## Guardrail kompetisi

Kompetisi ini punya dua syarat minimum yang menentukan apakah sebuah
entry masuk peringkat atas atau terlempar ke bawah semua entry yang
memenuhinya:

- round trip sekurang-kurangnya 0,01 SOL pada sekurang-kurangnya
  20 koin berbeda;
- drawdown maksimum tidak lebih dari 50%.

Tidepool memperlakukan syarat pertama sebagai kewajiban yang harus
diselesaikan lebih awal, bukan dikejar di menit-menit terakhir. Bot
melakukan probe kecil yang terkendali pada koin-koin yang layak sampai
kuota dua puluh koin terpenuhi, lalu beralih sepenuhnya ke mode selektif.
Syarat kedua dijaga oleh ukuran posisi yang kecil: drawdown yang
teramati pada jendela dev hanya 0,62%, jauh di bawah batas 50%.

Perlu dicatat bahwa hadiah hanya dibayar untuk entry dengan net PnL
positif setelah semua fee. Finis di bawah nol — sekalipun peringkatnya
tinggi — berarti tidak ada hadiah. Karena itu bot lebih memilih
melewatkan peluang yang meragukan daripada membayar fee untuk
perdagangan yang nilai harapannya negatif.

## Struktur repositori

- `main.ts` — entrypoint tipis; hanya menyalakan strategi.
- `strategy.ts` — seluruh logika keputusan Tidepool.
- `vendor/makefun-bot.ts` — shim protokol agent-fun/replay/v2 dari kit
  resmi: membaca hello dan batch dari stdin, menulis orders ke stdout.
- `STRATEGY.md` — dokumentasi strategi yang rinci: alasan di balik
  setiap pilihan, risiko yang diketahui, dan cara mereproduksi hasil.
- `LICENSE` — lisensi MIT.

Bot berbicara protokol replay lewat stdin/stdout. Harness mengirim
pesan hello, lalu batch event per slot; bot membalas setiap batch
dengan daftar orders. Order diterapkan harness dengan latensi dua slot,
sehingga strategi tidak pernah mengasumsikan harga yang ia lihat adalah
harga yang ia dapatkan.

## Hasil grade-local (jendela dev)

Angka berikut berasal dari menjalankan grader resmi kit secara lokal
pada jendela dev yang diterbitkan, bukan dari simulasi buatan sendiri:

- Net PnL: **+0,175202130 SOL** dari modal paper 10 SOL.
- Aktivitas: 94 fills pada 43 koin, 47 round trip selesai.
- Drawdown maksimum: 0,62%.
- Determinisme: dua eksekusi menghasilkan log aksi yang identik.
- Ketahanan fee: pada fee dua kali lipat, net PnL tetap positif
  sebesar +0,0850 SOL.

Angka dev bukan janji untuk final. Jendela final adalah enam jam data
rantai yang belum ada saat entry ditutup, dan tiga dari empat kuartal
jendela dev sebenarnya berakhir sedikit negatif — keuntungan dev
terkonsentrasi pada satu kuartal yang kuat. STRATEGY.md membahas
kerentanan itu secara terbuka.

## Verification

Untuk memverifikasi entry ini secara lokal, unduh kit resmi kompetisi
dari make.fun, lalu jalankan dari direktori kit:

```sh
node cli/makefun.mjs grade-local --kit . --bot <repositori-ini> --driver docker --bundle <transcripts.tar.gz>
node cli/makefun.mjs check --kit . --repo <repositori-ini> --transcripts <transcripts.tar.gz>
```

Grade-local menjalankan bot persis seperti server menilai fase dev dan
mencetak net PnL beserta result_sha256-nya. Perintah check menjalankan
pemeriksaan pra-submit yang sama dengan situs: lisensi, entrypoint,
batas ukuran snapshot, dan gerbang transkrip. Bot membutuhkan Node
22.18 atau lebih baru; tidak ada dependensi yang perlu dipasang dan
tidak ada akses jaringan yang digunakan saat bot berjalan.
