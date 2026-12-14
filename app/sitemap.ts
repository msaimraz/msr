import { MetadataRoute } from 'next'
import { projects } from '@/lib/data'

export const dynamic = 'force-static'

const baseUrl = 'https://msaimraza.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date()

    const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
        url: `${baseUrl}/projects/${project.id}/`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.7,
        // Image sitemap entry — helps the project covers surface in Google Images.
        ...(project.coverImage ? { images: [`${baseUrl}${project.coverImage}`] } : {}),
    }))

    return [
        {
            url: `${baseUrl}/`,
            lastModified,
            changeFrequency: 'weekly',
            priority: 1,
        },
        {
            url: `${baseUrl}/projects/`,
            lastModified,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/about/`,
            lastModified,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/contact/`,
            lastModified,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        ...projectEntries,
    ]
}
