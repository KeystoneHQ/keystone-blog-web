import type { ReactNode } from 'react'
import BlogLayout from './BlogLayout'
import Footer from './Footer'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <BlogLayout>
      <main>{children}</main>
      <Footer />
    </BlogLayout>
  )
}
