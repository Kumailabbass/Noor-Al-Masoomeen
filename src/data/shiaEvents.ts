import { ShiaEvent } from '../types';

export const shiaEvents: ShiaEvent[] = [
  {
    id: 'muharram-1',
    hijriDate: { day: 1, month: 1, monthName: 'Muharram' },
    title: 'Islamic New Year',
    type: 'holy-day',
    description: 'Beginning of the Islamic New year, marked with solemn remembrance of the family of the Prophet (S).'
  },
  {
    id: 'ashura',
    hijriDate: { day: 10, month: 1, monthName: 'Muharram' },
    title: 'Day of Ashura',
    type: 'shahadat',
    description: 'Martyrdom of Imam Hussain (A.S.), the grandson of Prophet Muhammad (S), his family, and loyal companions in the plains of Karbala.',
    associatedMasoom: 'Imam Hussain ibn Ali (A.S.)'
  },
  {
    id: 'imam-sajjad-shahadat',
    hijriDate: { day: 25, month: 1, monthName: 'Muharram' },
    title: 'Shahadat of Imam Ali ibn al-Hussain Zayn al-Abidin (A.S.)',
    type: 'shahadat',
    description: 'Martyrdom anniversary of our 4th Holy Imam, Zayn al-Abidin (A.S.), the son of Imam Hussain (A.S.) who preserved the message of Karbala.',
    associatedMasoom: 'Imam Ali Zayn al-Abidin (A.S.)'
  },
  {
    id: 'arbaeen',
    hijriDate: { day: 20, month: 2, monthName: 'Safar' },
    title: 'Arbaeen of Imam Hussain (A.S.)',
    type: 'holy-day',
    description: 'The 40th-day commemoration of the martyrdom of Imam Hussain (A.S.). Marked by millions performing the Arbaeen walk from Najaf to Karbala.',
    associatedMasoom: 'Imam Hussain ibn Ali (A.S.)'
  },
  {
    id: 'prophet-shahadat',
    hijriDate: { day: 28, month: 2, monthName: 'Safar' },
    title: 'Wafat of Prophet Muhammad (S) & Shahadat of Imam Hasan al-Mujtaba (A.S.)',
    type: 'shahadat',
    description: 'The passing of the Holy Prophet Muhammad (S) and the martyrdom anniversary of his beloved eldest grandson, Imam Hasan al-Mujtaba (A.S.).',
    associatedMasoom: 'Prophet Muhammad (S) & Imam Hasan al-Mujtaba (A.S.)'
  },
  {
    id: 'imam-rida-shahadat',
    hijriDate: { day: 30, month: 2, monthName: 'Safar' },
    title: 'Shahadat of Imam Ali ibn Musa al-Rida (A.S.)',
    type: 'shahadat',
    description: 'Martyrdom anniversary of our 8th Holy Imam, Ali al-Rida (A.S.), who was poisoned by Abbasid Caliph Al-Ma\'mun in Mashhad, Iran.',
    associatedMasoom: 'Imam Ali ibn Musa al-Rida (A.S.)'
  },
  {
    id: 'eid-zehra',
    hijriDate: { day: 9, month: 3, monthName: 'Rabi al-Awwal' },
    title: 'Eid-e-Zahra / Eid al-Zahra',
    type: 'eid',
    description: 'Day of joy marking the beginning of the Imamate of our 12th Holy Imam, Al-Mahdi (A.T.F.S.).'
  },
  {
    id: 'milad-un-nabi',
    hijriDate: { day: 17, month: 3, monthName: 'Rabi al-Awwal' },
    title: 'Wiladat of Prophet Muhammad (S) & Imam Jafar al-Sadiq (A.S.)',
    type: 'wiladat',
    description: 'The birth anniversary of the Seal of the Prophets, Muhammad (S), and his descendant, our 6th Holy Imam, Jafar ibn Muhammad al-Sadiq (A.S.).',
    associatedMasoom: 'Prophet Muhammad (S) & Imam Jafar al-Sadiq (A.S.)'
  },
  {
    id: 'imam-askari-wiladat',
    hijriDate: { day: 8, month: 4, monthName: 'Rabi al-Thani' },
    title: 'Wiladat of Imam Hasan ibn Ali al-Askari (A.S.)',
    type: 'wiladat',
    description: 'Birth anniversary of our 11th Holy Imam, Hasan al-Askari (A.S.), father of our living Imam al-Mahdi (A.T.F.S.).',
    associatedMasoom: 'Imam Hasan al-Askari (A.S.)'
  },
  {
    id: 'fatima-shahadat',
    hijriDate: { day: 3, month: 6, monthName: 'Jumada al-Thani' },
    title: 'Shahadat of Syeda Fatima al-Zahra (A.S.)',
    type: 'shahadat',
    description: 'Martyrdom anniversary of the beloved daughter of the Prophet (S) and leader of the women of paradise, Syeda Fatima al-Zahra (A.S.).',
    associatedMasoom: 'Syeda Fatima al-Zahra (A.S.)'
  },
  {
    id: 'fatima-wiladat',
    hijriDate: { day: 20, month: 6, monthName: 'Jumada al-Thani' },
    title: 'Wiladat of Syeda Fatima al-Zahra (A.S.)',
    type: 'wiladat',
    description: 'The birth anniversary of Syeda Fatima al-Zahra (A.S.), also commemorated as Mother\'s Day in Shia communities.',
    associatedMasoom: 'Syeda Fatima al-Zahra (A.S.)'
  },
  {
    id: 'imam-ali-wiladat',
    hijriDate: { day: 13, month: 7, monthName: 'Rajab' },
    title: 'Wiladat of Imam Ali ibn Abi Talib (A.S.)',
    type: 'wiladat',
    description: 'The birth anniversary of the Commander of the Faithful, Imam Ali (A.S.), born miraculously inside the Holy Kaaba in Mecca.',
    associatedMasoom: 'Imam Ali ibn Abi Talib (A.S.)'
  },
  {
    id: 'shab-e-miraj',
    hijriDate: { day: 27, month: 7, monthName: 'Rajab' },
    title: 'Eid al-Maba\'ath / Shab-e-Miraj',
    type: 'eid',
    description: 'The night of the Ascension of Prophet Muhammad (S) and the anniversary of his official declaration of the Prophetic Mission (Maba\'ath).'
  },
  {
    id: 'imam-hussain-wiladat',
    hijriDate: { day: 3, month: 8, monthName: 'Shaban' },
    title: 'Wiladat of Imam Hussain ibn Ali (A.S.)',
    type: 'wiladat',
    description: 'Birth anniversary of the Chief of Martyrs, Imam Hussain (A.S.).',
    associatedMasoom: 'Imam Hussain ibn Ali (A.S.)'
  },
  {
    id: 'hazrat-abbas-wiladat',
    hijriDate: { day: 4, month: 8, monthName: 'Shaban' },
    title: 'Wiladat of Hazrat Abbas ibn Ali (A.S.)',
    type: 'wiladat',
    description: 'Birth anniversary of Hazrat Abbas (A.S.), the loyal brother and standard-bearer of Imam Hussain (A.S.) in Karbala.'
  },
  {
    id: 'shaban-15',
    hijriDate: { day: 15, month: 8, monthName: 'Shaban' },
    title: 'Wiladat of Imam Muhammad al-Mahdi (A.T.F.S.)',
    type: 'wiladat',
    description: 'The birth anniversary of our living Savior and 12th Holy Imam, Muhammad al-Mahdi (A.T.F.S.). A night of high spiritual significance.',
    associatedMasoom: 'Imam Muhammad al-Mahdi (A.T.F.S.)'
  },
  {
    id: 'imam-hasan-wiladat',
    hijriDate: { day: 15, month: 9, monthName: 'Ramadhan' },
    title: 'Wiladat of Imam Hasan al-Mujtaba (A.S.)',
    type: 'wiladat',
    description: 'Birth anniversary of our 2nd Holy Imam, Hasan ibn Ali al-Mujtaba (A.S.), the eldest grandson of the Prophet (S).',
    associatedMasoom: 'Imam Hasan al-Mujtaba (A.S.)'
  },
  {
    id: 'imam-ali-strike',
    hijriDate: { day: 19, month: 9, monthName: 'Ramadhan' },
    title: 'Night of Strike (Imam Ali A.S.)',
    type: 'shahadat',
    description: 'The tragic dawn on which Imam Ali (A.S.) was struck with a poisoned sword by Ibn Muljam while praying in the Mihrab of Masjid al-Kufa.',
    associatedMasoom: 'Imam Ali ibn Abi Talib (A.S.)'
  },
  {
    id: 'laylatul-qadr-21',
    hijriDate: { day: 21, month: 9, monthName: 'Ramadhan' },
    title: 'Shahadat of Imam Ali (A.S.) & Laylatul Qadr',
    type: 'shahadat',
    description: 'Martyrdom anniversary of Imam Ali (A.S.). This night is also observed as one of the highly probable nights of Laylatul Qadr (Night of Power).',
    associatedMasoom: 'Imam Ali ibn Abi Talib (A.S.)'
  },
  {
    id: 'laylatul-qadr-23',
    hijriDate: { day: 23, month: 9, monthName: 'Ramadhan' },
    title: 'Laylatul Qadr (Night of Power)',
    type: 'holy-day',
    description: 'The 23rd night of Ramadhan, highly emphasized in the Shia school of thought as the primary night of Laylatul Qadr for destiny and forgiveness.'
  },
  {
    id: 'eid-al-fitr',
    hijriDate: { day: 1, month: 10, monthName: 'Shawwal' },
    title: 'Eid al-Fitr',
    type: 'eid',
    description: 'Festival of breaking the fast, marking the end of the holy month of Ramadhan.'
  },
  {
    id: 'imam-sadiq-shahadat',
    hijriDate: { day: 25, month: 10, monthName: 'Shawwal' },
    title: 'Shahadat of Imam Jafar al-Sadiq (A.S.)',
    type: 'shahadat',
    description: 'Martyrdom anniversary of our 6th Holy Imam, Jafar al-Sadiq (A.S.), the founder of the Ja\'fari school of jurisprudence.',
    associatedMasoom: 'Imam Jafar al-Sadiq (A.S.)'
  },
  {
    id: 'imam-rida-wiladat',
    hijriDate: { day: 11, month: 11, monthName: 'Dhu al-Qadah' },
    title: 'Wiladat of Imam Ali ibn Musa al-Rida (A.S.)',
    type: 'wiladat',
    description: 'The birth anniversary of our 8th Holy Imam, Ali al-Rida (A.S.).',
    associatedMasoom: 'Imam Ali ibn Musa al-Rida (A.S.)'
  },
  {
    id: 'arafa-day',
    hijriDate: { day: 9, month: 12, monthName: 'Dhu al-Hijjah' },
    title: 'Day of Arafah',
    type: 'holy-day',
    description: 'The Day of Supplication, marking the peak of Hajj rituals. The reciting of Imam Hussain\'s (A.S.) Arafah Du\'a is highly recommended.'
  },
  {
    id: 'eid-al-adha',
    hijriDate: { day: 10, month: 12, monthName: 'Dhu al-Hijjah' },
    title: 'Eid al-Adha',
    type: 'eid',
    description: 'The Feast of Sacrifice, commemorating Prophet Ibrahim\'s willingness to sacrifice his son Ishmael (A.S.) in obedience to Allah.'
  },
  {
    id: 'eid-al-ghadir',
    hijriDate: { day: 18, month: 12, monthName: 'Dhu al-Hijjah' },
    title: 'Eid al-Ghadir',
    type: 'eid',
    description: 'The Greatest Eid (Eid al-Akbar), commemorating the historic day at Ghadir Khumm where Prophet Muhammad (S) formally declared Imam Ali (A.S.) as his successor, Mawla, and Commander of the Faithful.',
    associatedMasoom: 'Imam Ali ibn Abi Talib (A.S.)'
  },
  {
    id: 'mubahala',
    hijriDate: { day: 24, month: 12, monthName: 'Dhu al-Hijjah' },
    title: 'Eid al-Mubahala',
    type: 'eid',
    description: 'Anniversary of the event of Mubahala, where Prophet Muhammad (S) brought his Ahlul Bayt (A.S.) to debate the Christians of Najaf, highlighting their spiritual status as declared in Ayat-ul-Mubahala.'
  }
];
