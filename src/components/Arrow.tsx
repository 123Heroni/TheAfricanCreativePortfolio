type ArrowProps = {
  direction?: 'right' | 'left';
};

export function Arrow({ direction = 'right' }: ArrowProps) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
      style={direction === 'left' ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}
