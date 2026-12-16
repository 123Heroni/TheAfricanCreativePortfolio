export type MediaImage = {
  src: string;
  src800?: string;
  src1600?: string;
  blurSrc?: string;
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

export type ServicePreviewVideo = {
  src: string;
  poster?: string;
  durationSeconds?: number;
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
  previewVideo?: ServicePreviewVideo;
};

export const site = {
  name: 'Joshua Ajeigbe',
  fullName: 'Joshua Temiloluwa Ajeigbe',
  role: 'Video producer & editor',
  location: 'Lagos, Nigeria',
  introPrefix: 'I produce and edit films for institutions, nonprofits and events. My work runs from',
  introEmphasis: 'research and scripting',
  introSuffix: 'through to the final cut.',
  email: 'thetemiajeigbe@gmail.com',
  phoneDisplay: '+234 913 503 3564',
  phoneHref: 'tel:+2349135033564',
  whatsappUrl: 'https://wa.me/2349135033564',
  profiles: [
    {
      label: '@the_african_creative',
      url: 'https://www.instagram.com/the_african_creative',
    },
  ] as { label: string; url: string }[],
  cvUrl: null as string | null,
  showreel: {
    provider: 'file',
    src: '/media/showreel.mp4',
    title: 'Joshua Ajeigbe · Showreel',
    poster: {
      src: '/media/showreel-poster-frame.jpg',
      alt: 'Joshua Ajeigbe operating a Sony cinema camera on set',
      width: 1280,
      height: 720,
      focal: { x: 0.5, y: 0.35 },
      isFiller: false,
    },
    durationLabel: '00:17',
    isFiller: false,
  } as Film,
  studio: {
    name: 'The African Creative',
    creditPrefix: 'A production of',
    markSrc: '/media/studio-logo-mark.png',
    markAlt: 'The African Creative studio mark',
    previewSrc: '/media/studio-logo.jpeg',
    ident: {
      src: '/media/studio-ident.mp4',
      posterSrc: '/media/studio-ident-poster.webp',
      durationSeconds: 8,
    },
  },
  homeImage: {
    src: '/media/hero-bg-1600.webp',
    src800: '/media/hero-bg-800.webp',
    src1600: '/media/hero-bg-1600.webp',
    blurSrc:
      'data:image/webp;base64,UklGRtwAAABXRUJQVlA4INAAAAAwBgCdASoYACQAPpU+l0mlo6IhOqgAsBKJQBg5hlzS2qeL6vWhS54KuXrTMRllsg6yRjCahSDWmJYAAP7p8vnhUltYiPrag7ZQXVR9Y/NE4WbL07m9pmN/KghjqD0jkOfQRK9/6oZ2G1GErAKvevk6ggGsmDUzHAl0wXg14jq/gcnH/0RQG255031vIw/zwmQjB8pV7rXfa+2y1jMZXsOcgOtzMKtasNRIcO6lhYXjOhxw1X6wX0c/w/uCxl4szSepUFGzqx8pkaP/cNhNQAAA',
    alt: '',
    width: 1600,
    height: 2400,
    focal: { x: 0.5, y: 0.17 },
    isFiller: false,
  } as MediaImage,
  portrait: {
    src: '/media/about-bg-800.webp',
    src800: '/media/about-bg-800.webp',
    blurSrc:
      'data:image/webp;base64,UklGRigBAABXRUJQVlA4IBwBAAAwBwCdASoYACQAPt1oqlCopiOiqrgIARAbiUAXZnfN7ZaNGM8jTnj6gLInLjIVZFMO/emR7wiDbsWS3P194Yv4NQAA/fsmzTqXUdD0nI8+K1GJ6wmED3KEns8l8/m28mQwAnz5rdClsTyiBuu4EpgVDP96thBJeC6emjC027Lx6woZTQ82WjLCXVtLebfTbz5r3yUkVwLC/11QDcSREtnnIgnltM2HQzqEdjBKqjTGOj3+ltXlKbF33Fy0tP2/BpR7tWlh1ak0jZtjYw3fesy/jcKXD+l9u+KLN9WgjMaM+j1G8BP+Asp41uS1L0mGIvy9HIwU+2t8LghGAb5UB5Vl6QLZVqOSbq1Lf2NKQDbYGbp+wCJAJAg+wLgAAA==',
    alt: 'Portrait of Joshua Ajeigbe in dark pinstripe suit',
    width: 800,
    height: 1195,
    focal: { x: 0.5, y: 0.14 },
    isFiller: false,
  } as MediaImage,
  seo: {
    title: 'Joshua Ajeigbe · Video producer and editor, Lagos',
    description:
      'Joshua Ajeigbe produces and edits institutional, nonprofit, event and social media films in Lagos, from research and scripting to the final cut.',
    ogImage: '/media/og-share.jpg',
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
  showreelHeading: 'Play showreel',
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
  whatIMakeToggleOpen: 'See the five kinds of work',
  whatIMakeToggleClose: 'Hide the five kinds of work',
  processCaption:
    'My background in International Relations is why every film starts with research.',
  aboutHeading: 'About',
  portraitFillerPrompt: 'Portrait of Joshua · replace /public/media/joshua-portrait.svg',
  downloadCvLabel: 'Download CV (PDF)',
  availabilityBadge: 'Available for freelance and event bookings',
  contactHeadingPrefix: 'Have a film, event or campaign to',
  contactHeadingAccent: 'document?',
  contactButton: 'Email Joshua',
  whatsappButton: 'WhatsApp Joshua',
  phoneLabel: 'WhatsApp or call:',
  bookingSteps: [
    {
      number: '01',
      title: 'Send the brief',
      detail: 'Share your event, film or campaign details, location and dates.',
    },
    {
      number: '02',
      title: 'Get a plan & quote',
      detail: "Within 1 day of your request, with the shoot plan and what you'll receive.",
    },
    {
      number: '03',
      title: 'Shoot, edit & deliver',
      detail: 'Edited films are usually ready 3 days after the event.',
    },
  ],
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
    watchOnYouTube: 'Watch on YouTube',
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
      src: '/media/service-01-report-800.webp',
      alt: 'Bowen Report title frame for institutional and report films',
      width: 800,
      height: 450,
      focal: { x: 0.5, y: 0.5 },
      isFiller: false,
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
      src: '/media/service-02-concert-800.webp',
      alt: 'Bowen University brass and string musicians performing in blue choir robes',
      width: 800,
      height: 450,
      focal: { x: 0.5, y: 0.35 },
      isFiller: false,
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
      src: '/media/service-03-nonprofit-800.webp',
      alt: 'The Journey of a Sickle Cell Student Warrior nonprofit film title frame',
      width: 800,
      height: 916,
      focal: { x: 0.48, y: 0.57 },
      isFiller: false,
    },
  },
  {
    number: '04',
    colorClass: 'c4',
    title: 'Short-form social video',
    line: 'Planning, shooting and editing vertical videos for Instagram and other platforms.',
    caption: 'shot vertical, cut for the scroll',
    sticker: '5 sec clip',
    stickerBg: '#E8FF3A',
    shadowColor: '#2D3CFF',
    tilt: 3.5,
    preview: {
      src: '/media/service-04-social-800.webp',
      alt: 'Vertical social video frame featuring speaker outdoors',
      width: 450,
      height: 800,
      focal: { x: 0.5, y: 0.34 },
      isFiller: false,
    },
    previewVideo: {
      src: '/media/service-04-social-clip.mp4',
      poster: '/media/service-04-social-800.webp',
      durationSeconds: 5,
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
      src: '/media/service-05-photography-800.webp',
      alt: 'Dignitaries and guests gathered for an institutional event group photograph',
      width: 800,
      height: 488,
      focal: { x: 0.5, y: 0.48 },
      isFiller: false,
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
    title: '2026 Report Film',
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
      blurSrc:
        'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 9%22%3E%3Crect width=%2216%22 height=%229%22 fill=%22%23180c12%22/%3E%3Ccircle cx=%226%22 cy=%224%22 r=%225%22 fill=%22%23FF5A1F%22 fill-opacity=%220.68%22/%3E%3Ccircle cx=%2212%22 cy=%226%22 r=%224%22 fill=%22%23FF2D87%22 fill-opacity=%220.42%22/%3E%3C/svg%3E',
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
    slotLabel: 'Programme & outreach reel',
    palette: { bg: '#E8FF3A', bg2: '#00D1B2', bg3: '#FF5A1F' },
    lead: {
      src: '/media/service-03-nonprofit-800.webp',
      blurSrc:
        'data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAABQAwCdASoYABsAPsFMoEsnpCMhsBgMAPAYCWkAAD7wIqMiAAD+9JDwcHC7T8HPrQfduhiIAAA=',
      alt: 'The Journey of a Sickle Cell Student Warrior — Salome Hope Foundation title frame',
      width: 800,
      height: 916,
      focal: { x: 0.48, y: 0.57 },
      isFiller: false,
    },
    film: {
      provider: 'file',
      src: '/media/project-02-salome.mp4',
      title: 'Salome Hope Foundation · The Journey of a Sickle Cell Student Warrior',
      poster: {
        src: '/media/service-03-nonprofit-800.webp',
        alt: 'The Journey of a Sickle Cell Student Warrior — Salome Hope Foundation title frame',
        width: 800,
        height: 916,
        focal: { x: 0.48, y: 0.57 },
        isFiller: false,
      },
      durationLabel: '00:17',
      isFiller: false,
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
    title: 'Choir Concert Film',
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
      src: '/media/service-02-concert-1.jpg',
      alt: 'Bowen University brass and string musicians performing at the choir concert',
      width: 2560,
      height: 1440,
      focal: { x: 0.5, y: 0.35 },
      isFiller: false,
    },
    film: {
      provider: 'youtube',
      id: 'ilx8pav7ERM',
      title: 'Sound the Alarm · Choir Concert 2026 (Ruach Hakodesh)',
      poster: {
        src: '/media/service-02-concert-1.jpg',
        alt: 'Bowen University brass and string musicians performing at the Ruach Hakodesh choir concert',
        width: 2560,
        height: 1440,
        focal: { x: 0.5, y: 0.35 },
        isFiller: false,
      },
      isFiller: false,
    },
    gallery: [],
    clips: [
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
      {
        provider: 'youtube',
        id: 'JNrnv2dac74',
        title: 'Hallelujah Chant · Rehearsal Audio (Ruach Hakodesh)',
        poster: {
          src: 'https://i.ytimg.com/vi/JNrnv2dac74/maxresdefault.jpg',
          alt: 'Hallelujah Chant — Ruach Hakodesh rehearsal audio artwork',
          width: 1280,
          height: 720,
          isFiller: false,
        },
        isFiller: false,
      },
    ],
    credits: [],
    externalUrl: 'https://youtu.be/ilx8pav7ERM',
    published: true,
  },
  {
    number: '04',
    slug: 'a-level-programme-photography',
    title: 'A-Level Programme Coverage',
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
      src: '/media/project-04-alevel-1-1600.webp',
      src800: '/media/project-04-alevel-1-800.webp',
      src1600: '/media/project-04-alevel-1-1600.webp',
      blurSrc:
        'data:image/webp;base64,UklGRgoBAABXRUJQVlA4IP4AAAAwBQCdASoYABIAPt1iq08opaQiKAqpEBuJQBhQO4Fv1mUF5WHYSg7ovhN3CkJt0mSBMAD+rYmtlqp5GwXXBkjkDiJzdUN/coE609bTFtaIITKWM38V1fKHx5XNB07zelCxdT8fJLoXNOXrHgHfXtdkcCaR7zCPYabIlApT+adZzQKWNqOkUKBAKOzqAHNU5Z7FbtAprlBGBzuJaF940n9+wKjU2JCRAPI3UelSW2FRNdQMjfhQdnBAossJVP3AG8QBNEUW1un09YrHBghj+fEWUTPDk24aMOstT7dqZGJRtJc6eaw2NgTSibTgj59lBiSRfCaGQ5IaQvvcEIuYAA==',
      alt: 'Bowen University A-Level Programme students gathered along the balcony railing',
      width: 1600,
      height: 1142,
      focal: { x: 0.5, y: 0.3 },
      isFiller: false,
    },
    film: null,
    gallery: [
      {
        src: '/media/project-04-alevel-1-1600.webp',
        src800: '/media/project-04-alevel-1-800.webp',
        src1600: '/media/project-04-alevel-1-1600.webp',
        blurSrc:
          'data:image/webp;base64,UklGRgoBAABXRUJQVlA4IP4AAAAwBQCdASoYABIAPt1iq08opaQiKAqpEBuJQBhQO4Fv1mUF5WHYSg7ovhN3CkJt0mSBMAD+rYmtlqp5GwXXBkjkDiJzdUN/coE609bTFtaIITKWM38V1fKHx5XNB07zelCxdT8fJLoXNOXrHgHfXtdkcCaR7zCPYabIlApT+adZzQKWNqOkUKBAKOzqAHNU5Z7FbtAprlBGBzuJaF940n9+wKjU2JCRAPI3UelSW2FRNdQMjfhQdnBAossJVP3AG8QBNEUW1un09YrHBghj+fEWUTPDk24aMOstT7dqZGJRtJc6eaw2NgTSibTgj59lBiSRfCaGQ5IaQvvcEIuYAA==',
        alt: '01 · A-Level Programme cohort portrait along the campus balcony',
        width: 1600,
        height: 1142,
        focal: { x: 0.5, y: 0.3 },
        isFiller: false,
      },
      {
        src: '/media/project-04-alevel-2-1600.webp',
        src800: '/media/project-04-alevel-2-800.webp',
        src1600: '/media/project-04-alevel-2-1600.webp',
        blurSrc:
          'data:image/webp;base64,UklGRtoAAABXRUJQVlA4IM4AAAAwBACdASoYABAAPt1apkyopSOiMAgBEBuJbAAD5aDQVo7lxLM24QVXdqAA/p75YzQqq4Nxew/bIXIrmsu+PxYFrIxlcOzlPdan8MhrO1GS/MmTFBtqUKw1JhG5qgcQCQH3TFhQLHIeGxnbou3vF2Ox/819kXSt1L98s5dmh0kHgvq9xntfD/LTCJCGQTas37ULWNv8eXKeBQqC9g9xaezRl7QUeitf4qUxbyZWheM2FuB0D30vtA4CUtPZKb7m9/6ONzBVpHXuUWnV9QAAAA==',
        alt: '02 · Four A-Level Programme students outdoors on campus grounds',
        width: 1600,
        height: 1066,
        focal: { x: 0.5, y: 0.24 },
        isFiller: false,
      },
      {
        src: '/media/project-04-alevel-3-1600.webp',
        src800: '/media/project-04-alevel-3-800.webp',
        src1600: '/media/project-04-alevel-3-1600.webp',
        blurSrc:
          'data:image/webp;base64,UklGRuwAAABXRUJQVlA4IOAAAABQBACdASoYABAAPt1apkyopSOiMAgBEBuJbACdMoAlrhb/Xr0SJsRiWEgIAPRytgVLTCWSrdSdxeWXbFoO5RLj2QhC+oqUlFNZjrFOiMQxlXgsOLxHNW8tMkzIlnbc97KT9GhCxQrrPDFIeNRYf3F7a7XUbd4rtN4p1QUr/cnapHfBt/KH/Hn5rlU48kB3v3Sc51qx/L0HwVTk90bKVVeLFaL1+g+2e9sFoYizWptn+XJqfghmv+BOzWcWh+3xleoDf3oLjHVN/pVN+z7/9MY6f4thBsJVHW8XvFLN/E/AAA==',
        alt: '03 · Three A-Level Programme students seated together on the garden bench',
        width: 1600,
        height: 1066,
        focal: { x: 0.5, y: 0.24 },
        isFiller: false,
      },
      {
        src: '/media/project-04-alevel-4-1600.webp',
        src800: '/media/project-04-alevel-4-800.webp',
        src1600: '/media/project-04-alevel-4-1600.webp',
        blurSrc:
          'data:image/webp;base64,UklGRvAAAABXRUJQVlA4IOQAAACwBQCdASoYABIAPt1kp0+opSMiKAqpEBuJZACxH49GAZ3+c0S6VGNk18/jxOL3KiFAk9Xv4sAA/u7qkSTIyUxOSrdtZIKMVMIHoLoF7rT1Cazy40eI5rnURIJO3OlubvlsLetw3WFoO/wXZPb9XdMzE8K86sRuOLYNNthSvaDXwkZZ/L1PBxYW3pa/naCjmtaBu65nb0TZmomZ5zuKTnUv7fzZlaGkMONZPcu2wx/MyC2AIf5PKvMMZb2cm2uH8c9ayTmay2A04hwyQgrfMN4bf81+bHt+sJx9U2vvdVHNhBJ84AA=',
        alt: '04 · Full A-Level Programme student group outside the main hall',
        width: 1600,
        height: 1142,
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
