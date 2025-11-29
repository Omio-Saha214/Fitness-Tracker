import { useState, useEffect } from 'react';
import { db } from '../../services/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore'; // Remove orderBy
import { useAuth } from '../../contexts/AuthContext';
import './ExerciseHistory.css';

const ExerciseHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { currentUser } = useAuth();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      console.log('📜 Fetching history for user:', currentUser.uid);
      setLoading(true);

      // Query WITHOUT orderBy
      const q = query(
        collection(db, 'exerciseHistory'),
        where('userId', '==', currentUser.uid)
        // Removed orderBy - we'll sort in JavaScript instead
      );

      const snapshot = await getDocs(q);
      console.log('📊 Found documents:', snapshot.size);

      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Sort manually in JavaScript (newest first)
      data.sort((a, b) => {
        const timeA = a.timestamp?.seconds || a.timestamp?.getTime() / 1000 || 0;
        const timeB = b.timestamp?.seconds || b.timestamp?.getTime() / 1000 || 0;
        return timeB - timeA;
      });

      console.log('✅ History loaded:', data.length, 'exercises');
      setHistory(data);
      setLoading(false);
      setError(null);
    } catch (error) {
      console.error('❌ Error fetching history:', error);
      setError(error.message);
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    try {
      if (timestamp && timestamp.seconds) {
        return new Date(timestamp.seconds * 1000).toLocaleDateString();
      }
      if (timestamp instanceof Date) {
        return timestamp.toLocaleDateString();
      }
      return new Date(timestamp).toLocaleDateString();
    } catch (e) {
      return 'Invalid date';
    }
  };

  if (loading) {
    return (
      <div className="card">
        <h2 className="history-title">Exercise History</h2>
        <p className="empty-history">Loading history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <h2 className="history-title">Exercise History</h2>
        <div style={{padding: '2rem', background: '#fee2e2', color: '#991b1b', borderRadius: '8px'}}>
          <strong>Error:</strong> {error}
        </div>
        <button 
          onClick={fetchHistory} 
          className="btn btn-primary" 
          style={{marginTop: '1rem', width: '100%'}}
        >
          🔄 Retry
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
        <h2 className="history-title">Exercise History</h2>
        <button 
          onClick={fetchHistory} 
          className="btn btn-secondary" 
          style={{padding: '0.5rem 1rem', fontSize: '0.875rem'}}
        >
          🔄 Refresh
        </button>
      </div>
      
      {history.length === 0 ? (
        <div>
          <p className="empty-history">No exercise history yet</p>
          <p style={{textAlign: 'center', color: '#6b7280', fontSize: '0.875rem', marginTop: '0.5rem'}}>
            Complete an exercise and save it to see it here!
          </p>
        </div>
      ) : (
        <div className="history-list">
          {history.map((item) => (
            <div key={item.id} className="history-item">
              <div className="history-header">
                <div>
                  <h3 className="exercise-name">{item.exerciseName}</h3>
                  <p className="exercise-date">{formatDate(item.timestamp)}</p>
                </div>
                <span className="badge-completed">✓ Completed</span>
              </div>
              <div className="exercise-stats">
                <div className="stat">
                  <span className="stat-label">Reps:</span>
                  <span className="stat-value">{item.reps || 0}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Time:</span>
                  <span className="stat-value">
                    {Math.floor((item.duration || 0) / 60)}m {(item.duration || 0) % 60}s
                  </span>
                </div>
                <div className="stat">
                  <span className="stat-label">Calories:</span>
                  <span className="stat-value">{item.calories || 0}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExerciseHistory;