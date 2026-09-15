export const portfolioData = {
  seo: {
    title: "Dinh Hieu | Full-stack Developer",
    description: "Full-stack developer building modern websites and scalable web applications with React, Next.js, TypeScript, and backend APIs. Available for freelance and remote opportunities.",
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
    badge: "AVAILABLE FOR FREELANCE & REMOTE",
    headline: "I build modern websites and scalable web applications for startups and growing businesses.",
    subheadline: "Full-stack developer with 5+ years of experience creating responsive interfaces, integrating backend systems, and delivering clean, user-focused digital products.",
    supportingText: "I help turn ideas into polished web experiences — from landing pages and business websites to dashboards and full product applications.",
    primaryCTA: "View My Work",
    secondaryCTA: "Hire Me",
    smallNote: "Available for freelance projects, product collaborations, and remote opportunities.",
  },
  trustStrip: [
    { title: "5+ Years", subtitle: "Development Experience" },
    { title: "Frontend to Backend", subtitle: "End-to-End Implementation" },
    { title: "Scalable Solutions", subtitle: "Responsive & Maintainable" },
    { title: "Product Focused", subtitle: "UX, Performance & Quality" },
  ],
  about: {
    label: "ABOUT ME",
    title: "Turning Ideas Into Polished Digital Products",
    paragraphs: [
      "I’m a full-stack developer passionate about building modern, useful, and well-crafted digital products. Over the past few years, I’ve worked on web-based solutions that combine clean interfaces, solid backend integration, and product-focused thinking.",
      "I enjoy turning ideas into real experiences that users can understand and businesses can grow with. I’m especially interested in projects where technology is used to create practical value through clear design, strong usability, and reliable implementation.",
    ],
    button: "Learn More About Me",
  },
  services: {
    label: "SERVICES",
    title: "What I Can Help You Build",
    items: [
      {
        title: "Business Websites & Landing Pages",
        description: "Modern, responsive websites designed to present your brand clearly, load fast, and convert visitors into customers.",
      },
      {
        title: "Web Applications & Dashboards",
        description: "Interactive web apps, admin panels, and internal tools with smooth user flows and scalable frontend architecture.",
      },
      {
        title: "Frontend Development",
        description: "Responsive interfaces built with React, Next.js, and TypeScript, with strong attention to usability and detail.",
      },
      {
        title: "Full-stack Product Development",
        description: "From UI to backend APIs, I help turn ideas into clean, practical, and scalable digital products.",
      },
    ],
  },
  projects: {
    label: "PROJECTS",
    title: "Selected Projects",
    intro: "Here are a few projects that reflect my experience in building product-focused web applications, AI-powered systems, and responsive digital experiences.",
    websites: [
      {
        title: "Nhà đất Việt",
        short: "Real estate listing & property discovery platform with advanced search and listing management.",
        description: "A comprehensive full-stack real estate web application designed for browsing, searching, and managing residential and commercial property listings across Vietnam. Features faceted location/price filters, media showcases, agent contact workflows, and responsive listing management.",
        tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MySQL", "REST API"],
        image: "/thubnail-nha-dat-viet.webp",
        imageWidth: 1200,
        imageHeight: 527,
        github: "https://github.com/dinhxuanhieu97/NhaDatViet",
        role: "Full-stack Developer",
        problem: "Property seekers and agents struggle with fragmented listing portals, slow multi-criteria filters, and complex posting workflows.",
        solution: "Engineered a high-performance real estate platform featuring faceted regional search, interactive property galleries, responsive listing creation, and direct contact options.",
        result: "Clean, responsive real estate portal delivering fast property discovery and streamlined listing management.",
        metrics: "Optimized database indexing and caching for sub-second property filtering response times."
      },
      {
        title: "WayJet – AI Multilingual Assistant Platform",
        short: "AI-powered multilingual platform for communication, translation, and smart digital assistance.",
        description: "A product-focused platform designed to help users communicate across languages and cultures through AI-powered chat, translation, and smart assistance.",
        tags: ["React", "TypeScript", "Tailwind CSS", "Gemini API"],
        image: "/wayjetai-thumb.webp",
        imageWidth: 1200,
        imageHeight: 531,
        github: "https://github.com/dinhxuanhieu97/Wayjet-AI",
        role: "Full-stack Developer",
        problem: "Complex latency and translation inaccuracies in synchronous real-time multilingual chats.",
        solution: "Integrated state-of-the-art LLMs with custom translation caching and optimized state sync pipelines.",
        result: "Flawless, multi-threaded synchronous translation experience across 12+ language pairs.",
        metrics: "Reduced system translation latency by 45% while raising semantic accuracy."
      },
      {
        title: "TalkBuddy - Tiếng Anh dành cho người đi nước ngoài",
        short: "Interactive situational English learning platform tailored for expats, overseas workers, and travelers.",
        description: "A specialized English learning and communication platform built for Vietnamese individuals living, working, or traveling abroad. Features real-world situational dialogues (immigration, customs, workplace, daily life), interactive voice-guided practice with AI speech synthesis (GCP Chirp3-HD), and practical vocabulary modules.",
        tags: ["React", "TypeScript", "C# ASP.NET Core", "GCP TTS", "PostgreSQL", "Tailwind CSS", "REST API"],
        image: "/talkbuddy-thumb-web.webp",
        imageWidth: 1200,
        imageHeight: 531,
        link: "https://talkbuddy.wayjet.io/",
        appStore: "https://apps.apple.com/vn/app/talkbuddy-english-speaking/id6779178769",
        github: "https://github.com/dinhxuanhieu97/TalkBuddy",
        role: "Full-stack Developer",
        problem: "Vietnamese overseas workers and travelers often face acute language barriers during critical real-world interactions such as customs clearance, banking, and emergency situations.",
        solution: "Built curated scenario-based dialogue practice, interactive speech playback with low-latency TTS streaming, and structured bilingual phrasebooks.",
        result: "Engaging and practical language learning experience empowering users with high-confidence situational conversational English.",
        metrics: "Sub-500ms audio response latency and comprehensive scenario coverage across 100+ everyday dialogues."
      },

      {
        title: "GameLaDe",
        short: "High-traffic community gaming and news portal built on customized CMS core.",
        description: "Developed and optimized a community gaming portal, customizing back-end logic, database queries, and integrating bespoke REST APIs to handle high-traffic workflows.",
        tags: ["PHP-WordPress", "JavaScript", "jQuery", "MySQL", "REST API", "HTML5/CSS3"],
        image: "/gamelade.webp",
        imageWidth: 1200,
        imageHeight: 571,
        link: "https://gamelade.vn/",
        role: "Back-End Developer",
        problem: "Need for a robust and secure back-end structure to support high-traffic gaming content and live comments.",
        solution: "Configured clean database indexing, optimized custom WordPress theme logic, and deployed high-performance REST APIs.",
        result: "Successfully launched the game community site with stable throughput during peak news events.",
        metrics: "Optimized server queries resulting in standard 1.2s page loads."
      },
      {
        title: "NIC SPORT",
        short: "Premium athletic apparel and protective helmet e-commerce system.",
        description: "Designed and engineered the e-commerce backbone utilizing WooCommerce, establishing secure checkout pipelines, custom payment handling, and fast catalog retrieval.",
        tags: ["PHP-WordPress", "WooCommerce", "HTML5", "SASS", "JavaScript", "MySQL", "Git"],
        image: "/nic-sport.webp",
        imageWidth: 1200,
        imageHeight: 566,
        link: "https://nichelmets.com/",
        role: "Back-End Developer",
        problem: "Need for a robust and secure e-commerce framework capable of handling custom variations and integrated discount rules.",
        solution: "Engineered customized hooks inside WooCommerce, streamlined catalog queries, and designed clean responsive layouts with SASS.",
        result: "Fully automated checkout pipeline serving active sports gear enthusiasts.",
        metrics: "Maintained secure git-controlled codebase with 99.9% checkout uptime."
      },
      {
        title: "Falcon-Helmets",
        short: "E-commerce platform specialized in high-performance motorcycle and sports helmets.",
        description: "Led back-end development to support complex product grouping, advanced live search filtering, and seamless catalog management for a premium helmet retail brand.",
        tags: ["PHP-WordPress", "WooCommerce", "HTML5", "SASS", "JavaScript", "MySQL", "REST API"],
        image: "/falcon-helmets.webp",
        imageWidth: 1200,
        imageHeight: 570,
        link: "https://falcon-helmets.com/",
        github: "https://github.com/dinhxuanhieu97/Falcon-Helmet-Website",
        role: "Back-End Developer",
        problem: "Complex helmet sizing structures and color inventories made simple navigation very challenging.",
        solution: "Implemented live AJAX attributes filters, and consolidated multi-variant product structures on the back-end.",
        result: "Extremely intuitive buying experience leading to direct improvements in conversion rates.",
        metrics: "Reduced filter load times by 50% through cached AJAX queries."
      },
      {
        title: "Poc-Helmet",
        short: "Official authorized dealer catalog and distributor branding portal for POC Helmets.",
        description: "Developed a modern responsive catalog and brand presentation system featuring interactive dealer lookups, fast page loads, and intuitive customer navigation.",
        tags: ["PHP", "AJAX", "JavaScript", "jQuery", "MySQL", "HTML5/CSS3"],
        image: "/poc-helmet.webp",
        imageWidth: 1200,
        imageHeight: 570,
        link: "https://poc-helmet.com/",
        role: "Web Developer",
        problem: "Need for a high-speed, lightweight brand showcase and authorized distributor directory.",
        solution: "Coded a custom PHP application utilizing lightweight jQuery and highly organized relational schemas.",
        result: "Interactive authorized dealer search that instantly loads localized map points.",
        metrics: "Achieved perfect SEO audit score of 100 on primary landing pages."
      },
      {
        title: "TechScoop",
        short: "Technology news aggregation and professional review portal.",
        description: "Created a lightweight news and reviews portal with optimized metadata, clean layout templates, and streamlined administration tools to support fast article publishing.",
        tags: ["PHP-WordPress", "HTML5/CSS3", "JavaScript", "jQuery", "MySQL", "REST API", "AJAX"],
        image: "/techscoop.webp",
        imageWidth: 1200,
        imageHeight: 571,
        link: "https://techscoop.vn/",
        role: "Back-End Developer",
        problem: "Repetitive template editing and poor mobile responsiveness slowed down the editorial team and readers.",
        solution: "Built clean semantic responsive templates with customized WordPress back-end custom post fields for reviews.",
        result: "Unified and lightweight publishing suite with instant mobile screen compatibility.",
        metrics: "Significantly decreased time-to-publish for editorial staff."
      }
    ],
    mobileApps: [
      {
        title: "TalkBuddy – Language Support Mobile App",
        short: "Mobile app for real-time translation and voice-guided conversation support.",
        description: `• Built and deployed TalkBuddy — a complete language learning mobile application (iOS & Android) from scratch using React Native/Expo and C# ASP.NET Core Web API.
• Designed and implemented a complex audio processing system integrated with GCP Chirp3-HD TTS: including circuit breakers, LRU caching, race condition handling, and per-speaker audio routing.
• Published to Apple App Store and Google Play Store; managed production infrastructure on Vultr using Docker and GitLab CI/CD.
• Implemented a multilingual content system (VI/EN/ZH/KO/JA) utilizing PostgreSQL and MySQL, including EF Core migrations and comprehensive database schema management.
• Developed scalable web applications using Next.js, TypeScript, and React Native alongside a React.js admin dashboard.
• Developed high-performance, secure RESTful APIs using C# .NET 10 LTS and ASP.NET Core.`,
        tags: ["React Native", "Expo", "TypeScript", "Mobile APIs"],
        image: "/talkbuddy.webp",
        imageWidth: 1000,
        imageHeight: 1334,
        link: "https://talkbuddy.wayjet.io/",
        appStore: "https://apps.apple.com/vn/app/talkbuddy-english-speaking/id6779178769",
        github: "https://github.com/dinhxuanhieu97/TalkBuddy",
        role: "Mobile App Developer",
        problem: "Slow microphone buffer latency and high CPU overhead on older smartphones.",
        solution: "Created native sound buffers, asynchronous streaming audio threads, and low-latency API connections.",
        result: "Highly responsive conversational translator yielding fluid back-and-forth interactions.",
        metrics: "Kept memory utilization under 90MB on entry-level Android/iOS devices."
      },
      {
        title: "ImOK – Safety Check-In App",
        short: "Scheduled safety check-in mobile application with instant SOS fail-safes.",
        description: "A proactive safety app featuring automated check-in schedules, location-sharing protocols, and emergency messaging systems when check-ins are missed.",
        tags: ["React Native", "TypeScript", "UX Design", "Notifications"],
        image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
        imageWidth: 800,
        imageHeight: 533,
        role: "Mobile App Developer",
        problem: "Traditional panic buttons require proactive user interaction, which is impossible if the user is incapacitated.",
        solution: "Architected a reliable local countdown scheduler that demands routine check-ins, escalating to automated alerts on failure.",
        result: "A fail-safe active companion application giving families and friends peace of mind.",
        metrics: "Achieved 100% emergency contact dispatch reliability in simulation testing."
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
    button: "View All Projects",
  },
  process: {
    label: "PROCESS",
    title: "How I Work",
    steps: [
      {
        title: "Understand the Goal",
        description: "I start by understanding your business, users, and what success looks like for the project.",
      },
      {
        title: "Plan the Solution",
        description: "I define the scope, core flows, and technical approach clearly before building.",
      },
      {
        title: "Build with Focus",
        description: "I develop responsive, maintainable, and user-friendly solutions with attention to detail.",
      },
      {
        title: "Refine & Deliver",
        description: "I test, polish, and improve the product to ensure the final result feels ready and reliable.",
      },
    ],
  },
  techStack: {
    label: "TECH STACK",
    title: "Skills & Proficiencies",
    categories: [
      {
        name: "AI-Assisted Development",
        tools: "Vibe Coding, AI Coding Agents (Claude, GitHub Copilot, Codex, Windsurf, Cursor, v0)."
      },
      {
        name: "Languages & Frameworks",
        tools: "PHP (Laravel), Node.js (Nest.js, Express.js), .NET, JavaScript (Next.js, React.js), Python, HTML5/CSS3."
      },
      {
        name: "CMS & E-Commerce",
        tools: "WordPress (customizing WooCommerce & plugins), Strapi, Shopify, Ghost."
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
        tools: "OOP/MVC, System Optimization, Server & Database Management."
      },
      {
        name: "Soft Skills",
        tools: "Direct client communication, task estimation, independent problem-solving, and fast adaptation to new technologies."
      }
    ],
  },
  whyWorkWithMe: {
    label: "WHY WORK WITH ME",
    title: "Why Clients Enjoy Working With Me",
    cards: [
      {
        title: "Clear Communication",
        description: "I value clarity, responsiveness, and smooth collaboration throughout the project.",
      },
      {
        title: "Product Mindset",
        description: "I think about usability, user flow, and the bigger goal behind every feature.",
      },
      {
        title: "Clean Development",
        description: "I write maintainable code and build solutions that are easy to scale over time.",
      },
      {
        title: "Reliable Execution",
        description: "I deliver thoughtful, polished work that aligns with real project needs.",
      },
    ],
  },
  contact: {
    label: "GET IN TOUCH",
    title: "Let’s Build Something Great Together",
    mainText: "Need a modern website, product dashboard, or custom web application? I’d love to hear about your project and see how I can help bring it to life.",
    links: [
      { name: "Contact Me", href: "tel:0345995727", type: "primary" },
      { name: "Send an Email", href: "mailto:dxhieu97@gmail.com", type: "secondary" },
      { name: "View GitHub", href: "https://github.com/dinhxuanhieu97", type: "icon" },
      { name: "Connect on LinkedIn", href: "https://www.linkedin.com/in/hieudinh-dev", type: "icon" },
      { name: "Chat on Zalo", href: "https://zalo.me/0345995727", type: "icon" },
      { name: "Chat on WhatsApp", href: "https://wa.me/84345995727", type: "icon" },
    ],
  },
  footer: {
    text: "© 2026 Dinh Hieu. All rights reserved.",
    optionalText: "Built with Next.js & Tailwind CSS",
    backToTop: "Back to Top",
  },
};
