import { type ReactNode } from 'react';
import './AppButton.css';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: () => void;
}

const Button = ({
  children,
  variant = 'primary',
  className = '',
  onClick,
}: ButtonProps) => {
  const baseClass = 'app-button';
  const variantClass = `${baseClass}-${variant}`;
  const combinedClass = className
    ? `${baseClass} ${variantClass} ${className}`.trim()
    : `${baseClass} ${variantClass}`;

  return (
    <button onClick={onClick} className={combinedClass}>
      {children}
    </button>
  );
};

export default Button;
