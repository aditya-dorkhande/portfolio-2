import { useState, useEffect, useRef, useCallback } from "react";

const ROUTES = ["home","about","skills","projects","hackathons","achievements","certifications","contact"];

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "about", label: "About", icon: "◉" },
  { id: "skills", label: "Skills", icon: "◈" },
  { id: "projects", label: "Projects", icon: "⬡" },
  { id: "hackathons", label: "Hacks", icon: "⚡" },
  { id: "achievements", label: "Achieve", icon: "★" },
  { id: "certifications", label: "Certs", icon: "◎" },
  { id: "contact", label: "Contact", icon: "✉" },
];

// ─── Styles ───────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Orbitron:wght@400;700;900&display=swap');

  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{
    --red:#ff2d2d;--red-dim:#cc1a1a;--red-glow:rgba(255,45,45,0.35);
    --bg:#0a0a0a;--bg2:#111;--bg3:#151515;--bg4:#1a1a1a;
    --glass:rgba(255,255,255,0.03);--glass2:rgba(255,255,255,0.06);
    --border:rgba(255,255,255,0.08);--border2:rgba(255,45,45,0.3);
    --text:#fff;--text2:rgba(255,255,255,0.7);--text3:rgba(255,255,255,0.4);
    --font:'Space Grotesk',sans-serif;--font2:'Orbitron',monospace;
  }
  html{scroll-behavior:smooth}
  body{background:var(--bg);color:var(--text);font-family:var(--font);overflow-x:hidden}
  ::-webkit-scrollbar{width:3px}
  ::-webkit-scrollbar-track{background:var(--bg)}
  ::-webkit-scrollbar-thumb{background:var(--red);border-radius:2px}

  .portfolio-root{min-height:100vh;position:relative}

  /* Loading */
  .loader{position:fixed;inset:0;background:var(--bg);z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:opacity .5s,visibility .5s}
  .loader.done{opacity:0;visibility:hidden}
  .loader-logo{font-family:var(--font2);font-size:4rem;font-weight:900;color:var(--red);text-shadow:0 0 40px var(--red-glow);animation:pulse 1s ease-in-out infinite}
  .loader-bar{width:200px;height:2px;background:var(--bg4);margin-top:2rem;border-radius:1px;overflow:hidden}
  .loader-fill{height:100%;background:var(--red);border-radius:1px;transition:width .05s linear}
  .loader-text{font-size:.75rem;letter-spacing:.3em;color:var(--text3);margin-top:1rem;text-transform:uppercase}

  /* Particles canvas */
  .particles{position:fixed;inset:0;pointer-events:none;z-index:0}

  /* Cursor */
  .cursor{width:8px;height:8px;background:var(--red);border-radius:50%;position:fixed;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);transition:transform .1s,width .2s,height .2s;mix-blend-mode:difference}
  .cursor-ring{width:32px;height:32px;border:1px solid var(--red);border-radius:50%;position:fixed;pointer-events:none;z-index:9997;transform:translate(-50%,-50%);transition:transform .15s ease-out,width .2s,height .2s,opacity .2s}
  @media(hover:none){.cursor,.cursor-ring{display:none}}

  /* Nav */
  .nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:.75rem 2rem;display:flex;align-items:center;justify-content:space-between;backdrop-filter:blur(20px);background:rgba(10,10,10,.8);border-bottom:1px solid var(--border)}
  .nav-logo{font-family:var(--font2);font-size:1.25rem;font-weight:900;color:var(--red);text-shadow:0 0 20px var(--red-glow);cursor:pointer;letter-spacing:.05em}
  .nav-links{display:flex;gap:.25rem}
  .nav-link{padding:.4rem .75rem;font-size:.8rem;letter-spacing:.05em;color:var(--text2);cursor:pointer;border-radius:4px;transition:all .2s;position:relative;text-transform:uppercase}
  .nav-link:hover,.nav-link.active{color:var(--text);background:var(--glass2)}
  .nav-link.active::after{content:'';position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:16px;height:2px;background:var(--red);border-radius:1px}
  @media(max-width:768px){.nav-links{display:none}}

  /* Bottom nav mobile */
  .bottom-nav{display:none;position:fixed;bottom:0;left:0;right:0;z-index:100;background:rgba(10,10,10,.95);backdrop-filter:blur(20px);border-top:1px solid var(--border);padding:.5rem 0 calc(.5rem + env(safe-area-inset-bottom))}
  .bottom-nav-inner{display:flex;justify-content:space-around}
  .bottom-nav-item{display:flex;flex-direction:column;align-items:center;gap:.2rem;padding:.3rem .5rem;cursor:pointer;border-radius:8px;transition:all .2s;min-width:52px}
  .bottom-nav-item .bn-icon{font-size:1.1rem;color:var(--text3);transition:all .2s}
  .bottom-nav-item .bn-label{font-size:.6rem;letter-spacing:.05em;color:var(--text3);transition:all .2s;text-transform:uppercase}
  .bottom-nav-item.active .bn-icon,.bottom-nav-item.active .bn-label{color:var(--red)}
  .bottom-nav-item.active .bn-icon{text-shadow:0 0 12px var(--red-glow);transform:translateY(-2px)}
  @media(max-width:768px){.bottom-nav{display:block}}

  /* Scroll progress */
  .scroll-progress{position:fixed;top:0;left:0;height:2px;background:linear-gradient(90deg,var(--red),#ff6b6b);z-index:200;transition:width .1s}

  /* Page container */
  .page{position:relative;z-index:1;min-height:100vh;padding-top:60px}
  @media(max-width:768px){.page{padding-bottom:70px}}

  /* ── HOME ── */
  .hero{min-height:calc(100vh - 60px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:2rem;position:relative;overflow:hidden}
  .hero-bg-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,45,45,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,45,45,.04) 1px,transparent 1px);background-size:60px 60px;animation:gridMove 20s linear infinite}
  @keyframes gridMove{0%{background-position:0 0}100%{background-position:60px 60px}}
  .hero-eyebrow{font-size:.75rem;letter-spacing:.4em;color:var(--red);text-transform:uppercase;margin-bottom:1.5rem;opacity:.8}
  .hero-name{font-family:var(--font2);font-size:clamp(2.5rem,8vw,6rem);font-weight:900;line-height:1;letter-spacing:-.02em;background:linear-gradient(135deg,#fff 0%,rgba(255,255,255,.6) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:.5rem}
  .hero-name span{color:var(--red);-webkit-text-fill-color:var(--red);text-shadow:0 0 40px var(--red-glow)}
  .hero-role{font-size:clamp(1rem,3vw,1.5rem);color:var(--text2);margin-bottom:1rem;min-height:2em;display:flex;align-items:center;justify-content:center;gap:.5rem}
  .typing-cursor{display:inline-block;width:2px;height:1.2em;background:var(--red);animation:blink .7s infinite;vertical-align:middle}
  @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
  .hero-tagline{font-size:1rem;color:var(--text3);font-style:italic;margin-bottom:2.5rem;max-width:500px}
  .hero-ctas{display:flex;gap:1rem;flex-wrap:wrap;justify-content:center;margin-bottom:3rem}
  .btn{padding:.7rem 1.6rem;border-radius:6px;font-size:.85rem;font-weight:600;letter-spacing:.05em;cursor:pointer;transition:all .2s;text-decoration:none;display:inline-flex;align-items:center;gap:.5rem;font-family:var(--font)}
  .btn-primary{background:var(--red);color:#fff;border:1px solid var(--red);box-shadow:0 0 20px var(--red-glow)}
  .btn-primary:hover{background:var(--red-dim);box-shadow:0 0 30px var(--red-glow),0 0 60px var(--red-glow);transform:translateY(-1px)}
  .btn-outline{background:transparent;color:var(--text);border:1px solid var(--border2)}
  .btn-outline:hover{background:var(--glass2);border-color:var(--red);box-shadow:0 0 20px var(--red-glow);transform:translateY(-1px)}
  .hero-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;max-width:700px;width:100%}
  .stat-card{background:var(--glass);border:1px solid var(--border);border-radius:8px;padding:1rem;text-align:center;backdrop-filter:blur(10px);transition:all .3s}
  .stat-card:hover{border-color:var(--border2);background:var(--glass2);transform:translateY(-2px)}
  .stat-num{font-family:var(--font2);font-size:1.5rem;font-weight:700;color:var(--red)}
  .stat-label{font-size:.7rem;color:var(--text3);letter-spacing:.05em;margin-top:.25rem;text-transform:uppercase}
  .scroll-indicator{position:absolute;bottom:2rem;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:.5rem;color:var(--text3);font-size:.75rem;letter-spacing:.2em;text-transform:uppercase;animation:float 2s ease-in-out infinite}
  @keyframes float{0%,100%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(-6px)}}
  .scroll-indicator::after{content:'';width:1px;height:40px;background:linear-gradient(var(--red),transparent)}
  @media(max-width:600px){.hero-stats{grid-template-columns:repeat(2,1fr)}}

  /* ── SECTIONS ── */
  .section{padding:5rem 2rem;max-width:1100px;margin:0 auto}
  .section-header{text-align:center;margin-bottom:3rem}
  .section-tag{font-size:.7rem;letter-spacing:.4em;color:var(--red);text-transform:uppercase;margin-bottom:.75rem}
  .section-title{font-family:var(--font2);font-size:clamp(1.8rem,5vw,3rem);font-weight:700;letter-spacing:-.01em}
  .section-title span{color:var(--red)}
  .section-sub{font-size:.95rem;color:var(--text2);margin-top:.75rem;max-width:500px;margin-left:auto;margin-right:auto;line-height:1.7}
  .divider{width:60px;height:2px;background:linear-gradient(90deg,var(--red),transparent);margin:.75rem auto 0}

  /* Glass card */
  .glass-card{background:var(--glass);border:1px solid var(--border);border-radius:12px;padding:1.5rem;backdrop-filter:blur(10px);transition:all .3s}
  .glass-card:hover{border-color:var(--border2);background:var(--glass2);transform:translateY(-3px);box-shadow:0 8px 32px rgba(255,45,45,.1)}

  /* ── ABOUT ── */
  .about-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:start}
  @media(max-width:768px){.about-grid{grid-template-columns:1fr}}
  .about-avatar{width:200px;height:200px;border-radius:50%;background:linear-gradient(135deg,var(--red),#ff6b6b);display:flex;align-items:center;justify-content:center;font-family:var(--font2);font-size:3rem;font-weight:900;color:#fff;margin:0 auto 2rem;box-shadow:0 0 60px var(--red-glow);animation:pulse 3s ease-in-out infinite;flex-shrink:0}
  @keyframes pulse{0%,100%{box-shadow:0 0 40px var(--red-glow)}50%{box-shadow:0 0 80px var(--red-glow)}}
  .about-text{font-size:.95rem;color:var(--text2);line-height:1.8;margin-bottom:1rem}
  .about-quote{border-left:2px solid var(--red);padding-left:1rem;margin:1.5rem 0;font-style:italic;color:var(--text3);font-size:.9rem;line-height:1.6}
  .passion-list{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem}
  .passion-tag{padding:.3rem .75rem;background:var(--glass);border:1px solid var(--border2);border-radius:100px;font-size:.75rem;color:var(--red);transition:all .2s}
  .passion-tag:hover{background:var(--red);color:#fff}
  .timeline{position:relative;padding-left:1.5rem}
  .timeline::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:linear-gradient(var(--red),transparent)}
  .timeline-item{position:relative;margin-bottom:1.5rem;padding-left:.5rem}
  .timeline-item::before{content:'';position:absolute;left:calc(-1.5rem + 1px - 5px);top:6px;width:10px;height:10px;border-radius:50%;background:var(--red);box-shadow:0 0 10px var(--red-glow)}
  .timeline-year{font-size:.7rem;color:var(--red);letter-spacing:.1em;text-transform:uppercase;margin-bottom:.2rem}
  .timeline-title{font-weight:600;font-size:.9rem}
  .timeline-sub{font-size:.8rem;color:var(--text3)}

  /* ── SKILLS ── */
  .skills-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.5rem}
  .skill-category{background:var(--glass);border:1px solid var(--border);border-radius:12px;padding:1.5rem;backdrop-filter:blur(10px)}
  .skill-category-title{font-size:.75rem;letter-spacing:.2em;text-transform:uppercase;color:var(--red);margin-bottom:1rem;display:flex;align-items:center;gap:.5rem}
  .skill-category-title::after{content:'';flex:1;height:1px;background:var(--border2)}
  .skill-items{display:flex;flex-direction:column;gap:.75rem}
  .skill-item{display:flex;align-items:center;justify-content:space-between;gap:1rem}
  .skill-name{font-size:.85rem;color:var(--text2);min-width:100px}
  .skill-bar{flex:1;height:4px;background:var(--bg4);border-radius:2px;overflow:hidden}
  .skill-fill{height:100%;background:linear-gradient(90deg,var(--red),#ff6b6b);border-radius:2px;width:0;transition:width 1.5s ease}
  .skill-pct{font-size:.7rem;color:var(--text3);min-width:30px;text-align:right}

  /* ── PROJECTS ── */
  .projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1.5rem}
  .project-card{background:var(--glass);border:1px solid var(--border);border-radius:12px;overflow:hidden;transition:all .3s;cursor:pointer}
  .project-card:hover{border-color:var(--border2);transform:translateY(-4px);box-shadow:0 12px 40px rgba(255,45,45,.15)}
  .project-img{height:160px;background:linear-gradient(135deg,var(--bg3),var(--bg4));display:flex;align-items:center;justify-content:center;font-size:3rem;border-bottom:1px solid var(--border);position:relative;overflow:hidden}
  .project-img::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,45,45,.1),transparent)}
  .project-body{padding:1.25rem}
  .project-name{font-weight:700;font-size:.95rem;margin-bottom:.4rem}
  .project-desc{font-size:.8rem;color:var(--text2);line-height:1.6;margin-bottom:.75rem}
  .tech-tags{display:flex;flex-wrap:wrap;gap:.3rem;margin-bottom:.75rem}
  .tech-tag{padding:.2rem .5rem;background:rgba(255,45,45,.1);border:1px solid rgba(255,45,45,.2);border-radius:4px;font-size:.7rem;color:var(--red)}
  .project-links{display:flex;gap:.5rem}
  .project-link{padding:.3rem .7rem;font-size:.75rem;border-radius:4px;cursor:pointer;transition:all .2s;text-decoration:none;border:1px solid var(--border)}
  .project-link:hover{border-color:var(--red);color:var(--red)}
  .gh-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-bottom:2.5rem}
  @media(max-width:600px){.gh-stats{grid-template-columns:repeat(2,1fr)}}

  /* ── HACKATHONS ── */
  .hack-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1.5rem}
  .hack-card{background:var(--glass);border:1px solid var(--border);border-radius:12px;padding:1.5rem;position:relative;overflow:hidden;transition:all .3s}
  .hack-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--red),transparent)}
  .hack-card:hover{border-color:var(--border2);transform:translateY(-3px)}
  .hack-badge{display:inline-block;padding:.2rem .6rem;border-radius:4px;font-size:.65rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;margin-bottom:.75rem}
  .hack-badge.participated{background:rgba(255,45,45,.15);color:var(--red);border:1px solid var(--border2)}
  .hack-badge.upcoming{background:rgba(0,200,150,.1);color:#00c896;border:1px solid rgba(0,200,150,.3)}
  .hack-title{font-weight:700;font-size:1rem;margin-bottom:.4rem}
  .hack-desc{font-size:.82rem;color:var(--text2);line-height:1.6}
  .hack-meta{margin-top:.75rem;display:flex;gap.75rem;flex-wrap:wrap;gap:.5rem}
  .hack-meta span{font-size:.75rem;color:var(--text3)}

  /* ── ACHIEVEMENTS ── */
  .ach-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1.5rem}
  .ach-card{background:var(--glass);border:1px solid var(--border);border-radius:12px;padding:1.5rem;text-align:center;transition:all .3s;cursor:default}
  .ach-card:hover{border-color:var(--border2);transform:translateY(-3px);box-shadow:0 8px 32px rgba(255,45,45,.1)}
  .ach-icon{font-size:2.5rem;margin-bottom:.75rem}
  .ach-title{font-weight:700;font-size:.9rem;margin-bottom:.3rem}
  .ach-desc{font-size:.8rem;color:var(--text2);line-height:1.5}
  .ach-badge{display:inline-block;margin-top:.5rem;padding:.2rem .5rem;background:rgba(255,45,45,.1);border-radius:4px;font-size:.65rem;color:var(--red)}
  .counters{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-bottom:3rem}
  @media(max-width:600px){.counters{grid-template-columns:repeat(2,1fr)}}
  .counter-card{background:var(--glass);border:1px solid var(--border);border-radius:8px;padding:1rem;text-align:center}
  .counter-num{font-family:var(--font2);font-size:2rem;font-weight:700;color:var(--red)}
  .counter-label{font-size:.7rem;color:var(--text3);letter-spacing:.05em;margin-top:.25rem;text-transform:uppercase}

  /* ── CERTS ── */
  .cert-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.5rem}
  .cert-card{background:var(--glass);border:1px solid var(--border);border-radius:12px;padding:1.5rem;transition:all .3s;cursor:pointer;position:relative;overflow:hidden}
  .cert-card::before{content:'';position:absolute;top:0;left:0;bottom:0;width:3px;background:var(--red)}
  .cert-card:hover{border-color:var(--border2);transform:translateY(-3px)}
  .cert-cat{font-size:.65rem;letter-spacing:.2em;color:var(--red);text-transform:uppercase;margin-bottom:.4rem}
  .cert-title{font-weight:700;font-size:.9rem;margin-bottom:.3rem}
  .cert-issuer{font-size:.8rem;color:var(--text2)}
  .cert-year{font-size:.75rem;color:var(--text3);margin-top:.25rem}

  /* ── CONTACT ── */
  .contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem}
  @media(max-width:768px){.contact-grid{grid-template-columns:1fr}}
  .contact-info h3{font-size:1.25rem;font-weight:700;margin-bottom:1.5rem}
  .contact-item{display:flex;align-items:center;gap:1rem;padding:.75rem;border-radius:8px;border:1px solid var(--border);margin-bottom:.75rem;transition:all .2s;text-decoration:none;color:var(--text)}
  .contact-item:hover{border-color:var(--border2);background:var(--glass)}
  .contact-icon{width:36px;height:36px;background:rgba(255,45,45,.1);border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0}
  .contact-label{font-size:.7rem;color:var(--text3);text-transform:uppercase;letter-spacing:.1em}
  .contact-value{font-size:.85rem;margin-top:.1rem}
  .form-group{margin-bottom:1rem}
  .form-label{display:block;font-size:.75rem;letter-spacing:.1em;color:var(--text3);text-transform:uppercase;margin-bottom:.4rem}
  .form-input,.form-textarea{width:100%;background:var(--glass);border:1px solid var(--border);border-radius:6px;padding:.6rem .9rem;color:var(--text);font-family:var(--font);font-size:.9rem;transition:all .2s;outline:none}
  .form-input:focus,.form-textarea:focus{border-color:var(--red);box-shadow:0 0 0 3px rgba(255,45,45,.1)}
  .form-textarea{resize:vertical;min-height:100px}
  .form-input::placeholder,.form-textarea::placeholder{color:var(--text3)}
  .submit-btn{width:100%;padding:.75rem;background:var(--red);color:#fff;border:none;border-radius:6px;font-family:var(--font);font-size:.9rem;font-weight:600;cursor:pointer;letter-spacing:.05em;transition:all .2s}
  .submit-btn:hover{background:var(--red-dim);box-shadow:0 0 20px var(--red-glow)}
  .success-msg{text-align:center;padding:2rem;color:#00c896;font-size:.9rem;animation:fadeIn .5s ease}
  @keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
  .social-links{display:flex;gap:.75rem;margin-top:1.5rem;flex-wrap:wrap}
  .social-link{width:40px;height:40px;border:1px solid var(--border);border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s;text-decoration:none;color:var(--text2);font-size:.8rem}
  .social-link:hover{border-color:var(--red);color:var(--red);background:rgba(255,45,45,.05)}

  /* Footer */
  .footer{border-top:1px solid var(--border);padding:2rem;text-align:center;position:relative;z-index:1}
  .footer-logo{font-family:var(--font2);font-size:1.5rem;font-weight:900;color:var(--red);margin-bottom:.5rem}
  .footer-sub{font-size:.8rem;color:var(--text3);margin-bottom:1rem}
  .footer-copy{font-size:.75rem;color:var(--text3);margin-top:1rem}

  /* Animations */
  .fade-in{animation:fadeIn .6s ease both}
  .slide-up{animation:slideUp .6s ease both}
  @keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
  .stagger-1{animation-delay:.1s}
  .stagger-2{animation-delay:.2s}
  .stagger-3{animation-delay:.3s}
  .stagger-4{animation-delay:.4s}

  /* Glow text */
  .glow-red{color:var(--red);text-shadow:0 0 20px var(--red-glow)}
`;

// ─── Data ─────────────────────────────────────────────────────────────────────
const SKILLS_DATA = [
  { category: "Frontend", icon: "⬡", items: [
    { name: "HTML5 / CSS3", pct: 95 }, { name: "JavaScript", pct: 88 },
    { name: "React.js", pct: 85 }, { name: "Tailwind CSS", pct: 90 },
    { name: "Responsive Design", pct: 92 }
  ]},
  { category: "Backend", icon: "◈", items: [
    { name: "Node.js", pct: 80 }, { name: "Express.js", pct: 78 },
    { name: "Firebase", pct: 82 }, { name: "REST APIs", pct: 85 }
  ]},
  { category: "Database", icon: "◉", items: [
    { name: "MongoDB", pct: 75 }, { name: "Firebase Firestore", pct: 80 },
    { name: "SQL Basics", pct: 65 }
  ]},
  { category: "Tools & AI", icon: "★", items: [
    { name: "Git / GitHub", pct: 90 }, { name: "VS Code / Figma", pct: 88 },
    { name: "ChatGPT / Claude", pct: 95 }, { name: "Postman", pct: 78 }
  ]},
];

const HACKATHONS_DATA = [
  { title: "Smart India Hackathon 2024", desc: "National-level hackathon focused on building innovative solutions for real government problems. Built an AI-powered grievance management system.", tags: ["AI", "Node.js", "React"], status: "participated", date: "Dec 2024" },
  { title: "HackWithInfy 2024", desc: "Infosys-sponsored hackathon with 10,000+ participants. Developed a smart campus management platform.", tags: ["React", "Firebase", "Maps API"], status: "participated", date: "Oct 2024" },
  { title: "CodeStorm 2024", desc: "College-level 24-hour hackathon. Created a hyperlocal business discovery app with AI recommendations.", tags: ["AI", "React", "MongoDB"], status: "participated", date: "Sep 2024" },
  { title: "HackMIT 2025", desc: "MIT's premiere annual hackathon — preparing a cutting-edge AI integration project.", tags: ["AI/ML", "Next.js"], status: "upcoming", date: "TBD 2025" },
  { title: "Startup Weekend Nagpur", desc: "54-hour startup competition — pitched an EdTech MVP and won audience appreciation award.", tags: ["MVP", "Product", "Pitch"], status: "participated", date: "Jul 2024" },
  { title: "Google Solution Challenge", desc: "Building solutions for UN SDGs using Google technologies. Working on a climate-action platform.", tags: ["Flutter", "Firebase", "AI"], status: "upcoming", date: "Q1 2025" },
];

const ACHIEVEMENTS_DATA = [
  { icon: "🏆", title: "SIH Regional Qualifier", desc: "Qualified in top 5% teams at Smart India Hackathon regional round.", badge: "National Level" },
  { icon: "⭐", title: "Top CGPA Performer", desc: "Consistent 8.5+ CGPA across all semesters in CSE.", badge: "Academic" },
  { icon: "🚀", title: "Open Source Contributor", desc: "Active GitHub contributions with 500+ commits across personal & collaborative projects.", badge: "Development" },
  { icon: "🎯", title: "Full Stack Project Lead", desc: "Led a team of 4 to build and deploy a production-grade web app used by 200+ users.", badge: "Leadership" },
  { icon: "💡", title: "AI Integration Pioneer", desc: "Among first in college to integrate LLM APIs into web projects as early as 2023.", badge: "Innovation" },
  { icon: "🌐", title: "Startup Idea Shortlisted", desc: "Business idea shortlisted in college startup cell incubation program.", badge: "Entrepreneurship" },
  { icon: "📚", title: "Workshop Speaker", desc: "Conducted web development workshop for 80+ junior students.", badge: "Community" },
  { icon: "🔥", title: "30-Day Coding Streak", desc: "Maintained 30+ day coding streak on multiple platforms including GitHub.", badge: "Consistency" },
];

const CERTS_DATA = [
  { cat: "Web Development", title: "The Web Developer Bootcamp", issuer: "Udemy / Colt Steele", year: "2023" },
  { cat: "Web Development", title: "Full Stack React & Node", issuer: "Coursera / Meta", year: "2023" },
  { cat: "Programming", title: "JavaScript Algorithms & DS", issuer: "freeCodeCamp", year: "2023" },
  { cat: "Programming", title: "Python for Everybody", issuer: "Coursera / UMich", year: "2022" },
  { cat: "AI & Technology", title: "Generative AI Fundamentals", issuer: "Google Cloud Skills", year: "2024" },
  { cat: "AI & Technology", title: "Prompt Engineering Essentials", issuer: "DeepLearning.AI", year: "2024" },
  { cat: "Workshops", title: "UI/UX Design Principles", issuer: "Google UX Design Certificate", year: "2024" },
  { cat: "Hackathons", title: "SIH 2024 Participation", issuer: "Govt. of India", year: "2024" },
];

const PROJECTS_FALLBACK = [
  { name: "AI Study Assistant", desc: "An AI-powered study companion built with React and Gemini API. Helps students summarize notes, generate quizzes, and get instant explanations.", tech: ["React", "Gemini API", "Firebase", "Tailwind"], emoji: "🤖", demo: "#", github: "https://github.com/aditya-dorkhande" },
  { name: "E-Commerce Platform", desc: "Full-stack e-commerce web app with real-time cart, payment gateway integration, and admin dashboard built with MERN stack.", tech: ["MongoDB", "Express", "React", "Node"], emoji: "🛒", demo: "#", github: "https://github.com/aditya-dorkhande" },
  { name: "Portfolio v1", desc: "Previous iteration of personal portfolio built with HTML, CSS, and vanilla JS featuring dark theme and smooth scroll animations.", tech: ["HTML", "CSS", "JavaScript"], emoji: "🎨", demo: "#", github: "https://github.com/aditya-dorkhande" },
  { name: "Chat App Real-Time", desc: "Real-time chat application with room-based messaging, user authentication and online presence using Socket.io and Firebase.", tech: ["React", "Socket.io", "Firebase"], emoji: "💬", demo: "#", github: "https://github.com/aditya-dorkhande" },
  { name: "Task Manager Pro", desc: "Productivity app with drag-and-drop task boards, deadlines, priorities, and Firebase sync across devices.", tech: ["React", "Firebase", "DnD"], emoji: "📋", demo: "#", github: "https://github.com/aditya-dorkhande" },
  { name: "Weather Dashboard", desc: "Beautiful weather app with 7-day forecast, hourly charts, city search, and geolocation using OpenWeather API.", tech: ["React", "REST API", "Charts.js"], emoji: "🌦", demo: "#", github: "https://github.com/aditya-dorkhande" },
];

// ─── Particles ────────────────────────────────────────────────────────────────
function Particles() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = window.innerWidth, H = window.innerHeight;
    canvas.width = W; canvas.height = H;
    const pts = Array.from({ length: 60 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
      r: Math.random() * 1.5 + .5, o: Math.random() * .4 + .1
    }));
    let raf;
    function draw() {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,45,45,${p.o})`; ctx.fill();
      });
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(255,45,45,${.08 * (1 - d / 120)})`; ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    }
    draw();
    const resize = () => { W = window.innerWidth; H = window.innerHeight; canvas.width = W; canvas.height = H; };
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="particles" />;
}

// ─── Typing effect ────────────────────────────────────────────────────────────
function Typing({ texts }) {
  const [idx, setIdx] = useState(0);
  const [disp, setDisp] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = texts[idx];
    let timeout;
    if (!deleting && disp.length < current.length) {
      timeout = setTimeout(() => setDisp(current.slice(0, disp.length + 1)), 80);
    } else if (!deleting && disp.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && disp.length > 0) {
      timeout = setTimeout(() => setDisp(disp.slice(0, -1)), 45);
    } else if (deleting && disp.length === 0) {
      setDeleting(false); setIdx((idx + 1) % texts.length);
    }
    return () => clearTimeout(timeout);
  }, [disp, deleting, idx, texts]);
  return <>{disp}<span className="typing-cursor" /></>;
}

// ─── Skill bar (animated on mount) ───────────────────────────────────────────
function SkillBar({ pct, visible }) {
  const [w, setW] = useState(0);
  useEffect(() => { if (visible) setTimeout(() => setW(pct), 200); }, [visible, pct]);
  return (
    <div className="skill-bar">
      <div className="skill-fill" style={{ width: `${w}%` }} />
    </div>
  );
}

// ─── Counter ─────────────────────────────────────────────────────────────────
function Counter({ target, suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let start = 0; const step = target / 50;
        const t = setInterval(() => { start = Math.min(start + step, target); setVal(Math.floor(start)); if (start >= target) clearInterval(t); }, 30);
      }
    }, { threshold: .3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{val}{suffix}</span>;
}

// ─── Pages ────────────────────────────────────────────────────────────────────
function HomePage({ navigate }) {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-bg-grid" />
        <p className="hero-eyebrow fade-in">Welcome to my universe</p>
        <h1 className="hero-name slide-up stagger-1">
          ADITYA<br /><span>DORKHANDE</span>
        </h1>
        <div className="hero-role slide-up stagger-2">
          <Typing texts={["Full Stack Web Developer", "AI-Powered Problem Solver", "Computer Science Student", "Startup Builder", "Open Source Learner"]} />
        </div>
        <p className="hero-tagline slide-up stagger-3">"Turning Ideas Into Impact Through Code &amp; AI."</p>
        <div className="hero-ctas slide-up stagger-4">
          <button className="btn btn-primary" onClick={() => navigate("projects")}>⬡ View Projects</button>
          <button className="btn btn-outline" onClick={() => navigate("contact")}>✉ Contact Me</button>
          <a className="btn btn-outline" href="https://github.com/aditya-dorkhande" target="_blank" rel="noopener noreferrer">◎ GitHub</a>
        </div>
        <div className="hero-stats slide-up stagger-4">
          {[
            { num: "3rd", label: "Year CSE Student" },
            { num: "15+", label: "Projects Built" },
            { num: "5+", label: "Hackathons" },
            { num: "2+", label: "Years Coding" },
          ].map(s => (
            <div className="stat-card" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="scroll-indicator">Scroll</div>
      </section>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="page">
      <div className="section">
        <div className="section-header fade-in">
          <div className="section-tag">Who am I</div>
          <h2 className="section-title">About <span>Me</span></h2>
          <div className="divider" />
        </div>
        <div className="about-grid">
          <div className="fade-in">
            <div className="about-avatar">AD</div>
            <div className="passion-list" style={{ justifyContent: "center" }}>
              {["Full Stack Dev", "AI Integration", "Startup MVPs", "UI/UX Design", "Problem Solving", "Open Source"].map(t => (
                <span key={t} className="passion-tag">{t}</span>
              ))}
            </div>
          </div>
          <div className="slide-up">
            <p className="about-text">
              I'm <strong style={{ color: "var(--red)" }}>Aditya Dorkhande</strong>, a 3rd Year Computer Science & Engineering student at <strong>KDK College of Engineering, Nagpur</strong>.
            </p>
            <p className="about-text">
              I specialize in modern web development and enjoy creating impactful digital products that solve real-world problems. My focus is not just writing code — but building solutions that create value for people and businesses.
            </p>
            <p className="about-text">
              When I'm not coding, I'm exploring the latest in AI, ideating startup concepts, or contributing to open source. I believe in learning by building.
            </p>
            <blockquote className="about-quote">
              "Coding is easy. Solving real-world problems is the real skill."
            </blockquote>
            <div style={{ marginTop: "2rem" }}>
              <h3 style={{ fontSize: ".8rem", letterSpacing: ".2em", color: "var(--red)", textTransform: "uppercase", marginBottom: "1rem" }}>Journey</h3>
              <div className="timeline">
                {[
                  { year: "2022", title: "Started CSE at KDK College", sub: "Nagpur, Maharashtra" },
                  { year: "2022", title: "First HTML/CSS Project", sub: "Discovered passion for web dev" },
                  { year: "2023", title: "JavaScript & React", sub: "Built first full-stack app" },
                  { year: "2024", title: "First Hackathon", sub: "Competed in SIH & more" },
                  { year: "2024", title: "AI Integration Phase", sub: "Began building AI-powered apps" },
                  { year: "2025", title: "Startup Mode", sub: "Building MVPs, pitching ideas" },
                ].map(t => (
                  <div className="timeline-item" key={t.year + t.title}>
                    <div className="timeline-year">{t.year}</div>
                    <div className="timeline-title">{t.title}</div>
                    <div className="timeline-sub">{t.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SkillsPage() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: .1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div className="page">
      <div className="section" ref={ref}>
        <div className="section-header fade-in">
          <div className="section-tag">What I know</div>
          <h2 className="section-title">My <span>Skills</span></h2>
          <div className="divider" />
          <p className="section-sub">Technologies and tools I use to craft modern, high-performance digital experiences.</p>
        </div>
        <div className="skills-grid">
          {SKILLS_DATA.map((cat, ci) => (
            <div className="skill-category slide-up" style={{ animationDelay: `${ci * .1}s` }} key={cat.category}>
              <div className="skill-category-title">{cat.icon} {cat.category}</div>
              <div className="skill-items">
                {cat.items.map(item => (
                  <div className="skill-item" key={item.name}>
                    <span className="skill-name">{item.name}</span>
                    <SkillBar pct={item.pct} visible={visible} />
                    <span className="skill-pct">{item.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectsPage() {
  const [ghData, setGhData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("https://api.github.com/users/aditya-dorkhande").then(r => r.json()).catch(() => null),
      fetch("https://api.github.com/users/aditya-dorkhande/repos?sort=updated&per_page=6").then(r => r.json()).catch(() => [])
    ]).then(([user, reposData]) => {
      setGhData(user);
      if (Array.isArray(reposData) && reposData.length > 0) setRepos(reposData);
      setLoading(false);
    });
  }, []);

  const displayProjects = repos.length > 0
    ? repos.map(r => ({
        name: r.name.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
        desc: r.description || "A project by Aditya Dorkhande.",
        tech: [r.language || "Code"].filter(Boolean),
        emoji: "⬡",
        demo: r.homepage || "#",
        github: r.html_url,
      }))
    : PROJECTS_FALLBACK;

  return (
    <div className="page">
      <div className="section">
        <div className="section-header fade-in">
          <div className="section-tag">What I build</div>
          <h2 className="section-title">My <span>Projects</span></h2>
          <div className="divider" />
          <p className="section-sub">A showcase of my work — from full-stack web apps to AI-integrated platforms.</p>
        </div>

        {/* GitHub stats */}
        <div className="gh-stats">
          {[
            { label: "Repositories", val: loading ? "..." : (ghData?.public_repos ?? "–") },
            { label: "Followers", val: loading ? "..." : (ghData?.followers ?? "–") },
            { label: "Following", val: loading ? "..." : (ghData?.following ?? "–") },
            { label: "GitHub Since", val: ghData ? new Date(ghData.created_at).getFullYear() : "–" },
          ].map(s => (
            <div className="stat-card" key={s.label}>
              <div className="stat-num">{s.val}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="projects-grid">
          {displayProjects.map((p, i) => (
            <div className="project-card slide-up" style={{ animationDelay: `${i * .08}s` }} key={p.name}>
              <div className="project-img" style={{ fontSize: "3rem" }}>{p.emoji}</div>
              <div className="project-body">
                <div className="project-name">{p.name}</div>
                <div className="project-desc">{p.desc}</div>
                <div className="tech-tags">
                  {p.tech.filter(Boolean).map(t => <span className="tech-tag" key={t}>{t}</span>)}
                </div>
                <div className="project-links">
                  {p.demo && p.demo !== "#" && <a className="project-link" href={p.demo} target="_blank" rel="noopener noreferrer" style={{ color: "var(--red)", borderColor: "var(--border2)" }}>Live Demo</a>}
                  <a className="project-link" href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <a className="btn btn-outline" href="https://github.com/aditya-dorkhande" target="_blank" rel="noopener noreferrer">
            View All on GitHub →
          </a>
        </div>
      </div>
    </div>
  );
}

function HackathonsPage() {
  return (
    <div className="page">
      <div className="section">
        <div className="section-header fade-in">
          <div className="section-tag">Competing & Building</div>
          <h2 className="section-title">Hack<span>athons</span></h2>
          <div className="divider" />
          <p className="section-sub">Where I push limits, collaborate, and build solutions under pressure.</p>
        </div>
        <div className="hack-grid">
          {HACKATHONS_DATA.map((h, i) => (
            <div className="hack-card slide-up" style={{ animationDelay: `${i * .1}s` }} key={h.title}>
              <span className={`hack-badge ${h.status}`}>{h.status === "upcoming" ? "Upcoming" : "Participated"}</span>
              <div className="hack-title">{h.title}</div>
              <div className="hack-desc">{h.desc}</div>
              <div className="hack-meta">
                <span>📅 {h.date}</span>
                {h.tags.map(t => <span key={t} className="tech-tag" style={{ display: "inline" }}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
        <div className="glass-card" style={{ marginTop: "2.5rem", textAlign: "center" }}>
          <div style={{ fontSize: ".75rem", letterSpacing: ".2em", color: "var(--red)", textTransform: "uppercase", marginBottom: ".5rem" }}>Innovation Philosophy</div>
          <p style={{ fontSize: ".95rem", color: "var(--text2)", lineHeight: "1.7", maxWidth: "600px", margin: "0 auto" }}>
            Hackathons aren't just competitions — they're compressed simulations of startup life. Every submission is a step closer to building something that truly matters.
          </p>
        </div>
      </div>
    </div>
  );
}

function AchievementsPage() {
  return (
    <div className="page">
      <div className="section">
        <div className="section-header fade-in">
          <div className="section-tag">Milestones</div>
          <h2 className="section-title">Achieve<span>ments</span></h2>
          <div className="divider" />
        </div>
        <div className="counters">
          {[
            { label: "Projects Built", target: 15, suffix: "+" },
            { label: "Hackathons", target: 5, suffix: "+" },
            { label: "GitHub Commits", target: 500, suffix: "+" },
            { label: "Certifications", target: 8, suffix: "+" },
          ].map(c => (
            <div className="counter-card" key={c.label}>
              <div className="counter-num"><Counter target={c.target} suffix={c.suffix} /></div>
              <div className="counter-label">{c.label}</div>
            </div>
          ))}
        </div>
        <div className="ach-grid">
          {ACHIEVEMENTS_DATA.map((a, i) => (
            <div className="ach-card slide-up" style={{ animationDelay: `${i * .08}s` }} key={a.title}>
              <div className="ach-icon">{a.icon}</div>
              <div className="ach-title">{a.title}</div>
              <div className="ach-desc">{a.desc}</div>
              <span className="ach-badge">{a.badge}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CertificationsPage() {
  const cats = [...new Set(CERTS_DATA.map(c => c.cat))];
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? CERTS_DATA : CERTS_DATA.filter(c => c.cat === active);
  return (
    <div className="page">
      <div className="section">
        <div className="section-header fade-in">
          <div className="section-tag">Verified Learning</div>
          <h2 className="section-title">Certifi<span>cations</span></h2>
          <div className="divider" />
          <p className="section-sub">Continuous learning across web development, programming, AI, and more.</p>
        </div>
        <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "2rem" }}>
          {["All", ...cats].map(cat => (
            <button key={cat} onClick={() => setActive(cat)}
              className="btn" style={{ padding: ".35rem .9rem", fontSize: ".75rem", background: active === cat ? "var(--red)" : "var(--glass)", border: `1px solid ${active === cat ? "var(--red)" : "var(--border)"}`, color: active === cat ? "#fff" : "var(--text2)" }}>
              {cat}
            </button>
          ))}
        </div>
        <div className="cert-grid">
          {filtered.map((c, i) => (
            <div className="cert-card slide-up" style={{ animationDelay: `${i * .06}s` }} key={c.title}>
              <div className="cert-cat">{c.cat}</div>
              <div className="cert-title">{c.title}</div>
              <div className="cert-issuer">{c.issuer}</div>
              <div className="cert-year">{c.year}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = () => {
    if (form.name && form.email && form.message) setSent(true);
  };
  return (
    <div className="page">
      <div className="section">
        <div className="section-header fade-in">
          <div className="section-tag">Get In Touch</div>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <div className="divider" />
          <p className="section-sub">Have an idea? Want to collaborate? Let's build something amazing together.</p>
        </div>
        <div className="contact-grid">
          <div className="fade-in">
            <h3>Contact Details</h3>
            <a href="mailto:adityadorkhande92@gmail.com" className="contact-item">
              <div className="contact-icon">✉</div>
              <div><div className="contact-label">Email</div><div className="contact-value">adityadorkhande92@gmail.com</div></div>
            </a>
            <a href="tel:+918208885433" className="contact-item">
              <div className="contact-icon">📞</div>
              <div><div className="contact-label">Phone</div><div className="contact-value">+91 8208885433</div></div>
            </a>
            <a href="https://github.com/aditya-dorkhande" target="_blank" rel="noopener noreferrer" className="contact-item">
              <div className="contact-icon">◎</div>
              <div><div className="contact-label">GitHub</div><div className="contact-value">github.com/aditya-dorkhande</div></div>
            </a>
            <div className="contact-item" style={{ cursor: "default" }}>
              <div className="contact-icon">📍</div>
              <div><div className="contact-label">Location</div><div className="contact-value">Nagpur, Maharashtra, India</div></div>
            </div>
            <div className="social-links">
              {[
                { label: "GH", href: "https://github.com/aditya-dorkhande" },
                { label: "LI", href: "#" },
                { label: "TW", href: "#" },
                { label: "IG", href: "#" },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social-link">{s.label}</a>
              ))}
            </div>
          </div>
          <div className="slide-up">
            {sent ? (
              <div className="success-msg">
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: ".5rem" }}>Message Sent!</div>
                <div style={{ fontSize: ".85rem", color: "var(--text2)" }}>Thanks for reaching out, Aditya will get back to you soon.</div>
              </div>
            ) : (
              <div className="glass-card">
                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input className="form-input" name="name" placeholder="John Doe" value={form.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input className="form-input" type="email" name="email" placeholder="john@example.com" value={form.email} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-textarea" name="message" placeholder="Let's build something amazing together..." value={form.message} onChange={handleChange} />
                </div>
                <button className="submit-btn" onClick={handleSubmit}>Send Message ⚡</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [route, setRoute] = useState("home");
  const [loaded, setLoaded] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [scroll, setScroll] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [ring, setRing] = useState({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  // Loading screen
  useEffect(() => {
    let p = 0;
    const t = setInterval(() => {
      p += Math.random() * 8 + 2;
      if (p >= 100) { p = 100; clearInterval(t); setTimeout(() => setLoaded(true), 400); }
      setLoadPct(Math.min(Math.floor(p), 100));
    }, 60);
    return () => clearInterval(t);
  }, []);

  // Scroll progress
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      setScroll((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100 || 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cursor
  useEffect(() => {
    const onMove = e => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove);
    let raf;
    const lerp = (a, b, t) => a + (b - a) * t;
    function animRing() {
      ringPos.current.x = lerp(ringPos.current.x, cursor.x || 0, .12);
      ringPos.current.y = lerp(ringPos.current.y, cursor.y || 0, .12);
      setRing({ ...ringPos.current });
      raf = requestAnimationFrame(animRing);
    }
    raf = requestAnimationFrame(animRing);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  const navigate = useCallback((r) => {
    setRoute(r);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const PAGE_MAP = { home: <HomePage navigate={navigate} />, about: <AboutPage />, skills: <SkillsPage />, projects: <ProjectsPage />, hackathons: <HackathonsPage />, achievements: <AchievementsPage />, certifications: <CertificationsPage />, contact: <ContactPage /> };

  return (
    <>
      <style>{css}</style>
      <div className="portfolio-root">
        {/* Loader */}
        <div className={`loader ${loaded ? "done" : ""}`}>
          <div className="loader-logo">AD</div>
          <div className="loader-bar"><div className="loader-fill" style={{ width: `${loadPct}%` }} /></div>
          <div className="loader-text">Initializing... {loadPct}%</div>
        </div>

        {/* Custom cursor */}
        <div className="cursor" style={{ left: cursor.x, top: cursor.y }} />
        <div className="cursor-ring" style={{ left: ring.x, top: ring.y }} />

        {/* Scroll progress */}
        <div className="scroll-progress" style={{ width: `${scroll}%` }} />

        {/* Particles */}
        <Particles />

        {/* Nav */}
        <nav className="nav">
          <div className="nav-logo" onClick={() => navigate("home")}>AD</div>
          <div className="nav-links">
            {NAV_ITEMS.map(n => (
              <div key={n.id} className={`nav-link ${route === n.id ? "active" : ""}`} onClick={() => navigate(n.id)}>{n.label}</div>
            ))}
          </div>
        </nav>

        {/* Page content */}
        <div key={route} style={{ animation: "fadeIn .4s ease" }}>
          {PAGE_MAP[route]}
        </div>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-logo">AD</div>
          <div className="footer-sub">Full Stack Developer · AI-Powered Problem Solver</div>
          <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap", fontSize: ".8rem", color: "var(--text3)", margin: ".75rem 0" }}>
            {NAV_ITEMS.map(n => <span key={n.id} style={{ cursor: "pointer", transition: "color .2s" }} onClick={() => navigate(n.id)} onMouseOver={e => e.target.style.color = "var(--red)"} onMouseOut={e => e.target.style.color = ""}>{n.label}</span>)}
          </div>
          <div className="footer-copy">© {new Date().getFullYear()} Aditya Dorkhande. Designed &amp; Developed with ❤️ &amp; Code.</div>
        </footer>

        {/* Mobile bottom nav */}
        <nav className="bottom-nav">
          <div className="bottom-nav-inner">
            {NAV_ITEMS.map(n => (
              <div key={n.id} className={`bottom-nav-item ${route === n.id ? "active" : ""}`} onClick={() => navigate(n.id)}>
                <div className="bn-icon">{n.icon}</div>
                <div className="bn-label">{n.label}</div>
              </div>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
