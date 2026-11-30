/* ============================================================
   PRIME SPORT — data konten
   Foto ada di assets/photos/. Ganti file di folder itu (nama sama)
   atau ubah "photo" untuk memakai foto proyek asli.
   ============================================================ */
window.DATA = {
  hero: [
    {
      photo: "assets/photos/hero-futsal-aerial.jpg",
      caption: "Lapangan futsal · tampak udara",
      alt: "Lapangan futsal dilihat dari udara"
    },
    {
      photo: "assets/photos/hero-indoor-court.jpg",
      caption: "Lapangan indoor multisport",
      alt: "Lapangan indoor multisport dengan lantai hijau dan beberapa ring basket"
    }
  ],

  services: [
    {
      tag: "Pekerjaan baru",
      title: "Pembangunan lapangan",
      photo: "assets/photos/layanan-pembangunan-proses.jpg",
      alt: "Proses pemasangan roll rumput lapangan",
      desc: "Menyiapkan area hingga permukaan siap dipakai untuk futsal, basket, tenis, padel, atau multisport.",
      scope: "Penyiapan lahan, pekerjaan dasar dan permukaan, garis permainan, serta elemen pendukung sesuai jenis lapangan.",
      focus: "Kontur lahan, kondisi tanah, drainase, jenis olahraga, dan kapasitas penggunaan."
    },
    {
      tag: "Finishing",
      title: "Pengecatan lantai",
      photo: "assets/photos/layanan-pengecatan.jpg",
      alt: "Garis penandaan baru pada lantai lapangan",
      desc: "Pengecatan permukaan dan penandaan garis permainan dengan sistem yang disesuaikan kondisi lapangan.",
      scope: "Persiapan permukaan, sistem lapisan cat, pilihan warna, dan penandaan garis permainan.",
      focus: "Kebersihan dan kelembapan permukaan, lapisan lama, paparan cuaca, serta waktu pengeringan."
    },
    {
      tag: "Perbaikan",
      title: "Renovasi & perawatan",
      photo: "assets/photos/layanan-renovasi.jpg",
      alt: "Lapangan basket outdoor yang permukaannya mulai aus",
      desc: "Perbaikan permukaan, pengecatan ulang, pembaruan garis, dan penanganan area setelah peninjauan.",
      scope: "Pemeriksaan area, perbaikan bagian aus atau rusak, pembaruan lapisan, dan pengecatan ulang bila perlu.",
      focus: "Kondisi permukaan dan dasar, retak atau genangan, drainase, serta bagian yang masih bisa dipertahankan."
    },
    {
      tag: "Material",
      title: "Permukaan & material",
      photo: "assets/photos/layanan-permukaan.jpg",
      alt: "Permukaan lapangan tenis dengan garis penandaan putih",
      desc: "Memilih permukaan dan material berdasarkan intensitas pemakaian serta kondisi lokasi.",
      scope: "Jenis permukaan, lapisan dasar, pemasangan rumput sintetis, sambungan, dan material pengisi.",
      focus: "Intensitas pemakaian, kerataan dasar, aliran air, karakter material, dan kebutuhan perawatan."
    },
    {
      tag: "Perlengkapan",
      title: "Pagar, jaring & perlengkapan",
      photo: "assets/photos/layanan-pagar.jpg",
      alt: "Jaring pengaman tinggi dan gawang di lapangan biru",
      desc: "Pagar pembatas, jaring, dan perlengkapan permainan masuk lingkup sesuai kebutuhan.",
      scope: "Pagar dan jaring pembatas, perlengkapan permainan, serta titik pemasangan yang terintegrasi dengan lapangan.",
      focus: "Batas lapangan, kebutuhan keselamatan, jenis olahraga, titik akses, dan struktur pendukung."
    },
    {
      tag: "Pendukung",
      title: "Drainase, lampu & sekitar",
      photo: "assets/photos/layanan-area-sekitar.jpg",
      alt: "Lapangan dengan lampu menyala saat senja dan area sekitar tertata",
      desc: "Pekerjaan pendukung dibahas dari tata letak, kebutuhan penggunaan, dan kondisi lokasi.",
      scope: "Penataan aliran air, pencahayaan, akses, dan area pendukung fasilitas.",
      focus: "Kontur lahan, arah limpasan, jalur utilitas, tata letak lampu, dan aktivitas di sekitar lokasi."
    }
  ],

  facilities: [
    { type: "tenis", tag: "Tenis", title: "Lapangan tenis", photo: "assets/photos/fasilitas-tenis.jpg", alt: "Beberapa lapangan tenis biru dengan net dan tribun penonton", desc: "Persiapan area, pilihan permukaan, pengecatan garis permainan, serta pagar pembatas." },
    { type: "multisport", tag: "Multisport", title: "Lapangan multisport", photo: "assets/photos/fasilitas-multisport.jpg", alt: "Lapangan basket dan multisport warna-warni dilihat dari udara", desc: "Penataan permukaan dan garis untuk beberapa olahraga dalam satu area, beserta pembatas dan area pendukung." },
    { type: "basket", tag: "Basket", title: "Lapangan basket outdoor", photo: "assets/photos/fasilitas-basket.jpg", alt: "Lapangan multisport biru dan hijau di atap gedung", desc: "Persiapan permukaan outdoor, pengecatan garis permainan, ring, dan perlengkapan pendukung." },
    { type: "badminton", tag: "Badminton", title: "Lapangan badminton", photo: "assets/photos/fasilitas-badminton.jpg", alt: "Lapangan badminton indoor dengan net dan dinding biru", desc: "Persiapan permukaan, pengecatan garis, pemasangan net, dan perlengkapan lapangan badminton." },
    { type: "indoor", tag: "Indoor", title: "Gedung olahraga indoor", photo: "assets/photos/fasilitas-gor-indoor.jpg", alt: "Gedung olahraga indoor dengan lantai kayu dan ring basket", desc: "Penataan fasilitas dalam gedung, sirkulasi, perlengkapan, dan akses pendukung." },
    { type: "perawatan", tag: "Perawatan", title: "Perawatan permukaan", photo: "assets/photos/fasilitas-perawatan.jpg", alt: "Garis penandaan lapangan yang mulai pudar", desc: "Perbaikan permukaan, pengecatan ulang, pembaruan garis, dan penanganan area aus." }
  ],

  /* Ukuran standar (panjang x lebar, meter). Area bebas di sekeliling lapangan dihitung terpisah. */
  sizes: [
    { name: "Futsal", l: 40, w: 20, note: "Standar 38–42 × 20–25 m; lapangan komunitas bisa lebih kecil." },
    { name: "Tenis (ganda)", l: 23.77, w: 10.97, note: "Belum termasuk area bebas di belakang dan samping garis." },
    { name: "Padel", l: 20, w: 10, note: "Dikelilingi dinding kaca dan jaring." },
    { name: "Basket", l: 28, w: 15, note: "Ukuran standar FIBA; lapangan outdoor sering lebih kecil." },
    { name: "Bola voli", l: 18, w: 9, note: "Ruang bebas minimal sekitar 3 m di tiap sisi." },
    { name: "Badminton (ganda)", l: 13.4, w: 6.1, note: "Tinggi ruang bebas di atas lapangan juga penting." }
  ],

  features: [
    "Lebih dari 15 tahun fokus di lapangan olahraga",
    "Survei lokasi sebelum penawaran",
    "Material dijelaskan beserta konsekuensinya",
    "Lingkup kecil maupun penuh dikerjakan serius",
    "Jadwal disepakati di awal",
    "Garansi mengikuti kesepakatan proyek"
  ],

  steps: [
    { title: "Konsultasi & survei", desc: "Diskusi kebutuhan dan peninjauan kondisi lahan." },
    { title: "Desain & estimasi", desc: "Desain, pilihan material, dan rencana anggaran yang transparan." },
    { title: "Kesepakatan proyek", desc: "Lingkup kerja, jadwal, biaya, dan ketentuan garansi disepakati." },
    { title: "Proses pengerjaan", desc: "Fondasi, permukaan, dan fasilitas lapangan dengan kontrol kualitas." },
    { title: "Serah terima", desc: "Pemeriksaan akhir bersama dan dukungan sesuai kesepakatan." }
  ],

  faq: [
    { q: "Berapa biaya membuat atau mengecat lapangan?", a: "Biaya bergantung pada jenis lapangan, luas, kondisi lahan, dan material yang dipilih, jadi kami tidak memasang harga baku. Setelah survei lokasi, Anda menerima rencana biaya yang rinci." },
    { q: "Bisa mengerjakan sebagian saja, misalnya hanya pengecatan?", a: "Bisa. Pekerjaan kecil seperti pengecatan ulang, pembaruan garis, atau pemasangan jaring dikerjakan sama seriusnya dengan paket penuh dari lahan kosong." },
    { q: "Berapa lama pengerjaannya?", a: "Durasi mengikuti lingkup dan kondisi lokasi. Jadwal disepakati sebelum pekerjaan dimulai dan dituangkan dalam kesepakatan proyek." },
    { q: "Bagaimana dengan garansi?", a: "Cakupan dan masa garansi mengikuti kesepakatan masing-masing proyek, dan dibahas sejak tahap estimasi." },
    { q: "Apakah melayani luar Tulungagung?", a: "Kantor kami di Gondang, Tulungagung. Untuk lokasi lain, kirim kota atau kabupaten Anda lewat WhatsApp agar bisa dibahas." },
    { q: "Apa yang perlu disiapkan sebelum konsultasi?", a: "Jenis lapangan, perkiraan lokasi, dan gambaran kebutuhan. Foto lahan sangat membantu, tetapi tidak wajib." }
  ]
};
