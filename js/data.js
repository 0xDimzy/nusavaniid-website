/* ============================================================
   PRIME SPORT — data konten
   Foto ada di assets/photos/. Ganti file di folder itu (nama sama)
   atau ubah "photo" untuk memakai foto proyek asli.
   ============================================================ */
window.DATA = {
  hero: [
    {
      photo: "assets/photos/hero-indoor-court.jpg",
      caption: "Lapangan indoor multisport",
      alt: "Lapangan indoor multisport dengan lantai hijau dan beberapa ring basket"
    },
    {
      photo: "assets/photos/hero-futsal-aerial.jpg",
      caption: "Lapangan futsal · udara",
      alt: "Lapangan futsal dilihat dari udara"
    }
  ],

  services: [
    {
      tag: "Pekerjaan baru",
      title: "Pembuatan & pembangunan lapangan",
      photo: "assets/photos/layanan-pembangunan-proses.jpg",
      alt: "Proses pemasangan roll rumput lapangan",
      desc: "Penyiapan area dan permukaan untuk futsal, mini soccer, basket, tenis, padel, maupun kebutuhan multisport.",
      scope: "Penyiapan area, pekerjaan dasar dan permukaan, garis permainan, serta elemen pendukung sesuai jenis lapangan.",
      focus: "Ukuran dan kontur lahan, kondisi tanah, kebutuhan drainase, jenis olahraga, serta kapasitas penggunaan."
    },
    {
      tag: "Finishing permukaan",
      title: "Pengecatan lantai lapangan",
      photo: "assets/photos/layanan-pengecatan.jpg",
      alt: "Garis penandaan baru pada lantai lapangan",
      desc: "Pengecatan permukaan dan penandaan garis permainan dengan sistem yang dibahas sesuai kondisi lapangan.",
      scope: "Persiapan permukaan, sistem lapisan cat, pilihan warna, dan penandaan garis permainan.",
      focus: "Kebersihan dan kelembapan permukaan, lapisan lama, paparan cuaca, serta waktu pengeringan sebelum dipakai."
    },
    {
      tag: "Perbaikan",
      title: "Renovasi & perawatan",
      photo: "assets/photos/layanan-renovasi.jpg",
      alt: "Lapangan basket outdoor yang permukaannya mulai aus",
      desc: "Perbaikan permukaan, pengecatan ulang, pembaruan garis, dan penanganan area setelah peninjauan.",
      scope: "Pemeriksaan area, perbaikan bagian aus atau rusak, pembaruan lapisan, dan pengecatan ulang bila diperlukan.",
      focus: "Kondisi permukaan dan dasar, retak atau genangan, drainase, serta bagian yang masih dapat dipertahankan."
    },
    {
      tag: "Permukaan lapangan",
      title: "Permukaan & material lapangan",
      photo: "assets/photos/layanan-permukaan.jpg",
      alt: "Permukaan lapangan tenis dengan garis penandaan putih",
      desc: "Pilihan permukaan dan material dibahas berdasarkan intensitas penggunaan serta kondisi lokasi.",
      scope: "Pembahasan jenis permukaan, lapisan dasar, pemasangan rumput sintetis, sambungan, dan material pengisi sesuai kebutuhan.",
      focus: "Intensitas pemakaian, kondisi dan kerataan dasar, aliran air, karakter material, serta kebutuhan perawatan."
    },
    {
      tag: "Perlengkapan",
      title: "Pagar, jaring & perlengkapan",
      photo: "assets/photos/layanan-pagar.jpg",
      alt: "Jaring pengaman tinggi dan gawang di lapangan biru",
      desc: "Pagar, jaring pembatas, dan perlengkapan permainan dapat masuk dalam lingkup sesuai kebutuhan.",
      scope: "Pagar dan jaring pembatas, perlengkapan permainan, serta titik pemasangan yang terintegrasi dengan area lapangan.",
      focus: "Ukuran dan batas lapangan, kebutuhan keselamatan, jenis olahraga, titik akses, dan kondisi struktur pendukung."
    },
    {
      tag: "Area pendukung",
      title: "Drainase, lampu & area sekitar",
      photo: "assets/photos/layanan-area-sekitar.jpg",
      alt: "Lapangan dengan lampu menyala saat senja dan area sekitar yang tertata",
      desc: "Pekerjaan pendukung dibahas berdasarkan tata letak, kebutuhan penggunaan, dan kondisi lokasi.",
      scope: "Penataan aliran air, pencahayaan, akses, dan area pendukung berdasarkan kebutuhan fasilitas.",
      focus: "Kontur lahan, arah limpasan, jalur utilitas, tata letak lampu, serta aktivitas di sekitar lokasi."
    }
  ],

  facilities: [
    { type: "tenis", tag: "Tenis", title: "Lapangan tenis", photo: "assets/photos/fasilitas-tenis.jpg", alt: "Beberapa lapangan tenis biru dengan net dan tribun penonton", desc: "Persiapan area, pilihan permukaan, pengecatan garis permainan, serta pagar pembatas." },
    { type: "multisport", tag: "Multisport", title: "Lapangan multisport", photo: "assets/photos/fasilitas-multisport.jpg", alt: "Lapangan basket dan multisport warna-warni dilihat dari udara", desc: "Penataan permukaan dan garis untuk beberapa jenis olahraga dalam satu area, beserta pembatas dan area pendukung." },
    { type: "basket", tag: "Basket", title: "Lapangan basket outdoor", photo: "assets/photos/fasilitas-basket.jpg", alt: "Lapangan multisport biru dan hijau di atap gedung", desc: "Persiapan permukaan outdoor, pengecatan garis permainan, ring, dan perlengkapan pendukung." },
    { type: "badminton", tag: "Badminton", title: "Lapangan badminton", photo: "assets/photos/fasilitas-badminton.jpg", alt: "Lapangan badminton indoor dengan net dan dinding biru", desc: "Persiapan permukaan, pengecatan garis, pemasangan net, dan perlengkapan lapangan badminton." },
    { type: "indoor", tag: "Indoor", title: "Gedung olahraga indoor", photo: "assets/photos/fasilitas-gor-indoor.jpg", alt: "Gedung olahraga indoor dengan lantai kayu dan ring basket", desc: "Penataan fasilitas di dalam gedung olahraga, sirkulasi, perlengkapan, dan akses pendukung." },
    { type: "perawatan", tag: "Perawatan", title: "Perawatan permukaan lapangan", photo: "assets/photos/fasilitas-perawatan.jpg", alt: "Garis penandaan lapangan yang mulai pudar", desc: "Perbaikan permukaan, pengecatan ulang, pembaruan garis, dan penanganan area aus." }
  ],

  /* Ukuran standar (panjang x lebar, meter). Area bebas di sekeliling lapangan dihitung terpisah. */
  sizes: [
    { name: "Futsal", l: 40, w: 20, note: "Standar 38–42 × 20–25 m; lapangan komunitas bisa lebih kecil." },
    { name: "Tenis (ganda)", l: 23.77, w: 10.97, note: "Belum termasuk area bebas di belakang dan samping garis." },
    { name: "Padel", l: 20, w: 10, note: "Dikelilingi dinding kaca dan jaring." },
    { name: "Basket", l: 28, w: 15, note: "Ukuran standar FIBA; lapangan outdoor sering dibuat lebih kecil." },
    { name: "Bola voli", l: 18, w: 9, note: "Ruang bebas minimal sekitar 3 m di tiap sisi." },
    { name: "Badminton (ganda)", l: 13.4, w: 6.1, note: "Tinggi ruang bebas di atas lapangan juga penting." }
  ],

  features: [
    "15+ Tahun Pengalaman",
    "Bergaransi*",
    "Berkualitas",
    "Tim Ahli di Bidangnya",
    "Sesuai Timeline",
    "Pembayaran Mudah"
  ],

  steps: [
    { title: "Konsultasi & survei", desc: "Diskusi kebutuhan dan peninjauan kondisi lahan untuk menemukan solusi yang tepat." },
    { title: "Desain & estimasi", desc: "Penyusunan desain, pilihan material, dan rencana anggaran biaya secara transparan." },
    { title: "Kesepakatan proyek", desc: "Penyelarasan lingkup pekerjaan, jadwal, biaya, serta ketentuan garansi." },
    { title: "Proses pembangunan", desc: "Pengerjaan fondasi, permukaan, dan fasilitas lapangan dengan kontrol kualitas." },
    { title: "Serah terima & garansi", desc: "Pemeriksaan akhir bersama, serah terima, dan dukungan sesuai kesepakatan." }
  ],

  faq: [
    { q: "Berapa biaya membuat atau mengecat lapangan?", a: "Biaya bergantung pada jenis lapangan, luas, kondisi lahan, dan material yang dipilih, jadi kami tidak memasang harga baku. Setelah survei lokasi, Anda menerima rencana anggaran biaya yang rinci." },
    { q: "Apakah bisa mengerjakan sebagian saja, misalnya hanya pengecatan?", a: "Bisa. Lingkup kecil seperti pengecatan ulang, pembaruan garis, atau pemasangan jaring dikerjakan sama seriusnya dengan paket penuh dari lahan kosong." },
    { q: "Berapa lama pengerjaannya?", a: "Durasi mengikuti lingkup dan kondisi lokasi. Jadwal disepakati sebelum pekerjaan dimulai dan dituangkan dalam kesepakatan proyek." },
    { q: "Bagaimana dengan garansi?", a: "Cakupan dan masa garansi mengikuti kesepakatan masing-masing proyek, dan dibahas sejak tahap estimasi." },
    { q: "Apakah melayani lokasi di luar Tulungagung?", a: "Kantor kami di Gondang, Tulungagung. Untuk lokasi lain, kirim kota atau kabupaten Anda lewat WhatsApp supaya bisa dibahas bersama." },
    { q: "Apa yang perlu saya siapkan sebelum konsultasi?", a: "Cukup jenis lapangan, perkiraan lokasi, dan gambaran kebutuhan. Foto lahan atau lapangan lama sangat membantu, tetapi tidak wajib." }
  ]
};
