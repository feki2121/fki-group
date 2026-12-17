import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type ProductInfoCardProps = {
  title: string
  items: string[]
  emptyMessage: string
}

export function ProductInfoCard({ title, items, emptyMessage }: ProductInfoCardProps) {
  return (
    <Card className="product-info-card">
      <CardHeader className="product-info-card-header">
        <CardTitle role="heading" aria-level={2}>{title}</CardTitle>
      </CardHeader>
      <CardContent className="product-info-card-content">
        {items.length > 0 ? (
          <ul>
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        ) : (
          <p>{emptyMessage}</p>
        )}
      </CardContent>
    </Card>
  )
}
