import { useState, useEffect, FormEvent } from 'react';
import { Heart, Landmark, CheckCircle, Shield, AlertTriangle, HelpCircle, Loader, DollarSign, Sparkles, UserCheck } from 'lucide-react';
import { DonationType, SponsorCampaign } from '../types';

interface DonationSystemProps {
  initialCampaignId?: string | null;
  onClearCampaign?: () => void;
}

export default function DonationSystem({ initialCampaignId, onClearCampaign }: DonationSystemProps) {
  // Donation Types Schema
  const donationTypes: DonationType[] = [
    { id: 'sadqah', name: 'Mustahab Sadqah (General Alms)', category: 'mustahab', description: 'Removes difficulties and cures ailments. Distributed to impoverished families daily.' },
    { id: 'khums-imam', name: 'Khums - Sehm-e-Imam (A.S.)', category: 'wajib', description: 'The share of our 12th Holy Imam. Used for Islamic education, seminary support, and approved welfare.', fields: ['Marja\' al-Taqlid'] },
    { id: 'khums-sadat', name: 'Khums - Sehm-e-Sadat', category: 'wajib', description: 'The share of the poor, orphan, or stranded descendants (Sayyids) of the Holy Prophet (S).', fields: ['Marja\' al-Taqlid'] },
    { id: 'fitrah', name: 'Zakat al-Fitrah', category: 'wajib', description: 'Obligatory charity given on Eid al-Fitr. Equivalent to 3kg of local staple food per head.' },
    { id: 'kaffarah', name: 'Kaffarah (Expiation for Missed Fasts)', category: 'wajib', description: 'Compensation for missed fasts or violations. Distributed strictly as grain/food to poor.' },
    { id: 'orphan-care', name: 'Orphan Sponsorship Fund', category: 'mustahab', description: 'Sponsor food, schooling, and shelter for orphaned children in Holy cities of Najaf & Karbala.' },
    { id: 'medical-clinic', name: 'Zainabiyah Medical Fund', category: 'mustahab', description: 'Directly finances lifesaving surgeries, medicine, and wellness operations for poor patients.' },
    { id: 'education-school', name: 'Imam Sadiq Education Fund', category: 'mustahab', description: 'Supplies schooling books, coding computers, and builds modern classrooms for orphan students.' }
  ];

  // Live Appeals
  const initialCampaigns: SponsorCampaign[] = [
    {
      id: 'zainab-clinic',
      title: 'Sayyida Zainab (A.S.) Maternity Wing',
      description: 'Building critical healthcare units for impoverished mothers and infants in underserved regions.',
      targetAmount: 100000,
      raisedAmount: 85200,
      imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
      category: 'medical'
    },
    {
      id: 'najaf-orphans',
      title: 'Najaf Scholar Orphans Sponsorship',
      description: 'Funding full annual academic tuition and housing for 150 orphaned children of the Ahlul Bayt.',
      targetAmount: 60000,
      raisedAmount: 42100,
      imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80',
      category: 'education'
    },
    {
      id: 'iraq-water-wells',
      title: 'Mawla Ali Clean Water Wells',
      description: 'Drilling solar-powered deep-water filtration units in desert sectors of Southern Iraq and Asia.',
      targetAmount: 35000,
      raisedAmount: 29800,
      imageUrl: 'https://images.unsplash.com/photo-1504156806644-815f844297b2?auto=format&fit=crop&w=600&q=80',
      category: 'general'
    }
  ];

  const [campaigns, setCampaigns] = useState<SponsorCampaign[]>(initialCampaigns);
  
  // Form states
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [selectedDonationId, setSelectedDonationId] = useState('sadqah');
  const [customAmount, setCustomAmount] = useState('50');
  const [selectedMarja, setSelectedMarja] = useState('Ayatollah Sayyid Ali al-Sistani');
  const [isWajibDisclaimer, setIsWajibDisclaimer] = useState(false);

  // Simulated Payment engine
  const [processing, setProcessing] = useState(false);
  const [receipt, setReceipt] = useState<any | null>(null);

  // Auto-fill form if initialCampaignId changes
  useEffect(() => {
    if (initialCampaignId) {
      const cmp = campaigns.find(c => c.id === initialCampaignId);
      if (cmp) {
        if (cmp.category === 'medical') setSelectedDonationId('medical-clinic');
        else if (cmp.category === 'education') setSelectedDonationId('education-school');
        else setSelectedDonationId('sadqah');
        setCustomAmount('100');
        // Scroll to form
        const el = document.getElementById('donate-anchor');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [initialCampaignId]);

  const selectedType = donationTypes.find(t => t.id === selectedDonationId) || donationTypes[0];

  const handleProcessDonation = (e: FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !donorEmail.trim() || !customAmount || Number(customAmount) <= 0) {
      alert('Please fill all mandatory donor fields correctly.');
      return;
    }

    setProcessing(true);

    setTimeout(() => {
      // Complete simulation and raise Campaign counter dynamically if related
      const amountNum = Number(customAmount);
      
      if (initialCampaignId) {
        setCampaigns(prev => prev.map(c => {
          if (c.id === initialCampaignId) {
            return { ...c, raisedAmount: c.raisedAmount + amountNum };
          }
          return c;
        }));
      } else {
        // Fallback matching
        if (selectedDonationId === 'medical-clinic') {
          setCampaigns(prev => prev.map(c => c.id === 'zainab-clinic' ? { ...c, raisedAmount: c.raisedAmount + amountNum } : c));
        } else if (selectedDonationId === 'education-school' || selectedDonationId === 'orphan-care') {
          setCampaigns(prev => prev.map(c => c.id === 'najaf-orphans' ? { ...c, raisedAmount: c.raisedAmount + amountNum } : c));
        }
      }

      setReceipt({
        id: `NMN-${Date.now().toString().slice(-6).toUpperCase()}`,
        donorName,
        donorEmail,
        amount: amountNum,
        type: selectedType.name,
        date: new Date().toLocaleDateString(),
        marja: selectedType.category === 'wajib' && selectedType.fields ? selectedMarja : null,
        dua: selectedType.category === 'wajib' 
          ? "أَجَرَكَ اللهُ فِيما أَعْطَيْتَ، وَبارَكَ لَكَ فِيما أَبْقَيْتَ\n(May Allah reward you for what you have given, and bless what you have left behind.)"
          : "صَنَائِعُ الْمَعْرُوفِ تَقِي مَصَارِعَ السُّوءِ\n(Acts of goodness shield against tragic fates. May Allah accept your continuous charity.)"
      });

      setProcessing(false);
      // Clean form
      setDonorName('');
      setDonorEmail('');
      setCustomAmount('50');
      if (onClearCampaign) onClearCampaign();
    }, 2000);
  };

  const selectCampaignForDonation = (campaign: SponsorCampaign) => {
    if (campaign.category === 'medical') setSelectedDonationId('medical-clinic');
    else if (campaign.category === 'education') setSelectedDonationId('education-school');
    else setSelectedDonationId('sadqah');
    setCustomAmount('250');
    // Set focus on form
    const el = document.getElementById('donate-anchor');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-20">
      
      {/* 1. Live Appeals Section */}
      <section id="live-appeals-block" className="scroll-mt-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 bg-rose-50 border border-rose-100 px-3 py-1 rounded-full text-rose-800 text-xs font-semibold uppercase tracking-wider mb-3 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-rose-600"></span>
            <span>Live Appeal Projects</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-serif font-black text-stone-900">
            Urgent Sponsoring Campaigns
          </h3>
          <p className="mt-3 text-sm text-stone-600">
            These active campaigns require urgent crowd-funding. Click 'Support Appeal' to automatically set up the donation calculator.
          </p>
        </div>

        {/* Campaign Cards Grid */}
        <div id="appeals-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {campaigns.map((campaign) => {
            const percentage = Math.min(Math.round((campaign.raisedAmount / campaign.targetAmount) * 100), 100);
            return (
              <div
                key={campaign.id}
                id={`campaign-card-${campaign.id}`}
                className="bg-white border border-stone-200/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-stone-100">
                    <img
                      src={campaign.imageUrl}
                      alt={campaign.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-emerald-600 text-white font-sans font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                      {campaign.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <h4 className="text-lg font-serif font-bold text-stone-950 leading-tight">
                      {campaign.title}
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed text-left">
                      {campaign.description}
                    </p>

                    {/* Progress Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-stone-500">Raised: ${campaign.raisedAmount.toLocaleString()}</span>
                        <span className="text-emerald-700">{percentage}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-600 to-teal-500 rounded-full transition-all duration-1000"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-stone-400 font-medium">
                        <span>Goal: ${campaign.targetAmount.toLocaleString()}</span>
                        <span>Sponsors Needed</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => selectCampaignForDonation(campaign)}
                    className="w-full bg-stone-50 border border-stone-200 hover:bg-emerald-50 hover:border-emerald-300 text-stone-800 hover:text-emerald-800 font-bold py-3 px-4 rounded-xl text-xs transition"
                  >
                    Support Appeal Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* <section id="donate-anchor" className="scroll-mt-24">
        <div className="bg-white rounded-3xl border border-stone-200/90 shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          <div className="lg:col-span-5 bg-gradient-to-b from-stone-900 to-teal-950 text-white p-8 md:p-12 flex flex-col justify-between text-left">
            <div>
              <div className="inline-flex items-center space-x-1 bg-teal-900/40 border border-teal-800 px-3 py-1 rounded-full text-amber-300 text-[10px] font-bold uppercase tracking-widest mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Secure Shia Charity portal</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-black leading-tight">
                Empower Lives in the Path of Masoomeen (A.S.)
              </h3>
              <p className="mt-4 text-xs md:text-sm text-stone-300 leading-relaxed">
                Whether fulfilling your obligatory religious duties (**Wajib Alms** like Khums & Fitrah) or offering voluntary alms (**Sadaqah**), our streamlined platform handles your donations with absolute accountability and sacred trust.
              </p>
            </div>

            <div className="mt-8 space-y-4 pt-6 border-t border-teal-900/80">
              <div className="flex items-start space-x-3">
                <Shield className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <h5 className="text-xs font-sans font-bold text-white uppercase tracking-wider">
                    Official Shari'ah Auditing
                  </h5>
                  <p className="text-[11px] text-stone-400 mt-1">
                    All collected Khums shares are channeled specifically to poor Sadat or verified Marja offices with official receipts.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Landmark className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <h5 className="text-xs font-sans font-bold text-white uppercase tracking-wider">
                    Complete 100% Donation Policy
                  </h5>
                  <p className="text-[11px] text-stone-400 mt-1">
                    Every voluntary cent goes directly to purchasing medical supplies, textbooks, or nourishment packets. Zero processing deductions.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 text-[10px] text-stone-500 font-sans uppercase tracking-widest">
              Noor Al Masoomeen Org • United States Base
            </div>
          </div>

          <div id="calculator-form-panel" className="lg:col-span-7 p-6 md:p-12 bg-white relative">
            
            {processing && (
              <div className="absolute inset-0 bg-white/90 backdrop-blur-xs z-25 flex flex-col items-center justify-center text-center">
                <Loader className="w-12 h-12 text-emerald-600 animate-spin mb-4" />
                <h4 className="font-serif font-bold text-stone-900">
                  Processing Sacred Donation
                </h4>
                <p className="text-stone-500 text-xs mt-1 font-sans">
                  Configuring secure transaction channels and calculating shares...
                </p>
              </div>
            )}

            {receipt && (
              <div className="absolute inset-0 bg-white z-30 p-6 md:p-10 flex flex-col justify-between text-left">
                <div>
                  <div className="flex items-center space-x-3 pb-4 border-b border-stone-150 mb-6">
                    <CheckCircle className="w-10 h-10 text-emerald-600" />
                    <div>
                      <h4 className="font-serif font-bold text-stone-950 text-lg leading-tight">
                        Donation Received Successfully!
                      </h4>
                      <p className="text-[10px] text-stone-500 font-sans tracking-wide uppercase">
                        Receipt Ref: {receipt.id}
                      </p>
                    </div>
                  </div>

                  <div className="bg-stone-50 border border-stone-200/60 rounded-2xl p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-stone-400 font-medium font-sans">Sponsor Name:</span>
                        <p className="font-bold text-stone-900 mt-0.5">{receipt.donorName}</p>
                      </div>
                      <div>
                        <span className="text-stone-400 font-medium font-sans">Date:</span>
                        <p className="font-bold text-stone-900 mt-0.5">{receipt.date}</p>
                      </div>
                      <div>
                        <span className="text-stone-400 font-medium font-sans">Donation Category:</span>
                        <p className="font-bold text-stone-900 mt-0.5">{receipt.type}</p>
                      </div>
                      <div>
                        <span className="text-stone-400 font-medium font-sans">Amount Given:</span>
                        <p className="font-bold text-emerald-700 text-sm mt-0.5">${receipt.amount.toLocaleString()}</p>
                      </div>
                    </div>

                    {receipt.marja && (
                      <div className="pt-3 border-t border-stone-200 text-xs">
                        <span className="text-stone-400 font-medium font-sans">Marja' al-Taqlid Reference:</span>
                        <p className="font-bold text-stone-800 mt-0.5">{receipt.marja}</p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 bg-amber-50/50 border border-amber-200/40 rounded-2xl p-5 text-center">
                    <p className="text-stone-800 text-sm italic whitespace-pre-line leading-relaxed">
                      "{receipt.dua}"
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-stone-150 flex items-center justify-between">
                  <p className="text-[10px] text-stone-400 leading-snug">
                    A formal tax-deductible receipt has been dispatched to <strong className="text-stone-700">{receipt.donorEmail}</strong>.
                  </p>
                  <button
                    onClick={() => setReceipt(null)}
                    className="bg-stone-950 hover:bg-emerald-800 text-white px-5 py-2 rounded-xl text-xs font-bold transition"
                  >
                    Close Receipt
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleProcessDonation} className="space-y-6 text-left">
              <h4 className="text-lg font-serif font-bold text-stone-950 flex items-center pb-4 border-b border-stone-100">
                <Heart className="w-5 h-5 text-rose-600 mr-2" />
                Dynamic Alms Calculator
              </h4>

              <div className="space-y-2">
                <label htmlFor="donation-category-select" className="text-xs font-sans font-bold text-stone-500 uppercase tracking-widest">
                  Donation Classification
                </label>
                <select
                  id="donation-category-select"
                  value={selectedDonationId}
                  onChange={(e) => {
                    setSelectedDonationId(e.target.value);
                    if (e.target.value.startsWith('khums')) {
                      setIsWajibDisclaimer(true);
                    } else {
                      setIsWajibDisclaimer(false);
                    }
                  }}
                  className="w-full bg-stone-50 border border-stone-200 text-stone-900 px-4 py-3 rounded-xl font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-none text-sm"
                >
                  <optgroup label="Voluntary Mustahab Alms">
                    {donationTypes.filter(t => t.category === 'mustahab').map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Obligatory Wajib Alms">
                    {donationTypes.filter(t => t.category === 'wajib').map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </optgroup>
                </select>
                <p className="text-[11px] text-stone-400 leading-normal">
                  {selectedType.description}
                </p>
              </div>

              {selectedType.category === 'wajib' && selectedType.fields && (
                <div id="marja-select-block" className="space-y-2 bg-amber-50/40 border border-amber-200/30 rounded-2xl p-4">
                  <label htmlFor="marja-select" className="text-xs font-sans font-bold text-amber-900 uppercase tracking-wider flex items-center">
                    <UserCheck className="w-4 h-4 text-amber-700 mr-1.5" />
                    Marja' al-Taqlid (Ruling Authority)
                  </label>
                  <select
                    id="marja-select"
                    value={selectedMarja}
                    onChange={(e) => setSelectedMarja(e.target.value)}
                    className="w-full bg-white border border-amber-200 text-stone-900 px-3 py-2.5 rounded-xl font-medium focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                  >
                    <option value="Ayatollah Sayyid Ali al-Sistani">Grand Ayatollah Sayyid Ali al-Sistani</option>
                    <option value="Ayatollah Sayyid Ali Khamenei">Grand Ayatollah Sayyid Ali Khamenei</option>
                    <option value="Ayatollah Sayyid Muhammad Taqi al-Modarresi">Grand Ayatollah Sayyid Muhammad Taqi al-Modarresi</option>
                    <option value="General Jafari Approved (Noor Al Masoomeen Discretion)">General Shia Approved (Distribute to needy)</option>
                  </select>
                  <div className="text-[10px] text-amber-800 leading-relaxed flex items-start space-x-1 mt-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>Auditing Rule: Khums funds cannot be used for general charity unless authorized by a representative. We strictly seek and hold permissions for distribution.</span>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label htmlFor="donation-amount-input" className="text-xs font-sans font-bold text-stone-500 uppercase tracking-widest">
                  Donation Amount (USD)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <DollarSign className="w-5 h-5 text-stone-400" />
                  </div>
                  <input
                    id="donation-amount-input"
                    type="number"
                    min="1"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 text-stone-900 pl-10 pr-4 py-3 rounded-xl font-mono font-bold text-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all"
                  />
                </div>
                
                <div className="flex flex-wrap gap-2 pt-1">
                  {['25', '50', '100', '250', '500', '1000'].map((val) => (
                    <button
                      key={val}
                      id={`predefined-amount-${val}`}
                      type="button"
                      onClick={() => setCustomAmount(val)}
                      className={`px-3 py-1.5 border rounded-lg text-xs font-bold transition ${
                        customAmount === val
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      ${val}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="donor-name-input" className="text-xs font-sans font-bold text-stone-500 uppercase tracking-widest">
                    Full Name *
                  </label>
                  <input
                    id="donor-name-input"
                    type="text"
                    required
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="e.g. Hassan Raza"
                    className="w-full bg-stone-50 border border-stone-200 text-stone-900 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="donor-email-input" className="text-xs font-sans font-bold text-stone-500 uppercase tracking-widest">
                    Email Address *
                  </label>
                  <input
                    id="donor-email-input"
                    type="email"
                    required
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder="e.g. raza@example.com"
                    className="w-full bg-stone-50 border border-stone-200 text-stone-900 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm"
                  />
                </div>
              </div>

              {isWajibDisclaimer && (
                <div id="wajib-agreement-block" className="flex items-start space-x-2.5 bg-amber-50/50 border border-amber-200/30 p-3.5 rounded-xl">
                  <input
                    id="wajib-disclaimer-checkbox"
                    type="checkbox"
                    required
                    checked={isWajibDisclaimer && isWajibDisclaimer}
                    onChange={(e) => setIsWajibDisclaimer(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-stone-350 rounded mt-0.5"
                  />
                  <p className="text-[10px] text-stone-600 leading-snug">
                    I declare that this is an obligatory Wajib payment (Khums) and I authorize the Noor Al Masoomeen representative scholars to allocate these funds strictly matching my selected Marja's religious guidelines.
                  </p>
                </div>
              )}

              <button
                id="submit-donation-btn"
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-stone-950 font-sans font-extrabold py-4 px-6 rounded-2xl shadow-lg transition-transform active:scale-98 flex items-center justify-center space-x-2 text-sm"
              >
                <Heart className="w-4.5 h-4.5 text-stone-950 fill-stone-950" />
                <span>Complete Secure Donation of ${Number(customAmount || 0).toLocaleString()}</span>
              </button>

            </form>
          </div>

        </div>
      </section> */}

      {/* 3. Official Bank Details Section */}
      <section id="bank" className="scroll-mt-16 bg-stone-50 border border-stone-200 rounded-3xl p-6 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          
          <div className="lg:col-span-4 space-y-3">
            <div className="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-2xl w-fit">
              <Landmark className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-serif font-black text-stone-950">
              Direct Bank Wire Details
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              For heavy donations, corporate sponsorships, monthly standing orders, or checks, you may route funds directly into our verified US non-profit account details listed here.
            </p>
          </div>

          <div id="bank-details-ledger" className="lg:col-span-8 bg-white border border-stone-250/70 rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs md:text-sm">
              <div className="space-y-1">
                <span className="text-stone-400 font-medium">Bank Name:</span>
                <p className="font-serif font-black text-stone-900 text-sm md:text-base">Masoomeen Islamic Trust Bank N.A.</p>
              </div>
              <div className="space-y-1">
                <span className="text-stone-400 font-medium">Account Title:</span>
                <p className="font-serif font-black text-stone-900 text-sm md:text-base">Noor Al Masoomeen Association Inc.</p>
              </div>
              <div className="space-y-1">
                <span className="text-stone-400 font-medium">Routing Number (ABA):</span>
                <p className="font-mono font-bold text-stone-850 text-sm md:text-base">021000021</p>
              </div>
              <div className="space-y-1">
                <span className="text-stone-400 font-medium">Account Number:</span>
                <p className="font-mono font-bold text-stone-850 text-sm md:text-base">9821-3442-1200</p>
              </div>
              <div className="space-y-1">
                <span className="text-stone-400 font-medium">Swift / BIC Code:</span>
                <p className="font-mono font-bold text-stone-850 text-sm md:text-base">MITSUS33XXX</p>
              </div>
              <div className="space-y-1">
                <span className="text-stone-400 font-medium">Branch Location:</span>
                <p className="font-sans font-bold text-stone-800 text-sm">Dearborn, Michigan, United States</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 flex items-start space-x-2 text-[10px] text-stone-500 leading-normal">
              <Shield className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Checking instructions: Write checks payable strictly to "Noor Al Masoomeen Association Inc." and send them via courier to our central secretariat office listed in the contact section below. All wire receipts should be emailed to finance@nooralmasoomeen.org for tax deduction receipt dispatch.</span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
