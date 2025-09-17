const Skills = ({ isVisible, skills }) => {
  return (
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
  )
}

export default Skills