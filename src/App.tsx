import { useState } from 'react';
import { User, Vehicle, Route, Facility } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import UserManagement from './components/UserManagement';
import VehicleManagement from './components/VehicleManagement';
import FacilityManagement from './components/FacilityManagement';
import RouteManagement from './components/RouteManagement';
import ScheduleView from './components/ScheduleView';
import NoteBlogGenerator from './components/NoteBlogGenerator';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState<'users' | 'vehicles' | 'facilities' | 'routes' | 'schedule' | 'noteBlog'>('noteBlog');
  const [users, setUsers] = useLocalStorage<User[]>('day-service-users', []);
  const [vehicles, setVehicles] = useLocalStorage<Vehicle[]>('day-service-vehicles', []);
  const [facilities, setFacilities] = useLocalStorage<Facility[]>('day-service-facilities', []);
  const [routes, setRoutes] = useLocalStorage<Route[]>('day-service-routes', []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>デイサービス送迎計画システム</h1>
        <nav className="app-nav">
          <button
            className={activeTab === 'users' ? 'active' : ''}
            onClick={() => setActiveTab('users')}
          >
            利用者管理
          </button>
          <button
            className={activeTab === 'vehicles' ? 'active' : ''}
            onClick={() => setActiveTab('vehicles')}
          >
            車両管理
          </button>
          <button
            className={activeTab === 'facilities' ? 'active' : ''}
            onClick={() => setActiveTab('facilities')}
          >
            施設管理
          </button>
          <button
            className={activeTab === 'routes' ? 'active' : ''}
            onClick={() => setActiveTab('routes')}
          >
            ルート作成
          </button>
          <button
            className={activeTab === 'schedule' ? 'active' : ''}
            onClick={() => setActiveTab('schedule')}
          >
            送迎スケジュール
          </button>
          <button
            className={activeTab === 'noteBlog' ? 'active' : ''}
            onClick={() => setActiveTab('noteBlog')}
          >
            note記事生成
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'users' && (
          <UserManagement users={users} setUsers={setUsers} />
        )}
        {activeTab === 'vehicles' && (
          <VehicleManagement vehicles={vehicles} setVehicles={setVehicles} />
        )}
        {activeTab === 'facilities' && (
          <FacilityManagement facilities={facilities} setFacilities={setFacilities} />
        )}
        {activeTab === 'routes' && (
          <RouteManagement
            users={users}
            vehicles={vehicles}
            facilities={facilities}
            routes={routes}
            setRoutes={setRoutes}
          />
        )}
        {activeTab === 'schedule' && (
          <ScheduleView users={users} vehicles={vehicles} routes={routes} />
        )}
        {activeTab === 'noteBlog' && (
          <NoteBlogGenerator />
        )}
      </main>
    </div>
  );
}

export default App;
