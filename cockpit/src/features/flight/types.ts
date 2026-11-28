// The shapes of the flight feature's data (FLT-10).
// This file imports nothing. Everything else in the feature may import it.

export type Phase = 'hangar' | 'transit' | 'aster' | 'trap' | 'captured' | 'return' | 'docked'

export type Burn = 'cruise' | 'sprint'

export type OrderRecord = { order: string; result: 'ok' | 'refused' }

export type FlightState = {
  phase: Phase
  burn: Burn
  preflightStarted: boolean
  scanned: boolean // the trap station has been scanned, so the bottle is pre-cooled
  antimatterNg: number // nanograms aboard: 0 or 40
  fieldTesla: number // the bottle's magnetic field: 5.2 while a sample is aboard
  deliveredNg: number // handed over to the Hangar 7 vault
  clockSeconds: number // mission clock
  log: OrderRecord[] // every order given, accepted or refused
  alert: string | null // why the last order was refused, if it was
}

// What a rule answers: the new state, or the reason it refused.
export type Result = { ok: true; state: FlightState } | { ok: false; reason: string }
