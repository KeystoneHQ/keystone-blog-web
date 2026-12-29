/**
 * @jest-environment-options {"url":"https://blog.keyst.one/"}
 */
import { StrictMode } from 'react'
import { render } from '@testing-library/react'
import { usePathname } from 'next/navigation'
import {
  GA_MEASUREMENT_ID,
  trackHeaderMenuClick,
} from '@keystone/web-common/tracking'
import BlogLayout from './BlogLayout'

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(() => '/'),
  useSearchParams: () => new URLSearchParams(),
}))
jest.mock('./Header', () => () => null)

it('configures only the shared GA tag and updates the click context on navigation', () => {
  const layout = () => (
    <StrictMode>
      <BlogLayout>Blog</BlogLayout>
    </StrictMode>
  )
  const { rerender } = render(layout())
  window.history.pushState({}, '', '/article?token=secret#section')
  jest.mocked(usePathname).mockReturnValue('/article')
  rerender(layout())
  trackHeaderMenuClick({ id: 'keystone.header.products' })

  const scripts = document.querySelectorAll(
    'script[src*="googletagmanager.com"]'
  )
  expect(scripts).toHaveLength(1)
  expect(scripts[0].getAttribute('src')).toBe(
    `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  )
  const { dataLayer } = window as Window & { dataLayer?: IArguments[] }
  const commands = dataLayer?.map((args) => Array.from(args)) ?? []
  expect(commands.filter(([type]) => type === 'config')).toEqual([
    ['config', GA_MEASUREMENT_ID, {}],
  ])
  expect(commands.filter(([type]) => type === 'event')).toEqual([
    [
      'event',
      'button_click',
      expect.objectContaining({
        event_label: 'menu_click',
        event_value: 'Products',
        page_location: 'https://blog.keyst.one/article',
        page_referrer: 'https://blog.keyst.one/',
      }),
    ],
  ])
})
