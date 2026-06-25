import React, { useState } from 'react';
import { MedicalRecord, Medicine, SatuSehatLog, Prescription } from '../types';
import { generateFHIRPayload } from '../data';
import { FileText, Search, PlusCircle, Database, Check, RefreshCw, Send, ShieldAlert, FileDigit, User, Sparkles, HeartPulse, Activity } from 'lucide-react';

interface RekamMedisTabProps {
  medicalRecords: MedicalRecord[];
  setMedicalRecords: React.Dispatch<React.SetStateAction<MedicalRecord[]>>;
  medicines: Medicine[];
  setMedicines: React.Dispatch<React.SetStateAction<Medicine[]>>;
  onAddSatuSehatLog: (log: SatuSehatLog) => void;
  onShowToast?: (message: string, type: 'success' | 'error' | 'info', title?: string) => void;
}

export default function RekamMedisTab({
  medicalRecords,
  setMedicalRecords,
  medicines,
  setMedicines,
  onAddSatuSehatLog,
  onShowToast
}: RekamMedisTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(medicalRecords[0] || null);
  
  // New visit entry form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPatientName, setNewPatientName] = useState('');
  const [newNik, setNewNik] = useState('');
  const [newDob, setNewDob] = useState('1990-01-01');
  const [newGender, setNewGender] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [newClinic, setNewClinic] = useState('Poli Umum');
  const [newDoctorName, setNewDoctorName] = useState('dr. Amalia Lestari');
  
  // Vital signs
  const [newSystole, setNewSystole] = useState(120);
  const [newDiastole, setNewDiastole] = useState(80);
  const [newTemp, setNewTemp] = useState(36.5);
  const [newWeight, setNewWeight] = useState(65);
  
  // Clinical notes
  const [newDiagnosis, setNewDiagnosis] = useState('');
  const [newNotes, setNewNotes] = useState('');

  // Local prescription state
  const [prescMedicineId, setPrescMedicineId] = useState(medicines[0]?.id || '');
  const [prescDosage, setPrescDosage] = useState('3x1 tablet sehari sesudah makan');
  const [prescQty, setPrescQty] = useState(10);
  const [currentPrescriptions, setCurrentPrescriptions] = useState<Prescription[]>([]);

  // SS Sync loading animation
  const [syncingId, setSyncingId] = useState<string | null>(null);

  // Add medicine to active prescription list
  const handleAddPrescriptionElement = () => {
    const med = medicines.find(m => m.id === prescMedicineId);
    if (!med) return;

    // Check if enough stock
    if (med.stock < prescQty) {
      alert(`Stok ${med.name} tidak cukup. Stok tersisa: ${med.stock}`);
      return;
    }

    const item: Prescription = {
      medicineId: med.id,
      medicineName: med.name,
      dosage: prescDosage,
      quantity: Number(prescQty)
    };

    setCurrentPrescriptions([...currentPrescriptions, item]);
    setPrescQty(10);
  };

  const handleRemovePrescriptionElement = (index: number) => {
    const item = currentPrescriptions[index];
    if (item) {
      onShowToast?.(`Obat ${item.medicineName} dikurangi dari draf resep.`, 'info', 'RESEP DIUPDATE');
    }
    setCurrentPrescriptions(currentPrescriptions.filter((_, idx) => idx !== index));
  };

  const handleCreateRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName || !newNik || !newDiagnosis) {
      alert('Tolong isi nama pasien, NIK, dan diagnosis.');
      return;
    }
    if (newNik.length !== 16) {
      alert('NIK pasien harus terdiri dari 16 digit angka.');
      return;
    }

    // Process medicine stock deduction
    currentPrescriptions.forEach(presc => {
      setMedicines(prevMeds => 
        prevMeds.map(med => {
          if (med.id === presc.medicineId) {
            return { ...med, stock: Math.max(0, med.stock - presc.quantity) };
          }
          return med;
        })
      );
    });

    const newRecord: MedicalRecord = {
      id: `RM-${Math.floor(10000 + Math.random() * 90000)}`,
      patientName: newPatientName,
      nik: newNik,
      dob: newDob,
      gender: newGender,
      visitDate: new Date().toISOString().split('T')[0],
      clinic: newClinic,
      diagnosis: newDiagnosis,
      doctorName: newDoctorName,
      systole: Number(newSystole),
      diastole: Number(newDiastole),
      temperature: Number(newTemp),
      weight: Number(newWeight),
      notes: newNotes,
      prescriptions: currentPrescriptions,
    };

    const updatedRecords = [newRecord, ...medicalRecords];
    setMedicalRecords(updatedRecords);
    setSelectedRecord(newRecord); // focus on this new record

    // Reset fields
    setNewPatientName('');
    setNewPatientName('');
    setNewNik('');
    setNewDiagnosis('');
    setNewNotes('');
    setCurrentPrescriptions([]);
    setShowAddForm(false);
  };

  const applyClinicalTemplate = (type: 'ispa' | 'hypertension' | 'gastritis' | 'osteoarthritis') => {
    // autofill details for realistic demonstration
    if (type === 'ispa') {
      setNewDiagnosis('Acute Pharyngitis / ISPA (J02.9)');
      setNewNotes('Pasien mengeluh rinitis, tenggorokan perih, batuk produktif, dan demam sumringah selama 2 hari. Disarankan istirahat yang cukup, perbanyak cairan hangat, serta mengonsumsi antibiotik tepat waktu.');
      setNewSystole(115);
      setNewDiastole(75);
      setNewTemp(38.1);
      
      const p1 = medicines.find(m => m.id === 'OB-003'); // Paracetamol
      const p2 = medicines.find(m => m.id === 'OB-004'); // Amoxicillin
      const p3 = medicines.find(m => m.id === 'OB-008'); // OBH Syrup

      const list: Prescription[] = [];
      if (p1) list.push({ medicineId: p1.id, medicineName: p1.name, dosage: '3x1 tablet jika demam / nyeri', quantity: 10 });
      if (p2) list.push({ medicineId: p2.id, medicineName: p2.name, dosage: '3x1 tablet setelah makan (HARUS HABIS)', quantity: 15 });
      if (p3) list.push({ medicineId: p3.id, medicineName: p3.name, dosage: '3x1 sirup sendok makan', quantity: 1 });
      setCurrentPrescriptions(list);
    } else if (type === 'hypertension') {
      setNewDiagnosis('Essential Hypertension / Tensi Tinggi (I10)');
      setNewNotes('Pasien mengeluh nyeri tengkuk kepala bagian belakang terutama sore hari. Kurangi konsumsi garam berlebih, gorengan, bersantan tinggi, dan rutin kontrol per 2 minggu.');
      setNewSystole(155);
      setNewDiastole(95);
      setNewTemp(36.5);

      const p1 = medicines.find(m => m.id === 'OB-001'); // Amlodipine 5mg
      const p2 = medicines.find(m => m.id === 'OB-007'); // Vitamin B Complex

      const list: Prescription[] = [];
      if (p1) list.push({ medicineId: p1.id, medicineName: p1.name, dosage: '1x1 tablet pagi hari setelah makan', quantity: 30 });
      if (p2) list.push({ medicineId: p2.id, medicineName: p2.name, dosage: '1x1 tablet sebagai suplemen pendukung', quantity: 10 });
      setCurrentPrescriptions(list);
    } else if (type === 'gastritis') {
      setNewDiagnosis('Gastritis (K29.7) / Sindrom Dispepsia');
      setNewNotes('Nyeri perih di bagian ulu hati yang terbakar disertai rasa kembung. Pola makan tidak teratur. Hindari konsumsi pedas, asam tinggi, kopi pekat, sereal keras.');
      setNewSystole(120);
      setNewDiastole(80);
      setNewTemp(36.6);

      const p1 = medicines.find(m => m.id === 'OB-006'); // Antasida Doen
      const p2 = medicines.find(m => m.id === 'OB-007'); // Vitamin B Complex

      const list: Prescription[] = [];
      if (p1) list.push({ medicineId: p1.id, medicineName: p1.name, dosage: '3x1 tablet kunyah 1 jam sebelum makan', quantity: 20 });
      if (p2) list.push({ medicineId: p2.id, medicineName: p2.name, dosage: '1x1 tablet sesudah makan pagi', quantity: 10 });
      setCurrentPrescriptions(list);
    } else if (type === 'osteoarthritis') {
      setNewDiagnosis('Osteoarthritis Genu (M17.0) / Nyeri Sendi Lutut');
      setNewNotes('Nyeri sendi bergesekan kedua lutut setelah berjalan jauh atau berdiri lama. Mobilitas sendi terhambat. Disarankan kompres es bila bengkak akut, hindari bersila lama.');
      setNewSystole(125);
      setNewDiastole(80);
      setNewTemp(36.3);

      const p1 = medicines.find(m => m.id === 'OB-005'); // Meloxicam 15mg
      const p2 = medicines.find(m => m.id === 'OB-007'); // Vitamin B Complex

      const list: Prescription[] = [];
      if (p1) list.push({ medicineId: p1.id, medicineName: p1.name, dosage: '1x1 tablet sesudah makan pagi', quantity: 10 });
      if (p2) list.push({ medicineId: p2.id, medicineName: p2.name, dosage: '1x1 tablet setelah makan', quantity: 10 });
      setCurrentPrescriptions(list);
    }
  };

  // Synchronize on demand with SatuSehat
  const handleSatuSehatSync = (record: MedicalRecord) => {
    if (record.satuSehatId) return; // already synced

    setSyncingId(record.id);

    // Simulate SSL authentication and HL7 FHIR validation (takes 1.5s)
    setTimeout(() => {
      const generatedCode = `ID-SATUSEHAT-ENC-${Math.floor(100000 + Math.random() * 900000)}-2026`;
      
      // Update local record copy
      setMedicalRecords(prevRecords => 
        prevRecords.map(rec => {
          if (rec.id === record.id) {
            return {
              ...rec,
              satuSehatId: generatedCode,
              satuSehatSyncedAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
            };
          }
          return rec;
        })
      );

      // Focus on the newly updated record
      setSelectedRecord(prev => {
        if (prev?.id === record.id) {
          return {
            ...prev,
            satuSehatId: generatedCode,
            satuSehatSyncedAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
          };
        }
        return prev;
      });

      // Construct Logs
      const encounterPayload = generateFHIRPayload(record, 'Encounter');
      const patientPayload = generateFHIRPayload(record, 'Patient');

      // Submit logs of synchronization
      onAddSatuSehatLog({
        id: `LOG-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        resourceType: 'Encounter',
        action: 'CREATE',
        resourceId: record.id,
        status: 'SUCCESS',
        message: `Rekam medis ${record.id} (${record.patientName}) sukses disinkronisasi ke platform SatuSehat Kemenkes RI.`,
        payload: encounterPayload
      });

      onAddSatuSehatLog({
        id: `LOG-${Date.now() + 1}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        resourceType: 'Patient',
        action: 'SYNC',
        resourceId: record.id,
        status: 'SUCCESS',
        message: `Identitas kependudukan NIK ${record.nik} tervalidasi di database SatuSehat Master Patient Index.`,
        payload: patientPayload
      });

      setSyncingId(null);
    }, 1200);
  };

  const filteredRecords = medicalRecords.filter(r => 
    r.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.nik.includes(searchTerm) || 
    r.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8" id="rme-tab-container">
      
      {/* Search Header and Quick stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-105 border-b-slate-100 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <FileText className="h-5 w-5 text-teal-650" />
            Rekam Medis Elektronik (Puskesmas RME)
          </h2>
          <p className="text-slate-450 text-xs">Pencatatan riwayat medis terenkripsi sesuai Peraturan Menteri Kesehatan RI No. 24 Tahun 2022.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Cari Rekam Medis / NIK / Nama..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:border-teal-600 bg-white font-medium text-slate-800 w-full sm:w-64"
            />
          </div>

          <button 
            onClick={() => {
              setShowAddForm(!showAddForm);
              // auto select first medicine
              if (medicines.length > 0 && !prescMedicineId) {
                setPrescMedicineId(medicines[0].id);
              }
            }}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm ml-auto cursor-pointer"
          >
            <PlusCircle className="h-4 w-4" /> Pemeriksaan Baru
          </button>
        </div>
      </div>

      {/* RME Add New Record Form */}
      {showAddForm && (
        <form onSubmit={handleCreateRecord} className="bg-slate-50 border border-slate-250/35 p-6 rounded-2xl space-y-5 animate-slideDown shadow-inner">
          <div className="flex items-center justify-between border-b pb-2">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <Database className="h-4 w-4 text-teal-600" />
              Pencatatan Konsultasi & Diagnosa Pasien Baru
            </h3>
            <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-mono">Form RME-1A</span>
          </div>

          {/* Quick ICD-10 Templates Desk */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200/65 flex flex-wrap items-center gap-2.5">
            <span className="text-[10px] font-extrabold text-slate-400 font-mono uppercase mr-1">⚡ Autocheck Template ICD-10:</span>
            <button
              type="button"
              onClick={() => applyClinicalTemplate('ispa')}
              className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg text-[10px] font-bold transition-colors cursor-pointer border border-amber-200/50"
            >
              🤧 Batuk Pilek / ISPA (J02.9)
            </button>
            <button
              type="button"
              onClick={() => applyClinicalTemplate('hypertension')}
              className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-800 rounded-lg text-[10px] font-bold transition-colors cursor-pointer border border-rose-200/50"
            >
              🔴 Hipertensi (I10)
            </button>
            <button
              type="button"
              onClick={() => applyClinicalTemplate('gastritis')}
              className="px-2.5 py-1 bg-teal-50 hover:bg-teal-100 text-teal-850 text-teal-800 rounded-lg text-[10px] font-bold transition-colors cursor-pointer border border-teal-200/50"
            >
              🤢 Maag / Gastritis (K29.7)
            </button>
            <button
              type="button"
              onClick={() => applyClinicalTemplate('osteoarthritis')}
              className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-850 text-indigo-800 rounded-lg text-[10px] font-bold transition-colors cursor-pointer border border-indigo-200/50"
            >
              🦵 Nyeri Sendi / OA (M17.0)
            </button>
          </div>

          {/* Patient Details */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Nama Lengkap Pasien</label>
              <input 
                type="text"
                placeholder="Herry Sasongko"
                value={newPatientName}
                onChange={e => setNewPatientName(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-white border rounded-xl outline-none focus:border-teal-650"
                required
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">NIK (KTP Pasien)</label>
              <input 
                type="text"
                maxLength={16}
                placeholder="16-digit angka"
                value={newNik}
                onChange={e => setNewNik(e.target.value.replace(/\D/g, ''))}
                className="w-full text-xs px-3 py-2 bg-white border rounded-xl outline-none focus:border-teal-650 font-mono"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Tgl Lahir</label>
                <input 
                  type="date"
                  value={newDob}
                  onChange={e => setNewDob(e.target.value)}
                  className="w-full text-[11px] px-2 py-2 bg-white border rounded-xl outline-none focus:border-teal-650"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Gender</label>
                <select 
                  value={newGender}
                  onChange={e => setNewGender(e.target.value as any)}
                  className="w-full text-xs px-1 py-2 bg-white border rounded-xl outline-none focus:border-teal-650 font-semibold text-slate-700"
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Poli Klinik</label>
                <select 
                  value={newClinic}
                  onChange={e => setNewClinic(e.target.value)}
                  className="w-full text-xs px-1 py-2 bg-white border rounded-xl outline-none focus:border-teal-650 text-slate-700 font-semibold"
                >
                  <option value="Poli Umum">Poli Umum</option>
                  <option value="Poli Gigi">Poli Gigi</option>
                  <option value="Poli KIA">Poli KIA</option>
                  <option value="Poli Lansia">Poli Lansia</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Dokter Penguji</label>
                <select 
                  value={newDoctorName}
                  onChange={e => setNewDoctorName(e.target.value)}
                  className="w-full text-xs px-1 py-2 bg-white border rounded-xl outline-none focus:border-teal-650 text-slate-700"
                >
                  <option value="dr. Amalia Lestari">dr. Amalia Lestari</option>
                  <option value="dr. Rian Satria, Sp.KK">dr. Rian Satria, Sp.KK</option>
                  <option value="drg. Budi Santoso">drg. Budi Santoso</option>
                  <option value="dr. Farida Rahmawati">dr. Farida Rahmawati</option>
                </select>
              </div>
            </div>
          </div>

          {/* Vital Signs metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-4 rounded-xl border border-slate-200">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Tekanan Darah (Systole)</label>
              <div className="flex items-center gap-2">
                <input 
                  type="number"
                  value={newSystole}
                  onChange={e => setNewSystole(Number(e.target.value))}
                  className="w-20 text-xs px-3 py-1.5 border rounded-lg focus:border-teal-600 font-mono"
                  min={50} max={220}
                />
                <span className="text-xs font-mono text-slate-450 text-slate-400">mmHg</span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Tekanan Darah (Diastole)</label>
              <div className="flex items-center gap-2">
                <input 
                  type="number"
                  value={newDiastole}
                  onChange={e => setNewDiastole(Number(e.target.value))}
                  className="w-20 text-xs px-3 py-1.5 border rounded-lg focus:border-teal-600 font-mono"
                  min={30} max={150}
                />
                <span className="text-xs font-mono text-slate-450 text-slate-400">mmHg</span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Suhu Tubuh</label>
              <div className="flex items-center gap-2">
                <input 
                  type="number"
                  step="0.1"
                  value={newTemp}
                  onChange={e => setNewTemp(Number(e.target.value))}
                  className="w-20 text-xs px-3 py-1.5 border rounded-lg focus:border-teal-600 font-mono"
                  min={34} max={43}
                />
                <span className="text-xs font-mono text-slate-450 text-slate-400">&deg;C</span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Berat Badan</label>
              <div className="flex items-center gap-2">
                <input 
                  type="number"
                  value={newWeight}
                  onChange={e => setNewWeight(Number(e.target.value))}
                  className="w-20 text-xs px-3 py-1.5 border rounded-lg focus:border-teal-600 font-mono"
                  min={2} max={250}
                />
                <span className="text-xs font-mono text-slate-450 text-slate-400">Kg</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Diagnosis Utama (ICD-10)</label>
                <input 
                  type="text"
                  placeholder="Contoh: Acute Pharyngitis (J02.9) atau Myalgia (M79.1)"
                  value={newDiagnosis}
                  onChange={e => setNewDiagnosis(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-white border rounded-xl outline-none focus:border-teal-650"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Catatan Klinis / Edukasi Tambahan</label>
                <textarea 
                  rows={3}
                  placeholder="Tulis keluhan pasien, pantangan makanan, atau instruksi rawat mandiri..."
                  value={newNotes}
                  onChange={e => setNewNotes(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-white border rounded-xl outline-none focus:border-teal-650"
                />
              </div>
            </div>

            {/* Interactive Prescription Desk */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col justify-between">
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-emerald-800 uppercase block border-b pb-1">
                  Resep Obat Apotek Terpusat
                </label>
                
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2" id="prescription-input-subform">
                  <div className="sm:col-span-5">
                    <select 
                      value={prescMedicineId} 
                      onChange={e => setPrescMedicineId(e.target.value)}
                      className="w-full text-xs p-2 border rounded-lg bg-white outline-none focus:border-teal-600"
                    >
                      {medicines.map(m => (
                        <option key={m.id} value={m.id}>
                          {m.name} (Stok: {m.stock})
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="sm:col-span-4">
                    <input 
                      type="text"
                      placeholder="Aturan: 3x1 sehari"
                      value={prescDosage}
                      onChange={e => setPrescDosage(e.target.value)}
                      className="w-full text-xs p-2 border rounded-lg bg-white outline-none focus:border-teal-650"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <input 
                      type="number"
                      value={prescQty}
                      onChange={e => setPrescQty(Number(e.target.value))}
                      className="w-full text-xs p-2 border rounded-lg bg-white outline-none focus:border-teal-650 font-mono"
                      min={1} max={100}
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <button 
                      type="button"
                      onClick={handleAddPrescriptionElement}
                      className="w-full h-full p-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg flex items-center justify-center font-bold text-sm cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Prescription list */}
                <div className="space-y-1.5 max-h-[110px] overflow-y-auto pr-1">
                  {currentPrescriptions.map((presc, idx) => {
                    const matchedMed = medicines.find(m => m.id === presc.medicineId);
                    return (
                      <div key={idx} className="flex justify-between items-center text-[11px] bg-slate-50 p-2 rounded-lg border border-slate-100">
                        <div>
                          <span className="font-bold text-slate-800">{presc.medicineName}</span>
                          <span className="mx-2 text-slate-400">|</span>
                          <span className="italic text-slate-600">{presc.dosage}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono bg-sky-50 text-sky-800 px-2 py-0.5 rounded font-bold">Qty: {presc.quantity}</span>
                          <button 
                            type="button" 
                            onClick={() => handleRemovePrescriptionElement(idx)} 
                            className="text-rose-600 font-bold hover:text-rose-800"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  {currentPrescriptions.length === 0 && (
                    <p className="text-[10px] text-slate-400 italic text-center py-4">Belum ada obat yang ditambahkan ke resep verbal ini.</p>
                  )}
                </div>
              </div>

              <div className="text-[10px] text-slate-400 mt-2 font-mono flex justify-between items-center">
                <span>Daftar resep di atas otomatis mengurangi stok farmasi.</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2 border-t">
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
               Selesai & Simpan RME
            </button>
          </div>
        </form>
      )}

      {/* RME Master detail explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="rme-main-workspace">
        
        {/* Patient Record Selection sidebar */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-3 max-h-[500px] overflow-y-auto">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Daftar Rekam Medis Pasien</h3>
          
          <div className="space-y-2.5">
            {filteredRecords.map((rec) => (
              <div 
                key={rec.id}
                onClick={() => setSelectedRecord(rec)}
                className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                  selectedRecord?.id === rec.id
                    ? 'bg-teal-50/60 border-teal-500 shadow-sm'
                    : 'bg-white border-slate-100 hover:border-slate-300'
                }`}
              >
                <div className="flex justify-between items-start gap-1">
                  <h4 className="text-xs font-bold text-slate-800 line-clamp-1">{rec.patientName}</h4>
                  <span className="text-[10px] font-mono text-slate-400 shrink-0 font-bold">{rec.id}</span>
                </div>
                <p className="text-[10px] text-slate-500 font-mono mt-1">{rec.nik}</p>

                <div className="flex items-center justify-between gap-2 mt-3 text-[9px] pt-1.5 border-t border-slate-100/40">
                  <span className="text-slate-400 font-mono">{rec.visitDate}</span>
                  
                  {/* Sync status identifier tiny */}
                  <span className={`flex items-center gap-1 font-bold ${
                    rec.satuSehatId ? 'text-emerald-700' : 'text-amber-700'
                  }`}>
                    {rec.satuSehatId ? (
                      <>
                        <Check className="h-3 w-3" /> SatuSehat
                      </>
                    ) : (
                      <>
                        <Database className="h-3 w-3" /> Lokal
                      </>
                    )}
                  </span>
                </div>
              </div>
            ))}

            {filteredRecords.length === 0 && (
              <p className="text-xs text-slate-400 text-center py-6">Pasien tidak ditemukan.</p>
            )}
          </div>
        </div>

        {/* Selected Record Detail view layout */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          {selectedRecord ? (
            <div className="space-y-6 animate-fadeIn" id="rme-detail-panel">
              
              {/* Patient Basic Profile block */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-slate-100 pb-4">
                <div className="flex gap-3">
                  <div className="p-3 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
                      {selectedRecord.patientName}
                      <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                        selectedRecord.gender === 'Laki-laki' ? 'bg-sky-50 text-sky-700' : 'bg-rose-50 text-rose-700'
                      }`}>
                        {selectedRecord.gender}
                      </span>
                    </h3>
                    <div className="text-[11px] text-slate-400 font-mono mt-0.5 space-x-2">
                      <span>NIK: {selectedRecord.nik}</span>
                      <span>•</span>
                      <span>Lahir: {selectedRecord.dob}</span>
                    </div>
                  </div>
                </div>

                {/* Integration control status */}
                <div className="w-full sm:w-auto text-left sm:text-right space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase">Log SatuSehat ID</span>
                  {selectedRecord.satuSehatId ? (
                    <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-250 px-3 py-1.5 rounded-xl text-xs font-bold font-mono">
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      {selectedRecord.satuSehatId}
                    </div>
                  ) : (
                    <button 
                      onClick={() => handleSatuSehatSync(selectedRecord)}
                      disabled={syncingId !== null}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold px-3 py-1.5 inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm shadow-indigo-100"
                    >
                      {syncingId === selectedRecord.id ? (
                        <>
                          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                          Menyetor...
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          Kirim ke SatuSehat
                        </>
                      )}
                    </button>
                  )}
                  {selectedRecord.satuSehatSyncedAt && (
                    <span className="text-[9px] font-mono text-emerald-600 block">
                      Tersinkronisasi pada {selectedRecord.satuSehatSyncedAt}
                    </span>
                  )}
                </div>
              </div>

              {/* Patient clinical examination details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="vital-signs-dashboard">
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Tekanan Darah</p>
                  <p className="text-lg font-black font-mono mt-1 text-slate-800">
                    {selectedRecord.systole}/{selectedRecord.diastole}
                    <span className="text-xs font-normal text-slate-455 text-slate-400 ml-1">mmHg</span>
                  </p>
                </div>
                
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Suhu Tubuh</p>
                  <p className="text-lg font-black font-mono mt-1 text-slate-800">
                    {selectedRecord.temperature}
                    <span className="text-xs font-normal text-slate-455 text-slate-400 ml-1">&deg;C</span>
                  </p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Berat Badan</p>
                  <p className="text-lg font-black font-mono mt-1 text-slate-800">
                    {selectedRecord.weight}
                    <span className="text-xs font-normal text-slate-455 text-slate-400 ml-1">Kg</span>
                  </p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Indikator Kondisi</p>
                  <p className="text-sm font-bold mt-1.5 text-slate-700">
                    {selectedRecord.temperature > 37.5 ? '⚠️ Demam' : '✅ Normal'}
                  </p>
                </div>
              </div>

              {/* Diagnosis and Notes */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Diagnosis ICD-10</span>
                  <div className="p-3 bg-rose-50/40 border border-rose-100/50 text-rose-950 font-bold rounded-xl text-xs flex items-center gap-2">
                    <HeartPulse className="h-4.5 w-4.5 text-rose-600" />
                    {selectedRecord.diagnosis}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Catatan Klinis Dokter</span>
                  <p className="text-xs text-slate-700 bg-slate-50/60 p-4 border border-slate-100 rounded-xl leading-relaxed">
                    {selectedRecord.notes || 'Tidak ada catatan tambahan klinis dari dokter pemeriksa.'}
                  </p>
                </div>
              </div>

              {/* Prescriptions medicines order detailed */}
              <div className="space-y-3.5">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-bold">Resep Obat Tertulis</span>
                
                <div className="space-y-2">
                  {selectedRecord.prescriptions.map((p, idx) => (
                    <div key={idx} className="p-3 bg-sky-50/20 border border-sky-100 rounded-xl flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-sky-600 shrink-0" />
                        <div>
                          <p className="font-bold text-slate-800">{p.medicineName}</p>
                          <p className="text-[10px] text-slate-500 font-mono mt-0.5">{p.dosage}</p>
                        </div>
                      </div>
                      <span className="font-mono bg-sky-55 font-extrabold text-sky-800 bg-sky-50 px-2.5 py-1 rounded">
                        Jumlah: {p.quantity} Unit
                      </span>
                    </div>
                  ))}
                  {selectedRecord.prescriptions.length === 0 && (
                    <p className="text-xs text-slate-400 italic bg-slate-50 p-4 rounded-xl text-center">Tidak ada resep obat untuk konsultasi ini.</p>
                  )}
                </div>
              </div>

              {/* SatuSehat Payload Simulator Preview Drawer */}
              <div className="bg-slate-900 text-white rounded-xl p-4 font-mono text-[10px] space-y-2">
                <div className="flex justify-between items-center text-slate-400 border-b border-slate-800 pb-2">
                  <span className="flex items-center gap-1">
                    <FileDigit className="h-3.5 w-3.5 text-indigo-400" /> API SatuSehat FHIR Validator Simulator
                  </span>
                  <span>Payload Preview</span>
                </div>
                <p className="text-teal-400 font-bold">// HL7 FHIR Encounter Schema</p>
                <div className="text-slate-200 overflow-x-auto whitespace-pre leading-relaxed text-left max-h-[140px]">
                  {generateFHIRPayload(selectedRecord, 'Encounter')}
                </div>
              </div>

            </div>
          ) : (
            <div className="py-20 text-center text-slate-400 text-xs">
              Silakan pilih Rekam Medis pasien di daftar kiri untuk meninjau riwayat lengkap.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
