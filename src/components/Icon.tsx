import type { ReactNode } from 'react';
type IconName = 'arrow' | 'back' | 'close' | 'grid' | 'list' | 'code' | 'user' | 'briefcase' | 'external' | 'sound';
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <path d="M4 12h15M13 5l7 7-7 7" />,
    back: <path d="M20 12H5m6-7-7 7 7 7" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    grid: <><rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><rect x="14" y="14" width="6" height="6" /></>,
    list: <path d="M8 6h12M8 12h12M8 18h12M3 6h1M3 12h1M3 18h1" />,
    code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" />,
    user: <><circle cx="12" cy="7" r="4" /><path d="M4 22v-3a8 8 0 0 1 16 0v3" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="14" rx="1" /><path d="M8 7V3h8v4M3 12l9 4 9-4M12 13v5" /></>,
    external: <path d="M14 3h7v7m0-7L10 14M10 4H4v16h16v-6" />,
    sound: <path d="m11 4-6 5H2v6h3l6 5ZM16 9l6 6m0-6-6 6" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
