import React from 'react'
import { render, screen } from '@testing-library/react'
import LayoutLink from './LayoutLink'

describe('LayoutLink', () => {
  it('renders Blog routes as normal links', () => {
    render(<LayoutLink href="/article">Article</LayoutLink>)

    expect(
      screen.getByRole('link', { name: /^Article/ }).getAttribute('href')
    ).toBe('/article')
  })

  it('renders absolute and protocol links unchanged', () => {
    const { rerender } = render(
      <LayoutLink href="https://keyst.one">Keystone</LayoutLink>
    )

    expect(
      screen.getByRole('link', { name: /^Keystone/ }).getAttribute('href')
    ).toBe('https://keyst.one')

    rerender(<LayoutLink href="mailto:support@keyst.one">Support</LayoutLink>)
    expect(
      screen.getByRole('link', { name: /^Support/ }).getAttribute('href')
    ).toBe('mailto:support@keyst.one')
  })

  it('protects links that open a new window', () => {
    render(
      <LayoutLink href="https://keyst.one" target="_blank">
        Keystone
      </LayoutLink>
    )

    expect(
      screen.getByRole('link', { name: /^Keystone/ }).getAttribute('rel')
    ).toBe('noopener noreferrer')
  })
})

it('distinguishes the main logo from the Blog home link', () => {
  render(
    <>
      <LayoutLink to="/">Main</LayoutLink>
      <LayoutLink href="https://blog.keyst.one" blank>
        Blog
      </LayoutLink>
    </>
  )
  expect(screen.getByText('Main').closest('a')?.getAttribute('href')).toBe(
    'https://keyst.one'
  )
  expect(screen.getByText('Blog').closest('a')?.getAttribute('href')).toBe('/')
  expect(screen.getByText('Blog').closest('a')?.target).not.toBe('_blank')
})

it('preserves search and anchors and leaves other origins alone', () => {
  render(
    <>
      <LayoutLink href="https://blog.keyst.one/post?source=learn#one">
        Post
      </LayoutLink>
      <LayoutLink href="https://blog.keyst.one.example.com/a">
        External
      </LayoutLink>
    </>
  )
  expect(screen.getByText('Post').closest('a')?.getAttribute('href')).toBe(
    '/post?source=learn#one'
  )
  expect(screen.getByText('External').closest('a')?.href).toBe(
    'https://blog.keyst.one.example.com/a'
  )
})
