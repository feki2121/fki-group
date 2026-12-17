import { Code2, Headphones, Lightbulb, Search, type LucideIcon } from 'lucide-react'
import type { getProcessSteps } from '@/lib/company-content'

type ProcessStepEntry = Awaited<ReturnType<typeof getProcessSteps>>[number]
type ProcessIconName = ProcessStepEntry['icon']

const processIcons = {
  analysis: Search,
  design: Lightbulb,
  development: Code2,
  support: Headphones,
} satisfies Record<ProcessIconName, LucideIcon>

export function ProcessStep({ step }: { step: ProcessStepEntry }) {
  const Icon = processIcons[step.icon]

  return (
    <li className="process-step">
      <div className="process-step-meta">
        <span className="process-step-number">{String(step.order).padStart(2, '0')}</span>
        <Icon aria-hidden="true" size={20} strokeWidth={1.7} />
      </div>
      <h4>{step.title}</h4>
    </li>
  )
}
