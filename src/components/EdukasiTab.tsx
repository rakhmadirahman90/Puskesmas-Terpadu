import React, { useState } from 'react';
import { ARTICLES } from '../data';
import { HealthArticle } from '../types';
import { BookOpen, Calendar, Calculator, Activity, Heart, ShieldAlert, Sparkles, Droplets, Info, Plus, ChevronRight, Check } from 'lucide-react';

export default function EdukasiTab({ onShowToast }: { onShowToast?: (message: string, type: 'success' | 'error' | 'info', title?: string) => void }) {
  const [selectedArticle, setSelectedArticle] = useState<HealthArticle | null>(ARTICLES[0] || null);
  const [activeSubTab, setActiveSubTab] = useState<'edukasi' | 'kalkulator' | 'vaksin'>('edukasi');

  // BMI Calculator States
  const [bmiWeight, setBmiWeight] = useState(65);
  const [bmiHeight, setBmiHeight] = useState(170); // in cm
  const [bmiResult, setBmiResult] = useState<number | null>(null);
  const [bmiCategory, setBmiCategory] = useState('');
  const [bmiAdvice, setBmiAdvice] = useState('');

  // Water target tracker states
  const [waterWeight, setWaterWeight] = useState(60);
  const [waterDrank, setWaterDrank] = useState(500); // starts with 500ml

  // Childhood Vaccination Predictor states
  const [birthDate, setBirthDate] = useState('2026-01-16');

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    const heightInMeters = bmiHeight / 100;
    const bmi = bmiWeight / (heightInMeters * heightInMeters);
    const roundedBmi = Math.round(bmi * 10) / 10;
    setBmiResult(roundedBmi);

    let category = '';
    let advice = '';

    if (roundedBmi < 18.5) {
      category = 'Berat Badan Kurang (Underweight)';
      advice = 'Tambahkan asupan kalori bernutrisi seimbang dari protein hewani dan nabati. Konsultasikan dengan ahli gizi Puskesmas di Poli KIA.';
    } else if (roundedBmi >= 18.5 && roundedBmi < 25) {
      category = 'Berat Badan Ideal / Normal (Healthy)';
      advice = 'Hebat! Pertahankan pola makan kaya serat larut, olahraga rutin minimal 150 menit per minggu, dan lakukan pemeriksaan tensi berkala.';
    } else if (roundedBmi >= 25 && roundedBmi < 30) {
      category = 'Kelebihan Berat Badan (Overweight)';
      advice = 'Atur batasan porsi masakan tinggi gula garam dan lemak jenuh. Perbanyak konsumsi sayur buah mentah serta aktivitas aerobik ringan.';
    } else {
      category = 'Obesitas Klinis (Obese)';
      advice = 'Kelompok risiko tinggi diabetes & hipertensi. Silakan daftarkan diri Anda di Program PROLANIS Puskesmas Tebet untuk pemantauan detak jantung & glukosa gratis.';
    }

    setBmiCategory(category);
    setBmiAdvice(advice);
    onShowToast?.(`Indeks Massa Tubuh Anda berhasil dihitung: ${roundedBmi} (${category})`, 'success', 'KALKULASI LENGKAP');
  };

  const getWaterTarget = () => {
    // Standard formulation: weight (kg) * 35 ml
    return waterWeight * 35;
  };

  const calculateVaccineSchedule = (dobString: string) => {
    const dob = new Date(dobString);
    
    // helper to add months
    const addMonths = (date: Date, months: number) => {
      const d = new Date(date);
      d.setMonth(d.getMonth() + months);
      return d.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    return [
      { name: 'BCG & Polio 1', age: '0 - 1 Bulan', date: addMonths(dob, 1), target: 'Meringankan risiko TBC paru kronis & lumpuh layu.' },
      { name: 'DPT-HB-Hib 1, Polio 2, PCV 1', age: '2 Bulan', date: addMonths(dob, 2), target: 'Mencegah difteri, pertusis, tetanus, hepatitis B, meningitis, dan pneumonia balita.' },
      { name: 'DPT-HB-Hib 2, Polio 3', age: '3 Bulan', date: addMonths(dob, 3), target: 'Dosis lanjutan penguat imun tubuh.' },
      { name: 'DPT-HB-Hib 3, Polio 4, PCV 2', age: '4 Bulan', date: addMonths(dob, 4), target: 'Perlindungan komparatif infeksi patogen pernapasan balita.' },
      { name: 'Campak-Rubella (MR) 1', age: '9 Bulan', date: addMonths(dob, 9), target: 'Menghindari risiko kebutaan akibat campak berat.' },
      { name: 'PCV Booster & MR Booster', age: '12 - 18 Bulan', date: addMonths(dob, 18), target: 'Kekebalan jangka panjang paripurna.' }
    ];
  };

  return (
    <div className="space-y-8" id="edukasi-tab-container">
      
      {/* Tab select sub-navbar */}
      <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-2">
        <button 
          onClick={() => setActiveSubTab('edukasi')}
          className={`px-4 py-3 rounded-xl text-xs font-bold transition-all sm:w-1/3 text-center cursor-pointer ${
            activeSubTab === 'edukasi' 
              ? 'bg-teal-600 text-white shadow-sm' 
              : 'hover:bg-slate-50 text-slate-550 text-slate-600'
          }`}
        >
          📰 Portal Edukasi & Artikel Kesehatan
        </button>
        <button 
          onClick={() => setActiveSubTab('kalkulator')}
          className={`px-4 py-3 rounded-xl text-xs font-bold transition-all sm:w-1/3 text-center cursor-pointer ${
            activeSubTab === 'kalkulator' 
              ? 'bg-teal-600 text-white shadow-sm' 
              : 'hover:bg-slate-50 text-slate-550 text-slate-600'
          }`}
        >
          🧮 Kalkulator Sehat (BMI & Air Hidrasi)
        </button>
        <button 
          onClick={() => setActiveSubTab('vaksin')}
          className={`px-4 py-3 rounded-xl text-xs font-bold transition-all sm:w-1/3 text-center cursor-pointer ${
            activeSubTab === 'vaksin' 
              ? 'bg-teal-600 text-white shadow-sm' 
              : 'hover:bg-slate-50 text-slate-550 text-slate-600'
          }`}
        >
          👶 Jadwal Imunisasi Balita Nasional
        </button>
      </div>

      {/* SUB TAB 1: ARTICLES FEED */}
      {activeSubTab === 'edukasi' && (
        <div className="space-y-8 animate-fadeIn" id="subtab-articles">
          
          {/* Outbreak alert warning banner */}
          <div className="bg-gradient-to-r from-red-900 to-rose-950 text-white p-5 rounded-2xl border border-red-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-red-500/20 text-red-300 rounded-xl font-bold animate-pulse text-lg">
                ⚠️
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold tracking-wider bg-red-500/30 text-red-250 border border-red-500/20 px-2 py-0.5 rounded-full uppercase">
                  Alert Level: Waspada DBD Musiman
                </span>
                <h3 className="text-base font-bold text-white mt-1">
                  Gerakan Pemberantasan Sarang Nyamuk (PSN) 3M Plus Wilayah Tebet
                </h3>
                <p className="text-xs text-red-200 mt-1 max-w-3xl leading-relaxed">
                  Terjadi peningkatan kelembaban lingkungan di wilayah RT04 s/d RT12 Tebet Barat. Mohon warga melakukan 
                  kegiatan pembersihan bak air mingguan secara serempak guna mencegah demam berdarah.
                </p>
              </div>
            </div>
            
            <button 
              onClick={() => {
                const dbdArt = ARTICLES.find(a => a.category === 'Wabah');
                if (dbdArt) setSelectedArticle(dbdArt);
              }}
              className="px-4 py-2.5 bg-red-700 hover:bg-red-650 text-white font-bold rounded-xl text-xs shrink-0 transition-all cursor-pointer border border-red-600"
            >
              Baca Selengkapnya
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left list */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Arsip Artikel Penyuluhan</h3>
              
              <div className="space-y-3">
                {ARTICLES.map((art) => (
                  <div 
                    key={art.id}
                    onClick={() => setSelectedArticle(art)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                      selectedArticle?.id === art.id
                        ? 'bg-teal-50/50 border-teal-500 shadow-sm'
                        : 'bg-white border-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                      <span className="font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded">
                        {art.category}
                      </span>
                      <span>{art.readTime} Baca</span>
                    </div>
                    
                    <h4 className="text-xs font-bold text-slate-800 leading-snug mt-2 group-hover:text-teal-700">
                      {art.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                      {art.excerpt}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right details expanded */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              {selectedArticle ? (
                <article className="space-y-6 animate-fadeIn">
                  <div className="border-b pb-4 space-y-2">
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full uppercase">
                      {selectedArticle.category}
                    </span>
                    <h2 className="text-lg md:text-xl font-bold text-slate-800 leading-snug">
                      {selectedArticle.title}
                    </h2>
                    <div className="flex items-center text-slate-400 text-xs font-mono gap-4 pt-1">
                      <span>Penulis: {selectedArticle.author}</span>
                      <span>•</span>
                      <span>Dirilis: {selectedArticle.publishedAt}</span>
                    </div>
                  </div>

                  <p className="text-slate-700 text-xs md:text-sm leading-relaxed whitespace-pre-line">
                    {selectedArticle.content}
                  </p>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs text-slate-650">
                    <p className="font-extrabold text-slate-800 flex items-center gap-1.5">
                      <Info className="h-4.5 w-4.5 text-teal-650" /> Layanan Bantuan Promkes Puskesmas
                    </p>
                    <p className="leading-relaxed">
                      Butuh sosialisasi atau penyuluhan kesehatan lebih lanjut untuk kelompok RT/RW Anda? Hubungi Divisi Penyuluhan Promkes Tebet di nomor pelayanan WhatsApp 0812-3456-7890.
                    </p>
                  </div>
                </article>
              ) : (
                <p className="text-xs text-slate-400 text-center py-20">Pilih salah satu artikel untuk membaca rincian lengkapnya.</p>
              )}
            </div>

          </div>

        </div>
      )}

      {/* SUB TAB 2: HEALTH CALCULATORS */}
      {activeSubTab === 'kalkulator' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn" id="subtab-calculators">
          
          {/* Index Masa Tubuh - BMI */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
                <Calculator className="h-5 w-5 text-indigo-650" />
                Kalkulator Indeks Massa Tubuh (IMT / BMI)
              </h3>
              <p className="text-slate-450 text-xs">Ukur berat ideal kependudukan guna deteksi dini obesitas atau malnutrisi.</p>
            </div>

            <form onSubmit={calculateBMI} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 block">Berat Badan (Kg)</label>
                  <input 
                    type="number"
                    value={bmiWeight}
                    onChange={e => setBmiWeight(Number(e.target.value))}
                    className="w-full text-xs px-3 py-2 border rounded-xl outline-none focus:border-indigo-600 font-mono bg-white"
                    min={10} max={250}
                    required
                  />
                  <span className="text-[10px] text-slate-400 font-mono">Massa tubuh fisik</span>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 block">Tinggi Badan (cm)</label>
                  <input 
                    type="number"
                    value={bmiHeight}
                    onChange={e => setBmiHeight(Number(e.target.value))}
                    className="w-full text-xs px-3 py-2 border rounded-xl outline-none focus:border-indigo-600 font-mono bg-white"
                    min={40} max={250}
                    required
                  />
                  <span className="text-[10px] text-slate-400 font-mono">Tinggi dalam centimeter</span>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Hitung Skor BMI Saya
              </button>
            </form>

            {bmiResult !== null && (
              <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-150 space-y-2 animate-fadeIn">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-indigo-800 font-bold">Skor BMI Anda:</span>
                  <span className="text-base font-black font-mono text-indigo-900 bg-white px-2.5 py-0.5 rounded-lg border border-indigo-200">
                    {bmiResult} kg/m&sup2;
                  </span>
                </div>
                
                <div>
                  <p className="text-xs font-bold text-indigo-900 uppercase font-mono tracking-wide">{bmiCategory}</p>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{bmiAdvice}</p>
                </div>
              </div>
            )}
          </div>

          {/* Daily Water hydration log */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
                <Droplets className="h-5 w-5 text-sky-505 text-sky-600" />
                Target & Log Hidrasi Cairan Sehat
              </h3>
              <p className="text-slate-450 text-xs text-slate-500">Hitung target asupan air harian dan pantau dengan simulator gelas minum.</p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div>
                  <label className="text-xs font-bold text-slate-600">Sesuaikan Berat Saya (Kg)</label>
                  <input 
                    type="range"
                    min={30}
                    max={120}
                    value={waterWeight}
                    onChange={e => setWaterWeight(Number(e.target.value))}
                    className="w-full mt-2 h-1 bg-slate-205 rounded outline-none accent-sky-600"
                  />
                </div>
                <span className="text-sm font-black font-mono text-slate-700 bg-white p-2 rounded-lg border">
                  {waterWeight} Kg
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-sky-50/40 rounded-xl border border-sky-100 text-center">
                  <p className="text-[10px] text-slate-400 font-mono">TARGET KEBUTUHAN</p>
                  <p className="text-lg font-black font-mono text-sky-850 mt-1">{(getWaterTarget() / 1000).toFixed(2)} Liter</p>
                  <p className="text-[9px] text-slate-450 font-mono mt-0.5">({getWaterTarget()} ml / hari)</p>
                </div>

                <div className="p-3 bg-white border rounded-xl text-center flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] text-slate-400 font-mono">LOG KONSUMSI</p>
                    <p className="text-lg font-black font-mono text-slate-800 mt-1">{waterDrank} ml</p>
                  </div>
                  
                  {/* Progress bar info */}
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-1.5">
                    <div 
                      style={{ width: `${Math.min(100, (waterDrank / getWaterTarget()) * 100)}%` }}
                      className="h-full bg-sky-500 rounded-full"
                    />
                  </div>
                </div>
              </div>

              {/* Action Drink water simulation */}
              <div className="flex gap-2.5">
                <button 
                  onClick={() => {
                    const newAmount = waterDrank + 250;
                    setWaterDrank(newAmount);
                    if (newAmount >= getWaterTarget() && waterDrank < getWaterTarget()) {
                      onShowToast?.("Luar biasa! Target hidrasi air harian Anda telah terpenuhi.", "success", "TARGET HIDRASI");
                    } else {
                      onShowToast?.("Konsumsi air ditambahkan +250ml.", "success", "LOG HIDRASI");
                    }
                  }}
                  className="w-full py-2 bg-sky-100 hover:bg-sky-200 text-sky-850 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Minum +250ml Gelas
                </button>
                <button 
                  onClick={() => {
                    setWaterDrank(0);
                    onShowToast?.("Log asupan air minum harian di-reset.", "info", "LOG RESET");
                  }}
                  className="px-3.5 py-2 hover:bg-slate-100 text-slate-400 rounded-xl text-xs font-mono transition-colors"
                >
                  Reset
                </button>
              </div>

              {waterDrank >= getWaterTarget() ? (
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-150 text-[11px] text-emerald-800 flex items-center gap-1.5 animate-bounce font-mono">
                  <Check className="h-4 w-4 text-emerald-600 font-bold" /> Target Hidrasi Kesehatan Terpenuhi! 👍
                </div>
              ) : null}
            </div>
          </div>

        </div>
      )}

      {/* SUB TAB 3: IMMUNIZATION SCHEDULE PREDICTOR */}
      {activeSubTab === 'vaksin' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-5 animate-fadeIn" id="subtab-immunization">
          <div>
            <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-emerald-650" />
              Kalkulator Jadwal Imunisasi Dasar & Penguat Balita
            </h3>
            <p className="text-slate-450 text-xs">Prediksi estimasi target tanggal wajib vaksin anak Anda agar sinkron dengan KMS SatuSehat.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 uppercase block">Tanggal Lahir Anak (Balita)</label>
              <input 
                type="date"
                value={birthDate}
                onChange={e => {
                  setBirthDate(e.target.value);
                  onShowToast?.(`Estimasi jadwal imunisasi anak terhitung ulang demi pencegahan penyakit sejak lahir.`, 'info', 'KALKULASI IMUNISASI');
                }}
                className="text-xs px-3 py-2 border rounded-xl bg-white outline-none focus:border-teal-600 font-mono w-full sm:w-60"
              />
            </div>
            <div className="text-[10px] text-slate-505 text-slate-500 mt-2 sm:mt-0 leading-relaxed max-w-sm">
               *Sesuai panduan IDAI & Kementerian Kesehatan RI. Jadwal pendaftaran vaksin di Puskesmas dibuka setiap Selasa & Kamis jam 08:00 - 11:30.
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 font-mono uppercase">Rekomendasi Rencana Jadwal Vaksinasi:</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="vaccine-schedule-grid">
              {calculateVaccineSchedule(birthDate).map((v, idx) => (
                <div key={idx} className="p-4 bg-slate-50/50 rounded-xl border border-slate-100/60 hover:border-slate-300 hover:bg-slate-50 transition-all flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                        {v.age}
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono">Tahap {idx + 1}</span>
                    </div>

                    <h5 className="text-xs font-bold text-slate-800">{v.name}</h5>
                    <p className="text-[11px] text-slate-500 leading-snug">{v.target}</p>
                  </div>

                  <div className="mt-4 pt-2 border-t border-slate-100 text-[11px] text-slate-600 font-mono flex items-center justify-between">
                    <span>Target Tanggal:</span>
                    <span className="font-bold text-teal-850">{v.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
