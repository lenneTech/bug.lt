// Stand-in for #ui/composables/useOverlay (Nuxt UI is not loaded in unit tests); test/setup.ts mocks it.
export const useOverlay = () => ({ create: () => ({ open: () => {}, close: () => {} }) })
