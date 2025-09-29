import * as Vue from 'vue'
import { config } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'

// Make Vue available globally for tests
// @ts-expect-error Global Vue setup for test environment
global.Vue = Vue

// Configure Vue Test Utils globally
config.global.plugins = [createTestingPinia({ createSpy: jest.fn })]

// Mock console methods to avoid noise in tests
const originalConsole = global.console
global.console = {
  ...originalConsole,
  // Keep original console methods for debugging, but mock common ones to reduce noise
  log: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
}

// Mock browser APIs
global.requestAnimationFrame = jest.fn((cb: FrameRequestCallback) => {
  setTimeout(cb, 16)
  return 1
})

global.cancelAnimationFrame = jest.fn()