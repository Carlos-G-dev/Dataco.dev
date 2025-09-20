import React, { useState } from 'react';
import { HelpCircle, Search, Book, MessageCircle, Mail, ExternalLink } from 'lucide-react';

const Help = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('getting-started');

  const categories = [
    { id: 'getting-started', label: 'Getting Started', icon: Book },
    { id: 'search-tips', label: 'Search Tips', icon: Search },
    { id: 'features', label: 'Features', icon: HelpCircle },
    { id: 'troubleshooting', label: 'Troubleshooting', icon: MessageCircle }
  ];

  const articles = {
    'getting-started': [
      {
        title: 'How to perform your first search',
        description: 'Learn the basics of searching for people and information',
        readTime: '3 min read'
      },
      {
        title: 'Understanding search results',
        description: 'How to interpret and analyze your search results',
        readTime: '5 min read'
      },
      {
        title: 'Setting up your profile',
        description: 'Complete your profile for better search accuracy',
        readTime: '2 min read'
      }
    ],
    'search-tips': [
      {
        title: 'Advanced search techniques',
        description: 'Master advanced search operators and filters',
        readTime: '7 min read'
      },
      {
        title: 'Using reverse image search',
        description: 'Find information using photos and images',
        readTime: '4 min read'
      },
      {
        title: 'Boolean search operators',
        description: 'Use AND, OR, NOT operators for precise results',
        readTime: '6 min read'
      }
    ],
    'features': [
      {
        title: 'Auto-Scans and monitoring',
        description: 'Set up automated searches and alerts',
        readTime: '8 min read'
      },
      {
        title: 'Dark web monitoring explained',
        description: 'Understanding our dark web monitoring service',
        readTime: '10 min read'
      },
      {
        title: 'MopUp data cleanup',
        description: 'How to remove your data from the internet',
        readTime: '12 min read'
      }
    ],
    'troubleshooting': [
      {
        title: 'Search not returning results',
        description: 'Common reasons why searches might fail',
        readTime: '4 min read'
      },
      {
        title: 'Account and billing issues',
        description: 'Resolve common account problems',
        readTime: '3 min read'
      },
      {
        title: 'Technical problems',
        description: 'Fix common technical issues',
        readTime: '5 min read'
      }
    ]
  };

  const filteredArticles = articles[activeCategory as keyof typeof articles]?.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.description.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <HelpCircle size={32} className="text-blue-400" />
          <h1 className="text-3xl font-bold text-white">Help & Learning</h1>
        </div>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Find answers to your questions and learn how to get the most out of DataCo
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-12">
        <div className="relative">
          <input
            type="text"
            placeholder="Search help articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full p-4 pl-12 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
          />
          <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Categories Sidebar */}
        <div className="lg:w-64 flex-shrink-0">
          <nav className="space-y-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors
                    ${activeCategory === category.id 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-300 hover:bg-gray-700/50'
                    }
                  `}
                >
                  <Icon size={20} />
                  {category.label}
                </button>
              );
            })}
          </nav>

          {/* Contact Support */}
          <div className="mt-8 p-4 bg-gray-800/50 border border-gray-700 rounded-xl">
            <h3 className="text-white font-semibold mb-3">Need more help?</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-2 px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-700/50 rounded-lg transition-colors">
                <Mail size={16} />
                Email Support
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-700/50 rounded-lg transition-colors">
                <MessageCircle size={16} />
                Live Chat
              </button>
            </div>
          </div>
        </div>

        {/* Articles */}
        <div className="flex-1">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">
              {categories.find(c => c.id === activeCategory)?.label}
            </h2>
            <p className="text-gray-400">
              {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found
            </p>
          </div>

          <div className="space-y-4">
            {filteredArticles.map((article, index) => (
              <div
                key={index}
                className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors cursor-pointer group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-400 mb-3">{article.description}</p>
                    <span className="text-sm text-gray-500">{article.readTime}</span>
                  </div>
                  <ExternalLink size={20} className="text-gray-400 group-hover:text-blue-400 transition-colors ml-4" />
                </div>
              </div>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <Search size={48} className="text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">No articles found</h3>
              <p className="text-gray-500">Try adjusting your search terms or browse different categories.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Help;