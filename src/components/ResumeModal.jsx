const ResumeModal = ({ showResume, setShowResume }) => {
  if (!showResume) return null

  return (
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
  )
}

export default ResumeModal