import { useState } from 'react';

const VideoPlayer = ({ exerciseName }) => {
  const [showVideo, setShowVideo] = useState(false);

  const searchQuery = encodeURIComponent(`${exerciseName} exercise tutorial proper form`);
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${searchQuery}`;

  if (!showVideo) {
    return (
      <div className="video-container">
        <div 
          className="video-thumbnail"
          onClick={() => setShowVideo(true)}
          style={{
            background: 'linear-gradient(135deg, #ff0000 0%, #cc0000 100%)',
            height: '300px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            borderRadius: '0.75rem',
            color: 'white'
          }}
        >
          <div style={{fontSize: '4rem'}}>▶️</div>
          <h3 style={{margin: '1rem 0 0.5rem', fontSize: '1.25rem'}}>
            Watch Exercise Demonstration
          </h3>
          <p style={{fontSize: '0.875rem', opacity: 0.9}}>
            Click to search on YouTube
          </p>
        </div>
      </div>
    );
  }

  // Open YouTube in new tab
  window.open(youtubeSearchUrl, '_blank');
  setShowVideo(false);

  return null;
};

export default VideoPlayer;