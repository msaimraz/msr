import { cn } from "@/lib/utils";

interface LogoProps {
    className?: string;
    showText?: boolean;
}

export default function Logo({ className, showText = true }: LogoProps) {
    return (
        <div className={cn("flex items-center gap-3", className)}>
            {/* Icon */}
            <div className="relative h-10 w-10">
                {/* glow bloom on hover */}
                <div className="absolute inset-1 rounded-[10px] bg-gradient-to-br from-brand-purple to-brand-cyan opacity-40 blur-md transition-all duration-300 group-hover:inset-0 group-hover:opacity-90" />
                <svg
                    viewBox="0 0 100 100"
                    className="relative h-full w-full transition-transform duration-500 ease-out group-hover:scale-110"
                >
                    <defs>
                        <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="var(--color-brand-purple)" />
                            <stop offset="55%" stopColor="var(--color-brand-blue)" />
                            <stop offset="100%" stopColor="var(--color-brand-cyan)" />
                        </linearGradient>
                    </defs>
                    <path d="M50 5 L90 27.5 L90 72.5 L50 95 L10 72.5 L10 27.5 Z" fill="url(#logoGrad)" />
                </svg>
                <code className="absolute inset-0 z-10 flex items-center justify-center text-xs font-bold text-white">
                    {"</>"}
                </code>
            </div>

            {/* Text */}
            {showText && (
                <div className="flex flex-col leading-none">
                    <span className="bg-gradient-to-r from-white to-white bg-clip-text font-display text-2xl font-bold tracking-tight text-transparent transition-[background-image] duration-300 group-hover:from-brand-purple group-hover:to-brand-cyan">
                        MSR
                    </span>
                    <span className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                        Muhammad Saim Raza
                    </span>
                </div>
            )}
        </div>
    );
}
