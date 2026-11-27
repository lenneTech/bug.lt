declare module '@nuxt/schema' {
  interface RuntimeConfig {
    bugLt: {
      linearApiKey?: string
      linearTeamName?: string
      linearProjectName?: string
      httpAuth?: {
        username: string
        password: string
      }
    }
  }

  interface PublicRuntimeConfig {
    bugLt: {
      enabled?: boolean
      ui?: boolean
      endpoint?: string
      autoShow?: boolean
      position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
      buttonColor?: string
      buttonText?: string
      buttonIcon?: string
      enableScreenshot?: boolean
      enableBrowserInfo?: boolean
      enableConsoleLogs?: boolean
      enableNetworkRequests?: boolean
      enableErrorBoundary?: boolean
      enableUserJourney?: boolean
      autoOpenOnError?: boolean
      theme?: 'light' | 'dark' | 'auto'
      maxConsoleLogs?: number
      maxNetworkRequests?: number
      userJourney?: {
        enabled?: boolean
        maxEvents?: number
        captureClicks?: boolean
        captureNavigation?: boolean
        captureFormInteractions?: boolean
        captureHover?: boolean
        captureScroll?: boolean
        captureInputChanges?: boolean
        captureInputValues?: boolean
        captureKeyboard?: boolean
        captureErrors?: boolean
        captureModalEvents?: boolean
        throttleRate?: number
      }
    }
  }
}

export {}
