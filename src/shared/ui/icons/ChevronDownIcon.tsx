interface ChevronDownIconProps {
  className?: string;
  width?: number;
  height?: number;
}

export const ChevronDownIcon = ({ className, width = 16, height = 16 }: ChevronDownIconProps) => {
  return (
    <svg
      viewBox="0 0 24 24"
      width={width}
      height={height}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
};
