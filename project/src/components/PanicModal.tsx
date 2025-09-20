import React, { useState, useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface PanicModalProps {
  isOpen: boolean;
  onClose: () => void;
  autoActivate?: boolean;
}

const PanicModal: React.FC<PanicModalProps> = ({ isOpen, onClose, autoActivate = false }) => {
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

  // Auto-activate when modal opens if autoActivate is true
  useEffect(() => {
    if (isOpen && autoActivate && !isActivated) {
      setIsActivated(true);
      setStoppedScans([]);
      setCountdown(30);
    }
  }, [isOpen, autoActivate, isActivated]);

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

  const handleClose = () => {
    // Reset state when closing
    setIsActivated(false);
    setStoppedScans([]);
    setCountdown(0);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="p-8">
          <div className="space-y-6">
            {/* Status Card with Bonk Animation */}
            <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-6 text-center">
              {/* Bonk Animation */}
              <div className="w-32 h-32 mx-auto mb-6 flex items-center justify-center">
                <div className="bonking relative">
                  <div className="bonk-text">*BONK*</div>
                  <div className="cheems-scene scale-150">
                    <svg className="bonker-cheems" width="32" height="36" viewBox="0 0 32 36" fill="#ef4444">
                      <path d="M8 20 C8 16, 12 14, 16 16 C20 14, 24 16, 24 20 L24 28 C24 32, 20 34, 16 34 C12 34, 8 32, 8 28 Z"/>
                      <ellipse cx="16" cy="12" rx="7" ry="6"/>
                      <ellipse cx="20" cy="14" rx="3" ry="2"/>
                      <ellipse cx="11" cy="7" rx="2.5" ry="4" transform="rotate(-20 11 7)"/>
                      <ellipse cx="21" cy="7" rx="2.5" ry="4" transform="rotate(20 21 7)"/>
                      <ellipse cx="12" cy="26" rx="2" ry="4"/>
                      <ellipse cx="20" cy="26" rx="2" ry="4"/>
                      <rect className="bat-handle" x="26" y="8" width="2" height="12" rx="1" transformOrigin="26 20"/>
                      <ellipse className="bat-head" cx="28" cy="6" rx="3" ry="2" transformOrigin="26 20"/>
                    </svg>
                    <svg className="victim-cheems" width="28" height="32" viewBox="0 0 28 32" fill="#ef4444">
                      <path d="M6 18 C6 14, 10 12, 14 14 C18 12, 22 14, 22 18 L22 26 C22 30, 18 32, 14 32 C10 32, 6 30, 6 26 Z"/>
                      <ellipse cx="14" cy="10" rx="6" ry="5"/>
                      <ellipse cx="18" cy="12" rx="2.5" ry="1.5"/>
                      <ellipse cx="9" cy="6" rx="2" ry="3" transform="rotate(-15 9 6)"/>
                      <ellipse cx="19" cy="6" rx="2" ry="3" transform="rotate(15 19 6)"/>
                      <ellipse cx="10" cy="22" rx="1.5" ry="3"/>
                      <ellipse cx="18" cy="22" rx="1.5" ry="3"/>
                    </svg>
                  </div>
                </div>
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
              {countdown === 0 && (
                <button
                  onClick={handleReactivate}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-all"
                >
                  Reactivate Services
                </button>
              )}
            </div>

            {/* Stopped Services */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <AlertTriangle size={24} className="text-red-400" />
                Stopped Services
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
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
                      transition-all duration-500 flex-1
                      ${stoppedScans.includes(scan) ? 'text-red-300' : 'text-gray-400'}
                    `}>
                      {scan}
                    </span>
                    <span className={`
                      text-sm transition-all duration-500
                      ${stoppedScans.includes(scan) ? 'text-red-400' : 'text-gray-500'}
                    `}>
                      {stoppedScans.includes(scan) ? 'Stopped' : 'Stopping...'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PanicModal;