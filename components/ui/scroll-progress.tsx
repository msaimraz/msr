"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { ANNOUNCEMENT_HEIGHT } from "@/components/layout/AnnouncementBar";

/**
 * Thin top-of-page progress bar tracking document scroll.
 * Pure transform (scaleX) — GPU-friendly. Honors reduced motion via
 * the global CSS safety net (the spring just settles instantly).
 */
export function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <motion.div
            aria-hidden
            style={{ scaleX, top: ANNOUNCEMENT_HEIGHT }}
            className="fixed left-0 top-9 z-[60] h-0.5 w-full origin-left bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan"
        />
    );
}
