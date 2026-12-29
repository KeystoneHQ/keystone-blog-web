import { fireEvent, render, screen } from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import Header from '.'
import { messages } from '../messages'

jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}))

function menu(routeKey = '') {
  return (
    <IntlProvider locale="en" messages={messages}>
      <Header routeKey={routeKey} />
    </IntlProvider>
  )
}

describe('Blog Header', () => {
  const desktop = window.innerWidth
  beforeAll(() => {
    window.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  })
  afterEach(() => {
    window.innerWidth = desktop
    window.history.replaceState(null, '', '/')
  })

  it('keeps the logo, shop and feature links off the blog origin', () => {
    const { container } = render(menu())
    expect(
      screen.getByAltText('Keystone').closest('a')?.getAttribute('href')
    ).toBe('https://keyst.one')
    expect(screen.getByText('BUY').closest('a')?.getAttribute('href')).toBe(
      'https://shop.keyst.one/collections'
    )
    expect(
      screen.getByText('Firmware').closest('a')?.getAttribute('href')
    ).toBe('https://keyst.one/firmware')
    expect(
      container.querySelectorAll(
        '[data-panel="products"] a[href*="/products/"]'
      )
    ).toHaveLength(10)
  })

  it('keeps main site navigation in this tab and external resources in new tabs', () => {
    const { container } = render(menu())
    for (const path of [
      'firmware',
      'btc-only',
      'open-source',
      'authentication',
      'metamask',
      'okx',
      'zcash',
    ]) {
      const link = container.querySelector<HTMLAnchorElement>(
        `a[href="https://keyst.one/${path}"]`
      )
      expect(link?.target).toBe('_self')
    }
    for (const origin of [
      'https://guide.keyst.one/',
      'https://docs.google.com/',
    ]) {
      const link = container.querySelector<HTMLAnchorElement>(
        `a[href^="${origin}"]`
      )
      expect(link?.target).toBe('_blank')
      expect(link?.rel).toBe('noopener noreferrer')
    }
  })

  it('opens all partnership editions on the same product page as the website', () => {
    render(menu())
    for (const label of [
      'Keystone 3 Pro <> Solflare',
      'Keystone 3 Pro <> OKX',
      'Keystone 3 Pro <> Safe',
      'More',
    ]) {
      const link = screen.getByText(label).closest('a')
      expect(link?.getAttribute('href')).toBe(
        'https://shop.keyst.one/products/keystone-3-pro-co-branded-version'
      )
      expect(link?.target).not.toBe('_blank')
    }
  })

  it('renders only English menus, without language controls or promotions', () => {
    const { container } = render(menu())
    expect(
      container.querySelector('[data-panel="language"], [data-activity-banner]')
    ).toBeNull()
    expect(screen.queryByText('English')).toBeNull()
    expect(screen.queryByText('简体中文')).toBeNull()
    expect(screen.getByText('Blog').closest('a')?.getAttribute('href')).toBe(
      '/'
    )
    expect(
      screen.getByText('Why Air-Gapped').closest('a')?.getAttribute('href')
    ).toBe('/what-is-air-gapped-crypto-wallet-why-air-gapped')
    expect(screen.getByText('Tutorials').closest('a')?.href).toBe(
      'https://guide.keyst.one/'
    )
  })

  it('opens the products panel from the keyboard and closes on Escape', () => {
    render(menu())
    const products = screen.getByRole('button', { name: /^Products/ })
    fireEvent.keyDown(products, { key: 'Enter' })
    expect(products.getAttribute('aria-expanded')).toBe('true')
    fireEvent.keyDown(products, { key: 'Escape' })
    expect(products.getAttribute('aria-expanded')).toBe('false')
  })

  it('closes the mobile menu when Blog already points to the current page', () => {
    window.innerWidth = 390
    render(menu())
    const toggle = screen.getByRole('button', { name: 'Menu' })
    fireEvent.click(toggle)
    fireEvent.click(screen.getByRole('button', { name: /^Learn/ }))
    fireEvent.click(screen.getByText('Blog'))
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
  })

  it.each([390, 1440])(
    'closes Learn when removing the current article hash at %ipx',
    (width) => {
      window.innerWidth = width
      window.history.replaceState(
        null,
        '',
        '/what-is-air-gapped-crypto-wallet-why-air-gapped#key-takeaways'
      )
      render(menu())
      if (width === 390) {
        fireEvent.click(screen.getByRole('button', { name: 'Menu' }))
        expect(document.body.classList.contains('menu-header-mobile')).toBe(
          true
        )
      }
      const learn = screen.getByRole('button', { name: /^Learn/ })
      fireEvent.click(learn)
      const article = screen.getByText('Why Air-Gapped').closest('a')!
      article.addEventListener('click', (event) => event.preventDefault())
      fireEvent.click(article)
      expect(learn.getAttribute('aria-expanded')).toBe('false')
      expect(document.body.classList.contains('menu-header-mobile')).toBe(false)
    }
  )

  it('supports mobile drill-down, back and route changes without language options', () => {
    window.innerWidth = 390
    const { container, rerender } = render(menu())
    const toggle = screen.getByRole('button', { name: 'Menu' })
    fireEvent.click(toggle)
    expect(document.body.classList.contains('menu-header-mobile')).toBe(true)
    expect(container.querySelector('[data-submenu="language"]')).toBeNull()
    const learn = screen.getByRole('button', { name: /^Learn/ })
    fireEvent.click(learn)
    expect(learn.getAttribute('aria-expanded')).toBe('true')
    fireEvent.click(screen.getByRole('button', { name: 'Back to menu' }))
    expect(learn.getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(learn)
    rerender(menu('page=2'))
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(document.body.classList.contains('menu-header-mobile')).toBe(false)
  })
})
