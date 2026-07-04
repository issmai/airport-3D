// Right-hand operations dashboard: day clock + scenario, zone occupancy,
// gate detail, FIDS departures board and analytics.
import { ScenarioSelect } from './ScenarioSelect'
import { ZoneMetrics } from './ZoneMetrics'
import { GateDetailPanel } from './GateDetailPanel'
import { FlightBoard } from './FlightBoard'
import { AnalyticsPanel } from './AnalyticsPanel'
import { clockStr } from './format'
import { useTwin } from '../state/store'

export function RightPanel() {
  const open = useTwin((s) => s.dashOpen)
  const toggle = useTwin((s) => s.toggleDash)
  const clock = useTwin((s) => s.dash.clockSec)
  const onTime = useTwin((s) => s.kpis.onTime)

  if (!open)
    return (
      <button onClick={toggle} className="ov" style={{ position: 'absolute', top: 14, right: 14, zIndex: 20, cursor: 'pointer', color: '#39d0d8' }}>
        ☰ Ops
      </button>
    )

  return (
    <aside id="dash">
      <div className="dashhead">
        <div>
          <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: 1, color: '#8aa0bd' }}>Ops · Simulated day</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, color: '#39d0d8' }}>{clockStr(clock)}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 10, color: '#8aa0bd' }}>On-time</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, color: onTime > 85 ? '#28c76f' : onTime > 65 ? '#ffb648' : '#ff5b6e' }}>{onTime}%</div>
        </div>
        <button onClick={toggle} style={{ background: 'none', border: 0, color: '#8aa0bd', fontSize: 18, cursor: 'pointer', flex: 'none' }}>
          ⟩
        </button>
      </div>
      <div className="sec" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: 1, color: '#8aa0bd' }}>Scenario</span>
        <ScenarioSelect />
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <ZoneMetrics />
        <GateDetailPanel />
        <FlightBoard />
        <AnalyticsPanel />
      </div>
    </aside>
  )
}
