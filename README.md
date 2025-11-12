# Agentic Hello

Polished Next.js landing page that extends a simple “Hi there” greeting into a welcoming, production-ready experience.

## Getting Started

### Requirements

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:3000`.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/               # App Router entrypoints
│   ├── globals.css    # Global styles
│   ├── layout.tsx     # Root layout
│   └── page.tsx       # Landing page
├── public/            # Static assets (optional)
├── next.config.mjs    # Next.js config
├── package.json
└── tsconfig.json
```

## Customization Tips

- Update the call-to-action links in `app/page.tsx`.
- Tweak colors, spacing, or typography in `app/globals.css`.
- Extend the highlights array in `app/page.tsx` to add more sections.

## Deployment

Ready for Vercel deployment via `npm run build` followed by `vercel deploy --prod`.
