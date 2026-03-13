import React, { useState } from 'react';
import './Bible.css';

function Bible() {
  const [verse, setVerse] = useState('');
  const [devotional] = useState({
    title: "Daily Devotional",
    date: new Date().toLocaleDateString(),
    content: "Trust in the LORD with all your heart and lean not on your own understanding...",
    scripture: "Proverbs 3:5-6"
  });

  return (
    <div className="bible-page">
      <section className="devotional-section">
        <h1>Daily Devotional</h1>
        <div className="devotional-card">
          <h3>{devotional.title}</h3>
          <p className="date">{devotional.date}</p>
          <p className="content">{devotional.content}</p>
          <p className="scripture">📖 {devotional.scripture}</p>
        </div>
      </section>

      <section className="verse-section">
        <h2>Bible Verse Search</h2>
        <input 
          type="text" 
          placeholder="Enter verse reference (e.g., John 3:16)"
          value={verse}
          onChange={(e) => setVerse(e.target.value)}
        />
        <button>Search</button>
      </section>
    </div>
  );
}

export default Bible;