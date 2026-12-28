import { beforeEach, describe, expect, it, vi } from 'vitest'

const state = vi.hoisted(() => ({
  enabled: undefined as unknown,
  loaded: [] as string[],
  setup: vi.fn(),
}))

vi.mock('#app', () => ({
  defineNuxtPlugin: (plugin: unknown) => plugin,
  useRuntimeConfig: () => ({ public: { bugLt: { enabled: state.enabled } } }),
}))

// The factories run on the first import, so `loaded` proves what a page would download
vi.mock('../../src/runtime/setup/bug-lt', () => {
  state.loaded.push('ui')
  return { setupBugLt: state.setup }
})
vi.mock('../../src/runtime/setup/bug-lt.plain', () => {
  state.loaded.push('plain')
  return { setupBugLt: state.setup }
})

const nuxtApp = { runWithContext: (fn: () => unknown) => fn() }

const runPlugin = async (name: 'bug-lt' | 'bug-lt.plain') => {
  const { default: plugin } = name === 'bug-lt'
    ? await import('../../src/runtime/plugins/bug-lt')
    : await import('../../src/runtime/plugins/bug-lt.plain')
  await (plugin as unknown as { setup: (app: unknown) => Promise<void> }).setup(nuxtApp)
}

describe.each([['bug-lt', 'ui'], ['bug-lt.plain', 'plain']] as const)('plugin %s', (name, chunk) => {
  beforeEach(() => {
    vi.resetModules()
    state.loaded = []
    state.setup.mockReset()
  })

  it.each([false, undefined, '', 0, 'off'])('neither loads nor runs anything with enabled=%j', async (enabled) => {
    state.enabled = enabled
    await runPlugin(name)
    expect(state.loaded).toEqual([])
    expect(state.setup).not.toHaveBeenCalled()
  })

  it('loads and runs its setup when enabled', async () => {
    state.enabled = true
    await runPlugin(name)
    expect(state.loaded).toEqual([chunk])
    expect(state.setup).toHaveBeenCalledWith(nuxtApp)
  })

  it('does not break the app when the setup fails', async () => {
    state.enabled = true
    state.setup.mockImplementation(() => {
      throw new Error('chunk gone')
    })
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    await expect(runPlugin(name)).resolves.toBeUndefined()
    expect(warn).toHaveBeenCalledOnce()
  })
})
