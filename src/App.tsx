import { useState } from 'react';
import { Routes, Route, useNavigate, Link } from 'react-router-dom';
import { Heart, ShieldCheck, Star, ArrowRight, Sparkles, BookOpen, GraduationCap, MapPin, Award, CheckCircle, FlameKindling, Landmark, Quote } from 'lucide-react';
import Navbar from './components/Navbar';
import AboutUs from './components/AboutUs';
import Initiatives from './components/Initiatives';
import PrayerTimes from './components/PrayerTimes';
import IslamicCalendar from './components/IslamicCalendar';
import CounselingQA from './components/CounselingQA';
import DonationSystem from './components/DonationSystem';
import BeSponsor from './components/BeSponsor';
import MediaHub from './components/MediaHub';
import TestimonialsAndSponsors from './components/TestimonialsAndSponsors';
import ContactFooter from './components/ContactFooter';
import ScrollToTop from './components/ScrollToTop';
import logo from "../assets/logo/logo.png";


// A premium header component for sub-pages
function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="pt-40 md:pt-48 pb-14 md:pb-20 bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-950 text-white border-b border-emerald-900 text-center relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -z-10 transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl -z-10 transform -translate-x-1/3 translate-y-1/3"></div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-black tracking-tight">{title}</h1>
        <p className="text-xs md:text-sm text-emerald-200 uppercase tracking-widest font-bold max-w-xl mx-auto leading-relaxed">{subtitle}</p>
        <div className="w-12 h-1 bg-amber-400 mx-auto mt-4 rounded-full"></div>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(null);
  const navigate = useNavigate();

  // Unified sponsorship and campaign selection: stores state and redirects to /donate
  const handleSponsorshipOrCampaignSelect = (campaignId: string) => {
    setSelectedCampaignId(campaignId);
    navigate('/donate');
    setTimeout(() => {
      const el = document.getElementById('donate-anchor');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 selection:bg-emerald-100 selection:text-emerald-900 antialiased font-sans">
      {/* Auto-Scroll Utility */}
      <ScrollToTop />

      {/* Global Navbar */}
      <Navbar onDonateClick={() => handleSponsorshipOrCampaignSelect('general')} />

      {/* App Routes */}
      <Routes>
        
        {/* HOME ROUTE - Scrolling Dashboard of Major Features */}
        <Route path="/" element={
          <div className="animate-fadeIn">
            
            {/* 1. Hero Header */}
            <header className="relative pt-44 pb-20 md:pt-52 md:pb-32 bg-gradient-to-br from-stone-100 via-stone-50 to-white overflow-hidden border-b border-stone-200/50">
              <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -z-10 transform translate-x-1/3 -translate-y-1/3"></div>
              <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl -z-10 transform -translate-x-1/2 translate-y-1/2"></div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-left">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left Column Content */}
                  <div className="lg:col-span-7 space-y-6 md:space-y-8">
                    <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full text-emerald-850 text-xs font-bold uppercase tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Standard Shari'ah Audited Non-Profit</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black text-stone-900 leading-[1.1] tracking-tight">
                      Empowering Communities in the Path of <span className="text-emerald-700 font-serif">Ahlul Bayt (A.S.)</span>
                    </h2>

                    <p className="text-stone-600 text-sm md:text-base lg:text-lg max-w-2xl leading-relaxed">
                      Noor Al Masoomeen is a registered United States based non-profit organization dedicated to free medical centers, specialized technical schools, and verified orphan sponsorship programs, operating under standard Jafari jurisprudence.
                    </p>

                    <div className="flex flex-wrap gap-4">
                      <Link
                        id="hero-donate-cta"
                        to="/donate"
                        className="flex items-center space-x-2 bg-gradient-to-r from-emerald-600 to-teal-900 hover:from-emerald-700 hover:to-teal-900 text-white px-7 py-4 rounded-2xl font-bold shadow-lg shadow-emerald-700/10 hover:shadow-xl hover:shadow-emerald-700/25 active:scale-95 transition-all text-sm cursor-pointer"
                      >
                        <Heart className="w-4.5 h-4.5 fill-white animate-pulse" />
                        <span>Support Our Campaigns</span>
                      </Link>
                      <Link
                        id="hero-initiatives-cta"
                        to="/initiatives"
                        className="bg-white border border-stone-200 hover:bg-stone-50 text-stone-800 px-7 py-4 rounded-2xl font-bold transition-all active:scale-95 text-sm cursor-pointer"
                      >
                        Explore Initiatives
                      </Link>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-200/60 max-w-xl">
                      <div>
                        <div className="text-2xl md:text-3xl font-serif font-black text-stone-900">1,000+</div>
                        <div className="text-[10px] text-stone-400 font-bold uppercase tracking-widest mt-0.5">Orphans Sponsored</div>
                      </div>
                      <div>
                        <div className="text-2xl md:text-3xl font-serif font-black text-stone-900">4,500+</div>
                        <div className="text-[10px] text-stone-400 font-bold uppercase tracking-widest mt-0.5">Medical Checkups</div>
                      </div>
                      <div>
                        <div className="text-2xl md:text-3xl font-serif font-black text-stone-900">100%</div>
                        <div className="text-[10px] text-stone-400 font-bold uppercase tracking-widest mt-0.5">Donation Trust</div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column Visual Card */}
                  <div className="lg:col-span-5 relative flex justify-center">
                    <div className="relative w-full max-w-sm rounded-3xl overflow-hidden bg-gradient-to-br from-white to-stone-50 border border-stone-200 shadow-xl p-8 space-y-6">
                      <div className="flex items-center space-x-3 pb-4 border-b border-stone-100">
    <img 
      src={logo} 
      alt="Noor Al-Ma'soomeen" 
      className="w-14 h-14 object-contain rounded-xl shadow-sm"
    />
    <div>
                          <h4 className="font-serif font-bold text-stone-900 text-base leading-tight">Noor Al Masoomeen</h4>
                          <span className="text-[9px] font-sans tracking-widest text-emerald-800 uppercase font-black">Spiritual Solidarity</span>
                        </div>
                      </div>

                      <div className="bg-amber-50/50 border border-amber-200/40 rounded-2xl p-4 text-center">
                        <Star className="w-5 h-5 text-amber-500 mx-auto fill-amber-500 mb-2" />
                        <p className="text-xs text-stone-800 italic leading-relaxed font-sans">
                          "Perform good deeds with ultimate devotion, for charity cures illness, wipes out faults, and shields the soul against hardships."
                        </p>
                        <span className="text-[9px] text-stone-400 block mt-2 font-bold uppercase tracking-wider">
                          — Adapted from Hadith of Ahlul Bayt (A.S.)
                        </span>
                      </div>

                      <div className="space-y-2 pt-2">
                        <Link
                          to="/services"
                          className="w-full flex items-center justify-between p-3 border border-stone-150 rounded-xl hover:bg-stone-50 text-xs font-bold text-stone-700 hover:text-emerald-700 transition"
                        >
                          <div className="flex items-center space-x-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span>Calculate Shia Prayer Times</span>
                          </div>
                          <span>→</span>
                        </Link>
                        <Link
                          to="/services"
                          className="w-full flex items-center justify-between p-3 border border-stone-150 rounded-xl hover:bg-stone-50 text-xs font-bold text-stone-700 hover:text-emerald-700 transition"
                        >
                          <div className="flex items-center space-x-2">
                            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                            <span>Shia Calendar & Moon Adjust</span>
                          </div>
                          <span>→</span>
                        </Link>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </header>

            {/* 2. Scrollable Section: Mission, Vision & President Preview */}
            <section className="py-24 bg-white border-b border-stone-200/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-5 space-y-6">
                    <span className="text-emerald-700 font-bold text-xs uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 inline-block">
                      Foundational Blueprint
                    </span>
                    <h3 className="text-3xl md:text-4xl font-serif font-black text-stone-900 leading-tight">
                      Empowering Foster Youth & Orphans
                    </h3>
                    <p className="text-stone-650 text-sm leading-relaxed">
                      Founded by **Mariya Mirza, M.S.Ed.**, our board combines deep community advocacy with advanced educational strategies from CUNY Brooklyn College to implement trauma-informed environments and college-readiness programs across New York State.
                    </p>
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center space-x-3 text-stone-850 font-serif font-bold text-sm">
                        <Award className="w-5 h-5 text-amber-500" />
                        <span>Shari'ah Compliant Oversight</span>
                      </div>
                      <div className="flex items-center space-x-3 text-stone-850 font-serif font-bold text-sm">
                        <GraduationCap className="w-5 h-5 text-emerald-600" />
                        <span>M.S.Ed Pedagogical Leadership</span>
                      </div>
                    </div>
                    <div className="pt-4">
                      <Link
                        to="/about"
                        className="inline-flex items-center space-x-1.5 bg-stone-900 hover:bg-emerald-850 text-white px-5 py-3 rounded-xl font-bold text-xs transition"
                      >
                        <span>Meet Our Founder & Read Our Story</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-stone-50 border border-stone-200/80 rounded-3xl p-6 md:p-8 space-y-6 text-left">
                    <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-6 rounded-2xl border border-emerald-950 relative overflow-hidden">
                      <Quote className="absolute right-4 bottom-4 w-24 h-24 text-white/5 pointer-events-none" />
                      <span className="text-amber-400 text-[10px] font-bold uppercase tracking-widest block mb-2">Our Immutable Goal</span>
                      <p className="font-serif italic text-sm md:text-base leading-relaxed">
                        "To provide a safe, nurturing sanctuary for foster youth and orphans across New York State, empowering American youth through holistic education and trauma-informed care."
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-white p-5 rounded-2xl border border-stone-200/50 shadow-2xs">
                        <h4 className="font-serif font-bold text-stone-900 text-sm mb-1">Residential Sanctity</h4>
                        <p className="text-stone-500 text-xs leading-relaxed">Establish safe, family-style group homes that break from cold institutional environments.</p>
                      </div>
                      <div className="bg-white p-5 rounded-2xl border border-stone-200/50 shadow-2xs">
                        <h4 className="font-serif font-bold text-stone-900 text-sm mb-1">Academic Advocacy</h4>
                        <p className="text-stone-500 text-xs leading-relaxed">Custom educational pathways, diagnostic tutoring, and vocational guidance for every child.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Scrollable Section: Our Core Initiatives Spotlight */}
            <section className="py-24 bg-stone-50/50 border-b border-stone-200/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
                <div className="max-w-3xl mx-auto space-y-3">
                  <span className="text-emerald-700 font-bold text-xs uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 inline-block">
                    Merciful Solutions
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif font-black text-stone-900 leading-tight">
                    Structured Pillars of Support
                  </h3>
                  <p className="text-stone-600 text-xs md:text-sm">
                    Operating major field offices and medical blocks to serve orphans, mothers, and destitute communities around the globe with ultimate accountability.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                  {[
                    {
                      title: "Zainabiyah Maternity Wing",
                      subtitle: "Free Women’s Medical Care",
                      desc: "Providing emergency obstetrics, neonatal intensive care units, and safe delivery environments absolutely free of charge to mothers in high-density crisis areas.",
                      badge: "Healthcare Clinic"
                    },
                    {
                      title: "Imam Sadiq IT Laboratory",
                      subtitle: "Modern Computer Classrooms",
                      desc: "Equipping vocational academies with full computer workstations, visual programming tools, and professional IT certification pathways to close employment gaps.",
                      badge: "Education Academy"
                    },
                    {
                      title: "Mawla Ali Clean Water Wells",
                      subtitle: "Municipal Water Networks",
                      desc: "Constructing reliable, deep-bore water wells powered by solar infrastructure, distributing clean drinking water to villages to mitigate high-mortality cholera outbreaks.",
                      badge: "Municipal Water"
                    }
                  ].map((init, i) => (
                    <div key={i} className="bg-white rounded-3xl border border-stone-200/60 p-6 md:p-8 flex flex-col justify-between hover:shadow-lg transition duration-300">
                      <div className="space-y-4">
                        <span className="text-[10px] font-sans font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                          {init.badge}
                        </span>
                        <h4 className="text-xl font-serif font-black text-stone-900 leading-snug">{init.title}</h4>
                        <p className="text-stone-400 font-serif font-medium text-xs -mt-1.5">{init.subtitle}</p>
                        <p className="text-stone-600 text-xs leading-relaxed">{init.desc}</p>
                      </div>
                      <div className="pt-6 mt-6 border-t border-stone-100">
                        <Link
                          to="/initiatives"
                          className="text-xs font-sans font-bold text-emerald-700 hover:text-emerald-900 inline-flex items-center space-x-1"
                        >
                          <span>Explore detailed plans</span>
                          <span>→</span>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. Scrollable Section: Spiritual Services Portal Highlights */}
            <section className="py-24 bg-white border-b border-stone-200/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-7 bg-stone-50 border border-stone-200/80 rounded-3xl p-6 md:p-10 space-y-6">
                    <div className="inline-flex items-center space-x-2 text-amber-600">
                      {/* <Sparkles className="w-5 h-5 flex-shrink-0 animate-pulse" /> */}
                      <span className="font-serif font-bold text-xs tracking-widest uppercase">Shia Fiqh & Services</span>
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-serif font-black text-stone-900 leading-snug">
                      Spiritual Resources & Advanced Shia Jafari Tools
                    </h3>

                    <p className="text-stone-600 text-xs md:text-sm leading-relaxed">
                      We offer a suite of specialized spiritual utilities built to help Shia believers manage daily requirements in perfect alignment with contemporary religious authorities.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="bg-white p-4 rounded-xl border border-stone-200/60 shadow-2xs">
                        <span className="w-5 h-5 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs mb-2">🕌</span>
                        <h4 className="font-serif font-bold text-stone-950 text-xs">Prayer Times Calculator</h4>
                        <p className="text-stone-500 text-[11px] mt-1">Highly accurate Shia Jafari prayer timing rules (including Imsak, Fajr, Sunrise, Dhuhr, Asr, Sunset, Maghrib, and Isha).</p>
                      </div>

                      <div className="bg-white p-4 rounded-xl border border-stone-200/60 shadow-2xs">
                        <span className="w-5 h-5 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs mb-2">🌙</span>
                        <h4 className="font-serif font-bold text-stone-950 text-xs">Hijri Moon Adjuster</h4>
                        <p className="text-stone-500 text-[11px] mt-1">A responsive Islamic calendar with full moon-visibility slider adjustments and highlighted Shia events.</p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-6">
                    <span className="text-emerald-700 font-bold text-xs uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 inline-block">
                      Spiritual Counseling
                    </span>
                    <h3 className="text-3xl font-serif font-black text-stone-900 leading-tight">
                      Shia Fiqh counseling
                    </h3>
                    <p className="text-stone-600 text-sm leading-relaxed">
Have questions regarding Khums rules, Shia jurisprudential practices, or family affairs? Speak with our dedicated Shia Scholar resource, trained strictly on the rulings of contemporary Maraji' like **Ayatollah Sayyid Ali al-Sistani**.                    </p>
                    <div className="pt-2">
                      <Link
                        to="/services"
                        className="inline-flex items-center space-x-1.5 bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3.5 rounded-xl font-bold text-xs shadow-md shadow-emerald-700/10 transition"
                      >
                        <span>Launch Shia Services</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Scrollable Section: Live Appeals Progress Highlight */}
            <section className="py-24 bg-stone-50/50 border-b border-stone-200/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                  <span className="text-amber-600 font-bold text-xs uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full border border-amber-100 inline-block">
                    Urgent Appeals
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif font-black text-stone-900 leading-tight">
                    Active Campaigns Needing Your Sponsorship
                  </h3>
                  <p className="text-stone-600 text-xs md:text-sm">
                    Noor Al Masoomeen guarantees a 100% donation trust policy. Choose a specific campaign or utilize our integrated Khums alms calculator.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                  {/* Campaign Card 1 */}
                  <div className="bg-white rounded-3xl border border-stone-200 p-6 md:p-8 space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[9px] font-sans font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded uppercase tracking-wider">Medical Relief</span>
                        <h4 className="text-lg font-serif font-black text-stone-900 mt-2">Zainab Maternity Wing Setup</h4>
                      </div>
                      <span className="text-sm font-serif font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">$28,500 Raised</span>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-600 h-2.5 rounded-full" style={{ width: '57%' }}></div>
                      </div>
                      <div className="flex justify-between text-[11px] font-semibold text-stone-500">
                        <span>57% Achieved</span>
                        <span>Goal: $50,000</span>
                      </div>
                    </div>
                    <p className="text-stone-550 text-xs leading-relaxed">
                      Funding the import of diagnostic ultrasound, neonatal monitoring beds, and sterile delivery equipment blocks.
                    </p>
                    <button
                      onClick={() => handleSponsorshipOrCampaignSelect('medical')}
                      className="w-full bg-stone-900 hover:bg-emerald-800 text-white py-3 rounded-xl font-bold text-xs transition"
                    >
                      Donate to Maternity Wing
                    </button>
                  </div>

                  {/* Campaign Card 2 */}
                  <div className="bg-white rounded-3xl border border-stone-200 p-6 md:p-8 space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[9px] font-sans font-bold text-amber-800 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded uppercase tracking-wider">Orphan Sponsorship</span>
                        <h4 className="text-lg font-serif font-black text-stone-900 mt-2">Orphan Education & Nutrition</h4>
                      </div>
                      <span className="text-sm font-serif font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full">$41,200 Raised</span>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: '82%' }}></div>
                      </div>
                      <div className="flex justify-between text-[11px] font-semibold text-stone-500">
                        <span>82% Achieved</span>
                        <span>Goal: $50,000</span>
                      </div>
                    </div>
                    <p className="text-stone-550 text-xs leading-relaxed">
                      Sponsoring textbook packages, early literacy training interventions, and warm balanced lunches for registered orphan scholars.
                    </p>
                    <button
                      onClick={() => handleSponsorshipOrCampaignSelect('orphans')}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 py-3 rounded-xl font-bold text-xs transition animate-pulse"
                    >
                      Sponsor Orphan Scholars Now
                    </button>
                  </div>
                </div>

                <div className="text-center pt-10">
                  <Link
                    to="/donate"
                    className="inline-flex items-center space-x-1.5 text-stone-800 hover:text-emerald-700 font-sans font-extrabold text-sm border-b-2 border-stone-300 hover:border-emerald-700 pb-0.5 transition"
                  >
                    <span>Launch Interactive Khums & Donation Center</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

            {/* 6. Testimonials & Sponsors */}
            <TestimonialsAndSponsors />

          </div>
        } />

        {/* ABOUT ROUTE */}
        <Route path="/about" element={
          <div className="animate-fadeIn">
            <PageHeader
              title="About Our Sanctuary & Leadership"
              subtitle="Noor Al Masoomeen Sanctuary for Youth, Inc. — Registered NYS 501(c)(3) Non-Profit"
            />
            <AboutUs hideHeader={true} />
          </div>
        } />

        {/* INITIATIVES ROUTE */}
        <Route path="/initiatives" element={
          <div className="animate-fadeIn">
            <PageHeader
              title="Our Global Initiatives"
              subtitle="Structured humanitarian operations backed by consensus rules of Shia Jafari Jurisprudence"
            />
            <Initiatives hideHeader={true} />
          </div>
        } />

        {/* SERVICES ROUTE */}
        <Route path="/services" element={
          <div className="animate-fadeIn">
            <PageHeader
              title="Shia Jafari Spiritual Services"
              subtitle="Calculators, Moon-adjusted Calendars & AI Fiqh Scholar Assistance"
            />
            {/* Counseling Section */}
            <CounselingQA />
            {/* Prayer Times Section */}
            <PrayerTimes />
            {/* Calendar Section */}
            <IslamicCalendar />
          </div>
        } />

        {/* DONATE ROUTE */}
        <Route path="/donate" element={
          <div className="animate-fadeIn">
            <PageHeader
              title="Khums & Humanitarian Giving"
              subtitle="Calculate religious obligations or sponsor orphaned students with 100% verified ledger trust"
            />
            
            {/* Sponsorship Plans */}
            <BeSponsor onSponsorshipSelect={handleSponsorshipOrCampaignSelect} hideHeader={true} />
            
            {/* Donation Center Anchor */}
            <div id="donate-anchor" className="scroll-mt-24"></div>

            {/* Donation systems */}
            <div className="py-20 bg-stone-50/40 border-t border-stone-200/60">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <DonationSystem
                  initialCampaignId={selectedCampaignId}
                  onClearCampaign={() => setSelectedCampaignId(null)}
                />
              </div>
            </div>
          </div>
        } />

        {/* MEDIA ROUTE */}
        <Route path="/media" element={
          <div className="animate-fadeIn">
            <PageHeader
              title="Media Hub & News"
              subtitle="Latest dispatches, verified announcements, articles, and theological updates"
            />
            <MediaHub />
          </div>
        } />

        {/* CONTACT ROUTE */}
        <Route path="/contact" element={
          <div className="animate-fadeIn">
            <PageHeader
              title="Connect with Our Secretariat"
              subtitle="Send official inquiries, ask about Khums receipts, or schedule a scholar appointment"
            />
            <div className="py-16 bg-stone-50/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* 2x2 Grid of Secretariat Departments */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                  <div className="bg-white p-6 rounded-2xl border border-stone-200/60 shadow-xs text-left">
                    <span className="text-emerald-700 font-bold text-xs uppercase tracking-wider block mb-2">Office 01</span>
                    <h4 className="font-serif font-bold text-stone-900 text-lg mb-1.5">General Secretariat</h4>
                    <p className="text-stone-500 text-xs leading-relaxed mb-4">Official institutional communications, media requests, regulatory documentation, and organizational policies.</p>
                    <div className="text-[11px] font-mono text-stone-600 border-t border-stone-100 pt-3">
                      <p>📧 secretariat@nooralmasoomeen.org</p>
                      <p className="mt-1">📞 +1 (313) 555-0199 (Ext. 1)</p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-stone-200/60 shadow-xs text-left">
                    <span className="text-emerald-700 font-bold text-xs uppercase tracking-wider block mb-2">Office 02</span>
                    <h4 className="font-serif font-bold text-stone-900 text-lg mb-1.5">Finance & Alms Audit</h4>
                    <p className="text-stone-500 text-xs leading-relaxed mb-4">Questions regarding Khums allocation, Sadaqah Jariyah receipts, 501(c)(3) tax exemption vouchers, and banking wires.</p>
                    <div className="text-[11px] font-mono text-stone-600 border-t border-stone-100 pt-3">
                      <p>📧 treasury@nooralmasoomeen.org</p>
                      <p className="mt-1">📞 +1 (313) 555-0199 (Ext. 2)</p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-stone-200/60 shadow-xs text-left">
                    <span className="text-emerald-700 font-bold text-xs uppercase tracking-wider block mb-2">Office 03</span>
                    <h4 className="font-serif font-bold text-stone-900 text-lg mb-1.5">Scholar Desk & Counseling</h4>
                    <p className="text-stone-500 text-xs leading-relaxed mb-4">Requesting formal Marja' ijaza verifications, certified Nikah (marriage) services, family counseling, and personal jurisprudential guidance.</p>
                    <div className="text-[11px] font-mono text-stone-600 border-t border-stone-100 pt-3">
                      <p>📧 guidance@nooralmasoomeen.org</p>
                      <p className="mt-1">📞 +1 (313) 555-0199 (Ext. 3)</p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-stone-200/60 shadow-xs text-left">
                    <span className="text-emerald-700 font-bold text-xs uppercase tracking-wider block mb-2">Office 04</span>
                    <h4 className="font-serif font-bold text-stone-900 text-lg mb-1.5">Sponsorship Relations</h4>
                    <p className="text-stone-500 text-xs leading-relaxed mb-4">Checking orphan updates, school portfolios, Zainabiyah surgery status reports, or modifying recurring sponsorship pledges.</p>
                    <div className="text-[11px] font-mono text-stone-600 border-t border-stone-100 pt-3">
                      <p>📧 support@nooralmasoomeen.org</p>
                      <p className="mt-1">📞 +1 (313) 555-0199 (Ext. 4)</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8 text-left">
                  {/* Left Column: Tax Exemption Alert */}
                  <div className="lg:col-span-7 bg-amber-50 border border-amber-200 rounded-3xl p-6 md:p-8">
                    <h4 className="font-serif font-bold text-amber-950 text-lg flex items-center mb-3">
                      <span className="mr-2">⚖️</span> Certified 501(c)(3) Tax Exemption
                    </h4>
                    <p className="text-stone-700 text-xs md:text-sm leading-relaxed mb-4">
                      Noor Al Masoomeen Sanctuary for Youth, Inc. is a fully registered New York State non-profit organization holding federal 501(c)(3) status. All religious donations—including alms, direct Zakat, and humanitarian sponsorship packages—are eligible for tax deduction statements as per US Internal Revenue Service regulations.
                    </p>
                    <div className="border-t border-amber-200/60 pt-4 mt-4 text-stone-600 text-xs space-y-1">
                      <p><strong>EIN (Tax ID):</strong> 47-3829104</p>
                      <p><strong>NYS Registration No:</strong> 45-92-31</p>
                    </div>
                  </div>

                  {/* Right Column: Appointment Guide */}
                  <div className="lg:col-span-5 bg-emerald-50/50 border border-emerald-100/80 rounded-3xl p-6 md:p-8">
                    <h4 className="font-serif font-bold text-stone-900 text-lg flex items-center mb-3">
                      <span className="mr-2">📅</span> Scholar Appointments & Counsel
                    </h4>
                    <p className="text-stone-700 text-xs md:text-sm leading-relaxed mb-4">
                      Believers can arrange private, confidential virtual sessions or face-to-face scholar counseling at our Dearborn office.
                    </p>
                    <button 
                      onClick={() => {
                        const formBlock = document.getElementById('contact-form-block');
                        if (formBlock) {
                          formBlock.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-xs transition"
                    >
                      Inquire About Scholar Meeting
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        } />

      </Routes>

      {/* Global Footer (Contains Contact Form and Headquarters Info) */}
      <ContactFooter />

    </div>
  );
}
