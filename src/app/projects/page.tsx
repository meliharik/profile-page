import Link from 'next/link';
import {
  allProjects,
  apps,
  earlierApps,
  openSource,
  projects,
  webProjects,
  type Project,
} from '@/lib/data/projects';
import { PERSON_ID, SITE_UPDATED, SITE_URL, profiles } from '@/lib/data/site';
import { pageMetadata } from '@/lib/metadata';
import { A, Badge, Section, SiteFooter, stagger } from '@/components/site';
import { TrackClicks } from '@/components/TrackClicks';

const url = `${SITE_URL}/projects`;
const description =
  'Apps, web products and open source by Melih Arık: Hetku, Ringo, Questlock, Lift, SaveMyPosts, Ripstop and a dozen more apps on the App Store.';

export const metadata = pageMetadata({ title: 'Projects', description, path: '/projects' });

const isApp = (project: Project) => /iOS|Android/.test(project.platforms);

// The featured projects are split by kind here: apps with the apps, the rest with the web.
const appList = [...projects.filter(isApp), ...apps];
const webList = [...projects.filter((project) => !isApp(project)), ...webProjects];

// The person is spelled out again here: each page's structured data is read on
// its own, so a bare @id pointing at the home page would resolve to nothing.
const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Melih Arık',
  url: SITE_URL,
};

// Plain CreativeWork parts on purpose. SoftwareApplication would be more exact
// but Google then demands a price and a rating for each one, and an ItemList
// of links is read as a carousel, which must stay on one domain.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${url}#page`,
  url,
  name: 'Projects - Melih Arık',
  description,
  inLanguage: 'en',
  dateModified: SITE_UPDATED,
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'Melih Arık',
  },
  about: person,
  author: { '@id': PERSON_ID },
  hasPart: allProjects.map((project) => ({
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    url: project.url,
    creator: { '@id': PERSON_ID },
  })),
};

const Entry = ({ project }: { project: Project }) => (
  <div>
    <div className="flex items-baseline justify-between gap-6">
      <p className="flex flex-wrap items-baseline gap-y-1">
        <A href={project.url} arrow project={project.title}>
          {project.title}
        </A>
        <span className="ml-2 text-neutral-400 dark:text-neutral-500">
          · {project.platforms}
        </span>
        <Badge badge={project.badge} href={project.url} project={project.title} />
      </p>
      <p className="shrink-0 text-sm tabular-nums text-neutral-400 dark:text-neutral-500">
        {project.year}
      </p>
    </div>
    <p className="mt-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
      {project.description}
    </p>
    {project.links && (
      <p className="mt-1 text-sm text-neutral-400 dark:text-neutral-500">
        {project.links.map((link, i) => (
          <span key={link.url}>
            {i > 0 && ' · '}
            <a
              href={link.url}
              target="_blank"
              rel="noopener"
              data-project={project.title}
              className="transition-colors hover:text-neutral-800 dark:hover:text-neutral-200"
            >
              {link.label}
            </a>
          </span>
        ))}
      </p>
    )}
  </div>
);

export default function Projects() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24 sm:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <TrackClicks />
      <div className="animate-enter" style={stagger(0)}>
        <Link
          href="/"
          className="text-sm text-neutral-400 transition-colors hover:text-neutral-800 dark:text-neutral-500 dark:hover:text-neutral-200"
        >
          ← Melih Arık
        </Link>
        <h1 className="mt-6 text-base font-medium text-neutral-900 dark:text-neutral-100">
          Projects
        </h1>
        <p className="mt-3 leading-relaxed text-neutral-600 dark:text-neutral-400">
          Everything of mine that is live right now: apps on the{' '}
          <A href={profiles.appStore}>App Store</A> and{' '}
          <A href={profiles.googlePlay}>Google Play</A>, a few things on the web,
          and open source. Apps I have retired are left out.
        </p>
      </div>

      <Section title="Apps" index={1}>
        <div className="space-y-7">
          {appList.map((project) => (
            <Entry key={project.title} project={project} />
          ))}
        </div>
        <p className="mt-8 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          Earlier apps, still on the App Store:{' '}
          {earlierApps.map((app, i, all) => (
            <span key={app.title}>
              <A href={app.url} project={app.title}>
                {app.title}
              </A>
              {i < all.length - 2 ? ', ' : i === all.length - 2 ? ' and ' : '.'}
            </span>
          ))}
        </p>
      </Section>

      <Section title="Web and tools" index={2}>
        <div className="space-y-7">
          {webList.map((project) => (
            <Entry key={project.title} project={project} />
          ))}
        </div>
      </Section>

      <Section title="Open source" index={3}>
        <div className="space-y-7">
          {openSource.map((project) => (
            <Entry key={project.title} project={project} />
          ))}
        </div>
        <p className="mt-8 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          Plus 18 pull requests merged into Riverpod, Zod, TanStack Query,
          Flutter and eight other projects, listed on the{' '}
          <A href="/">home page</A>.
        </p>
      </Section>

      <SiteFooter index={4} />
    </main>
  );
}
