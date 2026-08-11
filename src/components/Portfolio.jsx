// Portfolio Component with Lightbox
const Portfolio = ({ openContactModal }) => {
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [selectedPhoto, setSelectedPhoto] = React.useState(null);

  const categories = [
    'All',
    'Royal Weddings',
    'Pre-Wedding',
    'Haldi & Mehendi',
    'Sangeet & Reception',
    'Fashion & Portraits'
  ];

  const photos = [
    {
      id: 1,
      title: 'Regal Varmala Vows',
      category: 'Royal Weddings',
      image: 'images/indian_wedding.png',
      location: 'Udaipur City Palace Courtyard',
      camera: 'Sony Alpha A1',
      lens: 'FE 85mm f/1.4 GM',
      shutter: '1/2000s',
      aperture: 'f/1.4',
      iso: '100',
      description: 'Royal couple exchanging floral varmala garlands under golden hour palace flare.'
    },
    {
      id: 2,
      title: 'Lake Palace Sunset Romance',
      category: 'Pre-Wedding',
      image: 'images/pre_wedding.png',
      location: 'Jaipur Fort Lake Palace',
      camera: 'Sony Alpha A7R V',
      lens: 'FE 24-70mm f/2.8 GM II',
      shutter: '1/1000s',
      aperture: 'f/2.8',
      iso: '100',
      description: 'Cinematic pre-wedding romance framed against historic fort ramparts.'
    },
    {
      id: 3,
      title: 'Turmeric Marigold Haldi Splash',
      category: 'Haldi & Mehendi',
      image: 'images/haldi_ceremony.png',
      location: 'Heritage Royal Gardens',
      camera: 'Sony Alpha A9 II',
      lens: 'FE 50mm f/1.2 GM',
      shutter: '1/3200s',
      aperture: 'f/1.8',
      iso: '200',
      description: 'Candid joy as family splashes yellow marigold petals and holy haldi paste.'
    },
    {
      id: 4,
      title: 'Bridal Henna Intricacy',
      category: 'Haldi & Mehendi',
      image: 'images/mehendi_ceremony.png',
      location: 'Royal Courtyard Suite',
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 80mm f/1.9',
      shutter: '1/500s',
      aperture: 'f/2.0',
      iso: '64',
      description: 'Fine-art macro portrait capturing intricate bridal mehendi details and floral jewelry.'
    },
    {
      id: 5,
      title: 'Pyrotechnic Sangeet Stage Dance',
      category: 'Sangeet & Reception',
      image: 'images/sangeet_dance.png',
      location: 'Grand Oberoi Ballroom',
      camera: 'Sony Alpha A1',
      lens: 'FE 135mm f/1.8 GM',
      shutter: '1/1000s',
      aperture: 'f/1.8',
      iso: '800',
      description: 'High-energy dance performance surrounded by cold sparkler fireworks.'
    },
    {
      id: 6,
      title: 'Grand Royal Reception Gala',
      category: 'Sangeet & Reception',
      image: 'images/royal_reception.png',
      location: 'Taj Mahal Palace Gala Stage',
      camera: 'Sony Alpha A1',
      lens: 'FE 16-35mm f/2.8 GM',
      shutter: '1/250s',
      aperture: 'f/2.8',
      iso: '400',
      description: 'Grand entry under crystal chandeliers and grand floral canopy.'
    },
    {
      id: 7,
      title: 'Vogue Gold Studio Editorial',
      category: 'Fashion & Portraits',
      image: 'images/portrait_editorial.png',
      location: 'Manhattan Studio Loft',
      camera: 'Leica SL2-S',
      lens: 'Summilux 50mm f/1.4',
      shutter: '1/500s',
      aperture: 'f/2.0',
      iso: '64',
      description: 'High-contrast fashion portrait with golden rim lighting.'
    },
    {
      id: 8,
      title: 'Alpine Destination Pre-Wedding',
      category: 'Pre-Wedding',
      image: 'images/landscape_golden.png',
      location: 'Swiss Alps Lake Shoot',
      camera: 'Sony Alpha A7R V',
      lens: 'FE 24-70mm f/2.8 GM II',
      shutter: '1/60s',
      aperture: 'f/11',
      iso: '100',
      description: 'Destination pre-wedding landscape framed by dramatic golden hour peaks.'
    },
    {
      id: 9,
      title: 'Fine Art Horology Commercial',
      category: 'Fashion & Portraits',
      image: 'images/commercial_studio.png',
      location: 'Studio Loft 4',
      camera: 'Hasselblad H6D-100c',
      lens: 'HC 120mm Macro',
      shutter: '1/125s',
      aperture: 'f/16',
      iso: '50',
      description: 'Commercial macro luxury watch shoot on dark marble with gold accents.'
    }
  ];

  const filteredPhotos = activeCategory === 'All' 
    ? photos 
    : photos.filter(p => p.category === activeCategory);

  const navigatePhoto = (direction) => {
    if (!selectedPhoto) return;
    const currentIndex = photos.findIndex(p => p.id === selectedPhoto.id);
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % photos.length;
    } else {
      nextIndex = (currentIndex - 1 + photos.length) % photos.length;
    }
    setSelectedPhoto(photos[nextIndex]);
  };

  return (
    <section id="portfolio" class="py-24 bg-[#0E131F] relative">
      
      {/* Background Subtle Accent */}
      <div class="absolute top-1/2 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div class="text-center max-w-3xl mx-auto mb-16">
          <span class="text-xs uppercase tracking-[0.3em] font-semibold text-gold-400">
            Curated Indian Wedding & Ritual Portfolio
          </span>
          <h2 class="font-serif text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-4">
            ROYAL RITUALS & <span class="gold-text-gradient">GALLERY</span>
          </h2>
          <div class="w-16 h-1 bg-gradient-to-r from-gold-400 to-gold-600 mx-auto rounded-full mb-6"></div>
          <p class="text-gray-400 font-light text-sm sm:text-base">
            Explore our work across Royal Weddings, Pre-Weddings, Haldi, Mehendi, Sangeet & Receptions.
          </p>
        </div>

        {/* Category Filters */}
        <div class="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              class={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-black shadow-lg shadow-gold-500/20 scale-105'
                  : 'bg-dark-800 text-gray-400 hover:text-white hover:bg-dark-700 border border-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              class="group relative rounded-2xl overflow-hidden glass-panel cursor-pointer glass-panel-hover"
            >
              <div class="aspect-[4/3] w-full overflow-hidden bg-dark-900">
                <img
                  src={photo.image}
                  alt={photo.title}
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-90 group-hover:brightness-100"
                />
              </div>

              {/* Hover Overlay */}
              <div class="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                <span class="text-[10px] uppercase tracking-widest text-gold-400 font-bold mb-1">
                  {photo.category} • {photo.location}
                </span>
                <h3 class="font-serif text-xl font-bold text-white mb-2">
                  {photo.title}
                </h3>
                <div class="flex items-center gap-3 text-xs text-gray-300">
                  <span class="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-gold-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                    {photo.shutter}
                  </span>
                  <span>•</span>
                  <span>{photo.aperture}</span>
                  <span>•</span>
                  <span>ISO {photo.iso}</span>
                </div>
              </div>

              {/* Tag Badge */}
              <div class="absolute top-4 left-4 z-10">
                <span class="px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider bg-dark-900/80 backdrop-blur-md text-gold-400 border border-gold-500/30">
                  {photo.category}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in">
          
          {/* Close Button */}
          <button
            onClick={() => setSelectedPhoto(null)}
            class="absolute top-6 right-6 z-50 p-3 rounded-full bg-dark-800 text-gray-300 hover:text-gold-400 border border-gray-700 transition-colors"
            aria-label="Close Lightbox"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={() => navigatePhoto('prev')}
            class="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-dark-800/80 text-gold-400 hover:bg-gold-500 hover:text-black border border-gold-500/30 transition-all"
            aria-label="Previous Photo"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
          </button>

          <button
            onClick={() => navigatePhoto('next')}
            class="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-dark-800/80 text-gold-400 hover:bg-gold-500 hover:text-black border border-gold-500/30 transition-all"
            aria-label="Next Photo"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          </button>

          {/* Main Modal Container */}
          <div class="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-3 gap-6 bg-dark-900 border border-gold-500/30 rounded-3xl overflow-hidden shadow-2xl">
            
            {/* Image Preview Area */}
            <div class="lg:col-span-2 relative bg-black flex items-center justify-center p-2 min-h-[400px] max-h-[75vh]">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                class="max-w-full max-h-[70vh] object-contain rounded-xl"
              />
            </div>

            {/* EXIF Data & Metadata Sidebar */}
            <div class="p-6 lg:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-gray-800">
              <div>
                <span class="text-xs uppercase font-bold tracking-widest text-gold-400">
                  {selectedPhoto.category} • {selectedPhoto.location}
                </span>
                <h3 class="font-serif text-2xl font-bold text-white mt-1 mb-3">
                  {selectedPhoto.title}
                </h3>
                <p class="text-sm text-gray-300 font-light mb-6 leading-relaxed">
                  {selectedPhoto.description}
                </p>

                {/* Technical EXIF Info Box */}
                <div class="glass-panel p-4 rounded-xl space-y-2 mb-6 text-xs">
                  <p class="font-semibold text-gold-400 uppercase tracking-wider text-[10px] mb-2">Technical Camera EXIF</p>
                  <div class="flex justify-between text-gray-300">
                    <span class="text-gray-500">Camera Body:</span>
                    <span class="font-medium">{selectedPhoto.camera}</span>
                  </div>
                  <div class="flex justify-between text-gray-300">
                    <span class="text-gray-500">Lens Prime:</span>
                    <span class="font-medium">{selectedPhoto.lens}</span>
                  </div>
                  <div class="flex justify-between text-gray-300">
                    <span class="text-gray-500">Shutter Speed:</span>
                    <span class="font-medium">{selectedPhoto.shutter}</span>
                  </div>
                  <div class="flex justify-between text-gray-300">
                    <span class="text-gray-500">Aperture:</span>
                    <span class="font-medium">{selectedPhoto.aperture}</span>
                  </div>
                  <div class="flex justify-between text-gray-300">
                    <span class="text-gray-500">ISO Sensitivity:</span>
                    <span class="font-medium">{selectedPhoto.iso}</span>
                  </div>
                </div>
              </div>

              {/* Modal CTA */}
              <div class="space-y-3">
                <button
                  onClick={() => {
                    setSelectedPhoto(null);
                    openContactModal({ package: selectedPhoto.category });
                  }}
                  class="w-full py-3 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 transition-all shadow-lg"
                >
                  Book Shoot For This Ritual
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

    </section>
  );
};

window.Portfolio = Portfolio;
