"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
    {
        question: "What services do you offer?",
        answer: "Frontend UI development with React.js, Next.js, JavaScript, and TypeScript — responsive web applications, Figma-to-code implementation, admin dashboards, e-commerce storefronts, and REST API integration.",
    },
    {
        question: "What is your typical project timeline?",
        answer: "It depends on scope. A corporate site is usually 2–4 weeks; a complex web app runs 4–8 weeks or more. You'll get a detailed schedule during the proposal phase.",
    },
    {
        question: "Do you offer post-launch support?",
        answer: "Yes — flexible support packages to keep your product secure, current, and performant after launch. We'll shape a plan that fits your needs.",
    },
    {
        question: "How do we handle payments?",
        answer: "Projects are split into milestones: a 40% deposit to start, 30% on design approval, and 30% before launch. I'm happy to discuss a structure that works for you.",
    },
];

export default function FAQ() {
    const [open, setOpen] = useState<number | null>(0);

    return (
        <section className="relative z-10 border-t border-white/5 py-32">
            <div className="container mx-auto max-w-4xl px-6">
                <div className="mb-14">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">FAQ</span>
                    <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
                        Good questions, answered
                    </h2>
                </div>

                <div>
                    {faqs.map((faq, index) => {
                        const isOpen = open === index;
                        return (
                            <div key={index} className="border-t border-white/10 last:border-b">
                                <button
                                    onClick={() => setOpen(isOpen ? null : index)}
                                    aria-expanded={isOpen}
                                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                                >
                                    <span className={cn("text-lg font-medium transition-colors md:text-xl", isOpen ? "text-white" : "text-white/70 group-hover:text-white")}>
                                        {faq.question}
                                    </span>
                                    <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300", isOpen ? "rotate-45 border-transparent bg-white text-black" : "border-white/15 text-white/60 group-hover:border-white/40 group-hover:text-white")}>
                                        <Plus size={16} />
                                    </span>
                                </button>
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <p className="max-w-2xl pb-6 leading-relaxed text-neutral-400">{faq.answer}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>

                <p className="mt-10 text-neutral-500">
                    Still have a question?
                    <a href="mailto:mrmsaimraza@gmail.com" className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
                        Email me directly
                    </a>
                    .
                </p>
            </div>
        </section>
    );
}
