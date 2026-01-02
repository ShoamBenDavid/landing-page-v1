import { useState, useEffect, useRef } from 'react';

interface Link {
  href: string;
  label: string;
}

interface NavLinksProps {
  links?: Link[];
}

export default function NavLinks({ links = [] }: NavLinksProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const handleDropdownToggle = (href: string) => {
    setOpenDropdown(openDropdown === href ? null : href);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      Object.keys(dropdownRefs.current).forEach((href) => {
        const ref = dropdownRefs.current[href];
        if (ref && !ref.contains(event.target as Node)) {
          setOpenDropdown((prev) => (prev === href ? null : prev));
        }
      });
    };

    if (openDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdown]);

  return (
    <nav className="navbar-links">
      {links.map((link) => (
        <div
          key={link.href}
          className="navbar-dropdown"
          ref={(el) => {
            dropdownRefs.current[link.href] = el;
          }}
        >
          <button
            className="navbar-link dropdown-btn"
            onClick={() => handleDropdownToggle(link.href)}
          >
            {link.label}
            <span className={`dropdown-arrow ${openDropdown === link.href ? 'open' : ''}`}>▼</span>
          </button>
          {openDropdown === link.href && (
            <div className="dropdown-menu">
              <a href={link.href} className="dropdown-item">
                {link.label} Option 1
              </a>
              <a href={link.href} className="dropdown-item">
                {link.label} Option 2
              </a>
              <a href={link.href} className="dropdown-item">
                {link.label} Option 3
              </a>
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}
