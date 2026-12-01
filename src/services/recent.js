import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

export function subscribeToRecent(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'recent', uid),
    (snap) => onData(snap.exists() ? (snap.data().items ?? []) : []),
    onError,
  )
}

export async function saveRecentlyViewed(uid, item, vendor) {
  if (!item?.id) return
  const vendorId = vendor?.id ?? item.vendorId ?? ''
  const vendorName = vendor?.name ?? item.vendorName ?? ''

  const ref = doc(db, 'recent', uid)
  const snap = await getDoc(ref)
  const current = snap.exists() ? (snap.data().items ?? []) : []

  const viewedItem = {
    id: item.id,
    name: item.name,
    price: item.price,
    vendorId,
    vendorName,
  }

  const withoutDuplicate = current.filter(
    (saved) => !(saved.id === item.id && saved.vendorId === vendorId)
  )
  const next = [viewedItem, ...withoutDuplicate].slice(0, 5)

  await setDoc(ref, { items: next }, { merge: true })
}


export async function clearRecentlyViewed(uid) {
  await setDoc(doc(db, 'recent', uid), { items: [] }, { merge: true })
}
