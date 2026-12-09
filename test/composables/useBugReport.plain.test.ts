import { beforeEach, describe, expect, it, vi, type Mock } from 'vitest'
import type { BugReportData } from '../../src/runtime/types'
import { useBugReport } from '../../src/runtime/composables/useBugReport.plain'

const { showToast } = vi.hoisted(() => ({ showToast: vi.fn() }))

vi.mock('../../src/runtime/utils/plainToast', () => ({ showToast }))
// The shared #imports mock has no public config; without one the endpoint lookup would throw
// inside the try and a test of the failure path would pass for the wrong reason.
vi.mock('#imports', () => ({
  useRuntimeConfig: () => ({ public: { bugLt: { endpoint: '/_bug-lt/report' } } }),
}))
// openModal is not tested here.
vi.mock('../../src/runtime/components/plain/BugReportModalPlain.vue', () => ({ default: {} }))

const FAILED = 'Die Meldung konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.'
const report = { title: 'Titel', description: 'Beschreibung', type: 'bug' } as unknown as BugReportData
const fetchMock = () => (globalThis as unknown as { $fetch: Mock }).$fetch

describe('useBugReport (ui: false): submitBugReport', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  it('posts the report to the configured endpoint and shows one success toast', async () => {
    fetchMock().mockResolvedValueOnce({ success: true })
    const { submitBugReport, error, isSubmitting } = useBugReport()

    await submitBugReport(report)

    expect(fetchMock()).toHaveBeenCalledWith('/_bug-lt/report', { method: 'POST', body: report })
    expect(showToast).toHaveBeenCalledTimes(1)
    expect(showToast).toHaveBeenCalledWith(expect.objectContaining({ type: 'success', title: 'Gesendet' }))
    expect(error.value).toBeNull()
    expect(isSubmitting.value).toBe(false)
  })

  it.each([
    ['the request fails', () => fetchMock().mockRejectedValueOnce(new Error('[POST] "/_bug-lt/report": 500 Linear API is not configured'))],
    ['the endpoint answers success: false', () => fetchMock().mockResolvedValueOnce({ success: false, error: 'Linear is down' })],
  ])('rejects and shows one German error toast when %s', async (_, arrange) => {
    arrange()
    const { submitBugReport, error, isSubmitting } = useBugReport()

    await expect(submitBugReport(report)).rejects.toThrow()

    expect(error.value).toBe(FAILED)
    expect(showToast).toHaveBeenCalledTimes(1)
    expect(showToast).toHaveBeenCalledWith(expect.objectContaining({ type: 'error', title: 'Fehler', description: FAILED }))
    expect(isSubmitting.value).toBe(false)
  })
})
