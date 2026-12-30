import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
const script = html.split('<script id="engine">')[1].split('</script>')[0]

const { scenario, forecast, validate } = runInNewContext(script + ';({scenario,forecast,validate})')
test('shift estimation follows a known moving system', () => {
  const input = scenario()
  const now = forecast(input, 0),
    step = forecast(input, 15)
  assert.equal(step.dx, 1)
  assert.equal(step.dy, 0)
  assert.equal(step.peak.x, now.peak.x + 1)
  assert.ok(step.field.flat().every((v) => v >= 0 && v <= 100))
})
test('validates all four grids and handles calm weather', () => {
  const x = scenario()
  for (const grid of Object.values(x)) for (const row of grid) row.fill(0)
  assert.equal(forecast(x, 60).peak.v, 0)
  assert.throws(() => validate({}))
  x.lightning[0][0] = -1
  assert.throws(() => validate(x))
})
