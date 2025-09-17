const Hero = ({ visitors }) => {
  return (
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
  )
}

export default Hero