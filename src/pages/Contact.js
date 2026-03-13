import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Contact.css';

function Contact() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/contacts');
      setContacts(response.data);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    }
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      
      <section className="contact-info">
        <h2>Church Staff</h2>
        <div className="contacts-grid">
          {contacts.map(contact => (
            <div key={contact.id} className="contact-card">
              <h3>{contact.name}</h3>
              <p className="role">{contact.role}</p>
              <p>📧 {contact.email}</p>
              <p>📱 {contact.phone}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="social-media">
        <h2>Follow Us</h2>
        <div className="social-links">
        <a href="https://www.facebook.com/yourchurch" target="_blank" rel="noreferrer" className="social-btn">Facebook</a>
<a href="https://www.instagram.com/yourchurch" target="_blank" rel="noreferrer" className="social-btn">Instagram</a>
<a href="https://www.youtube.com/@yourchurch" target="_blank" rel="noreferrer" className="social-btn">YouTube</a>
<a href="https://www.twitter.com/yourchurch" target="_blank" rel="noreferrer" className="social-btn">Twitter</a>
        </div>
      </section>
    </div>
  );
}

export default Contact;