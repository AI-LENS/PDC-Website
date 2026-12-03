/**
 * Single source of truth for PDC sessions.
 *
 * The same session shows up on the home page (timeline + gallery strip), the
 * events list, the past-events archive, the gallery and its own detail page.
 * Keeping one record per event stops those five views from drifting apart.
 *
 * When adding an event, also add its id to EVENT_IDS in app.routes.server.ts
 * so the detail page gets prerendered.
 */

export interface EventPhoto {
  /** Path under public/, served from the site root. */
  src: string;
  /** Shown under the image in the gallery. */
  caption: string;
  /** Describes the image for screen readers and when it fails to load. */
  alt: string;
  width: number;
  height: number;
}

export interface EventSpeaker {
  name: string;
  role: string;
}

export interface AgendaSlot {
  /** As printed on the programme, e.g. "2:00 - 2:15 PM". */
  time: string;
  title: string;
  /** The one-line description under the title; optional. */
  note?: string;
}

export interface PdcEvent {
  id: string;
  /** ISO date, used for sorting and for the <time> element. */
  date: string;
  /**
   * Written out for display. Held literally rather than formatted from `date`
   * because an ISO date parses as UTC midnight, which renders as the previous
   * day in any negative-offset timezone.
   */
  dateLabel: string;
  day: string;
  month: string;
  year: number;
  title: string;
  /** One line, for list rows and cards. */
  summary: string;
  /** Full paragraph, for the detail page. */
  description: string;
  /** Short venue name, used in list rows. */
  venue: string;
  founders: EventSpeaker[];
  speakers: EventSpeaker[];
  photos: EventPhoto[];

  /* ---- optional, only set where the event has them ---- */

  /** Strapline printed on the poster. */
  tagline?: string;
  /** e.g. "Beyond the Code: Learn, Build, Connect". */
  theme?: string;
  /** e.g. "2:00 PM - 6:00 PM". */
  timeLabel?: string;
  /** Full street address, shown under the venue on the detail page. */
  address?: string;
  /** External registration form. Only offered while the event is upcoming. */
  registrationUrl?: string;
  /** Dedicated registration information page on this site. */
  registrationPath?: string;
  /** ISO timestamp with timezone for sessions with a confirmed end time. */
  endsAt?: string;
  agenda?: AgendaSlot[];
  poster?: EventPhoto;
}

const SESSION_1_PHOTOS: EventPhoto[] = [
  {
    src: '/img/events/session-1/group-photo.jpg',
    caption: 'Attendees at the inaugural session',
    alt: 'Wide group photograph of everyone who attended the inaugural PharmaDS Collective session, standing in front of the event screen.',
    width: 1280,
    height: 337,
  },
  {
    src: '/img/events/session-1/title-slide.jpg',
    caption: 'Inaugural session opening slide',
    alt: 'Presentation screen reading "Inaugural Session, PharmaDS Collective, 25 July 2026" above icons for Pharma, Technology, Academia and Healthcare.',
    width: 1057,
    height: 667,
  },
  {
    src: '/img/events/session-1/founding-members.jpg',
    caption: 'Founding members',
    alt: 'Four founding members of the PharmaDS Collective in branded polo shirts, standing in front of the inaugural session screen.',
    width: 1280,
    height: 960,
  },
  {
    src: '/img/events/session-1/speakers-and-founders.jpg',
    caption: 'Founding members with speakers and panellists',
    alt: 'Founding members together with the session speakers and panellists, lined up on stage in front of the event screen.',
    width: 1280,
    height: 960,
  },
  {
    src: '/img/events/session-1/felicitation-1.jpg',
    caption: 'Speaker felicitation',
    alt: 'A speaker being felicitated on stage by a member of the PharmaDS Collective.',
    width: 1280,
    height: 854,
  },
  {
    src: '/img/events/session-1/felicitation-2.jpg',
    caption: 'Speaker felicitation',
    alt: 'A speaker receiving a token of appreciation on stage at the inaugural session.',
    width: 1280,
    height: 854,
  },
  {
    src: '/img/events/session-1/felicitation-3.jpg',
    caption: 'Speaker felicitation',
    alt: 'A panellist being thanked on stage after the discussion.',
    width: 1280,
    height: 854,
  },
  {
    src: '/img/events/session-1/felicitation-4.jpg',
    caption: 'Speaker felicitation',
    alt: 'A panellist receiving a token of appreciation at the close of the session.',
    width: 1280,
    height: 854,
  },
];

const SESSION_1: PdcEvent = {
  id: '1',
  date: '2026-07-25',
  dateLabel: '25 July 2026',
  day: '25',
  month: 'Jul',
  year: 2026,
  title: 'Inaugural Session',
  summary:
    'The launch of the PharmaDS Collective, bringing together professionals from pharma, technology, academia and healthcare.',
  description:
    'The first PharmaDS Collective session marked the launch of the community in Bangalore. Built around the theme ' +
    '"Building a Collaborative Community for Pharmaceutical Data Science & Innovation", the day brought together ' +
    'professionals from pharma, technology, academia and healthcare for a series of talks and a panel discussion. ' +
    'The session drew an overwhelming response and set the tone for the meetups to come.',
  venue: 'Bangalore, India',
  founders: [
    { name: 'Ajay Daparthi', role: 'Founding member' },
    { name: 'Ashwini Mathur', role: 'Founding member' },
    { name: 'Abhijit Roy', role: 'Founding member' },
    { name: 'Suhas Kirani Ravindra', role: 'Founding member' },
  ],
  speakers: [
    { name: 'Ramasuri Narayanam', role: 'Speaker' },
    { name: 'Avinash Bandi', role: 'Speaker' },
    { name: 'Shivakumar Krishnamurthy', role: 'Panellist' },
    { name: 'Rajesh Anantharaman', role: 'Panellist' },
  ],
  photos: SESSION_1_PHOTOS,
};

const SESSION_2: PdcEvent = {
  id: '2',
  date: '2026-10-31',
  dateLabel: '31 October 2026',
  day: '31',
  month: 'Oct',
  year: 2026,
  title: 'Second Conference 2026',
  tagline: 'Connecting Minds. Sharing Ideas. Advancing Pharma Data Science.',
  theme: 'Beyond the Code: Learn, Build, Connect',
  timeLabel: '2:00 PM - 6:00 PM',
  summary:
    'A half-day conference on pharma, data and data science, with lightning talks, a keynote, a panel discussion and open networking.',
  description:
    'The second PharmaDS Collective conference brings the community together in Hyderabad for an afternoon of ' +
    'talks and conversation under the theme "Beyond the Code: Learn, Build, Connect". The programme runs from ' +
    'TED-style lightning talks and a keynote through to a cross-industry session, a panel discussion and the ' +
    'roadmap for the collective, closing with an open networking session.',
  venue: 'DestinMe HY Nine Retreat, Hyderabad',
  address: 'Radial Rd 30, Vattinagulapally, Hyderabad, Telangana 500075',
  registrationUrl:
    'https://forms.zohopublic.in/suhaskiranizoho1/form/PharmaDSCollectiveSecondEventRegistration/formperma/owwM2aV0xNSy1TZid_YrQ6LIJp0pD5WXNACB4ctYow0',
  agenda: [
    {
      time: '2:00 - 2:15 PM',
      title: 'Welcome & PharmaDS Collective Introduction',
      note: 'Setting the stage for an impactful evening',
    },
    {
      time: '2:15 - 2:45 PM',
      title: 'TED-Style Lightning Talks',
      note: '3 speakers x 8 minutes each. Bold ideas. Fresh perspectives.',
    },
    { time: '2:45 - 3:15 PM', title: 'Keynote Speaker', note: "A deeper dive into what's next" },
    {
      time: '3:15 - 3:45 PM',
      title: 'Behind the Code',
      note: 'Stories from the people who build solutions',
    },
    {
      time: '3:45 - 4:15 PM',
      title: 'Cross-Industry Pollination',
      note: 'Ideas beyond boundaries',
    },
    {
      time: '4:15 - 4:45 PM',
      title: 'Panel Discussion',
      note: 'Multiple perspectives. Shared purpose.',
    },
    {
      time: '4:45 - 5:15 PM',
      title: 'Future Plans for PharmaDS Collective',
      note: 'Our roadmap. Your role.',
    },
    {
      time: '5:15 - 6:00 PM',
      title: 'Networking Session',
      note: 'Conversations. Collaborations. Possibilities.',
    },
  ],
  poster: {
    src: '/img/events/session-2/poster.jpg',
    caption: 'Second Conference 2026 programme',
    alt: 'Event poster for the PharmaDS Collective Second Conference 2026, listing the date, venue and full agenda.',
    width: 1024,
    height: 1536,
  },
  founders: [],
  speakers: [],
  photos: [],
};

/** Details confirmed by the webinar poster shared on 1 December 2026. */
export const WEBINAR: PdcEvent = {
  id: 'beyond-models',
  date: '2026-12-10',
  dateLabel: '10 December 2026',
  day: '10',
  month: 'Dec',
  year: 2026,
  title: 'Beyond Models: Agentic AI, Synthetic Data and Automated Research Systems',
  summary: 'A live online session with Dr. Ramasuri Narayanam, featuring live demonstrations of synthetic data generation, research automation and AI evaluation.',
  description: 'Explore how next-generation AI systems are evolving from standalone models into autonomous, trustworthy research ecosystems. This live online session includes live demonstrations of synthetic data generation, an automated research pipeline, AI evaluation metrics and LLM-as-a-Judge systems.',
  venue: 'Online via Zoom Meeting',
  timeLabel: '9:30 AM – 11:00 AM IST',
  endsAt: '2026-12-10T11:00:00+05:30',
  registrationPath: '/webinar-registration',
  registrationUrl: 'https://us06web.zoom.us/meeting/register/Um33E5CTTkmy649sa5kEgw',
  speakers: [{
    name: 'Dr. Ramasuri Narayanam',
    role: 'Senior Research Scientist-2, Adobe Research India',
  }],
  founders: [],
  photos: [],
  poster: {
    src: '/img/events/beyond-models/poster.jpeg',
    caption: 'Beyond Models webinar programme',
    alt: 'PharmaDS Collective Beyond Models virtual webinar with Dr. Ramasuri Narayanam on 10 December 2026, 9:30 AM to 11:00 AM IST, featuring live demonstrations.',
    width: 1600,
    height: 1596,
  },
};

/** Newest first. */
export const EVENTS: PdcEvent[] = [WEBINAR, SESSION_2, SESSION_1];

export function findEvent(id: string | null): PdcEvent | undefined {
  return EVENTS.find((event) => event.id === id);
}

/** Use the confirmed end time when available; legacy events use their date. */
export function hasHappened(event: PdcEvent, now: Date = new Date()): boolean {
  return event.endsAt ? new Date(event.endsAt) <= now : new Date(event.date) < now;
}

export function pastEvents(now: Date = new Date()): PdcEvent[] {
  return EVENTS.filter((event) => hasHappened(event, now));
}

/** Soonest first, so the next session leads the list. */
export function upcomingEvents(now: Date = new Date()): PdcEvent[] {
  return EVENTS.filter((event) => !hasHappened(event, now)).sort((a, b) =>
    a.date.localeCompare(b.date),
  );
}

/** Groups past events by year, newest year first, for the archive page. */
export function pastEventsByYear(now: Date = new Date()): { year: number; events: PdcEvent[] }[] {
  const years = [...new Set(pastEvents(now).map((event) => event.year))].sort((a, b) => b - a);
  return years.map((year) => ({
    year,
    events: pastEvents(now).filter((event) => event.year === year),
  }));
}
