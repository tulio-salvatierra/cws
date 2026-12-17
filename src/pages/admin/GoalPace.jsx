import LayaOwnerResponse from './LayaOwnerResponse'
export default function GoalPace({ pace, onReload }) {
  const active = pace.goal.recorded ?? '?'
  return <section aria-label="Negocio Listo goal pace" className="mt-7 rounded-2xl border border-amber-400/30 bg-gray-900/60 p-5">
    <h2 className="text-lg font-semibold text-white">Negocio Listo · {active} / {pace.goal.target} active clients</h2>
    <p className="mt-2 text-sm text-gray-200">Goal by {pace.goal.deadline} ({deadline(pace.goal.days_remaining)}). Signed by the {pace.checkpoint.deadline} checkpoint: {pace.checkpoint.recorded ?? '?'} of {pace.checkpoint.target}.</p>
    <p className="mt-3 text-sm text-amber-200">{pace.next_action}</p>
    {pace.missing_data.length > 0 && <ul className="mt-3 list-disc pl-5 text-xs text-gray-300">{pace.missing_data.map(item => <li key={item}>{item}</li>)}</ul>}
    <details className="mt-3 text-xs text-gray-400"><summary>How this is counted</summary>
      <p className="mt-2">{pace.assumptions[0]} {pace.forecast_note}</p>
      <ul className="mt-2 list-disc pl-5">{pace.register.map(row => <li key={row.id}>{row.client_name || row.id}: signed {row.signed_on || 'no setup payment yet'} · last paid month {row.last_paid_due || 'none'}</li>)}</ul>
    </details>
    <LayaOwnerResponse key={pace.owner_response?.review_token || 'goal-response'} review={pace.owner_response} label="Goal pace" onReload={onReload} />
  </section>
}

function deadline(days) {
  return days < 0 ? `${Math.abs(days)} days past` : days === 0 ? 'due today' : `${days} days left`
}
