// Building blocks shared by the home page, /projects and the pitch pages.
import Link from 'next/link';
import { LocalTime } from '@/components/LocalTime';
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

export const SectionTitle = ({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) => (
  <h2
    id={id}
    className="text-xs font-medium uppercase tracking-widest text-neutral-500 dark:text-neutral-400"
  >
    {children}
  </h2>
);

export const Section = ({
  title,
  index,
  children,
  className = '',
  action,
  id,
  kind,
}: {
  title: string;
  index: number;
  children: React.ReactNode;
  className?: string;
  /** Sits at the end of the title's line: a count, or a link to more. */
  action?: React.ReactNode;
  id?: string;
  /** On /projects, the filter shows and hides sections by this. */
  kind?: string;
}) => (
  <section
    id={id}
    data-kind={kind}
    className={`animate-enter mt-16 scroll-mt-8 ${className}`}
    style={stagger(index)}
  >
    <div className="flex items-baseline justify-between gap-6">
      <SectionTitle>{title}</SectionTitle>
      {action && (
        <div className="shrink-0 text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
          {action}
        </div>
      )}
    </div>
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
    <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400">
      Tallinn, Estonia · <LocalTime /> local
    </p>
  </footer>
);
