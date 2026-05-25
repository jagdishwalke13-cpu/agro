/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  Sprout, 
  RefreshCw, 
  ShoppingBag, 
  Wrench, 
  Shield, 
  FileText, 
  Play, 
  Pause, 
  Clock, 
  MapPin, 
  Map, 
  Phone, 
  CheckCircle, 
  TrendingUp, 
  Video, 
  BookOpen, 
  Sun, 
  CloudRain, 
  Wind, 
  Thermometer, 
  Lock, 
  Download, 
  CreditCard, 
  Sliders, 
  ChevronRight, 
  Building,
  AlertTriangle,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

interface OwnedMachine {
  id: string;
  name: string;
  sku: string;
  image: string;
  warrantyLeft: string;
  purchaseDate: string;
  lastService: string;
  manualUrl: string;
  horsepower: string;
  engine: string;
  amcStatus: 'Active' | 'None';
  videos: {
    id: string;
    title: string;
    duration: string;
    url: string;
  }[];
}

const OWNED_MACHINERY_DATA: OwnedMachine[] = [
  {
    id: 'p1',
    name: 'TerraTrac 50HP Elite Dual-Clutch Utility Tractor',
    sku: 'TR-HP-D50',
    image: '/images/tractor_main.png',
    warrantyLeft: '4 Years 2 Months remaining',
    purchaseDate: '2025-03-12',
    lastService: '2026-02-15',
    manualUrl: 'TerraTrac_D50_Ops_Manual.pdf',
    horsepower: '50 HP Turbo',
    engine: '3-Cylinder Turbo Diesel',
    amcStatus: 'Active',
    videos: [
      { id: 'v1_1', title: '50HP Engine Oil Change Tutorial', duration: '3:45', url: 'https://assets.mixkit.co/videos/preview/mixkit-tractor-wheels-driving-on-muddy-ground-41655-large.mp4' },
      { id: 'v1_2', title: '3-Point Hydraulic Hitch Linkage Guide', duration: '5:12', url: 'https://assets.mixkit.co/videos/preview/mixkit-tractor-wheels-driving-on-muddy-ground-41655-large.mp4' },
      { id: 'v1_3', title: 'PTO Shaft Dual-Speed Gearing Adjustments', duration: '4:20', url: 'https://assets.mixkit.co/videos/preview/mixkit-tractor-wheels-driving-on-muddy-ground-41655-large.mp4' }
    ]
  },
  {
    id: 'p2',
    name: 'AgriJet Turbo-Flow Orchard Axial-Fan Airblower Sprayer',
    sku: 'SP-AX-F24',
    image: '/images/sprayer_main.png',
    warrantyLeft: '1 Year 4 Months remaining',
    purchaseDate: '2025-08-20',
    lastService: '2026-04-05',
    manualUrl: 'AgriJet_Orchard_Sprayer_User_Guide.pdf',
    horsepower: '24 HP Req Auxiliary',
    engine: 'PTO Drive Linkage',
    amcStatus: 'Active',
    videos: [
      { id: 'v2_1', title: 'Axial Mist Nozzle Calibration & Cleaning', duration: '2:50', url: 'https://assets.mixkit.co/videos/preview/mixkit-gardening-worker-sprinkling-water-on-plants-41053-large.mp4' },
      { id: 'v2_2', title: 'Dual Speed Gearbox Fluid Replacement', duration: '4:15', url: 'https://assets.mixkit.co/videos/preview/mixkit-gardening-worker-sprinkling-water-on-plants-41053-large.mp4' }
    ]
  }
];

export const AccountDashboardScreen: React.FC = () => {
  const { userSession, setView, showToast } = useApp();
  
  // Tabs: 'overview', 'garage', 'logistics', 'finance', 'weather'
  const [activeTab, setActiveTab] = useState<'overview' | 'garage' | 'logistics' | 'finance' | 'weather'>('overview');
  
  // Simulation switches: dual role toggle inside the dashboard!
  const [dashboardRole, setDashboardRole] = useState<'farmer' | 'dealer'>(() => {
    return userSession.role === 'buyer' ? 'dealer' : 'farmer';
  });

  // Active playing video state
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const [activeVideoTitle, setActiveVideoTitle] = useState<string | null>(null);

  // Machinery booking modal states
  const [bookingMachineId, setBookingMachineId] = useState<string | null>(null);
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    issueType: 'Routine AMC Maintenance check',
    preferredDate: '2026-06-05',
    farmLocationNotes: 'Near Amritsar Cooperative Grain Silos, Block 14'
  });

  // Weather simulation state
  const [selectedZone, setSelectedZone] = useState<'Zone A (Wheat)' | 'Zone B (Orchard)' | 'Zone C (Fallow)'>('Zone A (Wheat)');

  // Dynamic B2B re-order states
  const [isReordering, setIsReordering] = useState(false);

  // Synchronize persona switch with the system
  useEffect(() => {
    setDashboardRole(userSession.role === 'buyer' ? 'dealer' : 'farmer');
  }, [userSession.role]);

  // Handle manual login prompt if not authenticated
  if (!userSession.isLoggedIn) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center font-sans">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-900/40 border border-[#2e4d2e] text-[#FF6F00] mb-6">
          <Lock className="h-7 w-7" />
        </div>
        <h2 className="text-xl font-extrabold text-white uppercase tracking-wider">Access Restricted Portal</h2>
        <p className="text-stone-400 text-xs mt-2 max-w-sm mx-auto">
          Please sign inside your AgriCore system node to review registered heavy machines, logistics, and B2B statements.
        </p>
        <button
          onClick={() => setView('auth')}
          className="mt-6 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase text-xs px-8 py-3 tracking-widest shadow-md cursor-pointer transition-all"
        >
          Proceed to Login Terminal
        </button>
      </div>
    );
  }

  // Local helper alerts for weather/crop
  const getAgronomicsAlert = () => {
    if (selectedZone === 'Zone A (Wheat)') {
      return {
        level: 'warning',
        text: '⚠️ High wind gust cycle (42km/h) expected on Wednesday. Avoid heavy spraying of pesticides & calibrate sprinkler lines to low sweep patterns.',
        icon: <Wind className="h-5 w-5 text-amber-500 shrink-0" />
      };
    } else if (selectedZone === 'Zone B (Orchard)') {
      return {
        level: 'danger',
        text: '🌾 Ambient humidity spiking above 85% with moisture nodes saturated. Fungal blight danger detected. Scheduled fungicide misting at 1800 RPM is recommended.',
        icon: <CloudRain className="h-5 w-5 text-red-400 shrink-0" />
      };
    } else {
      return {
        level: 'info',
        text: '✅ Soil moisture humidity is premium (78%). Solenoid zones are balanced. Organic microclimate requires zero chemical adjustments today.',
        icon: <Sun className="h-5 w-5 text-emerald-400 shrink-0" />
      };
    }
  };

  const handleBookService = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBookingSubmitting(true);
    setTimeout(() => {
      setIsBookingSubmitting(false);
      setBookingMachineId(null);
      showToast('Logistics Alert: Field mechanic dispatched under active AMC comprehensive coverage!', 'success');
    }, 1000);
  };

  const handleBulkReorder = () => {
    setIsReordering(true);
    setTimeout(() => {
      setIsReordering(false);
      showToast('Added 50 Bags of Urea (NPK 46%) & 10 Soluble Fertilizer Pails into your checkout supplies!', 'success');
    }, 1200);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 font-sans leading-normal">
      
      {/* Header Info segment */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#2e4d2e]/40 pb-6 mb-8 gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono font-extrabold text-emerald-400 tracking-widest uppercase">
              AGRICORE ENTERPRISE SAAS v1.4
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tight mt-1 flex items-center space-x-2">
            <span>Kisan Control Room Hub</span>
          </h1>
          <p className="text-stone-400 text-xs mt-1">
            Command central for heavy farm machinery, field logistics drops, and B2B corporate tax accounting.
          </p>
        </div>

        {/* Dual-Persona Architect Switch */}
        <div className="flex items-center space-x-2 bg-black/40 border border-[#2e4d2e]/50 p-1.5 rounded-2xl shrink-0 self-start md:self-center">
          <button
            onClick={() => {
              setDashboardRole('farmer');
              showToast('Control board synced: B2C Premium Farmer Mode', 'info');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              dashboardRole === 'farmer' 
                ? 'bg-emerald-600 text-white shadow' 
                : 'text-stone-450 hover:text-white'
            }`}
          >
            🌾 Farmer Mode
          </button>
          <button
            onClick={() => {
              setDashboardRole('dealer');
              showToast('Control board synced: B2B Commercial Dealer Hub', 'info');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              dashboardRole === 'dealer'
                ? 'bg-[#FF6F00] text-black shadow font-extrabold' 
                : 'text-stone-450 hover:text-white'
            }`}
          >
            🏭 B2B Dealer Mode
          </button>
        </div>
      </div>

      {/* Primary Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Interactive Sidebar Column */}
        <aside className="lg:col-span-3 space-y-3">
          
          <div className="rounded-2xl border border-[#2e4d2e]/50 bg-black/40 p-4 space-y-1">
            <div className="flex items-center space-x-3 pb-3 mb-3 border-b border-white/[0.06]">
              <div className="h-10 w-10 bg-emerald-950/40 rounded-xl border border-[#2e4d2e] flex items-center justify-center text-[#FF6F00] font-black font-mono">
                {userSession.fullName.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <span className="text-[9px] font-mono text-stone-500 font-bold uppercase tracking-wider block">Logged Node</span>
                <p className="text-xs font-black text-white truncate leading-tight">{userSession.fullName}</p>
                <span className="text-[10px] text-emerald-400 font-bold block mt-0.5">
                  {dashboardRole === 'dealer' ? '🔥 B2B Prime Dealer' : '🌾 Class-A Farmer'}
                </span>
              </div>
            </div>

            {/* Sidebar Tabs Buttons */}
            <nav className="space-y-1.5">
              <button
                onClick={() => { setActiveTab('overview'); setActiveVideoUrl(null); }}
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-3 text-left transition-all text-xs font-black uppercase tracking-wider cursor-pointer border ${
                  activeTab === 'overview' 
                    ? 'bg-emerald-900/30 border-emerald-600 text-white' 
                    : 'border-transparent text-stone-400 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                <span className="flex items-center space-x-3">
                  <User className="h-4 w-4 text-[#FF6F00]" />
                  <span>Control Hub Home</span>
                </span>
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
              </button>

              <button
                onClick={() => { setActiveTab('garage'); }}
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-3 text-left transition-all text-xs font-black uppercase tracking-wider cursor-pointer border ${
                  activeTab === 'garage' 
                    ? 'bg-emerald-900/30 border-emerald-600 text-white' 
                    : 'border-transparent text-stone-400 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                <span className="flex items-center space-x-3">
                  <Wrench className="h-4 w-4 text-emerald-500" />
                  <span>Digital Garage</span>
                </span>
                <span className="text-[9.5px] bg-[#1a381a] text-emerald-450 border border-emerald-900 font-mono px-2 py-0.5 rounded-full">
                  Owned: 2
                </span>
              </button>

              <button
                onClick={() => { setActiveTab('logistics'); setActiveVideoUrl(null); }}
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-3 text-left transition-all text-xs font-black uppercase tracking-wider cursor-pointer border ${
                  activeTab === 'logistics' 
                    ? 'bg-emerald-900/30 border-emerald-600 text-white' 
                    : 'border-transparent text-stone-400 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                <span className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-amber-500" />
                  <span>Satellite Logistics</span>
                </span>
                <span className="text-[9.5px] bg-amber-950/20 text-amber-500 border border-amber-900/30 font-mono px-2 py-0.5 rounded-full animate-pulse">
                  GPS LIVE
                </span>
              </button>

              <button
                onClick={() => { setActiveTab('finance'); setActiveVideoUrl(null); }}
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-3 text-left transition-all text-xs font-black uppercase tracking-wider cursor-pointer border ${
                  activeTab === 'finance' 
                    ? 'bg-emerald-900/30 border-emerald-600 text-white' 
                    : 'border-transparent text-stone-400 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                <span className="flex items-center space-x-3">
                  <CreditCard className="h-4 w-4 text-emerald-400" />
                  <span>B2B Finance Hub</span>
                </span>
                <Shield className="h-3.5 w-3.5 text-[#FF6F00]" />
              </button>

              <button
                onClick={() => { setActiveTab('weather'); setActiveVideoUrl(null); }}
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-3 text-left transition-all text-xs font-black uppercase tracking-wider cursor-pointer border ${
                  activeTab === 'weather' 
                    ? 'bg-emerald-900/30 border-emerald-600 text-white' 
                    : 'border-transparent text-stone-400 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                <span className="flex items-center space-x-3">
                  <Sun className="h-4 w-4 text-yellow-500" />
                  <span>Crop Meteorologist</span>
                </span>
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
              </button>
            </nav>
          </div>

          {/* Quick Support Badge */}
          <div className="rounded-2xl border border-[#2e4d2e]/30 bg-black/60 p-4 text-center font-sans space-y-3 bg-gradient-to-b from-[#112411]/50 to-[#0c1c0c]/80">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF6F00] text-black mx-auto">
              <Phone className="h-5.5 w-5.5 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-stone-450 uppercase block">Kisan Support Desk</span>
              <strong className="text-sm font-extrabold text-[#E0E7E0] mt-1 block">1800-419-8666</strong>
            </div>
            <p className="text-[10px] text-stone-500 leading-normal">
              Direct telemetry lines. Request specialized heavy tractor mechanic deployment inside 4 hours across Punjab hub locations.
            </p>
          </div>

        </aside>

        {/* Right Content Area Box */}
        <main className="lg:col-span-9 rounded-3xl border border-[#2e4d2e]/40 bg-[#112411]/50 p-6 md:p-8 shadow-2xl relative overflow-hidden backdrop-blur-xs min-h-[580px]">
          
          {/* ========================================================= */}
          {/* TAB 1: DASHBOARD OVERVIEW (HOME)                         */}
          {/* ========================================================= */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Dynamic Welcome Banner based on tractor ownership/purchases */}
              <div className="relative rounded-2xl overflow-hidden min-h-48 border border-[#2e4d2e] bg-stone-950 flex flex-col justify-end p-6 select-none shadow">
                <img 
                  src={
                    dashboardRole === 'dealer'
                      ? '/images/farm_landscape.png'
                      : '/images/direct_trade.png'
                  } 
                  alt="Farmer dynamic backgrounds" 
                  className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-overlay transition-all duration-700 hover:scale-102"
                />
                
                {/* Radial ambient shadows to pop text */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-0" />

                <div className="relative z-10 space-y-1.5">
                  <div className="inline-flex items-center space-x-1 bg-emerald-950/70 border border-emerald-600/30 px-3 py-0.5 rounded-full text-[9px] font-mono font-black text-emerald-400 uppercase tracking-widest leading-normal mb-1.5">
                    {dashboardRole === 'dealer' ? '🏛️ Institutional Account' : '🌾 Class-A Agri Node'}
                  </div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-tight font-display">
                    Welcome back, {userSession.fullName || 'Sardar Jagmeet Singh'}
                  </h2>
                  <p className="text-zinc-350 text-xs font-semibold leading-relaxed max-w-lg">
                    {dashboardRole === 'dealer' 
                      ? 'Global Wholesale supply contracts optimized. Pincode freight estimators and legal credit clearances are active and authorized.'
                      : 'Your heavy dual-clutch utility tractor telemetry is stable. Harvest moisture alerts are locked under Zone A.'
                    }
                  </p>
                </div>
              </div>

              {/* Quick Stats Widgets */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                {/* 1. Total placed orders info */}
                <div className="rounded-xl border border-[#2e4d2e]/40 p-5 bg-black/40 space-y-2">
                  <span className="text-[10px] font-mono font-bold text-stone-450 uppercase tracking-widest block">
                    Total Placed Orders
                  </span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-black text-white font-mono">14</span>
                    <span className="text-xs text-stone-500 font-bold">Orders Logged</span>
                  </div>
                  <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-semibold text-emerald-400">
                    <span>Last Purchase: 3 days ago</span>
                    <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
                  </div>
                </div>

                {/* 2. Active AMC */}
                <div className="rounded-xl border border-[#2e4d2e]/40 p-5 bg-black/40 space-y-2">
                  <span className="text-[10px] font-mono font-bold text-stone-450 uppercase tracking-widest block">
                    Active Contracts (AMC)
                  </span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-black text-[#FF6F00] font-mono">02</span>
                    <span className="text-xs text-stone-500 font-bold">Engines Covered</span>
                  </div>
                  <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-semibold text-emerald-400">
                    <span>Comprehensive Protected</span>
                    <CheckCircle className="h-4 w-4" />
                  </div>
                </div>

                {/* 3. B2B Credit Limit (Dynamic based on Dealer mode) */}
                {dashboardRole === 'dealer' ? (
                  <div className="rounded-xl border border-[#2e4d2e]/40 p-5 bg-gradient-to-br from-[#1b3d1b]/40 to-black/40 space-y-2 ring-1 ring-[#FF6F00]/25 shadow-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono font-extrabold text-[#FF6F00] uppercase tracking-widest block animate-pulse">
                        B2B Available Credit
                      </span>
                      <Building className="h-3.5 w-3.5 text-stone-400" />
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-3xl font-black text-white font-mono">₹10,00,000</span>
                    </div>
                    <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between text-[10.5px] font-semibold text-stone-450">
                      <span>Outstanding Bal: <strong className="text-white font-mono font-bold">₹2,15,400</strong></span>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#2e4d2e]/40 p-5 bg-black/40 space-y-2">
                    <span className="text-[10px] font-mono font-bold text-stone-450 uppercase tracking-widest block">
                      Active Priority Stars
                    </span>
                    <div className="flex items-baseline justify-between">
                      <span className="text-3xl font-black text-white font-mono">03</span>
                      <span className="text-xs text-[#E6B34B] font-bold">Starred Items</span>
                    </div>
                    <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-semibold text-emerald-400 cursor-pointer" onClick={() => setView('catalog')}>
                      <span>Go to priority watch lists</span>
                      <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
                    </div>
                  </div>
                )}

              </div>

              {/* Prompt 6 Digital Garage Highlights inside Overview */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black text-white uppercase tracking-widest font-mono flex items-center space-x-1.5">
                    <Wrench className="h-4.5 w-4.5 text-[#FF6F00]" />
                    <span>Active Machinery Garage Summary</span>
                  </h3>
                  <button onClick={() => setActiveTab('garage')} className="text-[11px] font-bold text-emerald-450 hover:underline inline-flex items-center cursor-pointer">
                    Manage 2 Machines &raquo;
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {OWNED_MACHINERY_DATA.map((mac) => (
                    <div 
                      key={mac.id} 
                      className="p-4 rounded-xl border border-[#2e4d2e]/30 bg-black/25 flex space-x-4 items-center hover:border-emerald-600/30 transition-all cursor-pointer"
                      onClick={() => setActiveTab('garage')}
                    >
                      <img src={mac.image} alt={mac.name} className="h-16 w-16 object-cover rounded-lg border border-[#2e4d2e]/20" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-black text-white truncate">{mac.name}</h4>
                        <div className="flex items-center space-x-2 text-[9.5px] font-mono text-zinc-400 mt-1 uppercase">
                          <span className="text-emerald-400">{mac.sku}</span>
                          <span>·</span>
                          <span>{mac.horsepower}</span>
                        </div>
                        <span className="text-[9px] font-mono font-extrabold text-[#FF6F00] mt-1 block">
                          🛡️ {mac.warrantyLeft}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* B2B Commercial Invoice Ledger preview under Dealer overview tab */}
              {dashboardRole === 'dealer' && (
                <div className="p-5 rounded-2xl border border-dashed border-[#FF6F00]/30 bg-black/40 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.05]">
                    <div className="flex items-center space-x-2">
                      <Building className="h-5 w-5 text-[#FF6F00]" />
                      <span className="text-xs font-black text-white uppercase tracking-wider">Dealer Wholesale Accounts Overview</span>
                    </div>
                    <span className="text-[9.5px] font-mono text-stone-500 uppercase">NABARD cleared</span>
                  </div>
                  <p className="text-xs text-stone-400 leading-normal">
                    You have active NPK fertilizer tax statements generated for the Amritsar distribution pipeline. Total eligible corporate GST credits this month evaluated to **₹42,880**.
                  </p>
                  <div className="flex space-x-3.5">
                    <button 
                      onClick={() => setActiveTab('finance')}
                      className="rounded-xl h-10 bg-[#FF6F00] text-black font-black uppercase text-[10.5px] tracking-wider px-5 cursor-pointer hover:bg-amber-500 transition-all flex items-center space-x-1"
                    >
                      <span>Retrieve Financial Statements</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={handleBulkReorder}
                      className="rounded-xl h-10 border border-[#2e4d2e] bg-[#112411]/40 text-emerald-400 font-black uppercase text-[10.5px] tracking-wider px-5 cursor-pointer hover:bg-[#1a381a] transition-all"
                    >
                      Bulk 50 Bags Re-order
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 2: THE DIGITAL GARAGE                                 */}
          {/* ========================================================= */}
          {activeTab === 'garage' && (
            <div className="space-y-8 animate-fadeIn">
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-white uppercase tracking-wider font-display flex items-center space-x-2">
                    <Wrench className="h-6 w-6 text-emerald-500" />
                    <span>Your Registered Digital Garage</span>
                  </h2>
                  <p className="text-stone-400 text-xs mt-0.5">
                    Track continuous live machine warranties, operational specs, and download authorized service manual logs easily.
                  </p>
                </div>
                {activeVideoUrl && (
                  <button 
                    onClick={() => { setActiveVideoUrl(null); setActiveVideoTitle(null); }}
                    className="font-mono text-[10px] bg-red-955 border border-red-900 text-red-450 hover:text-white px-3 py-1.5 rounded-lg shrink-0 uppercase cursor-pointer"
                  >
                    Close active tutorial player
                  </button>
                )}
              </div>

              {/* Vertical Video Tutorial Screen Overlay if Active */}
              {activeVideoUrl && activeVideoTitle && (
                <div className="border border-[#FF6F00]/40 bg-zinc-950 rounded-2xl overflow-hidden p-4 grid grid-cols-1 md:grid-cols-12 gap-5 animate-scaleIn shadow-2xl relative">
                  <div className="absolute top-2 right-2 z-10">
                    <button 
                      onClick={() => { setActiveVideoUrl(null); setActiveVideoTitle(null); }}
                      className="h-7 w-7 rounded-full bg-stone-900/80 border border-white/10 flex items-center justify-center text-white"
                    >
                      &times;
                    </button>
                  </div>

                  {/* 9:16 aspect vertical phone frame container */}
                  <div className="md:col-span-5 flex justify-center bg-black/60 rounded-xl p-2.5 border border-[#2e4d2e]/55">
                    <div className="relative w-64 max-w-full aspect-[9/16] rounded-3xl overflow-hidden border-8 border-stone-800 bg-[#060e06] shadow-xl">
                      
                      {/* Live 9:16 vertical stream loop */}
                      <video 
                        className="w-full h-full object-cover"
                        src={activeVideoUrl}
                        controls
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                      <div className="absolute top-3 left-1/2 transform -translate-x-1/2 bg-black/70 rounded-full px-3 py-0.5 border border-white/10 z-10">
                        <span className="text-[7.5px] font-black text-[#FF6F00] font-mono tracking-widest">9:16 LIVE CORE</span>
                      </div>
                    </div>
                  </div>

                  {/* Tutorial description & control parameters */}
                  <div className="md:col-span-7 flex flex-col justify-between py-2 text-left">
                    <div className="space-y-3 font-sans">
                      <div className="inline-flex items-center space-x-1.5 rounded-md bg-[#FF6F00]/10 border border-[#FF6F00]/30 px-2 py-0.5 text-[9.5px] font-bold text-[#FF6F00] uppercase tracking-wider leading-normal">
                        <Video className="h-3.5 w-3.5 mr-0.5 inline-block shrink-0" />
                        <span>Interactive Video Tutorial</span>
                      </div>
                      <h3 className="text-base font-black text-white uppercase tracking-wider mt-1">{activeVideoTitle}</h3>
                      <p className="text-stone-400 text-xs leading-relaxed">
                        Step-by-step masterclass walking through correct tractor maintenance protocols from certified AgriCore field mechanics. Ensure safety guidelines and MS-DOS parameters are followed closely.
                      </p>
                      
                      <div className="bg-stone-900 border border-[#2e4d2e]/30 p-3 rounded-lg text-[10.5px] text-emerald-450 leading-relaxed font-mono">
                        ⚙️ Tips: Verify that all pressure gauges drop to baseline zero psi before checking the main filter assembly line. Repeat these steps every 100 service hours.
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between">
                      <span className="text-[10px] font-mono text-zinc-500">Duration: 3m 45s · Certified</span>
                      <button 
                        onClick={() => {
                          showToast('Offline playback caching complete! Ready for remote rural fields.', 'info');
                        }}
                        className="rounded-lg border border-[#2e4d2e] hover:bg-emerald-990 bg-black/30 px-3.5 py-1.5 text-[10px] font-black uppercase text-white cursor-pointer"
                      >
                        Cache Offline Video
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Grid cards for registered machinery props */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {OWNED_MACHINERY_DATA.map((mac) => (
                  <div 
                    key={mac.id} 
                    className="rounded-2xl border border-[#2e4d2e]/40 bg-[#0c1c0c]/70 overflow-hidden flex flex-col justify-between shadow-lg hover:border-emerald-600/30 transition-all group"
                  >
                    {/* Upper content */}
                    <div>
                      <div className="relative h-44 w-full bg-stone-900 border-b border-[#2e4d2e]/20">
                        <img src={mac.image} alt={mac.name} className="w-full h-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-102" />
                        
                        {/* Status bar overlays */}
                        <div className="absolute top-2.5 left-2.5 bg-[#0c1c0c]/85 border border-[#2e4d2e] rounded-lg px-2.5 py-1 text-[9.5px] font-mono font-black text-emerald-450">
                          SKU ID: {mac.sku}
                        </div>

                        {mac.amcStatus === 'Active' && (
                          <div className="absolute top-2.5 right-2.5 bg-emerald-950/85 border border-emerald-500/30 rounded-lg px-2.5 py-1 text-[9.5px] font-semibold text-emerald-400 uppercase tracking-widest">
                            Comprehensive AMC Active
                          </div>
                        )}
                      </div>

                      <div className="p-5 space-y-3.5">
                        <div>
                          <h3 className="text-sm font-black text-white hover:text-emerald-400 leading-snug">{mac.name}</h3>
                          <div className="flex items-center space-x-3.5 font-mono text-[10px] text-stone-500 mt-1 uppercase">
                            <span>Power: {mac.horsepower}</span>
                            <span>·</span>
                            <span>Engine: {mac.engine}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 pt-3.5 border-t border-white/[0.05] text-[10.5px] font-sans">
                          <div>
                            <span className="text-stone-500 text-[9px] font-bold uppercase tracking-wider block font-sans">Registration Date</span>
                            <strong className="text-stone-300 font-mono font-medium">{mac.purchaseDate}</strong>
                          </div>
                          <div>
                            <span className="text-stone-500 text-[9px] font-bold uppercase tracking-wider block font-sans">Last Service Date</span>
                            <strong className="text-stone-300 font-mono font-medium">{mac.lastService}</strong>
                          </div>
                        </div>

                        <div className="p-2.5 rounded-lg bg-emerald-950/25 border border-emerald-900/30 text-[10.5px] text-emerald-450 font-bold flex items-center space-x-2">
                          <Shield className="h-4 w-4 text-[#FF6F00]" />
                          <span>WARRANTY: {mac.warrantyLeft}</span>
                        </div>
                      </div>
                    </div>

                    {/* Operational Actions */}
                    <div className="p-5 pt-0 space-y-3">
                      
                      {/* Video Manual options */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono font-bold text-stone-400 uppercase tracking-tight block">
                          Built-in 9:16 Tutorials & Guides:
                        </span>
                        <div className="space-y-1">
                          {mac.videos.map((vid) => (
                            <button
                              key={vid.id}
                              onClick={() => {
                                setActiveVideoUrl(vid.url);
                                setActiveVideoTitle(`${mac.name} - ${vid.title}`);
                                showToast(`Loading vertical video sequence: ${vid.title}`, 'info');
                                window.scrollTo({ top: 300, behavior: 'smooth' });
                              }}
                              className="w-full text-left p-2.5 rounded-lg border border-[#2e4d2e]/40 hover:border-[#FF6F00]/50 hover:bg-white/[0.02] transition-all flex items-center justify-between text-[11px] text-white cursor-pointer"
                            >
                              <span className="flex items-center space-x-2 font-bold truncate">
                                <Video className="h-3.5 w-3.5 text-[#FF6F00] shrink-0" />
                                <span className="truncate">{vid.title}</span>
                              </span>
                              <span className="font-mono text-[9px] text-stone-450 shrink-0 select-none">
                                {vid.duration} &raquo;
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Manual / Service trigger actions */}
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <button
                          onClick={() => {
                            showToast(`Authorized manual ${mac.manualUrl} downloaded successfully to your local drive!`, 'success');
                          }}
                          className="rounded-lg h-9 border border-[#2e4d2e] hover:bg-[#1a381a] flex items-center justify-center space-x-1.5 text-[10px] font-black uppercase text-[#FF6F00] transition-colors cursor-pointer"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>PDF manual</span>
                        </button>

                        <button
                          onClick={() => setBookingMachineId(mac.id)}
                          className="rounded-lg h-9 bg-emerald-700 hover:bg-emerald-600 flex items-center justify-center space-x-1 px-2.5 text-[10px] font-black uppercase text-white transition-colors cursor-pointer"
                        >
                          <span>Request mechanic</span>
                        </button>
                      </div>

                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 3: ORDER TRACKING & FREIGHT MAP                      */}
          {/* ========================================================= */}
          {activeTab === 'logistics' && (
            <div className="space-y-8 animate-fadeIn text-left">
              
              <div>
                <h2 className="text-xl font-black text-white uppercase tracking-wider font-display flex items-center space-x-2">
                  <MapPin className="h-6 w-6 text-amber-500 animate-pulse" />
                  <span>Freight Cargo Satellite tracking</span>
                </h2>
                <p className="text-stone-400 text-xs mt-0.5">
                  Visual mapping for bulky tractor freight carriers and high-ticket agricultural hardware dispatch terminals.
                </p>
              </div>

              {/* Large Interactive Logistics Interface */}
              <div className="border border-[#2e4d2e] bg-zinc-950 rounded-3xl overflow-hidden p-6 gap-6 grid grid-cols-1 md:grid-cols-12 shadow-2xl">
                
                {/* Simulated SVG Interactive Map Grid (Visual mapping) */}
                <div className="md:col-span-7 rounded-2xl border border-dashed border-[#2e4d2e] bg-black/50 p-3 h-72 relative flex flex-col justify-between overflow-hidden">
                  
                  {/* Symmetrical Vector Compass grid */}
                  <div className="absolute inset-0 opacity-15 pointer-events-none z-0">
                    <svg className="w-full h-full text-emerald-500" xmlns="http://www.w3.org/2000/svg">
                      <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                      <line x1="50%" y1="0" x2="50%" y2="100%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                      <circle cx="50%" cy="50%" r="20%" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                      <circle cx="50%" cy="50%" r="40%" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                    </svg>
                  </div>

                  {/* Satellite mapping points details */}
                  <div className="relative z-10 flex justify-between items-start">
                    <span className="text-[9px] font-mono bg-stone-900 border border-white/5 font-bold px-2 py-0.5 rounded uppercase text-stone-400">
                      SATELLITE GPS: FIXED LOCK
                    </span>
                    <span className="text-[8.5px] font-mono text-emerald-450 uppercase tracking-widest bg-emerald-950/40 p-1 border border-emerald-900 rounded font-black">
                      GRID REF: 31.6340° N, 74.8723° E
                    </span>
                  </div>

                  {/* Animated Route simulation line from Amritsar Hub dispatch terminal */}
                  <div className="absolute top-[40%] left-[20%] right-[30%] h-24 pointer-events-none z-10">
                    <svg className="w-full h-full outline-none" viewBox="0 0 200 100">
                      {/* Base route */}
                      <path d="M10,80 Q90,10 190,40" fill="none" stroke="#2e4d2e" strokeWidth="3" strokeLinecap="round" />
                      
                      {/* Active green completed path */}
                      <path d="M10,80 Q90,10 120,38" fill="none" stroke="#10b981" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="6 2" className="animate-pulse" />
                      
                      {/* Regional depot Amritsar */}
                      <circle cx="10" cy="80" r="5" fill="#E6B34B" />
                      <text x="10" y="93" fill="#A0AFA0" fontSize="7" fontWeight="bold">DEPOT (AMRITSAR)</text>

                      {/* Active Cargo truck icon (as a circle pulse) */}
                      <circle cx="120" cy="38" r="7" fill="#FF6F00" />
                      <circle cx="120" cy="38" r="14" fill="none" stroke="#FF6F00" strokeWidth="1" className="animate-ping" />
                      
                      {/* Destination farm Drop */}
                      <circle cx="190" cy="40" r="5" fill="#10b981" />
                      <text x="145" y="55" fill="#10b981" fontSize="7" fontWeight="black" textAnchor="middle">YOUR FARM DROP</text>
                    </svg>
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-[10px] text-zinc-400 font-mono">
                    <span>Carrier speed: 45 km/h</span>
                    <span>Distance Left: 34.5 KM</span>
                  </div>
                </div>

                {/* Driver contacts and tracker update ledger */}
                <div className="md:col-span-5 flex flex-col justify-between space-y-4">
                  
                  <div className="space-y-4 font-sans">
                    <div className="border-b border-white/[0.05] pb-3">
                      <span className="text-[10px] font-mono font-bold text-stone-500 uppercase tracking-widest block">Logged active drop</span>
                      <strong className="text-sm font-black text-white hover:text-emerald-400 block mt-0.5 uppercase">AM-CARGO-DISPATCH-D50</strong>
                    </div>

                    {/* Driver details card */}
                    <div className="p-3 bg-stone-900 border border-[#2e4d2e]/30 rounded-xl space-y-3">
                      <div className="flex justify-between items-center text-[10.5px]">
                        <span className="text-stone-400 font-bold uppercase text-[9px] tracking-wider block">Assigned Freight Driver</span>
                        <span className="text-emerald-400 font-bold font-mono text-[9px]">SBI Verified</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-black text-white">Sardar Satnam Singh</p>
                          <span className="text-[9.5px] font-mono text-stone-450">Truck License: PB-02-AG-9833</span>
                        </div>
                        <a 
                          href="tel:+919876543210" 
                          onClick={() => showToast('Connecting cellular terminal dialer...', 'info')}
                          className="h-8.5 w-8.5 rounded-full bg-emerald-950 border border-emerald-600/30 flex items-center justify-center text-emerald-400 hover:text-white transition-colors"
                          title="Dial driver mobile"
                        >
                          <Phone className="h-4 w-4 stroke-[2.5]" />
                        </a>
                      </div>
                    </div>

                    {/* Freight specs specs */}
                    <div className="space-y-1.5 font-mono text-[10.5px] text-stone-400">
                      <div className="flex justify-between">
                        <span>Payload:</span>
                        <strong className="text-white">TerraTrac 50HP elite</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Est Droptime:</span>
                        <strong className="text-[#FF6F00] font-sans font-bold">Tuesday, 04:30 PM</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Regional Depot:</span>
                        <strong className="text-white">Amritsar Co-Op No 4</strong>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => showToast('Logistics Alert: Carrier GPS packet requested. Diagnostics return 100% green integrity!', 'success')}
                    className="w-full text-center py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 transition-colors text-white text-xs font-black uppercase tracking-wider cursor-pointer font-sans"
                  >
                    Refresh Real-time Telemetry
                  </button>
                </div>

              </div>

              {/* Standard smaller order bags details */}
              <div className="space-y-3">
                <h3 className="text-xs font-black text-stone-300 uppercase tracking-widest font-mono">
                  Standard Seeds & Pesticides Supply Deliveries
                </h3>
                
                <div className="rounded-xl border border-[#2e4d2e]/40 overflow-hidden bg-black/35 font-sans divide-y divide-[#2e4d2e]/20">
                  {[
                    { id: 'AM-OR-5542', item: 'EcoShield Azadirachtin Bio-Spray (5L Pail)', date: '2026-05-22', status: 'In Transit', count: '1 Pail' },
                    { id: 'AM-OR-2194', item: 'Premium Kalyansona Wheat High-Genetics Seeds', date: '2026-05-18', status: 'Delivered', count: '12 Bags' }
                  ].map((ord) => (
                    <div key={ord.id} className="p-4 flex items-center justify-between text-xs font-sans hover:bg-white/[0.01]">
                      <div>
                        <span className="font-mono text-zinc-500 text-[10px] font-bold block">{ord.id} · Ordered {ord.date}</span>
                        <p className="font-extrabold text-white mt-1">{ord.item}</p>
                        <span className="text-[10px] text-stone-450 block mt-0.5">Quantity payload: {ord.count}</span>
                      </div>
                      <div className="text-right">
                        <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-bold border ${
                          ord.status === 'Delivered' 
                            ? 'bg-emerald-950/40 border-emerald-500/20 text-emerald-400' 
                            : 'bg-amber-950/20 border-amber-500/20 text-blue-400'
                        }`}>
                          {ord.status}
                        </span>
                        <button
                          onClick={() => showToast(`Postal Tracking lookup executed for ${ord.id}`, 'info')}
                          className="block text-[10px] font-bold text-[#FF6F00] hover:underline underline-offset-3 mt-1.5 cursor-pointer uppercase font-mono"
                        >
                          Details &raquo;
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 4: B2B FINANCE & GST HUB (DEALERS SPECIALIZED)       */}
          {/* ========================================================= */}
          {activeTab === 'finance' && (
            <div className="space-y-8 animate-fadeIn text-left">
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-white uppercase tracking-wider font-display flex items-center space-x-2">
                    <Building className="h-6 w-6 text-[#FF6F00]" />
                    <span>Commercial B2B Finance & GST Hub</span>
                  </h2>
                  <p className="text-stone-400 text-xs mt-0.5">
                    Download institutional tax statements, retrieve registered GSTIN clearance indices, and initiate bulk procurement.
                  </p>
                </div>
                
                <button
                  type="button"
                  onClick={() => {
                    showToast('Evaluating Annual Financial Ledger... Statement AM-FY26-CLEAR.pdf downloaded!', 'success');
                  }}
                  className="rounded-lg h-9 border border-[#2e4d2e] hover:bg-[#1a381a] px-4 text-xs font-black uppercase text-emerald-400 flex items-center space-x-2 shrink-0 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Ledger Statement</span>
                </button>
              </div>

              {/* Outstanding Balance credit ledger status */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 rounded-2xl bg-[#0c1c0c]/90 border border-[#2e4d2e] space-y-2">
                  <span className="text-[9.5px] font-mono font-bold text-stone-450 uppercase block">Available Credit line</span>
                  <p className="text-2xl font-black text-white font-mono">₹10,00,000</p>
                  <p className="text-[10px] text-emerald-400 font-bold">Clear NABARD credit limits</p>
                </div>
                <div className="p-5 rounded-2xl bg-black/40 border border-[#2e4d2e]/55 space-y-2">
                  <span className="text-[9.5px] font-mono font-bold text-stone-450 uppercase block">Outstanding Balance</span>
                  <p className="text-2xl font-black text-[#FF6F00] font-mono">₹2,15,400</p>
                  <p className="text-[10px] text-zinc-500 font-medium">Due cycle: 15th June 2026</p>
                </div>
                <div className="p-5 rounded-2xl bg-black/40 border border-[#2e4d2e]/55 space-y-2">
                  <span className="text-[9.5px] font-mono font-bold text-stone-450 uppercase block">GST Eligible Credits Received</span>
                  <p className="text-2xl font-black text-emerald-400 font-mono">₹42,880</p>
                  <p className="text-[10px] text-emerald-300 font-semibold">100% Tax Claims filed</p>
                </div>
              </div>

              {/* B2B wholesale immediate reorder panel */}
              <div className="p-5 rounded-2xl bg-[#FF6F00]/10 border border-[#FF6F00]/35 flex flex-col md:flex-row items-center justify-between gap-4 animate-pulse">
                <div className="space-y-1">
                  <span className="h-2 w-2 rounded-full bg-[#FF6F00] inline-block mr-2 animate-ping" />
                  <strong className="text-xs font-black text-white uppercase tracking-wider font-sans">Wholesale Urea High NPK 46% Refill Active</strong>
                  <p className="text-xs text-stone-400 leading-normal max-w-lg mt-1">
                    Procure standard field chemical compound bags directly under priority wholesale quotes. High B2B discount yields apply.
                  </p>
                </div>

                <button
                  onClick={handleBulkReorder}
                  disabled={isReordering}
                  className="rounded-xl h-11 px-5 text-[#0c1c0c] bg-[#FF6F00] hover:bg-amber-500 transition-colors font-black uppercase text-xs tracking-wider flex items-center space-x-2 shrink-0 cursor-pointer disabled:opacity-55"
                >
                  <RefreshCw className={`h-4 w-4 ${isReordering ? 'animate-spin' : ''}`} />
                  <span>{isReordering ? 'Filing order...' : 'Re-order 50 Bags of Urea'}</span>
                </button>
              </div>

              {/* Symmetrical ledger transaction list */}
              <div className="space-y-4">
                <h3 className="text-xs font-black text-white uppercase tracking-widest font-mono">
                  B2B Tax Invoice & Statement Ledger Files
                </h3>

                <div className="border border-[#2e4d2e]/40 rounded-2xl overflow-hidden bg-black/30 font-sans divide-y divide-[#2e4d2e]/25">
                  {[
                    { receipt: 'AM-TX-982136', date: '2026-05-15', total: '₹2,15,400', items: 'TerraTrac Utility Tractor (Part payment)', code: 'HSN-3101' },
                    { receipt: 'AM-TX-452819', date: '2026-04-10', total: '₹64,280', items: 'Urea NPK Bulk shipment - 50 Bags', code: 'HSN-4422' }
                  ].map((inv) => (
                    <div key={inv.receipt} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.01]">
                      <div>
                        <div className="flex items-center space-x-2 text-[10px] font-mono text-stone-500">
                          <strong className="text-emerald-450">{inv.receipt}</strong>
                          <span>·</span>
                          <span>Filed {inv.date}</span>
                        </div>
                        <p className="text-xs font-extrabold text-white mt-1 uppercase tracking-wide">{inv.items}</p>
                        <span className="text-[10px] text-stone-450 font-mono">Tax Code HSN: {inv.code}</span>
                      </div>

                      <div className="flex items-center space-x-4 self-end sm:self-center">
                        <span className="text-xs font-black text-white font-mono">{inv.total}</span>
                        <button
                          onClick={() => {
                            showToast(`Secured tax invoice ${inv.receipt} processed under verified GSTIN guidelines! PDF downloaded.`, 'success');
                          }}
                          className="rounded-lg border border-[#2e4d2e] hover:bg-emerald-990 hover:border-emerald-600 bg-black/20 p-2 text-emerald-400 font-bold uppercase text-[10.5px] tracking-wider cursor-pointer flex items-center space-x-1"
                        >
                          <Download className="h-3.5 w-3.5 text-[#FF6F00]" />
                          <span>GST PDF</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 5: SMART CROP & WEATHER ADVISOR                      */}
          {/* ========================================================= */}
          {activeTab === 'weather' && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#2e4d2e]/30 pb-4">
                <div>
                  <h2 className="text-xl font-black text-white uppercase tracking-wider font-display flex items-center space-x-2">
                    <Sun className="h-6 w-6 text-yellow-500" />
                    <span>Agronomy Control & Weather Advisor</span>
                  </h2>
                  <p className="text-stone-400 text-xs mt-0.5">
                    Live meteorological warnings linked to high-RHP crop soil profiles and moisture sensor nodes.
                  </p>
                </div>

                {/* Zone selector dropdown */}
                <select
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value as any)}
                  className="rounded-xl h-10 border border-[#2e4d2e] bg-[#0c1c0c] text-emerald-450 text-xs font-bold px-3 py-1 outline-none cursor-pointer"
                >
                  <option value="Zone A (Wheat)">🌾 Punjab Zone A (Wheat acreage)</option>
                  <option value="Zone B (Orchard)">🍎 Punjab Zone B (Dense Orchard)</option>
                  <option value="Zone C (Fallow)">🏜️ Haryana Zone C (Fallow Soil)</option>
                </select>
              </div>

              {/* Weather parameters widgets stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl border border-[#2e4d2e]/30 bg-black/30 flex items-center space-x-3.5">
                  <Thermometer className="h-8 w-8 text-amber-500 shrink-0" />
                  <div>
                    <span className="text-[9.5px] font-mono text-stone-500 font-bold uppercase block">MET_TEMP</span>
                    <strong className="text-base font-black text-white">34.2 °C</strong>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-[#2e4d2e]/30 bg-black/30 flex items-center space-x-3.5">
                  <CloudRain className="h-8 w-8 text-blue-400 shrink-0" />
                  <div>
                    <span className="text-[9.5px] font-mono text-stone-500 font-bold uppercase block">RAIN_CELL</span>
                    <strong className="text-base font-black text-white">4% Chance</strong>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-[#2e4d2e]/30 bg-black/30 flex items-center space-x-3.5">
                  <Wind className="h-8 w-8 text-amber-100/50 shrink-0" />
                  <div>
                    <span className="text-[9.5px] font-mono text-stone-500 font-bold uppercase block">WIND_GUST</span>
                    <strong className="text-base font-black text-white">22 km/h</strong>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-[#2e4d2e]/30 bg-black/30 flex items-center space-x-3.5">
                  <Sprout className="h-8 w-8 text-emerald-500 shrink-0" />
                  <div>
                    <span className="text-[9.5px] font-mono text-stone-500 font-bold uppercase block">SOIL_HUMI</span>
                    <strong className="text-base font-black text-white">78.5% Index</strong>
                  </div>
                </div>
              </div>

              {/* Real-time Dynamic Agronomic alert block */}
              <div className="p-5 rounded-2xl bg-zinc-950/80 border border-[#2e4d2e] flex items-start space-x-4">
                {getAgronomicsAlert().icon}
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider">
                    {selectedZone} Agronomical Recommendations
                  </h4>
                  <p className="text-xs text-stone-400 leading-relaxed font-sans mt-1">
                    {getAgronomicsAlert().text}
                  </p>
                </div>
              </div>

              {/* Solenoid Zone metrics tracker */}
              <div className="space-y-3.5 pt-4">
                <h3 className="text-xs font-black text-stone-300 uppercase tracking-widest font-mono">
                  Automated Solenoid Spot Sprinkler Valves
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans justify-between">
                  {[
                    { zone: 'Amritsar Line A1', flow: '45 L/min', status: 'Active Sprinklers', color: 'emerald' },
                    { zone: 'Amritsar Line B4', flow: '0 L/min', status: 'Skip Cycle (Moisture spike)', color: 'amber' },
                    { zone: 'Bhatinda Pump C', flow: '120 L/min', status: 'Aux Power Tilling Link', color: 'emerald' }
                  ].map((valve, index) => (
                    <div key={index} className="p-4 rounded-xl border border-[#2e4d2e]/30 bg-[#0c1c0c]/40 space-y-2">
                      <div className="flex justify-between items-center text-[10.5px]">
                        <span className="text-stone-300 font-bold">{valve.zone}</span>
                        <span className={`text-[9px] font-mono font-black ${
                          valve.color === 'emerald' ? 'text-emerald-450' : 'text-amber-500'
                        }`}>
                          {valve.flow}
                        </span>
                      </div>
                      <span className="text-[10px] text-zinc-500 font-semibold block">{valve.status}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </main>
      </div>

      {/* ========================================================= */}
      {/* DIALOG MODE OVERLAYS / MODALS                            */}
      {/* ========================================================= */}
      {bookingMachineId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="relative w-full max-w-lg bg-[#0c1c0c] border border-[#2e4d2e] rounded-3xl overflow-hidden flex flex-col shadow-2xl animate-scaleIn">
            
            <div className="p-5 border-b border-[#2e4d2e] bg-[#112411] flex items-center justify-between">
              <span className="text-xs font-black text-white tracking-widest uppercase font-mono flex items-center space-x-2">
                <Wrench className="h-4.5 w-4.5 text-[#FF6F00]" />
                <span>Schedule Comprehensive Wrench AMC Visit</span>
              </span>
              <button 
                onClick={() => setBookingMachineId(null)}
                className="rounded-full p-1 border border-[#2e4d2e] hover:bg-emerald-990 font-bold text-stone-400 text-sm cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleBookService} className="p-6 space-y-4 text-left font-sans text-xs">
              
              <div>
                <label className="block text-[10px] font-bold text-stone-400 uppercase mb-1">Select Service Routine*</label>
                <select
                  value={bookingForm.issueType}
                  onChange={(e) => setBookingForm({...bookingForm, issueType: e.target.value})}
                  className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-black text-white text-xs px-3.5 outline-none focus:border-[#FF6F00]"
                >
                  <option value="Routine AMC Maintenance check">🚜 Routine Annual Fluid & AMC Maintenance checks</option>
                  <option value="Water-Link PTO shaft alignment calibration">⚙️ PTO Shaft Hydraulic alignments calibration</option>
                  <option value="Heavy Gear Clutch checkups">🛠️ Heavy-duty Clutch & Transmission checks</option>
                  <option value="General Engine Overhauls">🔥 On-site direct mechanic deployment for Overhauls</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-400 uppercase mb-1">Preferred Deployment Date*</label>
                <input 
                  type="date"
                  required
                  value={bookingForm.preferredDate}
                  onChange={(e) => setBookingForm({...bookingForm, preferredDate: e.target.value})}
                  className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-black text-white text-xs px-3.5 outline-none focus:border-[#FF6F00] font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-400 uppercase mb-1">Detailed Homestead / Farm landmarks directions*</label>
                <textarea 
                  rows={3}
                  required
                  value={bookingForm.farmLocationNotes}
                  onChange={(e) => setBookingForm({...bookingForm, farmLocationNotes: e.target.value})}
                  className="w-full rounded-xl border border-[#2e4d2e] bg-black text-white text-xs p-3 outline-none focus:border-[#FF6F00] placeholder:text-zinc-650"
                  placeholder="Insert exact rural routing directions..."
                />
              </div>

              <div className="bg-amber-950/25 border border-amber-900/30 p-2.5 rounded-lg text-[9.5px] text-amber-500 font-semibold select-none leading-normal">
                💡 Free Warranties Claim Warning: Submitting this form activates the regional Punjab service logistics branch. No on-site visiting fees will be charged under comprehensive protection.
              </div>

              <div className="pt-4 border-t border-[#2e4d2e]/55 flex space-x-3 justify-end">
                <button
                  type="button"
                  onClick={() => setBookingMachineId(null)}
                  className="rounded-xl px-5 h-10 text-xs font-bold text-stone-400 hover:text-white cursor-pointer"
                >
                  Dismiss
                </button>
                <button
                  type="submit"
                  disabled={isBookingSubmitting}
                  className="rounded-xl px-6 h-10 bg-[#FF6F00] hover:bg-amber-500 text-black font-black uppercase tracking-wider cursor-pointer transition-colors disabled:opacity-50"
                >
                  {isBookingSubmitting ? 'Verifying schedule...' : 'Deploys Regional Field Mechanic'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </section>
  );
};
