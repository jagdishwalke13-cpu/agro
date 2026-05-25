/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { Star, ShoppingCart, Eye, Heart, Flame, ShieldAlert } from 'lucide-react';

interface TrendingProductsProps {
  onQuickView: (productId: string) => void;
}

export const TrendingProducts: React.FC<TrendingProductsProps> = ({ onQuickView }) => {
  const { products, addToCart, toggleWishlist, wishlist, selectProduct } = useApp();

  // Pick top rated or popular products as trending items
  const trendingItems = products.filter(p => p.rating >= 4.7).slice(0, 6);

  return (
    <section className="bg-[#0B1A0B]/35 py-16 border-y border-[#2E4D2E]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="inline-flex items-center space-x-1 rounded-full bg-red-950/40 border border-red-500/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-red-400 uppercase animate-pulse">
              <Flame className="h-3 w-3 fill-red-400 text-red-500" />
              <span>Hot This Week</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1.5">
              Trending Supplies
            </h2>
          </div>
          <div className="text-xs font-semibold text-[#A0AFA0] font-sans max-sm:hidden">
            Showing high demand agricultural inputs and fresh harvests
          </div>
        </div>

        {/* Carousel Grid layout scrollable on mobile */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-sm:flex max-sm:overflow-x-auto max-sm:pb-4 max-sm:-mx-4 max-sm:px-4 leading-normal">
          {trendingItems.map((prod) => {
            const isWishlisted = wishlist.includes(prod.id);
            const discountPercent = Math.round(((prod.mrp - prod.price) / prod.mrp) * 100);

            return (
              <div
                key={prod.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#2E4D2E] bg-[#132813]/40 shadow-xl transition-all hover:bg-[#132813] hover:border-[#7CB342] max-sm:min-w-[280px] max-sm:max-w-[280px]"
                id={`trending-card-${prod.id}`}
              >
                {/* Image layout & hover features */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#1A2E1A]">
                  {/* Discount tag */}
                  <div className="absolute left-3 top-3 z-20 rounded-md bg-[#7CB342] px-2 py-0.5 text-[10px] font-extrabold text-[#0B1A0B] tracking-wider font-mono">
                    SAVE {discountPercent}%
                  </div>

                  {/* Wishlist Heart action button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(prod.id);
                    }}
                    className="absolute right-3 top-3 z-20 flex h-8.5 w-8.5 items-center justify-center rounded-full bg-[#132813]/90 border border-[#2E4D2E] text-[#A0AFA0]/80 shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#132813] hover:text-red-400 active:scale-95 cursor-pointer"
                  >
                    <Heart 
                      className={`h-4.5 w-4.5 transition-colors ${
                        isWishlisted ? 'fill-red-500 text-red-500 animate-bounce' : 'text-[#A0AFA0]'
                      }`} 
                    />
                  </button>

                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Dark mask overlay on card hover triggers instant actions */}
                  <div className="absolute inset-0 z-10 flex items-center justify-center space-x-3 bg-black/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <button
                      onClick={() => onQuickView(prod.id)}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-stone-900 shadow-lg hover:scale-110 active:scale-95 transition-transform"
                      title="Quick View Details"
                    >
                      <Eye className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => selectProduct(prod.id)}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#7CB342] text-[#0B1A0B] shadow-lg hover:bg-[#8ec352] hover:scale-110 active:scale-95 transition-all"
                      title="Full Product Page"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className="h-4.5 w-4.5"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Details Container */}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between">
                    {/* Category Label */}
                    <span className="text-[10px] font-bold font-mono tracking-widest uppercase text-[#7CB342]">
                      {prod.category === 'seeds' && 'Power Tools & Motors'}
                      {prod.category === 'fertilizers' && 'Fertilizers (NPK)'}
                      {prod.category === 'machinery' && 'Heavy Machinery'}
                      {prod.category === 'pesticides' && 'Pesticides/Herbicides'}
                      {prod.category === 'organic-produce' && 'Smart Irrigation Tech'}
                    </span>
                    <span className="text-[10px] font-semibold text-[#A0AFA0]">
                      SKU: {prod.sku}
                    </span>
                  </div>

                  {/* Name header */}
                  <h3 
                    onClick={() => selectProduct(prod.id)}
                    className="mt-1.5 cursor-pointer text-sm font-bold text-white hover:text-[#7CB342] transition-colors line-clamp-2"
                  >
                    {prod.name}
                  </h3>

                  {/* Organic sticker banner if true */}
                  {prod.isOrganic && (
                    <div className="mt-1 flex items-center space-x-1 text-[10px] font-bold text-[#7CB342]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#7CB342]"></span>
                      <span>Certified 100% Organic</span>
                    </div>
                  )}

                  {/* Rating Stars */}
                  <div className="mt-2.5 flex items-center space-x-1 font-sans">
                    <div className="flex space-x-0.5 text-[#E6B34B]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                           key={i} 
                           className={`h-3 w-3 ${
                             i < Math.floor(prod.rating) ? 'fill-[#E6B34B] text-[#E6B34B]' : 'text-[#2E4D2E]'
                           }`} 
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-extrabold text-[#E0E7E0]">{prod.rating}</span>
                    <span className="text-[11px] font-semibold text-[#A0AFA0]">({prod.reviewCount})</span>
                  </div>

                  {/* Card bottom: Prices and Add to Cart */}
                  <div className="mt-5.5 flex items-center justify-between pt-3.5 border-t border-white/10">
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-base font-extrabold text-white">₹{prod.price}</span>
                      <span className="text-xs font-semibold text-[#A0AFA0]/60 line-through font-mono">₹{prod.mrp}</span>
                    </div>

                    <button
                      onClick={() => addToCart(prod, 1)}
                      className="inline-flex cursor-pointer items-center space-x-1.5 rounded-full bg-[#1A2E1A] border border-[#2E4D2E] hover:bg-[#7CB342] hover:text-[#0B1A0B] hover:border-[#7CB342] px-3.5 py-1.5 text-xs font-bold text-[#7CB342] transition-all active:scale-95 shadow-sm"
                      id={`add-cart-trend-${prod.id}`}
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
