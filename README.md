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
- `public/.well-known/`: webfinger and OpenID discovery for Tailscale sign-in. **Do not remove these**, or logins break.

The Classic skin uses a pixel MS Sans Serif by lou (CC BY-SA 3.0, see `src/fonts/ms-sans-serif/`). It is drawn on an 11px grid, so keep its sizes to multiples of 11.

The Aero skin uses Segoe UI where it is installed (Windows) and Open Sans everywhere else.
