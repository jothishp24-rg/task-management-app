// Simple SVG donut chart from real status counts
export default function Donut({ todo, inProgress, completed }) {
  const total = todo + inProgress + completed
  const r = 54, c = 2 * Math.PI * r
  const parts = [
    { v: completed, color: 'var(--green)', label: 'Completed' },
    { v: inProgress, color: 'var(--blue)', label: 'In Progress' },
    { v: todo, color: 'var(--slate)', label: 'To Do' },
  ]
  let offset = 0
  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 140 140" width="150" height="150" role="img" aria-label="Task status chart">
        <circle cx="70" cy="70" r={r} fill="none" stroke="var(--line)" strokeWidth="16" />
        {total > 0 && parts.map((p) => {
          const len = (p.v / total) * c
          const el = (
            <circle key={p.label} cx="70" cy="70" r={r} fill="none" stroke={p.color} strokeWidth="16"
              strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset} transform="rotate(-90 70 70)" />
          )
          offset += len
          return el
        })}
        <text x="70" y="68" textAnchor="middle" className="donut-n">{total}</text>
        <text x="70" y="86" textAnchor="middle" className="donut-l">tasks</text>
      </svg>
      <ul className="legend">
        {parts.map((p) => (
          <li key={p.label}><i style={{ background: p.color }} />{p.label}<b>{p.v}</b></li>
        ))}
      </ul>
    </div>
  )
}
