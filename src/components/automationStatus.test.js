import React from 'react'
import { render, screen } from '@testing-library/react'
import AutomationStatus from './automationStatus.jsx'

// Mock supabase-js so no network call can ever happen in tests, and so we can
// assert createClient is never touched when Supabase env vars are unset.
jest.mock('@supabase/supabase-js', () => ({
  createClient: jest.fn(() => {
    throw new Error('createClient should not be called without Supabase env vars')
  }),
}))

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

test('fallback path never calls supabase-js when env vars are not set at build time', () => {
  delete process.env.REACT_APP_SUPABASE_URL
  delete process.env.REACT_APP_SUPABASE_ANON_KEY
  const { createClient } = require('@supabase/supabase-js')

  render(<AutomationStatus />)

  expect(createClient).not.toHaveBeenCalled()
  expect(screen.getByText('gear-scout')).not.toBeNull()
  expect(screen.getByText('whiteout-dailies')).not.toBeNull()
})
