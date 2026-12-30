interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#10152B]';
  const ringBg = variant === 'light' ? '#6335F5' : '#6335F5';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="18" cy="18" r="18" fill={ringBg} />
        <path
          d="M9.5 22.8C12.2 26.1 17.8 27.6 22.8 25.1C25.3 23.9 27.2 21.8 28.2 19.3"
          stroke="#F5B84B"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M25.6 11.4L19.1 14.3L12.6 11.8L10.9 12.9L16.1 16.5L12.9 18.8L10.4 18.3L9.4 19.1L12.5 21.1L14.5 24.2L15.4 23.2L14.9 20.7L17.4 17.8L20.9 23.1L22.1 21.5L19.8 15.1L26.2 12.4C26.9 12.1 27.1 11.5 26.8 11.1C26.5 10.8 26.1 11.1 25.6 11.4Z"
          fill="#FFFFFF"
        />
      </svg>
      <span
        className={`font-display text-[1.2rem] font-bold tracking-[-0.025em] ${textColor}`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Triplonia
      </span>
    </span>
  );
}
