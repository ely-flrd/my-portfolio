import React from 'react';
import './Education.css';

const education = [
  {
    level: 'Tertiary',
    school: 'Your University Name',
    degree: 'Bachelor of Science in Computer Engineering',
    year: '2022 – Present',
    yearLevel: '3rd Year',
    details: ['Relevant coursework: Data Structures, Computer Architecture, Embedded Systems', 'Specialization interest: Software Engineering & IoT'],
    current: true,
  },
  {
    level: 'Senior High School',
    school: 'Your Senior High School',
    degree: 'STEM Strand',
    year: '2020 – 2022',
    yearLevel: 'Graduate',
    details: ['With Honors', 'Science, Technology, Engineering & Mathematics track'],
    current: false,
  },
  {
    level: 'Junior High School',
    school: 'Your Junior High School',
    degree: 'Secondary Education',
    year: '2016 – 2020',
    yearLevel: 'Graduate',
    details: ['Academic Excellence'],
    current: false,
  },
];

export default function Education({ navigate }) {
  return (
    <section className="section-wrapper">
      <button className="back-btn" onClick={() => navigate('home')}>Back to Home</button>

      <p className="section-label">03 — Education</p>
      <h2 className="section-title">Academic <span>Background</span></h2>
      <div className="divider" />

      <div className="edu-timeline">
        {education.map((e, i) => (
          <div key={i} className={`edu-item ${e.current ? 'edu-current' : ''}`}>
            <div className="edu-connector">
              <div className="edu-dot" />
              {i < education.length - 1 && <div className="edu-line" />}
            </div>
            <div className="edu-card card">
              {e.current && <span className="current-badge">Current</span>}
              <div className="edu-meta">
                <span className="tag">{e.level}</span>
                <span className="edu-year">{e.year}</span>
              </div>
              <h3 className="edu-school">{e.school}</h3>
              <p className="edu-degree">{e.degree}</p>
              {e.yearLevel && <p className="edu-year-level">{e.yearLevel}</p>}
              <ul className="edu-details">
                {e.details.map((d, j) => (
                  <li key={j}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="edu-actions">
        <button className="btn-pink" onClick={() => navigate('skills')}>View Skills →</button>
        <button className="btn-outline" onClick={() => navigate('projects')}>See Projects</button>
      </div>
    </section>
  );
}