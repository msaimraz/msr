"use client";

import {
    useMotionValue,
    useSpring,
    useTransform,
    useReducedMotion,
    type MotionValue,
} from "framer-motion";

interface TiltOptions {
    /** Max rotation in degrees at the card edges. */
    max?: number;
    stiffness?: number;
    damping?: number;
}

interface TiltReturn {
    rotateX: MotionValue<number>;
    rotateY: MotionValue<number>;
    /** Normalized pointer position (0–1) for glare/glow layers. */
    pointerX: MotionValue<number>;
    pointerY: MotionValue<number>;
    onMouseMove: (e: React.MouseEvent) => void;
    onMouseLeave: () => void;
    enabled: boolean;
}

/**
 * Pointer-tracked 3D tilt. GPU-friendly (rotate transforms only) and
 * disabled entirely under prefers-reduced-motion. Shared by Hero and cards.
 */
export function useTilt({ max = 8, stiffness = 300, damping = 30 }: TiltOptions = {}): TiltReturn {
    const reduceMotion = useReducedMotion();
    const enabled = !reduceMotion;

    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);

    const sx = useSpring(px, { stiffness, damping });
    const sy = useSpring(py, { stiffness, damping });

    const rotateY = useTransform(sx, [0, 1], [-max, max]);
    const rotateX = useTransform(sy, [0, 1], [max, -max]);

    const onMouseMove = (e: React.MouseEvent) => {
        if (!enabled) return;
        const rect = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - rect.left) / rect.width);
        py.set((e.clientY - rect.top) / rect.height);
    };

    const onMouseLeave = () => {
        px.set(0.5);
        py.set(0.5);
    };

    return { rotateX, rotateY, pointerX: sx, pointerY: sy, onMouseMove, onMouseLeave, enabled };
}
