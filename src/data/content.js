import {
  ShieldCheck,
  BadgeCheck,
  CalendarClock,
  Eye,
  Users,
  Zap,
  Headphones,
  MapPin,
  FileSearch,
  IdCard,
  Briefcase,
  Handshake,
  LifeBuoy,
  RefreshCw,
  ClipboardList,
  UserSearch,
  MessageSquareHeart,
  HomeIcon,
} from 'lucide-react';

/** "How It Works" — the 4-step process. */
export const steps = [
  {
    number: '01',
    title: 'Tell Us What You Need',
    description:
      'Share the type of help you are looking for, your city and your preferred timings. It takes about a minute.',
    icon: ClipboardList,
  },
  {
    number: '02',
    title: 'We Match You',
    description:
      'Our team shortlists staff whose experience and availability actually fit your household requirements.',
    icon: UserSearch,
  },
  {
    number: '03',
    title: 'Meet & Confirm',
    description:
      'Meet the candidate, ask your questions, and only confirm once you are genuinely comfortable.',
    icon: MessageSquareHeart,
  },
  {
    number: '04',
    title: 'Enjoy Reliable Help',
    description:
      'Your staff member begins work, and we stay available for any support you need afterwards.',
    icon: HomeIcon,
  },
];

/** "Why Choose Care Crew Maid" — trust pillars. */
export const reasons = [
  {
    title: 'Verified Staff',
    description: 'Identity documents checked and work history confirmed before we recommend anyone.',
    icon: ShieldCheck,
  },
  {
    title: 'Experienced Professionals',
    description: 'Candidates with real household experience, not first-time workers sent untrained.',
    icon: BadgeCheck,
  },
  {
    title: 'Flexible Service',
    description: 'Full-time, part-time, live-in or live-out — arranged around how your home runs.',
    icon: CalendarClock,
  },
  {
    title: 'Transparent Process',
    description: 'Clear terms discussed upfront. No hidden charges added later.',
    icon: Eye,
  },
  {
    title: 'Family-Friendly',
    description: 'Staff briefed on respectful conduct in family homes and with children and elders.',
    icon: Users,
  },
  {
    title: 'Quick Response',
    description: 'Most WhatsApp enquiries are answered the same day, seven days a week.',
    icon: Zap,
  },
  {
    title: 'Ongoing Support',
    description: 'We stay reachable after placement, not only until the booking is confirmed.',
    icon: Headphones,
  },
  {
    title: 'City-Wide Availability',
    description: 'Coverage across the main residential areas of four major cities.',
    icon: MapPin,
  },
];

/**
 * Trust & verification section.
 * NOTE: worded carefully to avoid legally sensitive claims. Do not
 * add "police verified" or similar unless you genuinely carry out
 * and can evidence that process.
 */
export const verificationSteps = [
  {
    title: 'Staff Screening',
    description:
      'Every candidate is interviewed in person before being added to our list. We assess conduct, communication and suitability for household work.',
    icon: FileSearch,
  },
  {
    title: 'Identity Verification',
    description:
      'We record and verify CNIC details and contact information for every staff member we place, and share them with you at confirmation.',
    icon: IdCard,
  },
  {
    title: 'Experience Checks',
    description:
      'We confirm previous household experience and, where available, speak to former employers before recommending a candidate.',
    icon: Briefcase,
  },
  {
    title: 'Professional Conduct',
    description:
      'Staff are briefed on punctuality, privacy, respectful behaviour and the expectations of working inside a family home.',
    icon: Handshake,
  },
  {
    title: 'Customer Support',
    description:
      'A point of contact you can reach after placement if anything needs to be adjusted or discussed.',
    icon: LifeBuoy,
  },
  {
    title: 'Replacement Assistance',
    description:
      'If a placement is not working out, tell us. We will help you arrange a suitable replacement.',
    icon: RefreshCw,
  },
];

/** Small trust strip that sits directly under the hero. */
export const trustBadges = [
  { label: 'Identity Verified Staff', icon: ShieldCheck },
  { label: 'Experience Checked', icon: BadgeCheck },
  { label: 'Flexible Packages', icon: CalendarClock },
  { label: 'Replacement Support', icon: RefreshCw },
];

/** About section values. */
export const values = [
  {
    title: 'Trust First',
    description:
      'We would rather tell you a match will take longer than send someone we would not welcome into our own home.',
  },
  {
    title: 'Honest Communication',
    description:
      'Clear terms, realistic timelines and straight answers — before you commit, not after.',
  },
  {
    title: 'Respect for Everyone',
    description:
      'Fair treatment for the families we serve and for the staff we place. Both sides matter.',
  },
];
