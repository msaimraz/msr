"use client";

import { motion, type Variants } from "framer-motion";
import { Compass, PenTool, Blocks, Rocket } from "lucide-react";

interface Step {
    title: string;
    desc: string;
    points: string[];
    icon: React.ReactNode;
}

interface Accent {
    text: string;
    iconBox: string;
    dot: string;
    border: string;
    bullet: string;
}

// purple → blue → cyan → pink across the four steps.
const accents: Accent[] = [
    { text: "text-purple-300", iconBox: "bg-purple-500/10 border-purple-500/25", dot: "bg-purple-400", border: "hover:border-purple-500/50", bullet: "bg-purple-400" },
    { text: "text-blue-300", iconBox: "bg-blue-500/10 border-blue-500/25", dot: "bg-blue-400", border: "hover:border-blue-500/50", bullet: "bg-blue-400" },
    { text: "text-cyan-300", iconBox: "bg-cyan-500/10 border-cyan-400/25", dot: "bg-cyan-300", border: "hover:border-cyan-400/50", bullet: "bg-cyan-300" },
    { text: "text-pink-300", iconBox: "bg-pink-500/10 border-pink-500/25", dot: "bg-pink-400", border: "hover:border-pink-500/50", bullet: "bg-pink-400" },
];

const steps: Step[] = [
    {
        title: "Discover & Scope",
        desc: "We align on goals, users, and constraints — then I map the problem and plan the architecture before a line of code is written.",
        points: ["Goals & requirements", "Scope & timeline", "Technical planning"],
        icon: <Compass />,
    },
    {
        title: "Design & Architect",
        desc: "I shape the data model, API surface, and interface structure into a clear, scalable blueprint to build against.",
        points: ["Data & API design", "UI / UX structure", "Component system"],
        icon: <PenTool />,
    },
    {
        title: "Build & Iterate",
        desc: "I build in tight loops with frequent previews, so you see working features early and often — no big-bang surprises.",
        points: ["Responsive UI & components", "API integration", "Continuous feedback"],
        icon: <Blocks />,
    },
    {
        title: "Launch & Optimize",
        desc: "I ship to production, tune performance and SEO, then monitor, fix, and keep improving after go-live.",
        points: ["Deployment & QA", "Performance & SEO", "Ongoing support"],
        icon: <Rocket />,
    },
];

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 },
    }),
};

export default function Process() {
    return (
        <section id="process" className="relative z-10 py-32">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
                >
                    <div className="max-w-2xl">
                        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">
                            How I Work
                        </span>
                        <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
                            From first call to launch
                        </h2>
                    </div>
                    <p className="max-w-sm text-lg leading-relaxed text-neutral-400">
                        A clear, low-friction process — so you always know what&apos;s
                        happening and what comes next.
                    </p>
                </motion.div>

                {/* Decorative rail (desktop) */}
                <div className="relative mb-8 hidden lg:block" aria-hidden>
                    <div className="absolute inset-x-[12.5%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-purple-500/40 via-cyan-400/40 to-pink-500/40" />
                    <div className="relative grid grid-cols-4">
                        {steps.map((_, i) => (
                            <div key={i} className="flex justify-center">
                                <span className={`h-3 w-3 rounded-full ring-4 ring-background ${accents[i].dot}`} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Step cards */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
                >
                    {steps.map((step, i) => {
                        const a = accents[i];
                        return (
                            <motion.div
                                key={step.title}
                                custom={i}
                                variants={cardVariants}
                                className={`group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 ${a.border}`}
                            >
                                {/* ghost number */}
                                <span className="pointer-events-none absolute -right-1 -top-4 font-display text-8xl font-bold text-white/[0.035]">
                                    {String(i + 1).padStart(2, "0")}
                                </span>

                                <div className="relative z-10">
                                    <div className="mb-5 flex items-center gap-3">
                                        <span className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${a.iconBox} ${a.text}`}>
                                            {step.icon}
                                        </span>
                                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">
                                            Step {String(i + 1).padStart(2, "0")}
                                        </span>
                                    </div>

                                    <h3 className="mb-2 font-display text-lg font-bold text-white">{step.title}</h3>
                                    <p className="mb-5 text-sm leading-relaxed text-neutral-400">{step.desc}</p>

                                    <ul className="space-y-2">
                                        {step.points.map((point) => (
                                            <li key={point} className="flex items-center gap-2.5 text-xs text-neutral-300">
                                                <span className={`h-1 w-1 shrink-0 rounded-full ${a.bullet}`} />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
