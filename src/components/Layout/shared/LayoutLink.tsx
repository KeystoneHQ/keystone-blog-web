import type { AnchorHTMLAttributes } from 'react'
import Link from 'next/link'
import CommonLink, {
  type LinkProps,
} from '@keystone/web-common/components/Link'
import { BLOG_HOME_PAGE, MAIN_SITE, SHOP_SITE } from '@/constants/links'

function BlogLink({
  to,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  return <Link {...props} href={to} />
}

export default function LayoutLink({
  href,
  to,
  blank,
  target,
  rel,
  ...props
}: LinkProps) {
  // The shared logo uses to="/". The Blog menu entry has its own absolute href.
  const url = to === '/' ? MAIN_SITE : href || to
  if (!url) return <CommonLink {...props} />

  const internal =
    url === BLOG_HOME_PAGE || url.startsWith(`${BLOG_HOME_PAGE}/`)
  if (internal || (url.startsWith('/') && !url.startsWith('//'))) {
    const path = internal ? url.slice(BLOG_HOME_PAGE.length) || '/' : url
    return <CommonLink {...props} as={BlogLink} to={path} />
  }

  // Common treats absolute links as external, including our own sites.
  const sameTab = [MAIN_SITE, SHOP_SITE].some(
    (site) => url === site || url.startsWith(`${site}/`)
  )
  const openInNewTab = target ? target === '_blank' : blank && !sameTab
  return (
    <CommonLink
      {...props}
      href={url}
      target={openInNewTab ? '_blank' : target}
      rel={openInNewTab ? (rel ?? 'noopener noreferrer') : rel}
    />
  )
}
