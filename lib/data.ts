export interface Project {
    id: string; // slug
    title: string;
    category: "Enterprise" | "Web App" | "E-commerce" | "Corporate";
    url: string; // Live URL
    repo?: string;
    coverImage?: string;
    description: string;
    fullDescription?: string;
    tags: string[];
    color: string;
    year?: string;
    client?: string;
    role?: string;
    problem?: string;
    solution?: string;
    responsibilities?: string[];
    keyImplementation?: string[];
}

export const projects: Project[] = [
    {
        id: "zenfia-store",
        title: "Zenfia Store",
        category: "E-commerce",
        url: "https://www.zenfia.online",
        repo: "https://github.com/msaimraz",
        coverImage: "/assets/projects/zenfia.png",
        description: "Design-forward e-commerce store for curated stickers, bookmarks, crochets, and 3D-printed artifacts.",
        fullDescription: "A modern, aesthetic-first online store for Zenfia — a Varanasi-based lifestyle brand selling curated stickers, bookmarks, crochets, and 3D-printed collectibles. The store pairs a playful, Gen-Z brand voice with a fast, headless commerce experience.",
        tags: ["Next.js", "React", "Tailwind", "Cloudflare R2"],
        color: "from-pink-500 to-rose-500",
        year: "2026",
        client: "Zenfia",
        role: "Full-Stack Developer",
        problem: "Zenfia needed an online presence that felt as crafted as its products — fast, mobile-first, and easy to browse across very different product lines, without a heavy, slow storefront platform.",
        solution: "Built a headless storefront with a clean catalog, category filtering, and a new-arrivals showcase, serving media from Cloudflare R2 for snappy global loads and a polished, brand-aligned experience.",
        responsibilities: [
            "Responsive storefront development",
            "Category & product filtering",
            "Gallery & new-arrivals UI",
            "Social and asset integrations",
        ],
        keyImplementation: [
            "Headless commerce architecture for speed",
            "Cloudflare R2 asset delivery & optimization",
            "Reusable, brand-themed UI component system",
        ],
    },
    {
        id: "wind-deflectors",
        title: "Wind-Deflectors",
        category: "E-commerce",
        url: "https://wind-deflectors.com",
        repo: "https://github.com/msaimraz",
        coverImage: "/assets/projects/wind-deflectors.png",
        description: "Tailor-made wind deflectors store for convertibles — 28 brands and 100+ models across the US & Canada.",
        fullDescription: "An e-commerce storefront for Wind-Deflectors, a specialist retailer of custom-made wind deflectors for convertible cars. Shoppers find the exact fit for their vehicle across 28 brands and 100+ models, with installation guides and global support.",
        tags: ["PrestaShop", "PHP", "JavaScript", "SEO"],
        color: "from-sky-500 to-indigo-500",
        year: "2024",
        client: "Wind-Deflectors",
        role: "E-commerce Developer",
        problem: "Customers needed to quickly find the one deflector that fits their exact convertible model out of a huge, branched catalog — without friction or guesswork.",
        solution: "Built a clear brand → model navigation over a PrestaShop catalog, with installation videos, transparent pricing, and conversion-focused product pages for the US & Canadian markets.",
        responsibilities: [
            "Storefront theming & customization",
            "Brand / model catalog navigation",
            "Conversion-focused product pages",
            "On-page SEO & performance",
        ],
        keyImplementation: [
            "Scalable catalog across 28 brands & 100+ models",
            "Installation video integration per model",
            "Optimized product templates for conversions",
        ],
    },
    {
        id: "sap-stock-platform",
        title: "SAP Stock Agent Platform",
        category: "Enterprise",
        url: "https://sap.bydansam.com",
        repo: "https://github.com/msaimraz",
        coverImage: "/assets/projects/sap.png",
        description: "Secure stock management platform with role-based access, real-time dashboards, and SAP integration.",
        fullDescription: "A robust enterprise portal designed for stock agents to interact with SAP Business ByDesign. This platform serves as a critical bridge between stock agents and the core ERP system, facilitating real-time data exchange and inventory management.",
        tags: ["Next.js", "Supabase", "SAP API", "Tailwind"],
        color: "from-blue-600 to-cyan-500",
        year: "2026",
        client: "Finance Partners",
        role: "Frontend Lead",
        problem: "Stock agents relied on manual, disjointed processes to access inventory data, leading to delays and data discrepancies.",
        solution: "Engineered a secure Next.js portal interfacing directly with SAP APIs, providing real-time dashboards for inventory tracking.",
        responsibilities: [
            "Responsive frontend development",
            "Authentication & RBAC flows",
            "Interactive Dashboard UI",
            "Complex API integrations"
        ],
        keyImplementation: [
            "Real-time data synchronization with SAP",
            "Optimized state management for large datasets",
            "Custom reusable UI component library"
        ]
    },
    {
        id: "itnnovator",
        title: "Itnnovator Agency",
        category: "Corporate",
        url: "https://itnnovator.com",
        coverImage: "/assets/projects/itnnovator.png",
        repo: "https://github.com/msaimraz",
        description: "High-performance agency platform featuring advanced motion design and headless architecture.",
        fullDescription: "A high-performance corporate website for Itnnovator, a forward-thinking technology agency. Built with a focus on speed, interactivity, and modern design principles.",
        tags: ["React", "Framer Motion", "Next.js", "Tailwind"],
        color: "from-purple-500 to-indigo-500",
        year: "2025",
        client: "Itnnovator",
        role: "Lead Developer",
        problem: "The client needed a digital presence that reflected their innovative approach, requiring high-end animations without sacrificing performance.",
        solution: "Developed a headless Next.js site using Framer Motion for cinematic transitions and optimized asset delivery.",
        responsibilities: [
            "Advanced motion architecture",
            "Headless CMS integration",
            "SEO & Performance optimization",
            "Responsive design system"
        ],
        keyImplementation: [
            "Custom smooth scroll implementation",
            "Dynamic asset loading strategy",
            "Reusable animation utility components"
        ]
    },
    {
        id: "ed-school",
        title: "ED School LMS",
        category: "Enterprise",
        url: "https://edschool.pk",
        repo: "https://github.com/msaimraz",
        coverImage: "/assets/projects/ED-School.png",
        description: "Comprehensive Learning Management System automating academic workflows and student data management.",
        fullDescription: "A comprehensive LMS and ERP for the Engineers & Doctors School. This platform digitizes the entire academic lifecycle, from enrollment to automated result generation.",
        tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
        color: "from-green-500 to-emerald-500",
        year: "2026",
        client: "ED Schools",
        role: "Full Stack Developer",
        problem: "Paper-based administrative processes were causing significant overhead and frequent errors in record keeping.",
        solution: "Built a centralized, role-based management system automating attendance, grades, and report card generation.",
        responsibilities: [
            "End-to-end system architecture",
            "Database design & optimization",
            "Admin & Teacher dashboards",
            "Automated report generation"
        ],
        keyImplementation: [
            "Complex role-based access control (RBAC)",
            "Automated PDF generation for report cards",
            "Real-time student progress tracking"
        ]
    },
    // {
    //     id: "smart-dental-compliance",
    //     title: "Smart Dental SaaS",
    //     category: "Web App",
    //     url: "https://smartdentalcompliance.com",
    //     coverImage: "/assets/projects/smart-dental-compliance.png",
    //     description: "UK-based SaaS platform for dental compliance, HR, and audit management.",
    //     fullDescription: "A specialized SaaS application for the UK dental sector, helping practices manage CQC compliance, audits, and HR tasks.",
    //     tags: ["React", "Node.js", "SaaS", "AWS"],
    //     color: "from-teal-500 to-green-500",
    //     year: "2023",
    //     client: "Smart Dental Compliance",
    //     role: "Frontend Developer",
    //     problem: "Dental practices struggled with manual compliance tracking, risking regulatory fines and operational friction.",
    //     solution: "Developed an automated dashboard with compliance checklists, document management, and digital audit trails.",
    //     responsibilities: [
    //         "Dashboard UI/UX development",
    //         "Complex form state management",
    //         "Document management system",
    //         "Compliance reporting tools"
    //     ],
    //     keyImplementation: [
    //         "Custom audit trail tracking",
    //         "Secure file upload & storage",
    //         "Interactive compliance checklists"
    //     ]
    // },
    {
        id: "ethletia",
        title: "Ethletia Store",
        category: "E-commerce",
        url: "https://ethletia.com",
        coverImage: "/assets/projects/Ethletia.png",
        description: "Mobile-first e-commerce storefront for a premium fitness brand.",
        fullDescription: "A direct-to-consumer e-commerce storefront for Ethletia. Focused on high conversion and seamless mobile experience.",
        tags: ["HTML", "CSS", "JavaScript", "PHP"],
        color: "from-orange-500 to-red-500",
        year: "2025",
        client: "Ethletia",
        role: "Frontend Developer",
        problem: "The client required a high-converting storefront with a premium feel that stood out in the fitness market.",
        solution: "Hand-built a custom, mobile-first storefront in HTML, CSS, JavaScript, and PHP — no page-builder — with optimized product pages and a streamlined checkout flow.",
        responsibilities: [
            "Custom storefront development (HTML/CSS/JS/PHP)",
            "Mobile-first UI implementation",
            "Conversion rate optimization (CRO)",
            "Speed & Core Web Vitals audit"
        ],
        keyImplementation: [
            "Custom product filtering system",
            "Advanced cart drawer interaction",
            "Hand-coded, reusable section architecture"
        ]
    },
    // {
    //     id: "colgate",
    //     title: "Colgate Regional",
    //     category: "Corporate",
    //     url: "https://colgate.com",
    //     coverImage: "/assets/projects/colgate-regional.png",
    //     description: "Localized digital presence for a global brand, adhering to strict design systems.",
    //     fullDescription: "Contributed to the regional web presence of Colgate Palmolive, ensuring alignment with global brand standards.",
    //     tags: ["React", "Global Design System", "i18n"],
    //     color: "from-red-600 to-red-500",
    //     year: "2023",
    //     client: "Colgate Palmolive",
    //     role: "Frontend Developer",
    //     problem: "The client needed to implement localized campaigns while strictly following a complex global design system.",
    //     solution: "Translated global design guidelines into pixel-perfect React components, ensuring brand consistency across regions.",
    //     responsibilities: [
    //         "Design system implementation",
    //         "Cross-browser compatibility",
    //         "Regional campaign development",
    //         "Accessibility (A11y) audits"
    //     ],
    //     keyImplementation: [
    //         "Reusable component library integration",
    //         "Performance-tuned asset delivery",
    //         "High-fidelity UI implementation"
    //     ]
    // }
    {
        id: "digibase",
        title: "DigiBase",
        category: "Corporate",
        url: "https://thedigibase.vercel.app/",
        coverImage: "/assets/projects/DigiBase.png",
        description: "Agency website for The DigiBase showcasing strategy, web and mobile development, and portfolio work.",
        fullDescription: "Corporate website for The DigiBase, a digital marketing and development agency. Features service overviews covering website development, mobile app development, product photography, and community management alongside a filterable portfolio and client inquiry section.",
        tags: ["Next.js", "React", "CSS", "Isotope"],
        color: "from-violet-500 to-fuchsia-500",
        client: "The DigiBase",
    },
    {
        id: "roger-edwards",
        title: "Roger Edwards",
        category: "Corporate",
        url: "https://roger-edwards.vercel.app/",
        coverImage: "/assets/projects/roger-edwards.png",
        description: "Classic Mercedes-Benz specialist website for Roger Edwards Motors covering service, restoration, parts, and sales.",
        fullDescription: "Website for Roger Edwards Motors, a classic Mercedes-Benz specialist established in 1978. Organizes dedicated sections for servicing (1955–2001 models), full mechanical and cosmetic restoration, OEM and NLA parts sourcing, vehicle sales, enclosed transport, company history, and workshop location.",
        tags: ["Next.js", "React", "SCSS"],
        color: "from-amber-400 to-orange-500",
        client: "Roger Edwards Motors",
    },
    {
        id: "royenix",
        title: "Royenix",
        category: "Corporate",
        url: "https://royenix.vercel.app/",
        coverImage: "/assets/projects/Royenix.png",
        description: "Corporate website for Royenix Contracting and Transporting in Doha, Qatar, highlighting scaffolding and delivery services.",
        fullDescription: "Multi-section corporate website for Royenix Contracting and Transporting, based in Doha, Qatar. Presents core scaffolding and delivery service offerings, featured project highlights, client testimonials, and contact details with multilingual support.",
        tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        color: "from-emerald-400 to-teal-500",
        client: "Royenix",
    },
];
