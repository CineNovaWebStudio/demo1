// Navbar Component
const Navbar = ({ activeSection, setActiveSection, openContactModal }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'services', label: 'Services & Pricing' },
    { id: 'about', label: 'About' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'faq', label: 'FAQ' },
  ];

  const scrollToSection = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header class={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#0E131F]/90 backdrop-blur-md py-4 border-b border-gold-500/20 shadow-2xl' : 'bg-transparent py-6'
    }`}>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between">
          
          {/* Logo */}
          <a 
            href="#hero" 
            onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}
            class="flex items-center space-x-3 group"
          >
            <div class="w-10 h-10 rounded-full border-2 border-gold-500 flex items-center justify-center bg-dark-800 shadow-md group-hover:scale-105 transition-transform">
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
          </a>

          {/* Desktop Navigation */}
          <nav class="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}
                class={`text-sm font-medium transition-colors hover:text-gold-400 relative py-1 ${
                  activeSection === link.id ? 'text-gold-400 font-semibold' : 'text-gray-300'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span class="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent"></span>
                )}
              </a>
            ))}
          </nav>

          {/* Action CTA */}
          <div class="hidden lg:flex items-center space-x-4">
            <button
              onClick={() => openContactModal()}
              class="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-500 hover:to-gold-700 transition-all shadow-lg hover:shadow-gold-500/20 hover:scale-105 active:scale-95"
            >
              Book Session
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div class="lg:hidden flex items-center gap-3">
            <button
              onClick={() => openContactModal()}
              class="px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase text-black bg-gold-500"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              class="p-2 rounded-lg bg-dark-800 text-gray-300 hover:text-gold-400 border border-gray-800"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div class="lg:hidden bg-[#0E131F]/95 backdrop-blur-xl border-b border-gold-500/20 px-4 pt-4 pb-6 space-y-3 animate-fade-in">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}
              class={`block px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                activeSection === link.id ? 'bg-gold-500/10 text-gold-400 border border-gold-500/30' : 'text-gray-300 hover:bg-dark-800 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div class="pt-2 border-t border-gray-800">
            <button
              onClick={() => { setMobileMenuOpen(false); openContactModal(); }}
              class="w-full mt-2 py-3 rounded-xl text-center font-bold text-black uppercase tracking-wider bg-gold-500"
            >
              Book Photography Session
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

window.Navbar = Navbar;
