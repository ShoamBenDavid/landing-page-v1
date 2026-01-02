import Button from './AppButton';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Get More Done with whitepace
          </h1>
          <p className="hero-text">
            Project management software that enables your teams to collaborate, plan, analyze and manage everyday tasks
          </p>
          <Button>Try Whitepace Free</Button>
        </div>
        <div className="hero-image">
          <div className="hero-placeholder" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

