import { useState } from 'react';
import { BookOpen, Search, Filter, Volume2, Sparkles, ChevronRight, Edit3, Check, Star } from 'lucide-react';
import { VocabTerm } from '../types';

interface VocabularyViewProps {
  terms: VocabTerm[];
  onUpdateTerm: (updated: VocabTerm) => void;
}

export default function VocabularyView({ terms, onUpdateTerm }: VocabularyViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [editingTermId, setEditingTermId] = useState<string | null>(null);
  const [editDef, setEditDef] = useState('');
  const [editContext, setEditContext] = useState('');

  // Sorter filtering
  const filteredTerms = terms.filter((term) => {
    const matchesSearch = term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          term.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          term.context.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSubject = selectedSubject === 'All' ? true : term.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  // Handle saving modifications of terms
  const handleSaveTextChanges = (termObj: VocabTerm) => {
    if (!editDef) return;
    onUpdateTerm({
      ...termObj,
      definition: editDef,
      context: editContext
    });
    setEditingTermId(null);
  };

  // Launch text modifications panels
  const startEditing = (termObj: VocabTerm) => {
    setEditingTermId(termObj.id);
    setEditDef(termObj.definition);
    setEditContext(termObj.context);
  };

  const masteryColors = (level: number) => {
    if (level <= 2) return 'bg-red-100 text-red-750';
    if (level === 3) return 'bg-amber-100 text-amber-700';
    return 'bg-emerald-100 text-emerald-700';
  };

  const masteryLabel = (level: number) => {
    if (level <= 1) return 'Unfamiliar';
    if (level === 2) return 'Recognized';
    if (level === 3) return 'Reviewing';
    if (level === 4) return 'Mastered';
    return 'Grounded / Deeply Retained';
  };

  const subjects = ['All', 'Artificial Intelligence', 'Biology & Biochemistry', 'Computer Science'];

  return (
    <div className="space-y-6 pb-12 font-sans">
      
      {/* Title Header area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-slate-900">
            Smart Vocabulary Notebook
          </h1>
          <p className="text-xs text-slate-450 leading-normal">
            Your active glossary compiled from slide chapters and study reports. Includes mastery gauges.
          </p>
        </div>
        <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">
          Total: {terms.length} active cognitive links
        </span>
      </div>

      {/* Toolbar Search / Filter row */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3.5 shadow-2xs">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search words, keys, keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-brand-500 rounded-xl text-xs outline-none transition-all"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1 overflow-x-auto">
          <span className="text-[10px] uppercase font-bold text-slate-400 shrink-0 self-center mr-1">Sort Category:</span>
          {subjects.map((subj) => (
            <button
              key={subj}
              onClick={() => setSelectedSubject(subj)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                selectedSubject === subj
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {subj}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List Rows of Terms */}
      <div className="space-y-4 text-left">
        {filteredTerms.map((word) => (
          <div
            key={word.id}
            className="p-5 sm:p-6 bg-white border border-slate-200 rounded-3xl shadow-3xs hover:shadow-2xs transition-all flex flex-col md:flex-row justify-between gap-6 overflow-hidden relative group"
          >
            {/* Left Portion: Term name & text descriptions */}
            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display font-extrabold text-base text-slate-900 group-hover:text-brand-600 transition-colors">
                  {word.term}
                </h3>
                {word.pronunciation && (
                  <span className="text-[11px] text-slate-400 font-mono flex items-center gap-0.5 px-1.5 py-0.5 bg-slate-50 border border-slate-100 rounded-md">
                    <Volume2 className="w-3 h-3 text-slate-450 cursor-pointer" /> {word.pronunciation}
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-brand-50 text-brand-600 border border-brand-100/40">
                  {word.subject}
                </span>
              </div>

              {editingTermId === word.id ? (
                <div className="space-y-3 pt-2 text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 text-[10px]">Edit definition content</label>
                    <textarea
                      value={editDef}
                      onChange={(e) => setEditDef(e.target.value)}
                      className="w-full p-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg outline-none text-xs focus:border-brand-500 min-h-[50px]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 text-[10px]">Edit contextual example</label>
                    <textarea
                      value={editContext}
                      onChange={(e) => setEditContext(e.target.value)}
                      className="w-full p-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg outline-none text-xs focus:border-brand-500 min-h-[40px]"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSaveTextChanges(word)}
                      className="px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" /> Save Changes
                    </button>
                    <button
                      onClick={() => setEditingTermId(null)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-650 rounded-lg font-medium cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-xs leading-relaxed">
                  <p className="text-slate-650 leading-relaxed font-sans font-medium">
                    {word.definition}
                  </p>
                  <p className="text-slate-450 italic pl-3 border-l-2 border-slate-200 font-sans">
                    Usage: &ldquo;{word.context}&rdquo;
                  </p>
                </div>
              )}

              <div className="text-[10px] text-slate-400 font-medium">
                Textbook citation:{' '}
                <span className="font-semibold text-slate-500">{word.sourceDoc || 'Unsorted'}</span>
              </div>
            </div>

            {/* Right Portion: Mastery Gauges with Slider controllers */}
            <div className="w-full md:w-[220px] shrink-0 border-t md:border-t-0 md:border-l border-slate-100 pt-5 md:pt-0 md:pl-6 flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-550 font-display">Memory Mastery:</span>
                  <span className={`px-2 py-0.5 rounded-lg font-bold text-[10px] leading-none ${masteryColors(word.mastery)}`}>
                    Level {word.mastery}/5
                  </span>
                </div>
                {/* Mastery label description */}
                <span className="text-[10px] text-slate-400 block tracking-wide font-sans">{masteryLabel(word.mastery)}</span>
              </div>

              {/* Real interactive familiarity slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold font-mono">
                  <span>1 (Weak)</span>
                  <span>5 (Grounded)</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={word.mastery}
                  onChange={(e) => {
                    onUpdateTerm({
                      ...word,
                      mastery: Number(e.target.value)
                    });
                  }}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-650 hover:accent-brand-700"
                />
              </div>

              {/* Action options */}
              <div className="flex gap-2 justify-end pt-2 text-[11px] text-slate-400 font-semibold items-center">
                {editingTermId !== word.id && (
                  <button
                    onClick={() => startEditing(word)}
                    className="p-1 px-2 text-slate-500 hover:text-brand-600 hover:bg-brand-50 rounded-lg flex items-center gap-1 transition-all"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit Definition
                  </button>
                )}
                {word.lastReviewed && (
                  <span className="text-[10px] text-slate-400">Review: {word.lastReviewed}</span>
                )}
              </div>
            </div>

          </div>
        ))}

        {filteredTerms.length === 0 && (
          <div className="text-center p-14 bg-white rounded-3xl border border-slate-200 text-slate-400">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-semibold">No vocabulary findings matched your filter query.</p>
          </div>
        )}
      </div>

    </div>
  );
}
