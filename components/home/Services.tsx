"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";

interface Service {
    title: string;
    kicker: string;       // short right-aligned label shown on the collapsed row
    desc: string;
    deliverables: string[];
    tags: string[];
}

interface Accent {
    num: string;       // index number color when open
    barBorder: string; // left accent bar (border) when open
    check: string;     // deliverable marker color
}

// On-brand trio cycled across rows. Static classes only (Tailwind-safe).
const accents: Accent[] = [
    { num: "text-purple-300", barBorder: "border-purple-500", check: "bg-purple-400" },
    { num: "text-blue-300", barBorder: "border-blue-500", check: "bg-blue-400" },
    { num: "text-cyan-300", barBorder: "border-cyan-300", check: "bg-cyan-300" },
];

const services: Service[] = [
    {
        title: "Full-Stack Web Apps",
        kicker: "Architecture → Deployment",
        desc: "I take products from a blank repo to a deployed app — owning the architecture, data layer, APIs, and interface so everything ships as one coherent system instead of stitched-together parts.",
        deliverables: [
            "Architecture & data modeling",
            "Authentication & role-based access",
            "REST APIs & third-party integrations",
            "CI/CD & production deployment",
        ],
        tags: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "Vercel"],
    },
    {
        title: "Frontend Engineering",
        kicker: "Figma → Production",
        desc: "Translating design systems into pixel-perfect, accessible interfaces — with motion and micro-interactions that make a product feel considered rather than assembled.",
        deliverables: [
            "Design-system components",
            "Responsive & accessible UI",
            "Motion & micro-interactions",
            "Cross-browser QA",
        ],
        tags: ["React", "TypeScript", "Tailwind", "Framer Motion"],
    },
    {
        title: "Backend & APIs",
        kicker: "Logic & Integrations",
        desc: "The systems behind the interface — API design, authentication, and the business logic that connects a product to the services and ERPs it depends on, like SAP Business ByDesign.",
        deliverables: [
            "RESTful API design",
            "Auth & session handling",
            "Business logic & validation",
            "ERP / third-party integrations",
        ],
        tags: ["Node.js", "Express", "PHP", "REST"],
    },
    {
        title: "Database Design",
        kicker: "Modeling & Optimization",
        desc: "Relational data modeled to scale — schemas, migrations, and queries tuned for performance, with type-safe access so the data layer stays trustworthy as the product grows.",
        deliverables: [
            "Schema design & migrations",
            "Query optimization",
            "Type-safe data access",
            "Backups & integrity",
        ],
        tags: ["PostgreSQL", "MySQL", "Prisma", "Supabase"],
    },
    {
        title: "SaaS Dashboards",
        kicker: "Data & Realtime",
        desc: "Data-dense product surfaces that stay legible — real-time updates, role-based views, and the kind of state management that keeps complex dashboards fast and predictable.",
        deliverables: [
            "Data visualization",
            "Real-time updates",
            "Role-based access control",
            "Complex state management",
        ],
        tags: ["Charts", "RBAC", "Realtime", "Zustand"],
    },
    {
        title: "Performance & SEO",
        kicker: "Speed & Visibility",
        desc: "Fast and discoverable by default — Core Web Vitals, the right rendering strategy per page, and the technical SEO foundations that get a product found and keep it quick.",
        deliverables: [
            "Core Web Vitals tuning",
            "Rendering strategy (SSR / ISR)",
            "Caching & asset optimization",
            "Technical SEO",
        ],
        tags: ["Web Vitals", "SSR/ISR", "SEO", "Lighthouse"],
    },
];

function Row({ service, index, isOpen, onToggle }: {
    service: Service;
    index: number;
    isOpen: boolean;
    onToggle: () => void;
}) {
    const a = accents[index % accents.length];
    const panelId = `service-panel-${index}`;

    return (
        <div className="border-t border-white/10 last:border-b">
            <button
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group flex w-full items-center gap-5 py-7 text-left md:gap-8 md:py-8"
            >
                <span className={`font-mono text-sm tabular-nums transition-colors duration-300 ${isOpen ? a.num : "text-white/30 group-hover:text-white/60"}`}>
                    {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className={`flex-1 font-display text-2xl font-bold tracking-tight transition-all duration-300 md:text-4xl ${isOpen ? "text-white" : "text-white/45 group-hover:translate-x-1 group-hover:text-white"}`}>
                    {service.title}
                </h3>

                <span className="hidden text-sm text-neutral-500 lg:block">{service.kicker}</span>

                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 transition-all duration-300 ${isOpen ? "rotate-45 bg-white text-black" : "text-white/60 group-hover:border-white/40 group-hover:text-white"}`}>
                    <Plus size={16} />
                </span>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                    >
                        <div className={`mb-8 grid gap-8 border-l-2 pl-6 md:grid-cols-[1.1fr_1fr] md:pl-8 ${a.barBorder}`}>
                            <p className="max-w-xl text-base leading-relaxed text-neutral-300 md:text-lg">
                                {service.desc}
                            </p>

                            <div>
                                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                                    What&apos;s included
                                </p>
                                <ul className="grid gap-y-2.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                                    {service.deliverables.map((d) => (
                                        <li key={d} className="flex items-center gap-2.5 text-sm text-neutral-300">
                                            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${a.check}`} />
                                            {d}
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {service.tags.map((tag) => (
                                        <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function Services() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="services" className="relative z-10 py-32">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
                >
                    <div className="max-w-2xl">
                        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">
                            Services
                        </span>
                        <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
                            What I Do
                        </h2>
                    </div>
                    <p className="max-w-sm text-lg leading-relaxed text-neutral-400">
                        Full-stack, end to end — from database and API to a polished,
                        high-performance interface. Expand a service to see the detail.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                >
                    {services.map((service, i) => (
                        <Row
                            key={service.title}
                            service={service}
                            index={i}
                            isOpen={openIndex === i}
                            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
                        />
                    ))}
                </motion.div>

                <div className="mt-14">
                    <a
                        href="/contact"
                        className="group inline-flex items-center gap-2 text-lg font-medium text-white"
                    >
                        <span className="border-b border-white/20 pb-1 transition-colors group-hover:border-white">
                            Have a project in mind?
                        </span>
                        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                </div>
            </div>
        </section>
    );
}
