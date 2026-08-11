// Hero Component
const Hero = ({ openContactModal, scrollToSection }) => {
  return (
    <section id="hero" class="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Image with Dark & Gold Overlays */}
      <div class="absolute inset-0 z-0">
        <img
          src="images/indian_wedding.png"
          alt="Gold Photography - Royal Indian Wedding Backdrop"
          class="w-full h-full object-cover object-center scale-105 filter brightness-75 transition-transform duration-10000 ease-out"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-[#0E131F] via-[#0E131F]/60 to-[#0E131F]/40"></div>
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0E131F]/40 to-[#0E131F]"></div>
      </div>

      {/* Decorative Gold Glow Orbs */}
      <div class="absolute top-1/4 left-10 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none pulse-gold"></div>
      <div class="absolute bottom-10 right-10 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none pulse-gold"></div>

      {/* Content Container */}
      <div class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        
        {/* Luxury Badge */}
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-dark-900/60 backdrop-blur-md mb-6 shadow-lg">
          <span class="w-2 h-2 rounded-full bg-gold-400 animate-ping"></span>
          <span class="text-xs uppercase tracking-[0.25em] font-medium gold-text-gradient">
            Royal Indian Wedding & Ritual Photography
          </span>
        </div>

        {/* Hero Title */}
        <h1 class="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.15]">
          CAPTURING TIMELESS RITUALS IN <span class="gold-text-gradient block sm:inline">PURE GOLD</span>
        </h1>

        {/* Hero Subtitle */}
        <p class="max-w-2xl mx-auto text-base sm:text-xl text-gray-300 font-light mb-10 leading-relaxed">
          Exquisite Royal Weddings, Pre-Wedding Romances, Haldi, Mehendi, Sangeet & Grand Receptions captured in cinematic perfection.
        </p>

        {/* CTA Buttons */}
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={() => openContactModal()}
            class="w-full sm:w-auto px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest text-black bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 transition-all transform hover:-translate-y-0.5 shadow-xl hover:shadow-gold-500/25 active:translate-y-0"
          >
            Book Your Wedding Shoot
          </button>
          
          <button
            onClick={() => scrollToSection('portfolio')}
            class="w-full sm:w-auto px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-widest text-white border border-gold-500/40 bg-dark-900/40 backdrop-blur-md hover:bg-gold-500/10 hover:border-gold-400 transition-all flex items-center justify-center gap-2"
          >
            <span>Explore Ritual Gallery</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
          </button>
        </div>

        {/* Metrics Grid */}
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 border-t border-gold-500/20">
          <div class="glass-panel p-4 rounded-2xl">
            <p class="font-serif text-3xl font-bold gold-text-gradient">500+</p>
            <p class="text-xs text-gray-400 uppercase tracking-wider mt-1">Royal Weddings</p>
          </div>
          <div class="glass-panel p-4 rounded-2xl">
            <p class="font-serif text-3xl font-bold gold-text-gradient">12+</p>
            <p class="text-xs text-gray-400 uppercase tracking-wider mt-1">Global Awards</p>
          </div>
          <div class="glass-panel p-4 rounded-2xl">
            <p class="font-serif text-3xl font-bold gold-text-gradient">99%</p>
            <p class="text-xs text-gray-400 uppercase tracking-wider mt-1">Satisfaction Rate</p>
          </div>
          <div class="glass-panel p-4 rounded-2xl">
            <p class="font-serif text-3xl font-bold gold-text-gradient">4.9 ★</p>
            <p class="text-xs text-gray-400 uppercase tracking-wider mt-1">180+ Reviews</p>
          </div>
        </div>

      </div>

      {/* Down Arrow */}
      <div class="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <a 
          href="#portfolio" 
          onClick={(e) => { e.preventDefault(); scrollToSection('portfolio'); }}
          class="p-2 rounded-full border border-gold-500/30 bg-dark-900/60 text-gold-400 hover:text-white transition-colors"
          aria-label="Scroll Down"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7-7-7"/></svg>
        </a>
      </div>
    </section>
  );
};

window.Hero = Hero;
