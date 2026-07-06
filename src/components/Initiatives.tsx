import { ShieldCheck, GraduationCap, HeartPulse, Sparkles, PlusCircle } from 'lucide-react';

interface Pillars {
  id: string;
  title: string;
  sub: string;
  icon: any;
  desc: string;
  impact: string;
  metric: string;
  achievements: string[];
  color: string;
  bgGrad: string;
}

interface InitiativesProps {
  hideHeader?: boolean;
}

export default function Initiatives({ hideHeader = false }: InitiativesProps) {
  const pillars: Pillars[] = [
    {
      id: 'medical',
      title: 'Zainabiyah Medical Clinics',
      sub: 'Emergency Healthcare & Treatments',
      icon: HeartPulse,
      desc: 'Providing full-spectrum free medical checkups, pharmaceutical supplies, pediatric healthcare, and subsidized critical surgeries for underprivileged families.',
      impact: '2,500+',
      metric: 'Patients Treated Annually',
      achievements: [
        'Free diagnostic checkups & tests',
        'Pediatric & maternity specialty clinics',
        'Lifesaving medicine distribution centers',
        'Mobile wellness vans in rural suburbs'
      ],
      color: 'text-rose-600 border-rose-100 bg-rose-50',
      bgGrad: 'from-rose-500/5 to-pink-500/5 hover:border-rose-300'
    },
    {
      id: 'education',
      title: 'Imam Jafar al-Sadiq Academy',
      sub: 'Empowering Future Generations',
      icon: GraduationCap,
      desc: 'Developing state-of-the-art schools, modern computer labs, and comprehensive educational scholarships for orphans and children from low-income households.',
      impact: '4,200+',
      metric: 'Sponsorships & Scholar Students',
      achievements: [
        'Tuition-free secondary education schools',
        'STEM curriculum and computer coding literacy',
        'University scholarship programs for girls',
        'Free uniforms, books, and educational supplies'
      ],
      color: 'text-emerald-600 border-emerald-100 bg-emerald-50',
      bgGrad: 'from-emerald-500/5 to-teal-500/5 hover:border-emerald-300'
    },
    {
      id: 'relief',
      title: 'Mawla Ali Welfare Care',
      sub: 'Sustenance & Infrastructure',
      icon: ShieldCheck,
      desc: 'Managing monthly ration parcels for widows, orphan homes, clean solar-powered water filtration plants, and interest-free micro-loans for sustainable self-employment.',
      impact: '$320K+',
      metric: 'Direct Aid Distributed',
      achievements: [
        'Monthly nourishment hampers for widow families',
        'Clean water wells and filtration stations',
        'Interest-free dynamic startup micro-loans',
        'Winter blanket and clothing distributions'
      ],
      color: 'text-amber-600 border-amber-100 bg-amber-50',
      bgGrad: 'from-amber-500/5 to-yellow-500/5 hover:border-amber-300'
    }
  ];

  return (
    <section id="initiatives" className="py-20 bg-stone-50/50 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Serving Humanity In The Path of Ahlul Bayt</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-stone-900 leading-tight">
              Our Core Initiatives
            </h2>
            <p className="mt-4 text-lg text-stone-600 font-sans">
              Through the generous donations of our global sponsors, Noor Al Masoomeen is bridging gaps, healing communities, and establishing lasting social empowerment.
            </p>
          </div>
        )}

        {/* Bento/Pillars Grid */}
        <div id="initiatives-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                id={`pillar-card-${pillar.id}`}
                className={`flex flex-col justify-between bg-white border border-stone-200/60 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-300 bg-gradient-to-br ${pillar.bgGrad}`}
              >
                <div>
                  {/* Top Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 rounded-2xl border ${pillar.color}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-serif font-black text-stone-900 tracking-tight">
                        {pillar.impact}
                      </div>
                      <div className="text-[10px] font-sans text-stone-500 tracking-wide font-medium uppercase">
                        {pillar.metric}
                      </div>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-serif font-bold text-stone-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-emerald-700 font-sans font-semibold tracking-wider uppercase mb-4">
                    {pillar.sub}
                  </p>
                  <p className="text-stone-600 text-sm leading-relaxed mb-6">
                    {pillar.desc}
                  </p>

                  {/* Key achievements */}
                  <div className="space-y-3 pt-4 border-t border-stone-100/70">
                    <h4 className="text-xs font-sans font-bold text-stone-800 uppercase tracking-widest">
                      Key Impact Focus
                    </h4>
                    <ul className="space-y-2">
                      {pillar.achievements.map((item, idx) => (
                        <li key={idx} className="flex items-start text-xs text-stone-600">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 mr-2 flex-shrink-0"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom interactive trigger */}
                <div className="mt-8 pt-4">
                  <button
                    onClick={() => {
                      const donateSection = document.getElementById('donate-anchor');
                      if (donateSection) {
                        donateSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="w-full inline-flex items-center justify-center space-x-2 bg-stone-900 hover:bg-emerald-800 text-white text-xs font-bold py-3 px-4 rounded-xl shadow transition-all duration-200"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Support This Initiative</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Highlight Card (Combined Healthcare/Welfare Impact) */}
        <div id="impact-banner" className="mt-12 bg-gradient-to-r from-emerald-800 to-teal-950 text-white rounded-3xl p-8 md:p-12 shadow-xl border border-emerald-900">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="text-amber-400 font-serif font-semibold text-sm tracking-wider uppercase">
                Active Project Emergency
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-bold mt-2">
                Sayyida Zainab (A.S.) Safe Medical Center Project
              </h3>
              <p className="mt-3 text-emerald-100 text-sm md:text-base leading-relaxed">
                We are building a permanent maternity hospital equipped with modern surgical units to ensure safe deliveries for poor mothers in desolate sectors. Become a donor for continuous charity (**Sadaqah Jariyah**).
              </p>
              <div className="flex flex-wrap gap-4 mt-6">
                <div className="bg-emerald-900/40 border border-emerald-800 rounded-xl px-4 py-2">
                  <div className="text-amber-300 font-serif font-black text-xl">85%</div>
                  <div className="text-[10px] text-emerald-200 uppercase font-bold tracking-wider">Foundation Completed</div>
                </div>
                <div className="bg-emerald-900/40 border border-emerald-800 rounded-xl px-4 py-2">
                  <div className="text-amber-300 font-serif font-black text-xl">$45,000</div>
                  <div className="text-[10px] text-emerald-200 uppercase font-bold tracking-wider">Remaining to Goal</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-end">
              <button
                onClick={() => {
                  const element = document.getElementById('donate-anchor');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="w-full lg:w-auto bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-stone-950 font-bold py-4 px-8 rounded-2xl shadow-lg transition-transform active:scale-95 text-center text-sm"
              >
                Sponsor Construction Spot
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
