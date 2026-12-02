import React from 'react';

interface LineLogoIconProps {
  className?: string;
}

export default function LineLogoIcon({ className = 'w-6 h-6' }: LineLogoIconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={`${className} shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.18)]`}
    >
      {/* Iconic White LINE Speech Bubble */}
      <path
        d="M20 4.5 C10.6 4.5 3 10.6 3 18.1 C3 22.7 5.8 26.8 10.3 29.2 C10.8 29.5 11.1 30.1 11 30.7 L10.3 34.6 C10.1 35.6 11.1 36.3 12 35.8 L17 32.9 C17.5 32.6 18.1 32.5 18.7 32.5 C19.1 32.6 19.6 32.6 20 32.6 C29.4 32.6 37 26.5 37 19 C37 10.6 29.4 4.5 20 4.5 Z"
        fill="#ffffff"
      />
      {/* Centered Crisp Geometric "LINE" Wordmark */}
      <g fill="#06C755">
        {/* L */}
        <path d="M8.4 14.5 h2 v6.1 h3.2 v1.8 h-5.2 z" />
        {/* I */}
        <path d="M15.0 14.5 h2 v7.9 h-2 z" />
        {/* N */}
        <path d="M18.5 14.5 h1.9 l3.1 4.5 v-4.5 h1.9 v7.9 h-1.9 l-3.1 -4.5 v4.5 h-1.9 z" />
        {/* E */}
        <path d="M26.9 14.5 h4.8 v1.7 h-2.9 v1.4 h2.7 v1.6 h-2.7 v1.5 h2.9 v1.7 h-4.8 z" />
      </g>
    </svg>
  );
}
