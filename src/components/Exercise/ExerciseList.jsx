import { useState, useEffect } from 'react';
import { getExercisesByBodyPart } from '../../services/exerciseAPI';
import ExerciseImage from './ExerciseImage';
import './ExerciseList.css';

const ExerciseList = ({ onSelectExercise }) => {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedBodyPart, setSelectedBodyPart] = useState('chest');

  const bodyParts = [
    { value: 'chest', label: 'Chest', icon: '💪' },
    { value: 'back', label: 'Back', icon: '🦾' },
    { value: 'shoulders', label: 'Shoulders', icon: '🏋️' },
    { value: 'upper arms', label: 'Arms', icon: '💪' },
    { value: 'upper legs', label: 'Legs', icon: '🦵' },
    { value: 'cardio', label: 'Cardio', icon: '❤️' },
    { value: 'waist', label: 'Abs', icon: '🔥' }
  ];

  const getDifficultyColor = (difficulty) => {
    const colors = {
      'beginner': '#10b981',
      'intermediate': '#f59e0b',
      'expert': '#ef4444'
    };
    return colors[difficulty] || '#6b7280';
  };

  useEffect(() => {
    fetchExercises();
  }, [selectedBodyPart]);

  const fetchExercises = async () => {
    setLoading(true);
    const data = await getExercisesByBodyPart(selectedBodyPart);
    console.log('✅ Loaded exercises:', data.length);
    setExercises(data.slice(0, 20));
    setLoading(false);
  };

  return (
    <div>
      <div className="filter-section">
        <h3 className="filter-title">Select Body Part:</h3>
        <div className="body-part-grid">
          {bodyParts.map((part) => (
            <button
              key={part.value}
              onClick={() => setSelectedBodyPart(part.value)}
              className={`body-part-btn ${selectedBodyPart === part.value ? 'active' : ''}`}
            >
              <span className="body-part-icon">{part.icon}</span>
              {part.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading exercises...</div>
      ) : (
        <div className="exercise-list-grid">
          {exercises.map((exercise, index) => (
            <div 
              key={exercise.id || index} 
              className="exercise-card"
              onClick={() => onSelectExercise(exercise)}
            >
              {/* Exercise Image with difficulty badge */}
              <div style={{ position: 'relative' }}>
                <ExerciseImage exercise={exercise} />
                {exercise.difficulty && (
                  <span 
                    className="difficulty-badge"
                    style={{ backgroundColor: getDifficultyColor(exercise.difficulty) }}
                  >
                    {exercise.difficulty}
                  </span>
                )}
              </div>

              <div className="exercise-info">
                <h3 className="exercise-name">{exercise.name}</h3>
                
                {exercise.description && (
                  <p className="exercise-description">
                    {exercise.description.substring(0, 80)}...
                  </p>
                )}

                {/* Watch Demo Button */}
                <a 
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(exercise.name + ' exercise tutorial')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="watch-video-btn"
                  onClick={(e) => e.stopPropagation()}
                >
                  📺 Watch Demo
                </a>

                <div className="exercise-meta">
                  <span className="meta-item">
                    <strong>Target:</strong> {exercise.target}
                  </span>
                  <span className="meta-item">
                    <strong>Equipment:</strong> {exercise.equipment}
                  </span>
                </div>
                
                <div className="exercise-tags">
                  <span className="tag">{exercise.bodyPart}</span>
                  {exercise.category && <span className="tag">{exercise.category}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExerciseList;