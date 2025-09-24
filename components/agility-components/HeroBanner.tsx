import React from "react"
import { AgilityPic, ImageField, URLField, UnloadedModuleProps } from "@agility/nextjs"
import Link from "next/link"
import { getContentItem } from "lib/cms/getContentItem"

interface IHeroBanner {
  title?: string
  subtitle?: string
  description?: string
  image?: ImageField
  cTALabel?: string
  cTAUrl?: URLField | string
  highPriority?: string
}

const isUrlAbsolute = (url: string) =>
  url.indexOf("://") > 0 || url.indexOf("//") === 0

const HeroBanner = async ({ module, languageCode }: UnloadedModuleProps) => {
  const { fields, contentID } = await getContentItem<IHeroBanner>({
    contentID: module.contentid,
    languageCode,
  })

  // Use your exact keys
  const ctaLabel = fields.cTALabel ?? ""
  const rawUrl = fields.cTAUrl ?? ""
  const href = typeof rawUrl === "string" ? rawUrl : (rawUrl as URLField)?.href ?? ""
  const target = typeof rawUrl === "string" ? "_self" : (rawUrl as URLField)?.target ?? "_self"

  const priority = fields.highPriority === "true"

  const CTA =
    ctaLabel && href ? (
      isUrlAbsolute(href) ? (
        <a href={href} target={target} className="inline-block mt-6 px-5 py-3 rounded-xl bg-black text-white">
          {ctaLabel}
        </a>
      ) : (
        <Link href={href} className="inline-block mt-6 px-5 py-3 rounded-xl bg-black text-white">
          {ctaLabel}
        </Link>
      )
    ) : null

  return (
    <section className="w-full bg-gray-50 py-12 md:py-20" data-agility-component={contentID}>
      <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <div>
          {!!fields.subtitle && <div className="font-bold text-primary-500 text-sm uppercase">{fields.subtitle}</div>}
          {!!fields.title && <h1 className="text-3xl md:text-5xl font-semibold mt-2">{fields.title}</h1>}
          {!!fields.description && (
            <div className="prose mt-4" dangerouslySetInnerHTML={{ __html: fields.description }} />
          )}
          {CTA}
        </div>
        {!!fields.image?.url && (
          <div className="md:justify-self-end">
            <AgilityPic
              image={fields.image}
              className="rounded-lg object-cover object-center"
              priority={priority}
              fallbackWidth={800}
              sources={[
                { media: "(min-width: 1280px)", width: 800 },
                { media: "(min-width: 640px)", width: 640 },
                { media: "(max-width: 639px)", width: 640 },
              ]}
            />
          </div>
        )}
      </div>
    </section>
  )
}

export default HeroBanner
