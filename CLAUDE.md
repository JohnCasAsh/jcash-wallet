# JCASH Website

## Deploy
```
az storage blob upload --account-name jcashtrial34921 --container-name '$web' --name index.html --file "c:/Users/John Asley/OneDrive/Desktop/JCASH-website/index.html" --overwrite
```
Live URL: https://jcashtrial34921.z13.web.core.windows.net

## Layout Breakpoints
- `< 640px` → mobile layout (`.layout-mobile`, JS class `is-mobile`)
- `640–1023px` → tablet: uses desktop layout with CSS adjustments (`@media (min-width:640px) and (max-width:1023px)`)
- `≥ 1024px` → full desktop layout

## Dither Coin (animated GIF background)
- GIF: `public/Crypto.gif`, decoded with `omggif` library (CDN)
- Pre-renders all frames off-screen at 500×500, then `drawImage` scaled to viewport
- `COL_DARK=[10,10,10]` matches body `#0a0a0a` — transparent pixels (alpha=0) let bg show through (no black box)
- Coin position JS: phone=centered, tablet=68% x, desktop=70% x
- `window._coinBounds` exposed for ClickSpark hit-test

## Dark / Light Mode
- Toggle button in both desktop nav (`#d-theme-btn`) and mobile nav (`#m-theme-btn`)
- Theme stored in `localStorage` key `jcash-theme`, applied before paint in early inline script
- `html[data-theme="light"]` CSS overrides handle all color changes
- Logos use `filter: brightness(0)` in light mode (JCashw.png is white on transparent)

## Dot Grid Background
- Vanilla JS port of React Bits DotGrid — canvas `#dot-grid-bg`, z-index 0
- Dither canvas `#btc-dither-bg` at z-index 1 (renders on top)
- Mouse hover → dots glow orange `#ff7a00`; fast swipe → push with spring return; click → shockwave

## Fonts
- Body/UI: Inter (Google Fonts)
- Hero JCASH brand text: Orbitron 900 (`.d-hero-brand`, `.m-hero-brand`)

## Nav
- Both desktop and mobile use floating island style (`border-radius:18px`, `backdrop-filter:blur`)
- Desktop: `position:fixed; top:14px; left:50%; transform:translateX(-50%)`
- Mobile: `position:fixed; top:12px`
- navH = 90px used for coin positioning offset in JS

## Key Files
- `index.html` — entire site (single file, no build step)
- `public/Crypto.gif` — animated BTC coin
- `JCashw.png` — white logo used in nav + hero

## Firebase Hosting
- Deploy: `firebase deploy --only hosting` (deploys all files in `.` per firebase.json)
- Live URL: https://jcash-wallet.web.app
- Auth pages: sign-in.html, sign-up.html, forgot-password.html
- Dashboard: dashboard.html (Firebase-hosted, auth-guarded)

## Firebase Auth (CDN compat v10)
- SDK: `https://www.gstatic.com/firebasejs/10.12.0/firebase-{app,auth}-compat.js`
- Project: `jcash-wallet`, authDomain: `jcash-wallet.firebaseapp.com`
- API key in `.env.local` of shadcn-preview project (also embedded in HTML files)

## Auth Security Rules
- dashboard.html: hide page with `document.documentElement.style.visibility='hidden'` early; reveal only after `onAuthStateChanged` confirms user — prevents flash of unauthed content
- dashboard.html: if no user in `onAuthStateChanged` → `location.replace('sign-in.html')`
- sign-in.html / sign-up.html: call `auth.signOut()` on load — clears persisted sessions so user always sees the form, never auto-redirected to dashboard
- Sign Out button must call `auth.signOut()` then redirect — never just `location.href` alone

## Key Auth Files
- `sign-in.html` — email/password + Google + GitHub + phone OTP, traveling border animation
- `sign-up.html` — name/email/password/confirm + Google + GitHub OAuth
- `forgot-password.html` — sendPasswordResetEmail, shows success state with email confirmed
- After sign-in/sign-up → `location.replace('dashboard.html')`
- index.html Sign In → `sign-in.html`, Get Started → `sign-up.html` (local relative paths, not Vercel)
