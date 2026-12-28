// Everything here feeds the home page, /projects, the structured data and
// /llms.txt, so a project is described once.

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  /** One short line that says what it is. This is what the cards show. */
  tagline: string;
  /** The full sentence, for the structured data and /llms.txt. */
  description: string;
  /** Where the title links to. */
  url: string;
  /** What to call that link when "Website" is not right, as in "Live gallery". */
  urlLabel?: string;
  /** Year of the first release. */
  year: number;
  /** "iOS", "iOS, Android, web", "macOS"... */
  platforms: string;
  /** What it is built with, shown as a quiet line on /projects. */
  stack?: string[];
  /** Other places to go besides `url` (stores, site, source). */
  links?: ProjectLink[];
  badge?: { text: string; type: 'award' | 'waitlist' };
  /** A square picture in /public/projects/icons, 256 px. Without one a glyph is drawn. */
  icon?: string;
  /** Drawn in place of an icon, for open source that has none of its own. */
  glyph?: Glyph;
  /** The icon's main colour. The card picks it up on hover. */
  accent?: string;
  /** GitHub stars, only where the number says something. */
  stars?: number;
}

export type Glyph =
  | 'bike'
  | 'plug'
  | 'cluster'
  | 'fence'
  | 'lock'
  | 'bars'
  | 'layers'
  | 'puzzle';

/** A small app that is listed by name and icon only. */
export interface SmallApp {
  title: string;
  url: string;
  year: number;
  icon: string;
}

const icon = (name: string) => `/projects/icons/${name}.png`;

const appStore = (id: number, path = 'app'): ProjectLink => ({
  label: 'App Store',
  url: `https://apps.apple.com/${path}/id${id}`,
});

const website = (url: string): ProjectLink => ({ label: 'Website', url });

// Shown first on the home page, strongest first. Keep it to six: everything
// else goes to the lists below and shows up on /projects.
export const projects: Project[] = [
  {
    title: 'Hetku',
    tagline: 'Every bus, tram and train in 70+ cities, moving live on one map.',
    description:
      'Every bus, tram and train in more than 70 cities across the Baltics, Finland and the Netherlands, moving live on one map. Native Kotlin and SwiftUI apps, a SvelteKit web app and a Firebase backend.',
    url: 'https://hetku.com',
    year: 2026,
    platforms: 'iOS, Android, web',
    stack: ['SwiftUI', 'Kotlin', 'SvelteKit', 'Firebase'],
    links: [
      appStore(6831986408),
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=dev.meliharik.transport',
      },
    ],
    icon: icon('hetku'),
    accent: '#34d27b',
  },
  {
    title: 'Ringo',
    tagline: 'Budget app that logs every Apple Pay payment the moment you tap.',
    description:
      'Budget app that logs every Apple Pay payment the moment you tap, with no bank login. SwiftUI app and widget, a Hono gateway and a store page in 50 languages.',
    url: 'https://apps.apple.com/app/id6842059163',
    year: 2026,
    platforms: 'iOS',
    stack: ['SwiftUI', 'WidgetKit', 'Hono'],
    links: [website('https://ringo.meliharik.dev')],
    icon: icon('ringo'),
    accent: '#8fdc5e',
  },
  {
    title: 'Questlock',
    tagline: "Locks TikTok and Instagram until the day's quests are done.",
    description:
      "Habit app that locks TikTok, Instagram and games through Screen Time until the day's quests are done. SwiftUI with Screen Time extensions and widgets, and a Hono and Postgres backend.",
    url: 'https://apps.apple.com/app/id6846361959',
    year: 2026,
    platforms: 'iOS',
    stack: ['SwiftUI', 'Screen Time', 'Hono', 'Postgres'],
    links: [website('https://questlock.meliharik.dev')],
    icon: icon('questlock'),
    accent: '#f5c400',
  },
  {
    title: 'Lift',
    tagline: 'Gym workout tracker with 1,300+ exercises and an Apple Watch app.',
    description:
      'Gym workout tracker with 1,300+ exercises, 30 programs and an Apple Watch app. SwiftUI with Live Activities, an Express backend and a Next.js site.',
    url: 'https://lift.meliharik.dev',
    year: 2026,
    platforms: 'iOS, Apple Watch',
    stack: ['SwiftUI', 'watchOS', 'Express', 'Next.js'],
    links: [appStore(6767822523)],
    icon: icon('lift'),
    accent: '#8a8a8a',
  },
  {
    title: 'SaveMyPosts',
    tagline: 'Every save from Instagram, TikTok and Pinterest, sorted by AI.',
    description:
      'Every Instagram, TikTok and Pinterest save in one place, sorted by AI. Native iOS app with a share extension and a NestJS gateway.',
    url: 'https://savemyposts.com',
    year: 2026,
    platforms: 'iOS',
    stack: ['Swift', 'Share extension', 'NestJS'],
    links: [appStore(6797859590)],
    icon: icon('savemyposts'),
    accent: '#ffb224',
  },
  {
    title: 'Ripstop',
    tagline: 'Remote config for apps: force an update with no store review.',
    description:
      'Remote config for shipped apps. Force updates and maintenance mode without a store review, with SDKs for Swift, Kotlin, Flutter, React Native and the web.',
    url: 'https://ripstop.dev',
    year: 2026,
    platforms: 'Developer tool',
    stack: ['Next.js', 'Hono', 'Cloudflare Workers'],
    icon: icon('ripstop'),
    accent: '#eb3514',
    badge: { text: 'Waitlist', type: 'waitlist' },
  },
];

// Other apps that are on the App Store today. Not every one is sold in every
// country, so these link to the US page, which always opens.
export const apps: Project[] = [
  {
    title: 'Beatzy',
    tagline: 'Turns an idea into an original song, beat or lyrics with AI.',
    description: 'AI music generator, built with SwiftUI and a Node.js backend.',
    url: 'https://apps.apple.com/us/app/beatzy-ai-music-generator/id6742488919',
    year: 2025,
    platforms: 'iOS',
    stack: ['SwiftUI', 'Node.js'],
    icon: icon('beatzy'),
    accent: '#b9d94a',
    badge: { text: 'Top 100 on App Store', type: 'award' },
  },
  {
    title: 'SumTube',
    tagline: "Turns a video's captions into a short, medium or detailed summary.",
    description:
      "Reads a video's captions and writes a short, medium or detailed summary in nine languages.",
    url: 'https://sumtube.meliharik.dev',
    year: 2025,
    platforms: 'iOS',
    links: [appStore(6740346388, 'us/app/ai-youtube-summarizer-sumtube')],
    icon: icon('sumtube'),
    accent: '#e8251c',
  },
  {
    title: 'DreamSpace',
    tagline: 'Photograph a room, describe a style and AI redesigns it.',
    description: 'Photograph a room, describe a style and get it redesigned by AI.',
    url: 'https://dreamspace.meliharik.dev',
    year: 2025,
    platforms: 'iOS',
    links: [appStore(6741022190, 'us/app/interior-design-ai-dreamspace')],
    icon: icon('dreamspace'),
    accent: '#4b82e8',
  },
  {
    title: 'Smart CV',
    tagline: 'Resume builder with 12 templates, AI cover letters and PDF export.',
    description:
      'Resume builder with 12 templates, AI cover letters and PDF export, plus a free ATS checker on the web.',
    url: 'https://smartcv.meliharik.dev',
    year: 2024,
    platforms: 'iOS, web',
    links: [
      appStore(6529535628, 'us/app/resume-builder-ai-smart-cv'),
      { label: 'ATS checker', url: 'https://smartcv.meliharik.dev/ats-checker/' },
    ],
    icon: icon('smartcv'),
    accent: '#3b5b9a',
  },
];

// Smaller apps, still on the App Store. Name and icon only.
export const earlierApps: SmallApp[] = [
  {
    title: 'Tattooz AI',
    url: 'https://apps.apple.com/us/app/tattooz-ai-tattoo-design/id6755244792',
    year: 2025,
    icon: icon('tattooz-ai'),
  },
  {
    title: 'PixToy',
    url: 'https://apps.apple.com/us/app/pixtoy-ai-toy-image-maker/id6745448207',
    year: 2025,
    icon: icon('pixtoy'),
  },
  {
    title: 'Animefy',
    url: 'https://apps.apple.com/us/app/animefy-ai-anime-art-maker/id6744110235',
    year: 2025,
    icon: icon('animefy'),
  },
  {
    title: 'Logo AI',
    url: 'https://apps.apple.com/us/app/logo-ai-design-generator/id6740742414',
    year: 2025,
    icon: icon('logo-ai'),
  },
  {
    title: 'ImagePro',
    url: 'https://apps.apple.com/us/app/imagepro-ai-image-enhancer/id6504120048',
    year: 2024,
    icon: icon('imagepro'),
  },
  {
    title: 'FutureBaby',
    url: 'https://apps.apple.com/us/app/ai-baby-generator-futurebaby/id6502942597',
    year: 2024,
    icon: icon('futurebaby'),
  },
  {
    title: 'AI Sticker Maker',
    url: 'https://apps.apple.com/us/app/ai-sticker-maker-meme-emoji/id6499468214',
    year: 2024,
    icon: icon('ai-sticker-maker'),
  },
  {
    title: 'CreateINK',
    url: 'https://apps.apple.com/us/app/ai-tattoo-generator-createink/id6479847530',
    year: 2024,
    icon: icon('createink'),
  },
];

export const webProjects: Project[] = [
  {
    title: 'Misbo',
    tagline: '16,900+ LEGO sets since 1949, each with a rarity score, 1,400 in 3D.',
    description:
      'LEGO set database: 16,900+ sets since 1949 and their minifigures, a rarity score for every set and more than 1,400 of them in 3D.',
    url: 'https://getmisbo.com',
    year: 2026,
    platforms: 'Web',
    stack: ['TypeScript', 'Node.js'],
    icon: icon('misbo'),
    accent: '#7c4dff',
  },
  {
    title: 'RightOfWay',
    tagline: 'Free practice for the written driving test, with animated road scenes.',
    description:
      'Free practice for the written driving test in the US, Canada, Great Britain and Australia, with animated road scenes and every answer traced to the official handbook.',
    url: 'https://rightofway.meliharik.dev',
    year: 2026,
    platforms: 'Web',
    stack: ['Next.js', 'TypeScript'],
    icon: icon('rightofway'),
    accent: '#1f8a4c',
  },
];

const github = (repo: string) => `https://github.com/meliharik/${repo}`;

// Strongest first. The first four are shown as cards on the home page.
export const openSource: Project[] = [
  {
    title: 'Tartu Smart Bike analysis',
    tagline: "How Tartu rides its smart bikes, from 19,500 trips and 1.5 million GPS points.",
    description:
      "Mobility analysis of Tartu's smart bike share from 19,500 trips and 1.5 million GPS points: interactive maps, a station network graph, usage and route clustering, anomaly detection and a demand forecast, in Python.",
    url: 'https://meliharik.github.io/tartu-bike-analysis/',
    urlLabel: 'Live gallery',
    year: 2025,
    platforms: 'Python',
    stack: ['pandas', 'scikit-learn', 'NetworkX', 'Folium'],
    links: [{ label: 'GitHub', url: github('tartu-bike-analysis') }],
    glyph: 'bike',
    accent: '#3b82f6',
  },
  {
    title: 'Portman',
    tagline: 'Menu bar app that shows what is listening on every port, and stops it.',
    description:
      'Native macOS menu bar app to see what is listening on every port and stop it. Installed with Homebrew.',
    url: github('portman'),
    year: 2026,
    platforms: 'macOS',
    stack: ['Swift', 'Homebrew'],
    glyph: 'plug',
    accent: '#f97316',
  },
  {
    title: 'edge-llm-cluster',
    tagline: 'Runs one LLM across the phones, tablets and laptops on your Wi-Fi.',
    description:
      'Runs one LLM across the phones, tablets and laptops on your Wi-Fi by splitting its layers between them. Swift and MLX, fully offline, with an open wire protocol and a live web dashboard.',
    url: github('edge-llm-cluster'),
    year: 2026,
    platforms: 'Swift',
    stack: ['Swift', 'MLX'],
    glyph: 'cluster',
    accent: '#8b5cf6',
  },
  {
    title: 'Geo-fencing engine',
    tagline: 'Checks scooter GPS streams against zones in real time.',
    description:
      'Spring Boot, PostGIS and Redis service that checks scooter GPS streams against zones in real time.',
    url: github('realtime_geo_fencing_service'),
    year: 2025,
    platforms: 'Java',
    stack: ['Spring Boot', 'PostGIS', 'Redis'],
    links: [{ label: 'Docs', url: 'https://meliharik.github.io/realtime_geo_fencing_service/' }],
    glyph: 'fence',
    accent: '#10b981',
  },
  {
    title: 'Encrypted messaging app',
    tagline: 'Chat app where keys stay on the device and the server sees ciphertext.',
    description:
      'Flutter chat app with end-to-end encryption: keys are made on the device and the server only ever sees ciphertext.',
    url: github('end2end_messaging'),
    year: 2023,
    platforms: 'Flutter',
    stack: ['Flutter', 'RSA', 'AES'],
    glyph: 'lock',
    accent: '#f59e0b',
  },
  {
    title: 'Ripstop SDKs',
    tagline: 'The client libraries of Ripstop, one for each platform an app ships on.',
    description:
      'Client SDKs for Ripstop in Swift, Kotlin, Flutter, React Native and TypeScript: required updates, update nudges, maintenance mode and remote config.',
    url: 'https://github.com/ripstop-dev',
    year: 2026,
    platforms: 'SDK',
    stack: ['Swift', 'Kotlin', 'Dart', 'TypeScript'],
    icon: icon('ripstop'),
    accent: '#eb3514',
  },
  {
    title: 'Twitter Wrapped',
    tagline: 'Your year on X as shareable stats, worked out in the browser.',
    description:
      'Your year on X as shareable stats, worked out in the browser from your own data. React app and a Chrome extension.',
    url: github('twitter-wrapped'),
    year: 2025,
    platforms: 'Web',
    stack: ['React', 'Chrome extension'],
    glyph: 'bars',
    accent: '#0ea5e9',
  },
  {
    title: 'Flutter clean MVVM starter',
    tagline: 'Flutter boilerplate with Clean Architecture, MVVM, DI and CI set up.',
    description:
      'Flutter boilerplate with Clean Architecture, MVVM, dependency injection, theming and CI set up from the first commit.',
    url: github('flutter-clean-mvvm-starter'),
    year: 2025,
    platforms: 'Flutter',
    stack: ['Flutter', 'Dart'],
    glyph: 'layers',
    accent: '#38bdf8',
  },
  {
    title: 'Flutter Chrome extensions',
    tagline: 'A minimal starter and a live crypto price tracker, built with Flutter web.',
    description:
      'Chrome extensions built with Flutter web: a minimal starter and a live crypto price tracker.',
    url: github('chrome-extension'),
    year: 2022,
    platforms: 'Flutter',
    stack: ['Flutter web'],
    stars: 12,
    glyph: 'puzzle',
    accent: '#ec4899',
  },
];

/** Every project with a description, in the order /projects and llms.txt list them. */
export const allProjects: Project[] = [...projects, ...apps, ...webProjects, ...openSource];

/** The apps that sit under the six cards on the home page, as icons. */
export const appShelf: SmallApp[] = [
  ...apps.map(({ title, url, year, icon: picture }) => ({
    title,
    url,
    year,
    icon: picture ?? '',
  })),
  ...earlierApps,
];
