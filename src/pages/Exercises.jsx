import { useState } from 'react';
import ExerciseList from '../components/Exercise/ExerciseList';
import ExerciseDetail from '../components/Exercise/ExerciseDetail';
import './Exercises.css';

const Exercises = () => {
  const [selectedExercise, setSelectedExercise] = useState(null);

  return (
    <div className="container exercises-container">
      <h1 className="page-title">Exercises</h1>
      
      {selectedExercise ? (
        <ExerciseDetail 
          exercise={selectedExercise}
          onBack={() => setSelectedExercise(null)}
        />
      ) : (
        <ExerciseList onSelectExercise={setSelectedExercise} />
      )}
    </div>
  );
};

export default Exercises;