export type MediaImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  focal?: { x: number; y: number }; // 0 to 1, used for object-position
  credit?: string; // who supplied the still, if not Joshua
  isFiller?: boolean; // true for swappable placeholder media
};

export type Film = {
  provider: 'youtube' | 'vimeo' | 'file';
  id?: string;
  src?: string; // id for youtube/vimeo, src for file
  title?: string;
  poster: MediaImage;
  captionsSrc?: string; // .vtt for file videos
  durationLabel?: string;
  isFiller?: boolean;
};

export type ProjectPalette = {
  bg: string;
  bg2: string;
  bg3: string;
};

export type Project = {
  number: string;
  slug: string;
  title: string;
  client: string;
  role: string;
  year: string;
  format: 'film' | 'series' | 'photo-sequence' | 'vertical';
  summary: string;
  didSummary: string; // concise homepage summary of Joshua's role
  brief: string;
  contribution: string[];
  deliverable: string;
  slotLabel: string;
  filmSlotLabel?: string;
  palette: ProjectPalette;
  lead: MediaImage | null;
  film: Film | null;
  gallery: MediaImage[];
  clips: Film[];
  credits: { role: string; name: string }[];
  externalUrl: string | null;
  published: boolean;
};

export type ServiceItem = {
  number: string;
  colorClass: string;
  title: string;
  line: string;
  caption: string;
  sticker: string;
  stickerBg: string;
  shadowColor: string;
  tilt: number;
  preview: MediaImage;
};

export const site = {
  name: 'Joshua Ajeigbe',
  fullName: 'Joshua Temiloluwa Ajeigbe',
  role: 'Video producer, editor & content creator',
  location: 'Lagos, Nigeria',
  introPrefix: 'I produce and edit films for institutions, nonprofits and events. My work runs from',
  introEmphasis: 'research and scripting',
  introSuffix: 'through to the final cut.',
  email: 'thetemiajeigbe@gmail.com',
  profiles: [
    {
      label: '@the_african_creative',
      url: 'https://www.instagram.com/the_african_creative?lqvp=MTN5ZmgxNmd3dm84',
    },
  ] as { label: string; url: string }[],
  cvUrl: null as string | null,
  showreel: {
    provider: 'file',
    src: '/media/showreel-filler.mp4',
    poster: {
      src: '/media/showreel-poster.svg',
      alt: 'Filler showreel frame for Joshua Ajeigbe',
      width: 1434,
      height: 600,
      isFiller: true,
    },
    durationLabel: '00:04',
    isFiller: true,
  } as Film,
  portrait: {
    src: '/assets/aistudio/raw___4_of_18__8dfbd3bc.jpg',
    alt: 'Portrait of Joshua Ajeigbe in dark pinstripe suit',
    width: 2280,
    height: 3406,
    focal: { x: 0.5, y: 0.14 },
    isFiller: false,
  } as MediaImage,
  seo: {
    title: 'Joshua Ajeigbe · Video producer and editor, Lagos',
    description:
      'Joshua Ajeigbe produces and edits institutional, nonprofit, event and social media films in Lagos, from research and scripting to the final cut.',
    ogImage: '/assets/aistudio/raw___4_of_18__8dfbd3bc.jpg',
  },
};

export const navigation = {
  skipToContent: 'Skip to content',
  links: [
    { label: 'Work', targetId: 'work' },
    { label: 'Showreel', targetId: 'showreel' },
    { label: 'About', targetId: 'about' },
    { label: 'Contact', targetId: 'contact' },
  ],
};

export const uiCopy = {
  heroPrimaryCta: 'View selected work',
  heroSecondaryCta: 'Email Joshua',
  showreelHeading: 'Showreel slot',
  showreelFillerPrompt: "Filler video active · swap Joshua's showreel in src/content.ts",
  selectedWorkHeading: 'Selected',
  selectedWorkAccent: 'work',
  viewProjectLabel: 'View project',
  moreWorkNote: 'More reels, edits and behind-the-scenes work on Instagram.',
  moreWorkCta: 'Check out Instagram',
  whatIMakeHeading: 'What I',
  whatIMakeAccent: 'make',
  whatIMakeLead:
    'Five kinds of work, all made by the same person from research to delivery.',
  processCaption:
    'My background in International Relations is why every film starts with research.',
  aboutHeading: 'About',
  portraitFillerPrompt: 'Portrait of Joshua · replace /public/media/joshua-portrait.svg',
  downloadCvLabel: 'Download CV (PDF)',
  contactHeadingPrefix: 'Have a film, event or campaign to',
  contactHeadingAccent: 'document?',
  contactButton: 'Email Joshua',
  copyrightYear: '© 2026',
  marqueeDisciplines: [
    'Institutional films',
    'Concerts & events',
    'Nonprofit stories',
    'Short-form social',
    'Event photography',
  ],
  projectTickers: [
    'Research',
    'Script',
    'Production',
    'Edit',
    'Delivered on deadline',
  ],
  projectLabels: {
    brief: 'The brief',
    contribution: 'What I did',
    deliverable: 'Delivered',
    gallery: 'Event photographs',
    clips: 'More concert films',
    credits: 'Credits',
    externalLink: 'External link',
    allWork: 'All work',
    nextProjectPrefix: 'Next project',
    playFilmPrefix: 'Play film:',
    closePlayerLabel: 'Close video',
  },
  notFound: {
    title: 'Page not found',
    description:
      'The requested project entry does not exist or has not been published yet.',
    backLabel: 'Back to all work',
  },
};

export const services: ServiceItem[] = [
  {
    number: '01',
    colorClass: 'c1',
    title: 'Institutional and report films',
    line: "Researched, scripted films that present an organisation's year, work or mission formally.",
    caption: 'a whole year of work, up on the big screen',
    sticker: 'scripted!',
    stickerBg: '#E8FF3A',
    shadowColor: '#FF5A1F',
    tilt: -3.5,
    preview: {
      src: '/media/service-01-report.svg',
      alt: 'Institutional and report film preview',
      width: 800,
      height: 600,
      isFiller: true,
    },
  },
  {
    number: '02',
    colorClass: 'c2',
    title: 'Event and concert production',
    line: 'Directing and coordinating crews for live events, from concept to final edit.',
    caption: 'lights up, choir on, cameras rolling',
    sticker: 'live!',
    stickerBg: '#E8FF3A',
    shadowColor: '#FF2D87',
    tilt: 3,
    preview: {
      src: '/media/service-02-concert.svg',
      alt: 'Event and concert production preview',
      width: 800,
      height: 600,
      isFiller: true,
    },
  },
  {
    number: '03',
    colorClass: 'c3',
    title: 'Nonprofit programme stories',
    line: 'Documenting programmes and outreach and turning them into stories for donors and the public.',
    caption: 'out in the community, telling it straight',
    sticker: 'with heart',
    stickerBg: '#FF2D87',
    shadowColor: '#E8FF3A',
    tilt: -2.5,
    preview: {
      src: '/media/service-03-nonprofit.svg',
      alt: 'Nonprofit programme stories preview',
      width: 800,
      height: 600,
      isFiller: true,
    },
  },
  {
    number: '04',
    colorClass: 'c4',
    title: 'Short-form social video',
    line: 'Planning, shooting and editing vertical videos for Instagram and other platforms.',
    caption: 'shot vertical, cut for the scroll',
    sticker: '9:16',
    stickerBg: '#E8FF3A',
    shadowColor: '#2D3CFF',
    tilt: 3.5,
    preview: {
      src: '/media/service-04-social.svg',
      alt: 'Short-form social video preview',
      width: 800,
      height: 600,
      isFiller: true,
    },
  },
  {
    number: '05',
    colorClass: 'c5',
    title: 'Event photography',
    line: 'Covering institutional events and delivering edited photographs on deadline.',
    caption: 'flash! edited and delivered on deadline',
    sticker: 'click',
    stickerBg: '#FF5A1F',
    shadowColor: '#00D1B2',
    tilt: -3,
    preview: {
      src: '/media/service-05-photography.svg',
      alt: 'Event photography preview',
      width: 800,
      height: 600,
      isFiller: true,
    },
  },
];

export const process = ['Research', 'Script', 'Shoot', 'Direct', 'Edit', 'Deliver'];

export const about = {
  lead: "I'm Joshua Temiloluwa Ajeigbe, a video producer and editor based in Lagos.",
  paragraphs: [
    "I hold a B.Sc. in International Relations and Diplomacy from Bowen University and I'm completing an M.Sc. in International Relations there. That training shapes how I make films: every project starts with research and a script, so the story holds up in front of the audiences an institution answers to.",
    'As Technical Unit Head at Bowen University, I led the technical and media team for university events, managing crew, equipment and schedules across multiple productions. Today I shoot, edit and publish programme and campaign videos for the Salome Hope Foundation. I edit in DaVinci Resolve and CapCut.',
  ],
  credentials: [
    { label: 'DaVinci Resolve', tone: 'dark' as const },
    { label: 'CapCut', tone: 'dark' as const },
    { label: 'M.Sc. International Relations, in progress', tone: 'yellow' as const },
  ],
};

export const projects: Project[] = [
  {
    number: '01',
    slug: 'bowen-university-report-film-2026',
    title: 'Bowen University Report Video 2026',
    client: 'Bowen University',
    role: 'Producer',
    year: '2026',
    format: 'film',
    summary:
      "The university's official 2026 report film, presented at the Nigerian Baptist Convention.",
    didSummary:
      'Led the research, wrote the script, led production and managed filming, then managed the edit through to delivery on deadline.',
    brief:
      'Bowen University needed its official 2026 report presented as a formal film at the Nigerian Baptist Convention.',
    contribution: [
      'Led the research behind the film',
      'Wrote the script',
      'Led production and managed filming',
      'Managed the edit through to delivery on deadline',
    ],
    deliverable:
      'A formal institutional report film, presented at the Nigerian Baptist Convention.',
    slotLabel: 'Official report film',
    palette: { bg: '#FF5A1F', bg2: '#FF2D87', bg3: '#E8FF3A' },
    lead: {
      src: 'https://i.ytimg.com/vi/G456wPGoCog/maxresdefault.jpg',
      alt: '2026 Bowen University Official Report Film thumbnail frame',
      width: 1280,
      height: 720,
      isFiller: false,
    },
    film: {
      provider: 'youtube',
      id: 'G456wPGoCog',
      title: '2026 Bowen University Report Film',
      poster: {
        src: 'https://i.ytimg.com/vi/G456wPGoCog/maxresdefault.jpg',
        alt: '2026 Bowen University Official Report Film thumbnail frame',
        width: 1280,
        height: 720,
        isFiller: false,
      },
      isFiller: false,
    },
    gallery: [],
    clips: [],
    credits: [],
    externalUrl: 'https://youtu.be/G456wPGoCog?si=Ur4aDv0FPAg07oeF',
    published: true,
  },
  {
    number: '02',
    slug: 'salome-hope-foundation',
    title: 'Salome Hope Foundation',
    client: 'Salome Hope Foundation',
    role: 'Video editor and content manager',
    year: 'Since February 2026',
    format: 'series',
    summary: 'Programme, campaign and outreach videos for a Lagos nonprofit.',
    didSummary:
      "Shoots, edits and publishes the videos, plans content across the Foundation's social platforms, and works with programme staff to turn community activities into stories.",
    brief:
      'The Foundation needed a steady flow of video that documents its programmes and outreach and speaks to donors and the public in one consistent voice.',
    contribution: [
      'Shoots, edits and publishes programme, campaign and outreach videos',
      "Plans and schedules content across the Foundation's social platforms",
      'Works with programme staff to turn community activities into stories',
    ],
    deliverable: 'An ongoing series of programme, campaign and outreach videos.',
    slotLabel: 'Lead still: outreach video (filler)',
    filmSlotLabel: 'Film slot: filler preview · swap outreach video in src/content.ts',
    palette: { bg: '#E8FF3A', bg2: '#00D1B2', bg3: '#FF5A1F' },
    lead: {
      src: '/media/project-02-salome.svg',
      alt: 'Filler documentary frame for Salome Hope Foundation',
      width: 1600,
      height: 900,
      isFiller: true,
    },
    film: {
      provider: 'file',
      src: '/media/project-02-filler.mp4',
      poster: {
        src: '/media/project-02-salome.svg',
        alt: 'Salome Hope Foundation filler poster frame',
        width: 1600,
        height: 900,
        isFiller: true,
      },
      durationLabel: '00:04',
      isFiller: true,
    },
    gallery: [],
    clips: [],
    credits: [],
    externalUrl: null,
    published: true,
  },
  {
    number: '03',
    slug: 'bowen-university-choir-concert',
    title: 'Bowen University Choir Concert',
    client: 'Bowen University',
    role: 'Director, video production',
    year: '2026',
    format: 'film',
    summary: 'Directing the creative and technical production of the concert film.',
    didSummary:
      'Directed the creative production from concept, the technical production on the night, and oversaw the film through to the final edit.',
    brief:
      "The university choir's concert needed to be captured as a finished film, not just recorded.",
    contribution: [
      'Directed the creative production from concept',
      'Directed the technical production on the night',
      'Oversaw the film through to the final edit',
    ],
    deliverable: 'The concert video, from concept to final edit.',
    slotLabel: 'Concert film series · 3 videos',
    palette: { bg: '#FF2D87', bg2: '#2D3CFF', bg3: '#FF5A1F' },
    lead: {
      src: 'https://i.ytimg.com/vi/JNrnv2dac74/maxresdefault.jpg',
      alt: 'Hallelujah Chant — Bowen University Choir Concert 2026 film frame',
      width: 1280,
      height: 720,
      isFiller: false,
    },
    film: {
      provider: 'youtube',
      id: 'JNrnv2dac74',
      title: 'Hallelujah Chant · Choir Concert 2026 (Ruach Hakodesh)',
      poster: {
        src: 'https://i.ytimg.com/vi/JNrnv2dac74/maxresdefault.jpg',
        alt: 'Hallelujah Chant — Bowen University Choir Concert 2026 film frame',
        width: 1280,
        height: 720,
        isFiller: false,
      },
      isFiller: false,
    },
    gallery: [],
    clips: [
      {
        provider: 'youtube',
        id: 'ilx8pav7ERM',
        title: 'Sound the Alarm · Choir Concert 2026 (Ruach Hakodesh)',
        poster: {
          src: 'https://i.ytimg.com/vi/ilx8pav7ERM/maxresdefault.jpg',
          alt: 'Sound the Alarm — Bowen University Choir Concert 2026 film frame',
          width: 1280,
          height: 720,
          isFiller: false,
        },
        isFiller: false,
      },
      {
        provider: 'youtube',
        id: '3V-TvUrsHmA',
        title: 'A Double Portion · Bowen University Choir',
        poster: {
          src: 'https://i.ytimg.com/vi/3V-TvUrsHmA/maxresdefault.jpg',
          alt: 'A Double Portion — Bowen University Choir film frame',
          width: 1280,
          height: 720,
          isFiller: false,
        },
        isFiller: false,
      },
    ],
    credits: [],
    externalUrl: 'https://youtu.be/JNrnv2dac74?si=aRrHGhShSMDhdUbz',
    published: true,
  },
  {
    number: '04',
    slug: 'a-level-programme-photography',
    title: 'A-Level Programme, Bowen University',
    client: 'Bowen University',
    role: 'Photographer',
    year: 'June 2026',
    format: 'photo-sequence',
    summary: "Event coverage for the university's A-Level Programme.",
    didSummary:
      "Covered the programme's events and delivered edited, publication-ready photographs on deadline.",
    brief:
      "The programme's events needed covering, with edited, publication-ready photographs delivered on deadline.",
    contribution: [
      "Covered the programme's events",
      'Edited and delivered publication-ready photographs on deadline',
    ],
    deliverable: 'A set of edited, publication-ready event photographs.',
    slotLabel: 'Photo sequence: 4 event photos',
    palette: { bg: '#00D1B2', bg2: '#2D3CFF', bg3: '#E8FF3A' },
    lead: {
      src: '/media/project-04-alevel-1.jpg',
      alt: 'Bowen University A-Level Programme students gathered along the balcony railing',
      width: 4462,
      height: 3187,
      focal: { x: 0.5, y: 0.3 },
      isFiller: false,
    },
    film: null,
    gallery: [
      {
        src: '/media/project-04-alevel-1.jpg',
        alt: '01 · A-Level Programme cohort portrait along the campus balcony',
        width: 4462,
        height: 3187,
        focal: { x: 0.5, y: 0.3 },
        isFiller: false,
      },
      {
        src: '/media/project-04-alevel-2.jpg',
        alt: '02 · Four A-Level Programme students outdoors on campus grounds',
        width: 6000,
        height: 4000,
        focal: { x: 0.5, y: 0.24 },
        isFiller: false,
      },
      {
        src: '/media/project-04-alevel-3.jpg',
        alt: '03 · Three A-Level Programme students seated together on the garden bench',
        width: 6000,
        height: 4000,
        focal: { x: 0.5, y: 0.24 },
        isFiller: false,
      },
      {
        src: '/media/project-04-alevel-4.jpg',
        alt: '04 · Full A-Level Programme student group outside the main hall',
        width: 5600,
        height: 4000,
        focal: { x: 0.5, y: 0.3 },
        isFiller: false,
      },
    ],
    clips: [],
    credits: [],
    externalUrl: null,
    published: true,
  },
  {
    number: '05',
    slug: 'short-form',
    title: 'Independent short-form',
    client: 'Independent',
    role: 'Creator and editor',
    year: 'Ongoing',
    format: 'vertical',
    summary: 'Original short-form videos for Instagram and other platforms.',
    didSummary: 'Plans, shoots and edits original short-form social videos.',
    brief: 'Original work, planned, shot and edited by Joshua.',
    contribution: ['Plans, shoots and edits original short-form social videos'],
    deliverable: 'Vertical videos for social platforms.',
    slotLabel: 'Vertical clips: 9:16 social reels',
    palette: { bg: '#E8FF3A', bg2: '#FF2D87', bg3: '#2D3CFF' },
    lead: null,
    film: null,
    gallery: [],
    clips: [],
    credits: [],
    externalUrl: null,
    published: false,
  },
];
