import React from 'react';
import './Competitions.css';

const competitions = [
  { year: '2024', name: 'National Hackathon on Smart Systems', role: 'Team Participant', org: 'CHED / DTI', award: 'Top 10 Finalist', level: 'National' },
  { year: '2023', name: 'Inter-University Programming Contest', role: 'Contestant', org: 'Your University', award: '3rd Place', level: 'University' },
  { year: '2023', name: 'Engineering Design Challenge', role: 'Lead Designer', org: 'Regional IEEE Chapter', award: 'Participant', level: 'Regional' },
  { year: '2022', name: 'Science Quiz Bee — STEM Track', role: 'Contestant', org: 'DepEd', award: '2nd Place', level: 'School' },
  { year: '2022', name: 'Research Paper Presentation', role: 'Lead Presenter', org: 'Regional Science Fair', award: 'Best Presenter Award', level: 'Regional' },
];

const levelColor = { National: 'pink', Regional: '', University: '', School: '' };

export default function Competitions({ navigate }) {
  return (
    <section className="section-wrapper">
      <button className="back-btn" onClick={() => navigate('home')}>Back to Home</button>

      <p className="section-label">07 — Competitions</p>
      <h2 className="section-title">Competitions <span>& Events</span></h2>
      <div className="divider" />

      <div className="comp-grid">
        {competitions.map((c, i) => (
          <div key={i} className="comp-card card">
            <div className="comp-top">
              <span className={`tag ${levelColor[c.level] || ''}`}>{c.level}</span>
              <span className="comp-year">{c.year}</span>
            </div>
            <h3 className="comp-name">{c.name}</h3>
            <p className="comp-org">{c.org}</p>
            <div className="comp-bottom">
              <span className="comp-role">{c.role}</span>
              {c.award && c.award !== 'Participant' && (
                <span className="comp-award">🏆 {c.award}</span>
              )}
              {c.award === 'Participant' && (
                <span className="comp-award muted">{c.award}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '20px' }}>
        <button className="btn-pink" onClick={() => navigate('leadership')}>Leadership →</button>
      </div>
    </section>
  );
}