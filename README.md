Design 2 is a modern, responsive frontend project built using Next.js 13+ App Router, TypeScript, Tailwind CSS, and reusable UI components. Designed as a high-performance web UI, this project is ideal for interactive portfolios, product showcases, tech demos, or landing pages.

It includes beautifully animated components like Orb, Liquid Chrome, and Faulty Terminal, offering futuristic and dynamic visual effects out-of-the-box.
 Tech Stack
Technology	Description
Next.js 13+	React framework for SSR/SSG with App Router
TypeScript	Static typing for scalable development
Tailwind CSS	Utility-first CSS framework
PNPM	Fast, disk-efficient package manager
ShadCN/UI	Headless accessible UI components
Framer Motion	Powerful animations in React
🗂 Project Structure

design-2/
│
├── app/                     # App Router structure
│   ├── page.tsx            # Homepage
│   ├── layout.tsx          # Shared layout (navbar, theme, etc.)
│   └── globals.css         # Tailwind + global styles
│
├── components/             # Reusable React components
│   ├── Orb.tsx
│   ├── LiquidChrome.tsx
│   ├── FaultyTerminal.tsx
│   └── ui/                 # ShadCN-based UI primitives
│       ├── accordion.tsx
│       ├── alert.tsx
│       └── ...
│
├── public/                 # Static assets
│
├── package.json            # Project metadata and scripts
├── tsconfig.json           # TypeScript config
├── tailwind.config.ts      # Tailwind CSS config
├── next.config.mjs         # Next.js build settings
└── pnpm-lock.yaml          # PNPM lockfile

🚀 Getting Started
📌 Prerequisites

    Node.js ≥ 18.x

    PNPM

🔧 Installation & Development

# 1. Clone the repository
git clone https://github.com/your-username/design-2.git
cd design-2

# 2. Install dependencies
pnpm install

# 3. Run the development server
pnpm dev

# 4. Open your browser at
http://localhost:3000

✨ Features

    🌀 Animated visual components (Orb, LiquidChrome, FaultyTerminal)

    🎨 Tailwind-based styling with dark/light mode

    ⚛️ Optimized with React Server Components (RSC)

    📦 Modular UI with reusable atomic components

    🧠 Type-safe development with TypeScript

    ⚙️ Configured with PostCSS and modern ESLint/TSConfig

📸 Demo Components

    LiquidChrome.tsx – Glossy, metallic-looking animated divs

    Orb.tsx – Floating gradient orb using Framer Motion

    FaultyTerminal.tsx – Retro glitching terminal emulator

You can preview or embed these inside the homepage (app/page.tsx) or create new routes under app/.
🧩 Customization Guide

    Add a new page:
    Create a new folder inside app/, e.g., app/about/page.tsx

    Change themes or colors:
    Edit tailwind.config.ts and globals.css

    Add icons, images:
    Drop them in the public/ folder and use next/image for optimization

🚀 Deployment

This project can be easily deployed to platforms like:

    Vercel (Recommended)

    Netlify (via custom adapter)

    Docker container

    Any Node.js-compatible server

# To build for production:
pnpm build
pnpm start

✅ To-Do

Add route transitions or page loading states

Optimize images and performance metrics

Add contact or footer sections

    Improve accessibility and mobile UX

🧾 License

This project is licensed under the MIT License — free to use and modify for personal or commercial use.

🙋‍♂️ Author

Sreejith Nair
Frontend Engineer & AI Enthusiast
GitHub
