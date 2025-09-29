import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import RaceProgramIndex from '@/components/Race/Program/index.vue'
import { useProgramStore } from '@/stores/program'

describe('Race Program Index Component', () => {
  const createWrapper = () => {
    return mount(RaceProgramIndex, {
      global: {
        plugins: [createTestingPinia({ createSpy: jest.fn })]
      }
    })
  }

  beforeEach(() => {
  })

  it('renders correctly with title', () => {
    const wrapper = createWrapper()
    
    expect(wrapper.find('h1').text()).toBe('Program')
    expect(wrapper.find('.bg-blue-400').exists()).toBe(true)
  })

  it('displays program structure', () => {
    const wrapper = createWrapper()
    const store = useProgramStore()
    
    store.regenerateAllHorseLists()
    
    expect(store.laps).toHaveLength(6)
    expect(wrapper.find('.w-72').exists()).toBe(true)
  })

  it('shows program when generated', () => {
    const wrapper = createWrapper()
    const store = useProgramStore()
    
    store.regenerateAllHorseLists()
    store.isProgramGenerated = true
    
    expect(store.isProgramGenerated).toBe(true)
    expect(wrapper.find('.max-h-\\[36rem\\]').exists()).toBe(true)
  })

  it('has correct styling', () => {
    const wrapper = createWrapper()
    
    expect(wrapper.classes()).toContain('w-72')
    expect(wrapper.find('.max-h-\\[36rem\\]').exists()).toBe(true)
    expect(wrapper.find('.overflow-y-auto').exists()).toBe(true)
  })

  it('renders all lap distances correctly', () => {
    const wrapper = createWrapper()
    const store = useProgramStore()
    
    const expectedDistances = ['1200m', '1400m', '1600m', '1800m', '2000m', '2200m']
    const lapComponents = wrapper.findAllComponents({ name: 'RaceProgramList' })
    
    lapComponents.forEach((component, index) => {
      expect(component.props('lap').distance).toBe(expectedDistances[index])
    })
  })
})