import { useState } from 'react';
import { Heart, Sparkles, BookOpen, GraduationCap, Quote, ShieldCheck, MapPin, Award } from 'lucide-react';

interface AboutUsProps {
  hideHeader?: boolean;
}

export default function AboutUs({ hideHeader = false }: AboutUsProps) {
  const [activeTab, setActiveTab] = useState<'vision' | 'name' | 'founder'>('vision');

  const pillars = [
    {
      title: "Trauma-Informed Residential Sanctity",
      desc: "We establish physical group homes that break away from cold, institutionalized environments. Our facilities reflect a warm, family-style structure where safety is absolute, and emotional healing can begin."
    },
    {
      title: "Pedagogical and Academic Advocacy",
      desc: "Leveraging our President's M.S.Ed background to guide agency strategy, we implement individualized educational pathways for every child. From early childhood literacy intervention to college and vocational preparation."
    },
    {
      title: "Holistic Enrichment & Character Building",
      desc: "Embracing the ethos of our name, we focus on character building, moral resilience, and emotional wellness. We provide culturally competent environments that respect the individual autonomy and unique identity of every young person."
    },
    {
      title: "Independent Living & Post-Foster Readiness",
      desc: "Aging out of the foster care system is a notorious catalyst for homelessness. Our sanctuary offers comprehensive life-skills training, financial literacy, and career mentorship to ensure a seamless, supported transition into adulthood."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Our Foundation & Leadership</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-black text-stone-900 leading-tight">
              Our Mission & Vision
            </h2>
            <p className="mt-4 text-stone-600 font-sans text-sm md:text-base leading-relaxed">
              Noor Al Masoomeen Sanctuary for Youth, Inc. is a registered New York State non-profit dedicated to protecting foster youth and orphans with premium care and academic excellence.
            </p>
          </div>
        )}

        {/* Mission Statement Hero Card */}
        <div className="bg-gradient-to-br from-emerald-800 to-teal-950 text-white rounded-3xl p-8 md:p-12 shadow-xl border border-emerald-900 mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10 transform translate-x-1/3 -translate-y-1/3"></div>
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            <span className="text-amber-400 font-serif font-bold text-xs uppercase tracking-widest block">
              The Mission Statement
            </span>
            <blockquote className="text-xl md:text-2xl lg:text-3xl font-serif font-medium italic leading-relaxed text-stone-100">
              "To provide a safe, nurturing sanctuary for foster youth and orphans across New York State, empowering American youth through holistic education, trauma-informed care, and the stable foundation needed to heal, thrive, and achieve their full potential."
            </blockquote>
            <div className="w-16 h-1 bg-amber-400 mx-auto rounded-full"></div>
            <p className="text-xs font-sans text-emerald-200 uppercase tracking-widest font-bold">
              Noor Al Masoomeen Sanctuary for Youth, Inc.
            </p>
          </div>
        </div>

        {/* Interactive Tabs for Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Navigation Tabs */}
          <div className="lg:col-span-4 space-y-3">
            {[
              {
                id: 'vision' as const,
                label: 'Founder’s Vision & Mandate',
                sub: 'The heart and philosophy of our board',
                icon: Quote,
              },
              {
                id: 'name' as const,
                label: 'The Meaning Behind Our Name',
                sub: 'Divine light & protecting innocence',
                icon: Sparkles,
              },
              {
                id: 'founder' as const,
                label: 'Founder & Board President',
                sub: 'Mariya Mirza, M.S.Ed. academic expertise',
                icon: GraduationCap,
              }
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-start space-x-4 ${
                    isSelected
                      ? 'bg-stone-900 text-white border-stone-900 shadow-lg scale-[1.02]'
                      : 'bg-stone-50 text-stone-800 border-stone-200/80 hover:bg-stone-100/50'
                  }`}
                >
                  <div className={`p-2.5 rounded-xl flex-shrink-0 ${isSelected ? 'bg-emerald-600 text-white' : 'bg-stone-200 text-stone-600'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm leading-tight">{tab.label}</h4>
                    <p className={`text-[11px] mt-1 font-sans ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>{tab.sub}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Tab Content */}
          <div className="lg:col-span-8 bg-stone-50/50 border border-stone-200/80 rounded-3xl p-6 md:p-10 text-left min-h-[450px] flex flex-col justify-between">
            
            {/* TAB 1: VISION & MANDATE */}
            {activeTab === 'vision' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center space-x-2 text-emerald-700">
                  <Quote className="w-6 h-6 flex-shrink-0" />
                  <span className="font-serif font-bold text-sm tracking-widest uppercase">Philosophy & Duty</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-900 leading-snug">
                  The Vision and Mandate of Noor Al Masoomeen Sanctuary for Youth, Inc.
                </h3>
                <p className="text-xs text-stone-400 font-bold uppercase tracking-wider">
                  By Mariya Mirza, M.S.Ed. — Founder & President of the Board of Directors
                </p>
                <div className="space-y-4 text-xs md:text-sm text-stone-600 leading-relaxed font-sans">
                  <p>
                    The true measure of any community lies in how it protects its most vulnerable children. Across New York State, thousands of youth navigate the complex, often fractured realities of the foster care system. These young Americans frequently endure the compounding traumas of displacement, instability, and isolation. It is within this critical societal gap that Noor Al Masoomeen Sanctuary for Youth, Inc. finds its profound purpose.
                  </p>
                  <p>
                    A compassionate vision requires rigorous professional governance to succeed within New York's highly regulated child welfare landscape. As a daughter of New York, born and raised in the borough of Brooklyn, my commitment to this community is deeply personal. I have witnessed firsthand the systemic inequities, resource shortages, and institutional gaps that impact urban youth. Lived experience alone is not enough to build a sustainable institution; it must be paired with academic mastery, professional specialization, and strategic leadership.
                  </p>
                </div>

                {/* 4 Pillars Section inside vision */}
                <div className="pt-6 border-t border-stone-200/60 mt-6">
                  <h4 className="text-xs font-sans font-black text-stone-800 uppercase tracking-widest mb-4">
                    Our Four Immutable Pillars of Care:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {pillars.map((p, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-xl border border-stone-200/60 shadow-2xs">
                        <h5 className="font-serif font-bold text-stone-900 text-xs flex items-center">
                          <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold font-sans text-[10px] mr-2">
                            {idx + 1}
                          </span>
                          {p.title}
                        </h5>
                        <p className="text-[11px] text-stone-500 mt-1.5 leading-relaxed">
                          {p.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: MEANING OF OUR NAME */}
            {activeTab === 'name' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center space-x-2 text-emerald-700">
                  <Sparkles className="w-6 h-6 flex-shrink-0" />
                  <span className="font-serif font-bold text-sm tracking-widest uppercase">The Essence of Our Call</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-900 leading-snug">
                  The Meaning Behind Our Name
                </h3>
                <p className="text-xs text-stone-400 font-bold uppercase tracking-wider">
                  Safeguarding Sacred Innocence
                </p>
                <div className="space-y-4 text-xs md:text-sm text-stone-600 leading-relaxed font-sans">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                    <div className="bg-amber-50/50 border border-amber-200/40 rounded-2xl p-5">
                      <h4 className="font-serif font-bold text-amber-900 text-sm flex items-center mb-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 mr-2"></span>
                        Noor ("Divine Light")
                      </h4>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        Translating to divine clarity, guidance, and unwavering hope in times of darkness. It represents our pledge to illuminate the path forward for children navigating dark times.
                      </p>
                    </div>
                    <div className="bg-emerald-50/50 border border-emerald-200/40 rounded-2xl p-5">
                      <h4 className="font-serif font-bold text-emerald-900 text-sm flex items-center mb-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-2"></span>
                        Masoomeen ("Pure & Innocent")
                      </h4>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        Embodying the sacred vulnerability of childhood. Reflecting our absolute commitment to protecting the innocence and limitless potential of orphans and foster youth.
                      </p>
                    </div>
                  </div>

                  <p>
                    Noor Al Masoomeen Sanctuary for Youth, Inc. is built upon a foundation of unconditional love and protection. While our name draws inspiration from rich, historic traditions of compassionate stewardship and the mandatory duty to shelter the orphan, our doors and services are unconditionally open to all children.
                  </p>
                  <p className="font-medium text-stone-800">
                    We translate these foundational principles into a modern, professional, and universal standard of excellence, ensuring every child feels safe, valued, and protected regardless of their background across New York State.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 3: FOUNDER & PRESIDENT */}
            {activeTab === 'founder' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center space-x-2 text-emerald-700">
                  <GraduationCap className="w-6 h-6 flex-shrink-0" />
                  <span className="font-serif font-bold text-sm tracking-widest uppercase">Leadership & Governance</span>
                </div>
                
                <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6 pb-6 border-b border-stone-200/60">
                  {/* Styled Avatar Placeholder */}
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-emerald-600 to-teal-850 flex items-center justify-center text-amber-300 font-serif text-3xl font-bold shadow-md flex-shrink-0 border-2 border-stone-200">
                    MM
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-stone-900">
                      Mariya Mirza, M.S.Ed.
                    </h3>
                    <p className="text-xs text-emerald-700 font-semibold uppercase tracking-wider font-sans mt-0.5">
                      Founder & President of the Board of Directors
                    </p>
                    <p className="text-xs text-stone-400 flex items-center mt-1">
                      <MapPin className="w-3.5 h-3.5 text-stone-400 mr-1" />
                      Born & Raised in Brooklyn, New York
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-xs md:text-sm text-stone-600 leading-relaxed font-sans">
                  <p>
                    Mariya Mirza combines deep community roots with a powerhouse of specialized academic knowledge from CUNY Brooklyn College to guide the strategic vision of the organization:
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-start space-x-3 bg-white p-4 rounded-xl border border-stone-200/50 shadow-2xs">
                      <Award className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-serif font-bold text-stone-900 text-xs">B.A. in Children and Youth Studies (CUNY Brooklyn College)</h4>
                        <p className="text-[11px] text-stone-500 mt-0.5 leading-relaxed">
                          Deep expertise in child welfare systems, systemic advocacy, youth psychology, sociological frameworks, and institutional childcare.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 bg-white p-4 rounded-xl border border-stone-200/50 shadow-2xs">
                      <GraduationCap className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-serif font-bold text-stone-900 text-xs">M.S.Ed in Early Childhood Education (CUNY Brooklyn College)</h4>
                        <p className="text-[11px] text-stone-500 mt-0.5 leading-relaxed">
                          Driving the implementation of cutting-edge, trauma-informed pedagogical frameworks that close learning gaps and heal developing minds.
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="pt-2">
                    Under her governance and leadership, Noor Al Masoomeen Sanctuary for Youth, Inc. does not just provide beds; we provide a concrete, strategic blueprint for a successful life, utilizing advanced pedagogical and developmental tools required to repair trauma disruptions.
                  </p>
                </div>
              </div>
            )}

            {/* Bottom Invitation Callout */}
            <div className="mt-8 pt-6 border-t border-stone-200/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-stone-500 leading-relaxed max-w-md">
                "By enveloping these youth in an environment characterized by the Noor of education, we are rewriting the future of New York’s youth."
              </p>
              <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-stone-900 hover:bg-emerald-800 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition"
              >
                Join Our Mission
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
