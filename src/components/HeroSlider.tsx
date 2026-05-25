/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight, Sprout, ArrowRight } from 'lucide-react';

interface Slide {
  image: string;
  tag: string;
  title: string;
  subtitle: string;
  actionText: string;
}

const SLIDES: Slide[] = [
  {
    image: '/images/hero_machinery.png',
    tag: 'B2B Heavy Machinery Systems',
    title: 'Next-Gen Agri Power: Tractors & Heavy Harvesters',
    subtitle: 'Maximize yield with elite direct diesel-drive 50HP+ utility workhorses, walk-behind commercial tillers, and orchard axial spray-blowers.',
    actionText: 'Explore Heavy Machinery'
  },
  {
    image: '/images/hero_cropcare.png',
    tag: 'Advanced Chemical & Bio NPK Solutions',
    title: 'Chelated Soluble Formulas & Crop Defenders',
    subtitle: 'High-purity liquid concentrates, buffered micronutrients (Zn/Fe), and pure cold-pressed botanical neem insecticides.',
    actionText: 'Shop Fertilizers & Crop Care'
  },
  {
    image: '/images/hero_irrigation.png',
    tag: 'Smart IoT Irrigation & Solenoids',
    title: 'Automate Water Schedules via Smartphone App',
    subtitle: 'State-of-the-art agricultural WiFi computer nodes, 24-zone automatic valve timers, and professional grade drip manifold lines.',
    actionText: 'Schedule Drip Watering'
  }
];

export const HeroSlider: React.FC = () => {
  const { setView } = useApp();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  return (
    <section className="relative w-full h-[540px] max-md:h-[460px] overflow-hidden bg-stone-900 group">
      {SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background image & deep elegant gradient vignette overlays */}
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent z-15"></div>
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover transition-transform duration-10000 ease-out ${
              index === current ? 'scale-105' : 'scale-100'
            }`}
          />

          {/* Banner message elements */}
          <div className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
            <div className="max-w-2xl text-left">
              {/* Premium Top Line Spud Badge */}
              <div className="inline-flex items-center space-x-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-emerald-300 backdrop-blur-sm">
                <Sprout className="h-3 w-3 animate-pulse text-emerald-400" />
                <span>{slide.tag}</span>
              </div>
              
              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {slide.title}
              </h1>
              
              <p className="mt-3.5 text-sm sm:text-base text-stone-200/90 max-w-xl font-medium tracking-wide">
                {slide.subtitle}
              </p>

              <div className="mt-6 sm:mt-8 flex flex-wrap gap-4">
                <button
                  onClick={() => setView('catalog')}
                  className="inline-flex cursor-pointer items-center space-x-2 rounded-full bg-emerald-600 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-emerald-950/35 hover:bg-emerald-500 hover:shadow-emerald-500/20 active:scale-95 transition-all"
                  id={`hero-shop-btn-${index}`}
                >
                  <span>{slide.actionText}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Manual Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-25 opacity-0 group-hover:opacity-100 hover:scale-105 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 border border-white/20 text-white backdrop-blur-md transition-all cursor-pointer"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-25 opacity-0 group-hover:opacity-100 hover:scale-105 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 border border-white/20 text-white backdrop-blur-md transition-all cursor-pointer"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-25 flex space-x-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
              i === current ? 'w-8 bg-emerald-500' : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
