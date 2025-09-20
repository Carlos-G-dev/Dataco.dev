import React, { useState } from 'react';
import { Zap, Plus, Settings, Bell } from 'lucide-react';

const Triggers = () => {
  const [triggers, setTriggers] = useState([
    {
      id: 1,
      name: 'New Social Media Mention',
      condition: 'When my name appears on social platforms',
      action: 'Send email notification',
      status: 'active',
      lastTriggered: '2024-01-15'
    },
    {
      id: 2,
      name: 'Data Breach Alert',
      condition: 'When my email is found in new breaches',
      action: 'Send SMS + Email alert',
      status: 'active',
      lastTriggered: '2024-01-12'
    },
    {
      id: 3,
      name: 'Address Change Detection',
      condition: 'When my address appears in new records',
      action: 'Create timeline entry',
      status: 'paused',
      lastTriggered: '2024-01-08'
    }
  ]);

  const toggleTriggerStatus = (id: number) => {
    setTriggers(prev => prev.map(trigger => 
      trigger.id === id 
        ? { ...trigger, status: trigger.status === 'active' ? 'paused' : 'active' }
        : trigger
    ));
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Zap size={32} className="text-yellow-400" />
          <h1 className="text-3xl font-bold text-white">Custom Triggers</h1>
          <span className="px-3 py-1 bg-orange-600 text-white text-sm font-medium rounded-full">Business</span>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-black rounded-lg font-medium transition-colors">
          <Plus size={16} />
          Create Trigger
        </button>
      </div>

      {/* Trigger Templates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-yellow-500/50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3 mb-3">
            <Bell size={24} className="text-yellow-400" />
            <h3 className="text-lg font-semibold text-white">Mention Alert</h3>
          </div>
          <p className="text-gray-400 text-sm mb-4">Get notified when your name or keywords appear online</p>
          <button className="w-full py-2 bg-yellow-600 hover:bg-yellow-700 text-black rounded-lg font-medium transition-colors">
            Use Template
          </button>
        </div>

        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-yellow-500/50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3 mb-3">
            <Zap size={24} className="text-yellow-400" />
            <h3 className="text-lg font-semibold text-white">Data Change</h3>
          </div>
          <p className="text-gray-400 text-sm mb-4">Monitor changes to your personal information across the web</p>
          <button className="w-full py-2 bg-yellow-600 hover:bg-yellow-700 text-black rounded-lg font-medium transition-colors">
            Use Template
          </button>
        </div>

        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-yellow-500/50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3 mb-3">
            <Settings size={24} className="text-yellow-400" />
            <h3 className="text-lg font-semibold text-white">Custom Logic</h3>
          </div>
          <p className="text-gray-400 text-sm mb-4">Create advanced triggers with custom conditions and actions</p>
          <button className="w-full py-2 bg-yellow-600 hover:bg-yellow-700 text-black rounded-lg font-medium transition-colors">
            Use Template
          </button>
        </div>
      </div>

      {/* Active Triggers */}
      <div className="space-y-4 mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Active Triggers</h2>
        
        {triggers.map((trigger) => (
          <div key={trigger.id} className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-white">{trigger.name}</h3>
                  <span className={`
                    px-3 py-1 rounded-full text-xs font-medium
                    ${trigger.status === 'active' ? 'bg-green-900/30 text-green-400' : 'bg-gray-900/30 text-gray-400'}
                  `}>
                    {trigger.status.toUpperCase()}
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-500">When:</span>
                    <span className="text-gray-300">{trigger.condition}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-500">Then:</span>
                    <span className="text-gray-300">{trigger.action}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-500">Last triggered:</span>
                    <span className="text-gray-300">{trigger.lastTriggered}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2 ml-4">
                <button 
                  onClick={() => toggleTriggerStatus(trigger.id)}
                  className={`
                    px-4 py-2 rounded-lg font-medium transition-colors
                    ${trigger.status === 'active' 
                      ? 'bg-gray-600 hover:bg-gray-700 text-white' 
                      : 'bg-green-600 hover:bg-green-700 text-white'
                    }
                  `}
                >
                  {trigger.status === 'active' ? 'Pause' : 'Activate'}
                </button>
                <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
                  <Settings size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-500/30 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Upgrade to Business Required</h3>
        <p className="text-gray-300 mb-4">
          Custom Triggers is a business feature that requires a Business subscription. Create advanced automation and custom workflows.
        </p>
        <button className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-black rounded-lg font-medium transition-all">
          Upgrade to Business
        </button>
      </div>
    </div>
  );
};

export default Triggers;