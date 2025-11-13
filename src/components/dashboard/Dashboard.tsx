import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../common/Header';
import Sidebar from '../common/Sidebar';
import NetworkDashboard from '../network/NetworkDashboard';
import LocationServices from '../location/LocationServices';
import IoTManagement from '../iot/IoTManagement';
import StoreAnalytics from '../analytics/StoreAnalytics';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  
  // Set default tab based on user role
  const getDefaultTab = () => {
    if (user?.role === 'admin') return 'network';
    if (user?.role === 'operator') return 'network';
    if (user?.role === 'viewer') return 'location';
    return 'network';
  };

  const [activeTab, setActiveTab] = useState(getDefaultTab());

  const renderContent = () => {
    switch (activeTab) {
      case 'network':
        return <NetworkDashboard />;
      case 'location':
        return <LocationServices />;
      case 'iot':
        return <IoTManagement />;
      case 'analytics':
        return <StoreAnalytics />;
      default:
        return getDefaultTab() === 'location' ? <LocationServices /> : <NetworkDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;