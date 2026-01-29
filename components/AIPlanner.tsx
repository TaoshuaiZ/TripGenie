
import React, { useState } from 'react';
import { Sparkles, Send, Loader2, Map as MapIcon, Globe, Calendar, Info, Bookmark, Share2 } from 'lucide-react';
import { generateTravelPlan } from '../services/gemini';

const AIPlanner: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<{ text: string; sources: any[] } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    try {
      const plan = await generateTravelPlan(input);
      setItinerary(plan);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-fadeIn pb-12">
      <div className="text-center space-y-4 pt-6">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2 rounded-full font-bold text-xs tracking-widest uppercase shadow-xl shadow-blue-100">
          <Sparkles className="h-4 w-4" />
          Neural Trip Designer
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Your bespoke itinerary, <br/>crafted in seconds.</h2>
        <p className="text-slate-500 max-w-xl mx-auto font-medium">Specify your style: foodie, adventurer, or slow traveler. Our AI does the research across 100+ sources.</p>
      </div>

      <div className="sticky top-20 z-40 bg-slate-50/80 backdrop-blur-md py-4">
        <form onSubmit={handleSubmit} className="relative group max-w-3xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. A 4-day photography trip to Venice in October"
            className="w-full bg-white border border-slate-200 p-6 pr-16 rounded-[2rem] shadow-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-xl font-medium placeholder:text-slate-300"
            disabled={loading}
          />
          <button
            type="submit"
            className="absolute right-3 top-3 bg-blue-600 text-white p-4 rounded-2xl hover:bg-blue-700 disabled:bg-slate-300 transition-all shadow-lg shadow-blue-200 active:scale-95"
            disabled={loading || !input.trim()}
          >
            {loading ? <Loader2 className="h-7 w-7 animate-spin" /> : <Send className="h-7 w-7" />}
          </button>
        </form>
      </div>

      {loading && (
        <div className="text-center py-20 space-y-6">
          <div className="relative inline-block">
            <Loader2 className="h-16 w-16 text-blue-600 animate-spin" />
            <Sparkles className="absolute -top-1 -right-1 h-6 w-6 text-yellow-400 animate-pulse" />
          </div>
          <p className="text-slate-500 font-bold animate-pulse uppercase tracking-widest text-xs">Architecting your experience...</p>
        </div>
      )}

      {itinerary && !loading && (
        <div className="space-y-8 animate-slideUp">
          <div className="bg-white rounded-[3rem] overflow-hidden border border-slate-100 shadow-2xl">
            {/* Guide Header Image (Placeholder) */}
            <div className="h-64 bg-slate-900 relative">
              <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200" className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-4xl font-black text-white text-center px-6">Your Personal Blueprint</h3>
              </div>
              <div className="absolute bottom-6 right-8 flex gap-3">
                <button className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/40 transition-all"><Bookmark className="h-5 w-5" /></button>
                <button className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/40 transition-all"><Share2 className="h-5 w-5" /></button>
              </div>
            </div>

            <div className="p-10 lg:p-16">
              <div className="prose prose-slate max-w-none">
                <div className="flex items-center gap-3 text-blue-600 font-black mb-8 border-b pb-6">
                  <Calendar className="h-6 w-6" />
                  THE ITINERARY
                </div>
                <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-lg font-medium">
                  {itinerary.text}
                </div>
              </div>

              {/* Verified Points of Interest */}
              {itinerary.sources.length > 0 && (
                <div className="mt-16 pt-10 border-t border-slate-100">
                  <div className="flex items-center gap-2 mb-6">
                    <Info className="h-5 w-5 text-slate-400" />
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Verified Locations & Bookings</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {itinerary.sources.map((src: any, i: number) => {
                      const title = src.web?.title || src.maps?.title || `Spot ${i + 1}`;
                      const uri = src.web?.uri || src.maps?.uri;
                      if (!uri) return null;
                      return (
                        <a
                          key={i}
                          href={uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between bg-slate-50 border border-slate-100 p-5 rounded-2xl group hover:bg-blue-50 hover:border-blue-200 transition-all"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-xl shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                              {src.maps ? <MapIcon className="h-5 w-5" /> : <Globe className="h-5 w-5" />}
                            </div>
                            <span className="font-bold text-slate-700 group-hover:text-blue-700">{title}</span>
                          </div>
                          <button className="text-[10px] font-black uppercase text-slate-400 group-hover:text-blue-500">Book/View</button>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-blue-200">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">Love this plan?</h3>
              <p className="text-blue-100 font-medium">Save it to your profile or export it to Google Maps.</p>
            </div>
            <div className="flex gap-4">
               <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-black hover:scale-105 transition-all">Save to TripGenie</button>
               <button className="bg-blue-500 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-400 transition-all border border-blue-400/30">Download PDF</button>
            </div>
          </div>
        </div>
      )}

      {!itinerary && !loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 opacity-80">
          {[
            'Hidden Gems in Lisbon', 
            'A Foodies 48h in Bangkok', 
            'Patagonia Hiking Route', 
            'Kyoto Temple Run', 
            'Iceland Northern Lights Guide', 
            'Berlin Nightlife Strategy'
          ].map(suggestion => (
            <button
              key={suggestion}
              onClick={() => setInput(suggestion)}
              className="p-6 bg-white border border-slate-100 rounded-3xl text-left hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all text-slate-700 font-bold flex items-center justify-between group"
            >
              <span>{suggestion}</span>
              <Sparkles className="h-4 w-4 text-blue-300 group-hover:text-blue-500 transition-colors" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AIPlanner;
