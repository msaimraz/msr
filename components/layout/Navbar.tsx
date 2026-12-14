"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu, X, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { useState, useRef } from "react";
import Magnetic from "@/components/ui/magnetic";
import Logo from "@/components/ui/logo";
import { ANNOUNCEMENT_HEIGHT } from "@/components/layout/AnnouncementBar";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
];

const socials = [
    { href: "https://github.com/msaimraz", icon: <Github size={18} />, label: "GitHub" },
    { href: "https://linkedin.com/in/m-saim-raza", icon: <Linkedin size={18} />, label: "LinkedIn" },
    { href: "mailto:mrmsaimraza@gmail.com", icon: <Mail size={18} />, label: "Email" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [hovered, setHovered] = useState<string | null>(null);

    const { scrollY } = useScroll();
    const lastY = useRef(0);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
        const diff = latest - lastY.current;
        if (!isOpen) {
            if (diff > 6 && latest > 200) setHidden(true);
            else if (diff < -6) setHidden(false);
        }
        lastY.current = latest;
    });

    return (
        <motion.header
            initial={{ y: 0 }}
            animate={{ y: hidden ? "-130%" : "0%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ top: ANNOUNCEMENT_HEIGHT }}
            className={cn(
                "fixed inset-x-0 top-9 z-50 transition-all duration-500",
                scrolled ? "border-b border-white/5 bg-black/50 py-3 backdrop-blur-xl" : "py-6"
            )}
        >
            <div className="container mx-auto flex items-center justify-between px-6">
                {/* Logo */}
                <Magnetic>
                    <Link href="/" className="group relative z-50">
                        <Logo />
                    </Link>
                </Magnetic>

                {/* Desktop */}
                <div className="hidden items-center gap-2 md:flex">
                    <nav onMouseLeave={() => setHovered(null)} className="flex items-center">
                        {navLinks.map((link) => {
                            const active = pathname === link.href;
                            const current = (hovered ?? pathname) === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onMouseEnter={() => setHovered(link.href)}
                                    className={cn(
                                        "relative px-4 py-2 text-sm font-medium transition-colors duration-300",
                                        active ? "text-white" : "text-white/60 hover:text-white"
                                    )}
                                >
                                    <span className="relative z-10">{link.name}</span>
                                    {current && (
                                        <motion.span
                                            layoutId="navUnderline"
                                            className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* CTA */}
                    <Magnetic>
                        <Link
                            href="/contact"
                            className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black shadow-[0_0_30px_-10px_rgba(255,255,255,0.6)] transition-colors hover:bg-white/90"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
                            </span>
                            Let&apos;s talk
                        </Link>
                    </Magnetic>
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden">
                    <Magnetic>
                        <button
                            className="relative z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white backdrop-blur-md"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label={isOpen ? "Close menu" : "Open menu"}
                        >
                            {isOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </Magnetic>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: "-100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "-100%" }}
                        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                        className="fixed inset-0 z-40 flex flex-col justify-center overflow-hidden bg-black/95 px-8 backdrop-blur-xl"
                    >
                        {/* aurora glow */}
                        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
                            <div className="absolute -top-20 left-1/4 h-80 w-80 rounded-full bg-brand-purple/20 blur-[120px]" />
                            <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-brand-blue/15 blur-[120px]" />
                        </div>

                        <nav className="flex flex-col gap-2">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 20 }}
                                    transition={{ delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="group flex items-baseline gap-4 py-2"
                                    >
                                        <span className="font-mono text-sm text-white/30">{String(i + 1).padStart(2, "0")}</span>
                                        <span className={cn(
                                            "font-display text-5xl font-bold tracking-tight transition-colors",
                                            pathname === link.href ? "text-aurora" : "text-white/80 group-hover:text-white"
                                        )}>
                                            {link.name}
                                        </span>
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: 0.45 }}
                            className="mt-12 flex flex-col gap-6"
                        >
                            <a href="mailto:mrmsaimraza@gmail.com" className="text-lg text-white/70 transition-colors hover:text-white">
                                mrmsaimraza@gmail.com
                            </a>
                            <div className="flex gap-3">
                                {socials.map((s) => (
                                    <a
                                        key={s.label}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={s.label}
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
                                    >
                                        {s.icon}
                                    </a>
                                ))}
                                <Link
                                    href="/contact"
                                    onClick={() => setIsOpen(false)}
                                    className="ml-auto inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black"
                                >
                                    Let&apos;s talk <ArrowUpRight size={16} />
                                </Link>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
