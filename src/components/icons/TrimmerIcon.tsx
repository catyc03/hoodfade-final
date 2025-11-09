import { SVGProps } from "react";

const TrimmerIcon = (props: SVGProps<SVGSVGElement>) => {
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
      <rect x="8" y="3" width="8" height="4" rx="1" />
      <line x1="8" y1="7" x2="8" y2="21" />
      <line x1="16" y1="7" x2="16" y2="21" />
      <line x1="10" y1="9" x2="10" y2="19" />
      <line x1="12" y1="9" x2="12" y2="19" />
      <line x1="14" y1="9" x2="14" y2="19" />
    </svg>
  );
};

export default TrimmerIcon;
