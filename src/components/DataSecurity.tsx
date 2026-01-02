import Button from './AppButton';
import SecurityGraphic from './SecurityGraphic';
import './DataSecurity.css';

const DataSecurity = () => {
  return (
    <section className="data-security-section">
      <div className="data-security-container">
        <div className="data-security-content">
          <h2 className="data-security-title">
            100% your <span className="highlight">data</span>
          </h2>
          <p className="data-security-description">
            The app is simple, and it's free. You can keep it as long as you like. We won't access your files. When it comes to data security, sometimes what you don't do is just as important as what you do.
          </p>
          <Button>Learn More</Button>
        </div>
        <div className="data-security-graphic">
          <SecurityGraphic />
        </div>
      </div>
    </section>
  );
};

export default DataSecurity;


