import { useEffect, useRef, useState } from 'react';
import BackgroundAnimation from './BackgroundAnimation';
import './App.css';

const ScrollReveal = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${isVisible ? 'active' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

function App() {
  // Pulling directly from your local public/images/ folder
  // Change .png to .jpg or .svg if your files are different!
  const skills = [
    { name: 'HTML', url: '/images/HTML.png' },
    { name: 'CSS', url: '/images/css.webp' },
    { name: 'React', url: '/images/react.png' },
    { name: 'JS', url: '/images/JS.png' },
    { name: 'JSON', url: '/images/JSON.png' },
    { name: 'N8N', url: '/images/N8N.jpg' },
    { name: 'Git', url: '/images/git.png' },
    { name: 'Android Studio', url: '/images/android studio.webp' }
  ];

  return (
    <div className="portfolio-container">
      <BackgroundAnimation />

      <nav className="navbar">
        <h1 className="logo">Ahir <span>Neel</span></h1>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#expertise">Expertise</a></li>
          <li><a href="#projects">Projects</a></li>
        </ul>
      </nav>

      <header className="hero">
        <div className="hero-layout">
          {/* Left Side: Professional Description */}
          <div className="hero-content">
            <ScrollReveal delay={100}>
              <h2 className="greeting">Hello, I'm Ahir Neel</h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <h1 className="headline">Building Digital Ecosystems.</h1>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <p className="sub-headline">
                BCA Student | Full-Stack Developer | AI Enthusiast
              </p>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="cta-buttons">
                <a href="#projects" className="btn primary">View My Work</a>
                <a href="#contact" className="btn secondary">Hire Me</a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Side: 3-Layer Orbital System */}
          <div className="hero-image-container">
            <ScrollReveal delay={500}>
              <div className="orbital-wrapper">
                
                {/* Layer 3 (Outer): Skills - Spinning Left */}
                <div className="orbit-ring outer">
                  {skills.map((skill, index) => (
                    <div className="orbit-item" style={{ '--angle': `${index * 45}deg` }} key={skill.name}>
                      <div className="counter-spin">
                        <div className="inner-icon skill-icon" title={skill.name}>
                          <img src={skill.url} alt={skill.name} className="tech-logo" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Layer 2 (Middle): Socials - Spinning Right */}
                <div className="orbit-ring middle">
                  <div className="orbit-item" style={{ '--angle': '0deg' }}>
                    <div className="counter-spin">
                      <a href="https://github.com/Neel578" target="_blank" rel="noreferrer" className="inner-icon social-icon" title="GitHub">
                        <img src="/images/github.webp" alt="GitHub" className="tech-logo" />
                      </a>
                    </div>
                  </div>
                  <div className="orbit-item" style={{ '--angle': '120deg' }}>
                    <div className="counter-spin">
                      <a href="mailto:ahirneel273@gmail.com" className="inner-icon social-icon" title="Email">
                        <img src="/images/mail.webp" alt="Email" className="tech-logo" />
                      </a>
                    </div>
                  </div>
                  <div className="orbit-item" style={{ '--angle': '240deg' }}>
                    <div className="counter-spin">
                      <a href="https://www.linkedin.com/in/neel-ahir-b58505326/" target="_blank" rel="noreferrer" className="inner-icon social-icon" title="LinkedIn">
                        <img src="/images/linkdin.png" alt="LinkedIn" className="tech-logo" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Layer 1 (Center): Profile Picture - Stable */}
                <div className="profile-center"></div>

              </div>
            </ScrollReveal>
          </div>
        </div>
      </header>

      <section id="expertise" className="expertise-section">
        <ScrollReveal>
          <h2 className="section-title">My Roles & Expertise</h2>
        </ScrollReveal>
        
        <div className="cards-grid">
          <ScrollReveal>
            <div className="card">
              <div className="icon">💻</div>
              <h3>CS Engineer</h3>
              <p>Architecting scalable solutions with React, MongoDB, Java, and Python. Focused on clean code and system design.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="card">
              <div className="icon">🚀</div>
              <h3>Independent Freelancer</h3>
              <p>Delivering end-to-end web applications and AI workflows (like n8n agents) tailored to client business needs.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="card">
              <div className="icon">🤝</div>
              <h3>Collaborator & Leader</h3>
              <p>Combining technical execution with strategic vision. Adept at managing projects, digital marketing, and team communication.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="projects" className="projects-section">
        <ScrollReveal>
          <h2 className="section-title">Featured Projects</h2>
        </ScrollReveal>

        <div className="projects-grid">
          <ScrollReveal>
            <div className="project-card">
              <div className="project-image evo-life"></div>
              <div className="project-info">
                <h3>EvoLife Tracker</h3>
                <p>A full-stack productivity web application designed to track life growth and daily habits.</p>
                <span className="tag">React</span>
                <span className="tag">Vercel</span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="project-card">
              <div className="project-image auto-verse"></div>
              <div className="project-info">
                <h3>AutoVerse AI</h3>
                <p>An automated content generation pipeline utilizing generative AI and prompt engineering.</p>
                <span className="tag">Python</span>
                <span className="tag">AI Workflows</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <footer id="contact" className="footer">
        <ScrollReveal>
          <h2>Let's build something extraordinary.</h2>
          <p>Currently open for new opportunities and freelance collaborations.</p>
          <a href="mailto:ahirneel273@gmail.com" className="btn primary">Get In Touch</a>
        </ScrollReveal>
      </footer>
    </div>
  );
}

export default App;