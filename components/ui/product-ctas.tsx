import Link from 'next/link'
import { ArrowRight, FileText } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'

export function ProductCtas() {
  return (
    <div className="product-ctas">
      <Link className={buttonVariants({ size: 'lg' })} href="/#contact">
        Demander une démonstration <ArrowRight aria-hidden="true" data-icon="inline-end" />
      </Link>
      <Link className={buttonVariants({ variant: 'outline', size: 'lg' })} href="/#contact">
        Obtenir un devis <FileText aria-hidden="true" data-icon="inline-start" />
      </Link>
    </div>
  )
}
