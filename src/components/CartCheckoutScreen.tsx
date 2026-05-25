/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { DeliveryMethod } from '../types';
import { 
  Trash2, 
  Tag, 
  ShieldCheck, 
  MapPin, 
  Truck, 
  CreditCard, 
  Lock, 
  AlertCircle, 
  Check, 
  Building, 
  Smartphone, 
  ShoppingBag,
  ArrowRight
} from 'lucide-react';

export const CartCheckoutScreen: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    setView,
    promoCode,
    setPromoCode,
    appliedDiscountPercent,
    applyPromoError,
    applyPromoSuccess,
    handleApplyPromo,
    shippingAddress,
    setShippingAddress,
    addressErrorMsg,
    deliveryMethod,
    setDeliveryMethod,
    paymentMethod,
    setPaymentMethod,
    createNewOrder,
    showToast
  } = useApp();

  // Navigation checkout stage (1: Cart, 2: Address, 3: Delivery & Payment)
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3>(1);

  // Commercial B2B input states
  const [isB2B, setIsB2B] = useState(false);
  const [b2bCompanyName, setB2bCompanyName] = useState('');
  const [b2bGstin, setB2bGstin] = useState('');

  // EMI selected terms loan durations (12, 24, 36)
  const [selectedEmiPlan, setSelectedEmiPlan] = useState<number>(12);

  // Card Flip Visual States for payment
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Payment processing phase
  const [isProcessingPay, setIsProcessingPay] = useState(false);

  // Address Local inputs (mirror context)
  const [localAddress, setLocalAddress] = useState(shippingAddress);
  const [addressValErrors, setAddressValErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setLocalAddress(shippingAddress);
  }, [shippingAddress]);

  // Validate address input values in real time
  useEffect(() => {
    if (checkoutStep >= 2) {
      const errs: Record<string, string> = {};
      
      if (!localAddress.fullName.trim()) errs.fullName = 'Full Name is required.';
      if (!localAddress.phone.trim() || localAddress.phone.replace(/\D/g, '').length < 10) {
        errs.phone = 'Requires a valid 10-digit mobile number.';
      }
      if (!localAddress.addressLine1.trim()) errs.addressLine1 = 'Line 1 address is required.';
      if (!localAddress.city.trim()) errs.city = 'City is required.';
      if (!localAddress.state.trim()) errs.state = 'State is required.';
      if (!localAddress.zipCode.trim() || localAddress.zipCode.length < 5) {
        errs.zipCode = 'ZIP / PIN Code must be at least 5-6 digits.';
      }

      setAddressValErrors(errs);
    }
  }, [localAddress, checkoutStep]);

  if (cart.length === 0 && checkoutStep === 1) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center font-sans">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-stone-100 mb-4 text-[#0d2a1c]">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h2 className="font-display text-xl font-extrabold text-[#0d2a1c]">
          Your Shopping Cart is Empty
        </h2>
        <p className="text-xs text-stone-400 mt-1 max-w-xs mx-auto">
          Add high yield non-hybrid seeds or pesticide protectants to kickstart tilling schedules!
        </p>
        <button
          onClick={() => setView('catalog')}
          className="mt-6 rounded-full bg-emerald-600 hover:bg-emerald-500 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow shadow-emerald-100 transition-all cursor-pointer"
        >
          Browse Supply Store
        </button>
      </div>
    );
  }

  // Cost math
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * (appliedDiscountPercent / 100));
  const genericGSTTax = Math.round((subtotal - discountAmount) * 0.05); // 5% generic crop GST
  const transportCost = deliveryMethod === 'express' ? 150 : (subtotal - discountAmount > 1000 ? 0 : 50);
  const grandTotal = subtotal - discountAmount + genericGSTTax + transportCost;

  const handleNextToAddress = () => {
    setCheckoutStep(2);
  };

  const handleNextToPayment = () => {
    // Audit current step address inputs
    setTouched({
      fullName: true,
      phone: true,
      addressLine1: true,
      city: true,
      state: true,
      zipCode: true
    });

    if (Object.keys(addressValErrors).length > 0) {
      showToast('Please fix address validation errors before tilling payment fields.', 'error');
      return;
    }

    setShippingAddress(localAddress);
    setCheckoutStep(3);
  };

  const handleFormChange = (field: string, val: string) => {
    setLocalAddress(prev => ({ ...prev, [field]: val }));
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const handleFinalOrderSubmit = () => {
    setIsProcessingPay(true);
    showToast('Authorising bank token signature. Please wait...', 'info');

    // Simulate 2s processing animation as requested in Prompt 7
    setTimeout(() => {
      setIsProcessingPay(false);
      createNewOrder(); // Will log the order and route smoothly to the Order success screen.
    }, 2500);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 font-sans leading-normal">
      
      {/* Checkout Processing Mask */}
      {isProcessingPay && (
        <div className="fixed inset-0 z-50 bg-[#0d2a1c]/90 text-white flex flex-col items-center justify-center backdrop-blur-sm animate-fadeIn">
          <div className="text-center space-y-4 max-w-sm px-6">
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-950 border border-emerald-500/30">
              <Lock className="h-6 w-6 text-emerald-400 animate-pulse" />
              <div className="absolute -inset-2 rounded-full border border-emerald-500/20 animate-ping"></div>
            </div>
            
            <h3 className="font-display text-xl font-extrabold tracking-tight">
              Executing Payment Session...
            </h3>
            <p className="text-xs text-emerald-200/60 font-medium">
              Securing connections via bank-grade 256-bit encryption. Do not refresh or back-out from this window.
            </p>

            <div className="w-full bg-emerald-950/60 rounded-full h-1 overflow-hidden border border-emerald-900/40">
              <div className="bg-emerald-500 h-full rounded-full animate-[progressFill_2.2s_ease-out_forwards]" />
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* Left Interactive Side: Steps controls (Cart or Address/Delivery) */}
        <div className="flex-1 space-y-8">
          
          {/* Visual stage header tracker */}
          <div className="flex rounded-full bg-stone-100 p-1">
            <button
              onClick={() => { if (checkoutStep > 1) setCheckoutStep(1); }}
              className={`flex-1 rounded-full py-1.5 text-[10px] font-bold tracking-widest uppercase transition-all flex items-center justify-center space-x-1 ${
                checkoutStep === 1 ? 'bg-white text-emerald-850 shadow-sm' : 'text-stone-450 hover:text-stone-700'
              }`}
            >
              <span className="h-4.5 w-4.5 rounded-full bg-[#0d2a1c] text-white text-[9px] font-bold flex items-center justify-center">1</span>
              <span>Crop Cart</span>
            </button>
            <button
              onClick={() => { if (checkoutStep > 2) setCheckoutStep(2); }}
              disabled={checkoutStep < 2}
              className={`flex-1 rounded-full py-1.5 text-[10px] font-bold tracking-widest uppercase transition-all flex items-center justify-center space-x-1 disabled:opacity-50 ${
                checkoutStep === 2 ? 'bg-white text-emerald-850 shadow-sm' : 'text-stone-450'
              }`}
            >
              <span className="h-4.5 w-4.5 rounded-full bg-[#0d2a1c] text-white text-[9px] font-bold flex items-center justify-center">2</span>
              <span>Village Address</span>
            </button>
            <button
              disabled={checkoutStep < 3}
              className={`flex-1 rounded-full py-1.5 text-[10px] font-bold tracking-widest uppercase transition-all flex items-center justify-center space-x-1 disabled:opacity-50 ${
                checkoutStep === 3 ? 'bg-white text-emerald-850 shadow-sm' : 'text-stone-450'
              }`}
            >
              <span className="h-4.5 w-4.5 rounded-full bg-[#0d2a1c] text-white text-[9px] font-bold flex items-center justify-center">3</span>
              <span>Payment Details</span>
            </button>
          </div>

          {/* STEP 1: itemized list of added cart rows */}
          {checkoutStep === 1 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <h3 className="font-display text-lg font-extrabold text-[#0d2a1c] tracking-tight">
                  Tilled Cart Items
                </h3>
                <span className="text-xs text-stone-400 font-medium">Clear items to swap seeds</span>
              </div>

              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center space-x-4 p-4 rounded-2xl border border-stone-200 bg-white shadow-xs"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-14 w-14 rounded-lg object-cover bg-stone-50 border shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-stone-900 truncate">{item.product.name}</h4>
                      <p className="text-[10px] text-stone-400 mt-0.5 font-sans font-semibold">SKU: {item.product.sku}</p>
                      
                      <div className="flex items-baseline space-x-1.5 mt-1.5">
                        <span className="text-xs font-extrabold text-[#0d2a1c]">₹{item.product.price}</span>
                        {item.product.mrp > item.product.price && (
                          <span className="text-[10px] font-semibold text-stone-400 line-through">₹{item.product.mrp}</span>
                        )}
                      </div>
                    </div>

                    {/* Counter adjuster */}
                    <div className="flex items-center border border-stone-200 rounded-full overflow-hidden bg-stone-50 h-8">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="px-2.5 hover:bg-stone-200 font-bold text-stone-600 cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-extrabold text-stone-900 font-mono w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="px-2.5 hover:bg-stone-200 font-bold text-stone-600 cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    {/* Delete action */}
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="rounded-full p-2 text-stone-400 hover:text-red-650 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-4 text-right">
                <button
                  onClick={handleNextToAddress}
                  className="rounded-full bg-emerald-600 hover:bg-emerald-500 text-xs font-extrabold uppercase tracking-widest text-white px-6 py-3 shadow inline-flex items-center space-x-2 cursor-pointer"
                >
                  <span>Verify Shipping Address</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Address contact info form (Prompt 6 Stage 1) */}
          {checkoutStep === 2 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 border-b border-stone-100 pb-3">
                <MapPin className="h-5.5 w-5.5 text-emerald-600" />
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#0d2a1c] tracking-tight">
                    Step 1: Contact Info & Village Delivery Address
                  </h3>
                  <p className="text-[11px] text-stone-400 font-sans">Provide an accurate address for cargo logistics drops.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full name */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Full Shipping Name*</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sardar Gurpreet Singh"
                    value={localAddress.fullName}
                    onChange={(e) => handleFormChange('fullName', e.target.value)}
                    onBlur={() => handleBlur('fullName')}
                    className={`w-full h-10 rounded-xl border bg-stone-50 px-3.5 text-xs font-bold text-stone-800 outline-none transition-all ${
                      touched.fullName && addressValErrors.fullName ? 'border-red-400' : 'border-stone-200 focus:border-emerald-500'
                    }`}
                  />
                  {touched.fullName && addressValErrors.fullName && (
                    <p className="mt-1 text-[10px] text-red-500 font-semibold">{addressValErrors.fullName}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Logistics Phone Number*</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={localAddress.phone}
                    onChange={(e) => handleFormChange('phone', e.target.value)}
                    onBlur={() => handleBlur('phone')}
                    className={`w-full h-10 rounded-xl border bg-stone-50 px-3.5 text-xs font-bold text-stone-800 outline-none transition-all ${
                      touched.phone && addressValErrors.phone ? 'border-red-400' : 'border-stone-200 focus:border-emerald-500'
                    }`}
                  />
                  {touched.phone && addressValErrors.phone && (
                    <p className="mt-1 text-[10px] text-red-500 font-semibold">{addressValErrors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {/* Address Line 1 */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Delivery Address Line 1*</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Farm No 52, Amritsar bypass road"
                    value={localAddress.addressLine1}
                    onChange={(e) => handleFormChange('addressLine1', e.target.value)}
                    onBlur={() => handleBlur('addressLine1')}
                    className={`w-full h-10 rounded-xl border bg-stone-50 px-3.5 text-xs font-bold text-stone-800 outline-none transition-all ${
                      touched.addressLine1 && addressValErrors.addressLine1 ? 'border-red-400' : 'border-stone-200 focus:border-emerald-500'
                    }`}
                  />
                  {touched.addressLine1 && addressValErrors.addressLine1 && (
                    <p className="mt-1 text-[10px] text-red-500 font-semibold">{addressValErrors.addressLine1}</p>
                  )}
                </div>

                {/* Address Line 2 */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Landmark / Sub-division (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Near Amritsar Cooperative grain elevators"
                    value={localAddress.addressLine2}
                    onChange={(e) => handleFormChange('addressLine2', e.target.value)}
                    className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-xs font-semibold text-stone-800 outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* City */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Town / City*</label>
                  <input
                    type="text"
                    required
                    placeholder="Amritsar"
                    value={localAddress.city}
                    onChange={(e) => handleFormChange('city', e.target.value)}
                    onBlur={() => handleBlur('city')}
                    className={`w-full h-10 rounded-xl border bg-stone-50 px-3.5 text-xs font-bold text-stone-800 outline-none transition-all ${
                      touched.city && addressValErrors.city ? 'border-red-400' : 'border-stone-200 focus:border-emerald-500'
                    }`}
                  />
                  {touched.city && addressValErrors.city && (
                    <p className="mt-1 text-[10px] text-red-500 font-semibold">{addressValErrors.city}</p>
                  )}
                </div>

                {/* State */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">State / Province*</label>
                  <input
                    type="text"
                    required
                    placeholder="Punjab"
                    value={localAddress.state}
                    onChange={(e) => handleFormChange('state', e.target.value)}
                    onBlur={() => handleBlur('state')}
                    className={`w-full h-10 rounded-xl border bg-stone-50 px-3.5 text-xs font-bold text-stone-800 outline-none transition-all ${
                      touched.state && addressValErrors.state ? 'border-red-400' : 'border-stone-200 focus:border-emerald-500'
                    }`}
                  />
                  {touched.state && addressValErrors.state && (
                    <p className="mt-1 text-[10px] text-red-500 font-semibold">{addressValErrors.state}</p>
                  )}
                </div>

                {/* ZIP */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">PIN / ZIP Code*</label>
                  <input
                    type="text"
                    required
                    placeholder="143001"
                    value={localAddress.zipCode}
                    onChange={(e) => handleFormChange('zipCode', e.target.value)}
                    onBlur={() => handleBlur('zipCode')}
                    className={`w-full h-10 rounded-xl border bg-stone-50 px-3.5 text-xs font-bold text-stone-800 outline-none transition-all ${
                      touched.zipCode && addressValErrors.zipCode ? 'border-red-400' : 'border-stone-200 focus:border-emerald-500'
                    }`}
                  />
                  {touched.zipCode && addressValErrors.zipCode && (
                    <p className="mt-1 text-[10px] text-red-500 font-semibold">{addressValErrors.zipCode}</p>
                  )}
                </div>
              </div>

              {/* B2B invoice parameters (reveals GSTIN + Company Name) */}
              <div className="p-4 bg-emerald-50/40 rounded-2xl border border-emerald-100/40 space-y-3.5 mt-2">
                <label className="flex items-start space-x-3.5 cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={isB2B}
                    onChange={(e) => setIsB2B(e.target.checked)}
                    className="h-4.5 w-4.5 rounded border-stone-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer mt-0.5"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#0d2a1c] block">This is a B2B Commercial Order</span>
                    <span className="text-[10px] text-stone-500">Log inputs, company billing, and GSTIN to claim corporate tax credits automatically.</span>
                  </div>
                </label>

                {isB2B && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2.5 animate-fadeIn">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">Company / Cooperative Name*</label>
                      <input 
                        type="text"
                        required
                        placeholder="e.g. Punjab Agro Cooperative Ltd"
                        value={b2bCompanyName}
                        onChange={(e) => setB2bCompanyName(e.target.value)}
                        className="w-full h-10 rounded-xl border border-stone-200 bg-white px-3.5 text-xs font-semibold text-stone-850 outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">15-character GSTIN Number*</label>
                      <input 
                        type="text"
                        maxLength={15}
                        required
                        placeholder="e.g. 03AACP7491G1Z1"
                        value={b2bGstin}
                        onChange={(e) => setB2bGstin(e.target.value.toUpperCase())}
                        className="w-full h-10 rounded-xl border border-stone-200 bg-white px-3.5 text-xs font-mono font-bold text-stone-850 outline-none focus:border-emerald-500 tracking-wider placeholder:text-stone-300"
                      />
                      {b2bGstin.length > 0 && b2bGstin.length < 15 && (
                        <p className="mt-1 text-[10px] text-amber-600 font-bold">Needs exactly 15 character length ({b2bGstin.length}/15)</p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Delivery method row (Prompt 6 Stage 2) */}
              <div className="pt-6 border-t border-stone-100">
                <h4 className="text-xs font-bold text-stone-700 flex items-center space-x-1.5 mb-3">
                  <Truck className="h-4.5 w-4.5 text-emerald-600" />
                  <span>Choose Delivery Method:</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('standard')}
                    className={`flex items-start rounded-xl p-4 border text-left transition-all cursor-pointer ${
                      deliveryMethod === 'standard'
                        ? 'border-emerald-600 bg-emerald-50/20'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <input 
                      type="radio" 
                      checked={deliveryMethod === 'standard'} 
                      onChange={() => {}} 
                      className="mt-0.5 accent-emerald-600 cursor-pointer" 
                    />
                    <div className="pl-3.5 font-sans">
                      <strong className="block text-xs font-bold text-stone-900">Standard Ground Logistics</strong>
                      <span className="block text-[11px] font-semibold text-stone-400 mt-0.5">Arrives within 3-5 days. FREE for purchases above ₹1000.</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('express')}
                    className={`flex items-start rounded-xl p-4 border text-left transition-all cursor-pointer ${
                      deliveryMethod === 'express'
                        ? 'border-emerald-600 bg-emerald-50/20'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <input 
                      type="radio" 
                      checked={deliveryMethod === 'express'} 
                      onChange={() => {}} 
                      className="mt-0.5 accent-emerald-600 cursor-pointer" 
                    />
                    <div className="pl-3.5 font-sans">
                      <strong className="block text-xs font-bold text-stone-900">Rural Quick-Express (+₹150)</strong>
                      <span className="block text-[11px] font-semibold text-stone-400 mt-0.5">Guaranteed drop within 48 hours directly to crop nursery hubs.</span>
                    </div>
                  </button>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-stone-100">
                <button
                  onClick={() => setCheckoutStep(1)}
                  className="text-xs font-bold text-stone-450 hover:text-stone-750 transition-colors uppercase tracking-widest"
                >
                  &laquo; Back to Cart List
                </button>
                <button
                  onClick={handleNextToPayment}
                  className="rounded-full bg-emerald-600 hover:bg-emerald-500 text-xs font-extrabold uppercase tracking-widest text-white px-6 py-3 shadow transition-all cursor-pointer"
                >
                  Proceed to Payment Systems
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: payment option dropdown (Prompt 7 Stage 2) */}
          {checkoutStep === 3 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 border-b border-stone-100 pb-3">
                <Lock className="h-5.5 w-5.5 text-emerald-600" />
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#0d2a1c] tracking-tight">
                    Step 2: Choose Payment Systems Verification
                  </h3>
                  <p className="text-[11px] text-stone-400 font-sans">Bank-protected gateway supporting Credit/Debit, UPI codes, Net Banking & Cash COD.</p>
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-3.5">
                
                {/* Visual Card gate with Card model slide overlay */}
                <div className="rounded-2xl border border-stone-180 overflow-hidden bg-white">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`w-full flex items-center justify-between p-4.5 bg-stone-50/60 transition-colors border-b border-stone-100 ${
                      paymentMethod === 'card' ? 'bg-emerald-50/15' : 'hover:bg-stone-100/40'
                    }`}
                  >
                    <div className="flex items-center space-x-3 text-left">
                      <input 
                        type="radio" 
                        checked={paymentMethod === 'card'} 
                        onChange={() => {}} 
                        className="accent-emerald-600 cursor-pointer" 
                      />
                      <div>
                        <strong className="block text-xs font-bold text-stone-900 font-sans">Credit / Debit Bank Cards</strong>
                        <span className="text-[10px] text-stone-400 font-medium">Accepting Visa, Mastercard, RuPay Cards</span>
                      </div>
                    </div>
                    <CreditCard className="h-5 w-5 text-stone-400" />
                  </button>

                  {/* Render Visual 3D style Card Template only if current selection is 'card' */}
                  {paymentMethod === 'card' && (
                    <div className="p-6 bg-stone-50/75 border-b border-stone-150 animate-fadeIn space-y-6">
                      
                      {/* Virtual Credit card mockup representing exact interactive data */}
                      <div className="mx-auto w-72 h-44 rounded-3xl relative overflow-hidden text-white bg-gradient-to-r from-teal-700 via-emerald-850 to-emerald-950 p-4 font-mono shadow-xl transition-all duration-500 transform hover:scale-102">
                        {isCardFlipped ? (
                          /* Real Card backside display mockup for CVV fields */
                          <div className="absolute inset-0 flex flex-col justify-between py-4">
                            <div className="h-10 bg-black w-full my-1"></div>
                            <div className="px-4 text-right">
                              <span className="text-[9px] text-stone-300 block mb-1">SECURE TOKEN CVV</span>
                              <span className="bg-white/95 text-stone-900 rounded px-2.5 py-1 text-xs font-bold tracking-widest inline-block select-none">{cardCvv || '***'}</span>
                            </div>
                            <div className="px-4 text-[9px] text-stone-400 truncate">
                              Bank secure signature line.
                            </div>
                          </div>
                        ) : (
                          /* Card Front details */
                          <div className="absolute inset-0 flex flex-col justify-between p-4.5">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold tracking-widest font-sans italic">AgriCard Gold</span>
                              <div className="h-6 w-9 bg-amber-400/20 border border-amber-300/30 rounded" />
                            </div>

                            <div className="text-sm tracking-widest text-[#a8ffd5] mt-2 select-none">
                              {cardNumber || '•••• •••• •••• ••••'}
                            </div>

                            <div className="flex justify-between items-end text-[10px] tracking-wider">
                              <div className="truncate max-w-44">
                                <span className="text-[8px] text-emerald-300 block uppercase font-sans">Cardholder</span>
                                <span className="uppercase font-bold">{cardName || 'YOUR FULL NAME'}</span>
                              </div>
                              <div className="shrink-0 text-right">
                                <span className="text-[8px] text-emerald-300 block uppercase font-sans">Expires</span>
                                <span className="font-bold">{cardExpiry || 'MM/YY'}</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Input fields */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1 font-sans">Number On Card</label>
                          <input
                            type="text"
                            maxLength={19}
                            placeholder="e.g. 4321 8892 5621 0023"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            onFocus={() => setIsCardFlipped(false)}
                            className="w-full h-9 rounded-xl border border-stone-200 bg-white px-3 text-xs font-bold outline-none font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1 font-sans">Expiry Date</label>
                          <input
                            type="text"
                            maxLength={5}
                            placeholder="MM/YY"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            onFocus={() => setIsCardFlipped(false)}
                            className="w-full h-9 rounded-xl border border-stone-200 bg-white px-3 text-xs font-bold outline-none font-mono text-center"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1 font-sans">Security Code (CVV)</label>
                          <input
                            type="password"
                            maxLength={3}
                            placeholder="***"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            onFocus={() => setIsCardFlipped(true)}
                            onBlur={() => setIsCardFlipped(false)}
                            className="w-full h-9 rounded-xl border border-stone-200 bg-white px-3 text-xs font-mono font-bold text-center"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1 font-sans">Full Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Gurpreet Singh"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            onFocus={() => setIsCardFlipped(false)}
                            className="w-full h-9 rounded-xl border border-stone-200 bg-white px-3 text-xs font-bold uppercase"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Unified UPI selection with dynamic vector scan QR display */}
                <div 
                  onClick={() => setPaymentMethod('upi')}
                  className={`flex flex-col rounded-2xl border p-4.5 transition-all cursor-pointer ${
                    paymentMethod === 'upi'
                      ? 'border-emerald-600 bg-emerald-50/15'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-start space-x-3 text-left">
                      <input 
                        type="radio" 
                        checked={paymentMethod === 'upi'} 
                        onChange={() => {}} 
                        className="mt-0.5 accent-emerald-600 cursor-pointer" 
                      />
                      <div className="font-sans">
                        <strong className="block text-xs font-bold text-stone-900">Direct UPI Code Apps (QR Code)</strong>
                        <span className="block text-[10px] text-stone-450 mt-0.5 uppercase tracking-wide">Supported: Google Pay · PhonePe · Paytm</span>
                      </div>
                    </div>
                    <Smartphone className="h-5 w-5 text-stone-400 shrink-0" />
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="mt-4 p-4 border border-emerald-600/20 bg-emerald-50/10 rounded-xl space-y-3 animate-fadeIn text-center w-full">
                      <div className="text-center">
                        <span className="text-[11.5px] font-bold text-[#0d2a1c] block tracking-wide">🇮🇳 SECURE AGRICULTURAL BHIM UPI QR</span>
                        <span className="text-[10px] text-stone-500 mt-1 block">Scan QR code using any bank UPI application directly</span>
                      </div>

                      {/* Natively drawn high contrast QR vector */}
                      <div className="mx-auto h-36 w-36 bg-white p-3 rounded-2xl border border-stone-200 flex items-center justify-center relative shadow-inner">
                        <svg className="h-30 w-30 text-[#0d2a1c]" viewBox="0 0 100 100" fill="currentColor">
                          <path d="M0,0 h30 v30 h-30 z M10,10 h10 v10 h-10 z M70,0 h30 v30 h-30 z M80,10 h10 v10 h-10 z M0,70 h30 v30 h-30 z M10,80 h10 v10 h-10 z" />
                          <path d="M40,5 h10 v10 h-10 z M55,15 h10 v15 h-10 z M45,35 h15 v10 h-15 z M35,50 h10 v10 h-10 z M50,65 h12 v12 h-12 z M65,55 h12 v15 h-12 z M80,45 h15 v10 h-15 z M80,65 h15 v25 h-15 z" />
                        </svg>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg p-1 border border-stone-150">
                          <span className="text-[9px] font-black text-emerald-800 font-mono tracking-widest">BHIM</span>
                        </div>
                      </div>

                      <p className="text-[10.5px] font-mono text-[#0d2a1c] font-bold">
                        UPI ID: <span className="underline">agrimart@sbi</span> · Total Pay: ₹{grandTotal.toLocaleString('en-IN')}
                      </p>
                    </div>
                  )}
                </div>

                {/* Secure SBI and NABARD Flat 6.5% Tractor / Heavy Machinery loan EMI systems */}
                {cart.some(item => item.product.category?.toLowerCase() === 'machinery' || item.product.price >= 8000) && (
                  <div 
                    onClick={() => setPaymentMethod('emi' as any)}
                    className={`flex flex-col rounded-2xl border p-4.5 transition-all cursor-pointer ${
                      paymentMethod === ('emi' as any)
                        ? 'border-emerald-600 bg-emerald-50/15'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-start space-x-3 text-left">
                        <input 
                          type="radio" 
                          checked={paymentMethod === ('emi' as any)} 
                          onChange={() => {}} 
                          className="mt-0.5 accent-emerald-600 cursor-pointer" 
                        />
                        <div>
                          <strong className="block text-xs font-bold text-stone-900">EMI & Tractor Machinery Financing</strong>
                          <span className="block text-[10px] text-amber-600 font-bold mt-0.5">Flat 6.5% low-interest tractor loan schemes backed by NABARD</span>
                        </div>
                      </div>
                      <span className="text-[9.5px] bg-amber-150 text-amber-900 border border-amber-300/30 font-extrabold px-2.5 py-0.5 rounded-full uppercase shrink-0">NABARD Approved</span>
                    </div>

                    {paymentMethod === ('emi' as any) && (
                      <div className="mt-4 p-4 border border-amber-600/20 bg-amber-50/10 rounded-xl space-y-4 animate-fadeIn text-left">
                        <p className="text-[10px] text-stone-500 leading-normal">
                          Select the preferred monthly payment duration details below. Down payment required: ₹0. Validated instantly on Kisan Credit Card (KCC).
                        </p>

                        <div className="grid grid-cols-3 gap-2 text-center">
                          {[
                            { months: 12, rate: 0.065, label: '12 Months' },
                            { months: 24, rate: 0.065, label: '24 Months' },
                            { months: 36, rate: 0.065, label: '36 Months' },
                          ].map((plan) => {
                            const interest = grandTotal * plan.rate * (plan.months / 12);
                            const emiValue = Math.round((grandTotal + interest) / plan.months);
                            return (
                              <button
                                type="button"
                                key={plan.months}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedEmiPlan(plan.months);
                                }}
                                className={`p-3 rounded-xl border flex flex-col justify-between transition-all cursor-pointer ${
                                  selectedEmiPlan === plan.months 
                                    ? 'border-emerald-600 bg-emerald-50 text-emerald-990 ring-1 ring-emerald-600 font-bold'
                                    : 'border-stone-200 bg-white hover:border-stone-300'
                                }`}
                              >
                                <span className="text-[10px] font-black">{plan.label}</span>
                                <span className="text-xs font-black text-[#FF6F00] mt-1">₹{emiValue.toLocaleString('en-IN')}/mo</span>
                                <span className="text-[8px] text-stone-450 mt-0.5 font-sans font-medium">6.5% flat</span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="bg-amber-100/30 border border-amber-200/50 p-2.5 rounded-lg text-[9.5px] text-amber-900 font-medium">
                          💡 Note: Flat agricultural interest rate processing of 6.5% will be added automatically to the monthly SBI Krishi billing cycle.
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Net Banking selection */}
                <div 
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`flex cursor-pointer items-start justify-between rounded-2xl border p-4.5 transition-all ${
                    paymentMethod === 'netbanking'
                      ? 'border-emerald-600 bg-emerald-50/15'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-start space-x-3 text-left">
                    <input 
                      type="radio" 
                      checked={paymentMethod === 'netbanking'} 
                      onChange={() => {}} 
                      className="mt-0.5 accent-emerald-600 cursor-pointer" 
                    />
                    <div>
                      <strong className="block text-xs font-bold text-stone-900 font-sans">Net Banking Systems</strong>
                      <span className="block text-[10px] text-stone-400 font-medium">Connect using your private bank portal credentials safely</span>
                    </div>
                  </div>
                  <Building className="h-5 w-5 text-stone-400 shrink-0" />
                </div>

                {/* Cash on Delivery COD selection */}
                <div 
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex cursor-pointer items-start justify-between rounded-2xl border p-4.5 transition-all ${
                    paymentMethod === 'cod'
                      ? 'border-emerald-600 bg-emerald-50/15'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-start space-x-3 text-left">
                    <input 
                      type="radio" 
                      checked={paymentMethod === 'cod'} 
                      onChange={() => {}} 
                      className="mt-0.5 accent-emerald-600 cursor-pointer" 
                    />
                    <div>
                      <strong className="block text-xs font-bold text-stone-900 font-sans">COD (Cash on Delivery)</strong>
                      <span className="block text-[10px] text-stone-450 font-medium">Deliver physical cash directly to local post courier upon unloading crates.</span>
                    </div>
                  </div>
                  <svg className="h-5 w-5 text-stone-450 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setCheckoutStep(2)}
                  className="text-xs font-bold text-stone-450 hover:text-stone-750 transition-colors uppercase tracking-widest"
                >
                  &laquo; Shift Village Address
                </button>
                
                {/* Pay button, Prompt 7 Pay Total Action trigger */}
                <button
                  onClick={handleFormChange ? handleFinalOrderSubmit : () => {}}
                  className="rounded-full bg-emerald-600 hover:bg-emerald-500 text-xs font-extrabold uppercase tracking-widest text-white px-6 py-3 shadow cursor-pointer shadow-emerald-200 flex items-center space-x-1"
                >
                  <span>Pay Total: ₹{grandTotal}</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Right Side: Order summary breakdown container + coupon panel */}
        <div className="w-full lg:w-80 shrink-0 space-y-6">
          <div className="rounded-2xl border border-stone-250 bg-white p-5 space-y-5">
            <h3 className="font-display text-sm font-extrabold text-[#0d2a1c] border-b border-stone-100 pb-3 uppercase tracking-wide">
              Order Cost Breakdowns
            </h3>

            {/* Promo Code Input panel */}
            {checkoutStep < 3 && (
              <div className="space-y-2 border-b border-stone-100 pb-4">
                <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest font-sans">
                  Have Promo coupon?
                </label>
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="e.g. AGRI40"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full h-9 rounded-xl border border-stone-200 bg-stone-50 pl-8 pr-2 text-xs font-bold text-stone-850 uppercase outline-none focus:border-emerald-500"
                    />
                    <Tag className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-stone-400" />
                  </div>
                  
                  <button
                    onClick={() => handleApplyPromo(promoCode)}
                    className="h-9 rounded-xl bg-stone-900 hover:bg-stone-850 text-xs font-extrabold text-white px-3 cursor-pointer"
                  >
                    Apply
                  </button>
                </div>

                {applyPromoError && (
                  <p className="text-[10px] text-red-500 font-semibold flex items-center space-x-1 mt-1">
                    <AlertCircle className="h-3.5 w-3.5 text-red-500 shrink-0" />
                    <span>{applyPromoError}</span>
                  </p>
                )}

                {applyPromoSuccess && (
                  <p className="text-[10px] text-emerald-600 font-bold flex items-center space-x-1 mt-1 pl-1">
                    <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>{applyPromoSuccess}</span>
                  </p>
                )}
                
                <div className="text-[9px] text-stone-400 font-medium pl-1 leading-tight">
                  💡 Hint: Enter <strong className="text-stone-700">AGRI40</strong> (40% OFF) or <strong className="text-stone-700">ORGANIC10</strong> (10% OFF).
                </div>
              </div>
            )}

            {/* Price Calculations rows */}
            <div className="space-y-2 text-xs font-sans">
              <div className="flex justify-between font-semibold text-stone-500">
                <span>Cart Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              
              {appliedDiscountPercent > 0 && (
                <div className="flex justify-between font-bold text-[#FF6F00]">
                  <span>Promo Discount ({appliedDiscountPercent}%)</span>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              {isB2B ? (
                <>
                  <div className="flex justify-between text-stone-500 font-mono text-[10.5px] pl-2">
                    <span>Central GST (CGST @ 2.5%)</span>
                    <span>₹{Math.round(genericGSTTax / 2).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-stone-500 font-mono text-[10.5px] pl-2">
                    <span>State GST (SGST @ 2.5%)</span>
                    <span>₹{(genericGSTTax - Math.round(genericGSTTax / 2)).toLocaleString('en-IN')}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between font-semibold text-stone-500">
                  <span>Agricultural GST Tax (5%)</span>
                  <span>₹{genericGSTTax.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between font-semibold text-stone-500 border-b border-stone-50 pb-2">
                <span>Heavy Transport Freight</span>
                <span>{transportCost === 0 ? 'FREE Bulk drop' : `₹${transportCost.toLocaleString('en-IN')}`}</span>
              </div>

              {isB2B && b2bCompanyName && b2bGstin && (
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200/50 text-[10px] text-emerald-950 font-sans space-y-0.5 mt-2 animate-fadeIn">
                  <span className="font-bold flex items-center space-x-1 uppercase text-emerald-800 tracking-wider">
                    <Building className="h-3 w-3 shrink-0" />
                    <span>B2B Invoice Enabled</span>
                  </span>
                  <p className="font-semibold">{b2bCompanyName}</p>
                  <p className="font-mono text-zinc-500 text-[9px] tracking-widest">{b2bGstin}</p>
                </div>
              )}

              <div className="flex justify-between text-base font-extrabold text-[#0d2a1c] pt-2 flex-wrap">
                <span>Payable Amount</span>
                <span>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* SSL protections, Prompt 7 trust seal indicators with multi-logo compliance icons */}
            <div className="rounded-xl bg-stone-50 p-3.5 text-[10.5px] text-stone-500 font-semibold leading-relaxed font-sans space-y-3 border border-stone-200">
              <div className="flex items-center space-x-2 text-[#0d2a1c] font-black uppercase tracking-wider text-[11px]">
                <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>PCI-DSS Secured Gateway</span>
              </div>
              <p className="text-[10px] text-stone-450 leading-normal font-medium">
                Your credentials are encrypted natively with 256-bit banking certificates. Fully compliant with modern security standards.
              </p>
              
              <div className="flex items-center space-x-2.5 pt-1 border-t border-stone-150/50">
                <span className="text-[8px] font-mono bg-zinc-200 text-zinc-700 px-1.5 py-0.5 rounded font-black tracking-widest uppercase">SSL CERT</span>
                <span className="text-[8px] font-mono bg-zinc-200 text-zinc-700 px-1.5 py-0.5 rounded font-black tracking-widest uppercase">RBI COMPLIANT</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
