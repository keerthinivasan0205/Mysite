import { useState, useEffect } from 'react'
import './App.css'
import Navigation from './components/Navigation'

const App = () => {
  const [scrolled, setScrolled] = useState(false)
  const [visitors, setVisitors] = useState(0)
  const [isVisible, setIsVisible] = useState({})
  const [showResume, setShowResume] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isDark, setIsDark] = useState(false)



  useEffect(() => {
    const count = localStorage.getItem('visitorCount') || 0
    const newCount = parseInt(count) + 1
    localStorage.setItem('visitorCount', newCount)
    setVisitors(newCount)
    
    const savedTheme = localStorage.getItem('theme') === 'dark'
    setIsDark(savedTheme)
    
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)
    
    return () => clearTimeout(timer)
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    localStorage.setItem('theme', newTheme ? 'dark' : 'light')
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }))
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const projects = [
    { title: 'User Login System', tech: 'ReactJs • NodeJs • MongoDB', desc: 'Developed a secure login and signup system with account details stored in MongoDB', image: '/project1.jpg' },
    { title: 'Real Time Emotion Detection Using CNN', tech: 'Python • CNN • OpenCV', desc: 'Trained a CNN to detect facial emotions from grayscale images and deployed it for real-time video recognition', image: '/project2.jpg' },
    { title: 'Pixalyze – Intelligent Image Analysis App', tech: 'Azure Cognitive Services • Python • REST API', desc: 'Built an AI-powered app using Azure Computer Vision for object detection, tag extraction, and dense captioning', image: '/project 3.png' }
  ]

  const skills = [
    'JavaScript', 'ReactJs', 'NodeJs', 'MongoDB', 'Git', 'Figma', 'Java', 'Python'
  ]

  if (isLoading) {
    return (
      <div className="loader">
        <div className="loader-content">
          <div className="loader-logo">
            <img 
              src="/logo.png" 
              alt="Logo" 
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <span style={{display: 'none', fontSize: '4rem', fontWeight: '700'}}>KM</span>
          </div>
          <div className="loader-text">Portfolio</div>
          <div className="loader-bar">
            <div className="loader-progress"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`app ${isDark ? 'dark' : 'light'}`}>
      <Navigation isDark={isDark} toggleTheme={toggleTheme} />

      <main>
        <section className="hero">
          <div className="hero-bg">
            <div className="floating-shapes">
              {[...Array(6)].map((_, i) => (
                <div key={i} className={`shape shape-${i + 1}`}></div>
              ))}
            </div>
          </div>
          <div className="hero-content animate-fade-in">
            <div className="hero-avatar animate-bounce"></div>
            <h1 className="animate-slide-up typing-effect">
              <span>KEERTHINIVASAN M</span>
            </h1>
            <p className="animate-slide-up delay-1 gradient-text">Creative Web Developer skilled in building responsive, interactive, and user-friendly websites using modern technologies</p>
            <a href="#contact" className="cta animate-slide-up delay-2 pulse-glow">Let's Connect</a>
            <div className="visitor-counter animate-fade-in delay-3">
              <span className="counter-icon">👁️</span>
              Visitor #{visitors}
            </div>
          </div>
        </section>

        <section id="about" className={`about ${isVisible.about ? 'animate-in' : ''}`}>
          <div className="container">
            <div className="section-header">
              <h2>About Me</h2>
              <div className="section-line"></div>
            </div>
            <div className="about-content">
              <div className="about-text">
                <p>I'm a passionate Web Developer skilled in building responsive, interactive, and user-friendly web applications using modern technologies like React, JavaScript, HTML, and CSS. I focus on creating clean designs and efficient code to deliver seamless digital experiences.</p>
              </div>
              <div className="photo-frame">
                <img src="/Myphoto.png" alt="Profile Photo" />
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className={`skills ${isVisible.skills ? 'animate-in' : ''}`}>
          <div className="container">
            <div className="section-header">
              <h2>Skills & Technologies</h2>
              <div className="section-line"></div>
            </div>
            <div className="skills-simple">
              {skills.map((skill, i) => (
                <span key={i} className="skill-tag" style={{ animationDelay: `${i * 0.1}s` }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className={`work ${isVisible.work ? 'animate-in' : ''}`}>
          <div className="container">
            <div className="section-header">
              <h2>Featured Projects</h2>
              <div className="section-line"></div>
            </div>
            <div className="projects">
              {projects.map((project, i) => (
                <div key={i} className="project-card" style={{ animationDelay: `${i * 0.2}s` }}>
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                    <div className="project-overlay">
                      <button className="project-btn">View Project</button>
                    </div>
                  </div>
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p className="tech">{project.tech}</p>
                    <p className="project-desc">{project.desc}</p>
                    <div className="project-links">
                      <a href="#" className="project-link">Live Demo</a>
                      <a href="#" className="project-link">GitHub</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="resume" className={`resume ${isVisible.resume ? 'animate-in' : ''}`}>
          <div className="container">
            <div className="section-header">
              <h2>Resume</h2>
              <div className="section-line"></div>
            </div>
            <div className="resume-content">
              <div className="resume-actions">
                <button onClick={() => setShowResume(true)} className="resume-btn">View Resume</button>
                <a href="/resume.pdf" className="resume-btn outline" target="_blank">Download PDF</a>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className={`contact ${isVisible.contact ? 'animate-in' : ''}`}>
          <div className="container">
            <div className="section-header">
              <h2>Let's Work Together</h2>
              <div className="section-line"></div>
              <p className="section-subtitle">Ready to bring your ideas to life? Let's connect!</p>
            </div>
            <div className="contact-wrapper">
              <div className="contact-info">
                <div className="contact-card">
                  <div className="contact-icon">📧</div>
                  <h3>Email</h3>
                  <p>keerthinivasan252@gmail.com</p>
                  <a href="mailto:keerthinivasan252@gmail.com">Send Email</a>
                </div>
                <div className="contact-card">
                  <div className="contact-icon">📱</div>
                  <h3>Phone</h3>
                  <p>+91 9042499523</p>
                  <a href="tel:+919042499523">Call Now</a>
                </div>
                <div className="contact-card">
                  <div className="contact-icon">📍</div>
                  <h3>Location</h3>
                  <p>Coimbatore</p>
                  <span>Available for remote work</span>
                </div>
              </div>
              <div className="contact-form">
                <form className="form">
                  <div className="form-group">
                    <input type="text" placeholder="Your Name" className="form-input" />
                  </div>
                  <div className="form-group">
                    <input type="email" placeholder="Your Email" className="form-input" />
                  </div>
                  <div className="form-group">
                    <textarea placeholder="Your Message" className="form-textarea"></textarea>
                  </div>
                  <button type="submit" className="form-submit">Send Message</button>
                </form>
              </div>
            </div>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/keerthinivasan-m-981b892a0" target="_blank" rel="noopener noreferrer">
                <span className="social-icon">💼</span>
                LinkedIn
              </a>
              <a href="https://github.com/keerthinivasan0205" target="_blank" rel="noopener noreferrer">
                <span className="social-icon">🐙</span>
                GitHub
              </a>
              <a href="https://twitter.com/keerthinivasan" target="_blank" rel="noopener noreferrer">
                <span className="social-icon">🐦</span>
                Twitter
              </a>
            </div>
          </div>
        </section>
      </main>
      
      {showResume && (
        <div className="resume-modal" onClick={() => setShowResume(false)}>
          <div className="resume-viewer" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowResume(false)}>×</button>
            <iframe 
              src="/resume.pdf" 
              width="100%" 
              height="100%" 
              title="Resume"
              style={{ border: 'none' }}
            >
              <p>Your browser does not support PDFs. <a href="/resume.pdf">Download the PDF</a>.</p>
            </iframe>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
