"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export function CustomCursor() {
    const reduceMotion = useReducedMotion();
    const [isHovering, setIsHovering] = useState(false);
    const [isDown, setIsDown] = useState(false);

    // Raw pointer position.
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);

    // Dot follows almost instantly; ring trails behind for the premium lag.
    const dotX = useSpring(x, { stiffness: 1400, damping: 60 });
    const dotY = useSpring(y, { stiffness: 1400, damping: 60 });
    const ringX = useSpring(x, { stiffness: 250, damping: 28 });
    const ringY = useSpring(y, { stiffness: 250, damping: 28 });

    useEffect(() => {
        if (reduceMotion) return;
        if (!window.matchMedia("(pointer: fine)").matches) return;

        const move = (e: MouseEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
        };
        const over = (e: MouseEvent) => {
            const t = e.target as HTMLElement;
            setIsHovering(
                t.tagName === "BUTTON" ||
                t.tagName === "A" ||
                !!t.closest("button") ||
                !!t.closest("a") ||
                t.classList.contains("cursor-interaction")
            );
        };
        const down = () => setIsDown(true);
        const up = () => setIsDown(false);

        window.addEventListener("mousemove", move);
        window.addEventListener("mouseover", over);
        window.addEventListener("mousedown", down);
        window.addEventListener("mouseup", up);
        return () => {
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mouseover", over);
            window.removeEventListener("mousedown", down);
            window.removeEventListener("mouseup", up);
        };
    }, [x, y, reduceMotion]);

    if (reduceMotion) return null;

    return (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999] hidden mix-blend-difference md:block">
            {/* Trailing ring */}
            <motion.div
                className="fixed left-0 top-0"
                style={{ x: ringX, y: ringY }}
            >
                <motion.div
                    className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-white"
                    animate={{
                        width: isHovering ? 56 : 34,
                        height: isHovering ? 56 : 34,
                        opacity: isHovering ? 0.9 : 0.6,
                        backgroundColor: isHovering ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0)",
                        scale: isDown ? 0.8 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                />
            </motion.div>

            {/* Precise dot */}
            <motion.div
                className="fixed left-0 top-0"
                style={{ x: dotX, y: dotY }}
            >
                <motion.div
                    className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
                    animate={{
                        width: isHovering ? 6 : 7,
                        height: isHovering ? 6 : 7,
                        opacity: isHovering ? 0 : 1,
                        scale: isDown ? 1.6 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 500, damping: 28 }}
                />
            </motion.div>
        </div>
    );
}
