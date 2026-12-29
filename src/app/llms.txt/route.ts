// /llms.txt: the site as plain text for AI assistants and their crawlers.
// Built from the same data as the pages, so it cannot fall behind them.
import { contributions, mergedTotal } from '@/lib/data/contributions';
import { educationData } from '@/lib/data/education';
import { experienceData } from '@/lib/data/experience';
import { presentationsData } from '@/lib/data/presentations';
import {
  apps,
  openSource,
  pageUrl,
  projects,
  webProjects,
  type Project,
} from '@/lib/data/projects';
import { BLOG_URL, SITE_UPDATED, SITE_URL, profiles } from '@/lib/data/site';

export const dynamic = 'force-static';

const place = (url: string) =>
  url.includes('apps.apple.com')
    ? 'App Store'
    : url.includes('play.google.com')
      ? 'Google Play'
      : url.includes('github.com')
        ? 'GitHub'
        : 'Website';

// The name links to the project's page on this site; the places it lives at
// follow the description.
const entry = (project: Project) => {
  const links = [
    { label: project.urlLabel ?? place(project.url), url: project.url },
    ...(project.links ?? []),
  ]
    .map((link) => `[${link.label}](${link.url})`)
    .join(', ');
  const note = !project.badge
    ? ''
    : project.badge.type === 'waitlist'
      ? ' Waitlist open.'
      : ` ${project.badge.text}.`;
  return `- [${project.title}](${pageUrl(project)}) (${project.platforms}, ${project.year}): ${project.description}${note} ${links}`;
};

export function GET() {
  const [job] = experienceData;
  const [masters, bachelors] = educationData;
  const [highlight, ...rest] = contributions;
  const others = rest.map((item) => item.project);

  const body = `# Melih Arık

> Melih Arık (also written Melih Arik) is a software engineer based in Tallinn, Estonia. He works as a ${job.title} at ${job.company} and has shipped 30+ apps of his own to the App Store and Google Play with SwiftUI, Kotlin, Flutter and React Native, most recently Questlock, Ringo and Hetku. He is open to freelance work.

Last updated: ${SITE_UPDATED}

## About

- Role: ${job.title} (mobile focus: iOS, Android, cross-platform)
- Company: ${job.company}, ${job.location} (${job.period}). ${job.description}
- Before that: ${experienceData
    .slice(1, 4)
    .map((item) => `${item.title}, ${item.company} (${item.period})`)
    .join('; ')}
- Education: ${[masters, bachelors]
    .map((item) => `${item.degree} in ${item.field}, ${item.institution} (${item.period})`)
    .join('; ')}
- Skills: Swift, SwiftUI, Kotlin, Jetpack Compose, Flutter, Dart, React Native, TypeScript, Next.js, SvelteKit, Hono, NestJS, Firebase, Spring Boot
- Languages: English, Turkish
- Open to freelance work on iOS and Android apps. Book a call: ${profiles.calendar}

## Selected projects

${projects.map(entry).join('\n')}

## More apps

${apps.map(entry).join('\n')}
- Every other app: [App Store](${profiles.appStore}), [Google Play](${profiles.googlePlay})

## Web

${webProjects.map(entry).join('\n')}

## Open source

${openSource.map(entry).join('\n')}
- ${highlight.project}: ${highlight.note}, ${highlight.merged} merged pull requests
- Documentation and code sample fixes merged into ${others.slice(0, -1).join(', ')} and ${others.at(-1)}
- ${mergedTotal} merged pull requests across ${contributions.length} open-source projects

## Talks and research

${presentationsData.map((talk) => `- "${talk.title}", ${talk.event} (${talk.date})`).join('\n')}
- Paper: "Encrypted Messaging Application Combining AES and RSA Algorithms" (ICETI'24, first author)

## Pages

- [Home](${SITE_URL}): who I am, experience, selected projects, talks, writing
- [Projects](${SITE_URL}/projects): the apps, web products and open-source projects I would show first. Each one has its own page, linked from its name above, with what it does, its facts and where to get it
- [How Tartu rides its smart bikes](${SITE_URL}/projects/tartu-smart-bike): four days of Tartu's bike share in July 2019 (19,307 trips, 515 bikes, 72 stations), with a map, the hours, trip lengths, electric against regular bikes, the busiest stations and routes, and what the data cannot say
- [Uses](${SITE_URL}/uses): the tools, languages and services I build with
- [Blog](${BLOG_URL}): writing on mobile development, developer tools and side projects

## Links

- Website: ${SITE_URL}
- Blog: ${BLOG_URL}
- GitHub: ${profiles.github}
- LinkedIn: ${profiles.linkedin}
- X: ${profiles.x}
- Medium: ${profiles.medium}
- App Store: ${profiles.appStore}
- Google Play: ${profiles.googlePlay}
- Email: ${profiles.email}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
