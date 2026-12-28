'use client';

import { useEffect } from 'react';
import { sendGAEvent } from '@next/third-parties/google';

/**
 * Names the clicks that matter in GA4, on top of the outbound `click` event
 * that enhanced measurement already records:
 *
 * - `contact_click` (method: email | call): a mailto link or the booking page.
 *   Mark it as a key event in GA4 to count it as a conversion.
 * - `project_click` (project: "Hetku"): any link with a data-project attribute.
 *
 * One listener on the document, so links stay plain server-rendered anchors.
 */
export const TrackClicks = () => {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href]');
      if (!link || !('dataLayer' in window)) return;

      const href = link.getAttribute('href') ?? '';
      const project = link.getAttribute('data-project');
      const page = window.location.pathname;

      if (href.startsWith('mailto:')) {
        sendGAEvent('event', 'contact_click', { method: 'email', page });
      } else if (/^https?:\/\/(www\.)?cal\.com\//.test(href)) {
        sendGAEvent('event', 'contact_click', { method: 'call', page });
      } else if (project) {
        sendGAEvent('event', 'project_click', { project, link_url: href, page });
      }
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
};
