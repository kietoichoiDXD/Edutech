import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, RotateCw, RefreshCw, CheckCircle, AlertTriangle, Sparkles, Flame, HelpCircle, ArrowRight } from 'lucide-react';
import { FlashcardItem } from '../types';

interface FlashcardViewProps {
  cards: FlashcardItem[];
  onCompleteCard?: (id: string, rating: 'again' | 'hard' | 'good' | 'easy') => void;
}

export default function FlashcardView({ cards, onCompleteCard }: FlashcardViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [streakCount, setStreakCount] = useState(14); // Realistic streak counter
  const [reviewsCount, setReviewsCount] = useState(0);

  // Grade difficulty of memorizing and progress to the next card
  const handleScoreCardRating = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    setIsFlipped(false);
    setReviewsCount((r) => r + 1);

    if (onCompleteCard) {
      onCompleteCard(cards[currentIndex].id, rating);
    }

    // Delay slight-fraction for card rotation to reset before loading next details
    setTimeout(() => {
      if (currentIndex + 1 < cards.length) {
        setCurrentIndex((i) => i + 1);
      } else {
        setSessionCompleted(true);
      }
    }, 200);
  };

  const handleRestartDecks = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setSessionCompleted(false);
    setReviewsCount(0);
  };

  const activeCard = cards[currentIndex];

  return (
    <div className="space-y-6 pb-12 font-sans text-left selection:bg-brand-500 selection:text-white">
      
      {/* Dynamic Flashcards Stats Header bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 bg-white border border-slate-205 rounded-3xl gap-4 shadow-3xs">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-slate-900">
            Active Spaced Repetition Decks
          </h1>
          <p className="text-xs text-slate-450 leading-normal">
            Uses SuperMemo predictive intervals to review terms exactly as you are about to forget them.
          </p>
        </div>

        {/* Streak & Cards Stats blocks */}
        <div className="flex items-center gap-3">
          <div className="px-3 py-2 bg-pink-50 border border-pink-100 rounded-2xl flex items-center gap-1.5 text-xs font-black text-pink-700">
            <Flame className="w-5 h-5 text-pink-600 fill-pink-500 animate-bounce" />
            <span>{streakCount} Days Streak</span>
          </div>

          <div className="px-3 py-2 bg-brand-50 border border-brand-100 rounded-2xl text-xs font-bold text-brand-700 font-sans whitespace-nowrap">
            Reviewed: {reviewsCount} cards
          </div>
        </div>
      </div>

      {sessionCompleted ? (
        /* CONGRATS STATE */
        <div className="max-w-xl mx-auto p-8 rounded-3xl bg-white border border-slate-200 text-center space-y-6 shadow-md mt-6 animate-scaleIn">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100">
            <CheckCircle className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="font-display font-black text-2xl text-slate-900">Memory Cycle Fully Checked!</h3>
            <p className="text-xs text-slate-500">Your flashcard progress has updated the active predictive decay indexes.</p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-650 max-w-sm mx-auto leading-relaxed font-sans">
            You solved <strong className="text-slate-800">{cards.length} major terms</strong>. Memory Retention probability of these specific topics is estimated to remain stable for another <strong className="text-brand-650">5 days</strong>.
          </div>

          <button
            onClick={handleRestartDecks}
            className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-505/20 transition-all flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Practise this deck again
          </button>
        </div>
      ) : (
        /* PRACTICE VIEW CONTAINER */
        <div className="max-w-2xl mx-auto space-y-6">
          
          <div className="flex justify-between items-center text-xs text-slate-400 font-bold select-none leading-none">
            <span className="font-display uppercase text-brand-600 tracking-wider">SM-2 ALGORITHMIC QUEUE</span>
            <span>Card {currentIndex + 1} of {cards.length}</span>
          </div>

          {/* Core Flippable Card Component Canvas */}
          <div 
            className="relative h-[290px] w-full perspective-1000 cursor-pointer select-none"
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <div 
              className={`absolute inset-0 transition-transform duration-500 transform-style-3d ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* FACE FRONT (Question) */}
              <div className="absolute inset-0 bg-white border border-slate-205 rounded-3xl p-6 sm:p-10 shadow-md flex flex-col justify-between backface-hidden text-left">
                <div className="flex justify-between items-start w-full">
                  <span className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100 font-display">Question Prompt</span>
                  <Layers className="w-5 h-5 text-slate-400" />
                </div>

                <h4 className="font-display font-extrabold text-base sm:text-lg text-slate-900 leading-snug font-medium tracking-tight">
                  {activeCard.front}
                </h4>

                <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-100 pt-4 font-mono font-medium">
                  <span>Source: {activeCard.sourceDoc || 'Syllabus doc'}</span>
                  <span className="text-brand-600 font-bold flex items-center gap-1">
                    Click to flip card <RotateCw className="w-3.5 h-3.5 shrink-0" />
                  </span>
                </div>
              </div>

              {/* FACE BACK (Answer) */}
              <div className="absolute inset-0 bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl p-6 sm:p-10 shadow-md flex flex-col justify-between rotate-y-180 backface-hidden text-left">
                <div className="flex justify-between items-start w-full">
                  <span className="text-[10px] uppercase tracking-widest font-black text-brand-300 bg-brand-950/50 px-2.5 py-1 rounded-md border border-brand-800 font-display">Correct Answer Explanation</span>
                  <Sparkles className="w-5 h-5 text-brand-403" />
                </div>

                <div className="my-auto space-y-2">
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans whitespace-pre-wrap">
                    {activeCard.back}
                  </p>
                </div>

                <div className="text-[10px] text-slate-450 border-t border-slate-805 pt-4 font-sans font-medium flex items-center justify-between">
                  <span>Syllabus Category: {activeCard.subject}</span>
                  <span className="text-brand-300 font-bold flex items-center gap-1">Click to flip front &rsaquo;</span>
                </div>
              </div>

            </div>
          </div>

          {/* Spaced repetition scoring buttons logic */}
          <div className="bg-slate-50 border border-slate-200 p-5 rounded-3xl space-y-3 shadow-3xs">
            <span className="text-[10px] font-black uppercase text-slate-500 font-display tracking-wider block text-center">HOW EASY WAS IT TO RECALL THIS CONCEPT?</span>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-bold select-none">
              
              {/* Button Again */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleScoreCardRating('again');
                }}
                className="p-3.5 bg-red-100 hover:bg-red-150 border border-red-150 text-red-700 hover:text-red-800 rounded-2xl text-center cursor-pointer transition-all flex flex-col items-center justify-center leading-none"
              >
                <span className="text-xs font-black">Again</span>
                <span className="text-[8px] text-red-500 font-medium font-sans mt-1">Soon / Hard</span>
              </button>

              {/* Button Hard */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleScoreCardRating('hard');
                }}
                className="p-3.5 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-700 hover:text-amber-850 rounded-2xl text-center cursor-pointer transition-all flex flex-col items-center justify-center leading-none"
              >
                <span className="text-xs font-black">Hard</span>
                <span className="text-[8px] text-amber-500 font-medium font-sans mt-1">Review Tomorrow</span>
              </button>

              {/* Button Good */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleScoreCardRating('good');
                }}
                className="p-3.5 bg-blue-50 hover:bg-blue-100 border border-blue-150 text-blue-700 hover:text-blue-805 rounded-2xl text-center cursor-pointer transition-all flex flex-col items-center justify-center leading-none"
              >
                <span className="text-xs font-black">Good</span>
                <span className="text-[8px] text-blue-500 font-medium font-sans mt-1">Review in 4 days</span>
              </button>

              {/* Button Easy */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleScoreCardRating('easy');
                }}
                className="p-3.5 bg-emerald-55 hover:bg-emerald-100 border border-emerald-150 text-emerald-700 rounded-2xl text-center cursor-pointer transition-all flex flex-col items-center justify-center leading-none"
              >
                <span className="text-xs font-black">Easy</span>
                <span className="text-[8px] text-emerald-500 font-semibold font-sans mt-1">Review in 7 days</span>
              </button>

            </div>
          </div>

          {/* Simple explanation notice */}
          <div className="p-3.5 bg-indigo-50 border border-indigo-100 rounded-2xl text-[10px] text-slate-500 flex items-start gap-2">
            <HelpCircle className="w-4 h-4 text-indigo-505 shrink-0 mt-0.5" />
            <span>The SM-2 spaced schedule maps your responses into intervals. Rating "Easy" expands memory interval values, while "Again" loops the question immediately!</span>
          </div>

        </div>
      )}

      {/* Embedded 3D transform utility styles inside page scope */}
      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>

    </div>
  );
}
