import { expect, it } from 'vitest'
import { initialState, PHASE_TEXT, PHASES } from './suit.ts'

it('starts parked in the hangar with nothing aboard', () => {
  expect(initialState.phase).toBe('hangar')
  expect(initialState.antimatterNg).toBe(0)
})

it('has a description for every one of the seven phases', () => {
  expect(PHASES).toHaveLength(7)
  expect(Object.keys(PHASE_TEXT).sort()).toEqual([...PHASES].sort())
})
