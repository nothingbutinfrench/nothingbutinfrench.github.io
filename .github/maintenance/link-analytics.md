# Portfolio link analytics — 2026-12-17

## Objective
Record link clicks on ryanprestonsmith.com in Umami without changing the site's appearance, link targets, or navigation.

## Implementation
- Commit: [0e65ff6](https://github.com/nothingbutinfrench/nothingbutinfrench.github.io/commit/0e65ff647f6a50b05a97ea66f35b4a40b7042e98).
- Existing Umami Cloud tracker was already on index.html and contact.html. The authenticated dashboard is named rink.bot + ryanprestonsmith.com; this shared configuration and historical data were preserved.
- Added /link-analytics.js as a deferred script on both pages, after the existing Umami tracker.
- One delegated click listener covers current and future anchor links, including nested elements and keyboard activation. A middle-click listener handles auxiliary clicks. Pre-existing custom Umami events and data-track-ignore links are excluded to avoid double counting.
- No dependencies, redirects, navigation delays, paid upgrades, or credentials were added.

## Review the data
[Umami dashboard](https://cloud.umami.is/analytics/us/websites/b8dcf00c-93b1-4282-b94b-aa61d374de5e)

Open Events and find portfolio-link-click; select Properties to explore the breakdowns:

| Property | Meaning |
| --- | --- |
| destination | Target origin and path, known internal anchor, or email/phone category |
| label | Human-readable link name |
| type | internal, outbound, email, phone, or download |
| placement | navigation, footer, project links, projects, socials, contact, other |

The portfolio-specific event name distinguishes these clicks from rink.bot analytics. Existing pageview analytics remain unchanged.

## Maintenance
For new pages, load the existing Umami tracker followed by the deferred /link-analytics.js script. New links on instrumented pages need no manual tracking attributes. Optionally set data-track-label for a custom descriptive label, or data-track-ignore on an anchor or ancestor to exclude it. An existing data-umami-event overrides the generic behavior.

The custom event omits destination query strings and arbitrary fragments, recording only known local section anchors. It does not collect email addresses, phone numbers, message content, or personal identifiers explicitly. Umami retains its existing analytics behavior. Keep site privacy disclosures aligned with analytics use. This GitHub repository is public; do not store secrets or private visitor data here.

## Validation and limitations
- Node.js syntax check passed; a simulated test passed ten cases: outbound, internal anchor, email, download, middle click, opt-out, existing custom event, unsupported protocol, right click, synthetic click. URL redaction was verified.
- Repository commit confirmed. Live homepage loaded both deferred scripts after GitHub Pages deployment. Clicked Projects at 6:11 AM CST; Umami Realtime displayed portfolio-link-click on ryanprestonsmith.com at 6:11:13 AM on December 17, 2026. No console warnings or errors were returned during this homepage test. This was a deliberate test event, not organic visitor activity. Contact page instrumentation was verified in the GitHub source, but a separate live contact-page event was not tested.
- Ad blockers, disabled JavaScript, network loss, clicks before tracker load, and context-menu navigation can prevent recording. Clicks do not prove destination arrival, download completion, an email being sent, or visitor identity.
- The résumé and some contact-page social items are non-link spans right now; they are not recorded until they become actual links. No notification integration was configured.

## Rollback
Revert commit 0e65ff6 or remove the new script tag from both HTML pages. The original Umami pageview tracker will remain active.
