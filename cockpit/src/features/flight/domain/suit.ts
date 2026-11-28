// The constants and the starting state of a flight.
// The shapes they use are described in ../types.ts.
import type { FlightState, Phase } from '../types.ts'

export const PHASES: Phase[] = ['hangar', 'transit', 'aster', 'trap', 'captured', 'return', 'docked']

export const PHASE_TEXT: Record<Phase, string> = {
  hangar: 'parked in Hangar 7',
  transit: 'in transit to gate-alpha',
  aster: 'in the Aster system',
  trap: 'holding off the trap station',
  captured: 'holding off the trap station, sample aboard',
  return: 'homebound from gate-alpha',
  docked: 'docked in Hangar 7',
}

// The reactor's hard power budget, in kW.
export const BUDGET_KW = 25

// Parked in Hangar 7 before the Aster retrieval mission.
export const initialState: FlightState = {
  phase: 'hangar',
  burn: 'cruise',
  preflightStarted: false,
  scanned: false,
  antimatterNg: 0,
  fieldTesla: 0,
  deliveredNg: 0,
  clockSeconds: 0,
  log: [],
  alert: null,
}
