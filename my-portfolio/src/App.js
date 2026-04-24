import React, { useState } from 'react';

// ── STYLES ──────────────────────────────────────────────
const G = {
  bg: '#080808', surface: '#141414', surface2: '#1c1c1c',
  border: '#2a2a2a', pink: '#ff2d78', pinkLight: '#ff6fa8',
  pinkDim: 'rgba(255,45,120,0.1)', white: '#f5f0f2',
  whiteDim: 'rgba(245,240,242,0.65)', whiteMuted: 'rgba(245,240,242,0.35)',
};
const s = {
  back: { background:'none', border:'none', color:G.whiteMuted, fontFamily:'monospace', fontSize:11, letterSpacing:'0.15em', cursor:'pointer', marginBottom:40, padding:0, display:'block' },
  lbl: { fontFamily:'monospace', fontSize:11, letterSpacing:'0.22em', color:G.pink, textTransform:'uppercase', marginBottom:14, display:'block' },
  h2: { fontFamily:'Georgia,serif', fontSize:'clamp(2.2rem,4vw,3.5rem)', fontWeight:300, color:G.white, marginBottom:50, lineHeight:1.1 },
  div: { width:60, height:2, background:'linear-gradient(90deg,#ff2d78,transparent)', marginBottom:50 },
  pink: { background:G.pink, color:'#fff', border:'none', padding:'14px 32px', fontFamily:'sans-serif', fontSize:13, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', cursor:'pointer', clipPath:'polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px))' },
  outline: { background:'transparent', color:G.pink, border:`1px solid ${G.pink}`, padding:'13px 30px', fontFamily:'sans-serif', fontSize:13, fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase', cursor:'pointer' },
  card: { background:G.surface, border:`1px solid ${G.border}`, padding:'24px 28px' },
  wrap: { minHeight:'100vh', background:G.bg, padding:'100px 40px 80px', maxWidth:1000, margin:'0 auto' },
  tag: { fontFamily:'monospace', fontSize:10, border:`1px solid ${G.border}`, padding:'3px 10px', color:G.whiteMuted, background:G.surface2 },
  tagPink: { fontFamily:'monospace', fontSize:10, border:`1px solid ${G.pink}`, padding:'3px 10px', color:G.pink, background:G.pinkDim },
};

// ── NAVBAR ───────────────────────────────────────────────
function Navbar({ page, nav }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  const links = ['home','about','education','skills','projects','achievements','competitions','leadership','certificates','resume','contact'];
  return (
    <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:1000, background:'rgba(8,8,8,0.95)', borderBottom:`1px solid ${G.border}`, padding:'12px 30px', backdropFilter:'blur(20px)' }}>
      <div style={{ maxWidth:1200, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:8 }}>
        <button onClick={() => nav('home')} style={{ background:'none', border:'none', cursor:'pointer', fontFamily:'monospace', fontSize:15, fontWeight:700, color:G.white }}>
          <span style={{ color:G.pink }}>&lt;</span>EF<span style={{ color:G.pink }}>/&gt;</span>
        </button>
        <div style={{ display:'flex', flexWrap:'wrap', gap:2 }}>
          {links.map(l => (
            <button key={l} onClick={() => nav(l)} style={{ background:'none', border:'none', cursor:'pointer', fontFamily:'sans-serif', fontSize:10, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', padding:'6px 9px', color: page===l ? G.pink : G.whiteMuted, borderBottom: page===l ? `1px solid ${G.pink}` : '1px solid transparent', transition:'color 0.2s' }}>{l}</button>
          ))}
        </div>
      </div>
    </nav>
  );
}

// ── HOME ─────────────────────────────────────────────────
function Home({ nav }) {
  const links = [['about','About Me'],['education','Education'],['skills','Skills'],['projects','Projects'],['achievements','Achievements'],['competitions','Competitions'],['leadership','Leadership'],['certificates','Certificates'],['resume','Resume'],['contact','Contact']];
  return (
    <div style={{ minHeight:'100vh', background:G.bg, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'100px 40px 60px', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:'10%', left:'5%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle,rgba(255,45,120,0.09) 0%,transparent 70%)', pointerEvents:'none' }} />
      <div style={{ textAlign:'center', maxWidth:720, position:'relative', zIndex:1 }}>
        <span style={s.lbl}>✦ Computer Engineering Student ✦</span>
        <h1 style={{ fontFamily:'Georgia,serif', fontWeight:300, lineHeight:0.9, marginBottom:24 }}>
          <span style={{ color:G.white, display:'block', fontSize:'clamp(3rem,10vw,7rem)' }}>Eurylyn</span>
          <span style={{ color:G.pink, fontStyle:'italic', display:'block', fontSize:'clamp(3rem,10vw,7rem)' }}>Florido</span>
        </h1>
        <p style={{ fontFamily:'monospace', fontSize:11, letterSpacing:'0.14em', color:G.whiteMuted, marginBottom:20 }}>Aspiring Software Developer · Tech Enthusiast · Problem Solver</p>
        <p style={{ fontFamily:'Georgia,serif', fontSize:'1.05rem', fontWeight:300, lineHeight:1.85, color:G.whiteDim, marginBottom:40, maxWidth:520, margin:'0 auto 40px' }}>
          Passionate Computer Engineering student building bridges between hardware and software. Committed to crafting elegant solutions and growing through every challenge.
        </p>
        <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap', marginBottom:60 }}>
          <button onClick={() => nav('about')} style={s.pink}>Explore Portfolio</button>
          <button onClick={() => nav('contact')} style={s.outline}>Get In Touch</button>
        </div>
        <p style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'0.2em', color:'rgba(245,240,242,0.2)', textTransform:'uppercase', marginBottom:16 }}>Quick Navigate</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(120px,1fr))', gap:8 }}>
          {links.map(([id,label]) => (
            <button key={id} onClick={() => nav(id)}
              style={{ background:G.surface, border:`1px solid ${G.border}`, color:G.whiteMuted, fontFamily:'sans-serif', fontSize:11, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', padding:'15px 10px', cursor:'pointer', transition:'all 0.25s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor=G.pink; e.currentTarget.style.color=G.white; e.currentTarget.style.background=G.surface2; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor=G.border; e.currentTarget.style.color=G.whiteMuted; e.currentTarget.style.background=G.surface; }}
            >{label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── ABOUT ────────────────────────────────────────────────
function About({ nav }) {
  return (
    <div style={s.wrap}>
      <button onClick={() => nav('home')} style={s.back}>← Back to Home</button>
      <span style={s.lbl}>01 — About Me</span>
      <h2 style={s.h2}>Who <span style={{ color:G.pink, fontStyle:'italic' }}>I Am</span></h2>
      <div style={s.div} />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:50, marginBottom:50 }}>
        <div>
          <div style={{ width:'100%', maxWidth:250, aspectRatio:'3/4', marginBottom:24, position:'relative' }}>
            <img 
              src="/lttlm.jpg"   // ← put your filename here
              alt="Eurylyn Florido"
              style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
            />
            <div style={{ position:'absolute', bottom:-8, right:-8, width:'55%', height:'55%', borderBottom:`2px solid ${G.pink}`, borderRight:`2px solid ${G.pink}` }} />
          </div>
          {[['Name','Eurylyn B. Florido'],['Course','BS in Computer Engineering'],['School','FAITH Colleges'],['Year Level','3rd Year'],['Location','Pres. Laurel Highway, Darasa, Tanauan City, Batangas 4232']].map(([k,v]) => (
            <div key={k} style={{ display:'flex', justifyContent:'space-between', borderBottom:`1px solid ${G.border}`, padding:'10px 0' }}>
              <span style={{ fontFamily:'monospace', fontSize:10, color:G.whiteMuted, letterSpacing:'0.15em', textTransform:'uppercase' }}>{k}</span>
              <span style={{ fontFamily:'sans-serif', fontSize:13, fontWeight:600, color:G.white }}>{v}</span>
            </div>
          ))}
        </div>
        <div>
          {['Hello! I\'m Eurylyn Florido, a passionate Computer Engineering student driven by the intersection of hardware and software. I believe technology is about building a better future.','I chose Computer Engineering because of its unique blend of electrical principles and programming logic. It challenges me to think both systematically and creatively.','My deepest interests lie in software development, embedded systems, and artificial intelligence. I aspire to become a full-stack engineer who also understands the hardware layer.'].map((p,i) => (
            <p key={i} style={{ fontFamily:'Georgia,serif', fontSize:'1.05rem', fontWeight:300, lineHeight:1.85, color:G.whiteDim, marginBottom:18 }}>{p}</p>
          ))}
          <h4 style={{ fontFamily:'monospace', fontSize:11, letterSpacing:'0.18em', color:G.pink, textTransform:'uppercase', margin:'28px 0 14px' }}>Career Aspirations</h4>
          {['Build impactful software that solves real-world problems','Contribute to open-source and collaborative projects','Continuously grow as both an engineer and a leader','Bridge hardware innovation with software intelligence'].map((g,i) => (
            <p key={i} style={{ fontFamily:'Georgia,serif', fontWeight:300, color:G.whiteDim, paddingLeft:20, borderLeft:`2px solid ${G.pink}`, marginBottom:10, fontSize:'0.95rem', lineHeight:1.6 }}>{g}</p>
          ))}
          <div style={{ display:'flex', gap:14, marginTop:32, flexWrap:'wrap' }}>
            <button onClick={() => nav('education')} style={s.pink}>Education →</button>
            <button onClick={() => nav('skills')} style={s.outline}>My Skills</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── EDUCATION ────────────────────────────────────────────
function Education({ nav }) {
  const items = [
    { level:'Tertiary', school:'FAITH Colleges', degree:'BS Computer Engineering', year:'2023–Present', current:true, details:['3rd Year Student','Relevant: Data Structures, Embedded Systems, Computer Architecture'] },
    { level:'Senior High', school:'Tanauan Institute, Inc.', degree:'STEM Strand', year:'2021–2023', current:false, details:['With Honors','Science, Technology, Engineering & Mathematics'] },
    { level:'Junior High', school:'Tanauan Institute, Inc.', degree:'Secondary Education', year:'2017–2021', current:false, details:['Academic Excellence Award'] },
  ];
  return (
    <div style={s.wrap}>
      <button onClick={() => nav('home')} style={s.back}>← Back to Home</button>
      <span style={s.lbl}>03 — Education</span>
      <h2 style={s.h2}>Academic <span style={{ color:G.pink, fontStyle:'italic' }}>Background</span></h2>
      <div style={s.div} />
      {items.map((e,i) => (
        <div key={i} style={{ display:'grid', gridTemplateColumns:'36px 1fr', gap:20, marginBottom:8 }}>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', paddingTop:22 }}>
            <div style={{ width:12, height:12, borderRadius:'50%', background:e.current?G.pink:G.border, border:`2px solid ${e.current?G.pink:G.border}`, boxShadow:e.current?`0 0 14px rgba(255,45,120,0.5)`:'none', flexShrink:0 }} />
            {i < items.length-1 && <div style={{ flex:1, width:1, background:G.border, margin:'8px 0', minHeight:30 }} />}
          </div>
          <div style={{ ...s.card, border:`1px solid ${e.current?G.pink:G.border}`, marginBottom:20, position:'relative' }}>
            {e.current && <span style={{ position:'absolute', top:14, right:14, fontFamily:'monospace', fontSize:9, letterSpacing:'0.15em', textTransform:'uppercase', color:G.pink, background:G.pinkDim, border:`1px solid ${G.pink}`, padding:'3px 10px' }}>Current</span>}
            <div style={{ display:'flex', gap:12, alignItems:'center', marginBottom:12 }}>
              <span style={s.tag}>{e.level}</span>
              <span style={{ fontFamily:'monospace', fontSize:11, color:G.whiteMuted }}>{e.year}</span>
            </div>
            <h3 style={{ fontFamily:'sans-serif', fontSize:'1.2rem', fontWeight:700, color:G.white, marginBottom:6 }}>{e.school}</h3>
            <p style={{ fontFamily:'Georgia,serif', fontStyle:'italic', color:G.pinkLight, fontSize:'1rem', marginBottom:12 }}>{e.degree}</p>
            {e.details.map((d,j) => <p key={j} style={{ fontFamily:'Georgia,serif', fontWeight:300, color:G.whiteMuted, fontSize:'0.9rem', paddingLeft:14, borderLeft:`2px solid ${G.pink}`, marginBottom:5 }}>{d}</p>)}
          </div>
        </div>
      ))}
      <div style={{ display:'flex', gap:14, marginTop:10, flexWrap:'wrap' }}>
        <button onClick={() => nav('skills')} style={s.pink}>View Skills →</button>
        <button onClick={() => nav('projects')} style={s.outline}>See Projects</button>
      </div>
    </div>
  );
}

// ── SKILLS ───────────────────────────────────────────────
function Skills({ nav }) {
  const [active, setActive] = useState(0);
  const cats = [
    { label:'Programming', skills:[['C++',80],['Java',70],['Python',75],['JavaScript',68],['C',72]] },
    { label:'Web Dev', skills:[['ReactJS',65],['HTML/CSS',80],['Node.js',55]] },
    { label:'Hardware', skills:[['Arduino',78],['Proteus',65],['MATLAB',60],['Multisim',58]] },
    { label:'Dev Tools', skills:[['Git/GitHub',72],['VS Code',88],['Linux',55]] },
    { label:'Soft Skills', skills:[['Problem Solving',90],['Teamwork',85],['Communication',80],['Time Mgmt',78]] },
  ];
  return (
    <div style={s.wrap}>
      <button onClick={() => nav('home')} style={s.back}>← Back to Home</button>
      <span style={s.lbl}>04 — Skills</span>
      <h2 style={s.h2}>Technical <span style={{ color:G.pink, fontStyle:'italic' }}>Expertise</span></h2>
      <div style={s.div} />
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:32 }}>
        {cats.map((c,i) => (
          <button key={i} onClick={() => setActive(i)} style={{ background:active===i?G.pink:G.surface, border:`1px solid ${active===i?G.pink:G.border}`, color:active===i?'#fff':G.whiteMuted, fontFamily:'monospace', fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', padding:'8px 18px', cursor:'pointer' }}>{c.label}</button>
        ))}
      </div>
      <div style={{ ...s.card, marginBottom:50 }}>
        <h3 style={{ fontFamily:'Georgia,serif', fontStyle:'italic', fontWeight:300, fontSize:'1.5rem', color:G.white, marginBottom:30 }}>{cats[active].label}</h3>
        {cats[active].skills.map(([name,lvl],i) => (
          <div key={i} style={{ marginBottom:22 }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
              <span style={{ fontFamily:'sans-serif', fontSize:13, fontWeight:700, color:G.white, letterSpacing:'0.06em', textTransform:'uppercase' }}>{name}</span>
              <span style={{ fontFamily:'monospace', fontSize:11, color:G.pink }}>{lvl}%</span>
            </div>
            <div style={{ width:'100%', height:3, background:G.surface2 }}>
              <div style={{ width:`${lvl}%`, height:'100%', background:`linear-gradient(90deg,${G.pink},${G.pinkLight})`, transition:'width 0.8s cubic-bezier(0.16,1,0.3,1)' }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
        <button onClick={() => nav('projects')} style={s.pink}>View Projects →</button>
        <button onClick={() => nav('certificates')} style={s.outline}>Certificates</button>
      </div>
    </div>
  );
}

// ── PROJECTS ─────────────────────────────────────────────
function Projects({ nav }) {
  const [f, setF] = useState('All');
  const all = [
    { title:'VertiSafe: ESP32-Enabled Elevator Control with Sensor-Based Safety Mechanisms', cat:'Embedded', desc:'Smart Elevator', tools:['ESP32', 'GUI', 'IoT'], role:'Developer', members:['Fruto', 'Abuque', 'Hirang'] ,featured:true }, 
    { title:'Portfolio Website', cat:'Web Dev', desc:'This portfolio — built with ReactJS, no routing libraries needed.', tools:['ReactJS','CSS3','JavaScript'], role:'Solo Developer', members:['Florido'], featured:true },
    { title:'Projectile Motion', cat:'Embedded', desc:'Involves objects that are launched into the air.', tools:['Arduino','Proteus','C'], role:'Hardware Developer', members:['Isais', 'Baita', 'Lanto', 'Malipol'], featured:false },
    { title:'Prediction of Volcanic Eruption Using Machine Learning', cat:'Software', desc:'Use to predict volcanic eruption through data', tools:['Python','Machine Learning'], members:['Fruto'], role:'Paper', featured:false },
    { title:'Number Base Conversion', cat:'Software', desc:'Number base conversion using c-programming', tools:['DevC++'], role:'Developer', members:['Magsipoc', 'Las Pinas', 'Silva'], featured:false }, 
    { title:'Restaurant Website', cat:'Software', desc:'Italian vibe restaurant website', tools:['VScode'], role:'Developer & Analyst',members:['Abuque', 'Hirang'], featured:false }, 
  ];
  const list = f==='All' ? all : all.filter(p => p.cat===f);
  return (
    <div style={{ ...s.wrap, maxWidth:1100 }}>
      <button onClick={() => nav('home')} style={s.back}>← Back to Home</button>
      <span style={s.lbl}>05 — Projects</span>
      <h2 style={s.h2}>My <span style={{ color:G.pink, fontStyle:'italic' }}>Work</span></h2>
      <div style={s.div} />
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:36 }}>
        {['All','Embedded','Web Dev','Software','Academic'].map(x => (
          <button key={x} onClick={() => setF(x)} style={{ background:f===x?G.pink:G.surface, border:`1px solid ${f===x?G.pink:G.border}`, color:f===x?'#fff':G.whiteMuted, fontFamily:'monospace', fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', padding:'8px 18px', cursor:'pointer' }}>{x}</button>
        ))}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(290px,1fr))', gap:16, marginBottom:40 }}>
        {list.map((p,i) => (
          <div key={i} style={{ ...s.card, border:`1px solid ${p.featured?G.pink:G.border}`, display:'flex', flexDirection:'column', gap:12, position:'relative' }}>
            {p.featured && <span style={{ position:'absolute', top:-1, right:20, background:G.pink, color:'#fff', fontFamily:'monospace', fontSize:9, letterSpacing:'0.15em', textTransform:'uppercase', padding:'4px 12px' }}>Featured</span>}
            <span style={s.tag}>{p.cat}</span>
            <h3 style={{ fontFamily:'sans-serif', fontWeight:700, fontSize:'1.05rem', color:G.white, lineHeight:1.3 }}>{p.title}</h3>
            <p style={{ fontFamily:'Georgia,serif', fontWeight:300, fontSize:'0.95rem', color:G.whiteDim, lineHeight:1.75, flex:1 }}>{p.desc}</p>
            <p style={{ fontFamily:'monospace', fontSize:10, color:G.pink, letterSpacing:'0.1em', textTransform:'uppercase' }}>Role: <span style={{ color:G.whiteMuted, textTransform:'none', fontFamily:'sans-serif', fontSize:12 }}>{p.role}</span></p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>{p.tools.map((t,j) => <span key={j} style={s.tag}>{t}</span>)}</div>

            {p.members && p.members.length > 0 && (
              <div style={{ borderTop:`1px solid ${G.border}`, paddingTop:10, marginTop:4 }}>
                <p style={{ fontFamily:'monospace', fontSize:10, color:G.pink, letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:6 }}>Group Members</p>
                <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
                  {p.members.map((m,j) => (
                    <span key={j} style={{ fontFamily:'sans-serif', fontSize:12, color: m==='Eurylyn Florido' ? G.white : G.whiteMuted }}>
                      {m==='Eurylyn Florido' ? '★ ' : '· '}{m}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <button onClick={() => nav('achievements')} style={s.pink}>Achievements →</button>
    </div>
  );
}

// ── ACHIEVEMENTS ─────────────────────────────────────────
function Achievements({ nav }) {
  const items = [
    { year:'2022', title:'Best in Capstone Design', org:'Dept of Computer Engineering', desc:'Awarded for outstanding project design and innovation.', type:'Project' },
  ];
  return (
    <div style={s.wrap}>
      <button onClick={() => nav('home')} style={s.back}>← Back to Home</button>
      <span style={s.lbl}>06 — Achievements</span>
      <h2 style={s.h2}>Academic <span style={{ color:G.pink, fontStyle:'italic' }}>Achievements</span></h2>
      <div style={s.div} />
      <div style={{ display:'flex', flexDirection:'column', gap:14, marginBottom:40 }}>
        {items.map((a,i) => (
          <div key={i} style={{ ...s.card, display:'grid', gridTemplateColumns:'60px 1fr', gap:24 }}>
            <span style={{ fontFamily:'monospace', fontWeight:700, color:G.pink, fontSize:13 }}>{a.year}</span>
            <div>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:8, marginBottom:6 }}>
                <h3 style={{ fontFamily:'sans-serif', fontWeight:700, fontSize:'1.05rem', color:G.white }}>{a.title}</h3>
                <span style={s.tagPink}>{a.type}</span>
              </div>
              <p style={{ fontFamily:'monospace', fontSize:11, color:G.pinkLight, letterSpacing:'0.08em', marginBottom:4 }}>{a.org}</p>
              <p style={{ fontFamily:'Georgia,serif', fontWeight:300, fontSize:'0.95rem', color:G.whiteDim }}>{a.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => nav('competitions')} style={s.pink}>View Competitions →</button>
    </div>
  );
}

// ── COMPETITIONS ─────────────────────────────────────────
function Competitions({ nav }) {
  const items = [
    { year:'2026', name:'ICPEP Volleyball', org:'Institute of Computer Engineers of the Philippines - FAITH Chapter', role:'Team Participant', award:'Nothing', level:'Regional' },
    { year:'2026', name:'Bravo Group Chess', org:'COE Thurbligz', role:'Contestant', award:'1st Runner Up', level:'University' },
    { year:'2026', name:'Bravo Sungka', org:'COE Thurbligz', role:'Contestant', award:'2nd Runner Up', level:'University' },
    { year:'2026', name:'Bravo Cheerdance', org:'COE Thurbligz', role:'Contestant', award:'2nd Runner Up', level:'University' },
    { year:'2025', name:'ECup Chess', org:'CPE Owlgorithms', role:'Contestant', award:'Champion', level:'University' },
    { year:'2025', name:'ECup Track and Field', org:'CPE Owlgorithms', role:'Contestant', award:'1st Runner Up', level:'University' },
    { year:'2025', name:'ECup Volleyball', org:'CPE Owlgorithms', role:'Contestant', award:['1st Runner Up', 'Mythical 6'], level:'University' },
    { year:'2025', name:'ECup Bastketball', org:'CPE Owlgorithms', role:'Contestant', award:'2nd Runner Up', level:'University' },
    { year:'2025', name:'ECup Relay', org:'CPE Owlgorithms', role:'Contestant', award:'3rd Runner Up', level:'University' },
    { year:'2025', name:'Bravo Group Chess', org:'COE Thurbligz', role:'Contestant', award:'1st Runner Up', level:'University' },
    { year:'2025', name:'Bravo Sungka', org:'COE Thurbligz', role:'Contestant', award:'3rd Runner Up', level:'University' },
    { year:'2025', name:'Bravo Cheerdance', org:'COE Thurbligz', role:'Contestant', award:'Champion', level:'University' },
    { year:'2024', name:'ECup Chess', org:'CPE Owlgorithms', role:'Contestant', award:'Champion', level:'University' },
    { year:'2024', name:'ECup Volleyball', org:'CPE Owlgorithms', role:'Contestant', award:['1st Runner Up', 'Mythical 6'], level:'University' },
    { year:'2024', name:'ECup Bastketball', org:'CPE Owlgorithms', role:'Contestant', award:'Champion', level:'University' },
    { year:'2023', name:'Physics Quiz Bee', org:'Stem 12-F', role:'Contestant', award:'3rd Runner Up', level:'School' },
  ];
  return (
    <div style={{ ...s.wrap, maxWidth:1100 }}>
      <button onClick={() => nav('home')} style={s.back}>← Back to Home</button>
      <span style={s.lbl}>07 — Competitions</span>
      <h2 style={s.h2}>Competitions <span style={{ color:G.pink, fontStyle:'italic' }}>& Events</span></h2>
      <div style={s.div} />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16, marginBottom:40 }}>
        {items.map((c,i) => (
          <div key={i} style={{ ...s.card, display:'flex', flexDirection:'column', gap:10 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <span style={c.level==='National'?s.tagPink:s.tag}>{c.level}</span>
              <span style={{ fontFamily:'monospace', fontSize:11, color:G.whiteMuted }}>{c.year}</span>
            </div>
            <h3 style={{ fontFamily:'sans-serif', fontWeight:700, fontSize:'1rem', color:G.white, lineHeight:1.35 }}>{c.name}</h3>
            <p style={{ fontFamily:'monospace', fontSize:10, color:G.pinkLight, letterSpacing:'0.08em', textTransform:'uppercase' }}>{c.org}</p>
            <div style={{ display:'flex', justifyContent:'space-between', borderTop:`1px solid ${G.border}`, paddingTop:10, alignItems:'center' }}>
              <span style={{ fontFamily:'Georgia,serif', fontStyle:'italic', fontSize:'0.9rem', color:G.whiteMuted }}>{c.role}</span>
              <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:4 }}>
                {(Array.isArray(c.award) ? c.award : [c.award]).map((a, k) => (
                  <span key={k} style={{ fontFamily:'monospace', fontSize:10, color: a==='Nothing' ? G.whiteMuted : G.pink, fontWeight:700 }}>
                    {a!=='Nothing' && a!=='Participant' ? '🏆 ' : ''}{a}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => nav('leadership')} style={s.pink}>Leadership →</button>
    </div>
  );
}

// ── LEADERSHIP ───────────────────────────────────────────
function Leadership({ nav }) {
  const items = [
    { pos:'Class Treasurer', org:'Grade 7 - CherryBlossom', year:'2017–2018', type:'Class Officer', desc:'Managed class funds for 50 students.' },
    { pos:'Class Treasurer', org:'Grade 8 - Balete', year:'2017', type:'Class Officer', desc:'Managed class funds for 50 students.' },
    { pos:'Class Secretary', org:'Grade 8 - Balete', year:'2018', type:'Class Officer', desc:'Managed class attendance for 50 students.' },
    { pos:'Class Treasurer', org:'Grade 10 - Fortitude', year:'2019', type:'Class Officer', desc:'Managed class funds for 50 students.' },
    { pos:'Class Monitor', org:'Grade 10 - Fortitude', year:'2020', type:'Class Officer', desc:'Managed class attendance for 50 students.' },
    { pos:'Technical Committee Head', org:'Stem Capstone', year:'2022–2023', type:'Event', desc:'Led a team of 20 organizing research of 500 students' },
    { pos:'Class Treasurer', org:'Stem 12-F', year:'2022', type:'Class Officer', desc:'Managed class funds for 60 students.'},
    { pos:'Class Secretary', org:'Stem 12-F', year:'2023', type:'Class Officer', desc:'Managed class attendance for 60 students.'},
    { pos:'Org DCO', org:'Faith Computer Engineering Society', year:'2024–2025', type:'Org Officer', desc:'Managed documentation for Org.'},
    { pos:'Org Auditor', org:'Institute of Computer Engineers of the Philippines - FAITH Chapter', year:'2025-2026', type:'Org Officer', desc:'Managed class funds and receipts for Org.'},
  ];
  return (
    <div style={s.wrap}>
      <button onClick={() => nav('home')} style={s.back}>← Back to Home</button>
      <span style={s.lbl}>08 — Leadership</span>
      <h2 style={s.h2}>Leadership & <span style={{ color:G.pink, fontStyle:'italic' }}>Involvement</span></h2>
      <div style={s.div} />
      <div style={{ display:'flex', flexDirection:'column', gap:14, marginBottom:40 }}>
        {items.map((l,i) => (
          <div key={i} style={{ ...s.card, display:'grid', gridTemplateColumns:'120px 1fr', gap:24 }}>
            <div>
              <span style={{ display:'block', ...(i%2===0?s.tagPink:s.tag), marginBottom:10, textAlign:'center' }}>{l.type}</span>
              <span style={{ fontFamily:'monospace', fontSize:11, color:G.whiteMuted }}>{l.year}</span>
            </div>
            <div>
              <h3 style={{ fontFamily:'sans-serif', fontWeight:700, fontSize:'1.05rem', color:G.white, marginBottom:6 }}>{l.pos}</h3>
              <p style={{ fontFamily:'monospace', fontSize:11, color:G.pinkLight, letterSpacing:'0.08em', marginBottom:10 }}>{l.org}</p>
              <p style={{ fontFamily:'Georgia,serif', fontWeight:300, fontSize:'0.95rem', color:G.whiteDim, lineHeight:1.7 }}>{l.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => nav('certificates')} style={s.pink}>Certificates →</button>
    </div>
  );
}

// ── CERTIFICATES ─────────────────────────────────────────
function Certificates({ nav }) {
  const items = [
    { title:'Center for Integrated Circuit and Device Research', org:'College of Engineering', date:'August 2025', type:'Conference', img:'/certificates/CIDR.png' },
    { title:'Pathfinders: Line Follower Robotics Workshop', org:'FAICPES', date:'October 2025', type:'Workshop', img:'/certificates/pathfinders.png' },
    { title:'Engineering the Future: Career Stories and Industry Insights', org:'College of Engineering', date:'March 2025', type:'Seminar', img:'/certificates/ETF.png' },
    { title:'Building Sustainable Future: Empowering Communities through HIV Awareness and Education', org:'ECPE-3A', date:'December 2024', type:'Seminar', img:'/certificates/BSF.jpg' },
    { title:'Building Intelligence: Where Computer Engineering Meets Data Science', org:'FAICPES', date:'November 2025', type:'Conference', img:'/certificates/BI.jpg' },
    { title:'Backend Development Foundations: From Concepts to Practice', org:'ICPeP.SE', date:'March 2026', type:'Workshop', img:'/certificates/BDF.png' },
    { title:'Arduino Workshop: Arduino Coding Skills Preparation for Hardware', org:'FAICPES', date:'September 2025', type:'Workshop', img:'/certificates/AWP1.png' },
  ];
  return (
    <div style={{ ...s.wrap, maxWidth:1100 }}>
      <button onClick={() => nav('home')} style={s.back}>← Back to Home</button>
      <span style={s.lbl}>09 — Certificates</span>
      <h2 style={s.h2}>Certificates & <span style={{ color:G.pink, fontStyle:'italic' }}>Seminars</span></h2>
      <div style={s.div} />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16, marginBottom:40 }}>
        {items.map((c,i) => (
          <div key={i} style={{ ...s.card, display:'flex', flexDirection:'column', gap:10 }}
            onMouseEnter={e => e.currentTarget.style.borderColor=G.pink}
            onMouseLeave={e => e.currentTarget.style.borderColor=G.border}
          >
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <span style={s.tagPink}>{c.type}</span>
              <span style={{ fontFamily:'monospace', fontSize:10, color:G.whiteMuted }}>{c.date}</span>
            </div>
            <h3 style={{ fontFamily:'sans-serif', fontWeight:700, fontSize:'1rem', color:G.white, lineHeight:1.35 }}>{c.title}</h3>
            <p style={{ fontFamily:'monospace', fontSize:11, color:G.pinkLight, letterSpacing:'0.08em' }}>{c.org}</p>
            <div style={{ marginTop:6, border:`1px solid ${G.border}`, overflow:'hidden' }}>
              {c.img ? (
                <img 
                  src={c.img} 
                  alt={c.title}
                  style={{ width:'100%', height:160, objectFit:'cover', display:'block', cursor:'pointer' }}
                  onClick={() => window.open(c.img, '_blank')}
                />
              ) : (
                <div style={{ padding:14, background:G.surface2, textAlign:'center' }}>
                  <p style={{ fontFamily:'monospace', fontSize:9, color:'rgba(245,240,242,0.2)', letterSpacing:'0.1em' }}>[ No image added ]</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
        <button onClick={() => nav('resume')} style={s.pink}>View Resume →</button>
        <button onClick={() => nav('contact')} style={s.outline}>Contact Me</button>
      </div>
    </div>
  );
}

// ── RESUME ───────────────────────────────────────────────
function Resume({ nav }) {
  return (
    <div style={s.wrap}>
      <button onClick={() => nav('home')} style={s.back}>← Back to Home</button>
      <span style={s.lbl}>10 — Resume</span>
      <h2 style={s.h2}>My <span style={{ color:G.pink, fontStyle:'italic' }}>Resume</span></h2>
      <div style={s.div} />
      <div style={{ ...s.card, border:`1px solid ${G.pink}`, textAlign:'center', marginBottom:24, padding:40 }}>
        <div style={{ fontSize:44, marginBottom:14 }}>📄</div>
        <h3 style={{ fontFamily:'sans-serif', fontWeight:700, fontSize:'1.3rem', color:G.white, marginBottom:8 }}>Eurylyn Florido — Resume</h3>
        <p style={{ fontFamily:'Georgia,serif', fontWeight:300, color:G.whiteDim, marginBottom:28 }}>BS Computer Engineering | Your University | 2023–Present</p>
        <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
          <a href="/Eurylyn_Florido_Resume.pdf" download style={{ ...s.pink, textDecoration:'none', display:'inline-block' }}>⬇ Download PDF</a>
          <a href="/Eurylyn_Florido_Resume.pdf" target="_blank" rel="noreferrer" style={{ ...s.outline, textDecoration:'none', display:'inline-block' }}>↗ View PDF</a>
        </div>
      </div>
      <div style={s.card}>
        <p style={{ fontFamily:'monospace', fontSize:11, letterSpacing:'0.15em', color:G.pink, textTransform:'uppercase', marginBottom:24 }}>Resume Summary</p>
        {[['Objective','Aspiring software engineer seeking opportunities to apply technical skills in real-world projects.'],['Education','BS Computer Engineering — Your University (2023–Present)'],['Skills','C++, Java, Python, JavaScript, ReactJS, Arduino, MATLAB, Git/GitHub'],['Projects','Smart Home Automation, Portfolio Website, Traffic Light Controller'],['Achievements',"Dean's Lister AY 2023–2024, Best in Capstone Design"],['Leadership','Class Secretary, Technical Committee Head — CompE Society']].map(([k,v]) => (
          <div key={k} style={{ display:'grid', gridTemplateColumns:'130px 1fr', gap:20, borderBottom:`1px solid ${G.border}`, padding:'14px 0' }}>
            <span style={{ fontFamily:'monospace', fontSize:11, color:G.pink, letterSpacing:'0.12em', textTransform:'uppercase', paddingTop:2 }}>{k}</span>
            <span style={{ fontFamily:'Georgia,serif', fontWeight:300, fontSize:'0.95rem', color:G.whiteDim, lineHeight:1.7 }}>{v}</span>
          </div>
        ))}
      </div>
      <p style={{ fontFamily:'monospace', fontSize:10, color:'rgba(245,240,242,0.2)', letterSpacing:'0.1em', marginTop:16 }}>* Place resume.pdf in the /public folder to enable download.</p>
      <div style={{ marginTop:24 }}>
        <button onClick={() => nav('contact')} style={s.pink}>Contact Me →</button>
      </div>
    </div>
  );
}

// ── CONTACT ──────────────────────────────────────────────
function Contact({ nav }) {
  const [form, setForm] = useState({ name:'', email:'', message:'' });
  const [sent, setSent] = useState(false);
  const inp = { width:'100%', background:G.surface, border:`1px solid ${G.border}`, color:G.white, fontFamily:'Georgia,serif', fontSize:'1rem', fontWeight:300, padding:'13px 15px', outline:'none', boxSizing:'border-box' };
  return (
    <div style={s.wrap}>
      <button onClick={() => nav('home')} style={s.back}>← Back to Home</button>
      <span style={s.lbl}>11 — Contact</span>
      <h2 style={s.h2}>Get In <span style={{ color:G.pink, fontStyle:'italic' }}>Touch</span></h2>
      <div style={s.div} />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:50 }}>
        <div>
          <p style={{ fontFamily:'Georgia,serif', fontWeight:300, fontSize:'1.05rem', lineHeight:1.85, color:G.whiteDim, marginBottom:36 }}>I'm open to internship opportunities and collaborative projects. Feel free to reach out!</p>
          {[['✉','Email','s2023101792@firstasia.edu.ph','mailto:s2023101792@email.com'],['⌨','GitHub','github.com/ely-flrd','https://github.com/ely-flrd'],['in','LinkedIn','linkedin.com/in/eurylyn-florido','https://www.linkedin.com/in/eurylyn-florido-78b8a0405/'],['📱','Phone','+63 991 331 1871',null]].map(([icon,type,val,href]) => (
            <div key={type} style={{ display:'flex', gap:16, alignItems:'flex-start', marginBottom:22 }}>
              <span style={{ color:G.pink, fontSize:16, width:24, flexShrink:0, marginTop:2 }}>{icon}</span>
              <div>
                <p style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'0.15em', color:G.whiteMuted, textTransform:'uppercase', marginBottom:4 }}>{type}</p>
                {href ? <a href={href} target="_blank" rel="noreferrer" style={{ fontFamily:'sans-serif', fontWeight:600, fontSize:14, color:G.white, textDecoration:'none' }}>{val}</a>
                      : <span style={{ fontFamily:'sans-serif', fontWeight:600, fontSize:14, color:G.white }}>{val}</span>}
              </div>
            </div>
          ))}
        </div>
        <div>
          {sent ? (
            <div style={{ ...s.card, border:`1px solid ${G.pink}`, textAlign:'center', padding:40 }}>
              <div style={{ fontSize:40, marginBottom:14 }}>✓</div>
              <h3 style={{ fontFamily:'Georgia,serif', fontWeight:300, fontSize:'1.5rem', color:G.white, fontStyle:'italic' }}>Message Sent!</h3>
              <p style={{ fontFamily:'Georgia,serif', fontWeight:300, color:G.whiteDim, marginTop:10 }}>Thank you! I'll get back to you soon.</p>
            </div>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              {[['name','Your Name','text','John Doe'],['email','Email Address','email','john@email.com']].map(([name,label,type,ph]) => (
                <div key={name}>
                  <p style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'0.15em', color:G.whiteMuted, textTransform:'uppercase', marginBottom:8 }}>{label}</p>
                  <input name={name} type={type} value={form[name]} onChange={e => setForm({...form,[e.target.name]:e.target.value})} placeholder={ph} style={inp} />
                </div>
              ))}
              <div>
                <p style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'0.15em', color:G.whiteMuted, textTransform:'uppercase', marginBottom:8 }}>Message</p>
                <textarea name="message" value={form.message} onChange={e => setForm({...form,message:e.target.value})} placeholder="Your message..." rows={5} style={{ ...inp, resize:'vertical' }} />
              </div>
              <button onClick={() => { if(form.name&&form.email&&form.message) setSent(true); }} style={{ ...s.pink, alignSelf:'flex-start' }}>Send Message</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── APP ROOT ─────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState('home');
  const [fading, setFading] = useState(false);
  const [intro, setIntro] = useState(true);
  const [introFading, setIntroFading] = useState(false);

  const enterPortfolio = () => {
    setIntroFading(true);
    setTimeout(() => setIntro(false), 600);
  };

  if (intro) return (
    <div onClick={enterPortfolio} style={{
      minHeight:'100vh', background:G.bg, display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center', cursor:'pointer',
      opacity: introFading ? 0 : 1, transition:'opacity 0.6s ease',
    }}>
      <div style={{ textAlign:'center' }}>
        <div style={{
          fontFamily:'monospace', fontSize:'clamp(4rem,15vw,9rem)', fontWeight:700,
          color:G.white, lineHeight:1, marginBottom:16,
          textShadow:`0 0 60px rgba(255,45,120,0.4), 0 0 120px rgba(255,45,120,0.15)`,
        }}>
          <span style={{ color:G.pink }}>&lt;</span>EF<span style={{ color:G.pink }}>/&gt;</span>
        </div>
        <p style={{ fontFamily:'monospace', fontSize:11, letterSpacing:'0.3em', color:G.whiteMuted, textTransform:'uppercase', marginBottom:8 }}>
          Eurylyn Florido
        </p>
        <p style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'0.2em', color:'rgba(245,240,242,0.2)', textTransform:'uppercase' }}>
          click anywhere to enter
        </p>
        <div style={{ marginTop:32, width:40, height:2, background:`linear-gradient(90deg,transparent,${G.pink},transparent)`, margin:'32px auto 0' }} />
      </div>
    </div>
  );
  const navigate = (to) => {
    if (to === page) return;
    setFading(true);
    setTimeout(() => { setPage(to); setFading(false); window.scrollTo(0,0); }, 280);
  };
  const pages = { home:<Home nav={navigate}/>, about:<About nav={navigate}/>, education:<Education nav={navigate}/>, skills:<Skills nav={navigate}/>, projects:<Projects nav={navigate}/>, achievements:<Achievements nav={navigate}/>, competitions:<Competitions nav={navigate}/>, leadership:<Leadership nav={navigate}/>, certificates:<Certificates nav={navigate}/>, resume:<Resume nav={navigate}/>, contact:<Contact nav={navigate}/> };
  return (
    <div style={{ background:G.bg, minHeight:'100vh' }}>
      <Navbar page={page} nav={navigate} />
      <div style={{ opacity:fading?0:1, transform:fading?'translateY(10px)':'translateY(0)', transition:'opacity 0.28s, transform 0.28s' }}>
        {pages[page]}
      </div>
    </div>
  );
}