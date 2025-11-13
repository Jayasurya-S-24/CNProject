import { NetworkMetrics, ConnectedDevice, ZoneMetrics, IoTDevice, Alert, StoreAnalytics } from '../types';

// Generate random data for demonstration
export const generateNetworkMetrics = (): NetworkMetrics => ({
  throughput: Math.floor(Math.random() * 500) + 100,
  latency: Math.floor(Math.random() * 50) + 10,
  connectedDevices: Math.floor(Math.random() * 200) + 50,
  signalStrength: Math.floor(Math.random() * 30) + 70,
  timestamp: new Date(),
});

export const mockConnectedDevices: ConnectedDevice[] = [
  {
    id: '1',
    type: 'smartphone',
    location: 'Food Court',
    signalStrength: 85,
    dataUsage: 2.4,
    connectedAt: new Date(Date.now() - 3600000),
  },
  {
    id: '2',
    type: 'iot',
    location: 'Main Entrance',
    signalStrength: 92,
    dataUsage: 0.1,
    connectedAt: new Date(Date.now() - 7200000),
  },
  {
    id: '3',
    type: 'pos',
    location: 'Store A',
    signalStrength: 78,
    dataUsage: 1.2,
    connectedAt: new Date(Date.now() - 1800000),
  },
];

export const mockZoneMetrics: ZoneMetrics[] = [
  {
    id: 'food-court',
    name: 'Food Court',
    throughput: 125,
    latency: 15,
    deviceCount: 45,
    signalStrength: 85,
    coordinates: { x: 300, y: 200 },
  },
  {
    id: 'main-entrance',
    name: 'Main Entrance',
    throughput: 200,
    latency: 12,
    deviceCount: 67,
    signalStrength: 92,
    coordinates: { x: 200, y: 100 },
  },
  {
    id: 'retail-north',
    name: 'Retail North',
    throughput: 180,
    latency: 18,
    deviceCount: 34,
    signalStrength: 78,
    coordinates: { x: 150, y: 250 },
  },
  {
    id: 'retail-south',
    name: 'Retail South',
    throughput: 165,
    latency: 20,
    deviceCount: 28,
    signalStrength: 82,
    coordinates: { x: 350, y: 300 },
  },
];

export const mockIoTDevices: IoTDevice[] = [
  {
    id: 'cam-001',
    name: 'Security Camera #1',
    type: 'camera',
    status: 'online',
    location: 'Main Entrance',
    lastSeen: new Date(),
  },
  {
    id: 'temp-001',
    name: 'Temperature Sensor #1',
    type: 'sensor',
    status: 'online',
    location: 'Food Court',
    lastSeen: new Date(),
    data: { temperature: 22, humidity: 45 },
  },
  {
    id: 'light-001',
    name: 'Smart Light #1',
    type: 'light',
    status: 'online',
    location: 'Retail North',
    lastSeen: new Date(),
    data: { brightness: 80 },
  },
  {
    id: 'hvac-001',
    name: 'HVAC Controller #1',
    type: 'hvac',
    status: 'warning',
    location: 'Retail South',
    lastSeen: new Date(Date.now() - 300000),
    data: { temperature: 24 },
  },
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'warning',
    title: 'High Latency Detected',
    message: 'Latency in Retail South zone has exceeded 25ms',
    timestamp: new Date(Date.now() - 600000),
    resolved: false,
  },
  {
    id: '2',
    type: 'error',
    title: 'Device Offline',
    message: 'HVAC Controller #1 has gone offline',
    timestamp: new Date(Date.now() - 300000),
    resolved: false,
  },
  {
    id: '3',
    type: 'info',
    title: 'Peak Usage Hours',
    message: 'Network usage is at 85% capacity during lunch hours',
    timestamp: new Date(Date.now() - 1800000),
    resolved: true,
  },
];

export const mockStoreAnalytics: StoreAnalytics[] = [
  {
    storeId: 'store-a',
    name: 'Fashion Store A',
    visitors: 234,
    avgDwellTime: 18.5,
    conversionRate: 12.3,
    popularHours: [10, 11, 12, 14, 15, 16, 17, 18],
  },
  {
    storeId: 'store-b',
    name: 'Electronics Store B',
    visitors: 189,
    avgDwellTime: 25.2,
    conversionRate: 8.7,
    popularHours: [11, 12, 13, 15, 16, 17, 19, 20],
  },
  {
    storeId: 'store-c',
    name: 'Food Court',
    visitors: 456,
    avgDwellTime: 32.1,
    conversionRate: 45.6,
    popularHours: [12, 13, 14, 18, 19, 20],
  },
];