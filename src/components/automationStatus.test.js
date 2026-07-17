import React from 'react'
import { render, screen } from '@testing-library/react'
import AutomationStatus from './automationStatus.jsx'

const sample = [
  { name: 'demo-automation', status: 'healthy', lastRun: '2026-07-17T09:00:00Z', lastResult: 'internal log line' },
]

test('renders automation name and last run, but not internal lastResult details', () => {
  render(<AutomationStatus data={sample} />)
  expect(screen.getByText('demo-automation')).not.toBeNull()
  expect(screen.getByText(/last run:/)).not.toBeNull()
  expect(screen.queryByText(/internal log line/)).toBeNull()
})

test('falls back to bundled sample data when no data prop is given', () => {
  render(<AutomationStatus />)
  expect(screen.getByText('gear-scout')).not.toBeNull()
})
