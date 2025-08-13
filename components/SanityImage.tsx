import type { SanityImageSource } from '@sanity/image-url/lib/types/types'
import { getSanityImageConfig } from 'lib/sanity.client'
import Image from 'next/image'
import { useNextSanityImage } from 'next-sanity-image'
import { useState } from 'react'

interface Props {
  asset: SanityImageSource
  alt: string
  className?: string
  priority?: boolean
  layoutSwitch?: number
  maxWidth?: number
  style?: React.CSSProperties
}

export const SanityImage = ({
  asset,
  alt,
  className = '',
  priority,
  layoutSwitch = 768,
  maxWidth = 800,
  style,
}: Props) => {
  const imageProps = useNextSanityImage(getSanityImageConfig(), asset)
  const [loaded, setLoaded] = useState(false)

  if (!imageProps) return null

  return (
    <Image
      {...imageProps}
      alt={alt}
      sizes={`(max-width: ${layoutSwitch}px) 100vw, ${maxWidth}px`}
      className={`${className} fade-image ${loaded ? 'is-loaded' : ''}`}
      priority={priority}
      onLoadingComplete={() => setLoaded(true)}
      {...(style ? { style } : {})}
    />
  )
}
