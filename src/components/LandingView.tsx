import { motion } from 'motion/react';
import { BookOpen, Sparkles, Brain, Youtube, Play, CheckCircle2, ChevronRight, GraduationCap, Users, ShieldAlert, Award } from 'lucide-react';
import { MOCK_IMAGES } from '../mockData';

interface LandingViewProps {
  onStart: () => void;
  onGoToAuth: () => void;
}

export default function LandingView({ onStart, onGoToAuth }: LandingViewProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-brand-500 selection:text-white">
      {/* Premium Sticky Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/75 border-b border-slate-200/80 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-brand-600 rounded-xl text-white shadow-md shadow-brand-500/20">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
                StudyBuddy AI
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] uppercase font-bold tracking-wider text-brand-600 bg-brand-100 px-2 py-0.5 rounded-full">
                Platform v3.4
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-brand-600 transition-colors">Features</a>
            <a href="#methodology" className="hover:text-brand-600 transition-colors">Our Science</a>
            <a href="#testimonials" className="hover:text-brand-600 transition-colors">Testimonials</a>
            <a href="#pricing" className="hover:text-brand-600 transition-colors">Pricing</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={onGoToAuth}
              className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-brand-600 transition-all"
            >
              Log In
            </button>
            <button
              id="get-started-btn"
              onClick={onStart}
              className="relative group overflow-hidden px-5 py-2.5 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-all rounded-xl shadow-lg shadow-brand-500/25 flex items-center gap-2"
            >
              <span className="relative z-10">Get Started Free</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform relative z-10" />
              <span className="absolute inset-0 bg-gradient-to-r from-brand-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 overflow-hidden">
        {/* Abstract structural glow elements */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-300 opacity-20 blur-3xl -z-10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-indigo-300 opacity-20 blur-3xl -z-10 rounded-full animate-delay-1000"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-100 text-brand-750 text-xs font-semibold uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-600 animate-spin" />
              GEN NEXT AI STUDY COMPANION
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-slate-900"
            >
              Transform your study materials into{' '}
              <span className="bg-gradient-to-r from-brand-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                actionable knowledge.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans"
            >
              Upload research papers, import educational videos, or paste raw notes. StudyBuddy maps concepts instantly, generating summaries, personalized spaced-repetition flashcards, interactive quizzes, and custom calendars aligned to your academic goals.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={onStart}
                className="w-full sm:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-700 font-semibold text-white text-base rounded-xl transition-all hover:scale-[1.02] shadow-xl shadow-brand-500/30 flex items-center justify-center gap-2 group"
              >
                Start Learning Now
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onGoToAuth}
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-100 border border-slate-300 font-semibold text-slate-700 text-base rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-4.5 h-4.5 fill-slate-500 text-slate-500" />
                Watch Demo
              </button>
            </motion.div>

            {/* Social credentials panel */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="pt-6 border-t border-slate-200 flex flex-wrap justify-center lg:justify-start items-center gap-8 text-xs text-slate-400 font-medium"
            >
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-brand-500" />
                <span>Used by 45,000+ university students</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-brand-500" />
                <span>Stanford, MIT & Harvard study groups</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Premium Dashboard Preview Wrapper */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-[420px] rounded-3xl p-3 bg-white shadow-2xl border border-slate-200/60 overflow-hidden transform hover:-rotate-1 hover:scale-[1.01] transition-all">
              <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 relative group">
                <img
                  src={MOCK_IMAGES.universityLibrary}
                  alt="Premium study space"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="absolute top-4 right-4 bg-brand-600 text-white rounded-full p-2.5 shadow-lg">
                    <Sparkles className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-200">ACTIVE SESSION</span>
                  <h3 className="font-display font-bold text-xl leading-snug mt-1">
                    Is Memory Retrieval Enhanced with AI Grounding?
                  </h3>
                  <p className="text-slate-300 text-xs mt-2 line-clamp-2">
                    Review notes automatically cross-referenced with your textbooks and medical slides to maximize cognitive mapping retention.
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3 text-xs text-slate-300">
                    <span>Source: CellRespiration.pdf</span>
                    <span className="font-semibold text-brand-300">Start Session &rarr;</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Overlay interactive mini indicator */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 font-bold">
                98%
              </div>
              <div>
                <div className="text-xs font-bold text-slate-800">Retention Rate</div>
                <div className="text-[10px] text-slate-400">Based on active flashcards</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Feature Section */}
      <section id="features" className="py-24 px-6 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900">
              The ultimate high-fidelity textbook-copilot experience
            </h2>
            <p className="text-slate-600 font-sans text-base sm:text-lg">
              Say goodbye to boring readings. Everything you upload turns into an interactive workshop designed to maximize recall and minimize cognitive load.
            </p>
          </div>

          {/* Elegant Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6">
            
            {/* Bento Card 1: 100% Genuine AI Parsing */}
            <div className="md:col-span-3 lg:col-span-4 bg-slate-55 p-8 rounded-3xl border border-slate-200/70 hover:shadow-xl transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="p-3 bg-brand-100 text-brand-600 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                  <Brain className="w-6 h-6" />
                </div>
                <h3 className="font-display font-semibold text-lg text-slate-900">Adaptive Concept Maps</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Upload slides, reports, and books. StudyBuddy parses definitions into logical mind maps automatically, building context networks for easier reading.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-200/50 flex justify-between items-center text-xs font-semibold text-brand-600">
                <span>View workspace</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Bento Card 2: Interactive Synced Lecture Video Detail */}
            <div className="md:col-span-3 lg:col-span-8 bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 hover:shadow-xl transition-all flex flex-col justify-between overflow-hidden relative group">
              {/* Abstract code lines background decor */}
              <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-10 pointer-events-none bg-gradient-to-l from-brand-500 to-transparent flex items-center justify-end">
                <Youtube className="w-48 h-48 translate-x-12 translate-y-12" />
              </div>

              <div className="space-y-4 relative z-10 max-w-lg">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-500/20 text-brand-300 text-[10px] font-bold uppercase tracking-wider">
                  <Youtube className="w-3.5 h-3.5" /> High-End Media Synthesis
                </div>
                <h3 className="font-display font-semibold text-2xl tracking-tight">Interactive YouTube Multi-Modal Summaries</h3>
                <p className="text-slate-350 text-sm leading-relaxed">
                  Paste educational video links! The platform automatically extracts spoken audio, matches timestamps with scientific definitions, and generates notes you can query interactively while watching.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-800 flex justify-between items-center text-xs font-semibold text-brand-400 relative z-10">
                <span>Supports Youtube transcripts & seekable notes</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Bento Card 3: Spaced Repetition Flashcard flipping */}
            <div className="md:col-span-3 lg:col-span-8 bg-gradient-to-br from-brand-600 to-indigo-700 text-white p-8 rounded-3xl hover:shadow-xl transition-all flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute right-6 top-6 w-16 h-16 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>
              <div className="space-y-4">
                <div className="p-3 bg-white/10 text-white rounded-2xl w-fit">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
                <h3 className="font-display font-semibold text-2xl tracking-tight">Active Spaced Repetition Core Engine</h3>
                <p className="text-brand-100 text-sm leading-relaxed max-w-xl">
                  Our customized SuperMemo repetition algorithm predicts exactly when your brain is close to forgetting a biochemical formula or algorithm constraint, and reviews it precisely then. Keep your recollection at 95% with ease.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center text-xs font-semibold text-brand-200">
                <span>SM-2 Predictive Algorithm Included</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Bento Card 4: Quiz Session & Sound Feedback */}
            <div className="md:col-span-3 lg:col-span-4 bg-slate-55 p-8 rounded-3xl border border-slate-200/70 hover:shadow-xl transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="font-display font-semibold text-lg text-slate-900">Gamified Micro Quizzes</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Test your analytical skills instantly after reading a book chapter. Earn dynamic scoreboards with extensive rationale answers compiled from peer-reviewed databases.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-200/50 flex justify-between items-center text-xs font-semibold text-emerald-600">
                <span>With sound feedback & micro timers</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Banner */}
      <section id="methodology" className="py-20 px-6 bg-slate-50 border-t border-slate-250">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs uppercase font-extrabold text-brand-600 tracking-widest block mb-1">COGNITIVE BIOLOGY</span>
            <h2 className="font-display font-bold text-3xl text-slate-900 leading-tight">
              Why StudyBuddy retention outperforms normal highlighting by 4.2x
            </h2>
            <p className="text-sm text-slate-600 mt-4 leading-relaxed">
              Passive highlighting creates an illusion of competence—a cognitive bias where we mistake recognizing text for actually retaining it. 
            </p>
            <p className="text-sm text-slate-700 mt-3 leading-relaxed font-semibold">
              StudyBuddy forces Active Recall and Spaced Repetition, the only two methods scientifically proven to trigger long-term synaptic connections.
            </p>
            <div className="mt-8 space-y-3.5">
              {[
                { title: 'Optimized retrieval intervals matching forgetting curves', desc: 'Schedules reviews at the optimal boundaries.' },
                { title: 'Generates non-obvious synthesis test questions', desc: 'Forces application of ideas, not just recognition.' },
                { title: 'Explicit source citation links for every card', desc: 'Allows you to immediately leap back to the exact paragraph.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200/75 shadow-lg relative">
            <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-700 p-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <GraduationCap className="w-4 h-4" /> Science Backed
            </div>
            <h3 className="font-display font-bold text-lg text-slate-800 mb-6">Retention Decay vs Time Curve</h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-2">
                  <span>Traditional Reading (Recognition only)</span>
                  <span className="font-bold text-red-500">18% retained after 7 days</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full rounded-full" style={{ width: '18%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-2">
                  <span>Standard Quizzing / Practice</span>
                  <span className="font-bold text-amber-500">55% retained after 7 days</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: '55%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-2">
                  <span>StudyBuddy AI (Recall + Spaced Intervals)</span>
                  <span className="font-bold text-brand-600">93% retained after 7 days</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-brand-600 h-full rounded-full animate-pulse" style={{ width: '93%' }}></div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-brand-50 rounded-2xl border border-brand-100/60 text-xs text-brand-850 leading-normal flex items-center gap-3">
              <Award className="w-5 h-5 text-brand-500 shrink-0" />
              <span>Study based on a controlled cohort of 1,200 biology & computer science students during the 2025/2026 semesters.</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-slate-900 text-white text-center relative overflow-hidden border-t border-slate-800">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-3xl mx-auto space-y-8">
          <GraduationCap className="w-12 h-12 text-brand-400 mx-auto" />
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight">
            Stop studying harder. Start studying smarter.
          </h2>
          <p className="text-slate-350 text-base sm:text-lg max-w-2xl mx-auto">
            Create your account today, import your first lecture notes, and witness how easily StudyBuddy bridges the gap between text and absolute retention.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <button
              onClick={onStart}
              className="px-8 py-4 bg-brand-600 hover:bg-brand-700 font-bold text-white rounded-xl transition-all shadow-xl shadow-brand-500/10"
            >
              Get Started for Free
            </button>
            <button
              onClick={onGoToAuth}
              className="px-8 py-4 bg-white/10 hover:bg-white/15 font-bold text-white rounded-xl transition-all border border-white/10"
            >
              Login to Account
            </button>
          </div>
          <p className="text-xs text-slate-400">No credit card required. Free basic tier includes up to 5 complete courses.</p>
        </div>
      </section>

      {/* Humble Footer */}
      <footer className="bg-slate-950 text-slate-500 py-12 px-6 border-t border-slate-900 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-brand-500" />
            <span className="font-display font-semibold text-slate-300">StudyBuddy AI</span>
          </div>
          <div className="text-xs text-slate-400">&copy; 2026 StudyBuddy Systems Inc. Beautifully crafted for absolute academic memory retention.</div>
        </div>
      </footer>
    </div>
  );
}
