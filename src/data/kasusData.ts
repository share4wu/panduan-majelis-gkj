export interface KasusQuestion {
  id: string;
  category: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  reference: string;
}

export const KASUS_LIST: KasusQuestion[] = [
  {
    id: 'kasus-keberatan-sah',
    category: 'Persidangan & Tata Laksana',
    scenario:
      'Setelah Majelis mewartakan nama-nama calon Penatua terpilih selama dua minggu berturut-turut, ada seorang warga mengirim pesan WhatsApp tanpa menyebutkan nama dan alamat yang jelas, berisi pernyataan tidak setuju terhadap salah satu calon karena rumor di kampung.',
    question: 'Bagaimana sikap Majelis yang tepat menurut Tata Gereja dan Tata Laksana GKJ?',
    options: [
      'Langsung membatalkan peneguhan calon karena sudah ada warga yang keberatan.',
      'Menyatakan pesan anonim tersebut belum memenuhi syarat keberatan yang sah; keberatan sah harus diajukan tertulis dengan nama, tanda tangan, serta alamat jelas dan terbukti benar setelah diteliti Majelis.',
      'Melaporkan pengirim pesan kepada pihak berwajib karena mencemarkan nama baik.',
      'Meminta calon tersebut mengundurkan diri secara diam-diam agar tidak ramai.',
    ],
    correctIndex: 1,
    explanation:
      'Dalam penjelasan istilah Tata Gereja GKJ, "keberatan yang sah" wajib memenuhi dua syarat: (1) diajukan secara tertulis dengan mencantumkan nama, tanda tangan, dan alamat yang jelas; serta (2) terbukti benar setelah diadakan penelitian oleh Majelis Gereja. Dengan pendekatan pastoral transformatif, Majelis tetap terbuka menanggapi masukan warga yang bertanggung jawab tanpa tergesa-gesa menghakimi berdasarkan kabar anonim.',
    reference: 'Tata Gereja GKJ Penjelasan Istilah (TG hal. 6) & TL Pasal 10–11 (hal. 59–69)',
  },
  {
    id: 'kasus-attestasi-tanpa-surat',
    category: 'Perpindahan Warga',
    scenario:
      'Ibu Sari sudah setahun tinggal di kota baru dan rutin beribadah di GKJ setempat. Ia ingin menjadi warga GKJ tersebut, namun gereja asalnya di luar pulau sangat sulit dihubungi sehingga ia belum memiliki surat attestasi (surat pindah). Ia masih menyimpan fotokopi surat baptis dan sidi.',
    question: 'Langkah apakah yang dapat ditempuh Majelis untuk menerima Ibu Sari?',
    options: [
      'Menolak permohonan Ibu Sari sampai surat attestasi asli terbit, berapapun lamanya.',
      'Membaptis ulang Ibu Sari agar sah menjadi warga GKJ setempat.',
      'Meminta Ibu Sari membuat surat permohonan tertulis pribadi (pernyataan kehendak sendiri dengan tembusan ke gereja asal) beserta fotokopi surat baptis/sidi, lalu mengadakan percakapan gerejawi dan mewartakannya di ibadah Minggu.',
      'Mencatat Ibu Sari langsung sebagai simpatisan seumur hidup tanpa percakapan gerejawi.',
    ],
    correctIndex: 2,
    explanation:
      'Pedoman GKJ tentang Perpindahan Warga mengatur kasus masuk tanpa surat attestasi: warga mengajukan surat permohonan pribadi tertulis/bermaterai dengan tembusan kepada gereja asal, melampirkan fotokopi surat baptis/sidi, menjalani percakapan gerejawi dengan Majelis, dan bila diterima akan diwartakan dalam ibadah Minggu. Selain itu, baptisan hanya dilayankan satu kali seumur hidup sehingga tidak boleh ada baptis ulang.',
    reference: 'Pedoman-pedoman GKJ Bagian I Perpindahan Warga (hal. 113) & II.C (hal. 120)',
  },
  {
    id: 'kasus-pembiakan-pepanthan',
    category: 'Pembiakan Gereja',
    scenario:
      'Sebuah Pepanthan berkembang pesat dan berkeinginan segera berdiri sendiri (dibiakkan) menjadi GKJ dewasa. Saat ini terdapat 55 KK dengan tempat ibadah tetap, 8 warga dewasa siap menjadi pejabat gerejawi, namun baru 6 bulan berlatih mengelola organisasi dan keuangan sendiri, dan APBG-nya baru mampu menanggung 30% BHP Pendeta.',
    question: 'Berdasarkan Pedoman GKJ, apakah Pepanthan ini sudah memenuhi syarat untuk langsung dibiakkan?',
    options: [
      'Sudah memenuhi syarat karena jumlah KK sudah di atas 50 KK dan calon pejabat sudah lebih dari 7 orang.',
      'Belum memenuhi syarat, karena masih kurang masa latihan hidup mandiri minimal 2 tahun serta kemampuan keuangan minimal 40% dari APBG per tahun untuk BHP Pendeta.',
      'Sudah boleh dibiakkan asalkan Pendetanya bersedia tidak menerima BHP selama 3 tahun.',
      'Boleh langsung dibiakkan jika seluruh anggota Pepanthan menandatangani petisi ke Sinode.',
    ],
    correctIndex: 1,
    explanation:
      'Pepanthan tersebut sudah memenuhi syarat jumlah warga (min 150 jiwa atau 50 KK), jumlah calon pejabat (min 7 orang), dan tempat ibadah. Namun syarat keuangan (minimal 40% APBG/tahun cukup untuk BHP Pendeta) serta prosedur latihan hidup mandiri minimal 2 tahun belum terpenuhi. Majelis Induk perlu terus mendampingi Pepanthan hingga masa latihan dan kemandirian dananya siap sebelum diajukan ke Klasis.',
    reference: 'Pedoman-pedoman GKJ Bagian V Pembiakan Gereja (hal. 145–147) & TL Pasal 3',
  },
  {
    id: 'kasus-nikah-non-warga',
    category: 'Pernikahan Gerejawi',
    scenario:
      'Mas Dimas (warga dewasa GKJ) berencana menikah dalam 4 bulan ke depan dengan Mbak Rina yang bukan warga gereja (belum Kristen/belum bergereja). Mbak Rina bersedia pernikahan mereka diteguhkan dan diberkati secara Kristen di GKJ tanpa paksaan pindah agama.',
    question: 'Syarat khusus apakah yang harus dipenuhi oleh pasangan calon mempelai bukan warga gereja tersebut?',
    options: [
      'Wajib dibaptis darurat sehari sebelum pemberkatan nikah.',
      'Wajib membuat pernyataan tertulis bahwa ia setuju diteguhkan/diberkati di GKJ, memberi kebebasan pasangannya tetap hidup & beribadah di GKJ, serta memberi kebebasan anak-anak kelak jika ingin bergereja di GKJ.',
      'Cukup dengan kesepakatan lisan kedua orangtua di rumah tanpa pewartaan Minggu.',
      'GKJ melarang sama sekali pemberkatan pernikahan jika salah satu bukan warga gereja.',
    ],
    correctIndex: 1,
    explanation:
      'Pedoman GKJ mengatur bahwa jika salah satu calon mempelai bukan warga gereja, ia tidak dipaksa berpindah agama, melainkan wajib membuat surat pernyataan tertulis berisi tiga komitmen: (1) setuju diteguhkan dan diberkati di GKJ, (2) memberi kebebasan pasangan tetap hidup & beribadah di GKJ, dan (3) memberi kebebasan anak-anak apabila kelak ingin bergereja di GKJ. Permohonan tetap diajukan min 3 bulan sebelumnya, mengikuti katekisasi pranikah, serta diwartakan 2 minggu berturut-turut.',
    reference: 'Pedoman-pedoman GKJ Bagian II.E Pernikahan Gerejawi (hal. 127–130)',
  },
  {
    id: 'kasus-nikah-beda-gereja',
    category: 'Pernikahan Gerejawi',
    scenario:
      'Saudari Grace adalah warga dewasa GKJ, sedangkan calon suaminya adalah warga aktif sebuah gereja tetangga (denominasi lain). Keduanya mengajukan permohonan pemberkatan nikah di GKJ tempat Saudari Grace bergereja.',
    question: 'Dokumen gerejawi apakah yang wajib dilengkapi dari gereja asal calon suami?',
    options: [
      'Surat pengantar RT/RW dan surat keterangan belum pernah bekerja.',
      'Surat penyerahan pernikahan dari gereja asal calon suami (atau kesepakatan Majelis kedua gereja bila dilaksanakan secara oikumenis).',
      'Surat pernyataan keluar dari gereja asalnya terlebih dahulu.',
      'Tidak diperlukan surat apa pun dari gereja asal asalkan membawa KTP.',
    ],
    correctIndex: 1,
    explanation:
      'Dalam Pedoman Pernikahan Gerejawi GKJ, apabila salah satu calon mempelai berasal dari gereja lain, yang bersangkutan wajib membawa surat penyerahan pernikahan dari gereja asal. Pernikahan juga dimungkinkan dilaksanakan secara oikumenis bersama gereja lain (termasuk Gereja Katolik) sesuai kesepakatan Majelis kedua gereja.',
    reference: 'Pedoman-pedoman GKJ Bagian II.E Pernikahan Gerejawi (hal. 128–129)',
  },
  {
    id: 'kasus-masa-jabatan-penatua',
    category: 'Kepemimpinan Majelis',
    scenario:
      'Bapak Hartono telah setia melayani sebagai Penatua selama 2 periode berturut-turut (6 tahun penuh). Karena beliau sangat cakap dalam administrasi dan disenangi jemaat, sebagian warga mengusulkan agar beliau langsung dipilih kembali untuk periode ke-3 tanpa jeda.',
    question: 'Bagaimanakah aturan Tata Laksana GKJ mengenai masa pelayanan Penatua dan Diaken?',
    options: [
      'Diperbolehkan langsung menjabat periode ke-3 apabila seluruh warga setuju secara aklamasi.',
      'Penatua dan Diaken menjabat 3 tahun per periode, maksimal 2 periode berturut-turut, dan baru dapat diusulkan kembali setelah tidak menjabat sekurang-kurangnya 1 tahun.',
      'Penatua menjabat seumur hidup seperti Pendeta, sehingga tidak perlu pemilihan ulang.',
      'Setelah 2 periode, Bapak Hartono tidak boleh lagi dipilih menjadi Majelis seumur hidup.',
    ],
    correctIndex: 1,
    explanation:
      'Berdasarkan asas pemerataan dalam PPA GKJ dan Tata Laksana Pasal 10, masa pelayanan Penatua dan Diaken adalah 3 tahun dan maksimal 2 periode berturut-turut. Bapak Hartono tetap dapat melayani di komisi/tim kerja jemaat, dan dapat diusulkan kembali sebagai Penatua atau Diaken setelah menjalani masa jeda tidak menjabat sekurang-kurangnya 1 tahun.',
    reference: 'PPA Bab IV (hal. 45–46) & Tata Laksana Bab IV Pasal 10.1 dan 10.3 (TL hal. 60, 65)',
  },
  {
    id: 'kasus-kuorum-pmg',
    category: 'Persidangan Majelis',
    scenario:
      'Majelis Gereja berjumlah 15 orang. Pada hari Persidangan Majelis Gereja (PMG) Rutin bulanan, hadir 9 orang secara fisik di ruang sidang. Sebanyak 2 anggota tidak dapat hadir karena sedang dirawat sakit di rumah sakit dan sudah menyampaikan izin resmi sebelumnya.',
    question: 'Apakah Persidangan Majelis Gereja tersebut sah memenuhi kuorum?',
    options: [
      'Tidak sah, karena yang hadir fisik hanya 9 dari 15 orang (kurang dari 10 orang).',
      'Sah memenuhi kuorum 2/3, karena anggota Majelis yang berhalangan karena sakit atau izin resmi diperhitungkan hadir dalam penghitungan kuorum (9 + 2 = 11 dari 15).',
      'Hanya sah apabila Pendeta yang memimpin rapat menyetujui kuorum darurat.',
      'Persidangan harus ditunda sebulan penuh karena tidak hadir 100%.',
    ],
    correctIndex: 1,
    explanation:
      'Tata Laksana Bab IV Pasal 11 menegaskan bahwa kuorum PMG adalah 2/3 dari jumlah anggota Majelis (untuk 15 orang berarti minimal 10 orang), dan anggota Majelis yang tidak hadir karena sakit atau izin resmi diperhitungkan hadir. Dengan 9 hadir fisik ditambah 2 sakit/izin (= 11), kuorum terpenuhi dan sidang sah mengambil keputusan.',
    reference: 'Tata Laksana GKJ Bab IV Pasal 11 Ayat 2 (TL hal. 67)',
  },
  {
    id: 'kasus-baptis-perjamuan-anak',
    category: 'Sakramen Baptis & Perjamuan',
    scenario:
      'Sebuah keluarga memohon Baptis Anak untuk bayinya. Sang ibu adalah warga dewasa GKJ setempat dan tidak sedang dalam penggembalaan khusus, sedangkan sang ayah masih berstatus simpatisan (belum warga dewasa). Selain itu, kakak anak tersebut yang berusia 8 tahun dan sudah dibaptis waktu bayi bertanya apakah ia boleh ikut Sakramen Perjamuan.',
    question: 'Bagaimanakah ketentuan GKJ atas kedua hal tersebut?',
    options: [
      'Baptis anak ditolak sampai kedua orangtua sidi, dan anak baptis dilarang ikut Perjamuan sebelum usia 16 tahun.',
      'Baptis anak DAPAT dilayankan (karena sang ibu warga dewasa tak dalam penggembalaan khusus dan sang ayah membuat persetujuan tertulis); serta menurut PPA 2019 anak yang sudah dibaptis juga diperkenankan ikut Perjamuan dengan persiapan saksama.',
      'Baptis anak hanya boleh dilakukan secara sembunyi-sembunyi tanpa pewartaan Minggu.',
      'Anak usia 8 tahun harus mengikuti sidi kilat terlebih dahulu sebelum ikut Perjamuan.',
    ],
    correctIndex: 1,
    explanation:
      'Pedoman Sakramen Baptis Anak menyatakan syarat terpenuhi bila sekurang-kurangnya salah satu orangtua adalah warga dewasa GKJ setempat yang tidak dalam penggembalaan khusus, disertai persetujuan tertulis dari pihak orangtua yang belum warga dewasa. Sementara untuk Sakramen Perjamuan, PPA GKJ Edisi 2019 hal. 51 menegaskan bahwa anak-anak keluarga Kristen yang sudah dibaptis saat kanak-kanak diperkenankan ikut mengambil bagian dengan pendampingan dan persiapan yang saksama.',
    reference: 'PPA GKJ 2019 Bab IV hal. 51 & Pedoman II.C (hal. 120–125)',
  },
  {
    id: 'kasus-idkk-audit-harta',
    category: 'Pengelolaan Harta Gereja',
    scenario:
      'Dalam rangka menyusun laporan pertanggungjawaban keuangan tahunan dan menghitung setoran Iuran Dana Kemandirian dan Kebersamaan (IDKK) ke Klasis/Sinode, Bendahara Majelis bertanya apakah persembahan khusus pembangunan gedung gereja juga ikut dimasukkan dalam dasar perhitungan IDKK.',
    question: 'Manakah jawaban yang sesuai dengan Pedoman Pengelolaan Harta GKJ?',
    options: [
      'Ya, seluruh persembahan termasuk persembahan pembangunan wajib dikenai perhitungan IDKK.',
      'Tidak; dasar perhitungan IDKK adalah realisasi seluruh persembahan dua tahun sebelumnya KECUALI persembahan pembangunan, dan pelaporan harta gereja diaudit melalui legal, management, serta financial audit.',
      'IDKK hanya dihitung dari persembahan syukur panen dan perjamuan kudus saja.',
      'Gereja tidak perlu melakukan audit apabila sudah memakai perangkat lunak akuntansi.',
    ],
    correctIndex: 1,
    explanation:
      'Pedoman Pengelolaan Harta GKJ Bagian VIII menetapkan bahwa dasar perhitungan IDKK adalah realisasi seluruh persembahan dua tahun lalu KECUALI persembahan pembangunan. Selain itu, akuntansi gereja mengacu pada PSAK No. 45 dan dilakukan pemeriksaan periodik yang mencakup tiga jenis audit: legal audit (keabsahan), management audit (pengelolaan), dan financial audit (keuangan).',
    reference: 'Tata Laksana Bab VI Pasal 19 (TL hal. 98–100) & Pedoman VIII (hal. 154–157)',
  },
];
