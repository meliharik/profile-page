// Building blocks shared by the home page, /projects and the pitch pages.
import Link from 'next/link';
import { LocalTime } from '@/components/LocalTime';
import type { Project } from '@/lib/data/projects';
import { BLOG_URL, profiles } from '@/lib/data/site';

export const stagger = (n: number) => ({ '--stagger': n } as React.CSSProperties);

const isExternal = (href: string) => href.startsWith('http');

export const A = ({
  href,
  children,
  arrow = false,
  project,
}: {
  href: string;
  children: React.ReactNode;
  arrow?: boolean;
  /**
   * Set on links to a project. The click is reported to analytics under this
   * name, and the link keeps its referrer so the project's own site can see
   * that the visit came from here.
   */
  project?: string;
}) => {
  const className = 'link group/link text-neutral-800 dark:text-neutral-200';
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      {...(isExternal(href)
        ? { target: '_blank', rel: project ? 'noopener' : 'noreferrer' }
        : {})}
      {...(project ? { 'data-project': project } : {})}
      className={className}
    >
      {children}
      {arrow && (
        <span
          aria-hidden
          className="ml-0.5 inline-block text-neutral-400 transition-transform duration-200 group-hover/link:-translate-y-px group-hover/link:translate-x-px motion-reduce:transition-none dark:text-neutral-500"
        >
          ↗
        </span>
      )}
    </a>
  );
};

export const Badge = ({
  badge,
  href,
  project,
}: {
  badge?: Project['badge'];
  href: string;
  project: string;
}) => {
  if (!badge) return null;
  if (badge.type === 'waitlist') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener"
        data-project={project}
        className="ml-2 whitespace-nowrap rounded-full border border-emerald-600/30 px-2 py-0.5 text-xs text-emerald-700 transition-colors hover:border-emerald-600/60 hover:text-emerald-600 dark:border-emerald-500/30 dark:text-emerald-500 dark:hover:border-emerald-500/60 dark:hover:text-emerald-400"
      >
        {badge.text}
      </a>
    );
  }
  return (
    <span className="ml-2 whitespace-nowrap text-xs text-amber-600/90 dark:text-amber-500/90">
      {badge.text}
    </span>
  );
};

export const SectionTitle = ({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) => (
  <h2
    id={id}
    className="text-xs font-medium uppercase tracking-widest text-neutral-400 dark:text-neutral-500"
  >
    {children}
  </h2>
);

export const Section = ({
  title,
  index,
  children,
  className = '',
}: {
  title: string;
  index: number;
  children: React.ReactNode;
  className?: string;
}) => (
  <section className={`animate-enter mt-16 ${className}`} style={stagger(index)}>
    <SectionTitle>{title}</SectionTitle>
    <div className="mt-5">{children}</div>
  </section>
);

const footerLinks = [
  { label: 'GitHub', href: profiles.github },
  { label: 'LinkedIn', href: profiles.linkedin },
  { label: 'X', href: profiles.x },
  { label: 'Instagram', href: profiles.instagram },
  { label: 'Email', href: `mailto:${profiles.email}` },
  { label: 'Blog', href: BLOG_URL },
  { label: 'Projects', href: '/projects' },
  { label: 'Uses', href: '/uses' },
];

// Pitch pages leave out the links to the rest of this site: a pitch is about
// one client's prototype, not about my other work or my setup.
export const SiteFooter = ({
  index,
  siteLinks = true,
}: {
  index: number;
  siteLinks?: boolean;
}) => (
  <footer
    className="animate-enter mt-20 border-t border-neutral-200/70 pt-8 dark:border-neutral-800"
    style={stagger(index)}
  >
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {footerLinks
        .filter((link) => siteLinks || !link.href.startsWith('/'))
        .map((link) => {
          const className =
            'text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100';
          return link.href.startsWith('/') ? (
            <Link key={link.label} href={link.href} className={className}>
              {link.label}
            </Link>
          ) : (
            <a
              key={link.label}
              href={link.href}
              {...(isExternal(link.href) ? { target: '_blank', rel: 'noreferrer' } : {})}
              className={className}
            >
              {link.label}
            </a>
          );
        })}
    </div>
    <p className="mt-6 text-sm text-neutral-400 dark:text-neutral-500">
      Tallinn, Estonia · <LocalTime /> local
    </p>
  </footer>
);
