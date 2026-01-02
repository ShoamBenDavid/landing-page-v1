import './Sponsors.css';

const SPONSORS = ['Apple', 'Microsoft', 'Slack', 'Google'] as const;

const Sponsors = () => {
  const sponsors = SPONSORS;

  return (
    <section className="sponsors-section">
      <div className="sponsors-container">
        <h2 className="sponsors-title">
          Our <span className="highlight">sponsors</span>
        </h2>
        <div className="sponsors-logos">
          {sponsors.map((sponsor) => (
            <div key={sponsor} className="sponsor-logo">
              {sponsor}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sponsors;

