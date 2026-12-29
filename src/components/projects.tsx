// How a project is drawn: its icon, the small card on the home page, the
// card with a picture on /projects, and the chips of the projects I have
// contributed to.
import Image from 'next/image';
import Link from 'next/link';
import { glyphs } from '@/components/glyphs';
import { contributions, mergedUrl } from '@/lib/data/contributions';
import { details } from '@/lib/data/details';
import { pagePath, type Glyph, type Project } from '@/lib/data/projects';
import { shot } from '@/lib/data/store';

// The shape of an iOS icon, close enough at these sizes. The hairline keeps a
// black icon visible on a dark page and a white one on a light page.
const tile = 'shrink-0 rounded-[22.5%] ring-1 ring-black/[0.07] dark:ring-white/[0.14]';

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
    <Image src={icon} alt="" width={size} height={size} className={`${tile} ${className}`} />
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

const badgeColour = {
  award: 'text-amber-700 dark:text-amber-400',
  waitlist: 'text-emerald-700 dark:text-emerald-400',
};

const accentOf = (project: Project) =>
  project.accent ? ({ '--accent': project.accent } as React.CSSProperties) : undefined;

const Meta = ({ project, year = false }: { project: Project; year?: boolean }) => (
  <p className="truncate text-xs leading-5 text-neutral-500 dark:text-neutral-400">
    {platformLabel(project.platforms)}
    {year && ` · ${project.year}`}
    {project.badge && (
      <span className={badgeColour[project.badge.type]}> · {project.badge.text}</span>
    )}
    {project.stars && <span> · ★ {project.stars}</span>}
  </p>
);

const Arrow = () => (
  <span
    aria-hidden
    className="mt-0.5 text-sm text-neutral-300 transition duration-200 group-hover:translate-x-0.5 group-hover:text-neutral-700 motion-reduce:transition-none dark:text-neutral-600 dark:group-hover:text-neutral-200"
  >
    →
  </span>
);

/** The small card of the home page. The whole card opens the project's page. */
export const ProjectCard = ({ project }: { project: Project }) => (
  <article
    className="project-card group relative flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900/60"
    style={accentOf(project)}
  >
    <div className="flex items-start gap-3">
      <ProjectIcon icon={project.icon} glyph={project.glyph} accent={project.accent} size={44} />
      <div className="min-w-0 flex-1">
        <h3 className="font-medium leading-6 text-neutral-900 [overflow-wrap:anywhere] dark:text-neutral-100">
          <Link
            href={pagePath(project)}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl"
          >
            {project.title}
          </Link>
        </h3>
        <Meta project={project} />
      </div>
      <Arrow />
    </div>
    <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
      {project.tagline}
    </p>
  </article>
);

const dots = (
  <span aria-hidden className="flex gap-1.5">
    {[0, 1, 2].map((n) => (
      <span key={n} className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-600" />
    ))}
  </span>
);

/** A window with the three dots: around a picture of a site, or a few lines of code. */
export const Window = ({
  title,
  dark = false,
  className = '',
  children,
}: {
  title?: string;
  /** A terminal stays dark in both themes. */
  dark?: boolean;
  className?: string;
  children: React.ReactNode;
}) => (
  <div
    className={`overflow-hidden rounded-xl shadow-xl ring-1 ${
      dark
        ? 'bg-[#0d0d0f] ring-white/10 [&_span.rounded-full]:bg-neutral-700'
        : 'bg-white ring-black/[0.08] dark:bg-neutral-900 dark:ring-white/10'
    } ${className}`}
  >
    <div
      className={`flex h-8 items-center gap-3 border-b px-3.5 ${
        dark ? 'border-white/[0.07]' : 'border-black/[0.06] dark:border-white/[0.07]'
      }`}
    >
      {dots}
      {title && (
        <span
          className={`truncate font-mono text-[11px] ${
            dark ? 'text-neutral-400' : 'text-neutral-500 dark:text-neutral-400'
          }`}
        >
          {title}
        </span>
      )}
    </div>
    {children}
  </div>
);

// The prompt and the strings take a tint of the project's colour. Where the
// browser cannot mix colours they stay the gray of the line around them.
const tint = { color: 'color-mix(in srgb, var(--accent, #a3a3a3) 60%, white)' };

const withStrings = (text: string) =>
  text.split(/('[^']*'|"[^"]*")/).map((part, i) =>
    i % 2 ? (
      <span key={i} style={tint}>
        {part}
      </span>
    ) : (
      part
    ),
  );

// A comment, a command after its prompt, or a plain line: output, or code.
const CodeLine = ({ line }: { line: string }) => {
  if (/^\s*(#|\/\/)/.test(line)) return <span className="text-[#8a8a8a]">{line}</span>;
  if (line.startsWith('$ ')) {
    return (
      <>
        <span className="select-none" style={tint}>
          ${' '}
        </span>
        <span className="text-neutral-100">{line.slice(2)}</span>
      </>
    );
  }
  return <span className="text-neutral-300">{withStrings(line)}</span>;
};

export const Code = ({ lines, className = '' }: { lines: string[]; className?: string }) => (
  <pre className={`overflow-x-auto font-mono ${className}`}>
    <code>
      {lines.map((line, i) => (
        <span key={i} className="block min-h-[1lh]">
          <CodeLine line={line} />
        </span>
      ))}
    </code>
  </pre>
);

/**
 * The picture at the top of a card on /projects: three screenshots for an app,
 * the site in a window, a few lines of code, or the map of the bike analysis.
 */
const Cover = ({ project, shots }: { project: Project; shots?: string[] }) => {
  const detail = details[project.slug];
  const picture = detail?.pictures?.[0];
  let art: React.ReactNode;

  if (shots?.length) {
    art = (
      <div className="absolute inset-x-[8%] top-[12%] flex items-start justify-between">
        {shots.slice(0, 3).map((base, i) => (
          // Apple's image server already sends the size asked for, as WebP.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={base}
            src={shot(base, 260)}
            srcSet={`${shot(base, 130)} 130w, ${shot(base, 260)} 260w, ${shot(base, 390)} 390w`}
            sizes="(min-width: 640px) 136px, 27vw"
            width={130}
            height={282}
            alt=""
            loading="lazy"
            decoding="async"
            className={`cover-rise aspect-[1290/2796] w-[30.5%] rounded-[10px] bg-neutral-200 object-cover shadow-lg ring-1 ring-black/10 dark:bg-neutral-800 dark:ring-white/10 sm:rounded-xl ${
              i === 1 ? '' : 'mt-[5%]'
            }`}
            style={{ '--rise': i === 1 ? '-7px' : '-3px' } as React.CSSProperties}
          />
        ))}
      </div>
    );
  } else if (project.slug === 'tartu-smart-bike') {
    art = (
      <div
        className="cover-rise absolute inset-x-[4%] top-[2%] aspect-[600/557]"
        style={{ '--rise': '-5px', color: project.accent } as React.CSSProperties}
      >
        <div className="tartu-gps absolute inset-0 !opacity-80" />
      </div>
    );
  } else if (detail?.figure) {
    // Centred without a transform, so that the rise on hover has it to itself.
    art = (
      <Image
        src={detail.figure.src}
        width={detail.figure.width}
        height={detail.figure.height}
        alt=""
        sizes="(min-width: 640px) 250px, 46vw"
        className="cover-rise absolute inset-x-0 top-[7%] mx-auto h-auto w-[46%] drop-shadow-xl"
        style={{ '--rise': '-6px' } as React.CSSProperties}
      />
    );
  } else if (picture) {
    art = (
      <Window dark={picture.dark} className="cover-rise absolute left-[9%] top-[13%] w-[112%]">
        <Image
          src={picture.src}
          width={picture.width}
          height={picture.height}
          alt=""
          sizes="(min-width: 640px) 540px, 100vw"
          className="block h-auto w-full"
        />
      </Window>
    );
  } else if (detail?.code) {
    art = (
      <Window
        dark
        title={detail.code.title}
        className="cover-rise absolute left-[9%] top-[13%] h-full w-[112%]"
      >
        <Code
          lines={detail.code.lines}
          className="overflow-x-hidden p-4 text-[11px] leading-[1.7] sm:text-xs sm:leading-[1.7]"
        />
      </Window>
    );
  } else {
    art = (
      <div className="absolute inset-0 grid place-items-center">
        <ProjectIcon
          icon={project.icon}
          glyph={project.glyph}
          accent={project.accent}
          size={88}
          className="cover-rise"
        />
      </div>
    );
  }

  return (
    <div className="cover relative aspect-[16/10] overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      {art}
    </div>
  );
};

/** The card of /projects: a picture, then the name and a line. It opens the project's page. */
export const ProjectTile = ({ project, shots }: { project: Project; shots?: string[] }) => (
  <article className="project-tile group relative" style={accentOf(project)}>
    <Cover project={project} shots={shots} />
    <div className="mt-4 flex items-start gap-3 px-1">
      <ProjectIcon icon={project.icon} glyph={project.glyph} accent={project.accent} size={40} />
      <div className="min-w-0 flex-1">
        <h3 className="font-medium leading-5 text-neutral-900 [overflow-wrap:anywhere] dark:text-neutral-100">
          <Link
            href={pagePath(project)}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl"
          >
            {project.title}
          </Link>
        </h3>
        <Meta project={project} year />
      </div>
      <Arrow />
    </div>
    <p className="mt-2.5 px-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
      {project.tagline}
    </p>
  </article>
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
