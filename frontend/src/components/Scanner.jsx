import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiCamera, FiImage, FiX } from 'react-icons/fi';

const Scanner = () => {
  const navigate = useNavigate();

  const handleCapture = () => {
    navigate('/dashboard', { state: { showResults: true } });
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ backgroundColor: '#0a0a0f' }}>
      {/* Top Bar */}
      <div className="relative flex items-center justify-center px-4 py-5">
        <button
          onClick={handleBack}
          className="absolute left-4 p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-200"
          aria-label="Close scanner"
        >
          <FiX className="w-6 h-6" />
        </button>
        <h1 className="text-white font-semibold text-lg tracking-wide">
          AI Scanner
        </h1>
      </div>

      {/* Center: Viewfinder */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <div className="relative w-72 h-72 sm:w-80 sm:h-80">
          {/* Animated Corner Brackets */}
          {/* Top-Left */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-[3px] border-l-[3px] border-emerald-400 rounded-tl-2xl animate-pulse" />
          {/* Top-Right */}
          <div className="absolute top-0 right-0 w-12 h-12 border-t-[3px] border-r-[3px] border-emerald-400 rounded-tr-2xl animate-pulse" />
          {/* Bottom-Left */}
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-[3px] border-l-[3px] border-emerald-400 rounded-bl-2xl animate-pulse" />
          {/* Bottom-Right */}
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-[3px] border-r-[3px] border-emerald-400 rounded-br-2xl animate-pulse" />

          {/* Inner scan line animation */}
          <div className="absolute inset-4 rounded-xl border border-white/5" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent animate-bounce" />
          </div>
        </div>

        <p className="mt-8 text-white/50 text-sm font-medium tracking-wide">
          Point camera at your meal
        </p>
      </div>

      {/* Bottom Controls */}
      <div className="relative flex items-center justify-center pb-12 pt-6">
        {/* Shutter Button */}
        <button
          onClick={handleCapture}
          className="group relative w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-200 active:scale-95"
          aria-label="Capture photo"
        >
          {/* Outer white ring */}
          <div className="absolute inset-0 rounded-full border-[3px] border-white/90 group-hover:border-white transition-colors duration-200" />
          {/* Inner emerald fill */}
          <div className="w-14 h-14 rounded-full bg-emerald-500 group-hover:bg-emerald-400 transition-colors duration-200 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <FiCamera className="w-6 h-6 text-white" />
          </div>
        </button>

        {/* Upload from Gallery */}
        <button
          className="absolute right-8 bottom-14 p-3 rounded-full bg-white/10 text-white/70 hover:bg-white/20 hover:text-white transition-all duration-200 backdrop-blur-sm"
          aria-label="Upload from gallery"
        >
          <FiImage className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Scanner;
