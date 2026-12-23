# cameronsquire.com

My personal site: a static [Astro](https://astro.build) build served by Cloudflare Workers static assets.

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run preview  # serve dist/ the way Workers does
npm run deploy   # build and deploy
```

- `src/data/site.ts`: the words in the windows, and the contact links.
- `src/pages/index.astro`: the page, including the projects.
- `src/styles/site.css`: both skins. Classic and Aero are two sets of variables at the top, each with a dark set that follows the system setting.
- `src/assets/cursors/`: arrow, hand and text cursors at 1x and 2x, drawn for this site.
- `public/.well-known/`: webfinger and OpenID discovery for Tailscale sign-in. **Do not remove these**, or logins break.

The Aero skin uses Segoe UI where it is installed (Windows) and Open Sans everywhere else.

On 2x screens, `src/components/LowRes.astro` redraws text at standard-monitor resolution, so it looks like it did on a 1080p display. Delete its block in `site.css` to turn that off.
