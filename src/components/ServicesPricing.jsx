// ServicesPricing Component with INR (₹) / USD ($) Currency Support
const ServicesPricing = ({ openContactModal }) => {
  const [currency, setCurrency] = React.useState('INR'); // 'INR' or 'USD'
  const [selectedAddons, setSelectedAddons] = React.useState({
    drone: false,
    secondPhotographer: false,
    expressDelivery: false,
    fineArtAlbum: false
  });

  const packages = [
    {
      id: 'wedding',
      name: 'Grand Royal Wedding',
      priceINR: '₹1,85,000',
      priceUSD: '$2,450',
      subtitle: 'Complete 3-Day Wedding: Haldi, Mehendi, Sangeet & Main Vows',
      popular: true,
      features: [
        'Full 3-Day Event Coverage',
        'Haldi, Mehendi & Sangeet Rituals',
        '400+ Master Color-Graded Photos',
        '30 Magazine-Grade Retouched Portraits',
        'Private Online Gallery (5 Years)',
        'Pre-Wedding Shoot Included',
        'Handcrafted Canvera Album (40 Pages)',
        '7-Day Teaser Delivery'
      ],
      cta: 'Book Grand Wedding'
    },
    {
      id: 'prewedding',
      name: 'Pre-Wedding & Engagement',
      priceINR: '₹45,000',
      priceUSD: '$600',
      subtitle: 'Scenic location shoot, fort/palace romance',
      popular: false,
      features: [
        'Full Day Outdoor Location Shoot',
        'Up to 3 Outfit Changes',
        '75 High-Resolution Retouched Photos',
        'Cinematic Drone Aerial Shots',
        'Reels / Teaser Short Video',
        'Full Personal & Print Rights',
        '5-Day Fast Delivery'
      ],
      cta: 'Book Pre-Wedding'
    },
    {
      id: 'haldimehendi',
      name: 'Haldi & Mehendi Rituals',
      priceINR: '₹65,000',
      priceUSD: '$850',
      subtitle: 'Festive marigold, henna art & ritual candids',
      popular: false,
      features: [
        'Haldi & Mehendi Combined Coverage',
        '200+ Color-Graded Ritual Photos',
        'Bridal Henna Macro Detail Portraits',
        'Candid Family & Guests Moments',
        'Rapid Next-Day Social Teaser',
        'Online Download Portal',
        'High-Resolution Deliverables'
      ],
      cta: 'Book Ritual Package'
    },
    {
      id: 'sangeet',
      name: 'Sangeet & Reception Gala',
      priceINR: '₹85,000',
      priceUSD: '$1,100',
      subtitle: 'Stage performances, sparkles & royal entry',
      popular: false,
      features: [
        'Full Evening Sangeet & Reception',
        'Stage Dance & Performance Shooting',
        'Pyrotechnic & Sparkler Entry Shots',
        '250+ High-Resolution Photos',
        'Guest Photo Station Access',
        'Commercial & Print Licensing',
        '5-Day Delivery'
      ],
      cta: 'Book Reception Gala'
    }
  ];

  const addonsList = [
    { id: 'drone', label: 'Cinematic Drone Aerials', priceINR: 15000, priceUSD: 200 },
    { id: 'secondPhotographer', label: 'Second Senior Lead Photographer', priceINR: 25000, priceUSD: 320 },
    { id: 'expressDelivery', label: '48-Hour Rush Teaser Delivery', priceINR: 10000, priceUSD: 130 },
    { id: 'fineArtAlbum', label: 'Handcrafted Canvera Photo Album', priceINR: 20000, priceUSD: 260 }
  ];

  const toggleAddon = (id) => {
    setSelectedAddons(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const calculatedAddonTotalINR = addonsList.reduce((acc, curr) => {
    return selectedAddons[curr.id] ? acc + curr.priceINR : acc;
  }, 0);

  const calculatedAddonTotalUSD = addonsList.reduce((acc, curr) => {
    return selectedAddons[curr.id] ? acc + curr.priceUSD : acc;
  }, 0);

  return (
    <section id="services" class="py-24 bg-[#0E131F] relative">
      
      {/* Background Orbs */}
      <div class="absolute bottom-10 left-10 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div class="text-center max-w-3xl mx-auto mb-12">
          <span class="text-xs uppercase tracking-[0.3em] font-semibold text-gold-400">
            Transparent Pricing & Ritual Investment
          </span>
          <h2 class="font-serif text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-4">
            PACKAGES & <span class="gold-text-gradient">PRICING</span>
          </h2>
          <div class="w-16 h-1 bg-gradient-to-r from-gold-400 to-gold-600 mx-auto rounded-full mb-6"></div>
          <p class="text-gray-400 font-light text-sm sm:text-base">
            All-inclusive packages tailored for Indian Weddings, Pre-Weddings, Haldi, Mehendi, Sangeet & Receptions.
          </p>

          {/* Currency Toggle Switcher */}
          <div class="inline-flex items-center gap-2 p-1.5 rounded-full bg-dark-900 border border-gold-500/30 mt-6">
            <button
              onClick={() => setCurrency('INR')}
              class={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                currency === 'INR'
                  ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              🇮🇳 INR (₹)
            </button>
            <button
              onClick={() => setCurrency('USD')}
              class={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                currency === 'USD'
                  ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              🌐 USD ($)
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              class={`rounded-3xl glass-panel p-8 flex flex-col justify-between relative transition-all duration-300 ${
                pkg.popular
                  ? 'border-2 border-gold-500 bg-gradient-to-b from-gold-500/10 via-dark-800 to-dark-900 shadow-2xl scale-105 z-10'
                  : 'hover:border-gold-500/40 hover:-translate-y-1'
              }`}
            >
              {pkg.popular && (
                <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold-400 to-gold-600 text-black px-4 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest shadow-md">
                  Most Requested
                </div>
              )}

              <div>
                <h3 class="font-serif text-xl font-bold text-white mb-1">
                  {pkg.name}
                </h3>
                <p class="text-xs text-gray-400 font-light mb-6">
                  {pkg.subtitle}
                </p>

                <div class="mb-6 border-b border-gray-800 pb-6">
                  <span class="font-serif text-3xl font-extrabold gold-text-gradient">
                    {currency === 'INR' ? pkg.priceINR : pkg.priceUSD}
                  </span>
                  <span class="text-xs text-gray-500 block mt-1">starting investment</span>
                </div>

                {/* Feature Bullet Points */}
                <ul class="space-y-3 mb-8 text-xs text-gray-300">
                  {pkg.features.map((feat, i) => (
                    <li key={i} class="flex items-center gap-2.5">
                      <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-gold-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => openContactModal({ package: `${pkg.name} (${currency === 'INR' ? pkg.priceINR : pkg.priceUSD})` })}
                class={`w-full py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-black hover:from-gold-300 hover:to-gold-500 shadow-lg'
                    : 'bg-dark-800 text-gold-400 hover:bg-gold-500 hover:text-black border border-gold-500/30'
                }`}
              >
                {pkg.cta}
              </button>

            </div>
          ))}
        </div>

        {/* Addons & Custom Estimator Box */}
        <div class="glass-panel p-8 rounded-3xl border border-gold-500/20 max-w-4xl mx-auto">
          <div class="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
            <div>
              <h3 class="font-serif text-xl font-bold text-white">
                RITUAL ADD-ONS & CUSTOMIZATIONS
              </h3>
              <p class="text-xs text-gray-400 mt-1">
                Select custom add-on options to calculate total package investment.
              </p>
            </div>
            {((currency === 'INR' && calculatedAddonTotalINR > 0) || (currency === 'USD' && calculatedAddonTotalUSD > 0)) && (
              <div class="text-right bg-dark-900/80 px-4 py-2 rounded-2xl border border-gold-500/30">
                <span class="text-[10px] uppercase text-gray-400 block">Add-ons Subtotal</span>
                <span class="font-serif text-xl font-bold gold-text-gradient">
                  +{currency === 'INR' ? `₹${calculatedAddonTotalINR.toLocaleString()}` : `$${calculatedAddonTotalUSD}`}
                </span>
              </div>
            )}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {addonsList.map((addon) => (
              <label
                key={addon.id}
                class={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedAddons[addon.id]
                    ? 'border-gold-500 bg-gold-500/10 text-white'
                    : 'border-gray-800 bg-dark-800/50 text-gray-400 hover:border-gray-700'
                }`}
              >
                <div class="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={selectedAddons[addon.id]}
                    onChange={() => toggleAddon(addon.id)}
                    class="w-4 h-4 accent-gold-500 rounded"
                  />
                  <span class="text-xs font-medium text-gray-200">{addon.label}</span>
                </div>
                <span class="text-xs font-semibold text-gold-400">
                  +{currency === 'INR' ? `₹${addon.priceINR.toLocaleString()}` : `$${addon.priceUSD}`}
                </span>
              </label>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

window.ServicesPricing = ServicesPricing;
