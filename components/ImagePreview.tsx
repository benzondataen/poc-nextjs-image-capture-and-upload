
import React from 'react';

interface ImagePreviewProps {
  imageSrc: string;
  onReset: () => void;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({ imageSrc, onReset }) => {
  return (
    <div className="text-center flex flex-col items-center">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Your Image</h2>
      <div className="w-full max-w-md aspect-square mb-6 rounded-lg overflow-hidden shadow-lg border-4 border-gray-200 dark:border-gray-700">
        <img src={imageSrc} alt="Captured or uploaded" className="w-full h-full object-contain" />
      </div>
      <div className="flex flex-col sm:flex-row justify-center gap-4 w-full">
         <a
          href={imageSrc}
          download="capture.png"
          className="inline-block text-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-transform transform hover:scale-105"
        >
          Save Image
        </a>
        <button
          onClick={onReset}
          className="px-8 py-3 bg-gray-300 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 transition"
        >
          Take Another
        </button>
      </div>
       <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
        "Save Image" will download the file to your device.
      </p>
    </div>
  );
};

export default ImagePreview;
