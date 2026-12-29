import React from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import ShareMedia from './ShareMedia'
import type { BlogPost } from '@/types/blog'

jest.mock('@/hooks/useMobile', () => () => true)

const post = {
  slug: 'test-post',
} as BlogPost

describe('mobile post sharing', () => {
  afterEach(() => jest.useRealTimers())

  it('reopens during the exit transition and cancels the pending close', () => {
    jest.useFakeTimers()
    render(<ShareMedia post={post} />)
    const button = screen.getByRole('button', { name: 'Share this article' })
    fireEvent.click(button)
    fireEvent.pointerDown(document.body)
    fireEvent.blur(button)
    act(() => jest.advanceTimersByTime(145))
    fireEvent.click(button)
    act(() => jest.advanceTimersByTime(500))
    expect(button.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByRole('button', { name: 'copy link' })).toBeTruthy()
    fireEvent.keyDown(button, { key: 'Escape' })
    expect(button.getAttribute('aria-expanded')).toBe('false')
    act(() => jest.advanceTimersByTime(500))
    expect(screen.queryByRole('button', { name: 'copy link' })).toBeNull()
  })

  it('renders the share icon and opens the sharing popover on click', () => {
    render(<ShareMedia post={post} />)

    const shareButton = screen.getByRole('button', {
      name: 'Share this article',
    })

    expect(shareButton.querySelector('img')).toBeTruthy()
    expect(shareButton.getAttribute('aria-expanded')).toBe('false')
    expect(
      screen.queryByRole('button', { name: 'Share on Telegram' })
    ).toBeNull()

    fireEvent.click(shareButton)

    expect(shareButton.getAttribute('aria-expanded')).toBe('true')
    expect(
      screen.getByRole('button', { name: 'Share on Telegram' })
    ).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Share on X' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'copy link' })).toBeTruthy()
  })
})
