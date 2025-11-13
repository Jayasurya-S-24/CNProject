import React, { useState } from 'react';
import { MapPin, Navigation, Target, Clock } from 'lucide-react';

const LocationServices: React.FC = () => {

  const IndoorMap: React.FC = () => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center">
        <MapPin className="w-5 h-5 mr-2 text-blue-400" />
        Indoor Navigation & Tracking
      </h3>
      <div className="relative bg-slate-900 rounded-lg p-4" style={{ height: '400px' }}>
        <svg viewBox="0 0 500 400" className="w-full h-full">
          {/* Mall layout */}
          <rect x="50" y="50" width="400" height="300" fill="none" stroke="#475569" strokeWidth="2" rx="8" />
          
          {/* Stores */}
          <rect x="70" y="70" width="80" height="60" fill="#1e293b" stroke="#334155" rx="4" />
          <text x="110" y="105" textAnchor="middle" className="fill-white text-xs">Fashion A</text>
          
          <rect x="170" y="70" width="80" height="60" fill="#1e293b" stroke="#334155" rx="4" />
          <text x="210" y="105" textAnchor="middle" className="fill-white text-xs">Electronics</text>
          
          <rect x="270" y="70" width="80" height="60" fill="#1e293b" stroke="#334155" rx="4" />
          <text x="310" y="105" textAnchor="middle" className="fill-white text-xs">Jewelry</text>
          
          {/* Food Court */}
          <rect x="120" y="180" width="180" height="100" fill="#1e293b" stroke="#334155" rx="4" />
          <text x="210" y="235" textAnchor="middle" className="fill-white text-sm font-medium">Food Court</text>
          
          {/* Restrooms */}
          <rect x="370" y="180" width="60" height="40" fill="#1e293b" stroke="#334155" rx="4" />
          <text x="400" y="205" textAnchor="middle" className="fill-white text-xs">Restrooms</text>
          
          {/* Customer position */}
          <circle cx="150" cy="200" r="8" fill="#3b82f6" className="animate-pulse" />
          <text x="150" y="185" textAnchor="middle" className="fill-blue-400 text-xs font-medium">You</text>
          
          {/* Navigation path */}
          <path
            d="M 150 200 Q 180 180 210 165 Q 240 150 270 140"
            stroke="#3b82f6"
            strokeWidth="3"
            fill="none"
            strokeDasharray="5,5"
            className="animate-pulse"
          />
          
          {/* Destination */}
          <circle cx="270" cy="140" r="6" fill="#10b981" />
          <text x="270" y="125" textAnchor="middle" className="fill-emerald-400 text-xs">Destination</text>
          
          {/* Heat zones for foot traffic */}
          <circle cx="210" cy="230" r="40" fill="#f59e0b" opacity="0.3" />
          <circle cx="110" cy="100" r="25" fill="#22c55e" opacity="0.4" />
          <circle cx="310" cy="100" r="20" fill="#ef4444" opacity="0.3" />
        </svg>
        
        <div className="absolute bottom-4 left-4 bg-slate-800 rounded-lg p-3 border border-slate-600">
          <div className="text-white text-sm font-medium mb-2">Current Route</div>
          <div className="text-slate-300 text-xs">
            From: Your Location<br />
            To: Jewelry Store<br />
            Distance: 45m • ETA: 2 min
          </div>
        </div>
      </div>
    </div>
  );

  const ProximityMarketing: React.FC = () => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center">
        <Target className="w-5 h-5 mr-2 text-emerald-400" />
        Proximity Marketing
      </h3>
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-blue-600/20 to-blue-800/20 border border-blue-600/30 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-white font-medium">Fashion Store A</h4>
            <span className="text-xs text-blue-400 bg-blue-600/20 px-2 py-1 rounded">15% OFF</span>
          </div>
          <p className="text-slate-300 text-sm mb-2">New arrivals just in! Get 15% off on all items.</p>
          <div className="text-xs text-slate-400">Triggered: Within 10m radius • Sent to: 23 devices</div>
        </div>
        
        <div className="bg-gradient-to-r from-emerald-600/20 to-emerald-800/20 border border-emerald-600/30 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-white font-medium">Food Court</h4>
            <span className="text-xs text-emerald-400 bg-emerald-600/20 px-2 py-1 rounded">LUNCH DEAL</span>
          </div>
          <p className="text-slate-300 text-sm mb-2">Lunch combo special available until 3 PM!</p>
          <div className="text-xs text-slate-400">Triggered: 12:00-15:00 • Sent to: 67 devices</div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-600/20 to-purple-800/20 border border-purple-600/30 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-white font-medium">Electronics Store</h4>
            <span className="text-xs text-purple-400 bg-purple-600/20 px-2 py-1 rounded">DEMO</span>
          </div>
          <p className="text-slate-300 text-sm mb-2">Free demo of the latest smartphones available!</p>
          <div className="text-xs text-slate-400">Triggered: Near entrance • Sent to: 34 devices</div>
        </div>
      </div>
    </div>
  );

  const NavigationControls: React.FC = () => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center">
        <Navigation className="w-5 h-5 mr-2 text-blue-400" />
        Navigation Controls
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">From</label>
          <select className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white">
            <option>Current Location</option>
            <option>Main Entrance</option>
            <option>Food Court</option>
            <option>Parking Level 1</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">To</label>
          <select className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white">
            <option>Fashion Store A</option>
            <option>Electronics Store</option>
            <option>Jewelry Store</option>
            <option>Food Court</option>
            <option>Restrooms</option>
            <option>Exit</option>
          </select>
        </div>
      </div>
      <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors">
        Get Directions
      </button>
    </div>
  );


  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Location-Based Services</h2>
        <div className="flex items-center space-x-2 text-sm text-slate-400">
          <Clock className="w-4 h-4" />
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* Indoor Map */}
      <IndoorMap />

      {/* Navigation Controls */}
      <NavigationControls />

      {/* Proximity Marketing */}
      <ProximityMarketing />
    </div>
  );
};

export default LocationServices;