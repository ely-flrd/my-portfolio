import React from 'react';
import './Leadership.css';

const leadership = [
  { position: 'Class Secretary', org: 'BS Computer Engineering — 3rd Year', year: '2023–2024', type: 'Class Officer', desc: 'Managed class communications, documented meetings, and coordinated academic activities for a class of 40 students.' },
  { position: 'Technical Committee Head', org: 'Computer Engineering Society', year: '2023–2024', type: 'Organization', desc: 'Led a team of 8 in organizing technical workshops, coding bootcamps, and inter-department tech events.' },
  { position: 'Project Leader', org: 'Capstone Pre-Research Group', year: '2024', type: 'Academic', desc: 'Directed a 5-member team in research planning, task delegation, and prototype development for the pre-capstone project.' },
  { position: 'Volunteer Tutor', org: 'Engineering Peer Tutoring Program', year: '2022–Present', type: 'Community', desc: 'Provided academic assistance to junior students in Programming, Mathematics, and Circuit Analysis.' },
];

export default function Leadership({ navigate }) {
  return (
    <section className="section-wrapper">
      <button className="back-btn" onClick={() => navigate('home')}>Back to Home</button>

      <p className="section-label">08 — Leadership</p>
      <h2 className="section-title">Leadership & <span>Involvement</span></h2>
      <div className="divider" />

      <div className="lead-list">
        {leadership.map((l, i) => (
          <div key={i} className="lead-item card">
            <div className="lead-left">
              <span className={`tag ${i % 2 === 0 ? 'pink' : ''}`}>{l.type}</span>
              <span className="lead-year">{l.year}</span>
            </div>
            <div className="lead-right">
              <h3 className="lead-position">{l.position}</h3>
              <p className="lead-org">{l.org}</p>
              <p className="lead-desc">{l.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <button className="btn-pink" onClick={() => navigate('certificates')}>Certificates →</button>
      </div>
    </section>
  );
}