export interface HospitalClient {
  name: string;
  location: string;
  region: 'Bali' | 'NTT' | 'Luar Bali';
}

export interface ProductItem {
  code: string;
  name: string;
  summary: string;
  highlights: string[];
  accent: string;
  image: string;
}

export interface SpecialistRole {
  role: string;
  focus: string;
  skills: string;
}

export interface TeamMember {
  id: 'engineer' | 'implementor' | 'bd' | 'qa';
  name: string;
  role: string;
  division: string;
  shortCode: string;
  initials: string;
  color: string;
  accentDark: string;
  tagline: string;
  overview: string;
  responsibilities: string[];
  members: string[];
  specialists: SpecialistRole[];
  standards: string[];
  collaborationNote: string;
}

export interface SupportDivision {
  id: string;
  name: string;
  color: string;
  members: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogArticle {
  id: string;
  category: string;
  title: string;
  date: string;
  excerpt: string;
  fullSummary: string[];
}

export interface CapabilityItem {
  id: string;
  title: string;
  shortDesc: string;
  tag: string;
}

export const SANATA_META = {
  company: 'PT Sanata System',
  shortName: 'SANATA SYSTEM',
  tagline: 'Information System Solution',
  heroDesc:
    'Temukan solusi yang dirancang khusus untuk kebutuhan rumah sakit Anda. Dari pengelolaan data pasien hingga operasional harian, sistem kami hadir untuk memudahkan segalanya.',
  experienceYears: 17,
  aboutSummary:
    'Dengan pengalaman dan tim handal, PT Sanata System terus mengembangkan inovasi perangkat lunak berkualitas tinggi dan tepat guna agar memberi nilai tambah bagi setiap klien.',
  scopeSummary:
    'Pengembangan & implementasi perangkat lunak sistem informasi yang berfokus pada SIMRS, Sistem Informasi Akuntansi, dan Sistem Informasi Sumber Daya Manusia.',
  stats: {
    clients: 30,
    products: 120,
    experts: 50,
    media: 100,
    satisfaction: '100%',
  },
  address:
    'Jl. Kusuma Bangsa II No.11, Pemecutan Kaja, Kec. Denpasar Utara 80111, Denpasar, Bali',
  email: 'info@sanatasystem.com',
  phone: '0361 415770',
  copyright: '© Copyright 2024. All rights reserved by PT Sanata System',
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'mobile',
    title: 'Mobile Apps',
    shortDesc: 'Pengembangan software untuk perangkat mobile dengan UI & UX yang menarik.',
    tag: 'iOS · Android',
  },
  {
    id: 'web',
    title: 'WEB Apps',
    shortDesc: 'Software berbasis web yang mudah diakses kapan saja melalui browser.',
    tag: 'Cloud · Browser',
  },
  {
    id: 'desktop',
    title: 'Desktop Apps',
    shortDesc: 'Aplikasi komputer yang mampu beroperasi secara online maupun offline.',
    tag: 'Online · Offline',
  },
  {
    id: 'bridging',
    title: 'Bridging',
    shortDesc: 'Menghubungkan software dengan layanan eksternal agar alur kerja lebih efisien.',
    tag: 'API · Integrasi',
  },
];

export const REASONS = [
  {
    title: 'Tersertifikasi',
    desc: 'Bersertifikasi Badan Nasional Sertifikasi Profesi (BNSP).',
  },
  {
    title: 'Fitur Lengkap',
    desc: 'Modul perangkat lunak lengkap sesuai kebutuhan rumah sakit.',
  },
  {
    title: 'Tenaga Ahli',
    desc: 'Ditangani langsung oleh tim engineer & implementor berpengalaman.',
  },
  {
    title: 'Berpengalaman',
    desc: '17 tahun mendampingi digitalisasi sistem informasi kesehatan.',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    code: 'SIMRS',
    name: 'Sistem Informasi Manajemen RS',
    summary:
      'Mengelola data pasien, dokter, obat, ruang rawat inap/jalan, laboratorium, radiologi, keuangan, hingga kepegawaian.',
    highlights: ['Rawat Jalan & Inap', 'Farmasi & Lab', 'Keuangan & SDM'],
    accent: '#1b3560',
    image: '/assets/aistudio/image_5d36a27e.png',
  },
  {
    code: 'EMR',
    name: 'Electronic Medical Record',
    summary:
      'Rekam medis elektronik terpadu yang mempercepat akses riwayat pasien, diagnosis, dan kolaborasi antar tenaga medis.',
    highlights: ['Riwayat Digital', 'Integrasi Dokter', 'Minim Kertas'],
    accent: '#0284c7',
    image: '/assets/aistudio/image_9b7e7e76.png',
  },
  {
    code: 'HR',
    name: 'HR Portal',
    summary:
      'Platform sumber daya manusia untuk mengelola absensi, jadwal dinas, cuti, penilaian kinerja, dan payroll.',
    highlights: ['Jadwal Shift', 'Cuti & Absensi', 'Data Pegawai'],
    accent: '#2563eb',
    image: '/assets/aistudio/image_1741434b.png',
  },
  {
    code: 'MK',
    name: 'M-Klinik',
    summary:
      'Solusi digital ringkas untuk operasional klinik modern, pendaftaran pasien, serta pelayanan cepat berbasis mobile.',
    highlights: ['Antrean Cepat', 'Kasir & Obat', 'Laporan Harian'],
    accent: '#ca8a04',
    image: '/assets/aistudio/image_a3706692.png',
  },
];

/** 30 unique hospital & clinic clients deduplicated from the provided list */
export const CLIENTS: HospitalClient[] = [
  { name: 'RSU Premagana', location: 'Gianyar, Bali', region: 'Bali' },
  { name: 'RSIA Cendana', location: 'Ubud, Bali', region: 'Bali' },
  { name: 'RSU Ganesha', location: 'Gianyar, Bali', region: 'Bali' },
  { name: 'RSU Dharma Kerti', location: 'Tabanan, Bali', region: 'Bali' },
  { name: 'RSU Dharma Yadnya', location: 'Denpasar, Bali', region: 'Bali' },
  { name: 'RS Khusus Mata RAMATA', location: 'Denpasar, Bali', region: 'Bali' },
  { name: 'RSU Bangli Medika Canti', location: 'Bangli, Bali', region: 'Bali' },
  { name: 'RSU Surya Husadha', location: 'Denpasar, Bali', region: 'Bali' },
  { name: 'RSU Surya Husadha', location: 'Nusa Dua, Bali', region: 'Bali' },
  { name: 'RSU Surya Husadha', location: 'Ubung, Denpasar, Bali', region: 'Bali' },
  { name: 'RSU Puri Raharja', location: 'Denpasar, Bali', region: 'Bali' },
  { name: 'RSIA Dedari', location: 'Kupang, NTT', region: 'NTT' },
  { name: 'Klinik Padma Bahtera', location: 'Denpasar, Bali', region: 'Bali' },
  { name: 'RS Ari Canti', location: 'Ubud, Bali', region: 'Bali' },
  { name: 'RSIA Puri Bunda', location: 'Denpasar, Bali', region: 'Bali' },
  { name: 'RS Angkatan Darat Tk II', location: 'Denpasar, Bali', region: 'Bali' },
  { name: 'RS PTN Universitas Udayana', location: 'Jimbaran, Bali', region: 'Bali' },
  { name: 'RSUD Bali Mandara', location: 'Sanur, Denpasar, Bali', region: 'Bali' },
  { name: 'RS Prima Medika', location: 'Denpasar, Bali', region: 'Bali' },
  { name: 'RS Bhayangkara Denpasar', location: 'Denpasar, Bali', region: 'Bali' },
  { name: 'RSU Bintang', location: 'Klungkung, Bali', region: 'Bali' },
  { name: 'RS Tentara Tk IV', location: 'Singaraja, Bali', region: 'Bali' },
  { name: 'RS St. Carolus Borromeus', location: 'Kupang, NTT', region: 'NTT' },
  { name: 'RS Cahaya Bunda', location: 'Tabanan, Bali', region: 'Bali' },
  { name: 'RS Bhayangkara Bengkulu', location: 'Bengkulu', region: 'Luar Bali' },
  { name: 'Klinik Utama Jiwa Dewanta (DMH)', location: 'Kupang, NTT', region: 'NTT' },
  { name: 'RSU Bangli', location: 'Bangli, Bali', region: 'Bali' },
  { name: 'RST Tk III Dr. R. Soeharsono', location: 'Banjarmasin, Kalimantan', region: 'Luar Bali' },
  { name: 'RSU Wisma Prashanti', location: 'Tabanan, Bali', region: 'Bali' },
  { name: 'RS Bunda', location: 'Jembrana, Bali', region: 'Bali' },
];

export const REGION_SUMMARY = [
  {
    region: 'Bali',
    count: 25,
    note: 'Denpasar, Gianyar, Badung, Tabanan, Bangli, Klungkung, Singaraja & Jembrana',
    color: '#1b3560',
  },
  {
    region: 'Nusa Tenggara Timur',
    count: 3,
    note: 'RSIA Dedari, RS St. Carolus Borromeus & Klinik DMH Kupang',
    color: '#0284c7',
  },
  {
    region: 'Bengkulu & Kalimantan',
    count: 2,
    note: 'RS Bhayangkara Bengkulu & RST Tk III Banjarmasin',
    color: '#eab308',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'engineer',
    name: 'Gede Bayu',
    role: 'Ketua Tim Engineer',
    division: 'Tim Engineer',
    shortCode: 'ENG',
    initials: 'GB',
    color: '#1b3560',
    accentDark: '#0f203d',
    tagline: 'Membangun Fondasi Sistem Andalan',
    overview:
      'Merancang, mengembangkan, dan memelihara arsitektur aplikasi SIMRS, EMR, HR Portal, dan M-Klinik agar stabil, aman, serta siap mendukung operasional rumah sakit 24/7.',
    responsibilities: [
      'Arsitektur dan pengembangan modul web, mobile, serta desktop.',
      'Integrasi bridging ke layanan eksternal rumah sakit dan BPJS/JKN.',
      'Optimasi performa database, API, dan keamanan data pasien.',
    ],
    members: [
      'Sani Indari',
      'Gede Bayu',
      'Agung Duta',
      'Fahrul Rizal',
      'Dedi Eka',
      'Dana Suyoga',
      'Agung Mahadhipa',
      'Ketut Karmita',
      'Komang Tino',
      'Hendra Wijaya',
      'Yoga Ari',
      'Andre Sanjaya',
      'Raja Mahendra',
      'Rian Wijaya',
      'Nengah Sastrawan',
      'Arya Suprana',
      'Dodik Sukma',
      'Putu Kawiyana',
      'Teddy Dharma',
      'Panca Darma',
      'Kadek Widi',
      'Nyoman Ngakan',
      'Wayan Evayanti',
      'Reiki Prasetia',
      'Hendra Juniarta',
      'Bagus Dio',
      'Wahyu Putra',
      'Yogi Prasetyo',
    ],
    specialists: [
      {
        role: 'Backend & API Engineer',
        focus: 'Menangani logika layanan rumah sakit, transaksi medis, dan keandalan server.',
        skills: 'API · Message Broker · Redis · Keamanan Data',
      },
      {
        role: 'Frontend & Web Engineer',
        focus: 'Membangun antarmuka browser yang cepat, jelas, dan mudah digunakan tenaga medis.',
        skills: 'Web Apps · UI Responsif · Aksesibilitas',
      },
      {
        role: 'Mobile App Engineer',
        focus: 'Mengembangkan aplikasi mobile untuk HR Portal dan operasional M-Klinik.',
        skills: 'iOS · Android · Sinkronisasi Real-Time',
      },
      {
        role: 'Database & Bridging Specialist',
        focus: 'Menjaga struktur basis data serta koneksi integrasi antar sistem eksternal.',
        skills: 'SQL Server · Migrasi Data · Bridging Layanan',
      },
    ],
    standards: [
      'Pengembangan terstruktur berbasis kebutuhan nyata alur rumah sakit.',
      'Dokumentasi teknis rapi agar mudah dirawat dan dikembangkan jangka panjang.',
      'Pemantauan stabilitas dan pencadangan data secara berkala.',
    ],
    collaborationNote:
      'Bekerja erat bersama Implementor dan QA agar setiap fitur baru berjalan mulus di ruang pelayanan pasien.',
  },
  {
    id: 'implementor',
    name: 'Wayan Bul',
    role: 'Ketua Tim Implementor',
    division: 'Tim Implementor',
    shortCode: 'IMP',
    initials: 'WB',
    color: '#0284c7',
    accentDark: '#035989',
    tagline: 'Mendampingi Hingga Siap Beroperasi',
    overview:
      'Menjadi jembatan langsung antara teknologi dan pengguna rumah sakit melalui instalasi, migrasi data, pelatihan staf, serta pendampingan penuh di lapangan.',
    responsibilities: [
      'Survei alur kerja dan pemetaan kebutuhan operasional di tiap unit.',
      'Pelatihan dokter, perawat, farmasi, dan tim manajemen rumah sakit.',
      'Pendampingan go-live serta dukungan teknis harian pasca-implementasi.',
    ],
    members: [
      'Adi Putra',
      'Kadek Agus',
      'Angga Raditya',
      'Putu Windariani',
      'Wayan Bul',
      'Ngurah Frady',
      'Krisna Yoga',
      'Gede Rega',
      'Kadek Dwi',
      'Nengah Suadiatna',
      'Krisna Sudarnitha',
      'Kristiana Kusuma',
      'Kumala Sari',
    ],
    specialists: [
      {
        role: 'Lead Implementor SIMRS',
        focus: 'Mengawal keseluruhan jadwal penerapan modul dari instalasi hingga go-live.',
        skills: 'Manajemen Proyek · Alur RS · Konfigurasi',
      },
      {
        role: 'Trainer & Pendamping Pengguna',
        focus: 'Melatih tenaga medis dan admin agar terbiasa menjalankan sistem setiap hari.',
        skills: 'Sosialisasi · Modul Klinis · Panduan Praktis',
      },
      {
        role: 'Spesialis Migrasi & Setup Data',
        focus: 'Menyiapkan data master pasien, obat, tarif, dan jadwal dokter secara akurat.',
        skills: 'Validasi Data · Master Tarif · Impor Data',
      },
      {
        role: 'Technical Support Lapangan',
        focus: 'Menangani pertanyaan harian serta kendala teknis operasional secara responsif.',
        skills: 'Troubleshooting · Helpdesk · Eskalasi Cepat',
      },
    ],
    standards: [
      'Pendampingan langsung di lokasi hingga seluruh unit berjalan lancar.',
      'Penyesuaian SOP sistem mengikuti alur kerja masing-masing rumah sakit.',
      'Komunikasi cepat dan ramah dengan tim IT maupun manajemen klien.',
    ],
    collaborationNote:
      'Menyalurkan masukan langsung dari tenaga medis ke Tim Engineer agar solusi selalu tepat guna.',
  },
  {
    id: 'bd',
    name: 'Gaga Fridayla',
    role: 'Ketua Tim Business Development',
    division: 'Business Development',
    shortCode: 'BD',
    initials: 'GF',
    color: '#ca8a04',
    accentDark: '#855805',
    tagline: 'Memahami Kebutuhan, Merancang Kemitraan',
    overview:
      'Mendengarkan tantangan manajemen rumah sakit dan klinik sejak tahap konsultasi awal, lalu menghubungkannya dengan solusi perangkat lunak yang paling sesuai.',
    responsibilities: [
      'Konsultasi awal dan identifikasi prioritas digitalisasi klien.',
      'Presentasi kerangka solusi SIMRS, EMR, HR Portal, dan M-Klinik.',
      'Menjaga hubungan kemitraan jangka panjang dengan seluruh mitra.',
    ],
    members: [
      'Dian Aulia',
      'Doni Bintang',
      'Putu Sandhy',
      'Putu Resta',
      'Cintya Dewi',
      'Marsya Darani',
      'Megah Sukmayuda',
      'Gede Juliantara',
      'Gaga Fridayla',
    ],
    specialists: [
      {
        role: 'Konsultan Solusi Kesehatan',
        focus: 'Membantu manajemen memilih modul paling relevan dengan skala fasilitasnya.',
        skills: 'Analisis Kebutuhan · Strategi SIMRS · Demo',
      },
      {
        role: 'Account & Partnership Manager',
        focus: 'Membangun komunikasi berkelanjutan serta koordinasi kontrak kerja sama.',
        skills: 'Relasi Klien · Kontrak · Layanan Purnajual',
      },
      {
        role: 'Analis Ruang Lingkup Proyek',
        focus: 'Menyusun pemetaan fitur, estimasi jadwal, dan keselarasan target bisnis.',
        skills: 'Perencanaan · Dokumentasi · Presentasi',
      },
      {
        role: 'Spesialis Ekspansi & Edukasi Pasar',
        focus: 'Memperkenalkan inovasi digital Sanata System ke rumah sakit di seluruh Indonesia.',
        skills: 'Komunikasi · Kolaborasi Regional · Riset',
      },
    ],
    standards: [
      'Transparan sejak tahap diskusi, presentasi, hingga kontrak kerja.',
      'Menempatkan efisiensi layanan pasien sebagai ukuran keberhasilan utama.',
      'Respons cepat untuk setiap permintaan demo dan konsultasi baru.',
    ],
    collaborationNote:
      'Menjamin apa yang dijanjikan saat presentasi selaras dengan hasil akhir yang dibangun tim teknis.',
  },
  {
    id: 'qa',
    name: 'Riko Kurniawan',
    role: 'Ketua Tim Quality Assurance',
    division: 'QA & Security',
    shortCode: 'QA',
    initials: 'RK',
    color: '#1d5fa7',
    accentDark: '#123d6f',
    tagline: 'Menjaga Kualitas Sebelum Sampai ke Pasien',
    overview:
      'Memastikan setiap modul dan pembaruan telah melewati pengujian menyeluruh sehingga akurat, bebas kendala kritis, dan nyaman digunakan di lingkungan rumah sakit.',
    responsibilities: [
      'Penyusunan skenario uji sesuai alur nyata rawat jalan, inap, dan farmasi.',
      'Verifikasi bug, regresi fitur, serta pengujian penerimaan pengguna (UAT).',
      'Pengawasan kualitas performa dan konsistensi data sebelum rilis.',
    ],
    members: [
      'Aditya Permana',
      'Agus Devanda',
      'Dwiwi Meindrayani',
      'Dian Lestari',
      'Nila Adisty',
      'Riko Kurniawan',
    ],
    specialists: [
      {
        role: 'Functional & Manual QA Specialist',
        focus: 'Menguji setiap alur formulir, transaksi, dan laporan dari sudut pandang pengguna.',
        skills: 'Test Case · Validasi Alur · Laporan Bug',
      },
      {
        role: 'UAT & Verifikasi Klinis',
        focus: 'Memastikan alur EMR dan SIMRS mendukung standar pelayanan dan akreditasi RS.',
        skills: 'UAT · Standar Layanan · Akurasi Medis',
      },
      {
        role: 'Regression & Integration Tester',
        focus: 'Memeriksa kestabilan modul lama serta koneksi bridging setiap ada pembaruan.',
        skills: 'Uji Regresi · Bridging API · Stabilitas',
      },
      {
        role: 'Performance & Security Checker',
        focus: 'Mengecek kecepatan akses sistem dan perlindungan hak akses pengguna.',
        skills: 'Uji Beban · Hak Akses · Audit Dasar',
      },
    ],
    standards: [
      'Tidak ada fitur dirilis sebelum lulus uji fungsional dan verifikasi ulang.',
      'Pencatatan temuan rinci agar perbaikan oleh Engineer berlangsung cepat.',
      'Fokus pada akurasi data medis, farmasi, dan keuangan tanpa kompromi.',
    ],
    collaborationNote:
      'Menjadi penjaga mutu terakhir bersama Tim Engineer dan Implementor di setiap siklus rilis.',
  },
];

/** Divisi pendukung resmi dari halaman "Semua Tim Ahli" */
export const SUPPORT_DIVISIONS: SupportDivision[] = [
  {
    id: 'akunting',
    name: 'Akunting',
    color: '#1b3560',
    members: ['Ayu Nanda', 'Nanda Rahayu', 'Ayu Lira'],
  },
  {
    id: 'auditor',
    name: 'Auditor Internal',
    color: '#ca8a04',
    members: ['Dewa Toraja'],
  },
  {
    id: 'sdm',
    name: 'SDM',
    color: '#0284c7',
    members: ['Insari Widhiastuti'],
  },
];

export const TOTAL_TEAM_ROSTER =
  TEAM_MEMBERS.reduce((sum, team) => sum + team.members.length, 0) +
  SUPPORT_DIVISIONS.reduce((sum, div) => sum + div.members.length, 0);

/** Peta path foto resmi per anggota tim (tambahkan path lokal saat foto individu tersedia) */
export const MEMBER_PHOTOS: Record<string, string> = {};

export const FAQS: FaqItem[] = [
  {
    question: 'Apa itu SIMRS?',
    answer:
      'SIMRS adalah singkatan dari Sistem Informasi Manajemen Rumah Sakit. Aplikasi ini digunakan untuk mengelola data pasien, dokter, obat, ruangan, rawat inap, rawat jalan, laboratorium, radiologi, keuangan, kepegawaian, dan operasional rumah sakit lainnya.',
  },
  {
    question: 'Apa itu EMR?',
    answer:
      'EMR (Electronic Medical Record) adalah rekam medis elektronik yang mencatat riwayat kesehatan, pemeriksaan, diagnosis, dan tindakan medis pasien secara digital agar pelayanan lebih cepat, akurat, dan terintegrasi.',
  },
  {
    question: 'Apa itu HR Portal?',
    answer:
      'HR Portal adalah sistem informasi sumber daya manusia terpadu untuk membantu manajemen rumah sakit mengatur data pegawai, jadwal dinas, absensi, cuti, dan administrasi kepegawaian secara praktis.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'message-broker',
    category: 'Install',
    title: 'Setup Message Broker Guideline',
    date: '20 Oktober 2025',
    excerpt:
      'Panduan langkah-demi-langkah menginstal dan mengkonfigurasi message broker untuk komunikasi layanan yang andal.',
    fullSummary: [
      'Menyiapkan prasyarat server dan layanan pendukung sebelum proses instalasi dimulai.',
      'Konfigurasi antrean pesan, hak akses pengguna, serta parameter keamanan dasar untuk lingkungan produksi.',
      'Uji coba pengiriman dan penerimaan pesan guna memastikan integrasi antar modul rumah sakit berjalan stabil.',
    ],
  },
  {
    id: 'redis-wsl2',
    category: 'Install',
    title: 'Panduan Instalasi dan Konfigurasi Redis di Windows (via WSL2)',
    date: '20 Oktober 2025',
    excerpt:
      'Panduan lengkap dan terstruktur untuk menginstal serta menjalankan Redis di lingkungan Windows melalui WSL2.',
    fullSummary: [
      'Mengaktifkan WSL2 dan memasang distribusi Linux ringan sebagai fondasi menjalankan Redis.',
      'Instalasi Redis server, penyesuaian konfigurasi memori, dan pengaturan autentikasi akses lokal.',
      'Verifikasi koneksi menggunakan redis-cli agar siap digunakan sebagai cache performa tinggi.',
    ],
  },
  {
    id: 'sql-server-2008',
    category: 'Tutorial',
    title: 'Install Microsoft SQL Server 2008 R2',
    date: '20 Oktober 2025',
    excerpt:
      'Langkah instalasi Microsoft SQL Server 2008 R2 lengkap dengan tahapan verifikasi layanan database.',
    fullSummary: [
      'Pengecekan kompatibilitas sistem operasi dan komponen .NET Framework yang diperlukan.',
      'Proses wizard instalasi, pemilihan instance database, serta pengaturan mode autentikasi campuran.',
      'Pengujian koneksi database melalui Management Studio untuk memastikan layanan siap beroperasi.',
    ],
  },
];
