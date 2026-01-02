import Button from './AppButton';
import './FeatureSection.css';

interface FeatureSectionProps {
  title: string;
  highlightedWord: string;
  description: string;
  imageLeft?: boolean;
  darkBg?: boolean;
  graphic?: boolean;
  buttonText?: string;
}

const FeatureSection = ({
  title,
  highlightedWord,
  description,
  imageLeft = false,
  darkBg = false,
  graphic = false,
  buttonText = 'Learn More',
}: FeatureSectionProps) => {
  // Split title to highlight the specified word
  const titleParts = title.split(highlightedWord);
  const bgClass = darkBg ? 'feature-dark' : 'feature-light';
  const textClass = darkBg ? 'text-white' : 'text-dark';
  const imageClass = imageLeft ? 'feature-image' : 'feature-content';
  const contentClass = imageLeft ? 'feature-content' : 'feature-image';

  return (
    <section className={`feature-section ${bgClass}`}>
      <div className="feature-container">
        <div className={imageClass}>
          {graphic ? (
            <div className="feature-graphic" />
          ) : (
            <span className="feature-placeholder" />
          )}
        </div>
        <div className={contentClass}>
          <h2 className={`feature-title ${textClass}`}>
            {titleParts[0]}
            <span className="highlight">{highlightedWord}</span>
            {titleParts[1]}
          </h2>
          <p className={`feature-description ${textClass}`}>
            {description}
          </p>
          <Button className="feature-button">{buttonText}</Button>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;


