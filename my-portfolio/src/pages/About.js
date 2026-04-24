import React from 'react';
import './About.css';

const strengths = [
  { icon: '⬡', title: 'Problem Solving', desc: 'Analytical thinker who loves breaking down complex challenges into elegant solutions.' },
  { icon: '⬡', title: 'Adaptability', desc: 'Quick learner who thrives in fast-paced, evolving environments and new technologies.' },
  { icon: '⬡', title: 'Collaboration', desc: 'Strong communicator and team player who elevates those around me.' },
  { icon: '⬡', title: 'Detail-Oriented', desc: 'Precision-focused with a deep commitment to code quality and clean design.' },
];

export default function About({ navigate }) {
  return (
    <section className="section-wrapper about-page">
      <button className="back-btn" onClick={() => navigate('home')}>Back to Home</button>

      <p className="section-label">01 — About Me</p>
      <h2 className="section-title">Who <span>I Am</span></h2>
      <div className="divider" />

      <div className="about-grid">
        <div className="about-photo-block">
          <div className="photo-frame">
            <div className="photo-placeholder">
              <span>Your Photo</span>
              <p>Replace with your professional photo</p>
            </div>
            <div className="photo-accent" />
          </div>
          <div className="about-quick-info">
            <div className="info-row"><span className="info-key">Name</span><span className="info-val">Eurylyn Florido</span></div>
            <div className="info-row"><span className="info-key">Course</span><span className="info-val">Computer Engineering</span></div>
            <div className="info-row"><span className="info-key">School</span><span className="info-val">Your University</span></div>
            <div className="info-row"><span className="info-key">Year Level</span><span className="info-val">3rd Year</span></div>
            <div className="info-row"><span className="info-key">Location</span><span className="info-val">Philippines</span></div>
          </div>
        </div>

        <div className="about-text-block">
          <div className="about-intro">
            <p>
              Hello! I'm <strong>Eurylyn Florido</strong>, a passionate Computer Engineering student
              driven by the intersection of hardware and software. I believe technology is not just
              about building systems — it's about building a better future.
            </p>
            <p>
              I chose Computer Engineering because of its unique blend of electrical principles and
              programming logic. The field challenges me to think both systematically and creatively,
              and I thrive in that space.
            </p>
            <p>
              My deepest interests lie in <span className="highlight">software development</span>,{' '}
              <span className="highlight">embedded systems</span>, and{' '}
              <span className="highlight">artificial intelligence</span>. I aspire to become a
              full-stack software engineer who also understands the hardware layer — because the best
              solutions come from understanding the whole stack.
            </p>
          </div>

          <div className="about-goals">
            <h3 className="sub-heading">Career Aspirations</h3>
            <ul className="goals-list">
              <li>Build impactful software that solves real-world problems</li>
              <li>Contribute to open-source communities and collaborative projects</li>
              <li>Continuously grow as both an engineer and a leader</li>
              <li>Bridge the gap between hardware innovation and software intelligence</li>
            </ul>
          </div>

          <div className="about-actions">
            <button className="btn-pink" onClick={() => navigate('education')}>
              View Education →
            </button>
            <button className="btn-outline" onClick={() => navigate('skills')}>
              See My Skills
            </button>
          </div>
        </div>
      </div>

      <div className="strengths-section">
        <h3 className="sub-heading">Personal Strengths</h3>
        <div className="strengths-grid">
          {strengths.map((s, i) => (
            <div key={i} className="strength-card card">
              <span className="strength-icon">{s.icon}</span>
              <h4 className="strength-title">{s.title}</h4>
              <p className="strength-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}