import { useState, useEffect } from 'react';
import { db } from '../../services/firebase';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';
import './BMICalculator.css';

const BMICalculator = ({ onBMICalculated }) => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const { currentUser } = useAuth();

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    const docRef = doc(db, 'users', currentUser.uid);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      setHeight(data.height || '');
      setWeight(data.weight || '');
      if (data.bmi) setBmi(data.bmi);
    }
  };

  const calculateBMI = async () => {
    const heightInM = height / 100;
    const bmiValue = (weight / (heightInM * heightInM)).toFixed(2);
    setBmi(parseFloat(bmiValue));

    await updateDoc(doc(db, 'users', currentUser.uid), {
      height: parseFloat(height),
      weight: parseFloat(weight),
      bmi: parseFloat(bmiValue),
      updatedAt: new Date()
    });

    if (onBMICalculated) onBMICalculated(parseFloat(bmiValue));
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { text: 'Underweight', className: 'bmi-underweight' };
    if (bmi < 25) return { text: 'Normal', className: 'bmi-normal' };
    if (bmi < 30) return { text: 'Overweight', className: 'bmi-overweight' };
    return { text: 'Obese', className: 'bmi-obese' };
  };

  return (
    <div className="card">
      <h2 className="bmi-title">BMI Calculator</h2>
      
      <div className="form-group">
        <label className="input-label">Height (cm)</label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          className="input"
          placeholder="175"
        />
      </div>

      <div className="form-group">
        <label className="input-label">Weight (kg)</label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="input"
          placeholder="70"
        />
      </div>

      <button onClick={calculateBMI} className="btn btn-primary" style={{width: '100%'}}>
        Calculate BMI
      </button>

      {bmi && (
        <div className="bmi-result">
          <p className="bmi-value">{bmi}</p>
          <p className={`bmi-category ${getBMICategory(bmi).className}`}>
            {getBMICategory(bmi).text}
          </p>
        </div>
      )}
    </div>
  );
};

export default BMICalculator;