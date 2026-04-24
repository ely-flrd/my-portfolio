import React, { useState } from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Smart Home Automation System',
    category: 'Embedded Systems',
    description: 'Arduino-based IoT home automation system that controls lighting, temperature, and security via a mobile interface.',
    tools: ['Arduino', 'C++', 'Bluetooth', 'Sensors'],
    role: 'Lead Developer',
    github: '#',
    demo: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'Portfolio Website',
    category: 'Web Development',
    description: 'This very portfolio you\'re browsing — built with ReactJS, featuring multi-page navigation without routing libraries.',
    tools: ['ReactJS', 'CSS3', 'JavaScript'],
    role: 'Solo Developer',
    github: '#',
    demo: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'Traffic Light Controller',
    category: 'Embedded Systems',
    description: 'Microcontroller-based intelligent traffic management system simulating adaptive signal timing.',
    tools: ['Arduino', 'Proteus', 'C'],
    role: 'Hardware & Firmware Developer',
    github: '#',
    demo: null,
    featured: false,
  },
  {
    id: 4,
    title: 'Student Record Management System',
    category: 'Software',
    description: 'Java desktop app for managing student academic records with CRUD operations and report generation.',
    tools: ['Java', 'MySQL', 'Swing'],
    role: 'Full-Stack Developer',
    github: '#',
    demo: null,
    featured: false,
  },
  {
    id: 5,
    title: 'Signal Analyzer (MATLAB)',
    category: 'Academic',
    description: 'MATLAB project for analyzing and visualizing audio signal frequencies using FFT algorithms.',
    tools: ['MATLAB', 'Signal Processing'],
    role: 'Developer & Analyst',
    github: null,
    demo: null,
    featured: false,
  },
];

const filters = ['All', 'Embedded Systems', 'Web Development', 'Software', 'Academic'];

export default function Projects({ navigate }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section className="section-wrapper">
      <button className="back-btn" onClick={() => navigate('home')}>Back to Home</button>

      <p className="section-label">05 — Projects</p>
      <h2 className="section-title">My <span>Work</span></h2>
      <div className="divider" />

      <div className="project-filters">
        {filters.map(f => (
          <button
            key={f}
            className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filtered.map((p, i) => (
          <div key={p.id} className={`project-card card ${p.featured ? 'featured' : ''}`}>
            {p.featured && <span className="feat-badge">Featured</span>}
            <div className="project-header">
              <span className="tag">{p.category}</span>
              <div className="project-links">
                {p.github && <a href={p.github} className="proj-link" target="_blank" rel="noreferrer">GitHub ↗</a>}
                {p.demo && <a href={p.demo} className="proj-link pink" target="_blank" rel="noreferrer">Demo ↗</a>}
              </div>
            </div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.description}</p>
            <div className="project-role">
              <span className="role-label">Role:</span>
              <span className="role-val">{p.role}</span>
            </div>
            <div className="project-tools">
              {p.tools.map((t, j) => <span key={j} className="tag" style={{ marginRight: 6, marginTop: 6 }}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '20px' }}>
        <button className="btn-pink" onClick={() => navigate('achievements')}>Achievements →</button>
      </div>
    </section>
  );
}