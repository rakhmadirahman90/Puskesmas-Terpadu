import { Staff, ProgramPuskesmas, QueueTicket, MedicalRecord, Medicine, HealthArticle, SatuSehatLog } from './types';

export const PUSKESMAS_PROFILE = {
  name: 'Puskesmas Tebet Terpadu',
  code: 'P3174020101',
  address: 'Jl. Prof. DR. Soepomo No. 54, Tebet Barat, Kec. Tebet, Kota Jakarta Selatan, DKI Jakarta 12810',
  phone: '(021) 8312065',
  email: 'puskesmas.tebet@jakarta.go.id',
  whatsapp: '0812-3456-7890',
  operatingHours: {
    weekday: 'Senin - Jumat: 07:30 - 16:00 WIB',
    saturday: 'Sabtu: 07:30 - 12:00 WIB (Layanan Terbatas)',
    sunday: 'Minggu & Hari Libur: Tutup (Hanya UGD 24 Jam)',
    ugd: 'UGD & Rawat Inap Bersalin: 24 Jam Mandiri'
  },
  vision: 'Menjadi Puskesmas terpercaya menuju Tebet sehat mandiri dan berkeadilan melalui digitalisasi pelayanan yang humanis.',
  mission: [
    'Menyelenggarakan pelayanan kesehatan tingkat pertama yang bermutu, merata, terjangkau, dan terintegrasi.',
    'Mendorong peran serta aktif masyarakat dalam mewujudkan perilaku hidup bersih, sehat, dan tangguh wabah.',
    'Meningkatkan tata kelola manajemen Puskesmas yang akuntabel melalui implementasi rekam medis elektronik terintegrasi.',
    'Mengakselerasi koordinasi data jaminan kesehatan nasional terintegrasi SatuSehat Kementerian Kesehatan.'
  ]
};

export const INITIAL_STAFF: Staff[] = [
  { 
    id: 'ST-01', 
    name: 'dr. Pratiwi Handayani, M.Kes', 
    role: 'Kepala Puskesmas', 
    specialization: 'Manajemen Kesehatan', 
    status: 'Aktif',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?w=400&fit=crop&q=80',
    nip: '197510152003122001',
    strNumber: '31.2.1.100.2.18.094832',
    education: 'S2 Magister Kesehatan - Universitas Indonesia (UI)',
    schedule: 'Senin - Jumat: 08:00 - 15:30 WIB',
    email: 'pratiwi.handayani@jakarta.go.id',
    phone: '0811-124-556',
    skills: ['Manajemen Puskesmas', 'Sistem Informasi Kesehatan', 'Kepemimpinan Klinis', 'Akreditasi Faskes'],
    bio: 'Berpengalaman selama 15 tahun dalam tata kelola fasilitas kesehatan masyarakat. Berfokus pada transformasi digital pelayanan jaminan kesehatan daerah DKI Jakarta.'
  },
  { 
    id: 'ST-02', 
    name: 'dr. Rian Satria, Sp.KK', 
    role: 'Dokter Umum Senior', 
    specialization: 'Poli Umum / Penyakit Kulit', 
    status: 'Aktif',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&fit=crop&q=80',
    nip: '198104192008011004',
    strNumber: '31.1.1.201.3.11.054321',
    education: 'Spesialis Dermatologi & Venereologi - Universitas Padjadjaran (UNPAD)',
    schedule: 'Senin, Rabu, Jumat: 08:00 - 14:00 WIB',
    email: 'rian.satria@jakarta.go.id',
    phone: '0812-8874-3291',
    skills: ['Imunologi Kulit', 'Dermatologi Anak', 'Bedah Minor', 'Konsultasi Interaktif'],
    bio: 'Menangani keluhan kulit umum dan infeksi tropis sejak 2010. Aktif dalam penyuluhan kesehatan kulit komunitas di wilayah kelurahan Tebet.'
  },
  { 
    id: 'ST-03', 
    name: 'dr. Amalia Lestari', 
    role: 'Dokter Umum', 
    specialization: 'Poli Umum', 
    status: 'Aktif',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&fit=crop&q=80',
    nip: '198908222016102002',
    strNumber: '32.2.1.100.4.15.112938',
    education: 'Profesi Dokter - Universitas Gadjah Mada (UGM)',
    schedule: 'Setiap Hari Kerja: 08:00 - 16:00 WIB',
    email: 'amalia.lestari@jakarta.go.id',
    phone: '0813-9122-8321',
    skills: ['Pelayanan Primer', 'Penanganan Hipertensi', 'Kegawatdaruratan Umum', 'Interoperabilitas RME'],
    bio: 'Senantiasa melayani pasien dengan pendekatan empati dan ramah. Berdedikasi mengoptimalkan pencatatan rekam medis elektronik (RME) yang terintegrasi nasional.'
  },
  { 
    id: 'ST-04', 
    name: 'drg. Budi Santoso', 
    role: 'Dokter Gigi', 
    specialization: 'Poli Gigi', 
    status: 'Aktif',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&fit=crop&q=80',
    nip: '198305302010041002',
    strNumber: '31.1.2.100.2.10.129304',
    education: 'S1 & Kedokteran Gigi - Universitas Airlangga (UNAIR)',
    schedule: 'Senin - Kamis: 08:00 - 13:30 WIB',
    email: 'budi.santoso@jakarta.go.id',
    phone: '0815-5627-9912',
    skills: ['Konservasi Gigi', 'Pencabutan Gigi', 'Scaling Ultrasonik', 'Pencegahan Gigi Berlubang anak'],
    bio: 'Komunikatif dan telaten menciptakan pengalaman berobat gigi yang tenang serta minim rasa cemas untuk seluruh kalangan umum maupun pasien anak-anak.'
  },
  { 
    id: 'ST-05', 
    name: 'dr. Farida Rahmawati', 
    role: 'Dokter Spesialis Anak', 
    specialization: 'Poli KIA (Kesehatan Ibu & Anak)', 
    status: 'Aktif',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&fit=crop&q=80',
    nip: '197811122005012003',
    strNumber: '31.2.1.300.3.05.003928',
    education: 'Spesialis Anak (Sp.A) - Universitas Indonesia (UI)',
    schedule: 'Selasa & Kamis: 09:00 - 15:00 WIB',
    email: 'farida.rahmawati@jakarta.go.id',
    phone: '0811-9923-0192',
    skills: ['Tumbuh Kembang Anak', 'Imunisasi Dasar Lengkap', 'Konseling Laktasi', 'Stunting Screening'],
    bio: 'Hadir mendampingi tumbuh kembang buah hati secara ceria berlandaskan sains kesehatan mutakhir. Penggagas gerakan mitigasi stunting di Puskesmas Tebet.'
  },
  { 
    id: 'ST-06', 
    name: 'Ns. Kartika Sari, S.Kep', 
    role: 'Perawat Penyelia', 
    specialization: 'Asisten Poli Umum', 
    status: 'Aktif',
    image: 'https://images.unsplash.com/photo-1582750433449-64c312817224?w=400&fit=crop&q=80',
    nip: '199201122018022002',
    strNumber: '32.1.3.100.4.18.003841',
    education: 'Ners Keperawatan - Riau University / PPNI DKI',
    schedule: 'Setiap Hari Kerja: 07:30 - 16:00 WIB',
    email: 'kartika.sari@jakarta.go.id',
    phone: '0856-1123-0091',
    skills: ['Triage Lapangan', 'Pemberian Terapi Infus', 'Perawatan Luka Kronis', 'Skrining Lansia'],
    bio: 'Mengkoordinasikan kelancaran layanan antrean pasien sehari-hari di Poli Umum serta mendampingi dokter dalam proses tindakan bedah minor jika diperlukan.'
  },
  { 
    id: 'ST-07', 
    name: 'Apt. Bayu Pamungkas, S.Farm', 
    role: 'Apoteker Utama', 
    specialization: 'Manajemen Obat & Farmasi', 
    status: 'Piket',
    image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&fit=crop&q=80',
    nip: '198712052014021001',
    strNumber: '31.1.4.100.2.14.004829',
    education: 'Apoteker - Institut Teknologi Bandung (ITB)',
    schedule: 'Senin - Sabtu (Shift Bergilir & Piket): 08:30 - 17:00 WIB',
    email: 'bayu.pamungkas@jakarta.go.id',
    phone: '0812-4456-1182',
    skills: ['Rantai Pasok Obat', 'Konseling Interaksi Obat', 'Uji Mutu Farmasi', 'Sistem E-Resep'],
    bio: 'Penanggung jawab ruang penyimpanan logistik obat faskes. Rutin memperbarui persediaan antibiotik dan vitamin yang terafiliasi dengan program dinas nasional.'
  },
  { 
    id: 'ST-08', 
    name: 'Siti Rahmah, J.K', 
    role: 'Penyuluh Kesehatan', 
    specialization: 'Promosi Kesehatan (Promkes)', 
    status: 'Aktif',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&fit=crop&q=80',
    nip: '199403162020122003',
    strNumber: '32.2.5.100.3.20.002831',
    education: 'S1 Kesehatan Masyarakat - Universitas Respati Indonesia',
    schedule: 'Senin - Jumat: 08:00 - 15:30 WIB',
    email: 'siti.rahmah@jakarta.go.id',
    phone: '0813-1120-4389',
    skills: ['Penyuluhan Gizi', 'Komunikasi Interpersonal', 'Kampanye STBM', 'Publikasi Media Promkes'],
    bio: 'Aktif memimpin gerakan Posyandu Prima digital di lapangan. Senantiasa mengedukasi masyarakat secara persuasif untuk beralih ke pola hidup bersih bebas kuman.'
  },
  { 
    id: 'ST-09', 
    name: 'dr. Henry Wijaya', 
    role: 'Dokter Umum Shift', 
    specialization: 'UGD 24 Jam', 
    status: 'Piket',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&fit=crop&q=80',
    nip: '199106032019011003',
    strNumber: '31.1.1.100.4.19.004832',
    education: 'Kedokteran Umum - Universitas Diponegoro (UNDIP)',
    schedule: 'Shift Malam & UGD (Sesuai Roster Puskesmas)',
    email: 'henry.wijaya@jakarta.go.id',
    phone: '0812-9981-0021',
    skills: ['Bantuan Hidup Lanjut (ACLS)', 'Penjahitan Luka Parah', 'Penanganan Trauma', 'Rujukan Emergency'],
    bio: 'Menyukai aksi cepat penanggulangan gawat darurat di unit triage UGD. Berkomitmen menyelamatkan jiwa penderita serangan akut secara presisi.'
  },
  { 
    id: 'ST-10', 
    name: 'Widya Utami, A.Md.Keb', 
    role: 'Bidan Koordinator', 
    specialization: 'Poli KIA / Kebidanan', 
    status: 'Aktif',
    image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=400&fit=crop&q=80',
    nip: '198506122009032001',
    strNumber: '31.2.2.200.2.09.004928',
    education: 'D3 Kebidanan - Poltekkes Kemenkes Jakarta III',
    schedule: 'Senin - Jumat: 08:00 - 15:30 WIB',
    email: 'widya.utami@jakarta.go.id',
    phone: '0857-4228-1120',
    skills: ['Persalinan Normal', 'Antenatal Care (ANC)', 'Pemasangan KB Spiral/Implan', 'Deteksi Resiko Tinggi Ibu Hamil'],
    bio: 'Bidan berhati mulia penggerak keselamatan bersalin ibu di kelurahan Tebet. Telah sukses mengawal ratusan kelahiran bayi baru lahir dengan aman dan sehat.'
  }
];

export const PROGRAMS: ProgramPuskesmas[] = [
  {
    id: 'PRG-01',
    title: 'Posyandu Prima Digital',
    description: 'Transformasi Posyandu konvensional menggunakan timbangan digital terkalibrasi dan pencatatan tumbuh kembang anak secara real-time ke database daerah.',
    category: 'KIA & Gizi',
    icon: 'Baby'
  },
  {
    id: 'PRG-02',
    title: 'PROLANIS (Program Pengelolaan Penyakit Kronis)',
    description: 'Pemantauan berkala pasien Diabetes Melitus dan Hipertensi melalui senam mingguan, edukasi medis terarah, serta penyediaan resep obat rutin 30 hari.',
    category: 'Layanan Lansia & Kronis',
    icon: 'HeartPulse'
  },
  {
    id: 'PRG-03',
    title: 'Tebet Bebas TBC (TBT)',
    description: 'Skrining proaktif penularan TBC menggunakan x-ray portable gratis, tes cepat molekuler (TCM), dan pendampingan minum obat hingga sembuh total.',
    category: 'Pengendalian Penyakit Menular',
    icon: 'ShieldAlert'
  },
  {
    id: 'PRG-04',
    title: 'Sanitasi Total Berbasis Masyarakat (STBM)',
    description: 'Fasilitasi penyuluhan kelayakan saluran pembuangan limbah rumah tangga dan pemicuan perubahan perilaku stop buang air besar sembarangan.',
    category: 'Kesehatan Lingkungan',
    icon: 'Droplet'
  },
  {
    id: 'PRG-05',
    title: 'Kesehatan Jiwa Komunitas (KESWAKOM)',
    description: 'Konseling psikososial rahasia bagi remaja dan lansia serta deteksi dini depresi terintegrasi di ruang konsultasi nyaman.',
    category: 'Kesehatan Jiwa',
    icon: 'BrainCircuit'
  }
];

export const INITIAL_QUEUES: QueueTicket[] = [
  { id: 'Q-01', ticketNumber: 'A-012', patientName: 'Siti Nurbaya', nik: '3174025112850003', clinic: 'Poli Umum', timestamp: '08:15', status: 'Selesai', estimatedTime: '08:30' },
  { id: 'Q-02', ticketNumber: 'A-013', patientName: 'Ahmad Faisal', nik: '3174021204920001', clinic: 'Poli Umum', timestamp: '08:22', status: 'Selesai', estimatedTime: '08:45' },
  { id: 'Q-03', ticketNumber: 'A-014', patientName: 'Hendra Wijaya', nik: '3174020309780004', clinic: 'Poli Umum', timestamp: '08:55', status: 'Dipanggil', estimatedTime: '09:10' },
  { id: 'Q-04', ticketNumber: 'B-004', patientName: 'Rina Herawati', nik: '3174026605960002', clinic: 'Poli Gigi', timestamp: '09:05', status: 'Menunggu', estimatedTime: '09:25' },
  { id: 'Q-05', ticketNumber: 'C-003', patientName: 'Lina Marlina (Bayi El)', nik: '3174024803200005', clinic: 'Poli KIA', timestamp: '09:12', status: 'Menunggu', estimatedTime: '09:40' },
  { id: 'Q-06', ticketNumber: 'D-005', patientName: 'Slamet Harjo', nik: '3174021510490002', clinic: 'Poli Lansia', timestamp: '09:18', status: 'Menunggu', estimatedTime: '09:30' }
];

export const INITIAL_MEDICAL_RECORDS: MedicalRecord[] = [
  {
    id: 'RM-51203',
    patientName: 'Aris Munandar',
    nik: '3174011409820009',
    dob: '1982-09-14',
    gender: 'Laki-laki',
    visitDate: '2026-06-15',
    clinic: 'Poli Umum',
    diagnosis: 'Essential Hypertension (I10) & Hypercholesterolemia',
    doctorName: 'dr. Amalia Lestari',
    systole: 145,
    diastole: 95,
    temperature: 36.6,
    weight: 78,
    notes: 'Pasien mengeluhkan pusing di bagian tengkuk sejak 3 hari yang lalu. Jarang berolahraga dan konsumsi makanan bersantan tinggi.',
    prescriptions: [
      { medicineId: 'OB-001', medicineName: 'Amlodipine 5mg', dosage: '1x1 tablet pagi hari sesudah makan', quantity: 30 },
      { medicineId: 'OB-002', medicineName: 'Simvastatin 20mg', dosage: '1x1 tablet malam hari sebelum tidur', quantity: 30 }
    ],
    satuSehatId: 'ID-SATUSEHAT-ENC-881239-2026',
    satuSehatSyncedAt: '2026-06-15 10:45'
  },
  {
    id: 'RM-51204',
    patientName: 'Diana Putri',
    nik: '3174015607990001',
    dob: '1999-07-16',
    gender: 'Perempuan',
    visitDate: '2026-06-16',
    clinic: 'Poli Umum',
    diagnosis: 'Acute Pharyngitis (J02.9) / Radang Tenggorokan',
    doctorName: 'dr. Rian Satria, Sp.KK',
    systole: 110,
    diastole: 75,
    temperature: 38.2,
    weight: 55,
    notes: 'Sakit menelan sejak kemarin. Demam naik turun. Amandel tampak hiperemis T1-T1.',
    prescriptions: [
      { medicineId: 'OB-003', medicineName: 'Paracetamol 500mg', dosage: '3x1 tablet jika demam / nyeri', quantity: 10 },
      { medicineId: 'OB-004', medicineName: 'Amoxicillin 500mg', dosage: '3x1 tablet habiskan (Antibiotik)', quantity: 15 }
    ],
    satuSehatId: 'ID-SATUSEHAT-ENC-881240-2026',
    satuSehatSyncedAt: '2026-06-16 09:12'
  },
  {
    id: 'RM-51205',
    patientName: 'Karsito',
    nik: '3174020812540003',
    dob: '1954-12-08',
    gender: 'Laki-laki',
    visitDate: '2026-06-16',
    clinic: 'Poli Lansia',
    diagnosis: 'Osteoarthritis Genu Bilateral (M17.0)',
    doctorName: 'dr. Amalia Lestari',
    systole: 130,
    diastole: 80,
    temperature: 36.3,
    weight: 64,
    notes: 'Nyeri kedua lutut terutama saat bangun tidur dan setelah sholat. Hambatan mobilitas ringan.',
    prescriptions: [
      { medicineId: 'OB-005', medicineName: 'Meloxicam 15mg', dosage: '1x1 tablet sesudah makan pagi', quantity: 10 },
      { medicineId: 'OB-007', medicineName: 'Vitamin B Complex', dosage: '1x1 tablet sesudah makan', quantity: 10 }
    ],
    satuSehatId: undefined,
    satuSehatSyncedAt: undefined
  }
];

export const INITIAL_MEDICINES: Medicine[] = [
  { id: 'OB-001', name: 'Amlodipine 5mg', code: 'AML-05', category: 'Keras', stock: 2450, minStock: 500, unit: 'Tablet', expiryDate: '2028-04-12', price: 1500, supplier: 'Kimia Farma' },
  { id: 'OB-002', name: 'Simvastatin 20mg', code: 'SIM-20', category: 'Keras', stock: 1800, minStock: 400, unit: 'Tablet', expiryDate: '2027-11-30', price: 2100, supplier: 'Kimia Farma' },
  { id: 'OB-003', name: 'Paracetamol 500mg', code: 'PCT-50', category: 'Bebas', stock: 4920, minStock: 1000, unit: 'Tablet', expiryDate: '2029-01-15', price: 800, supplier: 'Indofarma' },
  { id: 'OB-004', name: 'Amoxicillin 500mg', code: 'AMX-50', category: 'Keras', stock: 250, minStock: 400, unit: 'Tablet', expiryDate: '2027-08-20', price: 1800, supplier: 'Phapros' }, // Pemicu Low Stock!
  { id: 'OB-005', name: 'Meloxicam 15mg', code: 'MLX-15', category: 'Keras', stock: 950, minStock: 300, unit: 'Tablet', expiryDate: '2026-09-01', price: 2900, supplier: 'Bio Farma' }, // Pemicu Dekat Expire!
  { id: 'OB-006', name: 'Antasida Doen', code: 'ANT-DN', category: 'Bebas', stock: 3500, minStock: 500, unit: 'Tablet', expiryDate: '2028-10-05', price: 600, supplier: 'Indofarma' },
  { id: 'OB-007', name: 'Vitamin B Complex', code: 'VIT-BC', category: 'Nutrisi/Vitamin', stock: 6100, minStock: 1000, unit: 'Tablet', expiryDate: '2028-12-14', price: 500, supplier: 'Phapros' },
  { id: 'OB-008', name: 'OBH Syrup 100ml', code: 'OBH-SY', category: 'Bebas Terbatas', stock: 80, minStock: 150, unit: 'Botol', expiryDate: '2027-03-22', price: 12500, supplier: 'Kalbe Farma' } // Pemicu Low Stock!
];

export const ARTICLES: HealthArticle[] = [
  {
    id: 'ART-01',
    title: 'Waspada Siklus Musiman Demam Berdarah Dengue (DBD) di Wilayah Tebet',
    category: 'Wabah',
    excerpt: 'Memasuki musim pancaroba, Puskesmas Tebet mengimbau seluruh warga memperketat kegiatan Pemberantasan Sarang Nyamuk (PSN) 3M Plus secara terjadwal di lingkungan rumah.',
    content: 'Kasus demam berdarah cenderung meningkat di musim peralihan cuaca. Tim Juru Pemantau Jentik (Jumantik) Puskesmas Tebet mencatat peningkatan kelembaban lingkungan mempercepat perkembangbiakan nyamuk Aedes aegypti. Lakukan gerakan 3M Plus: Menguras wadah air, Menutup rapat penampungan air, Mendaur ulang barang bekas, ditambah menggunakan repellent atau menanam tanaman pengusir nyamuk seperti lavender dan zodia.',
    publishedAt: '2026-06-14',
    author: 'Siti Rahmah, J.K (Promkes)',
    readTime: '3 menit'
  },
  {
    id: 'ART-02',
    title: 'Pentingnya Imunisasi PCV Guna Lindungi Balita dari Pneumonia',
    category: 'Imunisasi',
    excerpt: 'Imunisasi Pneumococcal Conjugate Vaccine (PCV) kini masuk program nasional gratis. Ketahui jadwal pemberiannya di Puskesmas kami untuk bayi usia 2, 3, dan 12 bulan.',
    content: 'Pneumonia atau infeksi paru-paru akut merupakan salah satu penyebab utama kematian balita di Indonesia. Dengan imunisasi PCV rutin, kekebalan tubuh balita akan terbentuk untuk meredam serangan bakteri Streptococcus pneumoniae. Puskesmas Tebet menyediakan layanan vaksinasi PCV gratis setiap hari Selasa dan Kamis di Poli KIA.',
    publishedAt: '2026-06-10',
    author: 'dr. Farida Rahmawati',
    readTime: '4 menit'
  },
  {
    id: 'ART-03',
    title: 'Panduan Asupan Nutrisi Seimbang bagi Penderita Hiperkolesterol',
    category: 'Tips Kesehatan',
    excerpt: 'Menjaga kadar kolesterol tetap stabil bukan sekadar membatasi lemak jenuh, melainkan mendesain komposisi serat tinggi dari sayur dan buah lokal.',
    content: 'Makanan tinggi serat larut seperti oatmeal, apel, pir, dan kacang-kacangan membantu menurunkan penyerapan LDL (kolesterol jahat) ke dalam aliran darah fisik. Ganti minyak goreng kelapa sawit dengan alternatif nabati atau kurangi masakan bertipe gorengan mendalam (deep fried). Usahakan porsi buah dan sayur memenuhi setengah piring sehat Anda sehari-hari.',
    publishedAt: '2026-06-05',
    author: 'dr. Rian Satria, Sp.KK',
    readTime: '5 menit'
  }
];

export const INITIAL_SATUSEHAT_LOGS: SatuSehatLog[] = [
  {
    id: 'LOG-001',
    timestamp: '2026-06-16 09:12:45',
    resourceType: 'Encounter',
    action: 'CREATE',
    resourceId: 'RM-51204',
    status: 'SUCCESS',
    message: 'Encounter resource successfully integrated with SatuSehat ID: ID-SATUSEHAT-ENC-881240-2026',
    payload: JSON.stringify({
      resourceType: "Encounter",
      status: "finished",
      class: {
        system: "http://terminology.hl7.org/CodeSystem/v3-ActCode",
        code: "AMB",
        display: "ambulatory"
      },
      subject: {
        reference: "Patient/100000003001",
        display: "Diana Putri"
      },
      participant: [
        {
          type: [
            {
              coding: [
                {
                  system: "http://terminology.hl7.org/CodeSystem/v3-ParticipationType",
                  code: "PPRF",
                  display: "primary performer"
                }
              ]
            }
          ],
          individual: {
            reference: "Practitioner/N10004523",
            display: "dr. Rian Satria, Sp.KK"
          }
        }
      ],
      period: {
        start: "2026-06-16T09:00:00+07:00",
        end: "2026-06-16T09:12:00+07:00"
      },
      reasonCode: [
        {
          coding: [
            {
              system: "http://hl7.org/fhir/sid/icd-10",
              code: "J02.9",
              display: "Acute pharyngitis, unspecified"
            }
          ]
        }
      ]
    }, null, 2)
  },
  {
    id: 'LOG-002',
    timestamp: '2026-06-15 10:45:12',
    resourceType: 'Patient',
    action: 'SYNC',
    resourceId: 'RM-51203',
    status: 'SUCCESS',
    message: 'NIK confirmed. Patient identity matched with SatuSehat master patient index.',
    payload: JSON.stringify({
      resourceType: "Patient",
      identifier: [
        {
          use: "official",
          system: "https://fhir.kemkes.go.id/id/nik",
          value: "3174011409820009"
        }
      ],
      active: true,
      name: [
        {
          use: "official",
          text: "Aris Munandar"
        }
      ],
      gender: "male",
      birthDate: "1982-09-14"
    }, null, 2)
  }
];

// Generates a mock HL7 FHIR payload for dynamic sync
export function generateFHIRPayload(record: MedicalRecord, resourceType: 'Patient' | 'Encounter' | 'Observation' | 'MedicationRequest'): string {
  if (resourceType === 'Patient') {
    return JSON.stringify({
      resourceType: "Patient",
      identifier: [
        {
          use: "official",
          system: "https://fhir.kemkes.go.id/id/nik",
          value: record.nik
        }
      ],
      active: true,
      name: [{ use: "official", text: record.patientName }],
      gender: record.gender === 'Laki-laki' ? 'male' : 'female',
      birthDate: record.dob
    }, null, 2);
  }

  if (resourceType === 'Encounter') {
    return JSON.stringify({
      resourceType: "Encounter",
      status: "finished",
      class: {
        system: "http://terminology.hl7.org/CodeSystem/v3-ActCode",
        code: "AMB",
        display: "ambulatory"
      },
      subject: {
        reference: `Patient/NIK-${record.nik}`,
        display: record.patientName
      },
      participant: [
        {
          individual: {
            display: record.doctorName
          }
        }
      ],
      period: {
        start: `${record.visitDate}T09:00:00+07:00`,
        end: `${record.visitDate}T09:15:00+07:00`
      },
      reasonCode: [
        {
          coding: [
            {
              system: "http://hl7.org/fhir/sid/icd-10",
              display: record.diagnosis
            }
          ]
        }
      ]
    }, null, 2);
  }

  if (resourceType === 'Observation') {
    return JSON.stringify({
      resourceType: "Observation",
      status: "final",
      category: [
        {
          coding: [
            {
              system: "http://terminology.hl7.org/CodeSystem/observation-category",
              code: "vital-signs",
              display: "Vital Signs"
            }
          ]
        }
      ],
      subject: {
        reference: `Patient/NIK-${record.nik}`,
        display: record.patientName
      },
      effectiveDateTime: `${record.visitDate}T09:05:00+07:00`,
      component: [
        {
          code: {
            coding: [{ system: "http://loinc.org", code: "8480-6", display: "Systolic blood pressure" }]
          },
          valueQuantity: { value: record.systole, unit: "mmHg" }
        },
        {
          code: {
            coding: [{ system: "http://loinc.org", code: "8462-4", display: "Diastolic blood pressure" }]
          },
          valueQuantity: { value: record.diastole, unit: "mmHg" }
        },
        {
          code: {
            coding: [{ system: "http://loinc.org", code: "8310-5", display: "Body temperature" }]
          },
          valueQuantity: { value: record.temperature, unit: "C" }
        }
      ]
    }, null, 2);
  }

  // MedicationRequest
  return JSON.stringify({
    resourceType: "MedicationRequest",
    status: "active",
    intent: "order",
    subject: {
      display: record.patientName
    },
    dosageInstruction: record.prescriptions.map(p => ({
      text: p.dosage,
      doseAndRate: [{ doseQuantity: { value: p.quantity, unit: "tablet" } }]
    }))
  }, null, 2);
}
