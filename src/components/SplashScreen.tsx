/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'intro' | 'fade-out'>('intro');

  useEffect(() => {
    // Show splash for 2.2 seconds, then transition with 300ms fade-out (totals exact 2.5s)
    const holdTimer = setTimeout(() => {
      setStage('fade-out');
    }, 2200);

    const finishTimer = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d2a1c] text-neutral-100 transition-opacity duration-300 ease-in-out ${
        stage === 'fade-out' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center max-w-sm px-6 text-center">
        {/* Growing Leaf / Sprout Logo Badge */}
        <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-950/80 border border-emerald-500/30 shadow-2xl animate-bounce">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-12 w-12 text-emerald-400"
          >
            <path d="M12 22C12 22 20 18 20 12C20 6.5 15.5 2 12 2C8.5 2 4 6.5 4 12C4 18 12 22 12 22Z" />
            <path d="M12 2V22" />
            <path d="M12 12C12 12 15 10 17 11" />
            <path d="M12 16C12 16 8 14 6 15" />
            <path d="M12 8C12 8 16 6 18 7" />
          </svg>
          {/* Subtle surrounding ring pulses */}
          <div className="absolute -inset-2 rounded-full border border-emerald-500/20 animate-ping opacity-60"></div>
        </div>

        {/* Brand Name with smooth letter tracking scaling up */}
        <h1 className="font-display text-4xl font-bold tracking-widest text-emerald-50 max-sm:text-3xl">
          AGRI<span className="text-emerald-400">MART</span>
        </h1>
        
        {/* Authentic micro subtitle */}
        <p className="mt-2 text-sm text-emerald-200/60 font-medium tracking-widest uppercase font-sans">
          Cultivating Quality · Direct to Doorstep
        </p>

        {/* Sleek Minimal Progress Loading Bar */}
        <div className="absolute -bottom-24 w-48 overflow-hidden h-1.5 rounded-full bg-emerald-950/60 border border-emerald-900/40">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 to-green-300 rounded-full transition-all duration-2000 ease-out" 
            style={{ 
              width: stage === 'intro' ? '100%' : '100%',
              animation: 'progressFill 2.2s ease-out forwards'
            }}
          />
        </div>
      </div>

      {/* Embedded animation keyframe helper so we do not clutter standard css */}
      <style>{`
        @keyframes progressFill {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};
