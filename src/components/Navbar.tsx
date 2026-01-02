import Button from './AppButton';
import './navbar.css';
import NavLinks from './NavLinks';

const NAV_LINKS = ['Products', 'Solutions', 'Resources', 'Pricing'] as const;

const Navbar = () => {
  const navLinks = NAV_LINKS.map((link) => ({
    href: `#${link.toLowerCase()}`,
    label: link,
  }));

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <div className="navbar-logo-icon">
          <span>W</span>
        </div>
        <span className="navbar-logo-text">whitepace</span>
      </div>
      <div className="navbar-menu">
        <div className="navbar-links">
          <NavLinks links={navLinks} />
        </div>
        <div className="navbar-actions">
          <Button variant="secondary">Sign In</Button>
          <Button>Try Whitepace Free →</Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
