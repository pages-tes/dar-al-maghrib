import React from 'react';
import './Button.css';

export function Button({
  children,
  variant = 'gold',
  size = 'md',
  type = 'button',
  className = '',
  onClick,
  href,
  ...rest
}) {
  const classes = `dz-btn dz-btn--${variant} dz-btn--${size} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
