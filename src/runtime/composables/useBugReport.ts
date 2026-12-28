import { ref } from 'vue'
import type { BugReportData, ErrorInfo, UseBugReportReturn, UserInteractionEvent } from '../types'
import { useOverlay } from '#ui/composables/useOverlay'
import { useToast } from '#ui/composables/useToast'
import { useRuntimeConfig } from '#imports'
import BugReportModal from '../components/BugReportModal.vue'
import { isBugLtEnabled } from '../utils/enabled'
import { getUserInteractions } from '../utils/userInteractions'

// Fallback must match the module's default `endpoint` option (src/module.ts).
const DEFAULT_ENDPOINT = '/_bug-lt/report'

// Users get a fixed German message (ADR-006). The technical cause (e.g. `[POST] "/_bug-lt/report": 500 ...`)
// goes to the console, where developers find it and the next bug report captures it.
const SUBMIT_FAILED_MESSAGE = 'Die Meldung konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.'

// Global state for bug reporting
const isSubmitting = ref<boolean>(false)
const error = ref<string | null>(null)
const previewScreenshot = ref<string | null>(null)
const capturingScreenshot = ref<boolean>(false)
const lastError = ref<ErrorInfo | null>(null)

export const useBugReport = (): UseBugReportReturn => {
  const overlay = useOverlay()
  const toast = useToast()

  const openModal = async (errorInfo?: ErrorInfo) => {
    // Switched off on this stage: the report route answers 404, so offer no form
    if (!isBugLtEnabled(useRuntimeConfig().public)) {
      return
    }

    if (errorInfo) {
      lastError.value = errorInfo
    }
    const modal = overlay.create(BugReportModal)
    modal.open()
    error.value = null
  }

  const getUserJourney = (): UserInteractionEvent[] => {
    return getUserInteractions()
  }

  const submitBugReport = async (data: BugReportData): Promise<void> => {
    isSubmitting.value = true
    error.value = null

    try {
      // Resolve the configured endpoint; must stay in sync with the server handler
      // route registered in src/module.ts (default: off `/api/` to dodge proxies).
      const endpoint = useRuntimeConfig().public.bugLt?.endpoint || DEFAULT_ENDPOINT
      const response: any = await $fetch(endpoint, {
        method: 'POST',
        body: data,
      })

      if (!response?.success) {
        throw new Error(response?.error || 'Unexpected response from the bug report endpoint')
      }

      toast.add({
        icon: 'i-bi-check-circle',
        title: 'Gesendet',
        description: 'Vielen Dank, Ihre Meldung wurde übermittelt.',
        color: 'success',
        duration: 5000,
      })
    }
    catch (fetchError: any) {
      console.error('[@lenne.tech/bug.lt] Submitting the bug report failed:', fetchError)
      error.value = SUBMIT_FAILED_MESSAGE
      toast.add({
        icon: 'i-bi-x-circle',
        title: 'Fehler',
        description: SUBMIT_FAILED_MESSAGE,
        color: 'error',
        duration: 7000,
      })
      throw fetchError
    }
    finally {
      isSubmitting.value = false
    }
  }

  return {
    openModal,
    submitBugReport,
    getUserJourney,
    isSubmitting,
    error,
    previewScreenshot,
    capturingScreenshot,
    lastError,
  }
}
