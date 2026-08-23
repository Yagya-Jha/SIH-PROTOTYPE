import { useState } from 'react';
import { Camera, Route as RouteIcon, LogOut } from 'lucide-react';
import ReportScreen from './screens/ReportScreen';
import RouteScreen from './screens/RouteScreen';
import LoginScreen from './screens/LoginScreen';
import OfficialDashboard from './screens/OfficialDashboard';

export default function App() {
  const [userRole, setUserRole] = useState(null); // 'official' | 'citizen' | null
  const [activeTab, setActiveTab] = useState('report');

  const handleLogout = () => {
    setUserRole(null);
    setActiveTab('report'); // reset for next time
  };

  if (!userRole) {
    return <LoginScreen onSelectRole={setUserRole} />;
  }

  return (
    <div className="flex flex-col h-screen w-screen bg-gray-50 overflow-hidden font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm px-4 py-3 z-10 shrink-0 flex items-center justify-between relative">
        <div className="w-8"></div> {/* Spacer for centering */}
        <h1 className="text-lg font-bold text-gray-800 text-center flex-1">
          {userRole === 'official' ? 'Official Portal' : 'Smart Road System'}
        </h1>
        <button 
          onClick={handleLogout}
          className="w-8 h-8 flex flex-col items-center justify-center text-gray-500 hover:text-red-500 transition-colors"
          title="Logout"
        >
          <LogOut size={20} />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden">
        {userRole === 'official' ? (
          <OfficialDashboard />
        ) : (
          <>
            {activeTab === 'report' && <ReportScreen />}
            {activeTab === 'route' && <RouteScreen />}
          </>
        )}
      </main>

      {/* Bottom Navigation (Only for Citizen) */}
      {userRole === 'citizen' && (
        <nav className="bg-white border-t border-gray-200 shrink-0 pb-safe">
          <div className="flex justify-around items-center h-16 max-w-md mx-auto">
            <button
              onClick={() => setActiveTab('report')}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                activeTab === 'report' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <Camera size={24} />
              <span className="text-xs font-medium">Report</span>
            </button>
            
            <button
              onClick={() => setActiveTab('route')}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                activeTab === 'route' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <RouteIcon size={24} />
              <span className="text-xs font-medium">Route</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
