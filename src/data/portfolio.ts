import portraitImg from '../assets/images/hero_woman_ips_illustrative_1798270518364.jpg';
import academyParadeImg from '../assets/images/gallery_academy_parade_1798269618437.jpg';
import communityDialogueImg from '../assets/images/gallery_community_dialogue_1798269619042.jpg';
import publicAwarenessImg from '../assets/images/gallery_public_awareness_1798269621040.jpg';
import commandBriefingImg from '../assets/images/gallery_command_briefing_1798269621959.jpg';
import civicFlagImg from '../assets/images/gallery_civic_flag_1798269621949.jpg';

export interface ProfileField {
  label: string;
  value: string;
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  detail: string;
}

export interface JourneyStage {
  id: string;
  index: string;
  phase: string;
  title: string;
  periodLabel: string;
  summary: string;
  highlights: string[];
  sourceNote: string;
}

export type AchievementCategory =
  | 'All'
  | 'Awards & Recognitions'
  | 'Public Safety'
  | 'Crime Prevention'
  | 'Community Development'
  | 'Social Contributions';

export interface AchievementItem {
  id: string;
  category: Exclude<AchievementCategory, 'All'>;
  index: string;
  title: string;
  timeframe: string;
  summary: string;
  focusAreas: string[];
  sourceNote: string;
}

export type GalleryCategory =
  | 'All'
  | 'Portrait'
  | 'Training'
  | 'Community Policing'
  | 'Public Awareness'
  | 'Leadership';

export interface GalleryItem {
  id: string;
  plate: string;
  category: Exclude<GalleryCategory, 'All'>;
  title: string;
  caption: string;
  imageUrl: string;
  aspectClass: string;
  spanClass?: string;
  alt: string;
}

export interface PillarItem {
  index: string;
  name: string;
  description: string;
}

export const OFFICER_IMAGES = {
  portrait: portraitImg,
  academyParade: academyParadeImg,
  communityDialogue: communityDialogueImg,
  publicAwareness: publicAwarenessImg,
  commandBriefing: commandBriefingImg,
  civicFlag: civicFlagImg,
} as const;

export const OFFICER_IDENTITY = {
  name: 'Dr. Kiran Bedi',
  designation: 'Indian Police Service (Retd.) · 1972 Batch',
  tagline: 'Integrity | Courage | Service | Justice',
  heroLead:
    'India’s first woman Indian Police Service officer (1972–2007), Ramon Magsaysay Award recipient, former UN Police Adviser, and 24th Lieutenant Governor of Puducherry.',
  templateDisclosure:
    'Independent tribute showcase — not affiliated with or endorsed by Dr. Kiran Bedi. Displayed portraits and scenes are illustrative; use Upload Photo to add authorized photographs.',
  visionQuote:
    'Committed to protecting citizens, maintaining law and order, promoting justice, and building a safer society.',
};

export const INSTITUTIONAL_STATS: StatItem[] = [
  {
    value: 1972,
    label: 'IPS Induction',
    detail: 'First woman to join the Indian Police Service',
  },
  {
    value: 35,
    suffix: ' yrs',
    label: 'Police Service',
    detail: 'Active IPS tenure from 1972 until 2007',
  },
  {
    value: 1994,
    label: 'Magsaysay Award',
    detail: 'Government Service honor for Tihar Jail reforms',
  },
  {
    value: 2016,
    label: 'Lt. Governor',
    detail: '24th Lt. Governor of Puducherry (2016–2021)',
  },
];

export const ABOUT_PROFILE_FIELDS: ProfileField[] = [
  {
    label: 'Full Name',
    value: 'Dr. Kiran Bedi (born June 9, 1949, Amritsar, Punjab)',
  },
  {
    label: 'Service & Batch',
    value: 'Indian Police Service (IPS), 1972 Batch (retired December 2007)',
  },
  {
    label: 'Education',
    value:
      'BA Hons (Amritsar, 1968) · MA Political Science (Panjab University, 1970) · LLB (University of Delhi, 1988) · PhD (IIT Delhi, 1993)',
  },
  {
    label: 'Doctoral Thesis',
    value: '“Drug Abuse and Domestic Violence”, IIT Delhi Department of Social Sciences',
  },
  {
    label: 'Post-IPS Public Office',
    value: '24th Lieutenant Governor of Puducherry (May 28, 2016 – February 16, 2021)',
  },
  {
    label: 'Foundations',
    value: 'Navjyoti India Foundation (1988) · India Vision Foundation (1994)',
  },
];

export const CORE_PILLARS: PillarItem[] = [
  {
    index: '01',
    name: 'Integrity',
    description:
      'Upholding the highest ethical conduct, impartiality, and transparency in every administrative and operational decision.',
  },
  {
    index: '02',
    name: 'Courage',
    description:
      'Standing firm under pressure to defend the rule of law, safeguard vulnerable citizens, and uphold constitutional order.',
  },
  {
    index: '03',
    name: 'Service',
    description:
      'Approaching public office with humility, accessibility, and a steadfast focus on responsive, citizen-centric policing.',
  },
  {
    index: '04',
    name: 'Justice',
    description:
      'Ensuring fair, evidence-led, and rights-respecting enforcement so every individual receives equal protection under the law.',
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'early-education',
    index: '01',
    phase: 'Academic & Athletic Roots',
    title: 'Education, Tennis & Teaching in Amritsar',
    periodLabel: '1966 – 1972',
    summary:
      'Distinguished scholar and national-level tennis champion who won the National Junior Tennis Championship in 1966, topped her Master’s class in Political Science, and lectured before joining the IPS.',
    highlights: [
      'BA (Hons), Government College for Women, Amritsar (1968)',
      'MA in Political Science, Panjab University, Chandigarh (1970)',
      'Lecturer in Political Science, Khalsa College for Women, Amritsar (1970–1972)',
    ],
    sourceNote: 'Based on publicly documented biographical records.',
  },
  {
    id: 'ips-induction',
    index: '02',
    phase: 'Historic Induction',
    title: 'First Woman Officer in the Indian Police Service',
    periodLabel: 'July 1972',
    summary:
      'Joined the Indian Police Service in July 1972, becoming the first woman to enter India’s premier policing service and beginning a 35-year career across field command and institutional reform.',
    highlights: [
      'Completed IPS officer training and early field postings in Delhi',
      'Served as Assistant Superintendent of Police (ASP) in Chanakyapuri and West Delhi',
      'Spearheaded strict enforcement against crime and illicit liquor trafficking',
    ],
    sourceNote: 'Early career milestone documented across public archives.',
  },
  {
    id: 'traffic-reforms',
    index: '03',
    phase: 'Urban Traffic Leadership',
    title: 'DCP (Traffic) — Asian Games & CHOGM',
    periodLabel: '1982 – 1983',
    summary:
      'Led Delhi traffic operations during the 1982 Asian Games and supported the 1983 Commonwealth Heads of Government Meeting (CHOGM) in Goa through strict, impartial enforcement.',
    highlights: [
      'Earned the popular moniker “Crane Bedi” for uncompromising towing of illegally parked vehicles',
      'Managed high-volume civic movement during major international events',
      'Later served as DIG of Police in Mizoram and Advisor to the Lt. Governor of Chandigarh',
    ],
    sourceNote: 'Publicly documented operational assignments.',
  },
  {
    id: 'tihar-reforms',
    index: '04',
    phase: 'Correctional Reform',
    title: 'Inspector General of Prisons — Tihar Jail',
    periodLabel: '1993 – 1995',
    summary:
      'Transformed Delhi’s Tihar Jail from an overcrowded punitive facility into a model correctional institution centered on rehabilitation, literacy, meditation, and legal aid.',
    highlights: [
      'Introduced Vipassana meditation, yoga, and drug de-addiction programs',
      'Established open-school and IGNOU education centers plus vocational training',
      'Instituted inmate segregation, legal aid cells, and a cooperative prison bank',
    ],
    sourceNote: 'Recognized globally with the 1994 Ramon Magsaysay Award for Government Service.',
  },
  {
    id: 'un-bprd',
    index: '05',
    phase: 'Global & National Command',
    title: 'UN Police Adviser & DG, BPR&D',
    periodLabel: '2003 – 2007',
    summary:
      'Appointed Police Adviser to the UN Secretary-General in the Department of Peacekeeping Operations in New York, becoming the first Indian woman to hold the post before concluding her IPS tenure leading BPR&D.',
    highlights: [
      'United Nations Police Adviser, New York (2003–2005); awarded the UN Medal in 2004',
      'Director General, Bureau of Police Research and Development (BPR&D)',
      'Took voluntary retirement from the Indian Police Service in December 2007',
    ],
    sourceNote: 'Concluded 35 years of active IPS service.',
  },
  {
    id: 'puducherry-lg',
    index: '06',
    phase: 'Constitutional Office',
    title: '24th Lieutenant Governor of Puducherry',
    periodLabel: 'May 2016 – February 2021',
    summary:
      'Served as the constitutional head of the Union Territory of Puducherry from May 28, 2016 to February 16, 2021, alongside ongoing advocacy through her civic foundations.',
    highlights: [
      'Emphasized public grievance redressal, transparency, and administrative outreach',
      'Continued long-standing work with Navjyoti India Foundation and India Vision Foundation',
      'Life and public service profiled in the documentary film “Yes Madam Sir”',
    ],
    sourceNote: 'Publicly documented constitutional tenure.',
  },
];

export const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  'All',
  'Awards & Recognitions',
  'Public Safety',
  'Crime Prevention',
  'Community Development',
  'Social Contributions',
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'magsaysay-award',
    category: 'Awards & Recognitions',
    index: '01',
    title: 'Ramon Magsaysay Award',
    timeframe: '1994 · Government Service',
    summary:
      'Awarded Asia’s premier public service honor for pioneering prison reforms and humanizing management at Tihar Jail. Prize funds helped establish the India Vision Foundation.',
    focusAreas: ['Government Service', 'Prison Reform', 'Public Integrity'],
    sourceNote: 'Publicly documented international recognition.',
  },
  {
    id: 'presidents-medal',
    category: 'Awards & Recognitions',
    index: '02',
    title: 'President’s Police Medal',
    timeframe: '1979 · Gallantry & Service',
    summary:
      'Honored with the President’s Police Medal in 1979 in recognition of exceptional service and courage during her early policing assignments in Delhi.',
    focusAreas: ['Law Enforcement', 'Public Duty', 'Delhi Tenure'],
    sourceNote: 'Documented in official biographical summaries.',
  },
  {
    id: 'un-medal',
    category: 'Awards & Recognitions',
    index: '03',
    title: 'United Nations Medal',
    timeframe: '2004 · Peacekeeping Advisory',
    summary:
      'Received the United Nations Medal during her 2003–2005 tenure as Police Adviser to the UN Secretary-General in the Department of Peacekeeping Operations.',
    focusAreas: ['UN Peacekeeping', 'Global Policing', 'Leadership'],
    sourceNote: 'First Indian woman appointed UN Police Adviser.',
  },
  {
    id: 'tihar-program',
    category: 'Public Safety',
    index: '04',
    title: 'Tihar Jail Rehabilitation Model',
    timeframe: '1993 – 1995 · Delhi',
    summary:
      'Replaced purely punitive detention with structured reform through Vipassana meditation, literacy programs, vocational skills, legal aid, and de-addiction centers.',
    focusAreas: ['Correctional Reform', 'De-addiction', 'Education'],
    sourceNote: 'Case study in humane institutional governance.',
  },
  {
    id: 'navjyoti-foundation',
    category: 'Crime Prevention',
    index: '05',
    title: 'Navjyoti India Foundation',
    timeframe: 'Founded 1988',
    summary:
      'Initiated as the Navjyoti Delhi Police Foundation to address substance abuse and prevent crime through community development, education, and vocational training.',
    focusAreas: ['Preventive Policing', 'De-addiction', 'Community Skills'],
    sourceNote: 'Publicly registered non-profit organization (navjyoti.org.in).',
  },
  {
    id: 'india-vision-foundation',
    category: 'Community Development',
    index: '06',
    title: 'India Vision Foundation',
    timeframe: 'Founded 1994',
    summary:
      'Established using the Ramon Magsaysay Award prize money to advance police and prison reforms alongside education and rehabilitation for inmates and their children.',
    focusAreas: ['Prisoner Welfare', 'Child Education', 'Reintegration'],
    sourceNote: 'Publicly registered non-profit organization (indiavisionfoundation.org).',
  },
  {
    id: 'traffic-discipline',
    category: 'Public Safety',
    index: '07',
    title: 'Asian Games Traffic Operations',
    timeframe: '1982 – 1983',
    summary:
      'Directed high-visibility traffic discipline across Delhi during the 1982 Asian Games and supported the 1983 CHOGM summit in Goa with impartial enforcement.',
    focusAreas: ['Traffic Safety', 'Event Logistics', 'Rule of Law'],
    sourceNote: 'Landmark urban policing assignment.',
  },
  {
    id: 'academic-research',
    category: 'Social Contributions',
    index: '08',
    title: 'IIT Delhi Doctoral Research & LLB',
    timeframe: '1988 – 1993',
    summary:
      'Combined active police duty with formal legal study (LLB, University of Delhi) and a PhD from IIT Delhi examining drug abuse and domestic violence.',
    focusAreas: ['Legal Scholarship', 'Public Health', 'Social Research'],
    sourceNote: 'Department of Social Sciences, IIT Delhi.',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Portrait',
  'Training',
  'Community Policing',
  'Public Awareness',
  'Leadership',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-portrait',
    plate: 'Fig. 01',
    category: 'Portrait',
    title: 'Senior IPS Officer Portrait',
    caption:
      'Illustrative placeholder honoring Dr. Kiran Bedi’s 1972 IPS induction. Use Upload Photo to add an authorized photograph of Kiran Bedi in uniform.',
    imageUrl: OFFICER_IMAGES.portrait,
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4 md:row-span-2',
    alt: 'Illustrative portrait of a senior woman IPS officer in khaki uniform — not an authentic photograph of Kiran Bedi',
  },
  {
    id: 'gal-academy',
    plate: 'Fig. 02',
    category: 'Training',
    title: 'Police Academy Parade Ground',
    caption:
      'Illustrative imagery representing officer training heritage and discipline. Replace with an authorized archival photograph from 1972 training.',
    imageUrl: OFFICER_IMAGES.academyParade,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-8',
    alt: 'Illustrative dawn photograph of uniformed officer trainees marching on a police academy parade ground',
  },
  {
    id: 'gal-community',
    plate: 'Fig. 03',
    category: 'Community Policing',
    title: 'Community Dialogue & Outreach',
    caption:
      'Illustrative scene representing citizen-focused community policing and preventive outreach echoed by Navjyoti India Foundation.',
    imageUrl: OFFICER_IMAGES.communityDialogue,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-4',
    alt: 'Illustrative scene of a police officer listening to citizens during an outdoor community meeting',
  },
  {
    id: 'gal-awareness',
    plate: 'Fig. 04',
    category: 'Public Awareness',
    title: 'Youth & Legal Literacy Seminar',
    caption:
      'Illustrative scene reflecting university awareness talks, prison reform education, and public safety advocacy.',
    imageUrl: OFFICER_IMAGES.publicAwareness,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-4',
    alt: 'Illustrative photograph of a uniformed officer speaking to students in an auditorium',
  },
  {
    id: 'gal-briefing',
    plate: 'Fig. 05',
    category: 'Leadership',
    title: 'Strategic Command & Advisory',
    caption:
      'Illustrative interior representing executive policing strategy and international advisory leadership.',
    imageUrl: OFFICER_IMAGES.commandBriefing,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-6',
    alt: 'Illustrative photograph of officers reviewing plans inside a briefing room',
  },
  {
    id: 'gal-flag',
    plate: 'Fig. 06',
    category: 'Leadership',
    title: 'Constitutional Public Service',
    caption:
      'Illustrative twilight photograph symbolizing constitutional service including Dr. Kiran Bedi’s tenure as Lt. Governor of Puducherry.',
    imageUrl: OFFICER_IMAGES.civicFlag,
    aspectClass: 'aspect-[16/9]',
    spanClass: 'md:col-span-6',
    alt: 'Illustrative twilight photograph of the Indian tricolor waving beside a neoclassical civic building',
  },
];

export const CONTACT_DETAILS = {
  noticeTitle: 'Independent Tribute Showcase',
  noticeBody:
    'This website is an independent educational tribute and is not operated by, affiliated with, or endorsed by Dr. Kiran Bedi. For authentic public information, please refer to the verified websites listed below.',
  disclaimer:
    'In case of any emergency, please dial 112 (India’s National Emergency Helpline). The form on this page is a local demonstration and does not send messages to Dr. Kiran Bedi or any government office.',
};

export const SOCIAL_LINKS = [
  {
    label: 'Personal Website',
    handle: 'kiranbedi.com',
    href: 'https://kiranbedi.com',
  },
  {
    label: 'Navjyoti India Foundation',
    handle: 'navjyoti.org.in',
    href: 'https://navjyoti.org.in',
  },
  {
    label: 'India Vision Foundation',
    handle: 'indiavisionfoundation.org',
    href: 'https://indiavisionfoundation.org',
  },
];
