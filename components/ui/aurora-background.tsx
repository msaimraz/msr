"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AuroraBackgroundProps {
    /** Show the cursor-following radial glow (mouse devices only). */
    interactive?: boolean;
    /** Show the subtle animated grid overlay. */
    grid?: boolean;
    className?: string;
}

/**
 * Premium layered background:
 *  - aurora gradient "mesh" (3 drifting blurred blobs)
 *  - optional masked grid pattern
 *  - optional cursor-following light bloom
 * Only transform/opacity animate (GPU-friendly). Fully static under
 * prefers-reduced-motion via the global CSS safety net.
 */
export function AuroraBackground({
    interactive = true,
    grid = true,
    className,
}: AuroraBackgroundProps) {
    const reduceMotion = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);

    const glowX = useMotionValue(0);
    const glowY = useMotionValue(0);
    const x = useSpring(glowX, { stiffness: 150, damping: 30, mass: 0.4 });
    const y = useSpring(glowY, { stiffness: 150, damping: 30, mass: 0.4 });

    const handleMove = (e: React.MouseEvent) => {
        if (reduceMotion) return;
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        glowX.set(e.clientX - rect.left);
        glowY.set(e.clientY - rect.top);
    };

    return (
        <div
            ref={ref}
            onMouseMove={interactive ? handleMove : undefined}
            aria-hidden
            className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
        >
            {/* Aurora blobs */}
            <div className="absolute -top-1/4 left-1/4 h-[45rem] w-[45rem] -translate-x-1/2 rounded-full bg-brand-purple/30 blur-[110px] aurora-blob" />
            <div
                className="absolute top-1/4 right-0 h-[40rem] w-[40rem] translate-x-1/4 rounded-full bg-brand-blue/30 blur-[110px] aurora-blob"
                style={{ animationDelay: "-6s" }}
            />
            <div
                className="absolute -bottom-1/4 left-1/3 h-[38rem] w-[38rem] rounded-full bg-brand-cyan/20 blur-[110px] aurora-blob"
                style={{ animationDelay: "-12s" }}
            />

            {/* Grid */}
            {grid && (
                <div
                    className={cn(
                        "absolute inset-0 grid-pattern",
                        !reduceMotion && "grid-pattern--animated"
                    )}
                />
            )}

            {/* Cursor bloom */}
            {interactive && !reduceMotion && (
                <motion.div
                    style={{ x, y }}
                    className="absolute -left-64 -top-64 hidden h-128 w-128 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.12),transparent_60%)] md:block"
                />
            )}

            {/* Vignette to ground the section (soft — keeps the mesh visible) */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_40%,transparent_55%,var(--background)_100%)]" />
        </div>
    );
}
