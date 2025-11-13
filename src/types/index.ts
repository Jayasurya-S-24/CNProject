export interface User {
  id: string;
  username: string;
  role: 'admin' | 'operator' | 'viewer';
  lastLogin?: Date;
}

export interface NetworkMetrics {
  throughput: number;
  latency: number;
  connectedDevices: number;
  signalStrength: number;
  timestamp: Date;
}

export interface ConnectedDevice {
  id: string;
  type: 'smartphone' | 'iot' | 'pos' | 'tablet' | 'laptop';
  location: string;
  signalStrength: number;
  dataUsage: number;
  connectedAt: Date;
}

export interface ZoneMetrics {
  id: string;
  name: string;
  throughput: number;
  latency: number;
  deviceCount: number;
  signalStrength: number;
  coordinates: { x: number; y: number };
}

export interface IoTDevice {
  id: string;
  name: string;
  type: 'camera' | 'sensor' | 'light' | 'hvac' | 'beacon';
  status: 'online' | 'offline' | 'warning';
  location: string;
  lastSeen: Date;
  data?: {
    temperature?: number;
    humidity?: number;
    brightness?: number;
    motion?: boolean;
  };
}

export interface Alert {
  id: string;
  type: 'error' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  resolved: boolean;
}

export interface StoreAnalytics {
  storeId: string;
  name: string;
  visitors: number;
  avgDwellTime: number;
  conversionRate: number;
  popularHours: number[];
}