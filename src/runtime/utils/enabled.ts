/**
 * Whether bug.lt is switched on in the running app. Takes the public runtime config, so
 * `NUXT_PUBLIC_BUG_LT_ENABLED` decides per stage without a rebuild. Only a real `true`
 * counts: a mistyped value must not start recording on a stage that was meant to be off.
 */
export function isBugLtEnabled(publicConfig: { bugLt?: unknown } | undefined): boolean {
  return (publicConfig?.bugLt as { enabled?: unknown } | undefined)?.enabled === true
}
