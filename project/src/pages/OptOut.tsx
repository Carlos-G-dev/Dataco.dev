import React, { useState } from 'react';
import { Shield, Check, X, ExternalLink, RefreshCw } from 'lucide-react';

const OptOut = () => {
  const [sites, setSites] = useState([
    {
      id: 1,
      name: 'WhitePages',
      category: 'People Search',
      status: 'completed',
      lastUpdated: '2024-01-15',
      difficulty: 'easy',
      automated: true
    },
    {
      id: 2,
      name: 'Spokeo',
      category: 'People Search',
      status: 'in-progress',
      lastUpdated: '2024-01-16',
      difficulty: 'medium',
      automated: true
    },
    {
      id: 3,
      name: 'BeenVerified',
      category: 'Background Check',
      status: 'pending',
      lastUpdated: '2024-01-10',
      difficulty: 'hard',
      automated: false
    },
    {
      id: 4,
      name: 'PeopleFinder',
      category: 'People Search',
      status: 'failed',
      lastUpdated: '2024-01-12',
      difficulty: 'medium',
      automated: true
    },
    {
      id: 5,
      name: 'Intelius',
      category: 'Background Check',
      status: 'completed',
      lastUpdated: '2024-01-14',
      difficulty: 'easy',
      automated: true
    }
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <Check size={16} className="text-green-400" />;
      case 'in-progress': return <RefreshCw size={16} className="text-blue-400 animate-spin" />;
      case 'failed': return <X size={16} className="text-red-400" />;
      default: return <RefreshCw size={16} className="text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-900/30 text-green-400';
      case 'in-progress': return 'bg-blue-900/30 text-blue-400';
      case 'failed': return 'bg-red-900/30 text-red-400';
      default: return 'bg-gray-900/30 text-gray-400';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-900/30 text-green-400';
      case 'medium': return 'bg-yellow-900/30 text-yellow-400';
      case 'hard': return 'bg-red-900/30 text-red-400';
      default: return 'bg-gray-900/30 text-gray-400';
    }
  };

  const statusCounts = {
    completed: sites.filter(s => s.status === 'completed').length,
    inProgress: sites.filter(s => s.status === 'in-progress').length,
    pending: sites.filter(s => s.status === 'pending').length,
    failed: sites.filter(s => s.status === 'failed').length
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Shield size={32} className="text-blue-400" />
          <h1 className="text-3xl font-bold text-white">Opt-Out Hub</h1>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
          Start Bulk Opt-Out
        </button>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-green-900/20 border border-green-500/30 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-green-400 mb-1">{statusCounts.completed}</div>
          <div className="text-green-300 text-sm">Completed</div>
        </div>
        <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-blue-400 mb-1">{statusCounts.inProgress}</div>
          <div className="text-blue-300 text-sm">In Progress</div>
        </div>
        <div className="bg-gray-900/20 border border-gray-500/30 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-gray-400 mb-1">{statusCounts.pending}</div>
          <div className="text-gray-300 text-sm">Pending</div>
        </div>
        <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-red-400 mb-1">{statusCounts.failed}</div>
          <div className="text-red-300 text-sm">Failed</div>
        </div>
      </div>

      {/* Sites List */}
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-gray-700">
          <h2 className="text-lg font-semibold text-white">Data Broker Sites</h2>
          <p className="text-gray-400 text-sm">Manage your opt-out requests across major data broker platforms</p>
        </div>

        <div className="divide-y divide-gray-700">
          {sites.map((site) => (
            <div key={site.id} className="p-4 hover:bg-gray-700/30 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(site.status)}
                    <span className="text-white font-medium">{site.name}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(site.status)}`}>
                      {site.status.replace('-', ' ').toUpperCase()}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(site.difficulty)}`}>
                      {site.difficulty.toUpperCase()}
                    </span>
                    {site.automated && (
                      <span className="px-2 py-1 bg-purple-900/30 text-purple-400 rounded-full text-xs font-medium">
                        AUTO
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span>{site.category}</span>
                  <span>Updated: {site.lastUpdated}</span>
                  <div className="flex gap-2">
                    <button className="p-1 text-gray-400 hover:text-white transition-colors">
                      <ExternalLink size={16} />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-blue-400 transition-colors">
                      <RefreshCw size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Help Section */}
      <div className="mt-8 bg-blue-900/20 border border-blue-500/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-3">How Opt-Out Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-blue-400 font-medium mb-1">1. Automated Requests</div>
            <div className="text-gray-300">We automatically submit opt-out requests to supported sites</div>
          </div>
          <div>
            <div className="text-blue-400 font-medium mb-1">2. Manual Assistance</div>
            <div className="text-gray-300">For complex sites, we provide step-by-step guidance</div>
          </div>
          <div>
            <div className="text-blue-400 font-medium mb-1">3. Ongoing Monitoring</div>
            <div className="text-gray-300">We monitor to ensure your data stays removed</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OptOut;