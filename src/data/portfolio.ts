export const portfolioData = {
  seo: {
    title: "Dinh Hieu | Full-stack Developer Portfolio",
    description: "Dinh Hieu — Full-stack Developer building fast, production-ready web and mobile applications with React, Node.js, and AWS. 6+ years experience, 80+ delivered projects.",
  },
  navbar: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Process", href: "#process" },
    { name: "Tech Stack", href: "#tech-stack" },
    { name: "Contact", href: "#contact" },
  ],
  hero: {
    badge: "AVAILABLE FOR FREELANCE & REMOTE ROLES",
    headline: "I build modern websites and scalable web applications for forward-thinking businesses.",
    subheadline: "Full-stack developer with 6+ years of experience crafting high-performance interfaces, reliable backend architectures, and production-ready digital products.",
    supportingText: "Transforming ideas into resilient digital solutions — from high-converting landing pages and corporate websites to comprehensive SaaS platforms and dashboards.",
    primaryCTA: "Explore Featured Work",
    secondaryCTA: "Get in Touch",
    smallNote: "Open to select freelance contracts, technical partnerships, and remote opportunities.",
  },
  trustStrip: [
    { title: "6+ Years", subtitle: "Hands-on Experience" },
    { title: "Frontend to Backend", subtitle: "End-to-End Delivery" },
    { title: "80+ Projects", subtitle: "Delivered & Maintained" },
    { title: "Production Ready", subtitle: "Speed, UX & SEO Optimized" },
  ],
  about: {
    label: "ABOUT ME",
    title: "Turning complex challenges into refined digital products",
    paragraphs: [
      "I am a Full-stack Developer passionate about building high-performance, polished digital solutions. Over the past 6+ years, I have engineered and maintained numerous web systems, balancing fluid user interfaces with resilient backend logic and a product-focused mindset.",
      "My core focus is delivering tangible business impact through clean architecture, responsive UX design, optimal Lighthouse performance scores, and maintainable, scalable codebases.",
    ],
    button: "Let's Talk About Your Project",
  },
  services: {
    label: "SERVICES",
    title: "Solutions I can engineer for your business",
    items: [
      {
        title: "Corporate Websites & Landing Pages",
        description: "Modern, SEO-optimized, ultra-fast landing pages and corporate portals designed to maximize conversions and showcase brand credibility.",
      },
      {
        title: "Web Applications & Admin Dashboards",
        description: "Custom interactive web apps, internal CRM/ERP tools, and management portals featuring intuitive data workflows and real-time updates.",
      },
      {
        title: "Advanced Frontend Engineering",
        description: "Pixel-perfect, accessible, and responsive client architectures using React, Next.js, TypeScript, and Tailwind CSS with micro-interactions.",
      },
      {
        title: "Full-stack & Mobile Development",
        description: "Complete end-to-end delivery spanning UI/UX design, RESTful APIs, database design, and cross-platform mobile apps with React Native.",
      },
    ],
  },
  projects: {
    label: "PROJECTS",
    title: "Featured Case Studies & Work",
    intro: "A curated collection of production applications showcasing my expertise in product engineering, AI integrations, performance tuning, and clean software architecture.",
    websites: [
      {
        title: "Nha Dat Viet",
        short: "Comprehensive real estate discovery portal with multi-criteria filtering and property management.",
        description: "A full-scale real estate discovery and listing platform serving property buyers and brokers across Vietnam. Built with comprehensive location and price filtering, responsive photo galleries, direct broker messaging flows, and an intuitive property management portal.",
        tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MySQL", "REST API"],
        image: "/thubnail-nha-dat-viet.webp",
        imageWidth: 1200,
        imageHeight: 527,
        loading: "lazy",
        github: "https://github.com/dinhxuanhieu97/NhaDatViet",
        role: "Full-stack Developer",
        problem: "Property buyers and agents suffered from fragmented property listings, sluggish multi-criteria filters, and disjointed broker contact workflows.",
        solution: "Engineered a high-performance listing portal featuring real-time regional search facets, interactive image carousels, and streamlined broker outreach channels.",
        result: "Fast-loading real estate platform with high search retention, intuitive property discovery, and frictionless listing management.",
        metrics: "Sub-second listing query response times achieved via optimized MySQL indexing and caching layers."
      },
      {
        title: "WayJet – Multilingual AI Assistant Platform",
        short: "Smart communication, instant translation, and multilingual AI assistant platform.",
        description: "A product-focused web platform enabling seamless cross-border and cross-cultural communication powered by LLM-backed chat capabilities, real-time contextual translation, and digital assistant features.",
        tags: ["React", "TypeScript", "Tailwind CSS", "Gemini API"],
        image: "/wayjetai-thumb.webp",
        imageWidth: 1200,
        imageHeight: 531,
        loading: "lazy",
        github: "https://github.com/dinhxuanhieu97/Wayjet-AI",
        role: "Full-stack Developer",
        problem: "Significant latency and semantic inaccuracy in real-time multilingual communication workflows.",
        solution: "Integrated state-of-the-art LLMs with intelligent translation caching layers and an optimized state synchronization pipeline.",
        result: "Fluid, real-time bilingual conversational experience spanning 12+ major global language pairs.",
        metrics: "45% reduction in perceived translation latency while noticeably improving contextual semantic accuracy."
      },
      {
        title: "TalkBuddy - English Speaking for Expats & Travelers",
        short: "Real-world conversational English training platform for expatriates and overseas travelers.",
        description: "A specialized English learning and practice web ecosystem built for expats, travelers, and overseas workers. Features practical situational dialogues (airport customs, corporate workplace, daily life essentials), interactive pronunciation with AI voice synthesis (GCP Chirp3-HD), and categorized vocabulary workbooks.",
        tags: ["React", "TypeScript", "C# ASP.NET Core", "GCP TTS", "PostgreSQL", "Tailwind CSS", "REST API"],
        image: "/talkbuddy-thumb-web.webp",
        imageWidth: 1200,
        imageHeight: 531,
        loading: "lazy",
        link: "https://talkbuddy.wayjet.io/",
        appStore: "https://apps.apple.com/vn/app/talkbuddy-english-speaking/id6779178769",
        github: "https://github.com/dinhxuanhieu97/TalkBuddy",
        role: "Full-stack Developer",
        problem: "Expatriates and international travelers experience acute language barriers navigating customs, banks, and urgent everyday scenarios.",
        solution: "Engineered curated situational dialogue trees, low-latency interactive voice generation, and structured bilingual phrasebooks.",
        result: "Practical, high-engagement language practice empowering users to communicate confidently abroad.",
        metrics: "Under 500ms audio generation turnaround across 100+ end-to-end practical scenario dialogues."
      },
      {
        title: "GameLaDe",
        short: "High-traffic gaming news and interactive player community portal on custom CMS.",
        description: "Architected and optimized a high-traffic gaming editorial portal, creating custom backend business logic, optimizing database queries, and integrating dedicated REST endpoints to handle severe traffic spikes.",
        tags: ["PHP-WordPress", "JavaScript", "jQuery", "MySQL", "REST API", "HTML5/CSS3"],
        image: "/gamelade.webp",
        imageWidth: 1200,
        imageHeight: 571,
        loading: "lazy",
        link: "https://gamelade.vn/",
        role: "Back-End Developer",
        problem: "Required a resilient, secure backend architecture capable of handling heavy concurrent traffic during breaking news announcements and live discussions.",
        solution: "Configured granular database indexing, optimized custom WordPress template logic, and deployed high-performance REST APIs.",
        result: "Successfully launched gaming community hub that withstands viral traffic spikes with zero downtime.",
        metrics: "Optimized server query patterns yielding an average 1.2s page load time even under load."
      },
      {
        title: "NIC SPORT",
        short: "Premium athletic equipment and certified safety helmet e-commerce ecosystem.",
        description: "Built a customized e-commerce storefront on WooCommerce with hardened payment gateway workflows, custom checkout pipelines, and rapid product catalog exploration.",
        tags: ["PHP-WordPress", "WooCommerce", "HTML5", "SASS", "JavaScript", "MySQL", "Git"],
        image: "/nic-sport.webp",
        imageWidth: 1200,
        imageHeight: 566,
        loading: "lazy",
        link: "https://nichelmets.com/",
        role: "Back-End Developer",
        problem: "Needed a secure, robust commerce foundation capable of handling complex multi-attribute product variations and automated coupon promotions.",
        solution: "Engineered custom WooCommerce hooks, pruned redundant catalog queries, and designed an adaptive, high-conversion responsive frontend.",
        result: "Fully automated e-commerce checkout serving sports gear and protective equipment enthusiasts nationwide.",
        metrics: "Maintained rigorous Git version control with 99.9% checkout uptime throughout peak shopping campaigns."
      },
      {
        title: "Falcon-Helmets",
        short: "Dedicated e-commerce platform for motorcycle and motorsport safety gear.",
        description: "Led backend development supporting intricate product categorization, real-time faceted search, and streamlined inventory management for a motorsport helmet retailer.",
        tags: ["PHP-WordPress", "WooCommerce", "HTML5", "SASS", "JavaScript", "MySQL", "REST API"],
        image: "/falcon-helmets.webp",
        imageWidth: 1200,
        imageHeight: 570,
        loading: "lazy",
        link: "https://falcon-helmets.com/",
        github: "https://github.com/dinhxuanhieu97/Falcon-Helmet-Website",
        role: "Back-End Developer",
        problem: "Extensive sizing metrics and complex color palettes made product discovery and size selection difficult for shoppers.",
        solution: "Implemented live AJAX product attribute filtering and structured variant grouping at the backend database layer.",
        result: "Frictionless shopping journey that directly increased average checkout conversions.",
        metrics: "Achieved a 50% decrease in filter response latency through targeted AJAX query caching."
      },
      {
        title: "Poc-Helmet",
        short: "Official brand portal and authorized distributor locator for POC Helmets.",
        description: "Engineered an authoritative brand showcase and distributor directory featuring interactive dealer locator maps, rapid initial page loads, and intuitive navigation.",
        tags: ["PHP", "AJAX", "JavaScript", "jQuery", "MySQL", "HTML5/CSS3"],
        image: "/poc-helmet.webp",
        imageWidth: 1200,
        imageHeight: 570,
        loading: "lazy",
        link: "https://poc-helmet.com/",
        role: "Web Developer",
        problem: "Needed an ultra-fast, modern brand website with an interactive dealer network locator to verify genuine retail points.",
        solution: "Engineered a custom lightweight PHP application paired with clean jQuery UI and normalized relational database schemas.",
        result: "Intuitive dealership finder displaying regional retail locations with instant map coordinates.",
        metrics: "Achieved perfect 100/100 SEO audit scores across all primary landing pages."
      },
      {
        title: "TechScoop",
        short: "Tech editorial magazine and in-depth consumer electronics review hub.",
        description: "Built a lightweight technology journalism hub featuring automated metadata generation, an uncluttered reading experience, and a fast publishing workflow for editorial staff.",
        tags: ["PHP-WordPress", "HTML5/CSS3", "JavaScript", "jQuery", "MySQL", "REST API", "AJAX"],
        image: "/techscoop.webp",
        imageWidth: 1200,
        imageHeight: 571,
        loading: "lazy",
        link: "https://techscoop.vn/",
        role: "Back-End Developer",
        problem: "Outdated editorial layout was difficult to manage on mobile devices and lacked structured review rating schemas.",
        solution: "Developed a semantic, mobile-first theme integrated with custom schema rating fields for gadgets and tech hardware.",
        result: "Modern, featherweight publishing system rendering seamlessly across desktop, tablet, and mobile browsers.",
        metrics: "Drastically reduced publishing friction and article turnaround times for the editorial team."
      }
    ],
    mobileApps: [
      {
        title: "TalkBuddy – Mobile AI Language Learning & Speaking",
        short: "Real-time speech translation and guided conversational mobile app.",
        description: `• Architected and deployed TalkBuddy — an end-to-end mobile language learning app (iOS & Android) from scratch using React Native/Expo and C# ASP.NET Core Web API.
• Designed and implemented a resilient audio pipeline with GCP Chirp3-HD TTS: circuit breakers, LRU cache, race condition safeguards, and voice-specific audio routing.
• Successfully published to Apple App Store and Google Play Store; provisioned and managed production infrastructure on Vultr via Docker and GitLab CI/CD.
• Engineered a scalable multilingual content database (VI/EN/ZH/KO/JA) across PostgreSQL and MySQL with Entity Framework Core migrations.
• Developed companion web experiences using Next.js and TypeScript alongside administrative dashboards in React.
• Authored secure, performant RESTful APIs adhering to modern .NET 10 LTS best practices.`,
        tags: ["React Native", "Expo", "TypeScript", "Mobile APIs"],
        image: "/talkbuddy.webp",
        imageWidth: 1000,
        imageHeight: 1334,
        loading: "lazy",
        link: "https://talkbuddy.wayjet.io/",
        appStore: "https://apps.apple.com/vn/app/talkbuddy-english-speaking/id6779178769",
        github: "https://github.com/dinhxuanhieu97/TalkBuddy",
        role: "Mobile App Developer",
        problem: "Severe microphone buffer latency and heavy CPU utilization on mid-range and budget mobile devices.",
        solution: "Optimized native audio streaming buffers, decoupled thread pipelines, and implemented low-overhead API handshakes.",
        result: "Snappy, natural conversational voice interactions with smooth back-and-forth dialogue pacing.",
        metrics: "Maintained steady runtime memory consumption below 90MB on standard Android and iOS devices."
      },
      {
        title: "ImOK – Personal Safety & Check-in Companion",
        short: "Scheduled safety check-ins with automated emergency SOS alert dispatch.",
        description: "A proactive personal safety app providing scheduled automated check-ins, location beacon sharing, and automated emergency escalation when user confirmations are missed.",
        tags: ["React Native", "TypeScript", "UX Design", "Notifications"],
        image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
        imageWidth: 800,
        imageHeight: 533,
        loading: "lazy",
        role: "Mobile App Developer",
        problem: "Traditional panic buttons require conscious user activation, failing when an individual is incapacitated or unable to reach their phone.",
        solution: "Architected an intelligent recurring countdown timer requiring periodic check-ins, auto-triggering emergency notifications if unanswered.",
        result: "Dependable safety companion providing peace of mind to solo travelers, elders, and their families.",
        metrics: "100% notification delivery reliability achieved in automated emergency dispatch testing."
      }
    ],
    otherWebsites: [
      { name: "Hypercore", url: "https://hypercore.vn/" },
      { name: "Thangmay HPM", url: "https://thangmayhpm.com/" },
      { name: "TSpace", url: "https://tspace.vn/" },
      { name: "Biozym", url: "https://biozym.vn/" },
      { name: "Anschool", url: "https://anschool.edu.vn/" },
      { name: "Vntt Foods", url: "https://vnttfoods.com.vn/" },
      { name: "IMS Portal", url: "https://ims.com.vn/" },
      { name: "Thuan Phong Travel", url: "https://thuanphongtravel.vn/" },
      { name: "Liviyo Store", url: "https://liviyo.vn/" },
      { name: "DongA Media", url: "https://donga.monamedia.net/" }
    ],
    button: "View All Projects on GitHub",
  },
  process: {
    label: "PROCESS",
    title: "How I deliver successful projects",
    steps: [
      {
        title: "Understand Objectives",
        description: "Deep dive into your business model, target audience, and key performance indicators before writing any code.",
      },
      {
        title: "Solution Architecture",
        description: "Map out scope, core user flows, and the most effective technology stack tailored specifically for longevity.",
      },
      {
        title: "Focused Engineering",
        description: "Develop responsive, clean, maintainable code with meticulous attention to detail, performance, and UX feel.",
      },
      {
        title: "Polish & Deployment",
        description: "Rigorous cross-device testing, performance audits, and smooth production deployment with full handover.",
      },
    ],
  },
  techStack: {
    label: "TECH STACK",
    title: "Core Technologies & Skills",
    categories: [
      {
        name: "AI-Assisted Development",
        tools: "Vibe Coding, AI Coding Agents (Claude, GitHub Copilot, Codex, Windsurf, Cursor, v0)."
      },
      {
        name: "Languages & Frameworks",
        tools: "PHP (Laravel), Node.js (Nest.js, Express.js), .NET, JavaScript / TypeScript (Next.js, React.js), Python, HTML5/CSS3."
      },
      {
        name: "CMS & E-Commerce",
        tools: "WordPress (Custom WooCommerce & plugins), Strapi, Shopify, Ghost."
      },
      {
        name: "Databases & APIs",
        tools: "MySQL, PostgreSQL, MongoDB, GraphQL, REST API, Microservices."
      },
      {
        name: "Cloud & DevOps",
        tools: "AWS (EC2, S3), GCP, Tencent, DigitalOcean, Vercel, Docker, GitLab CI/CD, Nginx."
      },
      {
        name: "Tools & Bundlers",
        tools: "Git, Jira, Webpack, Rollup, Vite, Gulp."
      },
      {
        name: "Core Competencies",
        tools: "OOP/MVC patterns, system performance optimization, database tuning, server administration."
      },
      {
        name: "Professional Skills",
        tools: "Direct client collaboration, reliable timeline estimation, independent problem-solving, rapid tech adoption."
      }
    ],
  },
  whyWorkWithMe: {
    label: "WHY WORK WITH ME",
    title: "Why clients and teams trust my work",
    cards: [
      {
        title: "Clear Communication",
        description: "Prompt updates, proactive communication, and smooth collaboration throughout every phase of the project.",
      },
      {
        title: "Product-First Mindset",
        description: "Prioritizing usability, performance, and business objectives over unnecessary technical complexity.",
      },
      {
        title: "Clean & Maintainable Code",
        description: "Writing well-structured, readable code that your team can effortlessly maintain, scale, and build upon.",
      },
      {
        title: "Reliable Execution",
        description: "Delivering on time, meeting defined standards, and offering dependable post-launch technical support.",
      },
    ],
  },
  contact: {
    label: "CONTACT",
    title: "Let's build something remarkable together",
    mainText: "Looking for a modern website, custom dashboard, or full-stack web application? Share your vision and let's explore the best technical path forward.",
    links: [
      { name: "Direct Call", href: "tel:0345995727", type: "primary" },
      { name: "Email Me", href: "mailto:dxhieu97@gmail.com", type: "secondary" },
      { name: "GitHub Profile", href: "https://github.com/dinhxuanhieu97", type: "icon" },
      { name: "LinkedIn", href: "https://www.linkedin.com/in/hieudinh-dev", type: "icon" },
      { name: "Zalo Chat", href: "https://zalo.me/0345995727", type: "icon" },
      { name: "WhatsApp", href: "https://wa.me/84345995727", type: "icon" },
    ],
  },
  footer: {
    text: "© 2026 Dinh Hieu. All rights reserved.",
    optionalText: "Built with React, TypeScript & Tailwind CSS",
    backToTop: "Back to top",
  },
};
