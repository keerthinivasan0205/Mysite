const Loader = () => {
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

export default Loader