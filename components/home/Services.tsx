"use client";

import { useState } from "react";
import Link from "next/link";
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
        title: "Frontend Development",
        kicker: "React.js · Next.js · TypeScript",
        desc: "Building responsive and maintainable interfaces using React.js, Next.js and TypeScript.",
        deliverables: [
            "Reusable UI component architecture",
            "Responsive & accessible layouts",
            "Clean TypeScript interfaces",
            "Cross-browser compatibility",
        ],
        tags: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    },
    {
        title: "Figma to Code",
        kicker: "Design → Production",
        desc: "Translating design files into accurate, responsive and functional web experiences.",
        deliverables: [
            "Pixel-accurate layout implementation",
            "Design-system fidelity",
            "Fluid mobile-to-desktop breakpoints",
            "Interactive states & micro-interactions",
        ],
        tags: ["Figma", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"],
    },
    {
        title: "Web Applications & Dashboards",
        kicker: "Apps · Admin Panels · Forms",
        desc: "Developing interactive applications, admin panels, dynamic forms and dashboard interfaces.",
        deliverables: [
            "Admin panels & data tables",
            "Dynamic multi-step forms",
            "Role-based dashboard views",
            "Predictable client state flows",
        ],
        tags: ["Web Apps", "Dashboards", "RBAC UI", "Forms"],
    },
    {
        title: "API Integration & Optimization",
        kicker: "REST APIs · Usability · SEO",
        desc: "Connecting frontend applications with REST APIs and improving usability, responsiveness and technical SEO.",
        deliverables: [
            "REST API integration & error handling",
            "Usability & responsiveness improvements",
            "Core Web Vitals tuning",
            "Technical SEO foundations",
        ],
        tags: ["REST APIs", "Performance", "Web Vitals", "Technical SEO"],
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
                        Responsive interfaces, Figma-to-code builds, dashboards, and
                        API-connected web apps. Expand a service to see the detail.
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
                    <Link
                        href="/contact"
                        className="group inline-flex items-center gap-2 text-lg font-medium text-white"
                    >
                        <span className="border-b border-white/20 pb-1 transition-colors group-hover:border-white">
                            Have a project in mind?
                        </span>
                        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
