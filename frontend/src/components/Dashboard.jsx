import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiCamera, FiLogOut, FiTrendingUp, FiDroplet, FiZap } from 'react-icons/fi';
import { ProgressRing, MacroRing } from './ProgressRing';
import Suggestions from './Suggestions';
import ScanResults from './ScanResults';

// Mock daily data
const mockData = {
  user: { name: 'Bharath', avatar: '👤' },
  calories: { consumed: 1340, goal: 2200 },
  protein: { consumed: 85, goal: 150 },
  carbs: { consumed: 120, goal: 250 },
  fat: { consumed: 42, goal: 70 },
  water: { consumed: 5, goal: 8 },
  meals: [
    { id: 1, name: 'Oatmeal with Berries', time: '8:30 AM', calories: 320, emoji: '🥣' },
    { id: 2, name: 'Grilled Chicken Salad', time: '12:45 PM', calories: 480, emoji: '🥗' },
    { id: 3, name: 'Protein Shake', time: '3:00 PM', calories: 180, emoji: '🥤' },
    { id: 4, name: 'Brown Rice & Veggies', time: '6:30 PM', calories: 360, emoji: '🍚' },
  ],
};

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    if (location.state?.showResults) {
      setShowResults(true);
      // Clear the state so it doesn't show again on re-render
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const caloriePercent = Math.round((mockData.calories.consumed / mockData.calories.goal) * 100);
  const proteinPercent = Math.round((mockData.protein.consumed / mockData.protein.goal) * 100);
  const carbsPercent = Math.round((mockData.carbs.consumed / mockData.carbs.goal) * 100);
  const fatPercent = Math.round((mockData.fat.consumed / mockData.fat.goal) * 100);

  return (
    <div className="min-h-screen bg-off-white pb-28">
      {/* Header */}
      <header className="px-5 pt-6 pb-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400 font-medium">Good morning</p>
          <h1 className="text-xl font-bold text-charcoal tracking-tight">{mockData.user.name} 👋</h1>
        </div>
        <button
          onClick={handleLogout}
          className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-gray-400 hover:text-charcoal hover:shadow-md transition-all"
        >
          <FiLogOut className="w-4 h-4" />
        </button>
      </header>

      {/* Main Calorie Ring */}
      <section className="px-5 mb-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100/50">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-charcoal">Today's Progress</h2>
            <span className="text-xs text-gray-400 font-medium">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </span>
          </div>

          <div className="flex items-center justify-center gap-8">
            {/* Central Calorie Ring */}
            <div className="relative">
              <ProgressRing
                radius={72}
                stroke={8}
                progress={caloriePercent}
                color="#10b981"
                value={mockData.calories.consumed}
                unit="kcal"
              />
            </div>
          </div>

          <div className="text-center mt-3">
            <p className="text-xs text-gray-400">
              <span className="text-emerald-accent font-semibold">{mockData.calories.goal - mockData.calories.consumed}</span> kcal remaining
            </p>
          </div>

          {/* Macro Rings Row */}
          <div className="flex justify-around mt-6 pt-5 border-t border-gray-50">
            <MacroRing
              progress={proteinPercent}
              color="#3b82f6"
              label="Protein"
              value={mockData.protein.consumed}
              goal={mockData.protein.goal}
            />
            <MacroRing
              progress={carbsPercent}
              color="#f59e0b"
              label="Carbs"
              value={mockData.carbs.consumed}
              goal={mockData.carbs.goal}
            />
            <MacroRing
              progress={fatPercent}
              color="#f43f5e"
              label="Fat"
              value={mockData.fat.consumed}
              goal={mockData.fat.goal}
            />
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="px-5 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-100/50 text-center">
            <FiZap className="w-4 h-4 text-amber-400 mx-auto mb-1" />
            <p className="text-lg font-bold text-charcoal">{mockData.meals.length}</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">Meals</p>
          </div>
          <div className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-100/50 text-center">
            <FiDroplet className="w-4 h-4 text-blue-400 mx-auto mb-1" />
            <p className="text-lg font-bold text-charcoal">{mockData.water.consumed}/{mockData.water.goal}</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">Water (cups)</p>
          </div>
          <div className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-100/50 text-center">
            <FiTrendingUp className="w-4 h-4 text-emerald-accent mx-auto mb-1" />
            <p className="text-lg font-bold text-charcoal">7</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">Day Streak</p>
          </div>
        </div>
      </section>

      {/* Meal Log */}
      <section className="px-5 mb-6">
        <h2 className="text-sm font-semibold text-charcoal mb-3">Today's Meals</h2>
        <div className="space-y-2.5">
          {mockData.meals.map((meal) => (
            <div
              key={meal.id}
              className="bg-white rounded-xl px-4 py-3 shadow-sm border border-gray-100/50 flex items-center gap-3 hover:shadow-md transition-all"
            >
              <span className="text-2xl">{meal.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-charcoal truncate">{meal.name}</p>
                <p className="text-xs text-gray-400">{meal.time}</p>
              </div>
              <span className="text-sm font-semibold text-charcoal">{meal.calories}</span>
              <span className="text-xs text-gray-400">kcal</span>
            </div>
          ))}
        </div>
      </section>

      {/* Suggestions Carousel */}
      <section className="mb-6">
        <Suggestions />
      </section>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <button
          onClick={() => navigate('/scanner')}
          className="w-16 h-16 rounded-full bg-emerald-accent text-white shadow-xl shadow-emerald-accent/30 flex items-center justify-center hover:bg-emerald-dark active:scale-90 transition-all"
        >
          <FiCamera className="w-6 h-6" />
        </button>
        <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 font-medium whitespace-nowrap">
          Scan Meal
        </span>
      </div>

      {/* Scan Results Bottom Sheet */}
      <ScanResults isOpen={showResults} onClose={() => setShowResults(false)} />
    </div>
  );
}
