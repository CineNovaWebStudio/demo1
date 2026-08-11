// Testimonials Component
const Testimonials = () => {
  const reviews = [
    {
      name: 'Victoria & Alexander Sterling',
      event: 'Tuscany Destination Wedding',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      text: 'Siddharth captured our wedding with such grace and artistry. Looking through our album feels like reliving a dream. Gold Photography is worth every single penny.'
    },
    {
      name: 'Marcus Vance',
      event: 'Executive Editorial Portrait',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      text: 'As a corporate founder, I needed headshots that balanced authority with warmth. Siddharth’s lighting precision and gold color grade exceeded my highest expectations.'
    },
    {
      name: 'Elena Rostova',
      event: 'High-Fashion Gala Coverage',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      text: 'The turn-around time was insanely fast, and the press images captured the exact vibrant energy of our gala. Siddharth is our permanent go-to photographer!'
    }
  ];

  return (
    <section id="testimonials" class="py-24 bg-[#0B0C10] relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div class="text-center max-w-3xl mx-auto mb-16">
          <span class="text-xs uppercase tracking-[0.3em] font-semibold text-gold-400">
            Client Words & Appreciation
          </span>
          <h2 class="font-serif text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-4">
            REVIEWS & <span class="gold-text-gradient">TESTIMONIALS</span>
          </h2>
          <div class="w-16 h-1 bg-gradient-to-r from-gold-400 to-gold-600 mx-auto rounded-full mb-6"></div>
          <p class="text-gray-400 font-light text-sm sm:text-base">
            Read what our couples, editorial clients, and event organizers say about working with Gold Photography.
          </p>
        </div>

        {/* Reviews Grid */}
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <div
              key={i}
              class="glass-panel p-8 rounded-3xl border border-gold-500/20 flex flex-col justify-between glass-panel-hover"
            >
              <div>
                {/* 5-Star Rating */}
                <div class="flex items-center gap-1 text-gold-400 mb-6">
                  {[...Array(rev.rating)].map((_, rIndex) => (
                    <svg key={rIndex} xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 fill-gold-400 text-gold-400" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  ))}
                </div>

                <p class="text-gray-300 font-light text-sm italic mb-8 leading-relaxed">
                  "{rev.text}"
                </p>
              </div>

              {/* Client Info */}
              <div class="flex items-center gap-4 pt-6 border-t border-gray-800">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  class="w-12 h-12 rounded-full object-cover border-2 border-gold-500/40"
                />
                <div>
                  <h4 class="font-serif font-bold text-white text-sm">{rev.name}</h4>
                  <p class="text-xs text-gold-400 mt-0.5">{rev.event}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

window.Testimonials = Testimonials;
