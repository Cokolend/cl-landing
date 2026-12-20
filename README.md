# Чоколенд company website

React 19, TypeScript and Vite. Macedonian editorial landing page with responsive layouts, category filtering, native cake detail dialogs, scroll reveals, hover animations, and reduced-motion support.

## Local development

Use Node 22 LTS or newer.

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run lint
npm run preview
```

## Content

`src/content.ts` holds the temporary cake catalog and image references. Replace this data source with a typed backoffice adapter when its API is available. Hero and story images are referenced in `src/App.tsx`. Images are local so the page does not depend on a third-party image server at runtime. Google Fonts has local serif/sans-serif fallbacks.

Cake names, descriptions, and photographs are illustrative, not a verified commercial catalog. The contact section intentionally indicates that ordering/contact information is forthcoming. Add verified company contacts and connect a real inquiry service before launch.

## Visual references and temporary photography

The design draws on Lady M's photography-led presentation (https://www.ladym.com/) and Milk Bar's occasion and collection browsing (https://milkbarstore.com/), with original Чоколенд styling and copy.

Temporary Unsplash image sources (replace with company-owned assets):
- Hero: https://images.unsplash.com/photo-1578985545062-69928b1d9587
- Chocolate: https://images.unsplash.com/photo-1606313564200-e75d5e30476c
- Berry: https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81
- Celebration: https://images.unsplash.com/photo-1535141192574-5d4897c12636
- Story: https://images.unsplash.com/photo-1488477181946-6428a0291777

## Brand and motion

The supplied original logo is preserved at `public/images/cokolend-logo.jpg` and used in the navbar emblem, footer, and favicon. The opening animation waits for primary image/font readiness, with a two-second deadline. Scroll reveals use IntersectionObserver and remain visible if motion is reduced or the API is unavailable. Category changes re-register newly rendered cards. All motion respects `prefers-reduced-motion`.

The opening screen plays `public/video/cake-making.webm`: an original four-second, silent illustrated animation of two hands decorating a cake. VP9 WebM with an alpha channel, 640×440, 24fps, on a transparent background. A static SVG poster covers delayed/blocked autoplay. The opening has a 2.8-second minimum, is skipped for reduced motion, and video playback pauses when loading finishes. Navbar branding pairs the original emblem with a gold wordmark.

To regenerate the video, install `@resvg/resvg-js` and `ffmpeg-static` in a temporary tools folder, then run `NODE_PATH=/path/to/tools/node_modules node scripts/render-loader.cjs` from the repo root. These tools are not runtime dependencies.

## Languages

The navigation overlay language selector supports Macedonian (`mk`, default), English (`en`), and Albanian (`sq`). The choice is saved locally when browser storage is available. Translations live in `src/i18n.ts`, including catalog copy, accessibility labels, loading text, and page metadata. Category state uses stable source values, so language changes preserve the selected filter and open cake. The original logo artwork stays unchanged; accompanying brand lettering is localized.

Run `npm test` for translation coverage, rendered pages in each language, and preference fallback checks. Native-language editorial review is recommended before publishing the translated marketing copy.

On mobile/tablet (up to 960px), navigation opens as a full-viewport native modal with staggered link animations, a close button, Escape support, focus containment, background scroll locking, and flag language buttons. It closes on navigation. The hamburger button also opens the overlay on desktop, keeping language selection available at every screen size. Reduced-motion preferences disable its transitions.

UI icons are inline SVG components in `src/Icons.tsx`; no decorative text glyphs or emoji flags are used. Flag SVGs are vendored from lipis/flag-icons under the MIT license (included in `public/flags/LICENSE.txt`). The phone layout uses fluid heading sizes, square catalog images, readable body text, and 44px minimum controls.

The loading screen now uses `public/images/cake-making-animated.svg` instead of video playback. Its native SVG transparency avoids black backgrounds from video alpha decoding on phones. The same two hands animate using SVG transforms; once loading finishes, the image switches to its static poster to stop animation. The WebM remains an export asset, not the live loader.
