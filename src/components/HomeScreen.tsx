/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  ShoppingBag, 
  User, 
  LogOut, 
  ArrowRight, 
  ArrowRightLeft, 
  Heart, 
  Star, 
  Sprout, 
  Flame, 
  ShieldCheck, 
  HelpCircle, 
  HardHat, 
  Wrench, 
  Droplets, 
  CheckCircle, 
  Clock, 
  Volume2, 
  VolumeX, 
  Mail, 
  Phone, 
  Globe, 
  ChevronDown, 
  Check, 
  X, 
  FileText, 
  ChevronRight, 
  MapPin, 
  Info
} from 'lucide-react';

interface ReelCard {
  id: string;
  videoSrc: string;
  imgFallback: string;
  title: string;
  description: string;
  productId: string;
}

interface CropProblem {
  crop: string;
  problem: string;
  solution: string;
  recommendedProduct: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
}

export const HomeScreen: React.FC = () => {
  const { 
    setView, 
    cart, 
    wishlist, 
    userSession, 
    logoutUser,
    selectProduct,
    addToCart,
    showToast,
    products
  } = useApp();

  const totalCartItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  // States
  const [lang, setLang] = useState<'EN' | 'HI' | 'PA' | 'MR'>('EN');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showMachineryMega, setShowMachineryMega] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState<any[]>([]);
  const [showSearchDrop, setShowSearchDrop] = useState(false);
  
  // Flash Deal Live Timer State
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 14, seconds: 59 });

  // 9:16 reels control states
  const [activeReel, setActiveReel] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const reelVideoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  // B2B Quote Modal State
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    phone: '',
    company: '',
    equipment: 'TerraTrac 50HP Elite Dual-Clutch Utility Tractor',
    qty: '3',
    notes: ''
  });

  // 3D Rotation State for Flagship tractor
  const [tractorAngle, setTractorAngle] = useState<'3/4 Front' | 'Left Side Cabin' | 'Rear Dual-PTO' | 'Turbo Engine Compartment'>('3/4 Front');

  // Crop Solution Finder Dropdown States
  const [chosenCrop, setChosenCrop] = useState<string>('');
  const [chosenIssue, setChosenIssue] = useState<string>('');
  const [foundSolution, setFoundSolution] = useState<CropProblem | null>(null);

  // Newsletter states
  const [newsletterEmail, setNewsletterEmail] = useState('');

  // 12 Mandi prices scrolling ticker mock rates
  const MANDI_RATES = [
    { crop: "Paddy (Basmati)", rate: "₹3,850/Quintal", trend: "up" },
    { crop: "Sonalika Wheat", rate: "₹2,275/Quintal", trend: "up" },
    { crop: "Desi Chana", rate: "₹5,120/Quintal", trend: "down" },
    { crop: "Yellow Mustard", rate: "₹5,650/Quintal", trend: "up" },
    { crop: "Commercial Soybeans", rate: "₹4,200/Quintal", trend: "stable" },
    { crop: "Sugarcane Co-0238", rate: "₹340/Quintal", trend: "up" },
    { crop: "Alfonso Mangoes", rate: "₹450/Dozen", trend: "stable" },
    { crop: "Guntur Red Chilli", rate: "₹18,500/Quintal", trend: "up" },
    { crop: "Kashmiri Apples", rate: "₹1,200/Box", trend: "down" }
  ];

  // Language map for localized texts
  const LANG_TAGS = {
    EN: "EN (English)",
    HI: "हिन्दी (Hindi)",
    PA: "ਪੰਜਾਬੀ (Punjabi)",
    MR: "मराठी (Marathi)"
  };

  // 9:16 Cinematic Reels contents model
  const REELS_DATA: ReelCard[] = [
    {
      id: 'reel-1',
      videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-tractor-wheels-driving-on-muddy-ground-41655-large.mp4',
      imgFallback: '/images/farm_landscape.png',
      title: 'TerraTrac 50HP in Wet Clay',
      description: 'See the absolute deep-grip tread patterns pushing 2200 RPM heavy load smoothly through wet Punjab rice fields.',
      productId: 'p1'
    },
    {
      id: 'reel-2',
      videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-gardening-worker-sprinkling-water-on-plants-41053-large.mp4',
      imgFallback: '/images/hero_cropcare.png',
      title: 'Walk-Behind Rotary Cultivator Run',
      description: 'Plowing deep trenches with manganese tilling knives. Optimal 10-25cm height grading demonstration.',
      productId: 'p3'
    },
    {
      id: 'reel-3',
      videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-water-sprinkler-spraying-water-on-grass-41643-large.mp4',
      imgFallback: '/images/hero_irrigation.png',
      title: 'Drip Manifolds & Valve Switch',
      description: 'Activating Zone 4 drip loops wirelessly. See moisture automated cutoff and real-time solenoid control.',
      productId: 'p7'
    },
    {
      id: 'reel-4',
      videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-pears-hanging-from-a-tree-branch-41584-large.mp4',
      imgFallback: '/images/neem_insecticide.png',
      title: 'EcoShield Neem Pest Fogging',
      description: 'Foliar droplets coverage underneath pomegranate foliage. Zero-residue bio chemical repeller acting on whitefly larvae.',
      productId: 'p6'
    }
  ];

  // 3D rotation simulated source states mapping
  const TRACTOR_3D_IMAGES = {
    '3/4 Front': '/images/tractor_main.png',
    'Left Side Cabin': '/images/farm_landscape.png',
    'Rear Dual-PTO': '/images/tiller_main.png',
    'Turbo Engine Compartment': '/images/sprayer_main.png'
  };

  // Crop Solution Finder database matches
  const SOLUTION_MAP: CropProblem[] = [
    {
      crop: 'Wheat (Sonalika)',
      problem: 'Yellow Leaf Chlorosis / Stunted Stalk',
      solution: 'Iron-Zinc Micronutrient Complex Chelated Rejuvenator. Corrects Fe-Zn deficiency post-sowing immediately.',
      recommendedProduct: {
        id: 'p5',
        name: 'Iron-Zinc Micronutrient Complex Chelated Rejuvenator',
        price: 950,
        image: '/images/hero_cropcare.png'
      }
    },
    {
      crop: 'Paddy / Basmati',
      problem: 'Yellowing Leaf & Stem Borers',
      solution: 'Chelated NPK Bio-Active Formula (19:19:19). Buffers Nitrogen levels to optimize chlorophyll regeneration.',
      recommendedProduct: {
        id: 'p4',
        name: 'Premium Chelated NPK Bio-Active Formula (19:19:19)',
        price: 1850,
        image: '/images/fertilizer_npk.png'
      }
    },
    {
      crop: 'Cotton Bt-Grade',
      problem: 'Whitefly & Sucking Thrip Colonies',
      solution: 'EcoShield Pure Azadirachtin Cold-Pressed Botanical Neem Solution. Natural insecticide kills pests on target.',
      recommendedProduct: {
        id: 'p6',
        name: 'EcoShield Pure Azadirachtin Cold-Pressed Botanical Insecticide',
        price: 3600,
        image: '/images/neem_insecticide.png'
      }
    },
    {
      crop: 'Sugar Orchards',
      problem: 'Uneven Moisture & Heavy Runoff',
      solution: 'Pro-Flow Smart WiFi-Connected 24-Zone Irrigation Controller. Cloud-automated irrigation with live soil moisture telemetry.',
      recommendedProduct: {
        id: 'p7',
        name: 'Pro-Flow Smart WiFi-Connected 24-Zone Irrigation Controller',
        price: 24500,
        image: '/images/tiller_main.png'
      }
    }
  ];

  // Run Countdown clock
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Restart timer to avoid flat state
          return { hours: 2, minutes: 14, seconds: 59 };
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Update AI search suggestions
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase();
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.horsepower && p.horsepower.toLowerCase().includes(q)) ||
        (p.npkRatio && p.npkRatio.toLowerCase().includes(q)) ||
        (p.activeIngredients && p.activeIngredients.toLowerCase().includes(q))
      );
      setSearchSuggestions(filtered.slice(0, 5));
    } else {
      setSearchSuggestions([]);
    }
  }, [searchQuery, products]);

  // Video reels handle triggers
  const playReelVideo = (id: string) => {
    const video = reelVideoRefs.current[id];
    if (video) {
      video.play().catch(() => {});
      setActiveReel(id);
    }
  };

  const pauseReelVideo = (id: string) => {
    const video = reelVideoRefs.current[id];
    if (video) {
      video.pause();
      if (activeReel === id) {
        setActiveReel(null);
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
    (Object.values(reelVideoRefs.current) as (HTMLVideoElement | null)[]).forEach(video => {
      if (video) video.muted = !isMuted;
    });
  };

  // Submit quote handler
  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSubmitted(true);
    showToast(`B2B Fleet Quote requested for ${quoteForm.qty}x ${quoteForm.equipment}!`, 'success');
  };

  // Solution Finder engine
  const runSolutionFinder = () => {
    if (!chosenCrop || !chosenIssue) {
      showToast('Please select both the target crop and active disease symptoms.', 'error');
      return;
    }
    const match = SOLUTION_MAP.find(s => s.crop === chosenCrop || s.problem.toLowerCase().includes(chosenIssue.toLowerCase()));
    if (match) {
      setFoundSolution(match);
      showToast('Automated solution analysis calculated!', 'success');
    } else {
      // General fallbacks
      const generalMatch = SOLUTION_MAP[0];
      setFoundSolution({
        ...generalMatch,
        crop: chosenCrop,
        problem: chosenIssue
      });
      showToast('Matching diagnostic calculated.', 'success');
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      showToast('Please insert a correct email address.', 'error');
      return;
    }
    showToast('Subscribed securely! Premium Mandi analysis and fleet discounts sent weekly.', 'success');
    setNewsletterEmail('');
  };

  return (
    <div className="bg-[#0f1115] text-[#e2e8f0] min-h-screen font-sans">
      
      {/* SECTION 2: THE CINEMATIC HERO SECTION (Tesla Meets John Deere) */}
      <section className="relative w-full h-[620px] max-md:h-[500px] overflow-hidden bg-black flex items-center">
        
        {/* Seamless high res background placeholder loop simulated overlay */}
        <div className="absolute inset-x-0 inset-y-0 z-0">
          <div className="absolute inset-0 bg-[#0f1115]/60 z-10 pointer-events-none"></div>
          {/* Symmetrical vignettes gradient */}
          <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-[#0f1115] via-[#0f1115]/50 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#12141c] to-transparent z-10 pointer-events-none text-right"></div>
          
          <img 
            src="/images/farm_landscape.png" 
            alt="Cinematic Tractor Plowing at Gold Sunset" 
            className="w-full h-full object-cover select-none filter brightness-50 contrast-110 active:scale-101"
          />
        </div>

        {/* Floating tech nodes */}
        <div className="absolute left-[10%] top-[20%] w-72 h-72 rounded-full bg-[#FF6F00]/10 blur-[90px] pointer-events-none z-10"></div>
        <div className="absolute right-[5%] bottom-[10%] w-96 h-96 rounded-full bg-emerald-600/10 blur-[140px] pointer-events-none z-10"></div>

        {/* Content Box Overlay */}
        <div className="absolute inset-0 z-20 flex items-center justify-start mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-left space-y-6">
            
            <div className="inline-flex items-center space-x-2 rounded-full bg-[#1e1a17] border border-[#FF6F00]/20 px-4 py-1.5 text-xs text-[#FF6F00] font-bold tracking-widest uppercase backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#FF6F00] animate-ping"></span>
              <span>2026 FLEET DEPLOYMENT ACTIVE</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl font-black text-white leading-tight uppercase tracking-tight">
              INDUSTRIAL-GRADE <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6F00] via-[#FF5722] to-[#E6B34B] drop-shadow-lg">
                FARMING SOLUTIONS
              </span>
            </h1>

            <p className="text-stone-300 text-sm sm:text-base font-medium max-w-lg leading-relaxed">
              Equip your agricultural acreage with ISO-9001 heavy utility tractors, walk-behind manganese rotavators, water drip solvers, and government and eco certified soluble NPK crop protection compounds.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => setView('catalog')}
                className="bg-[#FF6F00] hover:bg-[#FF8F00] text-black font-extrabold text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-xl shadow-[#FF6F00]/25 hover:shadow-[#FF8F00]/30 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                Explore Heavy Machinery
              </button>
              <button 
                onClick={() => setView('catalog')}
                className="border border-white/20 bg-white/5 hover:bg-white/10 text-white font-extrabold text-xs uppercase tracking-widest px-8 py-4 rounded-xl backdrop-blur-md transition-all cursor-pointer"
              >
                Shop Agrochemicals
              </button>
            </div>

            {/* Extra mini summary */}
            <div className="pt-4 flex items-center space-x-6 text-zinc-400 font-mono text-[10px] uppercase tracking-wider">
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-[#FF6F00] mr-1.5" /> 10-Year Powertains</span>
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-emerald-400 mr-1.5" /> Zero-broker commission</span>
            </div>

          </div>
        </div>

      </section>

      {/* SECTION 3: TRUST & CERTIFICATION STRIP */}
      <section className="bg-[#12141c] border-y border-stone-850 py-7">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
            
            <div className="flex items-center space-x-3.5 group">
              <div className="h-11 w-11 rounded-lg bg-[#FF6F00]/10 border border-[#FF6F00]/20 flex items-center justify-center text-[#FF6F00] group-hover:scale-105 transition-transform duration-300">
                <ShieldCheck className="h-5.5 w-5.5" />
              </div>
              <div>
                <h4 className="text-[11px] font-extrabold text-white tracking-wider uppercase">ISO 9001 CERTIFIED</h4>
                <p className="text-[10px] text-zinc-400 mt-0.5 leading-normal">Global quality engineering controls</p>
              </div>
            </div>

            <div className="flex items-center space-x-3.5 group">
              <div className="h-11 w-11 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform duration-300">
                <Sprout className="h-5.5 w-5.5" />
              </div>
              <div>
                <h4 className="text-[11px] font-extrabold text-white tracking-wider uppercase font-serif">GOVERNMENT APPROVED</h4>
                <p className="text-[10px] text-zinc-400 mt-0.5 leading-normal">100% legal tested fertilizer compounds</p>
              </div>
            </div>

            <div className="flex items-center space-x-3.5 group">
              <div className="h-11 w-11 rounded-lg bg-orange-600/10 border border-orange-600/20 flex items-center justify-center text-orange-500 group-hover:scale-105 transition-transform duration-300">
                <Wrench className="h-5.5 w-5.5" />
              </div>
              <div>
                <h4 className="text-[11px] font-extrabold text-white tracking-wider uppercase">10-YEAR ENGINE CORES</h4>
                <p className="text-[10px] text-zinc-400 mt-0.5 leading-normal">Robust warranty shield on heavy tractors</p>
              </div>
            </div>

            <div className="flex items-center space-x-3.5 group">
              <div className="h-11 w-11 rounded-lg bg-[#FF6F00]/10 border border-[#FF6F00]/20 flex items-center justify-center text-[#FF6F05] group-hover:scale-105 transition-transform duration-300">
                <CheckCircle className="h-5.5 w-5.5" />
              </div>
              <div>
                <h4 className="text-[11px] font-extrabold text-white tracking-wider uppercase font-mono">100% SECURE CHECKOUT</h4>
                <p className="text-[10px] text-zinc-400 mt-0.5 leading-normal">Encrypted B2B UPI & direct bank runs</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: FIELD DEMO VERTICAL REELS ( HORIZONTAL SCROLL SHORT SHORTS ) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center space-x-2 text-[10px] font-bold text-[#FF6F00] tracking-widest uppercase font-mono">
              <span className="flex h-2 w-2 rounded-full bg-[#FF6F00]"></span>
              <span>🎥 CINEMATIC SMARTPHONE CLIPS</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1 uppercase tracking-tight">
              FIELD DEMOS: REAL REELS
            </h2>
            <p className="text-zinc-400 text-xs mt-0.5">Watch heavy performance tilling, mixing, and IoT zone valves active. Unmute post hover.</p>
          </div>

          <div className="flex items-center space-x-3 select-none">
            <button
              onClick={toggleMute}
              className="px-3.5 py-1.5 rounded-full border border-stone-850 hover:bg-stone-800 text-[10px] font-mono tracking-widest text-[#FF6F00] bg-zinc-950 flex items-center space-x-1.5 cursor-pointer"
            >
              {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              <span>{isMuted ? "UNMUTE REELS" : "MUTE AUDIO"}</span>
            </button>
            <span className="text-zinc-500 font-mono text-xs hidden sm:inline">← Horizontal Swipe →</span>
          </div>
        </div>

        {/* Reels layout grid */}
        <div className="flex overflow-x-auto gap-5 pb-5 scrollbar-thin scrollbar-thumb-stone-800 scrollbar-track-transparent">
          {REELS_DATA.map((reel) => {
            const isPlaying = activeReel === reel.id;

            return (
              <div 
                key={reel.id}
                className="w-72 sm:w-80 shrink-0 aspect-[9/16] rounded-2xl overflow-hidden relative group border border-stone-800 shadow-2xl bg-black"
                onMouseEnter={() => playReelVideo(reel.id)}
                onMouseLeave={() => pauseReelVideo(reel.id)}
              >
                
                {/* Fallback image */}
                <img 
                  src={reel.imgFallback} 
                  alt="" 
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 z-10 ${
                    isPlaying ? 'opacity-0' : 'opacity-85'
                  }`} 
                />

                {/* Video */}
                <video
                  ref={(el) => { reelVideoRefs.current[reel.id] = el; }}
                  src={reel.videoSrc}
                  className="absolute inset-0 w-full h-full object-cover z-0"
                  loop
                  muted={isMuted}
                  playsInline
                />

                {/* Translucent overlay cards detail */}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black via-black/40 to-transparent z-25 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="bg-black/40 text-[9px] font-bold font-mono tracking-widest text-emerald-400 border border-emerald-500/20 px-2.1 py-0.5 rounded-md backdrop-blur-md uppercase">
                      ✓ VERTICAL REEL RUN
                    </span>
                    <span className="text-[10px] text-white/50">{isPlaying ? "🎥 LIVE PLAY" : "PAUSED"}</span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white tracking-wide">{reel.title}</h3>
                    <p className="text-[10px] text-zinc-300 mt-1 leading-relaxed line-clamp-2">
                      {reel.description}
                    </p>
                  </div>

                  <div className="pt-1 select-none">
                    <button
                      onClick={() => selectProduct(reel.productId)}
                      className="w-full bg-[#FF6F00] hover:bg-[#FF8F00] text-black font-extrabold text-[10px] uppercase tracking-widest py-2.5 rounded-xl transition-all cursor-pointer text-center font-sans tracking-widest"
                    >
                      Buy This Machine Now
                    </button>
                  </div>
                </div>

                {/* Central mute indicator banner overlay */}
                <div className="absolute top-4 right-4 z-20 h-7 w-7 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center border border-white/10 text-white pointer-events-none">
                  {isMuted ? <VolumeX className="h-3.5 w-3.5 text-red-400" /> : <Volume2 className="h-3.5 w-3.5 text-emerald-400" />}
                </div>

              </div>
            );
          })}
        </div>

      </section>

      {/* SECTION 5: B2B WHOLESALE VS B2C RETAIL DIAG COMPANION */}
      <section className="bg-[#12141c] border-y border-stone-850">
        <div className="flex flex-col md:flex-row min-h-[460px]">
          
          {/* Left Split: Farmers Section (Retail) */}
          <div className="w-full md:w-1/2 p-8 sm:p-14 flex flex-col justify-between space-y-6 relative overflow-hidden group border-r border-stone-850">
            <div className="absolute top-[-50px] right-[-50px] w-56 h-56 bg-emerald-700/5 rounded-full blur-[80px]"></div>
            
            <div className="space-y-4">
              <span className="text-[10px] font-extrabold text-[#7CB342] tracking-widest uppercase font-mono block">
                FOR LOCAL FARMERS (B2C RETAIL)
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight uppercase leading-tight">
                COMPACT INDIVIDUAL EQUIPMENT & SINGLE BAGS
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-md">
                Purchase walk-behind tilling rigs, shared diesel field water pumps, or direct seed packets backed by zero broker margins with prioritized home delivery directly into localized village hubs.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="border border-stone-800 rounded-xl p-3 bg-[#0d0f14]">
                  <strong className="text-xs text-[#7CB342] block">No Minimum Limit</strong>
                  <p className="text-[10px] text-zinc-500 mt-0.5 leading-normal">Order single pesticide bottles or 10kg soluble NPK bags safely.</p>
                </div>
                <div className="border border-stone-800 rounded-xl p-3 bg-[#0d0f14]">
                  <strong className="text-xs text-[#7CB342] block">Verified Seed Dormancy</strong>
                  <p className="text-[10px] text-zinc-500 mt-0.5 leading-normal">Germination rates above 92% certified via crop lab tests.</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={() => setView('catalog')}
                className="inline-flex cursor-pointer items-center space-x-2 bg-stone-900 border border-stone-750 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all"
              >
                <span>Browse Local Supplies Store</span>
                <ChevronRight className="h-4 w-4 text-[#7CB342]" />
              </button>
            </div>

          </div>

          {/* Right Split: Dealers & Mega Farms Section (B2B Bulk) */}
          <div className="w-full md:w-1/2 p-8 sm:p-14 flex flex-col justify-between space-y-6 relative overflow-hidden bg-gradient-to-br from-[#12141c] to-[#151210] group">
            <div className="absolute bottom-[-50px] left-[-50px] w-56 h-56 bg-orange-600/5 rounded-full blur-[80px]"></div>
            
            <div className="space-y-4">
              <span className="text-[10px] font-extrabold text-[#FF6F00] tracking-widest uppercase font-mono block">
                FOR RECOLLECTIVE CO-OPS & DISTRIBUTORS (B2B WHOLESALE)
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight uppercase leading-tight">
                WHOLESALE MATRICS, COMBINE FLEETS & BULK QUOTES
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-md">
                Acquire high-BHP tractor fleets, integrated rotary combine harvesters, or full-truck loads of chelated biochemical plant formulas. Access special factory prices directly.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="border border-stone-800 rounded-xl p-3 bg-[#0d0f14]">
                  <strong className="text-xs text-[#FF6F00] block">Fleet-Purchase Scaling</strong>
                  <p className="text-[10px] text-zinc-500 mt-0.5 leading-normal">Specialized corporate interest loan agreements and custom linkages.</p>
                </div>
                <div className="border border-stone-800 rounded-xl p-3 bg-[#0d0f14]">
                  <strong className="text-xs text-[#FF6F00] block">Special Bulk Rates</strong>
                  <p className="text-[10px] text-zinc-500 mt-0.5 leading-normal">Buy chemical supplies by the pallet and save up to 45% standard MRP.</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => setShowQuoteModal(true)}
                className="inline-flex cursor-pointer items-center space-x-2 bg-[#FF6F00] hover:bg-[#FF8F00] text-black font-extrabold text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-lg transition-all"
              >
                <span>Request B2B Bulk Fleet Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 6: HEAVY MACHINERY BENTO-BOX GRID ( featured products ) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="text-center md:text-left mb-10">
          <span className="text-[10px] font-extrabold text-[#FF6F00] tracking-widest uppercase font-mono">
            ⚖️ STATE-OF-THE-ART ASYMMETRICAL MATRIX
          </span>
          <h2 className="font-display text-3xl font-extrabold text-white mt-1 uppercase tracking-tight">
            HEAVY MACHINERY BENTO GRID
          </h2>
          <p className="text-zinc-400 text-xs mt-0.5">Custom rotatable 3D angles of flagship 50HP tractors and ancillary farm equipment.</p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Huge 3D box Tractor Card (Span 2 columns) */}
          <div className="lg:col-span-2 rounded-2xl border border-stone-800 bg-[#12141c] p-6 flex flex-col justify-between space-y-6 relative overflow-hidden group">
            
            <div className="flex justify-between items-start">
              <div>
                <span className="bg-[#FF6F00]/10 text-[#FF6F00] border border-[#FF6F00]/25 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest font-mono">
                  ★ Flagship 2026 model
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white mt-3 leading-tight font-display tracking-tight uppercase">
                  TerraTrac 50HP Elite Dual-Clutch Utility Tractor
                </h3>
              </div>
              <div className="text-right">
                <span className="text-zinc-500 font-mono text-[10px] block uppercase">MARKET PRICE</span>
                <strong className="text-white text-lg sm:text-2xl font-mono">₹3,45,000</strong>
              </div>
            </div>

            {/* Tractor 3D Visual box with Shift Angle trigger buttons */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-stone-850 bg-stone-950 mt-2">
              <img 
                src={TRACTOR_3D_IMAGES[tractorAngle]} 
                alt="TerraTrac 50HP detail view" 
                className="h-full w-full object-cover select-none transition-all duration-700"
              />
              <div className="absolute inset-x-0 inset-y-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>

              {/* 3D control coordinates panel */}
              <div className="absolute bottom-4 left-4 z-20 flex flex-wrap gap-2">
                {Object.keys(TRACTOR_3D_IMAGES).map((angleKey) => (
                  <button
                    key={angleKey}
                    onClick={() => {
                      setTractorAngle(angleKey as any);
                      showToast(`Camera viewing angle initialized: ${angleKey}`, 'info');
                    }}
                    className={`px-2.5 py-1 rounded text-[9px] font-bold font-mono uppercase border transition-all cursor-pointer ${
                      tractorAngle === angleKey 
                        ? 'bg-[#FF6F00] text-black border-transparent' 
                        : 'bg-black/60 text-zinc-300 border-white/10 hover:bg-black/85'
                    }`}
                  >
                    🔍 {angleKey}
                  </button>
                ))}
              </div>

              <div className="absolute top-4 right-4 z-20 bg-black/60 border border-white/10 px-2.5 py-1 rounded backdrop-blur-md">
                <span className="text-[9px] font-bold text-[#FF6F00] font-mono tracking-wider animate-pulse uppercase">
                  ⦿ ROTATE ACTIVE (SIMULATED 3D FRAME)
                </span>
              </div>
            </div>

            {/* Tractor Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1 text-xs">
              <div className="border border-stone-800 rounded-xl p-3 bg-stone-900/50">
                <span className="text-zinc-400 font-medium">BHP Engine Power:</span>
                <p className="font-extrabold text-white text-sm">50 HP Turbo</p>
              </div>
              <div className="border border-stone-800 rounded-xl p-3 bg-stone-900/50">
                <span className="text-zinc-400 font-medium">Rated Speed RPM:</span>
                <p className="font-extrabold text-[#FF6F00] text-sm">2200 RPM</p>
              </div>
              <div className="border border-stone-800 rounded-xl p-3 bg-stone-900/50">
                <span className="text-zinc-400 font-medium">Engine Fuel:</span>
                <p className="font-extrabold text-white text-sm">Direct Injection Diesel</p>
              </div>
              <div className="border border-stone-800 rounded-xl p-3 bg-stone-900/50">
                <span className="text-zinc-400 font-medium">Transmission Shuttle:</span>
                <p className="font-extrabold text-white text-sm">Hydrostatic Dual Clutches</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between border-t border-stone-800 pt-4 gap-4">
              <span className="text-[10px] text-zinc-500 text-left leading-normal max-w-sm font-mono uppercase">
                *Setup includes physical delivery by direct farm carrier with hands-on linkage training.
              </span>
              <div className="flex space-x-3 select-none">
                <button 
                  onClick={() => selectProduct('p1')}
                  className="bg-zinc-800 hover:bg-zinc-700 font-extrabold text-xs text-white px-5 py-3 rounded-xl transition-all"
                >
                  More Specifications
                </button>
                <button 
                  onClick={() => { addToCart(products.find(p => p.id === 'p1') || products[0], 1); }}
                  className="bg-[#FF6F00] hover:bg-[#FF8F00] text-black font-extrabold text-xs uppercase tracking-widest px-6 py-3 rounded-xl shadow transition-all"
                >
                  Direct Pre-Book
                </button>
              </div>
            </div>

          </div>

          {/* Right Bento Core Column (harvester attachments + flow motors) */}
          <div className="space-y-6">
            
            {/* Box 2: Walk behind Rotary Tiller Ridger */}
            <div className="rounded-2xl border border-stone-800 bg-[#12141c] p-5 flex flex-col justify-between aspect-square group relative overflow-hidden">
              <div className="flex justify-between items-start">
                <span className="bg-[#7CB342]/10 text-[#7CB342] border border-[#7CB342]/20 text-[9px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                  15 HP Power Rig
                </span>
                <strong className="text-white font-mono text-sm leading-none">₹48,500</strong>
              </div>

              <div className="my-2 h-24 overflow-hidden rounded-xl bg-zinc-950 border border-stone-850">
                <img 
                  src="/images/hero_irrigation.png" 
                  alt="" 
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300" 
                />
              </div>

              <div className="space-y-1">
                <h4 className="text-xs font-extrabold text-white leading-tight uppercase">Walk-Behind Diesel Rotary Tiller</h4>
                <p className="text-[10px] text-zinc-400 leading-tight">Manganese carbon steel knives for breaking cotton soil tracks.</p>
              </div>

              <div className="flex items-center justify-between border-t border-stone-800 pt-3 mt-1">
                <span className="text-[10px] font-mono text-[#7CB342] font-bold uppercase">1800 Airflow RPM</span>
                <button 
                  onClick={() => selectProduct('p3')}
                  className="text-xs text-[#FF6F00] font-bold hover:underline flex items-center space-x-1"
                >
                  <span>Inquire Now</span>
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Box 3: Smart Orchard Axial Fan Mist Sprayer */}
            <div className="rounded-2xl border border-stone-800 bg-[#12141c] p-5 flex flex-col justify-between aspect-square group relative overflow-hidden">
              <div className="flex justify-between items-start">
                <span className="bg-[#E6B34B]/10 text-[#E6B34B] border border-[#E6B34B]/20 text-[9px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                  Auxiliary standard linkages
                </span>
                <strong className="text-white font-mono text-sm leading-none">₹1,35,000</strong>
              </div>

              <div className="my-2 h-24 overflow-hidden rounded-xl bg-zinc-950 border border-stone-850">
                <img 
                  src="/images/sprayer_main.png" 
                  alt="" 
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300" 
                />
              </div>

              <div className="space-y-1">
                <h4 className="text-xs font-extrabold text-white leading-tight uppercase">Orchard Axial Fan Airblower</h4>
                <p className="text-[10px] text-zinc-400 leading-tight">Dual-speed gearbox stainless steel fan producing 15m spray mist pools.</p>
              </div>

              <div className="flex items-center justify-between border-t border-stone-800 pt-3 mt-1">
                <span className="text-[10px] font-mono text-[#E6B34B] font-bold uppercase">PTO Shared Coupling</span>
                <button 
                  onClick={() => selectProduct('p2')}
                  className="text-xs text-[#FF6F00] font-bold hover:underline flex items-center space-x-1"
                >
                  <span>Inquire Now</span>
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* SECTION 7: AGROCHEMICALS & FERTILIZERS ZONE WITH CROP SOLUTION FINDER DROP_DOWN TOOL */}
      <section className="bg-[#12141c] border-y border-stone-850 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            
            {/* Left Column (Span 2): The Crop Solution Automated Recommendation Finder Tool */}
            <div className="lg:col-span-2 rounded-2xl bg-zinc-950 border border-stone-800 p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-700/5 rounded-full blur-[40px] pointer-events-none"></div>
              
              <div>
                <span className="text-[#FF6F00] font-bold text-[9px] font-mono uppercase tracking-widest block mb-1">
                  🔬 AGRO-DIAGNOSTIC SYSTEM ONLINE
                </span>
                <h3 className="text-xl font-extrabold text-white uppercase tracking-tight font-display">
                  CROP CHEMICAL RECOMMENDATION FINDER
                </h3>
                <p className="text-zinc-450 text-xs leading-normal mt-1">
                  Select your crop line and target symptoms to instantly locate government-approved buffered fertilizer dosing solutions or organic cold-pressed plant sprays.
                </p>
              </div>

              <div className="space-y-4">
                {/* Crop Selection */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-400">Target Crop Variety:</label>
                  <select
                    value={chosenCrop}
                    onChange={(e) => {
                      setChosenCrop(e.target.value);
                      setFoundSolution(null);
                    }}
                    className="w-full h-11 bg-stone-900 border border-stone-800 rounded-xl px-3.5 text-xs font-semibold text-white outline-none focus:border-[#FF6F00] focus:ring-1 focus:ring-[#FF6F00]"
                  >
                    <option value="">-- Choose Crop --</option>
                    <option value="Wheat (Sonalika)">Wheat (Sonalika)</option>
                    <option value="Paddy / Basmati">Paddy / Basmati (Rice)</option>
                    <option value="Cotton Bt-Grade">Bt-Grade Cotton</option>
                    <option value="Sugar Orchards">Sugarcane & Fruit Orchards</option>
                  </select>
                </div>

                {/* Symptom Selection */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-400">Active Crop Disease Symptoms:</label>
                  <select
                    value={chosenIssue}
                    onChange={(e) => {
                      setChosenIssue(e.target.value);
                      setFoundSolution(null);
                    }}
                    className="w-full h-11 bg-stone-900 border border-stone-800 rounded-xl px-3.5 text-xs font-semibold text-white outline-none focus:border-[#FF6F00] focus:ring-1 focus:ring-[#FF6F00]"
                  >
                    <option value="">-- Choose Symptoms --</option>
                    <option value="Yellow Leaf Chlorosis / Stunted Stalk">Yellow leaves / stunted micronutrient loss</option>
                    <option value="Yellowing Leaf & Stem Borers">Insect borers in stems & soil nutrient depletion</option>
                    <option value="Whitefly & Sucking Thrip Colonies">Dense whitefly colonies on branches & leaves</option>
                    <option value="Uneven Moisture & Heavy Runoff">Uneven dry soil beds / high evaporation rates</option>
                  </select>
                </div>

                <button
                  onClick={runSolutionFinder}
                  className="w-full h-11 bg-[#FF6F00] hover:bg-[#FF8F00] text-black font-extrabold text-xs uppercase tracking-widest rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Run Diagnostics Sourcing
                </button>
              </div>

              {/* Functional Solution Output */}
              {foundSolution && (
                <div className="mt-6 border-t border-dashed border-stone-800 pt-5 space-y-4 animate-fadeIn">
                  <div className="p-3.5 bg-zinc-900 rounded-xl border border-emerald-500/20 text-xs">
                    <strong className="text-emerald-400 uppercase tracking-widest text-[10px] block mb-1">
                      ✓ LAB EVALUATED DIAGNOSIS:
                    </strong>
                    <p className="font-semibold text-white mb-2 leading-relaxed">
                      {foundSolution.solution}
                    </p>
                  </div>

                  {/* recommended item row */}
                  <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-stone-900 border border-stone-800">
                    <img src={foundSolution.recommendedProduct.image} alt="" className="h-11 w-11 rounded object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate">{foundSolution.recommendedProduct.name}</p>
                      <strong className="text-[11px] font-mono text-zinc-400">₹{foundSolution.recommendedProduct.price.toLocaleString('en-IN')}</strong>
                    </div>
                    <button
                      onClick={() => selectProduct(foundSolution.recommendedProduct.id)}
                      className="text-[10px] bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold uppercase px-3.5 py-2 rounded-lg cursor-pointer shrink-0"
                    >
                      View Formula
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Right clinical grid displaying 3 key agrochemical products (Span 3 Columns) */}
            <div className="lg:col-span-3 space-y-8">
              <div>
                <span className="text-[10px] font-extrabold text-emerald-400 tracking-widest uppercase font-mono block mb-1">
                  🧪 CHEMICAL COMPOUNDS & DEEP BIO REACTION
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight font-display">
                  HIGH-POTENCY PLANT NUTRITION ZONE
                </h3>
                <p className="text-zinc-400 text-xs mt-0.5">
                  Buffered chemical solubles, chelated elements, and zero residue neem repellents complying with governmental standards.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                {/* Product Class NPK */}
                <div className="border border-stone-800 rounded-2xl bg-[#161821] p-5 flex flex-col justify-between hover:border-amber-500/30 transition-all group">
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                      NPK SOLUBLES
                    </span>
                    <strong className="text-white font-mono text-xs">₹1,850</strong>
                  </div>

                  <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-zinc-950 border border-stone-800 mb-4 h-36">
                    <img src="/images/fertilizer_npk.png" alt="" className="h-full w-full object-cover" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-xs font-extrabold text-white leading-tight uppercase truncate">Chelated NPK (19:19:19)</h4>
                    <span className="text-[10px] font-mono text-zinc-400 block">NPK 19-19-19 Buffered Grid</span>
                    <p className="text-[10px] text-zinc-500 leading-normal line-clamp-2 mt-1">Water-soluble chelated grid with essential zinc and copper trace minerals.</p>
                  </div>

                  <div className="pt-4 mt-2 border-t border-stone-800 flex justify-between items-center select-none">
                    <span className="text-[10px] text-emerald-400 font-bold uppercase font-mono">✓ Government Approved</span>
                    <button 
                      onClick={() => selectProduct('p4')}
                      className="text-xs text-[#FF6F00] font-bold hover:underline"
                    >
                      Dosing Specs
                    </button>
                  </div>
                </div>

                {/* Product Class Micronutrients */}
                <div className="border border-stone-855 rounded-2xl bg-[#161821] p-5 flex flex-col justify-between hover:border-[#7CB342]/30 transition-all group">
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-emerald-500/10 text-[#7CB342] border border-[#7CB342]/20 text-[9px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                      ORGANIC REJUVENATOR
                    </span>
                    <strong className="text-white font-mono text-xs">₹950</strong>
                  </div>

                  <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-zinc-950 border border-stone-800 mb-4 h-36">
                    <img src="/images/hero_cropcare.png" alt="" className="h-full w-full object-cover" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-xs font-extrabold text-white leading-tight uppercase truncate font-serif">Iron-Zinc Micronutrient Complex</h4>
                    <span className="text-[10px] font-mono text-zinc-400 block">Trace elements mix</span>
                    <p className="text-[10px] text-zinc-500 leading-normal line-clamp-2 mt-1">Stops yellowing leaves and iron deficiency in Basmati Paddy beds organically.</p>
                  </div>

                  <div className="pt-4 mt-2 border-t border-stone-800 flex justify-between items-center select-none">
                    <span className="text-[10px] text-[#7CB342] font-bold uppercase font-mono">✓ 100% Certified Bio</span>
                    <button 
                      onClick={() => selectProduct('p5')}
                      className="text-xs text-[#FF6F00] font-bold hover:underline"
                    >
                      Dosing Specs
                    </button>
                  </div>
                </div>

                {/* Product Class Pesticide */}
                <div className="border border-stone-800 rounded-2xl bg-[#161821] p-5 flex flex-col justify-between hover:border-red-500/30 transition-all group">
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-red-500/10 text-red-400 border border-red-500/20 text-[9px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                      PESTICIDE SPRAYS
                    </span>
                    <strong className="text-white font-mono text-xs">₹3,600</strong>
                  </div>

                  <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-zinc-950 border border-stone-800 mb-4 h-36">
                    <img src="/images/neem_insecticide.png" alt="" className="h-full w-full object-cover" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-xs font-extrabold text-white leading-tight uppercase truncate">EcoShield Pure Azadirachtin</h4>
                    <span className="text-[10px] font-mono text-zinc-400 block">50,000 PPM Neem fogger</span>
                    <p className="text-[10px] text-zinc-500 leading-normal line-clamp-2 mt-1">Ultra pure pesticide fogger targets whiteflies instantly prior to fruit canopy load.</p>
                  </div>

                  <div className="pt-4 mt-2 border-t border-stone-800 flex justify-between items-center select-none">
                    <span className="text-[10px] text-red-400 font-bold uppercase font-mono font-mono">⚠️ Wear Respi-Mask</span>
                    <button 
                      onClick={() => selectProduct('p6')}
                      className="text-xs text-[#FF6F00] font-bold hover:underline"
                    >
                      Dosing Specs
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 8: FLASH DEAL / PRE-BOOKING URGENCIES TIMER BANNER */}
      <section className="bg-gradient-to-r from-[#A83200] via-[#FF5722] to-[#FF6F00] p-6 sm:p-10 text-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="flex items-center space-x-4 max-md:flex-col max-md:text-center shrink-0">
              <div className="h-14 w-14 rounded-full bg-black text-[#FF6F00] border border-black/20 flex items-center justify-center animate-bounce">
                <Flame className="h-7 w-7 fill-[#FF6F00] text-[#FF6F00]" />
              </div>
              <div className="space-y-1 text-white">
                <span className="bg-black text-[#FF6F00] text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest font-mono">
                  🔥 ADVANCE PRE-BOOKING EVENT ACTIVE
                </span>
                <h3 className="text-2xl font-black uppercase tracking-tight leading-tight">
                  PRE-BOOK 2026 SMART COMBINE HARVESTER & WIN 15% OFF
                </h3>
                <p className="text-zinc-100/90 text-xs">Includes hydraulic level controls, on-site diagnostics setups and a matching link-drawbar pack.</p>
              </div>
            </div>

            {/* Timers counters */}
            <div className="flex items-center space-x-3.5 shrink-0 font-mono text-white select-none">
              
              <div className="bg-black/90 rounded-xl px-4 py-3.5 text-center min-w-16 shadow-lg">
                <span className="text-2xl sm:text-3xl font-black block leading-none">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </span>
                <span className="text-[9px] text-[#FF6F00] uppercase tracking-wider font-sans font-bold">HOURS</span>
              </div>
              
              <span className="text-3xl font-black text-black leading-none animate-pulse">:</span>

              <div className="bg-black/90 rounded-xl px-4 py-3.5 text-center min-w-16 shadow-lg">
                <span className="text-2xl sm:text-3xl font-black block leading-none">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </span>
                <span className="text-[9px] text-[#FF6F00] uppercase tracking-wider font-sans font-bold">MINUTES</span>
              </div>

              <span className="text-3xl font-black text-black leading-none animate-pulse">:</span>

              <div className="bg-black/90 rounded-xl px-4 py-3.5 text-center min-w-16 shadow-lg">
                <span className="text-2xl sm:text-3xl font-black block leading-none text-red-400">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </span>
                <span className="text-[9px] text-red-400 uppercase tracking-wider font-sans font-bold">SECONDS</span>
              </div>

            </div>

            {/* Action CTA */}
            <div className="shrink-0">
              <button 
                onClick={() => {
                  showToast('Smart Harvester reservation registered! Specialized counselor will call within 24 hours.', 'success');
                  setView('contact');
                }}
                className="bg-black hover:bg-zinc-900 border-2 border-transparent hover:border-white text-white font-black text-xs uppercase tracking-widest px-8 py-4.5 rounded-xl shadow-2xl transition-all cursor-pointer"
              >
                Inquire Harvester Now
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 9: SMART IRRIGATION & TECH SHOWCASE ( Drone sprayer / IoT controller ) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="rounded-3xl border border-stone-800 bg-[#12141c]/60 p-8 sm:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12">
          
          <div className="absolute top-[-50px] right-[-50px] w-96 h-96 bg-[#FF6F00]/5 rounded-full blur-[120px] pointer-events-none"></div>
          
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="inline-flex items-center space-x-1 px-3 py-1 rounded bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 text-[9px] font-extrabold uppercase font-mono tracking-widest">
              <span>🛰️ IoT Telemetry Integration Enabled</span>
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight uppercase tracking-tight">
              SMART IRRIGATION TECH & IoT FARM TELEMETRY
            </h2>
            
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-sans">
              Connect moisture sensors directly to wireless multi-zone solid state computer loops. Our Pro-Flow smart controllers automatically verify local satellite weather data to pause solenoid valve manifolds, reducing water costs and pump fuels by 60%.
            </p>

            <div className="space-y-3 font-medium text-xs text-stone-300">
              <div className="flex items-center space-x-2.5">
                <CheckCircle className="h-4 w-4 text-[#FF6F00] shrink-0" />
                <span>24-Zone Automated Solid State Valve Manifold Wiring</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <CheckCircle className="h-4 w-4 text-[#FF6F00] shrink-0" />
                <span>Cloud-AI smartphone adjustments for Rain-pause and Dew point schedules</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <CheckCircle className="h-4 w-4 text-[#FF6F00] shrink-0" />
                <span>Compatible with standard 12V-24V solenoid hydraulic agriculture linkages</span>
              </div>
            </div>

            <div className="pt-4 flex gap-4 select-none">
              <button
                onClick={() => selectProduct('p7')}
                className="bg-[#FF6F00] hover:bg-[#FF8F00] text-black font-extrabold text-xs uppercase tracking-widest px-7 py-3.5 rounded-xl transition-all cursor-pointer"
              >
                Inquire Smart Controller
              </button>
            </div>

          </div>

          {/* Picture box with overlay Moister charts */}
          <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden aspect-video border border-stone-800 relative shadow-2xl">
            <img 
              src="/images/tiller_main.png" 
              alt="Automatic Solenoid Drip manifold visual setup" 
              className="w-full h-full object-cover filter brightness-90 saturate-110 select-none"
            />
            {/* Overlay mockup values */}
            <div className="absolute top-4 left-4 z-20 bg-black/75 rounded-xl p-3 border border-white/10 font-mono text-[10px] space-y-1 backdrop-blur-md text-stone-200">
              <span className="text-[#FF6F00] font-extrabold">🚨 DEVICE PRO-FLOW #WF24 ONLINE</span>
              <p>Soil Humidity Zone 3: <strong className="text-emerald-400">46% (Wet)</strong></p>
              <p>Sol Valves 3 & 7: <strong className="text-red-400 font-bold font-mono">STANDBY (PAUSED RAIN)</strong></p>
            </div>
          </div>

        </div>

      </section>

      {/* SECTION 10: FARMER SUCCESS STORIES (SOCIAL PROOF) */}
      <section className="bg-[#12141c] border-y border-stone-850 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <span className="text-[10px] font-extrabold text-[#7CB342] tracking-widest uppercase font-mono block mb-1">
              🤝 REAL EMPOWERMENT SOCIAL STAMPS
            </span>
            <h2 className="font-display text-3xl font-extrabold text-white uppercase tracking-tight">
              FARMER SUCCESS STORIES
            </h2>
            <p className="text-zinc-500 text-xs mt-0.5">Learn how co-ops across states accelerated B2B harvests without broker deductions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Story Card 1 */}
            <div className="rounded-2xl bg-zinc-950 border border-stone-800 p-6 space-y-4">
              <div className="flex items-center space-x-3.5">
                <img 
                  src="/images/smart_farming.png" 
                  alt="Sardar Jagmeet Singh" 
                  className="h-12 w-12 rounded-full object-cover border border-[#FF6F00]/40" 
                />
                <div>
                  <h4 className="text-xs font-bold text-white">Sardar Jagmeet Singh</h4>
                  <p className="text-[9px] text-[#7CB342] font-mono uppercase font-bold">Mega Co-Op Lead, Punjab</p>
                </div>
              </div>
              
              <div className="flex space-x-0.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />)}
              </div>

              <blockquote className="text-xs text-zinc-350 leading-relaxed font-sans">
                "We acquired three TerraTrac 50HP elite direct workhorses B2B. Our grain transport speed doubled post rainy season and diesel expenditure dropped by almost 15% due to direct engines. No broker cuts felt great!"
              </blockquote>

              <div className="flex items-center space-x-1 text-[10px] text-emerald-400 font-bold uppercase font-mono tracking-wider pt-2 border-t border-stone-850">
                <CheckCircle className="h-4 w-4" />
                <span>Verified B2B Buyer Stamp</span>
              </div>
            </div>

            {/* Story Card 2 */}
            <div className="rounded-2xl bg-zinc-950 border border-stone-800 p-6 space-y-4">
              <div className="flex items-center space-x-3.5">
                <img 
                  src="/images/farmer_one.png" 
                  alt="Dnyaneshwar Patil" 
                  className="h-12 w-12 rounded-full object-cover border border-[#FF6F00]/40" 
                />
                <div>
                  <h4 className="text-xs font-bold text-white">Dnyaneshwar Patil</h4>
                  <p className="text-[9px] text-[#7CB342] font-mono uppercase font-bold">Cotton Grower, Maharashtra</p>
                </div>
              </div>
              
              <div className="flex space-x-0.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />)}
              </div>

              <blockquote className="text-xs text-zinc-350 leading-relaxed font-sans">
                "Our Bt-Cotton leaves suffered yellow chlorosis prior to flowering. Using the automated tool we bought chelated NPK 19:19:19 water formulas. The chlorosis stopped in 4 days post spray and flower pods look solid."
              </blockquote>

              <div className="flex items-center space-x-1 text-[10px] text-emerald-400 font-bold uppercase font-mono tracking-wider pt-2 border-t border-stone-850">
                <CheckCircle className="h-4 w-4" />
                <span>Verified Retail Buyer Stamp</span>
              </div>
            </div>

            {/* Story Card 3 */}
            <div className="rounded-2xl bg-zinc-950 border border-stone-800 p-6 space-y-4">
              <div className="flex items-center space-x-3.5">
                <img 
                  src="/images/farmer_two.png" 
                  alt="Venkat Reddy" 
                  className="h-12 w-12 rounded-full object-cover border border-[#FF6F00]/40" 
                />
                <div>
                  <h4 className="text-xs font-bold text-white">Venkat Reddy</h4>
                  <p className="text-[9px] text-[#7CB342] font-mono uppercase font-bold">Orchard Owner, Andhra Pradesh</p>
                </div>
              </div>
              
              <div className="flex space-x-0.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />)}
              </div>

              <blockquote className="text-xs text-zinc-350 leading-relaxed font-sans">
                "Drip automated manifolds handled over 25 acres of orchard fruit systems perfectly using Pro-Flow devices. Total water runoff dropped by 60%. Highly recommend factory pricing directly."
              </blockquote>

              <div className="flex items-center space-x-1 text-[10px] text-emerald-400 font-bold uppercase font-mono tracking-wider pt-2 border-t border-stone-850">
                <CheckCircle className="h-4 w-4" />
                <span>Verified B2B Buyer Stamp</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 11: AGRONOMY KNOWLEDGE HUB (SEO BLOG / DOSAGE GUIDES) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between mb-10">
          <div className="text-center sm:text-left">
            <span className="text-[10px] font-extrabold text-[#FF6F00] tracking-widest uppercase font-mono block">
              📚 THE SCIENCE OF VEGETATION MAXIMIZATION
            </span>
            <h2 className="font-display text-3xl font-extrabold text-white uppercase tracking-tight mt-1">
              AGRONOMY KNOWLEDGE HUB
            </h2>
            <p className="text-zinc-400 text-xs mt-0.5">Scientific advisory papers compiled by agricultural doctorates to optimize yields.</p>
          </div>
          <button 
            onClick={() => setView('about')}
            className="text-xs text-[#FF6F00] font-bold uppercase tracking-wider hover:underline flex items-center mt-3 sm:mt-0"
          >
            <span>Read All Research Papers</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Article 1 */}
          <div className="rounded-2xl border border-stone-800 bg-[#12141c]/40 hover:bg-[#12141c]/80 overflow-hidden group transition-all">
            <div className="aspect-video w-full overflow-hidden bg-black border-b border-stone-800">
              <img 
                src="/images/farm_landscape.png" 
                alt="" 
                className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500" 
              />
            </div>
            
            <div className="p-5 space-y-3.5">
              <span className="text-[9px] font-mono text-[#FF6F00] font-bold uppercase block">Tractors & Diesel Mechanicals</span>
              <h3 className="text-sm font-bold text-white leading-snug group-hover:text-[#FF6F00] transition-colors font-sans uppercase">
                How to select optimal direct HP diesel tractors for heavy muddy soil beds
              </h3>
              <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">
                Reviewing soil coefficient values, sliding PTO transmission multipliers, and tire tread sizes needed to pull disk ploughs through sticky wet clay nurseries.
              </p>
              <div className="flex items-center justify-between text-[9px] text-zinc-500 font-mono tracking-wider uppercase border-t border-stone-850 pt-3 mt-1.5">
                <span>By Dr. Amritlal Sharma</span>
                <span>5 Min Read</span>
              </div>
            </div>
          </div>

          {/* Article 2 */}
          <div className="rounded-2xl border border-stone-800 bg-[#12141c]/40 hover:bg-[#12141c]/80 overflow-hidden group transition-all">
            <div className="aspect-video w-full overflow-hidden bg-black border-b border-stone-800">
              <img 
                src="/images/hero_cropcare.png" 
                alt="" 
                className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500" 
              />
            </div>
            
            <div className="p-5 space-y-3.5">
              <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase block">NPK chemical buffering</span>
              <h3 className="text-sm font-bold text-white leading-snug group-hover:text-[#FF6F00] transition-colors font-sans uppercase font-serif">
                Calculating exact chelated NPK 19:19:19 soluble dosages to avoid leaf burn
              </h3>
              <p className="text-[10px] text-zinc-400 leading-relaxed font-sans animate-fade">
                Understanding parts-per-million (PPM) water dilution ratios, soil buffer checks, and diurnal sunset intervals correct for cotton and sugarcane foliage spraying.
              </p>
              <div className="flex items-center justify-between text-[9px] text-zinc-500 font-mono tracking-wider uppercase border-t border-stone-850 pt-3 mt-1.5 font-sans">
                <span>By Dr. Meera Deshmukh</span>
                <span>8 Min Read</span>
              </div>
            </div>
          </div>

          {/* Article 3 */}
          <div className="rounded-2xl border border-stone-800 bg-[#12141c]/40 hover:bg-[#12141c]/80 overflow-hidden group transition-all">
            <div className="aspect-video w-full overflow-hidden bg-black border-b border-stone-800">
              <img 
                src="/images/tiller_main.png" 
                alt="" 
                className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500" 
              />
            </div>
            
            <div className="p-5 space-y-3.5">
              <span className="text-[9px] font-mono text-orange-400 font-bold uppercase block">IoT Water Automation</span>
              <h3 className="text-sm font-bold text-white leading-snug group-hover:text-[#FF6F00] transition-colors font-sans uppercase">
                Calibrating smart Wi-Fi zone timers with live soil humidity ground sensors
              </h3>
              <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">
                Reviewing electromagnetic solenoid valves, rain-pause cutoff telemetry, and dynamic irrigation schedules designed for high yield orchard grids.
              </p>
              <div className="flex items-center justify-between text-[9px] text-zinc-500 font-mono tracking-wider uppercase border-t border-stone-850 pt-3 mt-1.5">
                <span>By Prof. Raghuveer Prasad</span>
                <span>6 Min Read</span>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* SECTION 12: THE MONSTER FOOTER WITH MAP CANV AND UPI ACCENT */}
      <footer className="bg-zinc-950 border-t border-stone-800 text-xs text-zinc-400">
        
        {/* Top Half: Newsletter Sign Up Box */}
        <div className="bg-[#12141c]/80 border-b border-stone-850 py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              
              <div className="space-y-1 max-lg:text-center text-left">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  🚨 Get Weekly Mandi Rates & Equipment Fleet Offers DIRECTLY
                </h3>
                <p className="text-xs text-zinc-400">
                  Join more than 18,500 dealers, regional co-ops, and mega growers in our agronomy registry.
                </p>
              </div>

              <form onSubmit={handleSubscribe} className="flex flex-1 max-w-md w-full gap-2 relative">
                <input
                  type="email"
                  placeholder="Enter your email for market rates..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-[#0b0c0e] border border-stone-800 rounded-xl h-12 px-4 text-xs font-semibold text-white outline-none w-full placeholder:text-zinc-500 focus:border-[#FF6F00]"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#FF6F00] hover:bg-[#FF8F00] text-black font-extrabold text-xs uppercase tracking-widest px-6 py-3 rounded-xl cursor-pointer"
                >
                  Subscribe
                </button>
              </form>

            </div>
          </div>
        </div>

        {/* Massive 4 Column Nav link grids + Embed map visual */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            
            {/* Column 1: Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2.5">
                <div className="h-9 w-9 bg-[#FF6F00] text-black rounded-lg flex items-center justify-center font-bold">
                  <HardHat className="h-5 w-5 stroke-[2]" />
                </div>
                <span className="text-base font-extrabold text-white tracking-wider uppercase font-display">
                  AGRI<span className="text-[#FF6F00]">CORE</span>
                </span>
              </div>
              
              <p className="text-[11px] leading-relaxed text-zinc-400">
                Pioneering high-BHP farm power trains, ISO-certified rotary ridgers, water controllers, and government approved chelated NPK compounds. Sourced directly with zero intermediate cuts.
              </p>
              
              <div className="text-[10px] text-zinc-500 font-mono select-none space-y-1">
                <p>Registration: ISO-9001-2026-REG-IN</p>
                <p>HQ Location: New Delhi Industrial Area, India</p>
              </div>
            </div>

            {/* Column 2: Customer Service (Returns/Claims) */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-white tracking-widest uppercase font-mono border-b border-stone-850 pb-1">
                🛡️ CUSTOMER PROTECTION
              </h4>
              <ul className="space-y-2.5 text-[11px] font-semibold text-zinc-400">
                <li><button onClick={() => setView('contact')} className="hover:text-[#FF6F00] text-left">Submit Machine Warranty Claim</button></li>
                <li><button onClick={() => setView('about')} className="hover:text-[#FF6F00] text-left">Freight Flatbed Returns Policy</button></li>
                <li><button onClick={() => setView('about')} className="hover:text-[#FF6F00] text-left">Approved Chemical Disposal guides</button></li>
                <li><button onClick={() => setView('contact')} className="hover:text-[#FF6F00] text-left">Helpline Technical Diagnostics</button></li>
                <li><button onClick={() => setView('orders')} className="hover:text-[#FF6F00] text-left">Track Satellite Freight cargo</button></li>
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-white tracking-widest uppercase font-mono border-b border-stone-850 pb-1">
                🌾 MARKET DEPARTMENTS
              </h4>
              <ul className="space-y-2.5 text-[11px] font-semibold text-zinc-400">
                <li><button onClick={() => setView('catalog')} className="hover:text-[#FF6F00] text-left">Tractors & Heavy Combine Fleet</button></li>
                <li><button onClick={() => setView('catalog')} className="hover:text-[#FF6F00] text-left">Manganese Tiller Cultivators</button></li>
                <li><button onClick={() => setView('catalog')} className="hover:text-[#FF6F00] text-left">Soluble Chelated NPK Blends</button></li>
                <li><button onClick={() => setView('catalog')} className="hover:text-[#FF6F00] text-left">Botanical Azadirachtin Spray</button></li>
                <li><button onClick={() => setView('catalog')} className="hover:text-[#FF6F00] text-left">IoT Moister Drip Solenoids</button></li>
              </ul>
            </div>

            {/* Column 4: Helplines and Coordinates */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-white tracking-widest uppercase font-mono border-b border-stone-850 pb-1">
                📞 CALL CENTRAL HQ
              </h4>
              <div className="space-y-2.5 text-[11px] text-zinc-350">
                <p className="flex items-center"><MapPin className="h-4 w-4 text-[#FF6F00] mr-1.5 shrink-0" /> Block B, Okhla Industrial Phase III, New Delhi 110020</p>
                <p className="flex items-center"><Phone className="h-4 w-4 text-[#FF6F00] mr-1.5 shrink-0" /> Sales: +91 11-4091-8800</p>
                <p className="flex items-center"><Mail className="h-3.5 w-3.5 text-[#FF6F00] mr-1.5 shrink-0" /> corporate@agricore-supply.com</p>
              </div>
            </div>

            {/* Column 5: Map Visual Canvas (Vector high-fidelity lookup) */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-white tracking-widest uppercase font-mono border-b border-stone-850 pb-1">
                📍 NATIONAL LOGISTICS HUB
              </h4>
              
              <div className="rounded-xl overflow-hidden border border-stone-800 bg-stone-950 aspect-square relative text-[10px] p-2 font-mono flex flex-col justify-between text-zinc-500 h-32 w-full lg:w-40 select-none">
                {/* Simplified Vector Map lines */}
                <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff1a_1px,transparent_1px)] [background-size:12px_12px]" />
                <div className="absolute top-[30%] left-[45%] h-2 w-2 rounded-full bg-red-500 animate-ping" />
                <div className="absolute top-[30%] left-[45%] h-1.5 w-1.5 rounded-full bg-red-600" />
                
                <div className="flex justify-between items-center relative z-10">
                  <span>GPS LOCATOR: COMPASS</span>
                  <span>78.96E 20.59N</span>
                </div>
                
                <div className="relative z-10 text-[9px] text-[#FF6F00]">
                  <span>📍 DELHI HQ HUB (ACTIVE)</span>
                  <p className="text-zinc-650 mt-0.5">Sourcing priority flatbeds</p>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom copyright, credit cards UPI payment options */}
          <div className="border-t border-stone-850 mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono tracking-wide text-zinc-500 gap-4">
            
            <p className="text-left">
              © 2026 AgriCore Industrial Supplying Ltd. All intellectual patents and chemical hazard indexes comply with Ministry of Agriculture.
            </p>

            {/* Payment methods list strip */}
            <div className="flex items-center space-x-2.5">
              <span className="font-sans font-bold text-[10px] uppercase text-zinc-400">ACCEPTED SYSTEM SECURES:</span>
              <span className="bg-[#12141c] text-white px-2 py-1 rounded border border-stone-800 font-extrabold text-[10px]">UPI PAYS</span>
              <span className="bg-[#12141c] text-white px-2 py-1 rounded border border-stone-800 font-extrabold text-[10px]">NET BANK</span>
              <span className="bg-[#12141c] text-white px-2 py-1 rounded border border-stone-800 font-extrabold text-[10px]">DIRECT NEFT</span>
              <span className="bg-[#12141c] text-white px-2 py-1 rounded border border-stone-800 font-extrabold text-[10px]">RUPAY CARD</span>
            </div>

          </div>

        </div>

      </footer>

      {/* B2B QUOTE FORM POPUP DIALOG */}
      {showQuoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#12141c] rounded-3xl max-w-lg w-full overflow-hidden border border-stone-800 shadow-2xl relative">
            
            {/* Modal header */}
            <div className="bg-[#FF6F00] p-5 flex items-center justify-between text-black">
              <div className="flex items-center space-x-2">
                <HardHat className="h-5 w-5 fill-black stroke-[2.5]" />
                <span className="text-xs font-black tracking-widest uppercase font-mono">B2B Heavy Procurement Inquiry Form</span>
              </div>
              <button 
                type="button"
                onClick={() => {
                  setShowQuoteModal(false);
                  setQuoteSubmitted(false);
                }}
                className="text-xs bg-black/10 hover:bg-black/20 p-2 rounded-full font-bold cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            {quoteSubmitted ? (
              <div className="p-8 text-center space-y-4 font-sans max-w-sm mx-auto">
                <div className="h-16 w-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                  <CheckCircle className="h-8 w-8 text-emerald-400" />
                </div>
                <h3 className="text-lg font-black text-white uppercase tracking-tight">Fleet Request Transmitted!</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  We have catalogued your fleet inquiry on <strong className="text-[#FF6F00]">Ref ID: COOP-AQ-{Math.floor(10000 + Math.random() * 90000)}</strong>. A certified flatbed logistics coordinator will contact your mobile within 3 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowQuoteModal(false);
                    setQuoteSubmitted(false);
                  }}
                  className="w-full h-11 bg-stone-900 border border-stone-800 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer"
                >
                  Dismiss Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="p-6 space-y-4 text-xs font-sans">
                <div className="bg-[#161821] border border-stone-800 p-3 rounded-xl flex items-start space-x-2">
                  <Info className="h-4.5 w-4.5 text-[#FF6F00] shrink-0 mt-0.5" />
                  <p className="text-[10px] text-zinc-400">
                    B2B Wholesale prices require bulk procurement numbers (e.g. Min 3 units of Tractors or full pallets of Soluble fertilizers).
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-400 font-bold block">Enterprise Name / Farmer Co-Op:</label>
                  <input
                    type="text"
                    required
                    value={quoteForm.company}
                    onChange={(e) => setQuoteForm({...quoteForm, company: e.target.value})}
                    placeholder="e.g. Sardar Farmers Co-Op, Ambala"
                    className="w-full h-10 bg-stone-900 border border-stone-800 rounded-lg px-3 text-xs text-white focus:border-[#FF6F00] outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-zinc-400 font-bold block">Logistics Officer Mobile:</label>
                    <input
                      type="tel"
                      required
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({...quoteForm, phone: e.target.value})}
                      placeholder="e.g. +91 94501-XXXX"
                      className="w-full h-10 bg-stone-900 border border-stone-800 rounded-lg px-3 text-xs text-white focus:border-[#FF6F00] outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-zinc-400 font-bold block">Full Name:</label>
                    <input
                      type="text"
                      required
                      value={quoteForm.name}
                      onChange={(e) => setQuoteForm({...quoteForm, name: e.target.value})}
                      placeholder="Lead Farmer"
                      className="w-full h-10 bg-stone-900 border border-stone-800 rounded-lg px-3 text-xs text-white focus:border-[#FF6F00] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 space-y-1">
                    <label className="text-zinc-400 font-bold block">Target Machinery Model:</label>
                    <select
                      value={quoteForm.equipment}
                      onChange={(e) => setQuoteForm({...quoteForm, equipment: e.target.value})}
                      className="w-full h-10 bg-stone-900 border border-stone-800 rounded-lg px-2 text-xs text-white focus:border-[#FF6F00] outline-none"
                    >
                      <option>TerraTrac 50HP Elite Dual-Clutch Utility Tractor</option>
                      <option>Heavy-Duty Walk-Behind Rotary Tiller & Ridger Combo</option>
                      <option>AgriJet Orchard Axial axial-fan airblower sprayer</option>
                      <option>Pro-Flow Smart WiFi-Connected 24-Zone Controller</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-zinc-400 font-bold block">Quantity:</label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={quoteForm.qty}
                      onChange={(e) => setQuoteForm({...quoteForm, qty: e.target.value})}
                      className="w-full h-10 bg-stone-900 border border-stone-800 rounded-lg px-3 text-xs text-white focus:border-[#FF6F00] outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-400 font-bold block">Detailed linkages or special requirements (optional):</label>
                  <textarea
                    rows={2}
                    value={quoteForm.notes}
                    onChange={(e) => setQuoteForm({...quoteForm, notes: e.target.value})}
                    placeholder="We require standard 3-point hook hitch setups..."
                    className="w-full bg-stone-900 border border-stone-800 rounded-lg p-3 text-xs text-white focus:border-[#FF6F00] outline-none"
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowQuoteModal(false)}
                    className="w-1/2 h-11 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 h-11 bg-[#FF6F00] hover:bg-[#FF8F00] text-black font-extrabold rounded-xl shadow-lg transition-all cursor-pointer"
                  >
                    Request Bulk Prices
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
