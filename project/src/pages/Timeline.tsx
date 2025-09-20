import React from 'react';
import { Clock, Calendar, Filter } from 'lucide-react';

const Timeline = () => {
  const timelineData = [
    {
      id: 1,
      date: '2024-01-15',
      time: '14:30',
      type: 'search',
      title: 'New Search Performed',
      description: 'Searched for "John Smith" with email filter',
      status: 'completed'
    },
    {
      id: 2,
      date: '2024-01-15',
      time: '12:15',
      type: 'scan',
      title: 'Auto-Scan Completed',
      description: 'Weekly scan found 3 new data points',
      status: 'completed'
    },
    {
      id: 3,
      date: '2024-01-14',
      time: '09:45',
      title: 'Image Search',
      description: 'Reverse image search completed - 12 matches found',
      status: 'completed'
    },
    {
      id: 4,
      date: '2024-01-13',
      time: '16:20',
      type: 'alert',
      title: 'Privacy Alert',
      description: 'New data exposure detected on social media',
      status: 'alert'
    }
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Clock size={32} className="text-blue-400" />
          <h1 className="text-3xl font-bold text-white">Timeline</h1>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors">
            <Filter size={16} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors">
            <Calendar size={16} />
            Date Range
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {timelineData.map((item, index) => (
          <div key={item.id} className="relative">
            {/* Timeline line */}
            {index !== timelineData.length - 1 && (
              <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-700"></div>
            )}
            
            <div className="flex gap-4">
              {/* Timeline dot */}
              <div className={`
                w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0
                ${item.status === 'alert' ? 'bg-red-600' : 'bg-blue-600'}
              `}>
                <Clock size={20} className="text-white" />
              </div>
              
              {/* Content */}
              <div className="flex-1 bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                  <div className="text-right text-sm text-gray-500">
                    <div>{item.date}</div>
                    <div>{item.time}</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className={`
                    px-3 py-1 rounded-full text-xs font-medium
                    ${item.status === 'completed' ? 'bg-green-900/30 text-green-400' : ''}
                    ${item.status === 'alert' ? 'bg-red-900/30 text-red-400' : ''}
                  `}>
                    {item.status === 'completed' ? 'Completed' : 'Alert'}
                  </span>
                  
                  <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {timelineData.length === 0 && (
        <div className="text-center py-12">
          <Clock size={48} className="text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-400 mb-2">No Timeline Data</h3>
          <p className="text-gray-500">Your activity timeline will appear here once you start using the platform.</p>
        </div>
      )}
    </div>
  );
};

export default Timeline;