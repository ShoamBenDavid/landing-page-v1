import './AppsGraphic.css';

const APPS = ['📧', '📦', '💼', '📅', '☁️', '💬'] as const;

const AppsGraphic = () => {
  const apps = APPS;
  
  return (
    <div className="apps-graphic">
      <div className="apps-center">
        <div className="apps-logo">W</div>
      </div>
      <div className="apps-icons">
        {apps.map((app, index) => (
          <div key={index} className={`app-icon app-icon-${index + 1}`}>
            {app}
          </div>
        ))}
      </div>
      <svg className="apps-connections" viewBox="0 0 400 400">
        {apps.map((_, index) => {
          const angle = (index * 60) * (Math.PI / 180);
          const radius = 120;
          const x = 200 + radius * Math.cos(angle);
          const y = 200 + radius * Math.sin(angle);
          return (
            <line
              key={index}
              x1="200"
              y1="200"
              x2={x}
              y2={y}
              stroke="#4F9CF9"
              strokeWidth="2"
              strokeDasharray="4,4"
              opacity="0.4"
            />
          );
        })}
      </svg>
    </div>
  );
};

export default AppsGraphic;


