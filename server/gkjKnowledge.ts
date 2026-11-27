export interface KnowledgeSection {
  id: string;
  source: 'PPA GKJ 2019' | 'TGTL & Pedoman GKJ';
  reference: string;
  title: string;
  content: string;
}

export const GKJ_KNOWLEDGE_SECTIONS: KnowledgeSection[] = [
  {
    id: 'ppa-pendahuluan-bab1',
    source: 'PPA GKJ 2019',
    reference: 'PPA GKJ 2019 Pendahuluan (hal. 1–15) & Bab I Ajaran Gereja (hal. 16–17)',
    title: 'Hakikat, Sejarah, dan Fungsi PPA GKJ Edisi 2019',
    content: `
- Sejarah: PPA GKJ disahkan Sidang Sinode Terbatas 1996 (menggantikan Piwulang Agami Kristen / Katekhismus Heidelberg 1563 yang dipakai sejak lahirnya GKJ 17 Februari 1931). Direvisi Edisi 2005 (Sidang Sinode Non-Reguler Bandungan, Nov 2005) dan disesuaikan menjadi Edisi 2019 (mandat Sidang Sinode Istimewa 2015 & XXVII 2016) agar selaras dengan TGTL 2015 yang berwatak pastoral transformatif.
- Prinsip Reformasi Abad XVI yang dipelihara: sola gratia (hanya anugerah), solo Christo (hanya Kristus), sola fide (hanya iman), sola scriptura (hanya Alkitab).
- Pendekatan: soteriologis (berpusat pada karya penyelamatan Allah) dan cara berpikir fungsional (memahami makna berdasarkan fungsi penyelamatan).
- Fungsi PPA GKJ (Bab I, hal. 16–17): (1) Pengakuan iman gereja, (2) Ajaran yang diajarkan kepada warga & simpatisan, (3) Pedoman hidup dan tugas panggilan gereja.
- Kedudukan terhadap Alkitab (hal. 16): PPA GKJ berdasarkan Alkitab namun TIDAK menggantikan Alkitab; Alkitab berwibawa lebih tinggi.
- Perubahan ajaran (hal. 17): Ajaran gereja dapat dikoreksi/diubah melalui prosedur gerejawi yang benar apabila ada kekeliruan penafsiran atau tidak lagi memadai menjawab tantangan zaman.
    `.trim(),
  },
  {
    id: 'ppa-bab2-alkitab',
    source: 'PPA GKJ 2019',
    reference: 'PPA GKJ 2019 Bab II Alkitab (hal. 18–21)',
    title: 'Alkitab sebagai Firman Allah dan Kewibawaannya',
    content: `
- Alkitab terdiri atas 66 kitab kanonik (39 kitab Perjanjian Lama dan 27 kitab Perjanjian Baru) yang membentuk satu kesatuan utuh sejarah penyelamatan Allah.
- Peran Roh Kudus: Roh Kudus menolong hati dan budi manusia untuk memahami kesaksian Alkitab tanpa memaksa atau merampas kebebasan manusia.
- Kewibawaan mutlak (hal. 20–21): Alkitab adalah satu-satunya sumber kesaksian yang benar tentang karya penyelamatan Allah dan pedoman utama sikap hidup orang percaya.
    `.trim(),
  },
  {
    id: 'ppa-bab3-penyelamatan',
    source: 'PPA GKJ 2019',
    reference: 'PPA GKJ 2019 Bab III Penyelamatan Allah (hal. 22–34)',
    title: 'Penyelamatan Allah, Dosa, Ketritunggalan, Percaya & Pertobatan',
    content: `
- Arti & Hakikat Penyelamatan (hal. 22–24): Tindakan Allah melepaskan manusia dari kondisi tidak selamat. Hakikatnya adalah mengembalikan manusia ke dalam hubungan yang benar dengan Allah, sehingga manusia juga dapat berelasi secara benar dengan sesama dan alam ciptaan.
- Dosa: Sikap memberontak makhluk terhadap Khalik sebagai konsekuensi penyalahgunaan kebebasan. Manusia tidak mampu menyelamatkan diri sendiri; penyelamatan semata-mata anugerah Allah melalui pengorbanan salib dan kebangkitan Yesus Kristus (solo Christo). Manusia berharga karena diciptakan segambar dengan Allah.
- Tiga Peristiwa Sejarah Penyelamatan (hal. 25–27): (1) Peristiwa Bangsa Israel (PL — masa janji penyelamatan), (2) Peristiwa Manusiawi Yesus (PB — pemenuhan janji), (3) Peristiwa Roh Kudus (Pentakosta hingga kini — meluaskan pengampunan dosa dan keselamatan kepada segala bangsa).
- Ketritunggalan Allah (hal. 28): Dipahami secara fungsional-soteriologis: Allah yang esa dan pribadi-Nya satu dikenal dalam karya-Nya sebagai Bapa (peristiwa Israel), Anak (peristiwa Yesus), dan Roh Kudus (peristiwa Roh Kudus). Sebutan Bapa-Anak bukan relasi biologis melainkan langkah-langkah karya penyelamatan.
- Sikap Percaya (4 unsur, hal. 29–30): (1) Kesadaran & pengakuan kondisi dosa serta kebutuhan akan pertolongan Allah, (2) Pengetahuan tentang jalan kelepasan dalam Yesus Kristus, (3) Penyerahan diri sepenuhnya kepada Kristus, (4) Ungkapan syukur melalui hidup seturut Firman Allah. Keselamatan bukanlah nasib/takdir, melainkan melibatkan kebebasan dan tanggung jawab manusia.
- Pertobatan (2 macam, hal. 31): (1) Pertobatan dasar (terjadi sekali, peralihan dari tidak percaya menjadi percaya), (2) Pertobatan senantiasa (terus-menerus seumur hidup setiap kali jatuh dalam dosa).
- Perjalanan Keselamatan (hal. 32–34): Menuju kesempurnaan di sorga; Roh Kudus memeteraikan dan menolong orang percaya tanpa merampas kebebasan, serta dipelihara dalam persekutuan dan penggembalaan gereja.
    `.trim(),
  },
  {
    id: 'ppa-bab4-gereja-kepemimpinan',
    source: 'PPA GKJ 2019',
    reference: 'PPA GKJ 2019 Bab IV Gereja dan Tata Kehidupan Gereja (hal. 35–46)',
    title: 'Hakikat Gereja, Tugas Panggilan, Keesaan, dan Kepemimpinan Gereja',
    content: `
- Gereja (hal. 35–36): Kehidupan bersama yang bersifat religius berpusat pada Yesus Kristus, memiliki 4 tatanan dasar: pengakuan (ajaran), ibadat, hukum, dan keumatan (persekutuan). Gereja berwatak ilahi (buah karya penyelamatan) sekaligus manusiawi (masih ada cedera manusiawi). Gereja tidak sama dengan Kerajaan Allah, tetapi berada dalam lingkup Kerajaan Allah.
- Tugas Panggilan Gereja (hal. 36–39): (1) Bersaksi tentang penyelamatan Allah kepada dunia yang belum mendengar, (2) Memelihara keselamatan orang-orang yang telah diselamatkan (di dalamnya bersekutu dan melayani merupakan kemestian yang tak terhindarkan).
- Kepelbagaian & Keesaan Gereja (hal. 40–43): Keragaman denominasi muncul karena perbedaan penafsiran Alkitab, tantangan zaman khas, dan sengketa manusiawi. Empat tanda gereja Allah: tatanan menerima keselamatan, hidup taat pada Alkitab, memeteraikan baptisan tritunggal, dan melaksanakan perjamuan. Keesaan gereja bukan keseragaman kelembagaan melainkan keesaan hakiki dalam karya penyelamatan Allah.
- Kepemimpinan Gereja (hal. 45–46):
  * Berbentuk dewan (Majelis Gereja / presbuteros), bukan pemimpin tunggal.
  * Berdasar prinsip imamat am orang percaya dengan 2 asas utama: (1) Asas kesederajatan (semua warga sama di hadapan Allah), (2) Asas pemerataan (keanggotaan Majelis dibatasi jangka waktu tertentu agar kesempatan melayani merata).
  * Sifat kepemimpinan adalah pelayanan (pelayan Allah dan sesama).
  * Pembagian tugas pejabat gerejawi: Penatua = mengatur dan menata kehidupan gereja serta penggembalaan; Pendeta = mengajar Firman, membina iman, dan memimpin pelayanan sakramen/peneguhan; Diaken = melaksanakan pelayanan kasih (diakonia).
    `.trim(),
  },
  {
    id: 'ppa-bab4-ibadah-sakramen',
    source: 'PPA GKJ 2019',
    reference: 'PPA GKJ 2019 Bab IV.5–6 Ibadah dan Sakramen (hal. 46–51)',
    title: 'Ibadah Dialogis dan Sakramen Baptis serta Perjamuan (termasuk Anak Baptis)',
    content: `
- Ibadah (hal. 46–49): Pertemuan dialogis antara jemaat (votum-salam, nyanyian, pengakuan dosa, kyrie-gloria, doa, persembahan, pengakuan iman) dan Allah (berita anugerah, pembacaan Alkitab, khotbah, sakramen, pengutusan, berkat). Ibadah tidak bersifat magis.
- Sakramen (hal. 49–51): Gereja Kristen Jawa mengakui 2 sakramen:
  1. Sakramen Baptis (hal. 49–50): Unsur dasarnya adalah air. GKJ melaksanakannya dengan cara dipercik dalam nama Bapa, Anak, dan Roh Kudus. Anak dari keluarga Kristen wajib dibaptis; kelak saat dewasa ia wajib mengaku percaya secara pribadi (sidi).
  2. Sakramen Perjamuan (hal. 50–51): Unsur dasarnya roti dan anggur (lambang tubuh dan darah Kristus, keluarga Allah, dan perjamuan sorgawi).
  * Yang diperkenankan mengambil bagian dalam Perjamuan (PPA 2019 hal. 51): (1) Setiap orang yang sudah dibaptis dan dipersiapkan secara saksama; (2) Anak-anak keluarga Kristen yang sudah dibaptis pada saat masih kanak-kanak (penyesuaian ajaran GKJ pasca Sidang Sinode 2005–2016 yang membolehkan warga baptis anak ikut Sakramen Perjamuan dengan pendampingan/persiapan yang sesuai).
    `.trim(),
  },
  {
    id: 'ppa-bab5-dunia-negara-agama',
    source: 'PPA GKJ 2019',
    reference: 'PPA GKJ 2019 Bab V Orang Percaya dan Kehidupan Manusia di Dunia (hal. 52–73)',
    title: 'Etika Kristen, Alam, Budaya, IPTEK, Kehidupan Bernegara & Hubungan Antaragama',
    content: `
- Hidup Beretika (hal. 52–54): Orang percaya hidup beretika sebagai ucapan syukur karena SUDAH diselamatkan, bukan sebagai syarat supaya diselamatkan ("sih rahmat tumumpang ing sih rahmat").
- Alam Ciptaan (hal. 55–58): Manusia adalah mandataris Allah atas alam; wajib mengolah sekaligus memelihara kelestarian dengan kesadaran akan hak generasi mendatang dan hak semua makhluk.
- Kebudayaan (hal. 58–59): Hasil cipta manusia yang tak lepas dari cedera manusiawi; sikap orang percaya: menghargai, bersikap kritis, dan ikut memperbaiki kesalahan.
- IPTEK & Sekularisme (hal. 59–63): Iman dan akal budi saling menunjang. Menerima sekularisasi (pengembangan ilmu dan pengelolaan dunia), namun mewaspadai sekularisme (paham yang menolak Allah/ateisme), saintisme (menganggap ilmu instansi kebenaran tertinggi), dan teknologisme.
- Kehidupan Bernegara & Kekuasaan Negara (hal. 63–69):
  * 3 asas bernegara: kebutuhan manusia, anti-totaliterisme, dan keanekaan kehidupan.
  * 6 prinsip negara: adanya pengawasan, negara hukum, negara demi manusia, negara kesejahteraan, martabat manusia, dan HAM.
  * Kekuasaan negara berasal dari rakyat dan secara tidak langsung merupakan kesempatan dari Allah (Providentia Dei / tata-reksa Allah, Rm 13:1-2). Orang percaya menghormati dan tunduk kepada pemerintah, namun terbuka kemungkinan untuk bersikap kritis/melawan apabila pemerintah gagal mensejahterakan rakyat, melanggar HAM, atau berlaku tidak adil.
  * Keterbukaan bersyarat terhadap ideologi; peran warga adalah imamat-rajawi-nabiah.
  * Politik & Gereja: Gereja secara kelembagaan TIDAK boleh berolah politik praktis, melainkan mengikuti perkembangan politik, menggembalakan warga (termasuk yang terjun ke politik praktis), dan bila perlu mengeluarkan pernyataan profetis.
  * Hubungan Negara dan Agama: Pemisahan tegas (asas negara sekuler: tidak ada agama negara, negara tidak mencampuri urusan intern agama dan sebaliknya, namun negara membantu warga memperoleh kebebasan & kebahagiaan religius).
- Sikap terhadap Agama-agama Lain (hal. 70–73):
  * Agama dipahami sebagai wujud kesadaran religius manusia (ada peran Allah dan peran manusia sehingga setiap agama memiliki ketidaksempurnaan).
  * Keselamatan dalam arti pemulihan hubungan dengan Allah hanya melalui Yesus Kristus, namun GKJ mengakui dan menghormati hak hidup, pengamalan, dan penyiaran agama lain, termasuk hak pindah agama, tanpa menyamakan semua agama.
  * Gereja terbuka berdialog, bekerjasama dalam kemanusiaan, serta bersaksi atas prinsip kebebasan tanpa paksaan.
    `.trim(),
  },
  {
    id: 'ppa-bab6-warisan-rohani',
    source: 'PPA GKJ 2019',
    reference: 'PPA GKJ 2019 Bab VI Beberapa Warisan Rohani Penting (hal. 74–90)',
    title: 'Sepuluh Hukum Tuhan, Hukum Kasih, Pengakuan Iman Rasuli, dan Doa',
    content: `
- Sepuluh Hukum Tuhan (Kel 20:2-17 / Ul 5:6-21; hal. 74–82): Diawali Mukadimah ("AKU-lah TUHAN, Allahmu, yang membawa engkau keluar dari tanah Mesir...") yang menegaskan bahwa ketaatan muncul dari anugerah pembebasan Allah. Hukum 1–4 mengatur relasi dengan Allah (Sabat Kristen dimaknai sebagai hari Minggu / kyriake hemera); Hukum 5–10 mengatur relasi dengan sesama (hormat orangtua, memelihara hidup, kekudusan seksual dalam pernikahan, menghormati milik, kejujuran, pengendalian hati).
- Hukum Kasih (Mrk 12:29-31; Mat 22:37-40; hal. 83–84): Intisari seluruh hukum Taurat dan kitab para nabi; mengasihi Allah dan mengasihi sesama tidak dapat dipisahkan.
- Pengakuan Iman Rasuli (hal. 85–87): Terdiri atas 12 butir pengakuan iman gereja purba; tetap dipegang bersama PPA GKJ dan diucapkan bersama dalam liturgi ibadah.
- Doa (hal. 88–90): Dipanjatkan dalam nama Yesus Kristus; selalu mengandung unsur syafaat; BUKAN mantra atau kalimat magis; Doa Bapa Kami menjadi teladan isi dan sikap doa; diakhiri kata "amin" yang berarti pasti, sungguh, dan benar.
    `.trim(),
  },
  {
    id: 'tgtl-mukadimah-istilah',
    source: 'TGTL & Pedoman GKJ',
    reference: 'Tata Gereja GKJ Mukadimah & Penjelasan Istilah (TG hal. 3–6)',
    title: 'Pastoral Transformatif, Istilah Pokok, dan Keberatan yang Sah',
    content: `
- Watak TGTL 2015: Mengedepankan pendekatan Pastoral Transformatif, bukan pendekatan hukum legalistik-formalistik. Artinya penggembalaan berlangsung setara dan saling mengubah demi pemulihan, pemberdayaan, dan pembaruan hidup bersama (semangat syn-hodos = berjalan bersama).
- Istilah Penting (hal. 5–6):
  * Gereja Induk: GKJ dewasa yang mengampu wilayah/pepanthan.
  * Wilayah & Blok/Kring/Kelompok: Pembagian teritorial pelayanan jemaat.
  * Pepanthan: Sekelompok warga gereja yang menyelenggarakan kebaktian sendiri secara rutin di bawah pengampuan Gereja Induk.
  * Keberatan yang sah (definisi resmi TG hal. 6): Pernyataan ketidaksetujuan warga gereja terhadap keputusan Majelis Gereja (misalnya dalam proses pemilihan/peneguhan pejabat atau kebijakan gerejawi) yang memenuhi DUA syarat mutlak:
    (a) Diajukan secara tertulis dengan mencantumkan nama lengkap, tanda tangan, dan alamat yang jelas; serta
    (b) Terbukti benar setelah diadakan penelitian secara saksama oleh Majelis Gereja.
    `.trim(),
  },
  {
    id: 'tgtl-bab1-bab3-sistem-keanggotaan',
    source: 'TGTL & Pedoman GKJ',
    reference: 'Tata Laksana GKJ Bab I–III Pasal 1–8 (TL hal. 33–55) & Lampiran 1 (hal. 104–105)',
    title: 'Sistem Presbiterial Sinodal, Logo GKJ, Keanggotaan, & Tugas Panggilan',
    content: `
- Sistem Gereja (Bab I Pasal 1–5, TL hal. 33–39): GKJ menganut sistem Presbiterial Sinodal — gereja-gereja setempat yang mandiri dipimpin oleh Majelis Gereja masing-masing dan saling mengikatkan diri secara kebersamaan di aras Klasis dan Sinode.
- Badan Hukum GKJ: SK Menteri Agama No. 19 Tahun 1966 dan SK Dirjen Bimas Kristen No. 126 Tahun 1988.
- Logo GKJ (Lampiran 1 hal. 104–105, ditetapkan Sidang Sinode XIX Art. 147): Terdiri atas gambar Gunungan, Burung dara, Tangan berdoa, dan Pita bertuliskan kaligrafi aksara Jawa (GKJ) berwarna biru laut, tanpa salib.
- Pembiakan & Penyatuan GKJ (Pasal 3–4, TL hal. 36–39): Diusulkan setelah studi kelayakan oleh tim khusus, diputuskan dalam Persidangan Majelis Gereja, diajukan ke Bapelklas untuk visitasi dan penilaian, lalu disetujui dan ditetapkan oleh Persidangan Klasis.
- Keanggotaan Gereja (Bab II Pasal 6, TL hal. 40–41):
  * Warga tercatat dalam Buku Induk Warga Gereja (karena dibaptis di GKJ atau pindah dari gereja lain).
  * Kategori warga: Warga Anak (sudah baptis anak, belum sidi) dan Warga Dewasa (sudah sidi atau baptis dewasa).
  * Simpatisan: Orang yang belum dibaptis/sidi atau warga gereja lain yang beribadah/bergereja di GKJ.
  * Status warga GKJ tidak berlaku lagi apabila pindah ke gereja lain atau meninggalkan iman Kristen.
- Tugas Panggilan Gereja (Bab III Pasal 7–8, TL hal. 42–55):
  * Pasal 7: Pemberitaan Penyelamatan Allah (kesaksian).
  * Pasal 8: Pemeliharaan Keselamatan melalui strategi kewilayahan, kategorial (anak, remaja, pemuda, dewasa, adiyuswa/lansia, minat, profesi, berkebutuhan khusus), dan keluarga, dalam 9 bentuk pelayanan: ibadah, pengajaran, sakramen, sidi, pernikahan, penggembalaan khusus, pertobatan, perkunjungan, serta pelayanan kasih.
    `.trim(),
  },
  {
    id: 'tgtl-bab4-pejabat-majelis',
    source: 'TGTL & Pedoman GKJ',
    reference: 'Tata Gereja & Tata Laksana GKJ Bab IV Pasal 9–10 (TG hal. 14–18; TL hal. 56–66)',
    title: 'Syarat, Proses Pemilihan, Tugas, dan Masa Jabatan Penatua, Diaken & Pendeta',
    content: `
- Hakikat Kepemimpinan (Pasal 9, TL hal. 56–58): Kepemimpinan pelayan yang bersifat kolektif kolegial (Majelis Gereja). Struktur Majelis minimal terdiri dari Ketua, Sekretaris, Bendahara, dan Anggota.
- Penatua (Pasal 10.1, TL hal. 58–61) & Diaken (Pasal 10.3, TL hal. 63–66):
  * Syarat calon: Warga dewasa GKJ setempat, tidak sedang dalam penggembalaan khusus, domisili dan kondisi hidup memungkinkan untuk melayani, memahami & menaati Alkitab, PPA GKJ, dan TGTL GKJ, pribadi serta keluarganya tidak menjadi batu sandungan, memiliki talenta pengorganisasian & penggembalaan (untuk Penatua) atau pelayanan kasih/diakonia (untuk Diaken), mampu memegang rahasia jabatan, dan mampu bekerja sama dalam tim Majelis.
  * Proses Penetapan/Pemilihan:
    1. Pewartaan kebutuhan pejabat & penjaringan usulan jemaat selama 2 Minggu berturut-turut.
    2. Penetapan bakal calon oleh Majelis dan konfirmasi kesediaan calon.
    3. Nama calon diwartakan selama 2 Minggu berturut-turut.
    4. Pemilihan oleh jemaat (atau penetapan langsung oleh Majelis sesuai tata cara setempat).
    5. Calon terpilih diwartakan 2 Minggu berturut-turut beserta rencana tanggal peneguhan untuk memberi ruang keberatan warga.
    6. Bila tidak ada keberatan yang sah, dilaksanakan peneguhan dalam ibadah dan penandatanganan janji setia (bila ada keberatan sah yang terbukti benar, peneguhan dibatalkan).
  * Masa Pelayanan Penatua & Diaken: 3 tahun per periode, maksimal 2 periode berturut-turut (total maksimal 6 tahun berturut-turut). Dapat diusulkan/dipilih kembali setelah tidak menjabat sekurang-kurangnya 1 tahun.
  * Peletakan Jabatan Sebelum Waktunya: Pindah gereja, pindah domisili jauh sehingga tak dapat melayani, sengaja tidak aktif >= 6 bulan (setelah pertimbangan pastoral Majelis/gereja tetangga), sedang menjalani penggembalaan khusus, sakit permanen/uzur, mengundurkan diri, atau meninggal dunia. Hal ini diwartakan 2 Minggu berturut-turut.
- Pendeta (Pasal 10.2, TL hal. 61–63 & Pasal 16, TL hal. 73–74):
  * Lulusan S1 Teologi dari perguruan tinggi yang didukung Sinode GKJ; proses pemanggilan melibatkan Klasis dan Sinode (ujian gerejawi, masa vikariat, dan penahbisan).
  * Masa pelayanan Pendeta berlaku seumur hidup kecuali meletakkan jabatan (Pasal 16: mengundurkan diri, pindah ke luar Sinode/alih tugas non-kependetaan, atau menolak Alkitab/ajaran GKJ; bila meletakkan jabatan secara baik-baik, berhak menerima BHP & fasilitas maksimal 1 tahun dari Majelis).
    `.trim(),
  },
  {
    id: 'tgtl-bab4-pmg-konsulen-emeritus',
    source: 'TGTL & Pedoman GKJ',
    reference: 'Tata Laksana GKJ Bab IV Pasal 11–15 (TL hal. 66–73)',
    title: 'Persidangan Majelis Gereja (PMG), Kuorum, Pendeta Konsulen, Emeritus, PPK & TPK',
    content: `
- Persidangan Majelis Gereja / PMG (Pasal 11, TL hal. 66–69):
  * PMG Rutin: Diselenggarakan minimal 1 kali setiap bulan; bersifat tertutup (kecuali mengundang parampara/penasihat).
  * Kuorum PMG: Sah apabila dihadiri sekurang-kurangnya 2/3 dari jumlah anggota Majelis Gereja. Anggota Majelis yang berhalangan karena sakit atau izin resmi diperhitungkan hadir dalam penghitungan kuorum.
  * PMG Istimewa: Diselenggarakan minimal 1 kali setahun (untuk evaluasi kinerja serta rencana anggaran & kegiatan tahunan) atau sewaktu-waktu untuk hal mendesak; dapat bersifat tertutup atau terbuka sesuai kebutuhan.
  * Pengambilan Keputusan: Diupayakan melalui musyawarah untuk mufakat, dicatat dalam Akta Sidang Majelis Gereja. Dalam urusan hukum keluar, Majelis diwakili oleh Ketua dan Sekretaris Majelis.
  * Penanganan Keberatan Warga atas Keputusan PMG: Jika ada keberatan sah dari warga, Majelis wajib meneliti; bila terbukti benar keputusan harus diperbaiki. Jika Majelis menilai tidak terbukti namun warga merasa tidak diperlakukan adil, warga dapat meminta pertimbangan Bapelklas atau persidangan gerejawi yang lebih luas.
- Pendeta Konsulen (Pasal 12, TL hal. 69–70): Diperbantukan untuk GKJ yang belum memiliki pendeta, pendetanya emeritus, atau pendetanya berhalangan tetap. Syarat: minimal 3 tahun melayani sebagai pendeta di lingkup klasis bersangkutan, tidak sedang menjadi konsulen di GKJ lain, bukan PPK, dan bukan Pendeta Emeritus. Masa jabatan 1 daur Persidangan Klasis, maksimal dapat diangkat lagi 3 kali.
- Pendeta Emeritus (Pasal 13, TL hal. 70–71): Mencapai usia pensiun 60 tahun (percakapan persiapan dimulai 5 tahun sebelumnya pada usia 55 tahun) atau karena sakit/cacat tetap. Tetap menjalankan fungsi kependetaan, TIDAK masuk dalam struktur keanggotaan Majelis Gereja, tetapi berhak diberi kesempatan melayani dan memberi nasihat kepada Majelis.
- PPK & TPK (Pasal 14–15, TL hal. 71–73): Pendeta Pelayanan Khusus (PPK) & Tenaga Pelayanan Khusus (TPK) untuk tugas gereja/klasis/sinode/lembaga khusus; syarat minimal pengalaman ke-GKJ-an 2 tahun dan dilengkapi Akta Kesepahaman Pelayanan.
    `.trim(),
  },
  {
    id: 'tgtl-bab5-klasis-sinode',
    source: 'TGTL & Pedoman GKJ',
    reference: 'Tata Laksana GKJ Bab V Pasal 17–18 (TL hal. 75–97) & Catatan TG hal. iv',
    title: 'Klasis, Sinode, Visitasi, dan Badan Pelaksana/Pengawas',
    content: `
- Klasis (Pasal 17, TL hal. 75–86): Ikatan kebersamaan dari 5 sampai sekitar 15 GKJ yang berdekatan. Sidang Klasis rutin diadakan tiap 1–2 tahun sekali (utusan tiap GKJ: 2 utama + 1 pengganti yang berjabatan gerejawi). Visitasi Klasis ke gereja-gereja dilaksanakan minimal 1 kali setahun. Pelaksana harian adalah Bapelklas (Badan Pelaksana Klasis) dan pengawas adalah Bawasklas. Pembiakan Klasis harus disetujui Sidang Sinode. Catatan TG hal. iv: Ketentuan TG Pasal 17 Ayat 5.e (Klasis sebagai badan hukum) belum diberlakukan sesuai Akta Sidang Sinode XXVII Art. 16.
- Sinode (Pasal 18, TL hal. 86–97): Ikatan kebersamaan seluruh GKJ dari semua Klasis; berkantor di Jl. Dr. Sumardi 8 & 10, Salatiga. Sidang Sinode rutin diadakan setiap 4 tahun sekali (utusan klasis: 3 utama + 2 pengganti). Dijalankan oleh Bapelsin (Badan Pelaksana Sinode) dan diawasi Bawasin.
- Pengaturan Bapelklas/Bapelsin & Bawasklas/Bawasin (Pedoman III–IV hal. 131–144): Masa bakti 1 daur sidang, maksimal 2 kali berturut-turut pada bidang yang sama (dan untuk Bapelsin/Bawasin tidak boleh dipilih kembali setelah 2 periode berturut-turut pada kedua badan tersebut). Kuorum rapat 2/3 anggota; jika belum tercapai, rapat ditunda minimal 1 minggu dan rapat kedua sah berapapun yang hadir.
    `.trim(),
  },
  {
    id: 'tgtl-bab6-bab7-harta-kerjasama',
    source: 'TGTL & Pedoman GKJ',
    reference: 'Tata Laksana Bab VI–VII Pasal 19–20 (TL hal. 98–103) & Pedoman VIII (hal. 154–157)',
    title: 'Pengelolaan Harta Gereja, IDKK, Audit, dan Hubungan Kerjasama',
    content: `
- Sumber Harta Gereja (Pasal 19, TL hal. 98–100 & Pedoman VIII hal. 154–157):
  * Berasal dari persembahan warga, sumbangan sukarela yang tidak mengikat dan tidak bertentangan dengan Alkitab, serta usaha yang halal dan alkitabiah (bebas dari hasil korupsi dan pencucian uang).
  * Di aras Klasis dan Sinode juga bersumber dari IDKK (Iuran Dana Kemandirian dan Kebersamaan). Dasar perhitungan IDKK adalah realisasi seluruh persembahan 2 tahun sebelumnya KECUALI persembahan pembangunan.
- Pengelolaan Aset & Akuntansi: Mengikuti peraturan perundangan (SK Mendagri No. 144/1987 & SK Kepala BPN No. 144/1987). Standar akuntansi mengacu pada PSAK No. 45 (pelaporan keuangan entitas nirlaba).
- Pemeriksaan & Audit Periodik (3 jenis audit wajib): (1) Legal audit (pemeriksaan keabsahan hukum/aset), (2) Management audit (pemeriksaan tata kelola/manajemen), dan (3) Financial audit (pemeriksaan keuangan/pembukuan).
- Hubungan Kerjasama (Pasal 20, TL hal. 101–103): Dijalankan dengan pola kemitraan (setara, tanpa ada yang menguasai atau dikuasai), baik bilateral maupun multilateral, tetap atau tidak tetap, bersama gereja lain, umat agama/kepercayaan lain, pemerintah, maupun masyarakat luas.
    `.trim(),
  },
  {
    id: 'pedoman-attestasi-ibadah-katekisasi',
    source: 'TGTL & Pedoman GKJ',
    reference: 'Pedoman-pedoman GKJ Bagian I & II.A–B (hal. 111–119)',
    title: 'Sifat Pedoman, Perpindahan Warga (Attestasi), Ibadah (RCL), dan Katekisasi',
    content: `
- Sifat Pedoman GKJ (hal. 111–112): Pedoman bersifat operasional dan TIDAK mengikat secara kaku; dapat disesuaikan dengan konteks dan keputusan Majelis/Klasis setempat selama tidak bertentangan dengan PPA dan TGTL GKJ.
- Perpindahan Warga / Attestasi (Bagian I, hal. 113):
  1. Warga masuk DENGAN surat attestasi (surat pindah): Mengajukan attestasi -> Majelis mengadakan percakapan gerejawi -> bila diterima, dicatat di Buku Induk dan diwartakan dalam ibadah Minggu.
  2. Warga masuk TANPA surat attestasi: Mengajukan surat permohonan pribadi tertulis bermaterai / pernyataan kehendak sendiri (dengan tembusan ke gereja asal) + melampirkan fotokopi surat baptis/sidi -> Majelis melakukan percakapan gerejawi -> bila diterima, diwartakan dalam ibadah Minggu.
  3. Warga pindah KELUAR: Mengajukan permohonan -> Majelis melakukan percakapan gerejawi -> gereja menerbitkan surat keterangan pindah (attestasi) -> diwartakan dalam ibadah Minggu.
- Ibadah (Bagian II.A, hal. 114–116): Menggunakan 4 pola pokok liturgi GKJ (Berhimpun, Pewartaan Sabda, Persembahan [& Sakramen], Pengutusan). Leksionari bacaan Alkitab mengacu pada The Revised Common Lectionary (RCL). Buku nyanyian yang digunakan antara lain KPK, KPJ, Mazmur, NR, KPS, KJ, PKJ, atau sumber lain yang teologis.
- Pengajaran Gerejawi & Katekisasi (Bagian II.B, hal. 117–119): Materi utama katekisasi adalah Alkitab dan PPA GKJ. Batas usia minimal mengikuti katekisasi persiapan baptis dewasa/sidi adalah 15 tahun. Selain itu gereja menyelenggarakan pendampingan pranikah, pendampingan keluarga, dan pendidikan teologi jemaat.
    `.trim(),
  },
  {
    id: 'pedoman-sakramen-sidi',
    source: 'TGTL & Pedoman GKJ',
    reference: 'Pedoman-pedoman GKJ Bagian II.C–D Sakramen & Sidi (hal. 120–127)',
    title: 'Syarat & Prosedur Baptis Anak, Baptis Dewasa, Perjamuan Kudus, dan Sidi',
    content: `
- Prinsip Umum Baptis (hal. 120): Baptisan dilayankan 1 kali seumur hidup (warga pindahan yang sudah dibaptis sah tidak dibaptis ulang). Dalam keadaan khusus (misal lansia/adiyuswa atau sakit berat), baptisan dapat dilayankan di luar hari Minggu dan di luar gedung gereja.
- Baptis Anak (hal. 120–122):
  * Syarat: Kedua orangtua/wali, atau sekurang-kurangnya salah satu orangtua/wali, adalah warga dewasa GKJ setempat dan TIDAK sedang dalam penggembalaan khusus. Apabila salah satu orangtua/wali bukan warga dewasa GKJ, yang bersangkutan wajib membuat surat persetujuan tertulis sesuai formulasi Majelis Gereja.
  * Prosedur: Orangtua/wali mengajukan permohonan tertulis -> Majelis mengadakan percakapan gerejawi dengan orangtua/wali -> diwartakan dalam ibadah Minggu -> jika tidak ada keberatan yang sah, dilayankan dengan cara dipercik air dalam nama Bapa, Anak, dan Roh Kudus -> diberikan Surat Tanda Baptis Anak dan dicatat di Buku Induk. (Dapat juga menitipkan pelayanan dari/ke gereja lain dengan surat penyerahan pelayanan).
- Baptis Dewasa (hal. 123–124):
  * Syarat: Berusia minimal 16 tahun dan telah menyelesaikan katekisasi.
  * Prosedur: Permohonan tertulis -> pendadaran oleh Majelis (memahami PPA GKJ, motivasi iman, hak & kewajiban warga) -> pewartaan di ibadah Minggu -> jika tidak ada keberatan sah, dilayankan dalam ibadah.
- Sakramen Perjamuan (hal. 124–125):
  * Penerima adalah setiap orang yang sudah dibaptis. Dalam tradisi GKJ masa kini lazim dilayankan 6 kali setahun (4 rutin + 2 istimewa: Paskah dan HPKD/HPII), namun frekuensinya diserahkan kepada kebijakan Majelis setempat.
  * Roti dan anggur dapat diganti makanan/minuman lokal lain bila peserta berhalangan mengonsumsi karena alasan kesehatan atau konteks tertentu.
  * Gereja yang melibatkan anak baptis dalam Sakramen Perjamuan (selaras PPA 2019 hal. 51) melakukan persiapan melalui perkunjungan keluarga atau pembinaan Sekolah Minggu.
- Sidi / Pengakuan Percaya (Bagian II.D, hal. 125–127): Minimal berusia 16 tahun, telah menyelesaikan katekisasi dan dinilai layak, mengikuti pendadaran oleh Majelis, diwartakan dalam ibadah Minggu, dan diteguhkan dalam ibadah sidi.
    `.trim(),
  },
  {
    id: 'pedoman-pernikahan-perkunjungan',
    source: 'TGTL & Pedoman GKJ',
    reference: 'Pedoman-pedoman GKJ Bagian II.E–F Pernikahan & Perkunjungan (hal. 127–130)',
    title: 'Prosedur Pernikahan Gerejawi (Beda Gereja, Non-Warga, Janda/Duda) & Perkunjungan',
    content: `
- Syarat Umum Pernikahan Gerejawi (hal. 127–128):
  * Calon mempelai (minimal salah satu warga GKJ) berstatus warga dewasa, mengikuti katekisasi/pendampingan pranikah, serta melengkapi syarat administrasi gerejawi dan syarat hukum negara (pencatatan sipil).
- Prosedur & Tenggat Waktu (hal. 128–129):
  1. Mengajukan permohonan tertulis kepada Majelis Gereja selambat-lambatnya 3 bulan sebelum tanggal pelaksanaan pernikahan.
  2. Mengikuti katekisasi pranikah dan percakapan gerejawi dengan Majelis.
  3. Rencana peneguhan dan pemberkatan nikah diwartakan selama 2 minggu berturut-turut dalam ibadah Minggu.
  4. Apabila tidak ada keberatan yang sah dari jemaat, pernikahan diteguhkan dan diberkati dalam ibadah gerejawi.
- Kasus Khusus dalam Pernikahan (hal. 129–130):
  * Salah satu calon berasal dari gereja lain (beda gereja): Wajib membawa surat penyerahan pernikahan dari gereja asal; pernikahan juga dapat dilaksanakan secara oikumenis bersama gereja lain (termasuk Gereja Katolik) sesuai kesepakatan Majelis kedua gereja.
  * Salah satu calon BUKAN warga gereja (non-Kristen/belum bergereja): Yang bersangkutan wajib membuat surat pernyataan tertulis yang berisi 3 hal: (1) setuju pernikahan diteguhkan dan diberkati secara Kristen di GKJ, (2) memberi kebebasan kepada pasangannya untuk tetap hidup dan beribadah di GKJ, serta (3) memberi kebebasan kepada anak-anak mereka kelak apabila ingin bergereja/dibaptis di GKJ.
  * Janda/duda karena perceraian: Dapat dilayani pernikahan gerejawinya oleh GKJ sesuai pertimbangan pastoral dan ketentuan pedoman.
- Perkunjungan (Bagian II.F, hal. 130): Pejabat gerejawi yang melakukan perkunjungan wajib menjaga kerahasiaan hal-hal pribadi warga yang ditemukan selama perkunjungan.
    `.trim(),
  },
  {
    id: 'pedoman-pembiakan-pepanthan',
    source: 'TGTL & Pedoman GKJ',
    reference: 'Pedoman-pedoman GKJ Bagian V Pembiakan Gereja / Pepanthan (hal. 145–147) & TL Pasal 3',
    title: '7 Syarat dan Prosedur Pembiakan Pepanthan Menjadi Gereja Dewasa',
    content: `
- 7 Syarat Pepanthan Dapat Dibiakkan Menjadi GKJ Dewasa (hal. 145–146):
  1. Memiliki motivasi yang sehat dan Kristiani (bukan karena konflik atau perpecahan yang tidak diselesaikan).
  2. Bertujuan untuk perkembangan pelayanan baik bagi Gereja Induk maupun Pepanthan tersebut.
  3. Memiliki kemampuan untuk memerintah, mengembangkan, dan membiayai diri sendiri (kemandirian teologi, daya, dan dana).
  4. Jumlah warga sekurang-kurangnya 150 jiwa ATAU 50 kepala keluarga (KK).
  5. Tersedia warga dewasa yang bersedia dan mampu menjadi pejabat gerejawi (Penatua dan Diaken) sekurang-kurangnya 7 orang.
  6. Kemampuan keuangan mencukupi: minimal 40% dari APBG per tahun cukup untuk membiayai Biaya Hidup Pendeta (BHP).
  7. Memiliki tempat ibadah yang layak dan menjamin keberlangsungan ibadah jemaat.
- Prosedur Pembiakan Pepanthan (hal. 146–147):
  1. Studi kelayakan dan putusan dalam Persidangan Majelis Gereja Induk.
  2. Pepanthan menjalani masa latihan hidup mandiri minimal selama 2 tahun (latihan berorganisasi, melaksanakan tugas panggilan, dan mengelola harta secara mandiri).
  3. Pengajuan permohonan resmi ke Bapelklas / Persidangan Klasis.
  4. Tim Visitator Klasis melakukan visitasi dan penilaian kelayakan.
  5. Persidangan Klasis menyetujui pembiakan pepanthan tersebut.
  6. Keputusan pembiakan diwartakan selama 2 minggu berturut-turut di seluruh GKJ anggota Klasis tersebut.
  7. Pelaksanaan Ibadah Pembiakan (pendewasaan gereja baru) sekaligus peneguhan Majelis Gereja baru (catatan: pejabat yang sebelumnya menjabat di Gereja Induk diberhentikan terlebih dahulu dari jabatannya di Gereja Induk sebelum diteguhkan di gereja yang baru).
    `.trim(),
  },
];

export function buildGkjCorpusText(): string {
  return GKJ_KNOWLEDGE_SECTIONS.map(
    (s) => `=== [${s.source}] ${s.title} (${s.reference}) ===\n${s.content}`
  ).join('\n\n');
}
