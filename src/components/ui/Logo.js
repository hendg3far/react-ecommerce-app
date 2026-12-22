function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#4f46e5" />

        <path
          d="M9 12h14l-1 11a2 2 0 0 1-2 1.8h-8a2 2 0 0 1-2-1.8L9 12z"
          fill="#fff"
        />
        <path
          d="M12.5 12v-1a3.5 3.5 0 0 1 7 0v1"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M13 17.5c1.5 1.6 4.5 1.6 6 0"
          fill="none"
          stroke="#4f46e5"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <span className="font-condensed text-2xl font-bold tracking-tight">
        Shop<span className="text-indigo-600">App</span>
      </span>
    </span>
  );
}

export default Logo;
