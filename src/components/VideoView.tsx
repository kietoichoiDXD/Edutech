import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, Sparkles, Youtube, Layers, Award, FileText, ChevronRight, Zap, Check } from 'lucide-react';
import { MOCK_IMAGES } from '../mockData';
import { FlashcardItem } from '../types';

interface VideoViewProps {
  onAddFlashcard: (card: Omit<FlashcardItem, 'id'>) => void;
  onNavigate: (view: string) => void;
}

interface TranscriptLine {
  time: string;
  seconds: number;
  text: string;
  speaker: string;
}

export default function VideoView({ onAddFlashcard, onNavigate }: VideoViewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeTab, setActiveTab] = useState<'summary' | 'flashcard' | 'quiz'>('summary');
  const [flashcardPrompt, setFlashcardPrompt] = useState('What molecule receives electrons at the end of the electron transport chain?');
  const [flashcardAnswer, setFlashcardAnswer] = useState('Oxygen acts as the final electron acceptor, combining with protons to form water.');
  const [cardGenerated, setCardGenerated] = useState(false);
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number | null>(null);
  const [quizAnswered, setQuizAnswered] = useState(false);

  const totalDuration = 320; // 5 mins 20s
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Synced transcript matching the duration and content
  const TRANSCRIPT: TranscriptLine[] = [
    { time: '00:00', seconds: 0, speaker: 'Prof. Miller', text: 'Welcome back to Introduction to Biochemistry. Today we examine cellular respiration.' },
    { time: '00:25', seconds: 25, speaker: 'Prof. Miller', text: 'Respiration has three main phases: Glycolysis, the citric acid cycle, and oxidative phosphorylation.' },
    { time: '01:10', seconds: 70, speaker: 'Prof. Miller', text: 'Glycolysis happens in the cytoplasm and breaks down one glucose into two pyruvate molecules.' },
    { time: '02:05', seconds: 125, speaker: 'Prof. Miller', text: 'Pyruvate then enters the mitochondrial matrix via the Pyruvate Dehydrogenase Complex.' },
    { time: '02:50', seconds: 170, speaker: 'Prof. Miller', text: 'During the Citric Acid (Krebs) cycle, we yield carbon dioxide, NADH, and FADH2 carriers.' },
    { time: '04:00', seconds: 240, speaker: 'Prof. Miller', text: 'Finally, the inner mitochondrial membrane hosts the Electron Transport Chain (ETC).' },
    { time: '04:50', seconds: 290, speaker: 'Prof. Miller', text: 'In the ETC, proton pumping powers ATP Synthase to generate approximately 32 to 34 ATP molecules.' }
  ];

  // Auto-progress simulated timer when isPlaying is true
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalDuration) {
            setIsPlaying(false);
            return totalDuration;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  // Click translation helper
  const seekTo = (seconds: number) => {
    setCurrentTime(seconds);
    setIsPlaying(true);
  };

  // Convert seconds to human format MM:SS
  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Live Flashcard Save Handler
  const handleCreateFlashcard = () => {
    if (!flashcardPrompt || !flashcardAnswer) return;
    onAddFlashcard({
      front: flashcardPrompt,
      back: flashcardAnswer,
      subject: 'Biology & Biochemistry',
      difficulty: 'medium',
      sourceDoc: 'Cellular Respiration Video Lesson'
    });
    setCardGenerated(true);
    setTimeout(() => setCardGenerated(false), 2500);
  };

  // Get active highlighted transcript based on currentTime
  const activeTranscriptIdx = TRANSCRIPT.reduce((acc, curr, index) => {
    if (currentTime >= curr.seconds) return index;
    return acc;
  }, 0);

  return (
    <div className="space-y-6 pb-12 font-sans">
      
      {/* Title Header with Breadcrumbs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="text-xs text-slate-450 font-semibold flex items-center gap-1">
            <span>Course Library</span> &rsaquo; <span>Biology & Biochemistry</span> &rsaquo; <span className="text-brand-600">Active Workspace</span>
          </div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-slate-900 mt-1">
            Introduction to Cellular Respiration & Citric Cycle
          </h1>
        </div>
        <button
          onClick={() => onNavigate('dashboard')}
          className="text-xs font-bold text-slate-500 hover:text-slate-800 bg-white border border-slate-200 px-4 py-2 rounded-xl transition-all shadow-2xs cursor-pointer"
        >
          &larr; Back to Dashboard
        </button>
      </div>

      {/* Main split learning area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Area: Video Player & Transcripts (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Simulated Premium Video Canvas */}
          <div className="bg-slate-950 rounded-3xl border border-slate-900 overflow-hidden shadow-xl aspect-video relative group">
            <img
              src={MOCK_IMAGES.cellularBiologyLecture}
              alt="Biology slides on lecture board"
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            
            {/* Visual simulation overlay during pause */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center transition-all duration-300">
                <button
                  onClick={() => setIsPlaying(true)}
                  className="w-16 h-16 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Play className="w-7 h-7 fill-white text-white translate-x-0.5" />
                </button>
              </div>
            )}

            {/* Simulated Watermark logo top left */}
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-1.5 text-[10px] font-bold text-slate-200 uppercase tracking-widest leading-none">
              <Youtube className="w-4.5 h-4.5 text-red-500 shrink-0" />
              <span>TRANSCRIPT LINKED</span>
            </div>

            {/* Action controls footer block */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 flex flex-col justify-end gap-3">
              
              {/* Timeline seek slider progress */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-slate-300 font-bold font-mono">{formatTime(currentTime)}</span>
                <div 
                  className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden relative cursor-pointer group-hover:h-2 transition-all"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const percent = (e.clientX - rect.left) / rect.width;
                    seekTo(Math.floor(percent * totalDuration));
                  }}
                >
                  <div 
                    className="bg-emerald-500 h-full rounded-full transition-all relative"
                    style={{ width: `${(currentTime / totalDuration) * 100}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md scale-0 group-hover:scale-100 transition-transform"></div>
                  </div>
                </div>
                <span className="text-[10px] text-slate-300 font-bold font-mono">{formatTime(totalDuration)}</span>
              </div>

              {/* Control buttons line */}
              <div className="flex items-center justify-between text-slate-300">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-1 hover:text-white transition-colors cursor-pointer text-slate-200"
                  >
                    {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
                  </button>
                  <button 
                    onClick={() => seekTo(0)} 
                    className="p-1 hover:text-white transition-colors cursor-pointer"
                    title="Restart"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 shrink-0 text-slate-400" />
                    <div className="w-16 bg-slate-800 h-1 rounded-full overflow-hidden">
                      <div className="bg-slate-400 h-full w-4/5"></div>
                    </div>
                  </div>
                </div>

                <div className="text-[10px] font-bold font-mono text-slate-450 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                  <span>Interactive Synchronized Player</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sync Scrolling Transcripts Panel */}
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <div>
                <h3 className="font-display font-extrabold text-sm text-slate-900">Synchronized Interactive Transcripts</h3>
                <p className="text-[10px] text-slate-450">Click any timestamp below to seek the video lecture precisely</p>
              </div>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">LIVE LOCKING</span>
            </div>

            <div className="max-h-[290px] overflow-y-auto divide-y divide-slate-100 font-sans">
              {TRANSCRIPT.map((line, idx) => {
                const isSelected = activeTranscriptIdx === idx;
                return (
                  <div 
                    key={idx} 
                    onClick={() => seekTo(line.seconds)}
                    className={`p-4 flex items-start gap-4 cursor-pointer hover:bg-slate-50 transition-colors text-left ${
                      isSelected ? 'bg-emerald-50/60 border-l-4 border-emerald-600' : ''
                    }`}
                  >
                    <div className={`px-2 py-0.5 rounded text-[10px] font-black font-mono shrink-0 ${
                      isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {line.time}
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-black uppercase text-slate-400 font-display block leading-none">{line.speaker}</span>
                      <p className={`text-xs ${
                        isSelected ? 'text-slate-850 font-semibold' : 'text-slate-600'
                      } leading-relaxed`}>
                        {line.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Area: Sidebar Interactive Widgets (Tabs) (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between">
          
          {/* Tabs Selector Bar */}
          <div className="flex border-b border-slate-150 bg-slate-50/60 p-2 gap-1">
            <button
              onClick={() => setActiveTab('summary')}
              className={`flex-1 flex justify-center items-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'summary' ? 'bg-white text-slate-900 shadow-xs border border-slate-200' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              AI Lesson Notes
            </button>

            <button
              onClick={() => setActiveTab('flashcard')}
              className={`flex-1 flex justify-center items-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'flashcard' ? 'bg-white text-slate-900 shadow-xs border border-slate-200' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Flashcard Maker
            </button>

            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex-1 flex justify-center items-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'quiz' ? 'bg-white text-slate-900 shadow-xs border border-slate-200' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              Self-Quiz
            </button>
          </div>

          {/* Active Tab Body content */}
          <div className="p-6 flex-1 min-h-[380px] flex flex-col justify-between">
            
            {activeTab === 'summary' && (
              <div className="space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Active Summary Sheet</span>
                  <span className="text-[10px] text-purple-600 font-extrabold bg-purple-50 px-2 py-0.5 rounded-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3 animate-spin" /> Grounded Summary
                  </span>
                </div>

                <div className="space-y-4 text-slate-650 text-xs leading-relaxed font-sans">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">1. Cellular Respiration Blueprint</h4>
                    <p>It is the process by which cells extract energy from glucose using oxygen. Its final yields include water, carbon dioxide, and molecular ATP.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">2. Anaerobic Glycolysis</h4>
                    <p>Occurring inside cytoplasm. 1 Glucose (6-carbons) splits into 2 Pyruvate (3-carbons). Yields a fast 2 ATP and 2 NADH molecules.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">3. Matrix Citric Acid Cycles</h4>
                    <p>Pyruvate turns to Acetyl-CoA. Relational catalysts yield molecules of NADH, FADH2, and CO2, driving cellular electron grids.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">4. Oxidative Phosphorylation Structure</h4>
                    <p>Electrons traverse cross-membrane complexes, pushing hydrogen atoms outward to rotate the ATP Synthase stalks, releasing up to 34 ATPs.</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Compiled: Cornell biochemistry deck</span>
                  <a href="#summary-pdf" className="font-semibold text-emerald-600 hover:underline">Download Summary &rarr;</a>
                </div>
              </div>
            )}

            {activeTab === 'flashcard' && (
              <div className="space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-3 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Live Flashcard Maker</span>
                    <span className="text-[9px] uppercase tracking-wider font-extrabold text-amber-600">Active Deck Link</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-normal">
                    Generate custom spaced-repetition flashcards directly based on active textbook quotes or video transcript bookmarks.
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-650">Card Front (Prompt/Question)</label>
                      <textarea
                        value={flashcardPrompt}
                        onChange={(e) => setFlashcardPrompt(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-brand-500 min-h-[60px]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-650">Card Back (Active Answer/Rationale)</label>
                      <textarea
                        value={flashcardAnswer}
                        onChange={(e) => setFlashcardAnswer(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-brand-500 min-h-[70px]"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  {cardGenerated ? (
                    <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-150 text-xs font-semibold text-center flex items-center justify-center gap-1.5 animate-pulse">
                      <Check className="w-4 h-4" /> Customized Flashcard Added with citations!
                    </div>
                  ) : (
                    <button
                      onClick={handleCreateFlashcard}
                      className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md shadow-brand-500/10 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      Add to Vocabulary Cards Pool
                    </button>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'quiz' && (
              <div className="space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-4 text-left">
                  <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider block">Video Quiz Check</span>
                  
                  <div className="p-4 bg-slate-50/70 border border-slate-200 rounded-2xl relative">
                    <div className="absolute top-3 right-3 p-1.5 bg-brand-100 rounded-lg text-brand-600">
                      <Zap className="w-3 h-3" />
                    </div>
                    <span className="text-[9px] uppercase tracking-wider font-extrabold text-brand-600">Immediate recall check</span>
                    <h5 className="text-xs font-bold text-slate-800 leading-normal mt-1">
                      How many net ATP are directly produced during the anaerobic glycolysis phase per glucose?
                    </h5>
                  </div>

                  <div className="space-y-2">
                    {['Zero ATP', '34 ATP', '2 Net ATP', '12 ATP'].map((opt, idx) => {
                      const isCorrect = idx === 2;
                      const isSelected = selectedQuizIdx === idx;
                      return (
                        <button
                          key={idx}
                          onClick={() => {
                            if (!quizAnswered) {
                              setSelectedQuizIdx(idx);
                              setQuizAnswered(true);
                            }
                          }}
                          className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex justify-between items-center cursor-pointer ${
                            quizAnswered
                              ? isCorrect
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold'
                                : isSelected
                                  ? 'bg-red-50 border-red-300 text-red-800 font-medium'
                                  : 'bg-slate-50 border-slate-200 text-slate-400'
                              : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-350'
                          }`}
                        >
                          <span>{opt}</span>
                          {quizAnswered && isCorrect && <span className="text-[10px] text-emerald-650 uppercase font-black font-mono">CORRECT &bull; +20xp</span>}
                          {quizAnswered && isSelected && !isCorrect && <span className="text-[10px] text-red-650 uppercase font-bold font-mono">Incorrect</span>}
                        </button>
                      );
                    })}
                  </div>

                  {quizAnswered && (
                    <p className="text-[11px] text-slate-500 bg-slate-50 p-3 rounded-xl leading-relaxed border border-slate-100">
                      <span className="font-bold text-slate-700">Explaining:</span> Glycolysis yields 4 ATP, but consumes 2 ATP in the initial hexokinase/phosphofructokinase investment steps, leaving a net gain of exactly 2.
                    </p>
                  )}
                </div>

                {quizAnswered && (
                  <button
                    onClick={() => {
                      setSelectedQuizIdx(null);
                      setQuizAnswered(false);
                    }}
                    className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-750 font-semibold text-xs rounded-xl transition-all font-sans cursor-pointer text-center"
                  >
                    Reset and Try Again
                  </button>
                )}
              </div>
            )}

          </div>

          {/* Sticky footer index citation info */}
          <div className="bg-slate-50 border-t border-slate-150 p-4 text-[10px] text-slate-400 leading-normal flex items-center justify-between">
            <span>Video Duration: 5m 20s</span>
            <span>References: Yale MCB110 Lecture 3</span>
          </div>

        </div>
      </div>

    </div>
  );
}
