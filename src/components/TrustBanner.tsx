/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Truck, Users, Leaf, ArrowUpRight } from 'lucide-react';

export const TrustBanner: React.FC = () => {
  const BADGES = [
    {
      icon: Leaf,
      title: '100% Clean Organic',
      desc: 'Zero harmful pesticide sprays or chemical coatings.'
    },
    {
      icon: Users,
      title: 'Direct From Farmers',
      desc: 'Empowers growers directly. No margins cut by middlemen.'
    },
    {
      icon: Truck,
      title: 'Rural Fast Delivery',
      desc: 'Expedited transport direct to villages or metro hubs.'
    },
    {
      icon: ShieldCheck,
      title: 'Bank Grade Payments',
      desc: '256-bit secure gateway protecting digital orders.'
    }
  ];

  return (
    <section className="bg-[#132813]/40 text-[#E0E7E0] py-12 border-y border-[#2E4D2E]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BADGES.map((badge, index) => {
            const IconComponent = badge.icon;
            return (
              <div 
                key={index} 
                className="flex items-start space-x-4 p-4 rounded-xl hover:bg-[#1A2E1A]/40 transition-colors"
              >
                {/* Visual Icon Halo */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#7CB342]/10 border border-[#7CB342]/20 text-[#7CB342]">
                  <IconComponent className="h-6 w-6" />
                </div>
                
                <div>
                  <h4 className="text-sm font-bold tracking-tight text-white font-serif">
                    {badge.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#A0AFA0]/80 leading-relaxed font-sans font-medium">
                    {badge.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
