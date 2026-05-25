/**
 * Inline SVG brand icons for social platforms.
 * lucide-react v1+ removed brand-name icons, so we ship our own.
 */
import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

export function Instagram(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function Facebook(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99h-2.54V12h2.54V9.79c0-2.51 1.49-3.9 3.78-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

export function Youtube(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.5 6.5a3 3 0 0 0-2.1-2.12C19.5 4 12 4 12 4s-7.5 0-9.4.38A3 3 0 0 0 .5 6.5C.12 8.4.12 12 .12 12s0 3.6.38 5.5A3 3 0 0 0 2.6 19.62C4.5 20 12 20 12 20s7.5 0 9.4-.38a3 3 0 0 0 2.1-2.12c.38-1.9.38-5.5.38-5.5s0-3.6-.38-5.5ZM9.75 15.5v-7l6.5 3.5-6.5 3.5Z" />
    </svg>
  );
}

export function Twitter(props: Props) {
  // X / Twitter logo
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2H21.5l-7.5 8.57L23 22h-6.83l-5.34-6.99L4.66 22H1.4l8-9.14L1 2h6.99l4.83 6.39L18.244 2Zm-1.196 18h1.86L7.05 4H5.06l11.988 16Z" />
    </svg>
  );
}
