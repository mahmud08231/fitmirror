# FitMirror AI — implementation and design plan

## Product and approach



No AI try-on provider or endpoint is configured. Keep the existing backend adapter and clearly labelled demo mode. A true result must put the chosen outfit on the same person shown in the uploaded photo. Do not claim that the reference image demo meets this requirement; keep real photo transformation open until an approved service returns a verified same-person garment-transfer result. Do not add a server, database, external key, or false AI-generation claim.

Use Create React App with React and TypeScript, Tailwind CSS, Lucide React, Framer Motion, React Router DOM, React Dropzone and React Hot Toast. Global user state is managed with React Context and persistent saved looks/profile preferences use LocalStorage. Uploaded image previews remain local to the browser session by default; privacy controls explain this and allow removal. Keep the existing dependency set and static frontend deployment.

## Design

- **Design Movement:** Contemporary fashion-editorial minimalism with the softness of a premium independent fashion house and the clarity of a well-crafted styling tool.
- **Core Principles:** Give photography room to breathe; keep shopping and try-on controls direct; use tactile warm neutrals and restrained bronze; make privacy and demo limitations plain at the moment they matter.
- **Color Philosophy:** Warm off-white `#FAF8F5` and linen `#EDE7DF` frame deep ink `#171717`/`#292524`; muted bronze `#B58B63` marks key actions without turning the interface into a generic luxury-gold theme.
- **Layout Paradigm:** Editorial, image-led compositions with asymmetrical hero framing, flexible catalogue layouts, and a clear stepper-led studio; mobile becomes a linear story with compact persistent navigation rather than a shrunken desktop canvas.
- **Signature Elements:** A fine bronze rule and small uppercase editorial labels; gently rounded image frames with discreet captions; a split-circle FitMirror monogram.
- **Interaction Philosophy:** Controls respond immediately and give meaningful feedback. Favourites, filters and step changes are reversible. Upload and generation states explain what is happening, and demo mode is identified before and after the result.
- **Animation:** Use subtle Framer Motion entrances, card lift, route fades, and a restrained processing shimmer/spinner. Keep transitions short and respect reduced-motion preferences.
- **Typography System:** Cormorant Garamond for editorial headlines paired with Inter for navigation, body copy and controls; use a clear size hierarchy, generous line-height, and letter-spaced labels.
- **Brand Essence:** A style preview studio for considered online shoppers, differentiated by occasion-first styling and transparent virtual try-on; **considered, confident, warm**.
- **Brand Voice:** Headlines are concise and editorial, while controls are clear about outcomes. Examples: “A better kind of fitting room.” “Your preview is a demo sample—not an AI edit of your photo.”
- **Wordmark & Logo:** “fitmirror” in a lowercase serif wordmark, paired with two offset nested arcs suggesting a mirror and an outfit silhouette.
- **Signature Brand Color:** A warm, muted bronze `#B58B63` used sparingly for the wordmark accent, active step and primary action details.

## Routes and capabilities

- `/` — responsive editorial landing page with the requested headline and tagline, hero model imagery, working Start Virtual Try-On and Explore Outfits links, how-it-works, featured products, occasion entry points, benefits, testimonials and footer.
- `/wardrobe` — LocalStorage-backed saved outfits/favourites and generated-preview records with details and delete actions, plus useful empty states.
- `/profile` — editable local display name/profile photo, saved-look count, upload privacy controls and data-clear actions; profile photo preview is local only.

## Project structure

```text
public/
  index.html
  manus-routes.json       # source-of-truth page route manifest
  favicon.svg
src/
  assets/                  # selected local fashion photography
  components/
    common/                # navbar, footer, page shell, buttons, toast/modal
    home/                  # hero and landing sections
    outfits/               # product cards, filters and details dialog
    tryon/                 # progress, uploader, preference and comparison UI
  context/                 # typed app context and LocalStorage persistence
  data/                    # sample products, categories, occasions, wedding references and citations
  hooks/                   # reusable responsive/persistence hooks as needed
  pages/                   # Home, Explore, Try-On, Wardrobe, Inspiration, Profile, Not Found
  services/                # try-on API adapter with demo fallback
  types/                   # product, occasion, saved-look and profile interfaces
  utils/                    # image validation/compression and formatting helpers
  App.tsx
  index.tsx
  index.css
package.json
postcss.config.js
tailwind.config.js
tsconfig.json
```

Keep frontend deployment static. Include integration notes for a future secure API proxy (endpoint contract, multipart inputs, output URL and server-side secrets) and commands to install, run, build and deploy. Preserve the existing project and design decisions; no additional service is required for this frontend revision.
