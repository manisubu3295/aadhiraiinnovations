import { useEffect } from 'react'

// Pages the server pre-renders for crawlers (see server/aiCourseSeo.js) arrive with their own
// title/meta/canonical/JSON-LD tags marked data-ssr. Once React has rendered the same tags, remove
// the server copies so the page never carries two descriptions or two canonicals.
export function useDropServerHead() {
  useEffect(() => {
    document.querySelectorAll('head [data-ssr]').forEach((n) => n.remove())
  }, [])
}
