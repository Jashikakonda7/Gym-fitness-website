import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Eye, Dumbbell } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gymData';

export default function GymGallery() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Gym Interior', 'Equipment', 'Workout Sessions', 'Transformation Photos'];

  const filteredItems = activeTab === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeTab);

  const openLightbox = (itemIndex: number) => {
    setLightboxIndex(itemIndex);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrev = () => {
    if (lightboxIndex !== null) {
      const nextIndex = lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1;
      setLightboxIndex(nextIndex);
    }
  };

  const showNext = () => {
    if (lightboxIndex !== null) {
      const nextIndex = lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1;
      setLightboxIndex(nextIndex);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-[#0a0a0a] to-[#030303]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full mb-4">
            <Dumbbell className="h-4 w-4 text-gold-400" />
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 font-mono">Our Visual Journey</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            The Kings Gym <span className="text-gradient-gold">Gallery</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Take an immersive visual tour of Palakollu's most premium workout spaces, certified fitness trainers, and happy member workouts.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveTab(cat);
                setLightboxIndex(null); // Reset lightbox context on category shift
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase border transition-all duration-300 cursor-pointer ${
                activeTab === cat
                  ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-black border-gold-400 shadow-md shadow-gold-500/10'
                  : 'bg-zinc-900/60 text-gray-400 border-zinc-800 hover:text-white hover:border-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            // Find global or category-specific index
            return (
              <div
                key={item.id}
                onClick={() => openLightbox(idx)}
                className="group relative h-72 sm:h-80 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 cursor-pointer shadow-lg shadow-black/20"
              >
                {/* Image */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Dark Vignette Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Info Overlay Panel */}
                <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] font-bold text-gold-400 tracking-widest uppercase font-mono mb-1 bg-gold-500/10 w-fit px-2 py-0.5 rounded border border-gold-500/20">
                    {item.category}
                  </span>
                  <h4 className="text-base font-bold text-white tracking-wide mt-1">
                    {item.title}
                  </h4>
                  <div className="mt-3 flex items-center space-x-2 text-xs text-gold-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Eye className="h-4 w-4" />
                    <span className="font-mono font-medium uppercase tracking-wider text-[10px]">View Lightbox</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal overlay */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 select-none">
          {/* Close trigger area */}
          <div className="absolute inset-0 cursor-default" onClick={closeLightbox} />

          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-50 p-3 bg-zinc-900/80 border border-zinc-800 text-white hover:text-gold-400 rounded-full cursor-pointer transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Left arrow navigation */}
          <button
            onClick={showPrev}
            className="absolute left-4 sm:left-8 z-50 p-3 bg-zinc-900/60 border border-zinc-800 text-white hover:text-gold-400 rounded-full cursor-pointer transition-all hover:scale-105 active:scale-95"
            aria-label="Previous Image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Image container with information panel */}
          <div className="relative max-w-4xl max-h-[80vh] w-full flex flex-col items-center justify-center z-10 animate-scale-up">
            <img
              src={filteredItems[lightboxIndex].imageUrl}
              alt={filteredItems[lightboxIndex].title}
              className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl border border-zinc-800"
              referrerPolicy="no-referrer"
            />
            {/* Meta text block */}
            <div className="text-center mt-4 px-4">
              <span className="text-[10px] font-bold text-gold-400 tracking-widest uppercase font-mono">
                {filteredItems[lightboxIndex].category}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="text-xs text-gray-400 mt-1 font-mono">
                Image {lightboxIndex + 1} of {filteredItems.length}
              </p>
            </div>
          </div>

          {/* Right arrow navigation */}
          <button
            onClick={showNext}
            className="absolute right-4 sm:right-8 z-50 p-3 bg-zinc-900/60 border border-zinc-800 text-white hover:text-gold-400 rounded-full cursor-pointer transition-all hover:scale-105 active:scale-95"
            aria-label="Next Image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
