import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../src/App'
import { STORAGE_KEY } from '../src/utils/storage'

function textContent(element: HTMLElement | null) {
  return element?.textContent ?? ''
}

function setup() {
  return { user: userEvent.setup(), ...render(<App />) }
}

function task(name: string, completed = false) {
  return [{ id: 'saved-id', text: name, completed, createdAt: 1 }]
}

describe('todo workflows', () => {
  beforeEach(() => localStorage.clear())

  it('adds a task and trims its text', async () => {
    const { user } = setup()
    await user.type(screen.getByLabelText(/what needs/i), '  Buy groceries  ')
    await user.click(screen.getByRole('button', { name: 'Add task' }))
    expect(screen.getByText('Buy groceries')).toBeTruthy()
  })

  it('rejects an empty task', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: 'Add task' }))
    expect(textContent(screen.getByRole('alert'))).toContain('Write a task before adding it.')
  })

  it('edits a task and saves with Enter', async () => {
    const { user } = setup()
    await user.type(screen.getByLabelText(/what needs/i), 'Draft update')
    await user.click(screen.getByRole('button', { name: 'Add task' }))
    await user.click(screen.getByRole('button', { name: 'Edit Draft update' }))
    const input = screen.getByRole('textbox', { name: 'Edit Draft update' })
    await user.clear(input)
    await user.type(input, 'Send update')
    await user.keyboard('{Enter}')
    expect(screen.getByText('Send update')).toBeTruthy()
    expect(screen.queryByRole('textbox', { name: /edit/i })).toBeNull()
  })

  it('cancels an edit with Escape', async () => {
    const { user } = setup()
    await user.type(screen.getByLabelText(/what needs/i), 'Keep this')
    await user.click(screen.getByRole('button', { name: 'Add task' }))
    await user.click(screen.getByRole('button', { name: 'Edit Keep this' }))
    const input = screen.getByRole('textbox', { name: 'Edit Keep this' })
    await user.clear(input)
    await user.type(input, 'Changed')
    await user.keyboard('{Escape}')
    expect(screen.getByText('Keep this')).toBeTruthy()
    expect(screen.queryByText('Changed')).toBeNull()
  })

  it('rejects an empty inline edit without leaving edit mode', async () => {
    const { user } = setup()
    await user.type(screen.getByLabelText(/what needs/i), 'Keep a name')
    await user.click(screen.getByRole('button', { name: 'Add task' }))
    await user.click(screen.getByRole('button', { name: 'Edit Keep a name' }))
    const input = screen.getByRole('textbox', { name: 'Edit Keep a name' })
    await user.clear(input)
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByRole('textbox', { name: 'Edit Keep a name' })).toBeTruthy()
  })

  it('deletes a task', async () => {
    const { user } = setup()
    await user.type(screen.getByLabelText(/what needs/i), 'Remove me')
    await user.click(screen.getByRole('button', { name: 'Add task' }))
    await user.click(screen.getByRole('button', { name: 'Delete Remove me' }))
    expect(screen.queryByText('Remove me')).toBeNull()
  })

  it('toggles completion and can return to active', async () => {
    const { user } = setup()
    await user.type(screen.getByLabelText(/what needs/i), 'Finish me')
    await user.click(screen.getByRole('button', { name: 'Add task' }))
    const checkbox = screen.getByRole('checkbox', { name: 'Mark Finish me as completed' })
    await user.click(checkbox)
    expect((checkbox as HTMLInputElement).checked).toBe(true)
    expect(screen.getByText('Finish me').closest('li')?.classList.contains('is-complete')).toBe(true)
    await user.click(screen.getByRole('checkbox', { name: 'Mark Finish me as active' }))
    expect((screen.getByRole('checkbox', { name: 'Mark Finish me as completed' }) as HTMLInputElement).checked).toBe(false)
  })

  it('supports all, active, and completed filters', async () => {
    const { user } = setup()
    await user.type(screen.getByLabelText(/what needs/i), 'Open task')
    await user.click(screen.getByRole('button', { name: 'Add task' }))
    await user.type(screen.getByLabelText(/what needs/i), 'Done task')
    await user.click(screen.getByRole('button', { name: 'Add task' }))
    await user.click(screen.getByRole('checkbox', { name: 'Mark Done task as completed' }))
    await user.click(screen.getByRole('button', { name: /Completed/ }))
    expect(screen.getByText('Done task')).toBeTruthy()
    expect(screen.queryByText('Open task')).toBeNull()
    await user.click(screen.getByRole('button', { name: /Active/ }))
    expect(screen.getByText('Open task')).toBeTruthy()
    expect(screen.queryByText('Done task')).toBeNull()
    await user.click(screen.getByRole('button', { name: /^All/ }))
    expect(screen.getByText('Open task')).toBeTruthy()
    expect(screen.getByText('Done task')).toBeTruthy()
  })

  it('loads saved tasks and persists changes', async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(task('Restored task')))
    const { user } = setup()
    expect(screen.getByText('Restored task')).toBeTruthy()
    await user.click(screen.getByRole('checkbox', { name: 'Mark Restored task as completed' }))
    await waitFor(() => expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')[0].completed).toBe(true))
  })

  it('ignores malformed saved data', () => {
    localStorage.setItem(STORAGE_KEY, '{not valid json')
    setup()
    expect(screen.getByText('Add one small thing to get started.')).toBeTruthy()
  })

  it('stays usable when browser storage rejects a write', async () => {
    const originalSetItem = localStorage.setItem
    localStorage.setItem = () => { throw new Error('storage unavailable') }
    const { user } = setup()
    await user.type(screen.getByLabelText(/what needs/i), 'Session only')
    await user.click(screen.getByRole('button', { name: 'Add task' }))
    expect(screen.getByText('Session only')).toBeTruthy()
    localStorage.setItem = originalSetItem
  })
})
