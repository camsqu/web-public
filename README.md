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
- `src/styles/site.css`: both skins. Classic and Aero are two sets of variables at the top.
- `public/.well-known/`: webfinger and OpenID discovery for Tailscale sign-in. **Do not remove these**, or logins break.

The Aero skin uses [Selawik](https://github.com/microsoft/Selawik), Microsoft's open-source stand-in for Segoe UI.
