import { useState, useEffect } from 'react';
import { db } from '../../services/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';
import './ExerciseTimer.css';

const ExerciseTimer = ({ exercise }) => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [reps, setReps] = useState(0);
  const { currentUser } = useAuth();

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const saveExercise = async () => {
    try {
      console.log('💾 Saving exercise...');
      console.log('User ID:', currentUser.uid);
      console.log('Exercise:', exercise.name);
      console.log('Reps:', reps);
      console.log('Duration:', time);

      const exerciseData = {
        userId: currentUser.uid,
        exerciseId: exercise.id,
        exerciseName: exercise.name,
        reps: reps,
        duration: time,
        calories: Math.round(time * 0.1),
        date: new Date().toISOString().split('T')[0],
        timestamp: new Date(),
        completed: true
      };

      console.log('📦 Data to save:', exerciseData);

      const docRef = await addDoc(collection(db, 'exerciseHistory'), exerciseData);
      
      console.log('✅ Saved with ID:', docRef.id);
      alert('Exercise saved to history!');
      
      setTime(0);
      setReps(0);
      setIsRunning(false);
    } catch (error) {
      console.error('❌ Error saving exercise:', error);
      alert('Error saving exercise: ' + error.message);
    }
  };

  return (
    <div className="card">
      <h3 className="exercise-title">{exercise.name}</h3>
      
      <div className="timer-display">{formatTime(time)}</div>
      
      <div className="timer-controls">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className={`btn ${isRunning ? 'btn-danger' : 'btn-success'}`}
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={() => { setTime(0); setIsRunning(false); }}
          className="btn btn-secondary"
        >
          Reset
        </button>
      </div>

      <div className="reps-input">
        <label className="input-label">Reps Completed</label>
        <input
          type="number"
          value={reps}
          onChange={(e) => setReps(parseInt(e.target.value) || 0)}
          className="input"
          placeholder="0"
        />
      </div>

      <button onClick={saveExercise} className="btn btn-primary" style={{width: '100%'}}>
        Complete & Save
      </button>
    </div>
  );
};

export default ExerciseTimer;