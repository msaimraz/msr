"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { useTilt } from "@/hooks/use-tilt";
import { cn } from "@/lib/utils";

const shot = (url: string) => `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1200`;

function ShowcaseRow({ project, index }: { project: Project; index: number }) {
    const { rotateX, rotateY, onMouseMove, onMouseLeave, enabled } = useTilt({ max: 5 });
    const even = index % 2 === 0;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
        >
            {/* Image */}
            <div
                className={cn("order-1", even ? "lg:order-1" : "lg:order-2")}
                style={{ perspective: 1200 }}
                onMouseMove={onMouseMove}
                onMouseLeave={onMouseLeave}
            >
                <Link href={`/projects/${project.id}`} className="block">
                    <motion.div
                        style={enabled ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
                        className="group relative aspect-[16/11] overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-2xl shadow-black/40"
                    >
                        {project.coverImage ? (
                            <Image
                                src={project.coverImage}
                                alt={project.title}
                                fill
                                sizes="(min-width: 1024px) 46vw, 92vw"
                                priority={index === 0}
                                className="scale-100 object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                        ) : (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                                src={shot(project.url)}
                                alt={project.title}
                                loading={index === 0 ? "eager" : "lazy"}
                                className="h-full w-full scale-100 object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        {/* accent glow on hover */}
                        <div className={cn("pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br", project.color)} style={{ mixBlendMode: "overlay" }} />
                        <span className="absolute left-5 top-5 font-mono text-5xl font-bold text-white/80 drop-shadow-lg">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                    </motion.div>
                </Link>
            </div>

            {/* Content */}
            <div className={cn("order-2", even ? "lg:order-2" : "lg:order-1")}>
                <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                    <span className={cn("bg-gradient-to-r bg-clip-text font-bold uppercase tracking-[0.2em] text-transparent", project.color)}>
                        {project.category}
                    </span>
                    <span
                        className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                            project.status === "In Progress"
                                ? "border-amber-400/30 bg-amber-400/10 text-amber-300"
                                : "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
                        )}
                    >
                        <span
                            className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                project.status === "In Progress" ? "bg-amber-400" : "bg-emerald-400"
                            )}
                        />
                        {project.status}
                    </span>
                    {project.year && <span className="text-neutral-600">·</span>}
                    {project.year && <span className="text-neutral-500">{project.year}</span>}
                </div>

                <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white lg:text-4xl">
                    {project.title}
                </h2>

                {(project.client || project.role) && (
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-neutral-500">
                        {project.client && <span><span className="text-white/40">Client</span> · {project.client}</span>}
                        {project.role && <span><span className="text-white/40">Role</span> · {project.role}</span>}
                    </div>
                )}

                <p className="mt-5 max-w-lg text-base leading-relaxed text-neutral-400">
                    {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link href={`/projects/${project.id}`} className="group inline-flex items-center gap-2 text-sm font-medium text-white">
                        <span className="border-b border-white/25 pb-0.5 transition-colors group-hover:border-white">Case study</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-sm font-medium text-neutral-400 transition-colors hover:text-white">
                        Live site
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                </div>
            </div>
        </motion.div>
    );
}

export default function ProjectsGrid() {
    const [filter, setFilter] = useState("All");
    const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
    const filtered = projects.filter((p) => filter === "All" || p.category === filter);
    const countFor = (cat: string) => (cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length);

    return (
        <div>
            {/* Filter tabs */}
            <div className="mb-16 flex flex-wrap gap-2.5">
                {categories.map((cat) => {
                    const active = filter === cat;
                    return (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={cn(
                                "relative rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300",
                                active
                                    ? "border-transparent text-black"
                                    : "border-white/10 bg-white/[0.03] text-white/60 backdrop-blur-sm hover:border-white/25 hover:text-white"
                            )}
                        >
                            {active && (
                                <motion.span
                                    layoutId="projectFilter"
                                    className="absolute inset-0 rounded-full bg-white shadow-[0_0_25px_-6px_rgba(255,255,255,0.5)]"
                                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10 flex items-center gap-2">
                                {cat}
                                <span className={cn("font-mono text-xs tabular-nums", active ? "text-black/40" : "text-white/30")}>
                                    {String(countFor(cat)).padStart(2, "0")}
                                </span>
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Showcase */}
            <motion.div layout className="space-y-24 lg:space-y-32">
                <AnimatePresence mode="popLayout">
                    {filtered.map((project, i) => (
                        <ShowcaseRow key={project.id} project={project} index={i} />
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
