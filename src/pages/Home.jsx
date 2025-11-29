import { useState } from 'react';
import WaterTracker from '../components/Dashboard/WaterTracker';
import BMICalculator from '../components/Dashboard/BMICalculator';
import { getExercisesByBMI } from '../services/exerciseAPI';
import './Home.css';

const Home = () => {
  const [recommendedExercises, setRecommendedExercises] = useState([]);

  const handleBMICalculated = async (bmi) => {
    const exercises = await getExercisesByBMI(bmi);
    setRecommendedExercises(exercises.slice(0, 5)); // Get first 5 exercises
  };

  return (
    <div className="container home-container">
      <h1 className="page-title">Dashboard</h1>
      
      <div className="dashboard-grid">
        <WaterTracker />
        <BMICalculator onBMICalculated={handleBMICalculated} />
      </div>

      {recommendedExercises.length > 0 && (
        <div className="card">
          <h2 className="section-title">Recommended Exercises</h2>
          <div className="exercise-grid">
            {recommendedExercises.map((exercise, index) => (
              <div key={index} className="exercise-card-mini">
                <img 
                  src={exercise.gifUrl} 
                  alt={exercise.name}
                  className="exercise-img-mini"
                />
                <p className="exercise-name-mini">{exercise.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;