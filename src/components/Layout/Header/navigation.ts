import type {
  HeaderLinks,
  HeaderProps,
} from '@keystone/web-common/layouts/Header'
import { MAIN_SITE, SHOP_SITE } from '@/constants/links'

export const allProducts = `${SHOP_SITE}/collections`
const products = `${SHOP_SITE}/products`
const edition = `${products}/keystone-3-pro-co-branded-version`

export const productLinks = {
  k3Pro: `${products}/keystone-3-pro`,
  k3ProBundlePack: `${products}/keystone-bundle-pack`,
  k3ProLimitedEdition: edition,
  k3ProNFTCustomization: `${products}/keystone-3-pro-customization`,
  k3ProForgeBox: `${products}/forgebox`,
  tablet: `${products}/keystone-tablet`,
  tabletPlus: `${products}/keystone-tablet-plus`,
  tabletPunch: `${products}/keystone-tablet-punch`,
  pouch2: `${products}/keystone-wallet-pouch`,
  pouch: `${products}/keystone-wallet-protective-leather-pouch`,
} satisfies Required<HeaderProps['productLinks']>

export const headerLinks: HeaderLinks = {
  supportAssetsAndWallets: `${MAIN_SITE}/supported-wallets-and-assets`,
  firmware: `${MAIN_SITE}/firmware`,
  btcOnly: `${MAIN_SITE}/btc-only`,
  openSource: `${MAIN_SITE}/open-source`,
  authentication: `${MAIN_SITE}/authentication`,
  suggestAssets:
    'https://docs.google.com/forms/d/e/1FAIpQLSeaUn_GxkxNzNEeKx5s9CQFtB3YDW_Twmf0rARqeJVsUV2QlQ/viewform?usp=sf_link',
  getStarted: `${MAIN_SITE}/get-started`,
  expertReviews: `${MAIN_SITE}/expert-reviews`,
  affiliates: `${MAIN_SITE}/affiliates`,
  metamask: `${MAIN_SITE}/metamask`,
  okx: `${MAIN_SITE}/okx`,
  zcash: `${MAIN_SITE}/zcash`,
  limitedEditions: {
    Solflare: edition,
    OKX: edition,
    Safe: edition,
    all: edition,
  },
}
