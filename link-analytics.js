/* Portfolio link analytics. See .github/maintenance/link-analytics.md. */
(() => {
  'use strict';
  const hosts = new Set(['ryanprestonsmith.com', 'www.ryanprestonsmith.com']);
  if (!hosts.has(location.hostname)) return;

  const knownSections = new Set(['#top', '#about', '#projects']);
  const clean = (value) => (value || '').replace(/\s+/g, ' ').trim().slice(0, 120);

  function linkLabel(link, type) {
    const explicit = link.getAttribute('data-track-label') || link.getAttribute('aria-label');
    if (explicit) return clean(explicit);
    if (type === 'email' || type === 'phone') {
      return clean(link.querySelector('.email-label')?.textContent) || type;
    }
    const heading = link.querySelector('h1,h2,h3,h4');
    if (heading) return clean(heading.textContent);
    const copy = link.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach(node => node.remove());
    return clean(copy.textContent) || 'Unlabeled link';
  }

  function handleLink(event) {
    if (!event.isTrusted || (event.type === 'auxclick' && event.button !== 1)) return;
    const link = event.target instanceof Element && event.target.closest('a[href]');
    if (!link || link.closest('[data-track-ignore]') || link.hasAttribute('data-umami-event')) return;
    let url;
    try { url = new URL(link.getAttribute('href'), location.href); } catch { return; }

    let type, destination;
    if (url.protocol === 'mailto:' || url.protocol === 'tel:') {
      type = url.protocol === 'mailto:' ? 'email' : 'phone';
      destination = type; // Never collect recipient/number or message parameters.
    } else if (url.protocol === 'https:' || url.protocol === 'http:') {
      const internal = hosts.has(url.hostname);
      type = link.hasAttribute('download') || /\.(pdf|zip|docx?|xlsx?|pptx?)$/i.test(url.pathname)
        ? 'download' : internal ? 'internal' : 'outbound';
      destination = (url.origin + url.pathname +
        (internal && knownSections.has(url.hash) ? url.hash : '')).slice(0, 500);
    } else {
      return;
    }

    const placement = link.closest('nav') ? 'navigation'
      : link.closest('footer') ? 'footer'
      : link.closest('.project-footer') ? 'project-links'
      : link.closest('.projects') ? 'projects'
      : link.closest('.socials') ? 'socials'
      : link.closest('.emails') ? 'contact'
      : 'other';

    // No redirects, blocking navigation, or duplicate custom Umami events.
    try {
      const result = window.umami?.track('portfolio-link-click', {
        destination, label: linkLabel(link, type), type, placement
      });
      result?.catch?.(() => {});
    } catch { /* Analytics must never interfere with navigation. */ }
  }

  document.addEventListener('click', handleLink, true);
  document.addEventListener('auxclick', handleLink, true);
})();
