import { describe, it, expect } from 'vitest'
import { buildGoalPace, agreementPayments } from '../goal-pace.js'

const W = 'workspace-a'
const now = new Date('2026-12-17T18:00:00Z')
const agreement = (id, client, product='Negocio Listo — Básico') => ({ id, client_id:client, workspace_id:W, product_name:product })
function schedule(agreementId, setupPaidOn, months) {
  const installments=[], obligations=[], receipts=[]
  const add = (n, due, amount, paidOn) => {
    const oid = `${agreementId}-o${n}`
    installments.push({ id:`${agreementId}-i${n}`, workspace_id:W, agreement_id:agreementId, installment:n, financial_obligation_id:oid })
    obligations.push({ id:oid, workspace_id:W, due_date:due, amount_cents:amount })
    if (paidOn) receipts.push({ id:`${oid}-r`, workspace_id:W, financial_obligation_id:oid, amount_cents:amount, received_at:`${paidOn}T12:00:00Z` })
  }
  add(0, null, 30000, setupPaidOn)
  months.forEach(([due, paidOn], i) => add(i + 1, due, 15000, paidOn))
  return { installments, obligations, receipts }
}
const merge = (...parts) => ({ installments:parts.flatMap(p=>p.installments), obligations:parts.flatMap(p=>p.obligations), receipts:parts.flatMap(p=>p.receipts) })

describe('goal pace from payments', () => {
  it('counts signed from setup payments and active from current paid months, once per client', () => {
    const data = merge(
      schedule('a1', '2026-10-11', [['2026-11-04','2026-11-02'], ['2026-12-04', null]]),
      schedule('b1', '2026-10-28', [['2026-11-19','2026-11-19'], ['2026-12-19','2026-11-19']]),
      schedule('b2', '2026-10-28', [['2026-11-11', null]]),
      schedule('c1', null, []),
    )
    const pace = buildGoalPace({ workspaceId:W, now, agreements:[agreement('a1','up'),agreement('b1','air'),agreement('b2','air'),agreement('c1','new')], clients:[{id:'up',name:'Upholstery'},{id:'air',name:'Air'},{id:'new',name:'New'}], ...data })
    expect(pace.goal.recorded).toBe(2)
    expect(pace.goal.remaining).toBe(8)
    expect(pace.checkpoint.recorded).toBe(2)
    expect(pace.verified).toBe(true)
    expect(pace.verdict).toBe('do')
    expect(pace.missing_data).toContain('New: setup payment not recorded yet, so not counted as signed.')
    expect(pace.missing_data.some(n => n.startsWith('Upholstery: 1 monthly payment past due (oldest 2026-12-04)'))).toBe(true)
  })
  it('drops a client from active once the last paid month is past the grace window', () => {
    const data = schedule('a1', '2026-10-11', [['2026-11-01','2026-11-01']])
    const pace = buildGoalPace({ workspaceId:W, now, agreements:[agreement('a1','up')], ...data })
    expect(pace.goal.recorded).toBe(0)
    expect(pace.checkpoint.recorded).toBe(1)
  })
  it('does not count signatures after the checkpoint or other products and workspaces', () => {
    const data = merge(schedule('late', '2026-11-20', []), schedule('other', '2026-10-01', []))
    const pace = buildGoalPace({ workspaceId:W, now, agreements:[agreement('late','x'), agreement('other','y','Website build'), {...agreement('z','z'), workspace_id:'elsewhere'}], ...data })
    expect(pace.recorded_agreements).toBe(1)
    expect(pace.checkpoint.recorded).toBe(0)
  })
  it('requires the full charge before counting a payment', () => {
    const data = schedule('a1', '2026-10-11', [])
    data.receipts[0].amount_cents = 10000
    expect(agreementPayments({ agreement:agreement('a1','up'), ...data }).signed_on).toBeNull()
  })
  it('reports unavailable reads as unknown, never zero', () => {
    const pace = buildGoalPace({ workspaceId:W, now, available:false })
    expect(pace).toMatchObject({ verdict:'needs_data', recorded_agreements:null, goal:{ recorded:null }, checkpoint:{ recorded:null } })
    expect(pace.missing_data).toContain('Agreement or payment records are unavailable.')
  })
  it('uses Chicago dates for days remaining', () => {
    expect(buildGoalPace({ workspaceId:W, now:new Date('2027-01-01T06:00:00Z') }).goal.days_remaining).toBe(-1)
  })
})
