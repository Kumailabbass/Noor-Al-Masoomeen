import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Send, ShieldCheck, CheckCircle, Heart } from 'lucide-react';

export default function ContactFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Query');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmitContact = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert('Please fill out all required contact fields.');
      return;
    }

    setSending(true);

    setTimeout(() => {
      setSending(false);
      setSentSuccess(true);
      // reset
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  const quickLinks = [
    { path: '/about', label: 'About Our Mission' },
    { path: '/initiatives', label: 'Humanitarian Projects' },
    { path: '/services', label: 'Services & Fiqh Tools' },
    { path: '/donate', label: 'Calculate Alms & Khums' },
    { path: '/media', label: 'Media Hub & News' },
    { path: '/contact', label: 'Contact Secretariat' }
  ];

  return (
    <footer id="contact" className="bg-stone-950 text-white pt-20 pb-10 scroll-mt-10 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contact Us Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-stone-800">
          
          {/* Contact Details (Col span 5) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-amber-400 font-serif font-bold text-xs uppercase tracking-widest block">
                Get In Touch
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-black leading-tight">
                Contact Our Secretariat
              </h3>
              <p className="text-xs md:text-sm text-stone-400 leading-relaxed">
                Have questions regarding Khums rules, sponsoring a specific orphan, tax invoices, or arranging a human scholar counseling appointment? Contact our headquarters in Dearborn, Michigan.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3.5 text-xs md:text-sm text-stone-300">
                <div className="p-2.5 bg-stone-900 border border-stone-800 rounded-xl text-amber-400 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white">Central Office Address</h5>
                  <p className="text-stone-400 mt-1">14201 Ford Road, Suite 210, Dearborn, MI 48126, United States</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 text-xs md:text-sm text-stone-300">
                <div className="p-2.5 bg-stone-900 border border-stone-800 rounded-xl text-amber-400 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white">Support Hotline</h5>
                  <p className="text-stone-400 mt-1">+1 (313) 555-0199</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 text-xs md:text-sm text-stone-300">
                <div className="p-2.5 bg-stone-900 border border-stone-800 rounded-xl text-amber-400 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white">Secretariat Email</h5>
                  <p className="text-stone-400 mt-1">secretariat@nooralmasoomeen.org</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 text-xs md:text-sm text-stone-300">
                <div className="p-2.5 bg-stone-900 border border-stone-800 rounded-xl text-amber-400 flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white">Operating Hours</h5>
                  <p className="text-stone-400 mt-1">Mon - Fri: 9:00 AM - 5:00 PM (EST)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form (Col span 7) */}
          <div id="contact-form-block" className="lg:col-span-7 bg-stone-900 border border-stone-800 rounded-3xl p-6 md:p-8 relative">
            
            {sentSuccess && (
              <div className="absolute inset-0 bg-stone-900/95 backdrop-blur-xs rounded-3xl z-10 flex flex-col items-center justify-center text-center p-6">
                <CheckCircle className="w-14 h-14 text-emerald-500 mb-4 animate-bounce" />
                <h4 className="font-serif font-bold text-white text-lg">
                  Inquiry Dispatched Successfully
                </h4>
                <p className="text-stone-400 text-xs mt-2 max-w-md">
                  Thank you for reaching out. A representative from the Noor Al Masoomeen Secretariat has logged your inquiry and will revert to you within 24 business hours.
                </p>
                <button
                  onClick={() => setSentSuccess(false)}
                  className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-xl text-xs font-bold transition"
                >
                  Send Another Inquiry
                </button>
              </div>
            )}

            <form onSubmit={handleSubmitContact} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="contact-name" className="text-[10px] font-sans font-bold text-stone-400 uppercase tracking-wider">
                    Your Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ali Reza"
                    className="w-full bg-stone-950 border border-stone-800 text-white px-4 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-400 text-xs md:text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="contact-email" className="text-[10px] font-sans font-bold text-stone-400 uppercase tracking-wider">
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. reza@example.com"
                    className="w-full bg-stone-950 border border-stone-800 text-white px-4 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-400 text-xs md:text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-subject" className="text-[10px] font-sans font-bold text-stone-400 uppercase tracking-wider">
                  Inquiry Subject
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 text-white px-4 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-400 text-xs md:text-sm font-semibold"
                >
                  <option value="General Query">General Inquiry</option>
                  <option value="Sponsorship Program">Orphan Sponsorship Inquiry</option>
                  <option value="Khums Receipt">Khums / Wajib Audit receipt issue</option>
                  <option value="Alim Consult">Schedule Alim Counseling</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-message" className="text-[10px] font-sans font-bold text-stone-400 uppercase tracking-wider">
                  Detailed Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="State your question or request clearly..."
                  className="w-full bg-stone-950 border border-stone-800 text-white px-4 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-400 text-xs md:text-sm"
                ></textarea>
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                disabled={sending}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-stone-950 font-sans font-extrabold py-3.5 px-6 rounded-xl shadow-lg transition-transform active:scale-98 flex items-center justify-center space-x-1.5 text-xs"
              >
                {sending ? (
                  <>
                    <Clock className="w-4.5 h-4.5 animate-spin" />
                    <span>Transmitting Dispatch...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message to Secretariat</span>
                  </>
                )}
              </button>
            </form>

          </div>

        </div>

        {/* Global Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-16 text-xs md:text-sm text-stone-450 border-b border-stone-900">
          
          {/* Logo brand (Col span 4) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-600 to-teal-850 text-amber-300 flex items-center justify-center font-serif text-lg font-bold">
                نور
              </div>
              <h4 className="text-lg font-serif font-black text-white">Noor Al Masoomeen</h4>
            </div>
            
            <p className="text-xs text-stone-400 leading-relaxed italic">
              "The best of people are those who are most beneficial to people." <br /> — Holy Prophet Muhammad (S)
            </p>

            <div className="pt-2">
              <p className="text-[10px] font-sans text-stone-500 uppercase tracking-widest font-bold">
                Religious Authority Alignment
              </p>
              <p className="text-stone-400 text-xs mt-1">
                Channeling obligatory and recommended funds in perfect alignment with contemporary Jafari Jurisprudence (Fatwas of leading Shia Maraji').
              </p>
            </div>
          </div>

          {/* Quick links (Col span 3) */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="font-sans font-bold text-white uppercase tracking-wider text-xs">
              Quick Portals
            </h5>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="text-stone-400 hover:text-amber-400 transition text-xs block text-left"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories / Tags (Col span 3) */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="font-sans font-bold text-white uppercase tracking-wider text-xs">
              Classifications
            </h5>
            <ul className="space-y-2 text-stone-400 text-xs">
              <li>• Sehm-e-Imam (A.S.) Khums</li>
              <li>• Sehm-e-Sadat Khums</li>
              <li>• Mustahab Daily Sadqah</li>
              <li>• Orphan Sponsoring Programs</li>
              <li>• Zainab Clinic Free surgeries</li>
              <li>• Imam Sadiq IT Labs Fund</li>
            </ul>
          </div>

          {/* Tax Exemption badge (Col span 2) */}
          <div className="md:col-span-2 space-y-4">
            <h5 className="font-sans font-bold text-white uppercase tracking-wider text-xs">
              Legal Status
            </h5>
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 text-center space-y-2">
              <ShieldCheck className="w-8 h-8 text-emerald-500 mx-auto" />
              <p className="text-[10px] text-stone-350 leading-normal uppercase font-bold tracking-wider">
                501(c)(3) Exempt
              </p>
              <p className="text-[9px] text-stone-500 leading-normal">
                Noor Al Masoomeen is a registered non-profit organization.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
          <p>
            © 2026 Noor Al Masoomeen Association Inc. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-1.5 font-sans font-medium text-stone-400">
            <span>Formulated with sacred trust & care</span>
            <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />
            <span>for the global Shia community.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
