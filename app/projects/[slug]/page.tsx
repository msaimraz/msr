import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Github, ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { projects } from "@/lib/data";
import CTA from "@/components/home/CTA";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const project = projects.find((p) => p.id === slug);
    if (!project) return { title: "Project Not Found" };
    return {
        title: `${project.title} | Muhammad Saim Raza`,
        description: project.description,
        alternates: {
            canonical: `/projects/${project.id}/`,
        },
        openGraph: {
            title: `${project.title} | Muhammad Saim Raza`,
            description: project.description,
            type: "article",
            url: `/projects/${project.id}/`,
            ...(project.coverImage ? { images: [project.coverImage] } : {}),
        },
    };
}

export async function generateStaticParams() {
    return projects.map((project) => ({ slug: project.id }));
}

const shot = (url: string) => `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1200`;

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = projects.find((p) => p.id === slug);
    if (!project) return notFound();

    const idx = projects.findIndex((p) => p.id === slug);
    const next = projects[(idx + 1) % projects.length];

    return (
        <div className="relative overflow-hidden bg-black">
            {/* Aurora backdrop */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -top-40 left-1/4 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-brand-purple/15 blur-[150px] aurora-blob" />
                <div className="absolute top-1/3 right-0 h-[36rem] w-[36rem] rounded-full bg-brand-blue/12 blur-[150px] aurora-blob" style={{ animationDelay: "-8s" }} />
                <div className="absolute bottom-1/4 left-1/4 h-[32rem] w-[32rem] rounded-full bg-brand-cyan/10 blur-[150px] aurora-blob" style={{ animationDelay: "-14s" }} />
                <div className="absolute inset-0 grid-pattern opacity-[0.25]" />
            </div>

            {/* Hero */}
            <section className="container mx-auto px-6 pt-32">
                <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white">
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to projects
                </Link>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <span className={cn("bg-gradient-to-r bg-clip-text text-sm font-bold uppercase tracking-[0.2em] text-transparent", project.color)}>
                        {project.category}
                    </span>
                    <span
                        className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-medium",
                            project.status === "In Progress"
                                ? "border-amber-400/30 bg-amber-400/10 text-amber-300"
                                : "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
                        )}
                    >
                        <span
                            className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                project.status === "In Progress" ? "bg-amber-400" : "bg-emerald-400"
                            )}
                        />
                        {project.status}
                    </span>
                    {project.year && <span className="text-neutral-600">·</span>}
                    {project.year && <span className="text-sm text-neutral-500">{project.year}</span>}
                </div>

                <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-7xl">
                    {project.title}
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400 md:text-xl">
                    {project.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                    {project.url && (
                        <a href={project.url} target="_blank" rel="noopener noreferrer">
                            <Button as="div" size="lg" className="cursor-pointer rounded-full px-7">
                                Live project <ExternalLink className="ml-2 h-4 w-4" />
                            </Button>
                        </a>
                    )}
                    {project.repo && (
                        <a href={project.repo} target="_blank" rel="noopener noreferrer">
                            <Button as="div" variant="secondary" size="lg" className="cursor-pointer rounded-full border-white/10 bg-white/5 px-7 backdrop-blur-xl hover:bg-white/10">
                                Source <Github className="ml-2 h-4 w-4" />
                            </Button>
                        </a>
                    )}
                </div>
            </section>

            {/* Cover image */}
            <section className="container mx-auto px-6 pt-16">
                <div className="relative">
                    <div className={cn("pointer-events-none absolute -inset-4 -z-10 rounded-[40px] bg-gradient-to-br opacity-30 blur-3xl", project.color)} />
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[28px] border border-white/10 bg-neutral-900 shadow-2xl shadow-black/50">
                        {project.coverImage ? (
                            <Image
                                src={project.coverImage}
                                alt={project.title}
                                fill
                                sizes="(min-width: 1280px) 1200px, 92vw"
                                priority
                                className="object-cover object-top"
                            />
                        ) : (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img src={shot(project.url)} alt={project.title} className="h-full w-full object-cover object-top" />
                        )}
                    </div>
                </div>
            </section>

            {/* Content + sidebar */}
            <section className="container mx-auto px-6 pt-24">
                <div className="grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-20">
                    {/* Main */}
                    <div className="space-y-16">
                        {project.fullDescription && (
                            <div>
                                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">Overview</h2>
                                <p className="mt-4 text-lg leading-relaxed text-neutral-300">{project.fullDescription}</p>
                            </div>
                        )}

                        {project.problem && (
                            <div>
                                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">The Challenge</h2>
                                <p className="mt-4 text-lg leading-relaxed text-neutral-400">{project.problem}</p>
                            </div>
                        )}

                        {project.solution && (
                            <div>
                                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">The Solution</h2>
                                <p className="mt-4 text-lg leading-relaxed text-neutral-400">{project.solution}</p>
                            </div>
                        )}

                        {project.responsibilities && project.responsibilities.length > 0 && (
                            <div>
                                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">My Contribution</h2>
                                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                                    {project.responsibilities.map((item) => (
                                        <li key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm leading-relaxed text-neutral-300">
                                            <span className={cn("mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gradient-to-br text-black", project.color)}>
                                                <Check className="h-3.5 w-3.5" />
                                            </span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {project.keyImplementation && project.keyImplementation.length > 0 && (
                            <div>
                                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">Technical Implementation</h2>
                                <div className="mt-5 space-y-3">
                                    {project.keyImplementation.map((item, i) => (
                                        <div key={item} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                                            <span className="font-mono text-sm text-white/30">{String(i + 1).padStart(2, "0")}</span>
                                            <p className="leading-relaxed text-neutral-300">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {project.keyFeatures && project.keyFeatures.length > 0 && (
                            <div>
                                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">Key Features</h2>
                                <ul className="mt-5 space-y-3">
                                    {project.keyFeatures.map((feature) => (
                                        <li key={feature} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm leading-relaxed text-neutral-300">
                                            <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br", project.color)} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {project.screenshots && project.screenshots.length > 0 && (
                            <div>
                                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora">Application Screenshots</h2>
                                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                                    {project.screenshots.map((shotItem) => (
                                        <figure key={shotItem.src} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900">
                                                <Image
                                                    src={shotItem.src}
                                                    alt={shotItem.alt}
                                                    fill
                                                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 45vw, 92vw"
                                                    loading="lazy"
                                                    className="object-cover object-top"
                                                />
                                            </div>
                                            {shotItem.caption && (
                                                <figcaption className="px-4 py-3 text-xs text-neutral-400">
                                                    {shotItem.caption}
                                                </figcaption>
                                            )}
                                        </figure>
                                    ))}
                                </div>
                            </div>
                        )}

                        {!project.fullDescription && !project.problem && (
                            <p className="text-lg leading-relaxed text-neutral-400">{project.description}</p>
                        )}
                    </div>

                    {/* Sidebar */}
                    <aside>
                        <div className="sticky top-28 space-y-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
                            <div>
                                <h3 className="mb-1.5 text-xs font-medium uppercase tracking-wider text-neutral-500">Status</h3>
                                <p className={cn("text-base font-semibold", project.status === "In Progress" ? "text-amber-300" : "text-emerald-300")}>
                                    {project.status}
                                </p>
                            </div>
                            {project.client && (
                                <div>
                                    <h3 className="mb-1.5 text-xs font-medium uppercase tracking-wider text-neutral-500">Client</h3>
                                    <p className="text-lg font-bold text-white">{project.client}</p>
                                </div>
                            )}
                            {project.role && (
                                <div>
                                    <h3 className="mb-1.5 text-xs font-medium uppercase tracking-wider text-neutral-500">Role</h3>
                                    <p className="text-lg font-bold text-white">{project.role}</p>
                                </div>
                            )}
                            {project.year && (
                                <div>
                                    <h3 className="mb-1.5 text-xs font-medium uppercase tracking-wider text-neutral-500">Year</h3>
                                    <p className="text-lg font-bold text-white">{project.year}</p>
                                </div>
                            )}

                            <div>
                                <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-neutral-500">Tech stack</h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {project.url && (
                                <a href={project.url} target="_blank" rel="noopener noreferrer" className="block">
                                    <Button as="div" className="h-12 w-full cursor-pointer rounded-full">
                                        Visit live site <ExternalLink className="ml-2 h-4 w-4" />
                                    </Button>
                                </a>
                            )}
                        </div>
                    </aside>
                </div>
            </section>

            {/* Up next */}
            <section className="container mx-auto px-6 pt-32">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">Up next</span>
                <Link href={`/projects/${next.id}`} className="group mt-6 grid items-center gap-8 rounded-[28px] border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/20 md:grid-cols-[1.2fr_1fr] md:p-8">
                    <div>
                        <span className={cn("bg-gradient-to-r bg-clip-text text-xs font-bold uppercase tracking-[0.2em] text-transparent", next.color)}>
                            {next.category}
                        </span>
                        <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
                            {next.title}
                        </h3>
                        <p className="mt-4 max-w-md text-neutral-400">{next.description}</p>
                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white">
                            View project
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-neutral-900">
                        {next.coverImage ? (
                            <Image
                                src={next.coverImage}
                                alt={next.title}
                                fill
                                sizes="(min-width: 1024px) 480px, (min-width: 768px) 42vw, 92vw"
                                loading="lazy"
                                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                            />
                        ) : (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img src={shot(next.url)} alt={next.title} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                        )}
                    </div>
                </Link>
            </section>

            <CTA />
        </div>
    );
}
