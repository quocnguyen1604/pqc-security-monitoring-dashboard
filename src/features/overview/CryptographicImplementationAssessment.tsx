import { AlertTriangle, FileSearch, KeyRound, Server, ShieldAlert } from 'lucide-react'
import { cryptographicImplementationAssessment as assessment } from '../../data/cryptographicAssessment'
import type { CryptographicAssessmentItem } from '../../types/cryptographicAssessment'
import { StatusBadge } from '../../components/ui/StatusBadge'

const items: Array<{ item: CryptographicAssessmentItem; icon: typeof KeyRound }> = [
  { item: assessment.implementation, icon: KeyRound },
  { item: assessment.library, icon: FileSearch },
  { item: assessment.prototypeApplicability, icon: ShieldAlert },
  { item: assessment.productionEnvironment, icon: Server },
]

const statusTone = {
  'Not identified': 'neutral',
  'Not applicable to prototype': 'info',
  'Not assessed': 'warning',
} as const

export function CryptographicImplementationAssessment() {
  return (
    <section aria-labelledby="crypto-assessment-title" className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70">
      <div className="border-b border-slate-800 px-5 py-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 id="crypto-assessment-title" className="font-semibold text-slate-100">{assessment.title}</h3>
            <p className="mt-1 max-w-3xl text-sm leading-5 text-slate-400">{assessment.description}</p>
          </div>
        </div>
      </div>

      <dl className="grid gap-px bg-slate-800 sm:grid-cols-2">
        {items.map(({ item, icon: Icon }) => (
          <div key={item.label} className="min-w-0 bg-slate-950/30 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-sm font-medium text-slate-200">
                <Icon size={16} className="shrink-0 text-slate-400" aria-hidden="true" />
                {item.label}
              </dt>
              <StatusBadge tone={statusTone[item.status]}>{item.status}</StatusBadge>
            </div>
            <dd className="mt-2 text-xs leading-5 text-slate-400">{item.explanation}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-4 border-t border-slate-800 px-5 py-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <p className="text-sm leading-6 text-slate-300">
          ML-KEM-768 references in this dashboard are synthetic algorithm labels. They do not show that a device performed ML-KEM or that cryptographic protection was verified.
        </p>
        <div>
          <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <AlertTriangle size={14} className="text-amber-300" aria-hidden="true" />
            Assessment limits
          </h4>
          <ul className="mt-2 grid gap-x-4 gap-y-1.5 text-xs leading-5 text-slate-500 sm:grid-cols-2">
            {assessment.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
