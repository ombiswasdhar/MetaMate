import React, { useState } from 'react';
import { X, ShieldCheck, Phone, Mail, ArrowRight, Check } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  if (!isOpen) return null;

  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [method, setMethod] = useState('phone'); // 'phone' | 'email'
  const [identifier, setIdentifier] = useState('+91 9823012345');
  const [role, setRole] = useState(4); // 4 = Community Member, 1 = Alliance Seeker
  const [step, setStep] = useState('input'); // 'input' | 'otp'
  const [otp, setOtp] = useState(['1', '2', '3', '4', '5', '6']);

  const handleSendOtp = (e) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const user = {
      memberid: 999,
      memberuuid: 'demo-user-siddharth',
      firstname: 'Dr. Siddharth',
      lastname: 'Kamble',
      email: identifier.includes('@') ? identifier : 'siddharth.kamble@mettamate.ai',
      phone: identifier.includes('@') ? '+91 9823012345' : identifier,
      membertypeid: role,
      validsubscriber: 1,
      subscription: 'Premium Member',
      role: 'member',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India',
      profession: 'Senior Research Scientist',
      companyname: 'National Chemical Laboratory',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    };
    localStorage.setItem('configurationData', JSON.stringify(user));
    onLoginSuccess(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md p-6 space-y-5 animate-in zoom-in-95 duration-150 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg"
        >
          <X size={18} />
        </button>

        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 via-orange-500 to-blue-600 flex items-center justify-center text-white font-extrabold mx-auto shadow-md">
            MM
          </div>
          <h3 className="text-xl font-bold text-slate-900">
            {authMode === 'login' ? 'Sign In to MettaMate' : 'Join the Movement'}
          </h3>
          <p className="text-xs text-slate-500">
            Empowering Ambedkarites worldwide through trusted connections.
          </p>
        </div>

        {step === 'input' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            {/* Login / Register Toggle */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`py-1.5 rounded-md text-xs font-bold transition-all ${
                  authMode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className={`py-1.5 rounded-md text-xs font-bold transition-all ${
                  authMode === 'register' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Primary Goal
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole(4)}
                  className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                    role === 4
                      ? 'bg-blue-50 border-blue-500 text-blue-700'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="block font-bold">Community Member</span>
                  <span className="text-[10px] text-slate-500">Mentorship, Networking, Jobs</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole(1)}
                  className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                    role === 1
                      ? 'bg-rose-50 border-rose-500 text-rose-700'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="block font-bold">Alliance Seeker</span>
                  <span className="text-[10px] text-slate-500">Matrimony & Life Partners</span>
                </button>
              </div>
            </div>

            {/* Identifier input */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Mobile Number or Email
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Enter phone or email"
                  required
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-2"
            >
              <span>Continue with OTP</span>
              <ArrowRight size={15} />
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4">
            <div className="text-center space-y-1">
              <span className="text-xs text-slate-600">Enter the 6-digit OTP sent to:</span>
              <p className="text-xs font-bold text-slate-900">{identifier}</p>
            </div>

            {/* OTP Inputs Simulation */}
            <div className="flex items-center justify-center gap-2">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  value={otp[i] || ''}
                  onChange={(e) => {
                    const newOtp = [...otp];
                    newOtp[i] = e.target.value;
                    setOtp(newOtp);
                  }}
                  className="w-10 h-11 text-center font-bold text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-2"
            >
              <Check size={16} />
              <span>Verify & Sign In</span>
            </button>

            <button
              type="button"
              onClick={() => setStep('input')}
              className="w-full text-xs text-slate-500 hover:text-slate-700 font-semibold text-center"
            >
              Change Phone / Email
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

