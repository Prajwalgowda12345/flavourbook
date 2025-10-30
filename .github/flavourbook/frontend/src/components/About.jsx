import React from 'react';
import './styles/About.css';

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <h1 className="about-heading">About FlavourBook</h1>
        <p className="about-description">
          <strong>FlavourBook</strong> is a vibrant platform that brings together food lovers from across the globe.
         FlavourBook lets you discover, share, and engage
          with unique recipes and culinary stories.
        </p>

        <h2 className="about-subheading">🌟 Our Mission</h2>
        <p className="about-paragraph">
          Our mission is to make cooking a joyful and inclusive experience. We empower creators to showcase their recipes,
          connect with audiences, and build meaningful food communities.
        </p>

        <h2 className="about-subheading">🚀 Key Features</h2>
        <ul className="feature-list">
          <li>🍲 Share and discover thousands of home-cooked and gourmet recipes</li>
          <li>💬 Engage with the community by leaving comments, sharing tips, and asking questions directly on each recipe pag</li>
          <li>📸 Upload beautiful images with Cloudinary integration</li>
          <li>🌐 Explore dishes from different cultures and cuisines</li>
        </ul>

        <h2 className="about-subheading">🎉 Join the Movement</h2>
        <p className="about-paragraph">
          At FlavourBook, every recipe tells a story. Come be part of a growing community that celebrates food, culture,
          and creativity. Share your flavor with the world!
        </p>
      </div>
    </section>
  );
};

export default About;
