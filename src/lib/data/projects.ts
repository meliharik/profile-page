// Everything here feeds the home page, /projects, the structured data and
// /llms.txt, so a project is described once.
import { SITE_URL } from './site';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  /** Its page on this site is /projects/<slug>. */
  slug: string;
  /** On the App Store: its page shows the store's screenshots, version and rating. */
  appStoreId?: number;
  /** One short line that says what it is. This is what the cards show. */
  tagline: string;
  /** The full sentence, for the structured data and /llms.txt. */
  description: string;
  /** Where it lives outside this site: its website, store page or repository. */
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
  'route' | 'bike' | 'plug' | 'cluster' | 'fence' | 'lock' | 'bars' | 'layers' | 'puzzle';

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
    slug: 'hetku',
    appStoreId: 6831986408,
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
    slug: 'ringo',
    appStoreId: 6842059163,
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
    slug: 'questlock',
    appStoreId: 6846361959,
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
    slug: 'lift',
    appStoreId: 6767822523,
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
    slug: 'savemyposts',
    appStoreId: 6797859590,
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
    slug: 'ripstop',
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

// The other apps I still work on, strongest first. Not every one is sold in
// every country, so these link to the US page, which always opens. The apps I
// no longer work on are left out: my App Store page has them.
export const apps: Project[] = [
  {
    title: 'Beatzy',
    slug: 'beatzy',
    appStoreId: 6742488919,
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
    title: 'Smart CV',
    slug: 'smart-cv',
    appStoreId: 6529535628,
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
  {
    title: 'SumTube',
    slug: 'sumtube',
    appStoreId: 6740346388,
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
    slug: 'dreamspace',
    appStoreId: 6741022190,
    tagline: 'Photograph a room, describe a style and AI redesigns it.',
    description: 'Photograph a room, describe a style and get it redesigned by AI.',
    url: 'https://dreamspace.meliharik.dev',
    year: 2025,
    platforms: 'iOS',
    links: [appStore(6741022190, 'us/app/interior-design-ai-dreamspace')],
    icon: icon('dreamspace'),
    accent: '#4b82e8',
  },
];

export const webProjects: Project[] = [
  {
    title: 'Misbo',
    slug: 'misbo',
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
    slug: 'rightofway',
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
    title: 'Nordic bikes',
    slug: 'nordic-bikes',
    tagline:
      '41 million city bike rides in five cities, and whether knowing the streets helps a forecast.',
    description:
      "41 million city bike rides in Oslo, Bergen, Trondheim, Helsinki and Tartu, cleaned the same way and asked the same questions, and one experiment for my master's thesis: does a model that knows the streets forecast bike demand better? A Python package and a page for every city.",
    url: 'https://meliharik.github.io/nordic-bikes/',
    urlLabel: 'Open the page',
    year: 2026,
    platforms: 'Python',
    stack: ['pandas', 'statsmodels', 'LightGBM', 'PyTorch'],
    links: [
      { label: 'GitHub', url: github('nordic-bikes') },
      { label: 'Norway', url: 'https://meliharik.github.io/norway-bike-analysis/' },
      { label: 'Helsinki', url: 'https://meliharik.github.io/helsinki-bike-analysis/' },
      { label: 'Tartu', url: 'https://meliharik.github.io/tartu-bike-analysis/' },
    ],
    glyph: 'route',
    accent: '#0d9488',
  },
  {
    title: 'Tartu Smart Bike analysis',
    slug: 'tartu-smart-bike',
    tagline: 'How Tartu rides its smart bikes, from 19,300 trips and 1.5 million GPS points.',
    description:
      "Mobility analysis of Tartu's smart bike share in Python. The first version covers four days, 19,300 trips and 1.5 million GPS points: maps, a station network graph, route clustering, anomaly detection and a demand forecast. The second follows all 137,047 rides of July 2019 and is part of Nordic bikes.",
    url: 'https://meliharik.github.io/tartu-bike-analysis/',
    urlLabel: 'The whole month',
    year: 2025,
    platforms: 'Python',
    stack: ['pandas', 'scikit-learn', 'NetworkX', 'Folium'],
    links: [{ label: 'GitHub', url: github('tartu-bike-analysis') }],
    glyph: 'bike',
    accent: '#3b82f6',
  },
  {
    title: 'Portman',
    slug: 'portman',
    tagline: 'Menu bar app that lists the ports your processes listen on, and stops them.',
    description:
      'Native macOS menu bar app that lists the TCP ports your own processes are listening on and stops the process behind one with a click. Installed with Homebrew.',
    url: github('portman'),
    year: 2026,
    platforms: 'macOS',
    stack: ['Swift', 'Homebrew'],
    glyph: 'plug',
    accent: '#f97316',
  },
  {
    title: 'edge-llm-cluster',
    slug: 'edge-llm-cluster',
    tagline: 'Splits one LLM across the devices on your Wi-Fi, layer by layer. Early work.',
    description:
      'Splits the layers of one LLM across the devices on a Wi-Fi network, so a model too big for one of them can run. Swift and MLX, with an open wire protocol and a live web dashboard. Early work: a Mac coordinator and a Mac worker so far.',
    url: github('edge-llm-cluster'),
    year: 2026,
    platforms: 'Swift',
    stack: ['Swift', 'MLX'],
    glyph: 'cluster',
    accent: '#8b5cf6',
  },
  {
    title: 'Geo-fencing engine',
    slug: 'geo-fencing-engine',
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
    slug: 'encrypted-messaging',
    tagline: 'Flutter chat app that encrypts every message with RSA keys made on the phone.',
    description:
      'Flutter chat app that encrypts every message with an RSA key pair made on the phone; the private key stays on the device. A two-person graduation project at Bursa Uludağ University.',
    url: github('end2end_messaging'),
    year: 2023,
    platforms: 'Flutter',
    stack: ['Flutter', 'RSA', 'Firebase'],
    glyph: 'lock',
    accent: '#f59e0b',
  },
  {
    title: 'Ripstop SDKs',
    slug: 'ripstop-sdks',
    tagline: 'The client libraries of Ripstop, one for each platform an app ships on.',
    description:
      'Open source client SDKs for Ripstop in Swift, Kotlin, Flutter, React Native and TypeScript: required updates, update nudges, maintenance mode and remote config, from a signed payload that is verified on the device.',
    url: 'https://github.com/ripstop-dev',
    year: 2026,
    platforms: 'SDK',
    stack: ['Swift', 'Kotlin', 'Dart', 'TypeScript'],
    icon: icon('ripstop'),
    accent: '#eb3514',
  },
  {
    title: 'Twitter Wrapped',
    slug: 'twitter-wrapped',
    tagline: 'Your year on X as a short story of stats and a picture to share.',
    description:
      'A year in review for your own X account: a Chrome extension reads your profile timeline and a React app turns it into slides and a picture to share. Built for 2025, and it runs locally.',
    url: github('twitter-wrapped'),
    year: 2025,
    platforms: 'Web',
    stack: ['React', 'Chrome extension'],
    glyph: 'bars',
    accent: '#0ea5e9',
  },
  {
    title: 'Flutter clean MVVM starter',
    slug: 'flutter-clean-mvvm-starter',
    tagline: 'Flutter starter with Clean Architecture, MVVM and a worked auth example.',
    description:
      'Flutter starter project that lays out Clean Architecture with MVVM in a feature-first structure, with one worked example: an auth module built on Riverpod, Dio, GetIt and Freezed.',
    url: github('flutter-clean-mvvm-starter'),
    year: 2025,
    platforms: 'Flutter',
    stack: ['Flutter', 'Riverpod', 'Dio', 'GetIt'],
    glyph: 'layers',
    accent: '#38bdf8',
  },
  {
    title: 'Flutter Chrome extensions',
    slug: 'flutter-chrome-extensions',
    tagline: 'A minimal starter and a crypto price tracker, built with Flutter web.',
    description:
      'Two Chrome extensions built with Flutter web on Manifest V3: a minimal starter and a crypto price tracker.',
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

/** The address of a project's page on this site. */
export const pagePath = (project: Project) => `/projects/${project.slug}`;
export const pageUrl = (project: Project) => `${SITE_URL}${pagePath(project)}`;
