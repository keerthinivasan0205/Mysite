const Resume = ({ isVisible, setShowResume }) => {
  return (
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
  )
}

export default Resume