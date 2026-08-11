// About Component
const About = ({ openContactModal }) => {
  return (
    <section id="about" class="py-24 bg-dark-800 relative border-t border-gold-500/10">
      
      {/* Background Accent */}
      <div class="absolute top-1/3 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Photographer Bio Image */}
          <div class="lg:col-span-5 relative">
            <div class="relative rounded-3xl overflow-hidden glass-panel border border-gold-500/30 p-2 shadow-2xl">
              <img
                src="images/photographer_bio.png"
                alt="Gold Photography - Lead Artist"
                class="w-full h-auto rounded-2xl object-cover filter brightness-95"
              />
              <div class="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-dark-900/90 backdrop-blur-md border border-gold-500/30">
                <p class="font-serif text-lg font-bold text-white">Gold Photography Team</p>
                <p class="text-xs text-gold-400 font-medium">Lead Art Directors & Fine Art Photographers</p>
              </div>
            </div>

            {/* Decorative Gold Frame outline */}
            <div class="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold-500/20 rounded-3xl -z-10 hidden sm:block"></div>
          </div>

          {/* Bio Text & Details */}
          <div class="lg:col-span-7">
            <span class="text-xs uppercase tracking-[0.3em] font-semibold text-gold-400">
              The Vision Behind The Lens
            </span>
            <h2 class="font-serif text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-6 leading-tight">
              CRAFTING VISUAL <span class="gold-text-gradient">LEGACIES</span>
            </h2>

            <div class="space-y-4 text-gray-300 font-light text-sm sm:text-base leading-relaxed mb-8">
              <p>
                At <strong class="text-white font-medium">Gold Photography</strong>, we are dedicated to elevating personal moments into timeless art pieces.
              </p>
              <p>
                Whether documenting intimate wedding vows in Tuscany or directing editorial fashion portraits in Manhattan, our philosophy rests on three pillars: natural light mastery, emotional authenticity, and magazine-grade color precision.
              </p>
            </div>

            {/* Equipment & Process Grid */}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div class="glass-panel p-4 rounded-2xl border border-gray-800">
                <div class="flex items-center gap-2 mb-2 text-gold-400">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <span class="font-serif text-sm font-bold text-white">Flagship Gear</span>
                </div>
                <p class="text-xs text-gray-400 leading-relaxed">
                  Sony Alpha A1 & Leica SL2 bodies, G-Master f/1.2 & f/1.4 prime lenses, Profoto B10X strobes.
                </p>
              </div>

              <div class="glass-panel p-4 rounded-2xl border border-gray-800">
                <div class="flex items-center gap-2 mb-2 text-gold-400">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
                  <span class="font-serif text-sm font-bold text-white">Awards & Features</span>
                </div>
                <p class="text-xs text-gray-400 leading-relaxed">
                  Vogue Italia Feature, Fearless Photographers Top 50, International Fine Art Gold Winner.
                </p>
              </div>
            </div>

            {/* CTA buttons */}
            <div class="flex flex-wrap items-center gap-4">
              <button
                onClick={() => openContactModal()}
                class="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 transition-all shadow-lg"
              >
                Schedule Consultation
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

window.About = About;
