# Remindo website

The website for [Remindo](https://apps.apple.com/app/id6746641151), live at [remindo.pntapps.com](https://remindo.pntapps.com). Built with Next.js and plain CSS, and hosted on Vercel.

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
```

Before you publish:

```sh
npm run lint
npm run build
```

## Where things are

| File | What it is |
|---|---|
| `app/page.tsx` | Home page. Each part of the day is a `Scene` |
| `app/privacy-policy`, `app/terms-of-service` | Legal pages. The app and the App Store link to them, so keep these addresses |
| `app/contact-us` | Contact and quick help |
| `app/components` | Remi the bell, the sky, phone frame, eye break demo, menu and footer |
| `app/components/Duo.tsx` | The iPhone Duo that opens as you scroll |
| `app/components/Motion.tsx` | Entrances, the Duo and Remi's eyes. It is off for people who ask for reduced motion |
| `app/globals.css` | All colors, sizes and phone and tablet layouts |
| `app/site.ts` | Website address, App Store link and contact email |
| `public/screens` | App screenshots |
| `public/share.jpg` | Picture shown when the link is shared |
| `public/.well-known/apple-app-site-association` | Lets `/event/...` links open the app. Don't move or rename it |

When the app changes what data it sends, or how it is sold, update the legal pages and their dates.
