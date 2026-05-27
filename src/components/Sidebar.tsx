import { Home, FolderOpen, Calendar, BookOpen, Layers, Award, BarChart3, LogOut, ChevronLeft, ChevronRight, Menu, Bell, Search, Sparkles } from 'lucide-react';
import { ScreenType } from '../types';
import { MOCK_IMAGES } from '../mockData';

interface SidebarProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  onLogout: () => void;
  username: string;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onOpenVideoWorkspace?: () => void;
  onOpenPDFWorkspace?: () => void;
}

export default function Sidebar({
  currentScreen,
  onNavigate,
  onLogout,
  username,
  isOpen,
  setIsOpen,
  onOpenVideoWorkspace,
  onOpenPDFWorkspace
}: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'library', label: 'Documents Library', icon: FolderOpen },
    { id: 'calendar', label: 'Study Calendar', icon: Calendar },
    { id: 'vocabulary', label: 'Vocabulary Notebook', icon: BookOpen },
    { id: 'flashcards', label: 'Flashcards Practice', icon: Layers },
    { id: 'quiz', label: 'Quiz Session', icon: Award },
    { id: 'analytics', label: 'Analytics Hub', icon: BarChart3 }
  ];

  return (
    <aside
      className={`fixed top-0 bottom-0 left-0 z-40 bg-slate-900 text-slate-100 flex flex-col justify-between border-r border-slate-800 transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-18'
      }`}
    >
      {/* Top Header Branding Block */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between overflow-hidden">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="p-2 bg-brand-600 rounded-xl text-white shadow-md shadow-brand-500/20">
            <span className="font-display font-extrabold text-xs">SB</span>
          </div>
          {isOpen && (
            <div className="leading-none">
              <span className="font-display font-bold text-sm tracking-tight bg-gradient-to-r from-brand-300 to-indigo-300 bg-clip-text text-transparent block">
                StudyBuddy
              </span>
              <span className="text-[9px] text-slate-400 font-semibold font-mono tracking-wider">AI SYSTEM v3.4</span>
            </div>
          )}
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 px-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
        >
          {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      {/* Quick Workspaces Section */}
      {isOpen && (
        <div className="px-4 py-3 border-b border-slate-800/60 bg-slate-950/40 space-y-2">
          <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">Active AI Workspaces</span>
          
          <button
            onClick={onOpenPDFWorkspace}
            className={`w-full text-left p-2.5 rounded-xl text-xs hover:bg-slate-800 flex items-center gap-2 cursor-pointer transition-colors ${
              currentScreen === 'pdf' ? 'bg-brand-600/25 text-brand-300 border border-brand-500/30' : 'text-slate-300'
            }`}
          >
            <div className="w-1.5 h-1.5 bg-purple-500 rounded-full shrink-0"></div>
            <span className="truncate font-semibold">PDF: Neural Architectures</span>
          </button>

          <button
            onClick={onOpenVideoWorkspace}
            className={`w-full text-left p-2.5 rounded-xl text-xs hover:bg-slate-800 flex items-center gap-2 cursor-pointer transition-colors ${
              currentScreen === 'video' ? 'bg-brand-600/25 text-brand-300 border border-brand-500/30' : 'text-slate-300'
            }`}
          >
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0"></div>
            <span className="truncate font-semibold">Video: Cellular Respiration</span>
          </button>
        </div>
      )}

      {/* Main Navigation Items */}
      <nav className="flex-1 py-4 overflow-y-auto space-y-1.5 px-2">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as ScreenType)}
              className={`w-full flex items-center gap-3.5 px-3 py-3 text-sm font-semibold rounded-xl transition-all cursor-pointer ${
                isActive
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20'
                  : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
              }`}
              title={item.label}
            >
              <IconComponent className="w-5 h-5 shrink-0" />
              {isOpen && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* User Session Info Card (Sign Out / Profile) */}
      <div className="p-2 border-t border-slate-800 bg-slate-950/30">
        <div className="flex items-center gap-3 p-2 bg-slate-900/50 rounded-xl overflow-hidden">
          <img
            src={MOCK_IMAGES.userAvatar}
            alt="User profile avatar"
            className="w-10 h-10 rounded-xl object-cover border border-slate-800 shrink-0"
            referrerPolicy="no-referrer"
          />
          {isOpen && (
            <div className="min-w-0 flex-1 leading-tight">
              <p className="text-xs font-bold text-white truncate">{username}</p>
              <p className="text-[10px] text-brand-400 font-semibold truncate flex items-center gap-0.5">
                <Sparkles className="w-2.5 h-2.5" /> Ivy Premium
              </p>
            </div>
          )}
          {isOpen && (
            <button
              onClick={onLogout}
              className="p-2 hover:bg-red-500/10 hover:text-red-400 rounded-lg text-slate-500 transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          )}
        </div>
        {!isOpen && (
          <button
            onClick={onLogout}
            className="w-full mt-2 py-2 flex justify-center text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        )}
      </div>
    </aside>
  );
}
