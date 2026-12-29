import { fireEvent, render, screen } from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import Footer from '.'
import { messages } from '../messages'

function renderFooter() {
  return render(
    <IntlProvider locale="en" messages={messages}>
      <Footer />
    </IntlProvider>
  )
}

describe('Blog Footer', () => {
  it('keeps Blog in the current tab and uses the shared navigation', () => {
    renderFooter()
    const blog = screen.getByText('Blog').closest('a')
    expect(blog?.getAttribute('href')).toBe('/')
    expect(blog?.target).not.toBe('_blank')
    expect(screen.queryByText('Roadmap')).toBeNull()
    expect(screen.getByText('Cookie Policy').closest('a')?.href).toBe(
      'https://keyst.one/cookie-policy'
    )
    expect(screen.getByText(/Order Impact Check/i).closest('a')?.href).toBe(
      'https://keyst.one/order-impact-check'
    )
    expect(screen.getByText('About Us').closest('a')?.href).toBe(
      'https://keyst.one/about-us'
    )
  })

  it('renders the common contact, payment, social and copyright content', () => {
    renderFooter()
    expect(screen.getByText('support@keyst.one').closest('a')?.href).toBe(
      'mailto:support@keyst.one'
    )
    expect(screen.getByAltText('paypal')).toBeTruthy()
    expect(screen.getByTitle('Telegram').getAttribute('href')).toBe(
      'https://t.me/KeystoneWallet'
    )
    expect(
      screen.getByText(new RegExp(String(new Date().getFullYear())))
    ).toBeTruthy()
  })

  it('scrolls to the top', () => {
    const scroll = jest.spyOn(window, 'scrollTo').mockImplementation(() => {})
    renderFooter()
    fireEvent.click(screen.getByRole('button', { name: 'Scroll to top' }))
    expect(scroll).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'smooth' })
    scroll.mockRestore()
  })
})
