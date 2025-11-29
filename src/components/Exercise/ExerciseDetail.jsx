import ExerciseTimer from './ExerciseTimer';
import ExerciseImage from './ExerciseImage';
import { FaArrowLeft, FaYoutube } from 'react-icons/fa';
import './ExerciseDetail.css';

const ExerciseDetail = ({ exercise, onBack }) => {
  return (
    <div>
      <button onClick={onBack} className="btn btn-secondary back-btn">
        <FaArrowLeft /> Back to Exercises
      </button>

      <div className="exercise-detail-grid">
        <div className="card">
          {/* Exercise Image */}
          <div style={{ marginBottom: '1.5rem' }}>
            <ExerciseImage exercise={exercise} />
          </div>

          {/* YouTube Demo Button */}
          <a 
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(exercise.name + ' exercise tutorial')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="youtube-demo-btn"
          >
            <FaYoutube style={{ fontSize: '2.5rem' }} />
            <div>
              <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Watch Video Tutorial</h3>
              <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.9 }}>
                See how to perform {exercise.name}
              </p>
            </div>
          </a>
          
          <h2 className="exercise-detail-title">{exercise.name}</h2>
          
          {exercise.description && (
            <p className="exercise-description-full">{exercise.description}</p>
          )}

          <div className="exercise-detail-info">
            <div className="info-item">
              <span className="info-label">Body Part:</span>
              <span className="info-value">{exercise.bodyPart}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Target:</span>
              <span className="info-value">{exercise.target}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Equipment:</span>
              <span className="info-value">{exercise.equipment}</span>
            </div>
            {exercise.difficulty && (
              <div className="info-item">
                <span className="info-label">Difficulty:</span>
                <span className="info-value" style={{ textTransform: 'capitalize' }}>
                  {exercise.difficulty}
                </span>
              </div>
            )}
            {exercise.secondaryMuscles && exercise.secondaryMuscles.length > 0 && (
              <div className="info-item">
                <span className="info-label">Secondary Muscles:</span>
                <span className="info-value">
                  {exercise.secondaryMuscles.join(', ')}
                </span>
              </div>
            )}
          </div>

          {exercise.instructions && exercise.instructions.length > 0 && (
            <div className="instructions">
              <h3>📋 Step-by-Step Instructions:</h3>
              <ol>
                {exercise.instructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <ExerciseTimer exercise={exercise} />
      </div>
    </div>
  );
};

export default ExerciseDetail;