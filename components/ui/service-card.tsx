import { Cloud, Code2, Headphones, Lightbulb, Monitor, Smartphone, Workflow, Wrench, type LucideIcon } from 'lucide-react'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { getServices } from '@/lib/services'

type ServiceEntry = Awaited<ReturnType<typeof getServices>>[number]
type ServiceIconName = ServiceEntry['icon']

const serviceIcons = {
  web: Code2,
  desktop: Monitor,
  mobile: Smartphone,
  custom: Workflow,
  maintenance: Wrench,
  support: Headphones,
  hosting: Cloud,
  consulting: Lightbulb,
} satisfies Record<ServiceIconName, LucideIcon>

function ServiceIcon({ name, size = 21 }: { name: ServiceIconName; size?: number }) {
  const Icon = serviceIcons[name]
  return <Icon aria-hidden="true" size={size} strokeWidth={1.7} />
}

export function ServiceCard({ service }: { service: ServiceEntry }) {
  return (
    <Card className="service-card">
      <CardHeader className="service-card-header">
        <span className="service-card-icon"><ServiceIcon name={service.icon} /></span>
        <CardTitle className="service-card-title" role="heading" aria-level={3}>{service.title}</CardTitle>
        <CardDescription className="service-card-description">{service.description}</CardDescription>
      </CardHeader>
    </Card>
  )
}

export function ServiceHighlight({ service }: { service: ServiceEntry }) {
  return (
    <li className="service-highlight">
      <span className="service-highlight-icon"><ServiceIcon name={service.icon} size={19} /></span>
      <div>
        <h4>{service.title}</h4>
        <p>{service.description}</p>
      </div>
    </li>
  )
}
