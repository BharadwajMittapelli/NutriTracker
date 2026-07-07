import React, { useState } from 'react';
import { FiX, FiUpload } from 'react-icons/fi';

const NUTRITION_PER_100G = {
  calories: 165,
  protein: 31,
  carbs: 0,
  fat: 3.6,
  fiber: 0,
  iron: 1.1,
  vitaminB6: 0.6,
  potassium: 256,
};

const ScanResults = ({ isOpen, onClose }) => {
  const [portion, setPortion] = useState(150);

  if (!isOpen) return null;

  const scale = portion / 100;
  const nutrition = {
    calories: (NUTRITION_PER_100G.calories * scale).toFixed(0),
    protein: (NUTRITION_PER_100G.protein * scale).toFixed(1),
    carbs: (NUTRITION_PER_100G.carbs * scale).toFixed(1),
    fat: (NUTRITION_PER_100G.fat * scale).toFixed(1),
    fiber: (NUTRITION_PER_100G.fiber * scale).toFixed(1),
    iron: (NUTRITION_PER_100G.iron * scale).toFixed(1),
    vitaminB6: (NUTRITION_PER_100G.vitaminB6 * scale).toFixed(1),
    potassium: (NUTRITION_PER_100G.potassium * scale).toFixed(0),
  };

  const macros = [
    {
      label: 'Protein',
      value: nutrition.protein,
      unit: 'g',
      color: 'border-blue-500',
      bg: 'bg-blue-50',
      text: 'text-blue-700',
    },
    {
      label: 'Carbs',
      value: nutrition.carbs,
      unit: 'g',
      color: 'border-amber-500',
      bg: 'bg-amber-50',
      text: 'text-amber-700',
    },
    {
      label: 'Fat',
      value: nutrition.fat,
      unit: 'g',
      color: 'border-rose-500',
      bg: 'bg-rose-50',
      text: 'text-rose-700',
    },
  ];

  const micros = [
    { label: 'Fiber', value: nutrition.fiber, unit: 'g' },
    { label: 'Iron', value: nutrition.iron, unit: 'mg' },
    { label: 'Vitamin B6', value: nutrition.vitaminB6, unit: 'mg' },
    { label: 'Potassium', value: nutrition.potassium, unit: 'mg' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]"
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="relative w-full max-w-lg bg-white rounded-t-3xl max-h-[85vh] overflow-y-auto animate-[slideUp_0.4s_ease-out] shadow-2xl">
        {/* Drag Handle */}
        <div className="sticky top-0 z-10 bg-white rounded-t-3xl pt-3 pb-2 flex justify-center">
          <div className="w-10 h-1 rounded-full bg-gray-300" />
        </div>

        <div className="px-6 pb-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">
              Scan Results
            </h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors duration-200"
              aria-label="Close results"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Food Thumbnail / Bounding Box */}
          <div className="relative mb-6 rounded-2xl border-2 border-emerald-400 bg-emerald-50/30 p-4 flex items-center gap-4">
            {/* Mock bounding box indicator */}
            <div className="absolute -top-2 left-4 px-2 py-0.5 bg-emerald-500 rounded text-[10px] font-bold text-white tracking-wider uppercase">
              Detected
            </div>
            <div className="w-16 h-16 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">🍗</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-base">
                Grilled Chicken Breast
              </h3>
              <p className="text-sm text-gray-500 mt-0.5">
                Confidence: 94%
              </p>
            </div>
          </div>

          {/* Portion Slider */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700">
                Estimated Portion
              </label>
              <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                {portion}g
              </span>
            </div>
            <input
              type="range"
              min={50}
              max={500}
              step={5}
              value={portion}
              onChange={(e) => setPortion(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-emerald-500
                [&::-webkit-slider-thumb]:appearance-none
                [&::-webkit-slider-thumb]:w-5
                [&::-webkit-slider-thumb]:h-5
                [&::-webkit-slider-thumb]:rounded-full
                [&::-webkit-slider-thumb]:bg-emerald-500
                [&::-webkit-slider-thumb]:shadow-md
                [&::-webkit-slider-thumb]:shadow-emerald-500/30
                [&::-webkit-slider-thumb]:cursor-pointer
                [&::-webkit-slider-thumb]:transition-transform
                [&::-webkit-slider-thumb]:duration-150
                [&::-webkit-slider-thumb]:hover:scale-110"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>50g</span>
              <span>500g</span>
            </div>
          </div>

          {/* Calories Banner */}
          <div className="mb-5 p-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-center shadow-lg shadow-emerald-500/20">
            <p className="text-xs uppercase tracking-widest font-medium opacity-80 mb-1">
              Total Calories
            </p>
            <p className="text-4xl font-extrabold tracking-tight">
              {nutrition.calories}
            </p>
            <p className="text-xs opacity-70 mt-0.5">kcal</p>
          </div>

          {/* Macros Grid */}
          <h4 className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-3">
            Macronutrients
          </h4>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {macros.map((macro) => (
              <div
                key={macro.label}
                className={`rounded-xl border-l-4 ${macro.color} ${macro.bg} p-3`}
              >
                <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">
                  {macro.label}
                </p>
                <p className={`text-xl font-bold ${macro.text} mt-1`}>
                  {macro.value}
                  <span className="text-xs font-medium ml-0.5">
                    {macro.unit}
                  </span>
                </p>
              </div>
            ))}
          </div>

          {/* Micronutrients List */}
          <h4 className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-3">
            Micronutrients
          </h4>
          <div className="space-y-2 mb-8">
            {micros.map((micro) => (
              <div
                key={micro.label}
                className="flex items-center justify-between py-2.5 px-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-150"
              >
                <span className="text-sm font-medium text-gray-700">
                  {micro.label}
                </span>
                <span className="text-sm font-semibold text-gray-900">
                  {micro.value}
                  <span className="text-gray-400 font-normal ml-1">
                    {micro.unit}
                  </span>
                </span>
              </div>
            ))}
          </div>

          {/* Log Meal Button */}
          <button
            onClick={onClose}
            className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-semibold text-base tracking-wide transition-all duration-200 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 active:scale-[0.98]"
          >
            Log Meal
          </button>
        </div>
      </div>

      {/* Keyframe styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default ScanResults;
