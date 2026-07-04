// FIDS-style departures board. Filter with the search box; click a row to
// select its gate (highlights the gate + opens the detail panel).
import { useMemo } from 'react'
import { clockStr } from './format'
import { useTwin } from '../state/store'
import type { FlightView } from '../sim/schedule'

function status(f: FlightView): { t: string; c: string } {
  if (f.status === 'departed') return { t: 'Departed', c: '#5f7891' }
  if (f.status === 'boarding') return { t: 'Boarding', c: '#39d0d8' }
  if (f.status === 'delayed') return { t: `Delayed +${f.delayMin}m`, c: '#ff5b6e' }
  return { t: f.delayMin > 0 ? `Delayed +${f.delayMin}m` : 'On time', c: f.delayMin > 0 ? '#ffb648' : '#28c76f' }
}

export function FlightBoard() {
  const flights = useTwin((s) => s.dash.flights)
  const clock = useTwin((s) => s.dash.clockSec)
  const search = useTwin((s) => s.search)
  const setSearch = useTwin((s) => s.setSearch)
  const selectGate = useTwin((s) => s.selectGate)
  const selectedGate = useTwin((s) => s.selectedGate)
  const setMode = useTwin((s) => s.setMode)

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return flights
      .filter((f) => f.etd > clock - 20 * 60)
      .filter((f) => !q || f.code.toLowerCase().includes(q) || f.airline.toLowerCase().includes(q) || f.destination.toLowerCase().includes(q) || f.gateId.toLowerCase().includes(q))
      .sort((a, b) => a.etd - b.etd)
      .slice(0, 40)
  }, [flights, clock, search])

  return (
    <div className="sec">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h2 style={{ margin: 0 }}>Departures</h2>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="search…"
          style={{ background: '#131a28', border: '1px solid #26324a', borderRadius: 6, color: '#e6edf6', fontSize: 11, padding: '3px 7px', width: 110, outline: 'none' }}
        />
      </div>
      <div style={{ maxHeight: 230, overflowY: 'auto' }}>
        <table style={{ width: '100%', fontSize: 11, fontFamily: 'JetBrains Mono, monospace', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ color: '#5f7891', textAlign: 'left' }}>
              <th style={{ padding: '2px 4px' }}>Flight</th>
              <th>Dest</th>
              <th>Gate</th>
              <th>ETD</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((f) => {
              const st = status(f)
              const sel = selectedGate === f.gateId
              return (
                <tr
                  key={f.id}
                  onClick={() => {
                    selectGate(sel ? null : f.gateId)
                    if (!sel) setMode(2)
                  }}
                  style={{ cursor: 'pointer', borderTop: '1px solid #1c2638', background: sel ? 'rgba(57,208,216,.14)' : 'transparent' }}
                >
                  <td style={{ padding: '3px 4px', color: '#e6edf6' }}>
                    {f.code}
                    {f.intl && <span style={{ color: '#39d0d8', fontSize: 9, marginLeft: 3 }}>INTL</span>}
                  </td>
                  <td style={{ color: '#b9c6da', maxWidth: 66, overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.destination}</td>
                  <td style={{ color: '#b9c6da' }}>{f.gateId}</td>
                  <td style={{ color: '#b9c6da' }}>{clockStr(f.etd)}</td>
                  <td style={{ color: st.c }}>{st.t}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
