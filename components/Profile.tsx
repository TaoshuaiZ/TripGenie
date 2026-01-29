
import React from 'react';
import { Settings, CreditCard, Heart, History, LogOut, ChevronRight } from 'lucide-react';

const Profile: React.FC = () => {
  const menuItems = [
    { icon: History, label: 'My Bookings', color: 'bg-blue-100 text-blue-600' },
    { icon: Heart, label: 'Wishlist', color: 'bg-red-100 text-red-600' },
    { icon: CreditCard, label: 'Payment Methods', color: 'bg-green-100 text-green-600' },
    { icon: Settings, label: 'Settings', color: 'bg-slate-100 text-slate-600' },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fadeIn">
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-center">
        <div className="relative inline-block">
          <div className="h-24 w-24 rounded-full bg-slate-200 border-4 border-white shadow-lg overflow-hidden mx-auto mb-4">
            <img src="https://picsum.photos/seed/user/200/200" alt="Avatar" />
          </div>
          <div className="absolute bottom-4 right-0 bg-blue-600 text-white p-1 rounded-full border-2 border-white">
            <Settings className="h-4 w-4" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Alex Thompson</h2>
        <p className="text-slate-500">Gold Member • 1,420 TripPoints</p>
      </div>

      <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm divide-y">
        {menuItems.map((item, idx) => (
          <button key={idx} className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors group">
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-xl ${item.color}`}>
                <item.icon className="h-5 w-5" />
              </div>
              <span className="font-semibold text-slate-700">{item.label}</span>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>
        ))}
        <button className="w-full flex items-center gap-4 p-5 text-red-600 hover:bg-red-50 transition-colors">
          <div className="p-2 rounded-xl bg-red-100">
            <LogOut className="h-5 w-5" />
          </div>
          <span className="font-semibold">Sign Out</span>
        </button>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-200">
        <h3 className="font-bold text-xl mb-2">Upgrade to Diamond</h3>
        <p className="text-white/80 text-sm mb-4">Get free airport transfers, lounge access, and double TripPoints on every booking.</p>
        <button className="bg-white text-blue-600 px-6 py-2 rounded-full font-bold hover:bg-opacity-90 transition-all">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Profile;
