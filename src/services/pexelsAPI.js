import axios from 'axios';

// Your Pexels API Key
const PEXELS_API_KEY = 'X5bUeCYbm7KoWO133mW3x1QNk1N2828d7UoekxeF1L79ZVPUmFXM7IPJ';

const pexelsClient = axios.create({
  baseURL: 'https://api.pexels.com/v1',
  headers: {
    Authorization: PEXELS_API_KEY
  }
});

// Cache to avoid duplicate API calls
const imageCache = {};

export const getExerciseImage = async (exerciseName, bodyPart) => {
  // Check cache first
  const cacheKey = exerciseName.toLowerCase();
  if (imageCache[cacheKey]) {
    console.log('📦 Using cached image for:', exerciseName);
    return imageCache[cacheKey];
  }

  try {
    // Search for exercise-specific image
    const searchQuery = `${exerciseName} exercise workout`;
    console.log('🔍 Searching Pexels for:', searchQuery);

    const response = await pexelsClient.get('/search', {
      params: {
        query: searchQuery,
        per_page: 1,
        orientation: 'landscape'
      }
    });

    if (response.data.photos && response.data.photos.length > 0) {
      const imageUrl = response.data.photos[0].src.medium;
      imageCache[cacheKey] = imageUrl;
      console.log('✅ Found image for:', exerciseName);
      return imageUrl;
    }

    // Fallback: search by body part
    console.log('⚠️ No specific image, trying body part:', bodyPart);
    const fallbackResponse = await pexelsClient.get('/search', {
      params: {
        query: `${bodyPart} workout gym`,
        per_page: 1,
        orientation: 'landscape'
      }
    });

    if (fallbackResponse.data.photos && fallbackResponse.data.photos.length > 0) {
      const imageUrl = fallbackResponse.data.photos[0].src.medium;
      imageCache[cacheKey] = imageUrl;
      console.log('✅ Found fallback image for:', exerciseName);
      return imageUrl;
    }

    return null;
  } catch (error) {
    console.error('❌ Pexels API error:', error);
    return null;
  }
};