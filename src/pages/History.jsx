import ExerciseHistory from '../components/History/ExerciseHistory';
import './History.css';

const History = () => {
  return (
    <div className="container history-container">
      <h1 className="page-title">Exercise History</h1>
      <ExerciseHistory />
    </div>
  );
};

export default History;