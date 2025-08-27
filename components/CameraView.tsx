
import React, { useRef, useEffect, useCallback } from 'react';
import { CaptureIcon } from './Icons';

interface CameraViewProps {
  onCapture: (imageDataUrl: string) => void;
  onCancel: () => void;
  onError: (error: Error) => void;
}

const CameraView: React.FC<CameraViewProps> = ({ onCapture, onCancel, onError }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = useCallback(async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } else {
        throw new Error('Camera not supported by this browser.');
      }
    } catch (err) {
        if (err instanceof Error) {
            onError(err);
        } else {
            onError(new Error('An unknown camera error occurred.'));
        }
    }
  }, [onError]);

  useEffect(() => {
    startCamera();

    return () => {
      // Cleanup: stop video stream when component unmounts
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [startCamera]);

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      const context = canvas.getContext('2d');
      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/png');
        onCapture(dataUrl);
      }
    }
  };

  return (
    <div className="relative w-full flex flex-col items-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Live Camera Feed</h2>
        <div className="w-full aspect-video bg-black rounded-lg overflow-hidden shadow-lg">
             <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover"></video>
        </div>
      <canvas ref={canvasRef} className="hidden"></canvas>
      <div className="mt-6 flex gap-4">
        <button
          onClick={handleCapture}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white font-semibold rounded-full shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-75 transition-transform transform hover:scale-105"
        >
          <CaptureIcon />
          Capture
        </button>
        <button
          onClick={onCancel}
          className="px-6 py-3 bg-gray-300 text-gray-800 font-semibold rounded-full shadow-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 transition"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default CameraView;
