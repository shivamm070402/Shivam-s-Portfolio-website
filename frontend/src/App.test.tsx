// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import '@testing-library/jest-dom/vitest'
import App from './App'

afterEach(cleanup)

describe('SHIVAM OS desktop', () => {
  it('renders the desktop and Start menu control', () => {
    render(<App />)
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument()
  })

  it('opens the Start menu', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    expect(screen.getByLabelText('Start menu')).toBeInTheDocument()
  })
})
