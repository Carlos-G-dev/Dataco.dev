import React, { useState } from 'react';
import { Search } from 'lucide-react';

const NewSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-8 w-full px-4 mobile:justify-start mobile:pt-8">
      {/* Main Search Bar */}
      <div className="relative w-full max-w-3xl search-wrap">
        <input 
          type="text" 
          className="w-full h-14 md:h-16 mobile:h-16 px-6 pr-16 md:pr-20 mobile:pr-20 bg-gray-800/70 backdrop-blur-sm border-2 border-gray-600 hover:border-blue-400 focus:border-blue-400 rounded-full text-white placeholder-gray-400 text-base md:text-lg mobile:text-lg outline-none transition-all mobile:shadow-lg" 
          placeholder="Name, Address, Phone Number, or Email"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button 
          className="absolute right-3 top-1/2 transform -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 mobile:w-12 mobile:h-12 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-full flex items-center justify-center transition-all hover:scale-105 mobile:shadow-lg"
          onClick={handleSearch}
        >
          <Search size={20} className="text-white mobile:w-6 mobile:h-6" />
        </button>
      </div>

      {/* Advanced Search Button */}
      <button 
        className="px-8 py-4 mobile:px-10 mobile:py-5 bg-gray-800/70 backdrop-blur-sm border border-gray-600 hover:border-blue-400 hover:bg-gray-700/70 text-white rounded-full font-medium transition-all text-base md:text-lg mobile:text-lg mobile:shadow-lg mobile:min-h-[48px]" 
        onClick={() => setShowAdvanced(!showAdvanced)}
      >
        Advanced Search
      </button>

      {/* Advanced Search Panel */}
      {showAdvanced && (
        <div className="w-full bg-gray-800/90 backdrop-blur-sm border border-gray-600 rounded-xl p-6 md:p-8 mobile:p-6 mt-6 search-wrap mobile:shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl md:text-2xl mobile:text-2xl font-semibold text-white">Advanced Search</h2>
            <button 
              className="w-10 h-10 mobile:w-12 mobile:h-12 bg-gray-700 hover:bg-red-600 rounded-full flex items-center justify-center text-white transition-colors mobile:text-lg"
              onClick={() => setShowAdvanced(false)}
            >
              ✕
            </button>
          </div>

          <form className="space-y-6">
            {/* Personal Info Section */}
            <div>
              <h3 className="text-lg mobile:text-xl font-medium text-white mb-4 pb-2 border-b border-gray-600">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mobile:text-base font-medium text-gray-300 mb-2">First Name</label>
                  <input type="text" className="w-full p-4 mobile:p-5 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 text-base mobile:text-lg focus:outline-none focus:border-blue-400 mobile:min-h-[48px]" placeholder="Enter first name" />
                </div>
                <div>
                  <label className="block text-sm mobile:text-base font-medium text-gray-300 mb-2">Last Name</label>
                  <input type="text" className="w-full p-4 mobile:p-5 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 text-base mobile:text-lg focus:outline-none focus:border-blue-400 mobile:min-h-[48px]" placeholder="Enter last name" />
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm mobile:text-base font-medium text-gray-300 mb-2">Date of Birth</label>
                <input type="date" className="w-full p-4 mobile:p-5 bg-gray-700/50 border border-gray-600 rounded-lg text-white text-base mobile:text-lg focus:outline-none focus:border-blue-400 mobile:min-h-[48px]" />
              </div>
              <div className="mt-4">
                <label className="block text-sm mobile:text-base font-medium text-gray-300 mb-2">Age Range</label>
                <input type="range" className="w-full h-2 mobile:h-3 bg-gray-600 rounded-lg appearance-none cursor-pointer mt-4 mb-2" min="18" max="100" defaultValue="30" />
                <div className="flex justify-between text-sm text-gray-400">
                  <span>18</span>
                  <span>30</span>
                  <span>100</span>
                </div>
              </div>
            </div>

            {/* Contact Info Section */}
            <div>
              <h3 className="text-lg mobile:text-xl font-medium text-white mb-4 pb-2 border-b border-gray-600">Contact Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mobile:text-base font-medium text-gray-300 mb-2">Address</label>
                  <input type="text" className="w-full p-4 mobile:p-5 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 text-base mobile:text-lg focus:outline-none focus:border-blue-400 mobile:min-h-[48px]" placeholder="Enter address" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mobile:text-base font-medium text-gray-300 mb-2">Email</label>
                    <input type="email" className="w-full p-4 mobile:p-5 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 text-base mobile:text-lg focus:outline-none focus:border-blue-400 mobile:min-h-[48px]" placeholder="Enter email address" />
                  </div>
                  <div>
                    <label className="block text-sm mobile:text-base font-medium text-gray-300 mb-2">Phone Number</label>
                    <input type="tel" className="w-full p-4 mobile:p-5 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 text-base mobile:text-lg focus:outline-none focus:border-blue-400 mobile:min-h-[48px]" placeholder="Enter phone number" />
                  </div>
                </div>
              </div>
            </div>

            {/* Other Section */}
            <div>
              <h3 className="text-lg mobile:text-xl font-medium text-white mb-4 pb-2 border-b border-gray-600">Other</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mobile:text-base font-medium text-gray-300 mb-2">Username</label>
                  <input type="text" className="w-full p-4 mobile:p-5 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 text-base mobile:text-lg focus:outline-none focus:border-blue-400 mobile:min-h-[48px]" placeholder="Enter username" />
                </div>
                <div>
                  <label className="block text-sm mobile:text-base font-medium text-gray-300 mb-2">Relatives</label>
                  <input type="text" className="w-full p-4 mobile:p-5 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 text-base mobile:text-lg focus:outline-none focus:border-blue-400 mobile:min-h-[48px]" placeholder="Enter relative names" />
                </div>
                <div>
                  <label className="block text-sm mobile:text-base font-medium text-gray-300 mb-2">Aliases/Nicknames</label>
                  <input type="text" className="w-full p-4 mobile:p-5 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 text-base mobile:text-lg focus:outline-none focus:border-blue-400 mobile:min-h-[48px]" placeholder="Enter aliases or nicknames" />
                </div>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default NewSearch;