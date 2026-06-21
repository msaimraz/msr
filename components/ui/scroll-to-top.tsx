"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";

const R = 28; // ring radius within the 64×64 viewBox
const CIRC = 2 * Math.PI * R;

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
    const dashOffset = useTransform(progress, (p) => CIRC * (1 - p));

    useEffect(() => {
        const toggle = () => setIsVisible(window.scrollY > 400);
        window.addEventListener("scroll", toggle);
        toggle();
        return () => window.removeEventListener("scroll", toggle);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.6, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.6, y: 16 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    aria-label="Scroll to top"
                    className="group fixed bottom-8 right-8 z-50 flex h-14 w-14 items-center justify-center"
                >
                    {/* Scroll-progress ring */}
                    <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 64 64">
                        <circle cx="32" cy="32" r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2.5" />
                        <motion.circle
                            cx="32"
                            cy="32"
                            r={R}
                            fill="none"
                            stroke="url(#scrollGrad)"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeDasharray={CIRC}
                            style={{ strokeDashoffset: dashOffset }}
                        />
                        <defs>
                            <linearGradient id="scrollGrad" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="var(--color-brand-purple)" />
                                <stop offset="100%" stopColor="var(--color-brand-cyan)" />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Glass core */}
                    <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white shadow-lg backdrop-blur-md transition-colors duration-300 group-hover:bg-white group-hover:text-black">
                        <ArrowUp size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                    </span>
                </motion.button>
            )}
        </AnimatePresence>
    );
}
