import React, { Component } from 'react'
import sampleHealth from '../data/automationHealth.sample.json'

// At-a-glance only: name, last run, health dot. No lastResult/nextRun or
// other internal details are rendered. See MANUAL_TODOS.md for how to swap
// the bundled sample data for real health JSON.
const STATUS_COLORS = {
  healthy: '#2ecc71',
  warn: '#f1c40f',
  error: '#e74c3c',
}

function formatLastRun(iso) {
  const d = new Date(iso)
  return isNaN(d) ? iso : d.toLocaleString()
}

export default class AutomationStatus extends Component {
  render() {
    const reports = this.props.data || sampleHealth

    return (
      <section className="colorlib-automation-status" data-section="automationStatus">
        <div className="colorlib-narrow-content">
          <div className="row">
            <div className="col-md-6 col-md-offset-3 col-md-pull-3 animate-box" data-animate-effect="fadeInLeft">
              <span className="heading-meta">At a Glance</span>
              <h2 className="colorlib-heading">Automation Status</h2>
            </div>
          </div>
          <div className="row row-pt-md">
            <div className="col-md-8 col-md-offset-2">
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {reports.map((r) => (
                  <li key={r.name} style={{ display: 'flex', alignItems: 'center', padding: '0.4rem 0' }}>
                    <span
                      title={r.status}
                      style={{
                        display: 'inline-block',
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        backgroundColor: STATUS_COLORS[r.status] || '#999',
                        marginRight: '0.75rem',
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontWeight: 600, marginRight: '0.75rem' }}>{r.name}</span>
                    <span style={{ opacity: 0.75 }}>last run: {formatLastRun(r.lastRun)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    )
  }
}
