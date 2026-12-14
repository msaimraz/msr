import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Selected web applications, e-commerce storefronts, dashboards, and corporate websites built with React.js, Next.js, and modern frontend technologies.",
    alternates: {
        canonical: "/projects/",
    },
    openGraph: {
        title: "Projects | Muhammad Saim Raza",
        description:
            "Explore completed production web applications and active client builds across e-commerce, enterprise dashboards, and corporate sites.",
        url: "/projects/",
    },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
    return children;
}

