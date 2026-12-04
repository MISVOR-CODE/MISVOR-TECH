# MISVOR rebrand and multi-page build

- Menu size: the header now follows the MISVOR Build measurements. Logo 40px tall (46px from 1024px wide), the TECH label with a 10px gap, 1px divider and 10px padding in Jost 12px uppercase at 0.2em, nav links at 0.02em with a growing 1px brass underline (also on the current page), the language switch 36px tall, the search and menu buttons 40 by 40px, the scrolled bar at 0.86 and the dropdown at 0.96 opacity, and the mobile panel top row at 12px 16px with a 22px title. Colours stay navy.

- Menu bar: the "Start a project" button is removed from the transparent desktop menu bar (the one in the mobile menu panel stays), and the hero buttons, solid gold and glass, are square-cornered again.

- Logo link: the MISVOR logo in the header and footer now leads to misvor.com from the home (hero) page only, and to the home page from every other page (`components/site/LogoLink.tsx`).

- Tools strip: the beige boxes in the scrolling stack strip are now pill-shaped deep blue glass tags (`.glass-tag` in `app/globals.css`) with a curved highlight, a gold rim inside a dark edge, cream text and a light sweep on hover.

- Liquid glass buttons: the outline gold buttons (`.btn-line`, five places) are now square-cornered liquid glass (conic light rim, sliding sheen on hover, tilt when pressed, adapted from the supplied glass button reference), then restyled to the supplied clear liquid glass reference: almost no tint, boosted colour showing through, a luminous inner rim with light at the top-left and bottom-right, warm white text, and the small language button shares the look through `.glass-chip` (the square "Back to misvor.com" button stays plain). Polished with a curved top highlight, a pale gold underglow and a dark outer edge. The solid gold `.btn-brass` buttons keep their gold and square corners, as does the newsletter input.

- Services upgrade: MISVOR Tech now says it also builds, debugs, tests, deploys and upgrades AI-powered apps and websites, and maintains and secures enterprise systems. Two new solution pages (`appsWebsites` at /solutions/apps-websites and `systemsMaintenance` at /solutions/enterprise-maintenance, eight solutions in total), two new 3D objects for them (`components/fx/software.ts`, a browser window with a phone and a server rack with a scanning ring), two new feature showcase tabs, and updated hero, capabilities, process, pricing, FAQ, about, contact, footer, MISVOR AI and metadata copy in English, Spanish and French. The home hero cards now lead with AI agents, workflows, apps and sites, and maintenance. The solution list lives in `lib/content.ts` and the page videos in `lib/media.ts`.

- New logo: the clean MISVOR logo (emblem and wordmark) replaces the old one in the header and the footer (`public/icons/misvor-logo-v2.png`, a new file name because the site caches images by address for weeks) and in the unused copies `misvor-logo-gold.png` and `misvor-logo-gold-tight.png`. The hand-drawn typographic fallback in `Logo.tsx` is gone. The intro loader keeps its original emblem and typed MISVOR word, now served from `public/misvor-emblem.webp`, so `public/misvor-mark.webp` is unused and can be deleted. Every favicon, the Apple icon, the web app icons and `app/icon.svg` show the emblem on the site navy (#08121f) instead of grey.

- Page videos: every page hero now has its own clip, chosen in one place (`pageVideos` in `lib/media.ts`), and each clip has a matching loading still in `public/images/posters/`. The home hero still rotates through all clips.

- Typography: the whole site now uses Playfair Display 600 for headings and display titles (Bodoni Moda and the hero-only Tinos are gone), with Jost kept for body text. Big titles were scaled down a notch because Playfair is wider. The 3D canvas labels now use the same face through the `displayFont` helper in `components/fx/kit.ts`, and the hero eyebrow keeps its letter spacing again.

- Bug fixes: unknown URLs such as /en/typo now show the branded 404 (new catch-all `app/[locale]/[...rest]/page.tsx`, before they got Next's plain default page). The contact form now falls back to `site.email` when `CONTACT_TO_EMAIL` is empty, as lib/site.ts always said it would (it used to answer "not configured"), with tests. The desktop menu dropdowns now also open with the keyboard (focus) and close with Escape. One lint warning in industry.ts cleaned up, DEPLOYMENT.md title renamed.

- MISVOR AI consultation: the "Talk to MISVOR AI" button now links to the separate `misvor-ai` project (Cloudflare Pages), passing the visitor's language as `?lang=`. The talking robot, its Gemini route and the three r128 dependency live in that project, so this site no longer needs `GEMINI_API_KEY` and keeps the microphone blocked. Set `NEXT_PUBLIC_ROBOT_URL` to its address (`robotHref` in lib/site.ts).

- Robot hands: idle arms are twisted 85 degrees about their length (REST_TWIST in RobotWalker.tsx), so the elbow bends forward and the palm faces the body, including while walking and flying. The waving or pointing arm untwists to 0, palm to the screen. Left-wall wave now uses the right arm.

- Robot fixes: stage is sized to the window so he never leaves the screen, the designer's wave, open-hand pointing, calmer grounded walk (hips dip, feet stay flat, slower stride), wall positions match the new wider design, soft warm glow instead of haze.

- Robot update: re-ported the upgraded design (robot.ts). Jet flames removed, replaced by a body glow while flying. Natural waving, walking arms and a pointing hand (index finger out, new `pn` joint). He turns to the camera and waves at both walls.

- Home: the three feature bands are now one showcase (FeatureShowcase.tsx) that swaps between AI agents, workflows and data with fade and rise animations, auto-advancing with progress bars and pausing on hover or when off screen.
- New MISVOR AI section (MisvorAi.tsx) with the gold robot ported from Gold_Robot_Mascot.html (components/fx/robot.ts). RobotWalker.tsx loops: lean on the left wall, walk right, fly to the button and point, land, walk to the middle and point again, walk back and lean. He never leaves the screen. Phone layout: lighter pixel ratio, floor raised above the sticky bar, hovers under the button. The button currently links to /contact.
- The Stay up to date news strip moved from the home page to Resources, FAQs.

- Latest: new gold logo (public/icons/misvor-logo-gold.png, new filename so browsers drop the old cached one), stats strip removed from the home page, Industries dropdown opens below the menu line and is nearly opaque, open-book scene rebuilt.

- Brand: OGSP is now MISVOR everywhere users can see it. Gold logo installed (public/icons/misvor-logo.png) and a favicon made from its emblem.
- Header: frosted semi-transparent glass over the hero, firmer once you scroll. The line under it carries travelling beams of light (`NavBeam` in SiteHeader.tsx, styles in globals.css).
- Hero: the armillary sphere is back, rebuilt with engraved brass, a degree-scaled horizon ring, pearls, turned finials and soft shadows. Its central sphere skin is unchanged. The camera frames every scene by its bounding sphere, so nothing is cut off.
- The global-network globe now lives on the About and Industries pages, wearing the same Earth textures as the portfolio (public/images/earth).
- Each industry page has its own 3D object: scales (finance), DNA helix (healthcare), containers (logistics), shopping bag (retail), open book (media), mortarboard (education), turbine and factory (manufacturing), briefcase (professional services).
- Menu line: the light glints are clipped to the line and no longer spill onto the page.
- New 3D scenes in components/fx/scenes.ts: globe, neural core, gears, data bars, shield, document stack. Stage.tsx runs them all.
- Hero backgrounds are videos: HeroVideo.tsx crossfades the clips listed in lib/media.ts (`heroVideos`). Inner pages loop the first clip.
- New pages: solutions (+6 detail pages), industries (+8), about, founder, pricing, contact (+ /api/contact), blog, resources/faqs, legal (notice, privacy, cookies, terms).
- Default language is now English. All copy exists in English, Spanish and French.
- Company details live in lib/site.ts. The WhatsApp number there is still the old one.

---

# Changes from the uploaded project

See `DEPLOYMENT.md` for how to deploy. This file lists what differs from the original so you can review it.

## Removed (stale pre-i18n leftovers, still in your original zip)

- `app/layout.tsx`, `app/page.tsx`, `app/preferences/`, `app/articles/`, `app/admin/old/`
- `app/admin/page.tsx`: an identical copy of `app/admin/(protected)/page.tsx` that sat outside the
  role-checked layout, so any signed-in user (including `READER`) could reach the dashboard.

## Behaviour changes to be aware of

- `GET /api/articles/[id]` returns 404 for DRAFT and ARCHIVED articles unless the caller is an EDITOR or ADMIN.
- `GET /api/articles` returns 400 for an unknown `locale` and treats a bad `page` as 1. Responses are CDN cacheable.
- Notification emails are sent one message per recipient through Resend's batch API, so subscribers no longer see
  each other's addresses. This means more messages per publish, which counts against Resend limits and pricing.
  Email and push are skipped with a log line (instead of crashing) when their keys are not configured.
- The n8n webhook returns 401 for a malformed signature and 400 for invalid JSON (both used to be 500).
- The "send notification" API now builds a locale-prefixed article URL like the other routes.
- Microsoft login uses Auth.js' `microsoft-entra-id` provider. The old `azure-ad` alias ignored `tenantId`.
  The sign-in button and the redirect URI (`/api/auth/callback/microsoft-entra-id`) changed accordingly.
- The admin login page now shows the "Invalid email or password" message (it never could before).
- `npm run seed` refuses a non-local database unless `SEED_ADMIN_PASSWORD` is set, and skips demo articles there.
- Full-text search is installed by a Prisma migration. `prisma/sql/enable-search.sql` and `npm run db:search:setup`
  still work and are safe to run on top of it.
- `postinstall` now runs `prisma generate`. `engines.node` is `22.x`. `@types/node` is `^22` (required by vitest 5).


## Header lockup, intro loader and favicon

- Header now shows the logo, a thin divider and TECH, the same lockup as the MISVOR Build header. The logo uses a tightly cropped file (`public/icons/misvor-logo-gold-tight.png`, set in `lib/media.ts`) so it renders about 131 x 56 px on desktop, matching Build.
- Added a once-per-session intro loader (`components/site/IntroLoader.tsx`, styles at the end of `app/globals.css`, head script in `app/[locale]/layout.tsx`). Hero lines wait for it on the first visit.
- Replaced the favicon set with the main MISVOR site's (`app/icon.png`, `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `public/icons/icon-*.png`) and updated `public/manifest.json`.

## Blue cards with light beams

- Every cream card is now the blue plaque style with a travelling light beam (`plaque beam`): industries grid (beam colours cycle gold, blue, green, rose), news and blog cards, related solutions, contact cards, founder stats and skills, the shared `Framed` panel, the contact-form thank-you card and the footer value tiles.
- Small tag pills (solution stack, office cities) are navy to match, without beams. The tech-stack ticker pills are unchanged.

## Logo links to the parent site

- The MISVOR logo in the header and footer now links to https://misvor.com (`site.mainSite` in `lib/site.ts`). The TECH label next to it still goes to this site's home page.

## Back to misvor.com bar

- Added a slim bar above the header (`components/site/ParentBar.tsx`, used in `app/[locale]/layout.tsx`): a "Back to misvor.com" button on the left and "MISVOR Tech · Software, AI and automation" on the right, the same as MISVOR Build. It scrolls away and the header stays pinned. The right-hand text is hidden on small screens. Texts are in `messages/{en,fr,es}.json` under `parentBar`.
