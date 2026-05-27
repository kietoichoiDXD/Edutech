import { motion } from 'motion/react';
import { Sparkles, UploadCloud, Youtube, Award, ArrowRight, Play, BookOpen, Clock, Activity, Target, Brain, Trash2 } from 'lucide-react';
import { MOCK_IMAGES } from '../mockData';

interface DashboardViewProps {
  username: string;
  onNavigate: (view: string) => void;
  onOpenVideoWorkspace: () => void;
  onOpenPDFWorkspace: () => void;
}

export default function DashboardView({
  username,
  onNavigate,
  onOpenVideoWorkspace,
  onOpenPDFWorkspace
}: DashboardViewProps) {
  // Stats summary data
  const stats = [
    { title: 'Total Study Time', value: '18.4 hrs', change: '+2.4h this week', icon: Clock, color: 'text-brand-500 bg-brand-50' },
    { title: 'Vocabulary Retained', value: '142 terms', change: '89% mastery strength', icon: Brain, color: 'text-purple-600 bg-purple-50' },
    { title: 'Average Quiz Score', value: '88.5%', change: '+5.1% improvements', icon: Award, color: 'text-emerald-600 bg-emerald-50' },
    { title: 'Current Streak', value: '6 days', change: 'Personal record’s 9', icon: Activity, color: 'text-pink-600 bg-pink-50' }
  ];

  // Active plans for today (drawn from Wed schedule)
  const todaysTasks = [
    { title: 'Study admissible search heuristics', time: '10:00 AM', status: 'Pending', category: 'reading', duration: 30 },
    { title: 'Take comprehensive AI & Biology weekly quiz', time: '01:30 PM', status: 'In Session', category: 'quiz', duration: 25 },
    { title: 'Analyse cellular metabolic pathway diagram', time: '03:45 PM', status: 'Pending', category: 'video', duration: 15 }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Dynamic Greetings Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 sm:p-8 bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl text-white shadow-xl relative overflow-hidden/80 border border-slate-850">
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-15 bg-gradient-to-l from-brand-600 to-transparent pointer-events-none"></div>
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-500/20 text-brand-300 text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> SYSTEM LOGGED IN
          </div>
          <h1 className="font-display font-extrabold text-3xl tracking-tight">
            Welcome back, {username}!
          </h1>
          <p className="text-xs text-slate-300 max-w-xl">
            Today is Wednesday, May 25. Your predictive memory retention strength is currently at <span className="text-emerald-400 font-bold">89%</span>. You have 3 tasks scheduled for today.
          </p>
        </div>
        <button
          onClick={() => onNavigate('calendar')}
          className="mt-4 sm:mt-0 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs rounded-xl shadow-lg shadow-brand-600/30 transition-all flex items-center gap-2 cursor-pointer self-start sm:self-center"
        >
          <span>Generate Today\'s Plan</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Action Cards Block */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Quick Action 1: Upload PDF */}
        <div 
          onClick={() => onNavigate('library')}
          className="p-6 bg-white hover:bg-slate-50 border border-slate-200 rounded-3xl cursor-pointer shadow-xs transition-all hover:shadow-md flex items-center gap-4 group"
        >
          <div className="p-4 bg-brand-100 text-brand-600 rounded-2xl group-hover:scale-105 transition-transform shrink-0">
            <UploadCloud className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm text-slate-900">Upload Course Material</h4>
            <span className="text-[11px] text-slate-500">PDFs, Word papers, notes (Max 15MB)</span>
          </div>
        </div>

        {/* Quick Action 2: Import Video */}
        <div 
          onClick={onOpenVideoWorkspace}
          className="p-6 bg-white hover:bg-slate-50 border border-slate-200 rounded-3xl cursor-pointer shadow-xs transition-all hover:shadow-md flex items-center gap-4 group"
        >
          <div className="p-4 bg-emerald-100 text-emerald-600 rounded-2xl group-hover:scale-105 transition-transform shrink-0">
            <Youtube className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm text-slate-900">Import Video Lecture</h4>
            <span className="text-[11px] text-slate-500">Paste YouTube address for transcription</span>
          </div>
        </div>

        {/* Quick Action 3: Generate Intelligent Quiz */}
        <div 
          onClick={() => onNavigate('quiz')}
          className="p-6 bg-white hover:bg-slate-50 border border-slate-200 rounded-3xl cursor-pointer shadow-xs transition-all hover:shadow-md flex items-center gap-4 group"
        >
          <div className="p-4 bg-purple-100 text-purple-600 rounded-2xl group-hover:scale-105 transition-transform shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm text-slate-900">Generate Practice Quiz</h4>
            <span className="text-[11px] text-slate-500">Fast test based on your materials</span>
          </div>
        </div>
      </div>

      {/* Core Grid: Continue Learning vs Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Panel: Continue Learning (8 Grid cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex justify-between items-center bg-white/40 p-1.5 rounded-xl">
            <h3 className="font-display font-extrabold text-lg text-slate-900">Continue Learning Workspace</h3>
            <button 
              onClick={() => onNavigate('library')}
              className="text-xs font-bold text-brand-650 hover:underline flex items-center gap-0.5"
            >
              See All Library &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Slide 1: Biology Cellular Respiration */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between group hover:shadow-md transition-all">
              <div>
                <div className="relative aspect-video rounded-2xl bg-slate-100 overflow-hidden mb-4">
                  <img
                    src={MOCK_IMAGES.cellularBiologyLecture}
                    alt="Biology Lecture"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-emerald-600 text-white rounded-full px-2.5 py-0.5 text-[9px] uppercase font-bold tracking-wider">
                    Biology & Biochem
                  </div>
                  <button 
                    onClick={onOpenVideoWorkspace}
                    className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-sm gap-2"
                  >
                    <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                      <Play className="w-4.5 h-4.5 fill-white text-white translate-x-0.5" />
                    </div>
                  </button>
                </div>

                <h4 className="font-display font-bold text-base text-slate-900 line-clamp-1">
                  Introduction to Cellular Respiration & Krebs Cycle
                </h4>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  Analyze metabolic pathway reactions, net inputs, net yields, oxygen roles, and ATP mechanical synthase rotational functions.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-150 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5 text-slate-500" /> Lesson 2/4</span>
                <button 
                  onClick={onOpenVideoWorkspace}
                  className="font-bold text-emerald-600 group-hover:translate-x-1 transition-transform flex items-center gap-0.5"
                >
                  Enter Workspace &rarr;
                </button>
              </div>
            </div>

            {/* Slide 2: Neural Networks & Deep Learning */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between group hover:shadow-md transition-all">
              <div>
                <div className="relative aspect-video rounded-2xl bg-slate-100 overflow-hidden mb-4">
                  <img
                    src={MOCK_IMAGES.neuralNetworkDiagram}
                    alt="AI Lecture"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-purple-600 text-white rounded-full px-2.5 py-0.5 text-[9px] uppercase font-bold tracking-wider">
                    Artificial Intelligence
                  </div>
                  <button 
                    onClick={onOpenPDFWorkspace}
                    className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-sm gap-2"
                  >
                    <div className="w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                      <BookOpen className="w-4.5 h-4.5 text-white" />
                    </div>
                  </button>
                </div>

                <h4 className="font-display font-bold text-base text-slate-900 line-clamp-1">
                  Advanced Neural Networks, Heuristic Limits & Loss Landscapes
                </h4>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  Understand chain-rule derivatives, saddle-point high-dimensional limits, L1/L2 optimizations, and ReLU vanishing mitigation.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-150 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5 text-slate-500" /> Pages 4-8</span>
                <button 
                  onClick={onOpenPDFWorkspace}
                  className="font-bold text-brand-600 group-hover:translate-x-1 transition-transform flex items-center gap-0.5"
                >
                  Open PDF Reader &rarr;
                </button>
              </div>
            </div>

          </div>

          {/* Today\'s Schedule List Panel */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-display font-bold text-sm text-slate-900">Today\'s Study Schedule Focus</h3>
                <p className="text-[10px] text-slate-400">Your custom learning tasks for Wednesday, 25 May</p>
              </div>
              <button 
                onClick={() => onNavigate('calendar')}
                className="text-xs font-semibold text-brand-600 hover:underline"
              >
                Manage Schedule
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {todaysTasks.map((task, idx) => (
                <div key={idx} className="py-3.5 flex items-center justify-between gap-4 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl text-xs font-bold leading-none ${
                      task.category === 'quiz' ? 'bg-purple-100 text-purple-600' :
                      task.category === 'video' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {task.time}
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-800 leading-normal">{task.title}</h5>
                      <span className="text-[10px] text-slate-400 font-medium tracking-wide font-sans capitalize">{task.category} &bull; {task.duration} mins</span>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                    task.status === 'In Session' ? 'bg-amber-100 text-amber-700 animate-pulse' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: Progress Widgets & Performance Summary (4 Grid cols) */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="font-display font-extrabold text-lg text-slate-900 mt-1.5">Learning Progress Widgets</h3>

          {/* Metric widget 1: Weekly Study Goal (circular target track) */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs text-center space-y-4 flex flex-col items-center">
            <div className="flex justify-between items-center w-full">
              <span className="text-xs font-bold text-slate-700">Weekly Target Tracker</span>
              <span className="text-[10px] text-brand-600 font-extrabold bg-brand-50 px-2 py-0.5 rounded-md">80% Met</span>
            </div>

            {/* Simulated circular SVG indicator */}
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                {/* Background track circle */}
                <circle cx="60" cy="60" r="50" className="stroke-slate-100 fill-none" strokeWidth="10" />
                {/* Foreground value arc */}
                <circle 
                  cx="60" 
                  cy="60" 
                  r="50" 
                  className="stroke-brand-600 fill-none" 
                  strokeWidth="10" 
                  strokeDasharray="314" 
                  strokeDashoffset="62.8" // Represents 80% circle fill
                  strokeLinecap="round" 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                <span className="font-display font-extrabold text-2xl text-slate-900">18.4</span>
                <span className="text-[10px] text-slate-400 font-medium">/ 24 hours</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 leading-normal font-sans">
              You are <span className="font-bold text-slate-800">5.6 hours</span> away from achieving this week\'s scientific study target! Keep on pushing.
            </p>
          </div>

          {/* Metric widget 2: Memory Retention Index Heat strength */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-700 font-display">Memory Decay Rate</span>
              <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">Stable</span>
            </div>

            {/* Retention Bar stats */}
            <div className="space-y-3 pt-2">
              {[
                { label: 'Cell Biology Vocab', pct: 94, color: 'bg-emerald-500' },
                { label: 'Deep Neural Networks', pct: 86, color: 'bg-indigo-500' },
                { label: 'Quantum qubit gates', pct: 32, color: 'bg-red-500' }
              ].map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span className="font-medium">{item.label}</span>
                    <span className="font-bold text-slate-700">{item.pct}% master strength</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className={`${item.color} h-full rounded-full`} style={{ width: `${item.pct}%` }}></div>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={() => onNavigate('flashcards')}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-750 font-bold text-xs rounded-xl transition-colors text-center block cursor-pointer"
            >
              Start Active Flashcard Review
            </button>
          </div>

        </div>
      </div>

      {/* Grid: 4 Small Quick Stats boxes bottom */}
      <h3 className="font-display font-extrabold text-lg text-slate-900 border-b border-slate-150 pb-2">Academic Core Metrics</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="p-5 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-2">
              <div className={`p-2 rounded-xl w-fit ${stat.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-semibold font-sans tracking-wide uppercase">{stat.title}</span>
                <h5 className="font-display font-black text-xl text-slate-800 leading-tight mt-0.5">{stat.value}</h5>
                <span className="text-[10px] text-emerald-600 font-bold block">{stat.change}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
