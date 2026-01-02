import Button from './AppButton';
import './Footer.css';

const PRODUCT_LINKS = ['Overview', 'Features', 'Solutions', 'Tutorials', 'Pricing', 'Releases'] as const;
const RESOURCES_LINKS = ['Blog', 'Newsletter', 'Events', 'Help Center', 'Tutorials', 'Support'] as const;
const COMPANY_LINKS = ['About Us', 'Careers', 'Contact Us', 'Partners', 'Media', 'News'] as const;

const Footer = () => {
  const productLinks = PRODUCT_LINKS;
  const resourcesLinks = RESOURCES_LINKS;
  const companyLinks = COMPANY_LINKS;

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-column footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">W</div>
              <span>whitepace</span>
            </div>
            <p className="footer-description">
              whitepace was created for the new ways we live and work. We make a better workspace around the world.
            </p>
          </div>
          
          <div className="footer-column">
            <h4 className="footer-heading">Product</h4>
            <ul className="footer-links">
              {productLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="footer-column">
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-links">
              {resourcesLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="footer-column">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="footer-column footer-cta">
            <h4 className="footer-heading">Try It Today</h4>
            <p className="footer-cta-text">
              Get started for free. Add your whole team as your needs grow.
            </p>
            <Button>Get Started</Button>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <select className="footer-language">
              <option>English</option>
            </select>
            <a href="#terms" className="footer-link">Terms & Conditions</a>
            <a href="#privacy" className="footer-link">Privacy Policy</a>
            <a href="#sitemap" className="footer-link">Sitemap</a>
          </div>
          <div className="footer-bottom-right">
            <div className="footer-social">
              <a href="#" className="social-icon">f</a>
              <a href="#" className="social-icon">t</a>
              <a href="#" className="social-icon">in</a>
              <a href="#" className="social-icon">ig</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


