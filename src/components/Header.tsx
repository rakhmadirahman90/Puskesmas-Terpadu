import React, { useState, useEffect } from 'react';
import { PUSKESMAS_PROFILE } from '../data';
import { ShieldCheck, MapPin, Phone, Clock, Wifi, Activity } from 'lucide-react';

export default function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    return date.toLocaleDateString('id-ID', options);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WIB';
  };

  return (
    <header className="bg-gradient-to-r from-teal-700 via-teal-800 to-emerald-800 text-white shadow-md border-b border-teal-600">
      <div className="max-w-7xl mx-auto px-4 py-6 md:px-8">
        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">
          
          {/* Main info */}
          <div className="flex items-start gap-4" id="header-brand-section">
            <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 shadow-inner flex items-center justify-center shrink-0">
              <Activity className="h-10 w-10 text-emerald-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold tracking-wider bg-emerald-500/30 text-emerald-200 px-2.5 py-0.5 rounded-full border border-emerald-400/20 uppercase">
                  Puskesmas Terakreditasi Paripurna
                </span>
                <span className="text-xs font-semibold tracking-wider bg-sky-500/30 text-sky-200 px-2.5 py-0.5 rounded-full border border-sky-400/20 uppercase flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-ping"></span>
                  SatuSehat Ready
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight mt-1 text-white">
                {PUSKESMAS_PROFILE.name}
              </h1>
              <p className="text-xs md:text-sm text-teal-100 flex items-center gap-1.5 mt-1.5" id="header-address">
                <MapPin className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                <span className="line-clamp-1">{PUSKESMAS_PROFILE.address}</span>
              </p>
            </div>
          </div>

          {/* Date, Time and Status Grid */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-4 text-xs font-mono bg-teal-950/40 p-3.5 rounded-xl border border-teal-500/20" id="header-status-card">
            
            {/* Clocks */}
            <div className="flex flex-col pr-4 sm:border-r border-teal-500/20 lg:border-r-0 xl:border-r">
              <span className="text-emerald-300 font-semibold">{formatDate(time)}</span>
              <span className="text-base text-white font-bold tracking-wider mt-0.5">{formatTime(time)}</span>
            </div>

            {/* Integrations state */}
            <div className="flex justify-between sm:justify-start items-center gap-4 flex-wrap">
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                <span className="text-teal-200">SatuSehat:</span>
                <span className="text-emerald-300 font-bold">TERKONEKSI</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                <span className="text-teal-200">RME Cloud:</span>
                <span className="text-emerald-300 font-bold">AKTIF</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                <span className="text-teal-200">Antrean:</span>
                <span className="text-emerald-300 font-bold">ONLINE</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
