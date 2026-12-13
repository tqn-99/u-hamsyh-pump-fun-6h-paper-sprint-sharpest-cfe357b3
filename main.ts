// Tidepool — titik masuk bot paper-trading pump.fun untuk sprint enam jam.
//
// Berkas ini sengaja dibuat sangat tipis. Seluruh keputusan dagang tinggal
// di strategy.ts, dan main.ts hanya bertugas menyalakannya: membuat satu
// instans strategi dengan parameter bawaan, lalu menyerahkannya ke loop
// protokol di vendor/. Pemisahan itu membuat perilaku bot mudah diaudit.
// Tidak ada logika tersembunyi di entrypoint, tidak ada parameter yang
// diam-diam diubah di sini, dan tidak ada jalur eksekusi kedua yang bisa
// menyimpang dari strategi yang didokumentasikan di STRATEGY.md.
//
// Kontrak harness-nya (agent-fun/replay/v2) berjalan lewat stdin/stdout:
// harness membuka sesi dengan pesan hello yang memuat modal paper 10 SOL,
// batas posisi, dan struktur fee. Setelah itu harness mengirim batch
// demi batch berisi event rantai pump.fun — trade, create, dan complete —
// yang sudah diurutkan per slot. Bot menjawab setiap batch dengan daftar
// orders (buy/sell) atau daftar kosong bila tidak ada yang layak diambil.
// Order yang dikirim tidak langsung tereksekusi: harness menerapkannya
// dengan latensi dua slot, jadi harga yang terlihat saat keputusan dibuat
// bukan harga yang pasti didapat. Strategi memperhitungkan jeda itu
// secara eksplisit, bukan mengabaikannya.
//
// runBot membaca hello, batch, dan done dari stdin sampai sesi selesai
// dan posisi akhir diratakan harness. Menunggu (await) pemanggilan itu
// di tingkat atas membuat proses hidup tepat selama sesi berlangsung —
// tidak lebih lama, tidak lebih singkat. Menambah kode lain di sini,
// misalnya membungkus, menunda, atau mengulang pemanggilan, hanya akan
// mengubah urutan batch yang diproses dan merusak determinisme yang
// dituntut grader: dua eksekusi harus menghasilkan log aksi yang
// identik byte demi byte.
//
// Ringkasnya: main.ts menyalakan, strategy.ts memutuskan, vendor/
// berbicara protokol. Setiap perubahan perilaku harus masuk lewat
// strategy.ts agar hasil grade-local tetap bisa dibandingkan secara adil
// dari satu revisi ke revisi berikutnya.
import { createStrategy } from './strategy.ts';
import { runBot } from './vendor/makefun-bot.ts';

await runBot(createStrategy());
