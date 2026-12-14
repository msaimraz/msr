"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Magnetic from "@/components/ui/magnetic";
import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";

export default function CTA() {
    return (
        <section id="cta" className="relative z-10 px-6 py-20">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="container mx-auto"
            >
                <div className="relative flex flex-col items-center gap-8 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] px-8 py-10 text-center lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-12 lg:text-left">
                    {/* Contained aurora + grid */}
                    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                        <div className="absolute -top-1/2 left-1/4 h-[26rem] w-[26rem] rounded-full bg-brand-purple/25 blur-[110px] aurora-blob" />
                        <div className="absolute -bottom-1/2 right-1/4 h-[24rem] w-[24rem] rounded-full bg-brand-blue/20 blur-[110px] aurora-blob" style={{ animationDelay: "-8s" }} />
                        <div className="absolute inset-0 grid-pattern opacity-40" />
                    </div>

                    {/* Copy */}
                    <div className="max-w-xl">
                        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300 backdrop-blur-md">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                            </span>
                            Available for new projects
                        </span>
                        <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-white md:text-4xl">
                            Have a project <span className="text-aurora">in mind?</span>
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-neutral-300 md:text-lg">
                            Whether you&apos;re planning a new website, building a web application
                            or improving an existing interface, let&apos;s discuss how I can help.
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="flex shrink-0 flex-col items-center gap-3 lg:items-end">
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <Magnetic>
                                <Link href="/contact">
                                    <Button
                                        as="div"
                                        className="group h-14 cursor-pointer rounded-full bg-white px-8 text-base text-black shadow-[0_0_40px_-14px_rgba(255,255,255,0.6)] transition-all duration-300 hover:bg-white/90"
                                    >
                                        Start a Conversation
                                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </Button>
                                </Link>
                            </Magnetic>
                            <Magnetic>
                                <a href="mailto:mrmsaimraza@gmail.com">
                                    <Button
                                        as="div"
                                        variant="secondary"
                                        className="h-14 cursor-pointer rounded-full border-white/10 bg-white/5 px-8 text-base text-white backdrop-blur-xl hover:bg-white/10"
                                    >
                                        Email me
                                    </Button>
                                </a>
                            </Magnetic>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 lg:mt-1">
                            <Clock className="h-3.5 w-3.5 text-neutral-600" />
                            Usually replies within a day
                        </span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
