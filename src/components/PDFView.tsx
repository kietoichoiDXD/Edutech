import React, { useState } from 'react';
import { BookOpen, Sparkles, Send, Search, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize2, Check, HelpCircle, FileText, Bookmark } from 'lucide-react';

interface PDFViewProps {
  onAddFlashcard: (card: { front: string; back: string; subject: string; difficulty: 'easy' | 'medium' | 'hard'; sourceDoc?: string }) => void;
  onNavigate: (view: string) => void;
}

export default function PDFView({ onAddFlashcard, onNavigate }: PDFViewProps) {
  const [activePage, setActivePage] = useState(4);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'AI', text: 'Hello Alex! I have analyzed "Advanced Neural Networks & Deep Learning" Chapter 4. How can I help you extract or map this knowledge?' },
    { sender: 'user', text: 'Explain the mathematical difference between Saddle points and local minima in deep dimensions.' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeHighlightId, setActiveHighlightId] = useState<string | null>(null);

  // Hardcoded responses mapped to text topics to make the chatbot extremely realistic!
  const CHAT_RESPONSES: { [key: string]: string } = {
    'saddle': 'In high-dimensional loss landscapes, saddle points are far more common than local minima. At a saddle point, the loss function climbs in some coordinate directions but slopes downwards in other directions. Standard Gradient Descent stalls here because the gradient goes to zero, but optimizers like Adam utilize momentum (exponential running averages of gradients) to escape the flat planes.',
    'regularization': 'Weight regularizations like L1 (Lasso) and L2 (Ridge) prevent deep overfitting. L1 penalizes absolute magnitudes |w|, driving irrelevant parameters exactly to 0 (inducing sparsity). L2 penalizes squared magnitudes w², scaling all weights down without forcing any of them to absolute zero.',
    'vanishing': 'Vanishing gradients happen when deep derivatives are multiplied repeatedly backward. Functions like Sigmoid expand to a max derivative of only 0.25 on high inputs, rapidly decaying gradients to zero in deep networks. ReLUs sustain a derivative constant of exactly 1 for all positive activations x > 0, mitigating this decay entirely.',
    'default': 'According to Section 4.3 of this document, parameter updating depends strictly on backpropagating loss signals via chain derivatives. Let me know if you would like me to generate some flashcards or test questions about this particular topic!'
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg = inputMessage;
    setChatMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = CHAT_RESPONSES.default;
      const cleanInput = userMsg.toLowerCase();
      if (cleanInput.includes('saddle') || cleanInput.includes('minima')) {
        reply = CHAT_RESPONSES.saddle;
      } else if (cleanInput.includes('regular') || cleanInput.includes('l1') || cleanInput.includes('l2')) {
        reply = CHAT_RESPONSES.regularization;
      } else if (cleanInput.includes('vanish') || cleanInput.includes('relu') || cleanInput.includes('sigmoid')) {
        reply = CHAT_RESPONSES.vanishing;
      }

      setChatMessages((prev) => [...prev, { sender: 'AI', text: reply }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="space-y-6 pb-12 font-sans">
      
      {/* Document Workspace Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="text-xs text-slate-450 font-semibold flex items-center gap-1">
            <span>Course Library</span> &rsaquo; <span>Artificial Intelligence</span> &rsaquo; <span className="text-brand-600">PDF Reader v1.2</span>
          </div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-slate-900 mt-1">
            Advanced Neural Networks & Loss landscapes
          </h1>
        </div>
        <button
          onClick={() => onNavigate('dashboard')}
          className="text-xs font-bold text-slate-500 hover:text-slate-800 bg-white border border-slate-200 px-4 py-2 rounded-xl transition-all shadow-2xs cursor-pointer"
        >
          &larr; Back to Dashboard
        </button>
      </div>

      {/* Main split interactive reader area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Textbook PDF Reader Simulator (7 Columns) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* PDF Reader Toolbar */}
          <div className="bg-slate-900 text-slate-350 p-4 rounded-2xl border border-slate-850 flex flex-wrap items-center justify-between gap-4 font-semibold text-xs shadow-md">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActivePage((p) => Math.max(1, p - 1))}
                className="p-1 px-1.5 hover:bg-slate-800 rounded text-slate-100 disabled:opacity-40"
                disabled={activePage === 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span>Page {activePage} of 28</span>
              <button
                onClick={() => setActivePage((p) => Math.min(28, p + 1))}
                className="p-1 px-1.5 hover:bg-slate-800 rounded text-slate-100 disabled:opacity-40"
                disabled={activePage === 28}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 border-r border-slate-800 pr-4">
                <button 
                  onClick={() => setZoomLevel((z) => Math.max(50, z - 10))} 
                  className="p-1 hover:bg-slate-805 rounded text-slate-100"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span>{zoomLevel}%</span>
                <button 
                  onClick={() => setZoomLevel((z) => Math.min(150, z + 10))} 
                  className="p-1 hover:bg-slate-805 rounded text-slate-100"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <Bookmark className="w-4 h-4 text-brand-400 cursor-pointer" title="Add Bookmark" />
                <Maximize2 className="w-4 h-4 cursor-pointer text-slate-400 hover:text-white" title="Fullscreen" />
              </div>
            </div>
          </div>

          {/* Premium simulated sheet canvas */}
          <div 
            className="bg-white border border-slate-200/80 rounded-3xl p-8 sm:p-10 shadow-lg text-left relative overflow-hidden transition-all duration-300 min-h-[580px]"
            style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
          >
            {/* Textbook top margin decor */}
            <div className="border-b border-slate-100 pb-3 flex justify-between text-[10px] text-slate-450 uppercase tracking-widest font-semibold font-display">
              <span>Artificial Intelligence Core Handbook</span>
              <span>Chapter 4.2: Multivariables</span>
            </div>

            {/* Simulated Textbook Context Page 4 */}
            {activePage === 4 ? (
              <div className="space-y-6 pt-6 text-slate-700 text-sm leading-relaxed font-sans">
                <h3 className="font-display font-extrabold text-xl text-slate-900 tracking-tight">
                  Section 4.3: High-Dimensional Saddle Problems and Hessian Matrices
                </h3>

                <p>
                  Optimization of deep network loss functions was historically assumed to be hindered primarily by bad local minima. However, recent scientific advances in high-dimensional state topologies prove that bad local minima occur with extremely low probability.
                </p>

                {/* Highly Interactive Highlighted Zone 1 */}
                <div 
                  onClick={() => setActiveHighlightId('highlight-1')}
                  className={`p-3.5 rounded-xl border-l-4 cursor-pointer transition-all ${
                    activeHighlightId === 'highlight-1'
                      ? 'bg-purple-100/60 border-purple-600 text-slate-850 font-semibold'
                      : 'bg-yellow-50/80 border-amber-400 hover:bg-yellow-100/50'
                  }`}
                >
                  <span className="text-[10px] tracking-wide text-brand-600 font-extrabold block mb-0.5 uppercase">Highlighted passage (Click to view Notes)</span>
                  &ldquo;A critical challenge inside Deep high-dimensional optimization is NOT local minima, but saddle points. Saddle points are coordinates where the first derivative goes to zero but different coordinates hold mixed second derivatives (some positive eigenvalues, some negative).&rdquo;
                </div>

                <p>
                  As layers increase, saddle points accumulate exponentially because a potential minimum must verify positive curvature across all millions of coordinates independently. To mitigate this stagnation, modern frameworks implement stochastic updates and gradient scaling.
                </p>

                {/* Highlighted Zone 2 */}
                <div 
                  onClick={() => setActiveHighlightId('highlight-2')}
                  className={`p-3.5 rounded-xl border-l-4 cursor-pointer transition-all ${
                    activeHighlightId === 'highlight-2'
                      ? 'bg-purple-100/60 border-purple-600 text-slate-850 font-semibold'
                      : 'bg-yellow-50/80 border-amber-400 hover:bg-yellow-100/50'
                  }`}
                >
                  <span className="text-[10px] tracking-wide text-brand-600 font-extrabold block mb-0.5 uppercase">Highlighted passage (Click to view Notes)</span>
                  &ldquo;Weight decay or L2 Regularization adds a penalty containing squared parameter magnitudes (0.5 * lambda * ||w||^2) to the overall loss, forcing smooth curvature, while L1 regularization introduces sparsity.&rdquo;
                </div>

                <p>
                  Furthermore, traditional Sigmoid function limits prompt gradients to shrink inside deep layers. When inputs exceed positive threshold ranges, derivatives approach zero, triggering the critical Vanishing Gradient problem. ReLUs resolve this by establishing constant gradient bounds.
                </p>
              </div>
            ) : (
              <div className="space-y-6 pt-6 text-slate-400 text-sm leading-relaxed text-center py-20">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
                <p className="max-w-md mx-auto">
                  You are viewing Page {activePage} of "Advanced Neural Networks". Let\'s write some notes, highlighted chapters, and ask the AI co-pilot chatbot on the right panel!
                </p>
                <button
                  onClick={() => setActivePage(4)}
                  className="px-4 py-2 bg-brand-50 hover:bg-brand-100 text-brand-700 rounded-xl text-xs font-bold transition-all"
                >
                  Navigate Back to Chapter Page 4
                </button>
              </div>
            )}

            {/* Textbook Page Footer */}
            <div className="absolute bottom-4 inset-x-8 border-t border-slate-100 pt-3 flex justify-between text-[10px] text-slate-450 font-mono">
              <span>Section: AI.Optimization &bull; Chapter 4</span>
              <span>Page {activePage}</span>
            </div>
          </div>

          {/* Connected Context Note drawer */}
          <div className="bg-purple-50 text-purple-900 p-5 rounded-2xl border border-purple-105 text-xs select-none">
            <div className="flex gap-3 leading-relaxed items-start text-left">
              <div className="p-2 bg-purple-100 rounded-lg text-purple-700 font-bold shrink-0">
                Active Notes
              </div>
              <div>
                <span className="font-bold text-purple-950 uppercase text-[9px] tracking-wide block">MARGIN COPILOT INTERPRETER</span>
                {activeHighlightId === 'highlight-1' ? (
                  <p className="mt-1">
                    <strong>Saddle Point Insights:</strong> In high dimensions, saddle points constitute 98% of flat optimization spaces. Adam uses momentum to slide down coordinate eigenvalues quickly.
                  </p>
                ) : activeHighlightId === 'highlight-2' ? (
                  <p className="mt-1">
                    <strong>Regularization Limits:</strong> L2 shrinks weights toward zero (softening slope), keeping weights differentiable. L1 causes absolute value penalties, resulting in parameter sparsity.
                  </p>
                ) : (
                  <p className="mt-1 text-purple-800">
                    <em>Click on any highlighted yellow passage on the textbook sheet page 4 above to display premium interpreted margin notes instantly!</em>
                  </p>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Tabular AI Document Chat Panel (5 Columns) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col h-[650px] justify-between">
          
          {/* Right Header Navigation Panel */}
          <div className="p-5 border-b border-slate-150 bg-slate-50/70 flex justify-between items-center text-left">
            <div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4.5 h-4.5 text-brand-600 animate-pulse" />
                <h3 className="font-display font-extrabold text-sm text-slate-900">AI Document Co-Pilot</h3>
              </div>
              <p className="text-[10px] text-slate-450">Query sections of the textbook or generate flashcard pools instantly</p>
            </div>
            <span className="text-[9px] font-bold text-purple-650 bg-purple-50 px-2 py-0.5 rounded-full">ACTIVE SOURCE</span>
          </div>

          {/* Conversation Core Panel */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 text-left">
            {chatMessages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                } space-y-1.5`}
              >
                <span className="text-[9px] uppercase font-bold text-slate-400">
                  {msg.sender === 'user' ? 'Alex Mercer' : 'Study Buddy Bot v3.4'}
                </span>
                <div 
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed font-sans ${
                    msg.sender === 'user'
                      ? 'bg-brand-600 text-white rounded-tr-none shadow-sm'
                      : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-150'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex flex-col max-w-[85%] mr-auto items-start space-y-1">
                <span className="text-[9px] uppercase font-bold text-slate-400">Study Buddy Bot</span>
                <div className="bg-slate-100 border border-slate-150 p-3.5 rounded-2xl rounded-tl-none text-xs flex justify-center gap-1.5 text-slate-500 animate-pulse">
                  <span>AI reading source references...</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick AI Chips prompts helper */}
          <div className="px-5 py-2.5 border-t border-slate-100 flex flex-wrap gap-1.5 justify-start bg-slate-50/50">
            {[
              { id: 'regular', label: 'Explain L1 vs L2' },
              { id: 'saddle', label: 'Adam on Saddle points' },
              { id: 'vanishing', label: 'Vanishing Gradient issue' }
            ].map((chip) => (
              <button
                key={chip.id}
                onClick={() => {
                  setInputMessage(`Explain ${chip.label}`);
                }}
                className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg text-[10px] font-semibold transition-all cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Message Form submission box */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 bg-white flex gap-2">
            <input
              type="text"
              placeholder="Ask this book... (e.g. explain L1 vs L2)"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 outline-none rounded-xl text-xs focus:border-brand-500 transition-all focus:bg-white"
            />
            <button
              type="submit"
              className="p-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl shadow-md shadow-brand-500/15 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      </div>

    </div>
  );
}
