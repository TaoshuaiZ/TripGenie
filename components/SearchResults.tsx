
import React from 'react';
import { Star, MapPin, ChevronRight, Clock, Wallet, BarChart2 } from 'lucide-react';
import { SearchState, TravelGuide } from '../types';

interface SearchResultsProps {
  searchState: SearchState;
}

const SearchResults: React.FC<SearchResultsProps> = ({ searchState }) => {
  const results: TravelGuide[] = Array.from({ length: 6 }).map((_, i) => ({
    id: `guide-${i}`,
    title: i % 2 === 0 ? `Ultimate ${searchState.destination || 'Bali'} Escape: A Deep Dive` : `Budget Friendly Week in ${searchState.destination || 'Tokyo'}`,
    destination: searchState.destination || 'Global',
    days: 3 + i,
    budget: i % 2 === 0 ? 'Premium' : 'Economy',
    author: { name: 'Alex Rivera', avatar: 'https://i.pravatar.cc/100' },
    rating: 4.8,
    difficulty: i % 3 === 0 ? 'Moderate' : 'Easy',
    imageUrl: `https://picsum.photos/seed/travel${i}/800/500`,
    tags: ['Photography', 'Local Food', 'Hiking']
  }));

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="border-b pb-6">
        <h2 className="text-4xl font-extrabold text-slate-900">
          Guides for {searchState.destination || 'Your Next Trip'}
        </h2>
        <p className="text-slate-500 mt-2 font-medium">Found {results.length} expert itineraries matching your interests.</p>
      </div>

      <div className="grid grid-cols-1 gap-10">
        {results.map((guide) => (
          <div key={guide.id} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col lg:flex-row">
            <div className="lg:w-2/5 h-72 lg:h-auto overflow-hidden relative">
              <img src={guide.imageUrl} alt={guide.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
            </div>
            
            <div className="flex-1 p-8 lg:p-10 flex flex-col">
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-4">
                  {guide.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors tracking-tight">
                  {guide.title}
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-4 border-y border-slate-50">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-slate-400" />
                    <div className="text-sm">
                      <div className="text-slate-400 font-bold text-[10px] uppercase">Duration</div>
                      <div className="font-bold text-slate-700">{guide.days} Days</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wallet className="h-5 w-5 text-slate-400" />
                    <div className="text-sm">
                      <div className="text-slate-400 font-bold text-[10px] uppercase">Budget</div>
                      <div className="font-bold text-slate-700">{guide.budget}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart2 className="h-5 w-5 text-slate-400" />
                    <div className="text-sm">
                      <div className="text-slate-400 font-bold text-[10px] uppercase">Difficulty</div>
                      <div className="font-bold text-slate-700">{guide.difficulty}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    <div className="text-sm">
                      <div className="text-slate-400 font-bold text-[10px] uppercase">Rating</div>
                      <div className="font-bold text-slate-700">{guide.rating}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-8">
                <div className="flex items-center gap-3">
                  <img src={guide.author.avatar} className="w-10 h-10 rounded-full border-2 border-blue-100" alt={guide.author.name} />
                  <span className="text-sm font-bold text-slate-700">{guide.author.name}</span>
                </div>
                <button className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-slate-200 flex items-center gap-2">
                  Read Full Plan
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
