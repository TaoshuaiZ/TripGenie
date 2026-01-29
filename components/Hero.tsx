
import React, { useState } from 'react';
import { Search, MapPin, Sparkles, Compass, Camera, Utensils, Mountain } from 'lucide-react';
import { SearchState, ViewType } from '../types';

interface HeroProps {
  onSearch: (state: SearchState) => void;
  setView: (view: ViewType) => void;
}

const Hero: React.FC<HeroProps> = ({ onSearch, setView }) => {
  const [destination, setDestination] = useState('');
  const [activeCategory, setActiveCategory] = useState<SearchState['category']>('popular');

  const categories = [
    { id: 'popular', label: 'Trending', icon: Compass },
    { id: 'nature', label: 'Nature', icon: Mountain },
    { id: 'culture', label: 'Culture', icon: Camera },
    { id: 'food', label: 'Foodie', icon: Utensils },
  ] as const;

  const handleSearchClick = () => {
    onSearch({ destination, category: activeCategory });
  };

  return (
    <div className="space-y-12 animate-fadeIn">
      {/* Editorial Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-4">
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight">
          Explore with <span className="text-blue-600">Intent.</span>
        </h1>
        <p className="text-xl text-slate-500 font-medium">
          Professional itineraries and AI-crafted journeys for the curious traveler.
        </p>
      </div>

      {/* Modern Search & AI Bar */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl shadow-blue-100 p-2 flex flex-col md:flex-row items-center gap-2 border border-slate-100">
          <div className="flex-1 flex items-center gap-3 px-4 py-3 w-full">
            <Search className="text-blue-500 h-6 w-6" />
            <input 
              type="text" 
              placeholder="Search guides for 'Kyoto Summer' or 'Paris Food'..."
              className="bg-transparent w-full outline-none text-lg text-slate-700 font-medium"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto p-1">
            <button 
              onClick={handleSearchClick}
              className="flex-1 md:flex-none bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all"
            >
              Explore
            </button>
            <button 
              onClick={() => setView('ai-planner')}
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 group"
            >
              <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform" />
              AI Planner
            </button>
          </div>
        </div>
        
        {/* Quick Tags */}
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all border ${
                activeCategory === cat.id 
                  ? 'bg-blue-50 border-blue-200 text-blue-600 shadow-sm' 
                  : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300'
              }`}
            >
              <cat.icon className="h-4 w-4" />
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Guides Grid */}
      <section className="space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Curated Itineraries</h2>
            <p className="text-slate-500">Hand-picked by our community of experts</p>
          </div>
          <button className="text-blue-600 font-bold hover:underline px-2 py-1">See all guides</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { city: 'Tokyo', title: 'The Neon & Zen Balance', days: 5, budget: '$$$', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf' },
            { city: 'Iceland', title: 'Chasing the Ring Road', days: 10, budget: '$$$$', img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1' },
            { city: 'Rome', title: 'Ancient Echoes & Modern Bites', days: 4, budget: '$$', img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5' },
          ].map((guide, idx) => (
            <div key={idx} className="group cursor-pointer bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={`${guide.img}?auto=format&fit=crop&q=80&w=800`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  alt={guide.title}
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-900">
                  {guide.days} Days
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 text-blue-600 text-xs font-bold uppercase tracking-wider mb-2">
                  <MapPin className="h-3 w-3" />
                  {guide.city}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors leading-tight">
                  {guide.title}
                </h3>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
                  <span className="text-sm font-medium text-slate-400">Budget: <span className="text-slate-900">{guide.budget}</span></span>
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <img key={i} src={`https://i.pravatar.cc/40?u=${i+idx}`} className="w-7 h-7 rounded-full border-2 border-white shadow-sm" alt="User" />
                    ))}
                    <div className="w-7 h-7 rounded-full bg-slate-100 border-2 border-white text-[10px] flex items-center justify-center font-bold text-slate-500">+12</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Hero;
