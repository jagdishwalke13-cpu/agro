/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { Landmark, Users, BarChart3, Star, Heart, Sprout } from 'lucide-react';

export const AboutScreen: React.FC = () => {
  const { setView } = useApp();

  const STATS = [
    { value: '45,000+', label: 'Registered Rural Farmers' },
    { value: '180+', label: 'Village Co-Op Warehouses' },
    { value: '0%', label: 'Middleman Commission Cuts' },
    { value: '5★ Rated', label: 'Certified Germination Stocks' }
  ];

  const TEAM = [
    {
      name: 'Dr. Ramesh Chandel',
      role: 'Chief Agronomy Consultant',
      org: 'IARI Fellow, 20+ Years Field Experience',
      avatar: 'RC'
    },
    {
      name: 'Karanvir Sahota',
      role: 'Founding Director & Rural Lead',
      org: 'Fourth Generation Organic Grain Grower',
      avatar: 'KS'
    },
    {
      name: 'Meenakshi Iyer',
      role: 'Head of Quality Certifications',
      org: 'National Bio-Standards Laboratory Lead',
      avatar: 'MI'
    }
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 font-sans leading-normal">
      
      {/* Narrative Hero telling */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="inline-flex items-center space-x-1 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold tracking-widest text-emerald-800 uppercase">
          🌿 Our Sacred Soil Heritage
        </span>
        <h1 className="font-display text-4xl font-extrabold text-[#0d2a1c] tracking-tight leading-tight">
          Pioneering Fair Agri-Tech Trade Directly with Local Growers
        </h1>
        <p className="text-xs text-stone-550 leading-relaxed text-slate-650 max-w-2xl mx-auto">
          Established in 2026, AgriMart was forged with a single sacred mandate: to bypass exploitative third-tier intermediaries and provide non-hybrid High Yield inputs directly to rural growers while delivering certified fresh harvests to urban consumers.
        </p>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {STATS.map((stat, i) => (
          <div key={i} className="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-xs">
            <span className="block font-display text-2xl sm:text-3xl font-extrabold text-[#0d2a1c] select-none">{stat.value}</span>
            <span className="block text-[11px] font-bold text-stone-400 mt-1 uppercase tracking-wide">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Structured Mission grid */}
      <div className="flex flex-col md:flex-row gap-10 items-center mb-20">
        <div className="w-full md:w-1/2 overflow-hidden rounded-3xl aspect-video border border-stone-200">
          <img 
            src="/images/cotton_seeds.png" 
            alt="Young farmer tilling rich brown loam soil" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="w-full md:w-1/2 space-y-6">
          <h2 className="font-display text-2xl font-extrabold text-[#0d2a1c] tracking-tight">
            Our Mission: Championing the Backyard Farmer
          </h2>
          
          <p className="text-xs text-stone-500 leading-relaxed font-sans font-medium">
            Traditional supply structures force independent farming families to purchase inputs at heavily inflated market rates, with no guarantees of seed germination. We work hand-in-hand with agricultural scientists to grade soils and package non-hybrid seed lots.
          </p>

          <div className="space-y-4 font-sans text-xs font-semibold text-stone-700">
            <div className="flex items-start space-x-3">
              <div className="flex h-6.5 w-6.5 bg-emerald-50 text-emerald-800 border items-center justify-center rounded-lg mt-0.5 shrink-0">
                <Sprout className="h-3.5 w-3.5" />
              </div>
              <p className="leading-relaxed">Vacuum-sealed, low-moisture certified germinating seeds for premium crop cycles.</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex h-6.5 w-6.5 bg-emerald-50 text-emerald-800 border items-center justify-center rounded-lg mt-0.5 shrink-0">
                <Landmark className="h-3.5 w-3.5" />
              </div>
              <p className="leading-relaxed">Direct digital bank settlements protecting women-led self help cooperatives.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Founders/Team grid */}
      <div className="border-t border-stone-250 pt-16">
        <div className="text-center mb-10">
          <h3 className="font-display text-xl font-extrabold text-[#0d2a1c] tracking-tight">
            Meet Our Agricultural Panel & Board Members
          </h3>
          <p className="text-xs text-stone-400 font-sans mt-0.5">Combining laboratory agronomy with generations of deep native soil wisdom.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM.map((member, i) => (
            <div key={i} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs relative flex flex-col items-center text-center">
              {/* Profile Avatar Placeholder badge */}
              <div className="h-16 w-16 rounded-full bg-emerald-50 border border-emerald-500/20 text-emerald-700 flex items-center justify-center font-display font-extrabold text-lg mb-4 select-none">
                {member.avatar}
              </div>

              <h4 className="text-sm font-extrabold text-stone-900">{member.name}</h4>
              <p className={`text-[10px] font-bold text-emerald-600 font-sans uppercase mt-0.5 tracking-widest`}>{member.role}</p>
              
              <p className="text-xs text-stone-400 font-sans font-medium mt-3.5 max-w-xs">
                {member.org}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Conversion CTA Footer */}
      <div className="rounded-3xl bg-[#0b1f14] text-white p-8 sm:p-12 text-center mt-20 space-y-4 font-sans">
        <h3 className="font-display text-2xl font-extrabold text-emerald-50 leading-tight">
          Are you an organic grower or supply cooperative buyer?
        </h3>
        <p className="text-xs text-emerald-100/60 leading-relaxed max-w-xl mx-auto font-medium">
          Whether you sell wholesale pesticide-free harvests or buy vacuum-packet cotton seeds, we have custom tools to secure direct deals under fair prices.
        </p>
        <button
          onClick={() => setView('catalog')}
          className="mt-4 rounded-full bg-emerald-600 hover:bg-emerald-500 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-emerald-950/40 transition-all cursor-pointer inline-block"
        >
          Explore Marketplace Supplies
        </button>
      </div>

    </section>
  );
};
