"use client";

import { motion, type Variants } from "framer-motion";
import {
    ArrowRight, ArrowUpRight, MapPin, Github, Linkedin,
    Sparkles, Zap, Users, Briefcase, GraduationCap, Compass, Cpu, Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/ui/aurora-background";
import Magnetic from "@/components/ui/magnetic";
import { Clock } from "@/components/layout/Footer";
import CTA from "@/components/home/CTA";
import Image from "next/image";
import Link from "next/link";

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] },
    }),
};

const primaryStack = ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5 / CSS3"];
const secondaryStack = ["REST APIs", "Figma", "Framer Motion", "Git & GitHub", "Node.js", "PostgreSQL"];

const values = [
    { icon: Sparkles, title: "Figma to code", desc: "Translating design files into accurate, responsive interfaces with consistent spacing, typography, and layout hierarchy." },
    { icon: Zap, title: "Maintainable components", desc: "Structuring React and TypeScript UI into modular, reusable components that stay readable and easy to extend." },
    { icon: Users, title: "Usability & API integration", desc: "Connecting frontend views to REST APIs with reliable states, responsive behavior across viewports, and technical SEO awareness." },
];

const experience = [
    { period: "Nov 2022 — Present", role: "Frontend Developer", org: "Interactive Media", desc: "Contributing to 10+ production web applications for international client projects — including Colgate Palmolive, Smart Dental, and SharkSpeed — covering Figma-to-code UI, responsive layouts, and REST API integration." },
    { period: "2023 — Present", role: "Freelance Frontend Developer", org: "Upwork", desc: "Building responsive React.js and Next.js interfaces, custom websites, and dashboard applications for international clients." },
];

const education = [
    { period: "2022 — Present", role: "BS Software Engineering", org: "Virtual University of Pakistan", desc: "Undergraduate studies covering software engineering principles, algorithms, data structures, and web application development." },
    { period: "2022", role: "Web & App Development — MERN", org: "Saylani Mass IT Training", desc: "Practical training across React, Node.js, Express, and MongoDB." },
    { period: "2021", role: "Frontend Web Development", org: "ConsulNet Corporation", desc: "Foundations in HTML5, CSS3, JavaScript, and responsive web design." },
];

const interests = [
    { icon: Sparkles, title: "UI craft & motion", desc: "Paying close attention to spacing, visual hierarchy, and thoughtful micro-interactions." },
    { icon: Compass, title: "React & Next.js", desc: "Keeping up with modern React patterns, App Router workflows, and frontend architecture." },
    { icon: Eye, title: "Responsive usability", desc: "Making sure layouts feel natural and accessible across desktop, tablet, and mobile screens." },
    { icon: Cpu, title: "Software foundations", desc: "Strengthening core computer science and engineering fundamentals alongside my BS degree." },
];

interface Accent {
    text: string;
    iconBox: string;
    border: string;
    glow: string;
    bar: string;
}

// purple → blue → cyan → pink, reused across the page for color + rhythm.
const accents: Accent[] = [
    { text: "text-purple-300", iconBox: "border-purple-500/25 bg-purple-500/10", border: "hover:border-purple-500/40", glow: "group-hover:shadow-[0_0_45px_-14px_var(--color-brand-purple)]", bar: "bg-purple-500" },
    { text: "text-blue-300", iconBox: "border-blue-500/25 bg-blue-500/10", border: "hover:border-blue-500/40", glow: "group-hover:shadow-[0_0_45px_-14px_var(--color-brand-blue)]", bar: "bg-blue-500" },
    { text: "text-cyan-300", iconBox: "border-cyan-400/25 bg-cyan-500/10", border: "hover:border-cyan-400/40", glow: "group-hover:shadow-[0_0_45px_-14px_var(--color-brand-cyan)]", bar: "bg-cyan-400" },
    { text: "text-pink-300", iconBox: "border-pink-500/25 bg-pink-500/10", border: "hover:border-pink-500/40", glow: "group-hover:shadow-[0_0_45px_-14px_var(--color-brand-pink)]", bar: "bg-pink-500" },
];

interface Entry { period: string; role: string; org: string; desc: string; }

function EntryCard({ entry, index, accent }: { entry: Entry; index: number; accent: Accent }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 pl-6 transition-all duration-300 ${accent.border} ${accent.glow}`}
        >
            <span className={`absolute inset-y-0 left-0 w-1 ${accent.bar}`} />
            <span className={`font-mono text-xs tracking-wide ${accent.text}`}>{entry.period}</span>
            <h4 className="mt-2 text-lg font-bold text-white">{entry.role}</h4>
            <p className="text-sm text-neutral-500">{entry.org}</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">{entry.desc}</p>
        </motion.div>
    );
}

function Card({ className = "", index = 0, children }: { className?: string; index?: number; children: React.ReactNode }) {
    return (
        <motion.div
            custom={index}
            variants={cardVariants}
            className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-white/20 ${className}`}
        >
            {children}
        </motion.div>
    );
}

// Syntax token colors (VS Code-ish palette).
const k = "text-[#c586c0]";   // keyword
const v = "text-[#4fc1ff]";   // variable
const t = "text-[#4ec9b0]";   // type
const p = "text-[#9cdcfe]";   // property
const s = "text-[#ce9178]";   // string
const c = "text-[#6a9955]";   // comment
const d = "text-neutral-600"; // punctuation

function CodeLine({ n, children }: { n: number; children: React.ReactNode }) {
    return (
        <div className="flex gap-4">
            <span className="w-4 select-none text-right text-neutral-700">{n}</span>
            <span className="flex-1">{children}</span>
        </div>
    );
}

/** Syntax-highlighted identity card — the engineer signature. */
function CodeCard() {
    return (
        <div className="relative">
            <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[32px] bg-gradient-to-br from-brand-purple/20 via-brand-blue/10 to-brand-cyan/15 blur-2xl" />
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0f] shadow-2xl">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                    <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                    <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                    <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                    <span className="ml-3 font-mono text-xs text-neutral-500">saim.ts</span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed md:text-sm">
                    <code className="text-neutral-300">
                        <CodeLine n={1}><span className={c}>{"// frontend UI, React.js & Next.js"}</span></CodeLine>
                        <CodeLine n={2}><span className={k}>const</span> <span className={v}>saim</span><span className={d}>:</span> <span className={t}>FrontendDeveloper</span> <span className={d}>=</span> <span className={d}>{"{"}</span></CodeLine>
                        <CodeLine n={3}>{"  "}<span className={p}>role</span><span className={d}>:</span> <span className={s}>&quot;Frontend Developer&quot;</span><span className={d}>,</span></CodeLine>
                        <CodeLine n={4}>{"  "}<span className={p}>experience</span><span className={d}>:</span> <span className={s}>&quot;3+ years&quot;</span><span className={d}>,</span></CodeLine>
                        <CodeLine n={5}>{"  "}<span className={p}>primary</span><span className={d}>:</span> <span className={d}>[</span><span className={s}>&quot;React.js&quot;</span><span className={d}>,</span> <span className={s}>&quot;Next.js&quot;</span><span className={d}>,</span> <span className={s}>&quot;TS&quot;</span><span className={d}>]</span><span className={d}>,</span></CodeLine>
                        <CodeLine n={6}>{"  "}<span className={p}>focus</span><span className={d}>:</span> <span className={s}>&quot;Figma to code &amp; REST APIs&quot;</span><span className={d}>,</span></CodeLine>
                        <CodeLine n={7}>{"  "}<span className={p}>status</span><span className={d}>:</span> <span className={s}>&quot;available&quot;</span><span className={d}>,</span></CodeLine>
                        <CodeLine n={8}><span className={d}>{"}"}</span><span className={d}>;</span></CodeLine>
                    </code>
                </pre>
            </div>
        </div>
    );
}

export default function AboutPage() {
    return (
        <div className="relative overflow-hidden bg-black">
            {/* Page-wide aurora depth (keeps it from feeling flat/dark) */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute left-[-12rem] top-[26%] h-[40rem] w-[40rem] rounded-full bg-brand-purple/10 blur-[150px]" />
                <div className="absolute right-[-12rem] top-[50%] h-[40rem] w-[40rem] rounded-full bg-brand-blue/10 blur-[150px]" />
                <div className="absolute left-1/3 top-[76%] h-[34rem] w-[34rem] rounded-full bg-brand-cyan/[0.08] blur-[150px]" />
            </div>

            {/* Hero: statement + code identity */}
            <section className="relative overflow-hidden pb-24 pt-40">
                <AuroraBackground interactive={false} />
                <div className="container relative z-10 mx-auto grid items-center gap-14 px-6 lg:grid-cols-2">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora"
                        >
                            About Me
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                            className="mt-4 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white md:text-6xl"
                        >
                            Frontend Developer crafting
                            <span className="text-aurora">responsive</span> web interfaces.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                            className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400"
                        >
                            I&apos;m Muhammad Saim Raza — a Frontend Developer with 3+ years of
                            experience building production web applications with
                            <span className="text-white">React.js</span> and
                            <span className="text-white">Next.js</span>. Currently at
                            <span className="text-white">Interactive Media</span>, I&apos;ve
                            contributed to 10+ production projects for international clients,
                            specializing in Figma-to-code implementation, reusable components,
                            responsive UI, and REST API integration.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                            className="mt-8 flex flex-wrap gap-4"
                        >
                            <Magnetic>
                                <Link href="/contact">
                                    <Button as="div" size="lg" className="group cursor-pointer rounded-full px-8">
                                        Get in touch
                                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </Button>
                                </Link>
                            </Magnetic>
                            {/* <Magnetic>
                                <a href="/Muhammad_Saim_Raza_Frontend_Developer.pdf" target="_blank" rel="noopener noreferrer">
                                    <Button as="div" variant="secondary" size="lg" className="cursor-pointer rounded-full border-white/10 bg-white/5 px-8 backdrop-blur-xl hover:bg-white/10">
                                        Résumé <ArrowUpRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </a>
                            </Magnetic> */}
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30, rotate: 1 }}
                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <CodeCard />
                    </motion.div>
                </div>
            </section>

            {/* Bento snapshot */}
            <section className="container mx-auto px-6 pb-28">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid grid-cols-2 gap-4 lg:auto-rows-[minmax(13.5rem,auto)] lg:grid-cols-4"
                >
                    {/* Portrait */}
                    <Card index={0} className="col-span-2 min-h-[20rem] p-0 lg:col-span-1 lg:row-span-2 lg:min-h-0">
                        <Image
                            src="/assets/suit.webp"
                            alt="Muhammad Saim Raza"
                            fill
                            sizes="(min-width: 1024px) 300px, 92vw"
                            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-6">
                            <p className="font-display text-xl font-bold text-white">Muhammad Saim Raza</p>
                            <p className="text-sm text-neutral-400">Frontend Developer</p>
                        </div>
                    </Card>

                    {/* Currently */}
                    <Card index={1} className="col-span-2 flex flex-col justify-between border-purple-500/20 bg-gradient-to-br from-purple-500/15 to-transparent">
                        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-neutral-400">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                            </span>
                            Currently
                        </span>
                        <p className="text-xl font-medium leading-snug text-white">
                            Frontend Developer at Interactive Media &amp; freelance UI work for international clients.
                        </p>
                    </Card>

                    {/* Stats */}
                    <Card index={2} className="flex flex-col justify-center gap-3">
                        <div>
                            <p className="font-display text-4xl font-bold text-white">10<span className="text-aurora">+</span></p>
                            <p className="text-xs uppercase tracking-wider text-neutral-500">Production web apps</p>
                        </div>
                        <div className="h-px w-full bg-white/10" />
                        <div>
                            <p className="font-display text-4xl font-bold text-white">3<span className="text-aurora">+</span></p>
                            <p className="text-xs uppercase tracking-wider text-neutral-500">Years experience</p>
                        </div>
                    </Card>

                    {/* Location + time */}
                    <Card index={3} className="flex flex-col justify-between">
                        <MapPin className="h-5 w-5 text-cyan-300" />
                        <div>
                            <p className="font-medium text-white">Karachi, Pakistan · Remote</p>
                            <p className="text-sm text-neutral-500"><Clock /></p>
                        </div>
                    </Card>

                    {/* Stack */}
                    <Card index={4} className="col-span-2 flex flex-col justify-between gap-4">
                        <div className="space-y-2.5">
                            <p className="text-xs uppercase tracking-wider text-neutral-400">Primary stack</p>
                            <div className="flex flex-wrap gap-2">
                                {primaryStack.map((t) => (
                                    <span key={t} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <p className="text-[11px] uppercase tracking-wider text-neutral-500">Secondary &amp; supporting</p>
                            <div className="flex flex-wrap gap-1.5">
                                {secondaryStack.map((t) => (
                                    <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-neutral-400">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </Card>

                    {/* Socials */}
                    <Card index={5} className="flex flex-col justify-between">
                        <p className="text-xs uppercase tracking-wider text-neutral-500">Find me on</p>
                        <div className="flex gap-3">
                            <a href="https://github.com/msaimraz" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-neutral-400 transition-colors hover:border-white/30 hover:text-white"><Github size={18} /></a>
                            <a href="https://linkedin.com/in/m-saim-raza" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-neutral-400 transition-colors hover:border-white/30 hover:text-white"><Linkedin size={18} /></a>
                            <a href="https://upwork.com/freelancers/msaimraz" target="_blank" rel="noopener noreferrer" aria-label="Upwork" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-sm font-bold text-neutral-400 transition-colors hover:border-white/30 hover:text-white">Up</a>
                        </div>
                    </Card>

                    {/* Availability CTA */}
                    <Card index={6} className="col-span-2 flex items-center justify-between gap-4 lg:col-span-2">
                        <p className="text-lg font-medium text-white">Have something to build?</p>
                        <Link href="/contact" className="group/link inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-105">
                            Let&apos;s talk
                            <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                        </Link>
                    </Card>
                </motion.div>
            </section>

            {/* Approach to development */}
            <section className="container mx-auto px-6 pb-28">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">Development approach</span>
                <h2 className="mb-12 mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
                    How I build interfaces
                </h2>
                <div className="grid gap-6 md:grid-cols-3">
                    {values.map((v, i) => (
                        <motion.div
                            key={v.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="mb-5 flex items-center gap-4">
                                <span className={`font-mono text-sm ${accents[i % accents.length].text}`}>{String(i + 1).padStart(2, "0")}</span>
                                <span className="h-px flex-1 bg-white/10" />
                                <span className={`flex h-9 w-9 items-center justify-center rounded-lg border ${accents[i % accents.length].iconBox} ${accents[i % accents.length].text}`}>
                                    <v.icon className="h-4 w-4" />
                                </span>
                            </div>
                            <h3 className="mb-2 font-display text-2xl font-bold text-white">{v.title}</h3>
                            <p className="leading-relaxed text-neutral-400">{v.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Experience & Education */}
            <section className="container mx-auto px-6 pb-28">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">Background</span>
                <h2 className="mb-12 mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
                    Experience &amp; education
                </h2>
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <h3 className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                            <Briefcase className="h-4 w-4" /> Experience
                        </h3>
                        <div className="space-y-3">
                            {experience.map((entry, i) => (
                                <EntryCard key={entry.role} entry={entry} index={i} accent={accents[i % accents.length]} />
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                            <GraduationCap className="h-4 w-4" /> Education
                        </h3>
                        <div className="space-y-3">
                            {education.map((entry, i) => (
                                <EntryCard key={entry.role} entry={entry} index={i} accent={accents[(i + 2) % accents.length]} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Beyond the code */}
            <section className="container mx-auto px-6 pb-28">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">Beyond the code</span>
                <h2 className="mb-12 mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
                    What keeps me curious
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {interests.map((item, i) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.45, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                            className={`group rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 ${accents[i % accents.length].border} ${accents[i % accents.length].glow}`}
                        >
                            <span className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${accents[i % accents.length].iconBox} ${accents[i % accents.length].text}`}>
                                <item.icon className="h-5 w-5" />
                            </span>
                            <h3 className="mb-2 text-lg font-bold text-white">{item.title}</h3>
                            <p className="text-sm leading-relaxed text-neutral-400">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Closing CTA — shared with home for a consistent finish */}
            <CTA />
        </div>
    );
}
