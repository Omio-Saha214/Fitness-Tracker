import axios from 'axios';

const API_KEY = 'acdd3ccabemsh76a022bbf3426a0p18ab08jsn0995e7109cde';
const BASE_URL = 'https://exercisedb.p.rapidapi.com';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'x-rapidapi-key': API_KEY,
    'x-rapidapi-host': 'exercisedb.p.rapidapi.com'
  }
});

export const getExercisesByBodyPart = async (bodyPart) => {
  try {
    console.log('🔍 Fetching exercises for:', bodyPart);
    const response = await apiClient.get(`/exercises/bodyPart/${bodyPart}`);
    console.log('✅ API Response:', response.data.length, 'exercises');
    console.log('📦 First exercise:', response.data[0]);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching exercises:', error);
    console.error('❌ Error response:', error.response);
    return [];
  }
};

export const getExerciseById = async (id) => {
  try {
    const response = await apiClient.get(`/exercises/exercise/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching exercise:', error);
    return null;
  }
};

// Get exercises based on BMI
export const getExercisesByBMI = async (bmi) => {
  if (bmi < 18.5) {
    return await getExercisesByBodyPart('chest'); // Underweight - strength
  } else if (bmi >= 18.5 && bmi < 25) {
    return await getExercisesByBodyPart('cardio'); // Normal - balanced
  } else if (bmi >= 25 && bmi < 30) {
    return await getExercisesByBodyPart('cardio'); // Overweight - cardio
  } else {
    return await getExercisesByBodyPart('waist'); // Obese - core
  }
};