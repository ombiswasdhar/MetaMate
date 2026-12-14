import React from 'react';

/**
 * Authentic, official brand vector icons for social & messaging platforms:
 * LinkedIn, Instagram, Facebook, X (Twitter), WhatsApp, YouTube, Telegram, Gmail/Email
 * 
 * Each component renders the exact official brand colors, logos, and proportions.
 */

export function LinkedInIcon({ size = 20, className = '', badge = true }) {
  if (!badge) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="#0A66C2" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.37 9.74v-8.37H5.09v8.37z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4.5" fill="#0A66C2" />
      <path d="M6.94 5a1.5 1.5 0 1 1-1.5-1.5A1.5 1.5 0 0 1 6.94 5zM4 7h2.88V19H4zm4.8 0h2.76v1.64h.04a3.03 3.03 0 0 1 2.73-1.5c2.92 0 3.46 1.92 3.46 4.42V19h-2.88v-4.88c0-1.16-.02-2.66-1.62-2.66-1.62 0-1.87 1.27-1.87 2.58V19H8.8z" fill="#FFFFFF" />
    </svg>
  );
}

export function InstagramIcon({ size = 20, className = '' }) {
  const id = `ig-grad-${Math.random().toString(36).substring(2, 9)}`;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={id} cx="20%" cy="100%" r="130%">
          <stop offset="0%" stopColor="#ffda77" />
          <stop offset="10%" stopColor="#fca939" />
          <stop offset="45%" stopColor="#f32f62" />
          <stop offset="70%" stopColor="#bb2497" />
          <stop offset="100%" stopColor="#405de6" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill={`url(#${id})`} />
      <rect x="5" y="5" width="14" height="14" rx="4" stroke="#FFFFFF" strokeWidth="1.75" fill="none" />
      <circle cx="12" cy="12" r="3.3" stroke="#FFFFFF" strokeWidth="1.75" fill="none" />
      <circle cx="15.8" cy="8.2" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}

export function FacebookIcon({ size = 20, className = '', badge = true }) {
  if (!badge) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path d="M14.6 12h-2.4v8.5H8.7V12H7.2V9.1h1.5V7c0-2.2 1.3-3.5 3.4-3.5 1 0 1.9.1 2.2.1v2.5h-1.3c-1.1 0-1.3.5-1.3 1.3v1.7h2.7l-.4 2.9z" fill="#FFFFFF" />
    </svg>
  );
}

export function TwitterXIcon({ size = 20, className = '', badge = true }) {
  if (!badge) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="#000000" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="5" fill="#000000" />
      <path d="M16.99 5.5h2.57l-5.61 6.42 6.6 8.58h-5.17l-4.05-5.3-4.64 5.3H4.12l6-6.86L3.8 5.5h5.3l3.66 4.83 4.23-4.83zm-.9 12.56h1.42L8.01 6.92H6.48l9.61 11.14z" fill="#FFFFFF" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 20, className = '', badge = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="12" fill="#25D366" />
      <path d="M12.01 4C7.58 4 4 7.58 4 12.01c0 1.52.43 2.94 1.17 4.16L4.1 19.9l3.86-1.01a7.97 7.97 0 0 0 4.05 1.12h.01c4.43 0 8.01-3.58 8.01-8.01 0-2.14-.83-4.15-2.35-5.67A7.95 7.95 0 0 0 12.01 4zm4.66 11.35c-.2.55-1.14 1.06-1.57 1.13-.39.06-.9.09-2.9-.74-2.55-1.06-4.21-3.65-4.34-3.82-.12-.17-1.04-1.38-1.04-2.63 0-1.25.66-1.87.89-2.13.23-.25.51-.32.68-.32.17 0 .34 0 .49.01.16.01.37-.06.57.44.21.51.72 1.76.78 1.89.06.13.11.28.02.45-.09.17-.13.28-.25.43-.13.15-.27.33-.38.45-.13.13-.26.27-.11.52.15.26.84 1.39 1.81 2.25 1.24 1.11 2.29 1.45 2.61 1.61.32.16.51.14.7-.08.19-.22.82-.96 1.05-1.29.22-.33.44-.28.74-.17.3.11 1.91.9 2.24 1.06.33.16.55.25.63.39.08.14.08.81-.11 1.36z" fill="#FFFFFF" />
    </svg>
  );
}

export function YouTubeIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.26 5 12 5 12 5s-6.26 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19 26.3 26.3 0 0 0 2 12c0 1.63.14 3.2.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.74 19 12 19 12 19s6.26 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C21.86 15.2 22 13.63 22 12c0-1.63-.14-3.2-.42-4.81z" fill="#FF0000" />
      <path d="M10 15l5.5-3L10 9v6z" fill="#FFFFFF" />
    </svg>
  );
}

export function TelegramIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="12" fill="#229ED9" />
      <path d="M5.3 11.6l11.4-4.4c.5-.2 1 .1.8.8l-1.9 9.1c-.1.6-.5.8-1 .5l-3-2.2-1.4 1.4c-.2.2-.4.3-.6.3l.2-3 5.5-5c.2-.2 0-.3-.3-.1l-6.8 4.3-2.9-.9c-.6-.2-.6-.6.1-.9z" fill="#FFFFFF" />
    </svg>
  );
}

export function EmailBrandIcon({ size = 20, className = '', badge = true }) {
  if (!badge) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="#EA4335" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="5" fill="#EA4335" />
      <path d="M4.5 7A1.5 1.5 0 0 1 6 5.5h12A1.5 1.5 0 0 1 19.5 7v10a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 17V7zm1.8.5l5.7 4.1 5.7-4.1H6.3zm11.7 1.25l-5.5 3.96a.86.86 0 0 1-1 0L6 8.75V17h12V8.75z" fill="#FFFFFF" />
    </svg>
  );
}

export function BlueTick({ size = 20, className = '', color = '#2563eb' }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={`shrink-0 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="12" fill={color} />
      <path 
        d="M7 12.2l3.3 3.3 6.7-6.7" 
        stroke="#ffffff" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}

