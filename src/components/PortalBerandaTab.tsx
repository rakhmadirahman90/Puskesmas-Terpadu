import React, { useState } from 'react';
import { QueueTicket, MedicalRecord, Medicine, SatuSehatLog } from '../types';
import { PUSKESMAS_PROFILE, INITIAL_STAFF } from '../data';
import { 
  Activity, 
  Users, 
  Clock, 
  Pill, 
  FileText, 
  Cpu, 
  Volume2, 
  TrendingUp, 
  Layers, 
  Bell, 
  ShieldCheck, 
  Sparkles, 
  RefreshCw, 
  ArrowRight,
  Heart,
  Landmark,
  BadgeAlert,
  MapPin,
  MessageSquare,
  Send,
  CheckCircle,
  HelpCircle,
  ShieldAlert,
  Star,
  ThumbsUp
} from 'lucide-react';

interface PortalBerandaTabProps {
  queues: QueueTicket[];
  setQueues: React.Dispatch<React.SetStateAction<QueueTicket[]>>;
  medicalRecords: MedicalRecord[];
  setMedicalRecords: React.Dispatch<React.SetStateAction<MedicalRecord[]>>;
  medicines: Medicine[];
  satuSehatLogs: SatuSehatLog[];
  setSatuSehatLogs: React.Dispatch<React.SetStateAction<SatuSehatLog[]>>;
  setActiveTab: (tab: 'beranda' | 'profil' | 'antrean' | 'rme' | 'obat' | 'edukasi' | 'satusehat' | 'kegiatan') => void;
  onShowToast?: (message: string, type: 'success' | 'error' | 'info', title?: string) => void;
}

export default function PortalBerandaTab({
  queues,
  setQueues,
  medicalRecords,
  setMedicalRecords,
  medicines,
  satuSehatLogs,
  setSatuSehatLogs,
  setActiveTab,
  onShowToast
}: PortalBerandaTabProps) {
  
  const [tickerMessage, setTickerMessage] = useState<string>(
    "INFO KEMENKES: Seluruh faskes tingkat pertama DKI Jakarta diimbau memperbarui modul interoperabilitas ke batas standar FHIR R4."
  );
  const [simulationLoading, setSimulationLoading] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Portal Information Desk & Civic interaction states
  const [activeFlowTab, setActiveFlowTab] = useState<'bpjs-baru' | 'bpjs-lama' | 'umum' | 'rujukan'>('bpjs-baru');
  const [epidemioAgeFilter, setEpidemioAgeFilter] = useState<'anak' | 'dewasa' | 'lansia'>('dewasa');
  
  // Custom complaints feed
  const [complaints, setComplaints] = useState([
    {
      id: "LAP-823",
      author: "Ibu Ratna Kumala",
      category: "Sarana Prasarana",
      text: "Air kran di wastafel toilet lantai 2 Poliklinik KIA macet, mohon segera ditinjau agar anak-anak balita pasca imunisasi bisa mencuci tangan bersih.",
      status: "Selesai",
      date: "15 Juni 2026",
      officerNote: "Tim Sarpras dwi-mingguan telah mengganti katup kran sensor otomatis per tanggal 16 Juni pukul 08:30 WIB. Air mengalir lancar dengan tekanan standar."
    },
    {
      id: "LAP-845",
      author: "Bapak Sutarman",
      category: "Pelayanan",
      text: "Brosur instruksi alur rujukan Fasilitas Kesehatan Tingkat Lanjut (FKTL) di loket pendaftaran sering kosong. Bagi kami lansia sangat butuh pedoman pegangan fisik.",
      status: "Sedang Proses",
      date: "16 Juni 2026",
      officerNote: "Sedang dicetak ulang sebanyak 300 eksemplar di percetakan dinkes. Sementara waktu, panduan interaktif lengkap telah kami tampilkan di portal web ini!"
    },
    {
      id: "LAP-851",
      author: "Anonim / Warga Tebet",
      category: "Farmasi & Obat",
      text: "Antrean penyerahan obat sirup anak jam 11:30 siang tadi agak padat dan memakan waktu sekitar 20 menit. Mohon ditambah loket siaga jika jam sibuk.",
      status: "Ditindaklanjuti",
      date: "17 Juni 2026",
      officerNote: "Evaluasi jam puncak tuntas dilakukan. Loket farmasi siaga ke-4 akan diaktifkan jika antrean resep harian melebihi 15 resep berjalan."
    }
  ]);

  // Submit Complaint form states
  const [newComplaintName, setNewComplaintName] = useState('');
  const [newComplaintCategory, setNewComplaintCategory] = useState('Pelayanan');
  const [newComplaintText, setNewComplaintText] = useState('');
  const [complaintSuccess, setComplaintSuccess] = useState(false);

  // Rating & Feedback / Ulasan States
  const [feedbacks, setFeedbacks] = useState([
    {
      id: "FB-001",
      author: "Hendra Wijaya",
      rating: 5,
      service: "Poli Umum",
      comment: "Pelayanan sangat memuaskan, dokter di Poli Umum ramah dan mendengarkan keluhan dengan sabar. Antrean juga teratur dengan monitor panggil digital.",
      date: "16 Juni 2026",
      likes: 12,
    },
    {
      id: "FB-002",
      author: "Siti Rahma",
      rating: 4,
      service: "Poli KIA",
      comment: "Bidan KIA sangat profesional saat mendampingi imunisasi balita saya. Tempat bersih dan steril, hanya saja ruang tunggu agak hangat di siang hari.",
      date: "15 Juni 2026",
      likes: 8,
    },
    {
      id: "FB-003",
      author: "Wardiman",
      rating: 5,
      service: "Poli Lansia",
      comment: "Dokter dan perawat di Poli Lansia sabar sekali menjelaskan dosis obat. Terima kasih Puskesmas Tebet sudah tulus melayani kaum geriatri.",
      date: "14 Juni 2026",
      likes: 15,
    },
    {
      id: "FB-004",
      author: "Denny H.",
      rating: 3,
      service: "Farmasi & Obat",
      comment: "Obat yang diresepkan lengkap, namun antrean pengambilan obat resep sirup agak lama di jam istirahat siang. Semoga bisa ditingkatkan.",
      date: "12 Juni 2026",
      likes: 4,
    }
  ]);

  const [newFeedbackAuthor, setNewFeedbackAuthor] = useState('');
  const [newFeedbackRating, setNewFeedbackRating] = useState(5);
  const [newFeedbackService, setNewFeedbackService] = useState('Poli Umum');
  const [newFeedbackComment, setNewFeedbackComment] = useState('');
  const [newFeedbackHover, setNewFeedbackHover] = useState<number | null>(null);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);
  const [feedbackFilter, setFeedbackFilter] = useState<string>('all');

  // Handle feedback submission
  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFeedbackComment.trim()) {
      onShowToast?.("Harap isi komentar ulasan terlebih dahulu.", "error", "ULASAN GAGAL");
      return;
    }

    const added = {
      id: `FB-${Math.floor(100 + Math.random() * 900)}`,
      author: newFeedbackAuthor.trim() || 'Warga Anonim',
      rating: newFeedbackRating,
      service: newFeedbackService,
      comment: newFeedbackComment.trim(),
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      likes: 0
    };

    setFeedbacks([added, ...feedbacks]);
    setNewFeedbackAuthor('');
    setNewFeedbackComment('');
    setNewFeedbackRating(5);
    setNewFeedbackHover(null);
    setFeedbackSuccess(true);
    onShowToast?.("Ulasan kepuasan layanan Anda berhasil dikirim!", "success", "ULASAN DIKIRIM");
    setTimeout(() => setFeedbackSuccess(false), 5000);
  };

  // Handle like a feedback
  const handleLikeFeedback = (id: string) => {
    setFeedbacks(feedbacks.map(f => f.id === id ? { ...f, likes: f.likes + 1 } : f));
    onShowToast?.("Anda menyukai ulasan warga.", "info", "UMPAN BALIK");
  };

  // Handle complaint submission
  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComplaintText.trim()) {
      onShowToast?.("Harap isi pesan pengaduan Anda terlebih dahulu.", "error", "ADUAN GAGAL");
      return;
    }

    const added = {
      id: `LAP-${Math.floor(860 + Math.random() * 130)}`,
      author: newComplaintName.trim() || 'Anonim / Warga',
      category: newComplaintCategory,
      text: newComplaintText.trim(),
      status: 'Ditindaklanjuti' as const,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      officerNote: "Laporan tersimpan resmi. Kepala Puskesmas sedang menunjuk koordinator klinis terkait untuk analisis dan memberi tanggapan balasan dalam 1x24 Jam."
    };

    setComplaints([added, ...complaints]);
    setNewComplaintText('');
    setNewComplaintName('');
    setComplaintSuccess(true);
    onShowToast?.("Pengaduan berhasil dikirim ke loket koordinasi puskesmas.", "success", "PERMINTAAN TERSIMPAN");
    setTimeout(() => setComplaintSuccess(false), 5000);
  };

  // Compute stats
  // Rating and feedback helper computations
  const totalReviews = feedbacks.length;
  const averageRating = (feedbacks.reduce((acc, current) => acc + current.rating, 0) / (totalReviews || 1)).toFixed(1);

  const ratingCounts = [0, 0, 0, 0, 0]; // 1-star, 2-star, 3-star, 4-star, 5-star
  feedbacks.forEach(f => {
    if (f.rating >= 1 && f.rating <= 5) {
      ratingCounts[f.rating - 1]++;
    }
  });
  const ratingPercentages = ratingCounts.map(count => totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0);

  const filteredFeedbacks = feedbacks.filter(item => {
    if (feedbackFilter === 'all') return true;
    return item.rating === parseInt(feedbackFilter);
  });

  const totalQueues = queues.length;
  const waitingQueues = queues.filter(q => q.status === 'Menunggu').length;
  const completedQueues = queues.filter(q => q.status === 'Selesai').length;
  const callingQueues = queues.filter(q => q.status === 'Dipanggil').length;

  const totalRme = medicalRecords.length;
  const syncedRme = medicalRecords.filter(r => r.satuSehatId).length;
  const unsyncedRme = totalRme - syncedRme;
  const syncPercentage = totalRme > 0 ? Math.round((syncedRme / totalRme) * 100) : 100;

  const lowStockMedicines = medicines.filter(m => m.stock <= m.minStock);
  const expiredSoonMedicines = medicines.filter(m => {
    const expDate = new Date(m.expiryDate);
    const limitDate = new Date();
    limitDate.setMonth(limitDate.getMonth() + 6); // within 6 months
    return expDate <= limitDate;
  });

  // Compile unified activity timeline items
  const activities = [
    ...queues.map(q => ({
      time: q.timestamp || '09:00',
      type: 'queue',
      title: `Antrean Baru Didaftarkan [${q.ticketNumber}]`,
      desc: `Pasien ${q.patientName} (NIK ${q.nik.substring(0, 6)}...) mengambil antrean di ${q.clinic}. Est: ${q.estimatedTime} WIB.`,
      status: q.status,
      badgeColor: 'bg-teal-50 text-teal-700 border-teal-200'
    })),
    ...medicalRecords.map(r => ({
      time: r.visitDate.split('-')[2] ? `${r.visitDate.split('-')[2]} Jun` : '16 Jun',
      type: 'rme',
      title: `Diagnosis Dokter Terbit [${r.id}]`,
      desc: `Dr. ${r.doctorName} mendiagnosis ${r.patientName}: ${r.diagnosis}. Resep obat yang disiapkan sebanyak ${r.prescriptions.length} item.`,
      status: r.satuSehatId ? 'Synced (FHIR)' : 'Draft Lokal',
      badgeColor: r.satuSehatId ? 'bg-sky-50 text-sky-700 border-sky-200' : 'bg-amber-50 text-amber-700 border-amber-200'
    })),
    ...satuSehatLogs.slice(0, 4).map(l => ({
      time: l.timestamp.split(' ')[1] || '09:12',
      type: 'satusehat',
      title: `Server Handshake Kemenkes [${l.action}]`,
      desc: l.message,
      status: l.status,
      badgeColor: l.status === 'SUCCESS' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'
    }))
  ].sort((a, b) => b.time.localeCompare(a.time)).slice(0, 7);

  // Simulation handler: Register a random patient to showcase "entire activity portal"
  const triggerSimulation = () => {
    setSimulationLoading(true);
    setTimeout(() => {
      const names = [
        'Bambang Pamungkas', 'Retno Marsudi', 'Sri Mulyani', 
        'Lukman Hakim', 'Agus Harimurti', 'Susi Pudjiastuti', 
        'Dewi Sartika', 'Andi Mallarangeng'
      ];
      const clinics = ['Poli Umum', 'Poli Gigi', 'Poli KIA', 'Poli Lansia'] as const;
      const diagnoses = [
        'Dyspepsia Non-Organik (K30)', 
        'Common Cold / Influenza (J00)', 
        'Myalgia / Nyeri Otot Tubuh (M79.1)', 
        'Pulpitis Reversibel Gigi (K04.0)'
      ];
      const doctors = INITIAL_STAFF.filter(s => s.role.includes('Dokter'));

      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomNik = '317402' + Math.floor(1000000000 + Math.random() * 9000000000);
      const randomClinic = clinics[Math.floor(Math.random() * clinics.length)];
      const randomDiag = diagnoses[Math.floor(Math.random() * diagnoses.length)];
      const randomDoc = doctors[Math.floor(Math.random() * doctors.length)]?.name || 'dr. Amalia Lestari';

      // 1. Generate new QueueTicket
      const prefix = randomClinic === 'Poli Umum' ? 'A-' : randomClinic === 'Poli Gigi' ? 'B-' : randomClinic === 'Poli KIA' ? 'C-' : 'D-';
      const maxNum = queues.filter(q => q.ticketNumber.startsWith(prefix)).length + 1;
      const ticketNumber = `${prefix}${String(maxNum).padStart(3, '0')}`;
      
      const now = new Date();
      const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      
      const newTicket: QueueTicket = {
        id: `Q-${Date.now()}`,
        ticketNumber,
        patientName: randomName,
        nik: randomNik,
        clinic: randomClinic,
        timestamp: timeStr,
        status: 'Menunggu',
        estimatedTime: new Date(now.getTime() + 15 * 60000).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };

      // 2. Generate new Medical Record Draft
      const newRecord: MedicalRecord = {
        id: `RM-${Math.floor(51206 + Math.random() * 9000)}`,
        patientName: randomName,
        nik: randomNik,
        dob: '1985-05-12',
        gender: Math.random() > 0.5 ? 'Laki-laki' : 'Perempuan',
        visitDate: '2026-06-17',
        clinic: randomClinic,
        diagnosis: randomDiag,
        doctorName: randomDoc,
        systole: 120 + Math.floor(Math.random() * 20),
        diastole: 80 + Math.floor(Math.random() * 10),
        temperature: parseFloat((36.2 + Math.random() * 1.5).toFixed(1)),
        weight: 60 + Math.floor(Math.random() * 20),
        notes: 'Simulasi otomatis via tombol portal integrasi beranda puskesmas.',
        prescriptions: [
          { medicineId: 'OB-003', medicineName: 'Paracetamol 500mg', dosage: '3x1 tablet bila demam', quantity: 10 }
        ]
      };

      // 3. Generate SatuSehat Autolog
      const newLog: SatuSehatLog = {
        id: `LOG-${Math.floor(100 + Math.random() * 900)}`,
        timestamp: `2026-06-17 ${timeStr}:05`,
        resourceType: 'Patient',
        action: 'SYNC',
        resourceId: newRecord.id,
        status: 'SUCCESS',
        message: `Simulated registration: NIK ${randomNik} validated in Master Patient Index Kemenkes.`,
        payload: JSON.stringify({
          resourceType: "Patient",
          identifier: [{ use: "official", system: "https://fhir.kemkes.go.id/id/nik", value: randomNik }],
          active: true,
          name: [{ use: "official", text: randomName }],
          gender: newRecord.gender === 'Laki-laki' ? 'male' : 'female',
          birthDate: newRecord.dob
        }, null, 2)
      };

      setQueues(prev => [...prev, newTicket]);
      setMedicalRecords(prev => [newRecord, ...prev]);
      setSatuSehatLogs(prev => [newLog, ...prev]);
      setSimulationLoading(false);

      onShowToast?.(`Pasien baru "${randomName}" berhasil didaftarkan secara otomatis!`, 'success', 'SIMULASI AKTIF');
      setNotification(`🎉 Simulasi Sukses! Pasien baru "${randomName}" telah terdaftar di ${randomClinic} dengan nomor ${ticketNumber}. Rekam Medis terbuat dan tersinkronisasi.`);
      setTimeout(() => setNotification(null), 6000);
    }, 1000);
  };

  const handleSoundTest = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    onShowToast?.("Menguji chime audio pengeras suara loket...", "info", "SPEAKER TEST");
    
    // Play a friendly medical notification chime (two tones)
    const playTone = (freq: number, start: number, duration: number) => {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      
      gain.gain.setValueAtTime(0.12, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      
      osc.connect(gain);
      gain.connect(audioContext.destination);
      
      osc.start(start);
      osc.stop(start + duration);
    };

    const now = audioContext.currentTime;
    playTone(523.25, now, 0.4); // C5
    playTone(659.25, now + 0.25, 0.55); // E5

    setNotification("🔊 Panggilan suara berhasil diuji pada audio gateway puskesmas.");
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="space-y-8 animate-fadeIn" id="portal-beranda-panel">
      
      {/* Dynamic News Ticker Banner */}
      <div className="bg-indigo-900 text-white rounded-2xl overflow-hidden shadow-sm border border-indigo-950 flex flex-col sm:flex-row items-stretch">
        <div className="bg-gradient-to-r from-red-600 to-rose-600 px-4 py-3 sm:py-0 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide shrink-0">
          <Bell className="h-4 w-4 animate-bounce" />
          <span>Pengumuman</span>
        </div>
        <div className="flex-1 py-3 px-4 overflow-hidden relative flex items-center bg-slate-900/40">
          <div className="text-xs font-medium text-slate-100 select-all leading-relaxed whitespace-nowrap animate-marquee">
            📢 {tickerMessage} &bull; <span className="text-indigo-300">Hubungi Helpdesk 1500-567 bila menemui kegagalan handshake SSL Kemenkes.</span>
          </div>
        </div>
        <div className="bg-slate-900 border-l border-slate-800 px-3.5 flex items-center justify-center shrink-0">
          <span className="text-[10px] text-emerald-400 font-mono font-bold animate-pulse flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> ONLINE INTEROP
          </span>
        </div>
      </div>

      {/* Main Header and Action Description */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <Landmark className="h-5.5 w-5.5 text-teal-600" />
            Portal Aktivitas & Monitor Puskesmas
          </h2>
          <p className="text-slate-500 text-xs">
            Hub pusat koordinasi administrasi lokal, pendaftaran dinamis, rekam medis (RME), dan status interoperabilitas SatuSehat.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <button
            onClick={triggerSimulation}
            disabled={simulationLoading}
            className="px-4 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer"
            title="Sistem akan menyimulasikan pendaftaran pasien baru secara acak untuk menguji integrasi RME & SatuSehat"
          >
            {simulationLoading ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Memproses Pasien Baru...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Simulasikan Pasien Baru
              </>
            )}
          </button>

          <button
            onClick={handleSoundTest}
            className="px-4 py-2.5 bg-white text-slate-700 hover:bg-slate-50 rounded-xl text-xs font-bold border border-slate-200/80 flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            title="Uji coba pengeras suara audio chime pemanggilan pasien"
          >
            <Volume2 className="h-4 w-4 text-slate-500" />
            Uji Suara Chime
          </button>
        </div>
      </div>

      {notification && (
        <div className="p-4 bg-teal-50 text-teal-900 border border-teal-200 rounded-xl text-xs font-medium flex items-start gap-2.5 animate-fadeIn">
          <Bell className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
          <span className="flex-1 leading-relaxed">{notification}</span>
        </div>
      )}

      {/* Stats Bento Grid Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="beranda-metrics-grid">
        
        {/* Metric 1 - Live Queue numbers */}
        <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex flex-col justify-between hover:border-teal-300 transition-all group">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Antrean Hari Ini</span>
              <h3 className="text-3xl font-black text-slate-800 group-hover:text-teal-700 transition-colors">{totalQueues} Tiket</h3>
            </div>
            <span className="p-2.5 bg-teal-50 text-teal-600 rounded-xl">
              <Clock className="h-5 w-5" />
            </span>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 justify-between text-[11px] text-slate-500 font-mono">
            <span>Menunggu: <strong className="text-amber-600">{waitingQueues}</strong></span>
            <span>Dipanggil: <strong className="text-indigo-600">{callingQueues}</strong></span>
            <span>Selesai: <strong className="text-emerald-600">{completedQueues}</strong></span>
          </div>
        </div>

        {/* Metric 2 - Medical Records synced */}
        <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex flex-col justify-between hover:border-sky-300 transition-all group">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Total Rekam Medis</span>
              <h3 className="text-3xl font-black text-slate-800 group-hover:text-sky-700 transition-colors">{totalRme} Rekor</h3>
            </div>
            <span className="p-2.5 bg-sky-50 text-sky-600 rounded-xl">
              <FileText className="h-5 w-5" />
            </span>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span>SatuSehat Sync: <strong className="text-emerald-600 font-bold">{syncPercentage}%</strong></span>
            <span className="bg-emerald-50 text-emerald-700 font-black px-1.5 py-0.5 rounded text-[10px]">
              {syncedRme} Synced
            </span>
          </div>
        </div>

        {/* Metric 3 - Medicine alerts (Out of stock triggers) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex flex-col justify-between hover:border-rose-300 transition-all group">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Stok Obat & Farmasi</span>
              <h3 className="text-3xl font-black text-slate-800 group-hover:text-rose-700 transition-colors">
                {lowStockMedicines.length} Alergi
              </h3>
            </div>
            <span className="p-2.5 bg-rose-50 text-rose-600 rounded-xl">
              <Pill className="h-5 w-5" />
            </span>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span>Sisa Minimum: <strong className="text-rose-600 font-black">{lowStockMedicines.length} SKU</strong></span>
            {expiredSoonMedicines.length > 0 && (
              <span className="text-[10px] text-amber-600 font-bold">
                {expiredSoonMedicines.length} Exp. Dekat
              </span>
            )}
          </div>
        </div>

        {/* Metric 4 - SatuSehat transmission logs */}
        <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex flex-col justify-between hover:border-emerald-300 transition-all group">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Payload SatuSehat</span>
              <h3 className="text-3xl font-black text-slate-800 group-hover:text-emerald-700 transition-colors">
                {satuSehatLogs.length} Terkirim
              </h3>
            </div>
            <span className="p-2.5 bg-emerald-50 text-emerald-650 text-emerald-600 rounded-xl">
              <Cpu className="h-5 w-5" />
            </span>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono">
            <span className="text-slate-500">Sertifikasi BSSN:</span>
            <span className="text-emerald-600 font-extrabold flex items-center gap-0.5">
              <ShieldCheck className="h-3.5 w-3.5 inline text-emerald-600" /> SECURE-SSL
            </span>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Segment: Unified Activity Timeline */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-150 p-6 shadow-sm flex flex-col justify-between" id="unified-activity-timeline-beranda">
          <div className="space-y-5">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Activity className="h-4.5 w-4.5 text-indigo-600" />
                <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-tight font-mono">Riwayat Log Portal & Aktivitas Medis</h3>
              </div>
              <span className="text-[10px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded font-mono font-bold animate-pulse">
                Auto-Update LIVE
              </span>
            </div>

            <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
              {activities.map((act, index) => (
                <div key={index} className="flex gap-4 items-start text-xs border-b border-slate-50 pb-3 last:border-b-0 last:pb-0">
                  <div className="w-16 shrink-0 text-slate-450 text-[10px] font-bold text-slate-400 font-mono pt-1 text-right">
                    {act.time}
                  </div>
                  
                  {/* Status Bullet */}
                  <div className="relative flex items-center justify-center mt-1 shrink-0">
                    <span className="h-2 w-2 rounded-full bg-slate-400" />
                    <span className="absolute h-4 w-4 rounded-full border border-slate-200" />
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-extrabold text-slate-800">{act.title}</h4>
                      <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded border ${act.badgeColor}`}>
                        {act.status}
                      </span>
                    </div>
                    <p className="text-slate-600 text-[11px] leading-relaxed">{act.desc}</p>
                  </div>
                </div>
              ))}

              {activities.length === 0 && (
                <p className="text-center text-slate-400 py-12 font-mono text-xs">Belum ada rekam transaksi medis hari ini.</p>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-50 flex justify-end">
            <button
              onClick={() => setActiveTab('rme')}
              className="text-xs font-bold text-teal-650 text-teal-600 hover:text-teal-700 flex items-center gap-1 cursor-pointer"
            >
              Urus Rekam Medis (RME)
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right Segment: Active Polyclinics Monitor Hub */}
        <div className="lg:col-span-5 flex flex-col gap-6" id="beranda-clinic-monitor-panel">
          
          {/* Active Clinics Grid */}
          <div className="bg-white rounded-2xl border border-slate-150 p-6 shadow-sm space-y-4">
            <div className="pb-2 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-sm font-extrabold text-slate-805 uppercase tracking-tight text-slate-800 font-mono flex items-center gap-2">
                <Users className="h-4.5 w-4.5 text-teal-600" />
                Status Standby Poliklinik
              </h3>
              <span className="text-[10px] text-slate-455 text-slate-500 font-mono">Tgl: 17 Juni 2026</span>
            </div>

            <div className="space-y-3">
              
              {/* Poli Umum */}
              <div className="p-3 bg-slate-50/70 hover:bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between text-xs transition-colors">
                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-805 text-slate-800">Poli Umum (Ruang 101)</h4>
                  <p className="text-[10px] text-slate-500 font-mono">Dokter Standby: dr. Amalia / dr. Rian</p>
                </div>
                <div className="text-right font-mono">
                  <p className="text-[9px] text-slate-400">Menunggu</p>
                  <p className="font-extrabold text-amber-600 text-sm">
                    {queues.filter(q => q.clinic === 'Poli Umum' && q.status === 'Menunggu').length} Pasien
                  </p>
                </div>
              </div>

              {/* Poli Gigi */}
              <div className="p-3 bg-slate-50/70 hover:bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between text-xs transition-colors">
                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-805 text-slate-805 text-slate-805 text-slate-800">Poli Gigi (Ruang 103)</h4>
                  <p className="text-[10px] text-slate-505 text-slate-500 font-mono">Dokter Standby: drg. Budi Santoso</p>
                </div>
                <div className="text-right font-mono">
                  <p className="text-[9px] text-slate-400">Menunggu</p>
                  <p className="font-extrabold text-amber-600 text-sm">
                    {queues.filter(q => q.clinic === 'Poli Gigi' && q.status === 'Menunggu').length} Pasien
                  </p>
                </div>
              </div>

              {/* Poli KIA */}
              <div className="p-3 bg-slate-50/70 hover:bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between text-xs transition-colors">
                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-805 text-slate-800">Poli KIA & Anak (Ruang 105)</h4>
                  <p className="text-[10px] text-slate-500 font-mono">Dokter Standby: dr. Farida / Bidan Widya</p>
                </div>
                <div className="text-right font-mono">
                  <p className="text-[9px] text-slate-400">Menunggu</p>
                  <p className="font-extrabold text-amber-600 text-sm">
                    {queues.filter(q => q.clinic === 'Poli KIA' && q.status === 'Menunggu').length} Pasien
                  </p>
                </div>
              </div>

              {/* Poli Lansia */}
              <div className="p-3 bg-slate-50/70 hover:bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between text-xs transition-colors">
                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-805 text-slate-800">Poli Lansia (Ruang 102)</h4>
                  <p className="text-[10px] text-slate-505 text-slate-500 font-mono">Dokter Standby: dr. Amalia Lestari</p>
                </div>
                <div className="text-right font-mono">
                  <p className="text-[9px] text-slate-400">Menunggu</p>
                  <p className="font-extrabold text-amber-600 text-sm">
                    {queues.filter(q => q.clinic === 'Poli Lansia' && q.status === 'Menunggu').length} Pasien
                  </p>
                </div>
              </div>

            </div>

            <div className="pt-2">
              <button
                onClick={() => setActiveTab('antrean')}
                className="w-full py-2 bg-slate-100 hover:bg-slate-150 text-slate-705 text-slate-700 text-center rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                Panggil & Urus Antrean Pasien
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Emergency / UGD Bed Capacity & Vaccine Quick-Fact card */}
          <div className="bg-gradient-to-br from-teal-950 to-indigo-950 text-white rounded-2xl border border-teal-800/60 p-5 shadow-md space-y-4">
            <div className="flex items-start gap-3">
              <span className="p-2.5 bg-rose-500/20 text-rose-450 text-rose-400 rounded-xl mt-0.5 animate-pulse">
                <BadgeAlert className="h-5 w-5" />
              </span>
              <div className="space-y-1">
                <h4 className="text-xs font-black uppercase text-rose-300 tracking-wider">Layanan Gawat Darurat (UGD)</h4>
                <p className="text-[10px] text-slate-350 text-slate-300 leading-relaxed font-sans">
                  UGD Mandiri 24 Jam dengan tim dokter jaga dan ambulans reaksi cepat terakreditasi Paripurna.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5 pt-3 border-t border-teal-800/50 text-[11px] font-mono">
              <div className="bg-teal-900/40 p-2.5 rounded-lg border border-teal-800/40 text-center">
                <span className="text-slate-400 block text-[9px] font-bold">Kapasitas Bed</span>
                <span className="text-emerald-400 font-extrabold text-sm">3 Tersedia / 6</span>
              </div>
              <div className="bg-teal-900/40 p-2.5 rounded-lg border border-teal-800/40 text-center">
                <span className="text-slate-400 block text-[9px] font-bold">Suplemen Vaksin</span>
                <span className="text-sky-305 text-sky-300 font-extrabold text-sm">790 Dosis</span>
              </div>
            </div>

            <div className="text-[9px] text-slate-400 text-center font-mono pt-1">
              Hotline UGD: <span className="font-bold text-rose-350 text-rose-400">(021) 8312065</span>
            </div>
          </div>

        </div>

      </div>

      {/* SECTION 1: INTERACTIVE SERVICE & ENROLLMENT FLOW FOR CITIZENS */}
      <div className="bg-white rounded-2xl border border-slate-150 p-6 shadow-sm space-y-5" id="pelayanan-pendaftaran-flow">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <Layers className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight font-mono">Panduan Alur Pendaftaran & Layanan Publik</h3>
              <p className="text-[11px] text-slate-450 text-slate-400 mt-0.5">Pilih skenario administrasi Anda untuk melihat berkas wajib, tata cara, dan estimasi biaya.</p>
            </div>
          </div>
          <span className="text-[10px] text-indigo-700 font-bold bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100 self-start sm:self-center">
            Standard ISO 9001:2015
          </span>
        </div>

        {/* Tab triggers */}
        <div className="flex flex-wrap gap-2 text-xs">
          <button 
            onClick={() => setActiveFlowTab('bpjs-baru')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer flex-1 sm:flex-initial text-center ${
              activeFlowTab === 'bpjs-baru' 
                ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md' 
                : 'bg-slate-50 text-slate-600 hover:text-slate-800 border border-slate-200'
            }`}
          >
            🟢 BPJS Baru (Perdana)
          </button>
          <button 
            onClick={() => setActiveFlowTab('bpjs-lama')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer flex-1 sm:flex-initial text-center ${
              activeFlowTab === 'bpjs-lama' 
                ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md' 
                : 'bg-slate-50 text-slate-600 hover:text-slate-800 border border-slate-200'
            }`}
          >
            🔁 BPJS Lama (Kontrol)
          </button>
          <button 
            onClick={() => setActiveFlowTab('umum')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer flex-1 sm:flex-initial text-center ${
              activeFlowTab === 'umum' 
                ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md' 
                : 'bg-slate-50 text-slate-600 hover:text-slate-800 border border-slate-200'
            }`}
          >
            💳 Khusus Umum / Mandiri
          </button>
          <button 
            onClick={() => setActiveFlowTab('rujukan')}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer flex-1 sm:flex-initial text-center ${
              activeFlowTab === 'rujukan' 
                ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md' 
                : 'bg-slate-50 text-slate-600 hover:text-slate-800 border border-slate-200'
            }`}
          >
            📋 Rujukan Ke RS (SatuSehat)
          </button>
        </div>

        {/* Tab Contents */}
        <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-100 text-xs text-slate-700 transition-all animate-fadeIn">
          {activeFlowTab === 'bpjs-baru' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 leading-normal">
              <div className="space-y-3">
                <h4 className="font-extrabold text-slate-800 text-xs">Pendaftaran Pasien BPJS Terintegrasi Jakarta</h4>
                <p className="text-slate-500 text-[11px]">Bagi Pasien yang baru pertama kali berobat di Puskesmas Tebet Terpadu dan menghendaki pembiayaan gratis jaminan BPJS Kesehatan / KIP DKI Jakarta.</p>
                
                <div className="space-y-1.5 bg-white p-3 rounded-lg border border-slate-150">
                  <span className="text-[10px] text-teal-600 font-bold uppercase font-mono block">Dokumen Wajib Dibawa:</span>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 font-sans text-[11px]">
                    <li><strong>Kartu BPJS Kesehatan Asli</strong> (Status kepesertaan wajib aktif)</li>
                    <li>Sertifikat KTP DKI / Kartu Keluarga DKI (Untuk mendaftar rekam medis dasar)</li>
                    <li>Kartu Identitas Anak (KIA) bila pasien di bawah usia 17 tahun</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-3 flex flex-col justify-between">
                <div>
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded text-[9px] uppercase font-mono border border-emerald-100">Alur Langkah:</span>
                  <ol className="list-decimal pl-4 mt-2 space-y-1 text-slate-600 font-sans text-[11px]">
                    <li>Ambil nomor antrean berobat di anjungan input loket dengan memilih <strong>Poli Utama</strong>.</li>
                    <li>Serahkan dokumen ke <strong>Loket 1 (Administrasi Pasien Baru)</strong> saat dipanggil.</li>
                    <li>Staff memverifikasi NIK Anda langsung ke jaringan dinamis <strong>Kemenkes SatuSehat</strong>.</li>
                    <li>Tunggu di depan ruang tunggu poli tujuan Anda dengan tertib.</li>
                  </ol>
                </div>
                <div className="p-2.5 bg-teal-50 rounded-lg text-teal-850 font-medium text-[11px] flex items-center gap-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-teal-600 shrink-0" />
                  <span>Estimasi Biaya Retribusi: <strong>RP 0.- (GRATIS 100% Ditanggung BPJS)</strong></span>
                </div>
              </div>
            </div>
          )}

          {activeFlowTab === 'bpjs-lama' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 leading-normal">
              <div className="space-y-3">
                <h4 className="font-extrabold text-slate-800 text-xs">Pasien BPJS Ulangan / Kontrol Rutin</h4>
                <p className="text-slate-500 text-[11px]">Bagi pasien lama yang sudah terdaftar rekam medis elektroniknya (RME) di sistem kami dan ingin kontrol bulanan (Hipertensi, Diabetes, Bumil, dsb).</p>
                
                <div className="space-y-1.5 bg-white p-3 rounded-lg border border-slate-150">
                  <span className="text-[10px] text-teal-600 font-bold uppercase font-mono block">Persyaratan Sederhana:</span>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 font-sans text-[11px]">
                    <li><strong>Nomor NIK KTP Anda / KIS BPJS</strong></li>
                    <li>Kartu Kontrol Berobat Puskesmas Tebet (Bila ada)</li>
                    <li>Aplikasi Mobile JKN aktif untuk check-in mandiri</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-3 flex flex-col justify-between">
                <div>
                  <span className="px-2 py-0.5 bg-amber-50 text-amber-700 font-bold rounded text-[9px] uppercase font-mono border border-amber-100">Sirkulasi Cepat Tanggap:</span>
                  <ol className="list-decimal pl-4 mt-2 space-y-1 text-slate-600 font-sans text-[11px]">
                    <li>Gunakan Mesin Anjungan Mandiri (Kiosk) di lobi utama puskesmas.</li>
                    <li>Scan barcode NIK atau ketik nomor RM lama untuk cetak karcis antrean otomatis sinergi.</li>
                    <li>Sistem langsung mendaftarkan Anda ke antrean dokter tanpa melalui Loket Manual 1.</li>
                    <li>Karcis antrean Anda akan terdeteksi di monitor monitor panggil Poliklinik.</li>
                  </ol>
                </div>
                <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-850 font-medium text-[11px] flex items-center gap-2">
                  <CheckCircle className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                  <span>Waktu Tunggu Rata-rata: <strong>Dipersingkat s.d 20 Menit lebih cepat!</strong></span>
                </div>
              </div>
            </div>
          )}

          {activeFlowTab === 'umum' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 leading-normal">
              <div className="space-y-3">
                <h4 className="font-extrabold text-slate-800 text-xs">Pendaftaran Pasien Umum Non-BPJS</h4>
                <p className="text-slate-500 text-[11px]">Bagi Warga yang tidak ter-cover asuransi BPJS, berdomisili luar kota, atau menghendaki pembayaran retribusi umum mandiri sesuai Perda DKI Jakarta.</p>
                
                <div className="space-y-1.5 bg-white p-3 rounded-lg border border-slate-150">
                  <span className="text-[10px] text-teal-600 font-bold uppercase font-mono block">Tarif Retribusi Resmi DKI (Perda No. 1/2024):</span>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 font-sans text-[11px]">
                    <li>Kartu Pendaftaran Baru / Rekam Medis: <strong>Rp 5.000,-</strong> (Sekali seumur hidup)</li>
                    <li>Konsultasi Dokter Umum & Tindakan Dasar: <strong>Rp 10.000,-</strong></li>
                    <li>Pemeriksaan Darah Lengkap Laboratorium Dasar: <strong>Rp 25.000,- s/d Rp 40.000,-</strong></li>
                  </ul>
                </div>
              </div>

              <div className="space-y-3 flex flex-col justify-between">
                <div>
                  <span className="px-2 py-0.5 bg-rose-50 text-rose-700 font-bold rounded text-[9px] uppercase font-mono border border-rose-100">Alur Pembayaran Kasir:</span>
                  <ol className="list-decimal pl-4 mt-2 space-y-1 text-slate-600 font-sans text-[11px]">
                    <li>Mendaftar di Loket 2 (Layanan Umum & Kasir Tunai/QRIS).</li>
                    <li>Lakukan pembayaran retribusi awal sebesar Rp 10.000,- dan terima kuitansi fisik tersegel.</li>
                    <li>Bawa slip kuitansi tersebut ke ruang poliklinik tujuan asisten perawat.</li>
                    <li>Jika ada resep obat non-generik atau tindakan laboratorium lanjutan, lakukan pelunasan di Kasir.</li>
                  </ol>
                </div>
                <div className="p-2.5 bg-amber-50 rounded-lg text-amber-850 font-medium text-[11px] flex items-center gap-2">
                  <BadgeAlert className="h-4.5 w-4.5 text-amber-600 shrink-0" />
                  <span>Metode Pembayaran Kasir: <strong>Tunai, Debit Mandiri, Cashless QRIS Jakarta (JakOne)</strong></span>
                </div>
              </div>
            </div>
          )}

          {activeFlowTab === 'rujukan' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 leading-normal">
              <div className="space-y-3">
                <h4 className="font-extrabold text-slate-800 text-xs">Tata Cara Rujukan FKTL (SatuSehat Integrasi)</h4>
                <p className="text-slate-500 text-[11px]">Apabila pemeriksaan dokter menunjukkan indikasi klinis penyakit yang memerlukan penanganan Spesialis di Rumah Sakit Umum Daerah (RSUD) Tipe B/C.</p>
                
                <div className="space-y-1.5 bg-white p-3 rounded-lg border border-slate-150">
                  <span className="text-[10px] text-teal-600 font-bold uppercase font-mono block">Aspek Mutlak Kelayakan Rujukan:</span>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 font-sans text-[11px]">
                    <li>Wajib diperiksa oleh dokter Puskesmas Tebet terlebih dahulu (Sistem tidak bisa menerbitkan rujukan instan tanpa pemeriksaan fisik).</li>
                    <li>Penyakit pasien masuk dalam daftar 144 diagnosis kompetensi primer yang belum tuntas di faskes tingkat pertama.</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-3 flex flex-col justify-between">
                <div>
                  <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 font-bold rounded text-[9px] uppercase font-mono border border-indigo-100">Digital Handshake Rujukan:</span>
                  <ol className="list-decimal pl-4 mt-2 space-y-1 text-slate-600 font-sans text-[11px]">
                    <li>Dokter menginput data diagnosis rujukan ke dalam Rekam Medis Elektronik (RME).</li>
                    <li>Suhu dan data vital disinkronisasikan ke bridging system Kemenkes / PCare BPJS.</li>
                    <li>Surat Rujukan Elektronik terbit secara real-time dan tersimpan otomatis di cloud SatuSehat/Mobile JKN.</li>
                    <li>Pasien dapat langsung menjadwalkan kunjungan lanjutan ke RSUD tujuan tanpa repot cetak kertas fisik.</li>
                  </ol>
                </div>
                <div className="p-2.5 bg-indigo-50 rounded-lg text-indigo-850 font-medium text-[11px] flex items-center gap-2">
                  <Cpu className="h-4.5 w-4.5 text-indigo-600 shrink-0" />
                  <span>Sinergi Rujukan RS Pilihan: <strong>RSUD Tebet, RSUD Pasar Minggu, RSUP Fatmawati</strong></span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 2: TEBET EPIDEMIOLOGICAL BULLETIN & STATISTICAL HEALTH INDEX */}
      <div className="bg-white rounded-2xl border border-slate-150 p-6 shadow-sm space-y-5" id="buletin-epidemiologi-panel">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <TrendingUp className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight font-mono">Buletin Epidemiologi & Tren Kasus Bulanan</h3>
              <p className="text-[11px] text-slate-450 text-slate-400 mt-0.5">Grafik dinamika diagnosa penyakit terbanyak di wilayah Kecamatan Tebet.</p>
            </div>
          </div>

          <div className="flex items-center bg-slate-50 p-1 rounded-xl border border-slate-200 text-[11px] self-start md:self-center">
            <button 
              onClick={() => setEpidemioAgeFilter('anak')}
              className={`px-3 py-1 font-semibold rounded-lg transition-all cursor-pointer ${
                epidemioAgeFilter === 'anak' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Balita & Anak 👶
            </button>
            <button 
              onClick={() => setEpidemioAgeFilter('dewasa')}
              className={`px-3 py-1 font-semibold rounded-lg transition-all cursor-pointer ${
                epidemioAgeFilter === 'dewasa' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Usia Produktif 🧍
            </button>
            <button 
              onClick={() => setEpidemioAgeFilter('lansia')}
              className={`px-3 py-1 font-semibold rounded-lg transition-all cursor-pointer ${
                epidemioAgeFilter === 'lansia' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Lansia/Geriatri 🧓
            </button>
          </div>
        </div>

        {/* Dynamic customized pure CSS Visual Bar Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Chart Display Area (left 7 cols) */}
          <div className="md:col-span-7 space-y-4">
            <span className="text-[9.5px] font-black text-slate-400 font-mono tracking-wider uppercase block">Diagnosa Terbanyak (Jumlah Kasus Rawat Jalan Terdaftar):</span>
            
            <div className="space-y-3.5">
              {epidemioAgeFilter === 'anak' && (
                <>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">1. ISPA Akut Rendah (J06.9)</span>
                      <span className="font-mono text-slate-800">142 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">2. Gastroenteritis/Diare Akut (A09)</span>
                      <span className="font-mono text-slate-800">86 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: '60.5%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">3. Varicella / Cacar Air (B01.9)</span>
                      <span className="font-mono text-slate-800">43 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: '30.2%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">4. Penyakit Kulit Alergi (L23.9)</span>
                      <span className="font-mono text-slate-800">35 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: '24.6%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">5. Gizi Kurang & Deteksi Stunting (E44.0)</span>
                      <span className="font-mono text-slate-800">12 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: '8.4%' }}></div>
                    </div>
                  </div>
                </>
              )}

              {epidemioAgeFilter === 'dewasa' && (
                <>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">1. Dyspepsia / Sakit Maag Kronis (K30)</span>
                      <span className="font-mono text-slate-800">198 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-teal-600 to-indigo-500 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">2. Hipertensi Esensial Primer (I10)</span>
                      <span className="font-mono text-slate-800">154 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-teal-600 to-indigo-500 rounded-full" style={{ width: '77.7%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">3. Influenza / Infeksi Virus Hidung (J00)</span>
                      <span className="font-mono text-slate-800">120 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-teal-600 to-indigo-500 rounded-full" style={{ width: '60.6%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">4. Diabetes Melitus Tipe 2 (E11.9)</span>
                      <span className="font-mono text-slate-800">95 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-teal-600 to-indigo-500 rounded-full" style={{ width: '47.9%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">5. Gastritis Akut Erosif (K29.0)</span>
                      <span className="font-mono text-slate-800">78 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-teal-600 to-indigo-500 rounded-full" style={{ width: '39.3%' }}></div>
                    </div>
                  </div>
                </>
              )}

              {epidemioAgeFilter === 'lansia' && (
                <>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">1. Hipertensi Geriatri Kronis (I10.G)</span>
                      <span className="font-mono text-slate-800">240 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">2. Osteoarthritis / Pegal Sendi Lutut (M19.9)</span>
                      <span className="font-mono text-slate-800">185 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full" style={{ width: '77%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">3. Diabetes Melitus Tipe 2 Komplikasi (E11.8)</span>
                      <span className="font-mono text-slate-800">110 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full" style={{ width: '45.8%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">4. Katarak Senilis Degeneratif (H25.9)</span>
                      <span className="font-mono text-slate-800">85 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full" style={{ width: '35.4%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-700">5. Gangguan Siklus Tidur / Insomnia (G47.0)</span>
                      <span className="font-mono text-slate-800">60 Kasus</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Epidemiologic Analysis summary (right 5 cols) */}
          <div className="md:col-span-5 bg-slate-50 p-4.5 rounded-2xl border border-slate-150 space-y-3.5 h-full flex flex-col justify-between">
            <div>
              <span className="text-[10px] text-teal-605 text-teal-600 font-extrabold uppercase font-mono block">Evaluasi Pencegahan Pencegahan:</span>
              <h4 className="font-extrabold text-slate-800 mt-1 sm:text-xs">Catatan Dokter Surveilans Puskesmas:</h4>
              <p className="text-slate-600 font-sans leading-relaxed text-[11px] mt-1.5">
                {epidemioAgeFilter === 'anak' && "Lonjakan kasus ISPA bulanan dipicu oleh tingkat polusi udara perkotaan Jakarta Selatan. Para kader posyandu sangat diimbau menginstruksikan orang tua memberikan masker rajutan kain lembut untuk anak di ruang terbuka dan mengintensifkan laktasi eksklusif."}
                {epidemioAgeFilter === 'dewasa' && "Tinggi nya angka penderita gastritis dan dyspepsia dipengaruhi pola konsumsi kopi berlebih serta terlambatnya jam makan siang pada kelompok karyawan sibuk. Dianjurkan memperbanyak asupan zat serat kompleks harian."}
                {epidemioAgeFilter === 'lansia' && "Hipertensi esensial tetap merajai puncak epidemiologi lansia. Pelayanan di posyandu lansia terus berkolaborasi melakukan skrining tekanan darah terpadu dan pembagian suplemen kalsium berkala."}
              </p>
            </div>

            <div className="border-t border-slate-200/60 pt-3 flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>Metode: Sensus RME-ICD10</span>
              <span className="text-indigo-600 font-bold flex items-center gap-0.5">
                📊 Update Mingguan
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: INTERACTIVE CIVIC RESPONSE & COMPLAINT DESK BOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="citizen-complaint-desk-board">
        
        {/* Fill complaint card (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-150 p-5 md:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1 text-rose-500 bg-rose-50 rounded-lg">
                <ShieldAlert className="h-4.5 w-4.5" />
              </span>
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-tight font-mono">Layanan Kotak Pengaduan Hub</h3>
            </div>
            <p className="text-[10.5px] text-slate-500 leading-normal">
              Aspirasi Anda dilindungi jaringan hukum jaminan perlindungan pelapor (Dinkes DKI Jakarta). Beri kami masukan untuk perbaikan.
            </p>
          </div>

          {complaintSuccess && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl flex items-center gap-2 text-[11px] font-medium animate-fadeIn">
              <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Aspirasi terkirim! Silakan cek log di tabel sebelah kanan.</span>
            </div>
          )}

          <form onSubmit={handleSubmitComplaint} className="space-y-3.5 text-xs text-slate-700">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide font-mono mb-1">Nama Lengkap Anda (Boleh Kosongkan)</label>
              <input 
                type="text" 
                value={newComplaintName}
                onChange={(e) => setNewComplaintName(e.target.value)}
                placeholder="Contoh: Ibu Rahmawati / Anonim"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 text-xs font-semibold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide font-mono mb-1">Kategori Masalah *</label>
                <select 
                  value={newComplaintCategory}
                  onChange={(e) => setNewComplaintCategory(e.target.value)}
                  className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 text-xs font-bold text-slate-700"
                >
                  <option value="Pelayanan">Pelayanan Staff</option>
                  <option value="Sarana Prasarana">Sarana Prasarana</option>
                  <option value="Farmasi & Obat">Farmasi & Obat</option>
                  <option value="Antrean & Pendaftaran">Antrean Poli</option>
                  <option value="Kebersihan">Kebersihan Fasilitas</option>
                  <option value="Lainnya">Kritik & Saran Lain</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide font-mono mb-1">Dinkes Link ID</label>
                <div className="py-2 px-3 bg-slate-100 rounded-xl text-[10px] font-mono text-slate-500 select-all tracking-tight font-bold border border-slate-200">
                  ⚠️ LAPORAN-VIP
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide font-mono mb-1">Uraian / Deskripsi Pengaduan *</label>
              <textarea 
                value={newComplaintText}
                onChange={(e) => setNewComplaintText(e.target.value)}
                rows={3}
                placeholder="Tulis kritik, permohonan kebersihan, kelancaran obat, atau saran positif penanganan pasien..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 text-xs font-semibold leading-relaxed"
                required
              />
            </div>

            <button 
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-700 hover:to-rose-600 active:bg-rose-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Kirim Aduan Pengaduan Resmi
            </button>
          </form>
        </div>

        {/* Complaints List feed (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-150 p-5 md:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4.5 w-4.5 text-rose-500" />
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-tight font-mono">Daftar Transparansi Tindak Lanjut Warga</h3>
            </div>
            <span className="text-[10px] text-zinc-500 font-mono font-bold flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" /> Live Response
            </span>
          </div>

          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
            {complaints.map((item) => (
              <div key={item.id} className="p-3 bg-slate-50/70 rounded-xl border border-slate-100 space-y-2 animate-fadeIn text-xs">
                {/* Meta details */}
                <div className="flex justify-between items-start flex-wrap gap-1.5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-slate-800 text-[11px] leading-tight">{item.author}</span>
                      <span className="text-[9px] bg-slate-200/80 text-slate-600 px-1.5 py-0.2 rounded font-mono font-bold">
                        {item.category}
                      </span>
                    </div>
                    <span className="text-[9.5px] text-slate-400 font-mono font-bold block">No Tiket: {item.id} &bull; {item.date}</span>
                  </div>

                  <span className={`text-[9px] font-black font-mono tracking-wider uppercase px-2 py-0.5 rounded-md border ${
                    item.status === 'Selesai' ? 'bg-emerald-50 text-emerald-700 border-emerald-250' : 
                    item.status === 'Sedang Proses' ? 'bg-amber-50 text-amber-700 border-amber-250' : 'bg-rose-50 text-rose-700 border-rose-250'
                  }`}>
                    {item.status}
                  </span>
                </div>

                <p className="text-slate-600 leading-relaxed text-[11px] font-sans">
                  "{item.text}"
                </p>

                {/* Reply section if there is note */}
                {item.officerNote && (
                  <div className="pt-2 mt-2 border-t border-dashed border-slate-200 md:pl-3 space-y-1">
                    <span className="text-[9.5px] font-black text-emerald-650 text-emerald-600 font-mono uppercase tracking-wider block flex items-center gap-1">
                      💬 Tanggapan Operasional Puskesmas:
                    </span>
                    <p className="text-[10.5px] text-slate-700 leading-relaxed font-sans italic bg-sky-25 bg-sky-50/20 p-2 rounded-lg border border-sky-100">
                      {item.officerNote}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-2 text-[9px] text-slate-400 font-mono text-center">
            🔐 Sistem Pelaporan terhubung dengan sistem Jakarta Siaga Kesehatan Ombudsman DKI
          </div>
        </div>

      </div>

      {/* SECTION: SYSTEM RATING & FEEDBACK PUSKESMAS */}
      <div className="bg-white rounded-2xl border border-slate-150 p-6 shadow-sm space-y-6 animate-fadeIn" id="sistem-rating-ulasan">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <Star className="h-5 w-5 fill-amber-500 text-amber-500" />
            </span>
            <div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight font-mono">Rating & Ulasan Kepuasan Layanan</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Pendapat langsung dari masyarakat untuk transparansi mutlak mutu Puskesmas Tebet.</p>
            </div>
          </div>
          <span className="text-[10px] text-amber-700 font-bold bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-100 self-start sm:self-center font-mono">
            IKM DKI: SANGAT BAIK
          </span>
        </div>

        {/* Dynamic Analytics & Rating Breakdown Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Average metrics & Breakdown progress bars (4 cols) */}
          <div className="md:col-span-4 bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col justify-between space-y-4">
            <div className="text-center space-y-1">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider font-mono block">Rata-rata Rating</span>
              <div className="flex items-baseline justify-center gap-1.5">
                <span className="text-4xl font-extrabold text-slate-800 tracking-tight">{averageRating}</span>
                <span className="text-slate-400 text-sm font-mono font-bold">/ 5.0</span>
              </div>
              <div className="flex justify-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-4.5 w-4.5 ${i < Math.round(parseFloat(averageRating)) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                  />
                ))}
              </div>
              <span className="text-[10px] text-slate-500 font-mono font-bold block mt-1">Berdasarkan {totalReviews} ulasan masuk</span>
            </div>

            {/* Progress breakdown */}
            <div className="space-y-2 text-[11px]">
              {Array.from({ length: 5 }).map((_, idx) => {
                const starNum = 5 - idx;
                const percent = ratingPercentages[starNum - 1];
                const count = ratingCounts[starNum - 1];
                return (
                  <div key={starNum} className="flex items-center gap-2">
                    <span className="w-3 font-mono text-slate-600 font-bold">{starNum}</span>
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400 shrink-0" />
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full" style={{ width: `${percent}%` }} />
                    </div>
                    <span className="w-8 text-right font-mono text-slate-500 font-semibold">{percent}%</span>
                    <span className="w-6 text-right font-mono text-slate-400 text-[10px]">({count})</span>
                  </div>
                );
              })}
            </div>

            <p className="text-[10px] text-slate-500 leading-relaxed text-center italic font-sans border-t border-slate-200/60 pt-3">
              "Kritik Anda didengar, saran Anda dikerjakan. Setiap ulasan divalidasi oleh tim audit mutu puskesmas."
            </p>
          </div>

          {/* New Feedback Form Container (4 cols) */}
          <div className="md:col-span-4 bg-white p-5 rounded-2xl border border-slate-150 space-y-4">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider font-mono block">Formulir Suara Masyarakat:</span>
            
            {feedbackSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl flex items-center gap-2 text-[11px] font-medium animate-fadeIn">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Terima kasih! Ulasan Anda berhasil diterbitkan secara langsung.</span>
              </div>
            )}

            <form onSubmit={handleSubmitFeedback} className="space-y-3.5 text-xs text-slate-700">
              {/* Interactive Star Selection */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide font-mono mb-1">Berikan Rating Bintang *</label>
                <div className="flex gap-1.5 py-1">
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const isFilled = newFeedbackHover !== null ? starValue <= newFeedbackHover : starValue <= newFeedbackRating;
                    return (
                      <button
                        type="button"
                        key={starValue}
                        onClick={() => setNewFeedbackRating(starValue)}
                        onMouseEnter={() => setNewFeedbackHover(starValue)}
                        onMouseLeave={() => setNewFeedbackHover(null)}
                        className="p-1 -m-1 focus:outline-none transition-transform active:scale-95 cursor-pointer"
                        title={`${starValue} Bintang`}
                      >
                        <Star 
                          className={`h-7 w-7 transition-colors ${
                            isFilled ? 'fill-amber-400 text-amber-500' : 'text-slate-200 hover:text-amber-305 hover:text-amber-300'
                          }`} 
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 self-center font-mono font-bold text-[11px] text-amber-600">
                    ({newFeedbackRating} / 5)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide font-mono mb-1">Nama Lengkap</label>
                  <input 
                    type="text" 
                    value={newFeedbackAuthor}
                    onChange={(e) => setNewFeedbackAuthor(e.target.value)}
                    placeholder="Contoh: Ibu Eny / Anonim"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide font-mono mb-1">Layanan Terkait</label>
                  <select 
                    value={newFeedbackService}
                    onChange={(e) => setNewFeedbackService(e.target.value)}
                    className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 text-xs font-bold text-slate-700"
                  >
                    <option value="Poli Umum">Poli Umum</option>
                    <option value="Poli KIA">Poli KIA & Anak</option>
                    <option value="Poli Gigi">Poli Gigi</option>
                    <option value="Poli Lansia">Poli Lansia</option>
                    <option value="Farmasi & Obat">Farmasi & Obat</option>
                    <option value="Laboratorium">Laboratorium</option>
                    <option value="Administrasi / Loket">Administrasi & Loket</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide font-mono mb-1">Tulis Ulasan Anda *</label>
                <textarea 
                  value={newFeedbackComment}
                  onChange={(e) => setNewFeedbackComment(e.target.value)}
                  rows={2}
                  maxLength={250}
                  placeholder="Ceritakan pengalaman Anda berobat. Apa yang sudah baik? Apa yang perlu ditingkatkan?"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 text-xs font-semibold leading-relaxed"
                  required
                />
                <span className="text-[9px] text-slate-400 font-mono text-right block mt-0.5 font-bold">Maks. 250 karakter</span>
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 active:bg-teal-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                Kiriman Ulasan Singkat ⭐
              </button>
            </form>
          </div>

          {/* Feedback list (4 cols) */}
          <div className="md:col-span-4 bg-white p-5 rounded-2xl border border-slate-150 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 flex-wrap gap-2">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider font-mono">Ulasan Terbaru Warga:</span>
              
              {/* Star Filters */}
              <select
                value={feedbackFilter}
                onChange={(e) => setFeedbackFilter(e.target.value)}
                className="px-1.5 py-0.5 bg-slate-50 border border-slate-200 rounded-md text-[10px] font-bold text-slate-600 cursor-pointer focus:outline-none"
              >
                <option value="all">Semua Bintang</option>
                <option value="5">Bintang 5</option>
                <option value="4">Bintang 4</option>
                <option value="3">Bintang 3</option>
              </select>
            </div>

            <div className="space-y-3.5 max-h-[310px] overflow-y-auto pr-1">
              {filteredFeedbacks.length === 0 ? (
                <div className="text-center py-10 space-y-2">
                  <span className="text-[20px] block">🔍</span>
                  <p className="text-[11px] font-medium text-slate-400 font-sans">
                    Tidak ditemukan ulasan dengan rating {feedbackFilter} bintang.
                  </p>
                </div>
              ) : (
                filteredFeedbacks.map((f) => (
                  <div key={f.id} className="p-3 bg-slate-50/70 rounded-xl border border-slate-100 space-y-1.5 text-xs animate-fadeIn">
                    <div className="flex justify-between items-start">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-800 text-[11px]">{f.author}</span>
                          <span className="text-[8.5px] bg-sky-50 text-sky-700 px-1.5 py-0.2 rounded font-mono font-bold border border-sky-100">
                            {f.service}
                          </span>
                        </div>
                        <span className="text-[9px] text-slate-400 font-mono font-bold block">{f.date}</span>
                      </div>

                      <div className="flex gap-0.5 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-3 w-3 ${i < f.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-slate-600 leading-normal text-[11px] font-sans">
                      "{f.comment}"
                    </p>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-200/55 text-[9px]">
                      <span className="font-mono text-slate-400">ID: {f.id}</span>
                      <button 
                        onClick={() => handleLikeFeedback(f.id)}
                        className="flex items-center gap-1 px-1.5 py-0.5 hover:bg-slate-200/60 rounded text-slate-500 hover:text-slate-700 active:scale-95 transition-all font-mono font-bold cursor-pointer"
                        title="Ulasan ini membantu"
                      >
                        <ThumbsUp className="h-3 w-3 text-slate-400 font-bold" />
                        <span>Membantu ({f.likes})</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-2 text-[9px] text-slate-400 font-mono text-center border-t border-slate-100">
              📊 Rata-rata Real-Time IKM bulanan diperbarui dinamis setiap jam 17:00 WIB
            </div>
          </div>

        </div>
      </div>

      {/* SECTION 4: MAPS, GEO-LOCATION & OPERATIONAL CONTACT */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white rounded-2xl border border-slate-850 p-6 shadow-md" id="peta-kontak-darurat">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Map info (left 7 cols) */}
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 bg-slate-800 text-teal-400 rounded-xl shrink-0">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-black uppercase text-white tracking-widest font-mono">Puskemsas Tebet Terpadu</h3>
                <p className="text-[10px] text-slate-400 font-mono leading-none mt-1">Sertifikasi Akreditasi Paripurna Kemenkes RI</p>
              </div>
            </div>

            <div className="text-xs text-slate-305 text-slate-300 font-sans space-y-2 leading-relaxed">
              <p>
                <strong>Koordinat Utama Geografis:</strong> <code className="bg-black/30 text-teal-300 font-bold px-1.5 py-0.5 rounded font-mono text-[11px]">-6.22384, 106.84365</code> (Tebet Barat, Kecamatan Tebet, Kota Jakarta Selatan, DKI Jakarta 12810).
              </p>
              <p>
                Puskesmas terletak strategis di belakang gedung perkantoran Jl. Prof. DR. Soepomo, mudah diakses menggunakan moda transportasi mikrotrans Transjakarta jalur <strong>4B (Dukuh Atas - Manggarai)</strong> turun di halte Tebet Barat atau KRL Commuter Line halte terdekat stasiun Cawang.
              </p>
            </div>

            {/* Quick action triggers */}
            <div className="flex flex-wrap gap-2 pt-2 text-[10.5px] font-mono">
              <a 
                href="https://goo.gl/maps/TebetPuskesmas" 
                target="_blank" 
                rel="noreferrer"
                className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:bg-slate-750 text-teal-300 font-bold rounded-xl border border-slate-700 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                🗺️ Buka Google Maps Rute
              </a>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(PUSKESMAS_PROFILE.address);
                  onShowToast?.("Alamat lengkap Puskesmas Tebet berhasil disalin ke clipboard!", "success", "SALIN ALAMAT");
                }}
                className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:bg-slate-750 text-white font-bold rounded-xl border border-slate-700 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                📋 Salin Alamat Lengkap
              </button>
            </div>
          </div>

          {/* Quick hotline triggers (right 5 cols) */}
          <div className="md:col-span-5 bg-black/40 p-4 rounded-xl border border-slate-800/80 space-y-3 font-mono text-xs">
            <span className="text-[9px] font-black text-slate-450 text-slate-400 uppercase tracking-widest block">Hotline Siaga Jakarta / UGD:</span>
            
            <div className="space-y-2 text-[11px]">
              <div className="flex items-center justify-between p-2 bg-slate-900/50 rounded-lg border border-slate-800 flex-wrap gap-1">
                <span className="text-slate-400">UGD 24 Jam:</span>
                <a href="tel:0218312065" className="text-rose-400 font-extrabold hover:underline">
                  (021) 8312065 📞
                </a>
              </div>
              <div className="flex items-center justify-between p-2 bg-slate-900/50 rounded-lg border border-slate-800 flex-wrap gap-1">
                <span className="text-slate-400">WhatsApp Halo Sapa:</span>
                <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="text-emerald-400 font-extrabold hover:underline">
                  0812-3456-7890 💬
                </a>
              </div>
              <div className="flex items-center justify-between p-2 bg-slate-900/50 rounded-lg border border-slate-800 flex-wrap gap-1">
                <span className="text-slate-400">Panggilan Darurat:</span>
                <span className="text-white font-extrabold bg-rose-600 px-1.5 py-0.5 rounded text-[10px] animate-pulse">
                  🚨 HALO-112
                </span>
              </div>
            </div>

            <p className="text-[9.5px] text-slate-450 text-slate-550 leading-normal text-slate-405 text-slate-400">
              *Talian telepon UGD diprioritaskan bagi rujukan darurat, penjemputan ambulans ibu hamil, dan bencana alam.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
