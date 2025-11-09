import { SVGProps } from "react";

const CombIcon = (props: SVGProps<SVGSVGElement>) => {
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
      <rect x="3" y="3" width="18" height="5" rx="1" />
      <line x1="6" y1="8" x2="6" y2="21" />
      <line x1="9" y1="8" x2="9" y2="18" />
      <line x1="12" y1="8" x2="12" y2="21" />
      <line x1="15" y1="8" x2="15" y2="18" />
      <line x1="18" y1="8" x2="18" y2="21" />
    </svg>
  );
};

export default CombIcon;
