/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { Sprout, HardHat, ShieldCheck, Sparkles, ChevronRight, Wrench, Droplets, Landmark } from 'lucide-react';

export const CategoriesGrid: React.FC = () => {
  const { setView, showToast } = useApp();

  const CATEGORY_ITEMS = [
    {
      id: 'machinery',
      name: 'Heavy Machinery',
      count: 'Tractors & Harvesters',
      color: 'bg-[#1A2E1A] text-[#7CB342] border-[#2E4D2E]',
      icon: HardHat,
      desc: 'High-BHP Tractors, Tillers & Heavy Harvesters'
    },
    {
      id: 'seeds',
      name: 'Power Tools & Motors',
      count: 'Ancillary Equipment',
      color: 'bg-[#1A2E1A] text-[#E6B34B] border-[#2E4D2E]',
      icon: Wrench,
      desc: 'Walk-Behind Tillers, Power Cutters & Pump Engines'
    },
    {
      id: 'fertilizers',
      name: 'Fertilizers (NPK)',
      count: 'Chemical & Bio Blends',
      color: 'bg-[#1A2E1A] text-[#7CB342] border-[#2E4D2E]',
      icon: Sparkles,
      desc: 'Premium Soluble NPK, Organic Compost & Rejuvenators'
    },
    {
      id: 'pesticides',
      name: 'Pesticides/Herbicides',
      count: 'Crop Care Sprays',
      color: 'bg-[#1A2E1A] text-[#7CB342] border-[#2E4D2E]',
      icon: ShieldCheck,
      desc: 'Cold-Pressed Botanical Neem Solutions & Bio-Pest Repellers'
    },
    {
      id: 'organic-produce',
      name: 'Smart Irrigation Tech',
      count: 'Automated Water Systems',
      color: 'bg-[#1A2E1A] text-[#E6B34B] border-[#2E4D2E]',
      icon: Droplets,
      desc: 'Multi-Zone WiFi Timers, Drip Manifolds & Solenoid Valves'
    }
  ];

  const handleCategorySelection = (categoryId: string) => {
    // We will save category preference if any in catalog screen
    setView('catalog');
    showToast(`Showing our complete catalog filtered by category: ${categoryId.toUpperCase()}`, 'info');
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 relative">
      <div className="flex items-end justify-between mb-8">
        <div>
          <span className="text-[10px] font-bold tracking-widest uppercase text-[#7CB342] font-sans">
            Guaranteed Quality Selection
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Browse Top Agri Categories
          </h2>
        </div>
        <button
          onClick={() => setView('catalog')}
          className="group hover:text-[#7CB342] inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-wider text-[#E0E7E0] transition-colors cursor-pointer"
        >
          <span>View All Supplies</span>
          <ChevronRight className="h-4 w-4 transform group-hover:translate-x-0.5 transition-transform text-[#7CB342]" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {CATEGORY_ITEMS.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.id}
              onClick={() => handleCategorySelection(item.id)}
              className="group cursor-pointer rounded-2xl border border-[#2E4D2E] bg-[#132813]/40 p-5 text-center transition-all hover:bg-[#132813] hover:border-[#7CB342] hover:shadow-2xl hover:shadow-[#0B1A0B]/50 hover:-translate-y-1"
              id={`cat-card-${item.id}`}
            >
              {/* Spherical Icon Container */}
              <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${item.color}`}>
                <IconComponent className="h-7 w-7" />
              </div>

              <h3 className="text-sm font-bold text-white group-hover:text-[#7CB342] transition-colors">
                {item.name}
              </h3>
              <p className="mt-1 text-[11px] font-medium text-[#A0AFA0] font-sans tracking-wide">
                {item.desc}
              </p>
              
              <div className="mt-4.5 inline-flex items-center space-x-1 rounded-full bg-[#1A2E1A] border border-[#2E4D2E] text-[#A0AFA0] group-hover:bg-[#7CB342] group-hover:text-[#0B1A0B] group-hover:border-[#7CB342] px-2.5 py-0.5 text-[9px] font-bold transition-all font-mono">
                <span>EXPLORE</span>
                <ChevronRight className="h-2.5 w-2.5" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
