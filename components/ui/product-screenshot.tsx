import Image from 'next/image'
import { cn } from '@/lib/utils'

type ProductScreenshotProps = {
  src: string
  alt: string
  caption: string
  featured?: boolean
  priority?: boolean
}

export function ProductScreenshot({ src, alt, caption, featured = false, priority = false }: ProductScreenshotProps) {
  return (
    <figure className={cn('product-screenshot', featured && 'product-screenshot-featured')}>
      <div className="product-screenshot-frame">
        <Image src={src} alt={alt} width={1280} height={800} sizes={featured ? '(max-width: 800px) 100vw, 54vw' : '(max-width: 800px) 100vw, 40vw'} priority={priority} />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
