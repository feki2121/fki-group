import { BadgeCheck, Code2, Gauge, Handshake, SlidersHorizontal, Wrench, type LucideIcon } from 'lucide-react'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import type { getAdvantages } from '@/lib/company-content'

type AdvantageEntry = Awaited<ReturnType<typeof getAdvantages>>[number]
type AdvantageIconName = AdvantageEntry['icon']

const advantageIcons = {
  personalized: SlidersHorizontal,
  expertise: Code2,
  performance: Gauge,
  partnership: Handshake,
  support: Wrench,
  quality: BadgeCheck,
} satisfies Record<AdvantageIconName, LucideIcon>

export function AdvantageCard({ advantage }: { advantage: AdvantageEntry }) {
  const Icon = advantageIcons[advantage.icon]

  return (
    <Card className="advantage-card">
      <CardHeader className="advantage-card-header">
        <span className="advantage-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.7} /></span>
        <CardTitle className="advantage-title" role="heading" aria-level={3}>{advantage.title}</CardTitle>
      </CardHeader>
    </Card>
  )
}
