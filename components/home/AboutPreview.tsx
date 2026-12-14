"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Magnetic from "@/components/ui/magnetic";

const techPills = ["React.js", "Next.js", "JavaScript", "TypeScript", "Figma to Code", "REST APIs"];

export default function AboutPreview() {
    return (
        <section id="about" className="relative z-10 py-24">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="grid gap-10 rounded-3xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-md md:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16"
                >
                    <div>
                        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">
                            About Me
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
                            I&apos;m Muhammad Saim Raza, a
                            <span className="text-aurora"> Frontend Developer</span> focused on
                            building modern, responsive and user-friendly web experiences.
                        </h2>
                        <div className="mt-6 flex flex-wrap gap-2">
                            {techPills.map((pill) => (
                                <span
                                    key={pill}
                                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300"
                                >
                                    {pill}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-5">
                        <p className="text-base leading-relaxed text-neutral-300 md:text-lg">
                            With 3+ years of professional experience, I work primarily with React.js,
                            Next.js, JavaScript and TypeScript. My work involves translating Figma
                            designs into functional interfaces, developing reusable components,
                            integrating REST APIs and building responsive web applications.
                        </p>
                        <p className="text-base leading-relaxed text-neutral-400 md:text-lg">
                            I&apos;ve contributed to production projects across different industries,
                            working with international clients and collaborating on real-world
                            digital products.
                        </p>

                        <div className="pt-2">
                            <Magnetic>
                                <Link href="/about">
                                    <Button
                                        as="div"
                                        variant="secondary"
                                        size="lg"
                                        className="group cursor-pointer rounded-full border-white/10 bg-white/5 px-7 text-white backdrop-blur-xl hover:bg-white/10"
                                    >
                                        More About Me
                                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </Button>
                                </Link>
                            </Magnetic>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

