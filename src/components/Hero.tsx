import { motion } from 'motion/react';
import { Star, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';
const heroBg = "/src/assets/images/kings_gym_hero_bg_1782632196555.jpg";

interface HeroProps {
  onJoinClick: () => void;
  onTrialClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ onJoinClick, onTrialClick, onContactClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-20"
    >
      {/* Cinematic Zoom Background */}
      <div className="absolute inset-0 z-0 select-none">
        <motion.img
          initial={{ scale: 1.15, opacity: 0.2 }}
          animate={{ scale: 1.0, opacity: 0.45 }}
          transition={{ duration: 2.5, ease: 'easeOut' }}
          src={heroBg}
          alt="The Kings Gym Cinematic Interior"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Layered overlays for dramatic gold-black contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        {/* Ambient Gold Radial Flare */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gold-600/10 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute -bottom-40 right-20 w-96 h-96 bg-gold-500/10 rounded-full blur-[160px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center lg:text-left w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Header Info */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/30 px-3.5 py-1.5 rounded-full mx-auto lg:mx-0 w-fit mb-6 shadow-sm shadow-gold-500/5 backdrop-blur-sm"
            >
              <Star className="h-4 w-4 text-gold-400 fill-gold-400" />
              <span className="text-[11px] sm:text-xs font-semibold text-gold-400 uppercase tracking-widest font-mono">
                West Godavari's No.1 Fitness Center
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6"
            >
              Transform Your Body.<br />
              <span className="text-gradient-gold">Transform Your Life.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed mb-10"
            >
              Join Palakollu's premier elite fitness destination. Fully air-conditioned, packed with imported equipment, and certified coaches with a stellar <strong className="text-gold-400 font-medium">4.8★ rating</strong>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-16"
            >
              <button
                onClick={onJoinClick}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black text-sm font-bold uppercase tracking-wider rounded-md shadow-lg shadow-gold-500/20 transition-all hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Join Now</span>
                <ArrowRight className="h-4 w-4 text-black" strokeWidth={2.5} />
              </button>

              <button
                onClick={onTrialClick}
                className="w-full sm:w-auto px-8 py-4 bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold uppercase tracking-wider rounded-md border border-zinc-700/60 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                Book Free Trial
              </button>

              <button
                onClick={onContactClick}
                className="w-full sm:w-auto px-8 py-4 text-gray-400 hover:text-white text-sm font-semibold tracking-wider transition-colors cursor-pointer"
              >
                Contact Us
              </button>
            </motion.div>

            {/* Stats Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.0, delay: 0.7 }}
              className="grid grid-cols-3 gap-4 sm:gap-8 max-w-xl mx-auto lg:mx-0 border-t border-zinc-800/80 pt-8"
            >
              <div className="text-center lg:text-left">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-gold-400 font-mono">4.8★</div>
                <div className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-medium mt-1">Google Rating</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-white font-mono">73+</div>
                <div className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-medium mt-1">Happy Reviews</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-white font-mono">5:00 AM</div>
                <div className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-medium mt-1">Open Daily</div>
              </div>
            </motion.div>

          </div>

          {/* Quick Info Float-card column */}
          <div className="lg:col-span-4 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.0, delay: 0.5 }}
              className="glass-panel p-8 rounded-2xl border border-gold-500/15 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />
              <h3 className="font-display font-bold text-xl text-white mb-6 tracking-wide">
                Why Kings Gym?
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-3.5">
                  <div className="mt-1 bg-gold-500/10 p-1.5 rounded-md">
                    <Award className="h-4 w-4 text-gold-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Palakollu's Elite Facilities</h4>
                    <p className="text-xs text-gray-400 mt-1">First-class imported machinery & complete strength racks.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="mt-1 bg-gold-500/10 p-1.5 rounded-md">
                    <Clock className="h-4 w-4 text-gold-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">5:00 AM Working Hours</h4>
                    <p className="text-xs text-gray-400 mt-1">Perfect timings for hard-working college students & professionals.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="mt-1 bg-gold-500/10 p-1.5 rounded-md">
                    <ShieldCheck className="h-4 w-4 text-gold-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Ultra-Hygienic Rules</h4>
                    <p className="text-xs text-gray-400 mt-1">Strict cleaning sessions, pure water station, safe secure vibes.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-800 flex items-center justify-between text-xs text-gold-400 font-mono font-medium">
                <span>Near Aditya Junior College</span>
                <span>⭐ 4.8 / 5</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Aesthetic Scroll Reveal Bar at bottom */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <span className="text-[10px] uppercase tracking-widest text-gray-500 font-mono font-medium mb-2">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1.5 h-6 rounded-full bg-gold-500/30 flex justify-center p-0.5"
        >
          <div className="w-1 h-2 rounded-full bg-gold-400" />
        </motion.div>
      </div>
    </section>
  );
}
