<div align="center">

<img src="docs/icon.webp" width="104" alt="Remindo app icon, a smiling bell">

# Remindo website

**You live your day. Remi remembers it.**

The home of [Remindo](https://apps.apple.com/app/id6746641151), a cheerful reminder app for iPhone and iPad.

[![Website](https://img.shields.io/badge/Website-remindo.pntapps.com-5B4BDB?style=flat-square)](https://remindo.pntapps.com) [![App Store](https://img.shields.io/badge/App_Store-Download-21104A?style=flat-square&logo=apple)](https://apps.apple.com/app/id6746641151) [![Next.js](https://img.shields.io/badge/Next.js-16-21104A?style=flat-square&logo=nextdotjs)](https://nextjs.org) [![React](https://img.shields.io/badge/React-19-21104A?style=flat-square&logo=react)](https://react.dev)

<br>

<a href="https://remindo.pntapps.com"><img src="docs/home.webp" alt="The top of the Remindo website, with the app on an iPhone in front of a morning sky"></a>

</div>

<br>

## One page, one day

The page starts at 7:00 AM and ends the next morning. The sky changes as you scroll, and the clock in the menu keeps time.

| | |
|:---:|:---:|
| <img src="docs/duo.webp" alt="An iPhone Duo half open, showing Remindo"> | <img src="docs/night.webp" alt="Remindo in dark mode under a night sky, with Remi asleep on a cloud"> |
| **10:20 AM** · iPhone Duo opens as you scroll | **10:00 PM** · Remi goes to sleep |
| <img src="docs/watch.webp" alt="Two Apple Watch design previews, marked Coming soon"> | <img src="docs/village.webp" alt="A small village at sunrise above the footer"> |
| **Coming soon** · Apple Watch design preview | **7:00 AM** · A new morning |

There is also a real 20-second eye break to try at 11:20 AM.

## Fits every screen

<div align="center">
<img src="docs/sizes.webp" alt="The website on a tablet and on three phones">
</div>

Visitors who turn on Reduce Motion get a still version of the page.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or later.

```sh
git clone https://github.com/projectninjatech/Remindo-App-Landing-Page.git
cd Remindo-App-Landing-Page
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

Before you open a pull request, check that these two pass:

```sh
npm run lint
npm run build
```

## Where to change things

| I want to change… | Look in |
|---|---|
| Words, scenes or questions on the home page | `app/page.tsx` |
| Colors, sizes, and phone and tablet layouts | `app/globals.css` |
| The contact email, App Store link or website address | `app/site.ts` |
| Contact details and quick help | `app/contact-us/page.tsx` |
| Privacy Policy or Terms of Service | `app/privacy-policy`, `app/terms-of-service` |
| App screenshots | `public/screens` |
| The picture shown when someone shares the link | `public/share.jpg` |

<details>
<summary><b>What each component does</b></summary>

<br>

| Component | What it does |
|---|---|
| `Remi.tsx` | Remi the bell, with a hat, drink or medal for each scene |
| `Duo.tsx` | The iPhone Duo that opens as you scroll |
| `EyeBreak.tsx` | The working 20-second eye break |
| `Watch.tsx` | The Apple Watch design preview |
| `Phone.tsx` | The iPhone frame and the alerts |
| `Scenery.tsx`, `Village.tsx` | Clouds, stars, moon, hills and houses |
| `Motion.tsx` | Entrances, the Duo and Remi's eyes |
| `Words.tsx` | Headlines that rise in word by word |
| `Nav.tsx`, `Footer.tsx`, `StoreBadge.tsx` | Menu with the clock, footer and App Store button |
| `PaperPage.tsx` | Layout for the legal, contact and "not found" pages |

</details>

## Please be careful with

- **The legal page addresses.** The app links to `/privacy-policy` and `/terms-of-service`, so don't rename them.
- **`public/.well-known/apple-app-site-association`.** It lets `/event/...` links open the app. Don't move or rename it.
- **What the legal pages say.** If the app starts to send different data, or is sold in a different way, update both pages and their dates.

## Publishing

Vercel builds a preview for each pull request. When a pull request is merged into `main`, the live website updates.

## Contact

Questions or ideas? Write to [pntapps.dev@gmail.com](mailto:pntapps.dev@gmail.com) or use the [contact page](https://remindo.pntapps.com/contact-us).

<br>

<div align="center">
<sub>© 2026–2027 PNT Apps. Apple, the Apple logo, iPhone, iPad, Apple Watch and App Store are trademarks of Apple Inc.</sub>
</div>
