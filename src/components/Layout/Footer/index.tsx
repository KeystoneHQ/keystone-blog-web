'use client'

import CommonFooter from '@keystone/web-common/layouts/Footer'
import LayoutLink from '../shared/LayoutLink'
import { footerLinks } from './navigation'

export default function Footer() {
  return (
    <CommonFooter
      Link={LayoutLink}
      links={footerLinks}
      socialLinkRel="noopener noreferrer"
    />
  )
}
