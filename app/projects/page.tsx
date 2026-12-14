"use client";

import ProjectsGrid from "@/components/projects/ProjectsGrid";
import CTA from "@/components/home/CTA";
import { projects } from "@/lib/data";
import { motion } from "framer-motion";

export default function ProjectsPage() {
    const count = projects.length;
    const categories = new Set(projects.map((p) => p.category)).size;

    return (
        <div className="relative min-h-screen overflow-hidden pt-32">
            {/* Aurora + grid backdrop */}
            <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute -top-40 right-0 h-[40rem] w-[40rem] rounded-full bg-brand-purple/15 blur-[140px]" />
                <div className="absolute top-1/3 -left-40 h-[34rem] w-[34rem] rounded-full bg-brand-blue/12 blur-[140px]" />
                <div className="absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-brand-cyan/10 blur-[140px]" />
                <div className="absolute inset-0 grid-pattern opacity-30" />
            </div>

            <div className="container mx-auto px-6 pb-28">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end"
                >
                    <div className="max-w-2xl">
                        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">
                            Portfolio
                        </span>
                        <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-white md:text-7xl">
                            Selected Works
                        </h1>
                        <p className="mt-5 text-lg leading-relaxed text-neutral-400 md:text-xl">
                            A curated showcase of completed web applications and active client
                            builds — spanning e-commerce storefronts, dashboards, and corporate
                            experiences.
                        </p>
                    </div>

                    {/* Count chips */}
                    <div className="flex shrink-0 gap-3">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-center backdrop-blur-sm">
                            <p className="font-display text-3xl font-bold text-white">{count}+</p>
                            <p className="text-xs uppercase tracking-wider text-neutral-500">Projects</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-center backdrop-blur-sm">
                            <p className="font-display text-3xl font-bold text-white">{categories}</p>
                            <p className="text-xs uppercase tracking-wider text-neutral-500">Categories</p>
                        </div>
                    </div>
                </motion.div>

                <ProjectsGrid />
            </div>

            {/* Closing CTA */}
            <CTA />
        </div>
    );
}
