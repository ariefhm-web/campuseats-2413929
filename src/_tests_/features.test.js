import { describe, it, expect } from 'vitest'
import { addRecentlyViewed } from '../features.js'

const vendorA = { id: 'v1', name: 'Mahallah Cafe' }
const vendorB = { id: 'v2', name: 'Nasi Lemak Corner' }

const makeItem = (id, name = `Item ${id}`) => ({
  id,
  name,
  price: 5.5,
  category: 'Rice',
})

describe('addRecentlyViewed', () => {
  it('adds newly viewed items to the front (newest first)', () => {
    let list = []
    list = addRecentlyViewed(list, makeItem('i1', 'Nasi Lemak'), vendorA)
    list = addRecentlyViewed(list, makeItem('i2', 'Mee Goreng'), vendorA)

    expect(list.map((x) => x.id)).toEqual(['i2', 'i1'])
    expect(list[0].vendorId).toBe('v1')
    expect(list[0].vendorName).toBe('Mahallah Cafe')
  })

  it('deduplicates a re-viewed item and moves it to the front', () => {
    let list = []
    list = addRecentlyViewed(list, makeItem('i1'), vendorA)
    list = addRecentlyViewed(list, makeItem('i2'), vendorA)
    list = addRecentlyViewed(list, makeItem('i1'), vendorA)

    expect(list).toHaveLength(2)
    expect(list.map((x) => x.id)).toEqual(['i1', 'i2'])
  })

  it('caps the list at 5 items and drops the oldest (edge case)', () => {
    let list = []
    for (let n = 1; n <= 6; n += 1) {
      list = addRecentlyViewed(list, makeItem(`i${n}`), vendorA)
    }

    expect(list).toHaveLength(5)
    expect(list.map((x) => x.id)).toEqual(['i6', 'i5', 'i4', 'i3', 'i2'])
  })

  it('keeps items with the same id if they belong to different vendors (edge case)', () => {
    let list = []
    list = addRecentlyViewed(list, makeItem('i1'), vendorA)
    list = addRecentlyViewed(list, makeItem('i1'), vendorB)

    expect(list).toHaveLength(2)
    expect(list.map((x) => x.vendorId)).toEqual(['v2', 'v1'])
  })

  it('returns the current list unchanged when item is missing an id (edge case)', () => {
    const existing = [
      { id: 'i1', name: 'Item i1', price: 5.5, vendorId: 'v1', vendorName: 'Mahallah Cafe' },
    ]
    expect(addRecentlyViewed(existing, null, vendorA)).toEqual(existing)
    expect(addRecentlyViewed(existing, {}, vendorA)).toEqual(existing)
  })
})