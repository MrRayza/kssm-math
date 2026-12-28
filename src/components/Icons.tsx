export type IconName =
  | 'home'
  | 'book'
  | 'pen'
  | 'formula'
  | 'chart'
  | 'trophy'
  | 'check'
  | 'fire'
  | 'refresh'
  | 'back'
  | 'close'
  | 'search'
  | 'bulb'
  | 'target';

const PATHS: Record<IconName, string> = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  book: 'M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM8 3v18M11 8h5M11 12h5',
  pen: 'M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17zM14 7l3 3',
  formula: 'M5 5h14M7 5c0 5 3 7 6 7M19 12 9 21M15 16h7',
  chart: 'M4 20h16M7 16v-5M12 16V6M17 16v-8',
  trophy: 'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M9 20h6M10 18h4v2h-4z',
  check: 'M5 12.5 9.5 17 19 7',
  fire: 'M12 22c4 0 7-2.8 7-6.5 0-2.7-1.6-4.8-3-6.2 0 1.7-1 3-2.3 3.5.4-3.2-1-6.2-3.7-8.8.3 2.6-.7 4.7-2 6-1.2 1.2-2 2.9-2 5.5C5 19.2 8 22 12 22z',
  refresh: 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7',
  back: 'M15 5 8 12l7 7',
  close: 'M6 6l12 12M18 6 6 18',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.5 16.5 21 21',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 11.5a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1z',
};

interface IconProps {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  filled?: boolean;
}

export function Icon({ name, size = 20, strokeWidth = 1.9, filled = false }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
