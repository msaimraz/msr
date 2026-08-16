import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: '/private/',
            },
            // Allow major AI crawlers to index the site
            {
                userAgent: 'GPTBot',
                allow: '/',
            },
            {
                userAgent: 'Claude-Web',
                allow: '/',
            },
            {
                userAgent: 'Anthropic-AI',
                allow: '/',
            },
            {
                userAgent: 'PerplexityBot',
                allow: '/',
            },
            {
                userAgent: 'YouBot',
                allow: '/',
            },
        ],
        sitemap: 'https://msaimraza.vercel.app/sitemap.xml',
        // llm.txt — AI-readable context file
        // https://msaimraza.vercel.app/llm.txt
    }
}
