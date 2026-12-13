import assert from 'node:assert'
globalThis.matchMedia = () => ({ matches: false, addEventListener() {} })
const { sunElevation } = await import('../src/lib/sun.ts')
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) < tol, `${msg}: ${a.toFixed(2)} vs ${b}`)
const waw = [52.23, 21.01]
let maxSummer = -90,
	maxWinter = -90
for (let m = 0; m < 1440; m++) {
	maxSummer = Math.max(maxSummer, sunElevation(new Date(Date.UTC(2026, 5, 21, 0, m)), ...waw))
	maxWinter = Math.max(maxWinter, sunElevation(new Date(Date.UTC(2026, 11, 21, 0, m)), ...waw))
}
near(maxSummer, 61.2, 0.5, 'summer noon')
near(maxWinter, 14.3, 0.5, 'winter noon')
near(sunElevation(new Date('2026-12-13T06:36:00Z'), ...waw), -0.8, 1, 'Warsaw sunrise 13 Dec')
near(sunElevation(new Date('2026-12-13T14:24:00Z'), ...waw), -0.8, 1, 'Warsaw sunset 13 Dec')
assert.ok(sunElevation(new Date('2026-12-13T22:00:00Z'), ...waw) < -30, 'midnight is dark')
console.log('sun ok', maxSummer.toFixed(2), maxWinter.toFixed(2))
