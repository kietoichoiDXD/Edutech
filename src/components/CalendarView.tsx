import { useState } from 'react';
import { Calendar, Brain, Plus, CheckCircle, RefreshCw, Sparkles, Clock, Target, AlertCircle } from 'lucide-react';
import { DailySchedule, StudyTask } from '../types';
import { INITIAL_CALENDAR } from '../mockData';

export default function CalendarView() {
  const [weeklySchedule, setWeeklySchedule] = useState<DailySchedule[]>(INITIAL_CALENDAR);
  const [selectedDayIdx, setSelectedDayIdx] = useState(2); // Wednesday (Today!) is active by default
  const [isGenerating, setIsGenerating] = useState(false);

  // AI custom configuration values
  const [targetSubject, setTargetSubject] = useState('Artificial Intelligence');
  const [studyCapHours, setStudyCapHours] = useState('4 hours');

  // Interactive toggle checkmarks
  const handleToggleTask = (taskIndex: number) => {
    setWeeklySchedule((prevSchedule) => {
      const copy = [...prevSchedule];
      const activeDay = { ...copy[selectedDayIdx] };
      const tasksCopy = [...activeDay.tasks];
      
      tasksCopy[taskIndex] = {
        ...tasksCopy[taskIndex],
        completed: !tasksCopy[taskIndex].completed
      };

      activeDay.tasks = tasksCopy;
      copy[selectedDayIdx] = activeDay;
      return copy;
    });
  };

  // Re-generate current active study schedule simulation
  const handleRegeneratePlan = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setWeeklySchedule((prev) => {
        const copy = [...prev];
        const day = { ...copy[selectedDayIdx] };
        
        // Populate custom new tasks based on variables!
        day.focusTopic = `AI Study on ${targetSubject}`;
        day.tasks = [
          { id: `t-gen-1`, title: `Deep review of ${targetSubject} foundation slides`, durationMinutes: 45, completed: false, timeSlot: '09:30 AM', category: 'reading' },
          { id: `t-gen-2`, title: `Solve custom synthesized ${targetSubject} self-questions`, durationMinutes: 20, completed: false, timeSlot: '11:45 AM', category: 'quiz' },
          { id: `t-gen-3`, title: `Active vocab mastery reviews (${studyCapHours} cap limit)`, durationMinutes: 30, completed: false, timeSlot: '03:15 PM', category: 'review' }
        ];

        copy[selectedDayIdx] = day;
        return copy;
      });
      setIsGenerating(false);
    }, 1500);
  };

  const activeDay = weeklySchedule[selectedDayIdx];

  // Compute stats of progress for the active day
  const totalTasks = activeDay.tasks.length;
  const completedTasks = activeDay.tasks.filter((t) => t.completed).length;
  const pctCompleted = Math.round((completedTasks / totalTasks) * 100) || 0;

  return (
    <div className="space-y-6 pb-12 font-sans text-left selection:bg-brand-500 selection:text-white">
      
      {/* Page Title area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-slate-900">
            Intelligent Study Planner & Plans
          </h1>
          <p className="text-xs text-slate-450 leading-normal">
            A predicted daily schedule aligned with your syllabus modules and spaced repetition review dates.
          </p>
        </div>
        <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">
          Week 21 Calendar Plan
        </span>
      </div>

      {/* Week Day Picker Banner */}
      <div className="grid grid-cols-5 gap-3">
        {weeklySchedule.map((day, idx) => {
          const isSelected = idx === selectedDayIdx;
          const isTodayWed = idx === 2; // Wednesday May 25 is today!

          return (
            <div
              key={idx}
              onClick={() => setSelectedDayIdx(idx)}
              className={`p-4 rounded-2xl border text-center cursor-pointer transition-all ${
                isSelected
                  ? 'bg-slate-900 text-slate-50 border-slate-900 shadow-md transform hover:scale-[1.01]'
                  : 'bg-white hover:bg-slate-100 border-slate-205 text-slate-650'
              } relative`}
            >
              <span className="text-[10px] font-bold uppercase tracking-wider block">{day.dayName}</span>
              <span className="font-display font-extrabold text-lg block mt-0.5">{day.dateStr.split(' ')[1]}</span>
              
              {isTodayWed && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-brand-600 text-white rounded-full text-[7px] font-black px-1.5 py-0.5 tracking-wider uppercase leading-none border border-white">
                  Today
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Main split interactive calendar board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Panel: Tasks details (8 Grid cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 bg-slate-50/70 border border-slate-150 rounded-2xl gap-4">
            <div>
              <span className="text-[9px] font-black tracking-widest text-brand-650 uppercase font-display leading-none block">ACTIVE TOPIC TARGET</span>
              <h3 className="font-display font-black text-base text-slate-850 mt-1">{activeDay.focusTopic}</h3>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-slate-650 bg-white border border-slate-200 p-2 px-3 rounded-xl shadow-3xs">
              <CheckCircle className="w-4.5 h-4.5 text-emerald-500" />
              <span>{pctCompleted}% Tasks Done</span>
            </div>
          </div>

          <div className="space-y-3.5">
            <h4 className="text-xs font-black text-slate-450 uppercase tracking-widest font-display pb-1 border-b border-slate-100">Daily learning schedules:</h4>
            
            {activeDay.tasks.map((task, idx) => (
              <div
                key={task.id}
                className={`p-4.5 border border-slate-200 rounded-2xl flex items-center justify-between gap-4 transition-all hover:bg-slate-50/50 ${
                  task.completed ? 'bg-slate-50/60 opacity-80' : 'bg-white'
                }`}
              >
                <div className="flex items-center gap-4.5">
                  {/* High Quality Reactive Checkbox Input */}
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggleTask(idx)}
                    className="w-5 h-5 rounded-md border-slate-300 text-brand-650 focus:ring-brand-500 cursor-pointer transition-all"
                  />
                  <div>
                    <h5 className={`text-xs font-bold transition-all ${
                      task.completed ? 'line-through text-slate-400 font-medium' : 'text-slate-800'
                    }`}>
                      {task.title}
                    </h5>
                    <div className="flex items-center gap-2 mt-1 text-[10px] font-medium text-slate-400">
                      <span className="flex items-center gap-0.5"><Clock className="w-3.5 h-3.5 text-slate-350" /> {task.timeSlot}</span>
                      <span>&bull;</span>
                      <span className="uppercase tracking-wide text-brand-505 font-semibold text-[9px]">{task.category} &bull; {task.durationMinutes} mins</span>
                    </div>
                  </div>
                </div>

                <span className={`p-1 px-2 text-[9px] font-black uppercase tracking-wider rounded-lg border ${
                  task.completed 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-150' 
                    : 'bg-indigo-50 text-indigo-700 border-indigo-150 text-[8px]'
                }`}>
                  {task.completed ? 'Complete' : 'Scheduled'}
                </span>
              </div>
            ))}
          </div>

          {/* Prompt guide notice */}
          <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-100 text-[11px] text-slate-650 flex items-start gap-2 max-w-2xl">
            <AlertCircle className="w-4 h-4 text-amber-550 shrink-0 mt-0.5" />
            <span>Click on task checkboxes to toggle your daily completions! Aligns with Spaced Repetition score charts automatically.</span>
          </div>
        </div>

        {/* Right Panel: AI Planner form constraints (4 cols) */}
        <div className="lg:col-span-4 bg-white border border-slate-250 rounded-3xl p-5 shadow-xs space-y-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4.5 h-4.5 text-brand-600 animate-pulse" />
              <h4 className="font-display font-extrabold text-sm text-slate-900">AI Plan Re-Generator</h4>
            </div>
            <p className="text-[10px] text-slate-450 leading-relaxed font-sans">
              Enter target variables and re-synthesize this daily schedule centered to specific learning goals.
            </p>
          </div>

          <div className="space-y-4 pt-1 text-xs">
            {/* Form variable 1 */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-700 uppercase">Focus Syllabus Subject:</label>
              <select
                value={targetSubject}
                onChange={(e) => setTargetSubject(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-205 outline-none rounded-xl"
              >
                <option value="Artificial Intelligence">Artificial Intelligence</option>
                <option value="Biology & Biochemistry">Biology & Biochemistry</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Physics & Engineering">Physics & Engineering</option>
              </select>
            </div>

            {/* Form variable 2 */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-700 uppercase font-sans">Target Session Hours Limit:</label>
              <select
                value={studyCapHours}
                onChange={(e) => setStudyCapHours(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-205 outline-none rounded-xl"
              >
                <option value="2 hours">2 hours (Express review)</option>
                <option value="3 hours">3 hours (Standard syllabus)</option>
                <option value="4 hours">4 hours (Deep study session)</option>
                <option value="6 hours">6 hours (Exam preparation prep)</option>
              </select>
            </div>

            {/* Simulated generation button with spinner */}
            {isGenerating ? (
              <div className="p-3 bg-brand-50 border border-brand-100 text-brand-700 font-bold text-center rounded-xl flex items-center justify-center gap-2 animate-pulse leading-none">
                <RefreshCw className="w-4.5 h-4.5 animate-spin" />
                Planning schedule blocks...
              </div>
            ) : (
              <button
                onClick={handleRegeneratePlan}
                className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-md transition-colors cursor-pointer text-center block"
              >
                Synchronize & Re-Generate AI Study Plan
              </button>
            )}
          </div>

          {/* Simple study tip card */}
          <div className="p-4 bg-slate-50 rounded-2xl space-y-2 border border-slate-150">
            <span className="text-[9px] font-black uppercase text-slate-400">STUDY COACH TIP</span>
            <p className="text-[10px] text-slate-650 leading-relaxed font-sans">
              Take a structured 5-minute break for every 25 minutes of deep learning (the classic academic Pomodoro rule). This replenishes neurotransmitter stores inside your hippocampus!
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
