import React, { useState } from 'react';
import { Medicine } from '../types';
import { Database, Search, AlertTriangle, BatteryCharging, ArrowDown, ShieldAlert, Sparkles, TrendingUp, DollarSign, PlusCircle, PackageCheck } from 'lucide-react';

interface ObatTabProps {
  medicines: Medicine[];
  setMedicines: React.Dispatch<React.SetStateAction<Medicine[]>>;
  onShowToast?: (message: string, type: 'success' | 'error' | 'info', title?: string) => void;
}

export default function ObatTab({ medicines, setMedicines, onShowToast }: ObatTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [showOnlyExpiring, setShowOnlyExpiring] = useState(false);
  const [hasShownExpToast, setHasShownExpToast] = useState(false);
  
  // New drug input state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMed, setNewMed] = useState({
    name: '',
    code: '',
    category: 'Bebas' as const,
    stock: 1000,
    minStock: 200,
    unit: 'Tablet',
    expiryDate: '2028-12-31',
    price: 1000,
    supplier: 'Kimia Farma'
  });

  const handleAddMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMed.name.trim() || !newMed.code.trim()) {
      onShowToast?.("Nama obat dan kode registrasi BPOM wajib diisi.", "error", "DATA OBAT GAGAL");
      return;
    }

    const added: Medicine = {
      id: `OB-${String(medicines.length + 1).padStart(3, '0')}`,
      name: newMed.name.trim(),
      code: newMed.code.trim().toUpperCase(),
      category: newMed.category,
      stock: Number(newMed.stock),
      minStock: Number(newMed.minStock),
      unit: newMed.unit,
      expiryDate: newMed.expiryDate,
      price: Number(newMed.price),
      supplier: newMed.supplier
    };

    setMedicines([...medicines, added]);
    onShowToast?.(`Obat "${added.name}" (${added.code}) berhasil didaftarkan ke apotek induk.`, "success", "REGISTRASI OBAT");
    setNewMed({
      name: '',
      code: '',
      category: 'Bebas',
      stock: 1000,
      minStock: 200,
      unit: 'Tablet',
      expiryDate: '2028-12-31',
      price: 1000,
      supplier: 'Kimia Farma'
    });
    setShowAddForm(false);
  };

  const handleRestock = (id: string) => {
    const target = medicines.find(m => m.id === id);
    if (target) {
      onShowToast?.(`Stok obat "${target.name}" berhasil ditambah +500 unit.`, "success", "RESTOCK APOTEK");
    }
    setMedicines(prev => prev.map(m => {
      if (m.id === id) {
        return { ...m, stock: m.stock + 500 };
      }
      return m;
    }));
  };

  // Check medicines expiring in the next 3 months (90 days)
  const today = new Date();
  const threeMonthsLater = new Date();
  threeMonthsLater.setDate(today.getDate() + 90);

  const expiringSoonMeds = medicines.filter(m => {
    const expDate = new Date(m.expiryDate);
    return expDate >= today && expDate <= threeMonthsLater;
  });

  React.useEffect(() => {
    if (expiringSoonMeds.length > 0 && !hasShownExpToast) {
      const names = expiringSoonMeds.map(m => `"${m.name}" (${m.expiryDate})`).join(', ');
      onShowToast?.(
        `Ada ${expiringSoonMeds.length} obat hampir kedaluwarsa dlm 3 bulan: ${names}.`,
        'error',
        'PERINGATAN KEDALUWARSA'
      );
      setHasShownExpToast(true);
    }
  }, [medicines, onShowToast, hasShownExpToast, expiringSoonMeds]);

  const filteredMeds = medicines.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          m.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === 'Semua' || m.category === categoryFilter;
    
    if (showOnlyExpiring) {
      const expDate = new Date(m.expiryDate);
      const isExpiringSoon = expDate >= today && expDate <= threeMonthsLater;
      return matchesSearch && matchesCat && isExpiringSoon;
    }
    
    return matchesSearch && matchesCat;
  });

  // KPI Calculations
  const totalSku = medicines.length;
  const lowStockCount = medicines.filter(m => m.stock <= m.minStock).length;
  
  const totalValue = medicines.reduce((sum, item) => sum + (item.stock * item.price), 0);
  
  // Check expired drugs (e.g. before 2026-12-31 as simulated exp limit)
  const expCutoff = new Date('2026-12-31');
  const criticalExpCount = medicines.filter(m => new Date(m.expiryDate) <= expCutoff).length;

  const categories = ['Semua', 'Keras', 'Bebas', 'Bebas Terbatas', 'Nutrisi/Vitamin'];

  return (
    <div className="space-y-8" id="obat-tab-container">
      
      {/* Search Header for medicine */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <Database className="h-5 w-5 text-teal-650" />
            Manajemen Obat & Gudang Farmasi Terpusat
          </h2>
          <p className="text-slate-450 text-xs">Pantau ketersediaan stok obat, masa kedaluwarsa, restock otomatis, serta integrasi input resep.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Cari obat, kode, atau distributor..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:border-teal-600 bg-white font-medium text-slate-800 w-full sm:w-60"
            />
          </div>

          <div className="flex gap-2">
            <select 
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              className="px-3 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:border-teal-600 font-medium text-slate-700 bg-white"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-3 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer ml-auto"
            >
              <PlusCircle className="h-4 w-4" /> Masukkan SKU
            </button>
          </div>
        </div>
      </div>

      {/* 1. Analytical Dashboard for Staff */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="medicine-kpi-dashboard">
        
        {/* SKU Count */}
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-[10px] font-mono tracking-wider uppercase">Varian Obat (SKU)</p>
            <h4 className="text-2xl font-black text-slate-800 mt-1">{totalSku} Jenis</h4>
            <p className="text-[10px] text-slate-450 text-slate-400 mt-1">Tersedia di loket farmasi</p>
          </div>
          <div className="p-3 bg-sky-50 text-sky-650 rounded-xl">
            <Database className="h-6 w-6" />
          </div>
        </div>

        {/* Low stock alerts */}
        <div className="bg-white p-5 rounded-xl border border-slate-105 border-slate-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-[10px] font-mono tracking-wider uppercase">Stok Menipis (Alert)</p>
            <h4 className={`text-2xl font-black mt-1 ${lowStockCount > 0 ? 'text-amber-600' : 'text-slate-800'}`}>
              {lowStockCount} SKU
            </h4>
            <span className="text-[10px] font-mono font-medium text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded mt-1.5 inline-block">
              Butuh Restock Segera
            </span>
          </div>
          <div className={`p-3 rounded-xl ${lowStockCount > 0 ? 'bg-amber-50 text-amber-600' : 'bg-slate-50 text-slate-450'}`}>
            <AlertTriangle className="h-6 w-6" />
          </div>
        </div>

        {/* Assets Investment value */}
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-[10px] font-mono tracking-wider uppercase">Valuasi Gudang Obat</p>
            <h4 className="text-2xl font-black text-slate-800 mt-1">
              Rp {totalValue.toLocaleString('id-ID')}
            </h4>
            <p className="text-[10px] text-teal-650 font-semibold mt-1 flex items-center gap-0.5">
              <TrendingUp className="h-3 w-3" /> APB Daerah Teralokasi
            </p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-650 rounded-xl">
            <DollarSign className="h-6 w-6" />
          </div>
        </div>

        {/* Expired soon check */}
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-[10px] font-mono tracking-wider uppercase">Dekat Masa Kedaluwarsa</p>
            <h4 className={`text-2xl font-black mt-1 ${criticalExpCount > 0 ? 'text-rose-600' : 'text-slate-800'}`}>
              {criticalExpCount} Obat
            </h4>
            <span className="text-[10px] font-mono font-semibold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded mt-1.5 inline-block">
              Masa Edar &lt; Des 2026
            </span>
          </div>
          <div className={`p-3 rounded-xl ${criticalExpCount > 0 ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-400'}`}>
            <ShieldAlert className="h-6 w-6" />
          </div>
        </div>

      </div>

      {/* Expiry Warning Notification Banner */}
      {expiringSoonMeds.length > 0 && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-slideDown shadow-xs">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-rose-100 text-rose-700 rounded-xl shrink-0 mt-0.5">
              <ShieldAlert className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-rose-800 tracking-tight flex items-center gap-1.5">
                PERINGATAN LOGISTIK: OBAT DEKAT KEDALUWARSA (&lt; 3 BULAN)
              </h4>
              <p className="text-xs text-rose-600 mt-0.5">
                Terdapat <strong className="font-extrabold text-rose-800">{expiringSoonMeds.length} varian obat</strong> yang akan kedaluwarsa dalam 90 hari mendatang. Mohon koordinasikan untuk diproduksi resepnya terlebih dahulu.
              </p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {expiringSoonMeds.map(m => (
                  <span key={m.id} className="text-[10px] font-mono font-bold px-2 py-0.5 bg-white border border-rose-200 rounded-lg text-rose-700">
                    {m.name} (Exp: {m.expiryDate})
                  </span>
                ))}
              </div>
            </div>
          </div>
          <button
            onClick={() => setShowOnlyExpiring(!showOnlyExpiring)}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer select-none whitespace-nowrap shrink-0 ${
              showOnlyExpiring 
                ? 'bg-rose-600 text-white hover:bg-rose-700' 
                : 'bg-white text-rose-700 hover:bg-rose-100 border border-rose-200'
            }`}
          >
            {showOnlyExpiring ? 'Tampilkan Semua Obat' : 'Saring Obat Risiko'}
          </button>
        </div>
      )}

      {/* 2. Visual Stock Analytics Chart */}
      <div className="bg-gradient-to-br from-indigo-900 to-teal-900 text-white rounded-2xl p-6 border border-teal-850 shadow-sm space-y-4">
        <div>
          <span className="text-[10px] tracking-wider font-mono font-bold bg-white/10 text-emerald-300 border border-white/10 uppercase px-2 py-0.5 rounded-full">
            Indikator Konsumsi Obat
          </span>
          <h3 className="text-lg font-bold mt-1.5">Grafik Volume Persediaan Obat (Analytical Bar)</h3>
          <p className="text-xs text-teal-100">Menampilkan rasio volume ketersediaan obat terhadap batas minimum keamanan puskesmas.</p>
        </div>

        {/* Custom SVG/Tailwind-based responsive horizontal chart bars that look incredible */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-teal-300 font-mono">Daftar Kritis Stok di Bawah Batas</h4>
            <div className="space-y-3">
              {medicines.slice(0, 4).map((med, idx) => {
                const ratio = Math.min(100, Math.round((med.stock / med.minStock) * 100));
                const isCrit = med.stock <= med.minStock;

                return (
                  <div key={med.id} className="text-xs space-y-1">
                    <div className="flex justify-between font-mono">
                      <span className="font-bold">{med.name}</span>
                      <span className={isCrit ? 'text-amber-300 font-bold' : 'text-emerald-300'}>
                        {med.stock} / {med.minStock} {med.unit} ({ratio}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${ratio}%` }}
                        className={`h-full rounded-full transition-all duration-1000 ${
                          isCrit ? 'bg-gradient-to-r from-amber-400 to-rose-500' : 'bg-gradient-to-r from-teal-400 to-emerald-400'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-teal-300 font-mono">Rasio Distribusi Per-Golongan Obat</h4>
            
            {/* Pie representation inside simple CSS blocks */}
            <div className="grid grid-cols-2 gap-3" id="charts-distribution-details">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <span className="text-[10px] font-mono text-slate-300 uppercase">Obat Keras</span>
                <p className="text-lg font-bold font-mono text-rose-300">
                  {medicines.filter(m => m.category === 'Keras').length} Item
                </p>
                <div className="h-1.5 w-full bg-slate-800 rounded-full">
                  <div className="h-full bg-rose-400 rounded-full w-4/6" />
                </div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <span className="text-[10px] font-mono text-slate-300 uppercase">Obat Bebas</span>
                <p className="text-lg font-bold font-mono text-emerald-300">
                  {medicines.filter(m => m.category === 'Bebas').length} Item
                </p>
                <div className="h-1.5 w-full bg-slate-800 rounded-full">
                  <div className="h-full bg-emerald-450 bg-emerald-400 rounded-full w-5/6" />
                </div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <span className="text-[10px] font-mono text-slate-300 uppercase">Bebas Terbatas</span>
                <p className="text-lg font-bold font-mono text-sky-300">
                  {medicines.filter(m => m.category === 'Bebas Terbatas').length} Item
                </p>
                <div className="h-1.5 w-full bg-slate-800 rounded-full">
                  <div className="h-full bg-sky-450 bg-sky-400 rounded-full w-2/6" />
                </div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <span className="text-[10px] font-mono text-slate-300 uppercase">Nutrisi/Vitamin</span>
                <p className="text-lg font-bold font-mono text-amber-300">
                  {medicines.filter(m => m.category === 'Nutrisi/Vitamin').length} Item
                </p>
                <div className="h-1.5 w-full bg-slate-800 rounded-full">
                  <div className="h-full bg-amber-450 bg-amber-400 rounded-full w-3/6" />
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* SKU Insertion Form Display */}
      {showAddForm && (
        <form onSubmit={handleAddMedicine} className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-5 animate-slideDown shadow-inner">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
            <PlusCircle className="h-4.5 w-4.5 text-teal-650" />
            Daftarkan Ragam SKU Obat / Vitamin Baru
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Nama Generik Obat</label>
              <input 
                type="text"
                placeholder="Metformin 500mg"
                value={newMed.name}
                onChange={e => setNewMed({...newMed, name: e.target.value})}
                className="w-full text-xs px-3 py-2 border rounded-xl bg-white outline-none focus:border-teal-650"
                required
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Kode Obat (Kemenkes)</label>
              <input 
                type="text"
                placeholder="MET-50"
                value={newMed.code}
                onChange={e => setNewMed({...newMed, code: e.target.value})}
                className="w-full text-xs px-3 py-2 border rounded-xl bg-white focus:border-teal-600 font-mono"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Golongan Farmakologi</label>
              <select 
                value={newMed.category}
                onChange={e => setNewMed({...newMed, category: e.target.value as any})}
                className="w-full text-xs px-3 py-2 border rounded-xl bg-white focus:border-teal-600 font-semibold text-slate-700"
              >
                <option value="Keras">Obat Keras (Resep Dokter)</option>
                <option value="Bebas">Obat Bebas (Hijau)</option>
                <option value="Bebas Terbatas">Obat Bebas Terbatas (Biru)</option>
                <option value="Nutrisi/Vitamin">Suplemen & Vitamin</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Mitra Distributor (Supplier)</label>
              <input 
                type="text"
                placeholder="Kalbe / Kimia Farma"
                value={newMed.supplier}
                onChange={e => setNewMed({...newMed, supplier: e.target.value})}
                className="w-full text-xs px-3 py-2 border rounded-xl bg-white focus:border-teal-600"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Persediaan Awal (Stock)</label>
              <input 
                type="number"
                value={newMed.stock}
                onChange={e => setNewMed({...newMed, stock: Number(e.target.value)})}
                className="w-full text-xs px-3 py-2 border rounded-xl bg-white focus:border-teal-600 font-mono"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Batas Stok Kritis (Buffer)</label>
              <input 
                type="number"
                value={newMed.minStock}
                onChange={e => setNewMed({...newMed, minStock: Number(e.target.value)})}
                className="w-full text-xs px-3 py-2 border rounded-xl bg-white focus:border-teal-600 font-mono"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Harga Eceran (HET)</label>
              <input 
                type="number"
                value={newMed.price}
                onChange={e => setNewMed({...newMed, price: Number(e.target.value)})}
                className="w-full text-xs px-3 py-2 border rounded-xl bg-white focus:border-teal-600 font-mono"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Masa Kedaluwarsa</label>
              <input 
                type="date"
                value={newMed.expiryDate}
                onChange={e => setNewMed({...newMed, expiryDate: e.target.value})}
                className="w-full text-xs px-3 py-2 border rounded-xl bg-white focus:border-teal-600"
                required
              />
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
              Simpan ke database SKU
            </button>
          </div>
        </form>
      )}

      {/* 3. Centralized Inventory Table list */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" id="medicine-records-table">
        <div className="px-5 py-4 bg-slate-50/70 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider">Tabel Pengawasan Gudang Farmasi</h3>
          <span className="text-[10px] bg-sky-50 text-sky-800 font-mono font-bold px-2 py-0.5 rounded">
            Filtered: {filteredMeds.length} SKU
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/45 text-[10px] text-slate-400 uppercase font-mono border-b border-slate-100">
                <th className="p-4 font-bold">Kode / Nama Obat</th>
                <th className="p-4 font-bold">Golongan</th>
                <th className="p-4 font-bold">Harga Satuan (HET)</th>
                <th className="p-4 font-bold">Stok Logistik</th>
                <th className="p-4 font-bold">Kedaluwarsa</th>
                <th className="p-4 font-bold">Distributor</th>
                <th className="p-4 font-bold text-center">Tindakan Medis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMeds.map((m) => {
                const isCritStock = m.stock <= m.minStock;
                const isCritExp = new Date(m.expiryDate) <= expCutoff;
                const mExpDate = new Date(m.expiryDate);
                const isExpiringSoon = mExpDate >= today && mExpDate <= threeMonthsLater;

                return (
                  <tr key={m.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-extrabold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                          {m.code}
                        </span>
                        <div>
                          <p className="font-bold text-slate-800">{m.name}</p>
                          <p className="text-[9px] text-slate-400 font-mono">ID: {m.id}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        m.category === 'Keras' ? 'bg-rose-50 text-rose-700' :
                        m.category === 'Bebas' ? 'bg-emerald-50 text-emerald-700' :
                        m.category === 'Bebas Terbatas' ? 'bg-sky-50 text-sky-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {m.category}
                      </span>
                    </td>

                    <td className="p-4 font-mono font-bold text-slate-700">
                      Rp {m.price.toLocaleString('id-ID')}
                    </td>

                    <td className="p-4 font-mono">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${isCritStock ? 'text-rose-600 animate-pulse' : 'text-slate-800'}`}>
                          {m.stock}
                        </span>
                        <span className="text-slate-400 text-[10px]">{m.unit}</span>
                        {isCritStock && (
                          <span className="text-[9px] font-bold bg-amber-55 text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded select-none">
                            CRIT {m.minStock}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="p-4 font-mono">
                      <span className={isExpiringSoon ? 'text-rose-600 font-extrabold animate-pulse' : isCritExp ? 'text-amber-600 font-semibold' : 'text-slate-650'}>
                        {m.expiryDate}
                      </span>
                      {isExpiringSoon && (
                        <span className="text-[8px] block font-bold text-rose-700 uppercase tracking-tight">EXP &lt; 3 BLN</span>
                      )}
                      {!isExpiringSoon && isCritExp && (
                        <span className="text-[8px] block font-bold text-amber-600 uppercase">DEKAT EXP</span>
                      )}
                    </td>

                    <td className="p-4 text-slate-500 font-mono">
                      {m.supplier}
                    </td>

                    <td className="p-4 text-center">
                      {isCritStock ? (
                        <button 
                          onClick={() => handleRestock(m.id)}
                          className="px-2.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-[10px] font-bold flex items-center gap-1 mx-auto transition-colors cursor-pointer"
                        >
                          <PackageCheck className="h-3 w-3" /> Restock 500
                        </button>
                      ) : (
                        <button 
                          onClick={() => handleRestock(m.id)}
                          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-[10px] font-semibold flex items-center gap-1 mx-auto transition-colors cursor-pointer"
                        >
                          + Tambah
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filteredMeds.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-400 text-xs">
                    Golongan obat dengan filter pencarian tersebut tidak terdaftar di gudang farmasi.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
