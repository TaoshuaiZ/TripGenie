
import React from 'react';
import { Plane, User, Bell, Map } from 'lucide-react';
import { ViewType } from '../types';

interface HeaderProps {
  setView: (view: ViewType) => void;
}

const Header: React.FC<HeaderProps> = ({ setView }) => {
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => setView('home')}
        >
          <div className="bg-blue-600 p-2 rounded-lg">
            <Plane className="text-white h-6 w-6" />
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            TripGenie
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          <button onClick={() => setView('home')} className="hover:text-blue-600 transition-colors">Discover</button>
          <button onClick={() => setView('ai-planner')} className="hover:text-blue-600 transition-colors">AI Planner</button>
          <button className="hover:text-blue-600 transition-colors">Support</button>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full">
            <Bell className="h-5 w-5" />
          </button>
          <button 
            onClick={() => setView('profile')}
            className="flex items-center gap-2 pl-2 border-l"
          >
            <div className="h-8 w-8 rounded-full bg-slate-200 overflow-hidden">
              <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" />
            </div>
            <span className="hidden sm:inline font-medium text-slate-700">Account</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
