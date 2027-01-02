import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'

// Live rating from our Google Business Profile (/api/google-rating). Shows nothing until it arrives,
// and never a stored number. Deliberately not added to structured data: Google does not allow a
// business to mark up its own third-party rating.
export default function GoogleRating() {
  const [data, setData] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/google-rating')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => { if (!cancelled && json?.rating) setData(json) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  if (!data) return null

  return (
    <a
      href={data.url}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 text-[12.5px] font-medium text-slate-500 hover:text-[#0B1F3A]"
    >
      <span className="font-semibold text-[#0B1F3A]">{data.rating.toFixed(1)}</span>
      <span className="relative inline-flex" aria-hidden="true">
        <span className="flex text-slate-200">
          {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />)}
        </span>
        <span className="absolute inset-y-0 left-0 flex overflow-hidden text-amber-400" style={{ width: `${(data.rating / 5) * 100}%` }}>
          {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-3.5 w-3.5 shrink-0" fill="currentColor" strokeWidth={0} />)}
        </span>
      </span>
      <span>{data.count} Google reviews</span>
    </a>
  )
}
