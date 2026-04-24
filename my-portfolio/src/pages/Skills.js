import React, { useState } from 'react';
import './Skills.css';

const skillCategories = [
  {
    label: 'Programming Languages',
    icon: '{ }',
    skills: [
      { name: 'C++', level: 80 },
      { name: 'Java', level: 70 },
      { name: 'Python', level: 75 },
      { name: 'JavaScript', level: 68 },
      { name: 'C', level: 72 },
    ],
  },
  {
    label: 'Web Development',
    icon: '</>',
    skills: [
      { name: 'ReactJS', level: 65 },
      { name: 'HTML & CSS', level: 80 },
      { name: 'Node.js', level: 55 },
    ],
  },
  {
    label: 'Hardware & Tools',
    icon: '⚙',
    skills: [
      { name: 'Arduino', level: 78 },
      { name: 'Proteus', level: 65 },
      { name: 'MATLAB', level: 60 },
      { name: 'Multisim', level: 58 },
    ],
  },
  {
    label: 'Dev Tools',
    icon: '▶',
    skills: [
      { name: 'Git / GitHub', level: 72 },
      { name: 'VS Code', level: 88 },
      { name: 'Linux', level: 55 },
    ],
  },
  {
    label: 'Soft Skills',
    icon: '◈',
    skills: [
      { name: 'Problem Solving', level: 90 },
      { name: 'Teamwork', level: 85 },
      { name: 'Communication', level: 80 },
      { name: 'Time Management', level: 78 },
    ],
  },
];

export default function Skills({ navigate }) {
  const [active, setActive] = useState(0);

  return (
    <section className="section-wrapper">
      <button className="back-btn" onClick={() => navigate('home')}>Back to Home</button>

      <p className="section-label">04 — Skills</p>
      <h2 className="section-title">Technical <span>Expertise</span></h2>
      <div className="divider" />

      <div className="skills-layout">
        <div className="skills-tabs">
          {skillCategories.map((cat, i) => (
            <button
              key={i}
              className={`skill-tab ${active === i ? 'active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="tab-icon">{cat.icon}</span>
              <span className="tab-label">{cat.label}</span>
            </button>
          ))}
        </div>

        <div className="skills-panel">
          <h3 className="panel-title">{skillCategories[active].label}</h3>
          <div className="skill-bars">
            {skillCategories[active].skills.map((s, i) => (
              <div key={i} className="skill-row">
                <div className="skill-info">
                  <span className="skill-name">{s.name}</span>
                  <span className="skill-pct">{s.level}%</span>
                </div>
                <div className="skill-bar-bg">
                  <div
                    className="skill-bar-fill"
                    style={{ '--target-width': `${s.level}%`, animationDelay: `${i * 0.08}s` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="all-tags-section">
        <p className="section-label" style={{ marginBottom: '20px' }}>All Technologies</p>
        <div className="tags-cloud">
          {skillCategories.flatMap(cat => cat.skills).map((s, i) => (
            <span key={i} className={`tag ${i % 5 === 0 ? 'pink' : ''}`}>{s.name}</span>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '16px', marginTop: '50px', flexWrap: 'wrap' }}>
        <button className="btn-pink" onClick={() => navigate('projects')}>View Projects →</button>
        <button className="btn-outline" onClick={() => navigate('certificates')}>Certificates</button>
      </div>
    </section>
  );
}