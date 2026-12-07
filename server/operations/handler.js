import {
  OPERATIONS_PROJECT_STATUSES,
  OPERATIONS_PROJECT_TYPES,
  REQUIREMENT_RESPONSIBLE_PARTIES,
  REQUIREMENT_STATUSES,
  REQUIREMENT_TIMINGS,
  buildOperationsReadModel,
} from './readiness.js'
import {
  authenticateOperationsOwner,
  authenticateOperationsWorkspace,
  cleanText,
  missingOperationsEnv,
  parseBody,
} from './shared.js'
import { JOURNEY_STEP_KEYS, JOURNEY_STEP_STATUSES, buildJourney } from '../../shared/client-journey.js'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export default async function handler(req, res) {
  if (!['GET', 'POST'].includes(req.method)) return res.status(405).json({ ok: false, error: 'Method not allowed.' })
  const missing = missingOperationsEnv()
  if (missing.length) return res.status(500).json({ ok: false, error: `Missing Operations environment variables: ${missing.join(', ')}` })
  return req.method === 'GET' ? loadOperations(req, res) : runOwnerAction(req, res)
}

async function loadOperations(req, res) {
  const context = await authenticateOperationsWorkspace(req)
  if (context.error) return res.status(context.status).json({ ok: false, error: context.error })
  const projectId = queryProjectId(req)
  if (projectId === false) return res.status(400).json({ ok: false, error: 'project_id must be a valid project identifier.' })

  const projectsQuery = context.client
    .from('operations_projects')
    .select('id, workspace_id, client_id, name, project_type, status, actual_hours, service_agreement_id, created_at, updated_at')
    .eq('workspace_id', context.workspaceId)
    .order('created_at', { ascending: true })
  if (projectId) projectsQuery.eq('id', projectId)
  const [projects, requirements, clients, financialSummaries, projectCosts, timeEntries, agreements, membership] = await Promise.all([
    projectsQuery,
    context.client.from('project_requirements')
      .select('id, workspace_id, project_id, requirement_key, label, category, status, timing, responsible_party, notes, requested_at, received_at, created_at, updated_at')
      .eq('workspace_id', context.workspaceId)
      .order('created_at', { ascending: true }),
    context.client.from('clients')
      .select('id, workspace_id, name, contact_email, contact_phone, status, created_at')
      .eq('workspace_id', context.workspaceId)
      .eq('status', 'active')
      .order('name', { ascending: true }),
    context.client.from('project_financial_summary')
      .select('operations_project_id, workspace_id, contracted_cents, received_cents, outstanding_cents, direct_cost_cents, margin_cents, cash_margin_cents, actual_hours, effective_hourly_rate_cents, undecided_cost_count')
      .eq('workspace_id', context.workspaceId),
    context.client.from('project_costs')
      .select('id, workspace_id, operations_project_id, description, amount_cents, currency, incurred_on, recovery, reimbursed_by_obligation_id, created_at')
      .eq('workspace_id', context.workspaceId)
      .order('incurred_on', { ascending: false }),
    context.client.from('project_time_entries').select('id,workspace_id,project_id,hours,worked_on,notes,created_by,created_at,updated_at').eq('workspace_id',context.workspaceId).order('worked_on',{ascending:false}),
    context.client.from('client_service_agreements').select('id,workspace_id,client_id,product_name,launch_date').eq('workspace_id',context.workspaceId),
    context.user ? context.client.from('workspace_members').select('role').eq('workspace_id',context.workspaceId).eq('user_id',context.user.id).eq('status','active').maybeSingle() : Promise.resolve({data:null}),
  ])
  const failed = [projects, requirements, clients, financialSummaries, projectCosts, timeEntries, agreements].find((result) => result.error)
  if (failed) return res.status(502).json({ ok: false, error: failed.error.message })
  const journeySteps = await loadJourneySteps(context)

  return res.status(200).json({
    ok: true,
    operations: {
      ...buildOperationsReadModel({
      workspaceId: context.workspaceId,
      projects: projects.data || [],
      requirements: requirements.data || [],
      clients: clients.data || [],
      }),
      journeys: journeysByProject(projects.data || [], journeySteps.rows, context.workspaceId),
      journey_available: journeySteps.available,
      can_record_time: !membership.error && membership.data?.role === 'owner',
      time_entries: timeEntries.data || [],
      agreements: agreements.data || [],
      financial_summaries: financialSummaries.data || [],
      project_costs: projectCosts.data || [],
    },
  })
}

async function runOwnerAction(req, res) {
  const context = await authenticateOperationsOwner(req)
  if (context.error) return res.status(context.status).json({ ok: false, error: context.error })
  const body = parseBody(req.body)
  if (body.action === 'create_operations_project') return createOperationsProject(context, body, res)
  if (body.action === 'update_operations_project') return updateOperationsProject(context, body, res)
  if (body.action === 'update_project_financial_hours') return res.status(409).json({ok:false,error:'Record whole-hour entries in the project time log instead.'})
  if (body.action === 'link_project_agreement') return linkProjectAgreement(context,body,res)
  if (body.action === 'create_project_cost') return createProjectCost(context, body, res)
  if (body.action === 'update_project_requirement') return updateProjectRequirement(context, body, res)
  if (body.action === 'update_journey_step') return updateJourneyStep(context, body, res)
  return res.status(400).json({ ok: false, error: 'Unknown Operations action.' })
}

async function linkProjectAgreement(context,body,res) {
  if (!UUID.test(body.project_id || '') || (body.agreement_id && !UUID.test(body.agreement_id))) return res.status(400).json({ok:false,error:'Choose a project and its client agreement.'})
  const result=await context.client.from('operations_projects').update({service_agreement_id:body.agreement_id || null}).eq('id',body.project_id).eq('workspace_id',context.workspaceId).select('id,service_agreement_id').maybeSingle()
  if (result.error) return res.status(409).json({ok:false,error:'Agreement must belong to the same workspace and client as this project.'})
  if (!result.data) return res.status(404).json({ok:false,error:'Project not found.'})
  return res.status(200).json({ok:true,project:result.data})
}

async function createProjectCost(context, body, res) {
  const projectId = cleanText(body.project_id, 50)
  const description = cleanText(body.description, 500)
  const amountCents = moneyCents(body.amount_cents)
  const incurredOn = dateOnly(body.incurred_on)
  const recovery = cleanText(body.recovery, 50)
  const reimbursementAmountCents = recovery === 'billed' ? moneyCents(body.reimbursement_amount_cents) : null
  if (!UUID.test(projectId) || !description || !amountCents || !incurredOn || !['undecided', 'billed', 'absorbed'].includes(recovery) || (recovery === 'billed' && !reimbursementAmountCents)) {
    return res.status(400).json({ ok: false, error: 'Project, description, amount, incurred date, and recovery are required.' })
  }
  const result = await context.client.rpc('create_project_cost_with_reimbursement', {
    p_workspace_id: context.workspaceId,
    p_operations_project_id: projectId,
    p_description: description,
    p_amount_cents: amountCents,
    p_incurred_on: incurredOn,
    p_recovery: recovery,
    p_reimbursement_amount_cents: reimbursementAmountCents,
    p_created_by: context.user.id,
  })
  if (result.error || !result.data) return res.status(502).json({ ok: false, error: result.error?.message || 'Project cost could not be saved.' })
  return res.status(201).json({ ok: true, project_cost: result.data })
}

async function createOperationsProject(context, body, res) {
  const clientName = cleanText(body.client_name, 200)
  const projectName = cleanText(body.project_name, 200)
  const projectType = cleanText(body.project_type, 50)
  const contactEmail = cleanText(body.contact_email, 320)
  const contactPhone = cleanText(body.contact_phone, 80)
  if (!clientName || !projectName || !OPERATIONS_PROJECT_TYPES.includes(projectType)) {
    return res.status(400).json({ ok: false, error: 'Client name, project name, and a valid project type are required.' })
  }
  const result = await context.client.rpc('create_operations_project', {
    p_workspace_id: context.workspaceId,
    p_client_name: clientName,
    p_contact_email: contactEmail,
    p_contact_phone: contactPhone,
    p_project_name: projectName,
    p_project_type: projectType,
    p_created_by: context.user.id,
  })
  if (result.error || !result.data) return res.status(502).json({ ok: false, error: 'The Operations project could not be created.' })
  return res.status(201).json({ ok: true, project: result.data })
}

async function updateOperationsProject(context, body, res) {
  const projectId = cleanText(body.project_id, 50)
  const status = cleanText(body.status, 50)
  if (!UUID.test(projectId) || !OPERATIONS_PROJECT_STATUSES.includes(status)) {
    return res.status(400).json({ ok: false, error: 'A project and valid status are required.' })
  }
  const result = await context.client.from('operations_projects')
    .update({ status })
    .eq('id', projectId)
    .eq('workspace_id', context.workspaceId)
    .select('id, status, updated_at')
    .maybeSingle()
  if (result.error) return res.status(502).json({ ok: false, error: result.error.message })
  if (!result.data) return res.status(404).json({ ok: false, error: 'Operations project not found.' })
  return res.status(200).json({ ok: true, project: result.data })
}

async function updateProjectRequirement(context, body, res) {
  const requirementId = cleanText(body.requirement_id, 50)
  const status = cleanText(body.status, 50)
  const timing = cleanText(body.timing, 50)
  const responsibleParty = cleanText(body.responsible_party, 50)
  const notes = cleanText(body.notes, 2000) || null
  if (!UUID.test(requirementId) || !REQUIREMENT_STATUSES.includes(status) || !REQUIREMENT_TIMINGS.includes(timing) || !REQUIREMENT_RESPONSIBLE_PARTIES.includes(responsibleParty)) {
    return res.status(400).json({ ok: false, error: 'Requirement details are invalid.' })
  }
  const now = new Date().toISOString()
  const values = {
    status,
    timing,
    responsible_party: responsibleParty,
    notes,
    received_at: status === 'received' ? now : null,
  }
  const result = await context.client.from('project_requirements')
    .update(values)
    .eq('id', requirementId)
    .eq('workspace_id', context.workspaceId)
    .select('id, project_id, status, timing, responsible_party, notes, requested_at, received_at, updated_at')
    .maybeSingle()
  if (result.error) return res.status(502).json({ ok: false, error: result.error.message })
  if (!result.data) return res.status(404).json({ ok: false, error: 'Project requirement not found.' })
  return res.status(200).json({ ok: true, requirement: result.data })
}

// The journey is additive: if its table cannot be read, the rest of Operations
// still loads and the page says the checklist is unavailable.
async function loadJourneySteps(context) {
  try {
    const result = await context.client.from('project_journey_steps')
      .select('project_id, workspace_id, step_key, status, done_at, updated_at')
      .eq('workspace_id', context.workspaceId)
    if (!result || result.error) return { rows: [], available: false }
    return { rows: result.data || [], available: true }
  } catch {
    return { rows: [], available: false }
  }
}

function journeysByProject(projects, rows, workspaceId) {
  const grouped = new Map()
  for (const row of rows) {
    if (row?.workspace_id !== workspaceId) continue
    const list = grouped.get(row.project_id) || []
    list.push(row)
    grouped.set(row.project_id, list)
  }
  return Object.fromEntries(projects
    .filter((project) => project?.workspace_id === workspaceId)
    .map((project) => [project.id, buildJourney(grouped.get(project.id) || [])]))
}

async function updateJourneyStep(context, body, res) {
  const projectId = cleanText(body.project_id, 50)
  const stepKey = cleanText(body.step_key, 60)
  const status = cleanText(body.status, 30)
  if (!UUID.test(projectId) || !JOURNEY_STEP_KEYS.includes(stepKey) || !JOURNEY_STEP_STATUSES.includes(status)) {
    return res.status(400).json({ ok: false, error: 'Choose a project, a journey step and a valid status.' })
  }
  const project = await context.client.from('operations_projects')
    .select('id')
    .eq('id', projectId)
    .eq('workspace_id', context.workspaceId)
    .maybeSingle()
  if (project.error) return res.status(502).json({ ok: false, error: project.error.message })
  if (!project.data) return res.status(404).json({ ok: false, error: 'Operations project not found.' })
  const result = await context.client.from('project_journey_steps')
    .upsert({
      workspace_id: context.workspaceId,
      project_id: projectId,
      step_key: stepKey,
      status,
      done_at: status === 'done' ? new Date().toISOString() : null,
    }, { onConflict: 'project_id,step_key' })
    .select('project_id, step_key, status, done_at, updated_at')
    .maybeSingle()
  if (result.error) return res.status(502).json({ ok: false, error: result.error.message })
  return res.status(200).json({ ok: true, step: result.data })
}

function queryProjectId(req) {
  const value = req.query?.project_id
  if (value === undefined || value === null || value === '') return null
  return UUID.test(String(value)) ? String(value) : false
}

function moneyCents(value) {
  const cents = Number(value)
  return Number.isSafeInteger(cents) && cents > 0 && cents <= 1000000000 ? cents : null
}

function dateOnly(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null
}
