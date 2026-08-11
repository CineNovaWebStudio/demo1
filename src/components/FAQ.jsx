// FAQ Component
const FAQ = () => {
  const [openIndex, setOpenIndex] = React.useState(0);

  const faqs = [
    {
      q: 'What is the turnaround time for photo delivery?',
      a: 'For signature portraits and headshots, full retouched galleries are delivered within 5 business days. For weddings and major events, you will receive a 20-photo sneak peek within 48 hours, and your full master color-graded gallery within 3 weeks.'
    },
    {
      q: 'Do you deliver RAW unedited camera files?',
      a: 'We take great pride in our signature fine-art color grading and skin retouching. RAW files represent incomplete work; therefore, we only deliver fully edited, high-resolution JPEG files with full print rights.'
    },
    {
      q: 'Are Siddharth and the team available for destination travel?',
      a: 'Absolutely! We frequently shoot weddings and commercials across Europe, Asia, the Caribbean, and nationwide across North America. Travel fees are transparently itemized in custom quotes.'
    },
    {
      q: 'How do we reserve our photo shoot date?',
      a: 'To lock in your date on our calendar, a 30% non-refundable retainer deposit and signed digital agreement are required. The remaining balance is due 7 days prior to the shoot date.'
    },
    {
      q: 'What happens if we need to reschedule due to bad weather?',
      a: 'For outdoor portraits or landscapes, we monitor weather forecasts closely. If extreme weather occurs, we will reschedule your outdoor session to the earliest available backup date at no additional charge.'
    }
  ];

  return (
    <section id="faq" class="py-24 bg-dark-800 relative border-t border-gold-500/10">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div class="text-center max-w-3xl mx-auto mb-16">
          <span class="text-xs uppercase tracking-[0.3em] font-semibold text-gold-400">
            Got Questions? We Have Answers
          </span>
          <h2 class="font-serif text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-4">
            FREQUENTLY ASKED <span class="gold-text-gradient">QUESTIONS</span>
          </h2>
          <div class="w-16 h-1 bg-gradient-to-r from-gold-400 to-gold-600 mx-auto rounded-full mb-6"></div>
          <p class="text-gray-400 font-light text-sm sm:text-base">
            Everything you need to know about booking, delivery, and shoot day preparations.
          </p>
        </div>

        {/* Accordion */}
        <div class="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              class="glass-panel rounded-2xl overflow-hidden border border-gold-500/20 transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                class="w-full p-6 text-left flex items-center justify-between gap-4 font-serif text-base sm:text-lg font-bold text-white hover:text-gold-400 transition-colors"
              >
                <span>{faq.q}</span>
                <span class="p-2 rounded-full bg-dark-900 text-gold-400 flex-shrink-0">
                  {openIndex === index ? (
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"/></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                  )}
                </span>
              </button>

              {openIndex === index && (
                <div class="px-6 pb-6 pt-0 text-sm text-gray-300 font-light leading-relaxed border-t border-gray-800/60 mt-1">
                  <p class="pt-4">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

window.FAQ = FAQ;
