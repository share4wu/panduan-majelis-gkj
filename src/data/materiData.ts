export type BookKey = 'ppa' | 'tgtl';

export interface MateriSection {
  heading: string;
  reference: string;
  points: string[];
}

export interface MateriTopic {
  id: string;
  book: BookKey;
  orderNumber: number;
  title: string;
  sourceRef: string;
  shortDesc: string;
  sections: MateriSection[];
  speechText: string;
}

export const PPA_TOPICS: MateriTopic[] = [
  {
    id: 'ppa-pendahuluan-bab1',
    book: 'ppa',
    orderNumber: 1,
    title: 'Pendahuluan & Bab I: Ajaran Gereja',
    sourceRef: 'PPA GKJ 2019 · hal. 1–17',
    shortDesc: 'Sejarah lahirnya PPA GKJ, empat prinsip Reformasi, pendekatan soteriologis, dan fungsi ajaran.',
    sections: [
      {
        heading: 'Sejarah & Watak PPA GKJ Edisi 2019',
        reference: 'Pendahuluan · hal. 1–15',
        points: [
          'PPA GKJ pertama kali disahkan pada Sidang Sinode Terbatas 1996, menggantikan Piwulang Agami Kristen (Katekhismus Heidelberg) yang dipakai sejak berdirinya GKJ tahun 1931.',
          'Direvisi pada Edisi 2005 dan disesuaikan kembali menjadi Edisi 2019 (mandat Sidang Sinode Istimewa 2015 & Sidang Sinode XXVII 2016) agar selaras dengan TGTL 2015 yang berwatak pastoral transformatif.',
          'Tetap memelihara empat prinsip Reformasi Abad XVI: sola gratia (hanya anugerah), solo Christo (hanya Kristus), sola fide (hanya iman), dan sola scriptura (hanya Alkitab).',
          'Disusun dengan pendekatan soteriologis (berpusat pada karya penyelamatan Allah) dan cara berpikir fungsional.',
        ],
      },
      {
        heading: 'Fungsi & Kedudukan Ajaran Gereja',
        reference: 'Bab I Ajaran Gereja · hal. 16–17',
        points: [
          'PPA GKJ berfungsi sebagai: (1) pengakuan iman gereja, (2) ajaran yang diajarkan kepada warga dan simpatisan, serta (3) pedoman hidup dan pelaksanaan tugas panggilan gereja.',
          'PPA GKJ bersumber pada Alkitab, tetapi TIDAK menggantikan Alkitab; kewibawaan Alkitab selalu lebih tinggi daripada ajaran gereja.',
          'Ajaran gereja dapat dikoreksi atau diubah melalui prosedur gerejawi yang sah apabila ditemukan kekeliruan penafsiran atau sudah tidak memadai menjawab tantangan zaman.',
        ],
      },
    ],
    speechText:
      'Buku satu PPA GKJ, bagian satu: Pendahuluan dan Bab 1 tentang Ajaran Gereja, halaman 1 hingga 17. PPA GKJ Edisi 2019 berakar pada ajaran Reformasi: hanya oleh anugerah, hanya melalui Kristus, hanya oleh iman, dan hanya berdasar Alkitab. PPA GKJ disusun dengan pendekatan karya penyelamatan Allah dan diselaraskan dengan watak pastoral transformatif TGTL 2015. Fungsinya ada tiga, yaitu sebagai pengakuan iman gereja, ajaran yang diajarkan kepada warga, dan pedoman hidup serta pelayanan. Namun demikian, PPA GKJ tidak menggantikan Alkitab, dan ajaran gereja dapat diperbarui melalui prosedur gerejawi apabila ada kekeliruan tafsir atau tantangan zaman baru.',
  },
  {
    id: 'ppa-bab2-alkitab',
    book: 'ppa',
    orderNumber: 2,
    title: 'Bab II: Alkitab',
    sourceRef: 'PPA GKJ 2019 · hal. 18–21',
    shortDesc: 'Susunan 66 kitab kanonik, peran Roh Kudus menolong pemahaman, dan kewibawaan mutlak Alkitab.',
    sections: [
      {
        heading: 'Hakikat & Kesatuan Alkitab',
        reference: 'Bab II · hal. 18–19',
        points: [
          'Alkitab terdiri atas 66 kitab kanonik, yaitu 39 kitab Perjanjian Lama dan 27 kitab Perjanjian Baru.',
          'Seluruh kitab Perjanjian Lama dan Perjanjian Baru merupakan satu kesatuan utuh kesaksian tentang sejarah karya penyelamatan Allah.',
        ],
      },
      {
        heading: 'Peran Roh Kudus & Kewibawaan Alkitab',
        reference: 'Bab II · hal. 19–21',
        points: [
          'Roh Kudus menolong hati dan akal budi manusia untuk memahami kesaksian Alkitab tanpa pernah memaksa atau merampas kebebasan manusia.',
          'Alkitab memiliki kewibawaan mutlak sebagai satu-satunya sumber kesaksian yang benar tentang penyelamatan Allah dan menjadi pedoman utama sikap hidup orang percaya.',
        ],
      },
    ],
    speechText:
      'Buku satu PPA GKJ, Bab 2: Alkitab, halaman 18 hingga 21. Alkitab terdiri atas 66 kitab kanonik, yakni 39 kitab Perjanjian Lama dan 27 kitab Perjanjian Baru, yang membentuk satu kesatuan sejarah penyelamatan Allah. Roh Kudus menolong manusia memahami isi Alkitab tanpa merampas kebebasan kita. Alkitab memiliki kewibawaan mutlak sebagai satu-satunya sumber kesaksian yang benar tentang penyelamatan Allah dan pedoman utama hidup orang percaya.',
  },
  {
    id: 'ppa-bab3-penyelamatan',
    book: 'ppa',
    orderNumber: 3,
    title: 'Bab III: Penyelamatan Allah',
    sourceRef: 'PPA GKJ 2019 · hal. 22–34',
    shortDesc: 'Makna dosa & anugerah Kristus, tiga peristiwa penyelamatan, Ketritunggalan, sikap percaya & pertobatan.',
    sections: [
      {
        heading: 'Arti Dosa & Penyelamatan dalam Kristus',
        reference: 'Bab III · hal. 22–25',
        points: [
          'Dosa adalah sikap memberontak makhluk terhadap Khalik sebagai penyalahgunaan kebebasan. Manusia tidak mampu menyelamatkan diri sendiri.',
          'Penyelamatan adalah tindakan anugerah Allah melepaskan manusia dari kondisi tidak selamat melalui pengorbanan salib dan kebangkitan Yesus Kristus (solo Christo).',
          'Hakikat penyelamatan adalah mengembalikan manusia ke dalam hubungan yang benar dengan Allah, sehingga manusia juga dapat berelasi secara benar dengan sesama dan alam.',
        ],
      },
      {
        heading: 'Tiga Peristiwa Penyelamatan & Ketritunggalan',
        reference: 'Bab III · hal. 25–28',
        points: [
          'Sejarah penyelamatan berlangsung dalam 3 peristiwa: (1) Peristiwa Bangsa Israel (janji penyelamatan di PL), (2) Peristiwa Manusiawi Yesus (pemenuhan janji di PB), dan (3) Peristiwa Roh Kudus (Pentakosta hingga kini, meluaskan pengampunan kepada segala bangsa).',
          'Ketritunggalan Allah dipahami secara fungsional-soteriologis: Allah yang esa dan pribadi-Nya satu dikenal sebagai Bapa (peristiwa Israel), Anak (peristiwa Yesus), dan Roh Kudus (peristiwa Roh Kudus). Sebutan Bapa-Anak bukan relasi biologis, melainkan langkah-langkah karya penyelamatan.',
        ],
      },
      {
        heading: 'Sikap Percaya, Pertobatan & Perjalanan Keselamatan',
        reference: 'Bab III · hal. 29–34',
        points: [
          'Sikap percaya memiliki 4 unsur: kesadaran & pengakuan dosa, pengetahuan tentang jalan kelepasan dalam Yesus, penyerahan diri sepenuhnya, dan hidup bersyukur sesuai Firman.',
          'Ada 2 macam pertobatan: pertobatan dasar (sekali saat berbalik dari tidak percaya menjadi percaya) dan pertobatan senantiasa (terus-menerus seumur hidup ketika jatuh dalam dosa).',
          'Keselamatan bukan nasib atau takdir mati, melainkan melibatkan kebebasan dan tanggung jawab, serta dipelihara dalam persekutuan dan penggembalaan gereja hingga kesempurnaan di sorga.',
        ],
      },
    ],
    speechText:
      'Buku satu PPA GKJ, Bab 3: Penyelamatan Allah, halaman 22 hingga 34. Dosa adalah sikap memberontak manusia terhadap Tuhan, sehingga manusia tidak sanggup menyelamatkan dirinya sendiri. Penyelamatan adalah anugerah Allah hanya melalui salib dan kebangkitan Yesus Kristus untuk memulihkan hubungan kita dengan Allah, sesama, dan alam. Allah yang esa kita kenal melalui tiga peristiwa karya penyelamatan: sebagai Bapa dalam sejarah Israel, Anak dalam diri Yesus, dan Roh Kudus sejak Pentakosta hingga kini. Orang percaya menanggapi karya ini dengan pertobatan dasar dan pertobatan senantiasa seumur hidup, serta memelihara keselamatan di dalam persekutuan gereja.',
  },
  {
    id: 'ppa-bab4-gereja',
    book: 'ppa',
    orderNumber: 4,
    title: 'Bab IV: Gereja',
    sourceRef: 'PPA GKJ 2019 · hal. 35–51',
    shortDesc: 'Hakikat gereja, tugas panggilan, keesaan, kepemimpinan dewan Majelis, ibadah dialogis, dan sakramen.',
    sections: [
      {
        heading: 'Hakikat Gereja, Tugas Panggilan & Keesaan',
        reference: 'Bab IV.1–3 · hal. 35–44',
        points: [
          'Gereja adalah kehidupan bersama religius berpusat pada Yesus Kristus dengan 4 tatanan dasar: ajaran, ibadat, hukum, dan keumatan. Gereja berwatak ilahi sekaligus manusiawi (masih ada cedera manusiawi), berada dalam lingkup Kerajaan Allah namun tidak identik dengan Kerajaan Allah.',
          'Tugas panggilan gereja ada dua: (1) bersaksi tentang penyelamatan Allah kepada yang belum mendengar, dan (2) memelihara keselamatan orang yang telah diselamatkan (bersekutu dan melayani merupakan kemestian di dalamnya).',
          'Tanda gereja Allah meliputi 4 hal: tatanan menerima keselamatan, hidup taat pada Alkitab, memeteraikan baptis tritunggal, dan melaksanakan perjamuan. Keesaan gereja adalah keesaan hakiki dalam karya penyelamatan Allah, bukan keseragaman kelembagaan.',
        ],
      },
      {
        heading: 'Kepemimpinan Gereja (Majelis)',
        reference: 'Bab IV.4 · hal. 45–46',
        points: [
          'Kepemimpinan gereja berbentuk dewan (Majelis Gereja / presbuteros), bukan pemimpin tunggal, berdasar imamat am orang percaya.',
          'Dijalankan dengan dua asas: asas kesederajatan (semua sama di hadapan Allah) dan asas pemerataan (keanggotaan Majelis dibatasi jangka waktu tertentu).',
          'Sifat kepemimpinan adalah pelayanan: Penatua bertugas mengatur kehidupan gereja, Pendeta bertugas mengajar, dan Diaken melaksanakan pelayanan kasih.',
        ],
      },
      {
        heading: 'Ibadah Dialogis & Dua Sakramen GKJ',
        reference: 'Bab IV.5–6 · hal. 46–51',
        points: [
          'Ibadah merupakan pertemuan dialogis antara jemaat dan Allah (bukan ritual yang bersifat magis).',
          'GKJ mengakui 2 sakramen: Sakramen Baptis (unsur dasar air dengan cara dipercik dalam nama Bapa, Anak, dan Roh Kudus; anak keluarga Kristen wajib dibaptis dan kelak mengaku percaya/sidi) serta Sakramen Perjamuan (unsur dasar roti dan anggur).',
          'Sesuai PPA GKJ 2019 hal. 51, yang diperkenankan ikut Sakramen Perjamuan ialah setiap orang yang sudah dibaptis dan dipersiapkan saksama, termasuk anak-anak keluarga Kristen yang sudah dibaptis saat masih kanak-kanak.',
        ],
      },
    ],
    speechText:
      'Buku satu PPA GKJ, Bab 4: Gereja dan Tata Kehidupan Gereja, halaman 35 hingga 51. Gereja adalah persekutuan religius yang berpusat pada Yesus Kristus dengan dua tugas panggilan utama, yaitu bersaksi kepada dunia dan memelihara keselamatan warga yang sudah percaya. Kepemimpinan di GKJ berbentuk dewan Majelis Gereja berdasarkan imamat am orang percaya dengan asas kesederajatan dan pemerataan: Penatua menata kehidupan gereja, Pendeta mengajar Firman, dan Diaken melakukan pelayanan kasih. Ibadah gereja bersifat dialogis antara Allah dan umat, bukan upacara magis. GKJ mengakui dua sakramen, yakni Baptis dengan percikan air dan Perjamuan Kudus dengan roti dan anggur. Pada edisi 2019 halaman 51 ditegaskan bahwa anak-anak yang sudah dibaptis waktu kanak-kanak pun diperkenankan ikut Perjamuan setelah dipersiapkan secara saksama.',
  },
  {
    id: 'ppa-bab5-orang-percaya-dunia',
    book: 'ppa',
    orderNumber: 5,
    title: 'Bab V: Orang Percaya & Dunia',
    sourceRef: 'PPA GKJ 2019 · hal. 52–73',
    shortDesc: 'Etika syukur, tanggung jawab atas alam, budaya, IPTEK, kehidupan bernegara & politik, serta agama lain.',
    sections: [
      {
        heading: 'Hidup Beretika, Alam, Budaya & IPTEK',
        reference: 'Bab V.1–4 · hal. 52–63',
        points: [
          'Orang percaya hidup beretika sebagai ucapan syukur karena SUDAH diselamatkan, bukan sebagai syarat untuk memperoleh keselamatan ("sih rahmat tumumpang ing sih rahmat").',
          'Terhadap alam: manusia adalah mandataris Allah untuk mengolah sekaligus menjaga kelestarian bagi generasi mendatang dan hak semua makhluk.',
          'Terhadap kebudayaan: menghargai, bersikap kritis, dan memperbaiki unsur yang cedera. Terhadap IPTEK: iman dan akal budi saling menunjang; menerima sekularisasi ilmu namun mewaspadai sekularisme (menolak Allah), saintisme, dan teknologisme.',
        ],
      },
      {
        heading: 'Kehidupan Bernegara & Politik',
        reference: 'Bab V.5 · hal. 63–69',
        points: [
          'Kekuasaan negara berasal dari rakyat dan secara tidak langsung merupakan kesempatan dari Allah (Providentia Dei) untuk menegakkan hukum, HAM, dan kesejahteraan. Warga menghormati pemerintah, namun terbuka bersikap kritis/melawan apabila pemerintah melanggar HAM atau berlaku tidak adil.',
          'Peran warga negara berdasar panggilan imamat-rajawi-nabiah. Gereja secara kelembagaan TIDAK boleh berolah politik praktis, melainkan mengikuti perkembangan politik, menggembalakan warga (termasuk yang berpolitik praktis), dan mengeluarkan pernyataan profetis bila diperlukan.',
          'GKJ mendukung pemisahan tegas antara negara dan agama (asas negara sekuler tanpa agama negara, di mana negara menjamin kebebasan beragama warganya).',
        ],
      },
      {
        heading: 'Sikap terhadap Agama-agama Lain',
        reference: 'Bab V.6 · hal. 70–73',
        points: [
          'Agama adalah kesadaran religius manusia (ada peran Allah dan peran manusia, sehingga setiap agama mengandung ketidaksempurnaan).',
          'Keselamatan dalam arti pemulihan relasi dengan Allah hanya melalui Yesus Kristus; namun GKJ mengakui dan menghormati hak hidup, pengamalan, penyiaran agama lain, dan hak pindah agama tanpa menyamakan semua agama.',
          'GKJ terbuka berdialog, bekerja sama dalam kemanusiaan, serta bersaksi berdasar prinsip kebebasan tanpa paksaan.',
        ],
      },
    ],
    speechText:
      'Buku satu PPA GKJ, Bab 5: Orang Percaya dan Kehidupan Manusia di Dunia, halaman 52 hingga 73. Orang percaya berbuat baik bukan untuk membeli keselamatan, melainkan sebagai ucapan syukur karena sudah diselamatkan. Kita wajib memelihara kelestarian alam ciptaan, menghargai budaya secara kritis, dan mengembangkan ilmu pengetahuan tanpa jatuh pada paham yang menolak Allah. Dalam hidup bernegara, kita menaati pemerintah sebagai alat tata reksa Allah, namun tetap kritis bila terjadi ketidakadilan atau pelanggaran hak asasi manusia. Secara kelembagaan, gereja tidak berpolitik praktis melainkan menggembalakan warga dan menyuarakan suara kenabian. Terhadap agama lain, GKJ menghormati hak hidup dan kebebasan beribadah mereka, terbuka berdialog serta bekerja sama, dan bersaksi tanpa paksaan.',
  },
  {
    id: 'ppa-bab6-warisan-rohani',
    book: 'ppa',
    orderNumber: 6,
    title: 'Bab VI: Warisan Rohani',
    sourceRef: 'PPA GKJ 2019 · hal. 74–90',
    shortDesc: 'Makna Sepuluh Hukum Tuhan, Hukum Kasih, Pengakuan Iman Rasuli, dan hakikat Doa Kristen.',
    sections: [
      {
        heading: 'Sepuluh Hukum Tuhan & Hukum Kasih',
        reference: 'Bab VI.1–2 · hal. 74–84',
        points: [
          'Sepuluh Hukum Tuhan diawali Mukadimah pembebasan Allah ("AKU-lah TUHAN, Allahmu..."), menegaskan ketaatan lahir dari anugerah.',
          'Hukum 1–4 mengatur hubungan dengan Allah (Sabat Kristen dimaknai sebagai hari Minggu / kyriake hemera); Hukum 5–10 mengatur hubungan dengan sesama (hormat orangtua, memelihara hidup, kekudusan pernikahan, menghormati milik, kejujuran, pengendalian hati).',
          'Hukum Kasih (mengasihi Allah dan mengasihi sesama seperti diri sendiri) merupakan intisari seluruh hukum Taurat dan kitab para nabi yang tak terpisahkan.',
        ],
      },
      {
        heading: 'Pengakuan Iman Rasuli & Doa',
        reference: 'Bab VI.3–4 · hal. 85–90',
        points: [
          'Pengakuan Iman Rasuli terdiri atas 12 butir pengakuan iman gereja purba, tetap dipegang bersama PPA GKJ, dan diucapkan bersama dalam liturgi ibadah.',
          'Doa dipanjatkan dalam nama Yesus Kristus, selalu mengandung unsur syafaat, dan BUKAN mantra atau kalimat magis.',
          'Doa Bapa Kami menjadi teladan isi dan sikap doa orang percaya; setiap doa ditutup kata "amin" yang berarti pasti, sungguh, dan benar.',
        ],
      },
    ],
    speechText:
      'Buku satu PPA GKJ, Bab 6: Beberapa Warisan Rohani Penting, halaman 74 hingga 90. Pertama, Sepuluh Hukum Tuhan berakar pada anugerah Allah yang membebaskan; empat hukum pertama menata relasi kita dengan Tuhan termasuk pemaknaan hari Minggu sebagai hari Tuhan, dan enam hukum berikutnya menata relasi dengan sesama. Kedua, Hukum Kasih kepada Allah dan sesama adalah intisari seluruh hukum Taurat dan para nabi. Ketiga, Pengakuan Iman Rasuli yang terdiri dari dua belas butir tetap dipegang bersama PPA GKJ. Keempat, doa dipanjatkan dalam nama Yesus Kristus sebagai percakapan iman dan syafaat dengan teladan Doa Bapa Kami, bukan mantra magis, dan diakhiri kata amin yang berarti sungguh dan pasti.',
  },
];

export const TGTL_TOPICS: MateriTopic[] = [
  {
    id: 'tgtl-sistem-keanggotaan',
    book: 'tgtl',
    orderNumber: 1,
    title: 'Sistem Gereja & Keanggotaan',
    sourceRef: 'TG hal. 3–6 · TL Bab I–II Pasal 1–6 · Pedoman I & V',
    shortDesc: 'Pastoral transformatif, sistem Presbiterial Sinodal, logo GKJ, pembiakan pepanthan, dan aturan attestasi.',
    sections: [
      {
        heading: 'Pastoral Transformatif, Sistem Gereja & Keberatan Sah',
        reference: 'TG hal. 3–6 · TL Bab I Pasal 1–5 (hal. 33–39) & Lampiran 1',
        points: [
          'TGTL 2015 memakai pendekatan Pastoral Transformatif (bukan hukum legalistik): penggembalaan setara dan saling mengubah dalam semangat syn-hodos (berjalan bersama).',
          'Sistem gereja GKJ adalah Presbiterial Sinodal: gereja setempat mandiri dipimpin Majelis Gereja dan mengikatkan diri dalam kebersamaan di aras Klasis dan Sinode (berbadan hukum SK Menag No. 19/1966 & SK Dirjen Bimas Kristen No. 126/1988).',
          'Logo GKJ (Lampiran 1 hal. 104–105): Gunungan, Burung Dara, Tangan Berdoa, dan Pita aksara Jawa berwarna biru laut, tanpa salib.',
          'Keberatan yang sah (TG hal. 6): ketidaksetujuan warga atas keputusan Majelis yang memenuhi 2 syarat: (a) tertulis lengkap dengan nama, tanda tangan, dan alamat jelas; (b) terbukti benar setelah diteliti Majelis.',
        ],
      },
      {
        heading: 'Keanggotaan & Perpindahan Warga (Attestasi)',
        reference: 'TL Bab II Pasal 6 (hal. 40–41) · Pedoman I (hal. 113)',
        points: [
          'Warga tercatat dalam Buku Induk Warga Gereja: terdiri atas Warga Anak (sudah baptis anak, belum sidi) dan Warga Dewasa (sudah sidi atau baptis dewasa). Simpatisan adalah orang yang belum baptis/sidi atau warga gereja lain yang bergereja di GKJ.',
          'Warga masuk DENGAN attestasi: percakapan gerejawi oleh Majelis -> bila diterima, dicatat di Buku Induk dan diwartakan dalam ibadah Minggu.',
          'Warga masuk TANPA attestasi: mengajukan surat permohonan pribadi tertulis (tembusan ke gereja asal) + fotokopi surat baptis/sidi -> percakapan gerejawi -> diwartakan dalam ibadah Minggu.',
          'Warga pindah keluar: percakapan gerejawi -> diberi surat keterangan pindah (attestasi) -> diwartakan dalam ibadah Minggu.',
        ],
      },
      {
        heading: 'Syarat & Prosedur Pembiakan Pepanthan',
        reference: 'TL Pasal 3 · Pedoman V (hal. 145–147)',
        points: [
          '7 Syarat Pepanthan menjadi GKJ dewasa: motivasi sehat Kristiani; tujuan perkembangan gereja induk & pepanthan; mampu memerintah, mengembangkan & membiayai diri sendiri; jumlah warga min 150 jiwa atau 50 KK; tersedia min 7 calon pejabat gerejawi; keuangan min 40% dari APBG/tahun cukup untuk BHP Pendeta; dan ada tempat ibadah tetap.',
          'Prosedur: putusan Majelis Induk -> latihan hidup mandiri min 2 tahun -> pengajuan & visitasi Klasis -> persetujuan Sidang Klasis -> diwartakan 2 minggu berturut-turut di seluruh GKJ se-Klasis -> ibadah pembiakan & peneguhan Majelis baru.',
        ],
      },
    ],
    speechText:
      'Buku dua TGTL dan Pedoman GKJ, bagian satu: Sistem Gereja dan Keanggotaan. TGTL 2015 berwatak pastoral transformatif, artinya berjalan bersama demi pemulihan dan pemberdayaan. GKJ menganut sistem Presbiterial Sinodal: jemaat setempat dipimpin Majelis Gereja secara mandiri sambil terikat dalam Klasis dan Sinode. Keanggotaan jemaat dicatat di Buku Induk sebagai Warga Anak dan Warga Dewasa, ditambah Simpatisan. Untuk warga pindah masuk dengan surat attestasi, Majelis melakukan percakapan gerejawi lalu mewartakannya di ibadah Minggu; bila tanpa surat attestasi, warga membuat surat pernyataan tertulis dengan tembusan ke gereja asal dan melampirkan bukti baptis atau sidi. Bagian ini juga mengatur keberatan yang sah, yaitu keberatan tertulis dengan nama, tanda tangan, serta alamat jelas yang terbukti benar setelah diteliti Majelis, serta tujuh syarat pembiakan pepanthan termasuk minimal 150 jiwa atau 50 kepala keluarga, 7 calon pejabat, 40 persen APBG untuk biaya hidup pendeta, dan latihan mandiri 2 tahun.',
  },
  {
    id: 'tgtl-tugas-panggilan',
    book: 'tgtl',
    orderNumber: 2,
    title: 'Tugas Panggilan Gereja',
    sourceRef: 'TL Bab III Pasal 7–8 · Pedoman II.A–B & II.F',
    shortDesc: 'Pemberitaan & pemeliharaan keselamatan, pelayanan kategorial termasuk adiyuswa, ibadah RCL, katekisasi & perkunjungan.',
    sections: [
      {
        heading: 'Pemberitaan & Pemeliharaan Keselamatan',
        reference: 'TL Bab III Pasal 7–8 (hal. 42–55)',
        points: [
          'Pasal 7 mengatur Pemberitaan Penyelamatan Allah (kesaksian kepada masyarakat luas).',
          'Pasal 8 mengatur Pemeliharaan Keselamatan melalui 3 strategi: kewilayahan (wilayah/blok/kring), kategorial (anak, remaja, pemuda, dewasa, adiyuswa/lansia, minat, profesi, berkebutuhan khusus), dan keluarga.',
          'Bentuk pelayanan pemeliharaan keselamatan meliputi 9 bidang: ibadah, pengajaran, sakramen, sidi, pernikahan, penggembalaan khusus, pertobatan, perkunjungan, dan pelayanan kasih.',
        ],
      },
      {
        heading: 'Pelaksanaan Ibadah, Katekisasi & Perkunjungan',
        reference: 'Pedoman II.A–B & II.F (hal. 114–119, 130)',
        points: [
          'Ibadah menggunakan 4 pola pokok liturgi GKJ (Berhimpun, Pewartaan Sabda, Persembahan & Sakramen, Pengutusan) dengan leksionari The Revised Common Lectionary (RCL). Buku nyanyian meliputi KPK, KPJ, Mazmur, NR, KPS, KJ, PKJ, atau sumber lain yang teologis.',
          'Pengajaran gerejawi mencakup katekisasi (materi utama Alkitab dan PPA GKJ; usia minimal mengikuti katekisasi persiapan baptis dewasa/sidi adalah 15 tahun), pendampingan pranikah, pendampingan keluarga, dan pendidikan teologi jemaat.',
          'Dalam pelayanan perkunjungan (Bagian II.F hal. 130), pejabat gerejawi wajib menjaga kerahasiaan hal-hal pribadi warga yang ditemukan selama perkunjungan.',
        ],
      },
    ],
    speechText:
      'Buku dua TGTL dan Pedoman GKJ, bagian dua: Tugas Panggilan Gereja, Tata Laksana Bab 3 Pasal 7 sampai 8 dan Pedoman bagian 2. Tugas panggilan gereja terbagi menjadi pemberitaan penyelamatan Allah serta pemeliharaan keselamatan warga. Pemeliharaan ini dijalankan melalui pendekatan kewilayahan, keluarga, serta kelompok kategorial termasuk pembinaan warga adiyuswa atau lanjut usia, dalam sembilan bentuk pelayanan. Dalam ibadah, GKJ memakai empat pola liturgi dan daftar bacaan RCL. Dalam pengajaran, katekisasi baptis dewasa atau sidi dimulai minimal usia 15 tahun dengan bahan utama Alkitab dan PPA GKJ. Sementara dalam perkunjungan pastoral, setiap pejabat gerejawi wajib menjaga kerahasiaan hal-hal pribadi warga yang dijumpai.',
  },
  {
    id: 'tgtl-kepemimpinan-majelis',
    book: 'tgtl',
    orderNumber: 3,
    title: 'Kepemimpinan & Persidangan Majelis',
    sourceRef: 'TL Bab IV Pasal 9–16 · hal. 56–74',
    shortDesc: 'Syarat, proses pemilihan & masa jabatan Penatua-Diaken, Pendeta, Konsulen, Emeritus, serta aturan kuorum PMG.',
    sections: [
      {
        heading: 'Penatua, Diaken & Masa Jabatan',
        reference: 'TL Pasal 9, 10.1 & 10.3 (hal. 56–66)',
        points: [
          'Majelis Gereja bersifat kolektif (minimal terdiri dari Ketua, Sekretaris, Bendahara, dan Anggota).',
          'Syarat calon Penatua & Diaken: warga dewasa GKJ setempat, tidak dalam penggembalaan khusus, domisili memungkinkan, taat Alkitab/PPA/TGTL, pribadi/keluarga tak jadi batu sandungan, bertalenta pengorganisasian & penggembalaan (Penatua) atau pelayanan kasih (Diaken), mampu pegang rahasia jabatan & bekerja sama.',
          'Proses pemilihan disertai pewartaan 2 Minggu berturut-turut di tiap tahap hingga rencana peneguhan. Masa pelayanan 3 tahun, maksimal 2 periode berturut-turut, dan dapat dipilih lagi setelah jeda tidak menjabat sekurang-kurangnya 1 tahun.',
        ],
      },
      {
        heading: 'Pendeta, Konsulen, Emeritus, PPK & TPK',
        reference: 'TL Pasal 10.2 & Pasal 12–16 (hal. 61–63, 69–74)',
        points: [
          'Pendeta (lulusan S1 Teologi yang didukung Sinode, melalui ujian, vikariat, & penahbisan) menjabat seumur hidup kecuali meletakkan jabatan.',
          'Pendeta Emeritus (Pasal 13): pensiun pada usia 60 tahun (disiapkan sejak usia 55 tahun) atau sakit/cacat tetap; tetap menjalankan fungsi kependetaan dan memberi nasihat kepada Majelis, tetapi tidak masuk struktur kemajelisan.',
          'Pendeta Konsulen (Pasal 12): diperbantukan ke GKJ yang belum punya pendeta/berhalangan (min 3 tahun melayani di klasis tsb, bukan konsulen GKJ lain, bukan PPK/Emeritus; masa jabatan 1 daur Klasis, maks diangkat lagi 3 kali). PPK/TPK diatur di Pasal 14–15.',
        ],
      },
      {
        heading: 'Persidangan Majelis Gereja (PMG) & Kuorum',
        reference: 'TL Pasal 11 (hal. 66–69)',
        points: [
          'PMG Rutin minimal 1 kali sebulan (tertutup, kecuali mengundang penasihat). PMG Istimewa minimal 1 kali setahun (evaluasi & anggaran/program) atau untuk hal mendesak.',
          'Kuorum PMG sah apabila dihadiri minimal 2/3 anggota Majelis; anggota yang berhalangan karena sakit atau izin resmi diperhitungkan hadir dalam penghitungan kuorum.',
          'Keputusan diambil dengan musyawarah mufakat dan dicatat dalam Akta Sidang Majelis Gereja. Dalam urusan hukum keluar, Majelis diwakili Ketua dan Sekretaris.',
          'Jika ada keberatan sah warga atas keputusan Majelis, Majelis wajib meneliti dan memperbaiki bila terbukti benar; bila warga merasa belum adil, dapat meminta pertimbangan Bapelklas.',
        ],
      },
    ],
    speechText:
      'Buku dua TGTL, bagian tiga: Kepemimpinan dan Persidangan Majelis, Tata Laksana Bab 4 Pasal 9 hingga 16, halaman 56 sampai 74. Majelis Gereja dipimpin secara kolektif. Masa pelayanan Penatua dan Diaken adalah 3 tahun, maksimal 2 periode berturut-turut, lalu jeda sekurang-kurangnya 1 tahun sebelum dapat dipilih kembali. Setiap tahapan pencalonan dan peneguhan diwartakan 2 minggu berturut-turut. Pendeta menjabat seumur hidup dan memasuki masa emeritus pada usia 60 tahun tanpa masuk struktur Majelis. Untuk gereja yang membutuhkan pendampingan, Klasis dapat menugaskan Pendeta Konsulen. Persidangan Majelis Gereja rutin diadakan minimal sebulan sekali dengan syarat kuorum dua pertiga anggota, di mana anggota yang sakit atau izin resmi dihitung hadir. Keputusan dimufakatkan dan dicatat dalam Akta Sidang.',
  },
  {
    id: 'tgtl-klasis-sinode',
    book: 'tgtl',
    orderNumber: 4,
    title: 'Klasis & Sinode',
    sourceRef: 'TL Bab V Pasal 17–18 · TG hal. iv · Pedoman III–IV',
    shortDesc: 'Struktur Klasis (5–15 GKJ), Visitasi tahunan, Sinode Salatiga, Sidang Sinode 4 tahunan, dan Bapelklas/Bapelsin.',
    sections: [
      {
        heading: 'Klasis, Visitasi & Badan Pelaksana Klasis',
        reference: 'TL Pasal 17 (hal. 75–86) · TG hal. iv · Pedoman III',
        points: [
          'Klasis adalah ikatan kebersamaan 5 sampai sekitar 15 GKJ yang berdekatan. Sidang Klasis rutin diadakan tiap 1–2 tahun sekali (utusan tiap GKJ: 2 utama + 1 pengganti berjabatan gerejawi).',
          'Visitasi Klasis ke gereja-gereja anggota dilaksanakan minimal 1 kali setahun untuk pendampingan pastoral dan tertib organisasi.',
          'Pelaksana harian adalah Bapelklas dan pengawas adalah Bawasklas. Catatan TG hal. iv: ketentuan TG Pasal 17 Ayat 5.e (Klasis sebagai badan hukum) belum diberlakukan sesuai Akta Sidang Sinode XXVII Art. 16.',
        ],
      },
      {
        heading: 'Sinode GKJ & Pengorganisasian Badan',
        reference: 'TL Pasal 18 (hal. 86–97) · Pedoman IV (hal. 131–144)',
        points: [
          'Sinode GKJ adalah ikatan kebersamaan seluruh GKJ dari semua Klasis, berkantor pusat di Jl. Dr. Sumardi 8 & 10, Salatiga.',
          'Sidang Sinode rutin diselenggarakan setiap 4 tahun sekali (utusan tiap Klasis: 3 utama + 2 pengganti). Pengurus harian adalah Bapelsin dan pengawas adalah Bawasin.',
          'Masa bakti pengurus Bapelklas/Bapelsin & Bawasklas/Bawasin adalah 1 daur sidang dan maksimal 2 periode berturut-turut di bidang yang sama (khusus Bapelsin/Bawasin tidak dapat dipilih lagi setelah 2 periode berturut-turut di kedua badan itu).',
          'Kuorum rapat badan adalah 2/3 anggota; jika tidak tercapai, ditunda minimal 1 minggu dan rapat kedua sah berapapun yang hadir.',
        ],
      },
    ],
    speechText:
      'Buku dua TGTL dan Pedoman GKJ, bagian empat: Klasis dan Sinode, Tata Laksana Bab 5 Pasal 17 sampai 18 serta Pedoman bagian 3 dan 4. Klasis merupakan ikatan kebersamaan lima sampai sekitar lima belas GKJ berdekatan yang bersidang tiap satu atau dua tahun sekali dan melakukan visitasi minimal setahun sekali melalui Bapelklas dan Bawasklas. Sementara itu, Sinode GKJ yang berkantor di Jalan Dokter Sumardi Salatiga menghimpun seluruh GKJ se-Indonesia melalui Sidang Sinode empat tahun sekali bersama Bapelsin dan Bawasin. Masa bakti pengurus badan pelaksana dan pengawas paling banyak dua periode berturut-turut, dengan kuorum rapat dua pertiga anggota.',
  },
  {
    id: 'tgtl-harta-kerjasama',
    book: 'tgtl',
    orderNumber: 5,
    title: 'Harta Gereja & Kerjasama',
    sourceRef: 'TL Bab VI–VII Pasal 19–20 · Pedoman VIII (hal. 154–157)',
    shortDesc: 'Sumber harta halal bebas korupsi, perhitungan IDKK, PSAK 45, 3 audit wajib, dan pola kemitraan.',
    sections: [
      {
        heading: 'Sumber Harta, IDKK & Akuntansi Gereja',
        reference: 'TL Pasal 19 (hal. 98–100) · Pedoman VIII (hal. 154–157)',
        points: [
          'Sumber harta gereja berasal dari persembahan warga, sumbangan sukarela yang tidak mengikat & tidak bertentangan dengan Alkitab, serta usaha halal (bebas korupsi dan pencucian uang).',
          'Di aras Klasis & Sinode juga bersumber dari IDKK (Iuran Dana Kemandirian dan Kebersamaan). Dasar perhitungan IDKK ialah realisasi seluruh persembahan 2 tahun sebelumnya KECUALI persembahan pembangunan.',
          'Pengelolaan aset mengacu aturan perundangan (SK Mendagri No. 144/1987 & SK Kepala BPN No. 144/1987) dan akuntansi mengacu PSAK No. 45.',
        ],
      },
      {
        heading: 'Tiga Audit Wajib & Hubungan Kerjasama',
        reference: 'TL Pasal 19–20 (hal. 99–103) · Pedoman VIII',
        points: [
          'Pemeriksaan periodik harta gereja mencakup 3 audit: (1) Legal Audit (keabsahan hukum & aset), (2) Management Audit (tata kelola pelayanan/organisasi), dan (3) Financial Audit (laporan keuangan).',
          'Hubungan kerjasama dengan gereja lain, umat agama/kepercayaan lain, pemerintah, dan masyarakat (TL Bab VII Pasal 20) dijalankan dengan pola kemitraan yang setara, tanpa ada yang menguasai atau dikuasai.',
        ],
      },
    ],
    speechText:
      'Buku dua TGTL dan Pedoman GKJ, bagian lima: Pengelolaan Harta Gereja dan Hubungan Kerjasama, Tata Laksana Bab 6 dan 7 Pasal 19 serta 20, ditambah Pedoman bagian 8. Harta gereja hanya boleh bersumber dari persembahan warga, sumbangan sukarela yang tidak mengikat, serta usaha halal yang bebas dari korupsi dan pencucian uang. Untuk setoran IDKK ke Klasis dan Sinode, dasar perhitungannya adalah realisasi seluruh persembahan dua tahun lalu kecuali persembahan pembangunan. Pembukuan gereja mengacu pada PSAK nomor 45 dan wajib menjalani tiga pemeriksaan berkala, yakni legal audit, management audit, dan financial audit. Adapun hubungan kerjasama dengan pihak luar selalu dibangun atas pola kemitraan yang setara tanpa saling menguasai.',
  },
  {
    id: 'tgtl-pedoman-sakramen-pernikahan',
    book: 'tgtl',
    orderNumber: 6,
    title: 'Pedoman Sakramen & Pernikahan',
    sourceRef: 'Pedoman-pedoman GKJ Bagian II.C–E · hal. 120–130',
    shortDesc: 'Ketentuan praktis Baptis Anak & Dewasa, Perjamuan Kudus, Sidi, serta prosedur Pernikahan Gerejawi.',
    sections: [
      {
        heading: 'Pedoman Baptis Anak, Baptis Dewasa & Sidi',
        reference: 'Pedoman II.C–D (hal. 120–127)',
        points: [
          'Baptisan hanya dilayankan 1 kali seumur hidup (warga pindahan tidak dibaptis ulang). Dalam keadaan khusus (lansia/sakit berat), dapat dilayankan di luar hari Minggu dan di luar gedung gereja.',
          'Baptis Anak: kedua atau minimal salah satu orangtua/wali adalah warga dewasa GKJ setempat dan tidak sedang dalam penggembalaan khusus (jika satu pihak bukan warga dewasa, wajib membuat persetujuan tertulis). Alur: permohonan tertulis -> percakapan gerejawi -> pewartaan Minggu -> percikan air -> Surat Tanda Baptis & catat di Buku Induk.',
          'Baptis Dewasa & Sidi: usia minimal 16 tahun, telah menyelesaikan katekisasi, lulus pendadaran Majelis, dan diwartakan dalam ibadah Minggu.',
        ],
      },
      {
        heading: 'Pedoman Sakramen Perjamuan Kudus',
        reference: 'Pedoman II.C (hal. 124–125)',
        points: [
          'Penerima Sakramen Perjamuan adalah setiap orang yang sudah dibaptis; lazim dilayankan 6 kali setahun (4 rutin + 2 istimewa Paskah & HPKD/HPII), atau sesuai kebijakan Majelis setempat.',
          'Roti dan anggur dapat diganti makanan/minuman lain apabila peserta memiliki kendala kesehatan atau konteks tertentu.',
          'Gereja yang mengikutsertakan anak-anak baptis dalam Perjamuan (selaras PPA 2019 hal. 51) melaksanakan persiapan melalui perkunjungan keluarga atau Sekolah Minggu.',
        ],
      },
      {
        heading: 'Prosedur Pernikahan Gerejawi & Kasus Khusus',
        reference: 'Pedoman II.E (hal. 127–130)',
        points: [
          'Permohonan diajukan selambat-lambatnya 3 bulan sebelum hari pernikahan; calon mengikuti katekisasi pranikah, melengkapi administrasi gereja & pencatatan sipil, dan diwartakan 2 minggu berturut-turut dalam ibadah Minggu.',
          'Nikah beda gereja (salah satu warga gereja lain): wajib membawa surat penyerahan pernikahan dari gereja asal (atau dilakukan secara oikumenis sesuai kesepakatan Majelis kedua gereja).',
          'Nikah dengan bukan warga gereja: pihak bukan warga gereja wajib membuat pernyataan tertulis bahwa ia (1) setuju diteguhkan & diberkati di GKJ, (2) memberi kebebasan pasangan tetap hidup & beribadah di GKJ, dan (3) memberi kebebasan anak-anak bila kelak ingin bergereja di GKJ.',
          'Janda atau duda karena perceraian tetap dapat dilayani pernikahan gerejawinya sesuai ketentuan pedoman.',
        ],
      },
    ],
    speechText:
      'Buku dua Pedoman-pedoman GKJ, bagian enam: Pedoman Sakramen, Sidi, dan Pernikahan, halaman 120 hingga 130. Baptisan dilayankan satu kali seumur hidup. Untuk Baptis Anak, minimal salah satu orangtua adalah warga dewasa yang tidak sedang dalam penggembalaan khusus, dan pihak lain memberi persetujuan tertulis bila belum warga dewasa. Untuk Baptis Dewasa dan Sidi, syarat usianya minimal 16 tahun setelah selesai katekisasi dan pendadaran. Dalam Sakramen Perjamuan, seluruh orang yang sudah dibaptis termasuk anak-anak baptis yang dipersiapkan dapat mengambil bagian. Untuk Pernikahan Gerejawi, permohonan diajukan paling lambat 3 bulan sebelumnya dan diwartakan dua minggu berturut-turut. Bila pasangan dari gereja lain, wajib membawa surat penyerahan; sedangkan bila pasangan bukan warga gereja, wajib menandatangani pernyataan tertulis memberi kebebasan beribadah bagi pasangan dan anak-anak.',
  },
];

export const ALL_MATERI_TOPICS: MateriTopic[] = [...PPA_TOPICS, ...TGTL_TOPICS];
