<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { useBugReport } from '../composables/useBugReport'
import type { BugReportData } from '../types'
import BugReportForm from './BugReportForm.vue'

const emit = defineEmits<{ close: [boolean] }>()

const { submitBugReport, isSubmitting, error } = useBugReport()
const formRef = ref<InstanceType<typeof BugReportForm> | null>(null)
const alertRef = ref<{ $el?: HTMLElement } | null>(null)

const clearError = () => {
  error.value = null
}

const handleSubmit = async (data: BugReportData) => {
  try {
    await submitBugReport(data)
  }
  catch {
    // submitBugReport already showed the error toast and set `error` for the alert.
    // Swallow the rejection: unhandled, it would replace the whole app with the
    // Nuxt error page. The modal stays open so the report can be sent again.
    // The alert takes the focus: the disabled submit button dropped it, and a screen reader reads the alert.
    await nextTick()
    alertRef.value?.$el?.focus()
    return
  }
  emit('close', true)
}

const triggerSubmit = () => {
  formRef.value?.submit()
}
</script>

<template>
  <UModal
    :close="{ onClick: () => emit('close', false) }"
    title="Fehler melden"
    class="w-full max-w-2xl"
  >
    <template #body>
      <div class="space-y-4 w-full">
        <UAlert
          v-if="error"
          ref="alertRef"
          role="alert"
          tabindex="-1"
          color="error"
          variant="soft"
          :title="error"
          :ui="{ title: 'text-highlighted' }"
          :close-button="{ color: 'error', variant: 'ghost' }"
          @close="clearError"
        />

        <BugReportForm
          ref="formRef"
          :is-submitting="isSubmitting"
          @submit="handleSubmit"
        />
      </div>
    </template>

    <template #footer>
      <div class="w-full flex items-center justify-between">
        <UButton
          color="neutral"
          variant="outline"
          :disabled="isSubmitting"
          @click="emit('close', false)"
        >
          Abbrechen
        </UButton>
        <UButton
          color="error"
          :loading="isSubmitting"
          :disabled="!formRef?.isValid"
          @click="triggerSubmit"
        >
          Senden
        </UButton>
      </div>
    </template>
  </UModal>
</template>
