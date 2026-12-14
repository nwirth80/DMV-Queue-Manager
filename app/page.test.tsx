import { expect, test } from 'vitest'
import { render, fireEvent, cleanup } from '@testing-library/react'
import React from 'react'
import Home from './page'

test('Test', () => {expect(true).toBe(true)})

test('Home', async () => {
    const { getByText, getByTestId } = render(<Home />)
    getByText(/Welcome to the DMV/i)
    getByText(/Clerk Desks/i)
    getByText(/Waiting Area/i)

    const addClerkButton = getByTestId('addclerk')
    fireEvent.click(addClerkButton)

    const removeClerkButton = getByTestId('removeclerk')
    fireEvent.click(removeClerkButton)

    const clearClerkButton = getByTestId('clearclerk')
    fireEvent.click(clearClerkButton)

    const addVisitorButton = getByTestId('addvisitor')
    fireEvent.click(addVisitorButton)

    const assignVisitorButton = getByTestId('assignvisitor')
    fireEvent.click(assignVisitorButton)

    
})

