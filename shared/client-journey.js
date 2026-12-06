// Client journey: the fixed delivery process for a signed CWS client, from close
// to renewal. Stages follow the CWS Operations Map (stages 04-10). Each step is a
// yes/no fact the owner checks off; progress is done / (all - not applicable).
// Steps are definitions only: rows exist in project_journey_steps once touched.

export const JOURNEY_STAGES = [
  {
    key: 'close',
    label: 'Close',
    steps: [
      ['proposal_sent', 'Proposal sent', 'negocio-listo-proposal'],
      ['agreement_signed', 'Agreement signed', 'negocio-listo-proposal'],
      ['setup_paid', '$300 setup paid', null],
      ['payment_confirmed', 'Payment confirmation sent (amount paid, plan, price, billing start)', 'negocio-listo-proposal'],
    ],
  },
  {
    key: 'onboard',
    label: 'Onboard',
    steps: [
      ['os_records', 'Client and agreement recorded in CWS OS', 'new-client-setup'],
      ['drive_folder', 'Drive folder and 00 STATUS doc created', 'new-client-setup'],
      ['intake_sent', 'Intake form sent', null],
      ['intake_received', 'Intake answers received', null],
      ['care_calendar', 'Care calendar set (reports, check-ins, renewal)', 'client-care'],
    ],
  },
  {
    key: 'discovery',
    label: 'Brand and discovery',
    steps: [
      ['assets_received', 'Logo, photos, services and hours received', null],
      ['design_review_sent', 'Design review page sent', 'client-design-picker'],
      ['picks_processed', 'Client picks processed', 'client-picks'],
      ['direction_approved', 'Design direction approved by client', null],
    ],
  },
  {
    key: 'build',
    label: 'Build',
    steps: [
      ['build_started', 'Build started on staging', null],
      ['first_design_shared', 'First design shared with client (around day 14)', 'client-update'],
      ['review_round_done', 'Client review round done', 'client-picks'],
      ['launch_approved', 'Client approved launch', null],
    ],
  },
  {
    key: 'launch',
    label: 'Launch and local SEO',
    steps: [
      ['domain_live', 'Domain connected, HTTPS working', null],
      ['forms_tested', 'Forms, calls and links tested on the live site', null],
      ['seo_basics', 'Titles, descriptions, schema and sitemap in place', 'local-seo-sprint'],
      ['search_console', 'Search Console verified and sitemap submitted', 'local-seo-sprint'],
      ['gbp_linked', 'Google Business Profile updated and linked to the site', 'local-seo-sprint'],
      ['baseline_recorded', 'SEO baseline recorded', 'local-seo-sprint'],
      ['seo_plan_sent', 'Client SEO plan sent', 'client-seo-plan'],
      ['launch_update_sent', 'Launch update sent to client', 'client-update'],
    ],
  },
  {
    key: 'care',
    label: 'Monthly care',
    steps: [
      ['first_report_sent', 'First monthly report sent', 'monthly-seo-checkup'],
      ['review_requested', 'Google review requested', 'client-care'],
      ['checkin_month_3', 'Month 3 check-in done', 'client-care'],
      ['referral_asked', 'Referral asked', 'client-care'],
    ],
  },
  {
    key: 'renew',
    label: 'Renew and grow',
    steps: [
      ['checkin_month_6', 'Month 6 check-in done', 'client-care'],
      ['checkin_month_9', 'Month 9 check-in done', 'client-care'],
      ['renewal_talk', 'Renewal conversation (30 days before term ends)', 'client-care'],
    ],
  },
].map((stage) => ({
  ...stage,
  steps: stage.steps.map(([key, label, skill]) => ({ key, label, skill })),
}))

export const JOURNEY_STEP_KEYS = JOURNEY_STAGES.flatMap((stage) => stage.steps.map((step) => step.key))
export const JOURNEY_STEP_STATUSES = ['open', 'done', 'not_applicable']

// rows: project_journey_steps rows for one project ({ step_key, status, updated_at })
export function buildJourney(rows = []) {
  const byKey = new Map()
  for (const row of rows || []) {
    if (row && JOURNEY_STEP_KEYS.includes(row.step_key) && JOURNEY_STEP_STATUSES.includes(row.status)) byKey.set(row.step_key, row)
  }
  let done = 0
  let applicable = 0
  let current = null
  const stages = JOURNEY_STAGES.map((stage) => {
    let stageDone = 0
    let stageApplicable = 0
    const steps = stage.steps.map((step) => {
      const row = byKey.get(step.key)
      const status = row?.status || 'open'
      if (status !== 'not_applicable') stageApplicable += 1
      if (status === 'done') stageDone += 1
      return { ...step, status, updated_at: row?.updated_at || null }
    })
    done += stageDone
    applicable += stageApplicable
    const complete = stageDone === stageApplicable
    if (!complete && !current) current = stage.key
    return {
      key: stage.key,
      label: stage.label,
      steps,
      done_count: stageDone,
      applicable_count: stageApplicable,
      percent: stageApplicable ? Math.round((stageDone / stageApplicable) * 100) : 100,
      complete,
    }
  })
  const nextStep = current
    ? stages.find((stage) => stage.key === current).steps.find((step) => step.status === 'open') || null
    : null
  return {
    stages,
    done_count: done,
    applicable_count: applicable,
    percent: applicable ? Math.round((done / applicable) * 100) : 100,
    current_stage: current,
    next_step: nextStep ? { key: nextStep.key, label: nextStep.label, skill: nextStep.skill } : null,
  }
}
