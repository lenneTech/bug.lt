import { describe, expect, it, vi } from 'vitest'
import { addComponent, addImports, addPlugin, addServerHandler, createResolver } from '@nuxt/kit'
import module, { type ModuleOptions } from '../src/module'

// Mock @nuxt/kit
vi.mock('@nuxt/kit', () => ({
  defineNuxtModule: vi.fn().mockImplementation(config => config),
  addComponent: vi.fn(),
  addImports: vi.fn(),
  addPlugin: vi.fn(),
  addServerHandler: vi.fn(),
  createResolver: vi.fn().mockImplementation(() => ({
    resolve: vi.fn().mockImplementation(path => path),
  })),
}))

// defineNuxtModule is mocked to return the raw definition, so the default export is that object here
const definition = module as unknown as {
  meta: unknown
  moduleDependencies: (nuxt: unknown) => Record<string, unknown>
  defaults: ModuleOptions
  setup: (options: ModuleOptions, nuxt: unknown) => Promise<void>
}

describe('Bug LT Module', () => {
  // @nuxt/ui 4.7+ declares its own modules (@nuxt/icon, @nuxt/fonts, @nuxtjs/color-mode) as module
  // dependencies, which only Nuxt's module loading resolves. installModule() inside setup skipped them, and an
  // app with only bug.lt in `modules` failed to build (ADR-019).
  describe('moduleDependencies', () => {
    it('brings @nuxt/ui along by default', () => {
      expect(definition.moduleDependencies({ options: {} })).toEqual({ '@nuxt/ui': {} })
      expect(definition.moduleDependencies({ options: { bug: { ui: true } } })).toEqual({ '@nuxt/ui': {} })
    })

    it('leaves @nuxt/ui out with ui: false', () => {
      expect(definition.moduleDependencies({ options: { bug: { ui: false } } })).toEqual({})
    })

    it('leaves @nuxt/ui out when the module is disabled', () => {
      expect(definition.moduleDependencies({ options: { bug: { enabled: false } } })).toEqual({})
    })
  })

  it('should have correct meta configuration', () => {
    expect(definition.meta).toEqual({
      name: '@lenne.tech/bug.lt',
      configKey: 'bug',
      compatibility: {
        nuxt: '>=4.0.0',
      },
    })
  })

  it('should have correct default options', () => {
    expect(definition.defaults).toEqual({
      enabled: true,
      ui: true,
      endpoint: '/_bug-lt/report',
      autoShow: true,
      position: 'bottom-right',
      buttonColor: '#ef4444',
      enableScreenshot: true,
      enableBrowserInfo: true,
      enableConsoleLogs: true,
      enableNetworkRequests: true,
      enableErrorBoundary: true,
      enableUserJourney: true,
      autoOpenOnError: false,
      theme: 'auto',
      maxConsoleLogs: 50,
      maxNetworkRequests: 50,
      userJourney: {
        enabled: true,
        maxEvents: 50,
        captureClicks: true,
        captureNavigation: true,
        captureFormInteractions: true,
        captureHover: false,
        captureScroll: false,
        captureInputChanges: false,
        captureInputValues: false,
        captureKeyboard: true,
        captureErrors: true,
        captureModalEvents: true,
        throttleRate: 100,
      },
    })
  })

  it('should register components correctly', async () => {
    const mockNuxt = {
      options: {
        runtimeConfig: {
          public: { bugLt: {} },
          bugLt: {},
        },
        modules: [],
      },
      hook: vi.fn(),
    }

    // setup() is called directly here, bypassing defineNuxtModule's default merge,
    // so pass `ui: true` explicitly to mirror the resolved default option.
    const mockOptions: ModuleOptions = {
      linearApiKey: 'test-key',
      linearTeamName: 'Test Team',
      autoShow: true,
      ui: true,
    }

    await definition.setup(mockOptions, mockNuxt)

    expect(addComponent).toHaveBeenCalledWith({
      name: 'BugReportButton',
      filePath: './runtime/components/BugReportButton.vue',
    })

    expect(addComponent).toHaveBeenCalledWith({
      name: 'BugReportModal',
      filePath: './runtime/components/BugReportModal.vue',
    })
  })

  it('should register self-contained components when ui is false', async () => {
    // Mocked @nuxt/kit helpers keep their call history across tests, and an
    // earlier test calls setup() with `ui: true`. Reset so the assertions below
    // reflect only this test.
    vi.clearAllMocks()

    const mockNuxt = {
      options: {
        runtimeConfig: {
          public: { bugLt: {} },
          bugLt: {},
        },
        modules: [],
      },
      hook: vi.fn(),
    }

    // ui: false must register the standalone (no @nuxt/ui) variants and the
    // standalone plugin/composable (issue #5); @nuxt/ui stays out (moduleDependencies tests).
    const mockOptions: ModuleOptions = { ui: false }

    await definition.setup(mockOptions, mockNuxt)

    expect(addComponent).toHaveBeenCalledWith({
      name: 'BugReportButton',
      filePath: './runtime/components/plain/BugReportButtonPlain.vue',
    })

    expect(addComponent).toHaveBeenCalledWith({
      name: 'BugReportModal',
      filePath: './runtime/components/plain/BugReportModalPlain.vue',
    })

    expect(addImports).toHaveBeenCalledWith({
      name: 'useBugReport',
      from: './runtime/composables/useBugReport.plain',
    })

    expect(addPlugin).toHaveBeenCalledWith({
      src: './runtime/plugins/bug-lt.plain',
      mode: 'client',
    })
  })

  it('should register composables correctly', async () => {
    const mockNuxt = {
      options: {
        runtimeConfig: {
          public: { bugLt: {} },
          bugLt: {},
        },
        modules: [],
      },
      hook: vi.fn(),
    }

    // Pass `ui: true` explicitly to mirror the resolved default option.
    const mockOptions: ModuleOptions = { ui: true }

    await definition.setup(mockOptions, mockNuxt)

    expect(addImports).toHaveBeenCalledWith({
      name: 'useBugReport',
      from: './runtime/composables/useBugReport',
    })
  })

  it('should register server handlers correctly', async () => {
    const mockNuxt = {
      options: {
        runtimeConfig: {
          public: { bugLt: {} },
          bugLt: {},
        },
        modules: [],
      },
      hook: vi.fn(),
    }

    // setup() is called directly here, bypassing defineNuxtModule's default merge,
    // so pass the endpoint explicitly to mirror the resolved default option.
    const mockOptions: ModuleOptions = { endpoint: '/_bug-lt/report' }

    await definition.setup(mockOptions, mockNuxt)

    // Route must come from options.endpoint (off `/api/` to dodge consumer proxies),
    // not the old hardcoded `/api/bug-report`.
    expect(addServerHandler).toHaveBeenCalledWith({
      route: '/_bug-lt/report',
      handler: './runtime/server/api/bug-report.post',
      method: 'post',
    })
  })

  it('should register plugin correctly', async () => {
    const mockNuxt = {
      options: {
        runtimeConfig: {
          public: { bugLt: {} },
          bugLt: {},
        },
        modules: [],
      },
      hook: vi.fn(),
    }

    // Pass `ui: true` explicitly to mirror the resolved default option.
    const mockOptions: ModuleOptions = { ui: true }

    await definition.setup(mockOptions, mockNuxt)

    expect(addPlugin).toHaveBeenCalledWith({
      src: './runtime/plugins/bug-lt',
      mode: 'client',
    })
  })

  it('should configure runtime config correctly', async () => {
    const mockNuxt = {
      options: {
        runtimeConfig: {
          public: { bugLt: {} },
          bugLt: {},
        },
        modules: [],
      },
      hook: vi.fn(),
    }

    const mockOptions: ModuleOptions = {
      linearApiKey: 'test-api-key',
      linearTeamName: 'Test Team',
      linearProjectName: 'Test Project',
      autoShow: true,
      position: 'top-left',
      buttonColor: '#ff0000',
    }

    await definition.setup(mockOptions, mockNuxt)

    // Public config should not expose sensitive data
    expect(mockNuxt.options.runtimeConfig.public.bugLt).toEqual({
      ...mockOptions,
      enabled: true,
      linearApiKey: undefined, // Should be undefined in public config
      linearProjectName: undefined, // Should be undefined in public config
      linearTeamName: undefined, // Should be undefined in public config
    })

    // Server config should contain sensitive data
    expect(mockNuxt.options.runtimeConfig.bugLt).toEqual({
      linearApiKey: 'test-api-key',
      linearTeamName: 'Test Team',
      linearProjectName: 'Test Project',
    })
  })

  it('should handle missing linear configuration', async () => {
    const mockNuxt = {
      options: {
        runtimeConfig: {
          public: { bugLt: {} },
          bugLt: {},
        },
        modules: [],
      },
      hook: vi.fn(),
    }

    const mockOptions: ModuleOptions = {
      autoShow: false,
      position: 'bottom-left',
    }

    await definition.setup(mockOptions, mockNuxt)

    expect(mockNuxt.options.runtimeConfig.bugLt).toEqual({
      linearApiKey: undefined,
      linearTeamName: undefined,
      linearProjectName: undefined,
    })
  })

  it('should use createResolver to resolve file paths', async () => {
    const mockNuxt = {
      options: {
        runtimeConfig: {
          public: { bugLt: {} },
          bugLt: {},
        },
        modules: [],
      },
      hook: vi.fn(),
    }

    const mockOptions: ModuleOptions = {}

    await definition.setup(mockOptions, mockNuxt)

    expect(createResolver).toHaveBeenCalledWith(expect.any(String))
  })

  it('should export type definitions', () => {
    // Test that ModuleOptions interface is properly typed
    const options: ModuleOptions = {
      linearApiKey: 'string',
      linearTeamName: 'string',
      linearProjectName: 'string',
      autoShow: true,
      position: 'bottom-right',
      buttonColor: 'string',
      buttonText: 'string',
      buttonIcon: 'string',
      enableScreenshot: true,
      enableBrowserInfo: true,
      enableConsoleLogs: true,
      theme: 'auto',
      maxConsoleLogs: 100,
    }

    expect(options).toBeDefined()
  })

  it('should validate position type constraints', () => {
    const validPositions: ModuleOptions['position'][] = [
      'bottom-right',
      'bottom-left',
      'top-right',
      'top-left',
    ]

    validPositions.forEach((position) => {
      const options: ModuleOptions = { position }
      expect(options.position).toBe(position)
    })
  })

  it('should validate theme type constraints', () => {
    const validThemes: ModuleOptions['theme'][] = ['light', 'dark', 'auto']

    validThemes.forEach((theme) => {
      const options: ModuleOptions = { theme }
      expect(options.theme).toBe(theme)
    })
  })

  it('should keep a runtime default for `enabled` set by the app', async () => {
    const mockNuxt = {
      options: { modules: [], runtimeConfig: { public: { bugLt: { enabled: false } } } },
      hook: vi.fn(),
    }

    await (module as any).setup({ ui: false }, mockNuxt)

    expect(mockNuxt.options.runtimeConfig.public.bugLt.enabled).toBe(false)
    expect(addPlugin).toHaveBeenCalled()
  })

  it('should not let pages fetch the browser setup ahead', async () => {
    const mockNuxt = { options: { modules: [], runtimeConfig: { public: {} } }, hook: vi.fn() }

    await (module as any).setup({ ui: false }, mockNuxt)

    const [name, handler] = mockNuxt.hook.mock.calls[0]!
    expect(name).toBe('build:manifest')
    const manifest = {
      entry: {
        dynamicImports: [
          'pages/index.vue',
          '../node_modules/@lenne.tech/bug.lt/dist/runtime/setup/bug-lt.js',
          '../node_modules/@lenne.tech/bug.lt/dist/runtime/setup/bug-lt.plain.js',
        ],
      },
      chunk: {},
    }
    handler(manifest)
    expect(manifest.entry.dynamicImports).toEqual(['pages/index.vue'])
  })
})
