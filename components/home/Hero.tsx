"use client";

import { useEffect, useState } from "react";
import {
    motion,
    AnimatePresence,
    useReducedMotion,
    type Variants,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { AuroraBackground } from "@/components/ui/aurora-background";
import Magnetic from "@/components/ui/magnetic";
import { useTilt } from "@/hooks/use-tilt";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const ROLES = ["Frontend Engineer", "UI Engineer", "Product Engineer"];

const container: Variants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
};

const item: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 90, damping: 16 },
    },
};

function RotatingRole() {
    const reduceMotion = useReducedMotion();
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (reduceMotion) return;
        const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2600);
        return () => clearInterval(id);
    }, [reduceMotion]);

    return (
        <span className="relative inline-grid overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                    key={ROLES[index]}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                    className="text-aurora col-start-1 row-start-1 whitespace-nowrap font-display font-semibold"
                >
                    {ROLES[index]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}

export default function Hero() {
    // 3D tilt for the portrait card (shared hook)
    const { rotateX, rotateY, onMouseMove, onMouseLeave, enabled } = useTilt({ max: 10 });

    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
            <AuroraBackground />

            <div className="container relative z-10 mx-auto px-6">
                <div className="grid items-center gap-12 lg:grid-cols-2">
                    {/* Left Content */}
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="visible"
                        className="order-1 text-center lg:text-left"
                    >
                        {/* Animated availability badge */}
                        <motion.div variants={item} className="mb-6 inline-flex">
                            <span className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-neutral-300 backdrop-blur-md transition-colors hover:border-green-500/40">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                                </span>
                                Available for freelance &amp; select remote roles
                            </span>
                        </motion.div>

                        <motion.div
                            variants={item}
                            className="mb-4 flex items-center justify-center gap-2 text-base font-medium sm:text-lg lg:justify-start"
                        >
                            <span className="text-neutral-500">I&apos;m a</span>
                            <RotatingRole />
                        </motion.div>

                        <h1 className="mb-6 font-display text-[clamp(2.5rem,1.5rem+4vw,4.5rem)] font-bold leading-[1.04] tracking-tight text-white">
                            <motion.span variants={item} className="block">
                                Building <span className="text-aurora">scalable</span>
                            </motion.span>
                            <motion.span variants={item} className="block">
                                web applications.
                            </motion.span>
                        </h1>

                        <motion.p
                            variants={item}
                            className="mx-auto mb-10 max-w-lg text-lg leading-relaxed text-neutral-300 sm:text-xl lg:mx-0"
                        >
                            3+ years crafting responsive, production-ready interfaces for
                            startups, agencies, and international clients with{" "}
                            <span className="text-white">React &amp; Next.js</span>.
                        </motion.p>

                        <motion.div
                            variants={item}
                            className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"
                        >
                            <Magnetic>
                                <Link href="/projects">
                                    <Button
                                        as="div"
                                        size="lg"
                                        className="group relative overflow-hidden bg-white text-black transition-all duration-300 hover:bg-white/90"
                                    >
                                        <span className="relative z-10 flex items-center">
                                            View Projects
                                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                        </span>
                                        <motion.div
                                            className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                                            initial={{ x: "-100%" }}
                                            whileHover={{ x: "100%" }}
                                            transition={{ duration: 0.6 }}
                                        />
                                    </Button>
                                </Link>
                            </Magnetic>
                            <Magnetic>
                                <Link href="/contact">
                                    <Button
                                        as="div"
                                        variant="secondary"
                                        size="lg"
                                        className="border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10"
                                    >
                                        Let&apos;s Work Together
                                    </Button>
                                </Link>
                            </Magnetic>
                        </motion.div>

                        <motion.div
                            variants={item}
                            className="mt-12 flex items-center justify-center gap-6 text-neutral-500 lg:justify-start"
                        >
                            <a href="https://github.com/msaimraz" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                                <Github size={24} />
                            </a>
                            <a href="https://linkedin.com/in/m-saim-raza" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                                <Linkedin size={24} />
                            </a>
                            <a href="https://upwork.com/freelancers/msaimraz" target="_blank" rel="noopener noreferrer" className="text-lg font-bold transition-colors hover:text-white">
                                Up
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Right portrait (3D tilt) */}
                    <div
                        className="relative order-2 flex justify-center"
                        style={{ perspective: 1000 }}
                        onMouseMove={onMouseMove}
                        onMouseLeave={onMouseLeave}
                    >
                        <motion.div
                            style={enabled ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="relative h-[360px] w-[290px] rounded-[30px] border border-white/10 bg-neutral-900 shadow-2xl sm:h-[450px] sm:w-[350px] md:h-[550px] md:w-[450px]"
                        >
                            <div className="absolute inset-0 overflow-hidden rounded-[30px]" style={{ transform: "translateZ(20px)" }}>
                                <Image src="/assets/office.jpg" alt="Muhammad Saim Raza" fill className="object-cover" priority />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            </div>

                            <motion.div
                                style={{ transform: "translateZ(60px)" }}
                                className="absolute -right-10 top-10 rounded-2xl border border-white/10 bg-black/50 p-4 shadow-xl backdrop-blur-md"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                                    <span className="text-sm font-medium text-white">10+ Production Projects</span>
                                </div>
                            </motion.div>

                            <motion.div
                                style={{ transform: "translateZ(80px)" }}
                                className="absolute -left-10 bottom-20 rounded-2xl border border-white/10 bg-black/50 p-4 shadow-xl backdrop-blur-md"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">🌍</span>
                                    <div>
                                        <p className="text-xs text-neutral-400">Clients</p>
                                        <p className="text-sm font-bold text-white">International</p>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Scroll cue */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
            >
                <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                        className="h-1.5 w-1.5 rounded-full bg-white/70"
                    />
                </div>
            </motion.div>
        </section>
    );
}
