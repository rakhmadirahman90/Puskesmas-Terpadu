import React, { useState } from 'react';
import { Staff } from '../types';
import { PUSKESMAS_PROFILE, INITIAL_STAFF, PROGRAMS } from '../data';
import { 
  Users, 
  Search, 
  PlusCircle, 
  Award, 
  Target, 
  Landmark, 
  ShieldCheck, 
  Heart, 
  UserPlus, 
  PhoneCall, 
  Mail, 
  Calendar, 
  Sparkles, 
  X, 
  Briefcase, 
  GraduationCap, 
  Clock3, 
  Stethoscope, 
  BadgeCheck, 
  FileCheck,
  SendHorizontal
} from 'lucide-react';

interface ProfilTabProps {
  onShowToast?: (message: string, type: 'success' | 'error' | 'info', title?: string) => void;
}

export default function ProfilTab({ onShowToast }: ProfilTabProps) {
  const [staffList, setStaffList] = useState<Staff[]>(INITIAL_STAFF);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('Semua');
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);

  // New staff form states
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStaff, setNewStaff] = useState({
    name: '',
    role: 'Dokter Umum',
    specialization: '',
    status: 'Aktif' as const
  });

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaff.name || !newStaff.specialization) {
      onShowToast?.("Harap isi seluruh field nama dan spesialisasi dengan benar.", "error", "REGISTRASI GAGAL");
      return;
    }

    const isFemale = newStaff.name.toLowerCase().includes('ibu') || 
                     newStaff.name.toLowerCase().includes('dr. farida') || 
                     newStaff.name.toLowerCase().includes('siti') || 
                     newStaff.name.toLowerCase().includes('ns.') || 
                     newStaff.name.toLowerCase().includes('widya') || 
                     Math.random() > 0.5;
    
    const randomFImages = [
      'https://images.unsplash.com/photo-1594824813573-246434de83fb?w=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&fit=crop&q=80'
    ];
    const randomMImages = [
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&fit=crop&q=80'
    ];
    const defaultImage = isFemale 
      ? randomFImages[Math.floor(Math.random() * randomFImages.length)]
      : randomMImages[Math.floor(Math.random() * randomMImages.length)];

    const idSuffix = String(staffList.length + 1).padStart(2, '0');
    const added: Staff = {
      id: `ST-${idSuffix}`,
      name: newStaff.name,
      role: newStaff.role,
      specialization: newStaff.specialization,
      status: newStaff.status,
      image: defaultImage,
      nip: '19' + Math.floor(70 + Math.random() * 25) + String(Math.floor(10 + Math.random() * 2)).padStart(2, '0') + String(Math.floor(10 + Math.random() * 18)).padStart(2, '0') + ' 200' + Math.floor(Math.random() * 9) + '0' + Math.floor(Math.random() * 2) + ' ' + Math.floor(Math.random() * 2) + ' 00' + Math.floor(Math.random() * 9),
      strNumber: '32.' + Math.floor(1 + Math.random() * 9) + '.' + Math.floor(1 + Math.random() * 9) + '.' + Math.floor(100 + Math.random() * 800) + '.' + Math.floor(1 + Math.random() * 9) + '.' + Math.floor(10 + Math.random() * 10) + '.' + Math.floor(100000 + Math.random() * 800000),
      education: newStaff.role.includes('Dokter') ? 'Profesi Dokter - Kedokteran Universitas Gadjah Mada (UGM)' : 'Ners Keperawatan - Universitas Diponegoro (UNDIP)',
      schedule: 'Senin - Jumat: 08:00 - 15:00 WIB',
      email: newStaff.name.toLowerCase().replace(/[^a-z]/g, '') + '@jakarta.go.id',
      phone: '0812-' + Math.floor(1000 + Math.random() * 9000) + '-' + Math.floor(1000 + Math.random() * 9000),
      skills: ['Pelayanan Primer', 'Asuhan Medis Terintegrasi', 'Standardized Clinical Flow'],
      bio: `Praktisi kesehatan berdedikasi tinggi yang melayani dengan tulus di bidang spesialisasi ${newStaff.specialization} Puskesmas Tebet Barat Terpadu.`
    };

    setStaffList([...staffList, added]);
    onShowToast?.(`Tenant medis "${newStaff.name}" berhasil didaftarkan di sistem.`, "success", "REGISTRASI BERHASIL");
    setNewStaff({
      name: '',
      role: 'Dokter Umum',
      specialization: '',
      status: 'Aktif'
    });
    setShowAddForm(false);
  };

  const filteredStaff = staffList.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = roleFilter === 'Semua' || 
                          s.role.toLowerCase().includes(roleFilter.toLowerCase()) || 
                          (roleFilter === 'Dokter' && s.role.toLowerCase().includes('dokter')) ||
                          (roleFilter === 'Perawat' && s.role.toLowerCase().includes('perawat')) ||
                          (roleFilter === 'Bidan' && s.role.toLowerCase().includes('bidan')) ||
                          (roleFilter === 'Apoteker' && s.role.toLowerCase().includes('apoteker'));
    return matchesSearch && matchesFilter;
  });

  const programIconsMap: Record<string, React.ReactNode> = {
    'Baby': <span className="p-3.5 bg-sky-100 text-sky-700 rounded-xl font-bold">👶</span>,
    'HeartPulse': <span className="p-3.5 bg-rose-100 text-rose-700 rounded-xl font-bold">❤️</span>,
    'ShieldAlert': <span className="p-3.5 bg-red-100 text-red-700 rounded-xl font-bold">🛡️</span>,
    'Droplet': <span className="p-3.5 bg-blue-100 text-blue-700 rounded-xl font-bold">💧</span>,
    'BrainCircuit': <span className="p-3.5 bg-emerald-100 text-emerald-700 rounded-xl font-bold">🧠</span>,
  };

  const roles = ['Semua', 'Dokter', 'Perawat', 'Bidan', 'Apoteker', 'Manajemen'];

  // Calculate statistics
  const totalStaff = staffList.length;
  const activeStaff = staffList.filter(s => s.status === 'Aktif').length;
  const dutyStaff = staffList.filter(s => s.status === 'Piket').length;

  return (
    <div className="space-y-8" id="profile-tab-container">
      
      {/* 1. Puskesmas Identity Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-teal-50 text-teal-700 rounded-xl">
                <Landmark className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs text-slate-400 font-mono tracking-wider">KODE REGISTRASI: {PUSKESMAS_PROFILE.code}</span>
                <h2 className="text-xl font-bold text-slate-800">{PUSKESMAS_PROFILE.name}</h2>
              </div>
            </div>
            
            <p className="text-slate-600 text-sm leading-relaxed">
              Selamat datang di Portal Digital Resmi {PUSKESMAS_PROFILE.name}. Kami berkomitmen untuk menyajikan 
              pelayanan kesehatan primer yang komparatif, transparan, terpadu, serta terakreditasi tingkat Paripurna 
              oleh Kementerian Kesehatan RI. Akses seluruh kebutuhan administrasi, antrean, dan rekam medis digital dalam satu genggaman.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <PhoneCall className="h-5 w-5 text-teal-600 shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-400 font-mono">TELPON / FAX</p>
                  <p className="text-xs font-semibold text-slate-700">{PUSKESMAS_PROFILE.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <Mail className="h-5 w-5 text-teal-600 shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-400 font-mono">SURAT ELEKTRONIK</p>
                  <p className="text-xs font-semibold text-slate-700">{PUSKESMAS_PROFILE.email}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-emerald-600 font-medium text-xs">
              <ShieldCheck className="h-4 w-4" />
                Standar Akreditasi UU Kesehatan RI No. 17 Tahun 2023
            </div>
            <span className="text-xs bg-teal-50 text-teal-700 font-semibold px-2.5 py-1 rounded-lg">
              Satu Jaringan Dinas Kesehatan DKI
            </span>
          </div>
        </div>

        {/* Operating Hours Card */}
        <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-6 border border-teal-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-teal-800 font-bold text-base mb-4">
              <Calendar className="h-5 w-5 text-teal-700" />
              Jam Operasional Layanan
            </div>
            
            <div className="space-y-3.5 text-xs text-slate-700">
              <div className="p-3 bg-white/70 rounded-xl border border-teal-200/40">
                <p className="font-semibold text-teal-800 mb-0.5">Hari Kerja Utama</p>
                <p>{PUSKESMAS_PROFILE.operatingHours.weekday}</p>
              </div>
              <div className="p-3 bg-white/70 rounded-xl border border-teal-200/40">
                <p className="font-semibold text-teal-800 mb-0.5">Sore & Sabtu</p>
                <p>{PUSKESMAS_PROFILE.operatingHours.saturday}</p>
              </div>
              <div className="p-3 bg-teal-900 text-teal-50 rounded-xl">
                <p className="font-semibold text-emerald-400 mb-0.5">Unit Gawat Darurat (UGD)</p>
                <p className="font-bold">{PUSKESMAS_PROFILE.operatingHours.ugd}</p>
              </div>
            </div>
          </div>

          <p className="text-[10px] text-teal-700 font-mono mt-4 pt-2 border-t border-teal-200/40 text-center">
            *Pendaftaran loket offline ditutup 30 menit sebelum jam operasional berakhir.
          </p>
        </div>

      </div>

      {/* 2. Visi & Misi */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-gradient-to-r from-slate-900 to-teal-950 text-white rounded-3xl p-6 md:p-8 shadow-md border border-slate-800">
        <div className="md:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-mono font-bold tracking-wider uppercase border border-emerald-500/30">
            <Award className="h-3.5 w-3.5" /> Arah Kebijakan
          </div>
          <h3 className="text-2xl font-bold tracking-tight">Visi Layanan Kami</h3>
          <p className="text-slate-200 italic font-light text-base leading-relaxed">
            &ldquo;{PUSKESMAS_PROFILE.vision}&rdquo;
          </p>
          <div className="p-4 bg-teal-900/40 rounded-2xl border border-teal-800 text-teal-200 text-xs leading-relaxed flex items-start gap-2.5">
            <Sparkles className="h-5 w-5 text-emerald-400 shrink-0" />
            Integrasi Cloud SatuSehat memproses rekam medis digital nasional secara instan demi peningkatan mutu keselamatan klinis Anda.
          </div>
        </div>

        <div className="md:col-span-1 hidden md:flex items-center justify-center">
          <div className="h-full w-px bg-slate-800"></div>
        </div>

        <div className="md:col-span-6 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-xs font-mono font-bold tracking-wider uppercase border border-teal-500/30">
            <Target className="h-3.5 w-3.5" /> Rencana Strategis
          </div>
          <h3 className="text-xl font-bold">Misi Puskesmas Tebet</h3>
          <ul className="space-y-3.5 text-xs text-slate-300">
            {PUSKESMAS_PROFILE.mission.map((m, idx) => (
              <li key={idx} className="flex gap-3 items-start">
                <span className="flex items-center justify-center font-bold bg-teal-850 text-emerald-300 border border-teal-700/60 h-6 w-6 rounded-lg text-[11px] shrink-0 font-mono mt-0.5">
                  0{idx + 1}
                </span>
                <span className="leading-relaxed">{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3. Program Puskesmas */}
      <div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6" id="program-header">
          <div>
            <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
              <Heart className="h-5 w-5 text-emerald-650 text-teal-650" />
              Program Kerja Unggulan Terpadu
            </h2>
            <p className="text-slate-450 text-xs">Implementasi program preventif dan promotif kesehatan lingkungan masyarakat Tebet.</p>
          </div>
          <span className="text-xs font-mono font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/50 px-3 py-1.5 rounded-full">
            5 Program Standar Aktif
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMS.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-extrabold tracking-wider bg-slate-150 uppercase px-2.5 py-0.5 rounded-md text-slate-500">
                    {p.category}
                  </span>
                  <span className="text-[10px] text-slate-350 font-mono font-semibold">{p.id}</span>
                </div>
                
                <div className="flex gap-3">
                  <div className="shrink-0 transition-transform group-hover:scale-105 duration-300">
                    {programIconsMap[p.icon] || <span className="p-3.5 bg-slate-100 rounded-xl">📍</span>}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 line-clamp-1 group-hover:text-teal-700 transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-3 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100/60 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Sasaran: Balita, Remaja, Lansia</span>
                <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">Rutin</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Ketenagaan & Staffing */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
              <Users className="h-5 w-5 text-teal-650" />
              Ketenagaan & Jadwal Pelayanan Medis
            </h2>
            <p className="text-slate-450 text-xs">Struktur kepengurusan medis, paramedis, dan personil piket pendukung kesehatan.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto" id="staff-filter-section">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text"
                placeholder="Cari nama atau spesialisasi..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:border-teal-600 w-full sm:w-60 transition-colors bg-white font-medium text-slate-800"
              />
            </div>

            <div className="flex gap-2">
              <select 
                value={roleFilter}
                onChange={e => setRoleFilter(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:border-teal-600 font-medium text-slate-700 bg-white"
              >
                {roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>

              <button 
                onClick={() => setShowAddForm(!showAddForm)}
                className="px-3 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm ml-auto cursor-pointer"
              >
                <PlusCircle className="h-4 w-4" /> Tambah Staff
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Ketenagaan Mini */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-[10px] font-mono tracking-wider uppercase">PNS/Dokter/Penyelia</p>
              <h4 className="text-xl font-extrabold text-slate-800 mt-1">{totalStaff} Personil</h4>
            </div>
            <Users className="h-8 w-8 text-indigo-400 bg-indigo-50 p-1.5 rounded-lg" />
          </div>
          <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-[10px] font-mono tracking-wider uppercase">Hadir / Bertugas</p>
              <h4 className="text-xl font-extrabold text-emerald-600 mt-1">{activeStaff} Aktif</h4>
            </div>
            <div className="h-8 w-8 text-emerald-500 bg-emerald-50 p-1.5 rounded-lg flex items-center justify-center font-bold text-xs">●</div>
          </div>
          <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-[10px] font-mono tracking-wider uppercase">Piket UGD & Apotek</p>
              <h4 className="text-xl font-extrabold text-amber-600 mt-1">{dutyStaff} Piket</h4>
            </div>
            <div className="h-8 w-8 text-amber-500 bg-amber-50 p-1.5 rounded-lg flex items-center justify-center font-bold text-xs">⚡</div>
          </div>
        </div>

        {/* Add Staff Drawer / Modal */}
        {showAddForm && (
          <form onSubmit={handleAddStaff} className="bg-slate-50 border border-slate-250 p-5 rounded-2xl space-y-4 animate-fadeIn transition-all shadow-inner">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <UserPlus className="h-4 w-4 text-teal-600" />
              Daftarkan Tenaga Kerja Kesehatan Baru
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Nama Lengkap & Gelar</label>
                <input 
                  type="text" 
                  placeholder="Contoh: dr. Setiawan, Sp.A"
                  value={newStaff.name} 
                  onChange={e => setNewStaff({...newStaff, name: e.target.value})}
                  className="w-full text-xs px-3 py-2 border rounded-xl outline-none focus:border-teal-600 bg-white"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Jabatan / Role</label>
                <select 
                  value={newStaff.role} 
                  onChange={e => setNewStaff({...newStaff, role: e.target.value})}
                  className="w-full text-xs px-3 py-2 border rounded-xl outline-none focus:border-teal-600 bg-white"
                >
                  <option value="Dokter Umum Senior">Dokter Umum Senior</option>
                  <option value="Dokter Spesialis">Dokter Spesialis</option>
                  <option value="Perawat / Paramedis">Perawat / Paramedis</option>
                  <option value="Apoteker Utama">Apoteker Utama</option>
                  <option value="Bidan Pelaksana">Bidan Pelaksana</option>
                  <option value="Laborat / Sanitasi">Laborat / Sanitasi</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Spesialisasi Klinis / Unit</label>
                <input 
                  type="text" 
                  placeholder="Contoh: KIA / Gigi / Gawat Darurat"
                  value={newStaff.specialization} 
                  onChange={e => setNewStaff({...newStaff, specialization: e.target.value})}
                  className="w-full text-xs px-3 py-2 border rounded-xl outline-none focus:border-teal-600 bg-white"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Status Integrasi Jadwal</label>
                <select 
                  value={newStaff.status} 
                  onChange={e => setNewStaff({...newStaff, status: e.target.value as any})}
                  className="w-full text-xs px-3 py-2 border rounded-xl outline-none focus:border-teal-600 bg-white"
                >
                  <option value="Aktif">Aktif Bertugas</option>
                  <option value="Piket">Piket Malam / Hari Libur</option>
                  <option value="Cuti">Izin / Cuti</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button 
                type="button" 
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-xl text-xs font-semibold text-slate-700 transition-colors"
              >
                Batal
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 bg-teal-650 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-colors shadow-sm cursor-pointer"
              >
                Konfirmasi Registrasi
              </button>
            </div>
          </form>
        )}

        {/* Directory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="staff-tiles-grid">
          {filteredStaff.map((s) => (
            <div 
              key={s.id} 
              onClick={() => setSelectedStaff(s)}
              className="bg-white rounded-2xl border border-slate-150 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer group hover:border-teal-400"
            >
              <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                <img 
                  src={s.image || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&fit=crop&q=80"} 
                  alt={s.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2 py-1 rounded-lg border border-slate-100/60 shadow-sm">
                  <span className="text-[10px] font-mono font-bold text-slate-600 uppercase">
                    {s.id}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className={`text-[9px] font-extrabold uppercase px-2 py-1 rounded-lg shadow-sm border ${
                    s.status === 'Aktif' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                    s.status === 'Piket' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-rose-50 text-rose-700 border-rose-200'
                  }`}>
                    {s.status}
                  </span>
                </div>
              </div>
              
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-black text-slate-800 leading-snug group-hover:text-teal-700 transition-colors line-clamp-1">
                    {s.name}
                  </h4>
                  <p className="text-xs text-teal-650 font-bold mt-0.5">
                    {s.role}
                  </p>
                  <p className="text-[11px] text-slate-550 font-medium font-sans mt-1">
                    📍 {s.specialization}
                  </p>
                </div>

                <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>Unit Terpadu</span>
                  <span className="text-teal-600 font-bold bg-teal-50 px-1.5 py-0.5 rounded">Klik Detail</span>
                </div>
              </div>
            </div>
          ))}

          {filteredStaff.length === 0 && (
            <div className="col-span-full py-8 text-center text-slate-400 text-xs">
              Tenaga medis dengan pencarian &rdquo;{searchTerm}&rdquo; tidak ditemukan.
            </div>
          )}
        </div>
      </div>

      {/* 5. Detailed Staff Profile Modal Overlay */}
      {selectedStaff && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          id="staff-detail-modal"
          onClick={() => setSelectedStaff(null)}
        >
          <div 
            className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100/80 animate-scaleUp text-xs text-slate-700 flex flex-col max-h-[85vh] md:max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header with profile background pattern (Fixed, non-scrolling for absolute visual anchor) */}
            <div className="relative bg-gradient-to-r from-teal-850 to-indigo-950 p-6 md:p-8 text-white flex flex-col sm:flex-row gap-5 md:gap-6 items-center shrink-0">
              <button 
                onClick={() => setSelectedStaff(null)}
                className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 active:bg-white/30 rounded-full text-white/95 hover:text-white transition-all cursor-pointer z-10"
                title="Tutup Detail"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              {/* Profile high-res Avatar inside modal (Perfect size and ratio) */}
              <div className="relative shrink-0">
                <div className="h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 rounded-2xl border-4 border-white/20 overflow-hidden shadow-xl bg-slate-100 flex items-center justify-center">
                  <img 
                    src={selectedStaff.image || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&fit=crop&q=80"} 
                    alt={selectedStaff.name} 
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-all duration-300 transform hover:scale-105"
                  />
                </div>
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-auto sm:-right-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-black text-[9px] font-mono px-2.5 py-0.5 rounded-full shadow-md border-2 border-slate-900 uppercase tracking-wider">
                  {selectedStaff.id}
                </span>
              </div>

              {/* Header profile info */}
              <div className="space-y-2 text-center sm:text-left flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md tracking-wider ${
                    selectedStaff.status === 'Aktif' ? 'bg-emerald-500 text-white' :
                    selectedStaff.status === 'Piket' ? 'bg-amber-500 text-white' : 'bg-rose-500 text-white'
                  }`}>
                    {selectedStaff.status} BERTUGAS
                  </span>
                  <span className="text-[9px] bg-white/15 text-white font-mono px-2 py-0.5 rounded-md font-extrabold flex items-center gap-1.5 border border-white/10">
                    <BadgeCheck className="h-3.5 w-3.5 text-emerald-300 fill-current" /> SIP TERDAFTAR
                  </span>
                </div>
                
                <h3 className="text-base sm:text-lg md:text-xl font-black tracking-tight leading-snug text-white truncate">{selectedStaff.name}</h3>
                <p className="text-teal-200 font-bold font-sans text-xs flex flex-wrap justify-center sm:justify-start items-center gap-1">
                  <span>{selectedStaff.role}</span>
                  <span className="text-white/30 text-sm hidden sm:inline">&bull;</span>
                  <span className="text-emerald-300 italic block sm:inline">{selectedStaff.specialization}</span>
                </p>
                <p className="text-[10px] text-slate-300 font-mono leading-none">Puskesmas Tebet Terpadu (DKI Jakarta)</p>
              </div>
            </div>

            {/* Modal Body Container with rich specs (Scrollable with elegant styling) */}
            <div className="overflow-y-auto flex-1 p-5 md:p-8 space-y-6">
              
              {/* Bio block */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 relative">
                <p className="text-slate-600 leading-relaxed font-sans italic text-xs">
                  &ldquo;{selectedStaff.bio || `Praktisi kesehatan profesional berdedikasi tinggi yang melayani dengan tulus di unit ${selectedStaff.specialization} Puskesmas Tebet.`}&rdquo;
                </p>
              </div>

              {/* Grid credential and data details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-600">
                
                {/* Credentials */}
                <div className="space-y-4">
                  <h4 className="font-extrabold text-slate-800 text-xs font-mono uppercase pb-1.5 border-b border-slate-100 tracking-wide flex items-center gap-1.5">
                    <FileCheck className="h-4.5 w-4.5 text-teal-600" /> Identitas & Registrasi
                  </h4>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase font-mono">Nomor Pokok Pegawai (NIP ASN)</span>
                      <span className="font-mono text-[11px] font-bold text-slate-705">{selectedStaff.nip || '198712052014021001 (Simulated)'}</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase font-mono">Surat Tanda Registrasi (STR)</span>
                      <span className="font-mono text-[11px] font-bold text-indigo-700">{selectedStaff.strNumber || '31.1.4.100.2.14.004829 (Terverif)'}</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase font-mono">Almamater / Riwayat Pendidikan</span>
                      <span className="font-bold text-slate-700 flex items-start gap-1">
                        <GraduationCap className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                        {selectedStaff.education || 'Profesi Medis Tingkat Tinggi - Universitas Indonesia'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Operations & Schedule */}
                <div className="space-y-4">
                  <h4 className="font-extrabold text-slate-800 text-xs font-mono uppercase pb-1.5 border-b border-slate-100 tracking-wide flex items-center gap-1.5">
                    <Clock3 className="h-4.5 w-4.5 text-teal-600" /> Jam Piket & Kontak
                  </h4>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase font-mono">Jadwal Tugas Mingguan</span>
                      <span className="font-bold text-slate-700 flex items-start gap-1">
                        <Calendar className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                        {selectedStaff.schedule || 'Senin - Jumat: 08:00 - 15:30 WIB'}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase font-mono">Email Interoperabilitas</span>
                      <span className="font-mono text-[11px] font-bold text-slate-700 flex items-center gap-1">
                        <Mail className="h-4 w-4 text-slate-400" />
                        {selectedStaff.email || `${selectedStaff.id.toLowerCase()}@jakarta.go.id`}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase font-mono">Ekstensi Telepon / WhatsApp</span>
                      <span className="font-mono text-[11px] font-bold text-slate-700 flex items-center gap-1">
                        <PhoneCall className="h-4 w-4 text-slate-400" />
                        {selectedStaff.phone || '0812-3456-7890'}
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Skills and custom competence list */}
              <div className="space-y-3">
                <h4 className="font-extrabold text-slate-800 text-xs font-mono uppercase pb-1 border-b border-slate-100 tracking-wide flex items-center gap-1.5">
                  <Stethoscope className="h-4.5 w-4.5 text-teal-600" /> Kompetensi Klinis Khusus
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {(selectedStaff.skills || ['Pelayanan Primer', 'Asuhan Medis Terkomputerisasi', 'Keamanan Data Medis (HIPAA)']).map((sk, index) => (
                    <span key={index} className="px-2.5 py-1 bg-teal-50 text-teal-800 border border-teal-200/40 rounded-lg font-mono text-[10px] font-bold">
                      🛡️ {sk}
                    </span>
                  ))}
                  <span className="px-2.5 py-1 bg-indigo-50 text-indigo-800 border border-indigo-250 rounded-lg font-mono text-[10px] font-bold">
                    🚀 FHIR R4 Standard
                  </span>
                </div>
              </div>

            </div>

            {/* Modal actions footer (Fixed non-scrolling) */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex flex-wrap justify-between items-center gap-3 shrink-0">
              <span className="text-[10px] text-slate-400 font-mono">SIP Aktif ID: {selectedStaff.id}-SIP-2026</span>
              <div className="flex gap-2">
                <button 
                  onClick={() => setSelectedStaff(null)}
                  className="px-4.5 py-2 bg-slate-200 hover:bg-slate-250 rounded-xl font-bold text-xs text-slate-700 transition-all cursor-pointer"
                >
                  Kembali Ke Direktori
                </button>
                <button 
                  onClick={() => {
                    onShowToast?.(`Mengirim notifikasi dinas internal ke ${selectedStaff.name}...`, "info", "JALUR AMAN");
                  }}
                  className="px-4.5 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 rounded-xl font-bold text-xs text-white shadow-sm flex items-center gap-1.5 transition-all cursor-pointer block"
                >
                  <SendHorizontal className="h-4 w-4 inline" /> Hubungi Internal
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
