// Data dummy. Harga tiket dan jam buka hanya perkiraan untuk keperluan tugas.
// Untuk memakai foto asli: simpan file di public/images/ lalu ubah properti "gambar".
export const destinations = [
  {
    id: 1,
    nama: 'Pantai Kuta',
    kota: 'Bali',
    kategori: 'Pantai',
    harga: 0,
    jamBuka: '06.00 - 19.00 WITA',
    alamat: 'Jl. Pantai Kuta, Kuta, Kabupaten Badung, Bali 80361',
    rating: 4.6,
    unggulan: true,
    gambar: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Pantai_Kuta_sejuta_cinta.jpg?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    ringkasan: 'Pantai ikonik di Bali dengan hamparan pasir panjang dan pemandangan matahari terbenam.',
    deskripsi: 'Pantai Kuta adalah salah satu pantai paling terkenal di Bali. Garis pantainya panjang dan landai sehingga cocok untuk berjalan santai, bermain air, serta belajar berselancar. Menjelang sore, pengunjung ramai berkumpul untuk menikmati matahari terbenam. Di sekitar pantai tersedia banyak penginapan, tempat makan, dan toko suvenir.'
  },
  {
    id: 2,
    nama: 'Pura Uluwatu',
    kota: 'Bali',
    kategori: 'Wisata Budaya',
    harga: 50000,
    jamBuka: '07.00 - 19.00 WITA',
    alamat: 'Jl. Raya Uluwatu, Pecatu, Kuta Selatan, Kabupaten Badung, Bali 80361',
    rating: 4.8,
    unggulan: true,
    gambar: 'https://www.rentalmobilbali.net/wp-content/uploads/2023/12/Keagungan-Pura-Uluwatu-di-Atas-Tebing-Feature-Image.jpg',
    ringkasan: 'Pura di atas tebing tepi laut yang terkenal dengan pertunjukan Tari Kecak.',
    deskripsi: 'Pura Luhur Uluwatu berdiri di ujung tebing yang menghadap Samudra Hindia. Selain menjadi tempat ibadah umat Hindu, kawasan ini dikenal karena pertunjukan Tari Kecak saat senja (tiket pertunjukan terpisah). Pengunjung wajib berpakaian sopan dan memakai kain atau selendang yang disediakan, serta menjaga barang bawaan dari monyet.'
  },
  {
    id: 3,
    nama: 'Candi Prambanan',
    kota: 'Yogyakarta',
    kategori: 'Wisata Budaya',
    harga: 50000,
    jamBuka: '06.30 - 17.00 WIB',
    alamat: 'Jl. Raya Solo - Yogyakarta, Bokoharjo, Prambanan, Kabupaten Sleman, DI Yogyakarta 55571',
    rating: 4.8,
    unggulan: true,
    gambar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQssQnVAKMSNkaSUT9QQmTbnYNGHGu7uzkDxwBnkgDfqw&s=10',
    ringkasan: 'Kompleks candi Hindu megah dari abad ke-9 yang berstatus Warisan Dunia UNESCO.',
    deskripsi: 'Candi Prambanan merupakan kompleks candi Hindu terbesar di Indonesia yang dibangun pada abad ke-9. Candi utamanya dipersembahkan untuk Siwa, Wisnu, dan Brahma. Relief Ramayana menghiasi dinding candi. Kawasan yang luas ini cocok untuk wisata sejarah, fotografi, dan menikmati pertunjukan Sendratari Ramayana pada jadwal tertentu.'
  },
  {
    id: 4,
    nama: 'Pantai Parangtritis',
    kota: 'Yogyakarta',
    kategori: 'Pantai',
    harga: 15000,
    jamBuka: 'Buka 24 jam',
    alamat: 'Jl. Parangtritis, Parangtritis, Kretek, Kabupaten Bantul, DI Yogyakarta 55772',
    rating: 4.4,
    unggulan: false,
    gambar: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQu56bRIG82kasv5ePq0WOko1FKT95OOydAqiaeUa4GuTsXYZNQ',
    ringkasan: 'Pantai selatan dengan gumuk pasir, delman, dan panorama senja yang luas.',
    deskripsi: 'Pantai Parangtritis berada di pesisir selatan Yogyakarta dan dikenal dengan pasir gelap serta ombaknya yang besar. Pengunjung dapat naik delman atau ATV menyusuri pantai, juga mengunjungi gumuk pasir di dekatnya. Demi keselamatan, pengunjung dilarang berenang terlalu ke tengah.'
  },
  {
    id: 5,
    nama: 'Kawah Putih',
    kota: 'Bandung',
    kategori: 'Pegunungan',
    harga: 31000,
    jamBuka: '07.00 - 17.00 WIB',
    alamat: 'Jl. Raya Soreang - Ciwidey, Sugihmukti, Pasirjambu, Kabupaten Bandung, Jawa Barat 40973',
    rating: 4.7,
    unggulan: true,
    gambar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOOMW13yCMe8NRSTZD6bP9OF6PMeDIeon1GP15vRLTuA&s=10',
    ringkasan: 'Danau kawah berwarna putih kehijauan di kawasan pegunungan Ciwidey yang sejuk.',
    deskripsi: 'Kawah Putih adalah danau vulkanik di Gunung Patuha. Warna airnya dapat berubah dari putih kehijauan hingga toska. Udara di kawasan ini sejuk dan sering berkabut. Pengunjung disarankan memakai jaket, membawa masker, dan tidak terlalu lama berada di dekat kawah karena kandungan belerang.'
  },
  {
    id: 6,
    nama: 'Trans Studio Bandung',
    kota: 'Bandung',
    kategori: 'Taman Hiburan',
    harga: 200000,
    jamBuka: '10.00 - 18.00 WIB',
    alamat: 'Jl. Gatot Subroto No. 289, Cibangkong, Batununggal, Kota Bandung, Jawa Barat 40273',
    rating: 4.6,
    unggulan: false,
    gambar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgRiDOJVgiQmmj5AFCGGW3iKU_ZmTSra3BKw7mKqQ__VlQsv3-GrKegjKl&s=10',
    ringkasan: 'Taman hiburan dalam ruangan dengan beragam wahana seru untuk keluarga.',
    deskripsi: 'Trans Studio Bandung adalah taman hiburan dalam ruangan yang bisa dinikmati tanpa khawatir hujan atau panas. Tersedia wahana pemacu adrenalin, wahana ramah anak, serta pertunjukan. Lokasinya menyatu dengan pusat perbelanjaan sehingga mudah mencari makanan dan kebutuhan lain.'
  },
  {
    id: 7,
    nama: 'Grand Indonesia',
    kota: 'Jakarta',
    kategori: 'Mall',
    harga: 0,
    jamBuka: '10.00 - 22.00 WIB',
    alamat: 'Jl. M.H. Thamrin No. 1, Menteng, Kota Jakarta Pusat, DKI Jakarta 10310',
    rating: 4.7,
    unggulan: false,
    gambar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScpbsWQUiRHjG2LbxtFxFNy0ARf6Af32m4-TicfoQmqA&s=10',
    ringkasan: 'Pusat perbelanjaan besar di jantung Jakarta dengan toko, bioskop, dan kuliner.',
    deskripsi: 'Grand Indonesia merupakan pusat perbelanjaan di kawasan Bundaran HI. Mall ini menghadirkan banyak gerai fesyen, restoran, bioskop, dan area bertema. Aksesnya mudah menggunakan MRT dan TransJakarta. Masuk mall tidak dipungut biaya.'
  },
  {
    id: 8,
    nama: 'Dunia Fantasi (Dufan)',
    kota: 'Jakarta',
    kategori: 'Taman Hiburan',
    harga: 275000,
    jamBuka: '10.00 - 18.00 WIB',
    alamat: 'Jl. Lodan Timur No. 7, Ancol, Pademangan, Kota Jakarta Utara, DKI Jakarta 14430',
    rating: 4.6,
    unggulan: true,
    gambar: 'https://s-light.tiket.photos/t/01E25EBZS3W0FY9GTG6C42E1SE/rsfit19201280gsm/events/2024/08/13/0690e857-3357-4cf3-b5b5-eba744f6a784-1723534166661-a4d73af005989d6f43f3863990e8db2c.jpg',
    ringkasan: 'Taman hiburan di kawasan Ancol dengan puluhan wahana untuk segala usia.',
    deskripsi: 'Dunia Fantasi atau Dufan adalah taman hiburan di kawasan Taman Impian Jaya Ancol. Wahananya beragam, mulai dari roller coaster hingga wahana santai untuk anak. Datang lebih pagi disarankan agar antrean tidak terlalu panjang. Tiket gerbang Ancol dapat dikenakan terpisah.'
  },
  {
    id: 9,
    nama: 'Pantai Manggar',
    kota: 'Balikpapan',
    kategori: 'Pantai',
    harga: 10000,
    jamBuka: '06.00 - 18.00 WITA',
    alamat: 'Jl. Mulawarman, Manggar, Balikpapan Timur, Kota Balikpapan, Kalimantan Timur 76116',
    rating: 4.3,
    unggulan: false,
    gambar: 'https://investasi.balikpapan.go.id/storage/HalamanMenu/Gambar/1688659487.jpg',
    ringkasan: 'Pantai favorit warga Balikpapan dengan deretan cemara laut dan gazebo.',
    deskripsi: 'Pantai Manggar Segarasari memiliki pasir yang luas dan ombak yang relatif tenang. Deretan pohon membuat suasana teduh untuk piknik keluarga. Tersedia gazebo, warung makan, dan penyewaan permainan air seperti banana boat.'
  },
  {
    id: 10,
    nama: 'Plaza Balikpapan',
    kota: 'Balikpapan',
    kategori: 'Mall',
    harga: 0,
    jamBuka: '10.00 - 22.00 WITA',
    alamat: 'Jl. Jenderal Sudirman No. 1, Klandasan Ilir, Balikpapan Kota, Kota Balikpapan, Kalimantan Timur 76113',
    rating: 4.4,
    unggulan: false,
    gambar: 'https://www.agungpodomoroland.com/assets/projects/tn/Banner___Plaza_Balikpapan__1200x725px_lama1__220_170.jpg',
    ringkasan: 'Mall di pusat kota yang praktis untuk belanja, makan, dan bersantai.',
    deskripsi: 'Plaza Balikpapan berada di kawasan Klandasan yang strategis dan dekat dengan pesisir. Di dalamnya terdapat gerai fesyen, tempat makan, serta area hiburan keluarga. Cocok sebagai tempat singgah saat menjelajahi pusat kota.'
  },
  {
    id: 11,
    nama: 'Gunung Bromo',
    kota: 'Malang',
    kategori: 'Pegunungan',
    harga: 54000,
    jamBuka: 'Buka sesuai jadwal Taman Nasional',
    alamat: 'Kawasan Taman Nasional Bromo Tengger Semeru, akses via Poncokusumo, Kabupaten Malang, Jawa Timur 65157',
    rating: 4.9,
    unggulan: true,
    gambar: 'https://lh3.googleusercontent.com/grass-cs/AL4_8Wh8xZRxEEpMws8GoyNibzVvBzgjsrXHqoZ7GiQ3efi_s9d3DwHTcpSO6KK1OsQS44EUHAlTab_Bzgl7-xcxCfzP9xHmharaOWFfF1qYcKYEkH-KjQ3izQIi5KJc339zmpQNJFUx=w326-h312-n-k-no',
    ringkasan: 'Gunung berapi dengan lautan pasir dan pemandangan matahari terbit yang memukau.',
    deskripsi: 'Gunung Bromo adalah gunung berapi aktif di kawasan Taman Nasional Bromo Tengger Semeru. Wisatawan biasanya berangkat dini hari menggunakan jip untuk melihat matahari terbit, lalu menyeberangi lautan pasir menuju kawah. Bawa pakaian hangat dan periksa status aktivitas gunung sebelum berangkat.'
  },
  {
    id: 12,
    nama: 'Jatim Park 2',
    kota: 'Malang',
    kategori: 'Taman Hiburan',
    harga: 120000,
    jamBuka: '08.30 - 16.30 WIB',
    alamat: 'Jl. Oro-Oro Ombo No. 9, Temas, Kota Batu, Jawa Timur 65315',
    rating: 4.7,
    unggulan: false,
    gambar: 'https://assets.telkomsel.com/public/2025-04/Seru-Banget-Panduan-Ke-Jatim-Park-2-Buat-Liburan-Tanpa-Drama.jpg?VersionId=NELWM1Xpp1C6UOZ2e1U5bbqogVYrKSKo',
    ringkasan: 'Wisata edukasi satwa dan museum yang berada di Batu, kawasan Malang Raya.',
    deskripsi: 'Jatim Park 2 memadukan kebun binatang modern (Batu Secret Zoo) dan museum satwa. Tempat ini cocok untuk wisata keluarga sekaligus belajar mengenal berbagai hewan. Lokasinya berada di Kota Batu yang termasuk kawasan wisata Malang Raya.'
  },
  {
    id: 13,
    nama: 'Alun-Alun Kota Malang',
    kota: 'Malang',
    kategori: 'Taman Kota',
    harga: 0,
    jamBuka: 'Buka 24 jam',
    alamat: 'Jl. Merdeka Selatan, Kiduldalem, Klojen, Kota Malang, Jawa Timur 65119',
    rating: 4.3,
    unggulan: false,
    gambar: 'https://lh3.googleusercontent.com/grass-cs/AL4_8WiQ8NXbBKfVdwELYQUtjsITWbR6GP6iavyaML_zkG3r-B81pEmElSD7epmyZ2fHOAN6trfwCNVuCh0png9qdacW9PeozbLjoKAKhVcaLCRfhUq63t6b4onYKXFYxteUmBq0BdWP3_hEyIpp=w326-h312-n-k-no',
    ringkasan: 'Ruang terbuka hijau di pusat kota dengan air mancur dan area bermain gratis.',
    deskripsi: 'Alun-Alun Kota Malang adalah ruang publik yang rindang di pusat kota. Pengunjung dapat bersantai, melihat air mancur, dan mengajak anak ke area bermain. Di sekitarnya terdapat masjid, gereja bersejarah, serta banyak pilihan jajanan.'
  },
  {
    id: 14,
    nama: 'Dandito',
    kota: 'Balikpapan',
    kategori: 'Kuliner',
    harga: 30000,
    jamBuka: '08.00 - 21.30 WITA',
    alamat: 'Jl. Marsma R. Iswahyudi No.70, Gn. Bahagia, Kecamatan Balikpapan Selatan, Kota Balikpapan, Kalimantan Timur 76114',
    rating: 4.6,
    unggulan: false,
    gambar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcvMI5kIoCEbwfZCtHmVBbOeQqSn4vtdCMyeIohl8TqQ&s=10',
    ringkasan: 'Wisata keluarga bernuansa alam dengan area makan dan tempat bersantai.',
    deskripsi: 'Restauran bernuansa santai yg menhidangkan beragam masakan kepiting dan populer dengan saosnya.'
  }
]

export const cities = ['Bali', 'Yogyakarta', 'Bandung', 'Jakarta', 'Balikpapan', 'Malang']

export const categories = [
  { nama: 'Pantai', ikon: 'fa-umbrella-beach', deskripsi: 'Pasir, ombak, dan matahari terbenam.' },
  { nama: 'Pegunungan', ikon: 'fa-mountain-sun', deskripsi: 'Udara sejuk dan panorama alam dari ketinggian.' },
  { nama: 'Mall', ikon: 'fa-bag-shopping', deskripsi: 'Belanja, bioskop, dan hiburan di satu tempat.' },
  { nama: 'Wisata Budaya', ikon: 'fa-landmark', deskripsi: 'Candi, pura, dan warisan sejarah Nusantara.' },
  { nama: 'Taman Hiburan', ikon: 'fa-ticket', deskripsi: 'Wahana seru untuk keluarga dan teman.' },
  { nama: 'Kuliner', ikon: 'fa-utensils', deskripsi: 'Tempat bersantai sambil menikmati hidangan.' },
  { nama: 'Taman Kota', ikon: 'fa-tree', deskripsi: 'Ruang hijau terbuka untuk rehat sejenak.' }
]

export const priceRanges = [
  { value: '', label: 'Semua Harga', min: 0, max: Infinity },
  { value: 'gratis', label: 'Gratis', min: 0, max: 0 },
  { value: 'murah', label: 'Rp1 - Rp25.000', min: 1, max: 25000 },
  { value: 'sedang', label: 'Rp25.001 - Rp100.000', min: 25001, max: 100000 },
  { value: 'mahal', label: 'Di atas Rp100.000', min: 100001, max: Infinity }
]

export function formatHarga(harga) {
  if (harga === 0) return 'Gratis'
  return 'Rp' + harga.toLocaleString('id-ID')
}
