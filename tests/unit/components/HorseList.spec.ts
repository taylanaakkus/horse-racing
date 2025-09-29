import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import HorseList from '@/components/HorseList.vue'
import { useHorseStore } from '@/stores/horse'

describe('HorseList Component', () => {
  const createWrapper = () => {
    return mount(HorseList, {
      global: {
        plugins: [createTestingPinia()]
      }
    })
  }

  it('renders horse list title', () => {
    const wrapper = createWrapper()
    expect(wrapper.find('h1').text()).toBe('Horse List (1-20)')
  })

  it('displays all horses from store', () => {
    const wrapper = createWrapper()
    const store = useHorseStore()
    const horseRows = wrapper.findAll('tr').length - 1
    expect(horseRows).toBe(store.horseList.length)
  })

  it('displays horse information correctly', () => {
    const wrapper = createWrapper()
    const headers = wrapper.findAll('th')
    expect(headers[0].text()).toBe('Name')
    expect(headers[1].text()).toBe('Condition')
    expect(headers[2].text()).toBe('Color')
  })

  it('applies hover effects to table rows', () => {
    const wrapper = createWrapper()
    const rows = wrapper.findAll('tbody tr')
    if (rows.length > 0) {
      expect(rows[0].classes()).toContain('hover:bg-gray-50')
    }
  })

  it('has correct styling structure', () => {
    const wrapper = createWrapper()
    expect(wrapper.classes()).toContain('w-72')
    expect(wrapper.find('.bg-yellow-200').exists()).toBe(true)
    expect(wrapper.find('table').classes()).toContain('min-w-full')
  })
})