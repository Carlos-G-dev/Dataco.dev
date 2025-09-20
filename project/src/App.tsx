import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import NewSearch from './pages/NewSearch';
import ReverseImage from './pages/ReverseImage';
import MopUp from './pages/MopUp';
import Timeline from './pages/Timeline';
import History from './pages/History';
import AutoScans from './pages/AutoScans';
import DarkWeb from './pages/DarkWeb';
import Triggers from './pages/Triggers';
import OptOut from './pages/OptOut';
import Settings from './pages/Settings';
import Plans from './pages/Plans';
import Help from './pages/Help';
import Panic from './pages/Panic';

function AppShell() {
  return (
    <div className="app-shell">
      {/* Background container with animated effects */}
      <div className="background">
        {/* Particles */}
        <div className="particle" style={{ left: '10%', animationDelay: '0s' }}></div>
        <div className="particle" style={{ left: '20%', animationDelay: '2s' }}></div>
        <div className="particle" style={{ left: '30%', animationDelay: '4s' }}></div>
        <div className="particle" style={{ left: '40%', animationDelay: '6s' }}></div>
        <div className="particle" style={{ left: '50%', animationDelay: '8s' }}></div>
        <div className="particle" style={{ left: '60%', animationDelay: '10s' }}></div>
        <div className="particle" style={{ left: '70%', animationDelay: '12s' }}></div>
        <div className="particle" style={{ left: '80%', animationDelay: '14s' }}></div>
        
        {/* Shooting stars */}
        <div className="shooting-star" style={{ top: '10%', animationDelay: '0s' }}></div>
        <div className="shooting-star" style={{ top: '20%', animationDelay: '1.2s' }}></div>
        <div className="shooting-star" style={{ top: '30%', animationDelay: '2.4s' }}></div>
        <div className="shooting-star" style={{ top: '40%', animationDelay: '3.6s' }}></div>
        <div className="shooting-star" style={{ top: '50%', animationDelay: '4.8s' }}></div>
        
        {/* Trails */}
        <div className="trail" style={{ left: '15%', animationDelay: '0s' }}></div>
        <div className="trail" style={{ left: '35%', animationDelay: '2s' }}></div>
        <div className="trail" style={{ left: '55%', animationDelay: '4s' }}></div>
        <div className="trail" style={{ left: '75%', animationDelay: '6s' }}></div>
        <div className="trail" style={{ left: '85%', animationDelay: '8s' }}></div>
        <div className="trail" style={{ left: '25%', animationDelay: '10s' }}></div>
      </div>

      <Sidebar />
      
      <main className="main-panel">
        <div className="search-wrap w-full max-w-6xl">
          <Routes>
            <Route path="/" element={<Navigate to="/search" replace />} />
            <Route path="/search" element={<NewSearch />} />
            <Route path="/digger/image" element={<ReverseImage />} />
            <Route path="/digger/mopup" element={<MopUp />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/history" element={<History />} />
            <Route path="/monitor/auto" element={<AutoScans />} />
            <Route path="/monitor/darkweb" element={<DarkWeb />} />
            <Route path="/monitor/triggers" element={<Triggers />} />
            <Route path="/optout" element={<OptOut />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/help" element={<Help />} />
            <Route path="/panic" element={<Panic />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;