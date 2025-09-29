import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import RaceResultIndex from '@/components/Race/Result/index.vue'

describe('Race Result Index Component', () => {
  const createWrapper = () => {
    return mount(RaceResultIndex, {
      global: {
        plugins: [createTestingPinia({ createSpy: () => jest.fn() })]
      }
    })
  }

  it('renders correctly with title', () => {
    const wrapper = createWrapper()
    expect(wrapper.find('h1').text()).toBe('Result')
    expect(wrapper.find('.bg-green-600').exists()).toBe(true)
  })

  it('shows empty state when no completed laps', () => {
    const wrapper = createWrapper()
    expect(wrapper.text()).toContain('No completed laps yet')
  })

  it('has proper structure', () => {
    const wrapper = createWrapper()
    expect(wrapper.find('.w-72').exists()).toBe(true)
    expect(wrapper.find('.max-h-\\[36rem\\]').exists()).toBe(true)
  })
})