import { defineNuxtPlugin, useRuntimeConfig } from '#app'
import { isBugLtEnabled } from '../utils/enabled'

// Gate: `enabled` is read at runtime (`NUXT_PUBLIC_BUG_LT_ENABLED`), and the actual
// setup is a chunk of its own that only an app with bug.lt switched on downloads.

export default defineNuxtPlugin({
  async setup(nuxtApp) {
    if (import.meta.server || !isBugLtEnabled(useRuntimeConfig().public)) return

    try {
      const { setupBugLt } = await import('../setup/bug-lt.plain')
      await nuxtApp.runWithContext(() => setupBugLt(nuxtApp))
    }
    catch (error) {
      // Nuxt waits for this plugin: a chunk that fails to load must not take the app down
      console.warn('[@lenne.tech/bug.lt] Could not be started:', error)
    }
  },
})
