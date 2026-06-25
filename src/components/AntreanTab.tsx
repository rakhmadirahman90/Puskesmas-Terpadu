import React, { useState } from 'react';
import { QueueTicket } from '../types';
import { INITIAL_QUEUES, PUSKESMAS_PROFILE } from '../data';
import { ClipboardList, Plus, Printer, Megaphone, CheckCircle, Search, HelpCircle, X, ShieldAlert, BadgeInfo } from 'lucide-react';

interface AntreanTabProps {
  queues: QueueTicket[];
  setQueues: React.Dispatch<React.SetStateAction<QueueTicket[]>>;
  onShowToast?: (message: string, type: 'success' | 'error' | 'info', title?: string) => void;
}

export default function AntreanTab({ queues, setQueues, onShowToast }: AntreanTabProps) {
  
  // Form input states
  const [patientName, setPatientName] = useState('');
  const [nik, setNik] = useState('');
  const [clinic, setClinic] = useState<'Poli Umum' | 'Poli Gigi' | 'Poli KIA' | 'Poli Lansia'>('Poli Umum');
  
  const [currentCallText, setCurrentCallText] = useState('');
  const [selectedPrintTicket, setSelectedPrintTicket] = useState<QueueTicket | null>(null);

  // Get active queue number for each clinic
  const getActiveNumber = (clinName: string) => {
    const active = queues.find(q => q.clinic === clinName && q.status === 'Dipanggil');
    if (active) return active.ticketNumber;
    
    // If none "Dipanggil", find the last "Selesai"
    const completed = [...queues].reverse().find(q => q.clinic === clinName && q.status === 'Selesai');
    if (completed) return `${completed.ticketNumber} (Selesai)`;

    return '-';
  };

  // Get waiting count
  const getWaitingCount = (clinName: string) => {
    return queues.filter(q => q.clinic === clinName && q.status === 'Menunggu').length;
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      onShowToast?.('Nama pasien tidak boleh kosong.', 'error', 'ANTREAN GAGAL');
      return;
    }
    if (nik.length !== 16 || !/^\d+$/.test(nik)) {
      onShowToast?.('NIK harus terdiri dari 16 digit angka sesuai KTP asli.', 'error', 'VERIFIKASI GAGAL');
      return;
    }

    // Generate ticket prefix based on clinic
    const clinicPrefixes = {
      'Poli Umum': 'A-',
      'Poli Gigi': 'B-',
      'Poli KIA': 'C-',
      'Poli Lansia': 'D-'
    };
    const prefix = clinicPrefixes[clinic];

    // Find the max number with this prefix to increment
    const activePrefixTickets = queues.filter(q => q.ticketNumber.startsWith(prefix));
    let nextNum = 1;
    if (activePrefixTickets.length > 0) {
      const numbers = activePrefixTickets.map(q => {
        const numPart = q.ticketNumber.split('-')[1];
        return parseInt(numPart, 10);
      });
      nextNum = Math.max(...numbers) + 1;
    }
    const ticketNumber = `${prefix}${String(nextNum).padStart(3, '0')}`;

    // Get current hours and estimate window (+15 min times wait index)
    const now = new Date();
    const formattedNow = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    
    const minutesToAdd = (getWaitingCount(clinic) + 1) * 15;
    const estTime = new Date(now.getTime() + minutesToAdd * 60000);
    const formattedEstTime = estTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    const newTicket: QueueTicket = {
      id: `Q-${Date.now()}`,
      ticketNumber,
      patientName: patientName.trim(),
      nik,
      clinic,
      timestamp: formattedNow,
      status: 'Menunggu',
      estimatedTime: formattedEstTime
    };

    const updatedQueues = [...queues, newTicket];
    setQueues(updatedQueues);
    setSelectedPrintTicket(newTicket); // Auto open print layout modal
    onShowToast?.(`Nomor Antrean ${ticketNumber} Terbit untuk "${patientName.trim()}" di ${clinic}.`, 'success', 'TIKET ANTREAN BARU');
    
    // Reset inputs
    setPatientName('');
    setNik('');
  };

  // Simulate calling the patient using Text-to-Speech (HTML5 SpeechSynthesis)
  const handleVoiceCall = (ticket: QueueTicket) => {
    // Generate text message
    let clinicShort = ticket.clinic;
    let numberSpelled = ticket.ticketNumber.replace('-', ' ');
    const txt = `Nomor antrean ${numberSpelled}, silakan menuju ke ${clinicShort}.`;
    setCurrentCallText(txt);

    onShowToast?.(`Memanggil antrean ${ticket.ticketNumber} ke ${ticket.clinic}...`, 'info', 'PANGGILAN LOKET');

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // stop current sound
      const utterance = new SpeechSynthesisUtterance(txt);
      utterance.lang = 'id-ID';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    } else {
      console.log("Speech synthesis not supported on this browser.");
    }

    // Mark ticket as called ("Dipanggil")
    const updated = queues.map(q => {
      // If it is our ticket, change to Dipanggil
      if (q.id === ticket.id) {
        return { ...q, status: 'Dipanggil' as const };
      }
      // If another ticket in the SAME clinic was already Dipanggil, mark it as finished/Selesai
      if (q.clinic === ticket.clinic && q.status === 'Dipanggil') {
        return { ...q, status: 'Selesai' as const };
      }
      return q;
    });
    setQueues(updated);
  };

  const handleFinishTicket = (id: string) => {
    const target = queues.find(q => q.id === id);
    if (target) {
      onShowToast?.(`Antrean ${target.ticketNumber} dinyatakan Selesai dilayani.`, 'success', 'ANTREAN SELESAI');
    }
    setQueues(queues.map(q => q.id === id ? { ...q, status: 'Selesai' } : q));
  };

  const handleCancelTicket = (id: string) => {
    const target = queues.find(q => q.id === id);
    if (target) {
      onShowToast?.(`Antrean ${target.ticketNumber} dibatalkan.`, 'info', 'ANTREAN BATAL');
    }
    setQueues(queues.map(q => q.id === id ? { ...q, status: 'Batal' } : q));
  };

  return (
    <div className="space-y-8" id="antrean-tab-container">
      
      {/* Real-time counters marquee */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="realtime-display-board">
        
        {/* POLI UMUM */}
        <div className="bg-white rounded-2xl p-5 border-l-4 border-l-teal-600 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">A - Poli Umum</span>
              <span className="text-[10px] font-mono font-bold bg-teal-50 text-teal-700 px-2.5 py-0.5 rounded-full">
                Sisa: {getWaitingCount('Poli Umum')}
              </span>
            </div>
            <p className="text-3xl font-black font-mono tracking-tight text-slate-800 mt-3">
              {getActiveNumber('Poli Umum')}
            </p>
          </div>
          <p className="text-[10px] text-slate-400 mt-3 border-t border-slate-50 pt-2 font-mono">
            Petugas: dr. Amalia / dr. Rian
          </p>
        </div>

        {/* POLI GIGI */}
        <div className="bg-white rounded-2xl p-5 border-l-4 border-l-indigo-600 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">B - Poli Gigi</span>
              <span className="text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full">
                Sisa: {getWaitingCount('Poli Gigi')}
              </span>
            </div>
            <p className="text-3xl font-black font-mono tracking-tight text-slate-800 mt-3">
              {getActiveNumber('Poli Gigi')}
            </p>
          </div>
          <p className="text-[10px] text-slate-400 mt-3 border-t border-slate-50 pt-2 font-mono">
            Petugas: drg. Budi Santoso
          </p>
        </div>

        {/* POLI KIA */}
        <div className="bg-white rounded-2xl p-5 border-l-4 border-l-sky-650 border-l-sky-600 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">C - Poli KIA</span>
              <span className="text-[10px] font-mono font-bold bg-sky-50 text-sky-700 px-2.5 py-0.5 rounded-full">
                Sisa: {getWaitingCount('Poli KIA')}
              </span>
            </div>
            <p className="text-3xl font-black font-mono tracking-tight text-slate-800 mt-3">
              {getActiveNumber('Poli KIA')}
            </p>
          </div>
          <p className="text-[10px] text-slate-400 mt-3 border-t border-slate-50 pt-2 font-mono">
            Petugas: dr. Farida R / Bidan Widya
          </p>
        </div>

        {/* POLI LANSIA */}
        <div className="bg-white rounded-2xl p-5 border-l-4 border-l-amber-600 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">D - Poli Lansia</span>
              <span className="text-[10px] font-mono font-bold bg-amber-50 text-amber-700 px-2.5 py-0.5 rounded-full">
                Sisa: {getWaitingCount('Poli Lansia')}
              </span>
            </div>
            <p className="text-3xl font-black font-mono tracking-tight text-slate-800 mt-3">
              {getActiveNumber('Poli Lansia')}
            </p>
          </div>
          <p className="text-[10px] text-slate-400 mt-3 border-t border-slate-50 pt-2 font-mono">
            Petugas: Ns. Kartika Sari
          </p>
        </div>

      </div>

      {/* Main interaction grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Registration Form Panel */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-5" id="ticket-registration-panel">
          <div>
            <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-1.5">
              <Plus className="h-5 w-5 text-emerald-650" />
              Pendaftaran Loket Antrean Mandiri
            </h3>
            <p className="text-slate-450 text-xs">Simulasi pengambilan tiket antrean puskesmas jarak jauh (online) oleh warga setempat.</p>
          </div>

          <form onSubmit={handleCreateTicket} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-605 text-slate-600 block">Nama Lengkap Pasien</label>
              <input 
                type="text" 
                placeholder="Contoh: Heri Wahyono"
                value={patientName}
                onChange={e => setPatientName(e.target.value)}
                className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-600 bg-white text-slate-800 font-medium"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-605 text-slate-600 block">NIK Sesuai KTP (16 Digit)</label>
              <input 
                type="text" 
                maxLength={16}
                pattern="\d*"
                placeholder="Simulasi pencocokan Data Master SatuSehat"
                value={nik}
                onChange={e => setNik(e.target.value.replace(/\D/g, ''))} // numeric only
                className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-600 bg-white font-mono text-slate-800"
                required
              />
              <span className="text-[10px] text-slate-450 text-slate-400 block font-mono">Input: {nik.length}/16 digit</span>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-605 text-slate-600 block">Poli Klinik Tujuan</label>
              <select 
                value={clinic}
                onChange={e => setClinic(e.target.value as any)}
                className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-600 bg-white text-slate-700 font-semibold"
              >
                <option value="Poli Umum">Poli Umum (A) - Layanan Kesehatan Fisik Dasar</option>
                <option value="Poli Gigi">Poli Gigi (B) - Cabut, Tambal & Konsultasi Gigi</option>
                <option value="Poli KIA">Poli KIA (C) - Imunisasi, Ibu Hamil & KB</option>
                <option value="Poli Lansia">Poli Lansia (D) - Diatas 60 Tahun & Penyakit Kronis</option>
              </select>
            </div>

            <div className="p-3 bg-teal-50/50 rounded-xl border border-teal-100 flex items-start gap-2.5">
              <BadgeInfo className="h-5 w-5 text-teal-650 shrink-0 mt-0.5" />
              <div className="text-[10px] text-slate-600 space-y-1">
                <p className="font-bold text-teal-800">SatuSehat Sync Ready</p>
                <p>Tiket akan terintegrasi ke Rekam Medis (RME) & FHIR Encounter secara otomatis pasca pemeriksaan selesai.</p>
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold tracking-wide transition-all duration-300 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer mt-2"
            >
              <ClipboardList className="h-4 w-4" /> Ambil Nomor Antrean
            </button>
          </form>

          {currentCallText && (
            <div className="p-3.5 bg-slate-55 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-2.5 animate-fadeIn">
              <div className="flex items-start gap-2 text-slate-600 text-xs font-mono">
                <Megaphone className="h-4.5 w-4.5 text-indigo-505 text-indigo-500 shrink-0 animate-bounce" />
                <span>Audio Panggilan: &ldquo;{currentCallText}&rdquo;</span>
              </div>
              <button 
                onClick={() => setCurrentCallText('')} 
                className="text-[10px] text-slate-400 hover:text-slate-600"
              >
                Tutup
              </button>
            </div>
          )}

        </div>

        {/* Queue Administration Console List */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm" id="ticket-list-panel">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
            <div>
              <h3 className="text-base font-extrabold text-slate-800">
                Administrasi List Antrean Loket
              </h3>
              <p className="text-slate-450 text-xs">Konsol monitoring pendaftaran dan pemanggilan (simulasi operator loket puskesmas).</p>
            </div>
          </div>

          <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-1">
            {queues.map((q) => (
              <div 
                key={q.id} 
                className={`p-4 rounded-xl border transition-all ${
                  q.status === 'Dipanggil' 
                    ? 'border-indigo-2CC border-indigo-500 bg-indigo-50/40 shadow-sm' 
                    : q.status === 'Selesai' 
                    ? 'border-slate-200 bg-slate-50/50 opacity-65'
                    : q.status === 'Batal'
                    ? 'border-red-100 bg-red-50/30 opacity-60 line-through'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  
                  <div className="flex items-center gap-3">
                    <span className="text-base font-extrabold font-mono bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-250/30 shadow-inner min-w-[65px] text-center">
                      {q.ticketNumber}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        {q.patientName}
                        <span className="text-[9px] font-mono font-normal text-slate-400">({q.nik})</span>
                      </h4>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400 font-mono">
                        <span className="bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded text-slate-600 font-semibold">{q.clinic}</span>
                        <span>Daftar: {q.timestamp}</span>
                        <span>Estimasi: {q.estimatedTime}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Status Badge */}
                    <span className={`text-[9px] font-mono font-extrabold tracking-wide uppercase px-2 py-0.5 rounded ${
                      q.status === 'Menunggu' ? 'bg-amber-100 text-amber-800' :
                      q.status === 'Dipanggil' ? 'bg-indigo-100 text-indigo-800 border border-indigo-200' :
                      q.status === 'Selesai' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {q.status}
                    </span>

                    {/* Actions tools */}
                    {q.status === 'Menunggu' && (
                      <button 
                        onClick={() => handleVoiceCall(q)}
                        title="Panggil via pengeras suara"
                        className="p-1 px-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Megaphone className="h-3 w-3" /> Panggil Medis
                      </button>
                    )}

                    {q.status === 'Dipanggil' && (
                      <div className="flex gap-1.5">
                        <button 
                          onClick={() => handleVoiceCall(q)}
                          title="Panggil ulang"
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs cursor-pointer"
                        >
                          <Megaphone className="h-3.5 w-3.5" />
                        </button>
                        <button 
                          onClick={() => handleFinishTicket(q.id)}
                          className="p-1 px-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <CheckCircle className="h-3 w-3" /> Selesai
                        </button>
                        <button 
                          onClick={() => handleCancelTicket(q.id)}
                          className="p-1 px-2 bg-red-650 hover:bg-red-700 text-white rounded-lg text-[10px] font-bold transition-colors cursor-pointer"
                        >
                          Lewati
                        </button>
                      </div>
                    )}

                    {/* Reprint / View Card */}
                    <button 
                      onClick={() => setSelectedPrintTicket(q)}
                      title="Lihat struk cetak antrean"
                      className="p-1.5 hover:bg-slate-100 text-slate-450 hover:text-slate-700 rounded-lg transition-colors cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" />
                    </button>

                  </div>

                </div>
              </div>
            ))}

            {queues.length === 0 && (
              <div className="py-12 bg-slate-50 rounded-xl text-center text-slate-400 text-xs">
                Belum ada antrean terdaftar di loket hari ini.
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Ticket Struk Printer Modal Simulator */}
      {selectedPrintTicket && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn" id="print-ticket-modal">
          <div className="bg-white rounded-2xl max-w-sm w-full border border-slate-205 shadow-xl p-6 relative">
            
            <button 
              onClick={() => setSelectedPrintTicket(null)}
              className="absolute right-4 top-4 hover:bg-slate-100 p-1.5 rounded-full text-slate-400 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Thermal structure */}
            <div className="border border-dashed border-slate-300 p-4 rounded-xl mt-4 font-mono space-y-4">
              <div className="text-center border-b border-dashed border-slate-200 pb-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-teal-850">Kementrian Kesehatan RI</h4>
                <p className="text-[10px] font-bold text-slate-800">{PUSKESMAS_PROFILE.name}</p>
                <p className="text-[8px] text-slate-400 mt-0.5">{PUSKESMAS_PROFILE.address}</p>
              </div>

              <div className="text-center py-2">
                <span className="text-[9px] text-slate-400 block uppercase font-sans font-bold">Instansi Loket Mandiri</span>
                <span className="text-4xl font-extrabold text-slate-800 block my-1 font-mono">{selectedPrintTicket.ticketNumber}</span>
                <span className="text-[10px] font-bold bg-teal-50 text-teal-800 px-2 py-0.5 rounded-full font-sans">{selectedPrintTicket.clinic}</span>
              </div>

              <div className="space-y-1 text-[9px] text-slate-600 border-t border-dashed border-slate-200 pt-3">
                <div className="flex justify-between">
                  <span>Suhu Pendaftaran:</span>
                  <span className="font-bold">MANDIRI</span>
                </div>
                <div className="flex justify-between">
                  <span>Pasien:</span>
                  <span className="font-bold truncate max-w-[150px]">{selectedPrintTicket.patientName}</span>
                </div>
                <div className="flex justify-between">
                  <span>NIK:</span>
                  <span className="font-bold">{selectedPrintTicket.nik}</span>
                </div>
                <div className="flex justify-between">
                  <span>Jam Ambil:</span>
                  <span className="font-bold">{selectedPrintTicket.timestamp} WIB</span>
                </div>
                <div className="flex justify-between text-indigo-650 bg-indigo-50/50 p-1 rounded">
                  <span>Estimasi Pemeriksaan:</span>
                  <span className="font-bold">{selectedPrintTicket.estimatedTime} WIB</span>
                </div>
              </div>

              <div className="border-t border-dashed border-slate-200 pt-3 text-center text-[7px] text-slate-400 space-y-1 leading-relaxed">
                <p>SIMPAN STRUK INI SEBAGAI BUKTI PEMERIKSAAN KESEHATAN</p>
                <p className="font-bold text-slate-500">MENDUKUNG SINKRONISASI SATUSEHAT SATU DATA KESEHATAN INDONESIA</p>
              </div>
            </div>

            <div className="flex gap-2.5 mt-5">
              <button 
                onClick={() => setSelectedPrintTicket(null)}
                className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold text-slate-600 transition-colors"
              >
                Tutup
              </button>
              <button 
                onClick={() => {
                  alert('Melakukan pengiriman dokumen thermal ke antrean dispenser hardware Bluetooth...');
                  setSelectedPrintTicket(null);
                }}
                className="w-1/2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" /> Cetak Tiket
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
