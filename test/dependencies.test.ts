import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

// Runtime dependencies end up in every consuming project. An exact pin there
// freezes a vulnerable version into each of them until bug.lt itself is
// released again (DEV-3107), so they are declared as caret ranges.
// Resolved from the vitest root: under happy-dom, import.meta.url is no file: URL.
const pkg = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8')) as {
  dependencies: Record<string, string>
}

// Lowest version that is free of a known advisory, per runtime dependency.
const MINIMUM_VERSIONS: Record<string, { version: string, advisory: string }> = {
  '@nuxt/ui': { version: '4.8.1', advisory: 'GHSA-gj2h-2fpw-fhv9' },
  'zod': { version: '4.6.6', advisory: 'GHSA-mrhx-c7xc-m3w5' },
}

const CARET_RANGE = /^\^(\d+)\.(\d+)\.(\d+)$/

function lowerBound(range: string): number[] {
  const match = CARET_RANGE.exec(range)
  if (!match) throw new Error(`not a caret range: ${range}`)
  return match.slice(1).map(Number)
}

function isAtLeast(actual: number[], minimum: number[]): boolean {
  for (let i = 0; i < minimum.length; i++) {
    if (actual[i]! !== minimum[i]!) return actual[i]! > minimum[i]!
  }
  return true
}

describe('runtime dependencies', () => {
  it.each(Object.entries(pkg.dependencies))('%s is declared as a caret range (%s)', (_name, range) => {
    expect(range).toMatch(CARET_RANGE)
  })

  it.each(Object.entries(MINIMUM_VERSIONS))('%s lower bound excludes versions affected by known advisories', (name, { version, advisory }) => {
    const range = pkg.dependencies[name]
    expect(range, `${name} must stay a runtime dependency`).toBeDefined()
    expect(
      isAtLeast(lowerBound(range!), version.split('.').map(Number)),
      `${name} ${range} must not allow versions below ${version} (${advisory})`,
    ).toBe(true)
  })
})
