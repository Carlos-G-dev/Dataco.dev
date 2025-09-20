import React, { useState } from 'react';
import { Upload, Camera, Link } from 'lucide-react';

const ReverseImage = () => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Handle file upload
      console.log('File dropped:', e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 p-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-4">Reverse Image Search</h1>
        <p className="text-gray-400 text-lg">Upload an image to find where it appears online</p>
      </div>

      <div 
        className={`
          w-full max-w-2xl h-64 border-2 border-dashed rounded-xl
          flex flex-col items-center justify-center gap-4 p-8 cursor-pointer
          transition-all duration-300 ease-in-out
          ${dragActive 
            ? 'border-blue-400 bg-blue-400/10' 
            : 'border-gray-600 hover:border-gray-500 bg-gray-800/50'
          }
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload size={48} className="text-gray-400" />
        <div className="text-center">
          <p className="text-white font-medium mb-2">Drop your image here</p>
          <p className="text-gray-400 text-sm">or click to browse files</p>
        </div>
        <input type="file" className="hidden" accept="image/*" />
      </div>

      <div className="flex items-center gap-4 w-full max-w-2xl">
        <div className="flex-1 h-px bg-gray-600"></div>
        <span className="text-gray-400 text-sm">OR</span>
        <div className="flex-1 h-px bg-gray-600"></div>
      </div>

      <div className="flex gap-4 w-full max-w-2xl">
        <div className="flex-1">
          <input 
            type="url" 
            placeholder="Paste image URL here"
            className="w-full p-4 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
          />
        </div>
        <button className="px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
          <Link size={20} />
        </button>
      </div>

      <div className="flex gap-4">
        <button className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors">
          <Camera size={20} />
          Take Photo
        </button>
        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
          Search Image
        </button>
      </div>
    </div>
  );
};

export default ReverseImage;