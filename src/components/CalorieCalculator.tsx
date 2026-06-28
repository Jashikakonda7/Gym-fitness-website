import React, { useState } from 'react';
import { Flame, Calculator, Sparkles, Smile, RefreshCw } from 'lucide-react';

export default function CalorieCalculator() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(25);
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(70);
  const [activity, setActivity] = useState<string>('moderate');
  const [goal, setGoal] = useState<'lose' | 'maintain' | 'gain'>('maintain');

  const [calories, setCalories] = useState<number | null>(null);
  const [macros, setMacros] = useState<{ protein: number; carbs: number; fat: number } | null>(null);

  const calculateCalories = (e: React.FormEvent) => {
    e.preventDefault();

    // Mifflin-St Jeor Equation for BMR
    let bmr = 0;
    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // Activity multiplier
    let multiplier = 1.2;
    switch (activity) {
      case 'sedentary': multiplier = 1.2; break;
      case 'light': multiplier = 1.375; break;
      case 'moderate': multiplier = 1.55; break;
      case 'active': multiplier = 1.725; break;
      case 'extreme': multiplier = 1.9; break;
    }

    let tdee = bmr * multiplier;

    // Adjust for Goal
    let targetCalories = tdee;
    if (goal === 'lose') {
      targetCalories = tdee - 500; // Caloric deficit of 500 kcal
    } else if (goal === 'gain') {
      targetCalories = tdee + 350; // Caloric surplus of 350 kcal for clean lean bulk
    }

    const roundedCalories = Math.round(targetCalories);
    setCalories(roundedCalories);

    // Dynamic Macros Formulation based on goal
    let pRatio = 0.3; // protein percentage of calories
    let fRatio = 0.25; // fat percentage
    let cRatio = 0.45; // carbs percentage

    if (goal === 'lose') {
      pRatio = 0.4; // High protein during fat loss to spare muscle
      fRatio = 0.25;
      cRatio = 0.35;
    } else if (goal === 'gain') {
      pRatio = 0.28;
      fRatio = 0.22;
      cRatio = 0.5; // Higher carbs to fuel intensive compound training
    }

    const proteinGrams = Math.round((roundedCalories * pRatio) / 4);
    const fatGrams = Math.round((roundedCalories * fRatio) / 9);
    const carbsGrams = Math.round((roundedCalories * cRatio) / 4);

    setMacros({
      protein: proteinGrams,
      carbs: carbsGrams,
      fat: fatGrams
    });
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-zinc-800 relative overflow-hidden h-full flex flex-col justify-between">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div>
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-gold-500/10 p-2.5 rounded-lg border border-gold-500/20">
            <Flame className="h-5 w-5 text-gold-400" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-white">Daily Calorie Calculator</h3>
            <p className="text-xs text-gray-400">Estimate your TDEE (Total Daily Energy Expenditure)</p>
          </div>
        </div>

        <form onSubmit={calculateCalories} className="space-y-4">
          {/* Gender Select */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setGender('male')}
              className={`py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                gender === 'male'
                  ? 'bg-gold-500/10 text-gold-400 border-gold-500/45'
                  : 'bg-zinc-900/60 text-gray-400 border-zinc-800'
              }`}
            >
              Male
            </button>
            <button
              type="button"
              onClick={() => setGender('female')}
              className={`py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                gender === 'female'
                  ? 'bg-gold-500/10 text-gold-400 border-gold-500/45'
                  : 'bg-zinc-900/60 text-gray-400 border-zinc-800'
              }`}
            >
              Female
            </button>
          </div>

          {/* Age, Height, Weight inputs */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
                Age
              </label>
              <input
                type="number"
                min="12"
                max="100"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-lg py-2.5 px-3 text-sm text-white font-mono focus:border-gold-500/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
                Height (cm)
              </label>
              <input
                type="number"
                min="100"
                max="250"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-lg py-2.5 px-3 text-sm text-white font-mono focus:border-gold-500/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
                Weight (kg)
              </label>
              <input
                type="number"
                min="30"
                max="250"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-lg py-2.5 px-3 text-sm text-white font-mono focus:border-gold-500/50 focus:outline-none"
              />
            </div>
          </div>

          {/* Activity Level */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
              Activity Level
            </label>
            <select
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-lg py-2.5 px-3 text-xs text-white focus:border-gold-500/50 focus:outline-none cursor-pointer"
            >
              <option value="sedentary">Sedentary (Little or no exercise)</option>
              <option value="light">Lightly Active (Exercise 1-3 days/week)</option>
              <option value="moderate">Moderately Active (Exercise 3-5 days/week)</option>
              <option value="active">Very Active (Hard exercise 6-7 days/week)</option>
              <option value="extreme">Extra Active (Extremely active physical job & double training)</option>
            </select>
          </div>

          {/* Goal Select */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
              Your Primary Fitness Goal
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['lose', 'maintain', 'gain'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGoal(g)}
                  className={`py-2 rounded-md text-[10px] font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                    goal === g
                      ? 'bg-gold-500/10 text-gold-400 border-gold-500/40'
                      : 'bg-zinc-900/40 text-gray-400 border-zinc-800/80'
                  }`}
                >
                  {g === 'lose' ? 'Lose Fat' : g === 'maintain' ? 'Maintain' : 'Gain Muscle'}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-zinc-900 border border-gold-500/25 hover:border-gold-500 hover:bg-zinc-800 text-gold-400 hover:text-white text-xs font-bold tracking-widest uppercase rounded-lg transition-colors cursor-pointer flex items-center justify-center space-x-2"
          >
            <Calculator className="h-4 w-4" />
            <span>Calculate Energy Targets</span>
          </button>
        </form>
      </div>

      {calories !== null && macros !== null && (
        <div className="mt-6 pt-4 border-t border-zinc-800/80 animate-fade-in">
          <div className="text-center mb-4">
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Daily Caloric Target</span>
            <div className="text-3xl font-extrabold text-gold-400 font-mono mt-0.5">
              {calories} <span className="text-xs text-white font-medium uppercase">kcal/day</span>
            </div>
          </div>

          {/* Progress macros visual representation */}
          <div className="grid grid-cols-3 gap-2 text-center bg-zinc-900/60 p-3 rounded-xl border border-zinc-800/60">
            <div>
              <div className="text-[9px] uppercase tracking-wider text-gray-400 font-semibold font-mono">Protein</div>
              <div className="text-sm font-bold text-white font-mono mt-0.5">{macros.protein}g</div>
              <div className="text-[9px] text-zinc-500 font-mono mt-0.5">{macros.protein * 4} kcal</div>
            </div>
            <div className="border-x border-zinc-800/80 px-2">
              <div className="text-[9px] uppercase tracking-wider text-gray-400 font-semibold font-mono">Carbs</div>
              <div className="text-sm font-bold text-white font-mono mt-0.5">{macros.carbs}g</div>
              <div className="text-[9px] text-zinc-500 font-mono mt-0.5">{macros.carbs * 4} kcal</div>
            </div>
            <div>
              <div className="text-[9px] uppercase tracking-wider text-gray-400 font-semibold font-mono">Fats</div>
              <div className="text-sm font-bold text-white font-mono mt-0.5">{macros.fat}g</div>
              <div className="text-[9px] text-zinc-500 font-mono mt-0.5">{macros.fat * 9} kcal</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
