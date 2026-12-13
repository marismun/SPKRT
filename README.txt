LAPORAN PERJALANAN DINAS SPKRT - APLIKASI (PWA)
BPS Kabupaten Raja Ampat

ISI PAKET
  spkrt.html            aplikasi (SPJ PPL dan SPJ PML)
  manifest.webmanifest  data aplikasi untuk dipasang di HP
  sw.js                 agar aplikasi bisa dibuka tanpa internet
  vendor/ fonts/ icons/ library Word, font, dan ikon (jangan dihapus)

CARA PASANG DI GITHUB PAGES
  1. Ekstrak zip ini.
  2. Di repositori GitHub (harus Public untuk Pages gratis), pilih Add file > Upload files.
  3. Unggah SEMUA isi hasil ekstrak, termasuk folder vendor, fonts, dan icons.
     Jangan hapus index.html yang lama; berkas di sini tidak menimpanya.
  4. Settings > Pages > Deploy from a branch > main > / (root) > Save.
  5. Alamat aplikasi: https://<username>.github.io/<nama-repo>/spkrt.html

CARA PETUGAS MEMASANG DI HP
  Android (Chrome)  : buka alamatnya, ketuk tombol "Pasang aplikasi" di bagian atas.
  iPhone (Safari)   : ketuk Bagikan, lalu "Tambahkan ke Layar Utama".
  Laptop (Chrome/Edge): klik ikon pasang di kolom alamat, atau tombol "Pasang aplikasi".
  Setelah dibuka sekali dengan internet, aplikasi bisa dipakai tanpa internet.

MEMPERBARUI APLIKASI
  Setelah mengganti berkas aplikasi, ubah angka VERSION di baris pertama sw.js
  (misal spkrt-v1 menjadi spkrt-v2), lalu unggah ulang. HP petugas akan menawarkan
  "Muat ulang" saat versi baru terdeteksi.

CATATAN PENTING
  - Isian tersimpan di browser tiap perangkat dan tiap alamat. Berkas yang dibuka dari
    alamat lain (atau dari file langsung) memiliki penyimpanan sendiri.
  - iPhone: aplikasi di layar utama memakai penyimpanan terpisah dari Safari.
  - Foto dokumentasi tidak tersimpan; unggah sesaat sebelum mengunduh laporan.
  - PPL dapat mengirim isiannya ke PML lewat tombol "Bagikan isian ke PML",
    lalu PML memakai "Impor isian dari file PPL" pada SPJ PML.
