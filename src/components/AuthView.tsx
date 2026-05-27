import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Brain, Mail, Lock, User, ArrowRight, Sparkles, LogIn, ChevronLeft } from 'lucide-react';
import { MOCK_IMAGES } from '../mockData';

interface AuthViewProps {
  onBack: () => void;
  onSuccess: (username: string) => void;
}

export default function AuthView({ onBack, onSuccess }: AuthViewProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('alex.education@harvard.edu');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('Alex Mercer');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (isSignUp && !name)) {
      setError('Please fill out all mandatory fields.');
      return;
    }
    setError('');
    // Successful login simulation
    onSuccess(isSignUp ? name : 'Alex');
  };

  const handleInstantTour = () => {
    onSuccess('Alex');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-hidden font-sans">
      
      {/* Left Column: Authentic Login Form Area */}
      <div className="w-full lg:w-[45%] flex flex-col justify-between p-8 sm:p-12 md:p-16 bg-white relative z-10 shadow-xl">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-600 transition-colors w-fit mb-8"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Homepage
        </button>

        <div className="my-auto max-w-[380px] w-full mx-auto space-y-8">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-brand-100 rounded-lg text-brand-600">
                <Brain className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
                StudyBuddy AI
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight">
              {isSignUp ? 'Create your profile' : 'Welcome back, student'}
            </h2>
            <p className="text-xs text-slate-450 leading-relaxed">
              {isSignUp 
                ? 'Join thousands of students and maximize your course memory retention starting today.' 
                : 'Log in to access your customized materials, quizzes, and spaced-repetition schedules.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3.5 bg-red-50 text-red-650 text-xs rounded-xl font-medium border border-red-100 animate-shake">
                {error}
              </div>
            )}

            {isSignUp && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="e.g. Alex Mercer"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 rounded-xl text-sm transition-all outline-none"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Academic Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="email"
                  placeholder="name@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 rounded-xl text-sm transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-slate-700">Security Password</label>
                {!isSignUp && (
                  <a href="#forgot" className="text-[10px] text-brand-600 hover:underline font-medium">Forgot?</a>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 rounded-xl text-sm transition-all outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 py-1">
              <input type="checkbox" id="remember" defaultChecked className="rounded text-brand-600 focus:ring-brand-500" />
              <label htmlFor="remember" className="text-[11px] text-slate-500 font-medium">Keep me signed in on this workstation</label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2 hover:scale-[1.01] mt-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4 font-bold" />
              <span>{isSignUp ? 'Generate Free Profile' : 'Authenticate Credentials'}</span>
            </button>
          </form>

          {/* Social Sign In Divider */}
          <div className="relative my-6 text-center">
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-slate-200"></div>
            <span className="relative z-10 px-3 bg-white text-[10px] uppercase tracking-wider font-bold text-slate-400">OR QUICK ACCESS</span>
          </div>

          <button
            onClick={handleInstantTour}
            className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-sm rounded-xl transition-all shadow-md shadow-emerald-500/10 flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4 animate-bounce" />
            Instant Guest Tour (Skip Login)
            <ArrowRight className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="pt-8 text-center text-xs text-slate-500 mt-auto border-t border-slate-100/60">
          {isSignUp ? 'Already have an active profile?' : "Don't have a study account?"}{' '}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="font-bold text-brand-600 hover:underline hover:text-brand-700"
          >
            {isSignUp ? 'Log in here' : 'Sign up for free'}
          </button>
        </div>
      </div>

      {/* Right Column: Premium High-Resolution Campus Library Graphics Overlay */}
      <div className="hidden lg:block lg:w-[55%] relative overflow-hidden">
        <img
          src={MOCK_IMAGES.universityLibrary}
          alt="Premium University Library"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Rich Glassmorphm Overlay Box */}
        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs flex flex-col justify-end p-16">
          <div className="max-w-xl space-y-6 text-white bg-slate-900/40 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/25 border border-brand-400/20 text-brand-300 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Ivy League Standard
            </span>
            <h3 className="font-display font-extrabold text-3xl tracking-tight leading-tight">
              &ldquo;The A* pathfinder and metabolic summaries have cut my exam synthesis preparation time in half.&rdquo;
            </h3>
            <div className="border-t border-white/20 pt-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white">Charlotte Vance</p>
                <p className="text-[10px] text-brand-350 font-medium">B.Sc Bioinformatics Student, Cornell</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-amber-400">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                <p className="text-[9px] text-slate-400">Verified User</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
