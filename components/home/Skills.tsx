"use client";

import { motion, type Variants } from "framer-motion";
import {
    Code2, Database, Layout, Globe, Server,
    Workflow, FileCode, Boxes, Wind, Zap, GitBranch, Triangle,
} from "lucide-react";

interface Tech {
    name: string;
    icon: React.ReactNode;
}

interface Category {
    label: string;
    blurb: string;
    accent: string; // css color
    glow: string; // tailwind shadow color utility
    border: string; // tailwind hover border util
    icon: React.ReactNode;
    techs: Tech[];
}

const categories: Category[] = [
    {
        label: "Frontend",
        blurb: "Fast, accessible interfaces.",
        accent: "var(--color-brand-blue)",
        glow: "group-hover:shadow-[0_0_40px_-12px_var(--color-brand-blue)]",
        border: "group-hover:border-blue-500/40",
        icon: <Layout size={20} />,
        techs: [
            { name: "React", icon: <Layout size={16} /> },
            { name: "Next.js", icon: <Globe size={16} /> },
            { name: "TypeScript", icon: <Code2 size={16} /> },
            { name: "JavaScript", icon: <FileCode size={16} /> },
            { name: "Tailwind CSS", icon: <Wind size={16} /> },
            { name: "Framer Motion", icon: <Zap size={16} /> },
        ],
    },
    {
        label: "Backend & APIs",
        blurb: "The logic and services behind the UI.",
        accent: "var(--color-brand-cyan)",
        glow: "group-hover:shadow-[0_0_40px_-12px_var(--color-brand-cyan)]",
        border: "group-hover:border-cyan-400/40",
        icon: <Server size={20} />,
        techs: [
            { name: "Node.js", icon: <Server size={16} /> },
            { name: "Express", icon: <Server size={16} /> },
            { name: "PHP", icon: <FileCode size={16} /> },
            { name: "REST APIs", icon: <Globe size={16} /> },
            { name: "Prisma", icon: <Boxes size={16} /> },
            { name: "Supabase", icon: <Database size={16} /> },
        ],
    },
    {
        label: "Database & DevOps",
        blurb: "Data, deployment, and automation.",
        accent: "var(--color-brand-purple)",
        glow: "group-hover:shadow-[0_0_40px_-12px_var(--color-brand-purple)]",
        border: "group-hover:border-purple-500/40",
        icon: <Database size={20} />,
        techs: [
            { name: "PostgreSQL", icon: <Database size={16} /> },
            { name: "MySQL", icon: <Database size={16} /> },
            { name: "Vercel", icon: <Triangle size={16} /> },
            { name: "Git & GitHub", icon: <GitBranch size={16} /> },
            { name: "n8n", icon: <Workflow size={16} /> },
            { name: "Postman", icon: <Globe size={16} /> },
        ],
    },
];

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 },
    }),
};

function CategoryCard({ category, index }: { category: Category; index: number }) {
    return (
        <motion.div
            custom={index}
            variants={cardVariants}
            className="group relative"
        >
            <div
                className={`relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-md transition-all duration-500 ${category.border} ${category.glow}`}
            >
                {/* accent wash */}
                <div
                    className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
                    style={{ background: category.accent }}
                />

                <div className="relative z-10">
                    <div className="mb-5 flex items-center gap-3">
                        <span
                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-black/40"
                            style={{ color: category.accent }}
                        >
                            {category.icon}
                        </span>
                        <div>
                            <h3 className="font-display text-lg font-bold text-white">{category.label}</h3>
                            <p className="text-xs text-neutral-400">{category.blurb}</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {category.techs.map((tech) => (
                            <span
                                key={tech.name}
                                className="group/pill flex items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-neutral-300 transition-colors duration-300 hover:border-white/30 hover:text-white"
                            >
                                <span className="text-neutral-500 transition-colors group-hover/pill:text-white">
                                    {tech.icon}
                                </span>
                                {tech.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default function Skills() {
    return (
        <section id="skills" className="relative z-10 overflow-hidden py-32">
            <div className="container mx-auto px-6">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="mx-auto mb-16 max-w-2xl text-center"
                >
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">
                        Technical Toolkit
                    </span>
                    <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
                        The technologies behind the interfaces
                    </h2>
                    <p className="mt-4 text-lg leading-relaxed text-neutral-400">
                        Primary frontend technologies alongside the backend, database, and
                        deployment tools I work with across web projects.
                    </p>
                </motion.div>

                {/* Category grid */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                >
                    {categories.map((category, index) => (
                        <CategoryCard key={category.label} category={category} index={index} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
