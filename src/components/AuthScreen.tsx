/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { ShieldCheck, Flame, Check, AlertCircle, Phone, Mail, Key, User } from 'lucide-react';

export const AuthScreen: React.FC = () => {
  const { loginUser, signupUser, setView, showToast, userSession } = useApp();
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [selectedRole, setSelectedRole] = useState<UserRole>('buyer');

  // Form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpCount, setOtpCount] = useState(0);

  // Validation States
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Countdown timer for OTP
  useEffect(() => {
    if (otpCount > 0) {
      const timer = setTimeout(() => setOtpCount(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [otpCount]);

  // Real-time error validation hook
  useEffect(() => {
    const nextErrors: Record<string, string> = {};

    // Name Validation
    if (!isLoginTab) {
      if (fullName.trim().length === 0) {
        nextErrors.fullName = 'Full Name is required.';
      } else if (fullName.trim().length < 3) {
        nextErrors.fullName = 'Must be at least 3 letters.';
      }
    }

    // Email validation
    if (email.trim().length > 0 && !email.includes('@')) {
      nextErrors.email = 'Please provide a valid email format (@).';
    } else if (email.trim().length === 0) {
      nextErrors.email = 'Email address is required.';
    }

    // Mobile Validation
    if (!isLoginTab) {
      const numOnly = mobileNumber.replace(/\D/g, '');
      if (mobileNumber.trim().length === 0) {
        nextErrors.mobile = 'Mobile number is required.';
      } else if (numOnly.length < 10) {
        nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
      }
    }

    // Password Validation
    if (password.length === 0) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Must be at least 6 characters.';
    }

    setErrors(nextErrors);
  }, [fullName, email, mobileNumber, password, isLoginTab]);

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const handleSendOTP = () => {
    if (!mobileNumber || mobileNumber.replace(/\D/g, '').length < 10) {
      showToast('Please enter a valid 10-digit mobile number to request OTP code.', 'error');
      setTouched(prev => ({ ...prev, mobile: true }));
      return;
    }
    setOtpSent(true);
    setOtpCount(30);
    showToast('Simulated SMS containing secure code [8892] sent successfully!', 'success');
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger touched on all fields to enforce error view
    setTouched({ fullName: true, email: true, mobile: true, password: true });

    if (Object.keys(errors).length > 0) {
      showToast('Please correct validation errors before proceeding.', 'error');
      return;
    }

    if (isLoginTab) {
      // Login flow
      loginUser(email, selectedRole, fullName);
    } else {
      // Signup verification checks if OTP was validated
      if (otpSent && otpCode !== '8892' && otpCode !== '1234') {
        showToast('Please enter the correct simulated SMS OTP (e.g. 8892)', 'error');
        return;
      }
      signupUser(fullName, email, mobileNumber, selectedRole);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl min-h-[600px] max-md:flex-col leading-normal">
        
        {/* Left pane: Farmer at Sunrise visuals */}
        <div className="relative w-1/2 max-md:w-full max-md:h-48 overflow-hidden bg-stone-900 flex flex-col justify-end p-8 text-white">
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#091b11] via-[#091b11]/20 to-transparent z-15"></div>
          <img 
            src="/images/farm_landscape.png" 
            alt="Farmer at dawn farming soil" 
            className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          />
          
          <div className="relative z-20 space-y-3">
            <span className="inline-flex items-center space-x-1 rounded-md bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-bold tracking-widest uppercase text-emerald-300">
              GROWERS DIRECT
            </span>
            <blockquote className="text-xl font-extrabold tracking-tight font-display text-emerald-50 leading-tight">
              &ldquo;AgriMart changed how our village purchases organic wheat seed stocks. Direct prices, secure pay.&rdquo;
            </blockquote>
            <p className="text-xs font-semibold text-emerald-200/70 font-sans">
              — Baldev Chandel, Himachali Cooperative
            </p>
          </div>
        </div>

        {/* Right pane: Auth configurations */}
        <div className="w-1/2 max-md:w-full bg-white p-8 sm:p-12 flex flex-col justify-center">
          
          {/* Header Title Switcher */}
          <div className="text-center mb-6">
            <h2 className="font-display text-2xl font-extrabold text-[#0d2a1c] tracking-tight">
              {isLoginTab ? 'Welcome Back To AgriMart' : 'Create Your AgriMart Account'}
            </h2>
            <p className="text-xs text-stone-400 mt-1 font-sans">
              {isLoginTab ? 'Direct connection to quality agricultural stocks' : 'Join thousands of farmers and retail consumers today'}
            </p>
          </div>

          {/* Toggle Tab panel */}
          <div className="flex rounded-full bg-stone-100 p-1 mb-6">
            <button
              onClick={() => {
                setIsLoginTab(true);
                setTouched({});
              }}
              className={`flex-1 rounded-full py-2 text-xs font-extrabold tracking-wider transition-all cursor-pointer ${
                isLoginTab ? 'bg-white text-emerald-800 shadow-sm' : 'text-stone-500 hover:text-stone-850'
              }`}
            >
              LOGIN
            </button>
            <button
              onClick={() => {
                setIsLoginTab(false);
                setTouched({});
              }}
              className={`flex-1 rounded-full py-2 text-xs font-extrabold tracking-wider transition-all cursor-pointer ${
                !isLoginTab ? 'bg-white text-emerald-800 shadow-sm' : 'text-stone-500 hover:text-stone-850'
              }`}
            >
              SIGN UP
            </button>
          </div>

          {/* Prompt 2 Role switcher panel: Farmer vs Buyer */}
          <div className="mb-6">
            <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-widest font-sans mb-2">
              Select Your Access Identity:
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedRole('buyer')}
                className={`flex items-center justify-center space-x-2 rounded-xl py-3 border text-xs font-bold transition-all cursor-pointer ${
                  selectedRole === 'buyer' 
                    ? 'border-emerald-600 bg-emerald-50/40 text-emerald-900 shadow-sm' 
                    : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                }`}
              >
                <span>🛒 Stock Buyer / Consumer</span>
                {selectedRole === 'buyer' && <Check className="h-4 w-4 text-emerald-600" />}
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('farmer')}
                className={`flex items-center justify-center space-x-2 rounded-xl py-3 border text-xs font-bold transition-all cursor-pointer ${
                  selectedRole === 'farmer' 
                    ? 'border-emerald-600 bg-emerald-50/40 text-emerald-900 shadow-sm' 
                    : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                }`}
              >
                <span>🌾 Farm Supplier / Seller</span>
                {selectedRole === 'farmer' && <Check className="h-4 w-4 text-emerald-600" />}
              </button>
            </div>
            <p className="text-[10px] text-emerald-700 font-sans tracking-wide mt-2 font-medium">
              💡 {selectedRole === 'farmer' 
                ? 'Farmers can simulatedly publish wholesale crops to catalog!' 
                : 'Buyers can browse non-hybrid seeds, fertilizers & organic foods with local cart checkouts.'}
            </p>
          </div>

          {/* Form container */}
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            
            {/* Full Name (Sign up only) */}
            {!isLoginTab && (
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5 flex items-center justify-between">
                  <span>Full Name</span>
                  {touched.fullName && !errors.fullName && <Check className="h-3.5 w-3.5 text-emerald-600" />}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="e.g. Baldev Singh"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    onBlur={() => handleBlur('fullName')}
                    className={`w-full h-10 rounded-xl border bg-stone-50 pl-10 pr-4 text-xs font-bold text-stone-800 outline-none transition-all ${
                      touched.fullName && errors.fullName 
                        ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-100' 
                        : touched.fullName && !errors.fullName 
                          ? 'border-emerald-500 focus:ring-1 focus:ring-emerald-100' 
                          : 'border-stone-200 focus:border-emerald-500'
                    }`}
                  />
                  <User className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
                </div>
                {touched.fullName && errors.fullName && (
                  <p className="mt-1 text-[10px] text-red-500 font-semibold flex items-center space-x-1">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>
            )}

            {/* Email Address */}
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1.5 flex items-center justify-between">
                <span>Email Address</span>
                {touched.email && !errors.email && <Check className="h-3.5 w-3.5 text-emerald-600" />}
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="e.g. baldev@gogrow.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => handleBlur('email')}
                  className={`w-full h-10 rounded-xl border bg-stone-50 pl-10 pr-4 text-xs font-bold text-stone-800 outline-none transition-all ${
                    touched.email && errors.email 
                      ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-100' 
                      : touched.email && !errors.email 
                        ? 'border-emerald-500 focus:ring-1 focus:ring-emerald-100' 
                        : 'border-stone-200 focus:border-emerald-500'
                  }`}
                />
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
              </div>
              {touched.email && errors.email && (
                <p className="mt-1 text-[10px] text-red-500 font-semibold flex items-center space-x-1">
                  <AlertCircle className="h-3 w-3" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            {/* Mobile Number (Sign up only) */}
            {!isLoginTab && (
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5 flex items-center justify-between">
                  <span>Mobile Number</span>
                  {touched.mobile && !errors.mobile && <Check className="h-3.5 w-3.5 text-emerald-600" />}
                </label>
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <input
                      type="tel"
                      required
                      placeholder="+91 98XXX-XXXXX"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      onBlur={() => handleBlur('mobile')}
                      className={`w-full h-10 rounded-xl border bg-stone-50 pl-10 pr-4 text-xs font-bold text-stone-800 outline-none transition-all ${
                        touched.mobile && errors.mobile 
                          ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-100' 
                          : touched.mobile && !errors.mobile 
                            ? 'border-emerald-500 focus:ring-1 focus:ring-emerald-100' 
                            : 'border-stone-200 focus:border-emerald-500'
                      }`}
                    />
                    <Phone className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
                  </div>
                  
                  <button
                    type="button"
                    onClick={handleSendOTP}
                    disabled={otpCount > 0}
                    className="h-10 rounded-xl bg-stone-900 hover:bg-stone-800 px-4 text-xs font-extrabold text-white transition-all disabled:bg-stone-200 disabled:text-stone-400 cursor-pointer"
                  >
                    {otpCount > 0 ? `Resend (${otpCount}s)` : 'Send OTP'}
                  </button>
                </div>
                {touched.mobile && errors.mobile && (
                  <p className="mt-1 text-[10px] text-red-500 font-semibold flex items-center space-x-1">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.mobile}</span>
                  </p>
                )}

                {/* Simulated Verification Code block */}
                {otpSent && (
                  <div className="mt-2.5 p-3 rounded-xl bg-stone-100 border border-stone-200">
                    <div className="text-[10px] text-emerald-800 font-sans tracking-wide mb-1 font-semibold flex items-center justify-between">
                      <span>SECURE CODE GENERATED: <strong>8892</strong></span>
                      <span className="text-stone-450 uppercase">SIMULATED SMS GATEWAY</span>
                    </div>
                    <input
                      type="text"
                      placeholder="Enter the 4-digit code above..."
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full h-9 rounded-lg border border-stone-200 bg-white px-3 text-xs font-bold outline-none font-mono tracking-widest text-center"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Password input */}
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1.5 flex items-center justify-between">
                <span>Secure Password</span>
                {touched.password && !errors.password && <Check className="h-3.5 w-3.5 text-emerald-600" />}
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="At least 6 characters..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => handleBlur('password')}
                  className={`w-full h-10 rounded-xl border bg-stone-50 pl-10 pr-4 text-xs font-bold text-stone-800 outline-none transition-all ${
                    touched.password && errors.password 
                      ? 'border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-100' 
                      : touched.password && !errors.password 
                        ? 'border-emerald-500 focus:ring-1 focus:ring-emerald-100' 
                        : 'border-stone-200 focus:border-emerald-500'
                  }`}
                />
                <Key className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
              </div>
              {touched.password && errors.password && (
                <p className="mt-1 text-[10px] text-red-500 font-semibold flex items-center space-x-1">
                  <AlertCircle className="h-3 w-3" />
                  <span>{errors.password}</span>
                </p>
              )}
            </div>

            {/* Forget Password link */}
            {isLoginTab && (
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => showToast('Simulated password recovery link dispatched to your registered address.', 'info')}
                  className="text-[11px] font-bold text-emerald-700 hover:text-emerald-600 transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {/* Submit Auth Button */}
            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold uppercase tracking-widest text-white shadow-md shadow-emerald-100 hover:shadow-lg transition-all active:scale-[0.99] cursor-pointer mt-4"
              id="auth-submit-btn"
            >
              {isLoginTab ? 'SECURE AGRI-LOGIN' : 'VERIFY & REGISTER ACCOUNT'}
            </button>
          </form>

          {/* Social authorization boundaries (Google, Facebook) */}
          <div className="relative my-6 text-center">
            <span className="absolute inset-x-0 top-1.5 h-px bg-stone-100"></span>
            <span className="relative inline-block bg-white px-3 text-[10px] font-bold text-stone-400 uppercase tracking-widest">
              Or Connect With
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => loginUser('googleBuyer@gmail.com', selectedRole, 'Rahul Kumar')}
              className="flex items-center justify-center space-x-2 rounded-xl py-2.5 border border-stone-200 hover:border-stone-300 text-xs font-bold text-stone-750 hover:bg-stone-50 transition-all cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.256-3.13C18.397 1.861 15.542 1 12.24 1 5.48 1 0 6.48 0 13.24s5.48 12.24 12.24 12.24c7.054 0 11.75-4.964 11.75-11.94 0-.805-.084-1.424-.188-2.255H12.24z"
                />
              </svg>
              <span>Google Account</span>
            </button>
            <button
              onClick={() => loginUser('fbFarmer@facebook.com', selectedRole, 'Jaswinder Sahota')}
              className="flex items-center justify-center space-x-2 rounded-xl py-2.5 border border-stone-200 hover:border-stone-300 text-xs font-bold text-stone-750 hover:bg-stone-50 transition-all cursor-pointer"
            >
              <svg className="h-4 w-4 fill-blue-600" viewBox="0 0 24 24">
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
              </svg>
              <span>Facebook Link</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
