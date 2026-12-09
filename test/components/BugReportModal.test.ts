import { createApp, defineComponent, h, type Component } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import BugReportModal from '../../src/runtime/components/BugReportModal.vue'
import BugReportModalPlain from '../../src/runtime/components/plain/BugReportModalPlain.vue'

// A failed submit must keep the modal open and must not reach the app's error handler: in a Nuxt app
// an unhandled rejection there replaces the whole page with the error page and the report is lost.

const { submitBugReport, composable, formStub } = vi.hoisted(() => ({
  submitBugReport: vi.fn(),
  composable: async () => {
    const { ref } = await import('vue')
    return { useBugReport: () => ({ submitBugReport, isSubmitting: ref(false), error: ref(null) }) }
  },
  // The forms are replaced by a <form> that emits `submit` like the real ones do.
  formStub: async () => {
    const { defineComponent, h } = await import('vue')
    return {
      default: defineComponent({
        emits: ['submit'],
        setup(_, { emit, expose }) {
          const submit = () => emit('submit', { title: 'Titel', description: 'Beschreibung', type: 'bug' })
          expose({ submit })
          const onSubmit = (event: Event) => {
            event.preventDefault()
            submit()
          }
          return () => h('form', { onSubmit })
        },
      }),
    }
  },
}))

vi.mock('../../src/runtime/composables/useBugReport', composable)
vi.mock('../../src/runtime/composables/useBugReport.plain', composable)
vi.mock('../../src/runtime/components/BugReportForm.vue', formStub)
vi.mock('../../src/runtime/components/plain/BugReportFormPlain.vue', formStub)

// Nuxt UI components are registered globally in an app; here they render their slots.
const slotStub = defineComponent({
  inheritAttrs: false,
  setup(_, { slots }) {
    return () => h('div', [slots.body?.(), slots.default?.(), slots.footer?.()])
  },
})

const mounted: (() => void)[] = []
afterEach(() => mounted.splice(0).forEach(unmount => unmount()))

const mountModal = (modal: Component) => {
  const onClose = vi.fn()
  const errorHandler = vi.fn()
  const app = createApp({ render: () => h(modal, { onClose }) })
  app.config.errorHandler = errorHandler
  for (const name of ['UModal', 'UAlert', 'UButton']) app.component(name, slotStub)
  const container = document.createElement('div')
  document.body.appendChild(container)
  app.mount(container)
  mounted.push(() => {
    app.unmount()
    container.remove()
  })
  const submit = async () => {
    container.querySelector('form')!.dispatchEvent(new Event('submit'))
    await new Promise(resolve => setTimeout(resolve, 0))
  }
  return { onClose, errorHandler, submit }
}

describe.each([
  ['BugReportModal (ui: true)', BugReportModal],
  ['BugReportModalPlain (ui: false)', BugReportModalPlain],
])('%s', (_, modal) => {
  it('stays open and keeps the error away from the app error handler when submitting fails', async () => {
    submitBugReport.mockRejectedValueOnce(new Error('Linear API is not configured'))
    const { onClose, errorHandler, submit } = mountModal(modal)

    await submit()

    expect(submitBugReport).toHaveBeenCalledTimes(1)
    expect(onClose).not.toHaveBeenCalled()
    expect(errorHandler).not.toHaveBeenCalled()
  })

  it('closes after a successful submit', async () => {
    submitBugReport.mockResolvedValueOnce(undefined)
    const { onClose, errorHandler, submit } = mountModal(modal)

    await submit()

    expect(onClose).toHaveBeenCalledWith(true)
    expect(errorHandler).not.toHaveBeenCalled()
  })
})
