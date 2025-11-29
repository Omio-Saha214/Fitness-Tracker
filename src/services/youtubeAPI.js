import axios from 'axios';

// Get free API key from: https://console.cloud.google.com/apis/credentials
const YOUTUBE_API_KEY = 'YOUR_YOUTUBE_API_KEY'; // We'll make this optional

export const searchExerciseVideo = async (exerciseName) => {
  try {
    const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
      params: {
        part: 'snippet',
        q: `${exerciseName} exercise tutorial`,
        type: 'video',
        maxResults: 1,
        key: YOUTUBE_API_KEY
      }
    });

    if (response.data.items && response.data.items.length > 0) {
      const videoId = response.data.items[0].id.videoId;
      return {
        videoId,
        thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${videoId}`
      };
    }
    return null;
  } catch (error) {
    console.error('YouTube API error:', error);
    return null;
  }
};

// Fallback: Use direct YouTube URL (no API key needed)
export const getYouTubeThumbnail = (exerciseName) => {
  // This creates a YouTube search URL
  const searchQuery = encodeURIComponent(`${exerciseName} exercise tutorial`);
  return {
    searchUrl: `https://www.youtube.com/results?search_query=${searchQuery}`,
    // Use a placeholder that links to search
    thumbnail: `https://via.placeholder.com/480x360/ff0000/ffffff?text=Watch+on+YouTube`
  };
};