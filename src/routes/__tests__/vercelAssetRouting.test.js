import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import assert from 'node:assert/strict'

const { rewrites } = JSON.parse(readFileSync(new URL('../../../vercel.json', import.meta.url)))

test('Vercel routes ERP assets before the SPA fallback', () => {
  const fallback = rewrites.findIndex(({ source }) => source === '/(.*)')
  assert.notEqual(fallback, -1)
  assert.equal(rewrites[fallback].destination, '/index.html')

  for (const [source, destination] of [
    ['/erp/assets/:path*', '/assets/:path*'],
    ['/erp/favicon.svg', '/favicon.svg'],
    ['/erp/MARK2_logo.svg', '/MARK2_logo.svg'],
    ['/erp/MARK2_transparent_logo.svg', '/MARK2_transparent_logo.svg'],
    ['/erp/noise.svg', '/noise.svg'],
  ]) {
    const index = rewrites.findIndex((rewrite) => rewrite.source === source)
    assert.ok(index >= 0 && index < fallback, `${source} must precede the SPA fallback`)
    assert.equal(rewrites[index].destination, destination)
  }

  const api = rewrites.findIndex(({ source }) => source === '/api/:path*')
  assert.ok(api >= 0 && api < fallback)
  assert.equal(rewrites[api].destination, '/api/proxy?path=:path*')
})
