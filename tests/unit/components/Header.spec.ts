import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import Header from '@/components/Header.vue'

describe('Header Component', () => {
  const createWrapper = () => {
    return mount(Header, {
      global: {
        plugins: [createTestingPinia()]
      }
    })
  }

  it('renders correctly', () => {
    const wrapper = createWrapper()
    expect(wrapper.find('h1').text()).toBe('Horse Racing')
    expect(wrapper.find('button:first-child').text()).toBe('Generate Program')
    expect(wrapper.find('button:last-child').text()).toBe('Start / Pause')
  })

  it('emits generate event when Generate Program button is clicked', async () => {
    const wrapper = createWrapper()
    await wrapper.find('button:first-child').trigger('click')
    expect(wrapper.emitted('generate')).toBeTruthy()
    expect(wrapper.emitted('generate')).toHaveLength(1)
  })

  it('emits startPause event when Start/Pause button is clicked', async () => {
    const wrapper = createWrapper()
    await wrapper.find('button:last-child').trigger('click')
    expect(wrapper.emitted('startPause')).toBeTruthy()
    expect(wrapper.emitted('startPause')).toHaveLength(1)
  })

  it('has correct styling classes', () => {
    const wrapper = createWrapper()
    expect(wrapper.classes()).toContain('bg-red-200')
    expect(wrapper.find('button:first-child').classes()).toContain('bg-gray-200')
    expect(wrapper.find('button:last-child').classes()).toContain('bg-gray-200')
  })
})