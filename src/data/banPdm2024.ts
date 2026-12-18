import type {
  AccreditationWorkspaceState,
  ButirAssessment,
  ButirDefinition,
  KomponenId,
  PrasyaratItem,
} from '../types/accreditation';

export const KOMPONEN_METADATA: Record<
  KomponenId,
  { id: KomponenId; nama: string; ringkasan: string; bobotPersen: number }
> = {
  1: {
    id: 1,
    nama: 'Kinerja Pendidik dalam Mengelola Proses Pembelajaran',
    ringkasan:
      'Menilai dukungan sosial emosional, pengelolaan kelas aman & nyaman, efektivitas pembelajaran, serta penguatan karakter & nalar siswa SD.',
    bobotPersen: 32,
  },
  2: {
    id: 2,
    nama: 'Kepemimpinan Kepala Satuan Pendidikan dalam Pengelolaan Sekolah',
    ringkasan:
      'Menilai budaya refleksi guru, layanan partisipatif, transparansi RKAS/BOS, pengelolaan sarpras, serta pengembangan Kurikulum Satuan Pendidikan (KSP).',
    bobotPersen: 28,
  },
  3: {
    id: 3,
    nama: 'Iklim Lingkungan Belajar',
    ringkasan:
      'Menilai iklim kebinekaan, layanan inklusif, keamanan psikis bebas perundungan, keselamatan fisik/mitigasi bencana, dan program kesehatan sekolah.',
    bobotPersen: 25,
  },
};

export const BOBOT_RAPOR_PENDIDIKAN_PERSEN = 15;

export const PRASYARAT_WAJIB: PrasyaratItem[] = [
  {
    id: 'pras-izin',
    kode: 'PR-01',
    judul: 'SK Izin Operasional / Pendirian Sekolah',
    dasarHukum: 'Kepmendikbudristek No. 246/O/2024',
    deskripsi:
      'Sekolah dasar memiliki surat keputusan pendirian (Negeri) atau izin operasional aktif (Swasta) yang tercatat sah di Dapodik.',
  },
  {
    id: 'pras-kepsek',
    kode: 'PR-02',
    judul: 'SK Kepala Sekolah Definitif / Penugasan Resmi',
    dasarHukum: 'Permendikbudristek No. 40/2021',
    deskripsi:
      'Satuan pendidikan dipimpin oleh kepala sekolah yang memiliki SK pengangkatan atau penugasan resmi yang masih berlaku.',
  },
  {
    id: 'pras-dapodik',
    kode: 'PR-03',
    judul: 'Sinkronisasi Data Pokok Pendidikan (Dapodik) Mutakhir',
    dasarHukum: 'Pedoman BAN-PDM & Sispena-PDM',
    deskripsi:
      'Data GTK, peserta didik kelas I–VI, rombongan belajar, serta sarana prasarana pada Dapodik sudah mutakhir dan valid.',
  },
  {
    id: 'pras-ksp',
    kode: 'PR-04',
    judul: 'Dokumen Kurikulum Satuan Pendidikan (KSP) Berjalan',
    dasarHukum: 'Permendikbudristek No. 12/2024',
    deskripsi:
      'Dokumen KSP telah disahkan oleh kepala sekolah, komite sekolah, dan diketahui dinas pendidikan setempat untuk tahun pelajaran berjalan.',
  },
  {
    id: 'pras-rapor',
    kode: 'PR-05',
    judul: 'Rapor Pendidikan & Partisipasi Asesmen Nasional (ANBK)',
    dasarHukum: 'PP No. 57/2021 & Kepmendikbudristek 246/O/2024',
    deskripsi:
      'Sekolah telah mengikuti ANBK jenjang SD (Kelas V) dan mengunduh Rapor Pendidikan sebagai dasar perencanaan berbasis data (PBD).',
  },
  {
    id: 'pras-tppk',
    kode: 'PR-06',
    judul: 'SK Tim Pencegahan & Penanganan Kekerasan (TPPK)',
    dasarHukum: 'Permendikbudristek No. 46/2023',
    deskripsi:
      'Satuan pendidikan telah membentuk TPPK sekolah, mengunggah SK ke portal Dapodik/PPKSP, dan menyosialisasikan mekanisme pelaporan.',
  },
];

export const BUTIR_INSTRUMEN_2024: ButirDefinition[] = [
  {
    id: 'butir-1',
    number: 1,
    komponenId: 1,
    komponenNama: KOMPONEN_METADATA[1].nama,
    judulSingkat: 'Dukungan Sosial Emosional Pendidik',
    redaksi:
      'Pendidik menyediakan dukungan sosial emosional bagi peserta didik dalam proses pembelajaran.',
    metodePenggalian: ['Observasi', 'Wawancara', 'Telaah Dokumen'],
    indikator: [
      {
        id: 'b1-i1',
        label: 'Menciptakan interaksi yang setara, ramah anak, dan saling menghargai antara guru dan murid SD.',
      },
      {
        id: 'b1-i2',
        label: 'Memberi perhatian dan pendampingan khusus bagi murid yang mengalami kesulitan belajar atau emosional.',
      },
      {
        id: 'b1-i3',
        label: 'Memfasilitasi murid untuk mengembangkan kesadaran diri, empati, dan keterampilan berkolaborasi.',
      },
      {
        id: 'b1-i4',
        label: 'Memberikan umpan balik positif yang membangun rasa percaya diri peserta didik.',
      },
    ],
    buktiDisarankan: [
      'Modul Ajar / RPP yang memuat aktivitas Pembelajaran Sosial Emosional (PSE / KSE)',
      'Jurnal pembiasaan pagi, cek emosi siswa (emotion check-in), atau catatan konseling wali kelas',
      'Dokumentasi foto/video kerja kelompok dan interaksi positif guru-siswa di kelas',
    ],
    panduanDeskripsiAsesi:
      'Uraikan praktik nyata guru kelas I–VI dalam menyapa siswa, melakukan asesmen kesiapan emosi (mis. roda emosi di awal jam pelajaran), mendampingi siswa yang pendiam atau kesulitan, serta membiasakan apresiasi antarteman.',
    rubrikSkor: {
      1: 'Pendidik belum menunjukkan upaya sistematis dalam memberi dukungan sosial emosional kepada peserta didik.',
      2: 'Sebagian pendidik mulai membangun interaksi ramah anak, namun belum konsisten di seluruh kelas.',
      3: 'Sebagian besar pendidik konsisten menciptakan interaksi setara, empatik, dan memfasilitasi kerja sama siswa.',
      4: 'Seluruh pendidik membudayakan dukungan sosial emosional terstruktur, responsif terhadap kebutuhan individu, dan berdampak pada percaya diri murid.',
    },
  },
  {
    id: 'butir-2',
    number: 2,
    komponenId: 1,
    komponenNama: KOMPONEN_METADATA[1].nama,
    judulSingkat: 'Pengelolaan Kelas Aman & Nyaman',
    redaksi:
      'Pendidik mengelola kelas untuk menciptakan suasana belajar yang aman, nyaman, dan mendukung tercapainya tujuan pembelajaran.',
    metodePenggalian: ['Observasi', 'Wawancara', 'Telaah Dokumen'],
    indikator: [
      {
        id: 'b2-i1',
        label: 'Menyusun dan menerapkan kesepakatan kelas bersama peserta didik dengan pendekatan disiplin positif.',
      },
      {
        id: 'b2-i2',
        label: 'Menata ruang kelas yang aman, bersih, ergonomis, dan kaya literasi (pojok baca, pajangan karya).',
      },
      {
        id: 'b2-i3',
        label: 'Mengelola dinamika kelas dan transisi aktivitas belajar secara kondusif tanpa hukuman fisik/verbal.',
      },
    ],
    buktiDisarankan: [
      'Poster Kesepakatan Kelas yang ditandatangani siswa dan terpajang di ruang kelas I–VI',
      'Denah tempat duduk fleksibel, pojok baca kelas, dan tata tertib disiplin positif',
      'Catatan pembinaan perilaku siswa tanpa kekerasan',
    ],
    panduanDeskripsiAsesi:
      'Jelaskan proses penyusunan kesepakatan kelas di awal tahun pelajaran bersama murid, penerapan restitusi/disiplin positif saat terjadi pelanggaran kecil, serta penataan ruang kelas yang ramah anak.',
    rubrikSkor: {
      1: 'Pengelolaan kelas masih bersifat satu arah atau menggunakan teguran keras yang mengganggu kenyamanan belajar.',
      2: 'Terdapat aturan kelas, namun penyusunannya belum melibatkan siswa atau penerapannya belum konsisten.',
      3: 'Sebagian besar kelas memiliki kesepakatan kelas partisipatif dan suasana belajar tertib serta nyaman.',
      4: 'Seluruh kelas menerapkan disiplin positif secara konsisten dengan lingkungan fisik tertata, kondusif, dan berpusat pada siswa.',
    },
  },
  {
    id: 'butir-3',
    number: 3,
    komponenId: 1,
    komponenNama: KOMPONEN_METADATA[1].nama,
    judulSingkat: 'Pembelajaran Efektif & Bermakna',
    redaksi:
      'Pendidik mengelola proses pembelajaran secara efektif dan bermakna.',
    metodePenggalian: ['Observasi', 'Telaah Dokumen', 'Wawancara'],
    indikator: [
      {
        id: 'b3-i1',
        label: 'Melaksanakan asesmen awal (diagnostik) dan asesmen formatif untuk memetakan kesiapan belajar murid.',
      },
      {
        id: 'b3-i2',
        label: 'Merancang pembelajaran berdiferensiasi dan kontekstual sesuai tahap perkembangan anak usia SD.',
      },
      {
        id: 'b3-i3',
        label: 'Memanfaatkan media ajar konkret/digital dan memberi umpan balik konstruktif atas hasil kerja siswa.',
      },
    ],
    buktiDisarankan: [
      'Modul Ajar / RPP berdiferensiasi lengkap dengan instrumen asesmen awal, formatif, dan sumatif',
      'Sampel hasil karya/portofolio siswa beserta catatan umpan balik tertulis dari guru',
      'Daftar alat peraga/media pembelajaran interaktif yang digunakan di kelas',
    ],
    panduanDeskripsiAsesi:
      'Ceritakan bagaimana guru melakukan pemetaan kemampuan membaca/berhitung di awal bab, menyesuaikan aktivitas kelompok (diferensiasi konten/proses/produk), serta menindaklanjuti hasil asesmen formatif.',
    rubrikSkor: {
      1: 'Pembelajaran masih berpusat pada ceramah seragam tanpa pemetaan kebutuhan belajar siswa.',
      2: 'Guru mulai menyusun modul ajar dan asesmen, namun belum membedakan strategi sesuai kebutuhan murid.',
      3: 'Pembelajaran berjalan efektif dengan asesmen formatif dan variasi aktivitas kontekstual di sebagian besar kelas.',
      4: 'Seluruh guru merancang pembelajaran berdiferensiasi berbasis asesmen awal dan memberi umpan balik bermakna secara berkelanjutan.',
    },
  },
  {
    id: 'butir-4',
    number: 4,
    komponenId: 1,
    komponenNama: KOMPONEN_METADATA[1].nama,
    judulSingkat: 'Penguatan Karakter, Keimanan & Bernalar',
    redaksi:
      'Pendidik memfasilitasi pembelajaran yang efektif dalam membangun keimanan, ketakwaan, komitmen kebangsaan, kemampuan bernalar dan memecahkan masalah, serta karakter dan kompetensi lainnya yang relevan bagi peserta didik.',
    metodePenggalian: ['Observasi', 'Telaah Dokumen', 'Wawancara'],
    indikator: [
      {
        id: 'b4-i1',
        label: 'Mengintegrasikan nilai keimanan, ketakwaan, akhlak mulia, dan cinta tanah air dalam intrakurikuler & P5.',
      },
      {
        id: 'b4-i2',
        label: 'Mengajukan pertanyaan pemantik terbuka (HOTS) untuk melatih nalar kritis dan pemecahan masalah nyata.',
      },
      {
        id: 'b4-i3',
        label: 'Menumbuhkan kreativitas, kemandirian, dan gotong royong melalui proyek kokurikuler (P5/P5RA).',
      },
    ],
    buktiDisarankan: [
      'Modul Projek Penguatan Profil Pelajar Pancasila (P5) dan dokumentasi gelar karya siswa',
      'Perangkat ajar yang memuat pertanyaan pemantik berpikir kritis dan studi kasus lingkungan sekitar',
      'Program pembiasaan ibadah, upacara bendera, serta literasi numerasi tematik',
    ],
    panduanDeskripsiAsesi:
      'Paparkan praktik integrasi karakter Profil Pelajar Pancasila dalam pelajaran sehari-hari dan pelaksanaan proyek P5 di sekolah dasar (mis. pengolahan sampah, kearifan lokal, atau kewirausahaan cilik).',
    rubrikSkor: {
      1: 'Pembelajaran hanya menekankan hafalan materi tanpa penguatan nalar kritis atau nilai karakter.',
      2: 'Kegiatan karakter berjalan sebatas rutinitas seremonial tanpa terintegrasi dalam proses bernalar di kelas.',
      3: 'Guru mengintegrasikan diskusi pemecahan masalah dan nilai keimanan/kebangsaan pada sebagian besar mata pelajaran.',
      4: 'Terbangun budaya belajar mendalam yang menyatukan keimanan, komitmen kebangsaan, nalar kritis, dan aksi nyata siswa.',
    },
  },
  {
    id: 'butir-5',
    number: 5,
    komponenId: 2,
    komponenNama: KOMPONEN_METADATA[2].nama,
    judulSingkat: 'Budaya Refleksi & Pengembangan GTK',
    redaksi:
      'Kepala satuan pendidikan menerapkan budaya refleksi untuk perbaikan pembelajaran yang berpusat pada peserta didik, serta evaluasi kinerja untuk rencana pengembangan profesional bagi pendidik dan tenaga kependidikan.',
    metodePenggalian: ['Telaah Dokumen', 'Wawancara'],
    indikator: [
      {
        id: 'b5-i1',
        label: 'Memfasilitasi Komunitas Belajar (Kombel) internal secara berkala untuk refleksi praktik mengajar.',
      },
      {
        id: 'b5-i2',
        label: 'Melaksanakan supervisi akademik dan evaluasi kinerja guru/tendik yang objektif serta konstruktif.',
      },
      {
        id: 'b5-i3',
        label: 'Menyusun rencana pengembangan kompetensi GTK (pelatihan, PMM, IHT) berdasarkan hasil evaluasi & Rapor Pendidikan.',
      },
    ],
    buktiDisarankan: [
      'SK & Jadwal Rutin Komunitas Belajar (Kombel) sekolah beserta daftar hadir dan notulen refleksi',
      'Instrumen dan laporan supervisi kelas Kepala Sekolah serta dokumen Pengelolaan Kinerja GTK',
      'Rekap sertifikat pelatihan/IHT guru yang selaras dengan kebutuhan peningkatan mutu pembelajaran',
    ],
    panduanDeskripsiAsesi:
      'Jelaskan frekuensi pertemuan Komunitas Belajar sekolah, alur supervisi klinis kepala sekolah terhadap guru kelas/mapel, dan bagaimana hasil refleksi ditindaklanjuti menjadi pelatihan internal.',
    rubrikSkor: {
      1: 'Belum terdapat kegiatan refleksi pembelajaran terstruktur atau evaluasi kinerja GTK yang terdokumentasi.',
      2: 'Supervisi dilakukan sekadar pemenuhan administrasi tanpa umpan balik pengembangan profesional.',
      3: 'Kepala sekolah rutin mengadakan refleksi melalui Kombel dan menindaklanjuti hasil supervisi kinerja GTK.',
      4: 'Budaya refleksi kolaboratif mengakar kuat, berbasis data Rapor Pendidikan, dan berdampak nyata pada kualitas ajar guru.',
    },
  },
  {
    id: 'butir-6',
    number: 6,
    komponenId: 2,
    komponenNama: KOMPONEN_METADATA[2].nama,
    judulSingkat: 'Layanan Partisipatif & Kolaboratif Visi-Misi',
    redaksi:
      'Kepala satuan pendidikan menghadirkan layanan belajar yang partisipatif dan kolaboratif untuk tercapainya visi dan misi.',
    metodePenggalian: ['Telaah Dokumen', 'Wawancara'],
    indikator: [
      {
        id: 'b6-i1',
        label: 'Menyusun, meninjau, dan menyosialisasikan visi-misi sekolah bersama guru, komite, dan orang tua murid.',
      },
      {
        id: 'b6-i2',
        label: 'Melibatkan orang tua/komite dan mitra masyarakat (puskesmas, tokoh lokal) dalam program sekolah.',
      },
      {
        id: 'b6-i3',
        label: 'Menyediakan saluran komunikasi dua arah yang responsif antara sekolah dan wali murid.',
      },
    ],
    buktiDisarankan: [
      'Dokumen visi-misi sekolah beserta berita acara dan daftar hadir rapat peninjauan bersama komite/orang tua',
      'MoU atau laporan kegiatan kelas inspirasi/kemitraan dengan orang tua dan instansi setempat',
      'RKT/RKJM yang diturunkan langsung dari indikator pencapaian visi-misi sekolah',
    ],
    panduanDeskripsiAsesi:
      'Uraikan keterlibatan komite sekolah dan paguyuban orang tua dalam penyusunan program kerja tahunan, pertemuan awal semester, serta kemitraan eksternal yang mendukung pembelajaran siswa SD.',
    rubrikSkor: {
      1: 'Visi-misi disusun sepihak dan belum menjadi rujukan pelaksanaan program sekolah.',
      2: 'Visi-misi disosialisasikan secara terbatas namun kolaborasi dengan orang tua/mitra masih minim.',
      3: 'Program sekolah selaras dengan visi-misi dan melibatkan partisipasi aktif guru serta komite sekolah.',
      4: 'Visi-misi dihidupi oleh seluruh warga sekolah melalui tata kelola kolaboratif dengan orang tua dan jejaring mitra.',
    },
  },
  {
    id: 'butir-7',
    number: 7,
    komponenId: 2,
    komponenNama: KOMPONEN_METADATA[2].nama,
    judulSingkat: 'Pengelolaan Anggaran Berbasis Data & Transparan',
    redaksi:
      'Kepala satuan pendidikan memastikan pengelolaan anggaran dilakukan sesuai perencanaan berdasarkan refleksi yang berbasis data secara transparan dan akuntabel.',
    metodePenggalian: ['Telaah Dokumen', 'Wawancara'],
    indikator: [
      {
        id: 'b7-i1',
        label: 'Menyusun RKT dan RKAS menggunakan mekanisme Perencanaan Berbasis Data (PBD) dari Rapor Pendidikan.',
      },
      {
        id: 'b7-i2',
        label: 'Melibatkan bendahara, perwakilan guru, dan komite dalam perumusan serta pengawasan penggunaan anggaran BOS.',
      },
      {
        id: 'b7-i3',
        label: 'Memublikasikan realisasi anggaran secara terbuka melalui papan informasi sekolah atau rapat wali murid.',
      },
    ],
    buktiDisarankan: [
      'Lembar Kerja RKT dan RKAS (ARKAS) yang menunjukkan keterkaitan dengan rekomendasi Rapor Pendidikan',
      'Laporan Pertanggungjawaban (SPJ) Dana BOS dan berita acara penyusunan anggaran bersama tim/komite',
      'Foto papan transparansi publikasi realisasi BOS di lingkungan sekolah',
    ],
    panduanDeskripsiAsesi:
      'Jelaskan langkah penyusunan ARKAS mulai dari identifikasi akar masalah di Rapor Pendidikan (mis. literasi atau numerasi), pembahasan bersama dewan guru dan komite, hingga pelaporan transparan.',
    rubrikSkor: {
      1: 'Perencanaan anggaran belum mengacu pada data kebutuhan sekolah dan minim pelaporan terbuka.',
      2: 'RKAS disusun rutin, namun keterkaitannya dengan refleksi mutu/Rapor Pendidikan belum terlihat jelas.',
      3: 'Anggaran disusun berbasis data evaluasi diri dan dilaporkan secara akuntabel kepada pemangku kepentingan.',
      4: 'Pengelolaan anggaran sepenuhnya berbasis PBD, tepat sasaran untuk peningkatan belajar murid, transparan, dan diaudit rapi.',
    },
  },
  {
    id: 'butir-8',
    number: 8,
    komponenId: 2,
    komponenNama: KOMPONEN_METADATA[2].nama,
    judulSingkat: 'Pengelolaan Sarana & Prasarana Berpusat pada Siswa',
    redaksi:
      'Kepala satuan pendidikan memimpin pengelolaan sarana dan prasarana sesuai dengan kebutuhan pembelajaran yang berpusat pada peserta didik.',
    metodePenggalian: ['Observasi', 'Telaah Dokumen', 'Wawancara'],
    indikator: [
      {
        id: 'b8-i1',
        label: 'Merencanakan pengadaan dan pemeliharaan sarpras berdasarkan analisis kebutuhan pembelajaran siswa.',
      },
      {
        id: 'b8-i2',
        label: 'Memastikan perpustakaan, alat peraga, media TIK, dan ruang kelas dimanfaatkan aktif dalam KBM.',
      },
      {
        id: 'b8-i3',
        label: 'Memiliki daftar inventaris barang (KIB/KIR) yang mutakhir dan jadwal pemeliharaan berkala.',
      },
    ],
    buktiDisarankan: [
      'Buku Inventaris Barang (KIB/KIR) dan catatan pemeliharaan/perbaikan fasilitas sekolah',
      'Jadwal serta log kunjungan/pemanfaatan perpustakaan, laboratorium IPA/alat peraga, dan perangkat TIK',
      'Analisis kebutuhan sarana pembelajaran dalam RKT/RKAS',
    ],
    panduanDeskripsiAsesi:
      'Ceritakan bagaimana sekolah mengelola buku bacaan perpustakaan, Chromebook/proyektor, dan alat peraga matematika/IPA agar benar-benar dipakai siswa, bukan sekadar disimpan di gudang.',
    rubrikSkor: {
      1: 'Sarpras kurang terawat atau pengadaannya tidak sesuai dengan kebutuhan pembelajaran murid.',
      2: 'Tersedia fasilitas dasar dan inventaris, namun pemanfaatannya dalam proses belajar masih terbatas.',
      3: 'Sarpras terinventarisasi baik, terpelihara, dan dimanfaatkan secara rutin untuk mendukung belajar murid.',
      4: 'Pengelolaan sarpras sangat optimal, inovatif, aman, dan secara langsung memperkaya pengalaman belajar aktif seluruh murid.',
    },
  },
  {
    id: 'butir-9',
    number: 9,
    komponenId: 2,
    komponenNama: KOMPONEN_METADATA[2].nama,
    judulSingkat: 'Pengembangan Kurikulum Satuan Pendidikan (KSP)',
    redaksi:
      'Kepala satuan pendidikan mengembangkan kurikulum di tingkat satuan pendidikan yang selaras dengan kurikulum nasional.',
    metodePenggalian: ['Telaah Dokumen', 'Wawancara'],
    indikator: [
      {
        id: 'b9-i1',
        label: 'Menyusun dokumen KSP yang memuat analisis karakteristik siswa, konteks sosial budaya daerah, dan struktur kurikulum terbaru.',
      },
      {
        id: 'b9-i2',
        label: 'Melibatkan tim pengembang kurikulum, guru, dan perwakilan komite dalam penyusunan serta peninjauan tahunan KSP.',
      },
      {
        id: 'b9-i3',
        label: 'Memastikan keselarasan antara KSP, kalender pendidikan, perangkat ajar guru, dan kegiatan ekstrakurikuler.',
      },
    ],
    buktiDisarankan: [
      'Dokumen Kurikulum Satuan Pendidikan (KSP) Tahun Pelajaran berjalan yang telah disahkan',
      'SK Tim Pengembang Kurikulum dan notulen lokakarya review kurikulum tahunan',
      'Kalender pendidikan sekolah dan jadwal pelajaran intrakurikuler/kokurikuler/ekstrakurikuler',
    ],
    panduanDeskripsiAsesi:
      'Uraikan proses analisis konteks sekolah (kekhasan daerah, latar belakang keluarga siswa SD, capaian Rapor Pendidikan) yang dituangkan ke dalam KSP serta mekanisme evaluasinya tiap akhir tahun.',
    rubrikSkor: {
      1: 'Kurikulum sekolah hanya menyalin dokumen dari sekolah lain tanpa penyesuaian konteks peserta didik.',
      2: 'Dokumen KSP tersedia lengkap, namun belum dievaluasi berkala atau belum sepenuhnya diterapkan di kelas.',
      3: 'KSP disusun kontekstual sesuai kurikulum nasional dan diimplementasikan konsisten pada struktur pembelajaran.',
      4: 'KSP menjadi dokumen hidup yang dirancang partisipatif, dievaluasi rutin berbasis data murid, dan selaras hingga ke modul ajar.',
    },
  },
  {
    id: 'butir-10',
    number: 10,
    komponenId: 3,
    komponenNama: KOMPONEN_METADATA[3].nama,
    judulSingkat: 'Iklim Kebinekaan & Toleransi',
    redaksi:
      'Satuan pendidikan memastikan terbangunnya iklim kebinekaan bagi peserta didik, pendidik, dan tenaga kependidikan.',
    metodePenggalian: ['Observasi', 'Wawancara', 'Telaah Dokumen'],
    indikator: [
      {
        id: 'b10-i1',
        label: 'Membangun sikap saling menghormati keberagaman agama, suku, budaya, dan latar belakang sosial ekonomi.',
      },
      {
        id: 'b10-i2',
        label: 'Menyelenggarakan kegiatan belajar atau perayaan yang mengenalkan keragaman budaya Nusantara secara setara.',
      },
      {
        id: 'b10-i3',
        label: 'Menjamin kebijakan dan perlakuan sekolah bebas dari praktik diskriminasi bagi seluruh warga sekolah.',
      },
    ],
    buktiDisarankan: [
      'Tata tertib sekolah dan kebijakan penerimaan peserta didik yang non-diskriminatif',
      'Dokumentasi kegiatan perayaan hari besar keagamaan/nasional dan pentas budaya Nusantara',
      'Fasilitas layanan pendidikan agama sesuai agama masing-masing peserta didik',
    ],
    panduanDeskripsiAsesi:
      'Jelaskan pembiasaan sikap toleransi di lingkungan SD, pemenuhan hak beribadah seluruh siswa, serta kegiatan tematik (mis. Festival Budaya atau Hari Kartini) yang menumbuhkan kebinekaan global.',
    rubrikSkor: {
      1: 'Masih ditemukan perlakuan atau kebijakan yang kurang mengakomodasi keberagaman warga sekolah.',
      2: 'Sikap toleransi dijaga secara pasif namun belum ada program aktif penguatan kebinekaan.',
      3: 'Sekolah memfasilitasi hak keberagaman dengan adil dan rutin mengadakan kegiatan pengenalan budaya.',
      4: 'Iklim kebinekaan, kesetaraan, dan penghargaan atas keragaman membudaya kuat dalam seluruh interaksi warga sekolah.',
    },
  },
  {
    id: 'butir-11',
    number: 11,
    komponenId: 3,
    komponenNama: KOMPONEN_METADATA[3].nama,
    judulSingkat: 'Lingkungan Belajar Inklusif',
    redaksi:
      'Satuan pendidikan menyediakan lingkungan belajar yang inklusif untuk memenuhi kebutuhan belajar peserta didik yang beragam.',
    metodePenggalian: ['Observasi', 'Wawancara', 'Telaah Dokumen'],
    indikator: [
      {
        id: 'b11-i1',
        label: 'Membuka akses penerimaan dan layanan pembelajaran bagi murid dengan keragaman kemampuan maupun PDBK.',
      },
      {
        id: 'b11-i2',
        label: 'Menyediakan penyesuaian program belajar (PPI/akomodasi layak) atau aksesibilitas fisik ramah disabilitas.',
      },
      {
        id: 'b11-i3',
        label: 'Membangun budaya penerimaan, empati, dan dukungan antarteman sebaya di sekolah.',
      },
    ],
    buktiDisarankan: [
      'Kebijakan PPDB dan layanan akomodasi layak bagi siswa dengan kebutuhan belajar khusus atau lamban belajar',
      'Program Pembelajaran Individual (PPI) atau catatan penyesuaian tugas/evaluasi oleh guru kelas',
      'Akses fisik sekolah yang aman dan ramah bagi semua anak (mis. bidang miring/ramp, toilet mudah dijangkau)',
    ],
    panduanDeskripsiAsesi:
      'Paparkan kesiapan sekolah dalam menerima dan melayani siswa dengan kebutuhan belajar yang beragam (termasuk siswa lamban belajar, disabilitas ringan, atau perbedaan kesiapan akademik) melalui adaptasi pembelajaran.',
    rubrikSkor: {
      1: 'Sekolah belum memiliki kebijakan atau kesiapan untuk melayani kebutuhan belajar peserta didik yang beragam.',
      2: 'Sekolah menerima keragaman peserta didik, namun belum menyediakan penyesuaian strategi belajar yang memadai.',
      3: 'Pendidik dan fasilitas sekolah mulai mengakomodasi kebutuhan belajar beragam dan membangun budaya penerimaan.',
      4: 'Sekolah mewujudkan pendidikan inklusif secara menyeluruh dengan adaptasi pembelajaran, fasilitas ramah, dan dukungan penuh warga sekolah.',
    },
  },
  {
    id: 'butir-12',
    number: 12,
    komponenId: 3,
    komponenNama: KOMPONEN_METADATA[3].nama,
    judulSingkat: 'Keamanan Psikis & Pencegahan Perundungan',
    redaksi:
      'Satuan pendidikan mewujudkan iklim lingkungan belajar yang aman secara psikis bagi peserta didik, pendidik, dan tenaga kependidikan.',
    metodePenggalian: ['Wawancara', 'Telaah Dokumen', 'Observasi'],
    indikator: [
      {
        id: 'b12-i1',
        label: 'Memiliki Tim Pencegahan dan Penanganan Kekerasan (TPPK) aktif serta SOP penanganan perundungan.',
      },
      {
        id: 'b12-i2',
        label: 'Melaksanakan edukasi anti-perundungan, anti-kekerasan seksual, dan anti-intoleransi bagi murid dan orang tua.',
      },
      {
        id: 'b12-i3',
        label: 'Menyediakan kanal pengaduan aman (kotak curhat / layanan guru) yang ditangani secara empatik dan rahasia.',
      },
    ],
    buktiDisarankan: [
      'SK TPPK Sekolah (Permendikbudristek 46/2023) dan SOP Alur Penanganan Kasus Kekerasan',
      'Dokumentasi sosialisasi Roots / Deklarasi Sekolah Ramah Anak bebas perundungan',
      'Media pengaduan siswa (kotak pengaduan aman/kontak aduan) dan catatan tindak lanjut pembinaan',
    ],
    panduanDeskripsiAsesi:
      'Uraikan langkah preventif sekolah mencegah ejekan/perundungan pada anak SD, peran aktif TPPK, ketersediaan kotak curhat/aduan siswa, serta cara sekolah menangani laporan secara adil dan memulihkan korban.',
    rubrikSkor: {
      1: 'Belum terdapat mekanisme pencegahan atau penanganan perundungan yang jelas di satuan pendidikan.',
      2: 'Terdapat SK TPPK secara administratif, namun sosialisasi dan saluran pengaduan belum berjalan efektif.',
      3: 'Sekolah aktif mengedukasi anti-kekerasan, memiliki saluran pengaduan, dan siswa merasa aman secara psikis.',
      4: 'Tercipta budaya sekolah aman psikis sepenuhnya dengan TPPK aktif, deteksi dini berjalan, dan zero tolerance atas perundungan.',
    },
  },
  {
    id: 'butir-13',
    number: 13,
    komponenId: 3,
    komponenNama: KOMPONEN_METADATA[3].nama,
    judulSingkat: 'Keselamatan Fisik & Mitigasi Bencana',
    redaksi:
      'Satuan pendidikan memastikan keselamatan peserta didik, pendidik, dan tenaga kependidikan.',
    metodePenggalian: ['Observasi', 'Telaah Dokumen', 'Wawancara'],
    indikator: [
      {
        id: 'b13-i1',
        label: 'Memastikan bangunan, halaman bermain, instalasi listrik, dan perabot sekolah dalam kondisi aman laik pakai.',
      },
      {
        id: 'b13-i2',
        label: 'Memasang rambu jalur evakuasi, titik kumpul aman, serta menyediakan kotak P3K dan APAR yang berfungsi.',
      },
      {
        id: 'b13-i3',
        label: 'Melaksanakan simulasi mitigasi bencana atau prosedur keselamatan kedatangan/kepulangan murid SD.',
      },
    ],
    buktiDisarankan: [
      'Denah jalur evakuasi, rambu titik kumpul, foto APAR & kotak P3K terisi lengkap',
      'SOP Keselamatan Sekolah, jadwal piket guru penjemputan/penyeberangan siswa, dan daftar cek inspeksi bangunan',
      'Dokumentasi kegiatan simulasi tanggap darurat/gempa/kebakaran bersama siswa',
    ],
    panduanDeskripsiAsesi:
      'Jelaskan kondisi keamanan fisik gedung/halaman sekolah dasar, pengecekan rutin alat P3K dan jalur evakuasi, serta pengawasan guru saat jam istirahat dan penjemputan pulang siswa.',
    rubrikSkor: {
      1: 'Terdapat potensi bahaya fisik di lingkungan sekolah tanpa prosedur atau perlengkapan keselamatan.',
      2: 'Tersedia P3K/jalur evakuasi dasar, namun pemeliharaan berkala dan simulasi keselamatan belum dilakukan.',
      3: 'Lingkungan fisik aman terawat, perlengkapan darurat siap pakai, dan prosedur pengawasan murid berjalan baik.',
      4: 'Seluruh aspek keselamatan fisik dan mitigasi bencana terkelola sistematis dengan inspeksi rutin dan simulasi terlatih.',
    },
  },
  {
    id: 'butir-14',
    number: 14,
    komponenId: 3,
    komponenNama: KOMPONEN_METADATA[3].nama,
    judulSingkat: 'Lingkungan Sehat, Fisik & Mental',
    redaksi:
      'Satuan pendidikan menjamin lingkungan yang sehat dan memiliki/melaksanakan program yang membangun kesehatan fisik dan mental pada peserta didik, pendidik, dan tenaga kependidikan.',
    metodePenggalian: ['Observasi', 'Telaah Dokumen', 'Wawancara'],
    indikator: [
      {
        id: 'b14-i1',
        label: 'Menjaga kebersihan toilet terpisah, tempat cuci tangan pakai sabun, pengelolaan sampah, dan kantin sehat.',
      },
      {
        id: 'b14-i2',
        label: 'Menjalankan program UKS, pembiasaan PHBS, skrining kesehatan berkala, dan kemitraan Puskesmas.',
      },
      {
        id: 'b14-i3',
        label: 'Melaksanakan program kebugaran jasmani (senam/olahraga) serta edukasi gizi seimbang & kesehatan mental.',
      },
    ],
    buktiDisarankan: [
      'Program Kerja UKS, SK Dokter Kecil, dan MoU kerja sama kesehatan dengan Puskesmas setempat',
      'Jadwal senam bersama, kegiatan makan bekal sehat (Isi Piringku), dan daftar pengawasan jajanan kantin sehat',
      'Observasi fasilitas sanitasi bersih, air mengalir, toilet siswa laki-laki & perempuan terpisah',
    ],
    panduanDeskripsiAsesi:
      'Ceritakan program Gerakan Sekolah Sehat (GSS) yang diterapkan di SD: pembiasaan cuci tangan, senam pagi, pengawasan kantin bebas 5P, pemeriksaan gigi/imunisasi dengan Puskesmas, dan ruang UKS yang layak.',
    rubrikSkor: {
      1: 'Kondisi sanitasi kurang bersih dan belum ada program pembinaan kesehatan fisik/mental warga sekolah.',
      2: 'Fasilitas UKS dan sanitasi dasar tersedia, namun program kebugaran dan edukasi gizi belum rutin.',
      3: 'Lingkungan sekolah bersih sehat, UKS aktif bekerja sama dengan Puskesmas, dan program PHBS berjalan rutin.',
      4: 'Gerakan Sekolah Sehat terbudaya kuat meliputi kesehatan fisik, gizi, sanitasi prima, serta dukungan kesehatan mental seluruh warga.',
    },
  },
];

function createSeedAssessments(): Record<string, ButirAssessment> {
  const drafts: Array<{
    butirNumber: number;
    skor: 1 | 2 | 3 | 4;
    checkedCount: number;
    status: ButirAssessment['status'];
    deskripsi: string;
    catatan: string;
  }> = [
    {
      butirNumber: 1,
      skor: 4,
      checkedCount: 4,
      status: 'Siap Sispena',
      deskripsi:
        'Seluruh guru kelas I hingga VI SDN Nusantara 01 menerapkan pembiasaan sapaan pagi dan cek emosi siswa sebelum memulai pelajaran. Guru memberikan pendampingan khusus bagi murid yang mengalami hambatan membaca maupun penyesuaian sosial, serta memfasilitasi kerja kelompok yang saling menghargai.',
      catatan: 'Pastikan jurnal PSE kelas III dan V sudah dijilid rapi untuk telaah asesor.',
    },
    {
      butirNumber: 2,
      skor: 4,
      checkedCount: 3,
      status: 'Siap Sispena',
      deskripsi:
        'Setiap kelas menyusun kesepakatan kelas bersama murid pada minggu pertama tahun pelajaran dan menempelkannya di dinding kelas. Penerapan disiplin positif menggantikan hukuman fisik maupun verbal, didukung penataan pojok baca kelas yang nyaman dan aman.',
      catatan: 'Perbarui foto pojok baca kelas II setelah pengadaan rak buku baru.',
    },
    {
      butirNumber: 3,
      skor: 3,
      checkedCount: 3,
      status: 'Siap Sispena',
      deskripsi:
        'Guru melaksanakan asesmen diagnostik awal di awal semester dan awal bab untuk memetakan kemampuan literasi-numerasi siswa. Modul ajar disusun dengan aktivitas berdiferensiasi serta memanfaatkan media konkret di sekitar sekolah disertai umpan balik tertulis pada buku tugas siswa.',
      catatan: 'Lengkapi sampel portofolio berumpan balik dari kelas tinggi (kelas IV–VI).',
    },
    {
      butirNumber: 4,
      skor: 4,
      checkedCount: 3,
      status: 'Siap Sispena',
      deskripsi:
        'Pembelajaran mengintegrasikan doa bersama, tadarus/pembinaan rohani sesuai agama siswa, upacara bendera, serta proyek P5 bertema Gaya Hidup Berkelanjutan (pengelolaan kompos sekolah) dan Kearifan Lokal untuk melatih bernalar kritis dan gotong royong.',
      catatan: 'Siapkan dokumentasi video gelar karya P5 semester genap.',
    },
    {
      butirNumber: 5,
      skor: 3,
      checkedCount: 3,
      status: 'Siap Sispena',
      deskripsi:
        'Kepala sekolah memimpin Komunitas Belajar (Kombel) Tunas Nusantara setiap dua pekan sekali untuk melakukan refleksi praktik mengajar. Supervisi akademik dilakukan dua kali per semester dengan tindak lanjut pendampingan individual dan IHT pemanfaatan asesmen formatif.',
      catatan: 'Lampirkan rekap tindak lanjut supervisi kelas periode Oktober–November.',
    },
    {
      butirNumber: 6,
      skor: 4,
      checkedCount: 3,
      status: 'Siap Sispena',
      deskripsi:
        'Visi dan misi sekolah ditinjau setiap tahun melalui musyawarah yang melibatkan dewan guru, komite sekolah, dan perwakilan paguyuban orang tua kelas I–VI. Sekolah menjalin kemitraan aktif dengan Puskesmas, Babinsa, dan orang tua dalam program Kelas Inspirasi.',
      catatan: 'Scan berita acara peninjauan visi-misi tahun pelajaran 2025/2026.',
    },
    {
      butirNumber: 7,
      skor: 3,
      checkedCount: 2,
      status: 'Draf',
      deskripsi:
        'Penyusunan RKAS melalui aplikasi ARKAS mengacu pada rekomendasi prioritas Rapor Pendidikan (penguatan literasi dan pelatihan guru). Realisasi dana BOS dipublikasikan secara berkala melalui papan informasi sekolah dan rapat pertanggungjawaban bersama komite.',
      catatan: 'Perlu melampirkan foto papan transparansi BOS triwulan terakhir.',
    },
    {
      butirNumber: 8,
      skor: 3,
      checkedCount: 3,
      status: 'Siap Sispena',
      deskripsi:
        'Sekolah memelihara daftar inventaris (KIB/KIR) secara mutakhir dan memastikan perpustakaan sekolah, perangkat Chromebook ANBK, serta kit IPA/Matematika digunakan secara terjadwal oleh seluruh rombel dalam pembelajaran aktif.',
      catatan: 'Rapikan buku log peminjaman alat peraga IPA.',
    },
    {
      butirNumber: 9,
      skor: 4,
      checkedCount: 3,
      status: 'Siap Sispena',
      deskripsi:
        'Dokumen Kurikulum Satuan Pendidikan (KSP) disusun berdasarkan analisis karakteristik peserta didik, potensi agraris lingkungan sekitar, dan kalender pendidikan daerah, serta telah disahkan oleh Dinas Pendidikan Kabupaten/Kota.',
      catatan: 'Siap diunggah ke Sispena dalam format PDF bertanda tangan lengkap.',
    },
    {
      butirNumber: 10,
      skor: 4,
      checkedCount: 3,
      status: 'Siap Sispena',
      deskripsi:
        'Sekolah memfasilitasi pembelajaran pendidikan agama sesuai keyakinan masing-masing siswa, menanamkan sikap anti-diskriminasi, dan menyelenggarakan Pekan Budaya Nusantara setiap semester untuk merayakan keberagaman suku dan budaya Indonesia.',
      catatan: 'Sudah lengkap beserta foto kegiatan Pekan Budaya.',
    },
    {
      butirNumber: 11,
      skor: 3,
      checkedCount: 2,
      status: 'Draf',
      deskripsi:
        'Satuan pendidikan terbuka menerima peserta didik dengan keragaman kemampuan belajar dan menyediakan pendampingan penyesuaian tugas oleh guru kelas serta akses bidang miring (ramp) pada selasar ruang kelas.',
      catatan: 'Perlu finalisasi dokumen PPI untuk 2 siswa dengan kebutuhan pendampingan khusus.',
    },
    {
      butirNumber: 12,
      skor: 4,
      checkedCount: 3,
      status: 'Siap Sispena',
      deskripsi:
        'TPPK sekolah telah terbentuk sesuai Permendikbudristek No. 46/2023 dan aktif melakukan sosialisasi anti-perundungan setiap bulan. Sekolah menyediakan Kotak Sahabat di depan ruang guru sebagai saluran pengaduan aman bagi peserta didik.',
      catatan: 'Pastikan seluruh anggota TPPK siap untuk sesi wawancara asesor.',
    },
    {
      butirNumber: 13,
      skor: 3,
      checkedCount: 2,
      status: 'Draf',
      deskripsi:
        'Sekolah telah memasang rambu jalur evakuasi menuju titik kumpul di lapangan tengah, menyediakan APAR dan kotak P3K di UKS maupun tiap lantai, serta menugaskan guru piket pada gerbang sekolah saat kedatangan dan kepulangan murid.',
      catatan: 'Jadwalkan simulasi evakuasi gempa bersama BPBD/guru sebelum visitasi.',
    },
    {
      butirNumber: 14,
      skor: 4,
      checkedCount: 3,
      status: 'Siap Sispena',
      deskripsi:
        'Program Gerakan Sekolah Sehat berjalan rutin melalui Senam Anak Indonesia Hebat setiap Jumat, pemantauan kantin sehat bebas pewarna berbahaya, penyediaan wastafel sabun di depan tiap kelas, serta pemeriksaan kesehatan berkala oleh Puskesmas.',
      catatan: 'MoU dengan Puskesmas sudah diperpanjang hingga Desember 2026.',
    },
  ];

  const record: Record<string, ButirAssessment> = {};
  for (const def of BUTIR_INSTRUMEN_2024) {
    const seed = drafts.find((d) => d.butirNumber === def.number)!;
    record[def.id] = {
      id: def.id,
      butirNumber: def.number,
      skor: seed.skor,
      deskripsiKinerja: seed.deskripsi,
      checkedIndikatorIds: def.indikator
        .slice(0, seed.checkedCount)
        .map((i) => i.id),
      catatanPersiapan: seed.catatan,
      status: seed.status,
      updatedAtIso: '2026-12-10T08:30:00.000Z',
    };
  }
  return record;
}

export function createInitialWorkspaceState(): AccreditationWorkspaceState {
  return {
    school: {
      namaSekolah: 'SD Negeri Nusantara 01',
      npsn: '20104518',
      statusSekolah: 'Negeri',
      alamat: 'Jl. Pendidikan Raya No. 14, Kel. Sukamaju',
      kecamatan: 'Kec. Sukamaju',
      kabupatenKota: 'Kota Bandung',
      provinsi: 'Jawa Barat',
      kepalaSekolah: 'Dra. Ratna Sari Dewi, M.Pd.',
      nipKepalaSekolah: '19720814 199803 2 004',
      ketuaTimAkreditasi: 'Budi Santoso, S.Pd.SD',
      tahunPelajaran: '2026/2027',
      targetAkreditasi: 'A',
      kurikulumBerlaku: 'Kurikulum Nasional (Permendikbudristek 12/2024)',
      jumlahRombel: 12,
      jumlahSiswa: 336,
      jumlahGuru: 18,
      prasyaratCompletedIds: [
        'pras-izin',
        'pras-kepsek',
        'pras-dapodik',
        'pras-ksp',
        'pras-rapor',
        'pras-tppk',
      ],
      raporLiterasi: 86,
      raporNumerasi: 82,
      raporKarakter: 90,
      raporIklimKeamanan: 92,
      raporIklimKebinekaan: 91,
      raporKualitasPembelajaran: 85,
    },
    assessments: createSeedAssessments(),
    dokumenList: [
      {
        id: 'dok-1',
        judul: 'Dokumen Kurikulum Satuan Pendidikan (KSP) TP 2026/2027',
        butirId: 'butir-9',
        jenisPembuktian: 'Telaah Dokumen',
        nomorArsip: 'AKR-K2-09/2026',
        tautan: 'https://drive.sekolah.id/ksp-2026-2027',
        penanggungJawab: 'Tim Pengembang Kurikulum',
        tanggalDokumen: '2026-07-14',
        status: 'Lengkap',
        catatan: 'Sudah bertanda tangan Kepala Sekolah, Komite, dan Dinas Pendidikan.',
      },
      {
        id: 'dok-2',
        judul: 'SK Tim Pencegahan & Penanganan Kekerasan (TPPK) & SOP',
        butirId: 'butir-12',
        jenisPembuktian: 'Telaah Dokumen',
        nomorArsip: 'SK-421.2/045/2026',
        tautan: 'https://drive.sekolah.id/sk-tppk-2026',
        penanggungJawab: 'Koordinator Kesiswaan',
        tanggalDokumen: '2026-07-20',
        status: 'Lengkap',
        catatan: 'Terdaftar pada portal PPKSP Kemendikdasmen.',
      },
      {
        id: 'dok-3',
        judul: 'Kompilasi Modul Ajar Berdiferensiasi & Asesmen Kelas I–VI',
        butirId: 'butir-3',
        jenisPembuktian: 'Telaah Dokumen',
        nomorArsip: 'AKR-K1-03/2026',
        tautan: 'https://drive.sekolah.id/modul-ajar-kelas',
        penanggungJawab: 'Koordinator Kurikulum',
        tanggalDokumen: '2026-08-05',
        status: 'Lengkap',
        catatan: 'Mencakup asesmen awal, formatif, dan sampel karya murid.',
      },
      {
        id: 'dok-4',
        judul: 'Jurnal Pembelajaran Sosial Emosional & Kesepakatan Kelas',
        butirId: 'butir-1',
        jenisPembuktian: 'Observasi',
        nomorArsip: 'AKR-K1-01/2026',
        tautan: 'https://drive.sekolah.id/jurnal-pse-kelas',
        penanggungJawab: 'Wali Kelas I–VI',
        tanggalDokumen: '2026-08-12',
        status: 'Lengkap',
        catatan: 'Poster kesepakatan kelas terpasang di 12 ruang kelas.',
      },
      {
        id: 'dok-5',
        judul: 'Berita Acara & Notulen Komunitas Belajar (Kombel) Tunas Nusantara',
        butirId: 'butir-5',
        jenisPembuktian: 'Telaah Dokumen',
        nomorArsip: 'AKR-K2-05/2026',
        tautan: 'https://drive.sekolah.id/kombel-refleksi',
        penanggungJawab: 'Kepala Sekolah & Ketua Kombel',
        tanggalDokumen: '2026-09-18',
        status: 'Lengkap',
        catatan: 'Memuat 8 kali pertemuan refleksi pembelajaran semester ganjil.',
      },
      {
        id: 'dok-6',
        judul: 'RKAS ARKAS Berbasis PBD & Foto Papan Transparansi BOS',
        butirId: 'butir-7',
        jenisPembuktian: 'Telaah Dokumen',
        nomorArsip: 'ARKAS-2026-REV2',
        tautan: 'https://drive.sekolah.id/rkas-bos-2026',
        penanggungJawab: 'Bendahara BOS',
        tanggalDokumen: '2026-10-02',
        status: 'Perlu Revisi',
        catatan: 'Tambahkan dokumentasi foto papan transparansi BOS triwulan IV.',
      },
      {
        id: 'dok-7',
        judul: 'Dokumen PPI & Akomodasi Layak Siswa Kebutuhan Khusus',
        butirId: 'butir-11',
        jenisPembuktian: 'Telaah Dokumen',
        nomorArsip: 'AKR-K3-11/2026',
        tautan: '',
        penanggungJawab: 'Guru Pendamping Kelas',
        tanggalDokumen: '2026-10-15',
        status: 'Perlu Revisi',
        catatan: 'Menunggu pengesahan evaluasi tengah semester oleh kepala sekolah.',
      },
      {
        id: 'dok-8',
        judul: 'Berita Acara Simulasi Mitigasi Bencana & Peta Jalur Evakuasi',
        butirId: 'butir-13',
        jenisPembuktian: 'Observasi',
        nomorArsip: 'AKR-K3-13/2026',
        tautan: '',
        penanggungJawab: 'Koordinator Sarpras',
        tanggalDokumen: '2026-11-01',
        status: 'Belum Ada',
        catatan: 'Simulasi evakuasi dijadwalkan pekan depan.',
      },
      {
        id: 'dok-9',
        judul: 'MoU UKS dengan Puskesmas & Jadwal Pengawasan Kantin Sehat',
        butirId: 'butir-14',
        jenisPembuktian: 'Telaah Dokumen',
        nomorArsip: 'MOU-PKM/019/2026',
        tautan: 'https://drive.sekolah.id/mou-puskesmas-uks',
        penanggungJawab: 'Pembina UKS',
        tanggalDokumen: '2026-08-22',
        status: 'Lengkap',
        catatan: 'Mencakup catatan skrining kesehatan kelas I & IV.',
      },
      {
        id: 'dok-10',
        judul: 'Unduh Lengkap Rapor Pendidikan SDN Nusantara 01 Tahun 2026',
        butirId: 'butir-5',
        jenisPembuktian: 'Rapor Pendidikan',
        nomorArsip: 'RPD-20104518-2026',
        tautan: 'https://raporpendidikan.kemdikbud.go.id',
        penanggungJawab: 'Operator Sekolah',
        tanggalDokumen: '2026-05-10',
        status: 'Lengkap',
        catatan: 'Sudah diunduh lengkap bersama Lembar Kerja PBD.',
      },
    ],
    rtlList: [
      {
        id: 'rtl-1',
        judul: 'Unggah Foto Papan Transparansi Realisasi BOS Triwulan IV',
        butirId: 'butir-7',
        prioritas: 'Tinggi',
        penanggungJawab: 'Siti Aminah, S.Pd. (Bendahara)',
        tenggat: '2026-12-22',
        status: 'Berjalan',
        catatan: 'Cetak banner ringkasan realisasi BOS dan pasang di papan informasi depan.',
      },
      {
        id: 'rtl-2',
        judul: 'Pelaksanaan Simulasi Evakuasi Bencana & Uji Fungsi APAR',
        butirId: 'butir-13',
        prioritas: 'Tinggi',
        penanggungJawab: 'Ahmad Fauzi, S.Pd. (Sarpras)',
        tenggat: '2026-12-24',
        status: 'Terjadwal',
        catatan: 'Dokumentasikan foto/video simulasi serta isi daftar hadir siswa & guru.',
      },
      {
        id: 'rtl-3',
        judul: 'Finalisasi Program Pembelajaran Individual (PPI) Siswa Inklusi',
        butirId: 'butir-11',
        prioritas: 'Sedang',
        penanggungJawab: 'Rina Marlina, S.Pd.',
        tenggat: '2026-12-26',
        status: 'Berjalan',
        catatan: 'Lengkapi catatan asesmen perkembangan 2 murid kelas III dan V.',
      },
      {
        id: 'rtl-4',
        judul: 'Simulasi Wawancara Asesor Bersama Komite & Perwakilan Orang Tua',
        butirId: 'butir-6',
        prioritas: 'Sedang',
        penanggungJawab: 'Dra. Ratna Sari Dewi, M.Pd.',
        tenggat: '2026-12-28',
        status: 'Terjadwal',
        catatan: 'Briefing poin keterlibatan orang tua pada penyusunan KSP dan program kelas.',
      },
      {
        id: 'rtl-5',
        judul: 'Audit Kelengkapan Kesepakatan Kelas & Pojok Baca di 12 Rombel',
        butirId: 'butir-2',
        prioritas: 'Rendah',
        penanggungJawab: 'Budi Santoso, S.Pd.SD',
        tenggat: '2026-12-19',
        status: 'Selesai',
        catatan: 'Seluruh 12 kelas telah terverifikasi rapi dan bebas perundungan.',
      },
    ],
    visitasiList: [
      {
        id: 'vis-1',
        hari: 'Hari 1',
        waktu: '07.30 - 08.30',
        kegiatan: 'Temu Awal & Paparan Profil Singkat Sekolah oleh Kepala Sekolah',
        metode: 'Temu Awal & Akhir',
        narasumber: 'Kepala Sekolah, Ketua Tim Akreditasi, Ketua Komite',
        lokasi: 'Ruang Rapat / Perpustakaan',
        siap: true,
      },
      {
        id: 'vis-2',
        hari: 'Hari 1',
        waktu: '08.30 - 10.30',
        kegiatan: 'Observasi Pembelajaran Kelas Rendah (Kelas II) & Kelas Tinggi (Kelas V)',
        metode: 'Observasi',
        narasumber: 'Guru Kelas II-A & Guru Kelas V-B',
        lokasi: 'Ruang Kelas II-A & V-B',
        siap: true,
      },
      {
        id: 'vis-3',
        hari: 'Hari 1',
        waktu: '10.30 - 12.00',
        kegiatan: 'Observasi Lingkungan Fisik, Sanitasi, UKS, Kantin & Jalur Evakuasi',
        metode: 'Observasi',
        narasumber: 'Koordinator Sarpras & Pembina UKS',
        lokasi: 'Area Sekolah & Kantin',
        siap: false,
      },
      {
        id: 'vis-4',
        hari: 'Hari 1',
        waktu: '13.00 - 15.00',
        kegiatan: 'Telaah Dokumen KSP, RKAS/PBD, Modul Ajar, Supervisi GTK & SK TPPK',
        metode: 'Telaah Dokumen',
        narasumber: 'Tim Kurikulum, Bendahara BOS, Operator Sekolah',
        lokasi: 'Ruang Akreditasi',
        siap: true,
      },
      {
        id: 'vis-5',
        hari: 'Hari 2',
        waktu: '08.00 - 09.30',
        kegiatan: 'Wawancara Kepala Sekolah & Tim Pengembang Kurikulum / Kombel',
        metode: 'Wawancara',
        narasumber: 'Kepala Sekolah & Koordinator Kombel',
        lokasi: 'Ruang Kepala Sekolah',
        siap: true,
      },
      {
        id: 'vis-6',
        hari: 'Hari 2',
        waktu: '09.30 - 11.00',
        kegiatan: 'Wawancara Guru, Tenaga Kependidikan & Tim TPPK',
        metode: 'Wawancara',
        narasumber: '4 Perwakilan Guru & Ketua TPPK',
        lokasi: 'Ruang Guru',
        siap: true,
      },
      {
        id: 'vis-7',
        hari: 'Hari 2',
        waktu: '11.00 - 12.00',
        kegiatan: 'Wawancara Peserta Didik (Kelas IV–VI) & Perwakilan Orang Tua/Komite',
        metode: 'Wawancara',
        narasumber: '6 Siswa & 3 Pengurus Komite Sekolah',
        lokasi: 'Perpustakaan & Ruang Tamu',
        siap: false,
      },
      {
        id: 'vis-8',
        hari: 'Hari 2',
        waktu: '13.30 - 14.30',
        kegiatan: 'Temu Akhir, Refleksi & Penandatanganan Berita Acara Visitasi',
        metode: 'Temu Awal & Akhir',
        narasumber: 'Kepala Sekolah, Tim Akreditasi, Asesor BAN-PDM',
        lokasi: 'Ruang Rapat Utama',
        siap: true,
      },
    ],
  };
}
