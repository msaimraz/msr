"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "framer-motion";

export default function SmoothScroll({
    children,
}: {
    children: React.ReactNode;
}) {
    const reduceMotion = useReducedMotion();

    // `reducedMotion="user"` makes every Framer animation respect the OS
    // setting (transforms/opacity render at their final state instantly).
    return (
        <MotionConfig reducedMotion="user">
            {reduceMotion ? (
                // Skip Lenis inertia entirely — use native scroll.
                children
            ) : (
                <ReactLenis
                    root
                    options={{
                        lerp: 0.1,
                        duration: 1.2,
                        smoothWheel: true,
                        touchMultiplier: 1.5,
                    }}
                >
                    {children}
                </ReactLenis>
            )}
        </MotionConfig>
    );
}
