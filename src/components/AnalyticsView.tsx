import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, Cell, Legend } from 'recharts';
import { Sparkles, Trophy, Calendar, Brain, Award, ArrowUpRight, Shield, Zap } from 'lucide-react';

export default function AnalyticsView() {
  // 1. Recharts Weekly hour study trends
  const trendData = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 4.2 },
    { day: 'Wed', hours: 3.8 },
    { day: 'Thu', hours: 1.5 },
    { day: 'Fri', hours: 5.0 },
    { day: 'Sat', hours: 0.8 },
    { day: 'Sun', hours: 1.2 }
  ];

  // 2. Recharts Subject Mastery comparisons
  const subjectData = [
    { name: 'AI & Deep Learning', strength: 86, color: '#8b5cf6' },
    { name: 'Biology & Biochem', strength: 94, color: '#10b981' },
    { name: 'Computer Science', strength: 78, color: '#3b82f6' },
    { name: 'Quantum Physics', strength: 32, color: '#ef4444' }
  ];

  // 3. Grid representation data for Forgetting Curve heatmap tracking (15 intervals)
  const heatmapData = [
    { title: 'Cytology Definitions', rate: 94, level: 'High' },
    { title: 'Neural derivatives', rate: 86, level: 'High' },
    { title: 'Admissible search heuristics', rate: 75, level: 'Medium' },
    { title: 'Backpropagation loss', rate: 82, level: 'High' },
    { title: 'Pyruvate Acetyl linkers', rate: 91, level: 'High' },
    { title: 'Quantum bit superpositions', rate: 32, level: 'Low' },
    { title: 'Saddle Curvature metrics', rate: 61, level: 'Medium' },
    { title: 'L1/L2 optimizations', rate: 70, level: 'Medium' },
    { title: 'Kreb pathway stages', rate: 84, level: 'High' },
    { title: 'Alpha-beta state-space', rate: 82, level: 'High' },
    { title: 'Oxidative Proton pumps', rate: 88, level: 'High' },
    { title: 'Transformer self-attention', rate: 15, level: 'Critical' },
  ];

  const heatColor = (rate: number) => {
    if (rate <= 20) return 'bg-red-500 text-white';
    if (rate <= 45) return 'bg-orange-400 text-slate-900';
    if (rate <= 75) return 'bg-amber-300 text-slate-950';
    return 'bg-emerald-500 text-white';
  };

  return (
    <div className="space-y-6 pb-12 font-sans text-left selection:bg-brand-500 selection:text-white_">
      
      {/* Title area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-slate-900">
            Performance & Analytics Hub
          </h1>
          <p className="text-xs text-slate-450 leading-normal">
            Real-time metric modeling of study volumes, quiz averages, and estimated hippocampal retention curves.
          </p>
        </div>
        <span className="text-[10px] uppercase font-bold text-slate-450 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
          Sync Status: 100% Up-to-Date
        </span>
      </div>

      {/* Grid: 3 Quick summary indices */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Index 1 */}
        <div className="p-5 bg-gradient-to-br from-brand-600 to-indigo-700 text-white rounded-3xl shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-brand-200">KNOWLEDGE DENSITY</span>
            <Trophy className="w-4.5 h-4.5 text-brand-300" />
          </div>
          <div>
            <h4 className="font-display font-black text-2xl">Class S Tier</h4>
            <span className="text-[10px] text-brand-100 flex items-center gap-0.5 mt-1 leading-none">
              <Zap className="w-3 h-3 text-amber-300" /> Ranked in top 4% of university cohort
            </span>
          </div>
        </div>

        {/* Index 2 */}
        <div className="p-5 bg-white border border-slate-200 rounded-3xl shadow-3xs space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">RETENTION HALFLIFE</span>
            <Brain className="w-4.5 h-4.5 text-slate-400" />
          </div>
          <div>
            <h4 className="font-display font-black text-2xl text-slate-805">6.8 days</h4>
            <span className="text-[10px] text-slate-450 block mt-1 leading-none">Average days before a concept decays to 50%</span>
          </div>
        </div>

        {/* Index 3 */}
        <div className="p-5 bg-white border border-slate-200 rounded-3xl shadow-3xs space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">CONSOLIDATION INDEX</span>
            <Award className="w-4.5 h-4.5 text-slate-400" />
          </div>
          <div>
            <h4 className="font-display font-black text-2xl text-slate-805">4.8x higher</h4>
            <span className="text-[10px] text-emerald-600 font-bold block mt-1 leading-none">Compared to regular book highlighting</span>
          </div>
        </div>

      </div>

      {/* Grid: Charts (Recharts Area vs Recharts Bar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Study Hours curve Trend Chart (7 columns) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-3xs space-y-4">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 font-sans tracking-wider block">WEEKLY STUDY VOLUME CYCLE</span>
            <h3 className="font-display font-extrabold text-sm text-slate-800">Hours Practised vs Days</h3>
          </div>

          <div className="h-[250px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#fff' }} />
                <Area type="monotone" dataKey="hours" stroke="#8b5cf6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Subject Strength scores comparisons Bar chart (5 columns) */}
        <div className="lg:col-span-12 xl:col-span-5 bg-white border border-slate-205 rounded-3xl p-5 sm:p-6 shadow-3xs space-y-4">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 font-sans tracking-wider block">CURRICULUM MASTERY MARKS</span>
            <h3 className="font-display font-extrabold text-sm text-slate-800">Synthesized Subject Strengths</h3>
          </div>

          <div className="h-[250px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectData} layout="vertical" margin={{ top: 10, right: 10, left: 15, bottom: 5 }}>
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 9, fill: '#475569', fontWeight: 'bold' }} axisLine={false} tickLine={false} width={100} />
                <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                <Bar dataKey="strength" radius={[0, 8, 8, 0]} barSize={12}>
                  {subjectData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Grid: Heatmap Retention strength grids */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 text-left">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 font-sans tracking-wider block">predictive memory retention index grid</span>
          <h3 className="font-display font-extrabold text-base text-slate-900">Brain Activation Heatmaps & decay nodes</h3>
          <p className="text-[10px] text-slate-450 mt-1">Based on cognitive recall intervals, we predict your capability to solve test questions cleanly about these subjects.</p>
        </div>

        {/* Dynamic heatmap grids representing 12 active keywords */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 pt-3 text-xs leading-tight">
          {heatmapData.map((item, idx) => (
            <div 
              key={idx} 
              className="p-4 rounded-2xl bg-slate-50 border border-slate-150 flex flex-col justify-between h-[100px] hover:border-slate-350 transition-all cursor-default"
            >
              <div className="space-y-1.5">
                <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-slate-100 text-slate-500 inline-block">NODE {idx + 1}</span>
                <h5 className="font-display font-bold text-slate-800 line-clamp-1">{item.title}</h5>
              </div>

              <div className="flex justify-between items-center border-t border-slate-100 pt-2 text-[10px] font-mono leading-none">
                <span className="text-slate-450 font-sans font-medium">Memory activation:</span>
                <span className={`px-2 py-1 rounded-md font-black text-[9px] ${heatColor(item.rate)}`}>
                  {item.rate}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Legend block guides */}
        <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold uppercase text-slate-400 pt-4 border-t border-slate-100 leading-none">
          <span>Heat guide Legend:</span>
          <div className="flex items-center gap-1.5 font-sans"><div className="w-3 h-3 bg-red-400 rounded"></div> <span>Critical Decay (&lt;20%)</span></div>
          <div className="flex items-center gap-1.5 font-sans"><div className="w-3 h-3 bg-amber-300 rounded"></div> <span>Medium Curve (45%-75%)</span></div>
          <div className="flex items-center gap-1.5 font-sans"><div className="w-3 h-3 bg-emerald-500 rounded"></div> <span>Fully Retained (&gt;75%)</span></div>
        </div>
      </div>

    </div>
  );
}
