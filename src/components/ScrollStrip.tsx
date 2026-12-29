'use client';

import { useEffect, useRef, useState } from 'react';

const arrow =
  'absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-neutral-200 bg-white/90 text-neutral-700 shadow-lg backdrop-blur transition hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 disabled:pointer-events-none disabled:opacity-0 motion-reduce:transition-none dark:border-neutral-700 dark:bg-neutral-900/90 dark:text-neutral-200 dark:hover:text-white sm:grid';

/**
 * A row of pictures that scrolls sideways. It works with touch, a trackpad
 * and the arrow keys by itself; the two buttons are for a mouse with only a
 * wheel. Each edge fades while there is more to see on that side.
 */
export const ScrollStrip = ({
  label,
  children,
}: {
  /** What the row holds, for a screen reader: "Screenshots of Hetku". */
  label: string;
  children: React.ReactNode;
}) => {
  const row = useRef<HTMLDivElement>(null);
  // Before the script runs nothing is known: assume the start, with more after it.
  const [more, setMore] = useState({ before: false, after: true });

  useEffect(() => {
    const element = row.current;
    if (!element) return;
    const measure = () => {
      const before = element.scrollLeft > 2;
      const after = element.scrollLeft + element.clientWidth < element.scrollWidth - 2;
      setMore((was) => (was.before === before && was.after === after ? was : { before, after }));
    };
    measure();
    element.addEventListener('scroll', measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => {
      element.removeEventListener('scroll', measure);
      observer.disconnect();
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const element = row.current;
    if (!element) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollBy({
      left: direction * element.clientWidth * 0.8,
      behavior: calm ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="relative">
      <div
        ref={row}
        role="region"
        aria-label={label}
        tabIndex={0}
        data-before={more.before || undefined}
        data-after={more.after || undefined}
        className="scroll-strip -mx-6 flex snap-x gap-3 overflow-x-auto scroll-smooth px-6 py-2 outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 motion-reduce:scroll-auto sm:gap-4"
      >
        {children}
      </div>
      <button
        type="button"
        aria-label="Scroll back"
        disabled={!more.before}
        onClick={() => move(-1)}
        className={`${arrow} -left-3`}
      >
        <span aria-hidden>←</span>
      </button>
      <button
        type="button"
        aria-label="Scroll on"
        disabled={!more.after}
        onClick={() => move(1)}
        className={`${arrow} -right-3`}
      >
        <span aria-hidden>→</span>
      </button>
    </div>
  );
};
