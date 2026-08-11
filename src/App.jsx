// Main React App Entry
const App = () => {
  const [activeSection, setActiveSection] = React.useState('hero');
  const [contactModalOpen, setContactModalOpen] = React.useState(false);
  const [selectedPackage, setSelectedPackage] = React.useState('');
  const [currentTheme, setCurrentTheme] = React.useState('default');

  React.useEffect(() => {
    const savedTheme = localStorage.getItem('gold_photography_theme') || 'default';
    changeTheme(savedTheme);
  }, []);

  const changeTheme = (themeId) => {
    setCurrentTheme(themeId);
    localStorage.setItem('gold_photography_theme', themeId);
    if (themeId === 'default') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', themeId);
    }
  };

  const openContactModal = (options = {}) => {
    if (options.package) {
      setSelectedPackage(options.package);
    } else {
      setSelectedPackage('');
    }
    setContactModalOpen(true);
  };

  const closeContactModal = () => {
    setContactModalOpen(false);
  };

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div class="min-h-screen bg-[#0E131F] text-gray-100 selection:bg-gold-500 selection:text-black">
      
      {/* Navigation Bar */}
      <window.Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        openContactModal={openContactModal}
      />

      {/* Hero Section */}
      <window.Hero
        openContactModal={openContactModal}
        scrollToSection={scrollToSection}
      />

      {/* Portfolio Showcase */}
      <window.Portfolio
        openContactModal={openContactModal}
      />

      {/* Services & Rates */}
      <window.ServicesPricing
        openContactModal={openContactModal}
      />

      {/* About Photographer & Gear */}
      <window.About
        openContactModal={openContactModal}
      />

      {/* Client Reviews */}
      <window.Testimonials />

      {/* FAQ Accordion */}
      <window.FAQ />

      {/* Footer */}
      <window.Footer
        openContactModal={openContactModal}
        scrollToSection={scrollToSection}
      />

      {/* Interactive Theme Palette Switcher */}
      <window.ThemeCustomizer
        currentTheme={currentTheme}
        changeTheme={changeTheme}
      />

      {/* Contact & Shoot Booking Modal */}
      <window.ContactModal
        isOpen={contactModalOpen}
        onClose={closeContactModal}
        initialPackage={selectedPackage}
      />

    </div>
  );
};

// Render App
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
