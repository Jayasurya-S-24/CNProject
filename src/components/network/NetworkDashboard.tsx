import React, { useState, useEffect } from 'react';
import { Activity, Wifi, Clock, Users, AlertTriangle, TrendingUp } from 'lucide-react';
import { NetworkMetrics, ZoneMetrics, Alert } from '../../types';
import { generateNetworkMetrics, mockZoneMetrics, mockAlerts } from '../../utils/mockData';

const NetworkDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<NetworkMetrics>(generateNetworkMetrics());
  const [alerts] = useState<Alert[]>(mockAlerts);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(generateNetworkMetrics());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const MetricCard: React.FC<{
    title: string;
    value: string | number;
    unit?: string;
    icon: React.ReactNode;
    trend?: 'up' | 'down' | 'stable';
    color: string;
  }> = ({ title, value, unit, icon, trend, color }) => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center text-sm ${
            trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-red-400' : 'text-slate-400'
          }`}>
            <TrendingUp className="w-4 h-4 mr-1" />
            {trend}
          </div>
        )}
      </div>
      <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
      <div className="text-2xl font-bold text-white">
        {value} {unit && <span className="text-lg text-slate-400">{unit}</span>}
      </div>
    </div>
  );

  const HeatMap: React.FC = () => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center">
        <Activity className="w-5 h-5 mr-2 text-blue-400" />
        Network Heat Map
      </h3>
      <div className="relative bg-slate-900 rounded-lg p-4" style={{ height: '300px' }}>
        <svg viewBox="0 0 400 300" className="w-full h-full">
          {/* Mall outline */}
          <rect x="50" y="50" width="300" height="200" fill="none" stroke="#475569" strokeWidth="2" rx="8" />
          
          {/* Zone indicators */}
          {mockZoneMetrics.map((zone) => (
            <g key={zone.id}>
              <circle
                cx={zone.coordinates.x}
                cy={zone.coordinates.y}
                r={Math.max(15, zone.signalStrength / 3)}
                fill={
                  zone.signalStrength > 85 ? '#22c55e' :
                  zone.signalStrength > 70 ? '#f59e0b' : '#ef4444'
                }
                opacity={0.6}
                className="animate-pulse"
              />
              <text
                x={zone.coordinates.x}
                y={zone.coordinates.y - 25}
                textAnchor="middle"
                className="fill-white text-xs font-medium"
              >
                {zone.name}
              </text>
              <text
                x={zone.coordinates.x}
                y={zone.coordinates.y + 5}
                textAnchor="middle"
                className="fill-white text-xs"
              >
                {zone.signalStrength}dBm
              </text>
            </g>
          ))}
        </svg>
        
        <div className="absolute bottom-4 right-4 flex items-center space-x-4 text-xs">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-emerald-500 mr-2"></div>
            <span className="text-slate-400">Strong (85+ dBm)</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
            <span className="text-slate-400">Good (70-85 dBm)</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
            <span className="text-slate-400">Weak (&lt;70 dBm)</span>
          </div>
        </div>
      </div>
    </div>
  );

  const AlertsPanel: React.FC = () => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center">
        <AlertTriangle className="w-5 h-5 mr-2 text-yellow-400" />
        Active Alerts
      </h3>
      <div className="space-y-3">
        {alerts.slice(0, 3).map((alert) => (
          <div
            key={alert.id}
            className={`p-3 rounded-lg border-l-4 ${
              alert.type === 'error' ? 'border-red-500 bg-red-500/10' :
              alert.type === 'warning' ? 'border-yellow-500 bg-yellow-500/10' :
              'border-blue-500 bg-blue-500/10'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-white font-medium text-sm">{alert.title}</h4>
              <span className="text-xs text-slate-400">
                {Math.floor((Date.now() - alert.timestamp.getTime()) / 60000)}m ago
              </span>
            </div>
            <p className="text-slate-300 text-sm">{alert.message}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Network Performance Dashboard</h2>
        <div className="flex items-center space-x-2 text-sm text-slate-400">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
          Real-time monitoring
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Network Throughput"
          value={metrics.throughput}
          unit="Mbps"
          icon={<Activity className="w-6 h-6 text-white" />}
          trend="up"
          color="bg-blue-600"
        />
        <MetricCard
          title="Average Latency"
          value={metrics.latency}
          unit="ms"
          icon={<Clock className="w-6 h-6 text-white" />}
          trend="stable"
          color="bg-emerald-600"
        />
        <MetricCard
          title="Connected Devices"
          value={metrics.connectedDevices}
          icon={<Users className="w-6 h-6 text-white" />}
          trend="up"
          color="bg-purple-600"
        />
        <MetricCard
          title="Signal Strength"
          value={metrics.signalStrength}
          unit="dBm"
          icon={<Wifi className="w-6 h-6 text-white" />}
          trend="stable"
          color="bg-orange-600"
        />
      </div>

      {/* Heat Map and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HeatMap />
        <AlertsPanel />
      </div>

      {/* Zone Details */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h3 className="text-white font-semibold mb-4">Zone Performance Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-slate-400 text-sm">
                <th className="pb-3">Zone</th>
                <th className="pb-3">Throughput</th>
                <th className="pb-3">Latency</th>
                <th className="pb-3">Devices</th>
                <th className="pb-3">Signal</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="text-white">
              {mockZoneMetrics.map((zone) => (
                <tr key={zone.id} className="border-t border-slate-700">
                  <td className="py-3 font-medium">{zone.name}</td>
                  <td className="py-3">{zone.throughput} Mbps</td>
                  <td className="py-3">{zone.latency}ms</td>
                  <td className="py-3">{zone.deviceCount}</td>
                  <td className="py-3">{zone.signalStrength}dBm</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      zone.signalStrength > 85 ? 'bg-emerald-600 text-white' :
                      zone.signalStrength > 70 ? 'bg-yellow-600 text-white' :
                      'bg-red-600 text-white'
                    }`}>
                      {zone.signalStrength > 85 ? 'Excellent' :
                       zone.signalStrength > 70 ? 'Good' : 'Poor'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default NetworkDashboard;