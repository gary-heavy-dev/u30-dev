import { PortableTextParser } from 'components/PortableTextParser'
import Seo from 'components/Seo'
import Grid from 'components/Structure/Grid'
import Section from 'components/Structure/Section'
import { getClient, getGeneralPageSettings } from 'lib/sanity.client'
import { buildMetadata } from 'lib/seo'
import { getSharedStaticProps, Query, SharedPageProps } from 'lib/shared-props'
import { GetStaticPaths, GetStaticProps, GetStaticPropsContext } from 'next'
import { useEffect, useRef } from 'react'
import FlexibleSections from 'sections/FlexibleSections'
import type { GeneralPageSettings } from 'types/pages'

type PageProps = SharedPageProps & { pageSettings: GeneralPageSettings }

async function runUserScripts(scripts: HTMLScriptElement[]) {
  for (const script of scripts) {
    if (script.src) {
      await new Promise<void>((resolve, reject) => {
        const scriptElement = document.createElement('script')
        scriptElement.src = script.src
        scriptElement.async = false

        for (const attr of Array.from(script.attributes)) {
          scriptElement.setAttribute(attr.name, attr.value)
        }

        scriptElement.innerHTML = script.innerHTML
        scriptElement.onload = () => resolve()
        scriptElement.onerror = () => reject()
        document.body.appendChild(scriptElement)
      })
    } else {
      const scriptElement = document.createElement('script')
      if (script.textContent) scriptElement.textContent = script.textContent
      document.body.appendChild(scriptElement)
    }
  }
}

export default function DynamicPage(props: PageProps) {
  const { pageSettings, settings } = props
  const { flexibleSections, seoPage, title, body, oneTrustNoticeSnippet } = pageSettings
  const meta = buildMetadata({ seoPage, globalSeo: settings.seo })
  const oneTrustNoticeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!oneTrustNoticeSnippet || !oneTrustNoticeRef.current) return

    oneTrustNoticeRef.current.innerHTML = oneTrustNoticeSnippet

    const scripts = Array.from(
      oneTrustNoticeRef.current.querySelectorAll('script')
    ) as HTMLScriptElement[]

    runUserScripts(scripts)
  }, [oneTrustNoticeSnippet])

  return (
    <>
      <Seo {...meta} />
      <Section className="text-dark-green mb-21 lg:mb-25">
        <Grid>
          {title && (
            <h1 className="h3 col-span-full mb-6 lg:mb-10 lg:col-start-3 lg:col-span-6">{title}</h1>
          )}
          {body && (
            <div className="col-span-full lg:col-start-3 lg:col-span-6 text-body-small">
              <PortableTextParser content={body} />
            </div>
          )}

          {oneTrustNoticeSnippet && (
            <div
              ref={oneTrustNoticeRef}
              className="col-span-full lg:col-start-3 lg:col-span-6 text-body-small hihi"
            />
          )}
        </Grid>
      </Section>
      {flexibleSections && (
        <Section>
          <FlexibleSections sections={flexibleSections} />
        </Section>
      )}
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const client = getClient()
  const pages = await client.fetch(`*[_type == "page" && defined(slug.current)].slug.current`)

  const paths = pages.map((slug) => ({
    params: { slug: slug },
  }))

  return {
    paths,
    fallback: 'blocking',
  }
}

export const getStaticProps: GetStaticProps = async (ctx: GetStaticPropsContext<Query>) => {
  try {
    const { slug } = ctx.params || {}

    if (!slug || typeof slug !== 'string') {
      return { notFound: true }
    }

    const sharedProps = await getSharedStaticProps(ctx)
    const client = getClient()
    const pageSettings = await getGeneralPageSettings(client, slug)

    if (!pageSettings) {
      return { notFound: true }
    }

    return {
      props: {
        ...sharedProps.props,
        pageSettings,
      },
    }
  } catch (error) {
    return {
      notFound: true,
    }
  }
}
