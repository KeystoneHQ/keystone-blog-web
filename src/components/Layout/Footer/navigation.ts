import type { FooterLinks } from '@keystone/web-common/layouts/Footer'
import {
  MAIN_SITE,
  NEXUS_APP,
  SHOP_SITE,
  TELEGRAM,
  TWITTER,
} from '@/constants/links'
import { headerLinks } from '../Header/navigation'

export const footerLinks: FooterLinks = {
  aboutUs: `${MAIN_SITE}/about-us`,
  nexus: NEXUS_APP,
  firmware: headerLinks.firmware,
  suggestWalletAssets: headerLinks.suggestAssets,
  supportedCoins: `${MAIN_SITE}/supported-crypto-assets/`,
  btcOnly: headerLinks.btcOnly,
  privacyPromises: `${MAIN_SITE}/privacy-promises`,
  ensDatabase: 'https://github.com/KeystoneHQ/ENS-meta-repo/releases',
  abiPack:
    'https://github.com/KeystoneHQ/Smart-Contract-Metadata-Registry/releases',
  orderImpactCheck: `${MAIN_SITE}/order-impact-check`,
  termsOfConditions: `${MAIN_SITE}/terms-of-conditions`,
  privacyPolicy: `${MAIN_SITE}/privacy-policy`,
  cookiePolicy: `${MAIN_SITE}/cookie-policy`,
  shippingPolicy: `${MAIN_SITE}/shipping-policy`,
  refundPolicy: `${MAIN_SITE}/refund-policy`,
  resellers: `${MAIN_SITE}/resellers`,
  affiliateProgram: headerLinks.affiliates,
  bountyProgram: `${MAIN_SITE}/bug-bounty-program`,
  metamask: headerLinks.metamask,
  zcash: headerLinks.zcash,
  shippingRegions: `${MAIN_SITE}/shipping-regions`,
  trackOrder: `${SHOP_SITE}/apps/17TRACK`,
  twitter: TWITTER,
  telegram: TELEGRAM,
}
