import React, { useState } from 'react';
import { 
  Camera, 
  Video, 
  Layers, 
  Calendar, 
  PlusCircle, 
  X, 
  MessageSquare, 
  User, 
  Send, 
  Clock, 
  ArrowRight, 
  Play, 
  Share2, 
  Heart, 
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface ActivityComment {
  id: string;
  author: string;
  role: string;
  text: string;
  timestamp: string;
}

interface PuskesmasActivity {
  id: string;
  title: string;
  type: 'foto' | 'video';
  thumbnail: string;
  mediaUrl?: string;
  date: string;
  category: 'Pencegahan Penyakit' | 'Gizi & Anak' | 'Lansia Sehat' | 'Kesehatan Gigi' | 'Safety & K3' | 'Sanitasi Lingkungan';
  coordinator: string;
  description: string;
  views: number;
  likes: number;
  comments: ActivityComment[];
}

const INITIAL_ACTIVITIES: PuskesmasActivity[] = [
  {
    id: 'ACT-01',
    title: 'Pelaksanaan Vaksinasi Booster Komunitas Serentak',
    type: 'foto',
    thumbnail: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80',
    date: '12 Juni 2026',
    category: 'Pencegahan Penyakit',
    coordinator: 'dr. Amalia Lestari',
    description: 'Pelaksanaan pemberian dosis vaksin booster Covid-19 tahap kedua dan ketiga secara massal bagi warga Kelurahan Tebet Barat. Kegiatan berkolaborasi aktif dengan Satgas Covid-19 tingkat kota administrasi Jakarta Selatan, menjangkau lebih dari 350 warga rentan dan pekerja pelayanan publik guna memperkuat tingkat imunitas komunitas di wilayah binaan kerja.',
    views: 247,
    likes: 54,
    comments: [
      { id: 'C-01', author: 'Budi Hartono', role: 'Warga Tebet', text: 'Pelayanan cepat dan ruang tunggu dinilai sangat sejuk. Terima kasih dok!', timestamp: '12 Juni 2026, 14:20' },
      { id: 'C-02', author: 'dr. Pratiwi Handayani', role: 'Kepala Puskesmas', text: 'Apresiasi kepada tim pelaksana imunisasi atas ketertiban sistem sirkulasi antrean.', timestamp: '12 Juni 2026, 17:05' }
    ]
  },
  {
    id: 'ACT-02',
    title: 'Liputan Video Senam Sehat Lansia & Deteksi Dini PTM',
    type: 'video',
    thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format&fit=crop&q=80',
    mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-group-of-elderly-people-doing-yoga-40748-large.mp4',
    date: '08 Juni 2026',
    category: 'Lansia Sehat',
    coordinator: 'Ns. Kartika Sari, S.Kep',
    description: 'Dokumentasi penuh klip video kegiatan rutin mingguan Posyandu Lansia. Dimulai dari senam peregangan sendi kardiovaskular anti-stroke selama 30 menit, dilanjutkan pemeriksaan skrining Penyakit Tidak Menular (PTM) meliputi penimbangan berat badan, cek kadar gula darah acak, asam urat, serta konseling gizi langsung dengan tim nutrisisionis Puskesmas.',
    views: 489,
    likes: 122,
    comments: [
      { id: 'C-03', author: 'Siti Aminah', role: 'Kader Posyandu', text: 'Nenek saya sangat senang ikut senam ini, tidurnya jadi lebih nyenyak malam harinya.', timestamp: '08 Juni 2026, 11:30' }
    ]
  },
  {
    id: 'ACT-03',
    title: 'Penyuluhan Gizi Balita & Penimbangan Serentak Cegah Stunting',
    type: 'foto',
    thumbnail: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&fit=crop&q=80',
    date: '10 Juni 2026',
    category: 'Gizi & Anak',
    coordinator: 'Siti Rahmah, J.K',
    description: 'Aksi kolaborasi kader kesehatan desa mendampingi bidan koordinator mendeteksi potensi stunting bagi anak di bawah lima tahun. Kegiatan meliputi pengukuran tinggi badan, konseling laktasi eksklusif bagi ibu menyusui, demonstrasi memasak bubur padat nutrisi tinggi protein hewani berbasis bahan pangan lokal yang mudah diperoleh.',
    views: 184,
    likes: 39,
    comments: []
  },
  {
    id: 'ACT-04',
    title: 'Inspeksi Sarana Sanitasi Lingkungan & Pemberantasan Jentik DBD',
    type: 'foto',
    thumbnail: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=800&auto=format&fit=crop&q=80',
    date: '05 Juni 2026',
    category: 'Sanitasi Lingkungan',
    coordinator: 'Siti Rahmah, J.K',
    description: 'Kegiatan lapangan tim Kesehatan Lingkungan (Kesling) dalam mengaudit kualitas pasokan air bersih dan kebersihan saluran terbuka warga. Dilaksanakan bersamaan dengan pembagian obat Abate gratis serta sosialisasi 3M Plus guna menekan laju perkembangan kasus demam berdarah di lingkungan permukiman padat penduduk.',
    views: 132,
    likes: 22,
    comments: []
  },
  {
    id: 'ACT-05',
    title: 'Simulasi Evakuasi Simulatif Bencana & Penyelamatan Pasien UGD',
    type: 'video',
    thumbnail: 'https://images.unsplash.com/photo-1599707367072-cd6adb2bc375?w=800&auto=format&fit=crop&q=80',
    mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-firefighter-putting-out-a-controlled-fire-31298-large.mp4',
    date: '02 Juni 2026',
    category: 'Safety & K3',
    coordinator: 'dr. Henry Wijaya',
    description: 'Uji kesiapan berkala sistem proteksi kebakaran gedung bertingkat Puskesmas Tebet. Melibatkan skenario darurat evakuasi pasien dari ruang rawat inap UGD 24 Jam dengan melatih kesigapan tim medis dalam pembagian peran pembawa tandu, pengaman rekam medis digital, hingga koordinasi rujukan ke rumah sakit rujukan tipe-B terdekat.',
    views: 310,
    likes: 84,
    comments: [
      { id: 'C-04', author: 'Damkar Tebet', role: 'Instruktur K3', text: 'Respon sirkulasi evakuasi di bawah 5 menit. Sangat luar biasa responsif!', timestamp: '02 Juni 2026, 16:45' }
    ]
  },
  {
    id: 'ACT-06',
    title: 'Penyuluhan Kesehatan Gigi Sejak Dini di SD Tebet 01',
    type: 'foto',
    thumbnail: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800&auto=format&fit=crop&q=80',
    date: '28 Mei 2026',
    category: 'Kesehatan Gigi',
    coordinator: 'drg. Budi Santoso',
    description: 'Kunjungan rutin program usaha kesehatan gigi sekolah (UKGS). Anak-anak diberikan pemahaman interaktif mengenai bahaya plak sisa makanan manis, simulasi menyikat gigi secara benar menggunakan model rahang gigi tiruan, serta pembagian pasta gigi khusus berkandungan fluoride tinggi secara cuma-cuma.',
    views: 195,
    likes: 41,
    comments: []
  }
];

interface KegiatanTabProps {
  onShowToast?: (message: string, type: 'success' | 'error' | 'info', title?: string) => void;
}

export default function KegiatanTab({ onShowToast }: KegiatanTabProps) {
  const [activities, setActivities] = useState<PuskesmasActivity[]>(INITIAL_ACTIVITIES);
  const [activeFilter, setActiveFilter] = useState<'semua' | 'foto' | 'video'>('semua');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [selectedActivity, setSelectedActivity] = useState<PuskesmasActivity | null>(null);
  
  // Comment states
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  
  // State for reporting form
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<'foto' | 'video'>('foto');
  const [newCategory, setNewCategory] = useState<PuskesmasActivity['category']>('Pencegahan Penyakit');
  const [newCoordinator, setNewCoordinator] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newThumbnail, setNewThumbnail] = useState('');
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Filter Categories list
  const categoriesList = ['Semua', 'Pencegahan Penyakit', 'Gizi & Anak', 'Lansia Sehat', 'Kesehatan Gigi', 'Safety & K3', 'Sanitasi Lingkungan'];

  // Handle Likes increments
  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActivities(prev => prev.map(act => {
      if (act.id === id) {
        return { ...act, likes: act.likes + 1 };
      }
      return act;
    }));
    
    // If selected is open, update current selected in state as well
    if (selectedActivity && selectedActivity.id === id) {
      setSelectedActivity(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
    }
    onShowToast?.("Anda menyukai dokumentasi kegiatan ini.", "info", "KEGIATAN DISUKAI");
  };

  // Filter activities
  const filteredActivities = activities.filter(act => {
    const matchesType = activeFilter === 'semua' || act.type === activeFilter;
    const matchesCat = selectedCategory === 'Semua' || act.category === selectedCategory;
    return matchesType && matchesCat;
  });

  // Handle Comment Submission
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim() || !selectedActivity) {
      onShowToast?.("Harap lengkapi nama dan isi komentar Anda terlebih dahulu.", "error", "KOMENTAR GAGAL");
      return;
    }

    const newComment: ActivityComment = {
      id: `C-${Date.now()}`,
      author: commentName.trim(),
      role: 'Warga / Pengunjung',
      text: commentText.trim(),
      timestamp: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }) + ', ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    const updatedActivities = activities.map(act => {
      if (act.id === selectedActivity.id) {
        const updatedComments = [...act.comments, newComment];
        return { ...act, comments: updatedComments };
      }
      return act;
    });

    setActivities(updatedActivities);
    setSelectedActivity(prev => prev ? { ...prev, comments: [...prev.comments, newComment] } : null);
    onShowToast?.("Komentar Anda berhasil dikirim!", "success", "KOMENTAR BERHASIL");
    setCommentText('');
    setCommentName('');
  };

  // Submit Activity Report
  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim() || !newCoordinator.trim()) {
      onShowToast?.("Harap isi seluruh formulir laporan kegiatan dengan benar.", "error", "DOKUMENTASI GAGAL");
      return;
    }

    // Use default Unsplash images if empty based on category
    let finalThumb = newThumbnail.trim();
    if (!finalThumb) {
      const categoryImages: Record<string, string> = {
        'Pencegahan Penyakit': 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80',
        'Gizi & Anak': 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop&q=80',
        'Lansia Sehat': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format&fit=crop&q=80',
        'Kesehatan Gigi': 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800&auto=format&fit=crop&q=80',
        'Safety & K3': 'https://images.unsplash.com/photo-1599707367072-cd6adb2bc375?w=800&auto=format&fit=crop&q=80',
        'Sanitasi Lingkungan': 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=800&auto=format&fit=crop&q=80'
      };
      finalThumb = categoryImages[newCategory] || 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80';
    }

    // Default sample video if video type has empty video Url
    let finalVideo = newType === 'video' 
      ? (newMediaUrl.trim() || 'https://assets.mixkit.co/videos/preview/mixkit-group-of-elderly-people-doing-yoga-40748-large.mp4')
      : undefined;

    const added: PuskesmasActivity = {
      id: `ACT-${String(activities.length + 1).padStart(2, '0')}`,
      title: newTitle.trim(),
      type: newType,
      thumbnail: finalThumb,
      mediaUrl: finalVideo,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      category: newCategory,
      coordinator: newCoordinator.trim(),
      description: newDesc.trim(),
      views: 1,
      likes: 0,
      comments: []
    };

    setActivities([added, ...activities]);
    onShowToast?.(`Kegiatan "${added.title}" berhasil didokumentasikan ke sistem!`, "success", "DOKUMENTASI SUKSES");
    
    // Clear Form & Trigger success toast
    setNewTitle('');
    setNewDesc('');
    setNewCoordinator('');
    setNewThumbnail('');
    setNewMediaUrl('');
    setShowForm(false);
    
    setSuccessToast(`Kegiatan "${added.title}" berhasil didokumentasikan ke sistem portal!`);
    setTimeout(() => setSuccessToast(null), 5000);
  };

  return (
    <div className="space-y-6" id="kegiatan-container">
      
      {/* Top Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 md:p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 bg-rose-50 text-rose-700 text-[10px] font-black uppercase rounded-lg border border-rose-100 tracking-wider font-mono">
              Galeri Dokumentasi
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] text-slate-400 font-mono">Live Sync</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight mt-1.5">
            Aktivitas & Kegiatan Puskesmas
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Transparansi penuh rekam dokumentasi, aksi penyuluhan lapangan, dan kegiatan preventif terintegrasi.
          </p>
        </div>
        
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer whitespace-nowrap md:self-center"
        >
          {showForm ? <X className="h-4.5 w-4.5" /> : <PlusCircle className="h-4.5 w-4.5" />}
          {showForm ? 'Batal Tambah' : 'Lapor Kegiatan Baru'}
        </button>
      </div>

      {/* Success Success feedback */}
      {successToast && (
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-center gap-3 animate-fadeIn text-xs text-emerald-800 font-medium">
          <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Write Activity Form Block */}
      {showForm && (
        <div className="bg-white rounded-2xl border-2 border-teal-500 p-5 md:p-6 shadow-md animate-scaleUp">
          <div className="flex items-center gap-2 mb-4">
            <span className="p-1.5 bg-teal-50 text-teal-600 rounded-lg shrink-0">
              <Camera className="h-4.5 w-4.5" />
            </span>
            <div>
              <h3 className="text-sm font-black text-slate-800 leading-tight">Dokumentasikan File Kegiatan Baru</h3>
              <p className="text-[10px] text-slate-400 font-mono">Otentikasi Staf Medis Terverifikasi</p>
            </div>
          </div>

          <form onSubmit={handleAddActivity} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700">
            <div className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide font-mono mb-1">Judul Kegiatan Utama *</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: Kampanye Stop Buang Air Besar Sembarangan (STBM) RW 02"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500 text-xs font-semibold"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide font-mono mb-1">Tipe Media *</label>
                  <select 
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as 'foto' | 'video')}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500 text-xs font-bold text-slate-705"
                  >
                    <option value="foto">📷 Foto Dokumentasi</option>
                    <option value="video">🎥 Video Liputan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide font-mono mb-1">Kategori Kegiatan *</label>
                  <select 
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as PuskesmasActivity['category'])}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500 text-xs font-bold text-slate-705"
                  >
                    <option value="Pencegahan Penyakit">Pencegahan Penyakit</option>
                    <option value="Gizi & Anak">Gizi & Anak</option>
                    <option value="Lansia Sehat">Lansia Sehat</option>
                    <option value="Kesehatan Gigi">Kesehatan Gigi</option>
                    <option value="Safety & K3">Safety & K3</option>
                    <option value="Sanitasi Lingkungan">Sanitasi Lingkungan</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide font-mono mb-1">Koordinator Kegiatan *</label>
                <input 
                  type="text" 
                  value={newCoordinator}
                  onChange={(e) => setNewCoordinator(e.target.value)}
                  placeholder="Nama & Gelar Koordinator (dr. Amalia Lestari, dsb.)"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500 text-xs font-semibold"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide font-mono mb-1">URL Cover / Foto Utama (Opsional)</label>
                <input 
                  type="url" 
                  value={newThumbnail}
                  onChange={(e) => setNewThumbnail(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-... (atau kosongkan untuk default)"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500 text-xs font-mono"
                />
              </div>
            </div>

            <div className="space-y-3.5 flex flex-col justify-between">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide font-mono mb-1">Uraian / Deskripsi Lengkap Kegiatan *</label>
                <textarea 
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={4}
                  placeholder="Tulis kronologi atau deskripsi rincian keberhasilan pelaksanaan kegiatan puskesmas primer..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500 text-xs font-semibold leading-relaxed shrink-0"
                  required
                />
              </div>

              {newType === 'video' && (
                <div className="animate-fadeIn">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide font-mono mb-1">URL Berkas Video (.mp4 / video stream) *</label>
                  <input 
                    type="url" 
                    value={newMediaUrl}
                    onChange={(e) => setNewMediaUrl(e.target.value)}
                    placeholder="https://assets.mixkit.co/videos/... (.mp4)"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500 text-xs font-mono font-bold text-indigo-700"
                    required={newType === 'video'}
                  />
                </div>
              )}

              <div className="pt-2 flex gap-2 self-end w-full">
                <button 
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="w-1/3 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl font-bold transition-all text-slate-600 cursor-pointer text-center"
                >
                  Batalkan
                </button>
                <button 
                  type="submit"
                  className="w-2/3 px-4 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer text-center"
                >
                  Kirim Dokumentasi Resmi
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* FILTER BUTTONS ROW */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white px-5 py-4 rounded-2xl border border-slate-100 shadow-sm text-xs">
        
        {/* Media Type filters */}
        <div className="flex items-center bg-slate-50 p-1.5 rounded-xl border border-slate-200 self-start">
          <button 
            onClick={() => setActiveFilter('semua')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold transition-all cursor-pointer ${
              activeFilter === 'semua' ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Layers className="h-3.5 w-3.5 shrink-0" /> Semua Media
          </button>
          <button 
            onClick={() => setActiveFilter('foto')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold transition-all cursor-pointer ${
              activeFilter === 'foto' ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Camera className="h-3.5 w-3.5 shrink-0 text-amber-500" /> Foto ({activities.filter(a => a.type === 'foto').length})
          </button>
          <button 
            onClick={() => setActiveFilter('video')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold transition-all cursor-pointer ${
              activeFilter === 'video' ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Video className="h-3.5 w-3.5 shrink-0 text-indigo-500" /> Video ({activities.filter(a => a.type === 'video').length})
          </button>
        </div>

        {/* Category filters Dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wide font-mono hidden md:inline">Kategori Kegiatan:</span>
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 outline-none rounded-xl font-bold text-slate-600 focus:border-teal-400 max-w-xs cursor-pointer text-xs"
          >
            {categoriesList.map((cat, i) => (
              <option key={i} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ACTIVITIES TILES GRID */}
      {filteredActivities.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 border border-slate-100 shadow-sm text-center">
          <AlertCircle className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <h4 className="font-bold text-slate-750">Tidak Ada Kegiatan Ditemukan</h4>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Gunakan filter media tipe atau ganti kategori lainnya untuk mencari arsip dokumentasi puskesmas.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="kegiatan-grid-cards">
          {filteredActivities.map((act) => (
            <div 
              key={act.id}
              onClick={() => setSelectedActivity(act)}
              className="bg-white rounded-2xl border border-slate-150 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 group cursor-pointer flex flex-col justify-between hover:border-teal-400"
            >
              {/* Media Preview Container */}
              <div className="relative h-48 bg-slate-900 overflow-hidden shrink-0">
                <img 
                  src={act.thumbnail} 
                  alt={act.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />

                {/* Dark overlay with playback icon for videos */}
                {act.type === 'video' && (
                  <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/25 flex items-center justify-center transition-all">
                    <span className="p-3 bg-white/95 backdrop-blur shadow-lg text-indigo-600 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </span>
                  </div>
                )}

                {/* Categories and types floating tags */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider font-mono self-start shadow-sm flex items-center gap-1 bg-white/90 backdrop-blur ${
                    act.type === 'video' ? 'text-indigo-700' : 'text-amber-700'
                  }`}>
                    {act.type === 'video' ? <Video className="h-2.5 w-2.5" /> : <Camera className="h-2.5 w-2.5" />}
                    {act.type.toUpperCase()}
                  </span>
                  
                  <span className="px-2 py-0.5 bg-black/60 backdrop-blur rounded text-[9px] font-bold text-white tracking-wide">
                    {act.category}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 font-mono text-[9px] text-white bg-black/50 backdrop-blur px-2.5 py-0.5 rounded">
                  {act.date}
                </div>
              </div>

              {/* Text Info Box */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-800 leading-snug line-clamp-2 uppercase tracking-wide group-hover:text-teal-700 transition-colors">
                    {act.title}
                  </h4>
                  <p className="text-[11px] text-slate-450 text-slate-400 font-sans mt-2 line-clamp-2 leading-relaxed">
                    {act.description}
                  </p>
                </div>

                {/* Reactions bottom information */}
                <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span className="font-semibold block truncate max-w-[130px]" title={`PJ: ${act.coordinator}`}>
                    👤 PJ: {act.coordinator}
                  </span>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <button 
                      onClick={(e) => handleLike(act.id, e)}
                      className="flex items-center gap-1 hover:text-rose-500 font-semibold cursor-pointer py-1 px-1.5 rounded hover:bg-slate-50 transition-colors"
                      title="Sukai Berkas"
                    >
                      <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 animate-pulse" /> {act.likes}
                    </button>
                    <span className="flex items-center gap-1 font-semibold">
                      <MessageSquare className="h-3.5 w-3.5 text-slate-300" /> {act.comments.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* RICH MULTIMEDIA DETAIL MODAL OVERLAY */}
      {selectedActivity && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
          id="activity-detail-modal"
          onClick={() => setSelectedActivity(null)}
        >
          <div 
            className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[85vh] md:max-h-[90vh] text-xs text-slate-700 animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Media player container (fixed shrink-0) */}
            <div className="relative bg-slate-900 border-b border-slate-800 shrink-0 select-none">
              
              <button 
                onClick={() => setSelectedActivity(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/85 active:bg-black rounded-full text-white/95 hover:text-white transition-all cursor-pointer z-20"
                title="Tutup Detil"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              {selectedActivity.type === 'video' && selectedActivity.mediaUrl ? (
                // Full functioning custom HTML5 Video element.
                <div className="relative w-full aspect-video max-h-[250px] md:max-h-[350px] flex items-center justify-center overflow-hidden bg-black">
                  <video 
                    src={selectedActivity.mediaUrl}
                    controls
                    autoPlay
                    muted
                    loop
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <div className="w-full aspect-video max-h-[250px] md:max-h-[350px] overflow-hidden bg-slate-950">
                  <img 
                    src={selectedActivity.thumbnail} 
                    alt={selectedActivity.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              )}

              {/* Floating banner metadata */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 flex flex-wrap items-center justify-between text-white font-mono gap-2 pointer-events-none">
                <span className="text-[10px] font-black uppercase tracking-wider bg-indigo-600 px-2.5 py-0.5 rounded-lg flex items-center gap-1.5 shadow">
                  {selectedActivity.type === 'video' ? <Video className="h-3 w-3" /> : <Camera className="h-3 w-3" />}
                  {selectedActivity.type}
                </span>

                <div className="flex gap-4 text-[10px] text-slate-300">
                  <span>📅 {selectedActivity.date}</span>
                  <span>📍 {selectedActivity.category}</span>
                </div>
              </div>

            </div>

            {/* Scrollable details and feedback block */}
            <div className="overflow-y-auto flex-1 p-5 md:p-8 space-y-6">
              
              {/* Header Title & Specs */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg font-mono text-[10px] font-black tracking-wider uppercase border border-slate-200">
                    ID: {selectedActivity.id}
                  </span>
                  <span className="px-2.5 py-1 bg-slate-100 text-indigo-700 rounded-lg font-bold text-[10px]">
                    PIC: {selectedActivity.coordinator}
                  </span>
                </div>
                
                <h3 className="text-base md:text-lg font-black text-slate-800 uppercase tracking-wide leading-snug">
                  {selectedActivity.title}
                </h3>
              </div>

              {/* Exhaustive Description */}
              <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-150 relative">
                <p className="text-slate-600 leading-relaxed font-sans text-xs whitespace-pre-line">
                  {selectedActivity.description}
                </p>
              </div>

              {/* Feedback and citizen commenting section */}
              <div className="pt-4 border-t border-slate-100 space-y-4">
                
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-slate-800 text-xs font-mono uppercase pb-1 flex items-center gap-1.5 tracking-wider">
                    <MessageSquare className="h-4.5 w-4.5 text-teal-600" /> Kolom Feedback & Komentar ({selectedActivity.comments.length})
                  </h4>

                  <button 
                    onClick={(e) => handleLike(selectedActivity.id, e)}
                    className="flex items-center gap-1.5 text-xs text-rose-600 hover:text-rose-700 font-extrabold py-1 px-2.5 bg-rose-50 hover:bg-rose-100 rounded-xl transition-all cursor-pointer shadow-sm"
                  >
                    <Heart className="h-4 w-4 fill-rose-600" /> Suka ({selectedActivity.likes})
                  </button>
                </div>

                {/* Comments List */}
                <div className="space-y-3 max-h-[180px] overflow-y-auto pr-1">
                  {selectedActivity.comments.length === 0 ? (
                    <p className="text-[11px] text-slate-400 font-mono italic p-3 text-center bg-slate-25/50 rounded-xl border border-dashed border-slate-100">
                      Belum ada komentar warga. Jadilah yang pertama memberikan masukan membangun!
                    </p>
                  ) : (
                    selectedActivity.comments.map((comment) => (
                      <div key={comment.id} className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex gap-3 items-start animate-fadeIn">
                        <div className="p-1.5 bg-slate-200 rounded-lg text-slate-500 mt-0.5">
                          <User className="h-3.5 w-3.5" />
                        </div>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center justify-between">
                            <h5 className="font-black text-slate-800 text-[11px] leading-none truncate">{comment.author}</h5>
                            <span className="text-[9px] text-slate-400 font-mono font-bold flex items-center gap-1">
                              <Clock className="h-2.5 w-2.5" /> {comment.timestamp}
                            </span>
                          </div>
                          <span className="inline-block text-[9px] font-bold text-teal-700 bg-teal-50 px-1.5 py-0.2 rounded leading-none">
                            {comment.role}
                          </span>
                          <p className="text-[11px] text-slate-600 font-sans leading-relaxed pt-1">
                            {comment.text}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Submmit comment form */}
                <form onSubmit={handleAddComment} className="bg-slate-50 p-3.5 rounded-2xl border border-slate-150 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <input 
                        type="text"
                        value={commentName}
                        onChange={(e) => setCommentName(e.target.value)}
                        placeholder="Nama Lengkap Anda..."
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-400 text-[11px] font-semibold"
                        required
                      />
                    </div>
                    <div className="font-mono text-[10px] text-slate-400 flex items-center px-1">
                      🔒 Koneksi dilindungi SSL 256-bit Dinas Jakarta
                    </div>
                  </div>

                  <div className="flex gap-2.5 items-center">
                    <input 
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Tulis tanggapan atau saran positif mengenai kegiatan ini..."
                      className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-400 text-[11px] font-semibold"
                      required
                    />
                    <button 
                      type="submit"
                      className="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm hover:shadow shrink-0 transition-all cursor-pointer flex items-center justify-center gap-1 text-[11px] font-bold"
                    >
                      <Send className="h-3.5 w-3.5" /> Kirim
                    </button>
                  </div>
                </form>

              </div>

            </div>

            {/* Modal actions footer (Fixed shrink-0) */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex flex-wrap justify-between items-center gap-3 shrink-0">
              <span className="text-[10px] text-slate-400 font-mono">Arsip Puskesmas Tebet • Tersegel Hash</span>
              <button 
                onClick={() => setSelectedActivity(null)}
                className="px-4.5 py-2 bg-slate-250 hover:bg-slate-300 md:bg-slate-200 hover:md:bg-slate-250 text-slate-700 rounded-xl font-bold transition-all cursor-pointer text-xs"
              >
                Kembali Ke Galeri
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
