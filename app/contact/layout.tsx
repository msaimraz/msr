import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Get in touch with Muhammad Saim Raza for React.js and Next.js frontend UI development, Figma-to-code implementation, or remote collaborations.",
    alternates: {
        canonical: "/contact/",
    },
    openGraph: {
        title: "Contact | Muhammad Saim Raza",
        description:
            "Start a conversation about your website, web application, or frontend UI project.",
        url: "/contact/",
    },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return children;
}

