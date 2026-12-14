"use client";

import { motion, type Variants } from "framer-motion";
import { Briefcase, Layers, Globe } from "lucide-react";

const highlights = [
    {
        value: "3+",
        label: "3+ Years of Development Experience",
        icon: Briefcase,
        accent: "text-purple-300",
        iconBox: "border-purple-500/25 bg-purple-500/10",
        border: "hover:border-purple-500/40",
    },
    {
        value: "10+",
        label: "10+ Production Web Applications",
        icon: Layers,
        accent: "text-blue-300",
        iconBox: "border-blue-500/25 bg-blue-500/10",
        border: "hover:border-blue-500/40",
    },
    {
        value: "Global",
        label: "Experience with International Client Projects",
        icon: Globe,
        accent: "text-cyan-300",
        iconBox: "border-cyan-400/25 bg-cyan-500/10",
        border: "hover:border-cyan-400/40",
    },
];

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
    }),
};

export default function ExperienceHighlights() {
    return (
        <section id="highlights" className="relative z-10 py-16">
            <div className="container mx-auto px-6">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid gap-4 md:grid-cols-3"
                >
                    {highlights.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={item.label}
                                custom={i}
                                variants={itemVariants}
                                className={`group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors duration-300 ${item.border}`}
                            >
                                <span
                                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${item.iconBox} ${item.accent}`}
                                >
                                    <Icon size={20} />
                                </span>
                                <div className="min-w-0">
                                    <p className={`font-display text-2xl font-bold tracking-tight ${item.accent}`}>
                                        {item.value}
                                    </p>
                                    <p className="mt-0.5 text-sm leading-snug text-neutral-300">
                                        {item.label}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}

