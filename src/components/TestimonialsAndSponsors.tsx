import { Star, Quote, Award, CheckCircle } from 'lucide-react';
import { Testimonial, SponsorLogo } from '../types';

export default function TestimonialsAndSponsors() {
  const testimonials: Testimonial[] = [
    {
      id: 'test-1',
      name: 'Ali Reza S.',
      role: 'Global Sponsor (IT Engineer)',
      location: 'Dearborn, MI, USA',
      feedback: 'The level of reporting, financial integrity, and Ayatollah Sistani\'s official Khums receipt delivery is incredible. I can track exactly which student seat my monthly $30 supports at the Imam Sadiq Academy.',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 'test-2',
      name: 'Amina Fadhil',
      role: 'Beneficiary (Mother of 3 Orphans)',
      location: 'Najaf al-Ashraf, Iraq',
      feedback: 'Noor Al Masoomeen has been our sanctuary. Since my husband passed away, they have provided monthly food ration boxes, free schooling books, and covered my youngest daughter\'s cardiac treatment at the clinic.',
      imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 'test-3',
      name: 'Uncle Murtadha Hasan',
      role: 'Beneficiary (Cataract Patient)',
      location: 'Karbala Governorate, Iraq',
      feedback: 'I had lost hope of working or seeing clearly again due to advanced cataracts. Zainabiyah surgeons operated on me completely free of charge. Today, my vision is fully restored, and I can support my grandchildren.',
      imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
    }
  ];

  const partners: SponsorLogo[] = [
    { id: 'part-1', name: 'Al-Kisa Global Foundation', logoUrl: 'الكساء' },
    { id: 'part-2', name: 'Zainabiyah Charitable Trust', logoUrl: 'زينبية' },
    { id: 'part-3', name: 'Imam Sajjad Clinic Network', logoUrl: 'سجاد' },
    { id: 'part-4', name: 'Masoomeen Orphan Relief', logoUrl: 'معصومين' },
    { id: 'part-5', name: 'Hussaini Humanitarian Alliance', logoUrl: 'حسيني' }
  ];

  return (
    <section id="testimonials-sponsors-section" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Testimonials Block */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-emerald-700 font-serif font-bold text-sm tracking-widest uppercase">
              Voices of Gratitude & Trust
            </span>
            <h3 className="text-2xl md:text-3xl font-serif font-black text-stone-900 mt-2">
              Our Community Testimonials
            </h3>
            <p className="mt-3 text-sm text-stone-600">
              Read real-life reflections from both the generous sponsors financing our welfare campaigns and the families receiving relief on the ground.
            </p>
          </div>

          <div id="testimonials-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {testimonials.map((t) => (
              <div
                key={t.id}
                id={`testimonial-${t.id}`}
                className="bg-stone-50 border border-stone-200/50 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-xs hover:shadow-md transition-all relative"
              >
                <div>
                  {/* Floating Quote icon */}
                  <div className="absolute top-6 right-6 text-emerald-600/10">
                    <Quote className="w-10 h-10 fill-emerald-600/5" />
                  </div>

                  <div className="flex items-center space-x-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    ))}
                  </div>

                  <p className="text-stone-600 text-xs md:text-sm leading-relaxed mb-6 italic">
                    "{t.feedback}"
                  </p>
                </div>

                <div className="flex items-center space-x-3 pt-4 border-t border-stone-200/50">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-stone-200 flex-shrink-0">
                    <img
                      src={t.imageUrl}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h5 className="text-xs font-serif font-bold text-stone-900 leading-none">
                      {t.name}
                    </h5>
                    <p className="text-[10px] text-emerald-800 font-semibold mt-1">
                      {t.role}
                    </p>
                    <p className="text-[9px] text-stone-400 font-sans">
                      {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sponsors / Partner Logos Block */}
        <div id="sponsors-block" className="pt-16 border-t border-stone-200/60 text-center">
          <div className="max-w-xl mx-auto mb-10">
            <h4 className="text-xs font-sans font-bold text-stone-500 uppercase tracking-widest flex items-center justify-center">
              <Award className="w-4 h-4 text-emerald-700 mr-2" />
              Sponsoring Networks & Institutional Partners
            </h4>
            <p className="text-[11px] text-stone-500 mt-1 leading-normal">
              We collaborate with premier global foundations to ensure high efficiency, ground operations safety, and logistical compliance.
            </p>
          </div>

          <div id="partners-flex" className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {partners.map((partner) => (
              <div
                key={partner.id}
                id={`partner-logo-${partner.id}`}
                className="flex items-center space-x-2 bg-stone-50 border border-stone-200/60 rounded-2xl px-5 py-3 hover:bg-white hover:border-emerald-300 transition-all cursor-default"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-600/10 to-teal-800/10 text-emerald-800 font-serif font-black flex items-center justify-center text-xs">
                  {partner.logoUrl}
                </div>
                <span className="text-xs font-serif font-bold text-stone-700 tracking-wide uppercase">
                  {partner.name}
                </span>
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600/60" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
