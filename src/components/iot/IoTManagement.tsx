import React, { useState } from 'react';
import { Settings, Power, Thermometer, Lightbulb, Camera, Wind, AlertCircle } from 'lucide-react';
import { IoTDevice } from '../../types';
import { mockIoTDevices } from '../../utils/mockData';

const IoTManagement: React.FC = () => {
  const [devices, setDevices] = useState<IoTDevice[]>(mockIoTDevices);
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'camera': return <Camera className="w-5 h-5" />;
      case 'sensor': return <Thermometer className="w-5 h-5" />;
      case 'light': return <Lightbulb className="w-5 h-5" />;
      case 'hvac': return <Wind className="w-5 h-5" />;
      default: return <Settings className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-emerald-400 bg-emerald-600/20';
      case 'offline': return 'text-red-400 bg-red-600/20';
      case 'warning': return 'text-yellow-400 bg-yellow-600/20';
      default: return 'text-slate-400 bg-slate-600/20';
    }
  };

  const toggleDevice = (deviceId: string) => {
    setDevices(devices.map(device => 
      device.id === deviceId 
        ? { ...device, status: device.status === 'online' ? 'offline' : 'online' }
        : device
    ));
  };

  const DeviceCard: React.FC<{ device: IoTDevice }> = ({ device }) => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className="bg-blue-600 p-2 rounded-lg mr-3">
            {getDeviceIcon(device.type)}
          </div>
          <div>
            <h3 className="text-white font-medium">{device.name}</h3>
            <p className="text-slate-400 text-sm capitalize">{device.type} • {device.location}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(device.status)}`}>
            {device.status}
          </span>
          <button
            onClick={() => toggleDevice(device.id)}
            className="p-2 text-slate-400 hover:text-white transition-colors"
            disabled={device.status === 'offline'}
          >
            <Power className="w-4 h-4" />
          </button>
        </div>
      </div>

      {device.data && (
        <div className="grid grid-cols-2 gap-4 mb-4">
          {device.data.temperature && (
            <div className="bg-slate-700/50 rounded-lg p-3 text-center">
              <div className="text-lg font-semibold text-white">{device.data.temperature}°C</div>
              <div className="text-xs text-slate-400">Temperature</div>
            </div>
          )}
          {device.data.humidity && (
            <div className="bg-slate-700/50 rounded-lg p-3 text-center">
              <div className="text-lg font-semibold text-white">{device.data.humidity}%</div>
              <div className="text-xs text-slate-400">Humidity</div>
            </div>
          )}
          {device.data.brightness !== undefined && (
            <div className="bg-slate-700/50 rounded-lg p-3 text-center">
              <div className="text-lg font-semibold text-white">{device.data.brightness}%</div>
              <div className="text-xs text-slate-400">Brightness</div>
            </div>
          )}
          {device.data.motion !== undefined && (
            <div className="bg-slate-700/50 rounded-lg p-3 text-center">
              <div className={`text-lg font-semibold ${device.data.motion ? 'text-red-400' : 'text-emerald-400'}`}>
                {device.data.motion ? 'DETECTED' : 'CLEAR'}
              </div>
              <div className="text-xs text-slate-400">Motion</div>
            </div>
          )}
        </div>
      )}

      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>Last seen: {device.lastSeen.toLocaleTimeString()}</span>
        <button
          onClick={() => setSelectedDevice(selectedDevice === device.id ? null : device.id)}
          className="text-blue-400 hover:text-blue-300 transition-colors"
        >
          {selectedDevice === device.id ? 'Hide Controls' : 'Show Controls'}
        </button>
      </div>

      {selectedDevice === device.id && (
        <div className="mt-4 pt-4 border-t border-slate-700 space-y-3">
          {device.type === 'light' && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Brightness: {device.data?.brightness || 0}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={device.data?.brightness || 0}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                disabled={device.status !== 'online'}
              />
            </div>
          )}
          {device.type === 'hvac' && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Target Temperature: {device.data?.temperature || 20}°C
              </label>
              <input
                type="range"
                min="16"
                max="30"
                value={device.data?.temperature || 20}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                disabled={device.status !== 'online'}
              />
            </div>
          )}
          <div className="flex space-x-2">
            <button
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 text-white py-2 px-4 rounded-lg text-sm transition-colors"
              disabled={device.status !== 'online'}
            >
              Update Settings
            </button>
            <button
              className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 px-4 rounded-lg text-sm transition-colors"
            >
              View History
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const SystemOverview: React.FC = () => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-6">
      <h3 className="text-white font-semibold mb-4 flex items-center">
        <Settings className="w-5 h-5 mr-2 text-blue-400" />
        System Overview
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-emerald-400">
            {devices.filter(d => d.status === 'online').length}
          </div>
          <div className="text-slate-400 text-sm">Online</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-red-400">
            {devices.filter(d => d.status === 'offline').length}
          </div>
          <div className="text-slate-400 text-sm">Offline</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-400">
            {devices.filter(d => d.status === 'warning').length}
          </div>
          <div className="text-slate-400 text-sm">Warning</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-400">
            {devices.length}
          </div>
          <div className="text-slate-400 text-sm">Total</div>
        </div>
      </div>
    </div>
  );

  const DeviceTypes: React.FC = () => {
    const deviceCounts = devices.reduce((acc, device) => {
      acc[device.type] = (acc[device.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return (
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-6">
        <h3 className="text-white font-semibold mb-4">Device Types</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(deviceCounts).map(([type, count]) => (
            <div key={type} className="text-center bg-slate-700/50 rounded-lg p-3">
              <div className="mb-2 text-slate-300">
                {getDeviceIcon(type)}
              </div>
              <div className="text-lg font-semibold text-white">{count}</div>
              <div className="text-xs text-slate-400 capitalize">{type}s</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const RecentAlerts: React.FC = () => (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-6">
      <h3 className="text-white font-semibold mb-4 flex items-center">
        <AlertCircle className="w-5 h-5 mr-2 text-yellow-400" />
        Recent Device Alerts
      </h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-red-600/10 border border-red-600/30 rounded-lg">
          <div className="flex items-center">
            <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
            <div>
              <div className="text-white font-medium text-sm">HVAC Controller #1</div>
              <div className="text-slate-400 text-xs">Device went offline 5 minutes ago</div>
            </div>
          </div>
          <button className="text-red-400 hover:text-red-300 text-sm">Resolve</button>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-yellow-600/10 border border-yellow-600/30 rounded-lg">
          <div className="flex items-center">
            <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
            <div>
              <div className="text-white font-medium text-sm">Temperature Sensor #1</div>
              <div className="text-slate-400 text-xs">High temperature reading: 28°C</div>
            </div>
          </div>
          <button className="text-yellow-400 hover:text-yellow-300 text-sm">Acknowledge</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">IoT Device Management</h2>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
          Add Device
        </button>
      </div>

      <SystemOverview />
      <DeviceTypes />
      <RecentAlerts />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {devices.map((device) => (
          <DeviceCard key={device.id} device={device} />
        ))}
      </div>
    </div>
  );
};

export default IoTManagement;