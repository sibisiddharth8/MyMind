interface LoaderProps {
  space?: boolean;
  text?: string;
}

export default function Loader({ space = true, text }: LoaderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3.5 ${
        space ? 'min-h-screen' : 'py-10'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="relative h-16 w-16 flex items-center justify-center">
        <div className="absolute inset-2 rounded-full bg-blue-500/10 blur-md" aria-hidden="true" />

        <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
          <defs>
            <linearGradient id="mm-portfolio-loader-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>

          <circle
            cx="32"
            cy="32"
            r="28"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            className="mm-orbit-reverse"
          />

          <circle
            cx="32"
            cy="32"
            r="23"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="2.5"
          />
          <circle
            cx="32"
            cy="32"
            r="23"
            fill="none"
            stroke="url(#mm-portfolio-loader-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="52 96"
            className="mm-orbit"
          />

          <g className="mm-cube-pulse">
            <path
              d="M32 20.5L42 26.25V37.75L32 43.5L22 37.75V26.25L32 20.5Z"
              fill="#eff6ff"
              stroke="url(#mm-portfolio-loader-grad)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M22 26.25L32 32L42 26.25M32 32V43.5"
              fill="none"
              stroke="url(#mm-portfolio-loader-grad)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      {text ? (
        <div className="flex items-center gap-1.5">
          <p className="text-sm font-medium tracking-tight text-slate-600">{text}</p>
          <span className="inline-flex items-center gap-0.5 pt-0.5" aria-hidden="true">
            <span className="mm-dot h-1 w-1 rounded-full bg-blue-600" style={{ animationDelay: '0ms' }} />
            <span className="mm-dot h-1 w-1 rounded-full bg-blue-500" style={{ animationDelay: '150ms' }} />
            <span className="mm-dot h-1 w-1 rounded-full bg-sky-500" style={{ animationDelay: '300ms' }} />
          </span>
        </div>
      ) : (
        <span className="sr-only">Loading...</span>
      )}
    </div>
  );
}
