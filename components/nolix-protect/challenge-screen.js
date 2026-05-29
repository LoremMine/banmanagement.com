import PropTypes from 'prop-types'

export const ChallengeScreen = ({ status, progress }) => {
  return (
    <div className="nolix-protect-overlay">
      <div className="nolix-protect-container">
        <div className="nolix-protect-shield">
          <svg
            viewBox="0 0 64 64"
            width="80"
            height="80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M32 4L8 16v16c0 14.4 10.24 27.84 24 32 13.76-4.16 24-17.6 24-32V16L32 4z"
              fill="url(#shield-gradient)"
              stroke="#3b82f6"
              strokeWidth="2"
            />
            <path
              d="M28 33l-4-4-2 2 6 6 12-12-2-2-10 10z"
              fill="#fff"
              className={status === 'verified' ? 'nolix-check-visible' : 'nolix-check-hidden'}
            />
            <defs>
              <linearGradient id="shield-gradient" x1="8" y1="4" x2="56" y2="52" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1e3a5f" />
                <stop offset="1" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
          </svg>
          {status === 'checking' && <div className="nolix-shield-pulse" />}
        </div>

        <h1 className="nolix-protect-title">NolixProtect</h1>

        <div className="nolix-protect-status">
          {status === 'checking' && (
            <>
              <div className="nolix-spinner" />
              <p className="nolix-status-text">Checking your browser...</p>
              <p className="nolix-status-sub">This process is automatic. Your browser will redirect shortly.</p>
            </>
          )}
          {status === 'verified' && (
            <>
              <p className="nolix-status-text nolix-status-success">Verification complete</p>
              <p className="nolix-status-sub">Redirecting...</p>
            </>
          )}
        </div>

        <div className="nolix-progress-bar">
          <div
            className="nolix-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="nolix-protect-info">
          <div className="nolix-info-row">
            <span className="nolix-info-label">Ray ID:</span>
            <span className="nolix-info-value" id="nolix-ray-id" />
          </div>
          <div className="nolix-info-row">
            <span className="nolix-info-label">Your IP:</span>
            <span className="nolix-info-value">Protected</span>
          </div>
        </div>

        <div className="nolix-protect-footer">
          <p>DDoS protection by <strong>NolixProtect</strong></p>
        </div>
      </div>
    </div>
  )
}

ChallengeScreen.propTypes = {
  status: PropTypes.oneOf(['checking', 'verified']).isRequired,
  progress: PropTypes.number.isRequired
}
