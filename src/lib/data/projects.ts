// Everything here feeds the home page, /projects, the structured data and
// /llms.txt, so a project is described once.

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  description: string;
  /** Where the title links to. */
  url: string;
  /** Year of the first release. */
  year: number;
  /** "iOS", "iOS, Android, web", "macOS"... */
  platforms: string;
  /** Extra links shown on /projects (stores, site, source). */
  links?: ProjectLink[];
  badge?: { text: string; type: 'award' | 'waitlist' };
}

/** A project shown on the home page. It needs a 1000x625 picture in /public/projects. */
export type FeaturedProject = Project & { image: string };

const appStore = (id: number, path = 'app'): ProjectLink => ({
  label: 'App Store',
  url: `https://apps.apple.com/${path}/id${id}`,
});

// Shown on the home page with pictures, strongest first. Keep it to six:
// everything else goes to the lists below and shows up on /projects.
export const projects: FeaturedProject[] = [
  {
    title: 'Hetku',
    description:
      'Every bus, tram and train in more than 70 cities across the Baltics, Finland and the Netherlands, moving live on one map. Native Kotlin and SwiftUI apps, a SvelteKit web app and a Firebase backend.',
    url: 'https://hetku.com',
    year: 2026,
    platforms: 'iOS, Android, web',
    links: [
      appStore(6831986408),
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=dev.meliharik.transport',
      },
    ],
    image: '/projects/hetku.png',
  },
  {
    title: 'Ringo',
    description:
      'Budget app that logs every Apple Pay payment the moment you tap, with no bank login. SwiftUI app and widget, a Hono gateway and a store page in 50 languages.',
    url: 'https://apps.apple.com/app/id6842059163',
    year: 2026,
    platforms: 'iOS',
    image: '/projects/ringo.png',
  },
  {
    title: 'Questlock',
    description:
      "Habit app that locks TikTok, Instagram and games through Screen Time until the day's quests are done. SwiftUI with Screen Time extensions and widgets, and a Hono and Postgres backend.",
    url: 'https://apps.apple.com/app/id6846361959',
    year: 2026,
    platforms: 'iOS',
    image: '/projects/questlock.png',
  },
  {
    title: 'Lift',
    description:
      'Gym workout tracker with 1,300+ exercises, 30 programs and an Apple Watch app. SwiftUI with Live Activities, an Express backend and a Next.js site.',
    url: 'https://lift.meliharik.dev',
    year: 2026,
    platforms: 'iOS, Apple Watch',
    links: [appStore(6767822523)],
    image: '/projects/lift.png',
  },
  {
    title: 'SaveMyPosts',
    description:
      'Every Instagram, TikTok and Pinterest save in one place, sorted by AI. Native iOS app with a share extension and a NestJS gateway.',
    url: 'https://savemyposts.com',
    year: 2026,
    platforms: 'iOS',
    links: [appStore(6797859590)],
    image: '/projects/savemyposts.png',
  },
  {
    title: 'Ripstop',
    description:
      'Remote config for shipped apps. Force updates and maintenance mode without a store review, with SDKs for Swift, Kotlin, Flutter, React Native and the web.',
    url: 'https://ripstop.dev',
    year: 2026,
    platforms: 'Developer tool',
    image: '/projects/ripstop.png',
    badge: { text: 'Join the waitlist', type: 'waitlist' },
  },
];

// Other apps that are on the App Store today. Not every one is sold in every
// country, so these link to the US page, which always opens.
export const apps: Project[] = [
  {
    title: 'Beatzy',
    description: 'AI music generator, built with SwiftUI and a Node.js backend.',
    url: 'https://apps.apple.com/us/app/beatzy-ai-music-generator/id6742488919',
    year: 2025,
    platforms: 'iOS',
    badge: { text: 'Top 100 on App Store', type: 'award' },
  },
  {
    title: 'SumTube',
    description:
      "Reads a video's captions and writes a short, medium or detailed summary in nine languages.",
    url: 'https://sumtube.meliharik.dev',
    year: 2025,
    platforms: 'iOS',
    links: [appStore(6740346388, 'us/app/ai-youtube-summarizer-sumtube')],
  },
  {
    title: 'DreamSpace',
    description: 'Photograph a room, describe a style and get it redesigned by AI.',
    url: 'https://dreamspace.meliharik.dev',
    year: 2025,
    platforms: 'iOS',
    links: [appStore(6741022190, 'us/app/interior-design-ai-dreamspace')],
  },
  {
    title: 'Smart CV',
    description:
      'Resume builder with 12 templates, AI cover letters and PDF export, plus a free ATS checker on the web.',
    url: 'https://smartcv.meliharik.dev',
    year: 2024,
    platforms: 'iOS, web',
    links: [
      appStore(6529535628, 'us/app/resume-builder-ai-smart-cv'),
      { label: 'ATS checker', url: 'https://smartcv.meliharik.dev/ats-checker/' },
    ],
  },
];

// Smaller apps, still on the App Store. Names only on /projects.
export const earlierApps: { title: string; url: string; year: number }[] = [
  {
    title: 'Tattooz AI',
    url: 'https://apps.apple.com/us/app/tattooz-ai-tattoo-design/id6755244792',
    year: 2025,
  },
  {
    title: 'PixToy',
    url: 'https://apps.apple.com/us/app/pixtoy-ai-toy-image-maker/id6745448207',
    year: 2025,
  },
  {
    title: 'Animefy',
    url: 'https://apps.apple.com/us/app/animefy-ai-anime-art-maker/id6744110235',
    year: 2025,
  },
  {
    title: 'Logo AI',
    url: 'https://apps.apple.com/us/app/logo-ai-design-generator/id6740742414',
    year: 2025,
  },
  {
    title: 'ImagePro',
    url: 'https://apps.apple.com/us/app/imagepro-ai-image-enhancer/id6504120048',
    year: 2024,
  },
  {
    title: 'FutureBaby',
    url: 'https://apps.apple.com/us/app/ai-baby-generator-futurebaby/id6502942597',
    year: 2024,
  },
  {
    title: 'AI Sticker Maker',
    url: 'https://apps.apple.com/us/app/ai-sticker-maker-meme-emoji/id6499468214',
    year: 2024,
  },
  {
    title: 'CreateINK',
    url: 'https://apps.apple.com/us/app/ai-tattoo-generator-createink/id6479847530',
    year: 2024,
  },
];

export const webProjects: Project[] = [
  {
    title: 'Misbo',
    description:
      'LEGO set database: 16,900+ sets since 1949 and their minifigures, a rarity score for every set and more than 1,400 of them in 3D.',
    url: 'https://getmisbo.com',
    year: 2026,
    platforms: 'Web',
  },
  {
    title: 'RightOfWay',
    description:
      'Free practice for the written driving test in the US, Canada, Great Britain and Australia, with animated road scenes and every answer traced to the official handbook.',
    url: 'https://rightofway.meliharik.dev',
    year: 2026,
    platforms: 'Web',
  },
];

const github = (repo: string) => `https://github.com/meliharik/${repo}`;

export const openSource: Project[] = [
  {
    title: 'Portman',
    description:
      'Native macOS menu bar app to see what is listening on every port and stop it. Installed with Homebrew.',
    url: github('portman'),
    year: 2026,
    platforms: 'macOS',
  },
  {
    title: 'edge-llm-cluster',
    description:
      'Runs one LLM across the phones, tablets and laptops on your Wi-Fi by splitting its layers between them. Swift and MLX, fully offline, with an open wire protocol and a live web dashboard.',
    url: github('edge-llm-cluster'),
    year: 2026,
    platforms: 'Swift',
  },
  {
    title: 'Twitter Wrapped',
    description:
      'Your year on X as shareable stats, worked out in the browser from your own data. React app and a Chrome extension.',
    url: github('twitter-wrapped'),
    year: 2025,
    platforms: 'Web',
  },
  {
    title: 'Flutter clean MVVM starter',
    description:
      'Flutter boilerplate with Clean Architecture, MVVM, dependency injection, theming and CI set up from the first commit.',
    url: github('flutter-clean-mvvm-starter'),
    year: 2025,
    platforms: 'Flutter',
  },
  {
    title: 'Tartu bike-share analysis',
    description:
      "19,500 trips and 1.5 million GPS points from Tartu's smart bikes, analysed with Python and geospatial tools.",
    url: github('tartu-bike-analysis'),
    year: 2025,
    platforms: 'Python',
  },
  {
    title: 'Real-time geo-fencing engine',
    description:
      'Spring Boot, PostGIS and Redis service that checks scooter GPS streams against zones in real time.',
    url: github('realtime_geo_fencing_service'),
    year: 2025,
    platforms: 'Java',
  },
  {
    title: 'Encrypted messaging app',
    description:
      'Flutter chat app with end-to-end encryption: keys are made on the device and the server only ever sees ciphertext.',
    url: github('end2end_messaging'),
    year: 2023,
    platforms: 'Flutter',
  },
  {
    title: 'Chrome extensions in Flutter',
    description:
      'Chrome extensions built with Flutter web: a minimal starter and a live crypto price tracker.',
    url: github('chrome-extension'),
    year: 2022,
    platforms: 'Flutter',
  },
];

// The line of text links under the pictures on the home page.
const byTitle = (title: string) => {
  const project = [...apps, ...webProjects, ...openSource].find((p) => p.title === title);
  if (!project) throw new Error(`moreProjects: no project called "${title}"`);
  return project;
};

export const moreProjects: Project[] = [
  'Beatzy',
  'Smart CV',
  'Misbo',
  'Portman',
  'edge-llm-cluster',
].map(byTitle);

/** Every project with a description, in the order /projects and llms.txt list them. */
export const allProjects: Project[] = [...projects, ...apps, ...webProjects, ...openSource];
