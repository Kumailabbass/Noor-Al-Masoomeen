import { CityPrayerTimes, PrayerTime } from '../types';

export const US_CITIES: Omit<CityPrayerTimes, 'prayerTimes'>[] = [
  {
    cityName: 'Dearborn / Detroit',
    state: 'MI',
    timezone: 'America/New_York',
    latitude: 42.3223,
    longitude: -83.1763,
    hijriAdjustment: 0
  },
  {
    cityName: 'New York City',
    state: 'NY',
    timezone: 'America/New_York',
    latitude: 40.7128,
    longitude: -74.0060,
    hijriAdjustment: 0
  },
  {
    cityName: 'Los Angeles',
    state: 'CA',
    timezone: 'America/Los_Angeles',
    latitude: 34.0522,
    longitude: -118.2437,
    hijriAdjustment: 0
  },
  {
    cityName: 'Chicago',
    state: 'IL',
    timezone: 'America/Chicago',
    latitude: 41.8781,
    longitude: -87.6298,
    hijriAdjustment: 0
  },
  {
    cityName: 'Houston',
    state: 'TX',
    timezone: 'America/Chicago',
    latitude: 29.7604,
    longitude: -95.3698,
    hijriAdjustment: 0
  },
  {
    cityName: 'Dallas',
    state: 'TX',
    timezone: 'America/Chicago',
    latitude: 32.7767,
    longitude: -96.7970,
    hijriAdjustment: 0
  },
  {
    cityName: 'San Jose / Bay Area',
    state: 'CA',
    timezone: 'America/Los_Angeles',
    latitude: 37.3382,
    longitude: -121.8863,
    hijriAdjustment: 0
  },
  {
    cityName: 'Washington D.C.',
    state: 'DC',
    timezone: 'America/New_York',
    latitude: 38.9072,
    longitude: -77.0369,
    hijriAdjustment: 0
  },
  {
    cityName: 'Orlando',
    state: 'FL',
    timezone: 'America/New_York',
    latitude: 28.5383,
    longitude: -81.3792,
    hijriAdjustment: 0
  },
  {
    cityName: 'Atlanta',
    state: 'GA',
    timezone: 'America/New_York',
    latitude: 33.7490,
    longitude: -84.3880,
    hijriAdjustment: 0
  }
];

// Helper to check if a date is in Daylight Saving Time for the given timezone
function isDST(date: Date, tz: string): boolean {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      timeZoneName: 'short'
    });
    const parts = formatter.formatToParts(date);
    const tzPart = parts.find(p => p.type === 'timeZoneName');
    return tzPart ? tzPart.value.includes('DT') || tzPart.value.includes('Daylight') : false;
  } catch {
    // Fallback: standard DST guess
    const january = new Date(date.getFullYear(), 0, 1).getTimezoneOffset();
    const july = new Date(date.getFullYear(), 6, 1).getTimezoneOffset();
    return date.getTimezoneOffset() < Math.max(january, july);
  }
}

// Get timezone offset in hours, including DST
function getTimezoneOffsetHours(date: Date, tz: string): number {
  try {
    // Use Intl to get timezone offset
    const tzDate = new Date(date.toLocaleString('en-US', { timeZone: tz }));
    const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
    const diffMs = tzDate.getTime() - utcDate.getTime();
    return diffMs / (1000 * 60 * 60);
  } catch {
    // Fallback
    const baseOffset = -date.getTimezoneOffset() / 60;
    return baseOffset;
  }
}

/**
 * Astronomical Calculation for Jafari Shia Prayer Times
 * Fajr: 16.5 degrees
 * Sunrise: 0.833 degrees
 * Dhuhr: Solar transit time
 * Asr: Standard shadow angle or Dhuhr + transit duration
 * Sunset: 0.833 degrees
 * Maghrib: 4.0 degrees (Shia Jafari Eastern redness boundary)
 * Isha: 14.0 degrees
 */
export function calculateShiaPrayers(
  date: Date,
  lat: number,
  lng: number,
  timezoneId: string
): PrayerTime {
  const jd = getJulianDate(date);
  const d = jd - 2451545.0; // Days since J2000.0

  // Solar coordinates
  const g = (357.529 + 0.98560028 * d) % 360; // Mean anomaly
  const q = (280.459 + 0.98564736 * d) % 360; // Mean longitude
  // Apparent longitude
  const L = (q + 1.915 * Math.sin(degToRad(g)) + 0.020 * Math.sin(degToRad(2 * g))) % 360;
  const obliq = 23.439 - 0.00000036 * d; // Obliquity of the ecliptic

  // Right Ascension and Declination
  const RA = radToDeg(Math.atan2(Math.cos(degToRad(obliq)) * Math.sin(degToRad(L)), Math.cos(degToRad(L)))) / 15;
  const dec = radToDeg(Math.asin(Math.sin(degToRad(obliq)) * Math.sin(degToRad(L))));

  // Equation of time in hours
  let EqT = q / 15 - RA;
  if (EqT > 20) EqT -= 24;
  if (EqT < -20) EqT += 24;

  const tzOffset = getTimezoneOffsetHours(date, timezoneId);

  // Solar Transit (Dhuhr Noon) in local hours
  const transitUTC = 12 - lng / 15 - EqT;
  const transitLocal = (transitUTC + tzOffset + 24) % 24;

  // Helper to compute hour angle for a specific solar altitude (angle is negative below horizon)
  const computeHourAngle = (altitudeAngle: number): number | null => {
    const altRad = degToRad(altitudeAngle);
    const latRad = degToRad(lat);
    const decRad = degToRad(dec);
    const cosH = (Math.sin(altRad) - Math.sin(latRad) * Math.sin(decRad)) / (Math.cos(latRad) * Math.cos(decRad));
    if (cosH > 1 || cosH < -1) return null;
    return radToDeg(Math.acos(cosH)) / 15; // In hours
  };

  // 1. Fajr: 16.5 degrees below horizon (alt = -16.5)
  const H_fajr = computeHourAngle(-16.5);
  const fajrTime = H_fajr !== null ? (transitLocal - H_fajr + 24) % 24 : transitLocal - 1.5;

  // 2. Sunrise: 0.833 degrees below horizon (alt = -0.833)
  const H_sunrise = computeHourAngle(-0.833);
  const sunriseTime = H_sunrise !== null ? (transitLocal - H_sunrise + 24) % 24 : transitLocal - 1.0;

  // 3. Sunset: 0.833 degrees below horizon (alt = -0.833)
  const H_sunset = computeHourAngle(-0.833);
  const sunsetTime = H_sunset !== null ? (transitLocal + H_sunset) % 24 : transitLocal + 6.0;

  // 4. Maghrib (Shia Jafari): 4.0 degrees below horizon (alt = -4.0)
  const H_maghrib = computeHourAngle(-4.0);
  const maghribTime = H_maghrib !== null ? (transitLocal + H_maghrib) % 24 : sunsetTime + (15 / 60); // fallback ~15 mins after sunset

  // 5. Isha (Shia Jafari): 14.0 degrees below horizon (alt = -14.0)
  const H_isha = computeHourAngle(-14.0);
  const ishaTime = H_isha !== null ? (transitLocal + H_isha) % 24 : maghribTime + 1.25; // fallback ~1.25 hours after maghrib

  // 6. Asr: Shia school usually calculates Asr starting when shadow of an object equals its noon shadow plus object length, 
  // or a standard mathematical offset of about 2.5 - 3 hours after Dhuhr.
  const asrTime = (transitLocal + 3.2) % 24;

  const formatTime = (hoursDecimal: number): string => {
    let h = Math.floor(hoursDecimal);
    let m = Math.round((hoursDecimal - h) * 60);
    if (m === 60) {
      h += 1;
      m = 0;
    }
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 === 0 ? 12 : h % 12;
    const padM = m.toString().padStart(2, '0');
    return `${displayH}:${padM} ${ampm}`;
  };

  return {
    fajr: formatTime(fajrTime),
    sunrise: formatTime(sunriseTime),
    dhuhr: formatTime(transitLocal),
    asr: formatTime(asrTime),
    sunset: formatTime(sunsetTime),
    maghrib: formatTime(maghribTime),
    isha: formatTime(ishaTime)
  };
}

// Math conversions
function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function radToDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

function getJulianDate(date: Date): number {
  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  const day = date.getDate();
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const A = Math.floor(year / 100);
  const B = Math.floor(A / 4);
  const C = 2 - A + B;
  const E = Math.floor(365.25 * (year + 4716));
  const F = Math.floor(30.6001 * (month + 1));
  return C + day + E + F - 1524.5;
}
