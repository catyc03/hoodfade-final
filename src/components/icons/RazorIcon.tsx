import { SVGProps } from "react";

const RazorIcon = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 12 L9 6 L18 15 L12 21 Z" />
      <line x1="9" y1="6" x2="12" y2="3" />
      <line x1="12" y1="3" x2="15" y2="6" />
      <line x1="15" y1="6" x2="18" y2="3" />
      <line x1="18" y1="3" x2="21" y2="6" />
      <line x1="21" y1="6" x2="18" y2="9" />
    </svg>
  );
};

export default RazorIcon;
