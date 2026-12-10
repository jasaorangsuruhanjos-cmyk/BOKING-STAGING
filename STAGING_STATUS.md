# Status Lingkungan Staging JOS

## Repositori
- Repositori staging terpisah: `BOKING-STAGING` (publik).
- Repositori produksi `BOKING` tidak diubah.
- Aplikasi pelanggan telah dipulihkan ke `index.html` dari file sumber `index (43).html`.
- Manifest dan service worker khusus staging tersedia; ikon PWA 192px dan 512px telah disalin.

## Kondisi saat ini
- Sumber aplikasi sudah masuk ke branch `main` staging.
- Blob SHA file `index.html` telah dicocokkan dengan blob yang dibuat ulang dari sumber yang sama.
- Deployment GitHub Pages belum dapat diverifikasi dan belum boleh dianggap aktif.
- URL staging belum dinyatakan siap untuk menerima pesanan atau pengujian operasional.
- Perubahan terbaru di `index.html`: ikon Jasa Antar Jemput memakai skuter; formulir otomatis menampilkan alamat ambil/antar di bagian paling awal tanpa pilihan paket; alamat tambahan dapat ditambahkan dan titik kembali dapat menyalin alamat ambil. Jarak rute kendaraan dihitung dari alamat (geocoding Nominatim + OSRM), tarif jasa minimum Rp100.000 untuk 10 km pertama lalu Rp5.000 per km tambahan (pembulatan ke atas untuk kilometer tambahan), admin JOS 20% ditambahkan pada estimasi total. Rute, jarak, tarif, dan upah mitra disimpan di detail pesanan.
- Commit ikon dan multi-alamat: `433099e029decb95361ee5be65be3f01874b448e`.
- Commit perbaikan ikon skuter: `ea880be7b07edc7b811f2a74c59dad312368e2d3`.
- Commit tarif jarak otomatis dan urutan form: `6735c61b18b4e84134c84e4138a72253c0904e4a` dan `8e16ceb338cfdfdb3d5733a95e596c77af759574`.
- Perubahan kode sudah tersimpan di branch `main` staging. Penghitungan jarak menggunakan layanan publik Nominatim dan OSRM; pengujian transaksi end-to-end tetap perlu dilakukan sebelum rilis.

## Persetujuan penggunaan Supabase
Pemilik mengizinkan pengujian staging menggunakan proyek Supabase JOS yang saat ini aktif, dengan ketentuan:
- Semua data uji diberi penanda jelas (misalnya nama/email/nomor uji berawalan `STAGING-TEST`).
- Catat ID data uji yang dibuat agar dapat dibersihkan setelah pengujian.
- Hindari notifikasi sungguhan ke pelanggan/mitra dan jangan melakukan pembayaran sungguhan.
- Jangan menghapus data produksi. Hanya hapus record yang teridentifikasi sebagai data uji dan setelah dikonfirmasi.
- Penggunaan database produksi untuk staging berisiko memengaruhi dashboard, laporan, trigger, dan notifikasi. Lakukan pengujian terbatas dan hati-hati.

## Aturan rilis
- Staging dan produksi tetap terpisah.
- Uji perubahan sebelum rilis.
- Jangan menyalin perubahan ke `BOKING` tanpa persetujuan pemilik.
- Jangan mengubah fitur, data, atau alur yang sudah berjalan tanpa instruksi eksplisit.

- Commit UI pemilih peta: `7a0b7ab0a3df71293fa2fbc5e8439fe8f8105373`. Panel peta kini dipindahkan tepat setelah tombol pilih titik alamat yang diklik, termasuk alamat tambahan, bukan lagi tampil di bagian bawah formulir.
- Commit autocomplete alamat: `7b746d88b32e150d89b4892bc597c4f532bb2e3b`. Saran alamat saat mengetik tersedia untuk alamat jemput/antar, titik tambahan, serta alamat awal/tujuan pindahan. Pilihan saran menyimpan koordinat agar penghitungan rute dapat memakai titik yang dipilih.
- Commit perbaikan autocomplete: `05db813c32a8d928e5fd94d1f94ff7a2054ca054`. Permintaan Photon kini diantrikan satu per satu agar kolom alamat tidak saling membatalkan; ada retry saat server membatasi/gagal sementara dan pesan error menampilkan kode respons.
- Commit perbaikan HTTP 400 autocomplete: `e6c49dd95072252b72e326be372cc336a00b19f8`. Parameter `lang=id` dihapus karena server Photon publik dapat menolak kode bahasa yang tidak tersedia; pencarian kini difokuskan dengan `countrycode=ID` dan bias lokasi Jabodetabek.

## Perbaikan mesin pemasaran Threads JOS (staging, 11 Desember 2026)
- Perubahan disiapkan pada branch `fix/threads-marketing-safety-coverage`; belum digabung ke `main` dan belum dideploy.
- Sumber Edge Function `jos-marketing-auto-reply` versi 44 disalin ke `supabase/functions/jos-marketing-auto-reply/index.ts` sebagai basis staging.
- Validasi lokasi kini menolak secara konservatif penyebutan kota/wilayah eksplisit di luar Jabodetabek (termasuk Sidoarjo, Serang, Cilegon, Pandeglang, dan Lebak), sehingga nama lokalitas ambigu seperti Waru tidak dapat mengalahkan kota di luar wilayah.
- Normalisasi teks meratakan baris baru menjadi spasi agar filter promosi, penyedia jasa, dan lowongan tetap bekerja pada posting multi-baris.
- Ditambahkan penolakan eksplisit terhadap permintaan tanpa promosi.
- Pencarian kata kunci diubah menjadi batch paralel terbatas (6 permintaan bersamaan), dengan pencatatan coverage pencarian terpisah dari pemrosesan prospek; waktu sisa dijaga agar tidak memulai balasan ketika run hampir melewati batas.
- Ditambahkan regresi Deno untuk kasus Waru-Sidoarjo, lokasi Bogor yang valid, penolakan promosi, penyedia jasa multi-baris, lowongan, dan pembeli langsung; GitHub Actions menjalankan `deno check` dan `deno test`.
- **Penting:** belum ada proyek Supabase staging terpisah atau branch database Supabase yang tersedia. Karena itu perubahan ini sengaja tidak dideploy ke project aktif `aqhfkcdglfijdtsgyzmq`; fungsi produksi dan Cron tetap tidak disentuh. CI dan pengujian runtime harus lulus sebelum deployment pada lingkungan staging Supabase yang terisolasi.
