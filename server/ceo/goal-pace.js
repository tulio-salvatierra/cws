import { chicagoDate } from '../sales/queue.js'

// Goal pace counts clients straight from Accounting: no separate evidence forms.
// Signed = the agreement's setup charge (installment 0) is fully paid; signed date = first setup receipt.
// Active = a monthly charge is fully paid and its period (due date + 30 days) plus a 15-day grace reaches today.
// One count per client, so a duplicate or add-on agreement never counts twice.
export const ACTIVE_GRACE_DAYS = 45
export const isNegocioListo = row => /^negocio listo(?:\s|$|[—-])/i.test(String(row.product_name || '').trim())
export function goalSnapshot(rows) {
  return rows.map(row => ({id:row.id,client_id:row.client_id,product_name:row.product_name})).sort((a,b)=>a.id.localeCompare(b.id))
}
const addDays = (date, days) => new Date(Date.parse(`${date}T12:00:00Z`) + days * 86400000).toISOString().slice(0, 10)

export function agreementPayments({agreement, installments=[], obligations=[], receipts=[]}) {
  const charges = installments.filter(i => i.agreement_id === agreement.id).map(i => {
    const obligation = obligations.find(o => o.id === i.financial_obligation_id)
    const paid = receipts.filter(r => r.financial_obligation_id === i.financial_obligation_id)
    const received = paid.reduce((sum, r) => sum + Number(r.amount_cents || 0), 0)
    return {installment:Number(i.installment), due_date:obligation?.due_date || null, amount_cents:Number(obligation?.amount_cents || 0),
      received_cents:received, paid:!!obligation && received >= Number(obligation.amount_cents || 0) && received > 0,
      first_received_on:paid.map(r => String(r.received_at).slice(0, 10)).sort()[0] || null}
  })
  const setup = charges.find(c => c.installment === 0)
  const monthly = charges.filter(c => c.installment > 0)
  const paidMonths = monthly.filter(c => c.paid && c.due_date).sort((a,b) => a.due_date.localeCompare(b.due_date))
  const lastPaid = paidMonths.at(-1) || null
  return {signed_on:setup?.paid ? setup.first_received_on : null, last_paid_due:lastPaid?.due_date || null,
    active_until:lastPaid ? addDays(lastPaid.due_date, ACTIVE_GRACE_DAYS) : null,
    overdue:monthly.filter(c => !c.paid && c.due_date)}
}

export function buildGoalPace({workspaceId,agreements=[],installments=[],obligations=[],receipts=[],clients=[],available=true,now=new Date()}) {
  const today=chicagoDate(now)
  const clientName=id=>clients.find(c=>c.id===id)?.name || null
  const name=row=>clientName(row.client_id) || `Agreement ${row.id}`
  const rows=available?agreements.filter(row=>row.workspace_id===workspaceId && isNegocioListo(row)):[]
  const scoped=list=>list.filter(item=>item.workspace_id===workspaceId)
  const register=rows.map(row=>({...row,client_name:clientName(row.client_id),...agreementPayments({agreement:row,installments:scoped(installments),obligations:scoped(obligations),receipts:scoped(receipts)})}))
  const signedClients=new Map(), activeClients=new Set()
  for(const row of register) {
    if(row.signed_on && (!signedClients.has(row.client_id) || row.signed_on<signedClients.get(row.client_id))) signedClients.set(row.client_id,row.signed_on)
    if(row.signed_on && row.active_until && row.active_until>=today) activeClients.add(row.client_id)
  }
  const notes=[]
  if(!available) notes.push('Agreement or payment records are unavailable.')
  for(const row of register) {
    if(!row.signed_on) notes.push(`${name(row)}: setup payment not recorded yet, so not counted as signed.`)
    const late=row.overdue.filter(c=>c.due_date<today)
    if(late.length) notes.push(`${name(row)}: ${late.length} monthly payment${late.length>1?'s':''} past due (oldest ${late[0].due_date}). Record it in Accounting if it was paid.`)
  }
  const target=(count,deadline,recorded)=>({target:count,deadline,recorded:available?recorded:null,remaining:available?Math.max(0,count-recorded):null,days_remaining:Math.round((Date.parse(deadline)-Date.parse(today))/86400000)})
  const goal=target(10,'2026-12-31',activeClients.size)
  const checkpoint=target(4,'2026-11-15',[...signedClients.values()].filter(date=>date<='2026-11-15').length)
  const reached=available && goal.remaining===0 && checkpoint.remaining===0
  const why=register.filter(row=>row.signed_on).map(row=>({claim:activeClients.has(row.client_id) && row.active_until>=today?'Setup paid; monthly paid and current.':'Setup paid; no current monthly payment.',source:{table:'client_service_agreements',id:row.id,workspace_id:workspaceId,fields:{client:row.client_name,signed_on:row.signed_on,last_paid_month:row.last_paid_due,active_until:row.active_until}}}))
  return {
    evaluator:'goal_pace',policy_version:'goal-pace-v3-payments',subject:{type:'negocio_listo_goal',id:'negocio-listo-2026-12-31',workspace_id:workspaceId},
    verdict:!available?'needs_data':reached?'hold':'do',business_date:today,time_zone:'America/Chicago',evaluated_at:now.toISOString(),
    goal,checkpoint,recorded_agreements:available?rows.length:null,verified:available,
    next_action:!available?'Payment records could not be read; counts are unknown.':reached?'Targets met. Keep the monthly payments coming in.':`${goal.remaining} more active clients needed. Go sign them.`,
    why,target_source:{document:'docs/product-definition.md',section:'1a',version:3},
    assumptions:['Counted from Accounting: signed = setup paid; active = a paid month within the last 45 days of its due date. One count per client.'],
    missing_data:notes,forecast_note:'Counts come from recorded payments. Record payments in Accounting and this updates by itself.',money_at_stake:null,related_decisions:[],
    register,workspace_id:workspaceId,register_snapshot:goalSnapshot(rows),
  }
}
