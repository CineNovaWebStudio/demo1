// BeforeAfterSlider Component
const BeforeAfterSlider = () => {
  const [sliderPosition, setSliderPosition] = React.useState(50);
  const [isDragging, setIsDragging] = React.useState(false);
  const containerRef = React.useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <section id="retouching" class="py-24 bg-dark-800 relative border-y border-gold-500/10 overflow-hidden">
      
      {/* Glow Orbs */}
      <div class="absolute top-0 left-1/3 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div class="text-center max-w-3xl mx-auto mb-16">
          <span class="text-xs uppercase tracking-[0.3em] font-semibold text-gold-400">
            Master Retouching & Color Grading
          </span>
          <h2 class="font-serif text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-4">
            THE GOLD <span class="gold-text-gradient">DIFFERENCE</span>
          </h2>
          <div class="w-16 h-1 bg-gradient-to-r from-gold-400 to-gold-600 mx-auto rounded-full mb-6"></div>
          <p class="text-gray-400 font-light text-sm sm:text-base">
            Drag the interactive slider to see how our proprietary color science and magazine-grade skin retouching transform raw photos into masterworks.
          </p>
        </div>

        {/* Slider Box */}
        <div class="max-w-4xl mx-auto">
          <div
            ref={containerRef}
            class="ba-container aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden glass-panel border border-gold-500/30 shadow-2xl relative cursor-ew-resize select-none"
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            
            {/* AFTER Image (Background Layer) */}
            <img
              src="images/portrait_editorial.png"
              alt="After Professional Gold Retouching"
              class="absolute inset-0 w-full h-full object-cover filter brightness-105 contrast-105"
            />
            <span class="absolute top-4 right-4 z-10 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gold-500 text-black shadow-lg">
              After: Gold Master Edition
            </span>

            {/* BEFORE Image (Clipped Overlay Layer) */}
            <div
              class="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src="images/portrait_editorial.png"
                alt="Before RAW Camera Capture"
                class="absolute inset-0 w-full h-full object-cover filter saturate-50 brightness-75 contrast-90 grayscale-[30%]"
                style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
              />
              <span class="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-dark-900/90 text-gray-300 border border-gray-700">
                Before: RAW Unedited
              </span>
            </div>

            {/* Slider Divider Handle Line */}
            <div
              class="ba-slider-handle"
              style={{ left: `${sliderPosition}%` }}
            ></div>

          </div>

          {/* Slider Instruction Note */}
          <div class="flex items-center justify-between text-xs text-gray-400 mt-4 px-2">
            <span class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-gray-500"></span>
              Slide left to reveal polished skin & vibrant warm light
            </span>
            <span class="hidden sm:inline font-mono text-[11px] text-gold-400">
              Interactive 1:1 Split View
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};

window.BeforeAfterSlider = BeforeAfterSlider;
