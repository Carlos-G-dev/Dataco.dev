import React from 'react';
import { Brush, Sparkles, Shield } from 'lucide-react';

const MopUp = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 p-8">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Brush size={40} className="text-purple-400" />
          <h1 className="text-3xl font-bold text-white">MopUp</h1>
          <span className="px-3 py-1 bg-purple-600 text-white text-sm font-medium rounded-full">Pro</span>
        </div>
        <p className="text-gray-400 text-lg">Advanced data cleanup and privacy protection</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles size={24} className="text-purple-400" />
            <h3 className="text-xl font-semibold text-white">Data Cleanup</h3>
          </div>
          <p className="text-gray-400 mb-4">
            Automatically remove your personal information from data broker sites and search engines.
          </p>
          <button className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors">
            Start Cleanup
          </button>
        </div>

        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <Shield size={24} className="text-purple-400" />
            <h3 className="text-xl font-semibold text-white">Privacy Shield</h3>
          </div>
          <p className="text-gray-400 mb-4">
            Continuous monitoring and protection against new data exposures and privacy breaches.
          </p>
          <button className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors">
            Enable Shield
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-purple-500/30 rounded-xl p-6 w-full max-w-4xl">
        <h3 className="text-xl font-semibold text-white mb-4">Upgrade to Pro Required</h3>
        <p className="text-gray-300 mb-4">
          MopUp is a premium feature that requires a Pro subscription. Get advanced privacy protection and automated data cleanup.
        </p>
        <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-medium transition-all">
          Upgrade to Pro
        </button>
      </div>
    </div>
  );
};

export default MopUp;