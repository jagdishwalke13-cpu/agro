/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  LogOut, 
  ArrowRightLeft, 
  Sprout, 
  Tag, 
  RefreshCw, 
  Phone, 
  Globe, 
  ChevronDown, 
  Check, 
  X, 
  HardHat, 
  Wrench, 
  Menu, 
  ArrowRight, 
  ClipboardCheck, 
  ChevronRight,
  ShieldCheck,
  Droplets,
  HelpCircle,
  Truck,
  Lock
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    setView, 
    cart, 
    wishlist, 
    userSession, 
    logoutUser,
    searchQuery,
    setSearchQuery,
    searchSuggestions,
    selectProduct,
    showToast,
    selectedCategory,
    setSelectedCategory,
    updateCartQuantity,
    removeFromCart,
    appliedDiscountPercent,
    handleApplyPromo,
    promoCode,
    showCartDrawer,
    setShowCartDrawer
  } = useApp();

  // Navigation states
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSearchDrop, setShowSearchDrop] = useState(false);
  const [searchCategory, setSearchCategory] = useState<string>('all');
  const [showSearchCatDrop, setShowSearchCatDrop] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showMachineryMega, setShowMachineryMega] = useState(false);
  
  // Custom interface language state (sync local)
  const [currentLang, setCurrentLang] = useState<'EN' | 'HI' | 'MR'>('EN');

  // Dynamic B2B Bulk Quote modal state
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    fullName: '',
    phone: '',
    farmAssociation: '',
    supplyType: 'machinery',
    estQuantity: '5',
    notes: ''
  });

  // Freight / Pincode estimator states for side-cart drawer
  const [drawerPincode, setDrawerPincode] = useState('');
  const [drawerFreight, setDrawerFreight] = useState<number | null>(null);
  const [isDrawerFreightLoading, setIsDrawerFreightLoading] = useState(false);

  // Mobile navigation hamburger drawer state
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [expandedMobileAcc, setExpandedMobileAcc] = useState<string | null>(null);

  const selectRef = useRef<HTMLDivElement>(null);
  const searchCatRef = useRef<HTMLDivElement>(null);
  const cartDrawerRef = useRef<HTMLDivElement>(null);

  // Mandi market prices scrolling data
  const SCROLLING_MANDI = [
    { crop: "Paddy (Basmati)", rate: "₹3,850/Qtl", trend: "up", change: "+₹120" },
    { crop: "Sonalika Wheat", rate: "₹2,275/Qtl", trend: "up", change: "+₹45" },
    { crop: "Desi Chana", rate: "₹5,120/Qtl", trend: "down", change: "-₹80" },
    { crop: "Yellow Mustard", rate: "₹5,650/Qtl", trend: "up", change: "+₹190" },
    { crop: "Commercial Soybean", rate: "₹4,200/Qtl", trend: "stable", change: "0%" },
    { crop: "Sugarcane Co-0238", rate: "₹340/Qtl", trend: "up", change: "+₹15" },
    { crop: "Kashmiri Apples", rate: "₹1,200/Box", trend: "down", change: "-₹40" },
    { crop: "Guntur Red Chilli", rate: "₹18,500/Qtl", trend: "up", change: "+₹600" }
  ];

  // Auto-typing text placeholders sequence for high-tech look
  const [typewriterIndex, setTypewriterIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 70;
  const deletingSpeed = 40;
  const holdPeriodMs = 1500;

  const phrasesSequence = [
    "Search '50HP Tractor' for bulk tilling...",
    "Search 'Urea 46% NPK' chemical compound...",
    "Search 'Smart WiFi Irrigation' manifold...",
    "Search 'Rotary Tiller Combo' cultivating...",
    "Search 'EcoShield Azadirachtin' bio-spray..."
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentPhrase = phrasesSequence[typewriterIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayedText(prev => prev.slice(0, -1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && displayedText === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), holdPeriodMs);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setTypewriterIndex(prev => (prev + 1) % phrasesSequence.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, typewriterIndex]);

  // Click outside hooks to auto-dismiss dialog dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setShowSearchDrop(false);
        setShowProfileMenu(false);
      }
      if (searchCatRef.current && !searchCatRef.current.contains(event.target as Node)) {
        setShowSearchCatDrop(false);
      }
      // Click outside cart drawer handler
      if (showCartDrawer && cartDrawerRef.current && !cartDrawerRef.current.contains(event.target as Node)) {
        // Only close if we did not click on the cart trigger btn or within the slideout drawer itself
        const target = event.target as HTMLElement;
        if (!target.closest('#cart-btn') && !target.closest('.delete-bin-btn')) {
          setShowCartDrawer(false);
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showCartDrawer]);

  const totalCartItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  // Cart financial computations
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const promoDiscountVal = Math.round(cartSubtotal * (appliedDiscountPercent / 100));
  const genericGSTTaxVal = Math.round((cartSubtotal - promoDiscountVal) * 0.05); // 5% agricultural supplies GST
  const estimatedOverallTotal = cartSubtotal - promoDiscountVal + genericGSTTaxVal;

  const handleApplyPromoCodeDrawer = (code: string) => {
    handleApplyPromo(code);
  };

  const handleSubmittingQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteForm.fullName || !quoteForm.phone) {
      showToast("Please provide your name and phone number to verify quote registration.", "error");
      return;
    }
    setQuoteLoading(true);
    setTimeout(() => {
      setQuoteLoading(false);
      setQuoteSubmitted(true);
      showToast("High-value B2B Bulk quote processed under Core Procurement Hub!", "success");
    }, 1200);
  };

  const triggerMobileCategoryChoose = (catId: string) => {
    setSelectedCategory(catId);
    setView('catalog');
    setShowMobileNav(false);
    showToast(`Displaying certified supply supply matching category: ${catId.toUpperCase()}`, 'info');
  };

  return (
    <div className="w-full relative z-40 bg-[#0B1A0B]">
      {/* ========================================================= */}
      {/* 1. TOP UTILITY STRIP (MICRO-HEADER)                      */}
      {/* ========================================================= */}
      <div className="bg-[#060e06] text-zinc-300 border-b border-[#2e4d2e]/30 relative z-50 h-10 select-none">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Left: Mandi Scrolling Ticker Rates */}
          <div className="flex items-center space-x-2 w-7/12 overflow-hidden h-full">
            <span className="bg-[#FF6F00] text-black font-mono font-extrabold px-2 py-0.5 rounded text-[9px] tracking-wider uppercase shrink-0">
              MANDI PRICING
            </span>
            <div className="relative w-full overflow-hidden h-5">
              <div className="absolute flex space-x-6 whitespace-nowrap animate-marquee">
                {SCROLLING_MANDI.concat(SCROLLING_MANDI).map((mandi, idx) => (
                  <span key={idx} className="inline-flex items-center text-[10.5px] font-mono text-zinc-300 space-x-1.5">
                    <span className="font-bold text-white">{mandi.crop}</span>
                    <span className="text-[#E6B34B]">{mandi.rate}</span>
                    <span className={mandi.trend === 'up' ? 'text-emerald-500 font-bold' : 'text-red-400 font-bold'}>
                      {mandi.trend === 'up' ? '▲' : '▼'} {mandi.change}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Language, Track order & Support Hotline */}
          <div className="flex items-center space-x-5 text-[11px] shrink-0 font-medium">
            {/* 24/7 Helpline Support Hotline */}
            <a 
              href="tel:18004198666" 
              className="flex items-center text-zinc-300 hover:text-[#FF6F00] transition-colors max-md:hidden"
            >
              <Phone className="h-3 w-3 mr-1.5 text-emerald-400" />
              <span>Hotline 24/7: <strong className="font-mono text-white text-[11.5px]">1800-419-8666</strong></span>
              {/* Pulse glowing green dot */}
              <span className="relative flex h-2 w-2 ml-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </a>

            <span className="text-[#2e4d2e]/60 pointer-events-none max-md:hidden">|</span>

            {/* Track order */}
            <button 
              onClick={() => {
                setView('orders');
                showToast("Loading historic tracking metrics of active orders...", "info");
              }}
              className="hover:text-white transition-colors duration-200 uppercase font-bold tracking-wider text-[10px]"
            >
              Track Order
            </button>

            <span className="text-[#2e4d2e]/60 pointer-events-none">|</span>

            {/* Language Switcher EN/HI/MR */}
            <div className="relative">
              <button 
                onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                className="flex items-center space-x-1 font-bold text-zinc-300 hover:text-white uppercase"
              >
                <Globe className="h-3 w-3 text-emerald-400 mr-0.5" />
                <span>{currentLang}</span>
                <ChevronDown className="h-3 w-3 text-zinc-400" />
              </button>

              {showLanguageDropdown && (
                <div className="absolute right-0 top-6 z-50 rounded-xl border border-[#2e4d2e] bg-[#0d1f0d] p-1.5 shadow-2xl min-w-28 text-white">
                  {[
                    { c: 'EN', l: 'English' },
                    { c: 'HI', l: 'हिंदी (Hindi)' },
                    { c: 'MR', l: 'मराठी (MR)' }
                  ].map((item) => (
                    <button
                      key={item.c}
                      onClick={() => {
                        setCurrentLang(item.c as any);
                        setShowLanguageDropdown(false);
                        showToast(`Supply Portal set to ${item.l}`, 'info');
                      }}
                      className="w-full text-left text-[11px] px-2.5 py-1.5 rounded-lg hover:bg-[#FF6F00] hover:text-black font-bold transition-all block"
                    >
                      {item.l}
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. MAIN HEADER BAR (THE STICKY CORE)                     */}
      {/* ========================================================= */}
      <div className="sticky top-0 z-45 w-full border-b border-[#2e4d2e]/40 bg-[#0B1A0B]/80 shadow-xl backdrop-blur-md">
        <div className="mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Menu Trigger Hamburger button for Mobile */}
          <button 
            onClick={() => setShowMobileNav(true)}
            className="lg:hidden p-2 text-zinc-300 hover:text-[#FF6F00] transition-colors bg-[#112411] border border-[#2e4d2e]/50 rounded-xl mr-2"
          >
            <Menu className="h-5.5 w-5.5" />
          </button>

          {/* Symmetrical Large Crisp Industrial Logo */}
          <div 
            onClick={() => { setView('home'); setSelectedCategory('all'); }} 
            className="flex cursor-pointer items-center space-x-3 shrink-0"
            id="navbar-logo"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF6F00] to-[#E6B34B] text-black shadow-[0_0_20px_rgba(255,111,0,0.4)]">
              <HardHat className="h-6 w-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-serif text-2xl font-black tracking-tight text-white uppercase block leading-none">
                AGRI<span className="text-[#FF6F00]">CORE</span>
              </span>
              <span className="text-[8px] font-mono whitespace-nowrap text-emerald-400 font-extrabold uppercase tracking-widest block mt-0.5">Heavy-Duty Supplying</span>
            </div>
          </div>

          {/* The Smart Search Engine (Centrally Located Massive Search Bar) */}
          <div className="relative flex-1 max-w-xl mx-8 max-lg:hidden" ref={selectRef}>
            <div className="flex items-center rounded-full border border-[#2E4D2E] bg-[#112411] pl-4 pr-1 h-12 shadow-inner focus-within:border-[#FF6F00] focus-within:ring-2 focus-within:ring-[#FF6F00]/15 transition-all">
              
              {/* Internal Dropdown Category Selector */}
              <div className="relative shrink-0" ref={searchCatRef}>
                <button
                  onClick={() => setShowSearchCatDrop(!showSearchCatDrop)}
                  className="flex items-center space-x-1.5 text-[11px] font-extrabold tracking-wide text-emerald-400 uppercase select-none hover:text-white transition-colors"
                >
                  <span className="max-w-24 truncate">
                    {searchCategory === 'all' ? 'All Supplies' : 
                     searchCategory === 'machinery' ? 'Machinery' : 
                     searchCategory === 'seeds' ? 'Tools' : 
                     searchCategory === 'fertilizers' ? 'Chemicals' : 
                     searchCategory === 'pesticides' ? 'Pesticides' : 'Irrigation'}
                  </span>
                  <ChevronDown className="h-3 w-3 text-[#FF6F00]" />
                </button>
                
                {showSearchCatDrop && (
                  <div className="absolute left-0 mt-3 z-50 w-44 rounded-xl border border-[#2e4d2e] bg-[#0c1c0c] p-1.5 shadow-2xl">
                    {[
                      { id: 'all', n: '💻 All Category Supplies' },
                      { id: 'machinery', n: '🚜 Heavy Machinery' },
                      { id: 'seeds', n: '🔧 Tools & Motors' },
                      { id: 'fertilizers', n: '🧪 Fertilizers (NPK)' },
                      { id: 'pesticides', n: '🛡️ Pesticides/Herbicides' },
                      { id: 'organic-produce', n: '💧 Smart Irrigation' }
                    ].map(cat => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setSearchCategory(cat.id);
                          setShowSearchCatDrop(false);
                        }}
                        className="w-full text-left rounded-lg text-xs font-bold px-3 py-2 text-zinc-300 hover:bg-[#FF6F00] hover:text-black transition-all"
                      >
                        {cat.n}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Vertical Divider line */}
              <span className="h-5 w-[1px] bg-[#2E4D2E] mx-3 shrink-0" />

              {/* Animated Text Input */}
              <input
                type="text"
                placeholder={displayedText}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchDrop(true);
                }}
                onFocus={() => setShowSearchDrop(true)}
                className="w-full bg-transparent text-xs font-semibold text-white outline-none placeholder:text-zinc-500 pr-3.5 h-full"
                id="navbar-search"
              />
              
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6F00] hover:bg-[#FF6F00]/90 text-black shadow-md hover:scale-105 active:scale-95 transition-all">
                <Search className="h-4.5 w-4.5 stroke-[2.5]" />
              </button>
            </div>

            {/* Suggestions Drops box based on text query & category filter */}
            {showSearchDrop && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-14 z-50 overflow-hidden rounded-2xl border border-[#2E4D2E] bg-[#0d1c0d] shadow-2xl animate-fadeIn">
                <div className="py-2">
                  <div className="px-4 py-1.5 text-[9px] font-extrabold tracking-widest uppercase text-[#FF6F00] font-mono flex items-center justify-between">
                    <span>💡 Core Suggest Matches</span>
                    <span className="text-emerald-400">Match found ({searchSuggestions.length})</span>
                  </div>
                  {searchSuggestions
                    .filter(p => searchCategory === 'all' || p.category === searchCategory)
                    .map((prod) => (
                      <div
                        key={prod.id}
                        onClick={() => {
                          selectProduct(prod.id);
                          setShowSearchDrop(false);
                          setSearchQuery('');
                        }}
                        className="flex cursor-pointer items-center space-x-3.5 px-4 py-2.5 hover:bg-[#162716] transition-colors border-b border-[#2e4d2e]/10 last:border-0"
                      >
                        <img src={prod.image} alt={prod.name} className="h-9 w-9 rounded-lg object-cover border border-[#2e4d2e]/45 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-xs font-bold text-white leading-normal hover:text-[#FF6F00]">{prod.name}</p>
                          <div className="flex items-center space-x-2 text-[8.5px] font-mono uppercase text-zinc-400 mt-0.5">
                            <span className="text-[#FF6F00]">{prod.category.toUpperCase()}</span>
                            <span>SKU: {prod.sku}</span>
                          </div>
                        </div>
                        <div className="text-xs font-bold text-white font-mono shrink-0">₹{prod.price.toLocaleString('en-IN')}</div>
                      </div>
                    ))}
                  {searchSuggestions.length === 0 && (
                    <div className="px-4 py-6 text-center text-xs font-semibold text-zinc-400">
                      No matching supplies in "{searchCategory === 'all' ? 'All Category' : searchCategory}" list.
                    </div>
                  )}
                  <div 
                    onClick={() => {
                      setSelectedCategory(searchCategory);
                      setView('catalog');
                      setShowSearchDrop(false);
                    }}
                    className="border-t border-[#2e4d2e]/45 text-center py-2.5 text-xs font-bold text-[#FF6F00] hover:bg-[#162716] cursor-pointer block"
                  >
                    Load Complete Category supply grid &raquo;
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Action Icons Panel (Right Aligned) */}
          <div className="flex items-center space-x-4 shrink-0 text-white">
            
            {/* 1. Request Bulk Quote (Highlight Button) */}
            <button
              onClick={() => {
                setShowQuoteModal(true);
                setQuoteSubmitted(false);
              }}
              className="relative overflow-hidden font-mono uppercase text-[11px] font-black tracking-wider px-4 py-2.5 rounded-xl border border-dashed border-[#FF6F00] bg-[#FF6F00]/10 hover:bg-[#FF6F00] hover:text-black hover:border-solid hover:scale-102 transition-all cursor-pointer max-lg:hidden flex items-center space-x-1.5 shadow"
            >
              <ClipboardCheck className="h-4 w-4 shrink-0 text-[#FF6F00] group-hover:text-black bg-transparent" />
              <span>Bulk Quote B2B</span>
            </button>

            {/* Quick user role selector banner */}
            <div 
              onClick={() => {
                setView('auth');
                showToast("Switch your role in the login panel switcher", "info");
              }}
              className="flex items-center space-x-1 border border-dashed hover:border-[#FF6F00] border-zinc-700 hover:text-[#FF6F00] bg-[#112411]/85 px-3 py-1.5 rounded-full text-[10.5px] font-extrabold font-mono tracking-wider cursor-pointer"
              title="Click to change your login persona"
            >
              <ArrowRightLeft className="h-3 w-3 text-[#FF6F00]" />
              <span className="capitalize">{userSession.role === 'farmer' ? "🌾 Farmer Portal" : "🛒 Buyer Hub"}</span>
            </div>

            {/* 2. Wishlist Heart icon */}
            <button 
              onClick={() => {
                setSelectedCategory('all');
                setView('catalog');
                showToast("Products with stars are saved in your priority list.", "info");
              }}
              className="relative rounded-full p-2.5 hover:bg-[#1a381a] text-zinc-300 hover:text-[#E6B34B] transition-all"
              title="Active priority watchlist supplies"
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#E6B34B] text-[10px] font-mono font-black text-black shadow-md border border-[#0B1A0B]">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* 3. Heavy-Duty Cart with dynamic red notification badge */}
            <button 
              onClick={() => setShowCartDrawer(true)}
              className="relative rounded-full p-2.5 hover:bg-[#1a381a] text-zinc-300 hover:text-[#FF6F00] transition-all"
              title="Sliding side-drawer cart supplies"
              id="cart-btn"
            >
              <ShoppingBag className="h-5.5 w-5.5" />
              {totalCartItems > 0 ? (
                <span className="absolute top-1 right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#FF6F00] text-[9.5px] font-mono font-black text-black shadow-md border border-[#0B1A0B] animate-pulse">
                  {totalCartItems}
                </span>
              ) : null}
            </button>

            {/* 4. Profile/Auth user control dropdown */}
            <div className="relative">
              <button 
                onClick={() => {
                  if (userSession.isLoggedIn) {
                    setShowProfileMenu(!showProfileMenu);
                  } else {
                    setView('auth');
                  }
                }}
                className="flex items-center space-x-1 bg-[#112411] border border-[#2e4d2e]/50 px-3 py-1.5 rounded-xl cursor-pointer hover:bg-zinc-800 transition-colors"
                id="profile-dropdown-btn"
              >
                <User className="h-4.5 w-4.5 text-[#FF6F00] mr-1.5" />
                <span className="text-[11.5px] font-bold text-white max-sm:hidden">
                  {userSession.isLoggedIn ? userSession.fullName.split(' ')[0] : 'Sign In'}
                </span>
              </button>

              {showProfileMenu && userSession.isLoggedIn && (
                <div className="absolute right-0 mt-2.5 z-50 w-60 rounded-2xl border border-[#2e4d2e] bg-[#0c1c0c] p-3 shadow-2xl animate-fadeIn">
                  <div className="border-b border-white/10 px-2.5 pb-2.5 pt-1">
                    <p className="text-xs font-bold text-white truncate">{userSession.fullName}</p>
                    <p className="text-[10px] font-mono text-zinc-400 truncate mt-0.5">{userSession.email}</p>
                    <div className="mt-2 inline-flex items-center rounded-md bg-[#162d16] border border-[#2e4d2e] px-2 py-0.5 text-[9px] font-bold text-emerald-400 uppercase tracking-widest leading-normal">
                      🛡️ {userSession.role === 'farmer' ? 'FARMER PORTAL' : 'B2B COMMERCIAL BUYER'}
                    </div>
                  </div>
                  <div className="py-2.5 space-y-1">
                    <button
                      onClick={() => {
                        setView('orders');
                        setShowProfileMenu(false);
                      }}
                      className="flex w-full items-center space-x-2.5 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold text-zinc-300 hover:bg-[#162d16] transition-colors"
                    >
                      <Sprout className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Control Room & Garage</span>
                    </button>
                    <button
                      onClick={() => {
                        setView('auth');
                        setShowProfileMenu(false);
                      }}
                      className="flex w-full items-center space-x-2.5 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold text-zinc-300 hover:bg-[#162d16] transition-colors"
                    >
                      <RefreshCw className="h-3.5 w-3.5 text-[#FF6F00]" />
                      <span>Switch Supply Personas</span>
                    </button>
                  </div>
                  <div className="border-t border-white/10 pt-2">
                    <button
                      onClick={() => {
                        logoutUser();
                        setShowProfileMenu(false);
                      }}
                      className="flex w-full items-center space-x-2.5 rounded-lg px-2.5 py-1.5 text-left text-xs font-bold text-red-400 hover:bg-red-950/40 transition-colors"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Safety Log Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* ========================================================= */}
      {/* 3. INTERACTIVE bottom navigation mega menu row           */}
      {/* ========================================================= */}
      <div className="w-full bg-[#112411] border-b border-[#2e4d2e]/30 max-lg:hidden select-none relative z-30">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-8">
          <div className="flex items-center space-x-1 text-zinc-300">
            
            {/* Mega Menu Category: Heavy Machinery */}
            <div 
              className="relative"
              onMouseEnter={() => setShowMachineryMega(true)}
              onMouseLeave={() => setShowMachineryMega(false)}
            >
              <button 
                onClick={() => { setSelectedCategory('machinery'); setView('catalog'); }}
                className={`text-[11.5px] font-black uppercase tracking-wider px-4 py-3.5 h-full transition-all flex items-center space-x-1.5 hover:text-white hover:bg-[#1a381a] ${
                  selectedCategory === 'machinery' ? 'text-[#FF6F00] bg-[#1a381a]/50' : 'text-zinc-200'
                }`}
              >
                <span>Heavy Machinery</span>
                <ChevronDown className={`h-3.5 w-3.5 text-[#FF6F00] transition-transform ${showMachineryMega ? 'rotate-180' : ''}`} />
              </button>

              {/* Dynamic Dropping full-width Mega Menu */}
              {showMachineryMega && (
                <div className="absolute left-0 mt-0 z-50 w-[780px] rounded-b-2xl border border-t-0 border-[#2e4d2e] bg-[#0c1c0c] p-6 shadow-2xl animate-fadeIn grid grid-cols-3 gap-6">
                  
                  {/* Column 1: Tractors Link lists */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-[#FF6F00] border-b border-[#2e4d2e]/40 pb-1.5">
                      🚜 Heavy Duty Tractors
                    </h4>
                    <div className="flex flex-col space-y-2 text-xs font-semibold text-zinc-300">
                      {[
                        { title: "2WD Utility Tractors (15HP - 35HP)", query: "Tractor" },
                        { title: "4WD Deep-Tilling Fleet (40HP - 65HP)", query: "Tractor" },
                        { title: "Smart Mini Tractors & Rotary Tillers", query: "Tiller" },
                        { title: "政府补贴 Govt Subsidized Tractors", query: "Tractor" }
                      ].map((item, id) => (
                        <div
                          key={id}
                          onClick={() => {
                            setSelectedCategory('machinery');
                            setSearchQuery(item.query);
                            setView('catalog');
                            setShowMachineryMega(false);
                            showToast(`Filtered high-ticket heavy tractors list`, 'info');
                          }}
                          className="hover:text-[#FF6F00] cursor-pointer transition-colors flex items-center justify-between group"
                        >
                          <span>{item.title}</span>
                          <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#FF6F00]" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: Spraying & Soil Link list */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-[#FF6F00] border-b border-[#2e4d2e]/40 pb-1.5">
                      ⚙️ Orchard Spraying & Tillage
                    </h4>
                    <div className="flex flex-col space-y-2 text-xs font-semibold text-zinc-300">
                      {[
                        { title: "AgriJet Orchard Airblower Sprayers", query: "Sprayer" },
                        { title: "Stainless Steel Axial-Fan Spray", query: "Sprayer" },
                        { title: "Dual-Shaft Linkage Harvesters", query: "Tractor" },
                        { title: "Multi-manganese cultivation knives", query: "Tiller" }
                      ].map((item, id) => (
                        <div
                          key={id}
                          onClick={() => {
                            setSelectedCategory('machinery');
                            setSearchQuery(item.query);
                            setView('catalog');
                            setShowMachineryMega(false);
                            showToast(`Navigated to active orchard spraying equipment`, 'info');
                          }}
                          className="hover:text-[#FF6F00] cursor-pointer transition-colors flex items-center justify-between group"
                        >
                          <span>{item.title}</span>
                          <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#FF6F00]" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 3: Featured 8K image of Tractor of the month */}
                  <div className="relative rounded-xl overflow-hidden border border-[#2e4d2e] bg-[#112411]/90 p-3.5 flex flex-col justify-between">
                    <div>
                      <span className="bg-[#FF6F00] text-black font-mono font-extrabold text-[8px] tracking-wider px-1.5 py-0.5 rounded uppercase uppercase-90">
                        OFFER OF THE MONTH
                      </span>
                      <h5 className="text-xs font-bold text-white mt-2 leading-snug">TerraTrac 50HP Elite</h5>
                      <p className="text-[10px] text-zinc-400 mt-1 line-clamp-2 leading-relaxed">Direct-injection diesel, complete 5-year powertrain warranty.</p>
                      <p className="text-xs font-bold text-emerald-400 mt-1.5 font-mono">₹3,45,000 Bulk Rate</p>
                    </div>
                    
                    <button 
                      onClick={() => {
                        selectProduct('p1');
                        setShowMachineryMega(false);
                        showToast("Opening 8K cinematic detailed farm specifications...", "success");
                      }}
                      className="mt-3.5 w-full rounded-lg bg-[#FF6F00] hover:bg-[#FF6F00]/90 text-black text-[10.5px] font-black py-1.5 uppercase tracking-wider text-center flex items-center justify-center space-x-1 transition-all shadow"
                    >
                      <span>View Specifications Offer</span>
                      <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
                    </button>
                  </div>

                </div>
              )}
            </div>

            {/* Other categories matching */}
            {[
              { id: 'seeds', n: 'Tools & Motors', icon: Wrench },
              { id: 'fertilizers', n: 'Agro-Chemicals', icon: Sprout },
              { id: 'pesticides', n: 'Organic Crop Defense', icon: ShieldCheck },
              { id: 'organic-produce', n: 'Smart Irrigation', icon: Droplets }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setSearchQuery('');
                  setView('catalog');
                  showToast(`Displays certified supplier stock of ${cat.n}`, 'info');
                }}
                className={`text-[11.5px] font-black uppercase tracking-wider px-4 py-3.5 h-full transition-all flex items-center space-x-1.5 hover:text-white hover:bg-[#1a381a] ${
                  selectedCategory === cat.id ? 'text-[#FF6F00] bg-[#1a381a]/50' : 'text-zinc-200'
                }`}
              >
                <cat.icon className="h-3.5 w-3.5 text-[#FF6F00]" />
                <span>{cat.n}</span>
              </button>
            ))}

          </div>

          {/* Right link: B2B Procurement info banner */}
          <div className="text-[11px] font-mono font-bold text-[#E6B34B] uppercase tracking-wider flex items-center space-x-1.5 max-xl:hidden">
            <span>🌾 GOVERNMENT RURAL SUBSIDIES VERIFIED</span>
          </div>

        </div>
      </div>

      {/* ========================================================= */}
      {/* 4. SLEEK SLIDING SIDE-DRAWER FOR CART SUPPLIES           */}
      {/* ========================================================= */}
      {showCartDrawer && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs select-none animate-fadeIn">
          
          {/* Backdrop dismiss touch surface */}
          <div className="absolute inset-0 z-10" onClick={() => setShowCartDrawer(false)} />

          {/* Side Drawer Content panel */}
          <div 
            ref={cartDrawerRef}
            className="relative z-20 w-full max-w-md h-full bg-[#0c1c0c] border-l border-[#2e4d2e] shadow-2xl flex flex-col justify-between overflow-hidden"
          >
            {/* Drawer Header with Free Bulk Delivery Progress Bar */}
            <div className="p-5 border-b border-[#2e4d2e] bg-[#112411] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF6F00] text-black">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider">Your Cargo Supplies</h3>
                    <p className="text-[10px] font-mono text-zinc-400 mt-0.5">({totalCartItems} items inside payload)</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowCartDrawer(false)}
                  className="rounded-full p-1.5 hover:bg-[#1a381a] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Multi-tier Free Delivery Progress Indicator */}
              {cart.length > 0 && (
                <div className="pt-2">
                  <div className="flex items-center justify-between text-[11px] font-bold text-zinc-200 mb-1.5">
                    {cartSubtotal >= 15000 ? (
                      <span className="text-emerald-400 font-extrabold flex items-center space-x-1">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                        <span>QUALIFIED FOR FREE BULK DELIVERY!</span>
                      </span>
                    ) : (
                      <span>Add <strong className="text-emerald-400">₹{(15000 - cartSubtotal).toLocaleString('en-IN')}</strong> more for Free Bulk Delivery</span>
                    )}
                    <span className="font-mono text-zinc-400">{Math.round((Math.min(15000, cartSubtotal) / 15000) * 100)}%</span>
                  </div>
                  <div className="h-2 w-full bg-black/60 rounded-full overflow-hidden border border-[#2e4d2e]">
                    <div 
                      className="bg-gradient-to-r from-amber-500 to-emerald-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${(Math.min(15000, cartSubtotal) / 15000) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Cart Supplies Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.map((item) => (
                <div 
                  key={item.product.id}
                  className="p-3.5 rounded-xl border border-[#2e4d2e]/60 bg-[#112411]/50 flex space-x-3.5 hover:border-emerald-600/30 transition-all"
                >
                  <img src={item.product.image} alt={item.product.name} className="h-16 w-16 rounded-lg object-cover border border-[#2e4d2e]/30 shrink-0" />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-semibold text-white line-clamp-1 leading-snug">{item.product.name}</h4>
                      <div className="flex items-center space-x-2 text-[9px] font-mono text-zinc-400 mt-0.5 uppercase">
                        <span className="text-[#FF6F00] font-bold">{item.product.category}</span>
                        <span>·</span>
                        <span>SKU: {item.product.sku}</span>
                      </div>
                    </div>
                    
                    {/* Quantity Selector + remove button */}
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="flex items-center border border-[#2e4d2e] rounded-lg bg-[#0c1c0c] overflow-hidden">
                        <button 
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="px-2.5 py-1 text-xs text-zinc-400 hover:bg-[#112411] hover:text-white font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2.5 text-xs font-mono font-bold text-white">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="px-2.5 py-1 text-xs text-zinc-400 hover:bg-[#112411] hover:text-white font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <button 
                        onClick={() => removeFromCart(item.product.id)}
                        className="delete-bin-btn text-[10px] font-bold text-red-400 hover:underline flex items-center space-x-1 cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5 stroke-[2.5]" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  {/* Pricing parameters block */}
                  <div className="text-right flex flex-col justify-between select-text shrink-0">
                    <span className="text-xs font-extrabold text-[#FF6F00] font-mono">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                    <span className="text-[9px] text-zinc-500 font-mono">₹{item.product.price.toLocaleString('en-IN')} ea</span>
                  </div>
                </div>
              ))}

              {cart.length === 0 && (
                <div className="py-20 text-center space-y-4">
                  <Sprout className="mx-auto h-12 w-12 text-[#2e4d2e] animate-bounce" />
                  <p className="text-xs font-bold text-zinc-400">Your shipping cargo is vacant.</p>
                  <p className="text-[10px] text-zinc-500 max-w-xs mx-auto">Browse our industry catalogs of high-BHP machinery and chelated water-soluble fertilizers!</p>
                  <button 
                    onClick={() => { setView('catalog'); setShowCartDrawer(false); }}
                    className="rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10.5px] uppercase tracking-wider px-5 py-2 cursor-pointer shadow"
                  >
                    Open Supply Shop
                  </button>
                </div>
              )}
            </div>

            {/* Financial Totals and Checkout triggers */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-[#2e4d2e] bg-[#112411] space-y-4">
                
                {/* Promo application block inside side-drawer */}
                <div className="flex space-x-2">
                  <input 
                    type="text" 
                    placeholder="ENTER CODE (AGRI40)"
                    defaultValue={promoCode}
                    onChange={(e) => handleApplyPromoCodeDrawer(e.target.value)}
                    className="flex-1 rounded-xl border border-[#2e4d2e] bg-[#0c1c0c] px-3.5 py-2 text-xs font-mono text-white placeholder:text-zinc-650 tracking-wider text-center"
                  />
                  <button 
                    onClick={() => showToast(`Campaign Promo evaluated. Promo Applied! Discount: ${appliedDiscountPercent}%`, 'success')}
                    className="rounded-xl bg-[#2e4d2e] hover:bg-[#3d663d] px-4 text-xs font-bold text-emerald-400 border border-[#447a44] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>

                {/* Estimated Heavy Freight shipping PIN-code calculator */}
                <div className="p-3 bg-black/60 rounded-xl border border-[#2e4d2e]/50 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-white">
                    <span className="flex items-center space-x-1">
                      <Truck className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Heavy Freight Cargo Calculator</span>
                    </span>
                    <span className="text-[9px] font-mono text-zinc-400">PIN FREIGHT</span>
                  </div>
                  <div className="flex space-x-2">
                    <input 
                      type="text"
                      maxLength={6}
                      placeholder="Enter 6-digit Pincode"
                      value={drawerPincode}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '');
                        setDrawerPincode(val);
                        if (val.length === 6) {
                          setIsDrawerFreightLoading(true);
                          setTimeout(() => {
                            setIsDrawerFreightLoading(false);
                            const sum = val.split('').reduce((acc, c) => acc + parseInt(c), 0);
                            const cargoEst = Math.round(500 + (sum * 28));
                            setDrawerFreight(cargoEst);
                            showToast(`Heavy Logistics verified for PIN ${val}! Standard freight: ₹${cargoEst}`, 'success');
                          }, 700);
                        } else {
                          setDrawerFreight(null);
                        }
                      }}
                      className="flex-1 h-9 rounded-lg border border-[#2e4d2e] bg-[#0c1c0c] px-3 tex-[11px] text-white outline-none focus:border-[#FF6F00] font-mono placeholder:text-zinc-600"
                    />
                    <button 
                      type="button"
                      disabled={drawerPincode.length !== 6 || isDrawerFreightLoading}
                      className="rounded-lg h-9 text-[10px] font-black uppercase text-black bg-[#FF6F00] hover:bg-amber-500 px-3 cursor-pointer transition-colors disabled:opacity-40"
                    >
                      {isDrawerFreightLoading ? 'Wait...' : 'Verify'}
                    </button>
                  </div>
                  {drawerFreight !== null && (
                    <div className="flex justify-between items-center text-[10px] font-mono text-emerald-400 bg-emerald-950/20 border border-emerald-900/30 p-1.5 rounded-lg">
                      <span>Logistics Coverage:</span>
                      <strong>
                        {cartSubtotal >= 15000 ? (
                          <span className="line-through text-zinc-500 mr-2 font-sans font-normal">₹{drawerFreight}</span>
                        ) : null}
                        <span>{cartSubtotal >= 15000 ? 'FREE Bulk Drop' : `₹${drawerFreight}`}</span>
                      </strong>
                    </div>
                  )}
                </div>

                <div className="space-y-2 border-b border-[#2e4d2e]/40 pb-3 font-mono text-[11px] text-zinc-300">
                  <div className="flex justify-between">
                    <span>Cargo Supply Subtotal</span>
                    <span className="text-white">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {promoDiscountVal > 0 && (
                    <div className="flex justify-between text-yellow-500 font-bold">
                      <span>Promo Savings ({appliedDiscountPercent}%)</span>
                      <span>- ₹{promoDiscountVal.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  {drawerFreight !== null && cartSubtotal < 15000 && (
                    <div className="flex justify-between text-zinc-400">
                      <span>Estimated Heavy Freight</span>
                      <span className="text-white">₹{drawerFreight.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Agricultural GST (5% avg)</span>
                    <span className="text-white">₹{genericGSTTaxVal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline font-mono">
                  <span className="text-xs font-black uppercase text-white tracking-widest font-sans">Payable Total</span>
                  <span className="text-base font-black text-[#FF6F00]">
                    ₹{Math.round(estimatedOverallTotal + (drawerFreight && cartSubtotal < 15000 ? drawerFreight : 0)).toLocaleString('en-IN')}
                  </span>
                </div>

                <button 
                  onClick={() => {
                    setView('cart-checkout');
                    setShowCartDrawer(false);
                    showToast("Heading to secured cargo checkout portal", "success");
                  }}
                  className="w-full rounded-full bg-emerald-600 hover:bg-emerald-500 hover:scale-101 text-white font-black uppercase text-xs py-3.5 tracking-wider text-center flex items-center justify-center space-x-2 transition-all shadow-xl cursor-pointer"
                >
                  <Lock className="h-4 w-4 text-emerald-300 fill-current shrink-0" />
                  <span>Proceed to Secure Checkout</span>
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 5. INTERACTIVE B2B BULK QUOTE REGISTERS MODAL            */}
      {/* ========================================================= */}
      {showQuoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 select-none animate-fadeIn">
          
          <div className="absolute inset-0 z-10" onClick={() => setShowQuoteModal(false)} />

          <div className="relative z-20 w-full max-w-lg rounded-3xl border border-[#2e4d2e] bg-[#0c1c0c] p-6 shadow-2xl overflow-hidden text-white">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2e4d2e] pb-4 mb-4">
              <div className="flex items-center space-x-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF6F00] text-black">
                  <ClipboardCheck className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold">B2B Heavy Procurement Quotes</h3>
                  <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mt-0.5">Government Subsidy & Volume Discount Checked</p>
                </div>
              </div>
              <button 
                onClick={() => setShowQuoteModal(false)}
                className="rounded-full p-1.5 hover:bg-[#1a381a] text-zinc-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Quote Form */}
            {!quoteSubmitted ? (
              <form onSubmit={handleSubmittingQuote} className="space-y-4">
                <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Full Representative Name*</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Sardar Harbans Singh Godara"
                      value={quoteForm.fullName}
                      onChange={(e) => setQuoteForm({...quoteForm, fullName: e.target.value})}
                      className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-[#112411] px-3 text-xs font-medium text-white shadow-inner outline-none focus:border-[#FF6F00]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Active Phone Helpline*</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. +91 94198 66611"
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({...quoteForm, phone: e.target.value})}
                      className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-[#112411] px-3 text-xs font-medium text-white shadow-inner outline-none focus:border-[#FF6F00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Farm / Corporate Body Co.*</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Punjab Rural Cooperative Union"
                      value={quoteForm.farmAssociation}
                      onChange={(e) => setQuoteForm({...quoteForm, farmAssociation: e.target.value})}
                      className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-[#112411] px-3 text-xs font-medium text-white shadow-inner outline-none focus:border-[#FF6F00]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Supplies Category Interest</label>
                    <select 
                      value={quoteForm.supplyType}
                      onChange={(e) => setQuoteForm({...quoteForm, supplyType: e.target.value})}
                      className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-[#112411] px-3 text-xs font-bold text-neutral-300 shadow-inner outline-none focus:border-[#FF6F00]"
                    >
                      <option value="machinery">Heavy Machinery & Tractors</option>
                      <option value="seeds">Motors & Tillage Supplies</option>
                      <option value="fertilizers">NPK Fertilizers Chemicals</option>
                      <option value="pesticides">Certified Organic Bio- sprays</option>
                      <option value="organic-produce">WiFi zone Solenoids</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Estimated Bulk Quantity Required</label>
                  <input 
                    type="number" 
                    min="1"
                    value={quoteForm.estQuantity}
                    onChange={(e) => setQuoteForm({...quoteForm, estQuantity: e.target.value})}
                    className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-[#112411] px-3 text-xs font-mono text-[#FF6F00] font-bold shadow-inner outline-none focus:border-[#FF6F00]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Procurement Timeline & Specifications</label>
                  <textarea 
                    rows={3}
                    placeholder="Provide details about terrain acreage, specific NPK formulas requirements, or GST invoicing specifications..."
                    value={quoteForm.notes}
                    onChange={(e) => setQuoteForm({...quoteForm, notes: e.target.value})}
                    className="w-full rounded-2xl border border-[#2e4d2e] bg-[#112411] p-3.5 text-xs font-medium text-white shadow-inner outline-none focus:border-[#FF6F00] placeholder:text-zinc-600"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={quoteLoading}
                  className="w-full rounded-xl bg-gradient-to-r from-[#FF6F00] to-[#E6B34B] hover:scale-101 text-black font-black uppercase text-xs py-3.5 tracking-wider text-center flex items-center justify-center space-x-1.5 transition-all shadow"
                >
                  {quoteLoading ? 'Establishing Procurement Handshake...' : '✓ Submit Bulk Procurement Bid'}
                </button>
              </form>
            ) : (
              <div className="py-8 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-950 border border-emerald-500 text-[#FF6F00]">
                  <Check className="h-7 w-7 stroke-[3.0]" />
                </div>
                <h4 className="font-serif text-lg font-bold text-white">B2B Quote Successfully Handshaked!</h4>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-sm mx-auto">
                  Your procurement inquiry of <strong className="text-white font-mono">{quoteForm.estQuantity} units</strong> has been registered with the local hub manager. A procurement engineer will call you in <strong>20 minutes</strong> at <span className="text-[#FF6F00] font-mono">{quoteForm.phone}</span>.
                </p>
                <div className="pt-4">
                  <button 
                    onClick={() => setShowQuoteModal(false)}
                    className="rounded-full bg-[#112411] border border-[#2e4d2e] hover:bg-[#162d16] text-zinc-200 font-bold px-6 py-2 text-xs uppercase cursor-pointer transition-all"
                  >
                    Got It, Thank You
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 6. MOBILE RESPONSIVE HAMBURGER SIDE-ACCORDION NAV         */}
      {/* ========================================================= */}
      {showMobileNav && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-black/60 backdrop-blur-xs select-none animate-fadeIn">
          
          <div className="absolute inset-0 z-10" onClick={() => setShowMobileNav(false)} />

          <div className="relative z-20 w-80 bg-[#0c1c0c] h-full p-6 shadow-2xl overflow-y-auto flex flex-col justify-between border-r border-[#2e4d2e]">
            
            <div>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#2e4d2e] pb-4 mb-6">
                <div className="flex items-center space-x-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF6F00] text-black">
                    <Menu className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-white uppercase tracking-wider">AgriCore Supplies</h3>
                    <p className="text-[8.5px] font-mono text-zinc-400">Rural Logistics Network</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowMobileNav(false)} 
                  className="rounded-full p-1.5 hover:bg-[#1a381a] text-zinc-400 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile Mobile Categories Accordion */}
              <div className="space-y-4">
                <h4 className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest font-sans mb-1 pr-1 border-b border-[#2e4d2e]/40 pb-1 flex justify-between items-center">
                  <span>Supply Motherboards</span>
                  <Tag className="h-3 w-3 text-[#FF6F00]" />
                </h4>
                
                {/* Heavy Machinery Expandable Accordion */}
                <div className="border border-[#2e4d2e]/60 rounded-xl bg-[#112411]/45 overflow-hidden">
                  <button
                    onClick={() => setExpandedMobileAcc(expandedMobileAcc === 'machinery' ? null : 'machinery')}
                    className="w-full flex items-center justify-between px-3.5 py-3 text-xs font-extrabold text-white tracking-wide uppercase select-none hover:bg-[#1a381a]"
                  >
                    <span>🚜 Heavy Machinery</span>
                    <ChevronDown className={`h-4 w-4 text-[#FF6F00] transform transition-transform ${expandedMobileAcc === 'machinery' ? 'rotate-180' : ''}`} />
                  </button>

                  {expandedMobileAcc === 'machinery' && (
                    <div className="px-3.5 pb-3 pt-1 border-t border-[#2e4d2e]/30 space-y-2 text-xs font-semibold text-zinc-300">
                      {[
                        { title: "2WD Utility Tractors", query: "Tractor" },
                        { title: "4WD Fleet Tractors", query: "Tractor" },
                        { title: "Orchard Airblower Sprayers", query: "Sprayer" },
                        { title: "Walk-Behind Rotary Tillers", query: "Tiller" }
                      ].map((sub, id) => (
                        <div
                          key={id}
                          onClick={() => {
                            setSelectedCategory('machinery');
                            setSearchQuery(sub.query);
                            setView('catalog');
                            setShowMobileNav(false);
                            showToast(`Selected heavy ${sub.title} list`, 'info');
                          }}
                          className="py-1.5 hover:text-[#FF6F00] cursor-pointer transition-colors block border-b border-[#2e4d2e]/10 last:border-0"
                        >
                          {sub.title}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Other mother categories */}
                {[
                  { id: 'seeds', n: '🔧 Tools & Motors' },
                  { id: 'fertilizers', n: '🧪 Fertilizers (NPK)' },
                  { id: 'pesticides', n: '🛡️ Bio-Pest Defense' },
                  { id: 'organic-produce', n: '💧 Smart Irrigation' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => triggerMobileCategoryChoose(item.id)}
                    className="w-full text-left rounded-xl border border-[#2e4d2e]/60 bg-[#112411]/45 px-3.5 py-3 text-xs font-extrabold text-zinc-300 hover:text-white hover:bg-[#1a381a] flex justify-between items-center transition-all uppercase"
                  >
                    <span>{item.n}</span>
                    <ArrowRight className="h-3 w-3 text-[#FF6F00]" />
                  </button>
                ))}

              </div>
              
              {/* Extra helpline link inside hamburger */}
              <div className="mt-8 pt-5 border-t border-[#2e4d2e]/60">
                <a 
                  href="tel:18004198666" 
                  className="flex items-center space-x-2 text-xs font-semibold text-white bg-[#FF6F00]/10 border border-dashed border-[#FF6F00]/65 p-3 rounded-2xl"
                >
                  <Phone className="h-4.5 w-4.5 text-[#FF6F00]" />
                  <div>
                    <span className="block text-[10px] text-zinc-400 font-mono font-bold">24/7 CALL HELPLINE</span>
                    <span className="text-white font-mono text-sm font-black whitespace-nowrap">1800-419-8666</span>
                  </div>
                </a>
              </div>

            </div>

            {/* Profile/Auth inside Hamburger Footer */}
            <div className="pt-6 border-t border-[#2e4d2e] flex items-center justify-between">
              {userSession.isLoggedIn ? (
                <div className="flex items-center justify-between w-full">
                  <div>
                    <span className="text-xs font-bold text-white block truncate">{userSession.fullName}</span>
                    <span className="text-[9px] font-mono text-zinc-400 block truncate">{userSession.email}</span>
                  </div>
                  <button 
                    onClick={() => {
                      logoutUser();
                      setShowMobileNav(false);
                    }}
                    className="rounded-xl bg-red-950/40 hover:bg-red-900/60 p-2 text-red-400 border border-red-900/40 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => {
                    setView('auth');
                    setShowMobileNav(false);
                  }}
                  className="w-full text-center py-2.5 rounded-xl bg-[#FF6F00] text-black font-extrabold text-xs uppercase cursor-pointer transition-all hover:scale-101 shadow"
                >
                  Log In supply account
                </button>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
