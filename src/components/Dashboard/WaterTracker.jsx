import { useState, useEffect } from 'react';
import { db } from '../../services/firebase';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';
import { FaGlassWater } from 'react-icons/fa6';
import './WaterTracker.css';

const WaterTracker = () => {
  const [waterIntake, setWaterIntake] = useState(0);
  const [goal] = useState(2500);
  const { currentUser } = useAuth();

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    fetchTodayWater();
  }, []);

  const fetchTodayWater = async () => {
    const q = query(
      collection(db, 'waterIntake'),
      where('userId', '==', currentUser.uid),
      where('date', '==', today)
    );
    
    const snapshot = await getDocs(q);
    let total = 0;
    snapshot.forEach(doc => {
      total += doc.data().amount;
    });
    setWaterIntake(total);
  };

  const addWater = async (amount) => {
    await addDoc(collection(db, 'waterIntake'), {
      userId: currentUser.uid,
      amount,
      date: today,
      timestamp: new Date()
    });
    setWaterIntake(prev => prev + amount);
  };

  const percentage = (waterIntake / goal) * 100;

  return (
    <div className="card">
      <h2 className="water-title">
        <FaGlassWater className="water-icon" />
        Water Intake
      </h2>
      
      <div className="mb-4">
        <div className="flex justify-between mb-2">
          <span>{waterIntake} ml</span>
          <span>{goal} ml</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${Math.min(percentage, 100)}%` }}
          ></div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button onClick={() => addWater(250)} className="btn btn-primary">
          + 250ml
        </button>
        <button onClick={() => addWater(500)} className="btn btn-primary">
          + 500ml
        </button>
        <button onClick={() => addWater(1000)} className="btn btn-primary">
          + 1L
        </button>
      </div>
    </div>
  );
};

export default WaterTracker;