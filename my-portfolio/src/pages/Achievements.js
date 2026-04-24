import React from 'react';
import './Achievements.css';

const achievements = [
  { year: '2024', title: "Dean's Lister", org: 'Your University', desc: '2nd Semester, AY 2023–2024', type: 'Academic' },
  { year: '2023', title: 'Best in Capstone Design', org: 'Department of Computer Engineering', desc: 'Awarded for outstanding project design and innovation.', type: 'Project' },
  { year: '2023', title: "Dean's Lister", org: 'Your University', desc: '1st Semester, AY 2023–2024', type: 'Academic' },
  { year: '2022', title: 'Academic Excellence Award', org: 'Your Senior High School', desc: 'Top 10 graduating student, STEM strand.', type: 'Academic' },
  { year: '2022', title: 'Best in Research Presentation', org: 'Science and Technology Fair', desc: 'Regional level recognition for science research.', type: 'Research' },
];

export default function Achievements({ navigate }) {
  return (
    <section className="section-wrapper">
      <button className="back-btn" onClick={() => navigate('home')}>Back to Home</button>

      <p className="section-label">06 — Achievements</p>
      <h2 className="section-title">Academic <span>Achievements</span></h2>
      <div className="divider" />

      <div className="achieve-list">
        {achievements.map((a, i) => (
          <div key={i} className="achieve-item card">
            <div className="achieve-year">{a.year}</div>
            <div className="achieve-body">
              <div className="achieve-header">
                <h3 className="achieve-title">{a.title}</h3>
                <span className="tag pink">{a.type}</span>
              </div>
              <p className="achieve-org">{a.org}</p>
              <p className="achieve-desc">{a.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '16px' }}>
        <button className="btn-pink" onClick={() => navigate('competitions')}>View Competitions →</button>
      </div>
    </section>
  );
}