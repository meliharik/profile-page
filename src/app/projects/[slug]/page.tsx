import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { preconnect } from 'react-dom';
import { details } from '@/lib/data/details';
import { allProjects, pagePath, pageUrl, type Project } from '@/lib/data/projects';
import { PERSON_ID, SITE_UPDATED_AT, SITE_URL } from '@/lib/data/site';
import { storeFacts } from '@/lib/data/store';
import { pageMetadata } from '@/lib/metadata';
import { SectionTitle, SiteFooter, stagger } from '@/components/site';
import { ProjectIcon } from '@/components/projects';
import {
  Destinations,
  Facts,
  Figure,
  Highlights,
  Neighbours,
  Numbers,
  Pictures,
  Shots,
  Stage,
  Terminal,
  destinations,
  factRows,
} from '@/components/project-page';
import { TrackClicks } from '@/components/TrackClicks';

// Every project in details.ts gets this page. The bike analysis has its own
// folder next to this one, and a folder with a name wins over [slug].
const pages = allProjects.filter((project) => project.slug in details);

export const dynamicParams = false;

export const generateStaticParams = () => pages.map((project) => ({ slug: project.slug }));

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => pages.find((project) => project.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = find((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title}: ${details[project.slug].kind}`,
    description: project.description,
    path: pagePath(project) as `/${string}`,
    // Drawn by opengraph-image.tsx in this folder.
    image: {
      url: `${pagePath(project)}/opengraph-image`,
      alt: `${project.title}: ${project.tagline}`,
    },
  });
}

const person = { '@type': 'Person', '@id': PERSON_ID, name: 'Melih Arık', url: SITE_URL };

// CreativeWork for an app or a site and SoftwareSourceCode for a repository.
// SoftwareApplication would be more exact for the apps, but Google then asks
// for a rating on this page, and a rating copied from a store is not one.
const jsonLd = (project: Project) => {
  const url = pageUrl(project);
  const places = destinations(project).map((link) => link.url);
  const repository = places.find((place) => place.includes('github.com'));
  const source = project.url.includes('github.com') && repository;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': source ? 'SoftwareSourceCode' : 'CreativeWork',
        '@id': `${url}#project`,
        name: project.title,
        headline: project.tagline,
        description: project.description,
        url,
        mainEntityOfPage: url,
        sameAs: places,
        ...(source ? { codeRepository: repository } : {}),
        ...(project.icon ? { image: `${SITE_URL}${project.icon}` } : {}),
        ...(project.stack ? { keywords: project.stack.join(', ') } : {}),
        dateCreated: String(project.year),
        dateModified: SITE_UPDATED_AT,
        inLanguage: 'en',
        author: person,
        creator: { '@id': PERSON_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Melih Arık', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
};

const Block = ({
  title,
  index,
  children,
}: {
  title: string;
  index: number;
  children: React.ReactNode;
}) => (
  <section className="animate-enter mt-16" style={stagger(index)}>
    <SectionTitle>{title}</SectionTitle>
    <div className="mt-5">{children}</div>
  </section>
);

export default async function ProjectPage({ params }: Props) {
  const project = find((await params).slug);
  if (!project) notFound();

  const detail = details[project.slug];
  const store = project.appStoreId ? (await storeFacts())[project.appStoreId] : undefined;
  // The screenshots come from Apple's image server: open that connection early.
  // React itself asks for the first few pictures ahead of the rest of the page.
  if (store?.shots.length) preconnect('https://is1-ssl.mzstatic.com');

  const at = allProjects.indexOf(project);
  const previous = allProjects[(at - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(at + 1) % allProjects.length];

  // What leads the page: the store's screenshots, pictures of the site, a
  // picture of the tool itself, or a few lines of code.
  const top = store?.shots.length
    ? 'shots'
    : detail.pictures
      ? 'pictures'
      : detail.figure
        ? 'figure'
        : detail.code
          ? 'code'
          : null;
  // Commands are typed, code is read: the heading over the lines says which.
  const typed = detail.code?.lines.some((line) => line.startsWith('$ '));

  const accent = project.accent
    ? ({ '--accent': project.accent } as React.CSSProperties)
    : undefined;

  return (
    <>
      <div aria-hidden className="project-glow" style={accent} />
      <main className="mx-auto max-w-5xl px-6 py-24 sm:py-32" style={accent}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd(project)).replace(/</g, '\\u003c'),
          }}
        />
        <TrackClicks />

        <header className="animate-enter" style={stagger(0)}>
          <Link
            href="/projects"
            className="text-sm text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            ← Projects
          </Link>
          <div className="mt-10">
            <ProjectIcon
              icon={project.icon}
              glyph={project.glyph}
              accent={project.accent}
              size={72}
              className="shadow-sm"
            />
            <p className="mt-7 text-xs font-medium uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              {detail.kind} · {project.year}
              {project.badge && ` · ${project.badge.text}`}
            </p>
            <h1 className="mt-3 text-4xl font-medium tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
              {project.tagline}
            </p>
            <div className="mt-7">
              <Destinations project={project} />
            </div>
          </div>
        </header>

        {top && (
          <div className="animate-enter mt-12" style={stagger(1)}>
            {top === 'shots' && store ? (
              <Shots title={project.title} shots={store.shots} />
            ) : top === 'pictures' && detail.pictures ? (
              <Pictures title={project.title} pictures={detail.pictures} />
            ) : top === 'figure' && detail.figure ? (
              <Stage>
                <Figure picture={detail.figure} />
              </Stage>
            ) : (
              detail.code && (
                <Stage>
                  <Terminal {...detail.code} />
                </Stage>
              )
            )}
          </div>
        )}

        {detail.numbers && (
          <section
            aria-label="In numbers"
            className="animate-enter mt-14 border-y border-neutral-200/80 py-8 dark:border-neutral-800"
            style={stagger(2)}
          >
            <Numbers items={detail.numbers} />
          </section>
        )}

        {/* One column that may shrink: without it a long line of code widens the page on a phone. */}
        <div className="mt-16 grid grid-cols-1 gap-x-16 gap-y-16 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <div>
            <section className="animate-enter" style={stagger(2)}>
              <SectionTitle>About</SectionTitle>
              <div className="mt-5 max-w-2xl space-y-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
                {detail.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {detail.note && (
                <p className="mt-5 max-w-2xl text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {detail.note}
                </p>
              )}
            </section>

            <Block title={detail.highlightsTitle ?? 'What it does'} index={3}>
              <Highlights items={detail.highlights} />
            </Block>

            {detail.code && top !== 'code' && (
              <Block title={typed ? 'In the terminal' : 'In code'} index={4}>
                <Terminal {...detail.code} />
              </Block>
            )}
          </div>

          <aside className="animate-enter lg:sticky lg:top-10 lg:self-start" style={stagger(3)}>
            <SectionTitle>Facts</SectionTitle>
            <div className="mt-5">
              <Facts rows={factRows(project, store, detail.facts)} />
            </div>
          </aside>
        </div>

        <section className="animate-enter mt-20" style={stagger(6)}>
          <SectionTitle>More projects</SectionTitle>
          <div className="mt-5">
            <Neighbours previous={previous} next={next} />
          </div>
        </section>

        <SiteFooter index={7} />
      </main>
    </>
  );
}
