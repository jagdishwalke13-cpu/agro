/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, ArrowRight, Sprout, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setView, showToast } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please provide a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    showToast('Signed up! Thank you for subscribing to AgriMart Newsletter.', 'success');
  };

  return (
    <footer className="bg-[#0B1A0B] border-t border-[#2E4D2E] text-[#A0AFA0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Brand & Intro */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-white cursor-pointer" onClick={() => setView('home')}>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#7CB342] text-[#0B1A0B]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="h-4.5 w-4.5"
                >
                  <path d="M12 22C12 22 20 18 20 12C20 6.5 15.5 2 12 2C8.5 2 4 6.5 4 12C4 18 12 22 12 22Z" />
                  <path d="M12 2V22" />
                </svg>
              </div>
              <span className="font-serif text-lg font-bold tracking-tight text-white">
                Agri<span className="text-[#E6B34B]">Mart</span>
              </span>
            </div>
            
            <p className="text-xs text-[#A0AFA0]/80 font-sans leading-relaxed">
              We connect local farmers and agriculturists to pristine inputs, seeds, eco-safe sprays, and bring certified organic produce direct to urban tables.
            </p>

            <div className="text-[10px] font-mono text-[#7CB342] font-semibold tracking-wider">
              LICENSED · ESTD 2026
            </div>
          </div>

          {/* Col 2: Useful links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#7CB342] mb-4 font-serif">
              Agri-Marketplace
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setView('catalog')} className="hover:text-[#7CB342] transition-colors cursor-pointer text-left">
                  Purchase Seeds
                </button>
              </li>
              <li>
                <button onClick={() => setView('catalog')} className="hover:text-[#7CB342] transition-colors cursor-pointer text-left">
                  Bio Fertilizers
                </button>
              </li>
              <li>
                <button onClick={() => setView('catalog')} className="hover:text-[#7CB342] transition-colors cursor-pointer text-left">
                  Farming Equipment
                </button>
              </li>
              <li>
                <button onClick={() => setView('catalog')} className="hover:text-[#7CB342] transition-colors cursor-pointer text-left">
                  Crops & Produce
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#7CB342] mb-4 font-serif">
              Company Info
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setView('about')} className="hover:text-[#7CB342] transition-colors cursor-pointer text-left">
                  About Our Founders
                </button>
              </li>
              <li>
                <button onClick={() => setView('contact')} className="hover:text-[#7CB342] transition-colors cursor-pointer text-left">
                  Get in Touch
                </button>
              </li>
              <li>
                <span className="text-[#A0AFA0]/40 cursor-not-allowed text-left">
                  Terms & Conditions
                </span>
              </li>
              <li>
                <span className="text-[#A0AFA0]/40 cursor-not-allowed text-left">
                  Privacy Policy Setups
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#7CB342] mb-4 font-serif">
              Agrarian Newsletters
            </h4>
            <p className="text-xs text-[#A0AFA0]/80 font-sans leading-relaxed">
              Subscribe to gather market rates, organic farming insights, and weekly stock updates.
            </p>
            
            {subscribed ? (
              <div className="p-3.5 rounded-lg bg-[#1A2E1A] border border-[#2E4D2E] text-[#7CB342] text-xs font-bold">
                ✓ Check your inbox for crop schedules!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative mt-2">
                <input
                  type="email"
                  placeholder="Farmer or Buyer email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 rounded-full border border-[#2E4D2E] bg-[#1A2E1A] pl-4 pr-10 text-xs font-medium text-[#E0E7E0] outline-none transition-all placeholder:text-[#A0AFA0]/40 focus:border-[#7CB342]"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#7CB342] text-[#0B1A0B] shadow hover:bg-[#8ec352] transition-colors"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Site Credits & copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap justify-between items-center text-xs text-[#A0AFA0]/60">
          <p>© 2026 AgriMart E-Commerce Inc. All rights reserved.</p>
          <p className="flex items-center space-x-1 font-semibold text-[#7CB342]">
            <span>Powered with pure agriculture organic tech</span>
            <Heart className="h-3 w-3 fill-red-400 text-red-500 animate-pulse" />
            <span>directly for Farmers.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
