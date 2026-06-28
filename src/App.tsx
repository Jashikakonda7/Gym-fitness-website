import React, { useState, useEffect } from 'react';
import {
  Award, Dumbbell, UserCheck, Percent, Heart, Sparkles, Smile, Clock,
  Wind, Lock, Droplet, Car, Music, ArrowRight, Star, Quote, MessageSquare,
  Phone, MapPin, Mail, ChevronDown, ChevronUp, Eye, Shield, CheckCircle,
  HelpCircle, ArrowUp, Calendar, ChevronRight, MessageCircle, AlertCircle, Sparkle
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BmiCalculator from './components/BmiCalculator';
import CalorieCalculator from './components/CalorieCalculator';
import GymGallery from './components/GymGallery';
import ContactForm from './components/ContactForm';
import AdminPanel from './components/AdminPanel';

import {
  BUSINESS_DETAILS,
  CHOOSE_US_REASONS,
  PROGRAMS,
  FACILITIES,
  PRICING_PLANS,
  TRANSFORMATIONS,
  TRAINERS,
  FAQ_ITEMS,
  REVIEWS,
  WORKOUT_TIPS
} from './data/gymData';

import { Review, Inquiry } from './types';

export default function App() {
  // Navigation scrolling control
  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  // State Management
  const [selectedDuration, setSelectedDuration] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [allReviews, setAllReviews] = useState<Review[]>(REVIEWS);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState<number>(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [activeTipId, setActiveTipId] = useState<string | null>(null);

  // Leads CRM management
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [refreshInquiries, setRefreshInquiries] = useState(false);

  // Floating scroll states
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  // Dynamic Ratings Math
  const averageRating = allReviews.length > 0
    ? (allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length).toFixed(1)
    : '4.8';

  useEffect(() => {
    // Load custom reviews on mount
    const savedReviews: Review[] = JSON.parse(localStorage.getItem('kings_gym_custom_reviews') || '[]');
    if (savedReviews.length > 0) {
      setAllReviews([...savedReviews, ...REVIEWS]);
    }

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
      setShowStickyBar(window.scrollY > 800);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Write custom testimonial
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewComment) {
      alert('Please fill in your Name and Comments.');
      return;
    }

    const newRev: Review = {
      id: `rev-custom-${Date.now()}`,
      name: newReviewName,
      rating: newReviewRating,
      comment: newReviewComment,
      date: new Date().toISOString().split('T')[0],
      isCustom: true
    };

    const savedReviews: Review[] = JSON.parse(localStorage.getItem('kings_gym_custom_reviews') || '[]');
    const updatedCustom = [newRev, ...savedReviews];
    localStorage.setItem('kings_gym_custom_reviews', JSON.stringify(updatedCustom));

    setAllReviews([newRev, ...allReviews]);
    setReviewSuccess(true);
    setNewReviewName('');
    setNewReviewComment('');
    setNewReviewRating(5);

    setTimeout(() => {
      setReviewSuccess(false);
    }, 4000);
  };

  // Callback on successful contact submit to alert CRM panel
  const handleInquirySubmit = (newInq: Inquiry) => {
    setRefreshInquiries(prev => !prev);
  };

  // Utility to map string to Icon element
  const getIcon = (name: string, className = "h-6 w-6 text-gold-400") => {
    switch (name) {
      case 'Award': return <Award className={className} />;
      case 'Dumbbell': return <Dumbbell className={className} />;
      case 'UserCheck': return <UserCheck className={className} />;
      case 'Percent': return <Percent className={className} />;
      case 'Heart': return <Heart className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Smile': return <Smile className={className} />;
      case 'Clock': return <Clock className={className} />;
      case 'Wind': return <Wind className={className} />;
      case 'Lock': return <Lock className={className} />;
      case 'Droplet': return <Droplet className={className} />;
      case 'Car': return <Car className={className} />;
      case 'Music': return <Music className={className} />;
      default: return <Dumbbell className={className} />;
    }
  };

  return (
    <div className="relative bg-black min-h-screen text-gray-200 antialiased font-sans selection:bg-gold-500 selection:text-black">
      
      {/* LOCAL BUSINESS SEO SCHEMAS & METADATA (Visible representation for client checks) */}
      <div className="hidden" aria-hidden="true" id="seo-meta">
        <h1 className="sr-only">The Kings Gym Palakollu - Premium Gym & Fitness Center Near Aditya College</h1>
        <p className="sr-only">
          Join Palakollu's premier elite fitness studio featuring state-of-the-art imported strength lines, personal conditioning programs, and highly experienced trainers. Open daily at 5:00 AM. Location: Near Aditya Junior College, Palakollu, West Godavari. Rating: 4.8★ with 73+ reviews.
        </p>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ExerciseGym",
            "name": "The Kings Gym",
            "image": "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800",
            "@id": "https://thekingsgym.com",
            "url": "https://thekingsgym.com",
            "telephone": "+919876543210",
            "priceRange": "₹₹",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Near Aditya Junior College, Palakollu",
              "addressLocality": "Palakollu",
              "addressRegion": "Andhra Pradesh",
              "postalCode": "534260",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "16.52187",
              "longitude": "81.72251"
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              "opens": "05:00",
              "closes": "21:00"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "73"
            }
          })}
        </script>
      </div>

      {/* Header & Hero */}
      <Navbar onJoinClick={() => scrollToId('contact')} />
      <Hero
        onJoinClick={() => scrollToId('contact')}
        onTrialClick={() => scrollToId('contact')}
        onContactClick={() => scrollToId('contact')}
      />

      {/* About Section */}
      <section id="about" className="py-24 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-gold-600/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual branding block */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-[450px] sm:h-[500px] rounded-2xl overflow-hidden border border-gold-500/20 group shadow-2xl shadow-black">
                <img
                  src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800"
                  alt="Kings Gym Training Floor"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                
                {/* Embedded Floating Badge */}
                <div className="absolute bottom-6 left-6 right-6 glass-panel p-5 rounded-xl border border-gold-500/25 flex items-center space-x-4">
                  <div className="bg-gold-500/10 p-3 rounded-lg flex items-center justify-center">
                    <Dumbbell className="h-6 w-6 text-gold-400" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gold-400 tracking-widest font-mono">Elite Standard</span>
                    <h4 className="text-sm font-extrabold text-white">Imported Weight Plates & Bars</h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Content introduction block */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3 py-1 rounded-full">
                <Award className="h-3.5 w-3.5 text-gold-400" />
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">
                  Since Day One
                </span>
              </div>
              
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                Welcome to Palakollu's <br />
                <span className="text-gradient-gold">Professional Fitness Haven</span>
              </h2>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-light">
                At <strong className="text-white font-medium">The Kings Gym</strong>, we believe fitness is not just a workout; it is a long-term lifestyle transformation. Located near Aditya Junior College, we serve as West Godavari's premier community gym, welcoming beginners starting their path, busy college students, and professional bodybuilders looking for structural progressive overload.
              </p>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                Our space offers a welcoming and friendly atmosphere, highly clean facilities, safe separation routines, purified reverse osmosis water stations, and top-tier imported resistance setups. We prioritize custom-tailored personal fitness goals without charging astronomical pricing.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-900">
                <div className="flex items-center space-x-3">
                  <div className="h-2 w-2 rounded-full bg-gold-400" />
                  <span className="text-xs sm:text-sm text-white font-medium">Suitable for Men & Women</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="h-2 w-2 rounded-full bg-gold-400" />
                  <span className="text-xs sm:text-sm text-white font-medium">Hygienic, Fully A/C Floor</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="h-2 w-2 rounded-full bg-gold-400" />
                  <span className="text-xs sm:text-sm text-white font-medium">Certified Floor Guidance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="h-2 w-2 rounded-full bg-gold-400" />
                  <span className="text-xs sm:text-sm text-white font-medium">Flexible Working Hours</span>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => scrollToId('contact')}
                  className="px-6 py-3.5 bg-zinc-900 border border-gold-500/20 hover:border-gold-500 text-gold-400 hover:text-white text-xs font-bold uppercase tracking-widest rounded-lg transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-md shadow-black"
                >
                  <span>Read Program Details</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="py-24 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full mb-4">
              <Sparkles className="h-4 w-4 text-gold-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">Why Kings Gym</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Designed For <span className="text-gradient-gold">Peak Performance</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
              We focus on premium visual structures, scientific equipment setups, and an encouraging culture of progress.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHOOSE_US_REASONS.map((reason, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 sm:p-8 rounded-xl border border-zinc-800 flex flex-col justify-between glass-panel-hover"
              >
                <div>
                  <div className="bg-gold-500/10 p-3 rounded-lg w-fit border border-gold-500/20 mb-6">
                    {getIcon(reason.icon, "h-6 w-6 text-gold-400")}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-2 tracking-wide">
                    {reason.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                    {reason.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-zinc-900 text-[10px] text-gold-400 font-mono font-medium tracking-widest uppercase flex items-center justify-between">
                  <span>Standard Included</span>
                  <Sparkle className="h-3.5 w-3.5" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full mb-4">
              <Dumbbell className="h-4 w-4 text-gold-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">Specialized Paths</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Our Professional <span className="text-gradient-gold">Fitness Programs</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
              Find the perfect training program engineered to trigger physical progression under certified coaches.
            </p>
          </div>

          {/* Programs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMS.map((prog) => (
              <div
                key={prog.id}
                className="group bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden flex flex-col justify-between shadow-lg shadow-black/40 hover:border-gold-500/30 transition-all duration-300"
              >
                {/* Image & Overlay */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={prog.imageUrl}
                    alt={prog.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  
                  <div className="absolute top-4 right-4 bg-black/85 backdrop-blur-sm px-2.5 py-1 rounded border border-zinc-800 text-[9px] font-bold text-gold-400 font-mono uppercase">
                    {prog.duration}
                  </div>
                </div>

                {/* Content info block */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-gray-400 font-mono uppercase tracking-widest">
                        {prog.intensity}
                      </span>
                      <div className="text-gold-400">
                        {prog.id === 'weight-loss' && getIcon('Percent', 'h-4.5 w-4.5 text-gold-400')}
                        {prog.id === 'muscle-building' && getIcon('Award', 'h-4.5 w-4.5 text-gold-400')}
                        {prog.id === 'strength-training' && getIcon('Dumbbell', 'h-4.5 w-4.5 text-gold-400')}
                        {prog.id === 'personal-training' && getIcon('UserCheck', 'h-4.5 w-4.5 text-gold-400')}
                        {prog.id === 'cardio-functional' && getIcon('Heart', 'h-4.5 w-4.5 text-gold-400')}
                        {prog.id === 'womens-fitness' && getIcon('Smile', 'h-4.5 w-4.5 text-gold-400')}
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-lg text-white">
                      {prog.title}
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                      {prog.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-900 flex items-center justify-between">
                    <button
                      onClick={() => scrollToId('contact')}
                      className="text-xs font-bold uppercase tracking-wider text-gold-400 hover:text-white transition-colors cursor-pointer flex items-center space-x-1.5"
                    >
                      <span>Inquire Program</span>
                      <ChevronRight className="h-3 w-3" />
                    </button>
                    <span className="text-[10px] text-zinc-500 font-mono">Verified Path</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Gym Facilities Section */}
      <section id="facilities" className="py-24 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full mb-4">
              <Sparkles className="h-4 w-4 text-gold-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">Premium Comfort</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              World Class <span className="text-gradient-gold">Facilities</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
              Every detail engineered to sustain absolute safety, hygiene, hydration, and high training concentration.
            </p>
          </div>

          {/* Grid of facilities */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {FACILITIES.map((fac) => (
              <div
                key={fac.id}
                className="glass-panel p-5 rounded-xl border border-zinc-800 hover:border-gold-500/20 transition-all duration-300"
              >
                <div className="bg-gold-500/10 p-2.5 rounded-lg w-fit border border-gold-500/20 mb-4">
                  {fac.id === 'ac' && <Wind className="h-5 w-5 text-gold-400" />}
                  {fac.id === 'imported-equip' && <Dumbbell className="h-5 w-5 text-gold-400" />}
                  {fac.id === 'lockers' && <Lock className="h-5 w-5 text-gold-400" />}
                  {fac.id === 'changing-washrooms' && <Smile className="h-5 w-5 text-gold-400" />}
                  {fac.id === 'purified-water' && <Droplet className="h-5 w-5 text-gold-400" />}
                  {fac.id === 'parking-space' && <Car className="h-5 w-5 text-gold-400" />}
                  {fac.id === 'music-system' && <Music className="h-5 w-5 text-gold-400" />}
                </div>

                <h3 className="font-display font-bold text-sm sm:text-base text-white tracking-wide">
                  {fac.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1.5 leading-relaxed font-light">
                  {fac.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Membership Plans Section */}
      <section id="membership" className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full mb-4">
              <Percent className="h-4 w-4 text-gold-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">Simple Billing</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Membership <span className="text-gradient-gold">Plans</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
              No hidden admission fees. Choose a duration that fits your routine and unlock elite physical growth.
            </p>
          </div>

          {/* Pricing Toggle */}
          <div className="flex justify-center mb-16">
            <div className="bg-zinc-950 p-1 rounded-lg border border-zinc-800 flex items-center space-x-1">
              {(['monthly', 'quarterly', 'yearly'] as const).map((dur) => (
                <button
                  key={dur}
                  onClick={() => setSelectedDuration(dur)}
                  className={`px-5 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedDuration === dur
                      ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-black shadow-md shadow-gold-500/10'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {dur}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING_PLANS.map((plan) => {
              const activePrice = plan.price[selectedDuration];
              const monthlyEquivalent = selectedDuration === 'monthly'
                ? activePrice
                : selectedDuration === 'quarterly'
                ? Math.round(activePrice / 3)
                : Math.round(activePrice / 12);

              return (
                <div
                  key={plan.id}
                  className={`glass-panel p-8 rounded-2xl border flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                    plan.isPopular
                      ? 'border-gold-500/50 shadow-xl shadow-gold-500/5 bg-zinc-950'
                      : 'border-zinc-800/80 bg-zinc-900/20'
                  }`}
                >
                  {plan.isPopular && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-gold-500 to-gold-600 text-black px-3 py-1 rounded text-[9px] font-extrabold uppercase tracking-widest shadow-md shadow-gold-500/10">
                      Most Popular
                    </div>
                  )}

                  <div>
                    <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase font-mono block mb-2">
                      {plan.name}
                    </span>
                    
                    <div className="flex items-baseline mt-2">
                      <span className="text-3xl font-extrabold text-white font-mono">₹{activePrice}</span>
                      <span className="text-xs text-gray-400 ml-1.5 uppercase font-mono font-medium">
                        / {selectedDuration}
                      </span>
                    </div>

                    {selectedDuration !== 'monthly' && (
                      <span className="text-[10px] text-gold-400 font-mono font-medium block mt-1">
                        Equivalent to ₹{monthlyEquivalent}/month
                      </span>
                    )}

                    <ul className="mt-8 space-y-3.5 text-xs text-gray-300">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <CheckCircle className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed font-light">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-10">
                    <button
                      onClick={() => scrollToId('contact')}
                      className={`w-full py-3 text-center text-xs font-bold uppercase tracking-widest rounded-lg transition-all cursor-pointer ${
                        plan.isPopular
                          ? 'bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black shadow-lg shadow-gold-500/10'
                          : 'bg-zinc-900 border border-zinc-800 text-gray-300 hover:text-white hover:border-zinc-700'
                      }`}
                    >
                      Select Plan & Enroll
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Fitness Lab (BMI & Calorie Calculators bento layout) */}
      <section id="fitness-lab" className="py-24 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full mb-4">
              <HelpCircle className="h-4 w-4 text-gold-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">Kings Fitness Lab</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Assess Your <span className="text-gradient-gold">Bio-Metrics</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
              Use our interactive digital calculators to configure your daily energy targets and body mass category.
            </p>
          </div>

          {/* Calculators grid */}
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <BmiCalculator />
            <CalorieCalculator />
          </div>

        </div>
      </section>

      {/* Gym Gallery Section */}
      <GymGallery />

      {/* Transformations (Before/After) Section */}
      <section id="transformations" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full mb-4">
              <Sparkles className="h-4 w-4 text-gold-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">Inspiration Zone</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Member <span className="text-gradient-gold">Transformations</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
              Real results from real local residents in Palakollu. No modifications, just hard progressive resistance.
            </p>
          </div>

          {/* Transformation Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TRANSFORMATIONS.map((trans) => (
              <div
                key={trans.id}
                className="glass-panel p-6 rounded-2xl border border-zinc-800/80 flex flex-col justify-between"
              >
                <div>
                  {/* Visual before/after grid */}
                  <div className="grid grid-cols-2 gap-3 mb-6 relative">
                    <div className="relative rounded-xl overflow-hidden h-60 border border-zinc-800">
                      <img
                        src={trans.beforeImg}
                        alt="Before physique"
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute bottom-2 left-2 bg-black/80 px-2 py-0.5 rounded text-[8px] font-bold text-red-400 uppercase tracking-widest font-mono">
                        Before
                      </div>
                    </div>
                    <div className="relative rounded-xl overflow-hidden h-60 border border-gold-500/20">
                      <img
                        src={trans.afterImg}
                        alt="After physique"
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute bottom-2 right-2 bg-gradient-to-r from-gold-500 to-gold-600 text-black px-2 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-widest font-mono">
                        After
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-lg text-white">
                      {trans.name}
                    </h3>
                    <span className="text-[10px] font-mono bg-gold-500/10 text-gold-400 border border-gold-500/10 px-2 py-0.5 rounded font-bold uppercase">
                      {trans.duration}
                    </span>
                  </div>

                  {/* Highlights of weight loss/gain */}
                  <div className="mt-3 flex gap-2">
                    {trans.weightLost && (
                      <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded">
                        Fat Lost: {trans.weightLost}
                      </span>
                    )}
                    {trans.weightGained && (
                      <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                        Gained: {trans.weightGained}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-400 mt-4 leading-relaxed font-light">
                    "{trans.story}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-900 text-[10px] text-gray-500 font-mono font-medium flex items-center justify-between">
                  <span>Verified transformation</span>
                  <span>Palakollu</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full mb-4">
              <UserCheck className="h-4 w-4 text-gold-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">Elite Coaching</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Meet Our <span className="text-gradient-gold">Certified Coaches</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
              Work with dedicated personal fitness specialists certified in posture biomechanics, hypertrophy, and dietetics.
            </p>
          </div>

          {/* Trainers Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TRAINERS.map((trainer) => (
              <div
                key={trainer.id}
                className="group bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg shadow-black/35 hover:border-gold-500/20 transition-all duration-300"
              >
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={trainer.imageUrl}
                    alt={trainer.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                </div>

                <div className="p-6">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gold-400 bg-gold-500/10 border border-gold-500/10 px-2 py-0.5 rounded">
                    Exp: {trainer.experience}
                  </span>
                  
                  <h3 className="font-display font-bold text-xl text-white mt-3">
                    {trainer.name}
                  </h3>
                  
                  <p className="text-xs text-gray-400 font-mono mt-1 uppercase font-semibold">
                    {trainer.specialization}
                  </p>
                  
                  <p className="text-xs text-gray-500 font-light leading-relaxed mt-3 pt-3 border-t border-zinc-900">
                    🏆 {trainer.certification}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Testimonials / Review Carousel & Write Review Section */}
      <section id="testimonials" className="py-24 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Reviews display list */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full mb-4">
                  <Star className="h-4 w-4 text-gold-400 fill-gold-400" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">Member Trust</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
                  What Our <span className="text-gradient-gold">Members Say</span>
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 font-mono">
                  Rating: <strong className="text-gold-400 font-bold">{averageRating}/5</strong> based on {allReviews.length} client evaluations
                </p>
              </div>

              {/* Reviews Stack */}
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
                {allReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="glass-panel p-5 rounded-xl border border-zinc-800 relative animate-fade-in"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm font-bold text-white">{rev.name}</h4>
                        <span className="text-[9px] text-gray-500 font-mono">{rev.date}</span>
                      </div>
                      
                      {/* Dynamic Stars */}
                      <div className="flex space-x-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3.5 w-3.5 ${
                              i < rev.rating
                                ? 'text-gold-400 fill-gold-400'
                                : 'text-zinc-800'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-xs sm:text-sm text-gray-300 font-light mt-3 leading-relaxed">
                      "{rev.comment}"
                    </p>
                    
                    {rev.isCustom && (
                      <span className="absolute bottom-2 right-4 text-[8px] text-gold-500/50 uppercase font-mono tracking-widest font-bold">
                        User Review Submitted
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Write a Review Form */}
            <div className="lg:col-span-5 bg-zinc-950 border border-zinc-900 rounded-2xl p-6 sm:p-8">
              <h3 className="font-display font-bold text-xl text-white mb-2">
                Write a Review
              </h3>
              <p className="text-xs text-gray-400 mb-6">
                Are you an active Kings Gym member? Share your progress and review below!
              </p>

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    placeholder="e.g. Anand G."
                    className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-lg py-2.5 px-3.5 text-sm text-white focus:border-gold-500/50 focus:outline-none placeholder-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
                    Rating Evaluation
                  </label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setNewReviewRating(starVal)}
                        className="p-1 text-gray-600 hover:text-gold-400 transition-colors cursor-pointer"
                      >
                        <Star
                          className={`h-7 w-7 ${
                            starVal <= newReviewRating
                              ? 'text-gold-400 fill-gold-400'
                              : 'text-zinc-800'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold font-mono mb-1.5">
                    Commentary
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    placeholder="Describe your training experience, coaching standard, and facility hygiene..."
                    className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-lg py-2.5 px-3.5 text-xs text-white focus:border-gold-500/50 focus:outline-none placeholder-gray-600 resize-none"
                  />
                </div>

                {reviewSuccess && (
                  <div className="bg-emerald-950/20 border border-emerald-900/40 p-3 rounded-lg flex items-start space-x-2.5 text-xs text-emerald-400">
                    <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>Review posted instantly! Check the client list to your left.</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black text-xs font-bold uppercase tracking-wider rounded-lg shadow-md transition-colors cursor-pointer"
                >
                  Post Review
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Workout Tips & Articles Section */}
      <section id="workout-tips" className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full mb-4">
              <Calendar className="h-4 w-4 text-gold-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">Fitness Intelligence</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Coach's <span className="text-gradient-gold">Workout Tips</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
              Read through detailed athletic research notes prepared specifically by Kings Gym Personal Training coaches.
            </p>
          </div>

          {/* Interactive expandable tip cards */}
          <div className="space-y-4 max-w-3xl mx-auto">
            {WORKOUT_TIPS.map((tip) => {
              const isExpanded = activeTipId === tip.id;
              return (
                <div
                  key={tip.id}
                  className="bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden transition-all duration-300 hover:border-gold-500/25"
                >
                  {/* Header click strip */}
                  <button
                    onClick={() => setActiveTipId(isExpanded ? null : tip.id)}
                    className="w-full text-left p-6 flex justify-between items-center cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center space-x-2.5">
                        <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-gold-400 bg-gold-500/10 px-2 py-0.5 rounded border border-gold-500/10">
                          {tip.category}
                        </span>
                        <span className="text-[10px] text-gray-500 font-mono">{tip.readTime}</span>
                      </div>
                      <h3 className="font-display font-bold text-base sm:text-lg text-white mt-2 tracking-wide">
                        {tip.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">{tip.summary}</p>
                    </div>
                    <div>
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5 text-gold-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500 hover:text-white" />
                      )}
                    </div>
                  </button>

                  {/* Expanded Body Content */}
                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 border-t border-zinc-900/80 animate-fade-in space-y-3.5 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                      {tip.content.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                      <div className="pt-4 flex items-center space-x-2 text-xs text-gold-400 font-mono font-medium">
                        <Dumbbell className="h-4 w-4" />
                        <span>Prepared exclusively for members of The Kings Gym Palakollu</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FAQs Section */}
      <section id="faqs" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full mb-4">
              <HelpCircle className="h-4 w-4 text-gold-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">Common Questions</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Frequently Asked <span className="text-gradient-gold">Questions</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
              Everything you need to know about starting your fitness journey at The Kings Gym, Palakollu.
            </p>
          </div>

          {/* Accordion List */}
          <div className="max-w-3xl mx-auto space-y-4">
            {FAQ_ITEMS.map((item) => {
              const isOpen = activeFaq === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden transition-colors hover:border-zinc-800"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : item.id)}
                    className="w-full text-left p-5 flex justify-between items-center cursor-pointer focus:outline-none"
                  >
                    <span className="font-display font-semibold text-sm sm:text-base text-white pr-4">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-gold-400 shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-300 font-light leading-relaxed border-t border-zinc-900">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Contact & Map Section */}
      <section id="contact" className="py-24 bg-[#050505] relative border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact details and map */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full mb-4">
                  <MapPin className="h-4 w-4 text-gold-400" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">Location desk</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
                  Visit The <span className="text-gradient-gold">Kings Gym</span>
                </h2>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  Conveniently situated right in the center of Palakollu with direct road connectivity, close to major landmarks.
                </p>
              </div>

              {/* Direct Info list */}
              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start space-x-4">
                  <div className="bg-gold-500/10 p-2 rounded-lg border border-gold-500/20 shrink-0 mt-0.5">
                    <MapPin className="h-4 w-4 text-gold-400" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Physical Address</strong>
                    <span className="text-gray-400 block mt-0.5">{BUSINESS_DETAILS.address}</span>
                    <span className="text-gold-400 text-xs font-mono font-medium block mt-1">
                      📍 Landmark: {BUSINESS_DETAILS.landmark}
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gold-500/10 p-2 rounded-lg border border-gold-500/20 shrink-0 mt-0.5">
                    <Clock className="h-4 w-4 text-gold-400" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Operational Hours</strong>
                    <span className="text-gray-400 block mt-0.5">{BUSINESS_DETAILS.timings}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gold-500/10 p-2 rounded-lg border border-gold-500/20 shrink-0 mt-0.5">
                    <Phone className="h-4 w-4 text-gold-400" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Direct Telephone Desk</strong>
                    <a href={`tel:${BUSINESS_DETAILS.phone}`} className="text-gray-400 hover:text-white hover:underline mt-0.5 block font-mono">
                      {BUSINESS_DETAILS.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gold-500/10 p-2 rounded-lg border border-gold-500/20 shrink-0 mt-0.5">
                    <Mail className="h-4 w-4 text-gold-400" />
                  </div>
                  <div>
                    <strong className="text-white block font-medium">Email Desk</strong>
                    <a href={`mailto:${BUSINESS_DETAILS.email}`} className="text-gray-400 hover:text-white hover:underline mt-0.5 block font-mono">
                      {BUSINESS_DETAILS.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${BUSINESS_DETAILS.phone}`}
                  className="px-5 py-3 bg-zinc-950 border border-zinc-800 hover:border-gold-500 hover:bg-zinc-900 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2"
                >
                  <Phone className="h-4 w-4 text-gold-400" />
                  <span>Call Desk Now</span>
                </a>
                
                <a
                  href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 bg-[#0d2a1a] hover:bg-[#113a24] text-white border border-[#225c3a]/40 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  <span>WhatsApp Chat</span>
                </a>

                <a
                  href="https://maps.google.com/?q=Palakollu"
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800 text-gray-300 hover:text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2"
                >
                  <MapPin className="h-4 w-4 text-blue-400" />
                  <span>Get Directions</span>
                </a>
              </div>

              {/* Interactive Google Map Embed Frame */}
              <div className="rounded-xl overflow-hidden border border-zinc-800/80 h-64 bg-zinc-900">
                <iframe
                  title="The Kings Gym Google Map Location"
                  src={BUSINESS_DETAILS.mapEmbedUrl}
                  className="w-full h-full border-none opacity-80 hover:opacity-100 transition-opacity"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

            </div>

            {/* Inquiries and Lead Generation Form */}
            <div className="lg:col-span-6">
              <ContactForm onSuccessSubmit={handleInquirySubmit} />
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-900 pt-16 pb-24 text-gray-500 text-xs relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            
            {/* Column 1: Brand & Bio */}
            <div className="col-span-2 md:col-span-1 space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-gold-500/10 p-1.5 rounded-md border border-gold-500/20">
                  <Dumbbell className="h-4.5 w-4.5 text-gold-400" />
                </div>
                <span className="font-display font-extrabold text-white tracking-widest text-sm">
                  THE KINGS GYM
                </span>
              </div>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                West Godavari's premier commercial training studio packed with high-end machinery and professional custom training.
              </p>
              
              {/* Micro Interaction Admin CRM trigger */}
              <div className="pt-2">
                <button
                  onClick={() => setIsAdminOpen(true)}
                  className="text-[10px] font-mono text-gold-500 hover:text-gold-400 hover:underline flex items-center space-x-1 uppercase cursor-pointer"
                >
                  <Shield className="h-3 w-3 shrink-0" />
                  <span>Open Leads CRM Dashboard</span>
                </button>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-white font-bold tracking-wider uppercase text-xs mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 font-light">
                {['Home', 'About', 'Programs', 'Facilities', 'Membership', 'Gallery', 'Testimonials', 'Trainers', 'FAQs', 'Contact'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToId(item.toLowerCase())}
                      className="hover:text-gold-400 cursor-pointer text-xs"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Active Programs */}
            <div>
              <h4 className="text-white font-bold tracking-wider uppercase text-xs mb-4">Our Programs</h4>
              <ul className="space-y-2 text-gray-400 font-light">
                {PROGRAMS.map((prog) => (
                  <li key={prog.id} className="text-xs">
                    {prog.title}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact & Location */}
            <div>
              <h4 className="text-white font-bold tracking-wider uppercase text-xs mb-4">Working Hours</h4>
              <ul className="space-y-2 text-gray-400 font-mono text-xs">
                <li>Daily: 5:00 AM - 10:00 AM</li>
                <li>Daily: 4:00 PM - 9:00 PM</li>
                <li className="text-gold-500 font-semibold font-sans mt-2">📍 Near Aditya Junior College</li>
              </ul>
            </div>

          </div>

          {/* Legal Bar */}
          <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between text-[10px] text-gray-600 gap-4">
            <div>
              © {new Date().getFullYear()} The Kings Gym Palakollu. All Rights Reserved.
            </div>
            <div className="flex space-x-4">
              <a href="#about" className="hover:text-gold-400">Privacy Policy</a>
              <a href="#about" className="hover:text-gold-400">Terms of Service</a>
              <a href="#about" className="hover:text-gold-400">Gym Etiquette</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Call & WhatsApp Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
        {/* Back to Top */}
        {showBackToTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-3 bg-zinc-950 hover:bg-zinc-900 text-white hover:text-gold-400 rounded-full border border-zinc-800 shadow-xl transition-all hover:scale-105 active:scale-95 cursor-pointer"
            aria-label="Back to Top"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}

        {/* Floating Call Button */}
        <a
          href={`tel:${BUSINESS_DETAILS.phone}`}
          className="p-3.5 bg-gradient-to-br from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black rounded-full shadow-2xl transition-all hover:scale-110 active:scale-90 flex items-center justify-center border border-gold-300"
          aria-label="Call Kings Gym"
        >
          <Phone className="h-5.5 w-5.5" strokeWidth={2.5} />
        </a>

        {/* Floating WhatsApp Button */}
        <a
          href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/[^0-9]/g, '')}`}
          target="_blank"
          rel="noreferrer"
          className="p-3.5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full shadow-2xl transition-all hover:scale-110 active:scale-90 flex items-center justify-center border border-emerald-300"
          aria-label="WhatsApp Kings Gym"
        >
          <MessageCircle className="h-5.5 w-5.5" strokeWidth={2.5} />
        </a>
      </div>

      {/* Sticky bottom CTA banner (revealed on scroll) */}
      {showStickyBar && (
        <div className="fixed bottom-0 left-0 w-full bg-zinc-950/95 backdrop-blur-md border-t border-gold-500/25 z-30 px-4 py-3.5 flex flex-col sm:flex-row items-center justify-between shadow-2xl shadow-black animate-slide-up select-none">
          <div className="flex items-center space-x-3 mb-2 sm:mb-0">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-white tracking-wide">
              Palakollu Special: Join now & get <strong className="text-gold-400 font-mono">1 Free Consultation Slot</strong> with Coach Arjun!
            </span>
          </div>
          <button
            onClick={() => scrollToId('contact')}
            className="px-5 py-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black text-[10px] font-extrabold uppercase tracking-widest rounded transition-all hover:scale-[1.03]"
          >
            Claim Free Slot Now
          </button>
        </div>
      )}

      {/* CRM Admin Dashboard Modal Overlay */}
      {isAdminOpen && (
        <AdminPanel
          triggerRefresh={refreshInquiries}
          onClose={() => setIsAdminOpen(false)}
        />
      )}

    </div>
  );
}
