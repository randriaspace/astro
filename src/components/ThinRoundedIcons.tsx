import { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const baseProps: Pick<
  SVGProps<SVGSVGElement>,
  'viewBox' | 'fill' | 'stroke' | 'strokeWidth' | 'strokeLinecap' | 'strokeLinejoin'
> = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.35,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

/** Flaticon UI Thin Rounded style: graduation cap (fi-tr-graduation-cap) */
export function ThinRoundedGraduationCap(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <path d="M2.75 9.25L12 5l9.25 4.25L12 13.5 2.75 9.25z" />
      <path d="M6.25 11.1v4.65c0 1.4 2.58 2.75 5.75 2.75s5.75-1.35 5.75-2.75V11.1" />
      <path d="M20.5 9.75v5.5" />
      <circle cx="20.5" cy="16.5" r="0.9" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: planet with orbital ring (fi-tr-planet-ringed) */
export function ThinRoundedPlanetOrbit(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="5.5" />
      <path d="M5.2 15.8c-2.3.5-3.65.1-3.35-1.15.42-1.75 4.86-4.53 10.15-6.25 5.3-1.72 9.75-1.72 10.15.03.32 1.38-1.95 3.35-5.65 4.85" />
      <circle cx="18.2" cy="5.8" r="0.8" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: observatory telescope (fi-tr-telescope) */
export function ThinRoundedTelescope(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <path d="M4.2 10.8l12.6-5.2a1.4 1.4 0 0 1 1.85.75l1.1 2.65a1.4 1.4 0 0 1-.75 1.85L6.4 16.05a1.2 1.2 0 0 1-1.56-.65l-.85-2.05a1.95 1.95 0 0 1 .21-2.55z" />
      <path d="M13.6 7l1.8 4.4" />
      <path d="M11.8 14.1v6.4" />
      <path d="M11.8 14.1l-4 6.4" />
      <path d="M11.8 14.1l4 6.4" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: constellation / stars & sparkles (fi-tr-sparkles) */
export function ThinRoundedSparkles(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <path d="M10.5 3.5l1.35 4.15L16 9l-4.15 1.35L10.5 14.5l-1.35-4.15L5 9l4.15-1.35L10.5 3.5z" />
      <path d="M18.2 14l.65 2.05L20.9 16.7l-2.05.65L18.2 19.4l-.65-2.05-2.05-.65 2.05-.65.65-2.05z" />
      <path d="M6.2 15.8l.45 1.45 1.45.45-1.45.45-.45 1.45-.45-1.45-1.45-.45 1.45-.45.45-1.45z" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: laptop / briefcase engineering (fi-tr-briefcase) */
export function ThinRoundedBriefcase(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <rect x="3.25" y="7.5" width="17.5" height="12.25" rx="3" />
      <path d="M8.75 7.5V5.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V7.5" />
      <path d="M3.25 12.75c2.7 1.15 5.65 1.75 8.75 1.75s6.05-.6 8.75-1.75" />
      <path d="M12 13.75v1.75" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: paper plane (fi-tr-paper-plane) */
export function ThinRoundedPaperPlane(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <path d="M20.5 3.8L3.4 10.4a.85.85 0 0 0 .06 1.6l6.74 2.25 2.25 6.74a.85.85 0 0 0 1.6.06l6.6-17.1a.6.6 0 0 0-.15-.15z" />
      <path d="M10.2 14.25L19.9 4.5" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: microchip / scientific compute (fi-tr-microchip) */
export function ThinRoundedCpu(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2.5" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: community users (fi-tr-users) */
export function ThinRoundedUsers(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <circle cx="9.25" cy="8.25" r="3.25" />
      <path d="M3.5 18.75c0-2.75 2.55-4.75 5.75-4.75s5.75 2 5.75 4.75" />
      <circle cx="16.75" cy="9.5" r="2.25" />
      <path d="M16.75 14.25c2.25.25 3.75 1.65 3.75 3.9" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: open book (fi-tr-book-open-cover) */
export function ThinRoundedBookOpen(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <path d="M12 6.25c-2.2-1.5-5.35-1.75-8.25-.75v12.25c2.9-1 6.05-.75 8.25.75" />
      <path d="M12 6.25c2.2-1.5 5.35-1.75 8.25-.75v12.25c-2.9-1-6.05-.75-8.25.75" />
      <path d="M12 6.25V18.5" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: medal / award (fi-tr-award) */
export function ThinRoundedAward(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <circle cx="12" cy="9.25" r="5.5" />
      <path d="M8.75 13.85L7.5 20.5l4.5-2.1 4.5 2.1-1.25-6.65" />
    </svg>
  );
}
