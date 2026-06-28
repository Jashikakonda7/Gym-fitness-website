import React, { useState } from 'react';
import { Dumbbell, Activity, ShieldAlert, ArrowRight, User } from 'lucide-react';

export default function BmiCalculator() {
  const [weight, setWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(170);
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<string>('');
  const [advice, setAdvice] = useState<string>('');
  const [color, setColor] = useState<string>('text-gold-400');

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    if (weight > 0 && height > 0) {
      const heightInMeters = height / 100;
      const bmiValue = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));
      setBmi(bmiValue);

      let cat = '';
      let adv = '';
      let col = '';

      if (bmiValue < 18.5) {
        cat = 'Underweight';
        adv = 'Focus on high-quality nutrition and muscle hypertrophy training. Our "Muscle Building" program combined with a strategic caloric surplus will help you gain solid, lean mass safely.';
        col = 'text-blue-400';
      } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
        cat = 'Normal / Healthy Weight';
        adv = 'Excellent! You are in a healthy range. To maintain stamina, tone muscles, and increase posture health, we recommend our "Strength Training" or "Functional Training" programs.';
        col = 'text-green-400';
      } else if (bmiValue >= 25 && bmiValue < 29.9) {
        cat = 'Overweight';
        adv = 'A structured cardiovascular regime paired with resistance strength building will optimize fat burning. Look into our "Weight Loss" and "Cardio & HIIT" classes.';
        col = 'text-amber-500';
      } else {
        cat = 'Obese';
        adv = 'Prioritize physical safety and cardiac optimization under certified coaches. Our customized personal training plans focus on low-impact strength work and structured, progressive metabolic acceleration.';
        col = 'text-red-500';
      }

      setCategory(cat);
      setAdvice(adv);
      setColor(col);
    }
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-zinc-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-gold-500/10 p-2.5 rounded-lg border border-gold-500/20">
          <Activity className="h-5 w-5 text-gold-400" />
        </div>
        <div>
          <h3 className="font-display font-bold text-xl text-white">Interactive BMI Calculator</h3>
          <p className="text-xs text-gray-400">Instantly assess your body mass index category</p>
        </div>
      </div>

      <form onSubmit={calculateBMI} className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-semibold tracking-wider uppercase text-gray-300 font-mono">
              Weight: <span className="text-gold-400 text-sm font-bold font-mono">{weight} kg</span>
            </label>
          </div>
          <input
            type="range"
            min="30"
            max="180"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-gold-500"
          />
          <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
            <span>30 kg</span>
            <span>100 kg</span>
            <span>180 kg</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-semibold tracking-wider uppercase text-gray-300 font-mono">
              Height: <span className="text-gold-400 text-sm font-bold font-mono">{height} cm</span>
            </label>
          </div>
          <input
            type="range"
            min="100"
            max="230"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-gold-500"
          />
          <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
            <span>100 cm</span>
            <span>165 cm</span>
            <span>230 cm</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black text-xs font-bold tracking-widest uppercase rounded-lg shadow-md shadow-gold-500/10 transition-transform active:scale-[0.98] cursor-pointer"
        >
          Calculate BMI Score
        </button>
      </form>

      {bmi !== null && (
        <div className="mt-8 pt-6 border-t border-zinc-800/80 animate-fade-in">
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            
            <div className="sm:col-span-4 text-center sm:text-left">
              <div className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Your Score</div>
              <div className="text-4xl sm:text-5xl font-extrabold text-white mt-1 font-mono tracking-tight">
                {bmi}
              </div>
              <div className={`text-sm font-bold mt-2 font-display ${color}`}>
                {category}
              </div>
            </div>

            <div className="sm:col-span-8 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800/60 flex items-start space-x-3">
              <div className="mt-0.5 bg-gold-500/10 p-1.5 rounded-md">
                <Dumbbell className="h-4 w-4 text-gold-400" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Kings Gym Coach Advice</span>
                <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                  {advice}
                </p>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
