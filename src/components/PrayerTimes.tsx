import { useState, useEffect } from 'react';
import { Clock, MapPin, Calendar, Compass, ShieldAlert } from 'lucide-react';
import { US_CITIES, calculateShiaPrayers } from '../utils/prayers';
import { getHijriDate, formatHijriDate } from '../utils/calendar';
import { PrayerTime } from '../types';

export default function PrayerTimes() {
  const [selectedCityIdx, setSelectedCityIdx] = useState(0);
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [prayerTimes, setPrayerTimes] = useState<PrayerTime | null>(null);
  const [nextPrayerName, setNextPrayerName] = useState<string>('');
  const [nextPrayerTimeStr, setNextPrayerTimeStr] = useState<string>('');
  const [countdown, setCountdown] = useState<string>('');

  const city = US_CITIES[selectedCityIdx];
  const dateObj = new Date(selectedDate + 'T12:00:00'); // Midday to ensure offset safety
  const hijri = getHijriDate(dateObj, city.hijriAdjustment);

  // Recalculate prayer times whenever city or date changes
  useEffect(() => {
    const times = calculateShiaPrayers(
      dateObj,
      city.latitude,
      city.longitude,
      city.timezone
    );
    setPrayerTimes(times);
  }, [selectedCityIdx, selectedDate]);

  // Determine next prayer and update countdown
  useEffect(() => {
    if (!prayerTimes) return;

    const interval = setInterval(() => {
      const now = new Date();
      
      // Parse prayer times into Date objects for comparison
      const parseTimeToToday = (timeStr: string) => {
        const [time, ampm] = timeStr.split(' ');
        let [hours, minutes] = time.split(':').map(Number);
        if (ampm === 'PM' && hours !== 12) hours += 12;
        if (ampm === 'AM' && hours === 12) hours = 0;
        
        const d = new Date(now);
        d.setHours(hours, minutes, 0, 0);
        return d;
      };

      const prayerList = [
        { name: 'Fajr', time: parseTimeToToday(prayerTimes.fajr) },
        { name: 'Sunrise', time: parseTimeToToday(prayerTimes.sunrise), isSilent: true },
        { name: 'Dhuhr', time: parseTimeToToday(prayerTimes.dhuhr) },
        { name: 'Asr', time: parseTimeToToday(prayerTimes.asr) },
        { name: 'Sunset', time: parseTimeToToday(prayerTimes.sunset), isSilent: true },
        { name: 'Maghrib', time: parseTimeToToday(prayerTimes.maghrib) },
        { name: 'Isha', time: parseTimeToToday(prayerTimes.isha) },
      ];

      // Sort prayers chronologically for today
      let next = prayerList.find(p => p.time > now);

      if (!next) {
        // If all prayers today have passed, the next prayer is Fajr tomorrow
        const tomorrowFajr = parseTimeToToday(prayerTimes.fajr);
        tomorrowFajr.setDate(tomorrowFajr.getDate() + 1);
        next = { name: 'Fajr', time: tomorrowFajr };
      }

      // Format next prayer name and time
      setNextPrayerName(next.name);
      
      // Get human readable time
      const h = next.time.getHours();
      const m = next.time.getMinutes();
      const ampm = h >= 12 ? 'PM' : 'AM';
      const displayH = h % 12 === 0 ? 12 : h % 12;
      const displayM = m.toString().padStart(2, '0');
      setNextPrayerTimeStr(`${displayH}:${displayM} ${ampm}`);

      // Calculate countdown diff
      const diffMs = next.time.getTime() - now.getTime();
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const diffSeconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      const hourPad = diffHours.toString().padStart(2, '0');
      const minPad = diffMinutes.toString().padStart(2, '0');
      const secPad = diffSeconds.toString().padStart(2, '0');

      setCountdown(`${hourPad}:${minPad}:${secPad}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [prayerTimes]);

  if (!prayerTimes) return null;

  const prayersDisplay = [
    { key: 'fajr', label: 'Fajr (Dawn)', value: prayerTimes.fajr, desc: 'Twilight angle at 16.5°' },
    { key: 'sunrise', label: 'Sunrise (Shorooq)', value: prayerTimes.sunrise, desc: 'Solar upper limb boundary', isSecondary: true },
    { key: 'dhuhr', label: 'Dhuhr (Midday)', value: prayerTimes.dhuhr, desc: 'Solar transit zenith' },
    { key: 'asr', label: 'Asr (Afternoon)', value: prayerTimes.asr, desc: 'Jafari standard phase' },
    { key: 'sunset', label: 'Sunset (Ghoroob)', value: prayerTimes.sunset, desc: 'Solar disk disappearance', isSecondary: true },
    { key: 'maghrib', label: 'Maghrib (Evening)', value: prayerTimes.maghrib, desc: 'Eastern redness clearance (4°)' },
    { key: 'isha', label: 'Isha (Night)', value: prayerTimes.isha, desc: 'Astronomical night angle (14°)' }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-stone-50 to-white scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-700 font-serif font-bold text-sm tracking-widest uppercase">
            Faith and Practice
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-stone-900 mt-2">
            US Shia Fiqh Prayer Times
          </h2>
          <p className="mt-4 text-stone-600 font-sans">
            Accurate astronomical calculations configured for Shia Jafari jurisprudence (Fajr at 16.5°, Maghrib at 4° Eastern redness disappearance). Select your city below to get precise, real-time calculations.
          </p>
        </div>

        {/* Dashboard Box */}
        <div className="bg-white rounded-3xl border border-stone-200/80 shadow-md p-6 md:p-10 mb-12">
          
          {/* Controls Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center pb-8 border-b border-stone-100">
            
            {/* City Selector */}
            <div id="city-selector-block" className="space-y-2">
              <label htmlFor="city-select" className="text-xs font-sans font-bold text-stone-500 uppercase tracking-widest flex items-center">
                <MapPin className="w-3.5 h-3.5 text-emerald-700 mr-1.5" />
                Select US City
              </label>
              <select
                id="city-select"
                value={selectedCityIdx}
                onChange={(e) => setSelectedCityIdx(Number(e.target.value))}
                className="w-full bg-stone-50 border border-stone-200 text-stone-900 px-4 py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all text-sm"
              >
                {US_CITIES.map((c, idx) => (
                  <option key={idx} value={idx}>
                    {c.cityName}, {c.state}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Selector */}
            <div id="date-selector-block" className="space-y-2">
              <label htmlFor="date-input" className="text-xs font-sans font-bold text-stone-500 uppercase tracking-widest flex items-center">
                <Calendar className="w-3.5 h-3.5 text-emerald-700 mr-1.5" />
                Select Date
              </label>
              <input
                id="date-input"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 text-stone-900 px-4 py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all text-sm"
              />
            </div>

            {/* Live Next Prayer Alert */}
            <div id="next-prayer-block" className="bg-emerald-50/70 border border-emerald-100/80 rounded-2xl p-4 flex items-center justify-between space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-emerald-600 flex items-center justify-center text-amber-300 shadow-md">
                  <Clock className="w-6 h-6 animate-spin" style={{ animationDuration: '40s' }} />
                </div>
                <div>
                  <h4 className="text-xs font-sans font-bold text-stone-500 uppercase tracking-wider">
                    Next Prayer: {nextPrayerName}
                  </h4>
                  <p className="text-lg font-serif font-black text-stone-900 leading-none mt-1">
                    {nextPrayerTimeStr}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-sans text-emerald-800 font-bold uppercase tracking-widest bg-emerald-100 px-2 py-0.5 rounded-full">
                  Time Remaining
                </span>
                <p className="font-mono text-xl font-bold text-emerald-900 mt-1 leading-none">
                  {countdown || 'Calculating...'}
                </p>
              </div>
            </div>

          </div>

          {/* Hijri Banner Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between py-6 gap-4">
            <div>
              <p className="text-sm font-sans text-stone-500">
                Selected Coordinates: <strong className="text-stone-800">{city.latitude.toFixed(4)}° N</strong>, <strong className="text-stone-800">{city.longitude.toFixed(4)}° W</strong>
              </p>
            </div>
            <div className="flex items-center space-x-2 text-stone-800 bg-amber-50 border border-amber-200/50 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span>Islamic Date: <strong>{formatHijriDate(hijri.day, hijri.monthName, hijri.year)}</strong></span>
            </div>
          </div>

          {/* Prayer Cards Grid */}
          <div id="prayer-cards-grid" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 md:gap-6">
            {prayersDisplay.map((prayer) => {
              const isNext = nextPrayerName === prayer.label.split(' ')[0];
              const isSec = prayer.isSecondary;
              
              return (
                <div
                  key={prayer.key}
                  id={`prayer-card-${prayer.key}`}
                  className={`relative rounded-2xl p-4 md:p-5 border transition-all ${
                    isNext
                      ? 'bg-gradient-to-b from-emerald-600 to-teal-800 border-emerald-500 text-white shadow-lg scale-105 z-10'
                      : isSec
                      ? 'bg-stone-50/50 border-stone-200 text-stone-800 opacity-80'
                      : 'bg-white border-stone-200 text-stone-800 hover:border-emerald-300'
                  }`}
                >
                  {isNext && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-amber-400 text-stone-950 font-sans font-extrabold text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded-full shadow-md">
                      Current Focus
                    </div>
                  )}
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <h4 className={`text-xs font-sans font-bold uppercase tracking-wider ${isNext ? 'text-amber-300' : 'text-stone-500'}`}>
                        {prayer.label}
                      </h4>
                      <p className={`text-xs font-sans mt-1 ${isNext ? 'text-emerald-100' : 'text-stone-400'}`}>
                        {prayer.desc}
                      </p>
                    </div>
                    <div className="mt-6">
                      <p className={`text-lg md:text-xl font-serif font-black ${isNext ? 'text-white' : 'text-stone-900'}`}>
                        {prayer.value}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Shia Fiqh Notice / Education Box */}
          <div id="fiqh-notice-box" className="mt-10 bg-stone-50 border border-stone-200 rounded-2xl p-5 text-xs text-stone-600 space-y-3 leading-relaxed">
            <h5 className="font-sans font-bold text-stone-800 uppercase tracking-widest flex items-center">
              <Compass className="w-4 h-4 text-emerald-700 mr-2" />
              Jurisprudential Principles (Shia Jafari Fiqh)
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p>
                  <strong>Fajr Calculation:</strong> Based on the dawn twilight when the sun is 16.5 degrees below the horizon, representing the standard Jafari criterion.
                </p>
                <p className="mt-2">
                  <strong>Maghrib Timing:</strong> Shia Jafari jurisprudence dictates that sunset is not sufficient for Maghrib prayer. One must wait for the Eastern redness (Humra al-Mashriqiyya) to clear the sky, which corresponds to approximately 4 degrees below the horizon (about 15-20 minutes after solar sunset).
                </p>
              </div>
              <div>
                <p>
                  <strong>Dhuhr & Asr:</strong> Under Shia Fiqh, once Dhuhr sets in, both Dhuhr and Asr prayers can be performed sequentially (Mushtarak time), although praying them at their respective prime hours is highly recommended.
                </p>
                <p className="mt-2">
                  <strong>Isha Time:</strong> Starts immediately after Maghrib has been performed and is calculated astronomically at 14.0 degrees below the horizon (the departure of western twilight redness).
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
