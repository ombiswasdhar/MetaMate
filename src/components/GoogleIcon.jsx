import React from 'react';

/**
 * Google Material Symbols component
 * Renders authentic, ultra-minimal Google Material Symbols (Rounded & Outlined)
 * Supports weight (100-700), fill (0 or 1), optical size, and color.
 */
export default function GoogleIcon({ 
  name, 
  size = 20, 
  className = '', 
  filled = false,
  weight = 350,
  style = {}
}) {
  return (
    <span
      className={`material-symbols-rounded select-none shrink-0 inline-flex items-center justify-center ${className}`}
      style={{
        fontSize: typeof size === 'number' ? `${size}px` : size,
        width: typeof size === 'number' ? `${size}px` : size,
        height: typeof size === 'number' ? `${size}px` : size,
        lineHeight: 1,
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${typeof size === 'number' ? Math.min(Math.max(size, 20), 48) : 24}`,
        verticalAlign: 'middle',
        ...style
      }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}

