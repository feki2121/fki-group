import Link from 'next/link'
import { ArrowRight, BriefcaseBusiness, Building2, ClipboardList, Coins, Vote, Workflow, type LucideIcon } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const iconByType = {
  commercial: BriefcaseBusiness,
  finance: Coins,
  cabinet: Building2,
  interventions: ClipboardList,
  voting: Vote,
  custom: Workflow,
} satisfies Record<string, LucideIcon>

type SolutionCardProps = {
  slug: string
  title: string
  description: string
  icon: keyof typeof iconByType
  features: string[]
}

export function SolutionCard({ slug, title, description, icon, features }: SolutionCardProps) {
  const Icon = iconByType[icon]

  return (
    <Card className="solution-card">
      <CardHeader className="solution-card-header">
        <span className="solution-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.7} /></span>
        <CardTitle className="solution-card-title" role="heading" aria-level={3}>{title}</CardTitle>
        <CardDescription className="solution-card-description">{description}</CardDescription>
      </CardHeader>
      <CardContent className="solution-card-content">
        <ul className="solution-feature-list" aria-label={`Fonctionnalités de ${title}`}>
          {features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      </CardContent>
      <CardFooter className="solution-card-footer">
        <Link href={`/solutions/${slug}`} aria-label={`En savoir plus sur ${title}`}>
          En savoir plus <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </CardFooter>
    </Card>
  )
}
