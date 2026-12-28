import { createApp, defineComponent, h, type Component } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import BugReportButton from '../src/runtime/components/BugReportButton.vue'
import BugReportButtonPlain from '../src/runtime/components/plain/BugReportButtonPlain.vue'
import { useBugReport } from '../src/runtime/composables/useBugReport'
import { useBugReport as useBugReportPlain } from '../src/runtime/composables/useBugReport.plain'

// `runtimeConfig.public.bugLt.enabled` decides per stage (ADR-020): switched on, the button shows and
// openModal() opens the form; switched off, both do nothing, because the report route answers 404.

const { state, open, stub } = vi.hoisted(() => ({
  state: { enabled: true },
  open: vi.fn(),
  stub: { default: { render: () => null } },
}))

vi.mock('#imports', () => ({
  useRuntimeConfig: () => ({ public: { bugLt: { enabled: state.enabled, autoShow: true } } }),
}))
vi.mock('#ui/composables/useOverlay', () => ({ useOverlay: () => ({ create: () => ({ open }) }) }))
vi.mock('#ui/composables/useToast', () => ({ useToast: () => ({ add: vi.fn() }) }))
vi.mock('../src/runtime/components/BugReportModal.vue', () => stub)
vi.mock('../src/runtime/components/plain/BugReportModalPlain.vue', () => stub)

// ClientOnly and UButton are registered by Nuxt and Nuxt UI in an app
const clientOnly = defineComponent({ setup: (_, { slots }) => () => slots.default?.() })
const uButton = defineComponent({ setup: (_, { slots }) => () => h('button', slots.default?.()) })

const cleanups: (() => void)[] = []

function mountButton(component: Component, props: Record<string, unknown>): void {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const app = createApp(component, props)
  app.component('ClientOnly', clientOnly)
  app.component('UButton', uButton)
  app.mount(container)
  cleanups.push(() => {
    app.unmount()
    container.remove()
  })
}

afterEach(() => {
  cleanups.splice(0).forEach(cleanup => cleanup())
  document.body.innerHTML = ''
})

describe.each([[true], [false]])('with enabled=%s', (enabled) => {
  it('openModal() opens the form only when switched on (ui: true)', async () => {
    state.enabled = enabled
    await useBugReport().openModal()
    expect(open).toHaveBeenCalledTimes(enabled ? 1 : 0)
  })

  it('openModal() opens the form only when switched on (ui: false)', async () => {
    state.enabled = enabled
    await useBugReportPlain().openModal()
    expect(document.body.childElementCount).toBe(enabled ? 1 : 0)
  })

  it.each([
    ['ui: true', BugReportButton],
    ['ui: false', BugReportButtonPlain],
  ])('the button shows only when switched on, even with show set (%s)', (_, component) => {
    state.enabled = enabled
    mountButton(component, { show: true })
    expect(document.querySelectorAll('button')).toHaveLength(enabled ? 1 : 0)
  })
})
