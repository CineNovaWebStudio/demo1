// Footer Component
const Footer = ({ openContactModal, scrollToSection }) => {
  return (
    <footer id="contact" class="bg-[#080C14] border-t border-gold-500/20 pt-16 pb-12 relative overflow-hidden">
      
      {/* Glow Orbs */}
      <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col */}
          <div class="lg:col-span-2 space-y-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-full border-2 border-gold-500 flex items-center justify-center bg-dark-800">
                <span class="font-serif font-black text-xl gold-text-gradient">G</span>
              </div>
              <div>
                <span class="font-serif text-2xl font-bold tracking-wider gold-text-gradient block leading-none">
                  GOLD
                </span>
                <span class="text-[10px] tracking-[0.25em] text-gray-400 font-sans uppercase block mt-1">
                  Photography
                </span>
              </div>
            </div>

            <p class="text-xs text-gray-400 font-light max-w-sm leading-relaxed">
              Award-winning luxury photography studio specializing in high-fashion wedding storytelling, editorial portraits, and exclusive corporate event coverage.
            </p>

            <div class="pt-2">
              <button
                onClick={() => openContactModal()}
                class="px-5 py-2.5 rounded-full text-xs font-semibold text-gold-400 hover:text-white border border-gold-500/30 bg-dark-800/60 hover:bg-gold-500/10 transition-all flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <span>Send Direct Inquiry</span>
              </button>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 class="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4 gold-text-gradient">
              Navigation
            </h4>
            <ul class="space-y-2.5 text-xs text-gray-400">
              <li><a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }} class="hover:text-gold-400 transition-colors">Home</a></li>
              <li><a href="#portfolio" onClick={(e) => { e.preventDefault(); scrollToSection('portfolio'); }} class="hover:text-gold-400 transition-colors">Portfolio Showcase</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} class="hover:text-gold-400 transition-colors">Services & Rates</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} class="hover:text-gold-400 transition-colors">About Us</a></li>
              <li><a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }} class="hover:text-gold-400 transition-colors">Client Reviews</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 class="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4 gold-text-gradient">
              Specializations
            </h4>
            <ul class="space-y-2.5 text-xs text-gray-400">
              <li>Luxury Wedding Stories</li>
              <li>Editorial Studio Portraits</li>
              <li>VIP Gala & Corporate Events</li>
              <li>Commercial & Fashion Lookbooks</li>
              <li>Fine Art Drone Aerials</li>
            </ul>
          </div>

          {/* Connect & CTA */}
          <div>
            <h4 class="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4 gold-text-gradient">
              Reserve A Date
            </h4>
            <p class="text-xs text-gray-400 mb-4">
              Booking dates for the upcoming season are limited. Send your shoot details today.
            </p>
            <button
              onClick={() => openContactModal()}
              class="w-full py-3 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 transition-all shadow-lg"
            >
              Book Photography
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div class="pt-8 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Gold Photography. All rights reserved.</p>
          <p class="text-gray-400">
            Professional Fine Art Photography Studio
          </p>
        </div>

      </div>
    </footer>
  );
};

window.Footer = Footer;
