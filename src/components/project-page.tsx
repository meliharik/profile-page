// The pieces of a project's own page, /projects/<slug>.
import Image from 'next/image';
import Link from 'next/link';
import type { Picture } from '@/lib/data/details';
import { pagePath, type Project, type ProjectLink } from '@/lib/data/projects';
import { SHOT_RATIO, shot, type StoreFacts } from '@/lib/data/store';
import { Code, ProjectIcon, Window } from '@/components/projects';
import { ScrollStrip } from '@/components/ScrollStrip';

const quiet = 'text-neutral-500 dark:text-neutral-400';

const placeName = (url: string) =>
  url.includes('apps.apple.com')
    ? 'App Store'
    : url.includes('play.google.com')
      ? 'Google Play'
      : url.includes('github.com')
        ? 'GitHub'
        : 'Website';

/** Every place a project can be opened at, its main one first. */
export const destinations = (project: Project): ProjectLink[] => [
  { label: project.urlLabel ?? placeName(project.url), url: project.url },
  ...(project.links ?? []),
];

/** The buttons under the title: the main place filled, the others outlined. */
export const Destinations = ({ project }: { project: Project }) => (
  <div className="flex flex-wrap gap-2">
    {destinations(project).map((link, i) => (
      <a
        key={link.url}
        href={link.url}
        target="_blank"
        rel="noopener"
        data-project={project.title}
        className={`group/go inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
          i === 0
            ? 'bg-neutral-900 text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-white'
            : 'border border-neutral-300 text-neutral-800 hover:border-neutral-500 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-200 dark:hover:border-neutral-500 dark:hover:text-white'
        }`}
      >
        {link.label}
        <span
          aria-hidden
          className="opacity-60 transition-transform duration-200 group-hover/go:-translate-y-px group-hover/go:translate-x-px motion-reduce:transition-none"
        >
          ↗
        </span>
      </a>
    ))}
  </div>
);

// The first few are on screen when the page opens; the rest load when the row
// is scrolled to them.
const EAGER = 4;

/** What the browser picks a screenshot from: three widths for the two sizes it is shown at. */
const shotSources = (base: string) => ({
  src: shot(base, 460),
  srcSet: `${shot(base, 230)} 230w, ${shot(base, 460)} 460w, ${shot(base, 690)} 690w`,
  sizes: '(min-width: 640px) 230px, 190px',
});

/** The App Store's screenshots, in a row that scrolls sideways. */
export const Shots = ({ title, shots }: { title: string; shots: string[] }) => (
  <ScrollStrip label={`Screenshots of ${title}`}>
    {shots.map((base, i) => (
      // Apple's image server already sends the size asked for, as WebP.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        key={base}
        {...shotSources(base)}
        width={230}
        height={Math.round(230 / SHOT_RATIO)}
        alt={`${title}, screenshot ${i + 1} of ${shots.length}`}
        loading={i < EAGER ? 'eager' : 'lazy'}
        fetchPriority={i === 0 ? 'high' : undefined}
        decoding="async"
        className="aspect-[1290/2796] w-[190px] shrink-0 snap-start scroll-ml-6 rounded-[20px] bg-neutral-100 object-cover shadow-[0_18px_40px_-24px_rgb(0_0_0/0.5)] ring-1 ring-black/[0.08] dark:bg-neutral-900 dark:ring-white/10 sm:w-[230px] sm:rounded-[24px]"
      />
    ))}
  </ScrollStrip>
);

const Caption = ({ children }: { children: React.ReactNode }) => (
  <figcaption className={`mt-3 text-xs leading-relaxed ${quiet}`}>{children}</figcaption>
);

/**
 * Where a project without screenshots shows itself: a wide panel in the
 * project's colour, with its window or its lines of code in the middle.
 */
export const Stage = ({
  wide = false,
  children,
}: {
  wide?: boolean;
  children: React.ReactNode;
}) => (
  <div className="cover overflow-hidden rounded-3xl border border-neutral-200 px-4 py-8 dark:border-neutral-800 sm:px-10 sm:py-12">
    <div className={`mx-auto ${wide ? 'max-w-3xl' : 'max-w-2xl'}`}>{children}</div>
  </div>
);

/**
 * Pictures of a site or a tool, each in a window. One stands on the stage;
 * more scroll sideways.
 */
export const Pictures = ({ title, pictures }: { title: string; pictures: Picture[] }) => {
  const framed = (picture: Picture, i: number, sizes: string) => (
    <Window dark={picture.dark}>
      <Image
        src={picture.src}
        width={picture.width}
        height={picture.height}
        alt={picture.alt}
        priority={i === 0}
        sizes={sizes}
        className="block h-auto w-full"
      />
    </Window>
  );
  if (pictures.length === 1) {
    const [picture] = pictures;
    return (
      <figure>
        <Stage wide>{framed(picture, 0, '(min-width: 880px) 768px, 86vw')}</Stage>
        {picture.caption && <Caption>{picture.caption}</Caption>}
      </figure>
    );
  }
  return (
    <ScrollStrip label={`Pictures of ${title}`}>
      {pictures.map((picture, i) => (
        <figure
          key={picture.src}
          className="w-[86vw] max-w-[720px] shrink-0 snap-start scroll-ml-6"
        >
          {framed(picture, i, '(min-width: 640px) 720px, 86vw')}
          {picture.caption && <Caption>{picture.caption}</Caption>}
        </figure>
      ))}
    </ScrollStrip>
  );
};

/** A few lines that show the tool in use, as a terminal. */
export const Terminal = ({ title, lines }: { title: string; lines: string[] }) => (
  <Window dark title={title}>
    <Code lines={lines} className="p-5 text-[13px] leading-[1.75]" />
  </Window>
);

/** A picture of the tool with its own window around it, as it is. */
export const Figure = ({ picture }: { picture: Picture }) => (
  <figure>
    <Image
      src={picture.src}
      width={picture.width}
      height={picture.height}
      alt={picture.alt}
      priority
      sizes="(min-width: 640px) 400px, 80vw"
      className="mx-auto block h-auto w-full max-w-[400px] drop-shadow-2xl"
    />
    {picture.caption && <Caption>{picture.caption}</Caption>}
  </figure>
);

export const Highlights = ({ items }: { items: { title: string; text: string }[] }) => (
  <ul className="grid gap-x-10 sm:grid-cols-2">
    {items.map((item) => (
      <li key={item.title} className="border-t border-neutral-200/80 py-5 dark:border-neutral-800">
        <h3 className="font-medium text-neutral-900 dark:text-neutral-100">{item.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {item.text}
        </p>
      </li>
    ))}
  </ul>
);

export const Numbers = ({ items }: { items: { value: string; label: string }[] }) => (
  <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
    {items.map((item) => (
      // Reversed so that the label comes first for a screen reader and the
      // figure first for the eye; justify-end keeps the figures on one line.
      <div key={item.label} className="flex flex-col-reverse justify-end">
        <dt className={`mt-1.5 text-sm ${quiet}`}>{item.label}</dt>
        <dd className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-50">
          {item.value}
        </dd>
      </div>
    ))}
  </dl>
);

const day = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

// "iOS, Android, web" → "iOS, Android, Web"
const platformList = (platforms: string) =>
  platforms
    .split(/,\s*/)
    .map((name) => (name === 'web' ? 'Web' : name))
    .join(', ');

// "iOS", "Web" and "macOS" say where a project runs. "Python" or "Flutter"
// say what it is written in, and the "Built with" row already covers that.
const runsOn = /iOS|Android|web|macOS|Apple Watch/i;

/** The rows of the table of facts: the project's own, then what the store says. */
export const factRows = (
  project: Project,
  store: StoreFacts | undefined,
  extra: [string, string][] = [],
): [string, string][] => {
  const rows: [string, string][] = [];
  if (runsOn.test(project.platforms)) rows.push(['Platform', platformList(project.platforms)]);
  // A repository and something still behind a waitlist have a start, not a release.
  const started = project.badge?.type === 'waitlist' || project.url.includes('github.com');
  rows.push([started ? 'Started' : 'First release', String(project.year)]);
  if (store?.version) {
    rows.push([
      'Version',
      store.updated ? `${store.version} · ${day(store.updated)}` : store.version,
    ]);
  }
  if (store?.minimumOs) rows.push(['Requires', `iOS ${store.minimumOs} or later`]);
  if (store?.sizeMb) rows.push(['Size', `${store.sizeMb} MB`]);
  if (store?.languages) rows.push(['Languages', String(store.languages)]);
  if (store?.genre) rows.push(['Category', store.genre]);
  // A handful of ratings says little, so a rating is shown from five on.
  if (store?.rating && (store.ratings ?? 0) >= 5) {
    rows.push(['Rating', `${store.rating.toFixed(1)} of 5 · ${store.ratings} ratings in the US`]);
  }
  rows.push(...extra);
  if (project.stars) rows.push(['GitHub stars', String(project.stars)]);
  if (project.stack) rows.push(['Built with', project.stack.join(', ')]);
  return rows;
};

export const Facts = ({ rows }: { rows: [string, string][] }) => (
  <dl className="text-sm">
    {rows.map(([name, value]) => (
      <div
        key={name}
        className="flex items-baseline justify-between gap-6 border-t border-neutral-200/80 py-3 dark:border-neutral-800"
      >
        <dt className={`shrink-0 ${quiet}`}>{name}</dt>
        <dd className="text-right text-neutral-800 dark:text-neutral-200">{value}</dd>
      </div>
    ))}
  </dl>
);

const Neighbour = ({ project, side }: { project: Project; side: 'Previous' | 'Next' }) => (
  <Link
    href={pagePath(project)}
    className={`group flex items-center gap-3.5 rounded-2xl border border-neutral-200 p-4 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600 ${
      side === 'Next' ? 'flex-row-reverse text-right' : ''
    }`}
  >
    <ProjectIcon icon={project.icon} glyph={project.glyph} accent={project.accent} size={44} />
    <span className="min-w-0 flex-1">
      <span className={`block text-xs ${quiet}`}>
        {side === 'Previous' ? '← Previous' : 'Next →'}
      </span>
      <span className="mt-0.5 block truncate font-medium text-neutral-900 dark:text-neutral-100">
        {project.title}
      </span>
    </span>
  </Link>
);

/** The projects before and after this one, in the order /projects lists them. */
export const Neighbours = ({ previous, next }: { previous: Project; next: Project }) => (
  <nav aria-label="More projects" className="grid gap-3 sm:grid-cols-2">
    <Neighbour project={previous} side="Previous" />
    <Neighbour project={next} side="Next" />
  </nav>
);
