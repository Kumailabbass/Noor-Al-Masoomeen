import { Star, Heart, User, Award, Droplets, HeartPulse, Sparkles } from 'lucide-react';

interface BeSponsorProps {
  onSponsorshipSelect: (campaignId: string) => void;
  hideHeader?: boolean;
}

export default function BeSponsor({ onSponsorshipSelect, hideHeader = false }: BeSponsorProps) {
  const sponsorshipPlans = [
    {
      id: 'najaf-orphans',
      title: 'Sponsor a Shia Orphan',
      sub: 'Ahlul Bayt Orphan Care Program',
      icon: User,
      price: '$45 / Month',
      desc: 'Fully covers standard monthly nutritious meals, medical insurance, modern schooling, and clothes for an orphaned child in Holy Najaf or Karbala.',
      details: 'You will receive an annual progress portfolio containing the child\'s photograph, school card, and a thank-you letter.',
      color: 'bg-amber-50 border-amber-200 text-amber-900 icon-amber',
      accentColor: 'from-amber-500 to-yellow-600',
      btnText: 'Sponsor Orphan'
    },
    {
      id: 'zainab-clinic',
      title: 'Sponsor a Critical Surgery',
      sub: 'Zainabiyah Lifesaving Surgery Program',
      icon: HeartPulse,
      price: '$150 One-Time',
      desc: 'Directly funds standard emergency operations, cataract treatments, maternal deliveries, or critical diabetic therapies for elderly or poor individuals.',
      details: 'Covers surgeon fees, hospital ward accommodation, post-surgery medicines, and follow-up clinical reports.',
      color: 'bg-rose-50 border-rose-200 text-rose-900 icon-rose',
      accentColor: 'from-rose-500 to-pink-600',
      btnText: 'Sponsor Medical Surgery'
    },
    {
      id: 'imam-sadiq-scholar',
      title: 'Sponsor a Student Seat',
      sub: 'Imam Jafar al-Sadiq Scholarship Program',
      icon: Award,
      price: '$30 / Month',
      desc: 'Finances a bright scholar student\'s annual school tuition, STEM programming coursework, textbooks, uniform, and digital devices.',
      details: 'Directly empowers talented students from marginalized sectors, fostering a generation of literate and moral community leaders.',
      color: 'bg-emerald-50 border-emerald-200 text-emerald-900 icon-emerald',
      accentColor: 'from-emerald-500 to-teal-600',
      btnText: 'Sponsor Student Seat'
    },
    {
      id: 'iraq-water-wells',
      title: 'Sponsor a Water Filtration Pump',
      sub: 'Mawla Ali Clean Water Initiative',
      icon: Droplets,
      price: '$1,200 One-Time',
      desc: 'Funds the manufacturing, solar-installation, and lifetime maintenance of a deep clean-water station in water-stressed desert suburbs.',
      details: 'A dedicated plaque bearing the names of your deceased family members (**Esaal-e-Sawab**) will be permanently installed.',
      color: 'bg-blue-50 border-blue-200 text-blue-900 icon-blue',
      accentColor: 'from-blue-500 to-indigo-600',
      btnText: 'Sponsor Water Pump'
    }
  ];

  return (
    <section id="sponsor" className="py-20 bg-white scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-emerald-700 font-serif font-bold text-sm tracking-widest uppercase">
              Continuous Charity (Sadaqah Jariyah)
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-stone-900 mt-2">
              Be A Sponsor
            </h2>
            <p className="mt-4 text-stone-600 font-sans">
              Sponsorship is a deeply rewarding spiritual commitment that establishes continuous blessings for you and your deceased loved ones. Select a theme below to initiate sponsorship.
            </p>
          </div>
        )}

        {/* Sponsorship Grid */}
        <div id="sponsorship-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {sponsorshipPlans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.id}
                id={`sponsor-plan-${plan.id}`}
                className="bg-white border border-stone-200/80 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-xs hover:shadow-xl hover:scale-[1.01] transition-all duration-300 relative overflow-hidden group"
              >
                {/* Visual Top Highlight Ribbon */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${plan.accentColor}`}></div>
                
                <div className="space-y-6 text-left">
                  {/* Icon & Category */}
                  <div className="flex items-center justify-between">
                    <div className={`p-3.5 rounded-2xl border ${plan.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-sans font-black text-emerald-800 tracking-wide bg-emerald-50 px-2.5 py-0.5 rounded-full">
                      Annual Program
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-serif font-bold text-stone-950 group-hover:text-emerald-700 transition-colors leading-snug">
                      {plan.title}
                    </h3>
                    <p className="text-[10px] text-stone-400 font-sans font-bold uppercase tracking-wider mt-1">
                      {plan.sub}
                    </p>
                  </div>

                  {/* Pricing Badge */}
                  <div className="bg-stone-50 border border-stone-100 rounded-2xl p-3.5 text-center">
                    <span className="text-stone-500 text-[10px] uppercase font-bold tracking-widest block mb-0.5">
                      Sponsorship Value
                    </span>
                    <span className="text-xl md:text-2xl font-serif font-black text-stone-900 tracking-tight">
                      {plan.price}
                    </span>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-stone-100">
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {plan.desc}
                    </p>
                    <p className="text-[11px] text-stone-500 font-sans italic leading-relaxed">
                      *Note: {plan.details}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => onSponsorshipSelect(plan.id)}
                    className={`w-full bg-gradient-to-r ${plan.accentColor} text-white font-bold py-3 px-4 rounded-xl text-xs shadow-md active:scale-95 transition-all text-center`}
                  >
                    {plan.btnText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Spiritual Virtues banner */}
        <div id="sponsor-virtues-banner" className="mt-16 bg-stone-50 border border-stone-200 rounded-3xl p-8 text-left grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2">
            <h4 className="font-serif font-bold text-stone-950 text-base md:text-lg flex items-center">
              <Star className="w-5 h-5 text-amber-500 mr-2 fill-amber-500" />
              The Virtues of Orphan & Needy Sponsorship
            </h4>
            <p className="text-xs md:text-sm text-stone-600 leading-relaxed">
              The Holy Prophet Muhammad (S) famously stated: <strong>"I and the sponsor of an orphan will be together in Paradise like these two,"</strong> gesturing with his index and middle fingers close together. Sponsoring vulnerable members of the Ummah preserves the dignity of families, and secures an eternal spiritual shelter.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-end">
            <button
              onClick={() => {
                const element = document.getElementById('donate-anchor');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="w-full lg:w-auto flex items-center justify-center space-x-1.5 bg-stone-950 hover:bg-emerald-800 text-white font-bold py-3.5 px-6 rounded-xl text-xs transition-all"
            >
              <Heart className="w-4 h-4 text-white fill-white" />
              <span>Sponsor a Dedicated Spot</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
