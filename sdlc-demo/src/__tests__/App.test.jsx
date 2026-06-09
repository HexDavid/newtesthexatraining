import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('Medical portal integration tests', () => {
  it('shows empty state when no patients are registered', () => {
    render(<App />)
    expect(screen.getByText(/No patients registered yet/i)).toBeInTheDocument()
  })

  it('registers a patient and shows them in the list', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByPlaceholderText(/e.g. Jane Doe/i), 'Alice')
    await user.type(screen.getByPlaceholderText(/e.g. 32/i), '30')
    await user.type(screen.getByPlaceholderText(/e.g. Fever and cough/i), 'Cough')
    await user.click(screen.getByRole('button', { name: /Register Patient/i }))

    expect(await screen.findByText('Alice')).toBeInTheDocument()
    expect(screen.getByText(/Cough/i)).toBeInTheDocument()
  })

  it('marks a patient as treated', async () => {
    const user = userEvent.setup()
    render(<App />)

    // register
    await user.type(screen.getByPlaceholderText(/e.g. Jane Doe/i), 'Bob')
    await user.click(screen.getByRole('button', { name: /Register Patient/i }))

    const markBtn = await screen.findByRole('button', { name: /Mark Treated/i })
    await user.click(markBtn)

    expect(await screen.findByText(/Treated/i)).toBeInTheDocument()
  })

  it('deletes a patient record', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByPlaceholderText(/e.g. Jane Doe/i), 'Charlie')
    await user.click(screen.getByRole('button', { name: /Register Patient/i }))

    const deleteBtn = await screen.findByRole('button', { name: /Delete/i })
    await user.click(deleteBtn)

    expect(screen.queryByText('Charlie')).not.toBeInTheDocument()
  })

  it('updates summary counts when patients are registered and treated', async () => {
    const user = userEvent.setup()
    render(<App />)

    // register two patients
    await user.type(screen.getByPlaceholderText(/e.g. Jane Doe/i), 'Dana')
    await user.click(screen.getByRole('button', { name: /Register Patient/i }))
    await user.type(screen.getByPlaceholderText(/e.g. Jane Doe/i), 'Eve')
    await user.click(screen.getByRole('button', { name: /Register Patient/i }))

    const registeredLabel = screen.getByText('Registered')
    const registeredCount = registeredLabel.previousElementSibling.textContent
    expect(registeredCount).toBe('2')

    const waitingLabel = screen.getByText('Waiting')
    const waitingCount = waitingLabel.previousElementSibling.textContent
    expect(waitingCount).toBe('2')

    // mark one treated
    const markBtns = await screen.findAllByRole('button', { name: /Mark Treated/i })
    await user.click(markBtns[0])

    const treatedLabel = screen.getByText('Treated')
    const treatedCount = treatedLabel.previousElementSibling.textContent
    // after marking one treated, counts should update
    expect(treatedCount).toBe('1')
  })
})
