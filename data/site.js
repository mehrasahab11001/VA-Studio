export const site = {
  studio: "VA Studio",
  tagline: "Web Development & Social Media Management",
  email: "hello@vastudio.design",
  whatsapp: "919876543210",
  location: "Remote · Worldwide",
  availability: "Booking Q1 / Q2 projects",
  replyTime: "within 24 hours",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
  ],
};

export const stats = [
  { value: 32, suffix: "+", label: "Launches & campaigns" },
  { value: 4, suffix: " yrs", label: "Studio experience" },
  { value: 98, suffix: "%", label: "Client retention" },
];

export const tools = [
  "Next.js",
  "React",
  "TypeScript",
  "GSAP & Three.js",
  "Tailwind CSS",
  "Figma",
  "Meta Business Suite",
  "CapCut & Premiere",
  "Notion",
  "GA4 & Analytics",
];

export const services = [
  {
    id: "web",
    tag: "Engineering & Design",
    title: "Website Development",
    text: "Conversion-focused websites engineered with modern stacks, fluid motion, and sub-second load times.",
    timeline: "2 – 5 weeks",
    idealFor: "Startups, SaaS products, studios & growing brands",
    points: [
      "Custom Next.js & React web applications",
      "High-converting SaaS & product landing pages",
      "Headless e-commerce & CMS integrations",
      "Technical SEO, Core Web Vitals & GSAP motion",
    ],
    deliverables: [
      "Figma wireframes & design system",
      "Responsive production codebase",
      "Performance & SEO audit (95+ Lighthouse)",
      "Analytics setup & launch handoff",
    ],
    cta: "Explore web scope",
  },
  {
    id: "social",
    tag: "Content & Growth",
    title: "Social Media Management",
    text: "Strategy, short-form video, design systems, and consistent publishing that turns followers into inbound pipeline.",
    timeline: "Monthly retainer",
    idealFor: "Founders, D2C brands, hospitality & service businesses",
    points: [
      "Monthly content pillars, hooks & editorial calendar",
      "Reels, carousels & motion-led post templates",
      "Copywriting, scheduling & active community replies",
      "Monthly KPI reports with actionable insights",
    ],
    deliverables: [
      "16–24 tailored posts & reels per month",
      "Custom visual & typography feed kit",
      "Hashtag, audio & trend research",
      "Monthly reach, save & conversion deck",
    ],
    cta: "Explore social scope",
  },
];

export const packages = [
  {
    name: "Launch Sprint",
    badge: "Websites",
    price: "From $1,800",
    period: "2–3 week delivery",
    summary: "A sharp, high-converting marketing site or landing page built to launch fast and rank cleanly.",
    features: [
      "Custom UI/UX design in Figma",
      "Next.js build with GSAP micro-interactions",
      "Mobile-first responsive layout & contact flow",
      "On-page SEO, speed tuning & analytics",
    ],
    cta: "Book a Launch Sprint",
    serviceValue: "Website development",
  },
  {
    name: "Social Growth",
    badge: "Monthly Retainer",
    price: "From $1,200",
    period: "per month",
    featured: true,
    summary: "End-to-end content strategy, design, short-form editing, and community management without the agency bloat.",
    features: [
      "Monthly content calendar & creative direction",
      "12 carousels/statics + 8 edited Reels",
      "Captions, scheduling & comment/DM triage",
      "Bi-weekly check-in & monthly growth report",
    ],
    cta: "Start Social Growth",
    serviceValue: "Social media management",
  },
  {
    name: "Full Digital Partner",
    badge: "Web + Social",
    price: "Custom",
    period: "Quarterly / Retainer",
    summary: "Our signature duo model: we ship your flagship website and keep your social channels growing every week.",
    features: [
      "Complete website design, build & ongoing updates",
      "Unified brand identity across web & social feeds",
      "Campaign landing pages + launch content kits",
      "Priority Slack/WhatsApp channel with both partners",
    ],
    cta: "Partner with us",
    serviceValue: "Both",
  },
];

export const projects = [
  {
    slug: "kora-fintech",
    title: "Kora Treasury",
    category: "website",
    year: "2026",
    client: "Kora Financial Labs",
    role: "Product UI & Next.js Engineering",
    timeline: "4 weeks",
    metric: "+142% demo requests",
    stack: ["Next.js", "GSAP", "TypeScript", "Tailwind"],
    summary: "Reimagined a B2B treasury platform's marketing site with interactive product previews and a 0.7s first paint.",
    description: [
      "Kora had strong enterprise traction but an outdated template website that failed to explain their automated cash-flow tooling to CFOs.",
      "We designed a modular design system in Figma and engineered a custom Next.js front end featuring scroll-choreographed product walkthroughs, interactive ROI calculators, and strict Lighthouse performance optimization.",
      "Within 60 days of launch, qualified inbound demo requests increased by 142% and bounce rate dropped by 38%.",
    ],
    deliverables: ["Brand Refresh", "Design System", "Next.js Marketing Site", "GSAP Motion"],
    cover: "",
    live: "https://example.com",
    gallery: [],
    featured: true,
  },
  {
    slug: "solis-roastery",
    title: "Solis Craft Roasters",
    category: "social",
    year: "2026",
    client: "Solis Coffee Co.",
    role: "Social Strategy & Reel Production",
    timeline: "Ongoing · 8 months",
    metric: "3.4x organic reach",
    stack: ["Instagram", "Reels", "CapCut", "Canva"],
    summary: "Built a storytelling-first Reels and carousel engine that turned local coffee drinkers into loyal online subscribers.",
    description: [
      "Solis wanted to expand beyond their flagship cafe into nationwide D2C bean subscriptions, but their Instagram feed lacked consistency and a clear hook.",
      "We established three repeatable content pillars—origin stories, brew guides, and behind-the-barista reels—paired with warm editorial carousel templates and daily community engagement.",
      "Average monthly reach grew 3.4x in four months, driving 28% of new recurring subscription signups directly from social bio links.",
    ],
    deliverables: ["Content Strategy", "Reels Editing", "Feed Visual Kit", "Community Management"],
    cover: "",
    live: "https://instagram.com",
    gallery: [],
    featured: true,
  },
  {
    slug: "nordic-atelier",
    title: "Nordic Atelier",
    category: "website",
    year: "2025",
    client: "Nordic Architectural Studio",
    role: "Art Direction & Web Development",
    timeline: "5 weeks",
    metric: "99 Lighthouse score",
    stack: ["Next.js", "Lenis", "GSAP", "Sanity CMS"],
    summary: "An editorial portfolio and headless CMS experience showcasing residential architecture with tactile motion.",
    description: [
      "Nordic Atelier needed an online monograph that felt as calm and deliberate as their physical spaces, while remaining effortless for their team to update.",
      "We crafted an asymmetrical editorial layout driven by Lenis smooth scrolling, parallax imagery, and a tailored Sanity CMS schema for project case studies.",
      "The studio won two international design features within the first month and halved the time spent preparing client pitch decks.",
    ],
    deliverables: ["Art Direction", "Headless CMS", "Portfolio Build", "SEO Migration"],
    cover: "",
    live: "https://example.com",
    gallery: [],
    featured: true,
  },
  {
    slug: "forma-skincare",
    title: "Forma Botanicals",
    category: "social",
    year: "2025",
    client: "Forma Skin Lab",
    role: "Launch Campaign & Social Growth",
    timeline: "6 months",
    metric: "+48k saves & shares",
    stack: ["Instagram", "TikTok", "Meta Suite", "Figma"],
    summary: "Pre-launch hype campaign and ingredient-education series for a clean skincare line's debut collection.",
    description: [
      "Launching a new skincare line in a crowded market meant Forma needed trust and education before ever asking for a sale.",
      "We produced dermatologist-backed myth-busting carousels, texture-focused short videos, and a creator seeding playbook leading up to drop day.",
      "The launch collection sold out its first batch in 72 hours, backed by over 48,000 organic saves and shares.",
    ],
    deliverables: ["Launch Playbook", "Carousel System", "Short-Form Video", "Analytics"],
    cover: "",
    live: "https://instagram.com",
    gallery: [],
  },
  {
    slug: "pulse-health",
    title: "Pulse Diagnostics",
    category: "website",
    year: "2025",
    client: "Pulse Preventive Health",
    role: "UX Design & Conversion Build",
    timeline: "3 weeks",
    metric: "4.6% booking conversion",
    stack: ["React", "Next.js", "Stripe", "GSAP"],
    summary: "Streamlined booking flow and interactive biomarker explorer for a modern preventive health clinic.",
    description: [
      "Visitors were dropping off Pulse's old booking flow because medical packages felt confusing and checkout took six steps.",
      "We restructured the information architecture around clear health goals, built an interactive biomarker comparison drawer, and simplified booking to two steps.",
      "Landing-page-to-booking conversion climbed to 4.6%—more than double their previous baseline.",
    ],
    deliverables: ["UX Audit", "Interactive UI", "Checkout Integration", "Performance Tuning"],
    cover: "",
    live: "https://example.com",
    gallery: [],
  },
];

export const process = [
  {
    title: "Discover & align",
    text: "We audit your current site or socials, clarify your audience and commercial goals, and lock in a clear scope and timeline.",
  },
  {
    title: "Design & story",
    text: "You review interactive Figma prototypes or a full monthly content blueprint before a single line of production code or post goes live.",
  },
  {
    title: "Build & produce",
    text: "We engineer the website with clean code and motion—or produce, edit, and schedule your content—with transparent async check-ins.",
  },
  {
    title: "Launch & compound",
    text: "We ship, verify analytics and speed, and iterate on real performance data so traffic and engagement keep compounding.",
  },
];

export const principles = [
  {
    no: "01",
    title: "Senior attention, zero handoffs",
    text: "You work directly with the two people designing, coding, and writing for your brand—never passed down to junior account layers.",
  },
  {
    no: "02",
    title: "Brand + performance together",
    text: "A site that looks great but loads slowly loses leads. Socials that go viral without positioning don't convert. We optimize both.",
  },
  {
    no: "03",
    title: "Built for real speed",
    text: "Focused two-to-five week web sprints and tight weekly content rhythms mean you launch while the opportunity is still fresh.",
  },
  {
    no: "04",
    title: "Measurable outcomes",
    text: "Every design choice and content pillar ties back to tangible metrics—Core Web Vitals, inbound enquiries, saves, and retention.",
  },
];

export const team = [
  {
    name: "Vihaan Rao",
    role: "Lead Web Developer & Motion",
    bio: "4+ years crafting fast Next.js web applications, interactive 3D hero experiences, and clean design systems obsessed with Core Web Vitals.",
    skills: ["Next.js", "React", "GSAP", "Three.js", "UI Systems"],
    photo: "",
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "Email", href: "mailto:hello@vastudio.design" },
    ],
  },
  {
    name: "Aanya Verma",
    role: "Social Media & Content Strategist",
    bio: "Turns founder expertise and brand products into scroll-stopping Reels, high-save carousels, and cohesive social feeds that drive inbound leads.",
    skills: ["Content Strategy", "Reels & Video", "Copywriting", "Meta Analytics"],
    photo: "",
    links: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Email", href: "mailto:hello@vastudio.design" },
    ],
  },
];

export const testimonials = [
  {
    quote: "VA Studio rebuilt our entire web presence in four weeks and doubled our qualified demos. Rare to find a team equally strong in engineering and visual polish.",
    author: "Rohan Mehta",
    role: "Co-founder, Kora Financial Labs",
  },
  {
    quote: "Before working with Aanya and Vihaan, our Instagram felt random. Now every Reel has a clear hook, our feed looks cohesive, and subscriptions come straight from social.",
    author: "Elena Lindqvist",
    role: "Founder, Solis Craft Roasters",
  },
];

export const faqs = [
  {
    q: "Can we hire you for just a website or just social media?",
    a: "Yes. Most clients start with either a Website Sprint or a Social Growth retainer, and many combine both once they see how well a unified digital presence performs.",
  },
  {
    q: "How fast can we kick off a new project?",
    a: "We typically onboard 2–3 new projects per month. Once we align on scope and deposit, kickoff happens within 3–5 business days.",
  },
  {
    q: "What do you need from us during a website or social engagement?",
    a: "For websites: a 45-minute kickoff call, any existing brand assets, and quick feedback at two review checkpoints. For socials: one short monthly filming/asset sync—we handle scripting, editing, design, and posting.",
  },
  {
    q: "Do you handle hosting, domains, and post-launch support?",
    a: "Yes. We deploy smoothly to Vercel or your preferred host, configure DNS and analytics, and include 30 days of post-launch support on every web build.",
  },
];
