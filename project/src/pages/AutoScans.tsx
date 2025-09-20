import React, { useState } from 'react';
import { RefreshCw, Play, Pause, Settings, Plus } from 'lucide-react';

const AutoScans = () => {
  const [scans, setScans] = useState([
    {
      id: 1,
      name: 'Personal Profile Monitor',
      query: 'John Smith',
      frequency: 'Weekly',
      lastRun: '2024-01-15',
      nextRun: '2024-01-22',
      status: 'active',
      results: 23
    },
    {
      id: 2,
      name: 'Email Monitoring',
      query: 'john.smith@email.com',
      frequency: 'Daily',
      lastRun: '2024-01-16',
      nextRun: '2024-01-17',
      status: 'active',
      results: 8
    },
    {
      id: 3,
      name: 'Phone Number Check',
      query: '+1-555-0123',
      frequency: 'Monthly',
      lastRun: '2024-01-01',
      nextRun: '2024-02-01',
      status: 'paused',
      results: 15
    }
  ]);

  const toggleScanStatus = (id: number) => {
    setScans(prev => prev.map(scan => 
      scan.id === id 
        ? { ...scan, status: scan.status === 'active' ? 'paused' : 'active' }
        : scan
    ));
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <RefreshCw size={32} className="text-green-400" />
          <h1 className="text-3xl font-bold text-white">Auto-Scans</h1>
          <span className="px-3 py-1 bg-green-600 text-white text-sm font-medium rounded-full">Pro</span>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
          <Plus size={16} />
          New Auto-Scan
        </button>
      </div>

      <div className="grid gap-6">
        {scans.map((scan) => (
          <div key={scan.id} className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-semibold text-white">{scan.name}</h3>
                  <span className={`
                    px-3 py-1 rounded-full text-xs font-medium
                    ${scan.status === 'active' ? 'bg-green-900/30 text-green-400' : 'bg-yellow-900/30 text-yellow-400'}
                  `}>
                    {scan.status === 'active' ? 'Active' : 'Paused'}
                  </span>
                </div>
                <p className="text-gray-400 mb-3">Query: <span className="text-white font-mono">{scan.query}</span></p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Frequency:</span>
                    <div className="text-white font-medium">{scan.frequency}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Last Run:</span>
                    <div className="text-white font-medium">{scan.lastRun}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Next Run:</span>
                    <div className="text-white font-medium">{scan.nextRun}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Results:</span>
                    <div className="text-white font-medium">{scan.results} found</div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2 ml-4">
                <button 
                  onClick={() => toggleScanStatus(scan.id)}
                  className={`
                    p-2 rounded-lg transition-colors
                    ${scan.status === 'active' 
                      ? 'text-yellow-400 hover:bg-yellow-900/20' 
                      : 'text-green-400 hover:bg-green-900/20'
                    }
                  `}
                  title={scan.status === 'active' ? 'Pause scan' : 'Resume scan'}
                >
                  {scan.status === 'active' ? <Pause size={20} /> : <Play size={20} />}
                </button>
                <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
                  <Settings size={20} />
                </button>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-700">
              <div className="flex gap-3">
                <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                  View Results
                </button>
                <button className="text-gray-400 hover:text-white text-sm font-medium">
                  Edit Settings
                </button>
              </div>
              <button className="text-red-400 hover:text-red-300 text-sm font-medium">
                Delete Scan
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border border-green-500/30 rounded-xl p-6 mt-8">
        <h3 className="text-xl font-semibold text-white mb-4">Upgrade to Pro Required</h3>
        <p className="text-gray-300 mb-4">
          Auto-Scans is a premium feature that requires a Pro subscription. Set up automated monitoring for continuous protection.
        </p>
        <button className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white rounded-lg font-medium transition-all">
          Upgrade to Pro
        </button>
      </div>
    </div>
  );
};

export default AutoScans;