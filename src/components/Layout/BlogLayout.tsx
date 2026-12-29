'use client'

import { Suspense, useEffect, useState, type ReactNode } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { IntlProvider } from 'react-intl'
import { GA_MEASUREMENT_ID, initTracking } from '@keystone/web-common/tracking'
import { BLOG_HOME_PAGE } from '@/constants/links'
import Header from './Header'
import { messages } from './messages'

// Keep search params behind their own boundary so the menu is pre-rendered.
function RouteObserver({ onChange }: { onChange: (_query: string) => void }) {
  const pathname = usePathname()
  const query = useSearchParams().toString()

  useEffect(() => {
    onChange(query)
    if (window.location.origin !== BLOG_HOME_PAGE) return
    const tracking = initTracking({
      english: messages,
      google: { measurementId: GA_MEASUREMENT_ID },
    })
    // Automatic page views are enabled. Only update the shared click context.
    tracking?.onPageViewed()
  }, [pathname, query, onChange])

  return null
}

export default function BlogLayout({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('')
  return (
    <IntlProvider locale="en" messages={messages}>
      <Suspense fallback={null}>
        <RouteObserver onChange={setQuery} />
      </Suspense>
      <Header routeKey={query} />
      {children}
    </IntlProvider>
  )
}
