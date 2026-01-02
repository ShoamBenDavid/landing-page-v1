import Button from './AppButton';
import './WorkEverywhere.css';

const WorkEverywhere = () => {
  return (
    <section className="work-everywhere-section">
      <div className="work-everywhere-container">
        <h2 className="work-everywhere-title">
          Your work, <span className="highlight">everywhere you are</span>
        </h2>
        <p className="work-everywhere-description">
          Access your notes from your computer, phone or tablet by synchronising with various services, including whitepace, Dropbox and OneDrive. The app is available on Windows, macOS, Linux, Android and iOS. A terminal app is also available!
        </p>
        <Button>Learn More</Button>
      </div>
    </section>
  );
};

export default WorkEverywhere;

