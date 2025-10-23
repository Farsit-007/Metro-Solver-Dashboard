"use client"

export function Sparkline({ data, id }: { data: number[]; id?: string }) {
  const gradientId = id || `sparklineGradient-${Math.random().toString(36).substr(2, 9)}`
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const width = 150
  const height = 40

  const points = data
    .map((value, i) => {
      const x = (i / (data.length - 1)) * width
      const y = height - ((value - min) / range) * height
      return `${x},${y}`
    })
    .join(" ")

  const fillPoints = `${points} ${width},${height} 0,${height}`

  return (
    <svg width={width} height={height} className="inline-block" viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.5" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={fillPoints} fill={`url(#${gradientId})`} stroke="none" />
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
