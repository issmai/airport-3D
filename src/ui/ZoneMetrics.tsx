import { useTwin } from '../state/store'

export function ZoneMetrics() {
  const zones = useTwin((s) => s.dash.zones)
  return (
    <div className="sec">
      <h2>Zone Occupancy (L3)</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {zones.map((z) => (
          <div key={z.id} style={{ background: '#0e1420', border: '1px solid #1f2a3d', borderRadius: 8, padding: '7px 10px' }}>
            <div style={{ fontSize: 10, color: '#8aa0bd', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{z.label}</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, color: '#e6edf6' }}>{z.count}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
