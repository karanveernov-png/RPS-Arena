# css/tailwind.min.css

A precompiled, production-ready Tailwind build -- NOT the `cdn.tailwindcss.com`
runtime/JIT script. Tailwind's own docs say the CDN build is for quick demos
and should not be used in production (it ships a JIT compiler to the
browser, recompiles on every DOM mutation, and prints a console warning).
This file is a plain, static stylesheet generated once at build time instead,
so production just loads one ~30KB CSS file with no runtime compilation, no
console warning, and no dependency on an external CDN being reachable.

## Rebuilding after changing classes in index.html or js/*.js

```
cd build/tailwind
npm install
npm run build
```

This re-scans `index.html` and every `js/**/*.js` file for Tailwind
utility classes and regenerates `css/tailwind.min.css`. If you add a brand
new utility class that isn't in either of those files yet (e.g. one only
ever assembled dynamically with string concatenation), add it to
`build/tailwind/tailwind.config.js`'s `safelist` so the rebuild keeps it.
