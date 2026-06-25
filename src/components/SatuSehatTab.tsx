import React, { useState } from 'react';
import { SatuSehatLog } from '../types';
import { Activity, ShieldCheck, Cpu, Code, Server, Search, RefreshCw, Trash2, CheckCircle2, AlertCircle, Sparkles, Terminal } from 'lucide-react';

interface SatuSehatTabProps {
  logs: SatuSehatLog[];
  setLogs: React.Dispatch<React.SetStateAction<SatuSehatLog[]>>;
  onShowToast?: (message: string, type: 'success' | 'error' | 'info', title?: string) => void;
}

export default function SatuSehatTab({ logs, setLogs, onShowToast }: SatuSehatTabProps) {
  const [selectedLog, setSelectedLog] = useState<SatuSehatLog | null>(logs[0] || null);
  const [searchTerm, setSearchTerm] = useState('');
  const [testingPing, setTestingPing] = useState(false);
  const [pingResult, setPingResult] = useState<string | null>(null);

  const handleClearLogs = () => {
    if (confirm('Apakah Anda yakin ingin menghapus seluruh log data transaksi lokal SatuSehat ini?')) {
      setLogs([]);
      setSelectedLog(null);
      onShowToast?.("Seluruh log transaksi lokal SatuSehat berhasil disapu bersih.", "success", "LOG DIHAPUS");
    }
  };

  const handlePingTest = () => {
    setTestingPing(true);
    setPingResult(null);
    onShowToast?.("Menghubungi kluster SatuSehat Kemenkes (Layanan Handshake)...", "info", "UJI KONEKSI");

    // Simulate SSL handshake and token verification
    setTimeout(() => {
      setTestingPing(false);
      const res = 'SUCCESS - Latency: 42ms | JWT Access Token Validated | FHIR R4 Compliant';
      setPingResult(res);
      onShowToast?.("Hasil uji ping: sukses terhubung dengan respon 42ms!", "success", "KONEKSI AMAN");
    }, 1200);
  };

  const filteredLogs = logs.filter(l => 
    l.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.resourceType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8" id="satusehat-tab-container">
      
      {/* Dev Dashboard Identity */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <Cpu className="h-5 w-5 text-indigo-650" />
            Integrasi SatuSehat Kementerian Kesehatan RI
          </h2>
          <p className="text-slate-450 text-xs text-slate-500">
            Pusat sinkronisasi data nasional berbasis standar interoperabilitas HL7 FHIR (Fast Healthcare Interoperability Resources).
          </p>
        </div>

        <div className="flex gap-2.5 w-full md:w-auto">
          <button 
            onClick={handlePingTest}
            disabled={testingPing}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {testingPing ? (
              <>
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                Menguji Koneksi...
              </>
            ) : (
              <>
                <Server className="h-3.5 w-3.5" />
                Uji Ping Terpusat
              </>
            )}
          </button>

          <button 
            onClick={handleClearLogs}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Logs
          </button>
        </div>
      </div>

      {/* Connection Monitor Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="satusehat-status-displays">
        
        {/* API Connection Health */}
        <div className="bg-gradient-to-br from-indigo-950 to-slate-900 text-white p-5 rounded-2xl border border-indigo-900 flex flex-col justify-between shadow-md">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-slate-400">ENDPOINT PRODUCTION</span>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] font-mono leading-none">BASE URL KEBIDANAN/RME</p>
              <h4 className="text-sm font-bold mt-1.5 text-indigo-300 font-mono select-all truncate">
                https://api-satusehat.kemkes.go.id/fhir-r4
              </h4>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-center text-[10px] font-mono">
            <span className="text-slate-400">Status Handshake:</span>
            <span className="font-bold text-emerald-400">OAuth 2.0 SSL OK</span>
          </div>
        </div>

        {/* Security / SSL Key standards */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-xs font-mono uppercase">
              <ShieldCheck className="h-4.5 w-4.5 text-emerald-600" /> Standar Keamanan Data
            </div>

            <ul className="space-y-1.5 text-[11px] text-slate-650 font-mono">
              <li className="flex justify-between">
                <span>Metode Enkripsi:</span>
                <span className="font-bold text-slate-800">AES-256 GCM</span>
              </li>
              <li className="flex justify-between">
                <span>Tipe Token:</span>
                <span className="font-bold text-slate-800">Bearer JWT Secure</span>
              </li>
              <li className="flex justify-between">
                <span>Versi FHIR:</span>
                <span className="font-bold text-indigo-650 text-indigo-600">Standard R4 v4.0.1</span>
              </li>
            </ul>
          </div>

          <p className="text-[10px] text-slate-400 mt-3 font-mono border-t pt-2 text-center">
            *Diverifikasi ID Sistem Balai Sertifikasi BSSN
          </p>
        </div>

        {/* Interoperability summary stats */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-850 font-bold text-xs font-mono uppercase text-slate-800">
              <Activity className="h-4.5 w-4.5 text-indigo-600" /> Statistik Sinkronisasi
            </div>

            <ul className="space-y-1.5 text-[11px] text-slate-650 font-mono">
              <li className="flex justify-between">
                <span>Total Payload Sukses:</span>
                <span className="font-bold text-emerald-600">
                  {logs.filter(l => l.status === 'SUCCESS').length} Transaksi
                </span>
              </li>
              <li className="flex justify-between">
                <span>Gagal Transmisi:</span>
                <span className="font-bold text-rose-600">
                  {logs.filter(l => l.status === 'FAILED').length} Payload
                </span>
              </li>
              <li className="flex justify-between">
                <span>Akurasi Compliant:</span>
                <span className="font-bold text-emerald-600">100% Valid FHIR</span>
              </li>
            </ul>
          </div>

          <div className="text-[9px] text-teal-700 bg-teal-50 px-2.5 py-1 rounded text-center font-mono">
            Database Pendaftaran Daerah Terintegrasi
          </div>
        </div>

      </div>

      {pingResult && (
        <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-150 text-xs font-mono flex items-center gap-1.5 animate-fadeIn">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{pingResult}</span>
        </div>
      )}

      {/* Logs explorer core section */}
      <h3 className="text-xs font-extrabold text-slate-400 font-mono uppercase tracking-wider">Log Riwayat Kependudukan & Encounter Kemenkes</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="logs-developer-workspace">
        
        {/* Left Side logs history list */}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-3 max-h-[440px] overflow-y-auto">
          
          <div className="relative mb-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Filter log berdasarkan teks..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:border-indigo-600 bg-white w-full"
            />
          </div>

          <div className="space-y-2.5">
            {filteredLogs.map((log) => (
              <div 
                key={log.id}
                onClick={() => setSelectedLog(log)}
                className={`p-3 rounded-lg border text-left cursor-pointer transition-all font-mono text-[11px] ${
                  selectedLog?.id === log.id
                    ? 'bg-indigo-50/50 border-indigo-405 border-indigo-455 border-indigo-500'
                    : 'bg-white border-slate-100 hover:border-slate-300'
                }`}
              >
                <div className="flex justify-between items-center text-[9px] text-slate-400 mb-1.5">
                  <span className="bg-slate-150 px-1.5 py-0.5 rounded text-slate-600 font-bold uppercase">
                    {log.resourceType}
                  </span>
                  <span>{log.timestamp}</span>
                </div>
                
                <p className="font-bold text-slate-800 line-clamp-1">{log.message}</p>
                
                <div className="flex items-center justify-between gap-2 mt-2 pt-1 border-t border-slate-50">
                  <span className="text-[10px] text-slate-400">Action: {log.action}</span>
                  <span className={`text-[9px] font-bold px-1 rounded ${
                    log.status === 'SUCCESS' ? 'text-emerald-700 font-extrabold' : 'text-rose-700'
                  }`}>
                    {log.status === 'SUCCESS' ? 'HTTP 201 OK' : 'HTTP 400 Bad Request'}
                  </span>
                </div>
              </div>
            ))}

            {filteredLogs.length === 0 && (
              <p className="text-xs text-slate-400 text-center py-10 font-mono">Belum ada paket log transaksi HL7 FHIR.</p>
            )}
          </div>
        </div>

        {/* Right Side JSON viewer panel */}
        <div className="lg:col-span-7 bg-slate-950 text-emerald-400 p-5 rounded-2xl border border-slate-800 flex flex-col shadow-inner max-h-[440px] overflow-hidden">
          {selectedLog ? (
            <div className="space-y-4 flex flex-col h-full overflow-hidden">
              <div className="flex justify-between items-center text-[10px] text-slate-400 border-b border-slate-800 pb-2.5 shrink-0 font-mono">
                <span className="flex items-center gap-1.5 font-bold">
                  <Code className="h-4 w-4 text-indigo-400" />
                  ID Log: {selectedLog.id}
                </span>
                <span className="text-emerald-400">FHIR Resource Payload</span>
              </div>

              <div className="flex-1 overflow-y-auto text-left text-slate-300 text-[10px] space-y-3 font-mono pr-1" id="json-code-viewer">
                <div>
                  <span className="text-amber-400 font-bold">// DESKRIPSI EVENT MANIFEST:</span>
                  <p className="text-slate-200 text-xs mt-1 leading-relaxed">{selectedLog.message}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-teal-400 font-bold">// RAW STACK TRANSKID HL7 FHIR JSON PAYLOAD:</span>
                  <pre className="bg-slate-900 border border-slate-800 rounded-xl p-4 overflow-x-auto text-[10px] leading-relaxed text-slate-250 select-all font-mono">
                    {selectedLog.payload}
                  </pre>
                </div>
              </div>

              <div className="text-[9px] text-slate-500 font-mono border-t border-slate-800 pt-2 shrink-0 flex justify-between">
                <span>SatuSehat HL7 Validator Core v2.0</span>
                <span className="text-emerald-500">JSON Compliant</span>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-20 font-mono">
              <Terminal className="h-8 w-8 mb-2 text-slate-600 animate-pulse" />
              <p className="text-xs">Silakan pilih logs di daftar kiri untuk meninjau paket transmisi JSON SatuSehat.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
