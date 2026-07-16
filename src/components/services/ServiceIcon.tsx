import type { Service } from "@/types/site";

type ServiceIconProps = {
  name: Service["icon"];
};

export function ServiceIcon({ name }: ServiceIconProps) {
  const commonProps = {
    "aria-hidden": true,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.5,
    viewBox: "0 0 48 48",
  };

  switch (name) {
    case "flat":
      return (
        <svg {...commonProps}>
          <rect x="8" y="10" width="32" height="28" rx="2" />
          <path d="M14 18h20M14 23h20M14 28h20M14 33h13" />
          <path d="m17 14 3-3m7 3 3-3" />
        </svg>
      );
    case "raised":
      return (
        <svg {...commonProps}>
          <path d="m8 31 16 8 16-8-16-8-16 8Z" />
          <path d="m8 25 16 8 16-8M8 19l16 8 16-8-16-8-16 8Z" />
        </svg>
      );
    case "patch":
      return (
        <svg {...commonProps}>
          <path d="M24 7 38 12v11c0 9-5.8 15.2-14 18-8.2-2.8-14-9-14-18V12l14-5Z" />
          <path d="m17 24 4.5 4.5L31 19" />
          <path d="M14 14.5 24 11l10 3.5" />
        </svg>
      );
    case "flag":
      return (
        <svg {...commonProps}>
          <path d="M12 42V7" />
          <path d="M12 9c9-5 15 5 25 0v21c-10 5-16-5-25 0" />
          <path d="M8 42h8" />
        </svg>
      );
    case "merch":
      return (
        <svg {...commonProps}>
          <path d="m17 10-9 5 5 9 5-3v19h20V21l5 3 5-9-9-5c-2 4-5 6-11 6s-9-2-11-6Z" />
          <path d="M21 10c1 2 3.3 3 7 3s6-1 7-3" />
        </svg>
      );
    case "keychain":
      return (
        <svg {...commonProps}>
          <circle cx="17" cy="15" r="7" />
          <circle cx="17" cy="15" r="3" />
          <path d="m21.5 20.5 15 15-6 6-15-15" />
          <path d="m25 24 4-4 11 11-4 4" />
        </svg>
      );
  }
}
