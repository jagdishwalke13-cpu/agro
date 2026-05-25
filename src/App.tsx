/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { HomeScreen } from './components/HomeScreen';
import { Footer } from './components/Footer';
import { CatalogScreen } from './components/CatalogScreen';
import { ProductDetailScreen } from './components/ProductDetailScreen';
import { CartCheckoutScreen } from './components/CartCheckoutScreen';
import { AuthScreen } from './components/AuthScreen';
import { OrderSuccessScreen } from './components/OrderSuccessScreen';
import { AboutScreen } from './components/AboutScreen';
import { ContactScreen } from './components/ContactScreen';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { AccountDashboardScreen } from './components/AccountDashboardScreen';
import { AlertCircle, CheckCircle, Info, Landmark, Sprout, ArrowRightLeft } from 'lucide-react';

function NavigationRouter() {
  const { currentView, setView, toast, clearToast, userSession } = useApp();
  const [showSplash, setShowSplash] = useState(true);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);

  // Scroll to top on route change to support clean transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#0B1A0B] text-[#E0E7E0] selection:bg-[#7CB342]/30 relative overflow-hidden">
      {/* Immersive UI Global Ambient Glow Nodes */}
      <div className="absolute top-[-200px] right-[-100px] w-[500px] h-[500px] bg-[#1B3D1B] rounded-full blur-[150px] opacity-40 pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] left-[-150px] w-[500px] h-[500px] bg-[#2E4D2E] rounded-full blur-[180px] opacity-30 pointer-events-none z-0"></div>
      
      <div className="relative z-10">
        {/* Sticky Header Navbar */}
        <Navbar />

        {/* Global Floating Toast Alert Badge */}
        {toast && (
          <div className="fixed top-20 right-4 z-50 flex items-center space-x-3.5 rounded-2xl border border-[#2E4D2E] bg-[#132813]/90 p-4 shadow-2xl max-w-sm animate-fadeIn backdrop-blur-md">
            <div className="shrink-0">
              {toast.type === 'success' ? (
                <CheckCircle className="h-5 w-5 text-[#7CB342]" />
              ) : toast.type === 'error' ? (
                <AlertCircle className="h-5 w-5 text-red-400" />
              ) : (
                <Info className="h-5 w-5 text-[#E6B34B] animate-pulse" />
              )}
            </div>
            
            <div className="flex-1 min-w-0 pr-2">
              <p className="text-xs font-bold text-[#E0E7E0] font-sans tracking-wide">
                {toast.message}
              </p>
            </div>

            <button
              onClick={clearToast}
              className="text-[10px] font-bold text-[#A0AFA0] hover:text-[#7CB342] uppercase font-mono cursor-pointer shrink-0"
            >
              CLOSE
            </button>
          </div>
        )}

        {/* Main Routing Screen views */}
        <main className="flex-1">
          {currentView === 'home' && (
            <HomeScreen />
          )}

          {currentView === 'catalog' && (
            <div className="fade-in">
              <CatalogScreen onQuickView={(id) => setQuickViewProductId(id)} />
            </div>
          )}

          {currentView === 'product-details' && (
            <div className="fade-in">
              <ProductDetailScreen />
            </div>
          )}

          {currentView === 'cart-checkout' && (
            <div className="fade-in">
              <CartCheckoutScreen />
            </div>
          )}

          {currentView === 'auth' && (
            <div className="fade-in">
              <AuthScreen />
            </div>
          )}

          {currentView === 'about' && (
            <div className="fade-in">
              <AboutScreen />
            </div>
          )}

          {currentView === 'contact' && (
            <div className="fade-in">
              <ContactScreen />
            </div>
          )}

          {currentView === 'success' && (
            <div className="fade-in">
              <OrderSuccessScreen />
            </div>
          )}

          {currentView === 'orders' && (
            <div className="fade-in">
              <AccountDashboardScreen />
            </div>
          )}
        </main>
      </div>

      {/* Footer copyright and Newsletters block */}
      {currentView !== 'home' && <Footer />}

      {/* Global Quick View Lightbox Details Modal */}
      {quickViewProductId && (
        <ProductQuickViewModal
          productId={quickViewProductId}
          onClose={() => setQuickViewProductId(null)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationRouter />
    </AppProvider>
  );
}
