import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { experienceData } from '@/lib/data/experience';
import { projects, moreProjects, type FeaturedProject } from '@/lib/data/projects';
import { educationData } from '@/lib/data/education';
import { contributionsData } from '@/lib/data/contributions';
import { presentationsData } from '@/lib/data/presentations';
import { BLOG_URL, PERSON_ID, SITE_UPDATED, SITE_URL, profiles } from '@/lib/data/site';
import { A, Badge, Section, SiteFooter, stagger } from '@/components/site';
import { ThemeToggle } from '@/components/ThemeToggle';
import { TrackClicks } from '@/components/TrackClicks';

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

interface BlogPost {
  title: string;
  link: string;
  pubDate: string;
}

const decode = (s: string) =>
  s
    .replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .trim();

async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${BLOG_URL}/rss.xml`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map((match) => {
        const item = match[1];
        const tag = (name: string) =>
          decode(item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? '');
        return { title: tag('title'), link: tag('link'), pubDate: tag('pubDate') };
      })
      .filter((post) => post.title && post.link)
      .slice(0, 4);
  } catch {
    return [];
  }
}

// "Feb 2026 - Present" → "2026–now", "05.2017 - 08.2017" → "2017"
const years = (period: string) => {
  const [start, end] = period.split(/\s*-\s*/);
  const year = (s?: string) => s?.match(/\d{4}/)?.[0] ?? '';
  const endYear = /present/i.test(end ?? '') ? 'now' : year(end);
  const startYear = year(start);
  return startYear === endYear ? startYear : `${startYear}–${endYear}`;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

const Shot = ({
  project,
  sizes,
  priority = false,
  className = '',
}: {
  project: FeaturedProject;
  sizes: string;
  priority?: boolean;
  className?: string;
}) => (
  <a
    href={project.url}
    target="_blank"
    rel="noopener"
    data-project={project.title}
    className={`group block overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 ${className}`}
    tabIndex={-1}
    aria-hidden
  >
    <Image
      src={project.image}
      alt=""
      width={1000}
      height={625}
      sizes={sizes}
      priority={priority}
      className="w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  </a>
);

const projectUrl = (title: string) =>
  projects.find((project) => project.title === title)?.url ?? '/projects';

const WEBSITE_ID = `${SITE_URL}/#website`;
const PROFILE_ID = `${SITE_URL}/#profile`;

// One graph: the site, this page as a profile page, and the person it is about.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL,
      name: 'Melih Arık',
      alternateName: ['Melih Arik', 'meliharik.dev'],
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID },
    },
    {
      '@type': 'ProfilePage',
      '@id': PROFILE_ID,
      url: SITE_URL,
      name: 'Melih Arık - Software Engineer',
      inLanguage: 'en',
      isPartOf: { '@id': WEBSITE_ID },
      dateModified: SITE_UPDATED,
      mainEntity: { '@id': PERSON_ID },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Melih Arık',
      alternateName: ['Melih Arik', 'meliharik', 'melihify'],
      givenName: 'Melih',
      familyName: 'Arık',
      description:
        'Software engineer in Tallinn, Estonia. Builds iOS and Android apps and has shipped more than 30 to the App Store and Google Play, including Hetku, Ringo, Questlock and Lift.',
      url: SITE_URL,
      mainEntityOfPage: { '@id': PROFILE_ID },
      image: `${SITE_URL}/profile.jpeg`,
      jobTitle: 'Software Engineer',
      email: `mailto:${profiles.email}`,
      worksFor: {
        '@type': 'Organization',
        name: 'Omniva',
        url: 'https://www.omniva.ee',
      },
      alumniOf: [
        {
          '@type': 'CollegeOrUniversity',
          name: 'University of Tartu',
          url: 'https://ut.ee',
        },
        {
          '@type': 'CollegeOrUniversity',
          name: 'Bursa Uludağ University',
          url: 'https://uludag.edu.tr',
        },
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Tallinn',
        addressCountry: 'EE',
      },
      knowsAbout: [
        'iOS development',
        'Android development',
        'SwiftUI',
        'Flutter',
        'React Native',
        'Kotlin',
        'Mobile application development',
        'Remote configuration',
        'Developer tools',
      ],
      knowsLanguage: ['English', 'Turkish'],
      nationality: { '@type': 'Country', name: 'Turkey' },
      workLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Tallinn',
          addressCountry: 'EE',
        },
      },
      sameAs: [
        profiles.github,
        profiles.linkedin,
        profiles.x,
        profiles.instagram,
        profiles.medium,
        profiles.appStore,
        profiles.googlePlay,
        BLOG_URL,
      ],
    },
  ],
};

export default async function Home() {
  const posts = await getBlogPosts();

  return (
    <main className="mx-auto max-w-xl px-6 py-24 sm:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <TrackClicks />
      <header
        className="animate-enter flex items-center gap-4"
        style={stagger(0)}
      >
        <Image
          src="/profile.jpeg"
          alt="Melih Arık"
          width={48}
          height={48}
          priority
          className="h-12 w-12 rounded-full object-cover"
        />
        <div>
          <h1 className="text-base font-medium text-neutral-900 dark:text-neutral-100">
            Melih Arık
          </h1>
          <p className="mt-0.5 text-neutral-500 dark:text-neutral-400">
            Software Engineer
          </p>
        </div>
        <div className="ml-auto self-start">
          <ThemeToggle />
        </div>
      </header>

      <section
        className="animate-enter mt-10 space-y-4 leading-relaxed text-neutral-600 dark:text-neutral-400"
        style={stagger(1)}
      >
        <p>
          Building apps in Tallinn, Estonia.{' '}
          <A href="/projects">30+ shipped</A> to the App Store and Google Play,
          most recently{' '}
          <A href={projectUrl('Questlock')} project="Questlock">
            Questlock
          </A>
          ,{' '}
          <A href={projectUrl('Ringo')} project="Ringo">
            Ringo
          </A>{' '}
          and{' '}
          <A href={projectUrl('Hetku')} project="Hetku">
            Hetku
          </A>
          , a live transit map for more than 70 cities.
        </p>
        <p>
          Off screen I play drums and guitar. I write on{' '}
          <A href={BLOG_URL}>my blog</A>, and I&apos;m open to freelance work:{' '}
          <A href={profiles.calendar}>book a call</A>.
        </p>
      </section>

      <Section title="Experience" index={2}>
        <div className="space-y-3">
          {experienceData.map((job) => (
            <div
              key={`${job.company}-${job.period}`}
              className="flex items-baseline justify-between gap-6"
            >
              <p className="text-neutral-800 dark:text-neutral-200">
                {job.title}{' '}
                <span className="text-neutral-400 dark:text-neutral-500">
                  · {job.company}
                </span>
              </p>
              <p className="shrink-0 text-sm tabular-nums text-neutral-400 dark:text-neutral-500">
                {years(job.period)}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Projects" index={3}>
        {/* Phones: compact rows with a small thumbnail. sm and up: two columns of screenshots. */}
        <div className="grid gap-y-6 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-8">
          {projects.map((project, i) => (
            <div key={project.title} className="flex items-start gap-4 sm:block">
              <Shot
                project={project}
                priority={i < 2}
                sizes="(max-width: 640px) 96px, 280px"
                className="w-24 shrink-0 rounded-lg sm:w-auto sm:rounded-xl"
              />
              <div className="min-w-0 sm:mt-2.5">
                <p className="flex flex-wrap items-baseline gap-y-1">
                  <A href={project.url} arrow project={project.title}>
                    {project.title}
                  </A>
                  <Badge badge={project.badge} href={project.url} project={project.title} />
                </p>
                <p className="mt-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          Also built{' '}
          {moreProjects.map((project, i, all) => (
            <span key={project.title}>
              <A href={project.url} project={project.title}>
                {project.title}
              </A>
              {i < all.length - 2 ? ', ' : i === all.length - 2 ? ' and ' : '.'}
            </span>
          ))}
        </p>
        <p className="mt-4 text-sm">
          <Link
            href="/projects"
            className="text-neutral-400 transition-colors hover:text-neutral-800 dark:text-neutral-500 dark:hover:text-neutral-200"
          >
            All projects →
          </Link>
        </p>
      </Section>

      <Section title="Open Source" index={4}>
        <div className="space-y-4">
          <div className="flex items-baseline justify-between gap-6">
            <p>
              <A href={contributionsData.highlight.url}>
                {contributionsData.highlight.project}
              </A>{' '}
              <span className="text-neutral-400 dark:text-neutral-500">
                · {contributionsData.highlight.description}
              </span>
            </p>
            <p className="shrink-0 text-sm tabular-nums text-neutral-400 dark:text-neutral-500">
              {contributionsData.highlight.meta}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            Documentation and code sample fixes merged into{' '}
            {contributionsData.others.map((repo, i, all) => (
              <span key={repo.project}>
                <A href={repo.url}>{repo.project}</A>
                {i < all.length - 2 ? ', ' : i === all.length - 2 ? ' and ' : '.'}
              </span>
            ))}
          </p>
        </div>
      </Section>

      <Section title="Speaking" index={5}>
        <div className="space-y-3">
          {presentationsData.map((talk) => (
            <div
              key={talk.title}
              className="flex items-baseline justify-between gap-6"
            >
              <p>
                {talk.link ? (
                  <A href={talk.link.url}>{talk.title}</A>
                ) : (
                  <span className="text-neutral-800 dark:text-neutral-200">
                    {talk.title}
                  </span>
                )}{' '}
                <span className="text-neutral-400 dark:text-neutral-500">
                  · {talk.event.split(' - ')[0]}
                </span>
              </p>
              <p className="shrink-0 text-sm tabular-nums text-neutral-400 dark:text-neutral-500">
                {talk.date}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {posts.length > 0 && (
        <Section title="Writing" index={6}>
          <div className="space-y-3">
            {posts.map((post) => (
              <div
                key={post.link}
                className="flex items-baseline justify-between gap-6"
              >
                <p>
                  <A href={post.link}>{post.title}</A>
                </p>
                <p className="shrink-0 text-sm tabular-nums text-neutral-400 dark:text-neutral-500">
                  {formatDate(post.pubDate)}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm">
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noreferrer"
              className="text-neutral-400 transition-colors hover:text-neutral-800 dark:text-neutral-500 dark:hover:text-neutral-200"
            >
              All posts ↗
            </a>
          </p>
        </Section>
      )}

      <Section title="Research" index={7}>
        <div className="flex items-baseline justify-between gap-6">
          <p>
            <A href="https://www.iceti.org/sites/default/files/iceti_2024_book_of_proceedings.pdf">
              Encrypted Messaging Application Combining AES and RSA Algorithms
            </A>{' '}
            <span className="text-neutral-400 dark:text-neutral-500">
              · ICETI&apos;24, first author
            </span>
          </p>
          <p className="shrink-0 text-sm tabular-nums text-neutral-400 dark:text-neutral-500">
            Oct 2024
          </p>
        </div>
      </Section>

      <Section title="Education" index={8}>
        <div className="space-y-3">
          {educationData.map((edu) => {
            const isLanguageSchool = edu.degree === 'Language School';
            const name = isLanguageSchool
              ? 'ILAC Toronto'
              : edu.institution.split(',')[0];
            const detail = isLanguageSchool
              ? 'Language school'
              : `${edu.degree
                  .replace('Master of Science', 'MSc')
                  .replace('Bachelor of Science', 'BSc')}, ${edu.field}`;
            return (
              <div
                key={edu.institution}
                className="flex items-baseline justify-between gap-6"
              >
                <p className="text-neutral-800 dark:text-neutral-200">
                  {name}{' '}
                  <span className="text-neutral-400 dark:text-neutral-500">
                    · {detail}
                  </span>
                </p>
                <p className="shrink-0 text-sm tabular-nums text-neutral-400 dark:text-neutral-500">
                  {years(edu.period)}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      <SiteFooter index={9} />
    </main>
  );
}
