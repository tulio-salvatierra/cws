import { describe, expect, it } from 'vitest'
import { JOURNEY_STAGES, JOURNEY_STEP_KEYS, buildJourney } from '../client-journey.js'

describe('client journey', () => {
  it('has unique safe step keys', () => {
    expect(new Set(JOURNEY_STEP_KEYS).size).toBe(JOURNEY_STEP_KEYS.length)
    for (const key of JOURNEY_STEP_KEYS) expect(key).toMatch(/^[a-z][a-z0-9_]{1,59}$/)
  })

  it('starts at 0% on the first stage with no rows', () => {
    const journey = buildJourney([])
    expect(journey.percent).toBe(0)
    expect(journey.applicable_count).toBe(JOURNEY_STEP_KEYS.length)
    expect(journey.current_stage).toBe('close')
    expect(journey.next_step).toMatchObject({ key: 'proposal_sent', skill: 'negocio-listo-proposal' })
  })

  it('counts done over applicable and skips N/A steps', () => {
    const close = JOURNEY_STAGES[0].steps.map((step) => ({ step_key: step.key, status: 'done' }))
    const journey = buildJourney([
      ...close,
      { step_key: 'os_records', status: 'not_applicable' },
      { step_key: 'unknown_step', status: 'done' },
      { step_key: 'drive_folder', status: 'bogus' },
    ])
    expect(journey.done_count).toBe(4)
    expect(journey.applicable_count).toBe(JOURNEY_STEP_KEYS.length - 1)
    expect(journey.percent).toBe(Math.round((4 / (JOURNEY_STEP_KEYS.length - 1)) * 100))
    expect(journey.stages[0]).toMatchObject({ complete: true, percent: 100 })
    expect(journey.current_stage).toBe('onboard')
    expect(journey.next_step.key).toBe('drive_folder')
  })

  it('reports 100% with no next step when everything is done', () => {
    const journey = buildJourney(JOURNEY_STEP_KEYS.map((key) => ({ step_key: key, status: 'done' })))
    expect(journey.percent).toBe(100)
    expect(journey.current_stage).toBeNull()
    expect(journey.next_step).toBeNull()
  })
})
