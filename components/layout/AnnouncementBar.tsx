export const ANNOUNCEMENT_HEIGHT = 36; // px — keep navbar/scroll-progress offsets in sync

export default function AnnouncementBar() {
    return (
        <div className="fixed inset-x-0 top-0 z-[70] flex h-9 items-center justify-center overflow-hidden border-b border-white/10 bg-black/80 backdrop-blur-xl">
            {/* gradient wash */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/20 via-brand-blue/15 to-brand-cyan/20" />

            {/* shimmer sweep */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -skew-x-12">
                <div className="animate-shimmer absolute inset-y-0 -left-1/4 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            </div>

            {/* content */}
            <p className="relative flex items-center gap-2.5 px-4 text-xs">
                <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                </span>
                <span className="font-semibold uppercase tracking-wider text-white">Work in progress</span>
                <span className="hidden text-white/60 sm:inline">
                    — this portfolio is actively being refined. New sections shipping soon.
                </span>
            </p>
        </div>
    );
}
