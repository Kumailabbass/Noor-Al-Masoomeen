import { ShiaEvent } from '../types';
import { shiaEvents } from '../data/shiaEvents';

/**
 * Robust conversion of Gregorian date to Hijri date using tabular Islamic calendar algorithm.
 * Supports a custom day adjustment (vital for matching local moonsighting outcomes).
 */
export function getHijriDate(date: Date, adjustment: number = 0): {
  day: number;
  month: number;
  year: number;
  monthName: string;
} {
  // Apply manual adjustment in days
  const time = date.getTime() + adjustment * 24 * 60 * 60 * 1000;
  const adjustedDate = new Date(time);
  
  let d = adjustedDate.getDate();
  let m = adjustedDate.getMonth() + 1;
  let y = adjustedDate.getFullYear();

  if (m < 3) {
    y -= 1;
    m += 12;
  }

  const a = Math.floor(y / 100);
  const b = Math.floor(a / 4);
  const c = 2 - a + b;
  const e = Math.floor(365.25 * (y + 4716));
  const f = Math.floor(30.6001 * (m + 1));
  const jd = c + d + e + f - 1524.5; // Julian Day

  const epoch = 1948439.5;
  const cycle = 10631;
  const cycleYear = 30;
  
  const shift = jd - epoch;
  const hCycles = Math.floor(shift / cycle);
  let hRemainder = shift % cycle;
  
  if (hRemainder < 0) {
    hRemainder += cycle;
  }
  
  let hYearInCycle = 0;
  let cumulativeDays = 0;
  const leapYears = [2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29];
  
  for (let i = 1; i <= 30; i++) {
    let daysInYear = 354;
    if (leapYears.includes(i)) {
      daysInYear = 355;
    }
    if (hRemainder < cumulativeDays + daysInYear) {
      hYearInCycle = i;
      break;
    }
    cumulativeDays += daysInYear;
  }
  
  const hYear = hCycles * cycleYear + hYearInCycle;
  const daysInThisYear = hRemainder - cumulativeDays;
  
  let hMonth = 0;
  let monthAcc = 0;
  for (let mIdx = 1; mIdx <= 12; mIdx++) {
    let mDays = mIdx % 2 === 1 ? 30 : 29;
    if (mIdx === 12 && leapYears.includes(hYearInCycle)) {
      mDays = 30;
    }
    
    if (daysInThisYear < monthAcc + mDays) {
      hMonth = mIdx;
      break;
    }
    monthAcc += mDays;
  }
  
  const hDay = Math.floor(daysInThisYear - monthAcc) + 1;
  
  const islamicMonths = [
    'Muharram',
    'Safar',
    'Rabi al-Awwal',
    'Rabi al-Thani',
    'Jumada al-Awwal',
    'Jumada al-Thani',
    'Rajab',
    'Shaban',
    'Ramadhan',
    'Shawwal',
    'Dhu al-Qadah',
    'Dhu al-Hijjah'
  ];
  
  // Boundary constraints
  const finalMonth = Math.min(Math.max(hMonth, 1), 12);
  const finalDay = Math.min(Math.max(hDay, 1), 30);

  return {
    day: finalDay,
    month: finalMonth,
    year: hYear,
    monthName: islamicMonths[finalMonth - 1]
  };
}

/**
 * Finds all Shia events occurring on a specific Hijri day and month.
 */
export function getShiaEventsForHijriDate(day: number, month: number): ShiaEvent[] {
  return shiaEvents.filter(event => event.hijriDate.day === day && event.hijriDate.month === month);
}

/**
 * Formats a Hijri date cleanly for display.
 */
export function formatHijriDate(day: number, monthName: string, year: number): string {
  return `${day} ${monthName} ${year} AH`;
}
