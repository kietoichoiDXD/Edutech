import { useState } from 'react';
import { motion } from 'motion/react';
import { Menu, Search, Bell, Sparkles, ChevronUp, ChevronDown, Monitor, Check } from 'lucide-react';

// Import Screen Views
import LandingView from './components/LandingView';
import AuthView from './components/AuthView';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import VideoView from './components/VideoView';
import PDFView from './components/PDFView';
import LibraryView from './components/LibraryView';
import VocabularyView from './components/VocabularyView';
import QuizView from './components/QuizView';
import CalendarView from './components/CalendarView';
import FlashcardView from './components/FlashcardView';
import AnalyticsView from './components/AnalyticsView';

// Import Types & Mock Datasets
import { ScreenType, DocumentItem, VocabTerm, FlashcardItem } from './types';
import { INITIAL_DOCUMENTS, INITIAL_VOCABULARY, INITIAL_FLASHCARDS } from './mockData';

export default function App() {
  // Application State managers
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('landing');
  const [username, setUsername] = useState('Alex Mercer');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Core reactive datasets
  const [documents, setDocuments] = useState<DocumentItem[]>(INITIAL_DOCUMENTS);
  const [vocabulary, setVocabulary] = useState<VocabTerm[]>(INITIAL_VOCABULARY);
  const [flashcards, setFlashcards] = useState<FlashcardItem[]>(INITIAL_FLASHCARDS);

  // Presenter dock controllers (allows jump inspecting all 11 mockup frames!)
  const [showPresenterDock, setShowPresenterDock] = useState(true);

  // 1. Interactive handlers
  const handleAddDocument = (newDoc: DocumentItem) => {
    setDocuments((prev) => [newDoc, ...prev]);
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  const handleUpdateVocabularyTerm = (updatedTerm: VocabTerm) => {
    setVocabulary((prev) => prev.map((item) => (item.id === updatedTerm.id ? updatedTerm : item)));
  };

  const handleAddFlashcard = (newCard: Omit<FlashcardItem, 'id'>) => {
    const cardWithId: FlashcardItem = {
      ...newCard,
      id: `f-user-${Date.now()}`
    };
    setFlashcards((prev) => [cardWithId, ...prev]);
  };

  const handleAuthSuccess = (name: string) => {
    setUsername(name);
    setIsLoggedIn(true);
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('Alex Mercer');
    setCurrentScreen('landing');
  };

  // Nav shortcuts
  const openVideoWorkspace = () => setCurrentScreen('video');
  const openPDFWorkspace = () => setCurrentScreen('pdf');

  // Render content of active body view
  const renderCoreViewContent = () => {
    switch (currentScreen) {
      case 'dashboard':
        return (
          <DashboardView
            username={username}
            onNavigate={(v) => setCurrentScreen(v as ScreenType)}
            onOpenVideoWorkspace={openVideoWorkspace}
            onOpenPDFWorkspace={openPDFWorkspace}
          />
        );
      case 'video':
        return <VideoView onAddFlashcard={handleAddFlashcard} onNavigate={(v) => setCurrentScreen(v as ScreenType)} />;
      case 'pdf':
        return <PDFView onAddFlashcard={handleAddFlashcard} onNavigate={(v) => setCurrentScreen(v as ScreenType)} />;
      case 'library':
        return (
          <LibraryView
            documents={documents}
            onAddDocument={handleAddDocument}
            onDeleteDocument={handleDeleteDocument}
            onOpenPDFWorkspace={openPDFWorkspace}
          />
        );
      case 'vocabulary':
        return <VocabularyView terms={vocabulary} onUpdateTerm={handleUpdateVocabularyTerm} />;
      case 'quiz':
        return <QuizView />;
      case 'calendar':
        return <CalendarView />;
      case 'flashcards':
        return <FlashcardView cards={flashcards} />;
      case 'analytics':
        return <AnalyticsView />;
      default:
        return <DashboardView username={username} onNavigate={(v) => setCurrentScreen(v as ScreenType)} onOpenVideoWorkspace={openVideoWorkspace} onOpenPDFWorkspace={openPDFWorkspace} />;
    }
  };

  // Setup lists of all available screens in the system
  const presenters: { screen: ScreenType; label: string; index: string }[] = [
    { screen: 'landing', label: 'Landing Page', index: 'S1' },
    { screen: 'auth', label: 'Sign In Page', index: 'S2' },
    { screen: 'dashboard', label: 'Dashboard', index: 'S3' },
    { screen: 'video', label: 'Video Player', index: 'S4' },
    { screen: 'pdf', label: 'Document Workspace', index: 'S5' },
    { screen: 'library', label: 'Document Library', index: 'S6' },
    { screen: 'vocabulary', label: 'Vocabulary Notebook', index: 'S7' },
    { screen: 'quiz', label: 'Quiz Session', index: 'S8' },
    { screen: 'calendar', label: 'Study Calendar', index: 'S9' },
    { screen: 'flashcards', label: 'Flashcards repetition', index: 'S10' },
    { screen: 'analytics', label: 'Analytics dashboard', index: 'S11' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 relative selection:bg-brand-500 selection:text-white">
      
      {/* 1. OUT-OF-SESSION HIGH FIDELITY MARKETING SCREENS */}
      {currentScreen === 'landing' && (
        <LandingView onStart={() => handleAuthSuccess('Alex Mercer')} onGoToAuth={() => setCurrentScreen('auth')} />
      )}

      {currentScreen === 'auth' && (
        <AuthView onBack={() => setCurrentScreen('landing')} onSuccess={handleAuthSuccess} />
      )}

      {/* 2. IN-SESSION ACADEMIC APP SHELL ENVIRONMENT */}
      {currentScreen !== 'landing' && currentScreen !== 'auth' && (
        <div className={`min-h-screen flex text-slate-800 transition-all ${isSidebarOpen ? 'pl-64' : 'pl-18'}`}>
          
          {/* Persistent Modular Sidebar navigation */}
          <Sidebar
            currentScreen={currentScreen}
            onNavigate={(v) => setCurrentScreen(v)}
            onLogout={handleLogout}
            username={username}
            isOpen={isSidebarOpen}
            setIsOpen={setIsSidebarOpen}
            onOpenVideoWorkspace={openVideoWorkspace}
            onOpenPDFWorkspace={openPDFWorkspace}
          />

          {/* Main workspace frame container */}
          <div className="flex-1 min-w-0 flex flex-col justify-between">
            
            {/* Top Workspace Header Controls */}
            <header className="sticky top-0 z-30 bg-white/75 backdrop-blur-md border-b border-slate-200/80 p-4 px-6 flex items-center justify-between">
              
              <div className="flex items-center gap-4">
                {/* Simulated breadcrumb title indicator */}
                <div className="hidden sm:flex items-center gap-2">
                  <div className="p-1 px-2.5 bg-brand-50 text-brand-600 rounded-lg text-[10px] font-black uppercase tracking-wider">
                    StudyBuddy v3.4
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium tracking-wide">
                    Connected: Stanford GSB Syllabus Link
                  </span>
                </div>
              </div>

              {/* simulated top inputs */}
              <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center gap-2 relative w-[220px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 text-slate-400" />
                  <input
                    type="text"
                    disabled
                    placeholder="Search terms, citations..."
                    className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-205 rounded-lg text-xs outline-none opacity-60"
                  />
                </div>

                <div className="relative cursor-pointer" title="Active Notifications">
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse border border-white"></span>
                  <Bell className="w-5 h-5 text-slate-500 hover:text-slate-800 transition-colors" />
                </div>

                <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 bg-amber-50 rounded-lg border border-amber-100 text-[10px] font-black text-amber-700">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>340 XP Today</span>
                </div>
              </div>

            </header>

            {/* Core Dynamic Content Body */}
            <main className="p-6 sm:p-8 max-w-7xl mx-auto w-full flex-1">
              {renderCoreViewContent()}
            </main>

            {/* Humble footer */}
            <footer className="bg-white border-t border-slate-150 py-4 px-8 text-[11px] text-slate-405 leading-none font-medium flex justify-between items-center bg-slate-50/50">
              <span>Ivy League Standardized System</span>
              <span>Account: {username} &bull; v3.4</span>
            </footer>

          </div>
        </div>
      )}

      {/* 3. DYNAMIC FLOATING PRESENTER DOCK (Extremely valuable for demonstrators!) */}
      <div className="fixed bottom-4 right-4 z-50 shadow-2xl selection:bg-brand-500 selection:text-white">
        <div className="bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl p-4 max-w-sm w-full shadow-2xl space-y-3">
          
          <div className="flex justify-between items-center text-xs font-bold pb-2 border-b border-slate-800 select-none">
            <div className="flex items-center gap-1.5">
              <Monitor className="w-4 h-4 text-brand-405 animate-pulse" />
              <span>StudyBuddy View Presenter</span>
            </div>
            
            <button
              onClick={() => setShowPresenterDock(!showPresenterDock)}
              className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
            >
              {showPresenterDock ? <ChevronDown className="w-4.5 h-4.5" /> : <ChevronUp className="w-4.5 h-4.5" />}
            </button>
          </div>

          {showPresenterDock && (
            <div className="space-y-3 animate-fadeIn">
              <p className="text-[10px] text-slate-400 font-medium leading-relaxed font-sans">
                Notice: Jump instantly to any of the <strong>11 required mockup frames</strong> below to view layouts, typography metrics and interactive elements immediately:
              </p>

              {/* Grid block of presenter jumpers */}
              <div className="grid grid-cols-3 gap-2 text-[10px] select-none font-bold">
                {presenters.map((pres) => {
                  const isActive = currentScreen === pres.screen;
                  return (
                    <button
                      key={pres.screen}
                      onClick={() => {
                        setCurrentScreen(pres.screen);
                        if (pres.screen !== 'landing' && pres.screen !== 'auth') {
                          setIsLoggedIn(true);
                        } else {
                          setIsLoggedIn(false);
                        }
                      }}
                      className={`p-2 rounded-xl text-center flex flex-col justify-between items-center transition-all cursor-pointer h-[50px] border ${
                        isActive
                          ? 'bg-brand-600 border-brand-500 text-white shadow-md'
                          : 'bg-slate-850 hover:bg-slate-805 border-slate-800 text-slate-300 hover:text-white'
                      }`}
                      title={pres.label}
                    >
                      <span className="text-[8px] opacity-60 leading-none">{pres.index}</span>
                      <span className="truncate w-full mt-1 font-display tracking-tight text-[9px]">{pres.label.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active state display badges */}
              <div className="bg-slate-950 p-2 rounded-xl text-[9px] text-slate-450 font-mono font-medium flex justify-between items-center">
                <span>Active screen view:</span>
                <span className="text-emerald-400 font-bold uppercase">{currentScreen} Frame</span>
              </div>
            </div>
          )}

          {!showPresenterDock && (
            <div className="text-[9px] text-slate-400 font-mono font-medium text-center">
              Presenter Dock collapsed. Click arrow to expand.
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
