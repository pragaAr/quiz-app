const quizData = {
  level1: {
    theme: 'Hidup Sehari-hari',
    questions: [
      {
        question:
          'Kalau kamu dikasih dua pilihan: tidur atau makan, kamu pilih?',
        answers: ['Tidur', 'Makan', 'Dua-duanya dong', 'Scroll TikTok dulu'],
        correct: 2,
      },
      {
        question: 'Kenapa jalanan macet?',
        answers: [
          'Karena mobilnya banyak',
          'Karena semua pengendara merasa paling benar',
          'Karena lampu merahnya lama',
          'Karena kamu belum lewat situ',
        ],
        correct: 1,
      },
      {
        question:
          'Kalau kucing bisa ngomong, hal pertama yang dia bilang ke kamu?',
        answers: [
          '"Makananku mana?"',
          '"Aku sayang kamu"',
          '"Keluar dari kamarku!"',
          '"Miaw Miaw!!!"',
        ],
        correct: 0,
      },
      {
        question: 'Apa kepanjangan dari T.I.D.U.R?',
        answers: [
          'Tidur Itu Dunia Unik Rileks',
          'Tiap Individu Doyan Urusan Ranjang',
          'Tidur Itu Dosa? Uh, Rileks aja!',
          'Terserah, Intinya Dingin Udan Rileks',
        ],
        correct: 1,
      },
      {
        question: 'Kalau nasi goreng bisa bicara, dia bakal bilang?',
        answers: [
          '"Aku selalu jadi menu andalan"',
          '"Berhenti nyampurin aku sama sosis instan!"',
          '"Tambah kecap dikit lagi dong"',
          '"Kenapa gak pilih aku tiap pagi?"',
        ],
        correct: 2,
      },
    ],
  },
  level2: {
    theme: 'Logika Warung Kopi',
    questions: [
      {
        question: 'Kenapa kopi selalu dihubungkan dengan begadang?',
        answers: [
          'Karena kopi adalah teman setia para night owl',
          'Karena kopi lebih setia daripada mantan',
          'Karena kopi bisa bikin mata melek walau hati tertidur',
          'Semua jawaban benar',
        ],
        correct: 3,
      },
      {
        question: 'Apa yang dilakukan remote TV saat hilang?',
        answers: [
          'Bersembunyi di balik bantal',
          'Pergi jalan-jalan tanpa pamit',
          'Menjadi bagian dari eksistensi lain',
          'Semua jawaban benar',
        ],
        correct: 3,
      },
      {
        question: 'Kenapa kita selalu lupa apa yang mau dicari di kulkas?',
        answers: [
          'Karena kulkas punya medan magnet pelupa',
          'Karena otak kita restart setiap buka kulkas',
          'Karena sebenarnya kita cuma pengin liat isi kulkas',
          'Semua jawaban benar',
        ],
        correct: 3,
      },
      {
        question: 'Apa bedanya hujan dan mantan?',
        answers: [
          'Hujan datang dan pergi, mantan cuma pergi',
          'Hujan bikin basah, mantan bikin sakit hati',
          'Hujan diharapkan, mantan dihindari',
          'Semua jawaban benar',
        ],
        correct: 3,
      },
      {
        question: 'Kenapa kita selalu ketiduran saat nonton film seru?',
        answers: [
          'Karena tubuh kita lebih butuh tidur daripada hiburan',
          'Karena filmnya terlalu seru sampai otak overload',
          'Karena sofa terlalu nyaman untuk dilawan',
          'Semua jawaban benar',
        ],
        correct: 3,
      },
    ],
  },
};

// level3: {
//   theme: 'Filsafat Receh',
//   questions: [
//     {
//       question: 'Apa yang lebih setia daripada pacar?',
//       answers: [
//         'Notifikasi sosmed',
//         'Tagihan bulanan',
//         'Lapar yang datang setiap jam',
//         'Semua jawaban benar',
//       ],
//       correct: 3,
//     },
//     {
//       question: 'Kenapa kita selalu lapar tengah malam?',
//       answers: [
//         'Karena perut punya alarm sendiri',
//         'Karena makanan tengah malam lebih enak',
//         'Karena kita pengin nguji kekuatan tekad diet',
//         'Semua jawaban benar',
//       ],
//       correct: 3,
//     },
//     {
//       question: 'Apa yang dilakukan HP saat baterainya 1%?',
//       answers: [
//         'Berpamitan sebelum mati',
//         'Mengirim sinyal SOS ke pemiliknya',
//         'Mengumpulkan sisa tenaga untuk notifikasi terakhir',
//         'Semua jawaban benar',
//       ],
//       correct: 3,
//     },
//     {
//       question: 'Kenapa kita selalu menunda-nunda?',
//       answers: [
//         'Karena besok ada waktu yang lebih baik',
//         'Karena tekanan deadline bikin lebih kreatif',
//         'Karena menunda adalah seni',
//         'Semua jawaban benar',
//       ],
//       correct: 3,
//     },
//     {
//       question: 'Apa rahasia umur panjang?',
//       answers: [
//         'Makan sayur dan olahraga',
//         'Tidak usah terlalu serius dalam hidup',
//         'Selalu ada alasan untuk tertawa',
//         'Semua jawaban benar',
//       ],
//       correct: 3,
//     },
//   ],
// },
// level4: {
//   theme: 'Logika Receh Sehari-hari',
//   questions: [
//     {
//       question: 'Kenapa pintu selalu dibuka dari depan?',
//       answers: [
//         'Karena kalo dari belakang namanya jendela',
//         'Karena engselnya di situ',
//         'Karena aturan dunia',
//         'Karena biar sopan',
//         'Karena pintu depan lebih keren',
//       ],
//       correct: 1,
//     },
//     {
//       question: 'Kenapa sandal selalu hilang satu?',
//       answers: [
//         'Karena jodohnya kabur',
//         'Karena satunya liburan',
//         'Karena dipinjem tetangga',
//         'Karena kebanyakan mikir',
//         'Karena itu hukum alam',
//       ],
//       correct: 0,
//     },
//     {
//       question: 'Kenapa kita harus mandi?',
//       answers: [
//         'Biar wangi',
//         'Biar segar',
//         'Biar ngantuk ilang',
//         'Biar tetangga nggak protes',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa nasi dimakan pake sendok?',
//       answers: [
//         'Karena garpu nyolok',
//         'Karena tangan kotor',
//         'Karena tradisi',
//         'Karena nasi takut garpu',
//         'Karena lebih cepat',
//       ],
//       correct: 0,
//     },
//     {
//       question: 'Kenapa bantal bentuknya kotak?',
//       answers: [
//         'Biar gampang dijahit',
//         'Biar nggak ngelinding',
//         'Karena bentuk segitiga susah',
//         'Karena peraturan perbantalan dunia',
//         'Karena kepala juga kotak (kata orang stres)',
//       ],
//       correct: 1,
//     },
//   ],
// },
// level5: {
//   theme: 'Tebak-tebakan Kantoran',
//   questions: [
//     {
//       question: 'Kenapa printer suka error?',
//       answers: [
//         'Karena overwork',
//         'Karena drama sama tinta',
//         'Karena kabelnya ngambek',
//         'Karena dia butuh liburan',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Laptop kenapa cepat panas?',
//       answers: [
//         'Karena kerja terus',
//         'Karena nggak pake kipas',
//         'Karena deadline',
//         'Karena stress',
//         'Karena banyak tab Chrome',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa file suka corrupt?',
//       answers: [
//         'Karena salah save',
//         'Karena jenuh',
//         'Karena udah tua',
//         'Karena virus',
//         'Karena kebanyakan gosip',
//       ],
//       correct: 3,
//     },
//     {
//       question: 'Kenapa jam dinding bunyinya tik-tok?',
//       answers: [
//         'Karena nggak bisa nyanyi',
//         'Karena itu suara waktu',
//         'Karena gabut',
//         'Karena belum di-mute',
//         'Karena kerja terus',
//       ],
//       correct: 1,
//     },
//     {
//       question:
//         'Kenapa bos sering bilang ‘segera’ tapi nggak kasih deadline?',
//       answers: [
//         'Karena misterius',
//         'Karena pengen keliatan tegas',
//         'Karena nggak ngerti waktu',
//         'Karena ‘segera’ fleksibel',
//         'Karena udah template',
//       ],
//       correct: 4,
//     },
//   ],
// },
// level6: {
//   theme: 'Transportasi Kocak',
//   questions: [
//     {
//       question: 'Kenapa helm bentuknya bulat?',
//       answers: [
//         'Biar kepala aman',
//         'Biar nggak nyangkut',
//         'Biar cocok sama kepala',
//         'Karena kotak aneh',
//         'Karena bentuknya udah baku',
//       ],
//       correct: 2,
//     },
//     {
//       question: 'Kenapa mobil ada klakson?',
//       answers: [
//         'Biar nyapa orang',
//         'Biar bisa marah sopan',
//         'Biar ngetes suara',
//         'Biar nggak tabrakan',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa motor bisa jatuh?',
//       answers: [
//         'Karena kehilangan keseimbangan',
//         'Karena terlalu cepat',
//         'Karena aspal licin',
//         'Karena digoda trotoar',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa spion penting?',
//       answers: [
//         'Biar tahu masa lalu',
//         'Biar lihat belakang',
//         'Biar gaya',
//         'Biar aman',
//         'Karena undang-undang',
//       ],
//       correct: 1,
//     },
//     {
//       question: 'Kenapa bensin mahal?',
//       answers: [
//         'Karena global',
//         'Karena langka',
//         'Karena minyaknya baper',
//         'Karena semua salah cuaca',
//         'Karena tukang bensin capek',
//       ],
//       correct: 0,
//     },
//   ],
// },
// level7: {
//   theme: 'Sekolah & Pelajar Absurd',
//   questions: [
//     {
//       question: 'Kenapa murid disuruh nulis?',
//       answers: [
//         'Biar inget',
//         'Biar capek',
//         'Biar guru santai',
//         'Biar habis pulpen',
//         'Biar latihan ujian',
//       ],
//       correct: 0,
//     },
//     {
//       question: 'Kenapa bel sekolah bunyinya keras?',
//       answers: [
//         'Biar semua dengar',
//         'Biar dramatis',
//         'Biar kayak alarm kebakaran',
//         'Biar ada semangat',
//         'Karena ga punya volume kecil',
//       ],
//       correct: 0,
//     },
//     {
//       question: 'Kenapa nilai 100 susah didapat?',
//       answers: [
//         'Karena guru juga manusia',
//         'Karena sistem',
//         'Karena muridnya ngantuk',
//         'Karena nilai 100 mitos',
//         'Karena soalnya hidup',
//       ],
//       correct: 3,
//     },
//     {
//       question: 'Kenapa pensil punya penghapus?',
//       answers: [
//         'Karena manusia suka salah',
//         'Karena koreksi penting',
//         'Karena biar seimbang',
//         'Karena desainnya lucu',
//         'Karena sejarah',
//       ],
//       correct: 0,
//     },
//     {
//       question: 'Kenapa ujian disebut ujian?',
//       answers: [
//         'Karena menguji kesabaran',
//         'Karena menguji otak',
//         'Karena tradisi',
//         'Karena biar menegangkan',
//         'Karena semua benar',
//       ],
//       correct: 4,
//     },
//   ],
// },
// level8: {
//   theme: 'Teknologi & Internet Receh',
//   questions: [
//     {
//       question: 'Kenapa WiFi suka hilang?',
//       answers: [
//         'Karena sinyal lelah',
//         'Karena tembok tebal',
//         'Karena router baper',
//         'Karena tetangga numpang',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa baterai cepat habis?',
//       answers: [
//         'Karena scrolling terus',
//         'Karena main game',
//         'Karena sinar matahari nggak ngisi',
//         'Karena charger nggak niat',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa HP bisa nge-hang?',
//       answers: [
//         'Karena stres',
//         'Karena panas',
//         'Karena kebanyakan aplikasi',
//         'Karena overthinking',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa loading lama?',
//       answers: [
//         'Karena sinyal lemah',
//         'Karena server ngopi',
//         'Karena file besar',
//         'Karena kesabaran diuji',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa AI disebut pintar?',
//       answers: [
//         'Karena banyak data',
//         'Karena bisa jawab cepat',
//         'Karena sering belajar',
//         'Karena manusia capek mikir',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//   ],
// },
// level9: {
//   theme: 'Alam & Cuaca Kocak',
//   questions: [
//     {
//       question: 'Kenapa hujan turun dari langit?',
//       answers: [
//         'Karena nggak bisa naik',
//         'Karena bumi di bawah',
//         'Karena gravitasi',
//         'Karena awannya tumpah',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa petir nyamber?',
//       answers: [
//         'Karena dia cepat marah',
//         'Karena ada muatan listrik',
//         'Karena cari perhatian',
//         'Karena awannya berantem',
//         'Karena tegangan tinggi',
//       ],
//       correct: 1,
//     },
//     {
//       question: 'Kenapa angin bisa bertiup?',
//       answers: [
//         'Karena tekanan beda',
//         'Karena udara pindah',
//         'Karena ngikutin aliran gosip',
//         'Karena bumi muter',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa matahari panas?',
//       answers: [
//         'Karena jauh tapi sombong',
//         'Karena reaksinya nuklir',
//         'Karena nggak punya AC',
//         'Karena kerja 24 jam',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa pelangi muncul abis hujan?',
//       answers: [
//         'Karena sinar matahari nembus air',
//         'Karena efek cahaya',
//         'Karena hujan pengen minta maaf',
//         'Karena bonus alam',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa laut asin?',
//       answers: [
//         'Karena air mata ikan',
//         'Karena garam alami',
//         'Karena reaksi mineral',
//         'Karena efek sirkulasi bumi',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//   ],
// },
// level10: {
//   theme: 'Sejarah Ngawur',
//   questions: [
//     {
//       question: 'Kenapa manusia purba hidup di gua?',
//       answers: [
//         'Karena belum ada rumah',
//         'Karena guanya gratis',
//         'Karena belum tahu kontrakan',
//         'Karena sinyal jelek di luar',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Siapa penemu listrik?',
//       answers: [
//         'Thomas Edison',
//         'Michael Faraday',
//         'Ben Franklin',
//         'Iron Man',
//         'Orang iseng pegang petir',
//       ],
//       correct: 2,
//     },
//     {
//       question: 'Kenapa zaman dulu belum ada HP?',
//       answers: [
//         'Karena baterai belum ditemukan',
//         'Karena manusia sibuk berburu',
//         'Karena belum ada sinyal',
//         'Karena belum viral',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa raja zaman dulu pakai mahkota?',
//       answers: [
//         'Biar kelihatan raja',
//         'Biar nggak botak',
//         'Biar gaya',
//         'Karena nggak ada topi',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa piramida bentuknya segitiga?',
//       answers: [
//         'Biar stabil',
//         'Biar gampang dibangun',
//         'Biar nggak jatuh',
//         'Biar beda dari rumah tetangga',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa surat dulu dikirim pake burung?',
//       answers: [
//         'Karena belum ada kurir',
//         'Karena burung rajin',
//         'Karena hemat ongkir',
//         'Karena burung ngerti alamat',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//   ],
// },
// level11: {
//   theme: 'Makanan & Minuman Absurd',
//   questions: [
//     {
//       question: 'Kenapa kopi pahit?',
//       answers: [
//         'Karena belum dikasih gula',
//         'Karena hidup juga pahit',
//         'Karena bijinya begitu',
//         'Karena diseduh mantan',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa mie instan cepat matang?',
//       answers: [
//         'Karena udah disiapin pabrik',
//         'Karena pengen praktis',
//         'Karena air panas',
//         'Karena ngebut',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa es krim meleleh?',
//       answers: [
//         'Karena panas',
//         'Karena nggak tahan tekanan hidup',
//         'Karena sifat fisika',
//         'Karena disayang manusia',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa sambal pedas?',
//       answers: [
//         'Karena cabai',
//         'Karena niatnya begitu',
//         'Karena biar semangat',
//         'Karena lidah tantangan',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa nasi goreng malam lebih enak?',
//       answers: [
//         'Karena lapar malam lebih dalam',
//         'Karena udara dingin',
//         'Karena bumbu lebih meresap',
//         'Karena efek lampu jalan',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//   ],
// },
// level12: {
//   theme: 'Random Receh Campuran',
//   questions: [
//     {
//       question: 'Kenapa jam weker bunyi pagi?',
//       answers: [
//         'Karena malam dia tidur',
//         'Karena setelannya gitu',
//         'Karena tanggung jawabnya tinggi',
//         'Karena disuruh manusia',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa kursi punya empat kaki?',
//       answers: [
//         'Biar stabil',
//         'Biar seimbang',
//         'Karena tiga kurang',
//         'Karena lima kebanyakan',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa kaca bening?',
//       answers: [
//         'Karena transparan',
//         'Karena biar kelihatan',
//         'Karena ga punya privasi',
//         'Karena bahan dasarnya gitu',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa pensil disebut pensil?',
//       answers: [
//         'Karena bukan pulpen',
//         'Karena sejarah bahasa',
//         'Karena bahan grafit',
//         'Karena marketing',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa jalan raya disebut raya?',
//       answers: [
//         'Karena besar',
//         'Karena bukan gang',
//         'Karena sering dipakai',
//         'Karena banyak drama',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//     {
//       question: 'Kenapa manusia ketawa?',
//       answers: [
//         'Karena lucu',
//         'Karena refleks',
//         'Karena hormon endorfin',
//         'Karena ngakak itu sehat',
//         'Semua benar',
//       ],
//       correct: 4,
//     },
//   ],
// },
