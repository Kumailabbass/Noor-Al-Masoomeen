import { useState } from 'react';
import { ChevronLeft, ChevronRight, Moon, Star, CalendarDays } from 'lucide-react';
import { getHijriDate, getShiaEventsForHijriDate, formatHijriDate } from '../utils/calendar';
import { ShiaEvent } from '../types';

export default function IslamicCalendar() {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [moonAdjustment, setMoonAdjustment] = useState<number>(0);

  // Get start of month and total days for the Gregorian grid
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const startDayOfWeek = firstDayOfMonth.getDay(); // 0 is Sunday, 6 is Saturday
  const totalDaysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const setToday = () => {
    setCurrentDate(new Date());
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Build grid data
  const gridCells = [];
  
  // Fill preceding empty cells
  for (let i = 0; i < startDayOfWeek; i++) {
    gridCells.push({ empty: true });
  }

  // Fill actual month days
  for (let d = 1; d <= totalDaysInMonth; d++) {
    const cellDate = new Date(year, month, d);
    const hijri = getHijriDate(cellDate, moonAdjustment);
    const events = getShiaEventsForHijriDate(hijri.day, hijri.month);

    gridCells.push({
      empty: false,
      gregorianDay: d,
      hijriDay: hijri.day,
      hijriMonthName: hijri.monthName,
      hijriYear: hijri.year,
      events,
      fullDate: cellDate,
      isToday: new Date().toDateString() === cellDate.toDateString()
    });
  }

  // Aggregate all events present in this month's cells for the bottom list
  const activeMonthEvents: { dateStr: string; event: ShiaEvent }[] = [];
  gridCells.forEach(cell => {
    if (!cell.empty && cell.events && cell.events.length > 0) {
      cell.events.forEach(event => {
        activeMonthEvents.push({
          dateStr: `${cell.gregorianDay} ${monthNames[month]} / ${cell.hijriDay} ${cell.hijriMonthName}`,
          event
        });
      });
    }
  });

  return (
    <section id="calendar" className="py-20 bg-stone-550/5 border-y border-stone-200/50 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-700 font-serif font-bold text-sm tracking-widest uppercase">
            Ahlul Bayt Calendar & Sacred Milestones
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-stone-900 mt-2">
            Islamic & Shia prospectus Calendar
          </h2>
          <p className="mt-4 text-stone-600 font-sans">
            Track key Shia Wiladats, Shahadats, and Islamic Holy Days. Since physical lunar visibility varies geographically, you can adjust the moon-sighting below to align dates dynamically with your local region.
          </p>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Calendar Controller & Grid (Col span 8) */}
          <div className="lg:col-span-8 bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm">
            
            {/* Header Control Panel */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-100 gap-4 mb-6">
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={prevMonth}
                  className="p-2 border border-stone-200 rounded-xl hover:bg-stone-50 text-stone-700 transition"
                  aria-label="Previous Month"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h3 className="text-xl font-serif font-black text-stone-900 min-w-[160px] text-center">
                  {monthNames[month]} {year}
                </h3>
                <button
                  onClick={nextMonth}
                  className="p-2 border border-stone-200 rounded-xl hover:bg-stone-50 text-stone-700 transition"
                  aria-label="Next Month"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Adjusters */}
              <div className="flex flex-wrap items-center gap-3">
                
                {/* Moon Sighting Adjustment */}
                <div className="flex items-center bg-stone-50 border border-stone-200 rounded-xl px-3 py-1.5">
                  <Moon className="w-4 h-4 text-emerald-700 mr-2" />
                  <span className="text-xs font-sans text-stone-500 font-bold uppercase tracking-wider mr-2">
                    Moon:
                  </span>
                  <select
                    id="moon-adjustment-select"
                    value={moonAdjustment}
                    onChange={(e) => setMoonAdjustment(Number(e.target.value))}
                    className="bg-transparent text-xs font-bold text-stone-900 focus:outline-none cursor-pointer"
                  >
                    <option value={-2}>-2 Days</option>
                    <option value={-1}>-1 Day</option>
                    <option value={0}>Standard (0)</option>
                    <option value={1}>+1 Day</option>
                    <option value={2}>+2 Days</option>
                  </select>
                </div>

                <button
                  onClick={setToday}
                  className="px-4 py-2 bg-stone-900 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs transition"
                >
                  Go to Today
                </button>

              </div>

            </div>

            {/* Days of Week Header */}
            <div className="grid grid-cols-7 gap-2 mb-2 text-center">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-[10px] md:text-xs font-sans font-bold text-stone-400 uppercase tracking-widest py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Cells Grid */}
            <div id="calendar-cells" className="grid grid-cols-7 gap-2 md:gap-3">
              {gridCells.map((cell, idx) => {
                if (cell.empty) {
                  return (
                    <div
                      key={`empty-${idx}`}
                      className="aspect-square bg-stone-50/40 rounded-xl border border-dashed border-stone-100/50"
                    ></div>
                  );
                }

                const hasEvents = cell.events && cell.events.length > 0;
                
                // Determine event visual borders
                let borderClass = 'border-stone-200';
                let bgClass = 'bg-white hover:border-emerald-500';
                if (cell.isToday) {
                  borderClass = 'border-amber-400 ring-2 ring-amber-100';
                  bgClass = 'bg-amber-50/20';
                } else if (hasEvents) {
                  const isShahadat = cell.events?.some(e => e.type === 'shahadat');
                  const isWiladat = cell.events?.some(e => e.type === 'wiladat' || e.type === 'eid');
                  
                  if (isShahadat) {
                    borderClass = 'border-rose-300';
                    bgClass = 'bg-rose-50/10 hover:border-rose-400';
                  } else if (isWiladat) {
                    borderClass = 'border-amber-300';
                    bgClass = 'bg-amber-50/20 hover:border-amber-400';
                  } else {
                    borderClass = 'border-emerald-300';
                    bgClass = 'bg-emerald-50/10 hover:border-emerald-400';
                  }
                }

                return (
                  <div
                    key={`day-${cell.gregorianDay}`}
                    id={`calendar-cell-${cell.gregorianDay}`}
                    className={`aspect-square p-2 border ${borderClass} ${bgClass} rounded-2xl transition-all relative flex flex-col justify-between`}
                  >
                    {/* Top Row: Dates */}
                    <div className="flex items-center justify-between">
                      <span className={`text-xs md:text-sm font-sans font-bold ${cell.isToday ? 'text-amber-700 font-extrabold' : 'text-stone-800'}`}>
                        {cell.gregorianDay}
                      </span>
                      <span className="text-[9px] md:text-[10px] font-serif text-emerald-800 font-medium">
                        {cell.hijriDay}
                      </span>
                    </div>

                    {/* Bottom Row: Event dot / Hijri Month (Small viewport hidden) */}
                    <div className="mt-1 flex-1 flex flex-col justify-end">
                      {cell.hijriDay === 1 && (
                        <div className="text-[8px] md:text-[9px] font-sans text-emerald-800 font-bold tracking-tight uppercase leading-none mb-1 text-center">
                          {cell.hijriMonthName.split(' ')[0]}
                        </div>
                      )}
                      
                      {/* Event indicators */}
                      {cell.events && cell.events.length > 0 && (
                        <div className="flex flex-wrap gap-1 justify-center">
                          {cell.events.map((e, eIdx) => {
                            const eventColor =
                              e.type === 'shahadat'
                                ? 'bg-rose-600'
                                : e.type === 'wiladat' || e.type === 'eid'
                                ? 'bg-amber-500'
                                : 'bg-emerald-600';
                            return (
                              <span
                                key={eIdx}
                                className={`w-1.5 h-1.5 rounded-full ${eventColor}`}
                                title={e.title}
                              ></span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Shia Events Ledger (Col span 4) */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            
            {/* Legend / Key Box */}
            <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-3">
              <h4 className="text-xs font-sans font-bold text-stone-500 uppercase tracking-widest flex items-center">
                <Moon className="w-4 h-4 text-emerald-700 mr-2" />
                Calendar Indicators
              </h4>
              <div className="grid grid-cols-3 gap-2 text-[10px] font-sans font-semibold">
                <div className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-amber-500"></span>
                  <span className="text-stone-700">Wiladat / Eid</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-rose-600"></span>
                  <span className="text-stone-700">Shahadat</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-emerald-600"></span>
                  <span className="text-stone-700">Holy Day</span>
                </div>
              </div>
            </div>

            {/* Upcoming Event List */}
            <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm flex-1 flex flex-col">
              <h4 className="text-xs font-sans font-bold text-stone-500 uppercase tracking-widest pb-4 border-b border-stone-100 flex items-center">
                <CalendarDays className="w-4.5 h-4.5 text-emerald-700 mr-2" />
                Events in {monthNames[month]}
              </h4>

              {activeMonthEvents.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
                  <Moon className="w-10 h-10 text-stone-300 stroke-1 animate-pulse mb-3" />
                  <p className="text-stone-400 text-xs">
                    No major Shia events recorded on the calendar for this Gregorian range.
                  </p>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto max-h-[350px] space-y-4 pt-4 pr-1 scrollbar-thin">
                  {activeMonthEvents.map(({ dateStr, event }, idx) => {
                    const badgeColor =
                      event.type === 'shahadat'
                        ? 'bg-rose-50 text-rose-800 border-rose-100'
                        : event.type === 'wiladat' || event.type === 'eid'
                        ? 'bg-amber-50 text-amber-800 border-amber-100'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-100';

                    const dotColor =
                      event.type === 'shahadat'
                        ? 'bg-rose-600'
                        : event.type === 'wiladat' || event.type === 'eid'
                        ? 'bg-amber-500'
                        : 'bg-emerald-600';

                    return (
                      <div
                        key={idx}
                        id={`upcoming-event-item-${event.id}`}
                        className="p-3.5 border border-stone-100 hover:border-stone-200 rounded-2xl bg-stone-50/50 hover:bg-white transition-all flex items-start space-x-3 text-left"
                      >
                        <span className={`w-2 h-2 rounded-full ${dotColor} mt-2 flex-shrink-0`}></span>
                        <div className="space-y-1">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-sans font-bold uppercase tracking-wider border ${badgeColor}`}>
                            {dateStr}
                          </span>
                          <h5 className="text-xs font-serif font-black text-stone-900 leading-snug">
                            {event.title}
                          </h5>
                          <p className="text-[11px] text-stone-500 leading-relaxed">
                            {event.description}
                          </p>
                          {event.associatedMasoom && (
                            <p className="text-[10px] text-emerald-700 font-sans font-bold flex items-center mt-1">
                              <Star className="w-3 h-3 text-amber-500 mr-1" />
                              Masoom: {event.associatedMasoom}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
