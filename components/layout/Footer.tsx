"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import Logo from "@/components/ui/logo";

export function Clock() {
    const [time, setTime] = useState<string | null>(null);

    useEffect(() => {
        const updateTime = () => {
            setTime(new Date().toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                timeZoneName: "short",
            }));
        };
        updateTime();
        const interval = setInterval(updateTime, 60000);
        return () => clearInterval(interval);
    }, []);

    if (!time) return <span className="opacity-0">Local time: --:--</span>;
    return <span>Local time · {time}</span>;
}

const sitemap = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
];

const socials = [
    { name: "GitHub", href: "https://github.com/msaimraz", icon: <Github size={18} /> },
    { name: "LinkedIn", href: "https://linkedin.com/in/m-saim-raza", icon: <Linkedin size={18} /> },
    { name: "Email", href: "mailto:mrmsaimraza@gmail.com", icon: <Mail size={18} /> },
    { name: "Upwork", href: "https://upwork.com/freelancers/msaimraz", icon: <span className="text-sm font-bold leading-none">Up</span> },
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative overflow-hidden bg-black">
            {/* Top gradient hairline */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

            {/* Atmospheric backdrop */}
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -bottom-56 left-1/2 h-[42rem] w-[80rem] -translate-x-1/2 rounded-full bg-brand-purple/20 blur-[150px]" />
                <div className="absolute bottom-0 left-[15%] h-[26rem] w-[26rem] rounded-full bg-brand-blue/15 blur-[130px]" />
                <div className="absolute bottom-0 right-[15%] h-[24rem] w-[24rem] rounded-full bg-brand-cyan/10 blur-[130px]" />
                <div className="absolute inset-0 grid-pattern opacity-30" />
            </div>

            <div className="container relative z-10 mx-auto px-6 pt-24">
                {/* Top */}
                <div className="grid gap-12 pb-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
                    {/* Brand */}
                    <div>
                        <Logo />
                        <p className="mt-5 max-w-xs text-base leading-relaxed text-neutral-400">
                            Frontend Developer crafting modern, responsive, and
                            production-ready web experiences with React.js and Next.js.
                        </p>
                        <div className="mt-6 flex gap-3">
                            {socials.map((s) => (
                                <a
                                    key={s.name}
                                    href={s.href}
                                    target={s.href.startsWith("http") ? "_blank" : undefined}
                                    rel="noopener noreferrer"
                                    aria-label={s.name}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-neutral-400 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Sitemap */}
                    <div className="flex flex-col gap-5">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">Sitemap</h3>
                        <nav className="flex flex-col gap-3">
                            {sitemap.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="group inline-flex w-max items-center text-base text-white/60 transition-colors hover:text-white"
                                >
                                    <span className="mr-0 h-px w-0 bg-gradient-to-r from-brand-purple to-brand-cyan transition-all duration-300 group-hover:mr-3 group-hover:w-5" />
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Get in touch */}
                    <div className="flex flex-col gap-5">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">Get in touch</h3>
                        <a href="mailto:mrmsaimraza@gmail.com" className="w-max text-base text-white/80 transition-colors hover:text-white">
                            mrmsaimraza@gmail.com
                        </a>
                        <span className="inline-flex items-center gap-2 text-sm text-neutral-400">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                            </span>
                            Available for new projects
                        </span>
                        <span className="text-sm text-neutral-500">Remote · Worldwide</span>
                    </div>
                </div>

                {/* Signature wordmark */}
                <div className="relative">
                    <motion.span
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        aria-hidden
                        style={{
                            backgroundImage:
                                "linear-gradient(170deg, rgba(255,255,255,0.55) 0%, rgba(168,85,247,0.4) 42%, rgba(34,211,238,0.18) 72%, transparent 100%)",
                        }}
                        className="block select-none whitespace-nowrap bg-clip-text text-center font-display text-[16vw] font-bold leading-[0.85] tracking-tighter text-transparent [-webkit-text-fill-color:transparent]"
                    >
                        Saim Raza
                    </motion.span>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 py-8 text-xs text-neutral-600 md:flex-row">
                    <p>&copy; {currentYear} Muhammad Saim Raza. All rights reserved.</p>
                    <div className="flex items-center gap-5">
                        <span className="hidden sm:inline">Built with Next.js &amp; Tailwind</span>
                        <span className="hidden h-1 w-1 rounded-full bg-neutral-800 sm:block" />
                        <Clock />
                    </div>
                </div>
            </div>
        </footer>
    );
}
