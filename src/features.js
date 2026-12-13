export const MAX_RECENT = 5

// Pure function: same input, same output, no React or Firebase.
export function addRecentlyViewed(current = [], item, vendor, limit = MAX_RECENT) {
  if (!item?.id) return current

  const vendorId = vendor?.id ?? item.vendorId ?? ''
  const vendorName = vendor?.name ?? item.vendorName ?? ''

  const viewedItem = {
    ...item,
    vendorId,
    vendorName,
  }

  const withoutDuplicate = current.filter(
    (saved) => !(saved.id === viewedItem.id && saved.vendorId === viewedItem.vendorId),
  )

  return [viewedItem, ...withoutDuplicate].slice(0, limit)
}