'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const LARGE = '/profile-large.jpeg';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The photo in the header. It is a plain link to the large photo, so it works
 * without a script. With one, the large photo opens over the page in a modal
 * <dialog> and grows out of the small one. Esc, the close button and a click
 * anywhere close it, and focus goes back to the small photo.
 */
export function Portrait() {
  const dialog = useRef<HTMLDialogElement>(null);
  const small = useRef<HTMLAnchorElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  // The large photo is not downloaded with the page. It is fetched once the
  // visitor points at the small one, focuses it or opens it.
  const [wanted, setWanted] = useState(false);
  const [open, setOpen] = useState(false);

  // From the small photo's place and size to the large one's own.
  const travel = () => {
    const from = small.current?.getBoundingClientRect();
    const to = frame.current?.getBoundingClientRect();
    if (!from || !to || !to.width) return null;
    const x = from.left + from.width / 2 - (to.left + to.width / 2);
    const y = from.top + from.height / 2 - (to.top + to.height / 2);
    return [
      { transform: `translate(${x}px, ${y}px) scale(${from.width / to.width})`, opacity: 0 },
      { transform: 'none', opacity: 1 },
    ];
  };

  useEffect(() => {
    const element = dialog.current;
    if (!open || !element || element.open) return;
    element.showModal();
    const steps = reducedMotion() ? null : travel();
    if (steps) {
      frame.current?.animate(steps, { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    }
  }, [open]);

  const close = () => {
    const element = dialog.current;
    if (!element?.open || element.dataset.closing) return;
    const steps = reducedMotion() ? null : travel();
    if (!steps || !frame.current) {
      element.close();
      return;
    }
    // The backdrop fades while the photo travels back: see globals.css.
    element.dataset.closing = 'true';
    const motion = frame.current.animate(steps.reverse(), {
      duration: 200,
      easing: 'cubic-bezier(0.4, 0, 1, 1)',
      fill: 'forwards',
    });
    const done = () => {
      // Already closed, or closed and opened again since.
      if (!element.open || !element.dataset.closing) return;
      element.close();
      motion.cancel();
    };
    motion.onfinish = done;
    // The timer is the backstop: where animations do not advance (a throttled
    // tab, a browser told to skip them) the photo must still close.
    window.setTimeout(done, 280);
  };

  return (
    <>
      <a
        ref={small}
        href={LARGE}
        aria-label="View a larger photo of Melih Arık"
        onPointerEnter={() => setWanted(true)}
        onFocus={() => setWanted(true)}
        onClick={(event) => {
          // A modified click keeps its meaning: open the photo in a new tab.
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          if (typeof HTMLDialogElement === 'undefined') return;
          event.preventDefault();
          setWanted(true);
          setOpen(true);
        }}
        className="block shrink-0 cursor-zoom-in rounded-full outline-none transition-transform duration-200 ease-out hover:scale-105 focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-reduce:transition-none dark:focus-visible:ring-neutral-100 dark:focus-visible:ring-offset-neutral-950"
      >
        <Image
          src="/profile.jpeg"
          alt="Melih Arık"
          width={48}
          height={48}
          priority
          className="h-12 w-12 rounded-full object-cover"
        />
      </a>

      <dialog
        ref={dialog}
        aria-label="Photo of Melih Arık"
        onClose={() => {
          delete dialog.current?.dataset.closing;
          setOpen(false);
        }}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={close}
        className="portrait m-0 h-full max-h-none w-full max-w-none cursor-zoom-out bg-transparent p-6 open:grid open:place-items-center"
      >
        {/* The frame has its size before the photo arrives, three wide to four
            tall, as large as the window allows: the photo has somewhere to
            grow into even on the first click. */}
        <div
          ref={frame}
          className="aspect-[3/4] overflow-hidden rounded-3xl bg-neutral-800 shadow-2xl"
          style={{ width: 'min(100%, 30rem, calc((100dvh - 3rem) * 0.75))' }}
        >
          {wanted && (
            <Image
              src={LARGE}
              alt="Melih Arık at a restaurant table, in a black sweater over a white shirt, in front of a brick wall"
              width={1200}
              height={1600}
              sizes="(max-width: 640px) 90vw, 480px"
              loading="eager"
              draggable={false}
              className="block h-full w-full object-cover"
            />
          )}
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute right-4 top-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-neutral-200 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 motion-reduce:transition-none"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
