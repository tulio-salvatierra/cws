import { useState } from 'react'

const STATUS_LABELS = { open: 'Open', done: 'Done', not_applicable: 'N/A' }

export default function ClientJourney({ project, journey, available, busy, onAction }) {
  const [openStage, setOpenStage] = useState(journey?.current_stage || null)
  if (!available) {
    return <section className="mt-8 rounded-3xl border border-amber-300/30 bg-amber-300/[0.06] p-5"><h2 className="text-2xl font-semibold">Client journey</h2><p className="mt-1 text-sm text-amber-100">The journey checklist is unavailable right now. The rest of the project still works.</p></section>
  }
  if (!journey) return null
  const setStatus = (stepKey, status) => onAction({ action: 'update_journey_step', project_id: project.id, step_key: stepKey, status })

  return <section className="mt-8 rounded-3xl border border-orange-300/20 bg-orange-300/[0.04] p-5" aria-labelledby="client-journey-heading">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-200">Close to renewal</p>
        <h2 id="client-journey-heading" className="mt-2 text-2xl font-semibold">Client journey</h2>
        <p className="mt-1 text-sm text-slate-300">{journey.next_step ? <>Next: {journey.next_step.label}{journey.next_step.skill && <span className="text-slate-400"> · skill: <code>{journey.next_step.skill}</code></span>}</> : 'Every step is done or marked N/A.'}</p>
      </div>
      <div className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-right">
        <p className="text-xs uppercase tracking-wide text-slate-400">Work done</p>
        <p className="mt-1 text-xl font-semibold">{journey.percent}%</p>
        <p className="text-xs text-slate-400">{journey.done_count}/{journey.applicable_count} steps</p>
      </div>
    </div>
    <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Client journey progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={journey.percent}><div className="h-full rounded-full bg-orange-300" style={{ width: `${journey.percent}%` }} /></div>
    <ol className="mt-5 space-y-3">
      {journey.stages.map((stage, index) => {
        const expanded = openStage === stage.key
        return <li key={stage.key} className={`rounded-2xl border p-4 ${stage.key === journey.current_stage ? 'border-orange-300/50 bg-white/[0.06]' : 'border-white/10 bg-white/[0.03]'}`}>
          <button type="button" aria-expanded={expanded} onClick={() => setOpenStage(expanded ? null : stage.key)} className="flex w-full flex-wrap items-center justify-between gap-3 text-left">
            <span className="text-lg font-semibold"><span className="mr-2 text-sm text-orange-200">{String(index + 1).padStart(2, '0')}</span>{stage.label}{stage.key === journey.current_stage && <span className="ml-2 rounded-full border border-orange-300/50 px-2 py-0.5 text-xs text-orange-100">Current</span>}</span>
            <span className="text-sm text-slate-300">{stage.complete ? 'Complete' : `${stage.done_count}/${stage.applicable_count}`} · {stage.percent}%</span>
          </button>
          {expanded && <ul className="mt-4 space-y-2">
            {stage.steps.map((step) => <li key={step.key} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-950/30 p-3">
              <label className="flex min-w-0 flex-1 items-start gap-3 text-sm">
                <input type="checkbox" className="mt-0.5 h-5 w-5 accent-orange-300" checked={step.status === 'done'} disabled={busy || step.status === 'not_applicable'} onChange={(event) => setStatus(step.key, event.target.checked ? 'done' : 'open')} />
                <span className={step.status === 'not_applicable' ? 'text-slate-500 line-through' : 'text-slate-100'}>{step.label}{step.skill && <span className="block text-xs text-slate-400">skill: <code>{step.skill}</code></span>}</span>
              </label>
              <button type="button" disabled={busy} onClick={() => setStatus(step.key, step.status === 'not_applicable' ? 'open' : 'not_applicable')} className="rounded-full border border-white/20 px-3 py-1 text-xs text-slate-300 disabled:opacity-50" aria-label={`${step.status === 'not_applicable' ? 'Restore' : 'Mark not applicable'}: ${step.label}`}>{step.status === 'not_applicable' ? 'Restore' : 'N/A'}</button>
              <span className="sr-only">Status: {STATUS_LABELS[step.status]}</span>
            </li>)}
          </ul>}
        </li>
      })}
    </ol>
  </section>
}
