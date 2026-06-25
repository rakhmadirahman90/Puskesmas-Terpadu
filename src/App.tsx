import React, { useState } from 'react';
import Header from './components/Header';
import PortalBerandaTab from './components/PortalBerandaTab';
import ProfilTab from './components/ProfilTab';
import AntreanTab from './components/AntreanTab';
import RekamMedisTab from './components/RekamMedisTab';
import ObatTab from './components/ObatTab';
import EdukasiTab from './components/EdukasiTab';
import SatuSehatTab from './components/SatuSehatTab';
import KegiatanTab from './components/KegiatanTab';
import NotificationToast, { ToastItem } from './components/NotificationToast';

import { Medicine, MedicalRecord, SatuSehatLog, QueueTicket } from './types';
import { INITIAL_MEDICINES, INITIAL_MEDICAL_RECORDS, INITIAL_SATUSEHAT_LOGS, INITIAL_QUEUES, PUSKESMAS_PROFILE } from './data';
import { Landmark, Users, ClipboardList, FileText, Pill, BookOpen, Cpu, Heart, AlertCircle, LayoutDashboard, Camera } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'beranda' | 'profil' | 'antrean' | 'rme' | 'obat' | 'edukasi' | 'satusehat' | 'kegiatan'>('beranda');
  
  // Shared global state for seamless interactivity
  const [queues, setQueues] = useState<QueueTicket[]>(INITIAL_QUEUES);
  const [medicines, setMedicines] = useState<Medicine[]>(INITIAL_MEDICINES);
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>(INITIAL_MEDICAL_RECORDS);
  const [satuSehatLogs, setSatuSehatLogs] = useState<SatuSehatLog[]>(INITIAL_SATUSEHAT_LOGS);

  // Global Toast States
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success', title?: string) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast: ToastItem = { id, type, message, title };
    setToasts(prev => [...prev, newToast]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleAddSatuSehatLog = (newLog: SatuSehatLog) => {
    setSatuSehatLogs(prev => [newLog, ...prev]);
  };

  // KPI counters for alert badges
  const lowStockAmt = medicines.filter(m => m.stock <= m.minStock).length;
  const unSyncedRme = medicalRecords.filter(r => !r.satuSehatId).length;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between text-slate-900 selection:bg-teal-150 overflow-x-hidden w-full" id="puskesmas-portal-root">
      
      {/* Top Banner & Header Statuses */}
      <Header />

      {/* Main Container */}
      <main className="max-w-7xl w-full mx-auto px-4 py-8 md:px-8 flex-1 flex flex-col lg:flex-row gap-8">
        
        {/* LEFT COMPACT PORTAL SIDEBAR NAVIGATION */}
        <div className="lg:w-72 shrink-0 flex flex-col gap-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-4">
            
            {/* Nav Header brand */}
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <span className="p-2.5 bg-teal-50 text-teal-700 rounded-xl">
                <Landmark className="h-5 w-5" />
              </span>
              <div>
                <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider">Navigasi Portal</h4>
                <p className="text-[10px] text-slate-400 font-mono">Kode Instansi: 3174-tebet</p>
              </div>
            </div>

            {/* Menu options buttons */}
            <nav className="space-y-1.5 flex flex-col" id="sidebar-tabs-nav">
              
              <button 
                onClick={() => setActiveTab('beranda')}
                className={`flex items-center justify-between px-3 md:px-4 py-3 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'beranda' 
                    ? 'bg-teal-50 text-teal-700 shadow-sm border-r-4 border-teal-600' 
                    : 'hover:bg-slate-50 text-slate-600 hover:text-slate-800'
                }`}
                title="Pusat aktivitas dan dashboard monitor terpadu puskesmas"
              >
                <span className="flex items-center gap-2.5">
                  <LayoutDashboard className="h-4.5 w-4.5 text-teal-605 text-teal-600" /> Beranda & Portal Utama
                </span>
                <span className="text-[10px] bg-teal-100 text-teal-850 text-teal-800 px-2 py-0.5 rounded font-mono font-bold">Monitor</span>
              </button>

              <button 
                onClick={() => setActiveTab('profil')}
                className={`flex items-center justify-between px-3 md:px-4 py-3 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'profil' 
                    ? 'bg-teal-50 text-teal-700 shadow-sm border-r-4 border-teal-600' 
                    : 'hover:bg-slate-50 text-slate-600 hover:text-slate-800'
                }`}
                title="Profil, visi, misi & data ketenagaan puskesmas"
              >
                <span className="flex items-center gap-2.5">
                  <Users className="h-4.5 w-4.5 text-teal-605" /> Profil & Ketenagaan
                </span>
                <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-mono font-bold">10 Pegawai</span>
              </button>

              <button 
                onClick={() => setActiveTab('kegiatan')}
                className={`flex items-center justify-between px-3 md:px-4 py-3 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'kegiatan' 
                    ? 'bg-teal-50 text-teal-700 shadow-sm border-r-4 border-teal-600' 
                    : 'hover:bg-slate-50 text-slate-600 hover:text-slate-800'
                }`}
                title="Aktivitas, dokumentasi foto & video kegiatan puskesmas"
              >
                <span className="flex items-center gap-2.5">
                  <Camera className="h-4.5 w-4.5 text-rose-500" /> Kegiatan & Galeri
                </span>
                <span className="text-[10px] bg-rose-50 text-rose-700 px-2 py-0.5 rounded font-mono font-bold">Foto & Video</span>
              </button>

              <button 
                onClick={() => setActiveTab('antrean')}
                className={`flex items-center justify-between px-3 md:px-4 py-3 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'antrean' 
                    ? 'bg-teal-50 text-teal-700 shadow-sm border-r-4 border-teal-600' 
                    : 'hover:bg-slate-50 text-slate-600 hover:text-slate-800'
                }`}
                title="Ambil tiket antrean poliklinik online harian"
              >
                <span className="flex items-center gap-2.5">
                  <ClipboardList className="h-4.5 w-4.5" /> Antrean Online
                </span>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-mono font-bold">Live</span>
              </button>

              <button 
                onClick={() => setActiveTab('rme')}
                className={`flex items-center justify-between px-3 md:px-4 py-3 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'rme' 
                    ? 'bg-teal-50 text-teal-700 shadow-sm border-r-4 border-teal-600' 
                    : 'hover:bg-slate-50 text-slate-600 hover:text-slate-800'
                }`}
                title="Sistem Rekam Medis Elektronik Terintegrasi"
              >
                <span className="flex items-center gap-2.5">
                  <FileText className="h-4.5 w-4.5" /> Rekam Medis (RME)
                </span>
                {unSyncedRme > 0 ? (
                  <span className="text-[9px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-mono font-black" title="Butuh Sinkronisasi SatuSehat">
                    {unSyncedRme} Sync
                  </span>
                ) : (
                  <span className="text-[9px] bg-teal-100 text-teal-800 px-2 py-0.5 rounded font-mono font-bold">OK</span>
                )}
              </button>

              <button 
                onClick={() => setActiveTab('obat')}
                className={`flex items-center justify-between px-3 md:px-4 py-3 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'obat' 
                    ? 'bg-teal-50 text-teal-700 shadow-sm border-r-4 border-teal-600' 
                    : 'hover:bg-slate-50 text-slate-600 hover:text-slate-800'
                }`}
                title="Dasbor analitik obat dan farmasi bagi staf medis"
              >
                <span className="flex items-center gap-2.5">
                  <Pill className="h-4.5 w-4.5" /> Manajemen Obat
                </span>
                {lowStockAmt > 0 ? (
                  <span className="text-[9px] bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-mono font-black animate-pulse">
                    {lowStockAmt} SKU
                  </span>
                ) : (
                  <span className="text-[9px] bg-slate-100 text-slate-400 px-2 py-0.5 rounded font-mono">Normal</span>
                )}
              </button>

              <button 
                onClick={() => setActiveTab('edukasi')}
                className={`flex items-center justify-between px-3 md:px-4 py-3 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'edukasi' 
                    ? 'bg-teal-50 text-teal-700 shadow-sm border-r-4 border-teal-600' 
                    : 'hover:bg-slate-50 text-slate-600 hover:text-slate-800'
                }`}
                title="Berita kesehatan masyarakat berkelanjutan, kalkulator BMI & vaksin schedule"
              >
                <span className="flex items-center gap-2.5">
                  <BookOpen className="h-4.5 w-4.5" /> Portal Kesehatan
                </span>
                <span className="text-[9px] bg-rose-50 text-rose-700 px-2 py-0.5 rounded font-mono font-bold">Alert!</span>
              </button>

              <button 
                onClick={() => setActiveTab('satusehat')}
                className={`flex items-center justify-between px-3 md:px-4 py-3 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  activeTab === 'satusehat' 
                    ? 'bg-teal-50 text-teal-700 shadow-sm border-r-4 border-teal-600' 
                    : 'hover:bg-slate-50 text-slate-600 hover:text-slate-800'
                }`}
                title="Developer logs & FHIR interoperability monitor"
              >
                <span className="flex items-center gap-2.5">
                  <Cpu className="h-4.5 w-4.5" /> Integrasi SatuSehat
                </span>
                <span className="text-[9px] bg-sky-50 text-sky-800 px-2 py-0.5 rounded font-mono font-bold">V4-FHIR</span>
              </button>

            </nav>
          </div>

          {/* Quick info panel in side rail */}
          <div className="p-4 bg-gradient-to-br from-teal-900 to-indigo-950 text-white rounded-2xl border border-teal-800 space-y-3.5 shadow-md">
            <div className="flex items-start gap-2.5">
              <Heart className="h-5 w-5 text-emerald-450 text-emerald-400 mt-0.5 shrink-0 animate-pulse" />
              <div>
                <h5 className="text-[11px] font-bold text-teal-200">Kesehatan Digital Terpadu</h5>
                <p className="text-[10px] text-slate-300 mt-0.5 leading-relaxed">
                  Semua form isian rekam medis terproteksi enkripsi end-to-end lokal sebelum siap diverifikasi ke jaringan Kemenkes RI.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2.5 text-[9px] text-slate-400 font-mono border-t border-teal-800/60 pt-2.5">
              <span>Sertifikasi SSL</span>
              <span className="text-emerald-400 font-bold">256-bit SHA2</span>
            </div>
          </div>
        </div>

        {/* RIGHT INTERACTIVE CONTENT PANEL */}
        <div className="flex-1 min-w-0" id="portal-content-panel">
          {activeTab === 'beranda' && (
            <PortalBerandaTab 
              queues={queues}
              setQueues={setQueues}
              medicalRecords={medicalRecords}
              setMedicalRecords={setMedicalRecords}
              medicines={medicines}
              satuSehatLogs={satuSehatLogs}
              setSatuSehatLogs={setSatuSehatLogs}
              setActiveTab={setActiveTab}
              onShowToast={showToast}
            />
          )}
          {activeTab === 'profil' && <ProfilTab onShowToast={showToast} />}
          {activeTab === 'kegiatan' && <KegiatanTab onShowToast={showToast} />}
          {activeTab === 'antrean' && (
            <AntreanTab 
              queues={queues}
              setQueues={setQueues}
              onShowToast={showToast}
            />
          )}
          {activeTab === 'rme' && (
            <RekamMedisTab 
              medicalRecords={medicalRecords}
              setMedicalRecords={setMedicalRecords}
              medicines={medicines}
              setMedicines={setMedicines}
              onAddSatuSehatLog={handleAddSatuSehatLog}
              onShowToast={showToast}
            />
          )}
          {activeTab === 'obat' && (
            <ObatTab 
              medicines={medicines}
              setMedicines={setMedicines}
              onShowToast={showToast}
            />
          )}
          {activeTab === 'edukasi' && <EdukasiTab onShowToast={showToast} />}
          {activeTab === 'satusehat' && (
            <SatuSehatTab 
              logs={satuSehatLogs}
              setLogs={setSatuSehatLogs}
              onShowToast={showToast}
            />
          )}
        </div>

      </main>

      {/* Global Toast component integration */}
      <NotificationToast toasts={toasts} onClose={removeToast} />

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-12 py-10" id="portal-footer">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-mono">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
              <h5 className="font-extrabold text-slate-200 uppercase">{PUSKESMAS_PROFILE.name}</h5>
            </div>
            <p className="font-sans text-slate-400 text-[11px] leading-relaxed">
              Standardisasi Portal Puskesmas Dinas Kesehatan DKI Jakarta & Kementerian Kesehatan RI. Seluruh materi edukasi dilindungi kode etik ahli medis primer nasional.
            </p>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-slate-300 uppercase">Akte Hukum & Standardisasi</h5>
            <ul className="space-y-1.5 text-[11px] text-slate-450 text-slate-400">
              <li>• PMK RI Nomor 24 Tahun 2022 (RME)</li>
              <li>• PMK RI Nomor 43 Tahun 2019 (Puskesmas)</li>
              <li>• UU Kesehatan Republik Indonesia Nomor 17 Tahun 2023</li>
              <li>• ISO/IEC 27001 Sistem Keamanan Siber</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-slate-300 uppercase">Kontak Darurat</h5>
            <p className="font-sans font-bold text-xs text-rose-400">Layanan UGD Mandiri 24 Jam Hotline: (021) 8312065</p>
            <p className="text-[10px] text-slate-500">Satu Sehat Call Center ID: 1500-567 (Kemenkes)</p>
            <div className="pt-2">
              <span className="text-[9px] bg-slate-800 text-slate-400 px-2.5 py-1 rounded-md border border-slate-750">
                P3174020101-DKI
              </span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 border-t border-slate-800 mt-8 pt-4 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500 font-mono gap-3">
          <p>&copy; 2026 {PUSKESMAS_PROFILE.name}. All Rights Reserved.</p>
          <p className="text-slate-600">Terakreditasi Paripurna Kemenkes RI • Versi Web 3.4.1</p>
        </div>
      </footer>

    </div>
  );
}
