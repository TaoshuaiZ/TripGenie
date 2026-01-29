
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchResults from './components/SearchResults';
import AIPlanner from './components/AIPlanner';
import Profile from './components/Profile';
import Navigation from './components/Navigation';
import { ViewType, SearchState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  // Fix: Initializing searchState with only valid properties and values defined in types.ts
  const [searchState, setSearchState] = useState<SearchState>({
    destination: '',
    category: 'popular'
  });

  const handleSearch = (state: SearchState) => {
    setSearchState(state);
    setCurrentView('search-results');
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <Header setView={setCurrentView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'home' && (
          <Hero onSearch={handleSearch} setView={setCurrentView} />
        )}
        
        {currentView === 'search-results' && (
          <SearchResults searchState={searchState} />
        )}

        {currentView === 'ai-planner' && (
          <AIPlanner />
        )}

        {currentView === 'profile' && (
          <Profile />
        )}
      </main>

      {/* Mobile Navigation */}
      <Navigation currentView={currentView} setView={setCurrentView} />
    </div>
  );
};

export default App;
