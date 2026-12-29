'use client'

import { usePathname } from 'next/navigation'
import CommonHeader from '@keystone/web-common/layouts/Header'
import Button from '@keystone/web-common/components/Button'
import Img from '@keystone/web-common/components/Img'
import { NEXUS_APP } from '@/constants/links'
import LayoutLink from '../shared/LayoutLink'
import { allProducts, headerLinks, productLinks } from './navigation'

export default function Header({ routeKey }: { routeKey?: string }) {
  const pathname = usePathname()
  return (
    <CommonHeader
      Link={LayoutLink}
      Button={Button}
      Image={Img}
      pathname={pathname}
      routeKey={routeKey}
      hash=""
      manageScroll={false}
      showLanguageSelector={false}
      links={headerLinks}
      productLinks={productLinks}
      allProducts={allProducts}
      buy={{ href: allProducts, analyticsTo: allProducts }}
      onApp={() => window.location.assign(NEXUS_APP)}
    />
  )
}
