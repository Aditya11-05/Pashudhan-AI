// src/lib/history.js
import {
  collection, query, where, orderBy, onSnapshot,
  addDoc, serverTimestamp
} from 'firebase/firestore';
import { db, auth } from './firebase';

const col = collection(db, 'history');

// real-time listener for **current user**
export function subscribeUserHistory(cb) {
  if (!auth.currentUser) return () => {}; // not logged in
  const q = query(col, where('uid', '==', auth.currentUser.uid), orderBy('timestamp', 'desc'));
  return onSnapshot(q, snap => {
    const rows = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    cb(rows);
  });
}

// save one result
export async function addHistory(result) {
  if (!auth.currentUser) throw new Error('Not authenticated');
  return addDoc(col, {
    uid: auth.currentUser.uid,
    ...result,
    timestamp: serverTimestamp()
  });
}