// ThemeCustomizer Component
const ThemeCustomizer = ({ currentTheme, changeTheme }) => {
  const [panelOpen, setPanelOpen] = React.useState(false);

  const themes = [
    {
      id: 'default',
      name: 'Champagne Gold',
      subtitle: 'Luxury Classic Gold',
      bgHex: '#0B0C10',
      accentHex: '#D4AF37',
      gradient: 'from-[#BF953F] via-[#FCF6BA] to-[#AA771C]'
    },
    {
      id: 'emerald',
      name: 'Royal Emerald',
      subtitle: 'Deep Emerald & Gold',
      bgHex: '#061412',
      accentHex: '#52B788',
      gradient: 'from-[#2D6A4F] via-[#D4AF37] to-[#52B788]'
    },
    {
      id: 'sapphire',
      name: 'Sapphire Midnight',
      subtitle: 'Imperial Navy & Blue',
      bgHex: '#070F1E',
      accentHex: '#38BDF8',
      gradient: 'from-[#0284C7] via-[#38BDF8] to-[#F0F9FF]'
    },
    {
      id: 'rosegold',
      name: 'Rose Gold',
      subtitle: 'Blush Rose & Bronze',
      bgHex: '#140A10',
      accentHex: '#F472B6',
      gradient: 'from-[#E11D48] via-[#F472B6] to-[#FDE047]'
    },
    {
      id: 'platinum',
      name: 'Obsidian Platinum',
      subtitle: 'Sleek Platinum Silver',
      bgHex: '#020617',
      accentHex: '#E2E8F0',
      gradient: 'from-[#94A3B8] via-[#F8FAFC] to-[#64748B]'
    }
  ];

  return (
    <div class="fixed bottom-6 left-6 z-50">
      
      {/* Trigger Floating Button */}
      <button
        onClick={() => setPanelOpen(!panelOpen)}
        class="group flex items-center gap-2 px-4 py-3 rounded-full bg-dark-900/90 backdrop-blur-xl border border-gold-500/40 text-gold-400 hover:text-white shadow-2xl hover:scale-105 transition-all"
        title="Customize Theme Colors"
      >
        <span class="w-4 h-4 rounded-full bg-gradient-to-r from-gold-400 via-emerald-400 to-rose-400 animate-spin" style={{ animationDuration: '8s' }}></span>
        <span class="text-xs font-bold uppercase tracking-wider hidden sm:inline">
          Theme Palette
        </span>
      </button>

      {/* Floating Theme Options Drawer */}
      {panelOpen && (
        <div class="absolute bottom-16 left-0 w-72 bg-dark-900/95 backdrop-blur-2xl border border-gold-500/40 rounded-3xl p-5 shadow-2xl animate-fade-in space-y-4">
          
          <div class="flex items-center justify-between border-b border-gray-800 pb-3">
            <div>
              <h4 class="font-serif text-sm font-bold text-white">SELECT THEME PALETTE</h4>
              <p class="text-[10px] text-gray-400">Instantly switch website colors</p>
            </div>
            <button
              onClick={() => setPanelOpen(false)}
              class="text-gray-400 hover:text-white p-1"
            >
              ✕
            </button>
          </div>

          <div class="space-y-2.5">
            {themes.map((th) => (
              <button
                key={th.id}
                onClick={() => {
                  changeTheme(th.id);
                  setPanelOpen(false);
                }}
                class={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
                  currentTheme === th.id
                    ? 'border-gold-500 bg-gold-500/10 shadow-lg scale-[1.02]'
                    : 'border-gray-800 bg-dark-800/60 hover:border-gray-700 hover:bg-dark-800'
                }`}
              >
                <div class="flex items-center gap-3">
                  {/* Swatch Circle */}
                  <div
                    class={`w-7 h-7 rounded-full bg-gradient-to-tr ${th.gradient} border border-white/20 shadow-md flex items-center justify-center`}
                  >
                    {currentTheme === th.id && (
                      <span class="w-2 h-2 rounded-full bg-black"></span>
                    )}
                  </div>
                  <div>
                    <p class="text-xs font-bold text-white">{th.name}</p>
                    <p class="text-[10px] text-gray-400">{th.subtitle}</p>
                  </div>
                </div>

                {currentTheme === th.id && (
                  <span class="text-[10px] uppercase font-bold text-gold-400 px-2 py-0.5 rounded-full bg-dark-900 border border-gold-500/30">
                    Active
                  </span>
                )}
              </button>
            ))}
          </div>

        </div>
      )}

    </div>
  );
};

window.ThemeCustomizer = ThemeCustomizer;
