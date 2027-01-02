import { useEffect } from 'react'

// Adds JSON-LD structured data for a page. While pre-rendering (scripts/prerender-site.js, no
// window) it hands the data to the build, which writes it into the page's static <head>. In the
// browser it adds the tags after mount and removes them on leaving the page.
export function useJsonLd(...schemas) {
  const list = schemas.flat()
  if (typeof window === 'undefined') globalThis.__jsonLd?.push(...list)

  const json = JSON.stringify(list)
  useEffect(() => {
    const tags = JSON.parse(json).map((schema) => {
      const tag = document.createElement('script')
      tag.type = 'application/ld+json'
      tag.text = JSON.stringify(schema)
      document.head.appendChild(tag)
      return tag
    })
    return () => tags.forEach((tag) => tag.remove())
  }, [json])
}
