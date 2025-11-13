import React, { useState } from 'react';
import { TrendingUp, Users, Clock, ShoppingBag, Target, BarChart3 } from 'lucide-react';
import { StoreAnalytics } from '../../types';
import { mockStoreAnalytics } from '../../utils/mockData';

const StoreAnalyticsComponent: React.FC = () => {
  const [selectedStore, setSelectedStore] = useState<string | null>(null);

  const StoreAnalyticsPanel: React.FC = () => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center">
        <TrendingUp className="w-5 h-5 mr-2 text-purple-400" />
        Store Performance Analytics
      </h3>
      <div className="grid gap-4">
        {mockStoreAnalytics.map((store) => (
          <div
            key={store.storeId}
            className="border border-slate-700 rounded-lg p-4 cursor-pointer hover:border-slate-600 transition-colors"
            onClick={() => setSelectedStore(selectedStore === store.storeId ? null : store.storeId)}
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-white font-medium">{store.name}</h4>
              <div className="text-xs text-slate-400">
                {selectedStore === store.storeId ? '▼' : '▶'}
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="text-blue-400 font-semibold">{store.visitors}</div>
                <div className="text-slate-400 text-xs">Visitors</div>
              </div>
              <div className="text-center">
                <div className="text-emerald-400 font-semibold">{store.avgDwellTime}min</div>
                <div className="text-slate-400 text-xs">Avg. Time</div>
              </div>
              <div className="text-center">
                <div className="text-purple-400 font-semibold">{store.conversionRate}%</div>
                <div className="text-slate-400 text-xs">Conversion</div>
              </div>
            </div>
            
            {selectedStore === store.storeId && (
              <div className="mt-4 pt-4 border-t border-slate-700">
                <h5 className="text-white text-sm font-medium mb-2">Popular Hours</h5>
                <div className="grid grid-cols-12 gap-1">
                  {Array.from({ length: 12 }, (_, i) => i + 9).map((hour) => (
                    <div key={hour} className="text-center">
                      <div
                        className={`h-8 rounded ${
                          store.popularHours.includes(hour) 
                            ? 'bg-blue-600' 
                            : 'bg-slate-700'
                        }`}
                      />
                      <div className="text-xs text-slate-400 mt-1">{hour}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const TrafficFlow: React.FC = () => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center">
        <Users className="w-5 h-5 mr-2 text-yellow-400" />
        Traffic Flow Analysis
      </h3>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <h4 className="text-white text-sm font-medium mb-3">Peak Hours Today</h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-slate-300 text-sm">12:00 - 13:00</span>
              <div className="flex items-center">
                <div className="w-16 h-2 bg-slate-700 rounded-full mr-2">
                  <div className="w-12 h-2 bg-red-500 rounded-full"></div>
                </div>
                <span className="text-xs text-slate-400">456</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300 text-sm">18:00 - 19:00</span>
              <div className="flex items-center">
                <div className="w-16 h-2 bg-slate-700 rounded-full mr-2">
                  <div className="w-10 h-2 bg-yellow-500 rounded-full"></div>
                </div>
                <span className="text-xs text-slate-400">389</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300 text-sm">15:00 - 16:00</span>
              <div className="flex items-center">
                <div className="w-16 h-2 bg-slate-700 rounded-full mr-2">
                  <div className="w-8 h-2 bg-emerald-500 rounded-full"></div>
                </div>
                <span className="text-xs text-slate-400">312</span>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="text-white text-sm font-medium mb-3">Popular Paths</h4>
          <div className="space-y-2">
            <div className="text-sm text-slate-300">
              <span className="text-blue-400">Entrance</span> → 
              <span className="text-emerald-400"> Food Court</span> → 
              <span className="text-purple-400"> Fashion</span>
              <div className="text-xs text-slate-400 mt-1">67% of visitors</div>
            </div>
            <div className="text-sm text-slate-300">
              <span className="text-blue-400">Entrance</span> → 
              <span className="text-yellow-400"> Electronics</span> → 
              <span className="text-emerald-400"> Food Court</span>
              <div className="text-xs text-slate-400 mt-1">23% of visitors</div>
            </div>
            <div className="text-sm text-slate-300">
              <span className="text-blue-400">Entrance</span> → 
              <span className="text-red-400"> Direct to specific store</span>
              <div className="text-xs text-slate-400 mt-1">10% of visitors</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const OverallMetrics: React.FC = () => (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-blue-600 p-3 rounded-lg">
            <Users className="w-6 h-6 text-white" />
          </div>
        </div>
        <h3 className="text-slate-400 text-sm font-medium mb-1">Total Visitors</h3>
        <div className="text-2xl font-bold text-white">
          {mockStoreAnalytics.reduce((sum, store) => sum + store.visitors, 0)}
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-emerald-600 p-3 rounded-lg">
            <Clock className="w-6 h-6 text-white" />
          </div>
        </div>
        <h3 className="text-slate-400 text-sm font-medium mb-1">Avg. Dwell Time</h3>
        <div className="text-2xl font-bold text-white">
          {(mockStoreAnalytics.reduce((sum, store) => sum + store.avgDwellTime, 0) / mockStoreAnalytics.length).toFixed(1)}
          <span className="text-lg text-slate-400">min</span>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-purple-600 p-3 rounded-lg">
            <Target className="w-6 h-6 text-white" />
          </div>
        </div>
        <h3 className="text-slate-400 text-sm font-medium mb-1">Avg. Conversion</h3>
        <div className="text-2xl font-bold text-white">
          {(mockStoreAnalytics.reduce((sum, store) => sum + store.conversionRate, 0) / mockStoreAnalytics.length).toFixed(1)}
          <span className="text-lg text-slate-400">%</span>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-orange-600 p-3 rounded-lg">
            <ShoppingBag className="w-6 h-6 text-white" />
          </div>
        </div>
        <h3 className="text-slate-400 text-sm font-medium mb-1">Active Stores</h3>
        <div className="text-2xl font-bold text-white">
          {mockStoreAnalytics.length}
        </div>
      </div>
    </div>
  );

  const ConversionChart: React.FC = () => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center">
        <BarChart3 className="w-5 h-5 mr-2 text-blue-400" />
        Conversion Rate Comparison
      </h3>
      <div className="space-y-4">
        {mockStoreAnalytics.map((store) => (
          <div key={store.storeId} className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-white text-sm font-medium">{store.name}</span>
                <span className="text-slate-400 text-sm">{store.conversionRate}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(store.conversionRate * 2, 100)}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Store Analytics Dashboard</h2>
        <div className="flex items-center space-x-2 text-sm text-slate-400">
          <Clock className="w-4 h-4" />
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* Overall Metrics */}
      <OverallMetrics />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Store Analytics Panel */}
        <StoreAnalyticsPanel />
        
        {/* Conversion Chart */}
        <ConversionChart />
      </div>

      {/* Traffic Flow */}
      <TrafficFlow />
    </div>
  );
};

export default StoreAnalyticsComponent;