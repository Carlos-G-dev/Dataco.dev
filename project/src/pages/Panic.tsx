import React, { useState, useEffect } from 'react';
import { AlertTriangle, Shield, RefreshCw, CheckCircle } from 'lucide-react';

const Panic = () => {
  const [isActivated, setIsActivated] = useState(false);
  const [stoppedScans, setStoppedScans] = useState<string[]>([]);
  const [countdown, setCountdown] = useState(0);

  const scansToStop = [
    'Personal Profile Monitor',
    'Email Monitoring Scan',
    'Phone Number Check',
    'Social Media Tracker',
    'Dark Web Monitor',
    'Auto-Scan Service',
    'Image Search Bot',
    'Data Breach Monitor'
  ];

  useEffect(() => {
    if (isActivated && stoppedScans.length < scansToStop.length) {
      const timer = setTimeout(() => {
        setStoppedScans(prev => [...prev, scansToStop[prev.length]]);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isActivated, stoppedScans.length]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleEmergencyStop = () => {
    setIsActivated(true);
    setStoppedScans([]);
    setCountdown(30); // 30 second cooldown
  };

  const handleReactivate = () => {
    setIsActivated(false);
    setStoppedScans([]);
    setCountdown(0);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <AlertTriangle size={40} className="text-red-400" />
          <h1 className="text-3xl font-bold text-white">Emergency Stop</h1>
        </div>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Immediately stop all active scans and monitoring services
        </p>
      </div>

      {!isActivated ? (
        <div className="space-y-8">
          {/* Warning Card */}
          <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-8 text-center">
            <AlertTriangle size={64} className="text-red-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-4">Emergency Stop</h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              This will immediately halt all active scans, monitoring services, and automated processes. 
              Use this feature if you need to stop all DataCo activities urgently.
            </p>
            <button
              onClick={handleEmergencyStop}
              className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              🛑 ACTIVATE EMERGENCY STOP
            </button>
          </div>

          {/* Current Active Services */}
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <RefreshCw size={24} className="text-green-400" />
              Currently Active Services
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {scansToStop.map((scan, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-300">{scan}</span>
                  <span className="ml-auto text-green-400 text-sm">Running</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Status Card */}
          <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-8 text-center">
            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield size={32} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-red-400 mb-4">EMERGENCY STOP ACTIVATED</h2>
            <p className="text-gray-300 mb-6">
              All scans and monitoring services have been stopped. Your privacy is protected.
            </p>
            {countdown > 0 && (
              <p className="text-yellow-400 mb-4">
                Reactivation available in {countdown} seconds
              </p>
            )}
            <button
              onClick={handleReactivate}
              disabled={countdown > 0}
              className={`
                px-6 py-3 rounded-lg font-medium transition-all
                ${countdown > 0 
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                  : 'bg-green-600 hover:bg-green-700 text-white'
                }
              `}
            >
              {countdown > 0 ? `Reactivate in ${countdown}s` : 'Reactivate Services'}
            </button>
          </div>

          {/* Stopped Services */}
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <CheckCircle size={24} className="text-red-400" />
              Stopped Services
            </h3>
            <div className="space-y-2">
              {scansToStop.map((scan, index) => (
                <div 
                  key={index} 
                  className={`
                    flex items-center gap-3 p-3 rounded-lg transition-all duration-500
                    ${stoppedScans.includes(scan) 
                      ? 'bg-red-900/20 border border-red-500/30' 
                      : 'bg-gray-700/30 border border-gray-600/30'
                    }
                  `}
                >
                  <div className={`
                    w-2 h-2 rounded-full transition-all duration-500
                    ${stoppedScans.includes(scan) ? 'bg-red-400' : 'bg-gray-500'}
                  `}></div>
                  <span className={`
                    transition-all duration-500
                    ${stoppedScans.includes(scan) ? 'text-red-300' : 'text-gray-400'}
                  `}>
                    {scan}
                  </span>
                  <span className={`
                    ml-auto text-sm transition-all duration-500
                    ${stoppedScans.includes(scan) ? 'text-red-400' : 'text-gray-500'}
                  `}>
                    {stoppedScans.includes(scan) ? 'Stopped' : 'Stopping...'}
                  </span>
                  {stoppedScans.includes(scan) && (
                    <CheckCircle size={16} className="text-red-400" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-3">What happens now?</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                All active scans and monitoring have been immediately stopped
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                No new data collection or processing will occur
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                Your existing data remains secure and unchanged
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                You can reactivate services when ready using the button above
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Panic;