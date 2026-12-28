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
import { contributions, mergedTotal } from '@/lib/data/contributions';
import { PERSON_ID, SITE_UPDATED, SITE_URL, profiles } from '@/lib/data/site';
import { pageMetadata } from '@/lib/metadata';
import { A, Section, SiteFooter, stagger } from '@/components/site';
import { ContributionChips, ProjectCard, SmallAppTile } from '@/components/projects';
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

// The filter: one radio button per kind. globals.css hides the sections that
// do not match the one that is checked, so it works without a script.
const kinds = [
  { id: 'all', label: 'All', count: allProjects.length + earlierApps.length },
  { id: 'apps', label: 'Apps', count: appList.length + earlierApps.length },
  { id: 'web', label: 'Web and tools', count: webList.length },
  { id: 'open-source', label: 'Open source', count: openSource.length },
];

const Cards = ({ items }: { items: Project[] }) => (
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((project) => (
      <ProjectCard key={project.title} project={project} detail />
    ))}
  </div>
);

export default function Projects() {
  return (
    <main className="projects mx-auto max-w-5xl px-6 py-24 sm:py-32">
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
          className="text-sm text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          ← Melih Arık
        </Link>
        <h1 className="mt-6 text-2xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
          Projects
        </h1>
        <p className="mt-3 max-w-xl leading-relaxed text-neutral-600 dark:text-neutral-400">
          Everything of mine that is live right now: apps on the{' '}
          <A href={profiles.appStore}>App Store</A> and{' '}
          <A href={profiles.googlePlay}>Google Play</A>, a few things on the web,
          and open source. Apps I have retired are left out.
        </p>

        <fieldset className="mt-8">
          <legend className="sr-only">Show</legend>
          <div className="flex flex-wrap gap-2">
            {kinds.map((kind) => (
              <label key={kind.id} className="cursor-pointer">
                <input
                  type="radio"
                  name="kind"
                  id={`kind-${kind.id}`}
                  value={kind.id}
                  defaultChecked={kind.id === 'all'}
                  className="peer sr-only"
                />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3.5 py-1.5 text-sm text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 peer-checked:border-neutral-900 peer-checked:bg-neutral-900 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-neutral-400 peer-focus-visible:ring-offset-2 dark:border-neutral-800 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white dark:peer-checked:border-neutral-100 dark:peer-checked:bg-neutral-100 dark:peer-checked:text-neutral-950 dark:peer-focus-visible:ring-offset-neutral-950 [&>span]:text-neutral-500 peer-checked:[&>span]:text-neutral-400 dark:[&>span]:text-neutral-400 dark:peer-checked:[&>span]:text-neutral-600">
                  {kind.label}
                  <span className="text-xs tabular-nums">{kind.count}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <Section
        title="Apps"
        index={1}
        id="apps"
        kind="apps"
        action={appList.length + earlierApps.length}
      >
        <Cards items={appList} />
        <p className="mb-3 mt-8 text-sm text-neutral-500 dark:text-neutral-400">
          Earlier apps, still on the App Store
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {earlierApps.map((app) => (
            <SmallAppTile key={app.title} app={app} />
          ))}
        </div>
      </Section>

      <Section title="Web and tools" index={2} id="web" kind="web" action={webList.length}>
        <Cards items={webList} />
      </Section>

      <Section
        title="Open source"
        index={3}
        id="open-source"
        kind="open-source"
        action={openSource.length}
      >
        <Cards items={openSource} />
        <p className="mb-3 mt-8 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          Plus {mergedTotal} pull requests merged into {contributions.length} projects
          of other people:
        </p>
        <ContributionChips />
      </Section>

      <SiteFooter index={4} />
    </main>
  );
}
