import { useState, useEffect } from 'react';
import { getExerciseImage } from '../../services/pexelsAPI';

const ExerciseImage = ({ exercise }) => {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    loadImage();
  }, [exercise.id]);

  const loadImage = async () => {
    try {
      const url = await getExerciseImage(exercise.name, exercise.bodyPart);
      if (url) {
        setImageUrl(url);
        setError(false);
      } else {
        setError(true);
      }
    } catch (err) {
      console.error('Error loading image:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const getGradient = (bodyPart) => {
    const gradients = {
      'chest': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'back': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'shoulders': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'upper arms': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'upper legs': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'cardio': 'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)',
      'waist': 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      'lower arms': 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      'lower legs': 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      'neck': 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)'
    };
    return gradients[bodyPart] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
  };

  const getEmoji = (bodyPart) => {
    const emojis = {
      'chest': '💪',
      'back': '🦾',
      'shoulders': '🏋️',
      'upper arms': '💪',
      'lower arms': '✊',
      'upper legs': '🦵',
      'lower legs': '🦶',
      'cardio': '❤️',
      'waist': '🔥',
      'neck': '🧘'
    };
    return emojis[bodyPart] || '🏋️‍♂️';
  };

  if (loading) {
    return (
      <div className="exercise-header" style={{ background: '#f3f4f6' }}>
        <div style={{ 
          textAlign: 'center', 
          color: '#6b7280',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⏳</div>
          <div style={{ fontSize: '0.875rem' }}>Loading image...</div>
        </div>
      </div>
    );
  }

  if (error || !imageUrl) {
    // Fallback to gradient
    return (
      <div 
        className="exercise-header"
        style={{ background: getGradient(exercise.bodyPart) }}
      >
        <span className="exercise-icon">
          {getEmoji(exercise.bodyPart)}
        </span>
      </div>
    );
  }

  return (
    <div className="exercise-header">
      <img 
        src={imageUrl}
        alt={exercise.name}
        className="exercise-img"
        onError={() => {
          console.log('❌ Image failed to load, showing gradient');
          setError(true);
        }}
      />
      <div className="image-overlay">
        <span className="exercise-badge">{exercise.bodyPart}</span>
      </div>
    </div>
  );
};

export default ExerciseImage;