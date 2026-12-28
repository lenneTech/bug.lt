// @ts-check
import { createConfigForNuxt } from '@nuxt/eslint-config/flat'

// Run `npx @eslint/config-inspector` to inspect the resolved config interactively
export default createConfigForNuxt({
  features: {
    // Rules for module authors
    tooling: true,
    // Rules for formatting
    stylistic: true,
  },
  dirs: {
    src: [
      './playground',
    ],
  },
})
  .append(
    {
      rules: {
        '@typescript-eslint/no-explicit-any': 'off',
        'vue/multi-word-component-names': 'off',
      },
    },
    {
      files: ['**/BugIcon.vue'],
      rules: {
        '@stylistic/no-tabs': 'off',
      },
    },
    // Recommended since @eslint/js 10. These two files predate the rules, all other files are checked.
    {
      files: ['src/runtime/utils/linearApi.ts', 'src/runtime/utils/screenshot.ts'],
      rules: {
        'preserve-caught-error': 'off',
      },
    },
    {
      files: ['src/runtime/utils/linearApi.ts'],
      rules: {
        'no-useless-assignment': 'off',
      },
    },
  )
