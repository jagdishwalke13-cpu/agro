/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Star, X, ShoppingCart, Info, Activity } from 'lucide-react';

interface ProductQuickViewModalProps {
  productId: string | null;
  onClose: () => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({ productId, onClose }) => {
  const { products, addToCart, setView } = useApp();
  const [activeThumbIndex, setActiveThumbIndex] = useState(0);
  const [qty, setQty] = useState(1);

  // Retrieve matching product
  const product = products.find(p => p.id === productId);

  // Reset counters when product shifts
  useEffect(() => {
    setActiveThumbIndex(0);
    setQty(1);
  }, [productId]);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, qty);
    onClose();
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    onClose();
    setView('cart-checkout');
  };

  const savePercent = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn leading-normal">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row gap-8">
        
        {/* Absolute Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 bg-stone-100 hover:bg-stone-200 text-stone-500 transition-colors z-10 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left pane: Thumbnail swapping gallery */}
        <div className="w-full md:w-1/2 flex flex-col space-y-3.5">
          <div className="aspect-video w-full overflow-hidden rounded-2xl border border-stone-150 bg-stone-50">
            <img
              src={product.gallery[activeThumbIndex] || product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Thumbnail row */}
          {product.gallery.length > 1 && (
            <div className="flex space-x-2 overflow-x-auto py-1">
              {product.gallery.map((thumbUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveThumbIndex(idx)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                    activeThumbIndex === idx ? 'border-emerald-600 scale-102' : 'border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <img src={thumbUrl} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right pane: Product parameter overview details */}
        <div className="w-full md:w-1/2 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center space-x-2 text-[10px] font-bold font-mono tracking-widest text-emerald-600 uppercase">
              <span>
                {product.category === 'seeds' && 'Power Tools & Motors'}
                {product.category === 'fertilizers' && 'Fertilizers (NPK)'}
                {product.category === 'machinery' && 'Heavy Machinery'}
                {product.category === 'pesticides' && 'Pesticides/Herbicides'}
                {product.category === 'organic-produce' && 'Smart Irrigation Tech'}
              </span>
              <span>·</span>
              <span>SKU: {product.sku}</span>
            </div>

            <h2 className="mt-2 font-display text-xl sm:text-2xl font-extrabold text-[#0d2a1c] leading-tight">
              {product.name}
            </h2>

            {/* Stars rating */}
            <div className="mt-2 flex items-center space-x-1 font-sans">
              <div className="flex space-x-0.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${
                      i < Math.floor(product.rating) ? 'fill-amber-500 text-amber-500' : 'text-stone-250'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-extrabold text-stone-800">{product.rating}</span>
              <span className="text-xs font-semibold text-stone-400">({product.reviewCount} customer reviews)</span>
            </div>

            {/* Price Tags and save percents */}
            <div className="mt-4 flex items-center space-x-3 bg-emerald-50/40 rounded-2xl p-3.5 border border-emerald-100/30">
              <span className="text-2xl font-extrabold text-stone-900">₹{product.price}</span>
              <span className="text-sm font-semibold text-stone-400 line-through">₹{product.mrp}</span>
              <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-extrabold text-white font-mono uppercase">
                SAVE {savePercent}% NOW
              </span>
            </div>

            {/* Summary description */}
            <p className="mt-4 text-xs text-stone-500 font-sans leading-relaxed text-slate-600">
              {product.description.length > 220 
                ? `${product.description.slice(0, 220)}...` 
                : product.description}
            </p>

            {/* Critical crop dosage warnings */}
            {product.dosageInstructions && (
              <div className="mt-4 rounded-xl bg-amber-50/70 border border-amber-200/50 p-3 text-xs text-amber-900 font-sans flex items-start space-x-2.5">
                <Info className="h-4.5 w-4.5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold">Suggested Crop Dosage Instructions:</strong>
                  <span className="font-semibold text-amber-955">{product.dosageInstructions}</span>
                </div>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-stone-100 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-700">Select Purchase Volume:</span>
              
              {/* Counter details */}
              <div className="flex items-center border border-stone-200 rounded-full h-10 overflow-hidden bg-stone-50">
                <button
                  onClick={() => setQty(prev => Math.max(1, prev - 1))}
                  className="px-3.5 hover:bg-stone-200 font-bold text-stone-600 transition-colors cursor-pointer"
                >
                  -
                </button>
                <span className="px-4 text-xs font-extrabold text-stone-900 font-mono w-10 text-center select-none">
                  {qty}
                </span>
                <button
                  onClick={() => setQty(prev => prev + 1)}
                  className="px-3.5 hover:bg-stone-200 font-bold text-stone-600 transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5 font-sans pb-1">
              <button
                onClick={handleAddToCart}
                className="inline-flex h-11 cursor-pointer items-center justify-center space-x-2 rounded-xl border border-stone-200 bg-white text-xs font-bold uppercase tracking-widest text-[#0d2a1c] hover:border-emerald-600 hover:text-emerald-700 transition-colors shadow-sm active:scale-95"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Add to Cart</span>
              </button>
              <button
                onClick={handleBuyNow}
                className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-orange-600 text-xs font-bold uppercase tracking-widest text-white shadow-md shadow-orange-100 hover:bg-orange-500 transition-colors active:scale-95"
              >
                Buy It Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
