import React from 'react';
import { Activity, MapPin, Settings, BarChart3 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { user } = useAuth();

  // Define menu items based on user role
  const getMenuItems = () => {
    const allItems = [
      { id: 'network', label: 'Network Performance', icon: Activity },
      { id: 'location', label: 'Location Services', icon: MapPin },
      { id: 'iot', label: 'IoT Management', icon: Settings },
      { id: 'analytics', label: 'Store Analytics', icon: BarChart3 },
    ];

    if (user?.role === 'admin') {
      return allItems.filter(item => ['network', 'iot'].includes(item.id));
    } else if (user?.role === 'operator') {
      return allItems; // Show all dashboards
    } else if (user?.role === 'viewer') {
      return allItems.filter(item => ['location', 'analytics'].includes(item.id));
    }

    return allItems;
  };

  const menuItems = getMenuItems();

  return (
    <aside className="bg-slate-800 border-r border-slate-700 w-64 flex flex-col">
      <nav className="flex-1 px-4 py-6">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors duration-200 ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;