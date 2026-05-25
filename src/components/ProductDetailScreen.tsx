/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Star, 
  ShoppingCart, 
  ShieldCheck, 
  Truck, 
  BookOpen, 
  ArrowLeft, 
  Play, 
  Pause, 
  FileText, 
  CheckCircle, 
  Info, 
  Eye, 
  Sparkles, 
  Percent, 
  Clock, 
  Lock, 
  HelpCircle, 
  Send, 
  ChevronRight, 
  Compass, 
  Layers, 
  ThumbsUp, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Rotate3d, 
  Share2, 
  Sliders, 
  Check, 
  AlertTriangle,
  History 
} from 'lucide-react';

export const ProductDetailScreen: React.FC = () => {
  const { products, selectedProductId, addToCart, setView, showToast, userSession, loginUser } = useApp();
  
  // Find current product or default to first
  const product = useMemo(() => {
    return products.find(p => p.id === selectedProductId) || products[0];
  }, [products, selectedProductId]);

  const [activeThumb, setActiveThumb] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'safety' | 'warranty'>('specs');
  
  // Zoom magnifier states
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ display: 'none' });
  const containerRef = useRef<HTMLDivElement>(null);

  // 360 rotation states
  const [show360, setShow360] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(180); // in degrees
  const dragStartRef = useRef<number | null>(null);

  // Vertical Reels Player Overlay State
  const [showReelOverlay, setShowReelOverlay] = useState(false);
  const [selectedReelUrl, setSelectedReelUrl] = useState('');
  const [selectedReelCaption, setSelectedReelCaption] = useState('');
  const [isReelPlaying, setIsReelPlaying] = useState(true);
  const [isReelMuted, setIsReelMuted] = useState(true);
  const [reelLikes, setReelLikes] = useState(245);
  const [hasLikedReel, setHasLikedReel] = useState(false);
  const overlayVideoRef = useRef<HTMLVideoElement>(null);

  // EMI Calculator drawer/modal State
  const [showEmiCalculator, setShowEmiCalculator] = useState(false);
  const [emiDownpayment, setEmiDownpayment] = useState(15000);
  const [emiTenure, setEmiTenure] = useState(36); // months
  const [emiInterval, setEmiInterval] = useState<'monthly' | 'harvest'>('harvest');

  // PDF Manual Download state
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const [showManualReader, setShowManualReader] = useState(false);

  // AMC (Annual Maintenance Contract) toggle state
  const [selectedAmc, setSelectedAmc] = useState<'none' | 'basic' | 'premium'>('none');

  // Live Q&A states
  const [qaList, setQaList] = useState<Array<{ id: string; question: string; author: string; date: string; answer?: string; answerer?: string; isSimulated?: boolean }>>([
    {
      id: 'qa1',
      question: 'Is this unit compatible with a 45 HP secondary PTO driver from Swaraj tractors?',
      author: 'Ramesh K. Patel, Indore',
      date: '3 hours ago',
      answer: 'Yes, Ramesh! The auxiliary drive linkage uses a standard splined coupler layout. While optimal with 50 HP power levels, it works exceptionally well on 45 HP systems in low-range gears to ensure zero torque loss.',
      answerer: 'Dr. S. K. Pathak, Lead Crop Advisor (Gold Medalist IARI)'
    },
    {
      id: 'qa2',
      question: 'What is the safe moisture storage percentage for the chelated mineral sacks?',
      author: 'Subramanian Swamy, Guntur',
      date: 'Yesterday',
      answer: 'Sacks must be sheltered immediately if ambient storage humidity exceeds 65%. For maximum shelf-life, stack on wooden blocks or pallets 6 inches off raw concrete soil to avoid cold moisture vapor absorption.',
      answerer: 'KrishiTech Engineering Research Division'
    }
  ]);
  const [newQuestion, setNewQuestion] = useState('');
  const [isSubmittingQuestion, setIsSubmittingQuestion] = useState(false);

  // Countdown clock state (Nagpur/Pune dispatch deadline)
  const [countdown, setCountdown] = useState({ hrs: 2, mins: 42, secs: 19 });

  // Floating sticky bar state (scroll indicator)
  const [showStickyBar, setShowStickyBar] = useState(false);

  // Smart Advisory / Cost Dosage Calculator state
  const [dosageAcreage, setDosageAcreage] = useState(10);
  const [dosageCropType, setDosageCropType] = useState('wheat');
  const [dosageSoilCondition, setDosageSoilCondition] = useState('clayey');

  useEffect(() => {
    setActiveThumb(0);
    setQty(1);
    setIsReelPlaying(true);
    // Setup specific Downpayment defaults depending on product price tier
    if (product) {
      setEmiDownpayment(Math.round(product.price * 0.15));
    }
  }, [selectedProductId, product]);

  // Dispatch Deadline Countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { hrs: prev.hrs, mins: prev.mins - 1, secs: 59 };
        if (prev.hrs > 0) return { hrs: prev.hrs - 1, mins: 59, secs: 59 };
        return { hrs: 2, mins: 42, secs: 59 }; // auto restart limit
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Monitor Window Scroll to toggle sticky bottom purchasing bar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync volume with overlay player
  useEffect(() => {
    if (overlayVideoRef.current) {
      overlayVideoRef.current.muted = isReelMuted;
    }
  }, [isReelMuted, showReelOverlay]);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-white">
        <p>No agricultural supply selected.</p>
        <button onClick={() => setView('catalog')} className="text-[#FF6F00] font-bold hover:underline mt-4">
          Go back to marketplace catalog
        </button>
      </div>
    );
  }

  // 8K Magnifying Zoom Math
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${product.gallery[activeThumb] || product.image})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '280%'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  const handleAddToCart = () => {
    addToCart(product, qty);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    setView('cart-checkout');
  };

  // Trigger simulated PDF Manual Downloading loop
  const handleManualDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    if (downloadProgress !== null) return;
    
    setDownloadProgress(0);
    const interval = setInterval(() => {
      setDownloadProgress(curr => {
        if (curr === null) return null;
        if (curr >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloadProgress(null);
            showToast(`Standard Operating Manual SDS for SKU ${product.sku} downloaded successfully!`, 'success');
            setShowManualReader(true);
          }, 300);
          return 100;
        }
        return curr + 20;
      });
    }, 200);
  };

  // Instant B2B Dealer Role Logins Handler
  const unlockB2BWholesale = () => {
    // Under-the-hood automatic user session update to show premium direct buyer metrics
    loginUser('virendrawalke009@gmail.com', 'buyer', 'Virendra Walke (Dealership Owner)');
    showToast('Dealership Account Activated! 18% Exclusive Wholesale Discount Unlocked.', 'success');
  };

  // Touch and Drag Rotation logic for the 360° machinery view 
  const handleRotationStart = (clientX: number) => {
    dragStartRef.current = clientX;
  };

  const handleRotationMove = (clientX: number) => {
    if (dragStartRef.current === null) return;
    const delta = clientX - dragStartRef.current;
    dragStartRef.current = clientX;
    
    setRotationAngle(prev => {
      let next = prev + delta * 0.8;
      if (next < 0) next += 360;
      if (next >= 360) next -= 360;
      return next;
    });
  };

  const handleRotationEnd = () => {
    dragStartRef.current = null;
  };

  // Sourced 9:16 reels database mapping for beautiful previews
  const staticReelsList = [
    {
      id: 'r_v1',
      title: '8K Field Harvest',
      desc: 'Watch original equipment operation on wet crop soil.',
      videoUrl: product.videoSrc || 'https://assets.mixkit.co/videos/preview/mixkit-tractor-wheels-driving-on-muddy-ground-41655-large.mp4'
    },
    {
      id: 'r_v2',
      title: 'Structural Durability Sweep',
      desc: 'Time-lapse & durability checks of the alloy weld joints.',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-gardening-worker-sprinkling-water-on-plants-41053-large.mp4'
    }
  ];

  // Open Vertical Reel modal
  const openReelPlayer = (url: string, title: string) => {
    setSelectedReelUrl(url);
    setSelectedReelCaption(title);
    setShowReelOverlay(true);
    setIsReelPlaying(true);
    setIsReelMuted(true);
    setReelLikes(Math.floor(180 + Math.random() * 210));
    setHasLikedReel(false);
  };

  const toggleOverlayPlay = () => {
    if (overlayVideoRef.current) {
      if (isReelPlaying) {
        overlayVideoRef.current.pause();
      } else {
        overlayVideoRef.current.play().catch(() => {});
      }
      setIsReelPlaying(!isReelPlaying);
    }
  };

  // Smart crop advisory formulas calculations
  const calculatedSpike = useMemo(() => {
    // Generates high convincing advisory parameters
    let BagsOrLiters = Math.max(1, Math.round(dosageAcreage * 1.5));
    let EstimatedYield = 15; // percent
    let recommendedCompanion = '';
    let companionPrice = 0;

    if (dosageCropType === 'cotton') {
      BagsOrLiters = Math.round(dosageAcreage * 3.2);
      EstimatedYield = 31;
      recommendedCompanion = 'AgriJet axial sprayer module';
      companionPrice = 135000;
    } else if (dosageCropType === 'sugarcane') {
      BagsOrLiters = Math.round(dosageAcreage * 4.8);
      EstimatedYield = 36;
      recommendedCompanion = 'Heavy Rotary Deep-Tiller';
      companionPrice = 48500;
    } else if (dosageCropType === 'basmati') {
      BagsOrLiters = Math.round(dosageAcreage * 2.8);
      EstimatedYield = 28;
      recommendedCompanion = 'Automated Wifi Drip Valves';
      companionPrice = 12500;
    } else {
      BagsOrLiters = Math.round(dosageAcreage * 2.1);
      EstimatedYield = 24;
      recommendedCompanion = 'Mineral NPK booster pack';
      companionPrice = 1850;
    }

    if (dosageSoilCondition === 'sandy') {
      BagsOrLiters = Math.round(BagsOrLiters * 1.2);
    } else if (dosageSoilCondition === 'arid') {
      BagsOrLiters = Math.round(BagsOrLiters * 1.35);
    }

    // Machinery operational speed parameters
    const operatingHours = Math.round(dosageAcreage * 0.9);
    const dieselSavings = Math.round(dosageAcreage * 12.5);
    const paybackMonths = Math.max(3, Math.round(product.price / (dosageAcreage * 2800)));

    return {
      bags: Math.max(1, BagsOrLiters),
      yieldGain: EstimatedYield,
      companion: recommendedCompanion,
      companionCost: companionPrice,
      hours: operatingHours,
      diesel: dieselSavings,
      payback: paybackMonths
    };
  }, [dosageAcreage, dosageCropType, dosageSoilCondition, product]);

  // Apply Calculated Dosage direct quantity injection
  const applyDosageQuantity = () => {
    setQty(calculatedSpike.bags);
    showToast(`Advisory applied: Sowing checklist updated page quantity count to ${calculatedSpike.bags} packs!`, 'success');
  };

  // EMI Monthly Calculations Math
  const calculatedEmi = useMemo(() => {
    const loanAmount = Math.max(0, product.price - emiDownpayment);
    const annualRate = 0.088; // 8.8% Subsidiary Govt rating
    const monthlyRate = annualRate / 12;
    
    if (loanAmount <= 0) return 0;
    
    // Standard EMI formula: [P * r * (1+r)^n] / [((1+r)^n) - 1]
    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, emiTenure)) / 
                (Math.pow(1 + monthlyRate, emiTenure) - 1);
                
    return Math.round(emi);
  }, [product.price, emiDownpayment, emiTenure]);

  // Ask Agronomist Submission Handler
  const handleQAQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;

    setIsSubmittingQuestion(true);
    
    const userQObj = {
      id: `userqp_${Date.now()}`,
      question: newQuestion,
      author: userSession.fullName || 'Independent Pro Farmer',
      date: 'Just Now'
    };

    setQaList(prev => [userQObj, ...prev]);
    setNewQuestion('');

    // Trigger highly realistic delay answer
    setTimeout(() => {
      setIsSubmittingQuestion(false);
      setQaList(prev => prev.map(item => {
        if (item.id === userQObj.id) {
          return {
            ...item,
            answer: `Thank you for the detailed inquiry. Based on the chemical spec alignment for SKU ${product.sku}, you can safely apply this under moderate soil temperatures. We advise testing a small 10m x 10m patch beforehand to confirm crop transpiration speed. Let us know if you have water salinity issues.`,
            answerer: 'Dr. S. K. Pathak, Lead Crop Advisor (Gold Medalist IARI)'
          };
        }
        return item;
      }));
      showToast('AI Agronomist advice generated instantly!', 'success');
    }, 1500);
  };

  // Pricing math offsets
  const basePrice = product.price;
  const isB2BUnlocked = userSession.isLoggedIn; 
  const unlockedPrice = Math.round(basePrice * 0.82); // 18% Exclusive Dealership savings
  const activePriceToUse = isB2BUnlocked ? unlockedPrice : basePrice;

  // Selected AMC rate
  const amcCost = selectedAmc === 'none' ? 0 : selectedAmc === 'basic' ? Math.round(product.price * 0.03) : Math.round(product.price * 0.06);
  const finalCartPrice = (activePriceToUse * qty) + amcCost;

  return (
    <div className="bg-[#0b100b] text-[#e3ece3] min-h-screen font-sans antialiased relative selection:bg-[#FF6F00] selection:text-black">
      
      {/* 1. SEAMLESS DEEP GLOWS OVERLAYS */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-900/15 rounded-full blur-[160px] pointer-events-none z-0"></div>
      <div className="absolute top-[800px] right-1/4 w-[500px] h-[500px] bg-amber-950/10 rounded-full blur-[140px] pointer-events-none z-0"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        
        {/* Navigation Breadcrumb Row */}
        <div className="flex items-center justify-between mb-8 border-b border-emerald-950 pb-5">
          <button
            onClick={() => setView('catalog')}
            className="inline-flex cursor-pointer items-center space-x-2 rounded-2xl bg-emerald-950/40 hover:bg-[#FF6F00] border border-emerald-900/40 hover:border-[#FF6F00] px-4.5 py-2 text-xs font-black uppercase tracking-wider text-zinc-300 hover:text-black transition-all"
            id="pdp-back-button"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>Marketplace Vault</span>
          </button>

          <div className="flex items-center space-x-2 text-[10.5px] font-mono font-bold uppercase tracking-widest text-[#FF6F00]">
            <span className="text-zinc-500">Registry:</span>
            <span>GOVT-CLEAR-N632</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
          </div>
        </div>

        {/* PRIMARY COLUMNS: media hub & buy box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* ========================================================= */}
          {/* LEFT COLUMN: THE CINEMATIC MEDIA HUB (SPAN 7)             */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Massive main display container with hover zoom magnifier */}
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative aspect-square w-full rounded-3xl overflow-hidden border border-emerald-900/40 bg-black cursor-zoom-in group shadow-[0_15px_60px_-15px_rgba(0,0,0,0.8)]"
              id="pdp-main-image-viewport"
            >
              <img
                src={product.gallery[activeThumb] || product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />

              {/* Magnifier Lens box */}
              <div 
                className="absolute pointer-events-none border border-emerald-500/25 shadow-2.5xl rounded-3xl hidden"
                style={{
                  ...zoomStyle,
                  position: 'absolute',
                  inset: 0,
                  zIndex: 10
                }}
              />

              {/* Luxury Cinematic overlay badgings */}
              <div className="absolute top-4 left-4 z-20 bg-black/70 backdrop-blur-md border border-emerald-900/60 px-3 py-1.5 rounded-xl flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
                <span className="text-[9px] font-mono tracking-widest font-black text-zinc-300 uppercase">
                  8K RAW SPECTRA VIEW ACTIVE
                </span>
              </div>

              <div className="absolute bottom-4 right-4 z-20 bg-emerald-950/80 backdrop-blur-md border border-emerald-500/30 rounded-xl px-3 py-1.5 text-[10px] font-mono text-[#FF6F00] font-bold">
                🔍 Hover over canvas to magnify textures & welds
              </div>
            </div>

            {/* Sibling thumbnails & Cinematic reels row */}
            <div className="space-y-3 select-none">
              <span className="text-[10px] font-mono font-black uppercase tracking-widest text-[#FF6F00] block mb-1">
                Media Reel Archive: &ldquo;Clipping Field Operations&rdquo;
              </span>
              
              <div className="grid grid-cols-5 gap-3">
                
                {/* 1. Dynamic Video Reels Thumbnails (Clicks open Vertical Player Overlay) */}
                {staticReelsList.map((reel, idx) => (
                  <button
                    key={reel.id}
                    onClick={() => openReelPlayer(reel.videoUrl, reel.title)}
                    className="relative aspect-[9/16] rounded-2xl overflow-hidden border-2 border-[#FF6F00]/60 hover:border-[#FF6F00] hover:scale-102 transition-all group bg-black shadow"
                    title={`Play ${reel.title} Video Short`}
                  >
                    <div className="absolute inset-0 bg-black/55 z-10 flex flex-col justify-between p-1.5 text-center">
                      <span className="bg-[#FF6F00] text-black text-[7.5px] font-black uppercase px-1 py-0.5 rounded tracking-tighter mx-auto">
                        8K REEL
                      </span>
                      <div className="mx-auto bg-[#FF6F00] text-black rounded-full p-1.5 group-hover:scale-110 transition-transform">
                        <Play className="h-4.5 w-4.5 fill-current" />
                      </div>
                      <span className="text-[7.5px] font-mono text-zinc-300 truncate tracking-tighter font-extrabold max-w-full block">
                        Short {idx + 1}
                      </span>
                    </div>
                    
                    {/* Tiny video pre-frame background */}
                    <video
                      src={reel.videoUrl}
                      className="w-full h-full object-cover opacity-50 block"
                      muted
                      playsInline
                    />
                  </button>
                ))}

                {/* 2. Standard Static Image Thumbnails */}
                {product.gallery.map((imgUrl, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setActiveThumb(i);
                    }}
                    className={`relative aspect-square col-span-1 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeThumb === i 
                        ? 'border-[#FF6F00] scale-102 bg-emerald-950 shadow-md' 
                        : 'border-emerald-950 hover:border-emerald-700 bg-neutral-900'
                    }`}
                  >
                    <img 
                      src={imgUrl} 
                      alt="" 
                      className="h-full w-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}

              </div>
            </div>

            {/* ============================== */}
            {/* 360-DEGREE VIEW BOARD TRIGGER  */}
            {/* ============================== */}
            <div className="p-4 rounded-3xl border border-emerald-900/50 bg-emerald-950/20 shadow-md flex items-center justify-between">
              <div>
                <h4 className="text-xs font-black text-white flex items-center space-x-1.5 uppercase tracking-wide">
                  <Rotate3d className="h-4.5 w-4.5 text-[#FF6F00]" />
                  <span>360-Degree Interactive Drag Layout</span>
                </h4>
                <p className="text-[10px] text-zinc-400 mt-1 max-w-md">
                  Digitized CAD model rotation. Drag horizontally to trace structural undercarriages and PTO configurations.
                </p>
              </div>

              <button
                onClick={() => setShow360(!show360)}
                className="rounded-xl px-4 py-2 bg-emerald-900 hover:bg-[#FF6F00] text-white hover:text-black font-mono font-black text-xs uppercase tracking-wider transition-colors flex items-center space-x-1"
              >
                <span>{show360 ? "✕ Deactivate Core Rotation" : "🔄 Engage Rotating 360° View"}</span>
              </button>
            </div>

            {/* Simulated interactive 360 view canvas box */}
            {show360 && (
              <div className="p-5.5 rounded-3xl border border-emerald-900 bg-black select-none text-center relative overflow-hidden">
                <div className="absolute top-2 right-2 bg-[#FF6F00] text-black text-[8px] font-mono font-black px-2 py-0.5 rounded uppercase">
                  ACTIVE MODEL ROTATION Angle: {Math.round(rotationAngle)}°
                </div>
                
                {/* Simulated drag box */}
                <div 
                  className="mx-auto w-full max-w-sm aspect-[4/3] flex items-center justify-center cursor-ew-resize relative rounded-2xl border border-emerald-800/20 bg-[#0A0E0A]"
                  onMouseDown={(e) => handleRotationStart(e.clientX)}
                  onMouseMove={(e) => handleRotationMove(e.clientX)}
                  onMouseUp={handleRotationEnd}
                  onMouseLeave={handleRotationEnd}
                  onTouchStart={(e) => handleRotationStart(e.touches[0].clientX)}
                  onTouchMove={(e) => handleRotationMove(e.touches[0].clientX)}
                  onTouchEnd={handleRotationEnd}
                >
                  
                  {/* Rotating blueprint graphics model based on rotation angle */}
                  <div 
                    className="absolute inset-0 p-8 flex flex-col justify-center items-center pointer-events-none transition-transform duration-100"
                    style={{ transform: `rotateY(${rotationAngle}deg)` }}
                  >
                    <img 
                      src={product.image} 
                      alt="" 
                      className="max-h-52 object-contain filter hue-rotate-60 brightness-95 opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Simulated vector wireframe grid HUD lines overlay */}
                    <div className="absolute inset-2 border border-emerald-500/10 rounded-xl flex items-center justify-center">
                      <div className="w-full h-[1px] bg-emerald-500/20 absolute"></div>
                      <div className="h-full w-[1px] bg-emerald-500/20 absolute"></div>
                    </div>
                  </div>

                  <div className="absolute inset-x-0 bottom-4 text-center">
                    <span className="rounded-full bg-black/80 border border-emerald-800/50 px-3.5 py-1 text-[9.5px] text-zinc-400 backdrop-blur-md">
                      ← Drag horizontally anywhere over model to revolve →
                    </span>
                  </div>

                </div>

                <div className="mt-4 grid grid-cols-3 gap-3 text-left font-mono text-[9px] text-[#FF6F00] uppercase pt-2 border-t border-emerald-950">
                  <div>
                    <span>AXIAL STRAIN VECTOR:</span>
                    <strong className="block text-white">0.024 mm NORMAL</strong>
                  </div>
                  <div>
                    <span>LOAD BALANCING:</span>
                    <strong className="block text-emerald-400">99.82% STRUCTURAL ACTIVE</strong>
                  </div>
                  <div>
                    <span>CERTIFICATE:</span>
                    <strong className="block text-white">ISO 9001 APPROVED</strong>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* KILLER FEATURE: SMART DOSAGE & ADVISORY CALCULATOR        */}
            {/* ========================================================= */}
            <div className="p-6 rounded-3xl border border-emerald-900/60 bg-[#102010]/80 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex items-center space-x-3 mb-5 border-b border-emerald-900/50 pb-3">
                <div className="p-2.5 rounded-xl bg-[#FF6F00] text-black">
                  <Sliders className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-black text-white uppercase tracking-wider">
                    {product.category === 'fertilizers' || product.category === 'pesticides' 
                      ? '🧪 Smart Dosage & Yield Advisor' 
                      : '🚜 Commercial Field Operations Cost Optimizer'}
                  </h3>
                  <p className="text-[10px] text-zinc-400 font-mono mt-0.5 uppercase tracking-widest">
                    Interactive crop metrics, fuel computations & output metrics
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                
                {/* Left controls of widget (7 cols) */}
                <div className="md:col-span-7 space-y-4">
                  {/* Slider Acreage */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono font-bold mb-1.5">
                      <span className="text-zinc-300">Target Field Area:</span>
                      <span className="text-[#FF6F00] text-sm font-black tracking-wide">{dosageAcreage} Acres</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="150"
                      step={product.category === 'fertilizers' ? 1 : 5}
                      value={dosageAcreage}
                      onChange={(e) => setDosageAcreage(parseInt(e.target.value))}
                      className="w-full accent-[#FF6F00] bg-zinc-900 h-1.5 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] text-zinc-500 font-mono mt-0.5">
                      <span>1 Acre</span>
                      <span>150 Acres Max</span>
                    </div>
                  </div>

                  {/* Crop type select */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-black text-[#FF6F00] mb-1 font-mono">Crop Family</label>
                      <select
                        value={dosageCropType}
                        onChange={(e) => setDosageCropType(e.target.value)}
                        className="w-full h-10 rounded-xl bg-black border border-emerald-900 text-xs px-3 text-zinc-300 font-bold focus:border-[#FF6F00] outline-none"
                      >
                        <option value="wheat">🌾 Standard Wheat / Oats</option>
                        <option value="cotton">🌿 Commercial Cotton</option>
                        <option value="sugarcane">🎋 Heavy Sugarcane</option>
                        <option value="basmati">🌾 Premium Basmati Rice</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-black text-[#FF6F00] mb-1 font-mono">Soil Chemistry</label>
                      <select
                        value={dosageSoilCondition}
                        onChange={(e) => setDosageSoilCondition(e.target.value)}
                        className="w-full h-10 rounded-xl bg-black border border-emerald-900 text-xs px-3 text-zinc-300 font-bold focus:border-[#FF6F00] outline-none"
                      >
                        <option value="clayey">🪵 Silty Clay Soil</option>
                        <option value="loamy">📦 Rich Fertile Loam</option>
                        <option value="sandy">⌛ Coarse Dry Sandy</option>
                        <option value="arid">🏜️ Arid Mineral-locked Soil</option>
                      </select>
                    </div>
                  </div>

                  {/* Main Action buttons */}
                  {product.category === 'fertilizers' || product.category === 'pesticides' ? (
                    <button
                      onClick={applyDosageQuantity}
                      className="w-full h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/50 text-emerald-400 hover:bg-emerald-500 hover:text-black hover:scale-101 text-xs font-black uppercase tracking-wider transition-all select-none"
                    >
                      ✓ Inject Advisory Quantity ({calculatedSpike.bags} Packs) to Order Box
                    </button>
                  ) : (
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          setQty(1);
                          showToast(`Operational check completes. 1 prime unit optimized for ${dosageAcreage} Acres.`, 'success');
                        }}
                        className="w-full h-11 rounded-xl bg-[#FF6F00]/20 border border-[#FF6F00] text-[#FF6F00] hover:bg-[#FF6F00] hover:text-black font-black uppercase text-xs tracking-wider transition-colors"
                      >
                        ✓ Align Operational Machinery Plan for Sowing
                      </button>
                    </div>
                  )}
                </div>

                {/* Right display outputs card (5 cols) */}
                <div className="md:col-span-5 p-4 rounded-2xl bg-black/60 border border-emerald-900 text-left font-mono space-y-3">
                  <span className="text-[10px] text-zinc-500 font-black block border-b border-emerald-950 pb-1 uppercase">
                    Calculated Feedbacks
                  </span>

                  {product.category === 'fertilizers' || product.category === 'pesticides' ? (
                    <div className="space-y-2.5 text-xs">
                      <div>
                        <span className="text-zinc-500 text-[10px] block font-mono">REQR SACKS WEIGHT:</span>
                        <strong className="text-white text-sm">{calculatedSpike.bags} Packs </strong>
                        <span className="text-zinc-400">({calculatedSpike.bags * 25} Kg net)</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 text-[10px] block font-mono">ESTIMATED YIELD BOOST:</span>
                        <strong className="text-emerald-400 text-sm">+{calculatedSpike.yieldGain}% spikes</strong>
                      </div>
                      <div>
                        <span className="text-zinc-500 text-[10px] block font-mono">RECOMMENDED COMPANION:</span>
                        <span className="text-[#FF6F00] text-[11px] block leading-tight truncate">{calculatedSpike.companion}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2.5 text-xs">
                      <div>
                        <span className="text-zinc-500 text-[10px] block font-mono">ACTIVE FIELD RUN DURATION:</span>
                        <strong className="text-white text-sm">~{calculatedSpike.hours} Operating Hrs</strong>
                      </div>
                      <div>
                        <span className="text-zinc-500 text-[10px] block font-mono">FORECASTED FUEL RECOVERY:</span>
                        <strong className="text-emerald-400 text-sm">₹{calculatedSpike.diesel.toLocaleString('en-IN')} net</strong>
                      </div>
                      <div>
                        <span className="text-zinc-500 text-[10px] block font-mono">EST PAYBACK THRESHOLD:</span>
                        <strong className="text-[#FF6F00]">{calculatedSpike.payback} harvest cycles</strong>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>

          </div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: THE HIGH-CONVERTING BUY BOX (SPAN 5)       */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Title, Badges, Logistics Yard Location */}
            <div className="space-y-3.5">
              <div className="flex flex-wrap gap-2">
                <span className="bg-[#FF6F00] text-black text-[9px] font-black tracking-widest px-2.5 py-1 rounded-md uppercase">
                  🔥 Best Seller
                </span>
                <span className="bg-emerald-950 border border-emerald-500/30 text-emerald-400 text-[9px] font-black tracking-widest px-2.5 py-1 rounded-md uppercase">
                  🇮🇳 Gov Subsidized (Tax Abs)
                </span>
                {product.isOrganic && (
                  <span className="bg-emerald-800 text-white text-[9px] font-bold px-2.5 py-1 rounded-md uppercase">
                    Certified Organic
                  </span>
                )}
              </div>

              <h1 className="font-serif text-2xl sm:text-3.5xl font-black text-white leading-tight uppercase tracking-tight">
                {product.name}
              </h1>

              {/* Location indicator with dynamic ticking green dot */}
              <div className="flex items-center space-x-2 text-xs text-zinc-400 font-mono">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Nagpur Central Depot dispatch ready</span>
                <span className="text-[#FF6F00]">·</span>
                <span className="text-zinc-500 font-bold">SKU: {product.sku}</span>
              </div>

              {/* Verified Buyer Rating count */}
              <div className="flex items-center space-x-3 bg-zinc-950/40 border border-emerald-950 p-2.5 rounded-2xl">
                <div className="flex items-center space-x-0.5 text-[#FF6F00]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4.5 w-4.5 ${
                        i < Math.floor(product.rating) ? 'fill-[#FF6F00] text-[#FF6F00]' : 'text-zinc-850'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-xs text-zinc-300">
                  <strong className="text-[#FF6F00] font-black">{product.rating.toFixed(1)}</strong>
                  <span className="text-zinc-650 mx-1.5">|</span>
                  <span className="underline hover:text-[#FF6F00] font-bold cursor-pointer transition-colors">
                    {product.reviewCount} Regional Field Audits
                  </span>
                </div>
              </div>
            </div>

            {/* ============================== */}
            {/* THE DUAL B2C / B2B PRICING BOX  */}
            {/* ============================== */}
            <div className="rounded-3xl border border-emerald-950 bg-black/55 p-5 space-y-4">
              
              {/* Standard pricing */}
              <div className="flex items-baseline justify-between border-b border-emerald-950 pb-3">
                <span className="text-[11.5px] font-mono uppercase text-zinc-400 font-black tracking-wider">
                  Standard Sowing Price (B2C):
                </span>
                <div className="text-right">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-[#E0E7E0] text-[11px] line-through font-mono">
                      MRP ₹{product.mrp.toLocaleString('en-IN')}
                    </span>
                    <span className="text-white text-2xl font-black font-mono">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <span className="text-[#FF6F00] font-bold text-[9px] font-mono tracking-widest block mt-0.5">
                    SAVINGS ₹{(product.mrp - product.price).toLocaleString('en-IN')} ({Math.round(((product.mrp - product.price)/product.mrp)*100)}% off)
                  </span>
                </div>
              </div>

              {/* Wholesale Pricing Gated Box */}
              <div className="p-4 rounded-2xl border border-dashed border-emerald-700/40 bg-emerald-950/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5 font-mono text-emerald-400 font-extrabold text-[11px] uppercase">
                    <Lock className={`h-4 w-4 ${isB2BUnlocked ? 'text-emerald-400' : 'text-[#FF6F00] animate-pulse'}`} />
                    <span>Mega Farm & Dealership Rate (B2B):</span>
                  </div>
                  
                  {isB2BUnlocked ? (
                    <span className="bg-emerald-500 text-black font-black font-mono text-[8px] px-1.5 py-0.5 rounded uppercase">
                      Unlocked
                    </span>
                  ) : (
                    <span className="bg-[#FF6F00] text-black font-black font-mono text-[8px] px-1.5 py-0.5 rounded uppercase animate-bounce">
                      Gated
                    </span>
                  )}
                </div>

                {isB2BUnlocked ? (
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between">
                      <span className="text-zinc-400 text-xs">Ex-Factory Bulk Rate:</span>
                      <strong className="text-emerald-400 text-xl font-mono">
                        ₹{unlockedPrice.toLocaleString('en-IN')}
                      </strong>
                    </div>
                    <p className="text-[9.5px] text-zinc-500 leading-normal font-mono">
                      ✓ Activated for <strong>{userSession.fullName}</strong>. Minimum purchase cap bypassed. Inclusive of central agri GST deferral scheme benefits.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="flex items-baseline justify-between opacity-50 select-none">
                      <span className="text-zinc-400 text-xs">Ex-Factory Bulk Rate:</span>
                      <strong className="text-zinc-500 text-lg font-mono">
                        ₹{unlockedPrice.toLocaleString('en-IN')}
                      </strong>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center justify-between pt-1 border-t border-emerald-950">
                      <p className="text-[10px] text-zinc-400 max-w-xs leading-tight">
                        Log in as a verified Dealer / Co-Operative to unlock wholesale bulk rate savings of ~18%.
                      </p>
                      <button
                        onClick={unlockB2BWholesale}
                        className="rounded-xl px-3.5 py-2 hover:scale-101 border border-[#FF6F00]/50 hover:border-[#FF6F00] bg-transparent text-[#FF6F00] hover:bg-[#FF6F00]/5 transition-all text-[9px] font-mono font-black uppercase text-center cursor-pointer shrink-0"
                      >
                        ⚡ Unlock Rates
                      </button>
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Urgency countdown indicator */}
            <div className="p-4 rounded-3xl border border-zinc-800 bg-[#0d0e0d] flex items-center justify-between font-mono">
              <div className="flex items-center space-x-3 text-xs text-zinc-300">
                <Clock className="h-4.5 w-4.5 text-zinc-500 animate-spin-slow text-red-500" />
                <div>
                  <span className="block text-zinc-500 text-[9px] uppercase font-bold">Warehouse Dispatch Cutoff:</span>
                  <span className="text-red-400 text-xs font-black">Only 3 units left at Nagpur hub!</span>
                </div>
              </div>

              <div className="text-right text-xs bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-1.5 flex items-center space-x-1 font-bold">
                <span className="text-[#FF6F00] font-mono">{String(countdown.hrs).padStart(2, '0')}h</span>
                <span className="text-zinc-600">:</span>
                <span className="text-white font-mono">{String(countdown.mins).padStart(2, '0')}m</span>
                <span className="text-zinc-600">:</span>
                <span className="text-[#FF6F00] font-mono">{String(countdown.secs).padStart(2, '0')}s</span>
              </div>
            </div>

            {/* Sacks order count / Quantity incrementor */}
            <div className="flex items-center justify-between bg-zinc-950/45 p-4 rounded-3xl border border-emerald-900">
              <span className="text-xs font-mono font-bold text-zinc-300 uppercase">
                {product.category === 'machinery' ? 'Order Unit Count:' : 'Pack Size quantity:'}
              </span>
              
              <div className="flex items-center border border-zinc-800 rounded-2xl h-11 overflow-hidden bg-black">
                <button
                  type="button"
                  onClick={() => setQty(prev => Math.max(1, prev - 1))}
                  className="px-4.5 text-zinc-400 hover:text-[#FF6F00] hover:bg-zinc-900 font-mono text-lg transition-colors cursor-pointer"
                >
                  -
                </button>
                <span className="px-5 text-sm font-black text-white font-mono min-w-10 text-center select-none">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty(prev => prev + 1)}
                  className="px-4.5 text-zinc-400 hover:text-[#FF6F00] hover:bg-zinc-900 font-mono text-lg transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Core unmissable actionable purchase buttons */}
            <div className="space-y-3 font-sans">
              
              <button
                onClick={handleAddToCart}
                className="w-full h-14 bg-[#FF6F00] hover:bg-[#FF6F00]/90 text-black text-sm font-black uppercase tracking-widest rounded-3xl transition-transform active:scale-98 cursor-pointer flex items-center justify-center space-x-2 shadow-[0_10px_30px_rgba(255,111,0,0.3)]"
                id="pdp-add-to-cart-button"
              >
                <ShoppingCart className="h-5 w-5 stroke-[2.5]" />
                <span>Add to Sowing Cargo Cart • ₹{finalCartPrice.toLocaleString('en-IN')}</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleBuyNow}
                  className="h-12 border-2 border-emerald-900 hover:border-emerald-500 bg-transparent hover:bg-emerald-950/30 text-white rounded-2.5xl font-mono uppercase font-black text-[11px] tracking-wider transition-all cursor-pointer text-center flex items-center justify-center"
                >
                  ⚡ Order Direct
                </button>

                <button
                  onClick={() => {
                    setShowEmiCalculator(true);
                  }}
                  className="h-12 bg-zinc-900 hover:bg-zinc-850 text-[#FF6F00] border border-zinc-800 rounded-2.5xl font-mono uppercase font-black text-[11px] tracking-wider transition-all flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Percent className="h-4 w-4 shrink-0" />
                  <span>Request EMI / Loans</span>
                </button>
              </div>

            </div>

            {/* Symmetrical Logistics Assurance stamps */}
            <div className="p-4 rounded-3xl border border-dashed border-emerald-900/60 bg-emerald-950/5 space-y-2.5 text-xs text-zinc-400 leading-normal">
              
              <div className="flex items-center space-x-2 text-emerald-400 font-extrabold uppercase text-[10.5px] font-mono tracking-wider">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <span>National Sowing Insurance Coverage</span>
              </div>
              <p className="text-[10px]">
                Procurement automatically registers the tractor/materials under direct Krishi Bima transit coverage. Covers transit damages and dispatch failures instantly. Set up priority tracking after cart payment clearance.
              </p>

            </div>

          </div>

        </div>

        {/* ========================================================= */}
        {/* BELOW THE FOLD: DEEP TECHNICAL ACCORDIONS                */}
        {/* ========================================================= */}
        <div className="mt-16 border-t border-emerald-950 pt-10">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              Ultra-Premium <span className="text-[#FF6F00]">Specification Vault</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-2 font-medium">
              Browse government subsidy pre-cleared industrial technical datasheets, certified physical composition buffers, and MSDS safety dossiers.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            
            {/* ACCORDION BLOCK 1: TECHNICAL SPECS TABLE */}
            <div className="rounded-3xl border border-emerald-900 bg-neutral-950 overflow-hidden shadow-md">
              <button
                onClick={() => setActiveTab(activeTab === 'specs' ? 'specs' : 'specs')}
                className="w-full px-6 py-5 flex items-center justify-between text-left bg-[#0E150E] border-b border-emerald-900"
              >
                <span className="font-serif font-black text-white text-base uppercase tracking-wide flex items-center space-x-2">
                  <Layers className="h-5 w-5 text-[#FF6F00]" />
                  <span>Industrial Specifications Dossier</span>
                </span>
                <span className="bg-emerald-900/40 text-[#FF6F00] font-mono text-[9px] px-2 py-0.5 rounded tracking-widest uppercase font-black">
                  Tab Active
                </span>
              </button>

              <div className="p-6">
                <div className="rounded-2xl border border-emerald-950 overflow-hidden font-mono text-xs">
                  
                  {product.horsepower ? (
                    // MACHINERY STRUCTURAL SCHEDULER TABLE
                    <div className="divide-y divide-emerald-955 bg-[#050805]">
                      <div className="grid grid-cols-2 p-3 bg-emerald-950/20">
                        <span className="text-zinc-400">Power Rating Indicator:</span>
                        <strong className="text-white text-right font-black">{product.horsepower}</strong>
                      </div>
                      <div className="grid grid-cols-2 p-3">
                        <span className="text-zinc-400">Engine configuration:</span>
                        <strong className="text-zinc-200 text-right leading-relaxed">{product.engineType || '3-Cylinder Turbo Diesel'}</strong>
                      </div>
                      <div className="grid grid-cols-2 p-3 bg-emerald-950/20">
                        <span className="text-zinc-400">Rotational Speed Output:</span>
                        <strong className="text-white text-right font-mono">{product.rpm || '2200 RPM'}</strong>
                      </div>
                      <div className="grid grid-cols-2 p-3">
                        <span className="text-zinc-400">Linkage Automation Type:</span>
                        <strong className="text-zinc-200 text-right">{product.automation || 'Standard Linkage PTO'}</strong>
                      </div>
                      <div className="grid grid-cols-2 p-3 bg-emerald-950/20">
                        <span className="text-zinc-400">Comprehensive Warranty Profile:</span>
                        <strong className="text-emerald-400 text-right uppercase">{product.warranty || '2-Year Steel Core'}</strong>
                      </div>
                    </div>
                  ) : (
                    // AGRO-CHEMICAL PH BUFFER TABLE
                    <div className="divide-y divide-emerald-955 bg-[#050805]">
                      <div className="grid grid-cols-2 p-3 bg-emerald-950/20">
                        <span className="text-zinc-400">NPK Chelated Ratio:</span>
                        <strong className="text-[#FF6F00] text-right font-black">{product.npkRatio || '19:19:19'}</strong>
                      </div>
                      <div className="grid grid-cols-2 p-3">
                        <span className="text-zinc-400">Active Compound Ingredients:</span>
                        <strong className="text-zinc-200 text-right leading-tight">{product.activeIngredients || 'Chelated Iron EDTA Co-efficient, Boron, Zn Co-solvents'}</strong>
                      </div>
                      <div className="grid grid-cols-2 p-3 bg-emerald-950/20">
                        <span className="text-zinc-400">Target pH Composition Balance:</span>
                        <strong className="text-white text-right font-mono">{product.phLevel || '6.3 - 6.8 (neutral Soil Buffering)'}</strong>
                      </div>
                      <div className="grid grid-cols-2 p-3">
                        <span className="text-zinc-400">Recommended Dispersion Protocol:</span>
                        <strong className="text-zinc-200 text-right">{product.applicationMethod || 'Foliar Spray Dusting / Drip feeds'}</strong>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </div>

            {/* ACCORDION BLOCK 2: MSDS & VISUAL PDF MANUALS DOWNLOAD */}
            <div className="rounded-3xl border border-emerald-900 bg-neutral-950 overflow-hidden shadow-md">
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left bg-[#0E150E] border-b border-emerald-900"
              >
                <span className="font-serif font-black text-white text-base uppercase tracking-wide flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-[#FF6F00]" />
                  <span>Downloadable MSDS Dossiers & Operating Manuals</span>
                </span>
                <span className="text-zinc-500 font-mono text-[9px] uppercase tracking-wider">Expand Details</span>
              </button>

              <div className="p-6 space-y-5">
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Export standard legal chemical health codes registered under Indian Central Insecticides Board (CIB) declarations. Crucial during wholesale transit state checkpoints or dealer GST audits.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  <div className="p-4 rounded-2xl bg-[#080d08] border border-emerald-950 space-y-3.5 text-xs">
                    <div className="flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-red-400 shrink-0" />
                      <div>
                        <strong className="block text-white font-mono uppercase tracking-wide text-[10.5px]">Material Safety Sheet (MSDS)</strong>
                        <span className="text-zinc-500 font-mono text-[9px]">Ref: SDS-MSDS-{product.sku}-V1</span>
                      </div>
                    </div>

                    <button
                      onClick={handleManualDownload}
                      className="w-full h-10 rounded-xl bg-[#FF6F00] text-black font-mono font-black uppercase text-[10.5px] tracking-wider transition-all flex items-center justify-center space-x-1 hover:bg-white cursor-pointer"
                    >
                      {downloadProgress !== null ? (
                        <span>Downloading ({downloadProgress}%) ...</span>
                      ) : (
                        <>
                          <FileText className="h-4 w-4" />
                          <span>📥 Download SDS physical Sheet PDF</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#080d08] border border-emerald-950 space-y-3.5 text-xs">
                    <div className="flex items-center space-x-2">
                      <Layers className="h-5 w-5 text-[#FF6F00] shrink-0" />
                      <div>
                        <strong className="block text-white font-mono uppercase tracking-wide text-[10.5px]">Standard operating manual</strong>
                        <span className="text-zinc-500 font-mono text-[9px]">Installation guide & linkage calibration</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setShowManualReader(true)}
                      className="w-full h-10 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 font-mono font-black uppercase text-[10.5px] tracking-wider transition-all flex items-center justify-center space-x-1 hover:bg-[#FF6F00] hover:text-black cursor-pointer"
                    >
                      <Eye className="h-4 w-4" />
                      <span>👁️ Read Manual Inside App</span>
                    </button>
                  </div>

                </div>
              </div>
            </div>

            {/* ACCORDION BLOCK 3: WARRANTY & ANNUAL CONTRACT AMC */}
            <div className="rounded-3xl border border-emerald-900 bg-neutral-950 overflow-hidden shadow-md">
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left bg-[#0E150E] border-b border-emerald-900"
              >
                <span className="font-serif font-black text-white text-base uppercase tracking-wide flex items-center space-x-2">
                  <ShieldCheck className="h-5 w-5 text-[#FF6F00]" />
                  <span>Warranty terms & AMC Maintenance Coverage</span>
                </span>
                <span className="text-zinc-500 font-mono text-[9px] uppercase tracking-wider">Configure Protection</span>
              </button>

              <div className="p-6 space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* Option 1: Basic */}
                  <div 
                    onClick={() => {
                      setSelectedAmc('none');
                      showToast('Standard 1-year product warranty active.', 'info');
                    }}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 select-none text-left ${
                      selectedAmc === 'none' 
                        ? 'border-[#FF6F00] bg-[#FF6F00]/5 text-white' 
                        : 'border-emerald-950 hover:border-emerald-800 bg-[#070b07]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase font-black tracking-wider text-[#FF6F00]">Standard Protection</span>
                      {selectedAmc === 'none' && <CheckCircle className="h-4 w-4 text-[#FF6F00]" />}
                    </div>
                    <strong className="block text-sm text-white">Govt Baseline Scheme</strong>
                    <p className="text-[10px] text-zinc-400 leading-normal">
                      1-Year core replacement index against manufacturing flaws. Home engineer visit excluded.
                    </p>
                    <span className="text-white text-xs font-mono font-black block pt-1">Included Free</span>
                  </div>

                  {/* Option 2: 3-Year AMC Basic */}
                  <div 
                    onClick={() => {
                      setSelectedAmc('basic');
                      showToast('Basic 3-Year AMC added! Includes bi-annual filter calibration.', 'success');
                    }}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 select-none text-left ${
                      selectedAmc === 'basic' 
                        ? 'border-[#FF6F00] bg-[#FF6F00]/5 text-white' 
                        : 'border-emerald-950 hover:border-emerald-800 bg-[#070b07]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase font-black tracking-wider text-emerald-400">Co-Op Gold Shield</span>
                      {selectedAmc === 'basic' && <CheckCircle className="h-4 w-4 text-[#FF6F00]" />}
                    </div>
                    <strong className="block text-sm text-white">3-Year Regional AMC</strong>
                    <p className="text-[10px] text-zinc-400 leading-normal">
                      Bi-annual on-field calibrations, filter flushes, and free replacement linkage gaskets.
                    </p>
                    <span className="text-[#FF6F00] text-xs font-mono font-black block pt-1">
                      + ₹{Math.round(product.price * 0.03).toLocaleString('en-IN')} upfront
                    </span>
                  </div>

                  {/* Option 3: 5-Year AMC Premium */}
                  <div 
                    onClick={() => {
                      setSelectedAmc('premium');
                      showToast('Premium 5-Year AMC added! Dynamic active backup unit included.', 'success');
                    }}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 select-none text-left ${
                      selectedAmc === 'premium' 
                        ? 'border-[#FF6F00] bg-[#FF6F00]/5 text-white' 
                        : 'border-emerald-950 hover:border-emerald-800 bg-[#070b07]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase font-black tracking-wider text-[#FF6F00]">Sowing Emperor Cover</span>
                      {selectedAmc === 'premium' && <CheckCircle className="h-4 w-4 text-[#FF6F00]" />}
                    </div>
                    <strong className="block text-sm text-white">5-Year Absolute AMC</strong>
                    <p className="text-[10px] text-zinc-400 leading-normal">
                      Full engine warranty swap, 24-hour on-field breakdown flatbed rescue, and dynamic backup machinery.
                    </p>
                    <span className="text-[#FF6F00] text-xs font-mono font-black block pt-1">
                      + ₹{Math.round(product.price * 0.06).toLocaleString('en-IN')} upfront
                    </span>
                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>

        {/* ========================================================= */}
        {/* Q&A AND COMMUNITY REVIEWS SECTOR                          */}
        {/* ========================================================= */}
        <div className="mt-16 border-t border-emerald-950 pt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* LEFT SUB-COLUMN: INTERACTIVE LIVE Q&A BOARD */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-black text-white uppercase tracking-tight flex items-center space-x-2">
              <HelpCircle className="h-5.5 w-5.5 text-[#FF6F00]" />
              <span>Ask an Agronomist / Mechanic</span>
            </h3>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Have technical compound mismatch doubts, PTO linkages or crop moisture constraints? Ask our authorized regional soil scientists and heavy tractor mechanics for advice prior to cargo shipment.
            </p>

            <form onSubmit={handleQAQuerySubmit} className="space-y-3.5">
              <textarea
                rows={3}
                required
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="Ask e.g. 'Can I utilize this chemical in slightly alkaline black soil in Madhya Pradesh?'"
                className="w-full rounded-2xl border border-emerald-950 bg-black p-4 text-xs text-white placeholder:text-zinc-650 outline-none focus:border-[#FF6F00] transition-all"
              />

              <button
                type="submit"
                disabled={isSubmittingQuestion}
                className="h-11 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 text-xs font-black uppercase tracking-wider px-5 py-2 hover:bg-[#FF6F00] hover:text-black hover:scale-101 transition-all flex items-center space-x-1.5 disabled:opacity-45 cursor-pointer"
              >
                {isSubmittingQuestion ? (
                  <>
                    <span className="w-3.5 h-3.5 rounded-full border border-t-transparent border-emerald-400 animate-spin inline-block"></span>
                    <span>Securing Scholar response...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    <span>✓ Broadcast Question to Agri-Panel</span>
                  </>
                )}
              </button>
            </form>

            {/* Q&A Render List */}
            <div className="space-y-4">
              {qaList.map((qa) => (
                <div key={qa.id} className="p-4 rounded-3xl border border-emerald-950 bg-neutral-950/40 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <strong className="block text-white text-xs font-bold leading-tight pb-0.5">Q: {qa.question}</strong>
                      <span className="text-[9.5px] font-mono text-zinc-500 font-bold uppercase uppercase tracking-wider">
                        Asked by {qa.author} • {qa.date}
                      </span>
                    </div>
                  </div>

                  {qa.answer ? (
                    <div className="p-3 bg-[#081208] border-l-2 border-[#FF6F00] rounded-r-xl space-y-1">
                      <div className="flex items-center space-x-1 font-mono text-emerald-400 font-black text-[9px] uppercase tracking-wider">
                        <Sparkles className="h-3 w-3 text-[#FF6F00]" />
                        <span>Certified Expert Opinion:</span>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                        {qa.answer}
                      </p>
                      <span className="text-[9.5px] text-zinc-500 font-bold block pt-1 font-mono uppercase">
                        — Answered by: <strong>{qa.answerer}</strong>
                      </span>
                    </div>
                  ) : (
                    <div className="p-3 bg-zinc-950 border-l-2 border-dashed border-zinc-700 text-[11px] text-zinc-500 font-mono flex items-center space-x-1">
                      <span className="animate-pulse h-1 bg-zinc-500 w-1 rounded-full"></span>
                      <span>Broadcasting to Dr. Pathak for immediate resolution verification...</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>

          {/* RIGHT SUB-COLUMN: VERIFIED BUYER PHOTO/REEL TESTIMONIALS */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-black text-white uppercase tracking-tight flex items-center space-x-2">
              <Star className="h-5.5 w-5.5 text-[#FF6F00] fill-current" />
              <span>Verified Buyer Opinions & On-Field Reports</span>
            </h3>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Sourced straight from primary farming dealerships. Customers voluntarily submit crop transpirations, grain enhancements and mechanical heavy usage clip records.
            </p>

            {/* Symmetrical Buyer Review logs */}
            <div className="space-y-5">
              {product.reviews && product.reviews.length > 0 ? (
                product.reviews.map((rev) => (
                  <div key={rev.id} className="p-5 rounded-3xl border border-emerald-950 bg-black/40 space-y-3">
                    
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3.5">
                        <div className="w-10 h-10 rounded-full bg-emerald-950 flex items-center justify-center font-mono font-bold text-emerald-400 text-xs uppercase">
                          {rev.userName.substring(0,2)}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white font-sans">{rev.userName}</h4>
                          <span className="text-[9.5px] font-mono text-zinc-500 font-bold uppercase">{rev.date}</span>
                        </div>
                      </div>

                      {/* Stars count */}
                      <div className="flex text-[#FF6F00]">
                        {Array.from({ length: 5 }).map((_, rIdx) => (
                          <Star 
                            key={rIdx} 
                            className={`h-3 w-3 ${rIdx < rev.rating ? 'fill-[#FF6F00] text-[#FF6F00]' : 'text-zinc-800'}`}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                      {rev.comment}
                    </p>

                    {/* Integrated video preview in buyer review as interactive 9:16 shortcut */}
                    <div className="pt-2 flex flex-wrap gap-2">
                      <div 
                        onClick={() => openReelPlayer(product.videoSrc || 'https://assets.mixkit.co/videos/preview/mixkit-tractor-wheels-driving-on-muddy-ground-41655-large.mp4', `${rev.userName}'s active operational check`)}
                        className="inline-flex cursor-pointer items-center space-x-1.5 rounded-lg border border-dashed border-[#FF6F00]/45 bg-[#FF6F00]/5 px-2.5 py-1 text-[9.5px] font-mono text-[#FF6F00] uppercase hover:bg-[#FF6F00]/15"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        <span>Watch: active field run file ({rev.userName})</span>
                      </div>
                    </div>

                    {rev.verified && (
                      <span className="inline-flex items-center space-x-1 text-[8.5px] font-mono text-emerald-400 font-black uppercase">
                        <CheckCircle className="h-3 w-3 text-emerald-500" />
                        <span>Verified Sowing Purchase Stamp</span>
                      </span>
                    )}

                  </div>
                ))
              ) : (
                <div className="p-12 text-center rounded-3xl border border-dashed border-emerald-950 font-mono text-zinc-500 text-xs">
                  No visual field reviews available. Review logs are dispatched post-checkout validation.
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* ========================================================= */}
      {/* 5. STICKY BOTTOM ACTION BAR (CRO SPECIFIC)               */}
      {/* ========================================================= */}
      <div 
        className={`fixed bottom-0 inset-x-0 z-40 bg-[#070b07]/95 backdrop-blur-md border-t border-emerald-900 py-3 px-4 font-mono select-none transition-all duration-300 translate-y-0 ${
          showStickyBar ? 'opacity-100' : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
        id="sticky-purchase-action-bar"
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
          
          <div className="flex items-center space-x-3 truncate">
            <img 
              src={product.image} 
              alt="" 
              className="h-9 w-9 rounded-lg object-cover border border-emerald-950 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="truncate">
              <strong className="block text-white text-xs truncate max-w-[200px] sm:max-w-xs">{product.name}</strong>
              <span className="text-[10px] text-zinc-500">Ref: {product.sku}</span>
            </div>
          </div>

          <div className="flex items-center space-x-4 shrink-0">
            <div className="text-right max-sm:hidden">
              <span className="text-[#FF6F00] text-sm font-black font-mono">
                ₹{activePriceToUse.toLocaleString('en-IN')}
              </span>
              <span className="text-[8.5px] text-zinc-500 block">Rural Deferral Rate</span>
            </div>

            <div className="flex items-center border border-zinc-800 rounded-xl h-9 overflow-hidden bg-black shrink-0 max-sm:hidden">
              <button
                type="button"
                onClick={() => setQty(prev => Math.max(1, prev - 1))}
                className="px-2.5 text-zinc-400 hover:text-[#FF6F00] font-mono transition-colors cursor-pointer"
              >
                -
              </button>
              <span className="px-3.5 text-xs text-white font-mono font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty(prev => prev + 1)}
                className="px-2.5 text-zinc-400 hover:text-[#FF6F00] font-mono transition-colors cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="rounded-xl px-5 py-2.5 bg-[#FF6F00] hover:bg-white text-black font-black font-sans text-xs uppercase tracking-wider transition-colors shadow flex items-center space-x-1.5 cursor-pointer"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Buy Cargo</span>
            </button>
          </div>

        </div>
      </div>

      {/* ========================================================= */}
      {/* OVERLAY PLAYER: 9:16 VERTICAL REEL SCREEN (MODAL REELS)   */}
      {/* ========================================================= */}
      {showReelOverlay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fadeIn select-none">
          
          {/* Close tap helper background */}
          <div className="absolute inset-0 z-10" onClick={() => setShowReelOverlay(false)} />

          <div className="relative z-20 w-full max-w-sm rounded-[32px] border-[5px] border-emerald-950 bg-neutral-950 p-2 shadow-2xl overflow-hidden aspect-[9/16] flex flex-col justify-end text-white">
            
            {/* 1. Muted and close Absolute labels top bar */}
            <div className="absolute top-4 inset-x-4 z-30 flex items-center justify-between pointer-events-auto">
              <button
                onClick={() => setIsReelMuted(!isReelMuted)}
                className="bg-black/60 backdrop-blur-sm hover:bg-black rounded-full p-2 border border-emerald-950 text-white transition-colors"
                title={isReelMuted ? "Unmute reel sound" : "Mute reel sound"}
              >
                {isReelMuted ? <VolumeX className="h-4.5 w-4.5" /> : <Volume2 className="h-4.5 w-4.5" />}
              </button>

              <button
                onClick={() => setShowReelOverlay(false)}
                className="bg-black/60 backdrop-blur-sm hover:bg-red-500 rounded-full p-2 border border-emerald-950 text-white transition-colors font-bold uppercase text-xs"
              >
                ✕ Close
              </button>
            </div>

            {/* Loop Video file */}
            <video
              ref={overlayVideoRef}
              src={selectedReelUrl}
              autoPlay
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover z-0"
              onClick={toggleOverlayPlay}
            />

            {/* Play/Pause Center Indicator Icon */}
            {!isReelPlaying && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 bg-black/30">
                <div className="bg-black/80 rounded-full p-5 text-[#FF6F00] animate-accent">
                  <Play className="h-8 w-8 fill-current translate-x-0.5" />
                </div>
              </div>
            )}

            {/* Simulated interactive TikTok/Short Right Rail buttons */}
            <div className="absolute right-3.5 bottom-24 z-20 flex flex-col space-y-4 items-center pointer-events-auto select-none">
              
              {/* Like trigger */}
              <button
                onClick={() => {
                  setHasLikedReel(!hasLikedReel);
                  setReelLikes(prev => hasLikedReel ? prev - 1 : prev + 1);
                }}
                className={`rounded-full p-3 border transition-transform ${
                  hasLikedReel ? 'bg-red-600 border-red-600 scale-110' : 'bg-black/60 border-zinc-900 hover:bg-black'
                }`}
              >
                <ThumbsUp className="h-4.5 w-4.5" />
              </button>
              <span className="text-[10px] font-mono font-bold leading-none">{reelLikes}</span>

              {/* Share */}
              <button
                onClick={() => {
                  showToast('Reel URL copied to dispatch clipboard!', 'success');
                }}
                className="rounded-full p-3 bg-black/60 border border-zinc-900 hover:bg-black"
              >
                <Share2 className="h-4.5 w-4.5 text-[#FF6F00]" />
              </button>
              <span className="text-[10px] font-mono font-bold">Share</span>

            </div>

            {/* Bottom Caption gradient container (Span 0) */}
            <div className="relative z-10 w-full p-5 bg-gradient-to-t from-black via-black/75 to-transparent pt-12 text-left space-y-2 rounded-b-[24px]">
              <div className="flex items-center space-x-2">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse"></span>
                <span className="text-[9.5px] font-mono tracking-widest text-[#FF6F00] uppercase font-black">
                  ACTIVE ON-FIELD RUN 8K
                </span>
              </div>

              <h3 className="text-sm font-bold">{selectedReelCaption}</h3>
              <p className="text-[11px] text-zinc-350 leading-relaxed font-sans pb-1">
                Standard operation overview. Our on-the-ground support agronomists help villages register coordinates for free setup verification.
              </p>

              <div className="flex items-center space-x-2 border-t border-zinc-850 pt-2 text-[10px] text-[#FF6F00] font-mono uppercase">
                <Compass className="h-3.5 w-3.5" />
                <span>Subsidized Machinery Hub</span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: EMI & AGRI-LOAN DYNAMIC ESTIMATOR                 */}
      {/* ========================================================= */}
      {showEmiCalculator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 select-none animate-fadeIn">
          
          <div className="absolute inset-0 z-10" onClick={() => setShowEmiCalculator(false)} />

          <div className="relative z-20 w-full max-w-lg rounded-3xl border border-emerald-900 bg-black p-6 shadow-2xl text-left text-white overflow-hidden">
            
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#FF6F00]/5 rounded-full blur-xl pointer-events-none"></div>

            <div className="flex items-center justify-between border-b border-emerald-900 pb-4 mb-5">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-[#FF6F00] text-black rounded-xl">
                  <Sliders className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-white uppercase tracking-wider">
                    Krishi Credit Loan & EMI Calculator
                  </h3>
                  <p className="text-[9.5px] text-zinc-400 font-mono tracking-widest uppercase mt-0.5">
                    Government-Subsidized Loan Rate: 8.8% Fixed PA
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setShowEmiCalculator(false)}
                className="rounded-full p-1.5 hover:bg-zinc-900 text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              
              {/* Downpayment Slider */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5 font-mono">
                  <span className="text-zinc-300">Down Payment Upfront:</span>
                  <span className="text-[#FF6F00] font-bold">₹{emiDownpayment.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max={Math.round(product.price * 0.8)}
                  step="2500"
                  value={emiDownpayment}
                  onChange={(e) => setEmiDownpayment(parseInt(e.target.value))}
                  className="w-full accent-[#FF6F00] bg-zinc-950 h-1.5 rounded"
                />
                <div className="flex justify-between text-[8px] text-zinc-500 font-mono mt-0.5 uppercase">
                  <span>Min ₹5,000</span>
                  <span>Max 80% (₹{Math.round(product.price * 0.8).toLocaleString('en-IN')})</span>
                </div>
              </div>

              {/* Tenure selectors */}
              <div>
                <span className="block text-zinc-300 text-xs font-mono mb-2">Repayment Financing Term:</span>
                <div className="grid grid-cols-4 gap-2 text-center font-mono text-xs">
                  {[12, 24, 36, 60].map(m => (
                    <button
                      key={m}
                      onClick={() => setEmiTenure(m)}
                      className={`h-9.5 rounded-xl border text-[11px] font-black tracking-wider transition-colors ${
                        emiTenure === m 
                          ? 'bg-[#FF6F00] text-black border-[#FF6F00]' 
                          : 'bg-zinc-950 text-zinc-400 border-zinc-850 hover:border-zinc-700'
                      }`}
                    >
                      {m} Months
                    </button>
                  ))}
                </div>
              </div>

              {/* Repayment Interval selector */}
              <div>
                <span className="block text-zinc-300 text-xs font-mono mb-2">Cycle Frequency Options:</span>
                <div className="grid grid-cols-2 gap-3 text-center font-mono font-bold text-xs">
                  <button
                    onClick={() => setEmiInterval('monthly')}
                    className={`p-3 rounded-xl border transition-colors flex flex-col items-center ${
                      emiInterval === 'monthly'
                        ? 'bg-transparent text-emerald-400 border-emerald-500 font-extrabold'
                        : 'bg-zinc-950 text-zinc-400 border-zinc-850'
                    }`}
                  >
                    <span>Monthly Frequency</span>
                    <span className="text-[8px] uppercase tracking-widest text-zinc-500 mt-0.5">Standard EMI runs</span>
                  </button>

                  <button
                    onClick={() => setEmiInterval('harvest')}
                    className={`p-3 rounded-xl border transition-colors flex flex-col items-center ${
                      emiInterval === 'harvest'
                        ? 'bg-transparent text-emerald-400 border-emerald-500 font-extrabold'
                        : 'bg-zinc-950 text-zinc-400 border-zinc-850'
                    }`}
                  >
                    <span>★ Post-Harvest Run</span>
                    <span className="text-[8px] uppercase tracking-widest text-[#FF6F00] mt-0.5">Pay 2x Annually</span>
                  </button>
                </div>
              </div>

              {/* Monthly EMI display calculation indicator and credit score pre-approval badge */}
              <div className="p-4 rounded-2xl bg-zinc-950 border border-emerald-900 text-center font-mono space-y-2">
                <span className="text-zinc-500 text-[10px] block font-mono uppercase">ESTIMATED CYCLE INSTALLMENT PAYMENT:</span>
                <div className="text-white text-3xl font-black">
                  ₹{calculatedEmi.toLocaleString('en-IN')}{emiInterval === 'harvest' ? ' / Harvest' : ' / Month'}
                </div>
                <div className="inline-flex space-x-1 items-center bg-emerald-950 text-emerald-400 px-3 py-1 rounded-md text-[8.5px] font-black uppercase tracking-widest border border-emerald-500/20">
                  <CheckCircle className="h-3 w-3" />
                  <span>Pre-Approved under subsidized tractor index scheme!</span>
                </div>
              </div>

              <button
                onClick={() => {
                  showToast(`Financing application index pre-approved! Our regional credit team will contact you.`, 'success');
                  setShowEmiCalculator(false);
                }}
                className="w-full h-12 rounded-xl bg-[#FF6F00] text-black font-mono font-black uppercase text-xs tracking-wider hover:bg-white transition-colors"
              >
                Submit EMI Pre-Approval Form
              </button>

            </div>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: SDS IN-APP MANUAL READER                           */}
      {/* ========================================================= */}
      {showManualReader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 select-none animate-fadeIn">
          
          <div className="absolute inset-0 z-10" onClick={() => setShowManualReader(false)} />

          <div className="relative z-20 w-full max-w-2xl rounded-3xl border border-emerald-900 bg-neutral-950 text-left text-white overflow-hidden max-h-[90vh] flex flex-col justify-between">
            
            {/* Ribbon modal header */}
            <div className="bg-[#0b100b] px-6 py-4 flex items-center justify-between text-white border-b border-emerald-900 shrink-0">
              <div className="flex items-center space-x-2">
                <FileText className="h-5.5 w-5.5 text-emerald-500" />
                <div>
                  <h3 className="text-xs font-black tracking-widest uppercase font-mono">
                    Standard calibration physical handbook
                  </h3>
                  <p className="text-[9px] text-[#FF6F00] mt-0.5 font-mono uppercase">
                    Ref: MANUAL-{product.sku}-INDIA-CENTRAL-REGISTRY
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => setShowManualReader(false)}
                className="text-[10px] bg-zinc-900 hover:bg-red-500 px-3 py-1.5 rounded-full font-black uppercase cursor-pointer transition-colors"
              >
                Close Handbook
              </button>
            </div>

            {/* Handbook specs text details panel */}
            <div className="p-6 overflow-y-auto space-y-5 text-zinc-300 text-xs leading-relaxed max-sm:text-[11px]">
              
              <div className="p-4.5 rounded-2xl bg-emerald-950/15 border border-emerald-800/40 flex items-start space-x-3 text-xs">
                <Info className="h-5 w-5 text-[#FF6F00] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white pb-0.5 font-bold uppercase">Pre-Calibration Operations Alert:</strong>
                  <p className="text-zinc-400">
                    Always consult structural axle balances and PTO linkages before powering engine accessories. Keep compound storage humidity below 55% during extreme summer environments.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs uppercase font-black text-white border-b border-emerald-950 pb-1 font-mono tracking-wider">
                  Chapter 1: Standard Linkage Assembly Protocol
                </h4>
                <p>
                  1. Drive utility machinery slowly onto flat, consolidated dry soil. Engage mechanical hand-brake shuttle and turn off ignition key lines.
                </p>
                <p>
                  2. Align secondary accessory links to category 2 dynamic hitch brackets. Pivot the upper lock nut to ensure high weight tension constraints.
                </p>
                <p>
                  3. Slip safe high-BHP spline couplers onto the rotating auxiliary shaft. Ensure the dual-clutch guard snaps tight to prevent accidental torque kicks.
                </p>

                <h4 className="text-xs uppercase font-black text-white border-b border-emerald-950 pb-1 font-mono tracking-wider">
                  Chapter 2: Chemical Soil Calibrations NPK
                </h4>
                <p>
                  1. Dissolve 3.5 Kg chelation compound buffers inside 500 liters of lukewarm irrigation reserves. Shake compound slurry uniformly for 10 minutes.
                </p>
                <p>
                  2. Verify soil acidity beforehand. Safe ranges run from pH 6.1 up to pH 6.9. If soil contains clay residues, apply post-sunset foliar misting to bypass moisture transpirations.
                </p>
              </div>

            </div>

            {/* Footer buttons */}
            <div className="p-4 bg-zinc-950/80 border-t border-emerald-950 flex justify-between shrink-0 text-xs">
              <span className="text-zinc-500 leading-normal self-center">Page 1 of 2 Legal Agricultural manual guidelines.</span>
              <button 
                onClick={() => {
                  showToast('Official calibration guidelines physical PDF dispatched!', 'success');
                  setShowManualReader(false);
                }}
                className="rounded-xl px-5 py-2.5 bg-[#FF6F00] text-black font-mono font-black uppercase tracking-wider text-[10.5px] cursor-pointer"
              >
                📥 Download Offline Copy (PDF)
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
