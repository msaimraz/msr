"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";

const AUTOPLAY_MS = 5000;
const shot = (url: string) => `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1200`;

export default function FeaturedProjects() {
    const recent = projects.slice(0, 4);
    const reduceMotion = useReducedMotion();
    const [active, setActive] = useState(0);
    const project = recent[active];

    // Auto-advance; resets whenever `active` changes (manual click or tick).
    useEffect(() => {
        if (reduceMotion) return;
        const id = setTimeout(() => setActive((a) => (a + 1) % recent.length), AUTOPLAY_MS);
        return () => clearTimeout(id);
    }, [active, recent.length, reduceMotion]);

    return (
        <section id="work" className="relative z-10 py-32">
            <div className="container mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
                >
                    <div className="max-w-2xl">
                        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">
                            Portfolio
                        </span>
                        <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
                            Selected Work
                        </h2>
                    </div>
                    <p className="max-w-md text-lg leading-relaxed text-neutral-400">
                        A selection of web applications and digital experiences I&apos;ve
                        contributed to, focusing on thoughtful UI implementation,
                        functionality and responsive design.
                    </p>
                </motion.div>

                {/* Spotlight */}
                <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
                    {/* Details */}
                    <div className="order-2 lg:order-1">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -16 }}
                                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <div className="mb-5 flex flex-wrap items-center gap-3">
                                    <span className="font-mono text-sm text-white/40">
                                        {String(active + 1).padStart(2, "0")}
                                        <span className="text-white/20"> / {String(recent.length).padStart(2, "0")}</span>
                                    </span>
                                    <span className={`bg-gradient-to-r bg-clip-text text-xs font-bold uppercase tracking-[0.2em] text-transparent ${project.color}`}>
                                        {project.category}
                                    </span>
                                    {project.status === "In Progress" && (
                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                                            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                                            In Progress
                                        </span>
                                    )}
                                </div>

                                <h3 className="mb-5 font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
                                    {project.title}
                                </h3>

                                <p className="mb-6 max-w-md text-base leading-relaxed text-neutral-400">
                                    {project.description}
                                </p>

                                <div className="mb-7 flex flex-wrap gap-x-6 gap-y-2 text-xs text-neutral-500">
                                    {project.year && <span><span className="text-white/40">Year</span> · {project.year}</span>}
                                    {project.client && <span><span className="text-white/40">Client</span> · {project.client}</span>}
                                    {project.role && <span><span className="text-white/40">Role</span> · {project.role}</span>}
                                </div>

                                <div className="mb-8 flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-neutral-300">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                                    <Link href={`/projects/${project.id}`} className="group inline-flex items-center gap-2 text-sm font-medium text-white">
                                        <span className="border-b border-white/25 pb-0.5 transition-colors group-hover:border-white">Case study</span>
                                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-sm font-medium text-neutral-400 transition-colors hover:text-white">
                                        Live site
                                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                    </a>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Hero image (crossfade) */}
                    <div className="relative order-1 aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-2xl shadow-black/40 lg:order-2">
                        {recent.map((p, i) => (
                            <motion.div
                                key={p.id}
                                aria-hidden={active !== i}
                                initial={false}
                                animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.04 }}
                                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                className="absolute inset-0"
                            >
                                {p.coverImage ? (
                                    <Image
                                        src={p.coverImage}
                                        alt={p.title}
                                        fill
                                        sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, 92vw"
                                        loading="lazy"
                                        className="object-cover object-top"
                                    />
                                ) : (
                                    /* eslint-disable-next-line @next/next/no-img-element */
                                    <img
                                        src={shot(p.url)}
                                        alt={p.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover object-top"
                                    />
                                )}
                            </motion.div>
                        ))}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    </div>
                </div>

                {/* Thumbnail switcher */}
                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {recent.map((p, i) => {
                        const isActive = active === i;
                        return (
                            <button
                                key={p.id}
                                onClick={() => setActive(i)}
                                aria-label={`Show ${p.title}`}
                                aria-pressed={isActive}
                                className="group text-left"
                            >
                                <div className={`relative aspect-video overflow-hidden rounded-xl border transition-colors duration-300 ${isActive ? "border-white/40" : "border-white/10 hover:border-white/25"}`}>
                                    {p.coverImage ? (
                                        <Image
                                            src={p.coverImage}
                                            alt=""
                                            fill
                                            sizes="(min-width: 1280px) 280px, (min-width: 640px) 22vw, 45vw"
                                            loading="lazy"
                                            className="object-cover object-top"
                                        />
                                    ) : (
                                        /* eslint-disable-next-line @next/next/no-img-element */
                                        <img
                                            src={shot(p.url)}
                                            alt=""
                                            loading="lazy"
                                            className="h-full w-full object-cover object-top"
                                        />
                                    )}
                                    <div className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${isActive ? "opacity-0" : "opacity-60 group-hover:opacity-30"}`} />
                                </div>

                                {/* progress / indicator */}
                                <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                                    {isActive && (
                                        reduceMotion ? (
                                            <div className="h-full w-full bg-white" />
                                        ) : (
                                            <motion.div
                                                key={active}
                                                initial={{ width: "0%" }}
                                                animate={{ width: "100%" }}
                                                transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                                                className="h-full bg-gradient-to-r from-brand-purple to-brand-cyan"
                                            />
                                        )
                                    )}
                                </div>

                                <p className={`mt-2.5 truncate text-sm font-medium transition-colors duration-300 ${isActive ? "text-white" : "text-neutral-500 group-hover:text-neutral-300"}`}>
                                    {p.title}
                                </p>
                            </button>
                        );
                    })}
                </div>

                {/* View all */}
                <div className="mt-16 flex justify-center">
                    <Link href="/projects">
                        <Button variant="ghost" size="lg" className="rounded-full border border-white/10 px-8 py-6 text-lg text-white hover:bg-white/5">
                            Explore All Projects <ArrowUpRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
