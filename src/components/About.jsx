const About = ({ isVisible }) => {
  return (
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
  )
}

export default About