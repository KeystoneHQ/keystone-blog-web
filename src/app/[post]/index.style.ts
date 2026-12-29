import styled, { css } from 'styled-components'
import Popover from '@keystone/web-common/components/Popover'
import { DEVICE_QUERY_MOBILE } from '@/styles/breakpoints'
import Link from 'next/link'

export const PostContainer = styled.div``

export const TopBanner = styled.div`
  background-color: var(--banner-bg-color);
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  padding-top: 80px;
  padding-bottom: 66px;
  gap: 60px;

  picture: {
    max-inline-size: fit-content;
  }

  picture > img {
    object-fit: cover;
  }
  @media ${DEVICE_QUERY_MOBILE} {
    flex-direction: column;
    padding: 48px 24px;
    width: auto;
    picture > img {
      width: 100vw;
      height: auto;
    }
  }
`

export const PostInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  @media ${DEVICE_QUERY_MOBILE} {
    margin-right: 0;
  }
`

export const Title = styled.h1`
  color: var(--title-color);
  width: 560px;
  margin-top: 8px;
  margin-bottom: 32px;
  font-size: 32px;
  font-weight: 600;
  line-height: 48px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  -webkit-line-clamp: 3;
  @media ${DEVICE_QUERY_MOBILE} {
    width: auto;
    font-size: 24px;
    line-height: 32px;
    margin-bottom: 16px;
  }
`

export const Category = styled.span`
  background: ${(props) => props.color};
  width: fit-content;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-family: var(--font-montserrat);
  font-weight: 600;
  font-size: 14px;
  line-height: 22px;
  text-transform: uppercase;
  @media ${DEVICE_QUERY_MOBILE} {
    font-size: 12px;
    line-height: 18px;
  }
`

export const PublishTime = styled.div``

export const PublishTimeAndReadingTime = styled.div`
  align-items: center;
  display: flex;
  flex-direction: row;
  gap: 24px;
  color: var(--label-color);
  font-family: var(--font-open-sans);
  font-size: 18px;
  font-weight: 400;
  line-height: 28px;
  letter-spacing: 0.72px;
  @media ${DEVICE_QUERY_MOBILE} {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 40px;
  }
`

export const ReadingTime = styled.div``

const HoverStyle = css`
  position: relative;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  .default {
    transition: var(--transition);
  }
  .active {
    position: absolute;
    top: 0;
    z-index: 1;
    opacity: 0;
    transition: var(--transition);
  }
  &:hover {
    .default {
      opacity: 0;
    }
    .active {
      opacity: 1;
    }
  }
`
export const BackToHomeContainer = styled.div`
  display: flex;
  gap: 8px;
`

export const BackToHome = styled(Link)`
  ${HoverStyle}
  font-family: Neue Kaine;
  font-weight: 733;
  font-style: Bold;
  font-size: 18px;
  line-height: 26px;
  letter-spacing: 0.02em;
  .active {
    left: 0;
  }
  span {
    color: #b2b6c2;
  }
  &:hover {
    span {
      color: var(--fg-muted-color);
    }
  }
  @media ${DEVICE_QUERY_MOBILE} {
    font-family: Neue Kaine;
    font-weight: 733;
    font-style: Bold;
    font-size: 14px;
    line-height: 20px;
  }
`

export const SharePopover = styled(Popover)`
  .mobile-share {
    top: 0;
    right: -10px;
    min-width: 0;
    padding: 0;
    border-radius: 32px;
  }

  .mobile-share[inert] {
    visibility: hidden;
    transition: none;
  }
`

export const Share = styled.div`
  padding: 0;
  border: 0;
  font-family: Neue Kaine;
  font-weight: 733;
  font-style: Bold;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.02em;
  cursor: default;
  background: transparent;
  span {
    color: #b2b6c2;
  }

  @media ${DEVICE_QUERY_MOBILE} {
    ${HoverStyle}
    gap: 4px;

    .active {
      right: 0;
    }

    &[aria-expanded='true'] picture {
      visibility: hidden;
    }

    &:hover span,
    &:focus-visible span {
      color: var(--bd-primary-color);
    }
  }
`

export const BackToHomeAndShare = styled.div`
  padding: 24px 0;
  margin: 40px;
  font-family: var(--font-montserrat);
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  display: flex;
  justify-content: space-between;
  img {
    width: 24px;
    height: 24px;
  }
  picture {
    height: 24px;
  }
  @media ${DEVICE_QUERY_MOBILE} {
    font-size: 14px;
    line-height: 22px;
    width: calc(100vw - var(--mobile-padding) * 2);
    margin-left: 18px;
    margin-bottom: 0;
    padding-bottom: 0;
    img {
      width: 20px;
      height: 20px;
    }
  }
`

export const TableOfContentsContainer = styled.div`
  width: 300px;
  margin-left: 40px;
  position: sticky;
  top: 84px;
  height: fit-content;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  margin-top: 156px;
`
export const TableOfContentsUl = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const TableOfContentsLi = styled.div<{ depth?: number }>`
  padding-left: ${(props) => (props.depth && props.depth > 2 ? (props.depth - 2) * 16 : 0)}px;
`

export const TableOfContentsLink = styled.a<{ depth?: number }>`
  display: block;
  text-decoration: none;
  padding: 12px 10px;
  border-radius: 4px;
  transition: all 0.2s ease;
  color: var(--banner-bg-color);
  ${(props) => {
    return props.depth === 2
      ? css`
          font-family: Neue Kaine;
          font-weight: 650;
          font-size: 18px;
          line-height: 26px;
          letter-spacing: 0.02em;
        `
      : css`
          font-family: Open Sans;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          letter-spacing: 0.02em;
        `
  }}

  &:hover {
    color: var(--link-color);
    background-color: rgba(31, 90, 255, 0.1);
  }
`

export const BodyContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  max-width: 1580px;
  margin: 0 auto;
  padding: 0 40px;
  gap: 40px;
  @media ${DEVICE_QUERY_MOBILE} {
    width: 100vw;
    padding: 0;
  }
`

export const ArticleContainer = styled.div`
  @media ${DEVICE_QUERY_MOBILE} {
    width: 100vw;
  }
`

export const Summary = styled.div`
  margin: 20px 40px;
  padding: 24px;
  width: 880px;
  background: #f5f7fc;
  @media ${DEVICE_QUERY_MOBILE} {
    width: auto;
    margin: 20px 24px 0 24px;
    padding: 16px 12px;
  }
`

export const SummaryTitle = styled.h2`
  font-family: Neue Kaine;
  font-weight: 650;
  font-style: Semi Bold;
  font-size: 18px;
  line-height: 26px;
  letter-spacing: 2%;
  color: #5d657a;
  margin-bottom: 10px;
  @media ${DEVICE_QUERY_MOBILE} {
    font-size: 14px;
    line-height: 20px;
  }
`

export const SummaryContent = styled.div`
  font-family: Open Sans;
  font-weight: 400;
  white-space: pre-wrap;
  font-style: Regular;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 2%;
  color: #5d657a;
  @media ${DEVICE_QUERY_MOBILE} {
    font-size: 14px;
    line-height: 22px;
  }
`

export const BodyText = styled.div`
  font-family: var(--font-open-sans);
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0.02em;
  width: 880px;
  margin: 20px 40px;
  color: var(--banner-bg-color);
  @media ${DEVICE_QUERY_MOBILE} {
    width: auto;
    padding: 32px 24px 40px 24px;
    margin: 0 auto;
  }

  --md-space-xxs: 8px;
  --md-space-xs: 12px;
  --md-space-sm: 16px;
  --md-space-md: 24px;
  --md-space-lg: 32px;

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    scroll-margin-top: 80px;
  }

  > *:first-child {
    margin-top: 0;
  }

  > *:last-child {
    margin-bottom: 0;
  }

  h1 {
    margin: var(--md-space-lg) 0 var(--md-space-md);
  }

  h4,
  fieldset,
  form,
  dl,
  dir,
  menu {
    margin: var(--md-space-sm) 0;
  }

  h5 {
    font-size: 0.83em;
    margin: var(--md-space-sm) 0 var(--md-space-xs);
  }

  h6 {
    font-size: 0.75em;
    margin: var(--md-space-sm) 0 var(--md-space-xs);
  }

  hr {
    display: none;
  }

  a {
    color: var(--link-color);
    text-decoration: none;
    position: relative;
    overflow-wrap: anywhere;
    word-break: break-word;
    &::after {
      content: '';
      position: absolute;
      display: inline-block;
      left: 0;
      bottom: 4px;
      width: 0;
      height: 1px;
      background: var(--link-color);
      transition: width 0.25s ease-in-out;
    }

    &:hover {
      &::after {
        width: 100%;
      }
    }
  }
  h2 {
    font-family: var(--font-neue-kaine);
    font-weight: 650;
    font-size: 22px;
    line-height: 32px;
    letter-spacing: 0;
    margin: var(--md-space-lg) 0 var(--md-space-sm);
    @media ${DEVICE_QUERY_MOBILE} {
      font-size: 18px;
      line-height: 26px;
      margin: var(--md-space-md) 0 var(--md-space-md);
    }
  }
  h3 {
    font-family: var(--font-neue-kaine);
    font-weight: 650;
    font-size: 18px;
    line-height: 26px;
    letter-spacing: 0.02em;
    margin: var(--md-space-md) 0 var(--md-space-xs);
    @media ${DEVICE_QUERY_MOBILE} {
      font-size: 14px;
      line-height: 20px;
      margin: 20px 0 var(--md-space-sm);
    }
  }
  p {
    font-family: var(--font-open-sans);
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    letter-spacing: 0.02em;
    margin: 0 0 var(--md-space-sm);
    @media ${DEVICE_QUERY_MOBILE} {
      font-size: 14px;
      line-height: 22px;
    }
  }
  p + p {
    margin-top: 0;
  }
  pre {
    margin: var(--md-space-sm) 0;
    padding: 12px;
    background-color: #f9f9f9;
    border-radius: 8px;
    white-space: pre-wrap;
    overflow: auto;
  }
  .twitter-tweet {
    margin-right: auto;
    margin-left: auto;
  }
  img {
    width: 100%;
    padding: 0 180px;
    background-color: white;
    margin: var(--md-space-sm) 0;
    @media ${DEVICE_QUERY_MOBILE} {
      width: 100%;
      padding: 0;
    }
  }
  ul {
    margin: var(--md-space-sm) 0;
    padding-left: 48px;
    list-style-type: disc;
  }
  ol {
    margin: var(--md-space-sm) 0;
    padding-left: 48px;
  }
  ul ul,
  ul ol,
  ol ul,
  ol ol {
    margin: var(--md-space-xxs) 0;
    padding-left: 32px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: var(--md-space-sm) 0;
    display: block;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  center {
    font-family: var(--font-montserrat);
    font-weight: 700;
    font-size: 18px;
    line-height: 28px;
    letter-spacing: 2%;
  }
  thead {
    background-color: #f5f7fc;
  }
  th,
  td {
    border: 1px solid #d8dbe7;
    padding: 10px 12px;
    text-align: left;
    white-space: nowrap;
    font-size: 16px;
    line-height: 24px;
    @media ${DEVICE_QUERY_MOBILE} {
      font-size: 12px;
      line-height: 18px;
    }
  }
  th {
    font-weight: 700;
  }
  li {
    font-size: 18px;
    line-height: 28px;
    margin: var(--md-space-xxs) 0;
    @media ${DEVICE_QUERY_MOBILE} {
      font-size: 14px;
      line-height: 22px;
    }
  }
  li > p {
    margin: var(--md-space-lg) 0;
  }
  blockquote {
    background-color: var(--quote-bg-color);
    border-left: solid 2px var(--quote-border-color);
    padding: 20px 32px;
    margin: var(--md-space-sm) 0;
    & > :first-child {
      margin-top: 0;
    }
    & > :last-child {
      margin-bottom: 0;
    }
    p {
      margin: 0;
    }
  }
  p.markdown-alert-title {
    display: none;
  }
  .markdown-alert-note {
    p:nth-child(2) {
      color: var(--link-color);
      font-size: 16px;
      margin: 20px 0 0 0;
      padding: 16px 14px;
      background-color: var(--note-bg-color);
      display: flex;
      align-items: center;
      &::before {
        content: url('/note.svg');
        height: 24px;
        margin-right: 12px;
        display: block;
      }
    }
  }
  .markdown-alert-warning {
    p:nth-child(2) {
      color: var(--warning-font-color);
      font-size: 16px;
      margin: 20px 0 0 0;
      padding: 16px 14px;
      background-color: var(--warning-bg-color);
      display: flex;
      align-items: center;
      &::before {
        content: url('/warning.svg');
        height: 24px;
        margin-right: 12px;
        display: block;
      }
    }
  }
`

export const ShareMediaContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 156px;
`
