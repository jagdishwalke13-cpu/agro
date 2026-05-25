/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Check, Send, Sparkles, MessageSquare } from 'lucide-react';

export const ContactScreen: React.FC = () => {
  const { showToast } = useApp();

  // Form inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('seeds-advice');
  const [message, setMessage] = useState('');

  // Form validated checks
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showToast('Please fill in all required feedback fields.', 'error');
      return;
    }

    setIsSubmitting(true);
    showToast('Transmitting feedback to agricultural sciences support desk...', 'info');

    // Simulate 1.2s API load as requested in Prompt 8 Contact specs
    setTimeout(() => {
      setIsSubmitting(false);

      // Trigger floating success toast notification
      showToast('Feedback submitted successfully! AgriMart experts will respond in 24 hours.', 'success');
      
      // Reset
      setName('');
      setEmail('');
      setSubject('seeds-advice');
      setMessage('');
    }, 1200);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 font-sans leading-normal">
      
      {/* Header breadcrumb titles */}
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
        <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest font-sans flex items-center justify-center space-x-1.5">
          <MessageSquare className="h-4.5 w-4.5 text-emerald-600" />
          <span>Village Grievance & Support Portal</span>
        </span>
        <h1 className="font-display text-3xl font-extrabold text-[#0d2a1c] tracking-tight mt-1">
          Connect Directly With Agronomy Consultants
        </h1>
        <p className="text-xs text-stone-400 font-sans">
          Have queries about soil tilling cycles, seed germination certificates, or cargo shipping? Ask us below.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* Left pane: Contacts info & Stylised GPS vector grid map mockup */}
        <div className="w-full lg:w-1/2 space-y-8 flex flex-col justify-between">
          
          <div className="space-y-6">
            <h3 className="font-display text-xl font-extrabold text-[#0d2a1c] tracking-tight">
              AgriMart Logistics & Science Yard
            </h3>
            
            <p className="text-xs text-stone-550 leading-relaxed max-w-md font-sans font-medium text-slate-650">
              Our central storage complex, quality inspection terminals, and agronomy research labs reside in Haryana, Punjab and Himachali border links for instant rural access.
            </p>

            {/* List block */}
            <div className="space-y-4 font-sans text-xs font-semibold text-stone-700">
              <div className="flex items-start space-x-3.5">
                <MapPin className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-stone-900 font-bold">Amritsar Central Yard Complex</strong>
                  <span className="block text-stone-450 mt-1 font-medium leading-relaxed font-sans">Shed No 29-C, Cooperative Grain Market Siding Road, Amritsar, Punjab - 143001</span>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 border-t border-stone-100 pt-3">
                <Phone className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-stone-900 font-bold">Grower Toll-Free Helpline Support</strong>
                  <span className="block text-stone-450 mt-1 font-mono tracking-widest font-bold text-emerald-800">1800-410-9922 (7 AM - 9 PM Daily)</span>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 border-t border-stone-100 pt-3">
                <Mail className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-stone-900 font-bold">Secure Mail Desk Office</strong>
                  <span className="block text-stone-450 mt-1 font-mono font-medium">support@agrimart-shield.org</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive CSS Vector Map Mockup representing village satellites coordinate pins */}
          <div className="rounded-3xl border border-stone-200 bg-emerald-950/5 p-4.5 space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-emerald-800 tracking-wider uppercase font-mono">📡 sat-nav gps pickup pins</span>
              <span className="rounded-md bg-emerald-600 px-2.5 py-0.5 text-[8px] font-bold text-white font-mono uppercase">ONLINE satellite link</span>
            </div>

            {/* The Visual coordinates canvas mapping mockups */}
            <div className="w-full h-44 rounded-2xl bg-[#07190f] overflow-hidden relative border border-emerald-900 flex items-center justify-center text-center select-none">
              
              {/* Simplistic stylized coordinate grid lines */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="absolute left-1/2 top-4 bottom-4 w-px border-l border-emerald-500/10 border-dashed" />
              <div className="absolute top-1/2 left-4 right-4 h-px border-t border-emerald-500/10 border-dashed" />

              {/* Verified satellite storage pins */}
              <div className="absolute top-1/3 left-1/4 group cursor-pointer" title="Haryana Grains storage Yard">
                <span className="absolute inline-flex h-4 w-4 rounded-full bg-emerald-400 opacity-60 animate-ping"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                <span className="absolute left-4 top-[-4px] text-[8px] font-bold text-emerald-300 uppercase tracking-widest font-mono select-none drop-shadow">HAR-YARD</span>
              </div>

              <div className="absolute top-1/2 left-2/3 group cursor-pointer" title="Himachal Orchard depot">
                <span className="absolute inline-flex h-4 w-4 rounded-full bg-orange-400 opacity-60 animate-ping"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-500"></span>
                <span className="absolute left-4 top-[-4px] text-[8px] font-bold text-orange-300 uppercase tracking-widest font-mono select-none drop-shadow">HIM-DEPOT</span>
              </div>

              <div className="relative text-emerald-100/30 text-xs font-bold leading-relaxed max-w-xs font-mono select-none pointer-events-none">
                📍 SAT_LOCATORS: [31.6339° N, 74.8723° E]
                <span className="block text-[10px] text-emerald-500/40 uppercase mt-0.5">Amritsar hub calibration accurate</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right pane: feedback submit form with interactive toast notifications (Prompt 8 Right side specs) */}
        <div className="w-full lg:w-1/2 rounded-3xl border border-stone-200 bg-white p-8 sm:p-10 shadow-sm">
          <div className="border-b border-stone-100 pb-4 mb-6">
            <h3 className="font-display text-lg font-extrabold text-[#0d2a1c] tracking-tight">
              Consultation Feedback Form
            </h3>
            <p className="text-xs text-stone-400 mt-1 font-sans">
              Write your grievances or seeds advice query. All entries are monitored by quality scientists.
            </p>
          </div>

          <form onSubmit={handleSubmitFeedback} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Your Full Name*</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-xs font-bold text-stone-800 outline-none focus:border-emerald-500 transition-all"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Your Email Address*</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. ramesh@farmgrows.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-xs font-bold text-stone-800 outline-none focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            {/* Subject Dropdown */}
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Advice Subject Dropdown Selection</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-bold text-stone-850 outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="seeds-advice">🌱 Sowing & Seed Germination Advice</option>
                <option value="soil-fertilizer">🧪 Bio-Fertilizer / NPK soil dosage recommendations</option>
                <option value="pesticides-safeguard">🛡️ Chemical-free biological pest control sprays</option>
                <option value="farmer-supply">🌾 Joining as agricultural Seller / Farm Cooperative</option>
                <option value="order-cargo">🚛 Delivery Cargo Tracking & Inter-State transport delays</option>
              </select>
            </div>

            {/* Message Text Area */}
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1 font-sans">Message Detail / Grievance Grips*</label>
              <textarea
                required
                rows={4}
                placeholder="Include your moisture test percentages, local soil type (loam/sandy), or previous seed crop order numbers..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-xs font-bold text-stone-800 outline-none focus:border-emerald-500 transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-stone-200 font-bold uppercase tracking-widest text-white text-xs shadow-md shadow-emerald-50 transition-all flex items-center justify-center space-x-2 cursor-pointer active:scale-99"
              id="feedback-submit-btn"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Transmitting Feedback...</span>
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  <span>Submit Secure Feedback</span>
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};
