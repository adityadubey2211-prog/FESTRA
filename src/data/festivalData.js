// Festival photography curated for The Crisis Manager (Unsplash high-res)
export const HERO_SLIDES = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1400&q=85',
    tag: 'LIVE STAGE · MAIN ARENA',
    title: 'Keynote & Opening Concert',
    meta: '2,400 attendees · 18 volunteers on standby',
    status: 'On Schedule',
    accent: 'lime',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85',
    tag: 'NIGHT SESSION · AMPHITHEATRE',
    title: 'Electronic Showcase',
    meta: '1,650 attendees · Acoustic backup ready',
    status: 'Monitored',
    accent: 'yellow',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1400&q=85',
    tag: 'CULTURAL HALL · BLOCK C',
    title: 'Battle of the Bands',
    meta: '980 attendees · Stage B re-route active',
    status: 'Optimal',
    accent: 'lime',
  },
  {
    id: 4,
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85',
    tag: 'TECH SUMMIT · AUDITORIUM',
    title: 'Founders & AI Panel',
    meta: '720 attendees · Hybrid stream standby',
    status: 'Synced',
    accent: 'yellow',
  },
];

export const TRAIL_IMAGES = [
  'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=500&q=80',
];

export const FESTIVAL_STATS = [
  {
    id: 'attendees',
    value: 5000,
    suffix: '+',
    label: 'Attendees',
    detail: 'Across 3 packed festival days',
    accent: 'lime',
  },
  {
    id: 'volunteers',
    value: 50,
    suffix: '',
    label: 'Volunteers',
    detail: 'Real-time crew shift routing',
    accent: 'default',
  },
  {
    id: 'venues',
    value: 10,
    suffix: '',
    label: 'Venues',
    detail: 'Dynamic capacity & failover',
    accent: 'default',
  },
  {
    id: 'events',
    value: 30,
    suffix: '',
    label: 'Events',
    detail: 'Zero-conflict timetable grid',
    accent: 'yellow',
  },
  {
    id: 'budget',
    value: 500000,
    prefix: '₹',
    suffix: '',
    label: 'Initial Budget',
    detail: 'Live allocation & reserve guard',
    accent: 'lime',
    formatIndian: true,
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'PLAN',
    subtitle: 'Create an optimized festival schedule.',
    description:
      'Map 30 events across 10 venues with automated conflict checks, volunteer shift balancing, and protected budget reserves before day one begins.',
    tags: ['Auto-Scheduling', 'Venue Capacity', 'Crew Shifts'],
  },
  {
    number: '02',
    title: 'MONITOR',
    subtitle: 'Track events, venues, volunteers and budget.',
    description:
      'Maintain a single live pulse on crowd flow, active stages, standby teams, and spending velocity so anomalies are flagged before they escalate.',
    tags: ['Live Telemetry', 'Budget Guard', 'Stage Status'],
  },
  {
    number: '03',
    title: 'RESPOND',
    subtitle: 'Automatically adapt when unexpected crises occur.',
    description:
      'Trigger instant recovery playbooks when speakers cancel, venues close, or funding drops—re-routing teams and preserving the attendee experience.',
    tags: ['Instant Re-route', 'Fallback Plans', 'Stakeholder Sync'],
  },
];

