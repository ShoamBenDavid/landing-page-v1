import Button from './AppButton';
import AppsGraphic from './AppsGraphic';
import './AppsIntegration.css';

const AppsIntegration = () => {
  return (
    <section className="apps-integration-section">
      <div className="apps-integration-container">
        <div className="apps-integration-graphic">
          <AppsGraphic />
        </div>
        <div className="apps-integration-content">
          <h2 className="apps-integration-title">
            Work with Your Favorite Apps Using whitepace
          </h2>
          <p className="apps-integration-description">
            Whitepace seamlessly integrates with the apps you already use every day to get work done faster and more efficiently. Connect with over 100+ popular tools.
          </p>
          <Button>Learn More</Button>
        </div>
      </div>
    </section>
  );
};

export default AppsIntegration;


