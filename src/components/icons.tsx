import type { SVGProps } from "react";

export function PersonaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <path d="M9 8h5" />
      <path d="M9 12h5" />
      <path d="M9 16h3" />
      <path d="M16 8v8" />
    </svg>
  );
}
