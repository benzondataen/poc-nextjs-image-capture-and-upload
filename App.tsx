
import React, { useState, useRef } from 'react';
import CameraView from './components/CameraView';
import ImagePreview from './components/ImagePreview';
import { CameraIcon, UploadIcon } from './components/Icons';

type AppState = 'idle' | 'capturing' | 'preview';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('idle');
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result;
        if (typeof result === 'string') {
          setImageSrc(result);
          setAppState('preview');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleCameraClick = () => {
    setError(null);
    setAppState('capturing');
  };

  const handleCapture = (imageDataUrl: string) => {
    setImageSrc(imageDataUrl);
    setAppState('preview');
  };

  const handleCameraError = (err: Error) => {
      setError(`Camera Error: ${err.message}. Please ensure you have granted camera permissions.`);
      setAppState('idle');
  }

  const handleReset = () => {
    setImageSrc(null);
    setAppState('idle');
    setError(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const renderContent = () => {
    switch (appState) {
      case 'capturing':
        return <CameraView onCapture={handleCapture} onCancel={() => setAppState('idle')} onError={handleCameraError} />;
      case 'preview':
        return imageSrc && <ImagePreview imageSrc={imageSrc} onReset={handleReset} />;
      case 'idle':
      default:
        return (
            <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">Image Capture</h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">Choose an option to add your image.</p>
                {error && <p className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mb-6" role="alert">{error}</p>}
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button
                        onClick={handleCameraClick}
                        className="flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-transform transform hover:scale-105"
                    >
                        <CameraIcon />
                        Take Photo
                    </button>
                    <button
                        onClick={handleUploadClick}
                        className="flex items-center justify-center gap-3 px-8 py-4 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75 transition-transform transform hover:scale-105"
                    >
                        <UploadIcon />
                        Upload Image
                    </button>
                </div>
            </div>
        );
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 transition-all duration-300">
          {renderContent()}
      </div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      <footer className="text-center mt-8 text-gray-500 dark:text-gray-400">
        <p>Created with React & Tailwind CSS</p>
      </footer>
    </main>
  );
};

export default App;
