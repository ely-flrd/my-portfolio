import React, { useEffect, useRef } from 'react';
import './Home.css';

const quickLinks = [
  { id: 'about', icon: '◈', label: 'About Me' },
  { id: 'education', icon: '◉', label: 'Education' },
  { id: 'skills', icon: '◆', label: 'Skills' },
  { id: 'projects', icon: '◐', label: 'Projects' },
  { id: 'achievements', icon: '★', label: 'Achievements' },
  { id: 'competitions', icon: '◎', label: 'Competitions' },
  { id: 'leadership', icon: '◇', label: 'Leadership' },
  { id: 'certificates', icon: '◑', label: 'Certificates' },
  { id: 'resume', icon: '▣', label: 'Resume' },
  { id: 'contact', icon: '◈', label: 'Contact' },
];

export default function Home({ navigate }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        dx: (Math.random() - 0.5) * 0.35,
        dy: (Math.random() - 0.5) * 0.35,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 45, 120, ${p.alpha})`;
        ctx.fill();
      });

      // Draw faint connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const d = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 45, 120, ${0.07 * (1 - d / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="home">
      <canvas ref={canvasRef} className="home-canvas" />

      <div className="home-glow" />

      <div className="home-content">
        <div className="home-eyebrow">
          <span className="eyebrow-line" />
          <span className="eyebrow-text">Computer Engineering Student</span>
          <span className="eyebrow-line" />
        </div>

        <h1 className="home-name">
          <span className="name-first">Eurylyn</span>
          <br />
          <span className="name-last">Florido</span>
        </h1>

        <p className="home-tagline">
          Aspiring Software Developer &nbsp;·&nbsp; Tech Enthusiast &nbsp;·&nbsp; Problem Solver
        </p>

        <p className="home-bio">
          Passionate Computer Engineering student building bridges between hardware and software.
          Committed to crafting elegant solutions and growing through every challenge.
        </p>

        <div className="home-actions">
          <button className="btn-pink" onClick={() => navigate('about')}>
            Explore Portfolio
          </button>
          <button className="btn-outline" onClick={() => navigate('contact')}>
            Get In Touch
          </button>
        </div>

        <div className="home-scroll-hint">
          <span>↓</span>
          <span className="scroll-label">Scroll to navigate</span>
        </div>
      </div>

      <div className="home-grid">
        <p className="grid-label">Quick Navigate</p>
        <div className="quick-grid">
          {quickLinks.map((l) => (
            <button key={l.id} className="quick-card" onClick={() => navigate(l.id)}>
              <span className="quick-icon">{l.icon}</span>
              <span className="quick-label">{l.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Decorative corner marks */}
      <div className="corner tl" />
      <div className="corner tr" />
      <div className="corner bl" />
      <div className="corner br" />
    </section>
  );
}