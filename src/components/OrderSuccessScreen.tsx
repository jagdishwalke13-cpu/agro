/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Check, 
  Truck, 
  Box, 
  Compass, 
  RefreshCw, 
  ShoppingBag, 
  Play, 
  PlaySquare, 
  FileText, 
  Printer, 
  Download, 
  X, 
  Building 
} from 'lucide-react';

export const OrderSuccessScreen: React.FC = () => {
  const { activeOrder, setView, showToast } = useApp();
  const [trackerStep, setTrackerStep] = useState<1 | 2 | 3 | 4>(2);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  // Fallback defaults
  const orderDetails = activeOrder || {
    id: `AGRI-OD-${Math.floor(100000 + Math.random() * 900000)}`,
    total: 35000,
    address: {
      fullName: 'Baldev Singh Union',
      addressLine1: 'Village Block 14, Farm Field road',
      addressLine2: 'Near Amritsar Cooperative Grain Silos',
      city: 'Amritsar',
      state: 'Punjab',
      zipCode: '143001'
    },
    deliveryMethod: 'standard',
    paymentMethod: 'emi'
  };

  const handleManualTrackRefresh = () => {
    setTrackerStep(prev => (prev === 4 ? 1 : (prev + 1) as any));
    showToast('Refreshing satellite crop container logs...', 'success');
  };

  // Tax breakdowns for printable invoice
  const invSubtotal = Math.round(orderDetails.total / 1.05);
  const cgst = Math.round((orderDetails.total - invSubtotal) / 2);
  const sgst = (orderDetails.total - invSubtotal) - cgst;

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center font-sans leading-normal">
      
      {/* Cinematic animated checkmark with pulse effects */}
      <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-50 border border-emerald-500/20 text-emerald-600 mb-6 font-display animate-pulse">
        <div className="h-16 w-16 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-105 transition-transform">
          <Check className="h-9 w-9 text-white stroke-[3.5] animate-scaleIn" />
        </div>
        <div className="absolute -inset-2.5 rounded-full border border-emerald-500/20 animate-ping opacity-70"></div>
      </div>

      <h1 className="font-display text-3xl font-black text-[#0d2a1c] tracking-tight">
        Order Securely Dispatched!
      </h1>
      <p className="text-xs text-stone-500 mt-2 max-w-md mx-auto">
        Your high-BHP machinery and agro-inputs are authorized correctly. Dispatching village ground logistics drop.
      </p>

      {/* Interactive Actions Panel */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Track Shipping Button */}
        <button
          onClick={() => {
            handleManualTrackRefresh();
            showToast('Initializing secure satellite GPS tracking feed...', 'info');
          }}
          className="flex items-center justify-center space-x-2.5 p-4 rounded-2xl bg-white border border-stone-200 hover:border-emerald-600 text-stone-850 hover:text-emerald-900 transition-all font-bold text-xs uppercase tracking-wider shadow-sm hover:shadow cursor-pointer"
        >
          <Truck className="h-5 w-5 text-emerald-600" />
          <span>Track Machinery Shipping</span>
        </button>

        {/* Download Invoice Button */}
        <button
          onClick={() => setShowInvoiceModal(true)}
          className="flex items-center justify-center space-x-2.5 p-4 rounded-2xl bg-white border border-stone-200 hover:border-emerald-600 text-stone-850 hover:text-emerald-900 transition-all font-bold text-xs uppercase tracking-wider shadow-sm hover:shadow cursor-pointer"
        >
          <FileText className="h-5 w-5 text-[#FF6F00]" />
          <span>Download GST Tax Invoice</span>
        </button>
      </div>

      {/* Primary Details Box */}
      <div className="mt-6 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm text-left space-y-6">
        
        {/* ID parameters */}
        <div className="flex flex-wrap items-center justify-between border-b border-stone-150 pb-4 gap-2">
          <div>
            <span className="text-[10px] font-bold text-stone-450 uppercase tracking-widest block font-sans">Krishi Cargo ID</span>
            <span className="text-sm font-extrabold text-stone-900 font-mono">{orderDetails.id}</span>
          </div>
          <div className="text-right max-sm:text-left">
            <span className="text-[10px] font-bold text-stone-450 uppercase tracking-widest block font-sans">Payment Mode</span>
            <span className="text-xs font-bold text-emerald-850 capitalize bg-emerald-50 border border-emerald-100/50 px-3 py-0.5 rounded-full inline-block mt-0.5">
              {orderDetails.paymentMethod.replace('-', ' ')}
            </span>
          </div>
        </div>

        {/* Satellites logistics tracker */}
        <div className="py-2.5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xs font-black text-[#0d2a1c] uppercase tracking-widest font-sans flex items-center space-x-1.5">
              <Compass className="h-4.5 w-4.5 text-emerald-600 animate-spin" />
              <span>LOGISTICS CONTAINER SATELLITE DISPATCH</span>
            </h3>
            <button
              onClick={handleManualTrackRefresh}
              className="text-[10px] font-bold text-emerald-700 hover:text-emerald-500 inline-flex items-center space-x-1 cursor-pointer uppercase font-mono bg-stone-50 border border-stone-200 px-2 py-1 rounded transition-colors"
            >
              <RefreshCw className="h-2.5 w-2.5" />
              <span>Simulate Next Step</span>
            </button>
          </div>

          {/* Stepper tracking indicators */}
          <div className="relative flex justify-between font-sans text-stone-400 text-[11px] font-bold select-none">
            <div className="absolute top-2.5 left-2 right-2 h-[2px] bg-stone-100 z-0">
              <div 
                className="bg-emerald-600 h-full transition-all duration-500" 
                style={{ width: `${((trackerStep - 1) / 3) * 100}%` }}
              />
            </div>

            {/* Step 1 */}
            <div className="relative z-10 flex flex-col items-center">
              <div className={`h-6.5 w-6.5 rounded-full font-bold flex items-center justify-center text-[10px] border shadow-xs transition-colors ${
                trackerStep >= 1 ? 'bg-[#0d2a1c] border-[#0d2a1c] text-white' : 'bg-white border-stone-250 text-stone-400'
              }`}>
                1
              </div>
              <span className="mt-2 text-[9.5px] uppercase font-mono text-center max-sm:hidden">Authorized</span>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 flex flex-col items-center">
              <div className={`h-6.5 w-6.5 rounded-full font-bold flex items-center justify-center text-[10px] border shadow-xs transition-colors ${
                trackerStep >= 2 ? 'bg-[#0d2a1c] border-[#0d2a1c] text-white' : 'bg-white border-stone-250 text-stone-400'
              }`}>
                2
              </div>
              <span className="mt-2 text-[9.5px] uppercase font-mono text-center max-sm:hidden">Packing Cargo</span>
            </div>

            {/* Step 3 */}
            <div className="relative z-10 flex flex-col items-center">
              <div className={`h-6.5 w-6.5 rounded-full font-bold flex items-center justify-center text-[10px] border shadow-xs transition-colors ${
                trackerStep >= 3 ? 'bg-[#0d2a1c] border-[#0d2a1c] text-white' : 'bg-white border-stone-250 text-stone-400'
              }`}>
                3
              </div>
              <span className="mt-2 text-[9.5px] uppercase font-mono text-center max-sm:hidden">On Cargo Truck</span>
            </div>

            {/* Step 4 */}
            <div className="relative z-10 flex flex-col items-center">
              <div className={`h-6.5 w-6.5 rounded-full font-bold flex items-center justify-center text-[10px] border shadow-xs transition-colors ${
                trackerStep === 4 ? 'bg-[#0d2a1c] border-[#0d2a1c] text-white' : 'bg-white border-stone-250 text-stone-400'
              }`}>
                4
              </div>
              <span className="mt-2 text-[9.5px] uppercase font-mono text-center max-sm:hidden">Arrived Drop</span>
            </div>
          </div>

          <div className="text-center text-[11px] font-semibold text-emerald-855 bg-emerald-50/55 rounded-xl p-3 border border-emerald-100/35 mt-6 font-sans">
            🔔 Tracker: {
              trackerStep === 1 ? 'Order logistics logged successfully and payload allocated.' :
              trackerStep === 2 ? 'Krishi team has vacuum sealed seeds & prepared heavy machinery mechanics check.' :
              trackerStep === 3 ? 'Supply cargo loaded and weighed correctly onto AgriMart certified freight carriers.' :
              'Transport container dispatched directly to your designated homestead drop landmark!'
            }
          </div>
        </div>

        {/* Address summary column */}
        <div className="border-t border-stone-150 pt-5 font-sans">
          <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block mb-1.5">Shipping Drop Boundary</h4>
          <p className="text-xs font-bold text-stone-900">{orderDetails.address.fullName}</p>
          <p className="text-xs text-stone-500 mt-1 leading-relaxed">
            {orderDetails.address.addressLine1}, {orderDetails.address.addressLine2 ? `${orderDetails.address.addressLine2}, ` : ''}{orderDetails.address.city}, {orderDetails.address.state} - {orderDetails.address.zipCode}
          </p>
        </div>

        {/* Total Cost row */}
        <div className="border-t border-stone-150 pt-5 flex items-center justify-between text-xs font-bold flex-wrap">
          <span className="text-stone-500 font-sans">Charged Net Payable Total</span>
          <span className="text-lg font-black text-[#0d2a1c]">₹{orderDetails.total.toLocaleString('en-IN')}</span>
        </div>
      </div>

      {/* Embedded Assembly Setup video widget */}
      <div className="mt-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm text-left space-y-4">
        <div className="flex items-center space-x-2">
          <PlaySquare className="h-5 w-5 text-[#FF6F00]" />
          <h3 className="font-display text-xs font-black text-[#0d2a1c] uppercase tracking-widest">
            Machinery Assembly & Crop Usage Tutorial
          </h3>
        </div>
        <p className="text-xs text-stone-500 leading-normal">
          Learn how to uncrate machinery components or dilute chelated water-soluble fertilizers safely from certified AgriMart engineers.
        </p>

        <div className="relative aspect-video rounded-2xl overflow-hidden bg-stone-900 shadow-xl group">
          {isPlayingVideo ? (
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
              title="AgriMart Setup Video Walkthrough"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white bg-gradient-to-t from-black/80 via-black/40 to-black/15">
              <img 
                src="/images/direct_trade.png" 
                alt="Agri Setup placeholder" 
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 transition-transform duration-300 group-hover:scale-102"
              />
              <button 
                onClick={() => setIsPlayingVideo(true)}
                className="h-14 w-14 rounded-full bg-[#FF6F00] hover:bg-amber-500 text-black shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer z-10"
              >
                <Play className="h-6 w-6 fill-current text-black stroke-[3.5] ml-1" />
              </button>
              <span className="text-xs font-black uppercase mt-3 tracking-widest bg-black/60 px-4 py-1.5 rounded-full border border-white/10 z-10">
                Play Guided Tutorial
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation shortcuts */}
      <div className="mt-10 flex flex-wrap justify-center gap-4.5 font-sans">
        <button
          onClick={() => setView('catalog')}
          className="inline-flex h-11 cursor-pointer items-center justify-center space-x-2 rounded-full border border-stone-250 bg-white px-6 text-xs font-bold uppercase tracking-widest text-stone-750 hover:border-emerald-600 hover:text-emerald-990 hover:bg-stone-50 transition-all shadow-sm"
        >
          <ShoppingBag className="h-4.5 w-4.5" />
          <span>Shop More Cargo</span>
        </button>
        <button
          onClick={() => setView('home')}
          className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-[#0d2a1c] hover:bg-[#123624] px-6 text-xs font-bold uppercase tracking-widest text-white shadow-md active:scale-95 transition-all"
        >
          Return to Hub Portal
        </button>
      </div>

      {/* B2B PRINTABLE TAX INVOICE OVERLAY MODAL */}
      {showInvoiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="relative w-full max-w-2xl max-h-[90vh] bg-white rounded-3xl overflow-hidden flex flex-col shadow-2xl animate-scaleIn">
            
            {/* Headers action toolbar */}
            <div className="p-4 bg-stone-100 border-b border-stone-200 flex items-center justify-between">
              <span className="text-xs font-black text-stone-700 tracking-wider uppercase font-mono flex items-center space-x-1.5">
                <FileText className="h-4 w-4 text-emerald-700" />
                <span>GST Tax Invoice Evaluator</span>
              </span>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => window.print()}
                  className="rounded-lg bg-stone-900 text-white px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-wider flex items-center space-x-1 cursor-pointer hover:bg-stone-850"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print</span>
                </button>
                <button 
                  onClick={() => setShowInvoiceModal(false)}
                  className="rounded-lg p-1.5 bg-stone-200 hover:bg-stone-300 text-stone-600 cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Printable Invoice content scrolling area */}
            <div className="p-8 overflow-y-auto text-left space-y-8 text-xs font-sans text-stone-800" id="agrimart-printable-invoice">
              
              {/* Invoice Logo brand segment */}
              <div className="flex justify-between items-start border-b border-stone-150 pb-5">
                <div>
                  <h2 className="text-xl font-black text-emerald-900 tracking-tight flex items-center space-x-1">
                    <Building className="h-5.5 w-5.5 text-emerald-700 mr-1 shrink-0" />
                    <span>AGRIMART LTD</span>
                  </h2>
                  <p className="text-[10px] text-stone-400 font-semibold mt-1">Authorized Heavy Agri-Tech & High-Yield Input Supplier</p>
                  <p className="text-[9.5px] text-stone-450 font-mono mt-0.5">Corporate Office: Sector 5, Agri-Park, Chandigarh - 160017</p>
                  <p className="text-[9.5px] text-stone-450 font-mono">CIN: L01111CH2026PLC009890 · support@agrimart.com</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-black border border-stone-250 rounded px-2.5 py-1 inline-block uppercase bg-stone-50">TAX INVOICE</span>
                  <p className="text-[10.5px] text-stone-900 font-mono font-extrabold mt-2">Inv No: AM-{orderDetails.id.replace('AGRI-OD-', '')}</p>
                  <p className="text-[10px] text-stone-450 font-mono mt-0.5">Tax Date: {new Date().toLocaleDateString('en-IN')}</p>
                </div>
              </div>

              {/* Bill to address parameters */}
              <div className="grid grid-cols-2 gap-6 pb-2">
                <div>
                  <h4 className="text-[10.5px] font-black uppercase text-stone-400 tracking-widest mb-1.5">Seller (AgriMart Hub)</h4>
                  <p className="font-bold text-stone-900">AgriMart Logistics Terminal Chandigarh</p>
                  <p className="text-stone-500 text-[11px] leading-relaxed mt-0.5">State Warehouse No 4, bypass Road Chandigarh Punjab - 160010</p>
                  <p className="font-mono text-stone-450 text-[10px] mt-1.5">GSTIN: 03AAGCA4929M1Z9 (Punjab)</p>
                </div>
                <div>
                  <h4 className="text-[10.5px] font-black uppercase text-stone-400 tracking-widest mb-1.5">Consignee (Bill To Customer)</h4>
                  <p className="font-extrabold text-[#0d2a1c] uppercase">{orderDetails.address.fullName}</p>
                  <p className="text-stone-500 text-[11px] leading-relaxed mt-0.5">
                    {orderDetails.address.addressLine1}, {orderDetails.address.addressLine2 ? `${orderDetails.address.addressLine2}, ` : ''}{orderDetails.address.city}, {orderDetails.address.state} - {orderDetails.address.zipCode}
                  </p>
                  <p className="text-stone-500 text-[11px]">Phone contacts: +91 98765 43210</p>
                  <p className="font-mono text-stone-450 text-[10px] mt-1.5 uppercase font-bold text-emerald-800">B2B TAX INVOICE ELIGIBLE</p>
                </div>
              </div>

              {/* Itemized Table */}
              <div className="border border-stone-200 rounded-2xl overflow-hidden bg-stone-50/50">
                <table className="w-full text-left font-sans text-xs border-collapse">
                  <thead>
                    <tr className="bg-stone-100/80 text-stone-700 border-b border-stone-200 text-[10px] font-bold uppercase tracking-wider font-mono">
                      <th className="p-3">Description of Supply Items</th>
                      <th className="p-3 font-mono text-center">HSN Code</th>
                      <th className="p-3 font-mono text-center">Rate</th>
                      <th className="p-3 font-mono text-center">Qty</th>
                      <th className="p-3 font-mono text-right">Amnt</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-stone-150 bg-white">
                      <td className="p-3">
                        <strong className="text-stone-900 block font-sans">AgriMart Certified Cargo Cargo Supplies</strong>
                        <span className="text-[10px] text-stone-400 mt-0.5 block">Custom industrial fertilizers & mechanical tillers</span>
                      </td>
                      <td className="p-3 font-mono text-center">3101</td>
                      <td className="p-3 font-mono text-center">₹{invSubtotal.toLocaleString('en-IN')}</td>
                      <td className="p-3 font-mono text-center">1 Unit</td>
                      <td className="p-3 font-mono text-right font-extrabold text-stone-900">₹{invSubtotal.toLocaleString('en-IN')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Taxation breakouts totals ledger */}
              <div className="flex justify-end pt-3">
                <div className="w-72 space-y-2 border-t border-stone-150 pt-3">
                  <div className="flex justify-between font-medium text-stone-500 font-sans">
                    <span>Taxable Subtotal (Assessed value)</span>
                    <span className="font-mono text-stone-900">₹{invSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between font-mono text-zinc-500 pr-1 text-[11px]">
                    <span>Central GST (CGST @ 2.5%)</span>
                    <span>₹{cgst.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between font-mono text-zinc-500 pr-1 text-[11px] pb-2 border-b border-stone-100">
                    <span>State GST (SGST @ 2.5%)</span>
                    <span>₹{sgst.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-[#0d2a1c] pt-1">
                    <span>Gross Invoice Total</span>
                    <span className="font-mono">₹{orderDetails.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Signatures segment */}
              <div className="flex justify-between items-end pt-12 border-t border-stone-150/60 mt-10">
                <div className="text-[10px] text-stone-400 leading-relaxed font-sans max-w-xs">
                  <p>1. Claim Inputs Tax Credit (ITC) securely using generated GST receipts.</p>
                  <p>2. Subject to Chandigarh Jurisdiction only.</p>
                  <p>3. Digitally generated on secure platform hubs.</p>
                </div>
                <div className="text-right select-none">
                  <div className="h-10 w-28 border border-emerald-600/20 bg-emerald-50/20 rounded-md flex items-center justify-center text-[10px] font-black text-emerald-800 uppercase tracking-widest font-mono mx-auto mb-1.5 rotate-3 shadow-inner">
                    AGRIMART STAMP
                  </div>
                  <span className="text-[9.5px] font-bold text-stone-400 uppercase tracking-widest block font-sans">Authorized signatory stamp</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
