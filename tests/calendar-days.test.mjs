import assert from 'node:assert/strict'
import { test } from 'node:test'
import { computeApplicationStreak, lastNSparkDays, rollingAvgLastNDays } from '../src/lib/dates.ts'
import { focusStreakDays, lastNDaysMinutes } from '../src/lib/focusLog.ts'

process.env.TZ = 'America/Los_Angeles'

test('spring DST keeps every local day in application and focus statistics', () => {
  const now = new Date(2025, 2, 10, 0, 30)
  const dates = ['2025-03-08', '2025-03-09', '2025-03-10']
  const applications = dates.map((date) => ({ date }))
  const sessions = dates.slice(0, 2).map((date) => ({ date, minutes: 25 }))
  assert.equal(computeApplicationStreak(applications, 1, now), 2)
  assert.equal(computeApplicationStreak(applications, 0, now), 0)
  assert.equal(rollingAvgLastNDays(applications, 3, now), 1)
  assert.deepEqual(lastNSparkDays(applications, 3, 1, 2, now).map((d) => d.date), dates)
  assert.equal(focusStreakDays(sessions, now), 2)
  assert.deepEqual(lastNDaysMinutes(sessions, 3, now).map((d) => d.minutes), [25, 25, 0])
})

test('fall DST does not count the current local day twice', () => {
  const now = new Date(2025, 10, 2, 23, 30)
  const sessions = [{ date: '2025-11-02', minutes: 35 }]
  assert.equal(focusStreakDays(sessions, now), 1)
  assert.deepEqual(lastNDaysMinutes(sessions, 2, now), [
    { date: '2025-11-01', minutes: 0 },
    { date: '2025-11-02', minutes: 35 },
  ])
})
