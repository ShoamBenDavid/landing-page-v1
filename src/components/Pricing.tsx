import Button from './AppButton';
import './Pricing.css';

interface Plan {
  name: string;
  price: string;
  features: string[];
  highlighted?: boolean;
  buttonText?: string;
}

const Pricing = () => {
  const plans: Plan[] = [
    {
      name: 'Free',
      price: '$0',
      features: [
        'Unlimited project',
        'Basic collaboration',
        '100 MB storage',
      ],
    },
    {
      name: 'Personal',
      price: '$11.99',
      features: [
        'Unlimited project',
        'Advanced collaboration',
        '10 GB storage',
        'Customise it to your needs',
      ],
      highlighted: true,
      buttonText: 'Get Started',
    },
    {
      name: 'Organization',
      price: '$49.99',
      features: [
        'Unlimited project',
        'Advanced collaboration',
        'Unlimited storage',
        'Customise it to your needs',
      ],
      buttonText: 'Get Started',
    },
  ];

  return (
    <section className="pricing-section">
      <div className="pricing-container">
        <div className="pricing-header">
          <h2 className="pricing-title">
            Choose <span className="highlight">Your Plan</span>
          </h2>
          <p className="pricing-description">
            Whether you're just getting started with rapid prototyping or you're a large organization,
            we have a plan that fits your needs.
          </p>
        </div>
        <div className="pricing-cards">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card${plan.highlighted ? ' pricing-card-highlighted' : ''}`}
            >
              <h3 className="pricing-card-title">{plan.name}</h3>
              <div className="pricing-card-price">{plan.price}</div>
              <ul className="pricing-card-features">
                {plan.features.map((feature, index) => (
                  <li key={index} className="pricing-card-feature">
                    <span className="checkmark">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              {plan.buttonText && (
                <Button className="pricing-card-button">{plan.buttonText}</Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

