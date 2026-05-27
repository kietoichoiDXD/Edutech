import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Award, Clock, ArrowRight, CheckCircle, AlertTriangle, HelpCircle, Volume2, VolumeX, Sparkles, RefreshCw } from 'lucide-react';
import { MOCK_QUIZ_QUESTIONS } from '../mockData';

export default function QuizView() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(180); // 3 minutes
  const [isQuizComplete, setIsQuizComplete] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Active quiz source array
  const questions = MOCK_QUIZ_QUESTIONS;

  // Start ticking clock countdown
  useEffect(() => {
    if (!isQuizComplete && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining((t) => {
          if (t <= 1) {
            setIsQuizComplete(true);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isQuizComplete, timeRemaining]);

  // Convert timer values to MM:SS formats
  const formatTimeMinutes = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOptionClick = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedIdx(optionIndex);
    setIsAnswered(true);

    const activeQuestion = questions[currentIndex];
    const isCorrect = optionIndex === activeQuestion.correctIndex;
    if (isCorrect) {
      setCurrentScore((s) => s + 20); // Each correct counts +20xp
    }
  };

  const handleNextBtnClick = () => {
    setIsAnswered(false);
    setSelectedIdx(null);
    setShowHint(false);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsQuizComplete(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentIndex(0);
    setSelectedIdx(null);
    setIsAnswered(false);
    setCurrentScore(0);
    setTimeRemaining(180);
    setIsQuizComplete(false);
    setShowHint(false);
  };

  const activeQ = questions[currentIndex];

  return (
    <div className="space-y-6 pb-12 font-sans text-left selection:bg-brand-500 selection:text-white">
      
      {/* Quiz Top Action Bar with Countdown timers */}
      <div className="flex justify-between items-center bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 shadow-lg">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-brand-300 font-display">CELL RECOVERY QUIZ CHALLENGE</span>
          <h2 className="font-display font-black text-lg">Active Session Practice</h2>
        </div>

        <div className="flex items-center gap-4">
          {/* Sound simulation setting icons */}
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors"
            title={isMuted ? 'Unmute Sound FX' : 'Mute Sound FX'}
          >
            {isMuted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5" />}
          </button>

          {/* Real TICKING countdown counter widget */}
          <div className="px-4 py-2 bg-slate-850 rounded-xl border border-slate-800 flex items-center gap-2 text-xs font-bold text-slate-100">
            <Clock className="w-4 h-4 text-brand-400 animate-pulse" />
            <span className="font-mono">{formatTimeMinutes(timeRemaining)}</span>
          </div>
        </div>
      </div>

      {isQuizComplete ? (
        /* REPORT CARD SCREEN */
        <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-205 p-8 text-center space-y-6 shadow-md">
          <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center text-brand-650 mx-auto border border-brand-100">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-extrabold text-2xl text-slate-900">Weekly Quiz Complete!</h3>
            <p className="text-xs text-slate-500">Your results have been logged and compiled in the Performance Analytics Hub.</p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150">
              <span className="text-[10px] uppercase text-slate-400 font-bold font-sans">Final Score</span>
              <p className="font-display font-black text-2xl text-slate-800 mt-1">{currentScore} XP</p>
              <span className="text-[9px] text-emerald-600 block mt-0.5">+{currentScore / 20} Correct Answers</span>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150">
              <span className="text-[10px] uppercase text-slate-400 font-bold font-sans">Accuracy</span>
              <p className="font-display font-black text-2xl text-slate-800 mt-1">
                {Math.round(((currentScore / 20) / questions.length) * 100) || 0}%
              </p>
              <span className="text-[9px] text-slate-500 block mt-0.5">{questions.length} total questions</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            Congratulations Alex! Retrying this session will review these core neural derivatives and mitochondrial matrix reactant values to fully solidify the synaptic retention.
          </p>

          <button
            onClick={handleResetQuiz}
            className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-505/20 transition-all flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Restart Quiz Session
          </button>
        </div>
      ) : (
        /* ACTIVE QUESTION WORKSPACE */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Question + Choices Grid (8 Cols) */}
          <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            
            {/* Header counters */}
            <div className="flex justify-between items-center text-xs text-slate-400 font-bold leading-none select-none">
              <span className="font-display uppercase text-brand-600 tracking-wider">CELL RES & MACHINE LEARNING DECK</span>
              <span>Question {currentIndex + 1} of {questions.length}</span>
            </div>

            {/* Progress line */}
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-brand-600 h-full rounded-full transition-all"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            {/* Active Question Title text */}
            <h4 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight leading-snug">
              {activeQ.question}
            </h4>

            {/* Choices list clickables */}
            <div className="space-y-3">
              {activeQ.options.map((opt, i) => {
                const isCorrect = i === activeQ.correctIndex;
                const isSelected = selectedIdx === i;

                return (
                  <button
                    key={i}
                    onClick={() => handleOptionClick(i)}
                    className={`w-full text-left p-4.5 rounded-2xl text-xs transition-all flex justify-between items-center cursor-pointer ${
                      isAnswered
                        ? isCorrect
                          ? 'bg-emerald-50 border-2 border-emerald-500 text-emerald-900 font-bold shadow-xs'
                          : isSelected
                            ? 'bg-red-50 border-2 border-red-400 text-red-950 font-medium'
                            : 'bg-slate-50 border border-slate-200 text-slate-400'
                        : 'bg-white hover:bg-slate-50/80 border border-slate-200 text-slate-700 hover:border-slate-350 focus:bg-slate-50'
                    }`}
                  >
                    <span>{opt}</span>
                    {isAnswered && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />}
                    {isAnswered && isSelected && !isCorrect && <AlertTriangle className="w-4 h-4 text-red-650 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Immediate active answer detailed explaining rationales */}
            {isAnswered && (
              <div className="p-5 bg-slate-50/90 rounded-2xl border border-slate-150 text-xs animate-fadeIn text-slate-650 leading-relaxed font-sans mt-4">
                <div className="flex gap-2.5 items-start">
                  <div className={`p-1 px-1.5 rounded text-[9px] uppercase font-black tracking-wider shrink-0 leading-none ${
                    selectedIdx === activeQ.correctIndex ? 'bg-emerald-100 text-emerald-700' : 'bg-red-105 text-red-700'
                  }`}>
                    {selectedIdx === activeQ.correctIndex ? 'Correct answer' : 'Incorrect choice'}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800">Review & Explanation:</h5>
                    <p className="mt-1">{activeQ.rationale}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Button logic line */}
            <div className="flex justify-between items-center pt-2">
              <span className="text-[10px] text-slate-400 select-none">&bull; Submit to commit score &bull;</span>
              {isAnswered && (
                <button
                  onClick={handleNextBtnClick}
                  className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{currentIndex + 1 === questions.length ? 'Show Results report' : 'Go to next question'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>

          {/* Sidebar Area: Hints & Active Score Tracker (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Scorecard panel */}
            <div className="bg-white border border-slate-205 rounded-3xl p-5 shadow-xs space-y-4">
              <h5 className="font-display font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-2">Active Scorecards</h5>
              
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl leading-tight">
                  <span className="text-[10px] text-slate-400 font-bold font-sans">Accumulated</span>
                  <p className="font-display font-black text-xl text-brand-650 mt-1">{currentScore} XP</p>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl leading-tight">
                  <span className="text-[10px] text-slate-400 font-bold font-sans">Correct Hits</span>
                  <p className="font-display font-black text-xl text-slate-850 mt-1">
                    {currentScore / 20} / {currentIndex + (isAnswered ? 1 : 0)}
                  </p>
                </div>
              </div>
            </div>

            {/* Smart hints panel */}
            <div className="bg-white border border-slate-205 rounded-3xl p-5 shadow-xs space-y-3.5">
              <div className="flex justify-between items-center">
                <h5 className="font-display font-extrabold text-sm text-slate-900">Stuck? Use Hint</h5>
                <HelpCircle className="w-4 h-4 text-slate-450" />
              </div>

              {showHint ? (
                <div className="p-3 bg-brand-50 border border-brand-105 rounded-2xl text-[11px] text-brand-850 italic font-sans leading-relaxed">
                  {activeQ.hint}
                </div>
              ) : (
                <button
                  onClick={() => setShowHint(true)}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-750 font-bold text-xs rounded-xl transition-colors cursor-pointer text-center"
                >
                  Reveal AI Question Hint
                </button>
              )}
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
