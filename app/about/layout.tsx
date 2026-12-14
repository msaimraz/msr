import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About",
    description:
        "Muhammad Saim Raza — Frontend Developer with 3+ years of experience building responsive React.js and Next.js web applications for international clients.",
    alternates: {
        canonical: "/about/",
    },
    openGraph: {
        title: "About | Muhammad Saim Raza",
        description:
            "Frontend Developer specializing in React.js, Next.js, TypeScript, Figma-to-code implementation, and REST API integration.",
        url: "/about/",
    },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return children;
}

