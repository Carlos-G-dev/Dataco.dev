import React, { useState } from 'react';
import { Folder, Search, Trash2, Download, Filter } from 'lucide-react';

const History = () => {
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const historyData = [
    {
      id: 1,
      type: 'search',
      query: 'John Smith',
      date: '2024-01-15',
      time: '14:30',
      results: 23,
      status: 'completed'
    },
    {
      id: 2,
      type: 'image',
      query: 'profile_photo.jpg',
      date: '2024-01-14',
      time: '16:45',
      results: 12,
      status: 'completed'
    },
    {
      id: 3,
      type: 'search',
      query: 'jane.doe@email.com',
      date: '2024-01-13',
      time: '09:20',
      results: 8,
      status: 'completed'
    },
    {
      id: 4,
      type: 'search',
      query: '+1-555-0123',
      date: '2024-01-12',
      time: '11:15',
      results: 15,
      status: 'completed'
    }
  ];

  const toggleSelection = (id: number) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const selectAll = () => {
    setSelectedItems(historyData.map(item => item.id));
  };

  const clearSelection = () => {
    setSelectedItems([]);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Folder size={32} className="text-blue-400" />
          <h1 className="text-3xl font-bold text-white">Search History</h1>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors">
            <Filter size={16} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedItems.length > 0 && (
        <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-blue-300">
              {selectedItems.length} item{selectedItems.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm transition-colors">
                <Trash2 size={14} />
                Delete
              </button>
              <button 
                onClick={clearSelection}
                className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white rounded text-sm transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      )}

      {/* History Table */}
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <input
                type="checkbox"
                checked={selectedItems.length === historyData.length}
                onChange={selectedItems.length === historyData.length ? clearSelection : selectAll}
                className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
              />
              <span className="text-gray-300 font-medium">All Searches</span>
            </div>
            <span className="text-gray-500 text-sm">{historyData.length} total</span>
          </div>
        </div>

        <div className="divide-y divide-gray-700">
          {historyData.map((item) => (
            <div key={item.id} className="p-4 hover:bg-gray-700/30 transition-colors">
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  checked={selectedItems.includes(item.id)}
                  onChange={() => toggleSelection(item.id)}
                  className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                />
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Search size={16} className="text-gray-400" />
                    <span className="text-white font-medium">{item.query}</span>
                    <span className={`
                      px-2 py-1 rounded-full text-xs font-medium
                      ${item.type === 'search' ? 'bg-blue-900/30 text-blue-400' : 'bg-purple-900/30 text-purple-400'}
                    `}>
                      {item.type === 'search' ? 'Text Search' : 'Image Search'}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm text-gray-400">
                    <span>{item.date} at {item.time}</span>
                    <span>{item.results} results found</span>
                    <span className="text-green-400">Completed</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors">
                    <Search size={16} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-700 rounded transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {historyData.length === 0 && (
        <div className="text-center py-12">
          <Folder size={48} className="text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-400 mb-2">No Search History</h3>
          <p className="text-gray-500">Your search history will appear here once you start performing searches.</p>
        </div>
      )}
    </div>
  );
};

export default History;