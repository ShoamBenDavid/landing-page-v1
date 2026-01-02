import './SecurityGraphic.css';

const SecurityGraphic = () => {
  return (
    <div className="security-graphic">
      <div className="security-center">
        <div className="security-logo">W</div>
      </div>
      <div className="security-icons">
        <div className="security-icon icon-key">🔑</div>
        <div className="security-icon icon-fingerprint">👆</div>
        <div className="security-icon icon-lock">🔒</div>
        <div className="security-icon icon-shield">🛡️</div>
      </div>
      <svg className="security-connections" viewBox="0 0 400 400">
        <line x1="200" y1="100" x2="200" y2="200" stroke="#043873" strokeWidth="2" strokeDasharray="4,4" opacity="0.3" />
        <line x1="300" y1="200" x2="200" y2="200" stroke="#043873" strokeWidth="2" strokeDasharray="4,4" opacity="0.3" />
        <line x1="200" y1="300" x2="200" y2="200" stroke="#043873" strokeWidth="2" strokeDasharray="4,4" opacity="0.3" />
        <line x1="100" y1="200" x2="200" y2="200" stroke="#043873" strokeWidth="2" strokeDasharray="4,4" opacity="0.3" />
      </svg>
    </div>
  );
};

export default SecurityGraphic;


