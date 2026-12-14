"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Loader2, Send, Mail, MapPin, MessageCircle, Copy, Check, Github, Linkedin, Clock3, FileText, PhoneCall } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import Magnetic from "@/components/ui/magnetic";
import { Clock } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";
import FAQ from "@/components/contact/FAQ";

const EMAIL = "mrmsaimraza@gmail.com";
const projectTypes = ["Web App", "Website", "SaaS Dashboard", "E-commerce", "Other"];
const timelines = ["ASAP", "1 month", "2–3 months", "Flexible"];

const steps = [
    { icon: Clock3, title: "I reply within 24h", desc: "You'll hear back from me — usually the same day — to confirm I've got your message." },
    { icon: PhoneCall, title: "A quick discovery chat", desc: "We hop on a short call to align on goals, scope, and what success looks like." },
    { icon: FileText, title: "Proposal & timeline", desc: "You get a clear plan, milestones, and a quote — no surprises, no obligation." },
];

const clients = ["Colgate Palmolive", "Smart Dental (UK)", "SharkSpeed (SE)", "ED Schools", "Itnnovator", "Ethletia"];

const socials = [
    { icon: <Github size={18} />, url: "https://github.com/msaimraz", label: "GitHub" },
    { icon: <Linkedin size={18} />, url: "https://linkedin.com/in/m-saim-raza", label: "LinkedIn" },
    { icon: <span className="text-sm font-bold">Up</span>, url: "https://upwork.com/freelancers/msaimraz", label: "Upwork" },
];

function ChipGroup({ label, name, options, value, onChange }: {
    label: string;
    name: string;
    options: string[];
    value: string;
    onChange: (v: string) => void;
}) {
    return (
        <div className="space-y-2.5">
            <span className="text-sm font-medium text-neutral-400">{label}</span>
            <div className="flex flex-wrap gap-2 mt-4">
                {options.map((opt) => (
                    <button
                        key={opt}
                        type="button"
                        aria-pressed={value === opt}
                        onClick={() => onChange(value === opt ? "" : opt)}
                        className={cn(
                            "rounded-full border px-4 py-2 text-sm transition-colors",
                            value === opt
                                ? "border-transparent bg-white text-black"
                                : "border-white/10 bg-white/[0.03] text-white/60 hover:border-white/25 hover:text-white"
                        )}
                    >
                        {opt}
                    </button>
                ))}
            </div>
            <input type="hidden" name={name} value={value} />
        </div>
    );
}

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [projectType, setProjectType] = useState("Web App");
    const [timeline, setTimeline] = useState("");
    const [copied, setCopied] = useState(false);

    const copyEmail = () => {
        navigator.clipboard?.writeText(EMAIL);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isSubmitting) return;

        setIsSubmitting(true);
        setErrorMessage(null);

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch("/api/contact/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: String(formData.get("name") || ""),
                    email: String(formData.get("email") || ""),
                    company: String(formData.get("company") || ""),
                    whatsapp: String(formData.get("whatsapp") || ""),
                    projectType: String(formData.get("project_type") || ""),
                    timeline: String(formData.get("timeline") || ""),
                    message: String(formData.get("message") || ""),
                    website: String(formData.get("website") || ""),
                }),
            });

            const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

            if (response.ok && data?.ok) {
                form.reset();
                setProjectType("Web App");
                setTimeline("");
                setIsSubmitted(true);
            } else {
                setErrorMessage(data?.error || "Something went wrong. Please try again.");
            }
        } catch {
            setErrorMessage("Network error. Please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="relative overflow-hidden bg-black">
            <section className="relative pt-40">
                <AuroraBackground interactive={false} />

                <div className="container relative z-10 mx-auto grid gap-12 px-6 pb-28 lg:grid-cols-2 lg:gap-16">
                    {/* Left — info */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">Contact</span>
                        <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-7xl">
                            Let&apos;s build <br /> something <span className="text-aurora">great</span>.
                        </h1>
                        <p className="mt-6 max-w-md text-lg leading-relaxed text-neutral-400">
                            Have a project in mind or just want to talk shop? I&apos;m available
                            for freelance work and open to full-time roles.
                        </p>

                        {/* Status row */}
                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-neutral-400">
                            <span className="inline-flex items-center gap-2">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                                </span>
                                Available for new projects
                            </span>
                            <span className="text-neutral-600">·</span>
                            <span>Replies in ~24h</span>
                        </div>

                        {/* Contact methods */}
                        <div className="mt-10 space-y-3">
                            <button
                                onClick={copyEmail}
                                className="group flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-left transition-colors hover:border-white/25"
                            >
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-purple-300">
                                    <Mail size={18} />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block text-xs uppercase tracking-wider text-neutral-500">Email</span>
                                    <span className="block truncate text-white">{EMAIL}</span>
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400 transition-colors group-hover:text-white">
                                    {copied ? <><Check size={14} className="text-green-400" /> Copied</> : <><Copy size={14} /> Copy</>}
                                </span>
                            </button>

                            <a href="https://wa.me/923228604563" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-green-500/30">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 text-green-400">
                                    <MessageCircle size={18} />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block text-xs uppercase tracking-wider text-neutral-500">WhatsApp</span>
                                    <span className="block text-white">Chat with me directly</span>
                                </span>
                                <span className="text-xs text-neutral-400 transition-colors group-hover:text-white">Open →</span>
                            </a>

                            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-cyan-300">
                                    <MapPin size={18} />
                                </span>
                                <span>
                                    <span className="block text-xs uppercase tracking-wider text-neutral-500">Location</span>
                                    <span className="block text-white">Karachi, Pakistan · <Clock /></span>
                                </span>
                            </div>
                        </div>

                        {/* Socials */}
                        <div className="mt-8 flex gap-3">
                            {socials.map((s) => (
                                <Magnetic key={s.label}>
                                    <a
                                        href={s.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={s.label}
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
                                    >
                                        {s.icon}
                                    </a>
                                </Magnetic>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right — form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="relative"
                    >
                        <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[32px] bg-gradient-to-br from-brand-purple/20 via-brand-blue/10 to-brand-cyan/15 blur-2xl" />
                        <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl md:p-10">
                            <AnimatePresence mode="wait">
                                {isSubmitted ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="py-16 text-center"
                                    >
                                        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-green-500/30 bg-green-500/15 text-green-400">
                                            <Check size={36} />
                                        </div>
                                        <h2 className="mb-2 font-display text-3xl font-bold text-white">Message sent!</h2>
                                        <p className="text-neutral-400">Thanks for reaching out — I&apos;ll reply within 24 hours.</p>
                                        <Button variant="outline" className="mt-8 rounded-full" onClick={() => { setErrorMessage(null); setIsSubmitted(false); }}>
                                            Send another
                                        </Button>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onSubmit={handleSubmit}
                                        className="space-y-6"
                                    >
                                        <div className="grid gap-6 sm:grid-cols-2">
                                            <div className="space-y-2">
                                                <label htmlFor="name" className="text-sm font-medium text-neutral-400">Name</label>
                                                <input id="name" type="text" name="name" required placeholder="John Doe"
                                                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-white outline-none transition-all placeholder:text-neutral-600 focus:border-purple-500/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-purple-500/20 mt-4" />
                                            </div>
                                            <div className="space-y-2">
                                                <label htmlFor="email" className="text-sm font-medium text-neutral-400">Email</label>
                                                <input id="email" type="email" name="email" required placeholder="john@example.com"
                                                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-white outline-none transition-all placeholder:text-neutral-600 focus:border-purple-500/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-purple-500/20 mt-4" />
                                            </div>
                                        </div>

                                        <div className="grid gap-6 sm:grid-cols-2">
                                            <div className="space-y-2">
                                                <label htmlFor="company" className="text-sm font-medium text-neutral-400">Company <span className="text-neutral-600">(optional)</span></label>
                                                <input id="company" type="text" name="company" placeholder="Acme Inc."
                                                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-white outline-none transition-all placeholder:text-neutral-600 focus:border-purple-500/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-purple-500/20 mt-4" />
                                            </div>
                                            <div className="space-y-2">
                                                <label htmlFor="whatsapp" className="text-sm font-medium text-neutral-400">WhatsApp <span className="text-neutral-600">(optional)</span></label>
                                                <input id="whatsapp" type="text" name="whatsapp" placeholder="@username or number"
                                                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-white outline-none transition-all placeholder:text-neutral-600 focus:border-purple-500/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-purple-500/20 mt-4" />
                                            </div>
                                        </div>

                                        <ChipGroup label="What do you need?" name="project_type" options={projectTypes} value={projectType} onChange={setProjectType} />
                                        <ChipGroup label="Timeline" name="timeline" options={timelines} value={timeline} onChange={setTimeline} />

                                        <div className="hidden" aria-hidden="true">
                                            <label htmlFor="website">Website</label>
                                            <input id="website" type="text" name="website" tabIndex={-1} autoComplete="off" />
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="message" className="text-sm font-medium text-neutral-400">Project details</label>
                                            <textarea id="message" name="message" required rows={5} placeholder="Tell me about your project — goals, scope, and anything else I should know..."
                                                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-white outline-none transition-all placeholder:text-neutral-600 focus:border-purple-500/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-purple-500/20 mt-4" />
                                        </div>

                                        {errorMessage && (
                                            <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                                                {errorMessage}
                                            </p>
                                        )}

                                        <Magnetic>
                                            <Button type="submit" disabled={isSubmitting}
                                                className="h-14 w-full rounded-full bg-white text-base text-black shadow-[0_0_40px_-12px_rgba(255,255,255,0.6)] hover:bg-white/90">
                                                {isSubmitting ? (
                                                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending…</>
                                                ) : (
                                                    <>Send message <Send className="ml-2 h-5 w-5" /></>
                                                )}
                                            </Button>
                                        </Magnetic>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* What happens next */}
            <section className="container mx-auto px-6 pb-28">
                <div className="mb-14">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">What happens next</span>
                    <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
                        After you hit send
                    </h2>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7 transition-colors duration-300 hover:border-white/20"
                        >
                            <span className="pointer-events-none absolute -right-1 -top-4 font-display text-8xl font-bold text-white/[0.035]">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <div className="relative z-10">
                                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-purple-300 transition-transform duration-300 group-hover:scale-110">
                                    <step.icon className="h-5 w-5" />
                                </span>
                                <h3 className="mb-2 text-lg font-bold text-white">{step.title}</h3>
                                <p className="text-sm leading-relaxed text-neutral-400">{step.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Trusted by */}
            <section className="container mx-auto px-6 pb-28">
                <p className="mb-8 text-center text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
                    Trusted by teams &amp; brands
                </p>
                <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
                    {clients.map((c, i) => (
                        <motion.span
                            key={c}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.06 }}
                            className="font-display text-xl font-bold text-white/30 transition-colors hover:text-white/70 md:text-2xl"
                        >
                            {c}
                        </motion.span>
                    ))}
                </div>
            </section>

            <FAQ />
        </div>
    );
}
