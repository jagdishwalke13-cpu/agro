/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { 
  Star, 
  Eye, 
  Filter, 
  ArrowUpDown, 
  ChevronDown, 
  Check, 
  Sliders, 
  X, 
  PlusCircle, 
  Sprout, 
  Leaf, 
  Heart, 
  ArrowRight, 
  ShieldCheck, 
  Droplets, 
  Wrench, 
  Sparkles, 
  Building 
} from 'lucide-react';

interface CatalogScreenProps {
  onQuickView: (productId: string) => void;
}

// -------------------------------------------------------------
// HELPER COMPONENT: PREMIUM HOVER PRODUCT CARD WITH VIDEO 
// -------------------------------------------------------------
interface ProductCardProps {
  product: Product;
  onQuickView: (id: string) => void;
  addToCart: (p: Product, q?: number) => void;
  toggleWishlist: (id: string) => void;
  isWishlisted: boolean;
  selectProduct: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  addToCart,
  toggleWishlist,
  isWishlisted,
  selectProduct
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Muted auto-cycle playing handler on desk hover
  useEffect(() => {
    if (videoRef.current) {
      if (isHovered) {
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Safe ignore of browser interrupt triggers
          });
        }
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isHovered]);

  // Symmetrical calculated random depot hub location descriptors based on ID
  const deliveryDepot = useMemo(() => {
    const hubNames = [
      "Ludhiana Heavy Machinery Yard, Punjab",
      "Pune Agri-Tech Regional Hub, Maharashtra",
      "Surat Chemical Dispatch reserve, Gujarat",
      "Kolkata Inland Logistics Zone, WB",
      "Guntur Agro-Chemical Depot, Andhra Pradesh"
    ];
    // Simple hashed index based on product id
    const code = product.id.charCodeAt(product.id.length - 1) || 0;
    return hubNames[code % hubNames.length];
  }, [product.id]);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative rounded-3xl border border-[#2e4d2e]/30 bg-[#112411]/50 hover:bg-[#1a381a]/40 shadow-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:scale-101 hover:shadow-[0_0_25px_rgba(255,111,0,0.15)] focus:ring-1 focus:ring-[#FF6F00]/40"
    >
      
      {/* 1. Technical specification / video container preview */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black select-none border-b border-[#2e4d2e]/25">
        
        {/* Dynamic High-Contrast B2B Badges */}
        <div className="absolute top-3.5 left-3.5 z-20 flex flex-col space-y-1.5 items-start">
          {product.isOrganic && (
            <span className="bg-emerald-950/90 text-emerald-400 text-[8.5px] font-bold tracking-widest px-2.5 py-1 rounded-md border border-emerald-500/35 uppercase flex items-center space-x-1 shadow-md">
              <Leaf className="h-2.5 w-2.5" />
              <span>Certified Organic</span>
            </span>
          )}
          {product.horsepower ? (
            <span className="bg-[#FF6F00] text-black text-[8.5px] font-black tracking-wider px-2.5 py-1 rounded-md uppercase shadow-md">
              🚜 {product.horsepower} Fleet Grade
            </span>
          ) : product.npkRatio ? (
            <span className="bg-[#E6B34B] text-black text-[8.5px] font-black tracking-wider px-2.5 py-1 rounded-md uppercase shadow-md">
              🧪 NPK {product.npkRatio} BLEND
            </span>
          ) : (
            <span className="bg-[#112411]/90 text-zinc-300 text-[8.5px] font-bold tracking-wider px-2.5 py-1 rounded-md border border-zinc-700 uppercase shadow-md">
              🛡️ Supply Standard
            </span>
          )}
          {product.mrp && product.price < product.mrp && (
            <span className="bg-red-950/90 text-red-400 text-[8.5px] font-bold tracking-wider px-2.5 py-1 rounded-md border border-red-500/20 shadow-md font-mono">
              Save {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% Gov Refund
            </span>
          )}
        </div>

        {/* Priority Heart wishlists toggle clickable */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3.5 right-3.5 z-20 rounded-full p-2 border transition-all duration-300 ${
            isWishlisted 
              ? 'bg-[#E6B34B] border-[#E6B34B] text-black scale-110 shadow-md' 
              : 'bg-black/60 border-white/10 text-white hover:bg-black/95 hover:border-[#FF6F00]'
          }`}
          title="Toggle priority wishlist"
        >
          <Heart className="h-4.5 w-4.5 stroke-[2.5]" />
        </button>

        {/* Standard high resolution cover image placeholder */}
        <img
          src={product.image}
          alt={product.name}
          className={`h-full w-full object-cover transition-all duration-700 ${
            isHovered && product.videoSrc ? 'scale-105 filter blur-xs opacity-0' : 'scale-100 opacity-100'
          }`}
        />

        {/* Seamless 9:16 mini looping vertical video helper on hover */}
        {product.videoSrc && (
          <video
            ref={videoRef}
            src={product.videoSrc}
            loop
            muted
            playsInline
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 scale-102 ${
              isHovered ? 'opacity-100' : 'opacity-0 select-none pointer-events-none'
            }`}
          />
        )}

        {/* Quick View absolute trigger overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2.5 z-10">
          <button
            onClick={() => onQuickView(product.id)}
            className="rounded-full bg-white text-black p-3 hover:bg-[#FF6F00] hover:text-black hover:scale-105 active:scale-95 transition-all shadow-xl font-bold flex items-center space-x-1.5 text-xs uppercase tracking-wider"
          >
            <Eye className="h-4 w-4" />
            <span>Spec Sheet</span>
          </button>
        </div>

        {/* Tiny video prompt flag overlay */}
        {product.videoSrc && (
          <div className="absolute bottom-2.5 right-2.5 bg-black/65 px-2 py-0.5 rounded text-[8px] font-mono text-zinc-300 z-20 uppercase tracking-widest flex items-center space-x-1">
            <span className="w-1.5 h-1.5 bg-[#FF6F00] rounded-full animate-pulse inline-block"></span>
            <span>Hover for 8k clip</span>
          </div>
        )}
      </div>

      {/* 2. Product Specifications Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Sourcing Hub Regional Dispatchers tag */}
          <div className="flex items-center text-[9.5px] font-mono font-bold text-emerald-400 uppercase tracking-wider mb-2">
            <Building className="h-3 w-3 mr-1.5 text-zinc-500 shrink-0" />
            <span className="truncate">{deliveryDepot}</span>
          </div>

          <h3 
            onClick={() => selectProduct(product.id)}
            className="text-sm font-bold text-white line-clamp-2 hover:text-[#FF6F00] cursor-pointer hover:underline h-10 leading-snug"
          >
            {product.name}
          </h3>

          <p className="text-zinc-400 text-[11px] line-clamp-2 mt-2 leading-relaxed h-8">
            {product.description}
          </p>

          {/* Symmetrical mini specs pill highlights */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {product.rpm && (
              <span className="bg-[#112411] text-zinc-300 text-[9px] font-mono font-bold px-2 py-0.5 rounded border border-[#2e4d2e]/45">
                RPM: {product.rpm.split(' ')[0]}
              </span>
            )}
            {product.warranty && (
              <span className="bg-[#112411] text-zinc-300 text-[9px] font-mono font-bold px-2 py-0.5 rounded border border-[#2e4d2e]/45">
                {product.warranty.split(' ')[0]} Warranty
              </span>
            )}
            {product.engineType && (
              <span className="bg-[#112411] text-zinc-300 text-[9px] font-mono font-bold px-2 py-0.5 rounded border border-[#2e4d2e]/45 max-w-28 truncate">
                {product.engineType.split(' ')[0]} Type
              </span>
            )}
            <span className="bg-[#112411] text-zinc-300 text-[9px] font-mono font-bold px-2 py-0.5 rounded border border-[#2e4d2e]/45">
              Ref: {product.sku}
            </span>
          </div>
        </div>

        <div className="mt-5 pt-3.5 border-t border-[#2e4d2e]/25">
          {/* Customer Reviews Rating parameters row */}
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center space-x-1 bg-yellow-950/40 px-2 py-0.5 rounded border border-yellow-800/20 text-yellow-400 font-bold text-xs">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-[10px] text-zinc-400 font-normal">({product.reviewCount} users)</span>
            </div>
            
            <div className="text-[11px] font-semibold text-emerald-400 flex items-center space-x-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Pune Yard Instock</span>
            </div>
          </div>

          {/* Pricing parameters row */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <div className="flex items-baseline space-x-1.5">
                <span className="text-base font-black text-white font-mono">₹{product.price.toLocaleString('en-IN')}</span>
                {product.mrp && product.mrp > product.price && (
                  <span className="text-[10.5px] font-mono text-zinc-500 line-through">₹{product.mrp.toLocaleString('en-IN')}</span>
                )}
              </div>
              <span className="text-[8.5px] font-mono uppercase text-[#FF6F00] font-black tracking-wider mt-0.5">Rural GST Exempted</span>
            </div>

            <button
              onClick={() => addToCart(product, 1)}
              className="rounded-xl bg-[#FF6F00] hover:bg-[#FF6F00]/95 hover:scale-102 text-black text-xs font-black px-4 py-2 flex items-center space-x-1.5 transition-all shadow-md cursor-pointer shrink-0"
            >
              <span>Buy Cargo</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

// -------------------------------------------------------------
// PRIMARY COMPONENT: CATALOGSCREEN
// -------------------------------------------------------------
export const CatalogScreen: React.FC<CatalogScreenProps> = ({ onQuickView }) => {
  const { 
    products, 
    addToCart, 
    toggleWishlist, 
    wishlist, 
    selectProduct,
    userSession,
    addCustomProductByFarmer,
    showToast,
    selectedCategory,
    setSelectedCategory
  } = useApp();

  // Internal visual filtering variables
  const [maxPrice, setMaxPrice] = useState<number>(500000);
  const [minRating, setMinRating] = useState<number>(0);
  const [organicOnly, setOrganicOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('best-rated');

  // Sidebar expand/collapse toggles
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState(false);
  const [showCatAccordion, setShowCatAccordion] = useState(true);
  const [showPriceAccordion, setShowPriceAccordion] = useState(true);
  const [showQualityAccordion, setShowQualityAccordion] = useState(true);

  // Farmer surplus catalog listings states
  const [showFarmerForm, setShowFarmerForm] = useState(false);
  const [farmerForm, setFarmerForm] = useState({
    name: '',
    category: 'machinery' as 'seeds' | 'fertilizers' | 'machinery' | 'pesticides' | 'organic-produce',
    price: '',
    mrp: '',
    sku: '',
    horsepower: '',
    npkRatio: '',
    description: ''
  });

  // Simple Pagination state parameters
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Global Categories definition
  const categoriesList = [
    { id: 'all', name: 'All Category Supplies' },
    { id: 'machinery', name: '🚜 Heavy Machinery' },
    { id: 'seeds', name: 'Wrench Power Tools' },
    { id: 'fertilizers', name: '🧪 NPK Fertilizers' },
    { id: 'pesticides', name: '🛡️ Organic Pesticides' },
    { id: 'organic-produce', name: '💧 Smart Irrigation' }
  ];

  // Sync category transitions back to page 1
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, maxPrice, minRating, organicOnly, sortBy]);

  // Symmetrical processed filtering math computes
  const filteredList = useMemo(() => {
    let result = [...products];

    // Category matcher
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Max Price slider matcher
    result = result.filter(p => p.price <= maxPrice);

    // Minimum rating stars matcher
    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }

    // Organic shield criteria matcher
    if (organicOnly) {
      result = result.filter(p => p.isOrganic);
    }

    // Dynamic Sorter selectors
    if (sortBy === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'best-rated') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'popular-demand') {
      result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return result;
  }, [products, selectedCategory, maxPrice, minRating, organicOnly, sortBy]);

  // Pagination parameters math computes
  const totalItemsCount = filteredList.length;
  const totalPages = Math.ceil(totalItemsCount / itemsPerPage);
  const paginatedList = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredList.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredList, currentPage]);

  // Is any filter currently customized/active logic helper
  const isAnyFilterActive = useMemo(() => {
    return (
      selectedCategory !== 'all' ||
      maxPrice < 500000 ||
      minRating > 0 ||
      organicOnly === true
    );
  }, [selectedCategory, maxPrice, minRating, organicOnly]);

  const removeIndividualFilterTag = (type: string) => {
    if (type === 'category') setSelectedCategory('all');
    if (type === 'price') setMaxPrice(500000);
    if (type === 'rating') setMinRating(0);
    if (type === 'organic') setOrganicOnly(false);
    showToast(`Cleared specific active filter capsule`, 'info');
  };

  const handleFarmerFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!farmerForm.name || !farmerForm.price || !farmerForm.description) {
      showToast("Please fill in listing name, direct price, and crop descriptions", "error");
      return;
    }

    const priceNum = Math.round(parseFloat(farmerForm.price));
    if (isNaN(priceNum) || priceNum <= 0) {
      showToast("Please input a correct positive numeric price", "error");
      return;
    }

    addCustomProductByFarmer({
      name: farmerForm.name,
      category: farmerForm.category,
      price: priceNum,
      mrp: farmerForm.mrp ? Math.round(parseFloat(farmerForm.mrp)) : priceNum + 1500,
      image: "/images/tiller_main.png",
      gallery: ["/images/tiller_main.png"],
      sku: farmerForm.sku || `FM-${Math.floor(100 + Math.random() * 900)}`,
      description: farmerForm.description,
      dosageInstructions: `Organic surplus listings. Certified non-engineered rural products by farmer: ${userSession.fullName}`,
      shippingInfo: "Handled via regional farmer transport networks. Standard tracking applies.",
      farmerName: userSession.fullName || "Independent Regional Farmer",
      isOrganic: true,
      horsepower: farmerForm.horsepower || undefined,
      npkRatio: farmerForm.npkRatio || undefined
    });

    // Reset farmer form values
    setFarmerForm({
      name: '',
      category: 'machinery',
      price: '',
      mrp: '',
      sku: '',
      horsepower: '',
      npkRatio: '',
      description: ''
    });
    setShowFarmerForm(false);
  };

  return (
    <section className="min-h-screen bg-[#0B1A0B] text-[#E0E7E0] select-none font-sans py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Header row and Page Info */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-[#2e4d2e]/30 pb-6 mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs text-zinc-400 font-mono tracking-widest uppercase">
              <span className="hover:text-white cursor-pointer" onClick={() => setSelectedCategory('all')}>Home</span>
              <span>/</span>
              <span className="text-[#FF6F00] font-bold">certified active supply catalog</span>
            </div>
            <h1 className="font-serif text-3xl font-black text-white mt-1 leading-none uppercase">
              AgriCore <span className="text-[#FF6F00]">Supply Vault</span>
            </h1>
            <p className="text-xs text-zinc-400 mt-2 font-medium">
              Browse government subsidy pre-cleared industrial tractors, airblowers, chelated mineral formulas and automatic watering lines.
            </p>
          </div>

          {/* Core farmer custom listing button matches active role */}
          {userSession.role === 'farmer' ? (
            <button
              onClick={() => setShowFarmerForm(true)}
              className="rounded-2xl font-mono uppercase font-black text-[11px] tracking-wider px-5 py-3 bg-[#FF6F00] text-black hover:bg-white hover:scale-102 transition-all flex items-center space-x-1.5 shadow"
            >
              <PlusCircle className="h-4.5 w-4.5" />
              <span>List Surplus Crop / Tool</span>
            </button>
          ) : (
            <div className="inline-flex items-center text-[10.5px] font-mono border border-dashed border-[#E6B34B]/60 bg-[#E6B34B]/5 text-[#E6B34B] px-4 py-2.5 rounded-2xl max-md:self-start">
              <span>💡 LOGIN AS FARMER TO LIST SURPLUS TOPSOIL / COP TIMERS</span>
            </div>
          )}
        </div>

        {/* ------------------------------------------------------------- */}
        {/* ACTIVE FILTER TAGS ROW BAR                                    */}
        {/* ------------------------------------------------------------- */}
        {isAnyFilterActive && (
          <div className="p-4 bg-[#112411]/70 border border-[#2e4d2e] rounded-2xl mb-8 flex flex-wrap items-center justify-between gap-3 select-none">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono font-black text-zinc-400 uppercase tracking-widest mr-1">Active:</span>
              
              {/* Category Filter Tag */}
              {selectedCategory !== 'all' && (
                <div className="inline-flex items-center space-x-1.5 rounded-lg bg-[#FF6F00]/10 border border-[#FF6F00]/50 text-[#FF6F00] px-2.5 py-1 text-[10.5px] font-extrabold uppercase font-mono">
                  <span>Category: {selectedCategory}</span>
                  <button onClick={() => removeIndividualFilterTag('category')} className="hover:text-white transition-colors">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {/* Price filter Tag */}
              {maxPrice < 500000 && (
                <div className="inline-flex items-center space-x-1.5 rounded-lg bg-[#E6B34B]/10 border border-[#E6B34B]/50 text-[#E6B34B] px-2.5 py-1 text-[10.5px] font-extrabold uppercase font-mono">
                  <span>Max Budget: ₹{maxPrice.toLocaleString('en-IN')}</span>
                  <button onClick={() => removeIndividualFilterTag('price')} className="hover:text-white transition-colors">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {/* Rating filter tag */}
              {minRating > 0 && (
                <div className="inline-flex items-center space-x-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/50 text-yellow-400 px-2.5 py-1 text-[10.5px] font-extrabold uppercase font-mono">
                  <span>Rating: {minRating}★+</span>
                  <button onClick={() => removeIndividualFilterTag('rating')} className="hover:text-white transition-colors">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {/* Organic shield designation tag */}
              {organicOnly && (
                <div className="inline-flex items-center space-x-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/50 text-emerald-400 px-2.5 py-1 text-[10.5px] font-extrabold uppercase font-mono">
                  <span>Organic Certified</span>
                  <button onClick={() => removeIndividualFilterTag('organic')} className="hover:text-white transition-colors">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                setSelectedCategory('all');
                setMaxPrice(500000);
                setMinRating(0);
                setOrganicOnly(false);
                showToast("All active search filter thresholds reset to default baseline", "info");
              }}
              className="text-[10px] uppercase font-black tracking-wider text-red-400 hover:text-red-300 transition-colors bg-transparent cursor-pointer hover:underline"
            >
              Reset All Filters &raquo;
            </button>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* PRIMARY LAYOUT GRID (LEFT: SIDEBAR, RIGHT: SUPPLY PRODUCTS)  */}
        {/* ------------------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* ========================================================= */}
          {/* ADVANCED INDUSTRIAL SIDEBAR (Desktop Column 1)           */}
          {/* ========================================================= */}
          <div className="lg:col-span-1 space-y-5 max-lg:hidden">
            
            <div className="p-5 rounded-3xl border border-[#2e4d2e]/40 bg-[#112411]/45 space-y-6 shadow-md">
              
              <div className="flex items-center justify-between border-b border-[#2e4d2e]/30 pb-3">
                <span className="font-serif font-black text-sm uppercase tracking-wide text-white flex items-center space-x-2">
                  <Sliders className="h-4 w-4 text-[#FF6F00]" />
                  <span>Interactive Filters</span>
                </span>
                <button 
                  onClick={() => {
                    setMaxPrice(500000);
                    setMinRating(0);
                    setOrganicOnly(false);
                  }}
                  className="text-[10px] font-mono hover:underline text-zinc-400 hover:text-[#FF6F00]"
                >
                  Clear All
                </button>
              </div>

              {/* 1. Collapsible Mother Categories accordion */}
              <div className="space-y-2">
                <button
                  onClick={() => setShowCatAccordion(!showCatAccordion)}
                  className="w-full flex items-center justify-between text-left text-[11px] font-black uppercase tracking-wider text-zinc-300"
                >
                  <span>Category Supplies</span>
                  <ChevronDown className={`h-3 w-3 text-[#FF6F00] transition-transform ${showCatAccordion ? 'rotate-180' : ''}`} />
                </button>

                {showCatAccordion && (
                  <div className="pt-2 space-y-1">
                    {categoriesList.map(cat => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`w-full text-left rounded-xl px-3 py-2 text-xs font-bold font-sans transition-all flex items-center justify-between ${
                          selectedCategory === cat.id 
                            ? 'bg-[#FF6F00] text-black shadow-md' 
                            : 'text-zinc-300 hover:bg-[#162716] hover:text-[#FF6F00]'
                        }`}
                      >
                        <span className="truncate">{cat.name}</span>
                        {selectedCategory === cat.id && <Check className="h-3.5 w-3.5 text-black stroke-[3]" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. Price Threshold Selector */}
              <div className="border-t border-[#2e4d2e]/20 pt-4 space-y-3">
                <button
                  onClick={() => setShowPriceAccordion(!showPriceAccordion)}
                  className="w-full flex items-center justify-between text-left text-[11px] font-black uppercase tracking-wider text-zinc-300"
                >
                  <span>Max Budget Range</span>
                  <ChevronDown className={`h-3 w-3 text-[#FF6F00] transition-transform ${showPriceAccordion ? 'rotate-180' : ''}`} />
                </button>

                {showPriceAccordion && (
                  <div className="pt-2 space-y-2 select-none">
                    <input
                      type="range"
                      min="1000"
                      max="500000"
                      step="2500"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-[#0C1C0C] rounded-lg appearance-none cursor-pointer accent-[#FF6F00]"
                    />
                    <div className="flex items-center justify-between text-[11px] font-mono font-bold text-zinc-400 mt-1">
                      <span>₹1,000</span>
                      <span className="text-[#FF6F00] font-black">₹{maxPrice.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Star quality selection */}
              <div className="border-t border-[#2e4d2e]/20 pt-4 space-y-3">
                <button
                  onClick={() => setShowQualityAccordion(!showQualityAccordion)}
                  className="w-full flex items-center justify-between text-left text-[11px] font-black uppercase tracking-wider text-zinc-300"
                >
                  <span>Ratings & Approval</span>
                  <ChevronDown className={`h-3 w-3 text-[#FF6F00] transition-transform ${showQualityAccordion ? 'rotate-180' : ''}`} />
                </button>

                {showQualityAccordion && (
                  <div className="pt-2 space-y-2">
                    {[0, 4.8, 4.6, 4.0].map((rate) => (
                      <label 
                        key={rate} 
                        className="flex items-center space-x-2.5 text-xs text-zinc-300 font-bold cursor-pointer hover:text-[#FF6F00] select-none"
                      >
                        <input
                          type="radio"
                          name="desktop-sidebar-ratings"
                          checked={minRating === rate}
                          onChange={() => setMinRating(rate)}
                          className="rounded border-[#2e4d2e] bg-[#0c1c0c] text-[#FF6F00] focus:ring-0 focus:ring-offset-0 accent-[#FF6F00]"
                        />
                        <span className="flex items-center space-x-1">
                          {rate === 0 ? 'All certified qualities' : `${rate}★ Approved & above`}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* 4. Organic Designation Selector */}
              <div className="border-t border-[#2e4d2e]/20 pt-4">
                <label className="flex items-center space-x-3 text-xs text-emerald-400 font-extrabold cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={organicOnly}
                    onChange={(e) => setOrganicOnly(e.target.checked)}
                    className="rounded h-4 w-4 border-[#2e4d2e] bg-[#0c1c0c] text-emerald-500 rounded-md focus:ring-0 focus:ring-offset-0 accent-emerald-500 shrink-0"
                  />
                  <div className="flex flex-col">
                    <span>🌱 Certified Organic Only</span>
                    <span className="text-[9px] text-zinc-500 font-mono mt-0.5 uppercase">Excludes chemical pesticides</span>
                  </div>
                </label>
              </div>

            </div>

            {/* B2B Logistics dispatch info card sidebar spacer */}
            <div className="p-4 rounded-3xl border border-dashed border-[#E6B34B]/50 bg-[#E6B34B]/5 text-xs text-[#E6B34B] space-y-2 font-mono">
              <span className="font-bold uppercase tracking-wider block">🚂 GOVT TRUCKING SUBSIDY NOTICE</span>
              <p className="text-[10px] leading-relaxed text-zinc-400">
                Direct heavy machinery procurement automatically calculates regional freight deductions based on village pin-code matching. Keep and consult original GST invoicing documents.
              </p>
            </div>

          </div>

          {/* ========================================================= */}
          {/* MAIN PRODUCT GRID COLUMN PANEL                           */}
          {/* ========================================================= */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Grid Header and Sorter Controls */}
            <div className="p-4 rounded-2xl border border-[#2e4d2e]/30 bg-[#112411]/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-mono select-none">
              
              <div className="flex items-baseline space-x-1.5 font-bold">
                <span className="text-white text-xs uppercase font-sans font-black">Certified matches:</span>
                <span className="text-[#FF6F00] font-black">{totalItemsCount} certified active types</span>
                {selectedCategory !== 'all' && (
                  <span className="text-[10px] text-zinc-500 uppercase">in {selectedCategory}</span>
                )}
              </div>

              {/* Right Sorter Menu select option */}
              <div className="flex items-center space-x-3 sm:self-end">
                <span className="text-[10px] text-zinc-400 font-extrabold uppercase shrink-0 flex items-center space-x-1">
                  <ArrowUpDown className="h-3.5 w-3.5 text-[#FF6F00]" />
                  <span>Sort By:</span>
                </span>
                
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#0c1c0c] border border-[#2e4d2e] rounded-xl px-3.5 py-1.5 text-xs text-white font-black uppercase inline-block font-sans outline-none focus:border-[#FF6F00]"
                >
                  <option value="best-rated">Top Rating Star Summary</option>
                  <option value="price-low-high">Price: Low to High Cargo</option>
                  <option value="price-high-low">Price: High to Low Cargo</option>
                  <option value="popular-demand">Highest Popular Demand</option>
                </select>

                {/* Mobile Filter Trigger Button (Hidden on Desktop) */}
                <button
                  onClick={() => setIsSidebarOpenMobile(true)}
                  className="lg:hidden shrink-0 flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF6F00] text-black hover:bg-white"
                  title="Toggle mobile sidebar filter dialog matches"
                >
                  <Filter className="h-4.5 w-4.5 stroke-[2.5]" />
                </button>
              </div>

            </div>

            {/* Products Grid list components rendering loop */}
            {paginatedList.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedList.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onQuickView={onQuickView}
                    addToCart={addToCart}
                    toggleWishlist={toggleWishlist}
                    isWishlisted={wishlist.includes(prod.id)}
                    selectProduct={selectProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="p-16 text-center rounded-3xl border border-dashed border-[#2e4d2e] bg-[#112411]/25 select-none space-y-4">
                <Sprout className="mx-auto h-14 w-14 text-zinc-650 animate-bounce" />
                <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider">No Certified Supplies Found</h3>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                  No machinery, chelated water-soluble mineral compound or automated drip manifolds are matched in this budget range. Try resetting filters.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setMaxPrice(500000);
                      setMinRating(0);
                      setOrganicOnly(false);
                      showToast("All filters restored", "info");
                    }}
                    className="rounded-full bg-[#FF6F00] hover:bg-white text-black font-black uppercase text-xs tracking-wider px-6 py-2.5 cursor-pointer shadow-md transition-colors"
                  >
                    Reset Search Parameters
                  </button>
                </div>
              </div>
            )}

            {/* Pagination Controls bar */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2.5 pt-8 border-t border-[#2e4d2e]/20 font-mono select-none">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-[#112411] border border-[#2e4d2e]/60 text-zinc-400 hover:text-white hover:border-[#FF6F00] disabled:opacity-40 disabled:hover:border-zinc-700 transition-all font-bold"
                >
                  &laquo;
                </button>

                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-xs font-black transition-all ${
                      currentPage === i + 1
                        ? 'bg-[#FF6F00] text-black shadow-md font-bold'
                        : 'bg-[#112411] border border-[#2e4d2e]/60 text-zinc-300 hover:border-[#FF6F00] hover:text-white'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-[#112411] border border-[#2e4d2e]/60 text-zinc-400 hover:text-white hover:border-[#FF6F00] disabled:opacity-40 disabled:hover:border-zinc-700 transition-all font-bold"
                >
                  &raquo;
                </button>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* ========================================================= */}
      {/* DIRECT MODAL: FARMER SURPLUS LISTINGS ADDITION            */}
      {/* ========================================================= */}
      {showFarmerForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 select-none animate-fadeIn">
          
          <div className="absolute inset-0 z-10" onClick={() => setShowFarmerForm(false)} />

          <div className="relative z-20 w-full max-w-lg rounded-3xl border border-[#2e4d2e] bg-[#0c1c0c] p-6 shadow-2xl overflow-y-auto max-h-[92vh] text-white">
            
            <div className="flex items-center justify-between border-b border-[#2e4d2e] pb-4 mb-4">
              <div className="flex items-center space-x-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF6F00] text-black">
                  <PlusCircle className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold">List Farmer Surplus Supplies</h3>
                  <p className="text-[10px] font-mono text-[#FF6F00] uppercase tracking-widest mt-0.5">National Farmer Registry Verified</p>
                </div>
              </div>
              <button onClick={() => setShowFarmerForm(false)} className="rounded-full p-1.5 hover:bg-[#1a381a] text-zinc-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleFarmerFormSubmit} className="space-y-4">
              
              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Product Supply Name*</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Organic Multipurpose Fertistraw, Surat"
                  value={farmerForm.name}
                  onChange={(e) => setFarmerForm({...farmerForm, name: e.target.value})}
                  className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-[#112411] px-3 text-xs text-white outline-none focus:border-[#FF6F00]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Target Category</label>
                  <select
                    value={farmerForm.category}
                    onChange={(e) => setFarmerForm({...farmerForm, category: e.target.value as any})}
                    className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-[#112411] px-3.5 text-xs font-bold text-zinc-300 outline-none focus:border-[#FF6F00]"
                  >
                    <option value="organic-produce">Smart Irrigation System</option>
                    <option value="seeds">Motors & Tools</option>
                    <option value="fertilizers">Agro-Chemicals</option>
                    <option value="pesticides">Organic Protection Defense</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Incoterms Ref SKU</label>
                  <input
                    type="text"
                    placeholder="e.g. FM-CROP-X02"
                    value={farmerForm.sku}
                    onChange={(e) => setFarmerForm({...farmerForm, sku: e.target.value})}
                    className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-[#112411] px-3 text-xs text-white outline-none focus:border-[#FF6F00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Direct Farmer Price (₹)*</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 5500"
                    value={farmerForm.price}
                    onChange={(e) => setFarmerForm({...farmerForm, price: e.target.value})}
                    className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-[#112411] px-3 text-xs text-white outline-none focus:border-[#FF6F00]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Normal Comp Market Price MRP (₹)</label>
                  <input
                    type="number"
                    placeholder="e.g. 7000"
                    value={farmerForm.mrp}
                    onChange={(e) => setFarmerForm({...farmerForm, mrp: e.target.value})}
                    className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-[#112411] px-3 text-xs text-white outline-none focus:border-[#FF6F00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Machinery Horsepower Indicators (BHP)</label>
                  <input
                    type="text"
                    placeholder="e.g. 15 HP / None"
                    value={farmerForm.horsepower}
                    onChange={(e) => setFarmerForm({...farmerForm, horsepower: e.target.value})}
                    className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-[#112411] px-3 text-xs text-white outline-none focus:border-[#FF6F00]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Agro-Chemical Ratio (NPK)</label>
                  <input
                    type="text"
                    placeholder="e.g. 19:19:19 / None"
                    value={farmerForm.npkRatio}
                    onChange={(e) => setFarmerForm({...farmerForm, npkRatio: e.target.value})}
                    className="w-full h-10 rounded-xl border border-[#2e4d2e] bg-[#112411] px-3 text-xs text-white outline-none focus:border-[#FF6F00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">FARM DIRECT DESCRIPTIONS & EXPORT TERMS*</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Inquire shipping weight criteria, moisture parameters, bulk storage specs, or secondary linkage options..."
                  value={farmerForm.description}
                  onChange={(e) => setFarmerForm({...farmerForm, description: e.target.value})}
                  className="w-full rounded-2xl border border-[#2e4d2e] bg-[#112411] p-3.5 text-xs text-white outline-none focus:border-[#FF6F00] placeholder:text-zinc-650"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#FF6F00] hover:bg-white text-black font-black uppercase text-xs py-3.5 tracking-wider transition-all flex items-center justify-center space-x-1"
              >
                <span>✓ Publish Surplus to Sourcing Hub</span>
              </button>

            </form>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MOBILE RESPONSIVE SIDEBAR PANELS (Hidden on Desktop)      */}
      {/* ========================================================= */}
      {isSidebarOpenMobile && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-black/70 backdrop-blur-xs select-none animate-fadeIn">
          
          <div className="absolute inset-0 z-10" onClick={() => setIsSidebarOpenMobile(false)} />

          <div className="relative z-20 w-80 bg-[#0c1c0c] h-full p-6 shadow-2xl overflow-y-auto flex flex-col justify-between border-l border-[#2e4d2e]">
            
            <div>
              <div className="flex items-center justify-between border-b border-[#2e4d2e] pb-4 mb-6">
                <span className="font-serif font-black text-white text-sm flex items-center space-x-2">
                  <Sliders className="h-4.5 w-4.5 text-[#FF6F00]" />
                  <span>Symmetrical Search Filters</span>
                </span>
                <button onClick={() => setIsSidebarOpenMobile(false)} className="rounded-full p-1.5 hover:bg-[#1a381a] text-zinc-400 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-6">
                
                {/* 1. Category in Mobile Side Dialog */}
                <div>
                  <h4 className="text-[10px] font-black uppercase text-[#FF6F00] tracking-widest font-mono mb-2.5">Category Supplies</h4>
                  <div className="space-y-1 font-sans">
                    {categoriesList.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(cat.id);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-xs font-bold ${
                          selectedCategory === cat.id ? 'bg-[#FF6F00] text-black font-bold' : 'text-zinc-350'
                        }`}
                      >
                        <span className="capitalize">{cat.name}</span>
                        {selectedCategory === cat.id && <Check className="h-3.5 w-3.5 text-black" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Slider on budgets on Mobile Side Dialog */}
                <div className="border-t border-[#2e4d2e]/30 pt-5">
                  <h4 className="text-[10px] font-black uppercase text-[#FF6F00] tracking-widest font-mono mb-2.5">Max Price Range</h4>
                  <input
                    type="range"
                    min="1000"
                    max="500000"
                    step="2500"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                    className="w-full accent-[#FF6F00] h-1 bg-[#0c1c0c] rounded"
                  />
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#FF6F00] mt-1.5">
                    <span>₹1,000</span>
                    <span>₹{maxPrice.toLocaleString('en-IN')} max</span>
                  </div>
                </div>

                {/* 3. Ratings on Mobile Side Dialog */}
                <div className="border-t border-[#2e4d2e]/30 pt-5">
                  <h4 className="text-[10px] font-black uppercase text-[#FF6F00] tracking-widest font-mono mb-2.5">Rating criteria</h4>
                  <div className="space-y-1.5 text-xs text-zinc-300 font-bold">
                    {[0, 4.8, 4.6, 4.0].map(rate => (
                      <label key={rate} className="flex items-center space-x-2.5 cursor-pointer select-none">
                        <input
                          type="radio"
                          name="mobile-dialog-ratings"
                          checked={minRating === rate}
                          onChange={() => setMinRating(rate)}
                          className="accent-[#FF6F00]"
                        />
                        <span>{rate === 0 ? 'All certified qualities' : `${rate}★ Approved & above`}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 4. Organic criteria on Mobile Side Dialog */}
                <div className="border-t border-[#2e4d2e]/30 pt-4">
                  <label className="flex items-center space-x-3 text-xs text-emerald-400 font-extrabold cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={organicOnly}
                      onChange={(e) => setOrganicOnly(e.target.checked)}
                      className="accent-emerald-500 rounded h-4 w-4 shrink-0"
                    />
                    <span>🌱 Certified Organic Only</span>
                  </label>
                </div>

              </div>
            </div>

            <button
              onClick={() => setIsSidebarOpenMobile(false)}
              className="w-full py-3.5 mt-8 rounded-xl bg-[#FF6F00] hover:bg-white text-black font-black uppercase text-xs tracking-wider cursor-pointer shadow"
            >
              ✓ Apply Filter Matches
            </button>

          </div>
        </div>
      )}

    </section>
  );
};
