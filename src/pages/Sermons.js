import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Sermons.css';

function Sermons() {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSermons();
  }, []);

  const fetchSermons = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/sermons');
      setSermons(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching sermons:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="sermons-page">
      <h1>Sermon Archive</h1>
      <div className="sermons-list">
        {sermons.map(sermon => (
          <div key={sermon.id} className="sermon-card">
            <h3>{sermon.title}</h3>
            <p className="pastor">By: {sermon.pastor_name}</p>
            <p className="date">{new Date(sermon.sermon_date).toLocaleDateString()}</p>
            <p className="description">{sermon.description}</p>
            <div className="media-links">
              {sermon.audio_url && (
                <a href={sermon.audio_url} target="_blank" rel="noopener noreferrer">
                  🎵 Audio
                </a>
              )}
              {sermon.video_url && (
                <a href={sermon.video_url} target="_blank" rel="noopener noreferrer">
                  🎥 Video
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sermons;