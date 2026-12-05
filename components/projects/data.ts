export type Short = { id: string; title: string }

export type Channel = {
  name: string
  handle: string
  url: string
  avatar: string
  note: string
  shorts: Short[]
}

export type FeaturedProject = {
  slug: string
  title: string
  kicker: string
  tagline: string
  problem: string
  solution: string
  steps: string[]
  tech: string[]
  /** Tailwind classes, written out in full so they are not purged */
  accent: {
    text: string
    dot: string
    glow: string
    ring: string
  }
  media: "bitbuilder" | "devagent" | "channel"
  channel?: Channel
  link?: { label: string; href: string }
}

export type Project = {
  title: string
  year: string
  role: string
  description: string
  tech: string[]
  link: string
}

export const featured: FeaturedProject[] = [
  {
    slug: "quran",
    title: "Quran Video Studio",
    kicker: "AI video automation",
    tagline: "One request in, a finished Quran Short out.",
    problem:
      "Making a single Quran clip by hand means hunting for the recitation, timing every line of text, finding visuals that fit the meaning and editing it all together. About an hour per video.",
    solution:
      "You pick a surah and a range of ayahs. The engine pulls the text, translation, audio and a short tafsir, has Gemini paint the meaning of each ayah, animates every image for exactly as long as its recitation and publishes the video by itself.",
    steps: ["Pick ayahs", "Text, audio & tafsir", "Gemini paints the meaning", "Synced FFmpeg render", "Auto-publish"],
    tech: ["Node.js", "Express", "Gemini", "FFmpeg", "Canvas", "YouTube API", "Meta Graph API", "Chrome Extension"],
    accent: {
      text: "text-emerald-700",
      dot: "bg-emerald-500",
      glow: "from-emerald-400/15",
      ring: "ring-emerald-500/20",
    },
    media: "channel",
    channel: {
      name: "Sakina",
      handle: "@sakina_men_quran",
      url: "https://www.youtube.com/@sakina_men_quran",
      avatar:
        "https://yt3.googleusercontent.com/mzKalGn1QpjA6uiW-qmKOOshS8R34dp45g4NIr3zF_KD53Ro1BrQ2HiJJtWgIAVx0pGzWHwCpg=s176-c-k-c0x00ffffff-no-rj",
      note: "Every video on this channel was made by the engine",
      shorts: [
        { id: "Nmpzp1YUbmY", title: "Surah Al-Baqara 41-43" },
        { id: "xyBlJxIzAIU", title: "Surah Al-Baqara 47-48" },
        { id: "Us0vf4V13vc", title: "Surah Al-Baqara 35-37" },
      ],
    },
  },
  {
    slug: "bitbuilder",
    title: "BitBuilder",
    kicker: "Desktop app · AI site builder",
    tagline: "Find a local business, ship its website the same afternoon.",
    problem:
      "Most small shops around me have a Google Maps listing and nothing else. Building each of them a site by hand doesn't scale.",
    solution:
      "BitBuilder searches Google Maps, lets you pick a business and writes a production landing page or a full online store for it: cart, cash-on-delivery, WhatsApp orders, an admin dashboard and its own Neon database. It builds, fixes its own errors and deploys to Vercel.",
    steps: ["Search Google Maps", "Pick a business", "AI writes the site", "Build & self-repair", "Deploy to Vercel"],
    tech: ["Tauri", "Rust", "React", "TypeScript", "Gemini", "Google Maps API", "Prisma", "Neon", "Vercel"],
    accent: {
      text: "text-amber-700",
      dot: "bg-amber-500",
      glow: "from-amber-400/15",
      ring: "ring-amber-500/20",
    },
    media: "bitbuilder",
    link: { label: "Visit BitBuilder", href: "https://b-b.dardigital.tn/" },
  },
  {
    slug: "devagent",
    title: "DevAgent",
    kicker: "Instagram to e-commerce",
    tagline: "Paste an Instagram page, get an online store back.",
    problem:
      "A lot of sellers here run their whole business from an Instagram page: photos in posts, prices in DMs, orders on WhatsApp.",
    solution:
      "A browser extension reads the page (name, logo, phone and product photos), the owner checks the names and prices, and DevAgent generates a Next.js store where every product has a Buy button that opens WhatsApp with the order already written.",
    steps: ["Paste page link", "Extension reads it", "Review products", "Generate store", "Orders on WhatsApp"],
    tech: ["Node.js", "Chrome Extension (MV3)", "Next.js", "Tailwind CSS"],
    accent: {
      text: "text-lime-700",
      dot: "bg-lime-500",
      glow: "from-lime-400/15",
      ring: "ring-lime-500/20",
    },
    media: "devagent",
  },
  {
    slug: "motionforge",
    title: "MotionForge",
    kicker: "Hackathon project · motion graphics",
    tagline: "Write a script or record your voice. Get a motion-graphics video.",
    problem:
      "Explainer videos with animated text, icons, captions and sound effects take hours in After Effects, even for a one-minute clip.",
    solution:
      "MotionForge transcribes your voice locally with Whisper, lets Gemini plan the scenes and renders animated elements, word-by-word captions, music and sound effects that land on the motion. A timeline editor lets you fix anything before rendering again.",
    steps: ["Script or voice", "Whisper transcript", "Gemini scene plan", "Timeline edit", "Render MP4"],
    tech: ["Python", "PySide6", "Whisper", "Gemini", "FastAPI", "Next.js", "Prisma"],
    accent: {
      text: "text-fuchsia-700",
      dot: "bg-fuchsia-500",
      glow: "from-fuchsia-400/15",
      ring: "ring-fuchsia-500/20",
    },
    media: "channel",
    channel: {
      name: "One Minute Mind",
      handle: "@One_minutes_mind1",
      url: "https://www.youtube.com/@One_minutes_mind1",
      avatar:
        "https://yt3.googleusercontent.com/508dN_80EBrjUEypT9l0inll-2qQlFjFFmjRKPN-fo-4E-XShqBqcmOgzl3RLf01qUFcrVeQ=s176-c-k-c0x00ffffff-no-rj",
      note: "AI explainers rendered with MotionForge",
      shorts: [
        { id: "fTG7A2PDgrk", title: "What are AI agents?" },
        { id: "kflekWUvhK8", title: "What is an LLM?" },
        { id: "e-3imx267wg", title: "One sentence to a video" },
      ],
    },
  },
]

export const projects: Project[] = [
  {
    title: "ProClimaTechnique",
    year: "2026",
    role: "Freelance",
    description:
      "Website for an HVAC and event air-conditioning rental company, with a booking form that lands in the sales team's WhatsApp.",
    tech: ["Next.js", "Tailwind", "WhatsApp"],
    link: "https://www.proclimatechnique.com/en",
  },
  {
    title: "ApplyFlow",
    year: "2026",
    role: "Freelance",
    description:
      "Lead generation and outreach: find businesses through Google Places, organise prospects and write personalised emails with AI.",
    tech: ["Next.js", "shadcn/ui", "Google Places", "AI"],
    link: "https://applyflow.dardigital.tn/",
  },
  {
    title: "ERP: Stock & Sales",
    year: "2026",
    role: "Product Engineer",
    description:
      "Distribution management for stock, sales and wholesale: POS, inventory, accounting, several languages and live data.",
    tech: ["Next.js", "Supabase", "shadcn/ui"],
    link: "https://erp.dardigital.tn/auth/sign-in",
  },
  {
    title: "SortTruck",
    year: "2026",
    role: "Full Stack",
    description:
      "Live bus tracking for a transport company in Sfax: vehicle positions, routes, schedules and push notifications.",
    tech: ["Next.js", "Supabase", "Leaflet", "PWA"],
    link: "https://sorttruck.vercel.app/",
  },
  {
    title: "Hideya",
    year: "2026",
    role: "Solo",
    description:
      "Read and listen to the Quran with tafsir and several reciters, search hadith and browse fatwas. Full RTL support.",
    tech: ["Next.js", "Tailwind", "PWA"],
    link: "https://hideya.vercel.app/",
  },
  {
    title: "POD Magasin",
    year: "2026",
    role: "Product Engineer",
    description:
      "Grocery store management: inventory, sales tracking and admin tools, with barcode scanning from the phone camera.",
    tech: ["Next.js", "Supabase", "shadcn/ui"],
    link: "https://pod-magasin.vercel.app/login?callback=%2F",
  },
  {
    title: "Presentini",
    year: "2026",
    role: "Freelance",
    description:
      "Presentation studio for pitch decks and graduation (PFE) slides: browse templates, get in touch, place an order.",
    tech: ["Next.js", "Tailwind", "Framer Motion"],
    link: "https://presentini.vercel.app/",
  },
  {
    title: "Tasaddak",
    year: "2026",
    role: "Solo",
    description:
      "Charity marketplace: post the things you no longer use, and whoever receives them only pays for delivery.",
    tech: ["React", "Vite", "Tailwind"],
    link: "https://tasaddak.vercel.app/",
  },
]
