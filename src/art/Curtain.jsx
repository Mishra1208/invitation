// Little satin curtain that lifts off each map.
export const Curtain = () => (
  <div className="curtain pointer-events-none absolute inset-0" aria-hidden="true">
    <svg viewBox="0 0 300 400" preserveAspectRatio="none" className="h-full w-full">
      <defs><linearGradient id="fold" spreadMethod="repeat" gradientUnits="userSpaceOnUse" x1="0" x2="50" y1="0" y2="0"><stop offset="0" stopColor="#e9a3c0" /><stop offset=".5" stopColor="#fbdde8" /><stop offset="1" stopColor="#dd8fb2" /></linearGradient></defs>
      <path d="M0 0H300V372q-15 24 -30 0t-30 0t-30 0t-30 0t-30 0t-30 0t-30 0t-30 0t-30 0t-30 0Z" fill="url(#fold)" />
      <path d="M0 350H300V372q-15 24 -30 0t-30 0t-30 0t-30 0t-30 0t-30 0t-30 0t-30 0t-30 0t-30 0Z" fill="#f2b63c" />
    </svg>
  </div>
)
