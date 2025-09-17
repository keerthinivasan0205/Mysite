const Projects = ({ isVisible, projects }) => {
  return (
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
  )
}

export default Projects