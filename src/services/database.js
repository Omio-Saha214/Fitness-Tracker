import { db } from './firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy 
} from 'firebase/firestore';

// Water intake helpers
export const addWaterIntake = async (userId, amount) => {
  return await addDoc(collection(db, 'waterIntake'), {
    userId,
    amount,
    date: new Date().toISOString().split('T')[0],
    timestamp: new Date()
  });
};

export const getTodayWaterIntake = async (userId) => {
  const today = new Date().toISOString().split('T')[0];
  const q = query(
    collection(db, 'waterIntake'),
    where('userId', '==', userId),
    where('date', '==', today)
  );
  
  const snapshot = await getDocs(q);
  let total = 0;
  snapshot.forEach(doc => {
    total += doc.data().amount;
  });
  return total;
};

// Exercise history helpers
export const saveExerciseHistory = async (userId, exerciseData) => {
  return await addDoc(collection(db, 'exerciseHistory'), {
    userId,
    ...exerciseData,
    date: new Date().toISOString().split('T')[0],
    timestamp: new Date(),
    completed: true
  });
};

export const getUserExerciseHistory = async (userId) => {
  const q = query(
    collection(db, 'exerciseHistory'),
    where('userId', '==', userId),
    orderBy('timestamp', 'desc')
  );
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};