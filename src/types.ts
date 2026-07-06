export interface PrayerTime {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  sunset: string;
  maghrib: string;
  isha: string;
}

export interface CityPrayerTimes {
  cityName: string;
  state: string;
  timezone: string;
  latitude: number;
  longitude: number;
  hijriAdjustment: number;
  prayerTimes: PrayerTime;
}

export type EventType = 'wiladat' | 'shahadat' | 'eid' | 'holy-day' | 'general';

export interface ShiaEvent {
  id: string;
  hijriDate: {
    day: number;
    monthName: string;
    month: number; // 1-12
  };
  title: string;
  type: EventType;
  description: string;
  associatedMasoom?: string;
}

export interface DonationType {
  id: string;
  name: string;
  category: 'wajib' | 'mustahab' | 'charity';
  description: string;
  fields?: string[]; // Custom inputs like "Sehm-e-Imam" / "Sehm-e-Sadat"
}

export interface SponsorCampaign {
  id: string;
  title: string;
  description: string;
  targetAmount: number;
  raisedAmount: number;
  imageUrl: string;
  category: 'medical' | 'education' | 'orphan' | 'general';
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'news' | 'blog' | 'announcement';
  date: string;
  summary: string;
  content: string;
  imageUrl: string;
  videoUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  feedback: string;
  imageUrl?: string;
}

export interface SponsorLogo {
  id: string;
  name: string;
  logoUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}
