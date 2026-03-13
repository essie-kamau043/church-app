import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Pastors.css';

function Pastors() {
  const [pastors, setPastors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPastors();
  }, []);

  const fetchPastors = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/pastors');
      setPastors(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching pastors:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="pastors-page">
      <h1>Meet Our Pastors</h1>
      <div className="pastors-grid">
        {pastors.map(pastor => (
          <div key={pastor.id} className="pastor-card">
            <img src={pastor.photo_url} alt={pastor.name} />
            <h3>{pastor.name}</h3>
            <p className="title">{pastor.title}</p>
            <p className="bio">{pastor.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pastors;