import React from 'react';
import { Shield, AlertTriangle, Eye, Lock } from 'lucide-react';

const DarkWeb = () => {
  const threats = [
    {
      id: 1,
      type: 'credential',
      severity: 'high',
      title: 'Email & Password Found',
      description: 'Your email and password were found in a data breach from 2023',
      date: '2024-01-15',
      source: 'Underground Forum'
    },
    {
      id: 2,
      type: 'personal',
      severity: 'medium',
      title: 'Personal Information Exposed',
      description: 'Name, phone number, and address found on dark web marketplace',
      date: '2024-01-12',
      source: 'Data Broker Site'
    },
    {
      id: 3,
      type: 'financial',
      severity: 'high',
      title: 'Credit Card Information',
      description: 'Partial credit card details detected in criminal marketplace',
      date: '2024-01-10',
      source: 'Criminal Marketplace'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-400 bg-red-900/30';
      case 'medium': return 'text-yellow-400 bg-yellow-900/30';
      case 'low': return 'text-green-400 bg-green-900/30';
      default: return 'text-gray-400 bg-gray-900/30';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'credential': return <Lock size={20} />;
      case 'personal': return <Eye size={20} />;
      case 'financial': return <AlertTriangle size={20} />;
      default: return <Shield size={20} />;
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Shield size={32} className="text-purple-400" />
          <h1 className="text-3xl font-bold text-white">Dark Web Monitoring</h1>
          <span className="px-3 py-1 bg-purple-600 text-white text-sm font-medium rounded-full">Pro</span>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle size={24} className="text-red-400" />
            <h3 className="text-lg font-semibold text-white">High Risk</h3>
          </div>
          <p className="text-3xl font-bold text-red-400 mb-1">2</p>
          <p className="text-red-300 text-sm">Critical threats detected</p>
        </div>

        <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <Eye size={24} className="text-yellow-400" />
            <h3 className="text-lg font-semibold text-white">Medium Risk</h3>
          </div>
          <p className="text-3xl font-bold text-yellow-400 mb-1">1</p>
          <p className="text-yellow-300 text-sm">Moderate threats found</p>
        </div>

        <div className="bg-green-900/20 border border-green-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <Shield size={24} className="text-green-400" />
            <h3 className="text-lg font-semibold text-white">Protected</h3>
          </div>
          <p className="text-3xl font-bold text-green-400 mb-1">24/7</p>
          <p className="text-green-300 text-sm">Continuous monitoring</p>
        </div>
      </div>

      {/* Threats List */}
      <div className="space-y-4 mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Recent Threats</h2>
        
        {threats.map((threat) => (
          <div key={threat.id} className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${getSeverityColor(threat.severity)}`}>
                {getTypeIcon(threat.type)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-white">{threat.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(threat.severity)}`}>
                    {threat.severity.toUpperCase()} RISK
                  </span>
                </div>
                
                <p className="text-gray-400 mb-3">{threat.description}</p>
                
                <div className="flex items-center gap-6 text-sm text-gray-500">
                  <span>Detected: {threat.date}</span>
                  <span>Source: {threat.source}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                  View Details
                </button>
                <button className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors">
                  Mark Safe
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple-900/20 to-red-900/20 border border-purple-500/30 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Upgrade to Pro Required</h3>
        <p className="text-gray-300 mb-4">
          Dark Web Monitoring is a premium feature that requires a Pro subscription. Get 24/7 monitoring of criminal marketplaces and data breach sites.
        </p>
        <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-red-600 hover:from-purple-700 hover:to-red-700 text-white rounded-lg font-medium transition-all">
          Upgrade to Pro
        </button>
      </div>
    </div>
  );
};

export default DarkWeb;