import Button from './AppButton';
import './CTASection.css';

const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <h2 className="cta-title">Try Whitepace today</h2>
        <p className="cta-description">
          Get started for free. Add your whole team as your needs grow.
        </p>
        <Button className="cta-button">Try Whitepace Free</Button>
        <p className="cta-platform-text">Get started on your favorite platform</p>
        <div className="cta-platforms">
          <div className="platform-icon">🍎</div>
          <div className="platform-icon">🪟</div>
          <div className="platform-icon">🤖</div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;


