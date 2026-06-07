import { createClient } from '@sanity/client'

/**
 * Sanity CMS client
 *
 * Setup steps:
 * 1. Create a project at sanity.io
 * 2. Add your projectId and dataset to .env:
 *    VITE_SANITY_PROJECT_ID=your_project_id
 *    VITE_SANITY_DATASET=production
 * 3. Deploy the schema in /sanity/ folder
 */
export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'placeholder',
  dataset:   import.meta.env.VITE_SANITY_DATASET   || 'production',
  useCdn:    true,
  apiVersion: '2024-01-01',
})

/**
 * Image URL builder
 * Usage: urlFor(image).width(800).url()
 */
export function urlFor(source) {
  // Install @sanity/image-url when ready
  // import imageUrlBuilder from '@sanity/image-url'
  // const builder = imageUrlBuilder(sanityClient)
  // return builder.image(source)
  return { url: () => source?.asset?.url || '' }
}

/* ── GROQ Queries ── */

export const QUERIES = {
  /** All projects, ordered by date */
  allProjects: `*[_type == "project"] | order(completionDate desc) {
    _id,
    title,
    "slug": slug.current,
    client,
    industry,
    description,
    services,
    technologies,
    url,
    status,
    featured,
    challenge,
    solution,
    outcome,
    completionDate,
    featuredImage { asset->{ url } },
    gallery[] { asset->{ url } }
  }`,

  /** Featured projects only */
  featuredProjects: `*[_type == "project" && featured == true] | order(completionDate desc) {
    _id,
    title,
    "slug": slug.current,
    client,
    industry,
    description,
    services,
    technologies,
    url,
    status,
    challenge,
    solution,
    outcome,
    completionDate,
    featuredImage { asset->{ url } }
  }`,

  /** Single project by slug */
  projectBySlug: (slug) => `*[_type == "project" && slug.current == "${slug}"][0] {
    _id,
    title,
    "slug": slug.current,
    client,
    industry,
    description,
    services,
    technologies,
    url,
    status,
    featured,
    challenge,
    solution,
    outcome,
    completionDate,
    featuredImage { asset->{ url } },
    gallery[] { asset->{ url } }
  }`,
}

/** Fetch wrapper with error handling */
export async function fetchSanity(query) {
  try {
    return await sanityClient.fetch(query)
  } catch (error) {
    console.error('Sanity fetch error:', error)
    return null
  }
}
