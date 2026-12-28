// How a project is drawn: its icon, the card on the home page and /projects,
// the shelf of app icons, and the chips of the projects I have contributed to.
import Image from 'next/image';
import { contributions, mergedUrl } from '@/lib/data/contributions';
import type { Glyph, Project, ProjectLink, SmallApp } from '@/lib/data/projects';

const external = { target: '_blank', rel: 'noopener' } as const;

// The shape of an iOS icon, close enough at these sizes. The hairline keeps a
// black icon visible on a dark page and a white one on a light page.
const tile = 'shrink-0 rounded-[22.5%] ring-1 ring-black/[0.07] dark:ring-white/[0.14]';

// Line drawings on a 24 px grid for open source that has no icon of its own.
const glyphs: Record<Glyph | 'code', React.ReactNode> = {
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  bike: (
    <>
      <circle cx="5.5" cy="15.5" r="4" />
      <circle cx="18.5" cy="15.5" r="4" />
      <path d="M5.5 15.5 9.5 8.5h6l3 7M9.5 8.5l2.5 7 3.5-7M5.5 15.5H12M8 6h3M9.5 8.5 9.2 6M15.5 8.5l-.7-3h2.6" />
    </>
  ),
  plug: <path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0zM12 17v4" />,
  cluster: (
    <>
      <circle cx="12" cy="5.5" r="2.5" />
      <circle cx="5.5" cy="17.5" r="2.5" />
      <circle cx="18.5" cy="17.5" r="2.5" />
      <path d="M10.8 7.7 6.7 15.3M13.2 7.7l4.1 7.6M8 17.5h8" />
    </>
  ),
  fence: (
    <>
      <circle cx="12" cy="12" r="9" strokeDasharray="2.6 3.05" />
      <path d="M12 16.5s-3.5-3.2-3.5-6a3.5 3.5 0 0 1 7 0c0 2.8-3.5 6-3.5 6z" />
      <circle cx="12" cy="10.4" r="0.6" />
    </>
  ),
  lock: (
    <>
      <rect x="5.5" y="10.5" width="13" height="9.5" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5M12 14.3v2.2" />
    </>
  ),
  bars: <path d="M4.5 20v-8M9.5 20V5M14.5 20v-6M19.5 20V9" />,
  layers: (
    <path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8zM3.5 12.5 12 17l8.5-4.5M3.5 16.5 12 21l8.5-4.5" />
  ),
  puzzle: (
    <path d="M10 4.5a2 2 0 1 1 4 0V6h3.5a1 1 0 0 1 1 1v3.5H17a2 2 0 1 0 0 4h1.5V18a1 1 0 0 1-1 1H14v-1.5a2 2 0 1 0-4 0V19H6.5a1 1 0 0 1-1-1v-3.5H7a2 2 0 1 0 0-4H5.5V7a1 1 0 0 1 1-1H10z" />
  ),
};

export const ProjectIcon = ({
  icon,
  glyph,
  accent,
  size,
  className = '',
}: {
  icon?: string;
  glyph?: Glyph;
  accent?: string;
  size: number;
  className?: string;
}) =>
  icon ? (
    <Image
      src={icon}
      alt=""
      width={size}
      height={size}
      className={`${tile} ${className}`}
    />
  ) : (
    // The tile is a wash of the project's colour and the drawing is the colour
    // itself. Without a colour, or in a browser without color-mix(), it stays gray.
    <span
      aria-hidden
      style={{
        width: size,
        height: size,
        ...(accent && {
          backgroundColor: `color-mix(in srgb, ${accent} 14%, transparent)`,
          color: accent,
        }),
      }}
      className={`${tile} grid place-items-center bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        width={Math.round(size * 0.56)}
        height={Math.round(size * 0.56)}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {glyphs[glyph ?? 'code']}
      </svg>
    </span>
  );

// "iOS, Android, web" → "iOS · Android · Web"
const platformLabel = (platforms: string) =>
  platforms
    .split(/,\s*/)
    .map((name) => (name === 'web' ? 'Web' : name))
    .join(' · ');

const placeName = (url: string) =>
  url.includes('apps.apple.com')
    ? 'App Store'
    : url.includes('play.google.com')
      ? 'Google Play'
      : url.includes('github.com')
        ? 'GitHub'
        : 'Website';

/** Every place a project can be opened at, the title's own link first. */
const destinations = (project: Project): ProjectLink[] => [
  { label: project.urlLabel ?? placeName(project.url), url: project.url },
  ...(project.links ?? []),
];

const badgeColour = {
  award: 'text-amber-700 dark:text-amber-400',
  waitlist: 'text-emerald-700 dark:text-emerald-400',
};

/**
 * One project. The whole card opens the project; with `detail` it also says
 * what it is built with and lists every place it can be opened at.
 */
export const ProjectCard = ({
  project,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) => (
  <article
    className="project-card group relative flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900/60"
    style={project.accent ? ({ '--accent': project.accent } as React.CSSProperties) : undefined}
  >
    <div className="flex items-start gap-3">
      <ProjectIcon icon={project.icon} glyph={project.glyph} accent={project.accent} size={44} />
      <div className="min-w-0 flex-1">
        <h3 className="font-medium leading-6 text-neutral-900 [overflow-wrap:anywhere] dark:text-neutral-100">
          <a
            href={project.url}
            {...external}
            data-project={project.title}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl"
          >
            {project.title}
          </a>
        </h3>
        <p className="truncate text-xs leading-5 text-neutral-500 dark:text-neutral-400">
          {platformLabel(project.platforms)}
          {detail && ` · ${project.year}`}
          {project.badge && (
            <span className={badgeColour[project.badge.type]}> · {project.badge.text}</span>
          )}
          {project.stars && <span> · ★ {project.stars}</span>}
        </p>
      </div>
      <span
        aria-hidden
        className="mt-0.5 text-sm text-neutral-300 transition duration-200 group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-neutral-700 motion-reduce:transition-none dark:text-neutral-600 dark:group-hover:text-neutral-200"
      >
        ↗
      </span>
    </div>

    <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
      {project.tagline}
    </p>

    {detail && (
      <>
        {project.stack && (
          <p className="mt-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
            {project.stack.join(' · ')}
          </p>
        )}
        <div className="relative z-10 mt-auto flex flex-wrap gap-1.5 pt-4">
          {destinations(project).map((link) => (
            <a
              key={link.url}
              href={link.url}
              {...external}
              data-project={project.title}
              className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-100 hover:text-neutral-950 dark:border-neutral-700/80 dark:bg-neutral-800/70 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:bg-neutral-800 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </>
    )}
  </article>
);

/** App icons with their names, like a home screen. */
export const AppShelf = ({ apps }: { apps: SmallApp[] }) => (
  <ul className="grid grid-cols-4 gap-x-2 gap-y-5 sm:grid-cols-6">
    {apps.map((app) => (
      <li key={app.title} className="min-w-0">
        <a
          href={app.url}
          {...external}
          data-project={app.title}
          className="group flex flex-col items-center gap-2 text-center"
        >
          <ProjectIcon
            icon={app.icon}
            size={52}
            className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none"
          />
          <span className="line-clamp-2 w-full text-xs leading-tight text-neutral-600 transition-colors group-hover:text-neutral-950 dark:text-neutral-400 dark:group-hover:text-white">
            {app.title}
          </span>
        </a>
      </li>
    ))}
  </ul>
);

/** A small app on /projects: icon, name and year in one row. */
export const SmallAppTile = ({ app }: { app: SmallApp }) => (
  <a
    href={app.url}
    {...external}
    data-project={app.title}
    className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-2.5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900/60 dark:hover:border-neutral-700"
  >
    <ProjectIcon icon={app.icon} size={36} />
    <span className="min-w-0">
      <span className="block text-sm font-medium leading-snug text-neutral-800 dark:text-neutral-200">
        {app.title}
      </span>
      <span className="block text-xs text-neutral-500 dark:text-neutral-400">{app.year}</span>
    </span>
  </a>
);

/** The projects that took a pull request of mine, each linked to the list of them. */
export const ContributionChips = ({ skip = [] }: { skip?: string[] }) => (
  <ul className="flex flex-wrap gap-1.5">
    {contributions
      .filter((item) => !skip.includes(item.project))
      .map((item) => (
        <li key={item.repo}>
          <a
            href={mergedUrl(item.repo)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-2.5 py-1 text-xs text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white"
          >
            {item.project}
            {item.merged > 1 && (
              <span className="tabular-nums text-neutral-500 dark:text-neutral-400">
                ×{item.merged}
              </span>
            )}
          </a>
        </li>
      ))}
  </ul>
);
