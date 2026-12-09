// Stand-in for #ui/composables/useToast (Nuxt UI is not loaded in unit tests); tests mock it with vi.mock.
export const useToast = () => ({ add: () => {} })
