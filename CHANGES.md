# Portfolio fixes — what changed

Applied to the `my-portfolio` source (the repo that builds https://sayed-404.github.io/my-portfolio/).
Nothing was pushed. Nothing was invented: no Projects section, no new experience claims.

## Changed files

1. **`src/components/Footer.tsx`** — footer year 2025 → **2026**.

2. **Mobile floating buttons (share / theme / back-to-top)**
   - `src/components/ShareButton.tsx`, `src/components/ThemeToggle.tsx`, `src/components/BackToTop.tsx`:
     the three floating buttons are now desktop-only (`hidden md:flex`). They were covering the
     skill values and card text at 390px.
   - `src/components/Navbar.tsx`: the mobile drawer now has a control row at the bottom with the same
     three actions — theme toggle, share (native share sheet, falls back to copying the link), back to top.
   - `src/hooks/useTheme.ts` (new): shared theme state so the floating button and the drawer button stay in sync.

3. **Deep links** — `src/pages/Index.tsx`: opening `…/my-portfolio/#skills` (or any section) now scrolls
   to that section instead of the top. The sections only exist after React mounts, so the scroll is
   retried after render and again after the loading screen; in-page `#` links also smooth-scroll with a
   72px offset for the fixed navbar.

4. **Link preview card** — `index.html` + new `public/og-image.jpg` (1200×630, 51 KB):
   `og:image` (+ width/height/alt), `twitter:card` changed to `summary_large_image`, `twitter:image`,
   `og:site_name`. The image is built from the new photo on the site's own gradient with the name and title.
   Also added the GitHub profile to the JSON-LD `sameAs`.

5. **Skills** — `src/components/SkillsSection.tsx`: removed the self-assessed percentage bars and the
   soft-skill badges. Skills are now grouped chips (Cloud / Networking & Security / Programming & Tools).
   `src/components/ProgressBar.tsx` deleted (no longer used).

6. **Profile photo** — `src/assets/profile.jpg` replaced with the new head-and-shoulders portrait
   (420×420, 23 KB, down from 362 KB). The hero import is unchanged, so nothing else needs editing.
   To swap it again: replace `src/assets/profile.jpg` with a square JPEG, keep the same file name.

7. **GitHub link** — `src/components/HeroSection.tsx` and `src/components/ContactSection.tsx`:
   GitHub icon/button to https://github.com/Sayed-404 next to email and LinkedIn.

8. **About text** — `src/components/AboutSection.tsx`: the line that trailed off at
   "…OCI Networking Professional, and Security." now ends "…and CompTIA Security+."

9. **Download CV button** — built and wired to `public/cv/Sayed-Mohamed-Sayed-CV.pdf`, then **commented out
   in both places** (hero and contact) so nothing dead goes live, and the placeholder PDF is **not** in this
   repo. To turn it back on: put the real CV at `public/cv/Sayed-Mohamed-Sayed-CV.pdf`, uncomment the marked
   block in `src/components/HeroSection.tsx` and `src/components/ContactSection.tsx`, and re-add `Download`
   to their `lucide-react` import.

## Build

```bash
npm install      # `npm ci` fails on the committed lock file, which is out of sync — use npm install
npm run build    # → dist/
```

The GitHub Actions workflow (`.github/workflows`) already runs `npm install` + `npm run build` on push
to `main`, so pushing these files is enough to deploy.

## Follow-up (same day)

- **Page title** shortened to "Sayed Mohamed | OCI Engineer" so the tab does not truncate to "Sayed Moh".
  The longer descriptive title stays in `og:title`, `twitter:title` and the meta description.
- **Favicon** was his photo (971x971). Replaced with a monogram: white "S" on the site gradient, as
  `favicon.ico` (16/32/48), `favicon-32.png`, `favicon-192.png`, `favicon-512.png` and
  `apple-touch-icon.png` (180). The PWA manifest now points at the 192 and 512 files.
- **Fixed while there:** the old icon links were absolute (`/favicon.png`), which on GitHub Pages resolved
  to the domain root and 404'd — the tab was showing no site icon at all. The links now use `%BASE_URL%`.

## Polish pass

- **`public/sitemap.xml`** added (the URL 404'd) and `robots.txt` now carries the `Sitemap:` line.
  Canonical tag was already correct (`https://sayed-404.github.io/my-portfolio/`) and is unchanged.
- **Heading order** fixed: skill category headings were `h4` under an `h2` with no `h3`; they are `h3` now.
  Full outline is H1 name → H2 per section → H3 per item, no skips.
- **Alt text** on the hero photo: "Sayed Mohamed Sayed, OCI Infrastructure Engineer".
- **About**: dropped the closing "Beyond the tech side, I value teamwork, innovation..." paragraph — filler with
  no information in it.
- **Contact**: "I'm always open to new opportunities and collaborations. Feel free to reach out!" replaced with
  "Open to cloud and infrastructure roles. Email or LinkedIn both reach me directly."
- **Experience**: the current role was dated only "Present"; it now reads "May 2025 – Present" (his CV's start date).
- **Stats**: the Skills counter said "15+" while the section lists 13; it now says 13.

## Added

- **`.gitignore`** — the repo had none, so `node_modules` and `dist` were one `git add -A` away from being
  committed. Now they are ignored.

## Not touched (on purpose)

- No Projects section and no changes to experience text — that needs his real content.
- `sitemap.xml` still 404s (was flagged in the review, not in this batch).
