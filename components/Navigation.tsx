
import React from 'react';
import { Home, Compass, Sparkles, User } from 'lucide-react';
import { ViewType } from '../types';

interface NavigationProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const tabs = [
    { id: 'home', label: '发现', icon: Home },
    { id: 'search-results', label: '攻略', icon: Compass },
    { id: 'ai-planner', label: 'AI定制', icon: Sparkles },
    { id: 'profile', label: '我的', icon: User },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 flex items-center justify-around h-20 px-4 z-50 safe-bottom shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setView(tab.id)}
          className={`flex flex-col items-center gap-1.5 transition-all relative px-4 py-2 ${
            currentView === tab.id ? 'text-blue-600' : 'text-slate-400'
          }`}
        >
          {currentView === tab.id && (
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-blue-600 rounded-full" />
          )}
          <tab.icon className={`h-6 w-6 transition-transform ${currentView === tab.id ? 'scale-110' : 'group-hover:scale-110'}`} />
          <span className="text-[10px] font-black uppercase tracking-tight">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
